#!/usr/bin/env python3
"""
Versión animada de los carruseles de Instagram de GAMÉ: una lámina = un clip de 5 s (1080 x 1350).

  python3 instagram/generar_video.py      -> instagram/video/*.html (láminas con animación CSS)
  node instagram/render_video.js SALIDA   -> SALIDA/<carrusel>/<carrusel>-NN.mp4

Usa los mismos datos y posiciones que generar.py (los precios se cambian allá).

Coreografía (criterios de Emil Kowalski, skills animate + choreograph):
  - Producto: la foto es la protagonista (sube 56 px, de 0.96 a 1 de escala, 800 ms).
    Etiqueta + nombre entran juntos 150 ms después; precio 120 ms más tarde (huecos que se acortan).
    El número de fondo y el dato solo aparecen con fundido. Encabezado y franja de color, quietos.
  - Portada: el titular ya está desde el primer cuadro (sirve de miniatura); el aro se dibuja
    y los productos suben uno tras otro. "Deslizá →" hace un solo empujón a los 2,4 s.
  - Cierre: titular, número de WhatsApp (el que más viaja) y el aro que termina con el número.
  - Curvas: cubic-bezier(0.23, 1, 0.32, 1) para entrar y salir; (0.77, 0, 0.175, 1) para el
    dibujo del aro; lineal para la deriva lenta de la foto mientras se sostiene.
  - Al final todo sale a la vez (300 ms) y el clip vuelve al estado del primer cuadro,
    así el loop de Instagram no corta.
"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generar as g

DUR = 5.0      # segundos por clip
T0 = 0.15      # inicio de la entrada
SALIDA = 4.4   # inicio de la salida
VIDEO = os.path.join(g.OUT, 'video')

# ---------- portada: los productos de la fila, por separado ----------
PARTES = {}
_fila = g.fila

def fila_partes(clave, partes, alto=380, ancho=900, sep=40):
    ims = [g.ajustar(g.recorte(ruta, caja), 2000, alto * rel, maxup=2) for ruta, rel, caja in partes]
    total = sum(i.width for i in ims) + sep * (len(ims) - 1)
    if total > ancho:
        f = ancho / total
        ims = [i.resize((round(i.width * f), round(i.height * f)), g.Image.LANCZOS) for i in ims]
        sep = round(sep * f)
    alto_fila = max(i.height for i in ims)
    ancho_fila = sum(i.width for i in ims) + sep * (len(ims) - 1)
    salida, x = [], 0
    for n, im in enumerate(ims):
        nombre = g.guardar(im, f'{clave}-{n + 1}')
        salida.append((nombre, x, alto_fila - im.height, im.width, im.height))
        x += im.width + sep
    return salida, ancho_fila, alto_fila

def fila_con_partes(clave, partes, alto=380, ancho=900, sep=40):
    PARTES[clave] = fila_partes(clave, partes, alto, ancho, sep)
    return _fila(clave, partes, alto, ancho, sep)

g.fila = fila_con_partes

# ---------- piezas ----------
def caja(x, y, w, h):
    return f'left:{x}px;top:{y}px;width:{w}px;height:{h}px;'

def anim(clase, extra=''):
    return f'class="{clase}" style="{extra}"'

def texto(x, y, w, txt, clase, estilo='', anima=None):
    """anima = (retraso s, desplazamiento px, duración s) o 'fade' (retraso, duración)."""
    vars_ = ''
    if estilo and not estilo.endswith(';'):
        estilo += ';'
    if anima:
        r, dy, d = anima
        vars_ = f'--r:{r}s;--dy:{dy}px;--d:{d}s;'
        clase += ' entra'
    return f'<p class="{clase}" style="left:{x}px;top:{y}px;width:{w}px;{estilo}{vars_}">{txt}</p>'

def arco(cx, cy, d, desde, hasta, retraso, dur=1.1, grosor=14):
    """Aro magenta que se dibuja: arco visible entre dos ángulos (grados, 0 = derecha, sentido antihorario en pantalla)."""
    r = d / 2 - grosor / 2
    p = lambda a: (cx + r * math.cos(math.radians(a)), cy - r * math.sin(math.radians(a)))
    (x1, y1), (x2, y2) = p(desde), p(hasta)
    grande = 1 if (hasta - desde) % 360 > 180 else 0
    return (f'<svg class="aro" viewBox="0 0 {g.W} {g.H}" style="left:0;top:0;width:{g.W}px;height:{g.H}px">'
            f'<path pathLength="1" d="M{x1:.1f} {y1:.1f} A{r:.1f} {r:.1f} 0 {grande} 0 {x2:.1f} {y2:.1f}" '
            f'style="--r:{retraso}s;--d:{dur}s" fill="none" stroke="{g.MAGENTA}" stroke-width="{grosor}"/></svg>')

def aro_quieto(x, y, d):
    return f'<div class="shape" style="{caja(x, y, d, d)}border:14px solid {g.MAGENTA};border-radius:50%;box-sizing:border-box"></div>'

def cabecera(n, total, tinta, derecha=None):
    d = derecha if derecha else f'{n:02d} / {total:02d}'
    return (f'<div class="shape" style="{caja(64, 74, 16, 16)}background:{g.MAGENTA};border-radius:50%"></div>'
            + texto(90, 52, 300, 'GAMÉ', 'marca', f'color:{tinta}')
            + texto(616, 62, 400, g.esc(d), 'contador', f'color:{tinta};text-align:right'))

def foto(nombre, x, y, w, h, alt, retraso, dy, s0=.96, dur=.8):
    return (f'<div class="foto entra" style="{caja(x, y, w, h)}--r:{retraso}s;--dy:{dy}px;--s0:{s0};--d:{dur}s">'
            f'<img alt="{g.esc(alt)}" src="../img/{nombre}"></div>')

# ---------- láminas ----------
def lamina_producto(p, n, total):
    color = p['color']; claro = g.lum(color) > .42
    tinta = g.INK if claro else '#FFFFFF'
    suave = g.mezcla(color, tinta, .72)
    h = [f'<div class="shape" style="{caja(0, 0, g.W, g.STAGE)}background:#FFFFFF"></div>']
    if p.get('fantasma'):
        h.append(f'<p class="fantasma aparece" style="left:36px;top:96px;width:1000px;--r:{T0}s;--d:.7s">{g.esc(p["fantasma"])}</p>')
    if p.get('aro'):
        h.append(aro_quieto(-380, 150, 760))  # continúa el aro de la portada: no se mueve
    nombre, iw, ih = p['img']
    if p.get('ambiente'):
        x, y = (g.W - iw) // 2, 120
    else:
        x, y = (g.W - iw) // 2 + (90 if p.get('fantasma') else 0), 540 - ih // 2 + 20
        x = min(x, g.W - 40 - iw)
    h.append(foto(nombre, x, y, iw, ih, p['nombre'], T0, 56))
    h.append(cabecera(n, total, g.INK))
    h.append(f'<div class="shape" style="{caja(0, g.STAGE, g.W, g.BAND)}background:{color}"></div>')
    h.append(texto(64, 1006, 952, g.esc(p['etiqueta']), 'etiqueta', f'color:{suave}', (T0 + .15, 10, .6)))
    largo = len(p['nombre']) > 17
    h.append(texto(64, 1048, 952, g.esc(p['nombre']), 'nombre' + (' largo' if largo else ''), f'color:{tinta}', (T0 + .15, 22, .65)))
    h.append(f'<p class="dato aparece" style="left:64px;top:1252px;width:620px;color:{suave};--r:{T0 + .27}s;--d:.5s">{g.esc(p["dato"])}</p>')
    h.append(texto(596, 1226, 420, g.esc(p['precio']), 'precio', f'color:{tinta};text-align:right', (T0 + .27, 16, .6)))
    return h

def lamina_portada(c, total):
    h = [f'<div class="shape" style="{caja(0, 0, g.W, g.STAGE)}background:#FFFFFF"></div>']
    h.append(arco(1080, 530, 760, 90, 270, T0, 1.1))  # mitad visible: de arriba, por la izquierda, hasta abajo
    h.append(texto(60, 150, 960, '<br>'.join(g.esc(l) for l in c['titulo']), 'titulo', f'color:{g.INK}'))
    partes, ancho_fila, alto_fila = PARTES[os.path.splitext(c['fila'][0])[0]]
    x0, y0 = g.W - 64 - ancho_fila, 930 - alto_fila
    alto_max = max(pt[4] for pt in partes)
    retrasos = [T0 + .1, T0 + .22, T0 + .31]  # huecos de 120 y 90 ms
    for i, (nombre, x, y, w, hh) in enumerate(partes):
        h.append(foto(nombre, x0 + x, y0 + y, w, hh, c['alt'], retrasos[i], round(36 + 32 * hh / alto_max)))
    h.append(cabecera(1, total, g.INK, c['arriba']))
    h.append(f'<div class="shape" style="{caja(0, g.STAGE, g.W, g.BAND)}background:{g.MAGENTA}"></div>')
    h.append(texto(64, 1006, 952, g.esc(c['etiqueta']), 'etiqueta', 'color:#FFD3E0'))
    h.append(texto(64, 1048, 952, g.esc(c['bajada']), 'nombre medio', 'color:#FFFFFF'))
    h.append(texto(64, 1252, 640, g.esc(c['marcas']), 'dato', 'color:#FFD3E0'))
    h.append('<p class="desliza empuja" style="left:616px;top:1244px;width:400px;color:#FFFFFF;text-align:right">Deslizá →</p>')
    return h

def lamina_cierre(c, total):
    h = [f'<div class="shape" style="{caja(0, 0, g.W, g.H)}background:{g.INK}"></div>']
    # visible: desde el borde derecho, por arriba a la izquierda, hasta el borde inferior
    cx, cy, r = 1150, 1540, 443
    a1 = 180 - math.degrees(math.asin((cy - 1100) / r))      # ~ junto al borde derecho
    a2 = 180 - math.degrees(math.asin((cy - 1362) / r))      # ~ junto al borde inferior
    h.append(arco(cx, cy, 900, a1, a2, T0 + .1, 1.1))  # termina junto con el número
    h.append(cabecera(total, total, '#FFFFFF'))
    h.append(texto(60, 250, 960, 'Pedí por', 'titulo', 'color:#FFFFFF', (T0, 18, .65)))
    h.append(texto(60, 372, 960, 'WhatsApp', 'titulo', 'color:#FFFFFF', (T0 + .1, 18, .65)))
    h.append(f'<p class="etiqueta aparece" style="left:64px;top:560px;width:900px;color:#9B9893;--r:{T0 + .22}s;--d:.5s">WHATSAPP · +506</p>')
    h.append(texto(56, 596, 1000, g.WHATSAPP, 'numero', f'color:{g.MAGENTA}', (T0 + .28, 32, .8)))
    h.append(f'<div class="shape aparece" style="{caja(64, 838, 952, 2)}background:#3A3936;--r:{T0 + .45}s;--d:.5s"></div>')
    lineas = ['Envíos por Correos de Costa Rica',
              'Retiro en Parabrisas Joan, 1 km al norte del Hospital San Carlos',
              'Catálogo completo en el link de la bio']
    if c.get('oficial'):
        lineas.insert(0, 'Distribuidor oficial Thule')
    for i, l in enumerate(lineas):  # un solo tiempo: entran juntas
        h.append(texto(64, 878 + i * 52, 900, g.esc(l), 'info', 'color:#E9E6E1', (T0 + .45, 8, .55)))
    return h

CSS = g.CSS + f"""
.slide p{{position:absolute}}
.foto img{{width:100%;height:100%;display:block;animation:deriva {DUR - T0}s linear {T0}s both}}
.aro{{position:absolute;overflow:visible;pointer-events:none}}
.aro path{{stroke-dasharray:1;stroke-dashoffset:1;
  animation:traza var(--d) cubic-bezier(0.77,0,0.175,1) var(--r) forwards, sale .3s cubic-bezier(0.23,1,0.32,1) {SALIDA}s forwards}}
