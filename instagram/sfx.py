#!/usr/bin/env python3
"""
Efectos de sonido sintetizados para los clips dinámicos (sin bancos de sonidos: todo sale de ruido y senos).
Cada sonido cae en el mismo tiempo que su animación en generar_dinamico.py.

  python3 instagram/sfx.py CARPETA_CON_MP4 CARPETA_SALIDA [escena]
    lee <base>-01.mp4 ... <base>-NN.mp4: 01 es la portada, la última es el cierre y el resto son productos.
    Con "escena" todos los clips llevan el perfil de foto realista (ambiente de hojas y pájaros).

Qué suena (solo lo que guía la vista; lo decorativo va callado o muy bajo):
  Producto  whoosh que sube con la foto, golpe grave suave cuando aterriza, tic con el nombre,
            pop con la pastilla de precio, aire muy bajo mientras se dibuja el aro.
  Portada   tres "bloop" en Do-Mi-Sol, uno por producto y paneados de izquierda a derecha,
            pop con "Deslizá" y un roce cuando la flecha empuja.
  Cierre    whoosh con el titular, campanita de dos notas con el 8440 3333, roce con el subrayado.
  Escena    un paisaje sonoro distinto por lámina (mañana con pajaritos, hojas y yigüirro, ciudad, cuarto
            con tecleo, tren, arroyo, parque con alguien corriendo, selva con grillos, acorde cálido), más el
            sonido de su movimiento, uno propio para el botón de WhatsApp y una salida propia.
  Salida    a los 4,45 s un whoosh corto que baja; el audio termina en silencio, igual que empieza
            (en la escena el ambiente sigue y se une con el principio sin corte).
"""
import os, sys, glob, subprocess, tempfile
import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, lfilter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generar_dinamico as gd

SR = 48000
DUR, T0, SALIDA = gd.DUR, gd.T0, gd.SALIDA
N = int(DUR * SR)
rng = np.random.default_rng(7)

def t_(dur):
    return np.arange(int(dur * SR)) / SR

def svf_bandpass(x, f, q=1.2):
    """Filtro de estado variable (Chamberlin) con frecuencia que cambia muestra a muestra."""
    y = np.zeros_like(x)
    low = band = 0.0
    fc = 2 * np.sin(np.pi * np.minimum(f, SR / 6) / SR)
    dq = 1 / q
    for i in range(len(x)):
        high = x[i] - low - dq * band
        band += fc[i] * high
        low += fc[i] * band
        y[i] = band
    return y

def envolvente(t, ataque, caida):
    e = np.where(t < ataque, np.sin(np.pi / 2 * t / ataque) ** 2, np.exp(-(t - ataque) / caida))
    return e

def whoosh(dur=.6, f0=300, f1=1800, ataque=.12, caida=.16, q=1.3):
    t = t_(dur)
    k = t / dur
    f = f0 * (f1 / f0) ** (1 - (1 - k) ** 2)          # barrido que arranca rápido, como la curva de salida
    y = svf_bandpass(rng.standard_normal(len(t)), f, q)
    y *= envolvente(t, ataque, caida)
    return y / (np.abs(y).max() + 1e-9)

def pop(f0=820, f1=260, dur=.16):
    t = t_(dur)
    f = f1 + (f0 - f1) * np.exp(-t / .014)
    fase = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(fase) + .18 * np.sin(2 * fase)) * envolvente(t, .002, .038)
    return y / np.abs(y).max()

def bloop(f, dur=.32):
    t = t_(dur)
    fr = f * (1 + .25 * np.exp(-t / .02))              # entra un poco alto y se asienta en la nota
    fase = 2 * np.pi * np.cumsum(fr) / SR
    y = (np.sin(fase) + .25 * np.sin(2 * fase) + .08 * np.sin(3 * fase)) * envolvente(t, .004, .09)
    return y / np.abs(y).max()

def tic(dur=.03):
    t = t_(dur)
    y = np.diff(rng.standard_normal(len(t) + 1)) * envolvente(t, .0008, .004)
    y += .6 * np.sin(2 * np.pi * 3200 * t) * envolvente(t, .0005, .006)
    return y / np.abs(y).max()

def golpe(dur=.3):
    t = t_(dur)
    f = 48 + 40 * np.exp(-t / .03)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * envolvente(t, .004, .085)
    return y / np.abs(y).max()

def campana(f, dur=3.0):
    t = t_(dur)
    y = np.zeros_like(t)
    for r, a, d in ((1, 1, .7), (2.0, .45, .42), (2.76, .22, .28), (5.4, .1, .14)):
        y += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d)
    y *= np.minimum(t / .002, 1)
    return y / np.abs(y).max()

