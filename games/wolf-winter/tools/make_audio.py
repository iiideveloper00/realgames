"""離線合成全部聲音：狼嚎、低吼、腳步、冰裂、風雪、三段配樂。只用 numpy/scipy，無外部素材。"""
import sys, subprocess, numpy as np
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
R = 44100; OUT = Path(__file__).resolve().parent.parent / 'public/audio'; OUT.mkdir(parents=True, exist_ok=True); TMP = OUT.parent.parent / 'art/raw'; TMP.mkdir(parents=True, exist_ok=True)
T = lambda s: np.arange(int(s * R)) / R
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [max(lo, 15) / (R / 2), min(hi, R * .49) / (R / 2)], 'band', output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f / (R / 2), output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f / (R / 2), 'high', output='sos'), x)
def env(n, pts): x, y = zip(*pts); return np.interp(np.linspace(0, 1, n), x, y)
def norm(x, p=.9): return x / (np.abs(x).max() + 1e-9) * p
def pink(n, r): w = np.fft.rfft(r.standard_normal(n)); f = np.arange(len(w)) + 1.; return norm(np.fft.irfft(w / np.sqrt(f), n), 1)
def verb(x, sec=2.6, wet=.35, r=None, pre=.03, dark=3200):
    r = r or np.random.default_rng(1); n = int(sec * R); out = []
    for c in range(2):
        ir = r.standard_normal(n) * np.exp(-np.arange(n) / R * 6.9 / sec); ir = lp(ir, dark); ir[:int(.004 * R)] = 0; ir /= np.sqrt((ir ** 2).sum()); d = np.concatenate([np.zeros(int(pre * R)), x if x.ndim == 1 else x[c]]); out.append(np.concatenate([x if x.ndim == 1 else x[c], np.zeros(n + int(pre * R) - 1)]) * (1 - wet * .4) + fftconvolve(d, ir)[:(len(x) if x.ndim == 1 else x.shape[1]) + n + int(pre * R) - 1] * wet)
    return np.stack(out)
def loop(x, f):  # 首尾交叉淡化成無縫循環
    n = int(f * R); a = np.linspace(0, 1, n); y = x[..., :-n].copy(); y[..., :n] = x[..., :n] * np.sqrt(a) + x[..., -n:] * np.sqrt(1 - a); return y
def save(name, x, peak=.85, rate='96k', mono=None):
    x = np.atleast_2d(x); x = x - x.mean(axis=1, keepdims=True); x = norm(x, peak); mono = x.shape[0] == 1 if mono is None else mono
    if mono: x = x.mean(axis=0, keepdims=True)
    raw = (np.clip(x.T, -1, 1) * 32767).astype('<i2').tobytes(); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(R), '-ac', str(x.shape[0]), '-i', '-', '-c:a', 'libmp3lame', '-b:a', rate, str(OUT / f'{name}.mp3')], input=raw, check=True)
    rms = 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); return f'{name:10s} {x.shape[1] / R:6.2f}s 峰{np.abs(x).max():.2f} RMS{rms:6.1f}dB {(OUT / f"{name}.mp3").stat().st_size // 1024:5d}KB'

# —— 嚎叫：基頻滑音＋諧波＋共振峰＋氣音
def howl(seed, f0, sec, shape, br=.05):
    r = np.random.default_rng(seed); t = T(sec); n = len(t); f = f0 * env(n, shape); drift = np.interp(t, np.linspace(0, sec, 14), r.normal(0, .007, 14)); vib = np.sin(2 * np.pi * np.cumsum(4.6 + r.normal(0, .3) + np.zeros(n)) / R) * .006 * env(n, [(0, 0), (.35, .3), (.75, 1), (1, 1)]); f = f * (1 + drift + vib); ph = 2 * np.pi * np.cumsum(f) / R; x = np.zeros(n)
    F = [(620, 170, 1.), (1080, 240, .5), (2300, 420, .10)]
    for h in range(1, 14):
        fh = f * h; g = sum(a / (1 + ((fh - c) / b) ** 2) for c, b, a in F) + (1. if h == 1 else .10 / h); x += np.sin(ph * h + r.uniform(0, 6)) * g * np.exp(-h * .10) * (1 + .06 * np.interp(t, np.linspace(0, sec, 40), r.normal(0, 1, 40)))
    x = norm(x, 1); nz = bp(r.standard_normal(n), 500, 2600); x += nz * br * (.4 + .6 * np.abs(x)); a = env(n, [(0, 0), (.035, .35), (.12, .85), (.3, 1), (.72, .9), (.9, .42), (1, 0)]); return verb(x * a, 3.2, .5, r, .06, 2600)
