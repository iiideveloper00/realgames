"""貼圖：全部用數學算，四邊無縫。python tools/make_tex.py  → public/tex/*.webp"""
import numpy as np
from pathlib import Path
from PIL import Image
O = Path(__file__).parent.parent / "public/tex"; O.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)
def spec(n, lo, hi, p, ax=1.0, seed=0):          # 頻率域雜訊：天生無縫。ax>1 沿 x 拉長
    g = np.random.default_rng(seed); f = np.fft.fftfreq(n) * n; X, Y = np.meshgrid(f, f); r = np.hypot(X * ax, Y) + 1e-6
    a = np.where((r >= lo) & (r <= hi), r ** -p, 0); z = np.fft.ifft2(a * np.exp(2j * np.pi * g.random((n, n)))).real; return (z - z.mean()) / z.std()
u8 = lambda x: (np.clip(x, 0, 1) * 255 + .5).astype(np.uint8)
def grad(h, k): dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; return dx, dy
def save(name, *ch): im = np.stack([u8(c) for c in ch], -1); Image.fromarray(im).save(O / f"{name}.webp", quality=92, method=6, exact=True); print(name, im.shape, (O / f"{name}.webp").stat().st_size // 1024, "KB")
n = 512                                          # 雪：風刻的長紋＋顆粒。RG＝斜率 B＝高度
h = spec(n, 2, 40, 1.5, 3.2, 1); h = np.where(h > 0, h ** .8 if False else np.sign(h) * np.abs(h) ** .85, h * .6); g = spec(n, 40, 200, .6, 1, 2) * .10; H = h * .55 + spec(n, 8, 60, 1.2, 2.2, 3) * .22 + g
dx, dy = grad(H, .9); save("snow", .5 + dx * .5, .5 + dy * .5, .5 + H * .16)
n = 256                                          # 雜訊：R 雲 G 稜線 B 細雜訊
a = spec(n, 1, 60, 1.7, 1, 4); r = 1 - np.abs(spec(n, 2, 60, 1.5, 1, 5)) * .8; save("noise", .5 + a * .19, r, .5 + spec(n, 20, 120, .2, 1, 6) * .19)
n = 256; H = np.zeros((n, n)); yy, xx = np.mgrid[0:n, 0:n]   # 羽毛：一片片重疊的小羽，尖端朝下，中間有羽軸
rows, cols = 16, 12
for i in range(rows * 2 + 3, -4, -1):
    for j in range(cols + 1):
        cy = (i - 1) * n / rows / 2 * 1.0; cx = (j + (i % 2) * .5) * n / cols
        if i > rows * 2 + 2: continue
        k = np.random.default_rng((i % (rows * 2)) * 97 + (j % cols)).normal(0, 1, 3); dy_ = yy - cy - k[0] * 1.0; dx_ = (xx - cx - k[1] * 1.2 + n / 2) % n - n / 2
        L = n / rows * 1.35; w = n / cols * .62; t = dy_ / L; e = 1 - (dx_ / w) ** 2 - np.clip((t - .35) / .65, 0, None) ** 2.2; m = (t > -.35) & (t < 1) & (e > 0)
        v = i / (rows * 2) * 0 + .35 + .55 * t + .16 * np.sqrt(np.clip(e, 0, 1)) - .05 * np.exp(-(dx_ / 1.1) ** 2) + .03 * np.sin((np.abs(dx_) * 1.0 + dy_ * .8) * 1.9)
        H = np.where(m, v + k[2] * .03, H)
H = np.roll(H, 0, 0); dx, dy = grad(H, 1.5); save("feather", .5 + dx * .5, .5 + dy * .5, H)
n = 512                                          # 冰：裂紋（泰森多邊形邊界）＋氣泡雲。R 裂紋 G 雲 B 斜率感
def crack(k, seed, wob):
    g = np.random.default_rng(seed); P = g.random((k, 2)) * n; ox = spec(n, 2, 30, 1.6, 1, seed + 50) * wob; oy = spec(n, 2, 30, 1.6, 1, seed + 51) * wob; d1 = np.full((n, n), 1e9); d2 = d1.copy()
    for p in P: dx = np.abs(xx2 + ox - p[0]); dy = np.abs(yy2 + oy - p[1]); dx = np.minimum(dx % n, n - dx % n); dy = np.minimum(dy % n, n - dy % n); d = np.hypot(dx, dy); d2 = np.where(d < d1, d1, np.minimum(d2, d)); d1 = np.minimum(d1, d)
    return d2 - d1
yy2, xx2 = np.mgrid[0:n, 0:n].astype(float)
c = np.exp(-crack(16, 1, 9) / 1.3) + .5 * np.exp(-crack(60, 2, 6) / 1.0) * (spec(n, 1, 6, 1.5, 1, 9) > -.2) + .16 * np.exp(-crack(16, 1, 9) / 9)
save("ice", c, .5 + spec(n, 2, 80, 1.5, 1, 10) * .19, .5 + spec(n, 6, 120, 1.1, 1, 11) * .19)
