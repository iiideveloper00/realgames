"""離線烘「南方」的地形：海峽（兩座小島）、溼地潟湖、海港城市 -> public/data/south.bin、south.json、public/tex/map_south.webp
座標和家鄉一樣：+x 東、+z 南，8192 公尺、2048 格。檔案＝家鄉的差分格式，後面再接 1024 格的樹林密度。
  python tools/bake_south.py            # 大約 20 秒，單執行緒
"""
import gzip, json
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
from PIL import Image

R = Path(__file__).resolve().parent.parent
N, SIZE = 2048, 8192.0
ax = ((np.arange(N) + .5) / N * SIZE - SIZE / 2).astype(np.float32)
X, Z = np.meshgrid(ax, ax)


def noise(scale, seed):
    """平滑梯度雜訊；波長夠長的先在四分之一解析度算再放大，快很多"""
    q = 4 if scale > 160 else 2 if scale > 60 else 1; n = N // q; t = ((np.arange(n, dtype=np.float32) + .5) * q / N * SIZE - SIZE / 2) / scale + 1000; i = np.floor(t).astype(np.int32); f = (t - i).astype(np.float32); s = f ** 3 * (f * (f * 6 - 15) + 10)
    a = (np.random.default_rng(seed).random((256, 256)) * np.pi * 2).astype(np.float32); gx, gz = np.cos(a), np.sin(a); fu, fv, su, sv = f[None], f[:, None], s[None], s[:, None]
    d = lambda p, q: gx[np.ix_((i + q) % 256, (i + p) % 256)] * (fu - p) + gz[np.ix_((i + q) % 256, (i + p) % 256)] * (fv - q)
    o = ((d(0, 0) * (1 - su) + d(1, 0) * su) * (1 - sv) + (d(0, 1) * (1 - su) + d(1, 1) * su) * sv) * 1.5; return nd.zoom(o, q, order=1, mode='nearest', grid_mode=True) if q > 1 else o


def fbm(scale, n, seed):
    o = t = 0; a = 1.0
    for k in range(n): o = o + a * noise(scale, seed + k * 7); t += a; a *= .5; scale /= 2.03
    return o / t


def ridged(scale, n, seed):
    o = t = 0; a = w = 1.0
    for k in range(n): r = (1 - np.abs(noise(scale, seed + k * 13))) ** 2; o = o + a * r * w; w = np.clip(r * 1.6, 0, 1); t += a; a *= .5; scale /= 2.05
    return o / t


ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t
rough, fine = fbm(420, 5, 11), fbm(90, 4, 31)

sea = -8 - 34 * ss(0, 900, 900.0 * np.ones_like(X)) + 6 * fbm(700, 3, 3)
h = np.full_like(X, -38.0) + 6 * fbm(700, 3, 3)


def cliffed(inland, top, wid):
    """岸邊短距離內從海面拉到崖頂，岩層帶一點階狀"""
    c = inland + 40 * fbm(230, 4, 71) + 12 * ridged(66, 3, 72); p = np.clip(c / wid, 0, 1) ** .72
    p = np.clip(p + .03 * np.sin(p * 21 + 4 * fine) * (p > 0) * (p < 1), 0, 1)
    return np.where(c > 0, -4 + (top + 4) * p, -5 - np.clip(-c, 0, 800) * .045)


# ---- 北邊的陸地：出發的海岬 ----
north = -2960 + 150 * np.sin(X / 900 + 1.0) + 170 * fbm(900, 3, 5) + 260 * np.exp(-((X - 40) / 330) ** 2) - Z          # >0 在陸地
topN = 112 + 40 * fbm(900, 4, 21) + 160 * ss(300, 1200, north) * (.4 + ridged(1100, 5, 23))
h = np.maximum(h, cliffed(north, topN, 46))

# ---- 兩座小島 ----
for (x, z, r, top, s) in [(-300, -2090, 190, 62, 1), (430, -1330, 150, 78, 2), (590, -1220, 46, 40, 3), (-470, -1985, 34, 30, 4), (250, -1410, 26, 34, 5), (-1500, -1700, 240, 92, 6), (1900, -2050, 280, 105, 7)]:
    d = np.hypot((X - x) * (.82 + .1 * s % .3), Z - z) + 60 * noise(210, 40 + s) + 20 * noise(60, 50 + s)
    h = np.maximum(h, cliffed(r - d, top * (.75 + .5 * rough) * (1 - .35 * np.clip(d / r, 0, 1)), 30))

