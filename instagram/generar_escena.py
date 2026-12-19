#!/usr/bin/env python3
"""
Lámina "escena realista": la foto de ambiente se separa en capas y se anima como una cámara de verdad.

  python3 instagram/generar_escena.py instagram/escenas/aion-28l/fuente/lamina.jpg instagram/escenas/aion-28l/fuente/recorte-adobe.png
    FOTO     la lámina completa de 1122 x 1402 (foto arriba, franja clara abajo con el texto)
    RECORTE  la mochila sin fondo, del mismo tamaño que FOTO (quitado con Adobe Photoshop)
  -> instagram/escenas/aion-28l/*.png  y  instagram/video/escena-aion-28l.html
  node instagram/render_video.js SALIDA escena-aion-28l.html

Capas (de atrás hacia adelante), todas se acercan desde el punto donde la mochila toca la repisa:
  bosque   la foto entera, se acerca 2,5 %       (lejos: se mueve poco)
  pared    pared y repisa con el hueco del bosque y sin la mochila (rellenada), 4,5 %
  mochila  el recorte, 6 %                         (cerca: se mueve más)
Como cada capa crece desde el mismo punto y la de adelante crece más, nunca se descubre nada que
no exista: el hueco del bosque se achica y la mochila tapa su propio lugar en la pared.

Coreografía (skills animate + choreograph de Emil Kowalski), 5 s en loop:
  Lead     enfoque: la foto pasa de desenfocada a nítida en 1 s (ease-out).
  Support  etiqueta, nombre, precio, dato y botón de WhatsApp, con huecos que se acortan.
  Deco     la cámara se acerca despacio (easeInOutSine) y sombras de hojas que se mecen.
  Static   la franja clara y el encabezado.
  Loop     a los 4,45 s el texto sale, la foto se desenfoca y la cámara vuelve: el último cuadro
           es igual al primero.
"""
import os, sys, urllib.request
import numpy as np, cv2, onnxruntime as ort

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA_CAPAS = os.path.join(AQUI, 'escenas', 'aion-28l')
VIDEO = os.path.join(AQUI, 'video')
LAMA = os.path.join(os.path.expanduser('~'), '.cache', 'lama', 'lama_fp32.onnx')
LAMA_URL = 'https://huggingface.co/Carve/LaMa-ONNX/resolve/main/lama_fp32.onnx'   # LaMa, Apache-2.0

W, H = 1080, 1350
ESC = W / 1122                    # la lámina original mide 1122 x 1402
ALTO_FOTO = 1110                  # filas de foto en el original; debajo empieza la franja clara
FOTO_H = round(ALTO_FOTO * ESC)   # 1068 en el video
MARGEN = 32                       # las capas de fondo se extienden afuera del cuadro para que el desenfoque no deje bordes
DUR, T0, SALIDA = 5.0, 0.1, 4.45
EO = 'cubic-bezier(0.23, 1, 0.32, 1)'
EIO = 'cubic-bezier(0.77, 0, 0.175, 1)'
SENO = 'cubic-bezier(0.37, 0, 0.63, 1)'
MAGENTA, INK, FRANJA = '#ED185A', '#151515', '#F9F4F0'

TEXTO = dict(etiqueta='MOCHILA DE VIAJE', nombre='Thule Aion 28 L', dato='Nutria · 1,2 kg · 28 × 23 × 47 cm',
             precio='₡169 500', boton='Cotizá por WhatsApp', contador='02 / 09')

# Bordes medidos en esta foto (coordenadas del original): canto de la pared y borde de atrás de la repisa.
def pared_x(y):
    return 919.0 + 0.0055 * y

def repisa_y(x):
    return 735.0 - 0.099 * (x - 920)

