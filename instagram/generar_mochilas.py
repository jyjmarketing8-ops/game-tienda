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

Cada mochila se pone con componer.py a su alto real (cm del catálogo). Cada lámina tiene su propia
coreografía (ver la tabla en la sección HTML); todas comparten escena, franja, curvas y salida.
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

def junta_y(x):
    """Línea donde la pared se junta con la repisa en fondo-firefly.png (medida a ojo sobre una grilla)."""
    return 862 - .088 * x

def mascara_repisa(h, w):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    return np.clip((yy - junta_y(xx) + 6) / 12, 0, 1)

def guardar_fondo(carpeta, fondo, repisa=True):
    os.makedirs(carpeta, exist_ok=True)
    borde = lambda im: cv2.copyMakeBorder(im, M, M, M, M, cv2.BORDER_REFLECT_101)
    ge.png(os.path.join(carpeta, 'fondo.png'), borde(a_video(fondo)))
    if repisa:
        ge.png(os.path.join(carpeta, 'repisa.png'), borde(a_video(fondo)), borde(a_video(mascara_repisa(*fondo.shape[:2]))))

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
    guardar_fondo(os.path.join(BASE, 'cierre'), fondo, repisa=False)
    return (W / 2, 900 * ESC)

# ---------- HTML ----------
# Cada lámina tiene su propio movimiento de cámara y su propia entrada de texto; todas comparten la escena,
# la franja, la familia de curvas (ease-out para entrar, ease-in-out para volver) y la salida simultánea.
#
#   lámina      cámara (Lead)                                   texto (Support, huecos que se acortan)
#   01 portada  sale el sol: de sombra fría a luz tibia + barrido de luz     líneas que suben dentro de una máscara
#   02 Aion     enfoque y acercamiento (la aprobada)              sube
#   03 Paramount travelling lateral con paralaje                  entra desde la izquierda
#   04 Chasm    cambio de foco: de la pared a la mochila          aparece enfocándose
#   05 Subterra paneo vertical: la cámara sube la mirada          crece desde 92 %
#   06 Indago   iris: la foto se abre desde la mochila            el nombre palabra por palabra
#   07 EnRoute  cortina que se levanta y la escena sube con ella  el precio gira como un contador
#   08 Lithos   cámara en mano que retrocede                      el nombre se aprieta (letras que se juntan)
#   09 cierre   enfoque suave                                     el número entra dígito por dígito
#
# El primer cuadro y el último son iguales: lo que la cámara hizo vuelve durante la salida (0,55 s).
# Paralaje solo donde no rompe la escena: la repisa y la mochila siempre se mueven juntas (si no, la mochila
# patinaría sobre su sombra) y entre pared y repisa solo hay diferencias de escala o corrimientos a lo largo
# de la junta; un movimiento vertical se hace como paneo, sin paralaje, como una cámara que gira en el trípode.

CURVA = {'seno': SENO, 'sale': EO}

def capa(src, origen, cam, producto=False, filtro=None):
    """cam: (x0, y0, s0, x1, y1, s1). filtro: (f0, f1, duración, retraso) para el desenfoque de esa capa."""
    ox, oy = origen[0] + M, origen[1] + M
    x0, y0, s0, x1, y1, s1 = cam
    estilo = f'left:{M}px;top:{M}px;width:{W}px;height:{FOTO_H}px' if producto else ''
    img_anim = ''
    if filtro:
        f0, f1, d, r = filtro
        img_anim = (f';--f0:{f0};--f1:{f1};animation:filtro {d}s {EO} {r}s both, vuelve-filtro .55s {EIO} {SALIDA}s forwards')
    return (f'<div class="capa" style="transform-origin:{ox:.0f}px {oy:.0f}px;--x0:{x0}px;--y0:{y0}px;--s0:{s0};'
            f'--x1:{x1}px;--y1:{y1}px;--s1:{s1}">'
            f'<img alt="" src="{src}" style="{estilo}{img_anim}"></div>')