# ---- 南邊的陸地：低平的沿海平原，東邊是丘陵與山 ----
coastZ = -640 + 60 * np.sin(X / 420) + 70 * fbm(600, 3, 8) - 120 * np.exp(-((X - 20) / 130) ** 2)                       # 北岸；燈塔岬往北伸
coastX = -1850 + 190 * np.sin(Z / 700 + .5) + 210 * fbm(700, 4, 9) + 420 * ss(300, -800, Z)
inland = np.minimum(Z - coastZ, X - coastX); near = np.maximum(520 - (Z - coastZ), 0), np.maximum(520 - (X - coastX), 0); inland = np.where((near[0] > 0) & (near[1] > 0), 520 - np.hypot(*near), inland)      # 轉角是圓的
hills = ss(1250, 3400, X + 340 * fbm(900, 3, 13) + 500 * ss(2600, 4000, Z) - 900 * ss(800, -500, Z)) * (90 + 620 * ridged(1500, 6, 31) ** 1.3)
back = ss(3500, 4096, Z + 160 * rough) * (60 + 420 * ridged(1300, 6, 35) ** 1.3)
plain = 3.2 + 3.4 * rough + 1.2 * fine + 6 * ss(200, 1500, inland) + hills + back
south = np.where(inland > 0, -2 + (plain + 2) * ss(0, 70, inland), -2 - np.clip(-inland, 0, 900) * .035)
h = np.maximum(h, south)
# 燈塔岬：低矮的岩岬
d = np.hypot((X - 20) * 1.25, (Z + 742) * .8) + 26 * noise(90, 61); h = np.maximum(h, cliffed(92 - d, 24 + 3 * fine, 22))

# ---- 溼地：潟湖、水道、蘆葦洲（海平面上下一公尺） ----
wet = ss(1.0, .80, np.hypot((X + 330) / 980, (Z - 430) / 800) + .30 * noise(520, 62) + .16 * noise(210, 60) + .06 * fine)
mud = 1.05 * fbm(330, 4, 63) + .8 * fbm(120, 3, 64); chan = np.abs(noise(520, 65) + .35 * noise(190, 66)); chan2 = np.abs(noise(260, 67) + .3 * noise(90, 68))
bed = np.clip(.35 + mud * 1.5, -.8, 1.15) - 3.4 * ss(.16, .04, chan) - 1.7 * ss(.11, .02, chan2); pool = ss(330, 240, np.hypot(X + 420, (Z - 420) * .9) + 50 * noise(170, 69)); bed = mix(bed, -1.6 + .5 * fine, pool)
h = mix(h, bed, wet)
# 歇腳的木樁在池心的小洲
d = np.hypot(X + 420, Z - 420); h = np.where(d < 26, np.maximum(h, .55 * ss(26, 9, d) - .2), h)

# ---- 河：從東南的山流過城市，進港灣 ----
rz = 1492 + 46 * np.sin(X / 520 + .4) + 18 * np.sin(X / 210) - .5 * np.clip(X - 1300, 0, 900); rd = np.abs(Z - rz)
river = ss(74, 52, rd) * ss(2350, 1900, X); h = np.where(river > 0, mix(h, np.minimum(h, -3.2), river), h)

# ---- 城市：整平 ----
city = ss(1330, 1250, np.abs(X - 40)) * ss(1610, 1660, Z) * ss(3640, 3560, Z)
h = mix(h, 8.0, city)
harbor = ss(-1330, -1400, X) * ss(1560, 1640, Z) * ss(3300, 3200, Z); h = mix(h, np.minimum(h, -7.0), harbor)

print('高度', h.min().round(1), h.max().round(1), 'z/x 海陸比', float((h > 0).mean()).__round__(2))
qq = np.clip(np.round((h + 60) / .1), 0, 16383).astype(np.int32)
p = qq.copy(); p[:, 1:] -= qq[:, :-1]; p[1:, 1:] -= qq[:-1, 1:] - qq[:-1, :-1]; p[1:, 0] -= qq[:-1, 0]; zz = np.where(p >= 0, p * 2, -p * 2 - 1).astype(np.uint16)

