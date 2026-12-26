"""原創音樂與音效（numpy 合成，不用顯卡）。 python tools/audio.py [名稱...] → public/audio/*.m4a"""
import subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from scipy import signal as sg
SR = 32000; OUT = Path(__file__).resolve().parent.parent / "public" / "audio"; OUT.mkdir(parents=True, exist_ok=True)
T = lambda d: np.arange(int(d * SR)) / SR
midi = lambda n: 440 * 2 ** ((n - 69) / 12)
def bp(x, lo, hi, o=2): return sg.sosfilt(sg.butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sg.sosfilt(sg.butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sg.sosfilt(sg.butter(o, f, "high", fs=SR, output="sos"), x)
def env(n, a, r): e = np.ones(n); A = max(1, min(n, int(a * SR))); R = max(1, min(n, int(r * SR))); e[:A] *= .5 - .5 * np.cos(np.linspace(0, np.pi, A)); e[-R:] *= .5 + .5 * np.cos(np.linspace(0, np.pi, R)); return e
class Loop:
    """環狀緩衝：尾音繞回開頭，天生無縫"""
    def __init__(s, d, seed): s.n = int(d * SR); s.b = np.zeros((2, s.n)); s.w = np.zeros((2, s.n)); s.r = np.random.default_rng(seed)
    def add(s, x, t, g=1., pan=0., wet=.4):
        i = (int(t * SR) + np.arange(len(x))) % s.n
        for c, k in ((0, np.cos((pan + 1) * np.pi / 4)), (1, np.sin((pan + 1) * np.pi / 4))): np.add.at(s.b[c], i, x * g * k * (1 - wet * .5)); np.add.at(s.w[c], i, x * g * k * wet)
    def done(s, sec=4.5, dark=3200, g=1.):
        m = int(sec * 1.6 * SR); m = min(m, s.n); o = []
        for c in range(2):
            ir = s.r.normal(size=m) * np.exp(-np.arange(m) / SR * 6.9 / sec); ir = lp(ir, dark, 1); ir[:int(.02 * SR)] *= np.linspace(0, 1, int(.02 * SR)); ir /= np.sqrt((ir ** 2).sum())
            o.append(s.b[c] + np.fft.irfft(np.fft.rfft(s.w[c]) * np.fft.rfft(ir, s.n), s.n) * g)
        return np.stack(o)
def pad(f, d, r, bright=5, a=2.5, rel=3.5, vib=.15):
    t = T(d); x = np.zeros(len(t))
    for det in (-.10, -.04, .05, .11):
        ph = 2 * np.pi * np.cumsum(f * 2 ** ((det + vib * .3 * np.sin(2 * np.pi * (.13 + r.random() * .12) * t + r.random() * 6)) / 12)) / SR + r.random() * 6
        for k in range(1, 12): x += np.sin(k * ph) / k ** 1.25 * np.exp(-((k - 1) / bright) ** 1.2) * (1 + .3 * np.sin(2 * np.pi * (.07 + .05 * k) * t + k))
    return x * env(len(t), a, rel) / 6
def bell(f, d=4, ratio=3.01, idx=1.6, dec=1.6): t = T(d); return np.sin(2 * np.pi * f * t + idx * np.exp(-t * 3.2) * np.sin(2 * np.pi * f * ratio * t)) * np.exp(-t * dec) * env(len(t), .004, .3)
def felt(f, d=4.5, r=None):
    t = T(d); x = sum(np.sin(2 * np.pi * f * k * np.sqrt(1 + .0004 * k * k) * t + k) * np.exp(-t * (.75 + .55 * k)) / k ** 1.7 for k in range(1, 9)); n = bp(np.random.default_rng(int(f)).normal(size=len(t)), 300, 1500) * np.exp(-t * 60) * .12; return (x + n) * env(len(t), .006, .5) * .6
def kal(f, d=2.4): t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 2.6) + .28 * np.sin(2 * np.pi * f * 5.42 * t) * np.exp(-t * 11) + .12 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 5)) * env(len(t), .003, .2)
def taiko(f=62, d=1.4, h=1.): t = T(d); r = np.random.default_rng(int(f * 10)); return np.tanh(1.7 * (np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-t * 26)) / 26 * 1.2)) * np.exp(-t * 4.4) + lp(r.normal(size=len(t)), 900 * h) * np.exp(-t * 30) * .9))
def strings(f, d, r, a=.03): t = T(d); x = sg.sawtooth(2 * np.pi * f * t + r.random() * 6) + sg.sawtooth(2 * np.pi * f * 1.004 * t + r.random() * 6) + sg.sawtooth(2 * np.pi * f * .996 * t); return lp(x, min(3800, f * 7)) * env(len(t), a, .12) / 3

