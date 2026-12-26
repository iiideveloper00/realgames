"""太空衣外層布料：防撕格紋織法、絎縫鼓起、雙針車縫線、關節處磨髒。四邊無縫，1 個 UV 單位約 0.4 公尺。
python tools/make_fabric.py    → public/tex/suit.webp、suit_n.webp"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
OUT = Path(__file__).resolve().parent.parent / "public/tex"; N = 1024; r = np.random.default_rng(5); Y, X = np.mgrid[0:N, 0:N].astype(float); T = 2 * np.pi / N
G = lambda a, s: gaussian_filter(a, s, mode="wrap"); nz = lambda a: (a - a.mean()) / (a.std() + 1e-9)
def fb(top, n=5, g=.6):
    s = 0
    for i in range(n): k = max(2, round(N / top * 2**i)); s = s + g**i * map_coordinates(r.normal(size=(k, k)), [Y / N * k, X / N * k], order=3, mode="grid-wrap")
    return nz(s)
# 織紋：經緯交錯，每 16 條加粗一條（防撕布）
c = 256; u, v = X * c / N, Y * c / N; ck = ((np.floor(u) + np.floor(v)) % 2) * 2 - 1; weave = ck * np.cos((u % 1 - .5) * np.pi) * np.cos((v % 1 - .5) * np.pi); rip = np.maximum(np.exp(-((u % 16 - 8) / .9) ** 2), np.exp(-((v % 16 - 8) / .9) ** 2))
# 絎縫：橫向一條條鼓起，縫線處凹下去；每片再有細皺
q = 8; w = Y * q / N + .035 * np.sin(X * T * 3) + .02 * np.sin(X * T * 7 + 1); f = w % 1; d = np.minimum(f, 1 - f); puff = np.sqrt(np.clip(np.sin(f * np.pi), 0, 1)); seam = np.exp(-(d / .022) ** 2)
band = (np.floor(w) % 4 == 0); s2 = np.exp(-((f - .10) / .010) ** 2) * band + np.exp(-((f - .16) / .010) ** 2) * band; st = (np.sin(X * T * 128) > -.35) * s2; st1 = (np.sin(X * T * 96 + np.floor(w) * 2) > -.3) * np.exp(-((d - .045) / .010) ** 2)
pk = fb(110, 4) * np.exp(-(d / .20) ** 2)                      # 線旁邊的抓皺
# 直向拼接
for x0 in (0, 512): dx = np.abs((X - x0 + N / 2) % N - N / 2); seam = np.maximum(seam, .8 * np.exp(-(dx / 3) ** 2)); st1 = np.maximum(st1, (np.sin(Y * T * 110) > -.3) * np.exp(-((dx - 9) / 1.7) ** 2))
h = puff * 13 + pk * 1.9 + fb(170, 3) * 2.2 - seam * 4.6 - (st + st1) * 1.5 + weave * .34 + rip * .42; gx, gy = (np.roll(h, 1, 1) - np.roll(h, -1, 1)) * .5, (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * .5; l = np.sqrt(gx**2 + gy**2 + 1)
Image.fromarray(((np.stack([gx / l, gy / l, 1 / l], -1) * .5 + .5) * 255).astype(np.uint8)).save(OUT / "suit_n.webp", quality=84, method=6)
dirt = np.clip(fb(300, 6) - .5, 0, 2.2) * .30 + np.clip(fb(90, 5) - 1.1, 0, 2) * .22; k = .835 + weave * .016 + rip * .022 - seam * .20 - (st + st1) * .11 - np.exp(-(d / .09) ** 2) * .055 + fb(200, 4) * .012
A = np.stack([k, k * .985, k * .945], -1); A = A * (1 - dirt[..., None] * np.array([.10, .19, .30])); Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(OUT / "suit.webp", quality=86, method=6)
print({f.name: f.stat().st_size for f in OUT.glob("suit*")}, "平均", A.mean().round(3))