class Mezcla:
    def __init__(self):
        self.l = np.zeros(N)
        self.r = np.zeros(N)

    def pon(self, s, t, db, pan=0.0):
        i = int(round(t * SR))
        s = s.copy()
        k = min(len(s), int(.012 * SR))                  # cada sonido termina en cero: sin clics al cortarse
        s[-k:] *= np.linspace(1, 0, k)
        s = s[:max(0, N - i)] * 10 ** (db / 20)
        a = (1 - pan) / 2
        self.l[i:i + len(s)] += s * np.sqrt(a)
        self.r[i:i + len(s)] += s * np.sqrt(1 - a)

    def pon_paneo(self, s, t, db, pan0, pan1):
        """Como pon, pero el sonido viaja de pan0 a pan1 (para un movimiento de cámara lateral)."""
        i = int(round(t * SR))
        s = s.copy()
        k = min(len(s), int(.012 * SR))
        s[-k:] *= np.linspace(1, 0, k)
        s = s[:max(0, N - i)] * 10 ** (db / 20)
        a = (1 - np.linspace(pan0, pan1, len(s))) / 2
        self.l[i:i + len(s)] += s * np.sqrt(a)
        self.r[i:i + len(s)] += s * np.sqrt(1 - a)

    def final(self, circular=False):
        sala = []
        for canal, semilla in ((self.l, 1), (self.r, 2)):   # sala corta y distinta por canal: da ancho
            n = int(.5 * SR)
            ir = np.random.default_rng(semilla).standard_normal(n) * np.exp(-np.arange(n) / SR / .12)
            ir /= np.sqrt((ir ** 2).sum())
            cola = fftconvolve(canal, ir)
            if circular:                                    # la cola que pasa de 5 s vuelve al principio
                cola[:len(cola) - N] += cola[N:]
            sala.append(canal + .22 * cola[:N])
        y = np.stack(sala, axis=1)
        if not circular:
            y[:int(.004 * SR)] *= np.linspace(0, 1, int(.004 * SR))[:, None]
            y[-int(.03 * SR):] *= np.linspace(1, 0, int(.03 * SR))[:, None]
        return y

def salida(m):
    m.pon(whoosh(.36, 1600, 380, ataque=.05, caida=.09), SALIDA - .02, -16)

def producto():
    m = Mezcla()
    m.pon(whoosh(.62, 260, 1900), T0 - .04, -8)
    m.pon(whoosh(1.1, 2500, 6000, ataque=.5, caida=.25, q=.9), T0 + .05, -27)   # el aro: aire, casi no se oye
    m.pon(golpe(), T0 + .4, -12)
    m.pon(tic(), T0 + .22, -21)
    m.pon(pop(), T0 + .34, -9)
    salida(m)
    return m.final()

def portada():
    m = Mezcla()
    m.pon(whoosh(.7, 220, 1500, ataque=.15, caida=.2), T0, -14)
    for i, (f, pan) in enumerate(((523.25, -.45), (659.25, 0), (783.99, .45))):  # Do, Mi, Sol
        m.pon(bloop(f), T0 + (.12, .24, .33)[i], -10, pan)
    m.pon(pop(900, 300), T0 + .47, -11, .35)
    m.pon(whoosh(.22, 900, 2600, ataque=.08, caida=.05), 2.5, -22, .35)
    salida(m)
    return m.final()

def cierre():
    m = Mezcla()
    m.pon(whoosh(.6, 240, 1700), T0 - .04, -10)
    m.pon(campana(1318.5), T0 + .32, -12)             # Mi6
    m.pon(campana(1975.5), T0 + .44, -14)             # Si6
    m.pon(whoosh(.5, 1200, 4200, ataque=.2, caida=.12, q=1), T0 + .55, -22)
    salida(m)
    return m.final()

def pasa_bajos(x, fc):
    a = 1 - np.exp(-2 * np.pi * fc / SR)
    return lfilter([a], [1, a - 1], x)

def ambiente_calido(semilla=11):
    """Viento tibio entre árboles (graves suaves) y hojas que se mueven con cada ráfaga. Cerrado en círculo."""
    r = np.random.default_rng(semilla)
    n = N + int(.6 * SR)
    t = np.arange(n) / SR
    rafaga = .5 + .5 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 2.5 - 1.2)) ** 2
    viento = svf_bandpass(r.standard_normal(n), 520 + 220 * np.sin(2 * np.pi * t / 5), .5)
    hojas = svf_bandpass(r.standard_normal(n), np.full(n, 3200.0), .7) * rafaga ** 2
    granos = pasa_bajos(np.abs(r.standard_normal(n)), 30)          # las hojas suenan a ráfagas cortas, no a siseo parejo
    y = viento * rafaga + .45 * hojas * (granos / granos.max()) * 2
    k = n - N
    v = np.linspace(0, 1, k)
    y[:k] = y[:k] * v + y[N:] * (1 - v)
    y = y[:N]
    return y / np.abs(y).max()

