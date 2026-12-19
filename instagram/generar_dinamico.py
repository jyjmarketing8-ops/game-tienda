#!/usr/bin/env python3
"""
Carruseles de GAMÉ, versión "dinámica": fondo a pantalla completa en el color del producto,
luz que deriva detrás, aro magenta que se dibuja y gira, producto que entra y flota, precio en pastilla.
Todo el texto en League Spartan. Un clip de 5 s por lámina (1080 x 1350).

  python3 instagram/generar_dinamico.py [1-navidad ...]  -> instagram/video/<carrusel>-dinamico.html
  node instagram/render_video.js SALIDA 1-navidad-dinamico.html

Coreografía (skills animate + choreograph de Emil Kowalski):
  Lead      foto del producto: sube 90 px, de 0.9 a 1 de escala y de -4° a 0°, 900 ms.
  Support   etiqueta + nombre a los +200 ms; pastilla de precio a los +320 ms (huecos que se acortan).
            La sombra aparece junto con la foto y aterriza con ella.
  Deco      dato y aro: solo fundido o movimiento constante (lineal).
  Static    fondo y encabezado (la luz deriva, pero en un ciclo que cierra a los 5 s).
  Curvas    cubic-bezier(0.23, 1, 0.32, 1) para entrar y salir; (0.77, 0, 0.175, 1) para dibujar
            el aro; easeInOutSine (0.37, 0, 0.63, 1, de easings.net) para flotar; lineal para lo constante.
  Loop      a los 4,45 s todo sale a la vez (300 ms) y el clip termina igual que empieza.
"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generar_video as gv   # reutiliza la fila de la portada separada en productos
g = gv.g

DUR, T0, SALIDA = 5.0, 0.1, 4.45
W, H = g.W, g.H
EO = 'cubic-bezier(0.23, 1, 0.32, 1)'
EIO = 'cubic-bezier(0.77, 0, 0.175, 1)'
SENO = 'cubic-bezier(0.37, 0, 0.63, 1)'

def rgba(hexc, a):
    r, gg, b = (int(hexc[i:i + 2], 16) for i in (1, 3, 5))
    return f'rgba({r},{gg},{b},{a})'

def fondo(base, luz, cx, cy, radio=820):
    """Color a pantalla completa + luz radial que deriva (transform) + base sólida abajo para el texto."""
    return (f'<div class="shape" style="left:0;top:0;width:{W}px;height:{H}px;background:{base}"></div>'
            f'<div class="luz" style="left:{cx - radio}px;top:{cy - radio}px;width:{radio * 2}px;height:{radio * 2}px;'
            f'background:radial-gradient(circle, {luz} 0%, {rgba(luz, .55)} 28%, {rgba(luz, 0)} 62%)"></div>')

def piso(base, desde=860):
    return (f'<div class="shape" style="left:0;top:{desde}px;width:{W}px;height:{H - desde}px;'
            f'background:linear-gradient(to bottom, {rgba(base, 0)} 0%, {base} 34%)"></div>')

def aro(cx, cy, d, retraso, arco=300, giro=40, grosor=14):
    r = d / 2 - grosor / 2
    a = math.radians(arco)
    x2, y2 = d / 2 + r * math.cos(a), d / 2 - r * math.sin(a)
    return (f'<svg class="aro" viewBox="0 0 {d} {d}" style="left:{cx - d / 2}px;top:{cy - d / 2}px;width:{d}px;height:{d}px;--giro:{giro}deg">'
            f'<path pathLength="1" d="M{d / 2 + r:.1f} {d / 2:.1f} A{r:.1f} {r:.1f} 0 {1 if arco > 180 else 0} 0 {x2:.1f} {y2:.1f}" '
            f'style="--r:{retraso}s" fill="none" stroke="{g.MAGENTA}" stroke-width="{grosor}" stroke-linecap="round"/></svg>')

def producto_img(nombre, cx, cy, w, h, alt, retraso, dy=90, rot=-4, s0=.9, dur=.9, sombra=True, fase=0):
    x, y = round(cx - w / 2), round(cy - h / 2)
    s = ''
    if sombra:
        sw = round(w * .72)
        s = (f'<div class="sombra entra" style="left:{round(cx - sw / 2)}px;top:{y + h - 26}px;width:{sw}px;height:46px;'
             f'--r:{retraso + .25}s;--dy:0px;--s0:.7;--d:.7s"><i style="animation-delay:{-fase}s"></i></div>')
    return s + (f'<div class="foto entra" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;'
                f'--r:{retraso}s;--dy:{dy}px;--s0:{s0};--rot:{rot}deg;--d:{dur}s">'
                f'<div class="flota" style="animation-delay:{-fase}s"><img alt="{g.esc(alt)}" src="../img/{nombre}"></div></div>')

def texto(x, y, w, txt, clase, estilo, anima=None):
    v = ''
    if anima:
        r, dy, d = anima
        v = f'--r:{r}s;--dy:{dy}px;--d:{d}s;'
        clase += ' entra'
    return f'<p class="{clase}" style="left:{x}px;top:{y}px;width:{w}px;{estilo};{v}">{txt}</p>'

def cabecera(n, total, tinta, derecha=None):
    d = derecha if derecha else f'{n:02d} / {total:02d}'
    return (f'<div class="shape" style="left:64px;top:74px;width:16px;height:16px;background:{g.MAGENTA};border-radius:50%"></div>'
            + texto(90, 52, 300, 'GAMÉ', 'marca', f'color:{tinta}')
            + texto(616, 62, 400, g.esc(d), 'contador', f'color:{tinta};text-align:right'))

def ajustar(w, h, mw, mh):
    s = min(mw / w, mh / h, 1)
    return round(w * s), round(h * s)

def colores(base):
    claro = g.lum(base) > .42
    tinta = g.INK if claro else '#FFFFFF'
    return tinta, g.mezcla(base, tinta, .72), g.mezcla(base, '#FFFFFF', .62)

# ---------- láminas ----------
def lamina_producto(p, n, total):
    base = p['color']
    tinta, suave, luz = colores(base)
    cx, cy = 540, 575
    h = [fondo(base, luz, cx, cy)]
    h.append(aro(cx, cy, 700, T0, giro=36))
    h.append(piso(base))
    nombre, iw, ih = p['img']
    w, hh = ajustar(iw, ih, 680, 580)
    if p.get('ambiente'):
        h.append(f'<div class="foto entra marco" style="left:{cx - 300}px;top:{cy - 340}px;width:600px;height:680px;'
                 f'--r:{T0}s;--dy:90px;--s0:.9;--rot:-4deg;--d:.9s"><div class="flota"><img alt="{g.esc(p["nombre"])}" '
                 f'src="../img/{nombre}" style="object-fit:cover"></div></div>')
    else:
        h.append(producto_img(nombre, cx, cy, w, hh, p['nombre'], T0))
    h.append(cabecera(n, total, tinta))
    h.append(texto(64, 1030, 952, g.esc(p['etiqueta']), 'etiqueta', f'color:{suave}', (T0 + .2, 12, .6)))
    largo = len(p['nombre']) > 17
    h.append(texto(64, 1072, 952, g.esc(p['nombre']), 'nombre' + (' largo' if largo else ''), f'color:{tinta}', (T0 + .2, 26, .7)))
    h.append(f'<p class="dato aparece" style="left:64px;top:1236px;width:560px;color:{suave};--r:{T0 + .32}s;--d:.5s">{g.esc(p["dato"])}</p>')
    h.append(f'<p class="pastilla entra" style="right:64px;top:1206px;--r:{T0 + .32}s;--dy:18px;--s0:.92;--d:.6s">{g.esc(p["precio"])}</p>')
    return h

def lamina_portada(c, total):
    base, luz = g.MAGENTA, '#FF8FB0'
    cx, cy = 540, 820
    h = [fondo(base, luz, cx, cy, 760)]
    h.append(aro(cx, cy, 560, T0, giro=36))
    h.append(piso(base, 1000))
    partes, ancho_fila, alto_fila = gv.PARTES[os.path.splitext(c['fila'][0])[0]]
    esc = min(1, 600 / ancho_fila, 470 / alto_fila)
    x0, y0 = cx - ancho_fila * esc / 2, 1040 - alto_fila * esc
    alto_max = max(pt[4] for pt in partes)
    retrasos = [T0 + .1, T0 + .22, T0 + .31]      # huecos de 120 y 90 ms
    for i, (nombre, x, y, w, hh) in enumerate(partes):
        pw, ph = w * esc, hh * esc
        h.append(producto_img(nombre, x0 + (x + w / 2) * esc, y0 + (y + hh / 2) * esc, round(pw), round(ph), c['alt'],
                              retrasos[i], dy=round(60 + 40 * hh / alto_max), rot=(-4, 3, -3)[i], fase=i * .4))
    h.append(cabecera(1, total, '#FFFFFF', c['arriba']))
    # El titular está desde el primer cuadro: es la miniatura del post.
    h.append(texto(60, 140, 960, '<br>'.join(g.esc(l) for l in c['titulo']), 'titulo', 'color:#FFFFFF'))
    h.append(texto(64, 1100, 700, g.esc(c['bajada']), 'bajada', 'color:#FFFFFF', (T0 + .35, 16, .6)))
    h.append(f'<p class="dato aparece" style="left:64px;top:1236px;width:600px;color:#FFD3E0;--r:{T0 + .45}s;--d:.5s">{g.esc(c["marcas"])}</p>')
    h.append(f'<p class="pastilla clara entra" style="right:64px;top:1206px;--r:{T0 + .45}s;--dy:18px;--s0:.92;--d:.6s">'
             f'<span class="empuja">Deslizá →</span></p>')
    return h

def lamina_cierre(c, total):
    base = g.INK
    h = [fondo(base, '#7A1236', 900, 1180, 900)]
    h.append(aro(980, 1300, 620, T0 + .1, giro=36))
    h.append(cabecera(total, total, '#FFFFFF'))
    h.append(texto(60, 210, 960, 'Pedí por', 'titulo', 'color:#FFFFFF', (T0, 22, .7)))
    h.append(texto(60, 332, 960, 'WhatsApp', 'titulo', 'color:#FFFFFF', (T0 + .1, 22, .7)))
    h.append(f'<p class="etiqueta aparece" style="left:64px;top:540px;width:900px;color:#9B9893;--r:{T0 + .22}s;--d:.5s">WHATSAPP · +506</p>')
    h.append(texto(56, 576, 1000, g.WHATSAPP, 'numero', 'color:#FFFFFF', (T0 + .28, 36, .85)))
    h.append(f'<div class="subraya" style="left:64px;top:776px;width:600px;height:14px;--r:{T0 + .55}s"></div>')
    lineas = ['Envíos por Correos de Costa Rica',
              'Retiro en Parabrisas Joan, 1 km al norte del Hospital San Carlos',
              'Catálogo completo en el link de la bio']
    if c.get('oficial'):
        lineas.insert(0, 'Distribuidor oficial Thule')
    for i, l in enumerate(lineas):  # un solo tiempo: entran juntas
        h.append(texto(64, 860 + i * 52, 900, g.esc(l), 'info', 'color:#E9E6E1', (T0 + .5, 10, .6)))
    return h

FUENTE = "'League Spartan',sans-serif"
LIGA = ('<link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;600;700;800&display=swap" '
        'rel="stylesheet">')

CSS = g.CSS + f"""
.slide p{{position:absolute}}
.slide p,.slide p *{{font-family:{FUENTE}}}
.slide .marca{{font-weight:800;font-size:40px;line-height:58px;letter-spacing:-.02em}}
.slide .contador{{font-weight:600;font-size:24px;line-height:34px;letter-spacing:.12em}}
.slide .etiqueta{{font-weight:600;font-size:24px;line-height:32px;letter-spacing:.16em}}
.slide .titulo{{font-weight:800;font-size:124px;line-height:116px;letter-spacing:-.035em;word-spacing:0}}
.slide .nombre{{font-weight:700;font-size:84px;line-height:88px;letter-spacing:-.025em;word-spacing:0}}
.slide .nombre.largo{{font-size:70px;line-height:74px}}
.slide .dato{{font-weight:400;font-size:29px;line-height:38px}}
.slide .info{{font-weight:400;font-size:31px;line-height:40px}}
.slide .numero{{font-weight:700;font-size:172px;line-height:190px;letter-spacing:-.04em}}
.slide{{background:#000}}
.luz{{position:absolute;animation:deriva {DUR}s ease-in-out both}}
.aro{{position:absolute;overflow:visible;animation:gira {DUR}s linear both, sale .3s {EO} {SALIDA}s forwards}}
.aro path{{stroke-dasharray:1;stroke-dashoffset:1;animation:traza 1.1s {EIO} var(--r) forwards}}
.foto img{{width:100%;height:100%;display:block}}
.flota{{width:100%;height:100%;animation:flota 2.5s {SENO} infinite}}
.marco .flota{{border-radius:28px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.28)}}
.sombra i{{display:block;width:100%;height:100%;border-radius:50%;background:radial-gradient(closest-side, rgba(0,0,0,.34), rgba(0,0,0,0));
  animation:sombra 2.5s {SENO} infinite}}
.bajada{{font-weight:600;font-size:40px;line-height:50px}}
.pastilla{{font-weight:700;font-size:48px;line-height:56px;letter-spacing:-.02em;white-space:nowrap;
  padding:14px 34px;border-radius:999px;background:{g.MAGENTA};color:#FFFFFF}}
.pastilla.clara{{background:#FFFFFF;color:{g.MAGENTA};font-size:34px;line-height:44px;padding:16px 30px;top:1212px!important}}
.empuja{{display:inline-block;animation:empuja .7s {EIO} 2.4s both}}
.subraya{{position:absolute;background:{g.MAGENTA};border-radius:7px;clip-path:inset(0 100% 0 0 round 7px);
  animation:revela .7s {EO} var(--r) forwards, sale .3s {EO} {SALIDA}s forwards}}
.entra{{animation:sube var(--d) {EO} var(--r) both, baja .3s {EO} {SALIDA}s forwards}}
.aparece{{animation:aparece var(--d) {EO} var(--r) both, sale .3s {EO} {SALIDA}s forwards}}
@keyframes sube{{from{{opacity:0;transform:translateY(var(--dy)) scale(var(--s0,1)) rotate(var(--rot,0deg))}}}}
@keyframes aparece{{from{{opacity:0}}}}
@keyframes baja{{to{{opacity:0;transform:translateY(calc(var(--dy) * .3))}}}}
@keyframes sale{{to{{opacity:0}}}}
@keyframes traza{{to{{stroke-dashoffset:0}}}}
@keyframes gira{{from{{transform:rotate(-90deg)}}to{{transform:rotate(calc(-90deg + var(--giro)))}}}}
@keyframes deriva{{0%,100%{{transform:translate(0,0)}}50%{{transform:translate(46px,-28px)}}}}
@keyframes flota{{0%,100%{{transform:translateY(0)}}50%{{transform:translateY(-14px)}}}}
@keyframes sombra{{0%,100%{{transform:scale(1);opacity:1}}50%{{transform:scale(.9);opacity:.7}}}}
@keyframes empuja{{50%{{transform:translateX(10px)}}}}
@keyframes revela{{to{{clip-path:inset(0 0 0 0 round 7px)}}}}
"""

def documento(c):
    total = len(c['productos']) + 2
    secciones = [lamina_portada(c, total)]
    for i, p in enumerate(c['productos']):
        secciones.append(lamina_producto(p, i + 2, total))
    secciones.append(lamina_cierre(c, total))
    cuerpo = '\n'.join('<section class="slide">\n' + '\n'.join(s) + '\n</section>' for s in secciones)
    return f"""<!DOCTYPE html>
<html lang="es-CR">
<head>
<meta charset="utf-8">
<title>GAMÉ · {g.esc(c['doc'])} · dinámico</title>
<meta name="duracion" content="{DUR}">
{LIGA}
<style>{CSS}</style>
</head>
<body>
{cuerpo}
</body>
</html>
"""

if __name__ == '__main__':
    pedidos = sys.argv[1:]
    os.makedirs(gv.VIDEO, exist_ok=True)
    for c in g.carruseles():
        if pedidos and c['archivo'] not in pedidos:
            continue
        with open(os.path.join(gv.VIDEO, c['archivo'] + '-dinamico.html'), 'w', encoding='utf-8') as f:
            f.write(documento(c))
        print(c['archivo'] + '-dinamico.html', len(c['productos']) + 2, 'láminas')
