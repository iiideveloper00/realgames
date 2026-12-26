"""畫地圖底圖：由地形高度、森林密度與河道做成手繪感的等高線地圖 -> public/tex/map.webp（1536×1536，北邊朝上，涵蓋整個 8192 公尺世界）
先跑 node tools/simtest.mjs -4 匯出森林密度，再跑 python tools/make_map.py"""
import gzip, json, sys
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent; N = 2048
raw = np.frombuffer(gzip.decompress((R / 'public/data/height.bin').read_bytes()), np.uint8); zz = raw[:N * N].astype(np.int32) | raw[N * N:].astype(np.int32) << 8
d = np.where(zz & 1, -((zz + 1) >> 1), zz >> 1).reshape(N, N).astype(np.int64)
# 與 terrain.ts 相同的還原：H = d + 左 + 上 - 左上
H = np.cumsum(np.cumsum(d, 0), 1).astype(np.float64) if (d[0, 0] >= 0) else None
h = H * .1 - 60
F = nd.zoom(np.fromfile(R / 'art/forest.bin', np.uint8).reshape(1024, 1024).astype(np.float32) / 255, 2, order=1)
print('高度', h.min().round(1), h.max().round(1))
mix = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[..., None]
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
C = lambda *v: np.array(v, np.float32) / 255
hs = nd.gaussian_filter(h, 1.6); gy, gx = np.gradient(hs, 4.0); nz = 1 / np.sqrt(1 + (gx * 1.5) ** 2 + (gy * 1.5) ** 2); shade = (-(gx * 1.5) * -.62 - (gy * 1.5) * -.62 + 1 * .62) * nz   # 光從西北方來
slope = np.hypot(gx, gy)
rng = np.random.default_rng(4); grain = nd.gaussian_filter(rng.standard_normal((N, N)), 1.2); grain /= grain.std()
land = np.broadcast_to(C(150, 158, 104), (N, N, 3)).copy()
land = mix(land, C(172, 164, 116), sm(60, 220, hs)); land = mix(land, C(168, 158, 140), sm(230, 420, hs)); land = mix(land, C(196, 200, 202), sm(470, 660, hs))
land = mix(land, C(182, 174, 160), sm(.55, 1.05, slope) * .85)
tree = np.clip(nd.gaussian_filter(F, 1.5) * 1.15 + grain * .10 * (F > .05), 0, 1); land = mix(land, C(82, 108, 72), sm(.12, .62, tree) * .88)
land *= (np.clip(shade / .62, .45, 1.28) ** .85)[..., None]
sea = mix(np.broadcast_to(C(112, 156, 168), (N, N, 3)), C(44, 82, 106), sm(0, -46, hs)); sea *= (1 + grain * .012)[..., None]
w = sm(.8, -.8, nd.gaussian_filter(h, .8)); img = mix(land, sea, w) if False else land * (1 - w[..., None]) + sea * w[..., None]
# 等高線：每 50 公尺一條，每 200 公尺加粗
for step, k, wd in ((50, .20, .9), (200, .36, 1.3)):
    q = hs / step; dist = np.abs(q - np.round(q)) * step / np.maximum(slope * 4, .25); line = np.clip(wd - dist, 0, 1) * (hs > 12); img = img * (1 - line[..., None] * k) + C(52, 44, 34) * line[..., None] * k
# 海岸線
ed = np.clip(1.6 - np.abs(nd.gaussian_filter(h, 1)) / np.maximum(slope * 4, .3), 0, 1) * (slope > .02); img = img * (1 - ed[..., None] * .55) + C(244, 238, 220) * ed[..., None] * .55
out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8))
# 內陸的河：沿河道畫，越上游越細
W = json.loads((R / 'public/data/world.json').read_text()); S = 3; ov = Image.new('L', (N * S // 2 * 2 // 2 * 1, N * S // 2 * 2 // 2 * 1), 0)
M = Image.new('L', (N * 2, N * 2), 0); dr = ImageDraw.Draw(M); P = [((x + 4096) / 2, (z + 4096) / 2) for x, z, y in W['river'] if x > -1500]
for i in range(len(P) - 1): t = i / len(P); r = 9 - 5 * t; dr.line([P[i], P[i + 1]], fill=255, width=int(r * 2)); dr.ellipse([P[i][0] - r, P[i][1] - r, P[i][0] + r, P[i][1] + r], fill=255)
M = M.resize((N, N), Image.LANCZOS); out.paste(Image.new('RGB', (N, N), (104, 152, 168)), (0, 0), M)
out.resize((1536, 1536), Image.LANCZOS).save(R / 'public/tex/map.webp', quality=78, method=6); out = out.resize((1024, 1024), Image.LANCZOS); print('map.webp', (R / 'public/tex/map.webp').stat().st_size // 1024, 'KB')
if '-g' in sys.argv:   # 對位用：加格線、巢、氣流、鳥群路線
    g = out.copy(); dr = ImageDraw.Draw(g); f = ImageFont.truetype('C:/Windows/Fonts/msjh.ttc', 15); q = lambda x, z: ((x + 4096) / 8, (z + 4096) / 8)
    for v in range(-4000, 4001, 1000): a = q(v, v)[0]; dr.line([(a, 0), (a, 1024)], fill=(255, 255, 255), width=1); dr.line([(0, a), (1024, a)], fill=(255, 255, 255), width=1); dr.text((a + 2, 2), str(v), fill=(255, 255, 0), font=f); dr.text((2, a + 2), str(v), fill=(255, 255, 0), font=f)
    n = q(W['nest'][0], W['nest'][2]); dr.ellipse([n[0] - 5, n[1] - 5, n[0] + 5, n[1] + 5], fill=(255, 60, 30))
    for r in (1500, 2300, 3100, 3700): dr.ellipse([n[0] - r / 8, n[1] - r / 8, n[0] + r / 8, n[1] + r / 8], outline=(255, 160, 60))
    for t in json.loads((R / 'art/thermals.json').read_text()): a = q(t['x'], t['z']); dr.ellipse([a[0] - 6, a[1] - 6, a[0] + 6, a[1] + 6], outline=(255, 255, 255), width=2)
    g.save(R / 'shots/_map.png')