def m_reef():
    L = Loop(72, 1); r = L.r; ch = [[38, 57, 61, 64, 66], [37, 57, 61, 64, 69], [35, 54, 57, 62, 66], [31, 54, 57, 59, 62], [38, 57, 62, 64, 69], [33, 57, 61, 64, 68], [35, 54, 59, 62, 66], [31, 55, 59, 62, 66]]
    for i, c in enumerate(ch):
        t0 = i * 9; L.add(pad(midi(c[0]), 11, r, 3), t0, .42, 0, .3)
        for j, n in enumerate(c[1:]): L.add(pad(midi(n), 11.5, r, 4), t0 + j * .25, .13, (j - 1.5) * .45, .6)
        for k in range(18):
            if r.random() < .72: n = c[1 + int(r.integers(0, 4))] + (12 if r.random() < .6 else 24); L.add(kal(midi(n)), t0 + k * .5 + r.normal(0, .012), .075 + .05 * r.random(), r.uniform(-.7, .7), .55)
        for tt, n in ((0, c[3] + 12), (2.5, c[4] + 12), (4, c[2] + 12), (6.5, c[3] + 14 if i % 2 else c[4] + 12)): L.add(felt(midi(n)), t0 + tt + .02, .20, .1, .5)
    return L.done(4.2, 4200, .9), -17
def m_twilight():
    L = Loop(80, 2); r = L.r; ch = [[35, 54, 57, 61], [31, 54, 57, 59], [28, 52, 55, 59], [33, 52, 57, 61], [35, 50, 57, 62], [31, 50, 54, 57], [28, 55, 59, 62], [30, 54, 58, 61]]
    for i, c in enumerate(ch):
        t0 = i * 10; L.add(pad(midi(c[0]), 13, r, 2.4, 3.5, 4.5), t0, .55, 0, .3)
        for j, n in enumerate(c[1:]): L.add(pad(midi(n), 13, r, 2.6, 4, 5), t0 + j * .5, .15, (j - 1) * .6, .7)
        for tt, k in ((1.2, 3), (3.9, 2), (4.6, 1), (7.4, 3)): 
            if r.random() < .8: L.add(bell(midi(c[k] + 24), 5, 2.76, 1.1, 1.0), t0 + tt, .06, r.uniform(-.8, .8), .85)
        for tt, k in ((2.4, 1), (5.8, 2)): L.add(felt(midi(c[k] + 12)), t0 + tt, .17, -.2, .65)
        L.add(taiko(48, 1.8, .3), t0, .20, 0, .5); L.add(taiko(46, 1.8, .3), t0 + 5, .13, 0, .5)
    return L.done(6.5, 2600, 1.0), -18
def m_abyss():
    L = Loop(80, 3); r = L.r
    for i, n in enumerate([26, 26, 27, 26, 24, 26, 25, 26]): L.add(pad(midi(n), 14, r, 3.2, 4, 5), i * 10, .62, 0, .25); L.add(pad(midi(n + 12 + 7 * (i % 2)), 13, r, 2, 5, 5), i * 10 + 2, .22, .4 * (-1) ** i, .6)
    for i, (a, b) in enumerate([(62, 63), (57, 61), (60, 66), (62, 68), (55, 56), (62, 69), (61, 65), (57, 63)]): L.add(pad(midi(a), 9, r, 1.7, 4, 4.5), i * 10 + 3, .085, -.6, .95); L.add(pad(midi(b), 8, r, 1.7, 4, 4), i * 10 + 4.5, .07, .6, .95)
    for k in range(7):
        f = r.uniform(180, 520); t = T(6); x = sum(np.sin(2 * np.pi * f * q * t * (1 - .01 * t / 6)) * np.exp(-t * (1 + .5 * j)) / (j + 1) for j, q in enumerate((1, 1.47, 2.09, 2.56, 3.39))); L.add(x * env(len(t), .3, 2), r.uniform(0, 80), .05, r.uniform(-.9, .9), 1.)
    for i, n in ((1, 74), (3.2, 69), (4.1, 70), (6.3, 65), (7.1, 74)): L.add(felt(midi(n), 6), i * 10, .14, .15, .85)
    for i in range(40): L.add(taiko(40, .9, .15), i * 2, .13 if i % 2 else .20, 0, .25); L.add(taiko(38, .8, .15), i * 2 + .34, .10, 0, .25)
    return L.done(8, 1900, 1.1), -18
