"""音效合成（numpy）＋配樂剪成無縫循環 → public/audio/*.mp3，最後逐檔量長度與音量。"""
import subprocess, sys, wave
import numpy as np
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from scipy import signal as sg
R = Path(__file__).resolve().parent.parent; OUT = R / "public/audio"; TMP = R / "assets_src/raw/wav"; OUT.mkdir(parents=True, exist_ok=True); TMP.mkdir(parents=True, exist_ok=True)
SR = 44100; rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
N = lambda d: rng.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sg.sosfilt(sg.butter(o, [lo, min(hi, 21000)], "band", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sg.sosfilt(sg.butter(o, f, "low", fs=SR, output="sos"), x)
def env(d, a=.004, k=8): t = T(d); return np.minimum(1, t / a) * np.exp(-k * t)
def tone(f, d, k=6, a=.004, h=(1,)): t = T(d); f = np.broadcast_to(f, t.shape); p = np.cumsum(f) / SR * 2 * np.pi; return sum(g * np.sin(p * (i + 1)) for i, g in enumerate(h)) * env(d, a, k)
def sweep(a, b, d): return np.geomspace(a, b, int(d * SR))
def at(L, items):
    x = np.zeros(int(L * SR))
    for t, s, g in items: i = int(t * SR); n = min(len(s), len(x) - i); x[i:i + n] += s[:n] * g
    return x
def rev(x, d=.9, wet=.22, lo=4500):
    ir = lp(N(d), lo) * np.exp(-T(d) * 6 / d); ir /= np.sqrt((ir ** 2).sum()); y = np.concatenate([x, np.zeros(len(ir))])
    w = sg.fftconvolve(x, ir); y[:len(w)] += wet * w[:len(y)]; return y
def loop(x, f=.8):   # 首尾交疊
    n = int(f * SR); t = np.linspace(0, 1, n); y = x[n:].copy(); y[-n:] = y[-n:] * np.cos(t * np.pi / 2) + x[:n] * np.sin(t * np.pi / 2); return y
def clicks(L, rate, lo, hi, k=260, amp=1): return at(L, [(rng.uniform(0, L - .06), bp(N(.05), lo, hi) * env(.05, .0006, k), amp * rng.uniform(.2, 1)) for _ in range(int(L * rate))])
def chirp(f, L, n, r=.035): return at(L, [(i * r, tone(sweep(f, f * 1.25, .025), .025, 60, .002, (1, .4)), 1) for i in range(n)])
def bell(f, d=1.2): return tone(f, d, 4.5, .003, (1, .0, .32, 0, .1)) + .35 * tone(f * 2.76, d, 9)
def knock(f, d, k, lo, hi, g=1): return at(d, [(0, tone(sweep(f * 1.5, f, d * .6), d * .6, k, .001, (1, .5, .28)), g), (0, bp(N(min(d, .09)), lo, hi) * env(min(d, .09), .0006, 60), g * .8)])

def wet(d, f0, f1, k=14):  # 濕泥：低頻咕啾＋細小氣泡
    x = bp(N(d), 160, 1500) * env(d, .006, k); s = tone(sweep(f0, f1, d), d, k, .006, (1, .25)); return x * 1.2 + s * .8
S = {
 "scoop": at(.42, [(0, wet(.22, 210, 420), .9), (.07, bp(N(.06), 900, 4200) * env(.06, .001, 60), .6), (.16, tone(sweep(360, 760, .09), .09, 26), .3), (.2, clicks(.15, 60, 900, 3500), .3)]),
 "stick": rev(at(.5, [(0, wet(.26, 330, 120, 12), 1.2), (0, lp(N(.12), 420) * env(.12, .001, 26), 2.2), (.05, clicks(.3, 90, 700, 3800), .45), (.09, tone(sweep(520, 300, .08), .08, 30), .25)]), .4, .14, 2200),
 "dry": at(.35, [(0, clicks(.3, 60, 1800, 6500), .7)]),
 "step": bp(N(.05), 1800, 7000) * env(.05, .0008, 130) + .5 * bp(N(.05), 300, 1200) * env(.05, .001, 90),
 "bang": rev(at(.62, [(i * .13, knock(92 + i * 4, .13, 24, 220, 2400), 1 - i * .12) for i in range(4)]), .55, .3, 1800),
 "crumble": rev(clicks(1.3, 130, 300, 3200, 90) * np.interp(T(1.3), [0, .05, .5, 1.3], [0, 1, .6, 0]) + lp(N(1.3), 260) * env(1.3, .01, 5) * 3, .7, .2, 1800),
 "dig": at(.6, [(i * .15, bp(N(.14), 350, 3400) * env(.14, .008, 24), .9 - i * .15) for i in range(3)]) + clicks(.6, 90, 900, 4200) * .5,
 "ui": at(.2, [(0, knock(420, .12, 30, 900, 4000), .8), (.0, bell(780, .16), .25)]),
 "star": rev(at(1.0, [(0, bell(784, .7), .45), (.08, bell(1175, .8), .45)]), 1.0, .3),
 "win": rev(at(2.4, [(i * .17, bell(f, 1.6), .5) for i, f in enumerate((349, 440, 523, 698))] + [(.68, bell(880, 1.6), .4), (.0, tone(87, 2.2, 1.4, .08, (1, .5, .2)), .5)]), 1.6, .35),
 "lick": at(1.0, [(0, bp(N(.5), 260, 2600) * np.interp(T(.5), [0, .08, .3, .5], [0, .5, 1, 0]), .9), (.32, wet(.4, 170, 420, 8), 1.1), (.1, tone(sweep(90, 150, .6), .6, 4, .05, (1, .5, .2)), .5)]),
 "hiss": bp(N(1.1), 3500, 11000) * (.55 + .45 * np.sin(2 * np.pi * 27 * T(1.1))) * np.interp(T(1.1), [0, .12, .6, 1.1], [0, 1, .6, 0]),
 "thunder": rev(lp(N(3.4), 260) * np.interp(T(3.4), [0, .05, .4, .7, 1.1, 3.4], [0, 1, .5, .9, .5, 0]) * 6 + bp(N(3.4), 200, 1800) * env(3.4, .01, 5), 2.2, .5, 700),
 "quake": rev(at(1.6, [(0, tone(sweep(58, 24, 1.3), 1.3, 3, .004, (1, .4, .2)), 1.6), (0, lp(N(1.0), 200) * env(1.0, .003, 5), 5), (.1, clicks(1.1, 70, 500, 3000), .5)]), 1.2, .3, 900),
 "rise": rev(sum(g * np.sin(2 * np.pi * np.cumsum(sweep(f, f * 2, 2.6)) / SR) for f, g in ((131, .5), (196, .35), (262, .25))) * np.interp(T(2.6), [0, 1.8, 2.6], [0, 1, 0]) + bp(N(2.6), 400, 6000) * np.interp(T(2.6), [0, 2, 2.6], [0, .8, 0]), 1.2, .3),
}
L = 20; t = T(L)
S["amb_nest"] = loop(lp(N(L), 160) * 1.6 + sum(g * np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * t / 10)) for f, g in ((55, .25), (82, .16), (110, .1))) + clicks(L, 16, 900, 5000) * .5 + at(L, [(rng.uniform(0, L - 1), bp(N(.4), 500, 2500) * np.interp(T(.4), [0, .1, .4], [0, 1, 0]), .12) for _ in range(26)]), 2)
def birds(L):
    ev = []
    for _ in range(9):
        t0 = rng.uniform(0, L - 2); f = rng.uniform(1500, 3400); g = rng.uniform(.1, .35)
        for i in range(rng.integers(3, 7)): ev.append((t0 + i * rng.uniform(.14, .26), tone(sweep(f, f * rng.uniform(.75, 1.25), .1), .1, 11, .012, (1, .2)), g))
    return rev(at(L, ev), 2.4, .9, 3000)[:int(L * SR)]
