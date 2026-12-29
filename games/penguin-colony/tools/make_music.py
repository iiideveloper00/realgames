"""用 NumPy 算出五段慢板配樂（鋪底和弦＋鐘琴＋殘響），可無縫循環。先墊著用；本機模型做好的正式配樂由 pick_music.py 覆蓋。
python tools/make_music.py"""
import subprocess, numpy as np
from pathlib import Path
from scipy.signal import fftconvolve, butter, sosfilt
SR = 32000; OUT = Path("public/audio"); FF = "C:/Program Files/FFMPEG/bin/ffmpeg.exe"
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def pad(m, n, rng):
    t = np.arange(n) / SR; y = np.zeros(n)
    for d in (-.06, 0, .07):
        p = rng.uniform(0, 6.28)
        for k, a in ((1, 1), (2, .32), (3, .16), (4, .05)): y += a * np.sin(2 * np.pi * f(m + d) * k * t + p * k + .6 * np.sin(2 * np.pi * (.11 + .03 * k) * t + p))
    return y / 3
def bell(m, n, bright):
    t = np.arange(n) / SR; q = f(m)
    return sum(a * np.sin(2 * np.pi * q * r * t) * np.exp(-t * c) for r, a, c in ((1, 1, 1.5), (2.0, .35 * bright, 2.6), (3.01, .16 * bright, 4.2), (5.4, .05 * bright, 8))) * np.minimum(1, t / .006)
def track(name, seed, bar, chords, scale, dens, bright, low):
    rng = np.random.default_rng(seed); B = int(bar * SR); N = B * len(chords); y = np.zeros(N)
    def put(at, s): i = (at + np.arange(len(s))) % N; np.add.at(y, i, s)      # 尾巴繞回開頭，循環接得起來
    env = lambda n, a, r: np.minimum(1, np.minimum(np.arange(n) / (a * SR), (n - np.arange(n)) / (r * SR)))
    prev = None
    for i, c in enumerate(chords):
        n = int(B * 1.45)
        for j, m in enumerate(c): put(i * B, pad(m, n, rng) * env(n, bar * .42, bar * .45) * (.20 if j else .26))
        put(i * B, np.sin(2 * np.pi * f(c[0] - 12) * np.arange(n) / SR) * env(n, bar * .3, bar * .45) * low)
        tones = [m + 12 * o for m in scale for o in (0, 1)]
        for s in range(8):
            if rng.random() < dens * (1.35 if s % 4 == 0 else .8):
                near = [m for m in tones if prev is None or 0 < abs(m - prev) <= 5]; good = [m for m in near if (m - c[0]) % 12 in {(q - c[0]) % 12 for q in c}] if s % 4 == 0 else near
                m = int(rng.choice(good or near or tones)); prev = m; put(int((i + s / 8) * B + rng.normal(0, .012) * SR) % N, bell(m, int(3.2 * SR), bright) * rng.uniform(.10, .17))
    k = int(3.4 * SR); ir = rng.normal(0, 1, k) * np.exp(-np.arange(k) / SR * 1.9); ir = sosfilt(butter(2, [180, 4200], "band", fs=SR, output="sos"), ir); ir /= np.sqrt((ir ** 2).sum())
    w = fftconvolve(np.concatenate([y, y]), ir)[N:2 * N]; y = y * .75 + w * .42                # 殘響也用循環的尾巴
    y = np.tanh(y / (np.sqrt((y ** 2).mean()) * 5.2)) ; y *= .16 / np.sqrt((y ** 2).mean()); y *= min(1, .9 / abs(y).max())
    p = OUT / f"m_{name}.mp3"; subprocess.run([FF, "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "72k", str(p)], input=y.astype("<f4").tobytes(), check=True)
    print(name, f"{N / SR:.1f}s rms {np.sqrt((y ** 2).mean()):.3f} peak {abs(y).max():.2f} {p.stat().st_size // 1024}KB")
D, G = [62, 66, 69, 74], None
track("home", 3, 4.8, [[50, 57, 62, 66], [47, 54, 62, 66], [43, 55, 59, 66], [45, 57, 61, 64], [50, 57, 62, 69], [47, 54, 62, 69], [43, 55, 62, 66], [45, 55, 62, 64]], [62, 64, 66, 69, 71], .50, .9, .10)
track("storm", 5, 5.6, [[38, 50, 53, 57], [38, 50, 55, 58], [34, 46, 53, 58], [36, 48, 55, 60], [38, 50, 53, 57], [41, 53, 57, 60], [34, 50, 53, 58], [45, 52, 57, 61]], [62, 65, 67, 69], .20, .5, .17)
track("aurora", 8, 6.0, [[41, 53, 60, 64], [43, 55, 59, 64], [45, 52, 60, 64], [41, 53, 57, 64], [38, 53, 57, 60], [43, 55, 60, 62]], [72, 74, 76, 79, 81], .46, 1.2, .10)
track("sea", 12, 4.2, [[45, 57, 60, 64], [41, 53, 60, 64], [48, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 67], [41, 53, 60, 65], [50, 57, 60, 65], [43, 55, 60, 62]], [69, 72, 74, 76, 79], .62, .8, .12)
track("summer", 21, 4.0, [[43, 55, 59, 62], [50, 57, 62, 66], [52, 55, 59, 64], [48, 55, 60, 64], [43, 55, 62, 67], [50, 57, 62, 66], [48, 55, 60, 64], [50, 57, 60, 66]], [67, 69, 71, 74, 76], .66, 1.0, .10)