def silbido(notas, vibrato=5.5, semilla=0):
    """Canto silbado de pájaro: notas con glissando, vibrato leve y un armónico; suena lejos (pasa bajos)."""
    r = np.random.default_rng(semilla)
    partes = []
    for f0, f1, d, pausa in notas:
        t = t_(d)
        k = t / d
        f = (f0 + (f1 - f0) * k ** 1.3) * (1 + .012 * np.sin(2 * np.pi * vibrato * t + r.uniform(0, 6)))
        fase = 2 * np.pi * np.cumsum(f) / SR
        env = np.sin(np.pi * np.minimum(k / .25, 1) / 2) ** 2 * np.cos(np.pi / 2 * np.clip((k - .6) / .4, 0, 1)) ** 2
        partes += [(np.sin(fase) + .07 * np.sin(2 * fase)) * env, np.zeros(int(pausa * SR))]
    y = pasa_bajos(np.concatenate(partes), 5200)
    return y / np.abs(y).max()

def cierre_mochila(dur=.42, semilla=4):
    """Cierre (zipper): dientes que chasquean cada vez más rápido y después frenan, más el roce de la tela."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    k = t / dur
    tasa = 70 + 330 * np.sin(np.pi * k) ** .7
    fase = np.cumsum(tasa) / SR
    pulsos = np.zeros(len(t))
    idx = np.nonzero(np.diff(np.floor(fase)) > 0)[0]
    pulsos[idx] = r.uniform(.55, 1, len(idx))
    golpecito = np.diff(r.standard_normal(int(.003 * SR) + 1)) * np.exp(-np.arange(int(.003 * SR)) / (.0006 * SR))
    dientes = np.convolve(pulsos, golpecito)[:len(t)]
    dientes = svf_bandpass(dientes, 2600 + 1600 * k, .9)
    tela = svf_bandpass(r.standard_normal(len(t)), np.full(len(t), 1400.0), .6) * .25
    env = np.sin(np.pi * np.minimum(k / .12, 1) / 2) * np.cos(np.pi / 2 * np.clip((k - .8) / .2, 0, 1))
    y = (dientes / np.abs(dientes).max() + tela / np.abs(tela).max() * .35) * env
    return y / np.abs(y).max()

def toque(semilla=2):
    """Toque en pantalla: clic seco y un golpe grave muy corto."""
    r = np.random.default_rng(semilla)
    t = t_(.09)
    clic = np.diff(r.standard_normal(len(t) + 1)) * np.exp(-t / .0007)
    golpe_ = np.sin(2 * np.pi * np.cumsum(90 + 70 * np.exp(-t / .01)) / SR) * envolvente(t, .002, .022)
    y = .55 * clic / np.abs(clic).max() + golpe_
    return y / np.abs(y).max()

def roce(dur=.4, semilla=6):
    """Roce de tela, para cuando todo sale."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    k = t / dur
    y = svf_bandpass(r.standard_normal(len(t)), 1700 - 800 * k, .7)
    y *= pasa_bajos(np.abs(r.standard_normal(len(t))), 45) * np.sin(np.pi * k) ** 1.5
    return y / np.abs(y).max()

def oleada(dur=1.6, semilla=21):
    """Aire tibio que crece despacio y se abre a agudos: acompaña la luz que entra en la portada."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    k = t / dur
    y = svf_bandpass(r.standard_normal(len(t)), 380 * (2600 / 380) ** (k ** 1.6), .55)
    y *= np.sin(np.pi * np.minimum(k / .7, 1) / 2) ** 2 * np.cos(np.pi / 2 * np.clip((k - .7) / .3, 0, 1)) ** 2
    return y / np.abs(y).max()

def deslizar(dur=.9, semilla=22):
    """Paso de cámara de lado: aire grave y ancho, sin agudos, que nace y se va suave."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    k = t / dur
    y = svf_bandpass(r.standard_normal(len(t)), 260 + 520 * np.sin(np.pi * k), .6)
    y += .5 * pasa_bajos(r.standard_normal(len(t)), 140) * 6
    y *= np.sin(np.pi * k) ** 1.4
    return y / np.abs(y).max()

