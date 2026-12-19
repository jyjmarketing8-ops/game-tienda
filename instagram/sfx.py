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
  Escena    sonidos naturales: viento tibio entre hojas en loop, cierre de mochila mientras la foto
            enfoca, dos pájaros que silban lejos y un toque suave cuando aparece el botón de WhatsApp.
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

def escena(final=False):
    """final=True es la lámina de cierre: sin el cierre de mochila; el toque cae cuando entra el número."""
    m = Mezcla()
    amb = ambiente_calido()
    m.l += amb * 10 ** (-25 / 20)
    m.r += np.roll(amb, int(.017 * SR)) * 10 ** (-25 / 20)
    if final:
        m.pon(toque(), T0 + .3, -15)                            # entra el 8440 3333
        m.pon(roce(.3, 8), T0 + .55, -26, .3)                   # se dibuja el subrayado
    else:
        m.pon(cierre_mochila(), T0 + .05, -13, -.15)            # firma de mochila mientras la foto enfoca
        m.pon(toque(), T0 + .66, -17, .35)                      # aparece el botón de WhatsApp
    m.pon(silbido([(2300, 2900, .14, .05), (2900, 2500, .11, .04), (3300, 3050, .1, .06),
                   (2750, 2150, .2, 0)], semilla=1), 1.55, -24, -.6)          # yigüirro lejos, a la izquierda
    m.pon(silbido([(3000, 2350, .26, .12), (3000, 2350, .26, 0)], 4.5, 3), 3.0, -27, .65)   # otro, más lejos
    m.pon(roce(), SALIDA - .05, -21)
    return m.final(circular=True)

def main(entrada, destino, perfil=None):
    clips = sorted(glob.glob(os.path.join(entrada, '*-[0-9][0-9].mp4')))
    if not clips:
        sys.exit('no hay clips en ' + entrada)
    if perfil == 'escena':
        sonidos = [escena(final=(i == len(clips) - 1 and len(clips) > 1)) for i in range(len(clips))]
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
