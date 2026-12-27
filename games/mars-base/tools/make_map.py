"""地圖底圖：用遊戲真正的地形高度、地質分布和岩石位置，算一張像軌道空照圖的俯視圖（太陽在西北邊，有長影子）。
  python tools/make_map.py  → public/tex/map.webp"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom, map_coordinates
R = Path(__file__).resolve().parent.parent; M = json.loads((R / "public/data/terrain.json").read_text()); N = 2048; K = N / M["size"]; rng = np.random.default_rng(7)
_n = M["n"]; _u = np.fromfile(R / "public/data/height1.bin", "u1").astype(np.int64); _N = _n * _n   # 二維差分、高低位元組分開放：兩個方向各加回去一次
H = (np.cumsum(np.cumsum((_u[:_N] + _u[_N:] * 256).reshape(_n, _n), axis=1), axis=0) & 65535).astype(np.float32) / 65535 * (M["hi"] - M["lo"]) + M["lo"]
g = np.linspace(0, M["n"] - 1, N, dtype=np.float32); H = map_coordinates(H, np.meshgrid(g, g, indexing="ij"), order=3)      # 第 0 列是南邊
S = np.asarray(Image.open(R / "public/tex/terrain_s.webp").convert("RGB").resize((N, N), Image.BICUBIC)).astype(np.float32) / 255; bed, sand, ice = S[..., 0], S[..., 1], S[..., 2]
def noise(s, o=4):
    a = np.zeros((N, N), np.float32); w = 1
    for i in range(o): n = max(4, int(N / s)); a += w * zoom(rng.normal(size=(n, n)).astype(np.float32), N / n, order=2)[:N, :N]; s /= 2.1; w *= .55
    return a / a.std()
wide, fine = noise(420, 5), noise(26, 4)
# 岩石：每顆畫成小圓丘，加進高度圖，影子就會自己出來
rk = np.zeros((N, N), np.float32)
for x, z, s, *_ in np.fromfile(R / "public/data/rocks.bin", "<f4").reshape(-1, 6):
    r = max(1, s * K * 1.05); cx, cy = (x + M["size"] / 2) * K, (z + M["size"] / 2) * K; q = int(r) + 2; X0, Y0 = int(cx), int(cy); y, x_ = np.mgrid[max(0, Y0 - q):min(N, Y0 + q + 1), max(0, X0 - q):min(N, X0 + q + 1)]
    if y.size: A = np.arctan2(y - cy, x_ - cx); f = rng.uniform(0, 6.3, 3); w = r * (1 + .16 * np.sin(2 * A + f[0]) + .11 * np.sin(3 * A + f[1]) + .07 * np.sin(5 * A + f[2])); b = np.minimum(.75, np.clip(1 - ((x_ - cx) ** 2 + (y - cy) ** 2) / w ** 2, 0, 1) ** .5 * (1 + .1 * fine[y, x_])) * s * .95; t = rk[y[0, 0]:y[-1, 0] + 1, x_[0, 0]:x_[0, -1] + 1]; np.maximum(t, b, out=t)
rip = np.sin((np.arange(N)[None] * .62 + np.arange(N)[:, None] * .78) * .42 + 3.2 * noise(120, 3)) * sand; D = H + rk + fine * .035 + rip * .10
gz, gx = np.gradient(D, 1 / K); l = np.sqrt(gx * gx + gz * gz + 1); sun = np.array([-.62, .50, .60]); sun /= np.linalg.norm(sun); lam = np.clip((-gx * sun[0] - gz * sun[2 - 1] + sun[2]) / l, 0, 1)
# 影子：沿著太陽方向往回走，被擋到就暗
B = 80; P = np.pad(D, B, mode='edge'); sh = np.ones((N, N), np.float32); hd = np.hypot(sun[0], sun[1]); st = 1.5
for i in range(1, 46):
    o = i * st; ax, az = sun[0] / hd * o * K / 2, sun[1] / hd * o * K / 2; ix, iz = int(round(ax)), int(round(az)); up = np.hypot(ix, iz) / K * sun[2] / hd; q = P[B + iz:B + iz + N, B + ix:B + ix + N] - up; sh = np.minimum(sh, 1 - np.clip((q - D) / .5, 0, 1) * .78)
sh = gaussian_filter(sh, .8); ao = np.clip(1 + (H - gaussian_filter(H, 7)) * .16 + (H - gaussian_filter(H, 30)) * .03, .5, 1.12)
C = np.array
col = C([.60, .355, .215]) * (1 + .075 * wide[..., None]) * (1 + .045 * fine[..., None]); mix = lambda a, b, k: a * (1 - k[..., None]) + b * k[..., None]
col = mix(col, C([.70, .50, .36]) * (1 + .09 * fine[..., None]), np.clip(bed * .85, 0, 1)); col = mix(col, C([.44, .255, .165]) * (1 + .05 * rip[..., None]), sand * .8); col = mix(col, C([.83, .91, .96]), np.clip(ice * 1.1, 0, 1)); col = mix(col, C([.42, .27, .19]), np.clip(rk * 1.4, 0, .8))
v = (lam * sh * 1.28 + .20)[..., None] * C([1.06, 1, .93]) + (1 - sh[..., None]) * C([.02, .03, .05]); im = np.clip(col * v * ao[..., None], 0, 1) ** .88
Image.fromarray((im[::-1] * 255).astype(np.uint8)).resize((1536, 1536), Image.LANCZOS).save(R / "public/tex/map.webp", quality=74, method=6); print((R / "public/tex/map.webp").stat().st_size // 1024, "KB")