S1 = [(0, .62), (.07, .80), (.20, 1.0), (.55, 1.02), (.80, .95), (1, .70)]; S2 = [(0, .70), (.10, 1.04), (.28, .98), (.6, 1.0), (.86, .86), (1, .62)]; S3 = [(0, .55), (.16, .93), (.24, 1.12), (.5, 1.10), (.52, .99), (.82, .96), (1, .74)]; S4 = [(0, .75), (.05, 1.), (.4, 1.06), (.7, 1.0), (1, .66)]
def growl(seed, f0, sec, rough=1., lo=90, hi=900, shape=None):
    r = np.random.default_rng(seed); t = T(sec); n = len(t); f = f0 * (1 + .12 * np.interp(t, np.linspace(0, sec, 24), r.normal(0, 1, 24))) * (env(n, shape) if shape else 1); ph = np.cumsum(f) / R; p = (ph % 1); pulse = np.exp(-p * 7) - .13; jit = 1 + rough * .5 * np.interp(t, np.linspace(0, sec, int(sec * 60)), r.normal(0, 1, int(sec * 60))); x = pulse * jit + r.standard_normal(n) * .22 * np.exp(-p * 3); y = bp(x, lo, hi) * 1. + bp(x, 1200, 3000) * .22 + bp(x, 300, 520) * .9; return np.tanh(y * 1.8)
def step(seed, deep=0.):  # 雪：許多微小冰晶碎裂
    r = np.random.default_rng(seed); sec = .30 + deep * .22; n = int(sec * R); x = np.zeros(n); k = int(95 + deep * 160)
    for _ in range(k):
        q = int(np.clip(r.gamma(2.1, .033 + deep * .035), 0, sec - .02) * R); m = int(r.uniform(.001, .006) * R); b = r.standard_normal(m) * np.exp(-np.arange(m) / m * 4) * r.uniform(.2, 1) ** 2; x[q:q + m] += b[:max(0, n - q)]
    y = bp(x, 700, 6200) * .9 + bp(x, 220, 900) * 1.1; t = T(sec)[:n]; y += np.sin(2 * np.pi * 70 * t) * np.exp(-t * 45) * (.10 + deep * .25); return y * env(n, [(0, .4), (.08, 1), (.6, .5), (1, 0)])
def icestep(seed): r = np.random.default_rng(seed); t = T(.2); x = bp(r.standard_normal(len(t)), 1800, 7000) * np.exp(-t * 70) + sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * a for f, d, a in [(420 * r.uniform(.9, 1.1), 60, .5), (980, 90, .25), (150, 40, .4)]); return x
def crack(seed, big=0):
    r = np.random.default_rng(seed); sec = 1.5 + big; t = T(sec); n = len(t); x = np.zeros(n)
    for i in range(3 + big * 9):
        q = 0 if i == 0 else int(r.uniform(.02, .5 + big * .5) * R); m = n - q; tt = t[:m]; f = r.uniform(900, 2600); ch = np.sin(2 * np.pi * (f * tt * np.exp(-tt * 5) + 140 * tt)) * np.exp(-tt * r.uniform(7, 16)); x[q:] += ch * r.uniform(.3, 1) + bp(r.standard_normal(m), 1500, 9000) * np.exp(-tt * 90) * r.uniform(.4, 1)
    if big: x += lp(r.standard_normal(n), 900) * env(n, [(0, 0), (.12, 0), (.18, 1), (.5, .4), (1, 0)]) * 1.6 + bp(r.standard_normal(n), 500, 4000) * env(n, [(0, 0), (.15, 0), (.2, 1), (.4, .3), (1, 0)]) * .8
    return verb(norm(x, 1), 1.8, .4, r, .01, 4200)
