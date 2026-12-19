#!/usr/bin/env python3
"""
Carrusel "Mochilas Thule" en escena realista: las 9 láminas en un solo HTML, un clip de 5 s por lámina.

  python3 instagram/generar_mochilas.py      -> instagram/escenas/mochilas/<lámina>/*.png
                                                instagram/video/2-mochilas-escena.html
  node instagram/render_video.js SALIDA 2-mochilas-escena.html
  python3 instagram/sfx.py SALIDA/2-mochilas-escena SALIDA_CON_SONIDO escena

Fuentes (instagram/escenas/mochilas/fuente/):
  fondo-firefly.png  la pared y la repisa vacías: la franja limpia de la foto aprobada, extendida con
                     Adobe Firefly (expandir); misma luz y mismas sombras de hojas
  <mochila>.png      recortes hechos con Adobe Photoshop (quitar fondo) desde las fotos de la tienda
  aion-escena.png    la Aion recortada de la foto aprobada (ya tiene la luz de la escena)
La lámina 02 (Aion) usa las capas de instagram/escenas/aion-28l/, hechas con generar_escena.py.

Cada mochila se pone con componer.py a su alto real (cm del catálogo) y la misma coreografía de la
Aion: enfoque, cámara que se acerca con paralaje, sombras de hojas que se mecen y el texto que entra.
"""
import os, sys
import numpy as np, cv2
from PIL import ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generar_escena as ge
from componer import componer

AQUI = ge.AQUI
BASE = os.path.join(AQUI, 'escenas', 'mochilas')
FUENTE = os.path.join(BASE, 'fuente')
W, H, ESC, FOTO_H, M = ge.W, ge.H, ge.ESC, ge.FOTO_H, ge.MARGEN
DUR, T0, SALIDA = ge.DUR, ge.T0, ge.SALIDA
EO, EIO, SENO = ge.EO, ge.EIO, ge.SENO
MAGENTA, INK, FRANJA = ge.MAGENTA, ge.INK, ge.FRANJA
PX_CM = 15.1               # píxeles por centímetro en la escena (en el original de 1122 px)
SOL = (.9, .15)            # cuánto marcan las franjas de sol y sombra de la pared sobre cada mochila
TOTAL = 9
WHATSAPP = '8440 3333'

# alto real en cm (catálogo), etiqueta, nombre, dato y precio de cada lámina de producto
MOCHILAS = [
    dict(clave='paramount', cm=51.5, etiqueta='MOCHILA URBANA', nombre='Thule Paramount 27 L',
         dato='Soft Green · 1,1 kg · 34,5 × 21 × 51,5 cm', precio='₡129 950'),
    dict(clave='chasm', cm=53, etiqueta='MOCHILA PARA LAPTOP', nombre='Thule Chasm 26 L',
         dato='Negro · 0,9 kg · 21 × 30 × 53 cm', precio='₡107 350'),
    dict(clave='subterra', cm=47, etiqueta='MOCHILA PARA EL VIAJERO DIARIO', nombre='Thule Subterra 25 L',
         dato='Dark Shadow · 1 kg · 33 × 28 × 47 cm', precio='₡96 050'),
    dict(clave='indago', cm=45, etiqueta='MOCHILA PARA EL DÍA A DÍA', nombre='Thule Indago 23 L',
         dato='Tinted Taupe · 0,7 kg · 30 × 24 × 45 cm', precio='₡62 500'),
    dict(clave='enroute', cm=47, etiqueta='MOCHILA DEPORTIVA', nombre='Thule EnRoute 21 L',
         dato='Negro o Pelican · 0,6 kg · 30 × 20 × 47 cm', precio='₡64 410', desde=True),
    dict(clave='lithos', cm=43, etiqueta='MOCHILA COMPACTA', nombre='Thule Lithos 16 L',
         dato='Negro o Quiet Green · 0,7 kg · 27 × 20 × 43 cm', precio='₡51 000'),
]
AION = dict(etiqueta='MOCHILA DE VIAJE', nombre='Thule Aion 28 L', dato='Nutria · 1,2 kg · 28 × 23 × 47 cm',
            precio='₡169 500', apoyo=(645, 903))

# ---------- medidas de texto (para que el nombre no choque con el precio) ----------
_LS = '/root/.fonts/LeagueSpartan.ttf'
def ancho(texto, tam, peso, espaciado):
    try:
        f = ImageFont.truetype(_LS, tam)
        f.set_variation_by_axes([peso])
        return f.getlength(texto) + espaciado * tam * len(texto)
    except OSError:
        return len(texto) * tam * .55

def tam_nombre(nombre, precio):
    libre = W - 56 - 56 - ancho(precio, 76, 700, -.03) - 44
    for t in range(84, 55, -2):
        if ancho(nombre, t, 700, -.03) <= libre:
            return t
    return 56

