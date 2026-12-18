#!/usr/bin/env python3
"""
Genera los carruseles de Instagram de GAMÉ (1080 x 1350, formato 4:5).

  python3 instagram/generar.py                  -> HTML con fotos locales (vista previa)
  python3 instagram/generar.py --express CARPETA -> HTML con las fotos dentro (base64) y tipografías
                                                    de Adobe Fonts, listo para importar en Adobe Express

Cada carrusel es un HTML con una <section class="slide"> por lámina.
Precios y existencias salen de los textos de abajo (revisarlos contra el panel antes de publicar).
"""
import os, sys, json
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(RAIZ, 'instagram')
IMG = os.path.join(OUT, 'img')
import base64
# Kit de Adobe Fonts (Playfair Display + DM Sans). Las mismas tipografías están en Google Fonts para la vista previa.
KIT = '<link rel="stylesheet" href="https://use.typekit.net/sdr3maw.css">'
GOOGLE = '<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;900&family=DM+Sans:wght@400;600&display=swap" rel="stylesheet">'

WHATSAPP = '8440 3333'
MAGENTA = '#ED185A'
INK = '#151515'
W, H, STAGE, BAND = 1080, 1350, 960, 390

# ---------- fotos ----------
def recorte(ruta, caja_blanca=False, th=243):
    """Devuelve la foto sin fondo (RGBA). Las de Thule ya vienen recortadas."""
    im = Image.open(os.path.join(RAIZ, ruta)).convert('RGBA')
    a = np.array(im).astype(np.int16)
    rgb, al = a[..., :3], a[..., 3]
    if al.min() < 10 and not caja_blanca:
        return im
    blanco = (rgb.min(axis=2) >= th) & (rgb.max(axis=2) - rgb.min(axis=2) < 14)
    if caja_blanca:
        blanco |= al < 10
    lab, _ = ndimage.label(blanco)
    borde = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])).tolist()) - {0}
    fondo = np.isin(lab, list(borde))
    fg = ndimage.binary_opening(~fondo, iterations=1)
    alfa = np.array(Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8)))
    alfa = np.minimum(alfa, al.astype(np.uint8))
    return Image.fromarray(np.dstack([rgb.astype(np.uint8), alfa]), 'RGBA')

def ajustar(im, mw, mh, maxup=1.3):
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox())
    s = min(mw / im.width, mh / im.height, maxup)
    return im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)

def guardar(im, nombre, jpg=False):
    os.makedirs(IMG, exist_ok=True)
    if jpg:
        im.convert('RGB').save(os.path.join(IMG, nombre + '.jpg'), quality=88, optimize=True, progressive=True)
        return nombre + '.jpg'
    im.save(os.path.join(IMG, nombre + '.png'), optimize=True)
    return nombre + '.png'

def foto_producto(clave, ruta, caja_blanca=False, mw=760, mh=700):
    im = ajustar(recorte(ruta, caja_blanca), mw, mh)
    return guardar(im, clave), im.width, im.height

def foto_ambiente(clave, ruta, bw=680, bh=800):
    im = Image.open(os.path.join(RAIZ, ruta)).convert('RGB')
    r = bw / bh
    if im.width / im.height > r:
        nw = round(im.height * r); x = (im.width - nw) // 2; im = im.crop((x, 0, x + nw, im.height))
    else:
        nh = round(im.width / r); y = max(0, (im.height - nh) // 3); im = im.crop((0, y, im.width, y + nh))
    im = im.resize((bw, bh), Image.LANCZOS)
    return guardar(im, clave, jpg=True), bw, bh

def fila(clave, partes, alto=380, ancho=900, sep=40):
    """Portada: varios productos alineados abajo, con alturas relativas."""
    ims = []
    for ruta, rel, caja in partes:
        im = ajustar(recorte(ruta, caja), 2000, alto * rel, maxup=2)
        ims.append(im)
    total = sum(i.width for i in ims) + sep * (len(ims) - 1)
    if total > ancho:
        f = ancho / total
        ims = [i.resize((round(i.width * f), round(i.height * f)), Image.LANCZOS) for i in ims]
        sep = round(sep * f); total = ancho
    h = max(i.height for i in ims)
    lienzo = Image.new('RGBA', (total, h), (0, 0, 0, 0)); x = 0
    for i in ims:
        lienzo.paste(i, (x, h - i.height), i); x += i.width + sep
    return guardar(lienzo, clave), lienzo.width, lienzo.height

# ---------- utilidades ----------
def precio(n):
    return '₡' + f'{n:,}'.replace(',', ' ')

def lum(hexc):
    r, g, b = (int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)

def mezcla(a, b, t):
    pa = [int(a[i:i + 2], 16) for i in (1, 3, 5)]; pb = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(x + (y - x) * t):02x}' for x, y in zip(pa, pb))

