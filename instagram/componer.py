"""
Pone un producto recortado dentro de una escena de foto, para que parezca fotografiado ahí.

  componer(fondo, recorte, base_x, base_y, alto_px) -> (pared_con_sombra, producto_rgb, producto_alfa, apoyo)

Qué hace para que no se vea pegado:
  tamaño      el alto en píxeles sale de los centímetros reales del catálogo
  sombra      oclusión de contacto debajo de la base y sombra proyectada sobre la repisa,
              hacia atrás a la derecha, porque el sol de la escena entra por adelante a la izquierda
  luz         más clara del lado izquierdo, tono cálido de la escena, negros levantados por el rebote
  hojas       las franjas de sol y sombra de la pared que queda detrás siguen sobre el producto
  textura     grano de foto y un desenfoque mínimo, porque el recorte de estudio es más nítido que la escena
"""
import numpy as np, cv2

TIBIO = np.array([1.05, 1.0, 0.91], np.float32)
REBOTE = np.array([226, 208, 186], np.float32)    # color de la luz que rebota en la pared y la repisa
SOMBRA = np.array([70, 52, 38], np.float32)

def _rgba(recorte):
    a = recorte[..., 3].astype(np.float32) / 255
    rgb = cv2.cvtColor(recorte[..., :3], cv2.COLOR_BGR2RGB).astype(np.float32)
    ys, xs = np.nonzero(a > .02)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    return rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]

def hojas(w, h, semilla):
    rng = np.random.default_rng(semilla)
    t = np.zeros((h, w), np.float32)
    for _ in range(max(3, w * h // 90000)):
        x, y = rng.uniform(-100, w), rng.uniform(-100, h)
        ang = np.radians(rng.uniform(25, 50))
        for _ in range(rng.integers(10, 18)):
            x += np.cos(ang) * rng.uniform(16, 30) + rng.normal(0, 7)
            y += np.sin(ang) * rng.uniform(16, 30) + rng.normal(0, 7)
            cv2.ellipse(t, (int(x + rng.normal(0, 20)), int(y + rng.normal(0, 20))),
                        (int(rng.uniform(12, 28)), int(rng.uniform(6, 12))), rng.uniform(0, 180), 0, 360, 1.0, -1, cv2.LINE_AA)
    return np.clip(cv2.GaussianBlur(t, (0, 0), 6) * 1.2, 0, 1)

def mapa_sol(fondo):
    """0 en la sombra de las hojas, 1 en las franjas de sol: sale del brillo de la pared, sin el degradado general."""
    L = cv2.cvtColor(fondo, cv2.COLOR_RGB2GRAY).astype(np.float32)
    rel = cv2.GaussianBlur(L, (0, 0), 7) / (cv2.GaussianBlur(L, (0, 0), 60) + 1)   # solo las franjas grandes, sin el grano del revoque
    lo, hi = np.percentile(rel, 12), np.percentile(rel, 88)
    return np.clip((rel - lo) / (hi - lo), 0, 1)

def componer(fondo, recorte, base_x, base_y, alto_px, semilla=1, sol=(.86, .24), largo_sombra=.6, pared_y=780, tono=True):
    """tono=False: el recorte ya viene con la luz de la escena (solo se agregan las sombras)."""
    """fondo RGB uint8; recorte BGRA (cv2). Devuelve la pared con la sombra, el producto en el cuadro del fondo y su alfa."""
    H, W = fondo.shape[:2]
    rgb, a = _rgba(recorte)
    esc = alto_px / a.shape[0]
    w, h = max(1, round(a.shape[1] * esc)), round(alto_px)
    rgb = cv2.resize(rgb, (w, h), interpolation=cv2.INTER_AREA)
    a = cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA)

    # centro de la base: las últimas filas con producto
    filas = np.nonzero((a > .5).any(1))[0]
    pie = filas.max()
    cols = np.nonzero(a[max(pie - 30, 0):pie + 1].max(0) > .5)[0]
    cx = (cols.min() + cols.max()) / 2
    ox, oy = int(round(base_x - cx)), int(round(base_y - pie))

    # luz: lado izquierdo más claro, cálido, negros levantados, hojas encima, grano y un poco de suavidad
    gx = np.linspace(1.06, .86, w, dtype=np.float32)[None, :, None]
    gy = np.linspace(1.03, .95, h, dtype=np.float32)[:, None, None]
    p = rgb * TIBIO * gx * gy if tono else rgb.copy()
    if tono:
        p = p * .9 + REBOTE * .1
    luz = np.ones((h, w), np.float32)
    # el producto está delante de la pared: recibe el mismo dibujo de hojas, corrido hacia abajo hasta
    # que su base quede en la línea de la pared (así nunca toma las franjas horizontales de la repisa)
    m = mapa_sol(fondo)
    corrido = max(0, oy + h - pared_y)
    m = np.vstack([np.repeat(m[:1], corrido, 0), m[:H - corrido]]) if corrido else m
    yy0, xx0 = max(oy, 0), max(ox, 0)
    yy1, xx1 = min(oy + h, H), min(ox + w, W)
    luz[yy0 - oy:yy1 - oy, xx0 - ox:xx1 - ox] = m[yy0:yy1, xx0:xx1]
    p *= (sol[0] + sol[1] * luz)[..., None]          # sombra de hojas: oscurece; franja de sol: aclara
    if tono:
        p += np.random.default_rng(semilla).normal(0, 2.6, p.shape).astype(np.float32)
        p = cv2.GaussianBlur(p, (0, 0), .55)
    p = np.clip(p, 0, 255)

    prod = np.zeros((H, W, 3), np.float32)
    alfa = np.zeros((H, W), np.float32)
    y0, x0 = max(oy, 0), max(ox, 0)
    y1, x1 = min(oy + h, H), min(ox + w, W)
    prod[y0:y1, x0:x1] = p[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
    alfa[y0:y1, x0:x1] = a[y0 - oy:y1 - oy, x0 - ox:x1 - ox]

    # sombra proyectada: la silueta acostada sobre la repisa, hacia atrás a la derecha
    by = oy + pie
    M = np.float32([[1, -largo_sombra, largo_sombra * by], [0, .12, .88 * by]])
    proy = cv2.warpAffine(alfa, M, (W, H))
    cerca = cv2.GaussianBlur(proy, (0, 0), 3)
    lejos = cv2.GaussianBlur(proy, (0, 0), 12)
    yy = np.arange(H, dtype=np.float32)[:, None]
    mezcla = np.clip((by - yy) / 90, 0, 1)                     # más nítida junto a la base, más difusa lejos
    proy = (cerca * (1 - mezcla) + lejos * mezcla) * .7
    # oclusión de contacto: una franja oscura y corta justo bajo la base
    base_ancho = (cols.max() - cols.min()) * .5
    oc = np.zeros((H, W), np.float32)
    cv2.ellipse(oc, (int(base_x), int(by - 4)), (int(base_ancho * 1.02), 16), 0, 0, 360, 1.0, -1, cv2.LINE_AA)
    oc = cv2.GaussianBlur(oc, (0, 0), 9) * .62
    s = np.clip(np.maximum(proy, oc), 0, .75)[..., None]
    pared = fondo.astype(np.float32) * (1 - s) + (fondo.astype(np.float32) * SOMBRA / 255) * s
    return np.clip(pared, 0, 255).astype(np.uint8), prod.astype(np.uint8), alfa, (base_x, by)