def foto(capas_html, v, mascara=None, suave=True):
    """v: dict con la entrada de la foto: lente (filtro), recorte (clip-path del marco), rayo, pulso, curva."""
    marco = lente = ''
    if v.get('recorte'):
        c0, c1, d = v['recorte']
        marco = (f' style="--c0:{c0};--c1:{c1};animation:recorte {d}s {EO} {T0}s both, '
                 f'vuelve-recorte .55s {EIO} {SALIDA}s forwards"')
    anims = []
    if v.get('lente'):
        f0, f1, d = v['lente']
        lente += f'--f0:{f0};--f1:{f1};'
        anims += [f'filtro {d}s {EO} {T0}s both', f'vuelve-filtro .55s {EIO} {SALIDA}s forwards']
    if v.get('pulso'):
        anims.append(f'pulso {DUR}s {SENO} both')
    lente_estilo = f' style="{lente}animation:{", ".join(anims)}"' if anims else ''
    hojas = ' class="hojas suave"' if suave else ' class="hojas"'
    if mascara:
        hojas += (f' style="-webkit-mask:url({mascara}) {M}px {M}px/{W}px {FOTO_H}px no-repeat;'
                  f'mask:url({mascara}) {M}px {M}px/{W}px {FOTO_H}px no-repeat"')
    rayo = '<div class="rayo"></div>' if v.get('rayo') else ''
    return (f'<div class="marco"{marco}><div class="lente"{lente_estilo}>{capas_html}'
            f'<div{hojas}><img alt="" src="../escenas/aion-28l/hojas.png"></div>{rayo}</div></div>')

def cabecera(derecha):
    return f'<div class="punto"></div><p class="marca">GAMÉ</p><p class="contador">{derecha}</p>'

def t(clase, contenido, modo, r, estilo='', dy=None):
    """Un texto con su modo de entrada. Todos salen juntos con la capa .textos."""
    d = {'sube': .6, 'lado': .65, 'enfoca': .7, 'escala': .6, 'aparece': .5, 'aprieta': .9}.get(modo, .6)
    dy = dy if dy is not None else (22 if clase in ('nombre', 'titulo') else 14)
    if modo == 'mascara':
        return (f'<p class="{clase} mascara" style="{estilo}"><span class="e-linea" style="--r:{r}s">{contenido}</span></p>')
    if modo == 'palabras':
        partes = contenido.split(' ')
        huecos = [0, .07, .12, .16, .19, .21]
        spans = ' '.join(f'<span class="e-sube" style="--r:{r + huecos[min(k, 5)]:.2f}s;--dy:{dy}px;--d:.6s">{w}</span>'
                         for k, w in enumerate(partes))
        return f'<p class="{clase}" style="{estilo}">{spans}</p>'
    return f'<p class="{clase} e-{modo}" style="{estilo};--r:{r}s;--dy:{dy}px;--dx:-36px;--d:{d}s">{contenido}</p>'

def contador_precio(precio, r):
    """El precio gira como un contador: cada dígito da una vuelta y cae en su número, de izquierda a derecha."""
    out, k = [], 0
    for ch in precio:
        if ch.isdigit():
            n = int(ch)
            tira = '<br>'.join(str(v % 10) for v in range(10 + n + 1))
            ancho_dig = ancho(ch, 76, 700, -.03)            # la rueda mide lo que mide su dígito final: sin huecos
            out.append(f'<span class="rueda" style="width:{ancho_dig:.1f}px"><span style="--r:{r + [0, .05, .09, .12, .14, .16, .17][min(k, 6)]:.2f}s;'
                       f'--n:{10 + n}">{tira}</span></span>')
            k += 1
        elif ch == ' ':
            out.append('<span class="esp"> </span>')
        else:
            out.append(f'<span>{ch}</span>')
    return f'<p class="precio contador-precio e-aparece" style="--r:{r}s;--d:.3s">{"".join(out)}</p>'