def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

# ---------- láminas ----------
def caja(x, y, w, h, estilo=''):
    return f'left:{x}px;top:{y}px;width:{w}px;height:{h}px;{estilo}'

def texto(x, y, w, txt, clase, extra=''):
    return f'<p class="{clase}" style="left:{x}px;top:{y}px;width:{w}px;{extra}">{txt}</p>'

def cabecera(n, total, tinta, derecha=None, punto=MAGENTA):
    d = derecha if derecha else f'{n:02d} / {total:02d}'
    return (f'<div class="shape" style="{caja(64, 74, 16, 16, f"background:{punto};border-radius:50%")}"></div>'
            + texto(90, 52, 300, 'GAMÉ', 'marca', f'color:{tinta}')
            + texto(616, 62, 400, esc(d), 'contador', f'color:{tinta};text-align:right'))

def src(nombre, remoto):
    if not remoto:
        return 'img/' + nombre
    tipo = 'image/jpeg' if nombre.endswith('.jpg') else 'image/png'
    with open(os.path.join(IMG, nombre), 'rb') as f:
        return f'data:{tipo};base64,' + base64.b64encode(f.read()).decode()

def lamina_producto(p, n, total, remoto):
    color = p['color']; claro = lum(color) > .42
    tinta = INK if claro else '#FFFFFF'
    suave = mezcla(color, tinta, .72)
    h = []
    h.append(f'<div class="shape" style="{caja(0, 0, W, STAGE, "background:#FFFFFF")}"></div>')
    if p.get('fantasma'):
        h.append(texto(36, 96, 1000, esc(p['fantasma']), 'fantasma'))
    if p.get('aro'):  # continúa el aro que empieza en la portada
        h.append(f'<div class="shape" style="{caja(-380, 150, 760, 760, f"border:14px solid {MAGENTA};border-radius:50%;box-sizing:border-box")}"></div>')
    nombre, iw, ih = p['img']
    if p.get('ambiente'):
        x, y = (W - iw) // 2, 120
    else:
        x, y = (W - iw) // 2 + (90 if p.get('fantasma') else 0), 540 - ih // 2 + 20
        x = min(x, W - 40 - iw)
    h.append(f'<img alt="{esc(p["nombre"])}" src="{src(nombre, remoto)}" style="{caja(x, y, iw, ih)}">')
    h.append(cabecera(n, total, INK))
    h.append(f'<div class="shape" style="{caja(0, STAGE, W, BAND, f"background:{color}")}"></div>')
    h.append(texto(64, 1006, 952, esc(p['etiqueta']), 'etiqueta', f'color:{suave}'))
    largo = len(p['nombre']) > 17
    h.append(texto(64, 1048, 952, esc(p['nombre']), 'nombre' + (' largo' if largo else ''), f'color:{tinta}'))
    h.append(texto(64, 1252, 620, esc(p['dato']), 'dato', f'color:{suave}'))
    h.append(texto(596, 1226, 420, esc(p['precio']), 'precio', f'color:{tinta};text-align:right'))
    return h

def lamina_portada(c, total, remoto):
    h = [f'<div class="shape" style="{caja(0, 0, W, STAGE, "background:#FFFFFF")}"></div>',
         f'<div class="shape" style="{caja(700, 150, 760, 760, f"border:14px solid {MAGENTA};border-radius:50%;box-sizing:border-box")}"></div>']
    h.append(texto(60, 150, 960, '<br>'.join(esc(l) for l in c['titulo']), 'titulo', f'color:{INK}'))
    nombre, iw, ih = c['fila']
    h.append(f'<img alt="{esc(c["alt"])}" src="{src(nombre, remoto)}" style="{caja(W - 64 - iw, 930 - ih, iw, ih)}">')
    h.append(cabecera(1, total, INK, c['arriba']))
    h.append(f'<div class="shape" style="{caja(0, STAGE, W, BAND, f"background:{MAGENTA}")}"></div>')
    h.append(texto(64, 1006, 952, esc(c['etiqueta']), 'etiqueta', 'color:#FFD3E0'))
    h.append(texto(64, 1048, 952, esc(c['bajada']), 'nombre medio', 'color:#FFFFFF'))
    h.append(texto(64, 1252, 640, esc(c['marcas']), 'dato', 'color:#FFD3E0'))
    h.append(texto(616, 1244, 400, 'Deslizá →', 'desliza', 'color:#FFFFFF;text-align:right'))
    return h