def wind(seed, sec, storm):
    r = np.random.default_rng(seed); n = int(sec * R); out = []
    for c in range(2):
        w = pink(n, r); g = np.interp(np.arange(n), np.linspace(0, n, int(sec / 1.3)), np.convolve(r.uniform(.25, 1, int(sec / 1.3) + 2), [.25, .5, .25], 'valid')); a = bp(w, 90, 420) * 1.2; b = bp(w, 380, 760, 1) * g ** 2 * (1.0 + storm); wh = np.zeros(n)
        for f0 in (520, 760, 1130): # 風哨：窄頻雜訊，隨陣風起落
            y = bp(r.standard_normal(n), f0 * .97, f0 * 1.03, 2); wh += y * np.clip(np.interp(np.arange(n), np.linspace(0, n, int(sec / 2)), r.uniform(-.5, 1, int(sec / 2))), 0, 1) * .5
        x = (a + b) * (.55 + .6 * g) + wh * (.35 + storm * .5) * g
        if storm: x += bp(r.standard_normal(n), 2500, 8000) * g ** 1.5 * .10 + lp(w, 110) * 2.2 * g
        out.append(x)
    return loop(np.stack(out), 2.5)
def forest():
    r = np.random.default_rng(8); sec = 26; n = int(sec * R); x = np.stack([bp(pink(n, r), 250, 1500) * .22 for _ in range(2)])
    for _ in range(7):  # 遠處渡鴉、山雀
        q = r.uniform(1, sec - 4); pan = r.uniform(.2, .8)
        if r.random() < .4: c = growl(int(r.integers(1e6)), r.uniform(330, 390), .22, .8, 600, 2600, [(0, 1.1), (1, .85)]); s = np.concatenate([np.concatenate([c, np.zeros(int(.13 * R))]) for _ in range(int(r.integers(2, 4)))]) * .22
        else:
            s = np.concatenate([np.sin(2 * np.pi * f * T(.16) + 4 * np.sin(2 * np.pi * 26 * T(.16))) * env(len(T(.16)), [(0, 0), (.2, 1), (1, 0)]) for f in r.choice([3300, 3900, 4400], 3)]) * .09
        v = verb(s, 2.4, .8, r, .05, 3800); i = int(q * R); m = min(v.shape[1], n - i); x[0, i:i + m] += v[0, :m] * (1 - pan); x[1, i:i + m] += v[1, :m] * pan
    return loop(x, 2.)
def river():
    r = np.random.default_rng(12); sec = 14; n = int(sec * R); x = np.stack([bp(pink(n, r), 160, 900) for _ in range(2)]) * .8
    for _ in range(420): # 冰下的水泡聲
        i = int(r.uniform(0, sec - .2) * R); d = r.uniform(.03, .1); t = T(d); f = r.uniform(280, 900); s = np.sin(2 * np.pi * (f * t + f * 2.2 * t * t)) * np.exp(-t * 45) * r.uniform(.03, .16); p = r.random(); x[0, i:i + len(s)] += s * p; x[1, i:i + len(s)] += s * (1 - p)
    return loop(x, 1.5)

# —— 配樂：弦樂鋪底、鋼片琴、低鼓
N = lambda m: 440 * 2 ** ((m - 69) / 12)
def strings(m, sec, r, bright=1., att=1.4):
    t = T(sec); n = len(t); L = np.zeros(n); Rr = np.zeros(n)
    for v in range(5):
        f = N(m) * (1 + r.normal(0, .0022)) * (1 + .0035 * np.sin(2 * np.pi * r.uniform(4.6, 5.6) * t + r.uniform(0, 6)) * np.clip(t / 1.5, 0, 1)); ph = 2 * np.pi * np.cumsum(f) / R + r.uniform(0, 6); x = np.zeros(n)
        for h in range(1, 11):
            if N(m) * h > 7000: break
            x += np.sin(ph * h) / h ** (1.35 / bright)
        p = r.uniform(.2, .8); L += x * (1 - p); Rr += x * p
    e = np.clip(t / att, 0, 1) ** 1.3 * np.clip((sec - t) / 1.6, 0, 1); return np.stack([L, Rr]) * e / 7