def servo(dur=1.0, semilla=23):
    """Motor de enfoque de un lente: zumbido fino que sube un poco de tono y frena."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    k = t / dur
    f = 1150 + 380 * (1 - (1 - k) ** 2) + 18 * np.sin(2 * np.pi * 31 * t)
    fase = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(fase) + .35 * np.sin(2 * fase) + .15 * np.sin(3.01 * fase)
    y += .5 * svf_bandpass(r.standard_normal(len(t)), np.full(len(t), 2400.0), 3) / 3
    y *= np.sin(np.pi * np.minimum(k / .1, 1) / 2) * np.cos(np.pi / 2 * np.clip((k - .78) / .22, 0, 1))
    y = pasa_bajos(y, 4200)
    return y / np.abs(y).max()

def clic_foco(semilla=24):
    """Confirmación de enfoque: dos clics mecánicos chiquitos, muy juntos."""
    r = np.random.default_rng(semilla)
    t = t_(.06)
    y = np.zeros(len(t))
    for d, a in ((0, 1), (.022, .6)):
        i = int(d * SR)
        n = len(t) - i
        y[i:] += a * np.diff(r.standard_normal(n + 1)) * np.exp(-np.arange(n) / SR / .0011)
    y = svf_bandpass(y, np.full(len(t), 3600.0), 1.4)
    return y / np.abs(y).max()

def rafaga(dur=1.1, semilla=25):
    """Ráfaga de viento que sube y baja, para el paneo vertical."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    k = t / dur
    y = svf_bandpass(r.standard_normal(len(t)), 520 + 1300 * np.sin(np.pi * k) ** 2, .7)
    y *= np.sin(np.pi * k) ** 2 * (1 + .25 * np.sin(2 * np.pi * 7 * t))
    return y / np.abs(y).max()

