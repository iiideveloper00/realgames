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
S = {
 "step": bp(N(.05), 2500, 9000) * env(.05, .0008, 120) + .5 * bp(N(.05), 500, 1500) * env(.05, .001, 90),
 "bite": at(.22, [(0, bp(N(.09), 900, 5200) * env(.09, .001, 55), 1), (.055, bp(N(.12), 1500, 7000) * env(.12, .001, 45), .8), (0, tone(sweep(420, 160, .08), .08, 40), .6)]),
 "grab": at(.2, [(0, bp(N(.06), 700, 3000) * env(.06, .001, 60), 1), (.04, tone(sweep(300, 480, .1), .1, 26), .35), (.05, clicks(.12, 90, 2000, 7000), .5)]),
 "deliver": rev(at(1.1, [(0, bp(N(.25), 300, 1800) * env(.25, .004, 16), .6), (.08, bell(392, .9), .4), (.2, bell(494, .9), .4), (.34, bell(587, .7), .45)]), 1.1),
 "hurt": at(.42, [(0, tone(sweep(260, 70, .3), .3, 9, .003, (1, .5, .3)), 1), (0, bp(N(.2), 400, 2600) * env(.2, .001, 22), .8), (.05, chirp(2100, .3, 6, .03), .3)]),
 "land": lp(N(.22), 700) * env(.22, .002, 24) * 3 + clicks(.22, 120, 1500, 6000) * .3,
 "rally": rev(at(.9, [(0, chirp(1650, .4, 9), .8), (.3, chirp(1900, .4, 10), .9), (0, tone(165, .7, 3, .06, (1, .5, .25)), .35)]), .8, .3),
 "sandthrow": bp(N(.6), 1800, 9000) * np.interp(T(.6), [0, .06, .2, .6], [0, 1, .5, 0]) + clicks(.6, 160, 2500, 9000) * .5,
 "snap": at(.35, [(0, bp(N(.05), 600, 6000) * env(.05, .0005, 80), 1.4), (0, tone(sweep(900, 120, .12), .12, 28), .8), (.03, lp(N(.25), 500) * env(.25, .002, 18), 2)]),
 "spider": rev(at(1.7, [(0, tone(np.linspace(58, 49, int(1.6 * SR)), 1.6, 1.8, .05, (1, .7, .5, .3, .2)), .9), (0, bp(N(1.4), 2500, 7500) * np.abs(np.sin(T(1.4) * 47)) * env(1.4, .15, 2.4), .5), (.02, bp(N(.5), 200, 900) * env(.5, .01, 7), .8)]), 1.2, .3),
 "aim": at(1.05, [(i * .15 * (1 - i * .035), tone(82 + i * 9, .16, 18, .004, (1, .5, .3)), .5 + i * .09) for i in range(7)]) + bp(N(1.05), 3000, 8000) * np.linspace(0, .5, int(1.05 * SR)) ** 2,
 "leap": bp(N(.4), 500, 3500) * np.interp(T(.4), [0, .05, .4], [0, 1, 0]) + at(.4, [(0, tone(sweep(120, 420, .3), .3, 7), .4)]),
 "thump": at(.6, [(0, tone(sweep(120, 38, .5), .5, 7, .002, (1, .3)), 1.4), (0, lp(N(.3), 900) * env(.3, .001, 16), 2)]),
 "rattle": bp(N(.95), 1400, 6500) * (.5 + .5 * sg.square(2 * np.pi * 34 * T(.95), .35)) * np.interp(T(.95), [0, .1, .95], [0, .5, 1]),
 "shake": bp(N(.6), 300, 4000) * (.55 + .45 * np.sin(2 * np.pi * 13 * T(.6))) * np.interp(T(.6), [0, .05, .4, .6], [0, 1, .7, 0]),
 "spiderdie": rev(at(1.9, [(0, tone(sweep(150, 42, 1.4), 1.4, 2, .02, (1, .6, .5, .3)), .8), (0, bp(N(1.2), 1500, 6000) * np.abs(np.sin(T(1.2) ** .7 * 60)) * env(1.2, .02, 2.8), .6), (1.2, lp(N(.4), 500) * env(.4, .002, 12), 3)]), 1.2, .3),
 "escape": at(.5, [(0, bp(N(.18), 800, 6000) * env(.18, .001, 25), 1), (.05, tone(sweep(300, 1100, .28), .28, 6), .4)]),
 "giant": rev(at(2.6, [(0, tone(sweep(62, 24, 2.2), 2.2, 2.2, .004, (1, .4, .2)), 1.6), (0, lp(N(1.4), 220) * env(1.4, .003, 4), 5), (.05, bp(N(1.0), 300, 2000) * env(1.0, .02, 6), .5), (.12, clicks(1.6, 60, 900, 5000), .6)]), 1.8, .35, 900),
 "drop": at(.4, [(0, bp(N(.12), 500, 5000) * env(.12, .001, 34), 1), (.01, tone(sweep(260, 90, .2), .2, 16), .9), (.05, tone(sweep(700, 1500, .09), .09, 25), .25), (.12, tone(sweep(900, 1900, .07), .07, 30), .15)]),
 "ui": at(.22, [(0, bell(880, .2), .6), (0, bp(N(.03), 1500, 5000) * env(.03, .001, 120), .5)]),
 "win": rev(at(2.4, [(i * .16, bell(f, 1.6), .5) for i, f in enumerate((392, 494, 587, 784))] + [(.64, bell(988, 1.6), .45), (.64, tone(196, 1.6, 2, .05, (1, .5, .2)), .35)]), 1.6, .35),
 "hatch": rev(at(.5, [(0, tone(sweep(500, 900, .12), .12, 18), .7), (.1, tone(sweep(700, 1250, .14), .14, 16), .6), (0, clicks(.3, 60, 2000, 7000), .4)]), .6),
 "dig": at(1.6, [(i * .24 + rng.uniform(0, .05), bp(N(.2), 400, 3800) * env(.2, .012, 17), rng.uniform(.6, 1)) for i in range(6)]) + clicks(1.6, 70, 1200, 5000) * .4,
 "thunder": rev(lp(N(3.4), 260) * np.interp(T(3.4), [0, .05, .4, .7, 1.1, 3.4], [0, 1, .5, .9, .5, 0]) * 6 + bp(N(3.4), 200, 1800) * env(3.4, .01, 5), 2.2, .5, 700),
}
def knock(f, d, k, lo, hi, g=1): return at(d, [(0, tone(sweep(f * 1.5, f, d * .6), d * .6, k, .001, (1, .5, .28)), g), (0, bp(N(min(d, .09)), lo, hi) * env(min(d, .09), .0006, 60), g * .8)])
S |= {
 "hook": at(.16, [(0, bp(N(.03), 1800, 8000) * env(.03, .0004, 150), 1), (.012, tone(sweep(620, 900, .07), .07, 40), .7), (.04, bp(N(.04), 2500, 9000) * env(.04, .0006, 120), .5)]),
 "splash": at(.5, [(0, bp(N(.3), 500, 5200) * env(.3, .012, 13), .7), (.02, tone(sweep(480, 1250, .11), .11, 20), .35), (.11, tone(sweep(700, 1700, .08), .08, 26), .25), (.2, tone(sweep(560, 1300, .07), .07, 30), .16)]),
 "clunk": rev(at(.8, [(0, knock(58, .5, 9, 200, 1800), 1.3), (.09, knock(92, .3, 14, 400, 3000), .6), (.2, bp(N(.2), 900, 4000) * env(.2, .01, 20), .3)]), .5, .25, 1800),
 "flip": rev(at(1.1, [(0, knock(110, .4, 11, 300, 4200), 1.5), (.03, knock(210, .3, 16, 900, 6000), .8), (.3, knock(140, .3, 14, 400, 4000), .8), (.44, knock(160, .25, 18, 400, 4000), .5), (.1, clicks(.7, 70, 1500, 7000), .5)]), .7, .25),
 "tink": at(.25, [(0, tone(1480, .2, 24, .0008, (1, 0, .5, 0, .3)), .7), (0, tone(2210, .16, 32, .0008), .4), (0, bp(N(.03), 2500, 10000) * env(.03, .0004, 140), .8)]),
 "scrape": at(1.0, [(i * .24, bp(N(.17), 500, 5200) * np.interp(T(.17), [0, .02, .13, .17], [0, .5, 1, 0]), .5 + i * .16) for i in range(4)]) + at(1.0, [(i * .24, tone(sweep(70, 95, .17), .17, 9, .01, (1, .6, .3)), .7) for i in range(4)]),
 "charge": rev(at(1.3, [(i * .062, knock(74 + (i % 3) * 9, .1, 26, 300, 3200), .4 + min(i, 8) * .08) for i in range(19)]) + bp(N(1.3), 250, 1400) * np.interp(T(1.3), [0, .3, 1.3], [0, .5, 0]), .4, .15),
 "hey": at(.34, [(0, tone(sweep(165, 235, .16), .16, 9, .012, (1, .8, .5, .35, .2)), .7), (.0, tone(sweep(247, 352, .16), .16, 9, .012, (1, .6, .3)), .5), (.0, bp(N(.12), 700, 3200) * env(.12, .01, 26), .5), (.13, knock(120, .18, 18, 200, 1500), .8)]),
 "drum": rev(at(.5, [(0, tone(sweep(150, 68, .3), .3, 12, .001, (1, .35)), 1.4), (0, bp(N(.05), 300, 2400) * env(.05, .0006, 90), .7)]), .4, .18, 2200),
 "star": rev(at(1.0, [(0, bell(1175, .7), .5), (.07, bell(1568, .8), .5)]), 1.0, .3),
}
def birds(L):
    ev = []
    for _ in range(11):
        t0 = rng.uniform(0, L - 2); f = rng.uniform(2300, 4600); g = rng.uniform(.1, .4)
        for i in range(rng.integers(2, 7)): ev.append((t0 + i * rng.uniform(.13, .2), tone(sweep(f, f * rng.uniform(.75, 1.35), .09), .09, 12, .012, (1, .15)), g))
    return rev(at(L, ev), 2.2, .9, 3500)[:int(L * SR)]