def m_climax():
    b = 60 / 116; L = Loop(b * 4 * 32, 4); r = L.r; bar = b * 4; root = [38, 38, 34, 36, 38, 41, 34, 33]
    for i in range(32):
        n = root[(i // 1) % 8] if i >= 8 else [38, 38, 34, 33][i // 2]; t0 = i * bar; hot = .75 if i < 8 else 1
        for k in range(16): a = 1. if k % 4 == 0 else .62 if k % 2 == 0 else .45; L.add(strings(midi(n + [0, 0, 12, 0, 7, 0, 12, 10][k % 8]), b / 4 * 1.05, r, .008), t0 + k * b / 4, .115 * a * hot, -.35 if k % 2 else .3, .22)
        L.add(strings(midi(n - 12), bar, r, .1), t0, .17 * hot, 0, .2)
        for tt, f, g in ((0, 58, .62), (1.5, 66, .34), (2, 58, .5), (2.75, 72, .3), (3, 66, .42), (3.5, 78, .32), (3.75, 78, .36)): L.add(taiko(f), t0 + tt * b, g * hot, (f - 66) / 24, .32)
        if i % 2 == 0:
            for j, q in enumerate((0, 3, 7, 12) if i % 8 < 6 else (0, 4, 7, 10)): L.add(pad(midi(n + 12 + q), bar * 2.1, r, 6, .9, 1.0, .25), t0, .13 * hot, (j - 1.5) * .4, .5)
        if i % 8 == 7: t = T(bar); L.add(hp(r.normal(size=len(t)), 1500) * (t / bar) ** 3, t0, .10, 0, .5)
        if i >= 16 and i % 4 == 0:
            for tt, q in ((0, 74), (3, 72), (4, 70), (7, 69), (8, 65), (11, 69), (12, 74)): L.add(strings(midi(q), b * (2.6 if tt % 4 == 0 else 1), r, .08), t0 + tt * b, .11, .1, .55)
    return L.done(2.6, 4200, .8), -14
# ── 音效（單聲道） ──
def rv(x, sec, wet, dark=2600, tail=None):
    r = np.random.default_rng(9); m = int(sec * 1.5 * SR); ir = lp(r.normal(size=m) * np.exp(-np.arange(m) / SR * 6.9 / sec), dark, 1); ir /= np.sqrt((ir ** 2).sum()); y = np.concatenate([x, np.zeros(int((tail or sec) * SR))]); w = sg.fftconvolve(y, ir)[:len(y)]; o = y + w * wet; o[-int(.1 * SR):] *= np.linspace(1, 0, int(.1 * SR)); return o
R = lambda s, d: np.random.default_rng(s).normal(size=int(d * SR))
def ping(): t = T(1.1); f = 1180 - 60 * t; return rv(np.sin(2 * np.pi * f * t) * np.exp(-t * 4.5) * env(len(t), .004, .3) + .25 * np.sin(4 * np.pi * f * t) * np.exp(-t * 9), 3.4, 1.5, 2400), -20
def creak(s, d, f0):
    r = np.random.default_rng(s); t = T(d); rate = 24 + 60 * np.abs(np.interp(t, np.linspace(0, d, 9), r.random(9))) ; ph = np.cumsum(rate) / SR; ex = (np.diff(np.floor(ph), prepend=0) > 0) * r.uniform(.4, 1, len(t)); x = np.zeros(len(t))
    for k in range(6): f = f0 * (1 + k * .83 + r.random() * .3); q = sg.iirpeak(f, 26, fs=SR); x += sg.lfilter(*q, ex) / (1 + k * .4)
    return rv(x * env(len(t), .1, .5), 2.2, .9, 1800), -18
def creak1(): return creak(1, 1.9, 92)
def creak2(): return creak(2, 2.6, 68)
def creak3(): return creak(3, 1.4, 140)
def crack():
    r = np.random.default_rng(4); x = np.zeros(SR)
    for i in range(16): j = int((r.random() ** 2.2) * .7 * SR); n = int(.05 * SR); e = np.exp(-np.arange(n) / SR * r.uniform(90, 260)); x[j:j + n] += hp(r.normal(size=n), 1400) * e * r.uniform(.3, 1)
    return rv(x, 1.3, .5, 5000), -18
def hit(): t = T(.9); return rv(np.tanh(2.4 * (np.sin(2 * np.pi * 54 * t + 5 * np.exp(-t * 18)) * np.exp(-t * 6) + .5 * bp(R(5, .9), 180, 700) * np.exp(-t * 15) + .3 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 9) for f in (211, 347, 523)))), 1.6, .7, 1500), -14
def bubbles(d=2.2, s=6, n=90):
    r = np.random.default_rng(s); x = np.zeros(int(d * SR))
    for i in range(n): j = int(r.random() * (d - .15) * SR); m = int(r.uniform(.03, .10) * SR); t = np.arange(m) / SR; f = r.uniform(320, 1500); x[j:j + m] += np.sin(2 * np.pi * (f * t + f * 2.4 * t * t)) * np.exp(-t * 34) * r.uniform(.2, 1)
    return x
