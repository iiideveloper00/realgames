"""人造物的磨痕貼圖：手印、細刮痕、水漬般的塵痕、針尖大的掉漆。四邊無縫，1 個 UV 單位＝1 公尺。
python tools/make_detail.py    → public/tex/wear.webp（顏色倍率）、wear_n.webp（法線）"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
OUT = Path(__file__).resolve().parent.parent / "public/tex"; N = 1024; r = np.random.default_rng(11)
Y, X = np.mgrid[0:N, 0:N].astype(float); G = lambda a, s: gaussian_filter(a, s, mode="wrap"); nz = lambda a: (a - a.mean()) / (a.std() + 1e-9)
def fb(top, n=6, g=.6, ay=1.):
    s = 0
    for i in range(n):
        k = max(2, round(N / top * 2**i)); q = r.normal(size=(max(2, round(k * ay)), k)); s = s + g**i * map_coordinates(q, [Y / N * q.shape[0], X / N * k], order=3, mode="grid-wrap")
    return nz(s)
def line(a, x, y, ang, L, w, v, bend=0.):          # 頭尾變淡的細線
    n = int(L * 1.5); t = np.linspace(0, 1, n); an = ang + bend * (t - .5); px = x + np.cumsum(np.cos(an)) * L / n; py = y + np.cumsum(np.sin(an)) * L / n; m = int(np.ceil(w * 2)) + 1; f = np.sin(t * np.pi) ** .6 * v
    for dy in range(-m, m + 1):
        for dx in range(-m, m + 1):
            ix, iy = np.floor(px).astype(int) + dx, np.floor(py).astype(int) + dy; d = np.hypot(ix - px, iy - py); np.maximum.at(a, (iy % N, ix % N), f * np.exp(-(d / w) ** 2))
fine, deep, chip = (np.zeros((N, N)) for _ in range(3))
for _ in range(420): line(fine, *r.uniform(0, N, 2), r.normal(.3, .7), r.uniform(12, 120), r.uniform(.45, .8), r.uniform(.15, .8), r.normal(0, .25))
for _ in range(34): line(deep, *r.uniform(0, N, 2), r.uniform(0, 6.28), r.uniform(20, 160), r.uniform(.7, 1.3), r.uniform(.4, 1), r.normal(0, .35))
for _ in range(260):
    x, y, q = *r.uniform(0, N, 2), min(5, .8 + r.pareto(2.4) * .8); m = int(q * 2) + 2; ii = np.arange(-m, m + 1); u, v = np.meshgrid(ii, ii); an = np.arctan2(v, u); d = np.hypot(u, v) / (q * (1 + .16 * np.sin(an * 2 + x) + .16 * np.sin(an * 5 + y))); ix = np.ix_((int(y) + ii) % N, (int(x) + ii) % N); chip[ix] = np.maximum(chip[ix], np.clip(1.6 - d, 0, 1))
blot = fb(420, 5); mott = fb(60, 4); streak = nz(G(fb(26, 4, .7, .06), 1)); smudge = np.clip(fb(200, 4) - .7, 0, 2)
k = 1 + .030 * blot + .018 * mott + .022 * np.minimum(streak, .6) - .07 * smudge * (.7 + .3 * mott) - .10 * fine * (.5 + .5 * (blot > -.2)) - .26 * deep - .42 * chip
warm = np.clip(-(k - 1) * 1.6, 0, .35)                 # 越髒的地方越偏土色
A = np.stack([k, k * (1 - warm * .16), k * (1 - warm * .34)], -1); Image.fromarray((np.clip(A * .90, 0, 1) * 255).astype(np.uint8)).save(OUT / "wear.webp", quality=88, method=6)
h = fb(9, 2) * .10 + fb(46, 3) * .22 - fine * .55 - deep * 1.7 - G(chip, .6) * 1.9; h = G(h, .5); gx, gy = (np.roll(h, 1, 1) - np.roll(h, -1, 1)) * .5, (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * .5; l = np.sqrt(gx**2 + gy**2 + 1)
Image.fromarray(((np.stack([gx / l, gy / l, 1 / l], -1) * .5 + .5) * 255).astype(np.uint8)).save(OUT / "wear_n.webp", quality=86, method=6)
print({f.name: f.stat().st_size for f in OUT.glob("wear*")}, "平均", A.mean().round(3))