# ---- 樹林密度：丘陵成林、平原零星、溼地邊的柳樹、城裡的公園 ----
h2 = h[::2, ::2]; gz, gx = np.gradient(h, 4.0); sl = np.hypot(gx, gz)[::2, ::2]; x2, z2 = X[::2, ::2], Z[::2, ::2]; n1, n2 = fbm(420, 5, 91)[::2, ::2], fbm(90, 3, 92)[::2, ::2]; w2, c2 = wet[::2, ::2], city[::2, ::2]
f = ss(-.05, .3, n1 * 1.3 + n2 * .5 + ss(30, 220, h2) * .7 - .28) * ss(.95, .55, sl) * ss(4, 9, h2) * ss(640, 430, h2 + n1 * 90)
f *= 1 - ss(.02, .2, w2); f = np.maximum(f, ss(.42, .6, n2 * .8 + n1 * .5 + .12) * ss(.0, .2, w2) * ss(.6, .3, w2) * (h2 > .6) * .8)      # 溼地邊緣的樹叢
f *= ss(150, 420, np.hypot(x2 - 40, z2 + 3150)) * (1 - c2); park = np.maximum(0, 1 - np.maximum(np.abs(x2 + 420) / 150, np.abs(z2 - 2320) / 110)); f = np.maximum(f, np.clip(park * 6, 0, .75) * c2)
F = (np.clip(f, 0, 1) * 15.99).astype(np.uint8) * 17
raw = (zz & 255).astype(np.uint8).tobytes() + (zz >> 8).astype(np.uint8).tobytes() + F.tobytes()
(R / 'public/data/south.bin').write_bytes(gzip.compress(raw, 9)); print('south.bin KB', (R / 'public/data/south.bin').stat().st_size // 1024)
river_line = [[round(float(x)), round(float(1492 + 46 * np.sin(x / 520 + .4) + 18 * np.sin(x / 210) - .5 * min(max(x - 1300, 0), 900))), 0.0] for x in range(-1880, 2200, 32)]
json.dump({'place': 1, 'nest': [20.0, 60.0, -742.0], 'river': river_line}, open(R / 'public/data/south.json', 'w'))

# ---- 地圖底圖：和家鄉同一種手繪感 ----
C = lambda *v: np.array(v, np.float32) / 255; M = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[..., None]
hs = nd.gaussian_filter(h, 1.6); gy, gxx = np.gradient(hs, 4.0); nz = 1 / np.sqrt(1 + (gxx * 1.5) ** 2 + (gy * 1.5) ** 2); shade = (gxx * .93 + gy * .93 + .62) * nz; slope = np.hypot(gxx, gy)
rng = np.random.default_rng(4); grain = nd.gaussian_filter(rng.standard_normal((N, N)), 1.2); grain /= grain.std(); Fz = nd.zoom(F.astype(np.float32) / 255, 2, order=1)
land = np.broadcast_to(C(150, 158, 104), (N, N, 3)).copy(); land = M(land, C(172, 164, 116), ss(60, 220, hs)); land = M(land, C(168, 158, 140), ss(230, 420, hs)); land = M(land, C(196, 200, 202), ss(470, 660, hs)); land = M(land, C(182, 174, 160), ss(.55, 1.05, slope) * .85)
land = M(land, C(158, 160, 96), wet * .8); land = M(land, C(82, 108, 72), ss(.12, .62, np.clip(nd.gaussian_filter(Fz, 1.5) * 1.15 + grain * .1 * (Fz > .05), 0, 1)) * .88)
street = np.minimum(np.abs((X - 40 + 55) % 110 - 55), np.abs((Z - 1700 + 45) % 90 - 45)); land = M(land, C(176, 170, 160), city); land = M(land, C(226, 214, 186), city * (street < 9)); blk = nd.gaussian_filter(rng.random((N // 6 + 1, N // 6 + 1)).repeat(6, 0).repeat(6, 1)[:N, :N], 1); land *= (1 - city * (street >= 9) * (.10 + .22 * blk))[..., None]
land *= (np.clip(shade / .62, .45, 1.28) ** .85)[..., None]; water = M(np.broadcast_to(C(112, 156, 168), (N, N, 3)), C(44, 82, 106), ss(0, -34, hs)); w = ss(.35, -.35, nd.gaussian_filter(h, .7)); img = land * (1 - w[..., None]) + water * (1 + grain * .012)[..., None] * w[..., None]
for step, k, wd in ((50, .2, .9), (200, .36, 1.3)): q = hs / step; line = np.clip(wd - np.abs(q - np.round(q)) * step / np.maximum(slope * 4, .25), 0, 1) * (hs > 12); img = img * (1 - line[..., None] * k) + C(52, 44, 34) * line[..., None] * k
ed = np.clip(1.6 - np.abs(nd.gaussian_filter(h, 1)) / np.maximum(slope * 4, .3), 0, 1) * (slope > .015); img = img * (1 - ed[..., None] * .5) + C(244, 238, 220) * ed[..., None] * .5
out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); out.resize((1536, 1536), Image.LANCZOS).save(R / 'public/tex/map_south.webp', quality=74, method=6); out.resize((1200, 1200), Image.LANCZOS).save(R / 'shots/_map_south.png'); print('map KB', (R / 'public/tex/map_south.webp').stat().st_size // 1024)