def blow(): d = 2.6; t = T(d); return rv((bp(R(7, d), 260, 1900) * .35 * np.exp(-t * 1.0) + bubbles(d, 8, 170) * .5) * env(len(t), .06, .8), 1.2, .4, 2500), -18
def alarm(): t = T(.5); return (np.sin(2 * np.pi * 760 * t) + .3 * np.sin(2 * np.pi * 1520 * t)) * (sg.square(2 * np.pi * 4 * t) > 0) * env(len(t), .01, .05), -24
def tick(): t = T(.07); return np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 70), -28
def scanok(): x = np.zeros(int(1.0 * SR)); [x.__setitem__(slice(int(a * SR), int(a * SR) + len(bell(f, .7, 2.0, .8, 5))), x[int(a * SR):int(a * SR) + len(bell(f, .7, 2.0, .8, 5))] + bell(f, .7, 2.0, .8, 5)) for a, f in ((0, 659), (.09, 880), (.18, 1175))]; return rv(x, 1.6, .4, 5000), -21
def tap(): t = T(.09); return (np.sin(2 * np.pi * 480 * t) * np.exp(-t * 60) + .3 * R(9, .09) * np.exp(-t * 240)), -26
def grab(): t = T(.5); return rv(bp(R(10, .5), 700, 3200) * np.exp(-((t - .05) / .02) ** 2) + sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 22) for f in (640, 1130, 1710)) * .4, .8, .4), -19
def servo(): t = T(1.2); return (sg.sawtooth(2 * np.pi * (148 + 14 * np.sin(2 * np.pi * .8 * t)) * t) * .3 + bp(R(11, 1.2), 900, 2400) * .2) * env(len(t), .1, .15), -30
def splash(): d = 2.4; t = T(d); return rv(bp(R(12, d), 300, 7000) * (np.exp(-t * 2.4) * (1 - np.exp(-t * 40))) + bubbles(d, 13, 80) * .3, 1.4, .3, 6000), -17
def eruption(): d = 5; t = T(d); return np.tanh(3 * (lp(R(14, d), 95, 3) * 3 + bp(R(15, d), 120, 700) * .5 * (1 + np.sin(2 * np.pi * 3.1 * t)))) * env(len(t), .25, 3), -15
def click(n, gap, s):
    r = np.random.default_rng(s); x = np.zeros(int((sum(gap(i) for i in range(n)) + .3) * SR)); p = .02
    for i in range(n):
        for q, g in ((0, 1), (.0052, .45), (.0104, .2)): j = int((p + q) * SR); m = int(.006 * SR); x[j:j + m] += hp(r.normal(size=m), 1500) * np.exp(-np.arange(m) / SR * 900) * g
        p += gap(i)
    return x