.entra{{animation:sube var(--d) cubic-bezier(0.23,1,0.32,1) var(--r) both, baja .3s cubic-bezier(0.23,1,0.32,1) {SALIDA}s forwards}}
.aparece{{animation:aparece var(--d) cubic-bezier(0.23,1,0.32,1) var(--r) both, sale .3s cubic-bezier(0.23,1,0.32,1) {SALIDA}s forwards}}
.empuja{{animation:empuja .7s cubic-bezier(0.77,0,0.175,1) 2.4s both}}
@keyframes sube{{from{{opacity:0;transform:translateY(var(--dy)) scale(var(--s0,1))}}}}
@keyframes aparece{{from{{opacity:0}}}}
@keyframes baja{{to{{opacity:0;transform:translateY(calc(var(--dy) * .35))}}}}
@keyframes sale{{to{{opacity:0}}}}
@keyframes traza{{to{{stroke-dashoffset:0}}}}
@keyframes deriva{{from{{transform:scale(1)}}to{{transform:scale(1.03)}}}}
@keyframes empuja{{50%{{transform:translateX(10px)}}}}
"""

def documento(c):
    total = len(c['productos']) + 2
    secciones = [lamina_portada(c, total)]
    for i, p in enumerate(c['productos']):
        secciones.append(lamina_producto(dict(p, aro=(i == 0)), i + 2, total))
    secciones.append(lamina_cierre(c, total))
    cuerpo = '\n'.join(f'<section class="slide">\n' + '\n'.join(s) + '\n</section>' for s in secciones)
    return f"""<!DOCTYPE html>
<html lang="es-CR">
<head>
<meta charset="utf-8">
<title>GAMÉ · {g.esc(c['doc'])} · animado</title>
<meta name="duracion" content="{DUR}">
{g.GOOGLE}
<style>{CSS}</style>
</head>
<body>
{cuerpo}
</body>
</html>
"""

if __name__ == '__main__':
    os.makedirs(VIDEO, exist_ok=True)
    for c in g.carruseles():
        with open(os.path.join(VIDEO, c['archivo'] + '.html'), 'w', encoding='utf-8') as f:
            f.write(documento(c))
        print(c['archivo'], len(c['productos']) + 2, 'láminas')