def pluck(m, sec, r, soft=.5):
    f = N(m); t = T(sec); x = sum(np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * t + r.uniform(0, 6)) * a * np.exp(-t * d) for k, a, d in [(1, 1, 1.5), (2, .45 * soft, 2.4), (3, .25 * soft, 3.6), (4.02, .12, 6), (6.1, .06, 10)]); return x * np.clip(t / .006, 0, 1) * np.clip((sec - t) / .2, 0, 1)
def drum(f, sec, r, a=1.): t = T(sec); return (np.sin(2 * np.pi * (f * t + f * .9 * (1 - np.exp(-t * 26)) / 26)) * np.exp(-t * 5.5) + lp(r.standard_normal(len(t)), 420) * np.exp(-t * 26) * .8) * a
def mix(sec, ev, tail=4, wet=.42, dark=3400):
    n = int((sec + tail) * R); x = np.zeros((2, n + R * 8))
    for at, s, g, p in ev:
        i = int(at * R); s = np.atleast_2d(s); s = np.repeat(s, 2, 0) if s.shape[0] == 1 else s; m = s.shape[1]; x[0, i:i + m] += s[0] * g * (1 - p) * 1.4; x[1, i:i + m] += s[1] * g * p * 1.4
    y = verb(x[:, :n], 3.4, wet, np.random.default_rng(4), .025, dark); k = int(sec * R); o = y[:, :k].copy(); w = y[:, k:k + int(tail * R)]; o[:, :w.shape[1]] += w; return o  # 尾音疊回開頭＝無縫
def m_calm():
    r = np.random.default_rng(21); bar = 6.; ch = [[45, 57, 64, 72], [41, 57, 65, 72], [48, 55, 64, 71], [43, 55, 62, 71], [45, 57, 64, 69], [38, 57, 65, 69], [41, 53, 64, 69], [43, 55, 62, 67]]; ev = []
    for i, c in enumerate(ch):
        for j, m in enumerate(c): ev.append((i * bar, strings(m, bar + 1.4, r, .72, 2.), .34 if j else .42, .3 + .13 * j))
    mel = [(0, 76, 2), (2, 79, 1), (3, 76, 3), (6.5, 72, 2), (9, 74, 3), (12, 76, 2), (14, 71, 1), (15, 72, 3), (18.5, 74, 2), (21, 69, 3), (25, 81, 2), (27, 79, 1), (28, 76, 2), (30.5, 77, 2), (33, 74, 3), (36.5, 76, 2), (39, 72, 3), (42.5, 74, 2), (45, 71, 3)]
    for t, m, d in mel: ev.append((t + r.normal(0, .02), pluck(m, d + 2.2, r, .5), .24, .42 + r.uniform(-.1, .2)))
    for i, c in enumerate(ch):
        for k, m in enumerate([c[1], c[2], c[3], c[2]]): ev.append((i * bar + .75 + k * 1.5 + r.normal(0, .015), pluck(m, 3, r, .3), .085, .3 + .12 * k))
    return mix(bar * 8, ev)
def m_tense():
    r = np.random.default_rng(22); b = 60 / 96; ev = []; roots = [38, 38, 41, 36, 38, 38, 34, 33]
    for i, q in enumerate(roots):
        a = i * 4 * b
        for m, g in ((q, .5), (q + 7, .28), (q + 12, .3), (q + 15 if i % 4 != 2 else q + 16, .20)): ev.append((a, strings(m, 4 * b + .5, r, .95, .35), g, .5 + r.uniform(-.2, .2)))
        for k in range(8): ev.append((a + k * b / 2, pluck(q + 24 + [0, 7, 12, 7, 15, 12, 7, 3][k], .6, r, .9), .13 if k % 2 else .19, .35 + .04 * k))
        for k, g in ((0, .9), (1.5, .5), (2, .7), (3, .45), (3.5, .55)): ev.append((a + k * b, drum(58, .8, r), g * .8, .5))
        for k in range(8): ev.append((a + k * b / 2 + .004, hp(r.standard_normal(int(.05 * R)), 5000) * np.exp(-np.arange(int(.05 * R)) / R * 90), .05 if k % 2 else .025, .65))
    return mix(32 * b, ev, 3, .3)
