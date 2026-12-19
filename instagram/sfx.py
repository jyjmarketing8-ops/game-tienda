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
  Escena    sonidos naturales: viento tibio entre hojas en loop, dos pájaros que silban lejos (en otro
            momento en cada lámina) y un toque suave cuando aparece el botón de WhatsApp. Cada lámina suma
            el sonido de su movimiento: luz que entra, cierre de mochila, paso de cámara, motor de enfoque,
            ráfaga, iris, contador, hebilla o los dígitos del número.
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

PAJAROS = {   # (segundo, dB, paneo) de los dos pájaros en cada lámina: nunca caen igual de una lámina a la otra
    0: ((1.95, -24, -.55), (3.35, -27, .6)),  1: ((1.55, -24, -.6), (3.0, -27, .65)),
    2: ((2.25, -25, .5), (3.7, -27, -.6)),    3: ((1.9, -25, -.4), (3.45, -27, .7)),
    4: ((1.4, -24, .6), (2.85, -27, -.5)),    5: ((2.05, -24, -.65), (3.55, -27, .45)),
    6: ((2.4, -25, .55), (3.75, -27, -.55)),  7: ((1.7, -24, -.5), (3.2, -27, .6)),
    8: ((2.05, -25, .6), (3.4, -28, -.6)),
}

def escena(indice=1, total=9):
    """Perfil de foto realista: ambiente y pájaros en todas, y un sonido propio que sigue la animación de cada lámina.
    indice 0 es la portada, total-1 el cierre; del 1 al 7 van Aion, Paramount, Chasm, Subterra, Indago, EnRoute y Lithos."""
    final = indice == total - 1 and total > 1
    m = Mezcla()
    amb = ambiente_calido()
    m.l += amb * 10 ** (-25 / 20)
    m.r += np.roll(amb, int(.017 * SR)) * 10 ** (-25 / 20)
    boton = T0 + .66                                               # el botón de WhatsApp aparece en todas las de producto
    if indice == 0:                                                # portada: la luz entra y el sol barre la pared
        m.pon(oleada(), T0, -15)
        m.pon(toque(), T0 + .76, -18, .35)                         # "Deslizá"
        m.pon(roce(.3, 9), 2.55, -22, .45)                         # la flecha empuja
    elif final:                                                    # cierre: cada dígito del 8440 3333 cae con un tic
        m.pon(toque(), T0 + .3, -16)
        for k, h in enumerate([0, .05, .09, .13, .16, .19, .21, .23]):
            m.pon(tic_suave(30 + k), T0 + .3 + h + .2, -21 - (k % 2), -.4 + k * .11)
        m.pon(roce(.3, 8), T0 + .62, -26, .3)                      # se dibuja el subrayado
    else:
        plan = {
            1: lambda: m.pon(cierre_mochila(), T0 + .05, -13, -.15),                  # Aion: enfoque y cierre de mochila
            2: lambda: m.pon_paneo(deslizar(), T0, -15, -.7, .7),                      # Paramount: travelling de lado
            3: lambda: (m.pon(servo(), T0 + .15, -24, .1),                             # Chasm: el lente cambia de foco
                        m.pon(clic_foco(), T0 + 1.2, -15, .1)),
            4: lambda: m.pon(rafaga(), T0, -17),                                       # Subterra: paneo vertical
            5: lambda: m.pon(diafragma(), T0, -12, -.1),                               # Indago: el iris se abre
            6: lambda: (m.pon(roce(.7, 12), T0, -17, -.1),                             # EnRoute: la cortina sube
                        m.pon(contador(), T0 + .5, -14, .3)),                          #   y el precio gira
            7: lambda: (m.pon(whoosh(.7, 1500, 420, ataque=.08, caida=.2), T0, -22),   # Lithos: la cámara se aleja
                        m.pon(hebilla(), T0 + .3, -12, -.2)),
        }
        plan[indice]()
        m.pon(toque(), boton, -17, .35)
    (t1, d1, p1), (t2, d2, p2) = PAJAROS[indice % 9]
    m.pon(silbido([(2300, 2900, .14, .05), (2900, 2500, .11, .04), (3300, 3050, .1, .06),
                   (2750, 2150, .2, 0)], semilla=1 + indice), t1, d1, p1)        # yigüirro lejos
    m.pon(silbido([(3000, 2350, .26, .12), (3000, 2350, .26, 0)], 4.5, 3 + indice), t2, d2, p2)
    m.pon(roce(), SALIDA - .05, -21)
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