def lamina_cierre(c, total):
    h = [f'<div class="shape" style="{caja(0, 0, W, H, f"background:{INK}")}"></div>',
         f'<div class="shape" style="{caja(700, 1090, 900, 900, f"border:14px solid {MAGENTA};border-radius:50%;box-sizing:border-box")}"></div>']
    h.append(cabecera(total, total, '#FFFFFF'))
    h.append(texto(60, 250, 960, 'Pedí por<br>WhatsApp', 'titulo', 'color:#FFFFFF'))
    h.append(texto(64, 560, 900, 'WHATSAPP · +506', 'etiqueta', 'color:#9B9893'))
    h.append(texto(56, 596, 1000, WHATSAPP, 'numero', f'color:{MAGENTA}'))
    h.append(f'<div class="shape" style="{caja(64, 838, 952, 2, "background:#3A3936")}"></div>')
    lineas = ['Envíos por Correos de Costa Rica',
              'Retiro en Parabrisas Joan, 1 km al norte del Hospital San Carlos',
              'Catálogo completo en el link de la bio']
    if c.get('oficial'):
        lineas.insert(0, 'Distribuidor oficial Thule')
    for i, l in enumerate(lineas):
        h.append(texto(64, 878 + i * 52, 900, esc(l), 'info', 'color:#E9E6E1'))
    return h

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{background:#d8d5d0;font-family:'dm-sans','DM Sans',sans-serif}
.slide{position:relative;width:1080px;height:1350px;overflow:hidden;background:#fff;margin:0 auto 40px}
.slide>*{position:absolute}
.marca{font-family:'playfair-display','Playfair Display',serif;font-weight:900;font-size:40px;line-height:58px;letter-spacing:-.01em}
.contador{font-family:'dm-sans','DM Sans',sans-serif;font-weight:600;font-size:24px;line-height:34px;letter-spacing:.12em}
.fantasma{font-family:'playfair-display','Playfair Display',serif;font-weight:400;font-size:420px;line-height:420px;letter-spacing:-.04em;color:#ECE8E2}
.titulo{font-family:'playfair-display','Playfair Display',serif;font-weight:900;font-size:128px;line-height:122px;letter-spacing:-.025em;word-spacing:.1em}
.etiqueta{font-family:'dm-sans','DM Sans',sans-serif;font-weight:600;font-size:24px;line-height:32px;letter-spacing:.16em;text-transform:uppercase}
.nombre{font-family:'playfair-display','Playfair Display',serif;font-weight:900;font-size:88px;line-height:92px;letter-spacing:-.02em;word-spacing:.08em}
.nombre.largo{font-size:72px;line-height:76px}
.nombre.medio{font-size:62px;line-height:68px}
.dato{font-family:'dm-sans','DM Sans',sans-serif;font-weight:400;font-size:28px;line-height:38px}
.precio{font-family:'dm-sans','DM Sans',sans-serif;font-weight:600;font-size:56px;line-height:66px;letter-spacing:-.03em;white-space:nowrap}
.desliza{font-family:'dm-sans','DM Sans',sans-serif;font-weight:600;font-size:30px;line-height:40px}
.numero{font-family:'dm-sans','DM Sans',sans-serif;font-weight:600;font-size:172px;line-height:190px;letter-spacing:-.05em;white-space:nowrap}
.info{font-family:'dm-sans','DM Sans',sans-serif;font-weight:400;font-size:30px;line-height:40px}
"""

def documento(c, remoto):
    total = len(c['productos']) + 2
    secciones = [lamina_portada(c, total, remoto)]
    for i, p in enumerate(c['productos']):
        if i == 0:
            p = dict(p, aro=True)
        secciones.append(lamina_producto(p, i + 2, total, remoto))
    secciones.append(lamina_cierre(c, total))
    cuerpo = '\n'.join(f'<section class="slide" data-canvas-width="{W}" data-canvas-height="{H}">\n' + '\n'.join(s) + '\n</section>'
                       for s in secciones)
    return f"""<!DOCTYPE html>
<html lang="es-CR">
<head>
<meta charset="utf-8">
<title>GAMÉ · {esc(c['doc'])}</title>
<meta name="hz:slide-selector" content=".slide">
<meta name="hz:canvas-width" content="{W}">
<meta name="hz:canvas-height" content="{H}">
{KIT if remoto else GOOGLE}
<style>{CSS}</style>
</head>
<body>
{cuerpo}
</body>
</html>
"""

# ---------- contenido ----------
def P(clave, ruta, color, etiqueta, nombre, dato, precio_txt, fantasma=None, caja_blanca=False, ambiente=False):
    base = os.path.splitext(os.path.basename(ruta))[0]  # una sola imagen por foto, aunque se repita
    img = foto_ambiente(base + '-ambiente', ruta) if ambiente else foto_producto(base, ruta, caja_blanca)
    return dict(img=img, color=color, etiqueta=etiqueta, nombre=nombre, dato=dato, precio=precio_txt,
                fantasma=fantasma, ambiente=ambiente)

F = {
 'tumbler_mg': 'fotos/yukon/freedom-tumbler-20oz/mgyt20mg-1.webp',
 'tumbler_bk': 'fotos/yukon/freedom-tumbler-20oz/mgyt20blkgpvd-1.webp',
 'wine_mr': 'fotos/yukon/freedom-wine-10oz/yowt1003-1.webp',
 'wine_sf': 'fotos/yukon/freedom-wine-10oz/yowt10sf-1.webp',
 'pint': 'fotos/yukon/double-pint-32oz/ydp32tbpvd-1.webp',
 'surge': 'fotos/yukon/surge-32oz/ysb32wht-1.webp',
 'mug': 'fotos/yukon/freedom-mug-16oz/yomg16nb-1.webp',
 'kids': 'fotos/yukon/botella-ninos-16oz/ykb16nb-1.webp',
 'ps_s': 'fotos/powershuttle/powershuttle-small-gris-pizarra-1.webp',
 'ps_m': 'fotos/powershuttle/powershuttle-medium-gris-pizarra-1.webp',
 'cross': 'fotos/paramount2l/paramount-2l-verde-1.webp',
 'sling': 'fotos/subterra-sling/subterra-sling-3l-gris-1.webp',
 'toil': 'fotos/toiletry/subterra2-toiletry-vetiver-1.webp',
 'cube': 'fotos/gearcube/chasm-gear-cube-3l-gris-1.webp',
 'aion': 'fotos/aion/aion-28l-nutria-1.webp',
 'para27': 'fotos/paramount27/paramount-27l-verde-1.webp',
 'chasm': 'fotos/chasm26/chasm-26l-negro-1.webp',
 'sub25': 'fotos/subterra25/subterra-25l-dark-shadow-1.webp',
 'indago': 'fotos/indago/indago-23l-taupe-1.webp',
 'enr21': 'fotos/enroute21/enroute-21l-pelican-1.webp',
 'lithos': 'fotos/lithos16/lithos-16l-verde-1.webp',
 'durika': 'fotos/kop/durika-45qt/kpcl-002662-1.webp',
 'vortex': 'fotos/kop/chair-vortex/kpch-002488-1.webp',
 'fan': 'fotos/kop/camping-fan-eolic/kpac-03003-1.webp',
 'cook': 'fotos/kop/cook-set/kpcg-002532-1.webp',
 'firebox': 'fotos/kop/firebox/kpgr-002501-1.webp',
 'terra': 'fotos/kop/chair-terra/kpch-002471-1.webp',
 'hammock': 'fotos/kop/hammock/kpac-002402-1.webp',
}

def carruseles():
    return [
    dict(archivo='1-navidad', doc='Navidad · Guía de regalos', arriba='Navidad 2026',
         titulo=['Regalos', 'que sí', 'se usan.'], alt='Vaso Yukon, mochila Thule Aion y bandolera Thule',
         fila=fila('portada-navidad', [(F['tumbler_bk'], .7, False), (F['aion'], 1, False), (F['cross'], .46, False)], alto=520, ancho=660),
         etiqueta='Guía de regalos GAMÉ', bajada='Siete ideas para regalar esta Navidad',
         marcas='De ₡14 000 a ₡169 500',
         productos=[
          P('nav-wine', F['wine_mr'], '#6B1F2A', 'Menos de ₡20 000 · Yukon', 'Freedom Wine 10 oz', 'Maroon o Seafoam · 296 ml', precio(14000)),
          P('nav-tumbler', F['tumbler_mg'], '#E9A23B', 'Menos de ₡20 000 · Yukon', 'Freedom Tumbler 20 oz', '4 colores · 591 ml', 'Desde ' + precio(14000)),
          P('nav-powershuttle', F['ps_s'], '#4F6071', 'Menos de ₡20 000 · Thule', 'PowerShuttle Small', 'Negro o gris pizarra · para cables', precio(17000)),
          P('nav-firebox', F['firebox'], '#26282B', 'Menos de ₡50 000 · KOP', 'Grill Firebox', 'Carbón o gas butano', 'Desde ' + precio(30000)),
          P('nav-crossbody', F['cross'], '#7D8C6A', 'Menos de ₡50 000 · Thule', 'Paramount Crossbody', 'Negro o Soft Green · 2 L', precio(42950)),
          P('nav-sling', F['sling'], '#3E4A57', 'Menos de ₡50 000 · Thule', 'Subterra 2 Sling', 'Gris pizarra · 3 L', precio(47500)),
          P('nav-aion', F['aion'], '#A98C45', 'El regalo grande · Thule', 'Aion 28 L', 'Nutria · 1,2 kg', precio(169500)),
         ]),
    dict(archivo='2-mochilas-thule', doc='Mochilas Thule', arriba='Mochilas Thule', oficial=True,
         titulo=['De 28 a', '16 litros.'], alt='Mochilas Thule Aion, Chasm y Lithos',
         fila=fila('portada-mochilas', [(F['aion'], 1, False), (F['chasm'], .93, False), (F['lithos'], .78, False)], alto=540, ancho=880),
         etiqueta='Distribuidor oficial Thule', bajada='Siete mochilas, de la más grande a la más compacta',
         marcas='Ordenadas por litros',
         productos=[
          P('moc-aion', F['aion'], '#A98C45', 'Thule · 28 L', 'Aion', 'Nutria · 1,2 kg · 28 × 23 × 47 cm', precio(169500), '28'),
          P('moc-paramount', F['para27'], '#7D8C6A', 'Thule · 27 L', 'Paramount', 'Soft Green · 1,1 kg · para laptop', precio(129950), '27'),
          P('moc-chasm', F['chasm'], '#232323', 'Thule · 26 L', 'Chasm', 'Negro · 0,9 kg · para laptop', precio(107350), '26'),
          P('moc-subterra', F['sub25'], '#4A5054', 'Thule · 25 L', 'Subterra', 'Dark Shadow · 1 kg · para laptop', precio(96050), '25'),
          P('moc-indago', F['indago'], '#B39F97', 'Thule · 23 L', 'Indago', 'Tinted Taupe · 0,7 kg', precio(62500), '23'),
          P('moc-enroute', F['enr21'], '#9A9C98', 'Thule · 21 L', 'EnRoute', 'Negro o Pelican · laptop de 16"', 'Desde ' + precio(64410), '21'),
          P('moc-lithos', F['lithos'], '#6F7D6B', 'Thule · 16 L', 'Lithos', 'Negro o Quiet Green · 0,7 kg', precio(51000), '16'),
         ]),
    dict(archivo='3-organizadores-thule', doc='Bolsos y organizadores Thule', arriba='Thule', oficial=True,
         titulo=['Todo en', 'su lugar.'], alt='Bandolera, neceser y organizador Thule',
         fila=fila('portada-organizadores', [(F['sling'], .6, False), (F['toil'], .58, False), (F['ps_s'], .9, False)], alto=460, ancho=900),
         etiqueta='Distribuidor oficial Thule', bajada='Bolsos y organizadores para el día a día y el viaje',
         marcas='Seis piezas Thule',
         productos=[
          P('org-sling', F['sling'], '#3E4A57', 'Thule · Bandolera · 3 L', 'Subterra 2 Sling', 'Gris pizarra · 0,3 kg', precio(47500)),
          P('org-crossbody', F['cross'], '#7D8C6A', 'Thule · Bandolera · 2 L', 'Paramount Crossbody', 'Negro o Soft Green · 0,2 kg', precio(42950)),
          P('org-toiletry', F['toil'], '#5D5C58', 'Thule · Neceser', 'Subterra 2 Toiletry', 'Vetiver Gray · 26,5 × 14 × 15 cm', precio(40680)),
          P('org-cube', F['cube'], '#8E979A', 'Thule · Organizador · 3 L', 'Chasm Gear Cube', 'Pond Gray · 0,2 kg', precio(23050)),
          P('org-ps-m', F['ps_m'], '#4F6071', 'Thule · Organizador de cables', 'PowerShuttle Medium', 'Gris pizarra · 22 × 14,5 cm', precio(21000)),
          P('org-ps-s', F['ps_s'], '#232323', 'Thule · Organizador de cables', 'PowerShuttle Small', 'Negro o gris pizarra · 0,1 kg', precio(17000)),
         ]),
    dict(archivo='4-vasos-yukon', doc='Vasos y botellas Yukon Outfitters', arriba='Yukon Outfitters',
         titulo=['De 32 a', '10 onzas.'], alt='Vasos Yukon Double Pint, Freedom Tumbler y Freedom Wine',
         fila=fila('portada-yukon', [(F['pint'], 1, False), (F['tumbler_mg'], .86, False), (F['wine_sf'], .5, False)], alto=490, ancho=720),
         etiqueta='Yukon Outfitters · Acero inoxidable', bajada='Vasos y botellas térmicas, de la más grande a la más chica',
         marcas='Ordenados por onzas',
         productos=[
          P('yuk-surge', F['surge'], '#E7E4DE', 'Yukon · Botella · 32 oz', 'Surge', 'Blanco · tapa de rosca · 946 ml', precio(26000), '32'),
          P('yuk-pint', F['pint'], '#1D7377', 'Yukon · Vaso · 32 oz', 'Double Pint', 'Teal con cobre · 946 ml', precio(23000), '32'),
          P('yuk-tumbler', F['tumbler_mg'], '#E9A23B', 'Yukon · Vaso · 20 oz', 'Freedom Tumbler', '4 colores · 591 ml', 'Desde ' + precio(14000), '20'),
          P('yuk-mug', F['mug'], '#22304F', 'Yukon · Taza · 16 oz', 'Freedom Mug', 'Navy · con agarradera · 473 ml', precio(17500), '16'),
          P('yuk-kids', F['kids'], '#8C96A1', 'Yukon · Botella para niños · 16 oz', 'Kids Bottle', 'Navy · tapa con pajilla', precio(16000), '16'),
          P('yuk-wine', F['wine_mr'], '#6B1F2A', 'Yukon · Copa · 10 oz', 'Freedom Wine', 'Maroon o Seafoam · 296 ml', precio(14000), '10'),
         ]),
    dict(archivo='5-camping-kop', doc='Camping KOP', arriba='KOP',
         titulo=['Listos para', 'acampar.'], alt='Hielera KOP Durika, parrilla Firebox y ventilador Eolic',
         fila=fila('portada-kop', [(F['durika'], .6, True), (F['firebox'], .7, False), (F['fan'], 1, False)], alto=480, ancho=900),
         etiqueta='KOP · Camping y overland', bajada='Hieleras, sillas, cocina y descanso para salir',
         marcas='Siete productos KOP',
         productos=[
          P('kop-durika', F['durika'], '#E86A2B', 'KOP · Hielera rígida · 42,6 L', 'Durika 45 QT', '5 colores', precio(145000), caja_blanca=True),
          P('kop-vortex', F['vortex'], '#1C1C1E', 'KOP · Silla de campamento', 'Chair Vortex', 'Negro u Olive', precio(65000), ambiente=True),
          P('kop-fan', F['fan'], '#22304F', 'KOP · Ventilador recargable', 'Eolic Camping Fan', 'Batería de 20 Ah', precio(34900)),
          P('kop-cook', F['cook'], '#4F5A3C', 'KOP · Set de ollas', 'Cook Set', 'Para 2 o 4 personas', 'Desde ' + precio(22900)),
          P('kop-firebox', F['firebox'], '#26282B', 'KOP · Parrilla portátil', 'Grill Firebox', 'Carbón o gas butano', 'Desde ' + precio(30000)),
          P('kop-terra', F['terra'], '#2F6F8F', 'KOP · Silla baja', 'Chair Terra', 'Brazos de madera', precio(64900)),
          P('kop-hammock', F['hammock'], '#D98EA0', 'KOP · Hamaca', 'Hammock', 'Azul y amarillo o rosado y gris', precio(16900), ambiente=True),
         ]),
    ]

if __name__ == '__main__':
    remoto = '--express' in sys.argv
    destino = sys.argv[sys.argv.index('--express') + 1] if remoto else OUT
    os.makedirs(destino, exist_ok=True)
    for c in carruseles():
        nombre = c['archivo'] + '.html'
        with open(os.path.join(destino, nombre), 'w', encoding='utf-8') as f:
            f.write(documento(c, remoto))
        print(nombre, len(c['productos']) + 2, 'láminas')