# ---------- capas ----------
def leer_rgb(ruta):
    return cv2.cvtColor(cv2.imread(ruta), cv2.COLOR_BGR2RGB)

def a_video(img):
    return cv2.resize(img, (W, FOTO_H), interpolation=cv2.INTER_AREA)

def guardar_fondo(carpeta, fondo):
    os.makedirs(carpeta, exist_ok=True)
    ge.png(os.path.join(carpeta, 'fondo.png'), cv2.copyMakeBorder(a_video(fondo), M, M, M, M, cv2.BORDER_REFLECT_101))

def guardar_producto(carpeta, rgb, alfa):
    ge.png(os.path.join(carpeta, 'producto.png'), a_video(rgb), a_video(alfa))

def capas_producto(m, fondo):
    rec = cv2.imread(os.path.join(FUENTE, m['clave'] + '.png'), cv2.IMREAD_UNCHANGED)
    pared, prod, alfa, (ax, ay) = componer(fondo, rec, 600, 955, m['cm'] * PX_CM, semilla=len(m['clave']), sol=SOL)
    carpeta = os.path.join(BASE, m['clave'])
    guardar_fondo(carpeta, pared)
    guardar_producto(carpeta, prod, alfa)
    return (ax * ESC, ay * ESC)

def capas_portada(fondo):
    """Aion, Chasm y Lithos juntas, más chicas para dejar la pared libre para el titular."""
    k = 10.0
    grupo = [('aion-escena', 47, 330, 985, True), ('chasm', 53, 610, 965, False), ('lithos', 43, 865, 980, False)]
    pared = fondo
    productos = []
    for clave, cm, x, y, natural in grupo:
        rec = cv2.imread(os.path.join(FUENTE, clave + '.png'), cv2.IMREAD_UNCHANGED)
        opciones = dict(sol=(1, 0), tono=False) if natural else dict(sol=SOL)
        pared, prod, alfa, _ = componer(pared, rec, x, y, cm * k, semilla=len(clave), **opciones)
        productos.append((y, prod, alfa))
    rgb = np.zeros_like(fondo, np.float32)
    a = np.zeros(fondo.shape[:2], np.float32)
    for _, p, al in sorted(productos, key=lambda t: t[0]):          # el más cercano (más abajo) queda adelante
        rgb = rgb * (1 - al[..., None]) + p.astype(np.float32) * al[..., None]
        a = a + al * (1 - a)
    rgb = np.where(a[..., None] > 0, rgb / np.maximum(a[..., None], 1e-4), 0)
    carpeta = os.path.join(BASE, 'portada')
    guardar_fondo(carpeta, pared)
    guardar_producto(carpeta, np.clip(rgb, 0, 255).astype(np.uint8), a)
    return (610 * ESC, 975 * ESC)

def capas_cierre(fondo):
    guardar_fondo(os.path.join(BASE, 'cierre'), fondo)
    return (W / 2, 900 * ESC)

# ---------- HTML ----------
def capa(src, escala, origen, producto=False):
    ox, oy = origen[0] + M, origen[1] + M
    estilo = f'left:{M}px;top:{M}px;width:{W}px;height:{FOTO_H}px' if producto else ''
    return (f'<div class="capa" style="transform-origin:{ox:.0f}px {oy:.0f}px;--s:{escala}">'
            f'<img alt="" src="{src}" style="{estilo}"></div>')

def foto(capas_html, mascara=None, suave=True):
    m = ' class="hojas suave"' if suave else ' class="hojas"'
    if mascara:
        m += (f' style="-webkit-mask:url({mascara}) {M}px {M}px/{W}px {FOTO_H}px no-repeat;'
             f'mask:url({mascara}) {M}px {M}px/{W}px {FOTO_H}px no-repeat"')
    return (f'<div class="marco"><div class="lente">{capas_html}'
            f'<div{m}><img alt="" src="../escenas/aion-28l/hojas.png"></div></div></div>')

def cabecera(derecha):
    return f'<div class="punto"></div><p class="marca">GAMÉ</p><p class="contador">{derecha}</p>'

def entra(clase, contenido, r, dy, d=.6, s0=1, estilo=''):
    return f'<p class="{clase} entra" style="{estilo};--r:{r}s;--dy:{dy}px;--d:{d}s;--s0:{s0}">{contenido}</p>'

def textos_producto(t):
    tam = tam_nombre(t['nombre'], t['precio'])
    desde = entra('desde', 'DESDE', T0 + .5, 10, .6) if t.get('desde') else ''
    return (entra('etiqueta', t['etiqueta'], T0 + .35, 10)
            + entra('nombre', t['nombre'], T0 + .43, 22, .7, estilo=f'font-size:{tam}px;line-height:{tam + 4}px;top:{1150 + (84 - tam) * .6:.0f}px')
            + desde + entra('precio', t['precio'], T0 + .5, 18, .7)
            + f'<p class="dato aparece" style="--r:{T0 + .58}s;--d:.5s">{t["dato"]}</p>'
            + f'<div class="boton entra" style="--r:{T0 + .64}s;--dy:14px;--d:.6s;--s0:.96">'
              f'<img alt="" src="../escenas/aion-28l/icono-whatsapp.png"><span>Cotizá por WhatsApp</span></div>')