# ---------- relleno con LaMa ----------
_sesion = None
def lama(img, mask):
    global _sesion
    if _sesion is None:
        if not os.path.exists(LAMA):
            os.makedirs(os.path.dirname(LAMA), exist_ok=True)
            urllib.request.urlretrieve(LAMA_URL, LAMA)
        _sesion = ort.InferenceSession(LAMA)
    h, w = mask.shape
    a = cv2.resize(img, (512, 512), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    m = (cv2.resize(mask, (512, 512), interpolation=cv2.INTER_NEAREST) > 127).astype(np.float32)
    out = _sesion.run(None, {'image': a.transpose(2, 0, 1)[None], 'mask': m[None, None]})[0][0].transpose(1, 2, 0)
    if out.max() <= 1.5:
        out = out * 255
    return cv2.resize(np.clip(out, 0, 255).astype(np.uint8), (w, h), interpolation=cv2.INTER_CUBIC)

def rellenar(img, mask, caja):
    x0, y0, x1, y1 = caja
    r = lama(img[y0:y1, x0:x1], mask[y0:y1, x0:x1])
    sel = mask[y0:y1, x0:x1] > 0
    img[y0:y1, x0:x1][sel] = r[sel]

def luma(a):
    a = a.astype(np.float32)
    return a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11

def quitar_encabezado(foto):
    """Borra el '• GAMÉ' y el '02 / 09' que vienen dibujados en la foto; se vuelven a poner como texto vivo."""
    f = foto.astype(int)
    L = luma(foto)
    m = np.zeros(L.shape, np.uint8)
    y0, y1, x0, x1 = 50, 122, 40, 262
    m[y0:y1, x0:x1][(L[y0:y1, x0:x1] < 110) | ((f[y0:y1, x0:x1, 0] > 170) & (f[y0:y1, x0:x1, 1] < 110))] = 255
    m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
    rellenar(foto, m, (0, 0, 512, 512))
    # el contador está sobre cielo casi liso: alcanza con el relleno clásico
    y0, y1, x0, x1 = 56, 110, 945, 1095
    c = np.zeros(L.shape, np.uint8)
    c[y0:y1, x0:x1][L[y0:y1, x0:x1] < np.median(L[y0:y1, x0:x1]) - 12] = 255
    c = cv2.dilate(c, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    r = cv2.cvtColor(cv2.inpaint(cv2.cvtColor(foto, cv2.COLOR_RGB2BGR), c, 9, cv2.INPAINT_TELEA), cv2.COLOR_BGR2RGB)
    foto[c > 0] = r[c > 0]

def mascara_bosque(h, w):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = xx - pared_x(yy)                 # >0 a la derecha del canto
    dy = repisa_y(xx) - yy                # >0 arriba del borde de la repisa
    a = np.clip((dx + .5) / 2.0, 0, 1) * np.clip((dy + 1.5) / 4.0, 0, 1)   # canto nítido, repisa un poco suave (está fuera de foco)
    return a

def sombras_hojas(w, h, semilla=3):
    """Textura de sombras de hojas: racimos de elipses a lo largo de ramas en diagonal, desenfocadas."""
    rng = np.random.default_rng(semilla)
    t = np.zeros((h, w), np.float32)
    for _ in range(9):
        x, y = rng.uniform(-200, w), rng.uniform(-200, h)
        ang = np.radians(rng.uniform(25, 50))
        for k in range(rng.integers(14, 24)):
            x += np.cos(ang) * rng.uniform(18, 34) + rng.normal(0, 8)
            y += np.sin(ang) * rng.uniform(18, 34) + rng.normal(0, 8)
            for _ in range(2):
                ex, ey = x + rng.normal(0, 26), y + rng.normal(0, 26)
                cv2.ellipse(t, (int(ex), int(ey)), (int(rng.uniform(16, 34)), int(rng.uniform(7, 14))),
                            rng.uniform(0, 180), 0, 360, 1.0, -1, cv2.LINE_AA)
    t = cv2.GaussianBlur(t, (0, 0), 7)
    return np.clip(t * 1.2, 0, 1)

def png(ruta, rgb, alfa=None):
    img = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
    if alfa is not None:
        img = np.dstack([img, (np.clip(alfa, 0, 1) * 255).astype(np.uint8)])
    cv2.imwrite(ruta, img, [cv2.IMWRITE_PNG_COMPRESSION, 9])

def capas(foto_ruta, recorte_ruta):
    os.makedirs(SALIDA_CAPAS, exist_ok=True)
    lamina = cv2.cvtColor(cv2.imread(foto_ruta), cv2.COLOR_BGR2RGB)
    rec = cv2.imread(recorte_ruta, cv2.IMREAD_UNCHANGED)
    if lamina.shape[:2] != (1402, 1122) or rec.shape[:2] != lamina.shape[:2] or rec.shape[2] != 4:
        sys.exit('se esperan la lámina y el recorte (con alfa) de 1122 x 1402')
    foto = lamina[:ALTO_FOTO].copy()
    quitar_encabezado(foto)
    alfa = rec[:ALTO_FOTO, :, 3].astype(np.float32) / 255
    mochila = cv2.cvtColor(rec[:ALTO_FOTO, :, :3], cv2.COLOR_BGR2RGB)

    # pared sin mochila: se rellena todo lo que tapa (más un borde), a menor resolución; solo se ven tiras finas
    tapa = cv2.dilate((alfa > .02).astype(np.uint8) * 255, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
    ys, xs = np.nonzero(tapa)
    caja = (max(xs.min() - 60, 0), max(ys.min() - 60, 0), min(xs.max() + 60, foto.shape[1]), min(ys.max() + 60, foto.shape[0]))
    pared = foto.copy()
    rellenar(pared, tapa, caja)
    bosque_a = mascara_bosque(*foto.shape[:2])

    # punto de apoyo: el centro de la base de la mochila
    filas = np.nonzero((alfa > .5).any(1))[0]
    base_y = filas.max()
    cols = np.nonzero(alfa[base_y - 25] > .5)[0]
    apoyo = ((cols.min() + cols.max()) / 2 * ESC, (base_y - 12) * ESC)

    def a_video(img, interp=cv2.INTER_AREA):
        return cv2.resize(img, (W, FOTO_H), interpolation=interp)

    def con_margen(img):
        return cv2.copyMakeBorder(img, MARGEN, MARGEN, MARGEN, MARGEN, cv2.BORDER_REFLECT_101)

    png(os.path.join(SALIDA_CAPAS, 'bosque.png'), con_margen(a_video(foto)))
    png(os.path.join(SALIDA_CAPAS, 'pared.png'), con_margen(a_video(pared)), con_margen(a_video(1 - bosque_a)))
    png(os.path.join(SALIDA_CAPAS, 'mochila.png'), a_video(mochila), a_video(alfa))
    hojas = sombras_hojas(W + 2 * MARGEN + 80, FOTO_H + 2 * MARGEN + 80)
    png(os.path.join(SALIDA_CAPAS, 'hojas.png'), np.full(hojas.shape + (3,), (58, 40, 22), np.uint8), hojas)
    png(os.path.join(SALIDA_CAPAS, 'sin-bosque.png'), np.zeros((FOTO_H, W, 3), np.uint8), a_video(1 - bosque_a))
    # ícono del botón, tomado de la lámina original: blanco con alfa
    ic = lamina[1291:1342, 728:780]
    a = np.clip((luma(ic) - 30) / 200, 0, 1)
    png(os.path.join(SALIDA_CAPAS, 'icono-whatsapp.png'), np.full(ic.shape, 255, np.uint8), a)
    return apoyo

# ---------- HTML ----------
def documento(apoyo):
    ox, oy = apoyo
    om = (ox + MARGEN, oy + MARGEN)
    t = TEXTO
    def capa(clase, archivo, escala, extra=''):
        return (f'<div class="capa {clase}" style="transform-origin:{om[0]:.0f}px {om[1]:.0f}px;--s:{escala}">'
                f'<img alt="" src="../escenas/aion-28l/{archivo}">{extra}</div>')
    def entra(clase, estilo, contenido, r, dy, d=.6, s0=1):
        return f'<p class="{clase} entra" style="{estilo};--r:{r}s;--dy:{dy}px;--d:{d}s;--s0:{s0}">{contenido}</p>'
    return f"""<!DOCTYPE html>
<html lang="es-CR">
<head>
<meta charset="utf-8">
<title>GAMÉ · Thule Aion 28 L · escena</title>
<meta name="duracion" content="{DUR}">
<link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
body{{background:#d8d5d0}}
.slide{{position:relative;width:{W}px;height:{H}px;overflow:hidden;background:{FRANJA};margin:0 auto 40px;font-family:'League Spartan',sans-serif}}
.slide>*{{position:absolute}}
.marco{{left:0;top:0;width:{W}px;height:{FOTO_H}px;overflow:hidden}}
.lente{{position:absolute;left:{-MARGEN}px;top:{-MARGEN}px;width:{W + 2 * MARGEN}px;height:{FOTO_H + 2 * MARGEN}px;isolation:isolate;
  animation:enfoca 1s {EO} {T0}s both, desenfoca .55s {EIO} {SALIDA}s forwards}}
.capa{{position:absolute;left:0;top:0;width:100%;height:100%;animation:acerca {DUR}s linear both}}
.capa img{{position:absolute;left:0;top:0;display:block}}
.mochila img{{left:{MARGEN}px;top:{MARGEN}px;width:{W}px;height:{FOTO_H}px}}
.hojas{{position:absolute;left:0;top:0;width:{W + 2 * MARGEN}px;height:{FOTO_H + 2 * MARGEN}px;mix-blend-mode:multiply;opacity:.32;
  -webkit-mask:url(../escenas/aion-28l/sin-bosque.png) {MARGEN}px {MARGEN}px/{W}px {FOTO_H}px no-repeat;
  mask:url(../escenas/aion-28l/sin-bosque.png) {MARGEN}px {MARGEN}px/{W}px {FOTO_H}px no-repeat}}
.hojas img{{position:absolute;left:-40px;top:-40px;animation:mece 2.5s {SENO} infinite}}
.marca{{left:90px;top:52px;font-weight:800;font-size:40px;line-height:58px;letter-spacing:-.02em;color:{INK}}}
.punto{{left:64px;top:73px;width:16px;height:16px;border-radius:50%;background:{MAGENTA}}}
.contador{{right:56px;top:62px;font-weight:600;font-size:24px;line-height:34px;letter-spacing:.12em;color:{INK}}}
.etiqueta{{left:56px;top:1114px;font-weight:600;font-size:23px;line-height:30px;letter-spacing:.16em;color:{INK}}}
.nombre{{left:52px;top:1150px;font-weight:700;font-size:84px;line-height:88px;letter-spacing:-.03em;color:{INK};white-space:nowrap}}
.dato{{left:56px;top:1262px;font-weight:400;font-size:29px;line-height:38px;color:#5E5A55}}
.precio{{right:56px;top:1128px;font-weight:700;font-size:76px;line-height:84px;letter-spacing:-.03em;color:{INK};white-space:nowrap}}
.boton{{right:40px;top:1234px;height:64px;padding:0 30px 0 22px;border-radius:16px;background:#141414;color:#FFFFFF;
  display:flex;align-items:center;gap:16px;font-weight:500;font-size:29px;white-space:nowrap}}
.boton img{{width:40px;height:40px;display:block}}
.boton span{{padding-top:3px}}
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
</style>
</head>
<body>
<section class="slide">
<div class="marco"><div class="lente">
{capa('bosque', 'bosque.png', 1.025)}
{capa('pared', 'pared.png', 1.045)}
{capa('mochila', 'mochila.png', 1.06)}
<div class="hojas"><img alt="" src="../escenas/aion-28l/hojas.png"></div>
</div></div>
<div class="punto"></div>
<p class="marca">GAMÉ</p>
<p class="contador">{t['contador']}</p>
{entra('etiqueta', '', t['etiqueta'], T0 + .35, 10)}
{entra('nombre', '', t['nombre'], T0 + .43, 22, .7)}
{entra('precio', '', t['precio'], T0 + .5, 18, .7)}
<p class="dato aparece" style="--r:{T0 + .58}s;--d:.5s">{t['dato']}</p>
<div class="boton entra" style="--r:{T0 + .64}s;--dy:14px;--d:.6s;--s0:.96"><img alt="" src="../escenas/aion-28l/icono-whatsapp.png"><span>{t['boton']}</span></div>
</section>
</body>
</html>
"""

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    apoyo = capas(sys.argv[1], sys.argv[2])
    os.makedirs(VIDEO, exist_ok=True)
    with open(os.path.join(VIDEO, 'escena-aion-28l.html'), 'w', encoding='utf-8') as f:
        f.write(documento(apoyo))
    print('escena-aion-28l.html · apoyo', tuple(round(v) for v in apoyo))
