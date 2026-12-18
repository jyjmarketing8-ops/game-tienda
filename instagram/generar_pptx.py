#!/usr/bin/env python3
"""
Genera los carruseles de Instagram de GAMÉ como presentaciones PowerPoint (1080 x 1350 px, 4:5),
una por carrusel, para subirlas a Canva. Textos editables y fotos sin fondo.

  python3 instagram/generar_pptx.py            -> instagram/canva/*.pptx
  python3 instagram/generar_pptx.py CARPETA    -> CARPETA/*.pptx

Usa los mismos datos y posiciones que generar.py (los precios se cambian allá).
"""
import os, sys
from pptx import Presentation
from pptx.util import Emu, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_AUTO_SIZE, MSO_ANCHOR
from pptx.oxml.ns import qn

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generar as g

PX = 9525  # EMU por píxel (96 ppp)
SERIF, SANS = 'Playfair Display', 'DM Sans'

def px(v):
    return Emu(round(v * PX))

def rgb(h):
    return RGBColor.from_string(h.lstrip('#').upper())

# Estilos de texto: fuente, negrita, tamaño px, interlineado px, espaciado (em)
ESTILOS = {
    'marca':    (SERIF, True, 40, 58, -.01),
    'contador': (SANS, True, 24, 34, .12),
    'fantasma': (SERIF, False, 420, 420, -.04),
    'titulo':   (SERIF, True, 128, 122, -.025),
    'etiqueta': (SANS, True, 24, 32, .16),
    'nombre':   (SERIF, True, 88, 92, -.02),
    'largo':    (SERIF, True, 72, 76, -.02),
    'medio':    (SERIF, True, 62, 68, -.02),
    'dato':     (SANS, False, 28, 38, 0),
    'precio':   (SANS, True, 56, 66, -.03),
    'desliza':  (SANS, True, 30, 40, 0),
    'numero':   (SANS, True, 172, 190, -.05),
    'info':     (SANS, False, 30, 40, 0),
}

def texto(s, x, y, w, lineas, estilo, color, alinear='left', nombre=None):
    fuente, negrita, tam, lh, esp = ESTILOS[estilo]
    if isinstance(lineas, str):
        lineas = [lineas]
    # Alto: una línea por renglón pedido; los textos largos pueden ocupar dos.
    filas = len(lineas) + (1 if estilo in ('medio',) else 0)
    caja = s.shapes.add_textbox(px(x), px(y), px(w), px(lh * filas))
    if nombre:
        caja.name = nombre
    tf = caja.text_frame
    tf.word_wrap = True
    tf.auto_size = MSO_AUTO_SIZE.NONE
    tf.vertical_anchor = MSO_ANCHOR.TOP
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    for i, linea in enumerate(lineas):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = {'left': PP_ALIGN.LEFT, 'right': PP_ALIGN.RIGHT}[alinear]
        p.line_spacing = Pt(lh * .75)
        p.space_before = p.space_after = Pt(0)
        r = p.add_run()
        r.text = linea
        f = r.font
        f.name, f.bold, f.size = fuente, negrita, Pt(tam * .75)
        f.color.rgb = rgb(color)
        if esp:
            r._r.get_or_add_rPr().set('spc', str(round(tam * esp * .75 * 100)))
    return caja

def rect(s, x, y, w, h, color, nombre=None):
    sh = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, px(x), px(y), px(w), px(h))
    sh.fill.solid(); sh.fill.fore_color.rgb = rgb(color)
    sh.line.fill.background(); sh.shadow.inherit = False
    if nombre:
        sh.name = nombre
    return sh

def punto(s, x, y, d, color):
    sh = s.shapes.add_shape(MSO_SHAPE.OVAL, px(x), px(y), px(d), px(d))
    sh.fill.solid(); sh.fill.fore_color.rgb = rgb(color)
    sh.line.fill.background(); sh.shadow.inherit = False
    sh.name = 'Punto'
    return sh

def aro(s, x, y, d, grosor=14):
    """Aro magenta: el borde CSS va por dentro de la caja; en PowerPoint va centrado en el trazo."""
    m = grosor / 2
    sh = s.shapes.add_shape(MSO_SHAPE.OVAL, px(x + m), px(y + m), px(d - grosor), px(d - grosor))
    sh.fill.background()
    sh.line.color.rgb = rgb(g.MAGENTA); sh.line.width = Pt(grosor * .75)
    sh.shadow.inherit = False
    sh.name = 'Aro'
    return sh

def foto(s, nombre, x, y, w, h, alt):
    pic = s.shapes.add_picture(os.path.join(g.IMG, nombre), px(x), px(y), px(w), px(h))
    pic.name = alt
    return pic

def fondo(s, color):
    s.background.fill.solid(); s.background.fill.fore_color.rgb = rgb(color)