def diafragma(dur=1.0, semilla=26):
    """El iris de una cámara que se abre: hojitas de metal que chasquean cada vez más espaciadas y un golpe suave al final."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    y = np.zeros(len(t))
    tiempos = np.cumsum([.0, .045, .05, .058, .068, .082, .1, .125, .16])
    for k, d in enumerate(tiempos):
        i = int(d * SR)
        n = min(int(.012 * SR), len(t) - i)
        y[i:i + n] += (1 - k * .06) * np.diff(r.standard_normal(n + 1)) * np.exp(-np.arange(n) / SR / .0016)
    y = svf_bandpass(y, np.full(len(t), 4200.0), 1.1)
    y /= np.abs(y).max()
    i = int((tiempos[-1] + .05) * SR)
    tt = t[:len(t) - i]
    y[i:] += .55 * np.sin(2 * np.pi * np.cumsum(140 + 80 * np.exp(-tt / .012)) / SR) * envolvente(tt, .002, .03)
    return y / np.abs(y).max()

def contador(dur=1.15, n=16, semilla=27):
    """Ruedas de un contador que giran y frenan: tics que empiezan seguidos y se espacian como la curva de salida."""
    r = np.random.default_rng(semilla)
    y = np.zeros(int(dur * SR))
    u = np.linspace(0, 1, n + 1)[1:]
    for k, v in enumerate(u):
        d = dur * (1 - (1 - v) ** (1 / 3)) * .9               # inversa de una salida rápida: los tics se espacian al final
        i = int(d * SR)
        m = min(int(.008 * SR), len(y) - i)
        y[i:i + m] += (.55 + .45 * v) * np.diff(r.standard_normal(m + 1)) * np.exp(-np.arange(m) / SR / .0009)
    y = svf_bandpass(y, np.full(len(y), 3000.0), 1.6)
    return y / np.abs(y).max()

def hebilla(semilla=28):
    """Hebilla plástica que cierra: clic agudo y un clac más grave enseguida."""
    r = np.random.default_rng(semilla)
    t = t_(.12)
    y = np.zeros(len(t))
    for d, f, a in ((0, 2800.0, .8), (.04, 1500.0, 1)):
        i = int(d * SR)
        n = min(int(.03 * SR), len(t) - i)
        golpe_ = np.diff(r.standard_normal(n + 1)) * np.exp(-np.arange(n) / SR / .0025)
        y[i:i + n] += a * svf_bandpass(golpe_, np.full(n, f), 2.2)
    return y / np.abs(y).max()

def tic_suave(semilla=29):
    r = np.random.default_rng(semilla)
    t = t_(.03)
    y = svf_bandpass(np.diff(r.standard_normal(len(t) + 1)) * np.exp(-t / .0012), np.full(len(t), 2200.0), 1.2)
    return y / np.abs(y).max()

# ---------- un paisaje sonoro propio por lámina ----------

def circular(y):
    """y dura N + k muestras: la cola se funde con el principio para que el loop no tenga corte."""
    k = len(y) - N
    if k > 0:
        v = np.linspace(0, 1, k)
        y = y.copy()
        y[:k] = y[:k] * v + y[N:] * (1 - v)
    return y[:N]

def pon_circ(buf, s, t):
    """Suma s a un buffer de N muestras dando la vuelta al final (eventos del ambiente que cruzan el loop)."""
    i = int(round(t * SR)) % N
    fin = min(len(s), N - i)
    buf[i:i + fin] += s[:fin]
    if len(s) > fin:
        buf[:len(s) - fin] += s[fin:]

def pon_estereo(l, r, s, t, ganancia, pan):
    a = (1 - pan) / 2
    pon_circ(l, s * ganancia * np.sqrt(a), t)
    pon_circ(r, s * ganancia * np.sqrt(1 - a), t)

def normal(l, r):
    m = max(np.abs(l).max(), np.abs(r).max())
    return l / m, r / m

def ancho(y, ms=15):
    return y, np.roll(y, int(ms / 1000 * SR))

def amb_manana(semilla=31):
    """Portada: brisa de mañana y un coro de pajaritos chicos, agudos y cortos, repartidos por todo el estéreo."""
    r = np.random.default_rng(semilla)
    l, d = ancho(ambiente_calido(semilla) * .55, 13)
    l, d = l.copy(), d.copy()
    for k in range(16):
        f = r.uniform(3900, 5600)
        notas = [(f * r.uniform(.95, 1.05), f * r.uniform(1.05, 1.3), r.uniform(.035, .07), r.uniform(.02, .05))
                 for _ in range(int(r.integers(2, 6)))]
        pon_estereo(l, d, silbido(notas, 9, semilla + k), r.uniform(0, DUR), r.uniform(.1, .26), r.uniform(-.85, .85))
    return normal(l, d)

def amb_ciudad(semilla=32):
    """Paramount (urbana): graves de ciudad a lo lejos y dos autos que pasan, uno hacia cada lado."""
    r = np.random.default_rng(semilla)
    n = N + int(.6 * SR)
    hum = pasa_bajos(pasa_bajos(r.standard_normal(n), 110), 110)
    l, d = ancho(circular(hum / np.abs(hum).max()) * .5, 20)
    l, d = l.copy(), d.copy()
    for t0, dur, p0, p1, f in ((.3, 2.6, -.85, .85, 430), (2.9, 2.4, .85, -.85, 350)):
        tt = t_(dur)
        k = tt / dur
        auto = svf_bandpass(r.standard_normal(len(tt)), f * (1.18 - .36 * k), .6) * np.sin(np.pi * k) ** 3
        auto = auto / np.abs(auto).max() * .6
        pan = p0 + (p1 - p0) * k
        pon_circ(l, auto * np.sqrt((1 - pan) / 2), t0)
        pon_circ(d, auto * np.sqrt((1 + pan) / 2), t0)
    return normal(l, d)

def timbre_bici():
    """Timbre de bicicleta: dos rachas de golpecitos sobre una campanita metálica."""
    t = t_(.95)
    y = np.zeros(len(t))
    for g in (0, .055, .11, .165, .33, .385, .44):
        i = int(g * SR)
        tt = t[:len(t) - i]
        y[i:] += sum(a * np.sin(2 * np.pi * 3150 * q * tt) * np.exp(-tt / dd)
                     for q, a, dd in ((1, 1, .22), (1.47, .45, .13), (2.31, .25, .07), (.53, .3, .28)))
    y = pasa_bajos(y * np.minimum(t / .001, 1), 6500)
    return y / np.abs(y).max()

def tecla(r, f=None):
    t = t_(.04)
    y = np.diff(r.standard_normal(len(t) + 1)) * np.exp(-t / .0014)
    y = svf_bandpass(y, np.full(len(t), f or r.uniform(2100, 3300)), 1.5)
    return y / np.abs(y).max()

def amb_interior(semilla=34):
    """Chasm (laptop): ambiente de cuarto tranquilo, un zumbido eléctrico muy bajo y alguien que teclea un momento."""
    r = np.random.default_rng(semilla)
    n = N + int(.6 * SR)
    t = np.arange(n) / SR
    cuarto = pasa_bajos(r.standard_normal(n), 420)
    y = cuarto / np.abs(cuarto).max() + .06 * np.sin(2 * np.pi * 60 * t) + .03 * np.sin(2 * np.pi * 120 * t)
    l, d = ancho(circular(y) * .5, 11)
    l, d = l.copy(), d.copy()
    tt = 2.45
    while tt < 3.35:
        pon_estereo(l, d, tecla(r), tt, r.uniform(.5, .85), .35)
        tt += r.uniform(.07, .19)
    return normal(l, d)

def clac_riel(r):
    t = t_(.16)
    golpe_ = np.sin(2 * np.pi * np.cumsum(62 + 40 * np.exp(-t / .01)) / SR) * envolvente(t, .002, .05)
    metal = svf_bandpass(np.diff(r.standard_normal(len(t) + 1)) * np.exp(-t / .004), np.full(len(t), 820.0), 1.4)
    y = pasa_bajos(golpe_ + .5 * metal / np.abs(metal).max(), 1100)
    return y / np.abs(y).max()

def amb_tren(semilla=35):
    """Subterra (viajero diario): un tren lejos, rumor grave que respira y el ta-dum de las ruedas en los rieles."""
    r = np.random.default_rng(semilla)
    n = N + int(.6 * SR)
    t = np.arange(n) / SR
    rumor = pasa_bajos(pasa_bajos(r.standard_normal(n), 170), 170)
    rumor = rumor / np.abs(rumor).max() * (1 + .25 * np.sin(2 * np.pi * t / DUR))
    l, d = ancho(circular(rumor) * .55, 17)
    l, d = l.copy(), d.copy()
    for k in range(4):
        for dd, a in ((0, 1), (.13, .75)):
            pon_estereo(l, d, clac_riel(r), .2 + k * 1.25 + dd, .55 * a, -.25)
    return normal(l, d)

def amb_agua(semilla=36):
    """Indago (día a día): un arroyo chico; burbujas que suben de tono, como suena el agua de verdad."""
    r = np.random.default_rng(semilla)
    n = N + int(.6 * SR)
    base = svf_bandpass(r.standard_normal(n), np.full(n, 850.0), .5)
    l, d = ancho(circular(base / np.abs(base).max()) * .3, 16)
    l, d = l.copy(), d.copy()
    for _ in range(int(DUR * 48)):
        dur = r.uniform(.014, .05)
        tt = t_(dur)
        f = r.uniform(480, 1500) * (1 + tt / dur * r.uniform(.3, 1.2))
        burbuja = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / (dur / 3)) * np.minimum(tt / .001, 1)
        pon_estereo(l, d, burbuja, r.uniform(0, DUR), r.uniform(.15, .5), r.uniform(-.75, .75))
    return normal(l, d)

def paso(r):
    t = t_(.12)
    golpe_ = np.sin(2 * np.pi * np.cumsum(95 + 60 * np.exp(-t / .008)) / SR) * envolvente(t, .002, .03)
    grava = svf_bandpass(r.standard_normal(len(t)), np.full(len(t), 2600.0), .8)
    grava = grava * pasa_bajos(np.abs(r.standard_normal(len(t))), 300) * envolvente(t, .004, .035)
    y = golpe_ + .6 * grava / np.abs(grava).max()
    return y / np.abs(y).max()

def amb_parque(semilla=37):
    """EnRoute (deportiva): aire libre con viento más vivo y alguien que pasa corriendo sobre grava, de izquierda a derecha."""
    r = np.random.default_rng(semilla)
    l, d = ancho(ambiente_calido(semilla) * .6, 14)
    l, d = l.copy(), d.copy()
    t0, t1 = 1.5, 3.9
    tt = t0
    while tt < t1:
        k = (tt - t0) / (t1 - t0)
        pon_estereo(l, d, paso(r), tt, .75 * np.sin(np.pi * k) ** 1.5, -.75 + 1.5 * k)
        tt += .34 + r.uniform(-.015, .015)
    return normal(l, d)

def grillo(f, periodo, pulsos, desfase):
    t = np.arange(N) / SR
    reja = np.zeros(N)
    largo = int(.012 * SR)
    v = np.sin(np.pi * np.arange(largo) / largo) ** 2
    for inicio in np.arange(desfase, DUR, periodo):
        for p in range(pulsos):
            i = int((inicio + p * .022) * SR)
            if i + largo <= N:
                reja[i:i + largo] += v
    return np.sin(2 * np.pi * f * t) * reja

def amb_selva(semilla=38):
    """Lithos: bosque tropical a media tarde, dos grillos que cantan a ritmos distintos y brisa suave."""
    l, d = ancho(ambiente_calido(semilla) * .45, 12)
    l, d = l.copy(), d.copy()
    g1, g2 = grillo(4700, .5, 3, .05), grillo(5350, .625, 4, .3)
    l += .5 * g1 * np.sqrt(.75) + .4 * g2 * np.sqrt(.22)
    d += .5 * g1 * np.sqrt(.25) + .4 * g2 * np.sqrt(.78)
    return normal(l, d)

def amb_acorde():
    """Cierre: un acorde cálido y muy bajo (Do mayor 7) que respira; cada frecuencia da vueltas enteras en 5 s."""
    t = np.arange(N) / SR
    l, d = np.zeros(N), np.zeros(N)
    for f in (130.81, 196.0, 261.63, 329.63, 392.0, 493.88):
        f = round(f * DUR) / DUR
        peso = 1 / (1 + f / 260)
        l += peso * np.sin(2 * np.pi * (f - .2) * t)
        d += peso * np.sin(2 * np.pi * (f + .2) * t + 1.1)
    respira = .72 + .28 * np.sin(2 * np.pi * t / DUR - np.pi / 2)
    return normal(l * respira, d * respira)

def pulsado(f, dur=.45):
    """Nota de marimba: fundamental y un parcial alto que se apaga rápido."""
    t = t_(dur)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t / .16) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / .03)
    return y * np.minimum(t / .002, 1) / 1.35

def madera(f, dur=.12):
    """Bloque de madera: tono corto y seco."""
    t = t_(dur)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t / .028) + .4 * np.sin(2 * np.pi * f * 2.73 * t) * np.exp(-t / .012)
    return y * np.minimum(t / .0007, 1) / 1.4

def clic_doble(semilla=41):
    r = np.random.default_rng(semilla)
    y = np.zeros(int(.09 * SR))
    for d_, f in ((0, 3400.0), (.045, 2900.0)):
        k = tecla(r, f)
        i = int(d_ * SR)
        y[i:i + len(k)] += k[:len(y) - i]
    return y / np.abs(y).max()

def tecla_boton(semilla=42):
    """Una tecla que baja y sube, con un poco de cuerpo grave."""
    r = np.random.default_rng(semilla)
    t = t_(.1)
    y = np.zeros(len(t))
    y[:len(tecla(r))] += tecla(r, 1900)
    i = int(.055 * SR)
    y[i:i + int(.04 * SR)] += .6 * tecla(r, 2600)[:len(t) - i]
    y += .5 * np.sin(2 * np.pi * np.cumsum(160 + 90 * np.exp(-t / .006)) / SR) * envolvente(t, .001, .012)
    return y / np.abs(y).max()

def elastico(semilla=43):
    """Chasquido de elástico deportivo: golpe de ruido y un tono que cae rápido."""
    r = np.random.default_rng(semilla)
    t = t_(.09)
    ruido = np.diff(r.standard_normal(len(t) + 1)) * np.exp(-t / .002)
    tono = np.sin(2 * np.pi * np.cumsum(140 + 320 * np.exp(-t / .01)) / SR) * envolvente(t, .001, .02)
    y = .5 * ruido / np.abs(ruido).max() + tono
    return y / np.abs(y).max()

def obturador(semilla=44):
    """Obturador de cámara: clic, cortina y clac."""
    r = np.random.default_rng(semilla)
    t = t_(.14)
    y = np.zeros(len(t))
    for d_, f, a in ((0, 2300.0, 1), (.075, 1600.0, .8)):
        i = int(d_ * SR)
        n = min(int(.04 * SR), len(t) - i)
        y[i:i + n] += a * svf_bandpass(np.diff(r.standard_normal(n + 1)) * np.exp(-np.arange(n) / SR / .003), np.full(n, f), 1.8)
    cortina = svf_bandpass(r.standard_normal(len(t)), np.full(len(t), 3500.0), .8) * np.exp(-((t - .04) / .025) ** 2)
    y = y / np.abs(y).max() + .25 * cortina / np.abs(cortina).max()
    return y / np.abs(y).max()

def hojarasca(dur=.45, semilla=45):
    """Hojas secas que se mueven: roce granulado y agudo."""
    r = np.random.default_rng(semilla)
    t = t_(dur)
    k = t / dur
    y = svf_bandpass(r.standard_normal(len(t)), 3200 - 900 * k, .9)
    y = y * (pasa_bajos(np.abs(r.standard_normal(len(t))), 90) ** 2) * np.sin(np.pi * k) ** 1.2
    return y / np.abs(y).max()

YIGUIRRO = [(2300, 2900, .14, .05), (2900, 2500, .11, .04), (3300, 3050, .1, .06), (2750, 2150, .2, 0)]
LEJANO = [(3000, 2350, .26, .12), (3000, 2350, .26, 0)]

def escena(indice=1, total=9):
    """Perfil de foto realista. Cada lámina tiene su propio paisaje sonoro, su sonido de movimiento, su sonido para el
    botón y su salida, para que ningún video suene igual al otro. indice 0 es la portada y total-1 el cierre;
    del 1 al 7 van Aion, Paramount, Chasm, Subterra, Indago, EnRoute y Lithos."""
    m = Mezcla()
    boton = T0 + .66                                                  # el botón de WhatsApp aparece en todas las de producto
    def fondo(lr, db):
        m.l += lr[0] * 10 ** (db / 20)
        m.r += lr[1] * 10 ** (db / 20)
    if indice == total - 1 and total > 1:
        indice = 8
    if indice == 0:        # Portada: mañana con pajaritos; la luz entra, una nota de marimba con "Deslizá"
        fondo(amb_manana(), -24)
        m.pon(oleada(), T0, -15)
        m.pon(pulsado(659.25), T0 + .76, -17, .3)
        m.pon(pulsado(987.77, .3), 2.55, -24, .55)                    # la flecha empuja: la nota de arriba, más bajita
        m.pon_paneo(whoosh(.42, 500, 1700, ataque=.1, caida=.12), SALIDA - .06, -20, -.4, .9)
    elif indice == 1:      # Aion: la aprobada. Viento entre hojas, cierre de mochila, yigüirro y toque
        fondo(ancho(ambiente_calido(), 17), -25)
        m.pon(cierre_mochila(), T0 + .05, -13, -.15)
        m.pon(toque(), boton, -17, .35)
        m.pon(silbido(YIGUIRRO, semilla=1), 1.55, -24, -.6)
        m.pon(silbido(LEJANO, 4.5, 3), 3.0, -27, .65)
        m.pon(roce(), SALIDA - .05, -21)
    elif indice == 2:      # Paramount: ciudad lejos, la cámara pasa de lado, timbre de bici
        fondo(amb_ciudad(), -25)
        m.pon_paneo(deslizar(), T0, -15, -.7, .7)
        m.pon(clic_doble(), boton, -18, .3)
        m.pon(timbre_bici(), 2.3, -27, .55)
        m.pon_paneo(whoosh(.4, 1300, 420, ataque=.06, caida=.12), SALIDA - .06, -19, .2, .9)
    elif indice == 3:      # Chasm: cuarto tranquilo con alguien tecleando; el lente cambia de foco
        fondo(amb_interior(), -27)
        m.pon(servo(), T0 + .15, -23, .1)
        m.pon(clic_foco(), T0 + 1.2, -15, .1)
        m.pon(tecla_boton(), boton, -16, .3)
        m.pon(obturador(), SALIDA - .03, -17)
    elif indice == 4:      # Subterra: un tren lejos; ráfaga con el paneo vertical
        fondo(amb_tren(), -23)
        m.pon(rafaga(), T0, -17)
        m.pon(pop(560, 210), boton, -18, .3)
        m.pon(whoosh(.5, 1400, 280, ataque=.08, caida=.16), SALIDA - .06, -18)
    elif indice == 5:      # Indago: arroyo; el iris se abre; un pájaro
        fondo(amb_agua(), -26)
        m.pon(diafragma(), T0, -12, -.1)
        m.pon(madera(880), boton, -15, .3)
        m.pon(silbido(YIGUIRRO, semilla=6), 2.05, -25, -.6)
        m.pon(whoosh(.45, 900, 300, ataque=.12, caida=.14, q=.7), SALIDA - .06, -20)
    elif indice == 6:      # EnRoute: parque con alguien corriendo; cortina y contador
        fondo(amb_parque(), -24)
        m.pon(roce(.7, 12), T0, -17, -.1)
        m.pon(contador(), T0 + .5, -14, .3)
        m.pon(elastico(), boton, -16, .3)
        m.pon(whoosh(.26, 2200, 600, ataque=.03, caida=.07), SALIDA - .02, -17)
    elif indice == 7:      # Lithos: selva con grillos; la cámara se aleja y cierra la hebilla
        fondo(amb_selva(), -26)
        m.pon(whoosh(.7, 1500, 420, ataque=.08, caida=.2), T0, -22)
        m.pon(hebilla(), T0 + .3, -12, -.2)
        m.pon(madera(520, .14), boton, -15, .3)
        m.pon(silbido(LEJANO, 4.5, 8), 2.9, -27, .6)
        m.pon(hojarasca(), SALIDA - .05, -20, -.2)
    else:                  # Cierre: acorde cálido; un tic por dígito del 8440 3333 y una campanita con el subrayado
        fondo(amb_acorde(), -29)
        m.pon(toque(), T0 + .3, -16)
        for k, h in enumerate([0, .05, .09, .13, .16, .19, .21, .23]):
            m.pon(tic_suave(30 + k), T0 + .3 + h + .2, -21 - (k % 2), -.4 + k * .11)
        m.pon(campana(1567.98, 2.2), T0 + .62, -25, .2)
        m.pon(campana(2093.0, 2.0), T0 + .76, -27, .35)
        m.pon(roce(.3, 8), SALIDA - .05, -27)
    return m.final(circular=True)

def main(entrada, destino, perfil=None):
    clips = sorted(glob.glob(os.path.join(entrada, '*-[0-9][0-9].mp4')))
    if not clips:
        sys.exit('no hay clips en ' + entrada)
    if perfil == 'escena':
        sonidos = [escena(i, len(clips)) for i in range(len(clips))]
    else:
        sonidos = [portada() if i == 0 else cierre() if i == len(clips) - 1 else producto() for i in range(len(clips))]
    tope = max(np.abs(s).max() for s in sonidos)
    os.makedirs(destino, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for clip, s in zip(clips, sonidos):
            s = s * (10 ** (-1.5 / 20) / tope)            # una sola ganancia para todos: el más fuerte queda en -1,5 dB
            wav = os.path.join(tmp, 'a.wav')
            wavfile.write(wav, SR, (s * 32767).astype(np.int16))
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', clip, '-i', wav, '-map', '0:v', '-map', '1:a',
                            '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', str(DUR), '-movflags', '+faststart',
                            os.path.join(destino, os.path.basename(clip))], check=True)
            print(os.path.basename(clip))

if __name__ == '__main__':
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    main(*sys.argv[1:])