def m_storm():
    r = np.random.default_rng(23); b = 60 / 112; ev = []; roots = [33, 33, 36, 31, 33, 40, 41, 40, 33, 33, 36, 38, 41, 40, 38, 40]
    for i, q in enumerate(roots):
        a = i * 4 * b
        for m, g in ((q, .55), (q + 7, .3), (q + 12, .34), (q + 15, .22), (q + 24, .16)): ev.append((a, strings(m, 4 * b + .4, r, 1.12, .22), g, .5 + r.uniform(-.25, .25)))
        for k in range(16): ev.append((a + k * b / 4, strings(q + 24 + [0, 0, 3, 0, 7, 0, 3, 0, 0, 0, 3, 0, 8, 7, 3, 0][k], .24, r, 1.1, .02) * env(len(T(.24)), [(0, 1), (1, .1)]), .34 if k % 4 == 0 else .2, .3 + .02 * k))
        for k, g in ((0, 1.), (.75, .55), (1.5, .75), (2, .9), (2.75, .5), (3.25, .6), (3.5, .7)): ev.append((a + k * b, drum(50, .9, r), g * .95, .5))
        if i >= 8:
            for t, m in ((0, 76), (1.5, 77), (2, 76), (3, 72)) if i % 2 == 0 else ((0, 74), (2, 71), (3, 72)): ev.append((a + t * b, strings(m, 1.7 * b, r, 1.05, .12), .36, .6))
    return mix(64 * b, ev, 3, .3)
def bark(): t = T(.24); n = len(t); return growl(31, 210, .24, .9, 250, 1900, [(0, 1.3), (.3, 1.), (1, .55)]) * env(n, [(0, 0), (.06, 1), (.4, .7), (1, 0)])
def yelp(): 
    t = T(.42); n = len(t); f = 760 * env(n, [(0, .75), (.15, 1.35), (.5, 1.1), (1, .6)]); ph = 2 * np.pi * np.cumsum(f) / R; return verb((np.sin(ph) + .45 * np.sin(ph * 2) + .2 * np.sin(ph * 3)) * env(n, [(0, 0), (.08, 1), (.5, .6), (1, 0)]), .9, .2)
def pupcry():
    r = np.random.default_rng(6); x = []
    for k in range(3): n = int(.24 * R); f = 980 * env(n, [(0, .85), (.3, 1.2), (1, .8)]) * (1 - k * .05); ph = 2 * np.pi * np.cumsum(f) / R; x += [(np.sin(ph) + .3 * np.sin(2 * ph) + .1 * r.standard_normal(n)) * env(n, [(0, 0), (.15, 1), (.7, .6), (1, 0)]) * (1 - k * .2), np.zeros(int(.07 * R))]
    return verb(np.concatenate(x), .9, .22)
def snort(): r = np.random.default_rng(7); t = T(.5); n = len(t); return bp(r.standard_normal(n), 500, 3600) * env(n, [(0, 0), (.05, 1), (.35, .5), (1, 0)]) * (1 + .7 * np.sin(2 * np.pi * 38 * t)) + growl(9, 70, .5, 1, 90, 500) * env(n, [(0, 0), (.1, .5), (1, 0)])
def thump(): r = np.random.default_rng(3); t = T(.6); return np.sin(2 * np.pi * 62 * t * (1 + np.exp(-t * 20))) * np.exp(-t * 11) + lp(r.standard_normal(len(t)), 700) * np.exp(-t * 20) * .7 + np.concatenate([step(5, 1), np.zeros(len(t))])[:len(t)] * .5
def whoosh(): r = np.random.default_rng(4); t = T(.45); n = len(t); return bp(r.standard_normal(n), 300, 1900) * env(n, [(0, 0), (.4, 1), (1, 0)]) ** 1.6
def sniff():
    r = np.random.default_rng(5); x = np.zeros(int(1. * R))
    for q in (.02, .27, .5): n = int(.17 * R); i = int(q * R); x[i:i + n] += bp(r.standard_normal(n), 1300, 5200) * env(n, [(0, 0), (.45, 1), (1, 0)]) ** 1.5
    return x