def whaleclick(): return rv(click(9, lambda i: .46, 16), 2.6, .8, 3500), -21
def whalebuzz(): return rv(click(80, lambda i: .10 * .955 ** i + .012, 17), 1.6, .5, 4000), -19
def whalemoan(): d = 3; t = T(d); f = 128 + 46 * np.sin(np.pi * t / d) + 5 * np.sin(2 * np.pi * 5 * t); p = 2 * np.pi * np.cumsum(f) / SR; return rv(sum(np.sin(k * p) / k ** 1.4 for k in range(1, 7)) * env(len(t), .5, 1.2), 4, 1.2, 1400), -18
def squidhit(): d = 1.3; t = T(d); return rv(np.tanh(2 * (lp(R(18, d), 420) * 2.6 * np.exp(-t * 5) + np.sin(2 * np.pi * 44 * t) * np.exp(-t * 4) + bp(R(19, d), 500, 1600) * .8 * np.exp(-((t - .5) / .18) ** 2) * (.5 + .5 * np.sin(2 * np.pi * 31 * t)))), 1.4, .5, 1700), -15
def glow(): x = np.zeros(int(2 * SR)); r = np.random.default_rng(20); [np.add.at(x, int(i * .11 * SR) + np.arange(len(bell(100, 1))), bell(1500 + r.random() * 1600, 1, 1.5, .3, 6) * .5) for i in range(9)]; return rv(x, 2.2, 1, 6000), -27
def powerdown(): d = 2.2; t = T(d); f = 240 * np.exp(-t * 1.5) + 24; p = 2 * np.pi * np.cumsum(f) / SR; return lp(sg.sawtooth(p) * .6 + np.sin(p * .5), 900) * env(len(t), .02, .8), -18
def beep(): t = T(.09); return np.sin(2 * np.pi * 1850 * t) * env(len(t), .006, .03), -25
def upgrade(): x = np.zeros(int(1.6 * SR)); [np.add.at(x, int(a * SR) + np.arange(len(felt(f, 1.2))), felt(f, 1.2)) for a, f in ((0, 293.7), (.11, 440), (.22, 587.3), (.36, 740))]; return rv(x, 2, .5, 4000), -19
MUS = dict(m_reef=m_reef, m_twilight=m_twilight, m_abyss=m_abyss, m_climax=m_climax)
SFX = {f.__name__: f for f in (ping, creak1, creak2, creak3, crack, hit, blow, alarm, tick, scanok, tap, grab, servo, splash, eruption, whaleclick, whalebuzz, whalemoan, squidhit, glow, powerdown, beep, upgrade)}
def one(n):
    x, db = {**MUS, **SFX}[n](); x = np.atleast_2d(x); x = x - x.mean(1, keepdims=True); rms = np.sqrt((x ** 2).mean()); x = x * 10 ** (db / 20) / rms; pk = np.abs(x).max()
    if pk > .89: x = np.tanh(x / .89 * 1.0) * .89 if pk < 2.2 else np.clip(np.tanh(x * (2.2 / pk) / .89) * .89, -1, 1)
    f = Path(tempfile.gettempdir()) / f"ds_{n}.raw"; f.write_bytes((x.T * 32767).astype("<i2").tobytes()); o = OUT / f"{n}.m4a"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", str(len(x)), "-i", str(f), "-c:a", "aac", "-b:a", "88k" if len(x) > 1 else "56k", "-movflags", "+faststart", str(o)], check=True); f.unlink()
    v = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(o), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr; g = lambda k: v.split(k)[1].split("dB")[0].strip(" :")
    return f"{n:11s} {x.shape[1]/SR:6.1f}s mean {g('mean_volume')} max {g('max_volume')}  {o.stat().st_size//1024} KB"
if __name__ == "__main__":
    with ProcessPoolExecutor(4) as ex:
        for m in ex.map(one, sys.argv[1:] or [*MUS, *SFX]): print(m, flush=True)