def digitos(numero, r):
    huecos = [0, .05, .09, .13, .16, .19, .21, .23, .25]
    out, k = [], 0
    for ch in numero:
        if ch == ' ':
            out.append('<span class="esp"> </span>')
            continue
        out.append(f'<span class="e-sube" style="--r:{r + huecos[min(k, 8)]:.2f}s;--dy:46px;--d:.7s">{ch}</span>')
        k += 1
    return f'<p class="numero">{"".join(out)}</p>'

def boton(r, contenido=None):
    c = contenido or ('<img alt="" src="../escenas/aion-28l/icono-whatsapp.png"><span>Cotizá por WhatsApp</span>')
    return f'<div class="boton e-sube" style="--r:{r}s;--dy:14px;--d:.6s;--s0:.96">{c}</div>'

def textos_producto(d, modo):
    tam = tam_nombre(d['nombre'], d['precio'])
    nombre_estilo = f'font-size:{tam}px;line-height:{tam + 4}px;top:{1150 + (84 - tam) * .6:.0f}px'
    m_nombre = {'palabras': 'palabras', 'aprieta': 'aprieta'}.get(modo, modo)
    m_resto = {'palabras': 'sube', 'aprieta': 'aparece', 'contador': 'sube'}.get(modo, modo)
    precio = (contador_precio(d['precio'], T0 + .5) if modo == 'contador'
              else t('precio', d['precio'], m_resto, T0 + .5, dy=18))
    desde = t('desde', 'DESDE', 'aparece', T0 + .5) if d.get('desde') else ''
    return ('<div class="textos">'
            + t('etiqueta', d['etiqueta'], m_resto, T0 + .35, dy=10)
            + t('nombre', d['nombre'], m_nombre if modo != 'contador' else 'sube', T0 + .43, nombre_estilo)
            + desde + precio
            + t('dato', d['dato'], 'aparece', T0 + .58)
            + boton(T0 + .64) + '</div>')

def seccion(contenido):
    return f'<section class="slide">\n{contenido}\n</section>'

def cerca_lejos(o, carpeta, lejos, cerca, filtro_lejos=None, filtro_cerca=None):
    """Pared detrás (se mueve menos); repisa y mochila juntas adelante, así la mochila no patina sobre su sombra."""
    return (capa(carpeta + 'fondo.png', o, lejos, filtro=filtro_lejos)
            + capa(carpeta + 'repisa.png', o, cerca)
            + capa(carpeta + 'producto.png', o, cerca, True, filtro_cerca))