def chime2():
    r = np.random.default_rng(2); x = np.zeros(int(3.4 * R))
    for i, m in enumerate([69, 76, 81]): s = pluck(m, 2.6, r, .4); q = int(i * .14 * R); x[q:q + len(s)] += s * (1 - i * .15)
    return verb(x, 2.4, .5)
def roar(): n = len(T(2.1)); x = growl(41, 62, 2.1, 1.2, 70, 760, [(0, .8), (.25, 1.35), (.7, 1.1), (1, .7)]) + .5 * growl(42, 118, 2.1, 1., 300, 1500, [(0, .8), (.3, 1.3), (1, .7)]); return verb(np.tanh(x * env(n, [(0, 0), (.09, .8), (.3, 1), (.65, .8), (1, 0)]) * 1.6), 2.2, .3)
def pant(): r = np.random.default_rng(9); x = [bp(r.standard_normal(int(.16 * R)), 700 + 500 * (k % 2), 3800) * env(int(.16 * R), [(0, 0), (.4, 1), (1, 0)]) for k in range(8)]; return np.concatenate(x)
def caw():  # 渡鴉：粗啞的喉音，兩聲
    r = np.random.default_rng(31); x = []
    for k, (f, s) in enumerate([(372, .27), (344, .34)]):
        a = growl(50 + k, f, s, 1.1, 520, 1500, [(0, .84), (.18, 1.08), (.7, 1.), (1, .78)]); b = bp(growl(60 + k, f * 1.01, s, 1.4, 900, 3200, [(0, .84), (.18, 1.08), (.7, 1.), (1, .78)]), 1100, 3400); n = len(a); x += [(a * .8 + b * .9) * env(n, [(0, 0), (.09, 1), (.6, .8), (1, 0)]) * (1 - k * .15), np.zeros(int(.15 * R))]
    return verb(np.concatenate(x), 1.5, .28, r, .03, 4200)
def flap():  # 一群鳥同時振翅：很多下短促的風聲，越來越遠
    r = np.random.default_rng(32); sec = 1.9; n = int(sec * R); x = np.zeros(n)
    for b in range(7):
        q = r.uniform(0, .22); g = r.uniform(.5, 1); w = r.uniform(.082, .105)
        while q < sec - .12:
            m = int(.075 * R); i = int(q * R); x[i:i + m] += bp(r.standard_normal(m), 260, 2300) * env(m, [(0, 0), (.3, 1), (1, 0)]) ** 1.4 * g * np.exp(-q * 1.9); q += w * r.uniform(.94, 1.08)
    return x
def splash():  # 落水：一聲悶的、水花往外灑、幾串氣泡
    r = np.random.default_rng(71); t = T(1.5); n = len(t); x = bp(r.standard_normal(n), 380, 5200) * env(n, [(0, 0), (.012, 1), (.10, .55), (.32, .20), (.7, .05), (1, 0)]) + lp(r.standard_normal(n), 420) * np.exp(-t * 13) * 2.4 + np.sin(2 * np.pi * 88 * t * (1 + .5 * np.exp(-t * 16))) * np.exp(-t * 12) * .55
    for _ in range(46):
        q = int(np.clip(r.gamma(2.2, .15), .03, 1.35) * R); f = r.uniform(420, 1900); m = int(r.uniform(.012, .05) * R); m = min(m, n - q); tt = np.arange(m) / R; x[q:q + m] += np.sin(2 * np.pi * (f * tt + f * 5 * tt ** 2)) * np.exp(-tt * r.uniform(60, 130)) * r.uniform(.08, .34)
    return verb(x, .7, .16, r, .01, 3800)