def cabecera(s, n, total, tinta, derecha=None):
    punto(s, 64, 74, 16, g.MAGENTA)
    texto(s, 90, 52, 300, 'GAMÉ', 'marca', tinta, nombre='Marca')
    texto(s, 616, 62, 400, derecha or f'{n:02d} / {total:02d}', 'contador', tinta, 'right', 'Contador')

def portada(s, c, total):
    fondo(s, '#FFFFFF')
    aro(s, 700, 150, 760)
    texto(s, 60, 150, 960, c['titulo'], 'titulo', g.INK, nombre='Titular')
    nombre, iw, ih = c['fila']
    foto(s, nombre, g.W - 64 - iw, 930 - ih, iw, ih, c['alt'])
    cabecera(s, 1, total, g.INK, c['arriba'])
    rect(s, 0, g.STAGE, g.W, g.BAND, g.MAGENTA, 'Franja')
    texto(s, 64, 1006, 952, c['etiqueta'].upper(), 'etiqueta', '#FFD3E0', nombre='Etiqueta')
    texto(s, 64, 1048, 952, c['bajada'], 'medio', '#FFFFFF', nombre='Bajada')
    texto(s, 64, 1252, 640, c['marcas'], 'dato', '#FFD3E0', nombre='Dato')
    texto(s, 616, 1244, 400, 'Deslizá →', 'desliza', '#FFFFFF', 'right', 'Deslizá')

def producto(s, p, n, total):
    color = p['color']; claro = g.lum(color) > .42
    tinta = g.INK if claro else '#FFFFFF'
    suave = g.mezcla(color, tinta, .72)
    fondo(s, '#FFFFFF')
    if p.get('fantasma'):
        texto(s, 36, 96, 1000, p['fantasma'], 'fantasma', '#ECE8E2', nombre='Número de fondo')
    if p.get('aro'):
        aro(s, -380, 150, 760)
    nombre, iw, ih = p['img']
    if p.get('ambiente'):
        x, y = (g.W - iw) // 2, 120
    else:
        x, y = (g.W - iw) // 2 + (90 if p.get('fantasma') else 0), 540 - ih // 2 + 20
        x = min(x, g.W - 40 - iw)
    foto(s, nombre, x, y, iw, ih, p['nombre'])
    cabecera(s, n, total, g.INK)
    rect(s, 0, g.STAGE, g.W, g.BAND, color, 'Franja')
    texto(s, 64, 1006, 952, p['etiqueta'].upper(), 'etiqueta', suave, nombre='Etiqueta')
    texto(s, 64, 1048, 952, p['nombre'], 'largo' if len(p['nombre']) > 17 else 'nombre', tinta, nombre='Producto')
    texto(s, 64, 1252, 560, p['dato'], 'dato', suave, nombre='Dato')
    texto(s, 516, 1226, 500, p['precio'], 'precio', tinta, 'right', 'Precio')

def cierre(s, c, total):
    fondo(s, g.INK)
    aro(s, 700, 1090, 900)
    cabecera(s, total, total, '#FFFFFF')
    texto(s, 60, 250, 960, ['Pedí por', 'WhatsApp'], 'titulo', '#FFFFFF', nombre='Titular')
    texto(s, 64, 560, 900, 'WHATSAPP · +506', 'etiqueta', '#9B9893', nombre='Etiqueta')
    texto(s, 56, 596, 1000, g.WHATSAPP, 'numero', g.MAGENTA, nombre='WhatsApp')
    rect(s, 64, 838, 952, 2, '#3A3936', 'Línea')
    lineas = ['Envíos por Correos de Costa Rica',
              'Retiro en Parabrisas Joan, 1 km al norte del Hospital San Carlos',
              'Catálogo completo en el link de la bio']
    if c.get('oficial'):
        lineas.insert(0, 'Distribuidor oficial Thule')
    for i, l in enumerate(lineas):
        texto(s, 64, 878 + i * 52, 900, l, 'info', '#E9E6E1', nombre='Info')

def presentacion(c):
    prs = Presentation()
    prs.slide_width, prs.slide_height = px(g.W), px(g.H)
    vacia = prs.slide_layouts[6]
    total = len(c['productos']) + 2
    portada(prs.slides.add_slide(vacia), c, total)
    for i, p in enumerate(c['productos']):
        producto(prs.slides.add_slide(vacia), dict(p, aro=(i == 0)), i + 2, total)
    cierre(prs.slides.add_slide(vacia), c, total)
    return prs

if __name__ == '__main__':
    destino = sys.argv[1] if len(sys.argv) > 1 else os.path.join(g.OUT, 'canva')
    os.makedirs(destino, exist_ok=True)
    for c in g.carruseles():
        ruta = os.path.join(destino, c['archivo'] + '.pptx')
        presentacion(c).save(ruta)
        print(os.path.basename(ruta), len(c['productos']) + 2, 'láminas', f'{os.path.getsize(ruta) / 1e6:.1f} MB')