def documento(apoyos):
    S = []
    quieta = (0, 0, 1, 0, 0, 1)
    # 01 portada: sale el sol
    o, c = apoyos['portada'], '../escenas/mochilas/portada/'
    S.append(seccion(
        foto(cerca_lejos(o, c, (0, 0, 1, 0, -6, 1.02), (0, 0, 1, 0, -10, 1.035)),
             dict(lente=('brightness(.64) saturate(.7) contrast(.94)', 'brightness(1) saturate(1) contrast(1)', 1.6), rayo=True))
        + cabecera('Mochilas Thule') + '<p class="titulo">De 28 a<br>16 litros.</p>'
        + '<div class="textos">'
        + t('etiqueta', 'DISTRIBUIDOR OFICIAL THULE', 'mascara', T0 + .45)
        + t('nombre', 'Siete mochilas', 'mascara', T0 + .53)
        + t('rango', '₡51 000 a ₡169 500', 'mascara', T0 + .6)
        + t('dato', 'De la más grande a la más compacta', 'aparece', T0 + .7)
        + boton(T0 + .74, '<span class="empuja">Deslizá →</span>') + '</div>'))
    # 02 Aion (aprobada): enfoque y acercamiento, capas de la foto original
    o, a = AION['apoyo'], '../escenas/aion-28l/'
    S.append(seccion(
        foto(capa(a + 'bosque.png', o, (0, 0, 1, 0, 0, 1.025)) + capa(a + 'pared.png', o, (0, 0, 1, 0, 0, 1.045))
             + capa(a + 'mochila.png', o, (0, 0, 1, 0, 0, 1.06), True),
             dict(lente=('blur(9px) brightness(1.04)', 'blur(0px) brightness(1)', 1.0)), a + 'sin-bosque.png', suave=False)
        + cabecera(f'02 / {TOTAL:02d}') + textos_producto(AION, 'sube')))
    planes = {
        'paramount': (dict(lente=('blur(5px)', 'blur(0px)', .8)), dict(lejos=(-14, 0, 1.04, 14, 0, 1.04), cerca=(-38, 0, 1.04, 38, 0, 1.04)), 'lado'),
        'chasm': (dict(), dict(lejos=(0, 0, 1, 0, 0, 1.03), cerca=(0, 0, 1, 0, 0, 1.05),
                               fl=('blur(0px)', 'blur(2.4px)', 1.3, T0 + .15), fc=('blur(14px)', 'blur(0px)', 1.2, T0 + .15)), 'enfoca'),
        'subterra': (dict(lente=('blur(6px)', 'blur(0px)', .9)), dict(lejos=(0, -22, 1.05, 0, 22, 1.05), cerca=(0, -22, 1.05, 0, 22, 1.05)), 'escala'),
        'indago': (dict(recorte=('inset(24% 30% 18% 30% round 56px)', 'inset(0% 0% 0% 0% round 0px)', 1.1)),
                   dict(lejos=(0, 0, 1.1, 0, 0, 1.0), cerca=(0, 0, 1.15, 0, 0, 1.0)), 'palabras'),
        'enroute': (dict(recorte=('inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 1.0)),
                    dict(lejos=(0, 56, 1.04, 0, 0, 1.04), cerca=(0, 56, 1.04, 0, 0, 1.04)), 'contador'),
        'lithos': (dict(lente=('blur(5px)', 'blur(0px)', .9), pulso=True),
                   dict(lejos=(0, 0, 1.1, 0, 0, 1.0), cerca=(0, 0, 1.17, 0, 0, 1.0)), 'aprieta'),
    }
    for i, m in enumerate(MOCHILAS):
        v, cam, modo = planes[m['clave']]
        o, c = apoyos[m['clave']], f'../escenas/mochilas/{m["clave"]}/'
        S.append(seccion(
            foto(cerca_lejos(o, c, cam['lejos'], cam['cerca'], cam.get('fl'), cam.get('fc')), v)
            + cabecera(f'{i + 3:02d} / {TOTAL:02d}') + textos_producto(m, modo)))
    # 09 cierre: el número es el protagonista
    o = apoyos['cierre']
    lineas = ['Distribuidor oficial Thule', 'Envíos por Correos de Costa Rica',
              'Retiro en Parabrisas Joan, 1 km al norte del Hospital San Carlos', 'Catálogo completo en el link de la bio']
    S.append(seccion(
        foto(capa('../escenas/mochilas/cierre/fondo.png', o, (0, 0, 1, 0, 0, 1.04)),
             dict(lente=('blur(9px) brightness(1.04)', 'blur(0px) brightness(1)', 1.0)))
        + cabecera(f'{TOTAL:02d} / {TOTAL:02d}')
        + '<div class="textos">'
        + t('titulo', 'Pedí por', 'mascara', T0, 'top:150px')
        + t('titulo', 'WhatsApp', 'mascara', T0 + .1, 'top:266px')
        + t('etiqueta', 'WHATSAPP · +506', 'aparece', T0 + .25, 'top:476px')
        + digitos(WHATSAPP, T0 + .3)
        + f'<div class="subraya" style="--r:{T0 + .62}s"></div>'
        + ''.join(t('info', l, 'aparece', T0 + .55, f'top:{1104 + k * 52}px') for k, l in enumerate(lineas))
        + '</div>'))
    return PLANTILLA.replace('{{SECCIONES}}', '\n'.join(S))

PLANTILLA = f"""<!DOCTYPE html>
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
.slide>*,.textos>*{{position:absolute}}
.textos{{left:0;top:0;width:100%;height:100%;animation:sale .3s {EO} {SALIDA}s forwards}}
.marco{{left:0;top:0;width:{W}px;height:{FOTO_H}px;overflow:hidden}}
.lente{{position:absolute;left:{-M}px;top:{-M}px;width:{W + 2 * M}px;height:{FOTO_H + 2 * M}px;isolation:isolate}}
.capa{{position:absolute;left:0;top:0;width:100%;height:100%;animation:camara {DUR}s linear both}}
.capa img{{position:absolute;left:0;top:0;display:block}}
.hojas{{position:absolute;left:0;top:0;width:{W + 2 * M}px;height:{FOTO_H + 2 * M}px;mix-blend-mode:multiply;opacity:.32}}
.hojas.suave{{opacity:.14}}
.hojas img{{position:absolute;left:-40px;top:-40px;animation:mece 2.5s {SENO} infinite}}
.rayo{{position:absolute;left:0;top:0;width:{W + 2 * M}px;height:{FOTO_H + 2 * M}px;mix-blend-mode:screen;
  background:linear-gradient(105deg, rgba(255,214,160,0) 30%, rgba(255,214,160,.5) 50%, rgba(255,214,160,0) 70%);
  animation:barre 2.2s {EIO} {T0 + .15}s both}}
.marca{{left:90px;top:52px;font-weight:800;font-size:40px;line-height:58px;letter-spacing:-.02em;color:{INK}}}
.punto{{left:64px;top:73px;width:16px;height:16px;border-radius:50%;background:{MAGENTA}}}
.contador{{right:56px;top:62px;font-weight:600;font-size:24px;line-height:34px;letter-spacing:.12em;color:{INK}}}
.titulo{{left:58px;top:150px;font-weight:800;font-size:124px;line-height:116px;letter-spacing:-.035em;color:{INK};white-space:nowrap}}
.etiqueta{{left:56px;top:1114px;font-weight:600;font-size:23px;line-height:30px;letter-spacing:.16em;color:{INK};white-space:nowrap}}
.desde{{right:58px;top:1106px;font-weight:600;font-size:20px;line-height:26px;letter-spacing:.16em;color:#5E5A55}}
.nombre{{left:52px;top:1150px;font-weight:700;font-size:84px;line-height:88px;letter-spacing:-.03em;color:{INK};white-space:nowrap}}
.dato{{left:56px;top:1262px;font-weight:400;font-size:29px;line-height:38px;color:#5E5A55;white-space:nowrap}}
.precio{{right:56px;top:1128px;font-weight:700;font-size:76px;line-height:84px;letter-spacing:-.03em;color:{INK};white-space:nowrap}}
.rango{{right:56px;top:1150px;font-weight:600;font-size:36px;line-height:44px;letter-spacing:-.01em;color:{INK};white-space:nowrap}}
.boton{{right:40px;top:1234px;height:64px;padding:0 30px 0 22px;border-radius:16px;background:#141414;color:#FFFFFF;
  display:flex;align-items:center;gap:16px;font-weight:500;font-size:29px;white-space:nowrap}}
.boton img{{width:40px;height:40px;display:block}}
.boton span{{padding-top:3px}}
.empuja{{display:inline-block;padding-left:8px;animation:empuja .7s {EIO} 2.4s both}}
.numero{{left:52px;top:500px;font-weight:700;font-size:172px;line-height:190px;letter-spacing:-.04em;color:{INK};white-space:nowrap}}
.numero span,.nombre span{{display:inline-block}}
.esp{{width:.28em}}
.subraya{{left:60px;top:704px;width:600px;height:14px;background:{MAGENTA};border-radius:7px;clip-path:inset(0 100% 0 0 round 7px);
  animation:revela .7s {EO} var(--r) forwards}}
.info{{left:56px;font-weight:400;font-size:30px;line-height:40px;color:#3D3A36;white-space:nowrap}}
.mascara{{overflow:hidden;padding:.22em 0;margin-top:-.22em}}
.e-linea{{display:inline-block;animation:linea .75s {EO} var(--r) both}}
.e-sube{{animation:sube var(--d) {EO} var(--r) both}}
.e-lado{{animation:lado var(--d) {EO} var(--r) both}}
.e-enfoca{{animation:enfoca-t var(--d) {EO} var(--r) both}}
.e-escala{{transform-origin:left center;animation:escala var(--d) {EO} var(--r) both}}
.precio.e-escala,.rango.e-escala{{transform-origin:right center}}
.e-aparece{{animation:aparece var(--d) {EO} var(--r) both}}
.e-aprieta{{animation:aprieta var(--d) {EO} var(--r) both}}
.contador-precio span{{display:inline-block;vertical-align:top}}
.contador-precio .rueda{{display:inline-flex;justify-content:center;height:84px;overflow:hidden}}
.rueda>span{{line-height:84px;text-align:center;animation:rueda 1.1s {EO} var(--r) both}}
@keyframes camara{{0%{{transform:translate(var(--x0),var(--y0)) scale(var(--s0));animation-timing-function:{SENO}}}
  {SALIDA / DUR * 100:.1f}%{{transform:translate(var(--x1),var(--y1)) scale(var(--s1));animation-timing-function:{EIO}}}
  100%{{transform:translate(var(--x0),var(--y0)) scale(var(--s0))}}}}
@keyframes filtro{{from{{filter:var(--f0)}}to{{filter:var(--f1)}}}}
@keyframes vuelve-filtro{{from{{filter:var(--f1)}}to{{filter:var(--f0)}}}}
@keyframes recorte{{from{{clip-path:var(--c0)}}to{{clip-path:var(--c1)}}}}
@keyframes vuelve-recorte{{from{{clip-path:var(--c1)}}to{{clip-path:var(--c0)}}}}
@keyframes pulso{{0%,100%{{transform:translate(0,0) rotate(0)}}22%{{transform:translate(4px,-3px) rotate(.14deg)}}
  47%{{transform:translate(-3px,3px) rotate(-.12deg)}}73%{{transform:translate(3px,1px) rotate(.09deg)}}}}
@keyframes barre{{from{{transform:translateX(-110%)}}to{{transform:translateX(110%)}}}}
@keyframes mece{{0%,100%{{transform:translate(0,0) rotate(0)}}50%{{transform:translate(18px,9px) rotate(.8deg)}}}}
@keyframes sube{{from{{opacity:0;transform:translateY(var(--dy)) scale(var(--s0,1))}}}}
@keyframes lado{{from{{opacity:0;transform:translateX(var(--dx))}}}}
@keyframes enfoca-t{{from{{opacity:0;filter:blur(12px)}}}}
@keyframes escala{{from{{opacity:0;transform:scale(.92)}}}}
@keyframes aparece{{from{{opacity:0}}}}
@keyframes aprieta{{from{{opacity:0;letter-spacing:.32em}}}}
@keyframes linea{{from{{transform:translateY(145%)}}}}
@keyframes rueda{{from{{transform:translateY(0)}}to{{transform:translateY(calc(var(--n) * -84px))}}}}
@keyframes sale{{to{{opacity:0}}}}
@keyframes empuja{{50%{{transform:translateX(10px)}}}}
@keyframes revela{{to{{clip-path:inset(0 0 0 0 round 7px)}}}}
</style>
</head>
<body>
{{{{SECCIONES}}}}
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