def birds():  # 春天的林子：三種鳥各唱各的，隔幾秒一句，遠近不同
    r = np.random.default_rng(72); sec = 23.; n = int(sec * R); out = np.zeros((2, n))
    def tone(f0, f1, d, wob=0., k=1.6):
        m = int(d * R); u = np.linspace(0, 1, m); f = f0 + (f1 - f0) * u ** k + wob * np.sin(2 * np.pi * 34 * u * d); return np.sin(2 * np.pi * np.cumsum(f) / R) * np.sin(np.pi * u) ** .7
    def phrase(kind):
        if kind == 0: b = r.uniform(4300, 4700); s = [tone(b, b * .985, .24), None, tone(b * .86, b * .855, .30), None, tone(b * .86, b * .85, .26)]; g = .06                                   # 山雀：兩三個長音
        elif kind == 1: b = r.uniform(3100, 3600); s = [x for i in range(int(r.integers(5, 9))) for x in (tone(b * (1.35 - i * .05), b * (.95 - i * .03), .06, 120), None)]; g = .024   # 雀：一串往下滾
        else: b = r.uniform(2300, 2700); s = [tone(b, b * 1.18, .11), None, tone(b * 1.32, b * 1.05, .15, 60), None, tone(b * .92, b * 1.24, .10), None, tone(b * 1.15, b * .9, .19, 90)]; g = .05   # 鶇：會轉彎的句子
        return np.concatenate([np.zeros(int(g * R)) if a is None else a for a in s])
    q = .4
    while q < sec - 2.4:
        kind = int(r.integers(0, 3)); p = phrase(kind); far = r.uniform(0, 1); pan = r.uniform(.15, .85); a = (.95 - far * .72) * (1 if kind else .8); i = int(q * R); e = min(len(p), n - i); p = lp(p, 7000 - far * 3200)[:e]
        for c in range(2): out[c, i:i + e] += p * a * np.sqrt(pan if c else 1 - pan)
        q += r.uniform(.7, 2.3)
    w = verb(out, 2.2, .42, r, .05, 4200)[:, :n]; bed = np.stack([bp(pink(n, r), 500, 2600) for _ in range(2)]) * .035; return loop(w / (np.abs(w).max() + 1e-9) + bed, 2.)
J = {
  'caw': caw, 'flap': flap, 'splash': splash, 'birds': birds,
  **{f'step{i}': (lambda i=i: step(i)) for i in (1, 2, 3)}, 'deep1': lambda: step(11, 1.), 'deep2': lambda: step(12, 1.), 'ice1': lambda: icestep(1), 'ice2': lambda: icestep(2),
  'howl1': lambda: howl(1, 415, 4.1, S1), 'howl2': lambda: howl(2, 372, 4.6, S2), 'howl3': lambda: howl(3, 440, 4.3, S3), 'howl4': lambda: howl(4, 392, 3.5, S4),
  'growl': lambda: growl(1, 84, 1.2, 1.1) * env(len(T(1.2)), [(0, 0), (.12, 1), (.7, .8), (1, 0)]), 'roar': roar, 'yelp': yelp, 'pupcry': pupcry, 'snort': snort, 'bark': bark, 'icecrack': lambda: crack(1), 'icebreak': lambda: crack(2, 1), 'thump': thump, 'whoosh': whoosh, 'sniff': sniff, 'chime': chime2, 'pant': pant,
  'wind': lambda: wind(1, 22, 0), 'blizzard': lambda: wind(2, 22, 1), 'forest': forest, 'river': river, 'm_calm': m_calm, 'm_tense': m_tense, 'm_storm': m_storm }
PK = {'step1': .7, 'step2': .7, 'step3': .7, 'wind': .6, 'forest': .5, 'river': .5, 'birds': .5, 'm_calm': .8, 'm_tense': .8, 'm_storm': .85}
LOOPS = ('wind', 'blizzard', 'forest', 'river', 'birds', 'm_calm', 'm_tense', 'm_storm')
def tail(x): return np.concatenate([x, x[..., :int(.2 * R)]], -1)      # 多留 0.2 秒，讓循環點避開 MP3 首尾間隙
def job(n): long = n.startswith('m_') or n in ('wind', 'blizzard', 'forest', 'river', 'birds'); return save(n, tail(np.atleast_2d(J[n]())) if n in LOOPS else J[n](), PK.get(n, .85), '112k' if n.startswith('m_') else '80k' if long else '64k')
if __name__ == '__main__':
    names = sys.argv[1:] or list(J)
    with ProcessPoolExecutor(6) as ex:
        for s in ex.map(job, names): print(s)
    print('合計', sum(f.stat().st_size for f in OUT.glob('*.mp3')) // 1024, 'KB')