def seccion(contenido):
    return f'<section class="slide">\n{contenido}\n</section>'

def documento(apoyos):
    secciones = []
    # 01 portada
    o = apoyos['portada']
    secciones.append(seccion(
        foto(capa('../escenas/mochilas/portada/fondo.png', 1.035, o) + capa('../escenas/mochilas/portada/producto.png', 1.055, o, True))
        + cabecera('Mochilas Thule')
        + '<p class="titulo">De 28 a<br>16 litros.</p>'
        + entra('etiqueta', 'DISTRIBUIDOR OFICIAL THULE', T0 + .35, 10)
        + entra('nombre', 'Siete mochilas', T0 + .43, 22, .7)
        + f'<p class="dato aparece" style="--r:{T0 + .58}s;--d:.5s">De la más grande a la más compacta</p>'
        + entra('rango', '₡51 000 a ₡169 500', T0 + .5, 14, .6)
        + f'<div class="boton entra" style="--r:{T0 + .64}s;--dy:14px;--d:.6s;--s0:.96"><span class="empuja">Deslizá →</span></div>'))
    # 02 Aion, de la foto aprobada
    o = AION['apoyo']
    a = '../escenas/aion-28l/'
    secciones.append(seccion(
        foto(capa(a + 'bosque.png', 1.025, o) + capa(a + 'pared.png', 1.045, o)
             + capa(a + 'mochila.png', 1.06, o, True), a + 'sin-bosque.png', suave=False)
        + cabecera(f'02 / {TOTAL:02d}') + textos_producto(AION)))
    # 03 a 08
    for i, m in enumerate(MOCHILAS):
        o = apoyos[m['clave']]
        c = f'../escenas/mochilas/{m["clave"]}/'
        secciones.append(seccion(
            foto(capa(c + 'fondo.png', 1.035, o) + capa(c + 'producto.png', 1.06, o, True))
            + cabecera(f'{i + 3:02d} / {TOTAL:02d}') + textos_producto(m)))
    # 09 cierre
    o = apoyos['cierre']
    lineas = ['Distribuidor oficial Thule', 'Envíos por Correos de Costa Rica',
              'Retiro en Parabrisas Joan, 1 km al norte del Hospital San Carlos', 'Catálogo completo en el link de la bio']
    secciones.append(seccion(
        foto(capa('../escenas/mochilas/cierre/fondo.png', 1.04, o))
        + cabecera(f'{TOTAL:02d} / {TOTAL:02d}')
        + entra('titulo', 'Pedí por', T0, 22, .7, estilo='top:150px')
        + entra('titulo', 'WhatsApp', T0 + .1, 22, .7, estilo='top:266px')
        + f'<p class="etiqueta aparece" style="top:476px;--r:{T0 + .22}s;--d:.5s">WHATSAPP · +506</p>'
        + entra('numero', WHATSAPP, T0 + .28, 36, .85)
        + f'<div class="subraya" style="--r:{T0 + .55}s"></div>'
        + ''.join(entra('info', l, T0 + .5, 10, .6, estilo=f'top:{1104 + k * 52}px') for k, l in enumerate(lineas))))
    return f"""<!DOCTYPE html>
<html lang="es-CR">
<head>
<meta charset="utf-8">
<title>GAMÉ · Mochilas Thule · escena</title>
<meta name="duracion" content="{DUR}">
<link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
body{{background:#d8d5d0}}
.slide{{position:relative;width:{W}px;height:{H}px;overflow:hidden;background:{FRANJA};margin:0 auto 40px;font-family:'League Spartan',sans-serif}}
.slide>*{{position:absolute}}
.marco{{left:0;top:0;width:{W}px;height:{FOTO_H}px;overflow:hidden}}
.lente{{position:absolute;left:{-M}px;top:{-M}px;width:{W + 2 * M}px;height:{FOTO_H + 2 * M}px;isolation:isolate;
  animation:enfoca 1s {EO} {T0}s both, desenfoca .55s {EIO} {SALIDA}s forwards}}
.capa{{position:absolute;left:0;top:0;width:100%;height:100%;animation:acerca {DUR}s linear both}}
.capa img{{position:absolute;left:0;top:0;display:block}}
.hojas{{position:absolute;left:0;top:0;width:{W + 2 * M}px;height:{FOTO_H + 2 * M}px;mix-blend-mode:multiply;opacity:.32}}
.hojas.suave{{opacity:.14}}
.hojas img{{position:absolute;left:-40px;top:-40px;animation:mece 2.5s {SENO} infinite}}
.marca{{left:90px;top:52px;font-weight:800;font-size:40px;line-height:58px;letter-spacing:-.02em;color:{INK}}}
.punto{{left:64px;top:73px;width:16px;height:16px;border-radius:50%;background:{MAGENTA}}}
.contador{{right:56px;top:62px;font-weight:600;font-size:24px;line-height:34px;letter-spacing:.12em;color:{INK}}}
.titulo{{left:58px;top:150px;font-weight:800;font-size:124px;line-height:116px;letter-spacing:-.035em;color:{INK}}}
.etiqueta{{left:56px;top:1114px;font-weight:600;font-size:23px;line-height:30px;letter-spacing:.16em;color:{INK}}}
.desde{{right:58px;top:1106px;font-weight:600;font-size:20px;line-height:26px;letter-spacing:.16em;color:#5E5A55}}
.nombre{{left:52px;top:1150px;font-weight:700;font-size:84px;line-height:88px;letter-spacing:-.03em;color:{INK};white-space:nowrap}}
.dato{{left:56px;top:1262px;font-weight:400;font-size:29px;line-height:38px;color:#5E5A55}}
.precio{{right:56px;top:1128px;font-weight:700;font-size:76px;line-height:84px;letter-spacing:-.03em;color:{INK};white-space:nowrap}}
.rango{{right:56px;top:1150px;font-weight:600;font-size:36px;line-height:44px;letter-spacing:-.01em;color:{INK};white-space:nowrap}}
.boton{{right:40px;top:1234px;height:64px;padding:0 30px 0 22px;border-radius:16px;background:#141414;color:#FFFFFF;
  display:flex;align-items:center;gap:16px;font-weight:500;font-size:29px;white-space:nowrap}}
.boton img{{width:40px;height:40px;display:block}}
.boton span{{padding-top:3px}}
.empuja{{display:inline-block;padding-left:8px;animation:empuja .7s {EIO} 2.4s both}}
.numero{{left:52px;top:500px;font-weight:700;font-size:172px;line-height:190px;letter-spacing:-.04em;color:{INK};white-space:nowrap}}
.subraya{{left:60px;top:704px;width:600px;height:14px;background:{MAGENTA};border-radius:7px;clip-path:inset(0 100% 0 0 round 7px);
  animation:revela .7s {EO} var(--r) forwards, sale .3s {EO} {SALIDA}s forwards}}
.info{{left:56px;font-weight:400;font-size:30px;line-height:40px;color:#3D3A36}}
.entra{{animation:sube var(--d) {EO} var(--r) both, baja .3s {EO} {SALIDA}s forwards}}
.aparece{{animation:aparece var(--d) {EO} var(--r) both, sale .3s {EO} {SALIDA}s forwards}}
@keyframes enfoca{{from{{filter:blur(9px) brightness(1.04)}}to{{filter:blur(0) brightness(1)}}}}
@keyframes desenfoca{{to{{filter:blur(9px) brightness(1.04)}}}}
@keyframes acerca{{0%{{transform:scale(1);animation-timing-function:{SENO}}}{SALIDA / DUR * 100:.1f}%{{transform:scale(var(--s));animation-timing-function:{EIO}}}100%{{transform:scale(1)}}}}
@keyframes mece{{0%,100%{{transform:translate(0,0) rotate(0)}}50%{{transform:translate(18px,9px) rotate(.8deg)}}}}
@keyframes sube{{from{{opacity:0;transform:translateY(var(--dy)) scale(var(--s0))}}}}
@keyframes aparece{{from{{opacity:0}}}}
@keyframes baja{{to{{opacity:0;transform:translateY(calc(var(--dy) * .3))}}}}
@keyframes sale{{to{{opacity:0}}}}
@keyframes empuja{{50%{{transform:translateX(10px)}}}}
@keyframes revela{{to{{clip-path:inset(0 0 0 0 round 7px)}}}}
</style>
</head>
<body>
{chr(10).join(secciones)}
</body>
</html>
"""

if __name__ == '__main__':
    fondo = leer_rgb(os.path.join(FUENTE, 'fondo-firefly.png'))
    apoyos = {'portada': capas_portada(fondo), 'cierre': capas_cierre(fondo)}
    for m in MOCHILAS:
        apoyos[m['clave']] = capas_producto(m, fondo)
        print(m['clave'], 'nombre', tam_nombre(m['nombre'], m['precio']), 'px')
    os.makedirs(ge.VIDEO, exist_ok=True)
    with open(os.path.join(ge.VIDEO, '2-mochilas-escena.html'), 'w', encoding='utf-8') as f:
        f.write(documento(apoyos))
    print('2-mochilas-escena.html', TOTAL, 'láminas')