S["amb_savanna"] = loop(lp(N(L), 420) * (.6 + .4 * np.sin(2 * np.pi * t / 10)) + .4 * bp(N(L), 1800, 6000) * (.5 + .5 * np.sin(2 * np.pi * t / 6.66 + 1)) ** 2 + birds(L) * .5 + bp(N(L), 4600, 5400) * (.5 + .5 * sg.square(2 * np.pi * 17 * t, .4)) * .1, 2)
S["wind"] = loop(bp(N(9), 160, 900) * (.7 + .3 * np.sin(2 * np.pi * T(9) / 4)) + .3 * bp(N(9), 900, 3000), 1)
S["heat"] = loop(sum(g * np.sin(2 * np.pi * f * T(9) + np.sin(2 * np.pi * T(9) / 4)) for f, g in ((73, .6), (110, .4), (147, .25), (220, .1))) + bp(N(9), 300, 2200) * .25, 1)
S["rain"] = loop(bp(N(12), 700, 9000) * .5 + lp(N(12), 300) * .8 + clicks(12, 90, 500, 4000, 120) * .9, 1.2)
S["wings"] = loop(sum(a * np.sin(2 * np.pi * f * T(8) + 2 * np.sin(2 * np.pi * r * T(8))) for f, a, r in ((62, .5, .5), (124, .4, .25), (188, .25, .75))) * (.6 + .4 * np.sin(2 * np.pi * 31 * T(8))) + bp(N(8), 1200, 7000) * (.5 + .5 * np.sin(2 * np.pi * 31 * T(8))) * .8, 1)
LOOPS = ("amb_nest", "amb_savanna", "wind", "heat", "rain", "wings")
LEV = dict(step=-28, amb_nest=-30, amb_savanna=-28, wind=-24, heat=-27, rain=-23, wings=-24, dry=-30)
def enc(k):
    x = S[k] - S[k].mean(); x = x / (np.sqrt((x ** 2).mean()) + 1e-9) * 10 ** (LEV.get(k, -18) / 20); x = np.tanh(x * 1.1) / 1.1
    if k not in LOOPS: n = min(400, len(x)); x[-n:] *= np.linspace(1, 0, n)
    w = TMP / f"{k}.wav"
    with wave.open(str(w), "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x, -1, 1) * 32000).astype(np.int16).tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(w), "-b:a", "56k", str(OUT / f"{k}.mp3")], check=True)
def meas(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout; x = np.frombuffer(raw, np.float32); return f"{p.stem:12s} {len(x)/SR:6.2f}s rms {20*np.log10(np.sqrt((x**2).mean())+1e-9):6.1f} peak {np.abs(x).max():.2f} {p.stat().st_size//1024}KB"
with ThreadPoolExecutor(6) as ex:
    only = sys.argv[1:]; list(ex.map(enc, [k for k in S if not only or k in only]))
    for l in ex.map(meas, sorted(OUT.glob("*.mp3"))): print(l)