L = 24; t = T(L)
wind = lp(N(L), 420) * (.6 + .4 * np.sin(2 * np.pi * t / 12)) + .22 * bp(N(L), 1500, 5000) * (.5 + .5 * np.sin(2 * np.pi * t / 8 + 1)) ** 2
cric = bp(N(L), 4300, 5000) * (.5 + .5 * sg.square(2 * np.pi * 21 * t, .4)) * np.clip(np.sin(2 * np.pi * t / 6), 0, 1)
S["amb"] = loop(wind * 1.1 + birds(L) * .55 + cric * .1 + clicks(L, 3, 1500, 6000) * .16, 2)
S["rain"] = loop(bp(N(12), 700, 9000) * .5 + lp(N(12), 300) * .8 + clicks(12, 90, 500, 4000, 120) * .9, 1.2)
S["phero"] = loop(sum(a * np.sin(2 * np.pi * f * T(7) + np.sin(2 * np.pi * .5 * T(7)) * 1.4) for f, a in ((440, .3), (554, .22), (659, .2), (1318, .06))) + bp(N(7), 3000, 7000) * .12, 1)
S["sand"] = loop(bp(N(6), 1500, 8000) * (.7 + .3 * lp(N(6), 6) * 20) * .6 + clicks(6, 200, 2500, 9000) * .5, .8)
S["haul"] = loop(at(6, [(i * .115 + rng.uniform(0, .04), bp(N(.09), 600, 5000) * env(.09, .004, 40), rng.uniform(.3, 1)) for i in range(50)]) + bp(N(6), 250, 900) * .35, .8)
def whine(d): t = T(d); w = np.sin(2 * np.pi * (182 * t + .5 * np.sin(2 * np.pi * t / 2) / 2)); return w
S["vac"] = loop(sum(g * np.sin(2 * np.pi * f * T(9) + .6 * np.sin(2 * np.pi * r * T(9))) for f, g, r in ((58, 1, .5), (116, .7, .25), (174, .4, .75), (348, .24, .5), (695, .12, .25), (1390, .05, 1))) * .5 + lp(N(9), 500) * 1.3 + bp(N(9), 700, 5200) * .38 * (1 + .25 * np.sin(2 * np.pi * 7 * T(9))) + clicks(9, 14, 900, 5000) * .3, 1)
S["night"] = loop(sum(g * np.sin(2 * np.pi * f * T(17)) for f, g in ((60, .8), (120, .5), (180, .22), (300, .07))) * (.8 + .2 * np.sin(2 * np.pi * T(17) / 8)) + lp(N(17), 240) * .5 + rev(at(17, [(t0, tone(sweep(620, 1450, .07), .07, 26, .002), .8) for t0 in (1.6, 5.2, 8.9, 12.4)] + [(t0 + .07, tone(sweep(900, 1900, .05), .05, 34, .002), .4) for t0 in (1.6, 5.2, 8.9, 12.4)]), 2.2, .8, 3000)[:17 * SR] * .8 + at(17, [(i, bp(N(.02), 1800, 6000) * env(.02, .0005, 200), .16) for i in range(17)]), 1)
LEV = dict(vac=-19, night=-31, step=-24, amb=-27, rain=-22, phero=-27, sand=-25, haul=-26)
def enc(k):
    x = S[k] - S[k].mean(); x = x / (np.sqrt((x ** 2).mean()) + 1e-9) * 10 ** (LEV.get(k, -18) / 20); x = np.tanh(x * 1.1) / 1.1
    if k not in ("amb", "rain", "phero", "sand", "haul", "vac", "night"): x[-min(400, len(x)):] *= np.linspace(1, 0, min(400, len(x)))
    w = TMP / f"{k}.wav"
    with wave.open(str(w), "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x, -1, 1) * 32000).astype(np.int16).tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(w), "-b:a", "64k", str(OUT / f"{k}.mp3")], check=True)
def music(n):
    src = R / "assets_src/raw/music" / f"{n}.wav"
    if not src.exists(): return
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(src), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout; x = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    lv = np.sqrt(sg.fftconvolve((x ** 2).mean(1), np.ones(SR // 2) / (SR // 2), "same").clip(1e-12)); on = np.where(lv > lv.max() * .12)[0]; x = x[on[0]:on[-1]][: int(76 * SR)]
    x = np.stack([loop(x[:, c], 3) for c in (0, 1)], 1); x *= 10 ** (-19 / 20) / np.sqrt((x ** 2).mean()); w = TMP / f"m_{n}.wav"
    with wave.open(str(w), "wb") as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(np.tanh(x), -1, 1) * 32000).astype(np.int16).tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(w), "-b:a", "96k", str(OUT / f"{n}.mp3")], check=True)
def meas(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout; x = np.frombuffer(raw, np.float32); return f"{p.stem:10s} {len(x)/SR:6.2f}s rms {20*np.log10(np.sqrt((x**2).mean())+1e-9):6.1f} peak {np.abs(x).max():.2f} {p.stat().st_size//1024}KB"
with ThreadPoolExecutor(6) as ex:
    only = sys.argv[1:]   # 只重做指定的
    list(ex.map(enc, [k for k in S if not only or k in only])); list(ex.map(music, [k for k in ("explore", "danger", "nest", "storm") if not only or k in only]))
    for l in ex.map(meas, sorted(OUT.glob("*.mp3"))): print(l)
