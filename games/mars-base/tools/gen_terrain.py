"""離線產生火星地形：高度圖、法線＋環境遮蔽、地質分布、岩石分布、小地圖。 python tools/gen_terrain.py
座標：x 向東、z 向北，單位公尺。內圈 1024 m（1 m 一格），外圈 8192 m（32 m 一格）。"""
import json, numpy as np
from numba import njit
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
ROOT = Path(__file__).resolve().parent.parent; DATA = ROOT / "public/data"; TEX = ROOT / "public/tex"
rng = np.random.default_rng(41)
N, S = 1025, 1024.0
FN, FS = 257, 8192.0
P = np.random.default_rng(7).permutation(512); P = np.concatenate([P, P]).astype(np.int64)
G = np.random.default_rng(8).normal(size=(512, 2)); G /= np.linalg.norm(G, axis=1, keepdims=True)

def perlin(x, z):
    xi, zi = np.floor(x).astype(np.int64), np.floor(z).astype(np.int64); fx, fz = x - xi, z - zi
    u, v = fx**3 * (fx * (fx * 6 - 15) + 10), fz**3 * (fz * (fz * 6 - 15) + 10)
    def g(i, j):
        q = G[P[P[(xi + i) & 511] + ((zi + j) & 511)]]
        return q[..., 0] * (fx - i) + q[..., 1] * (fz - j)
    a, b, c, d = g(0, 0), g(1, 0), g(0, 1), g(1, 1)
    return ((a + u * (b - a)) + v * ((c + u * (d - c)) - (a + u * (b - a)))) * 1.5
def fbm(x, z, o=5, gain=.5, lac=2.03):
    s, a = 0, 1
    for i in range(o): s = s + a * perlin(x + 37.1 * i, z - 19.7 * i); x, z, a = x * lac, z * lac, a * gain
    return s
def ridged(x, z, o=5):
    s, a = 0, 1
    for i in range(o): s = s + a * (1 - np.abs(perlin(x + 11.3 * i, z + 5.9 * i))) ** 2; x, z, a = x * 2.05, z * 2.05, a * .5
    return s
def sst(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def crater(h, x, z, cx, cz, r, depth, rim=.22, wob=.12):
    a = np.arctan2(z - cz, x - cx); d = np.hypot(x - cx, z - cz) / (r * (1 + wob * perlin(np.cos(a) * 1.7 + cx, np.sin(a) * 1.7 + cz)))
    bowl = np.where(d < 1, (d * d - 1) * depth, 0)
    lip = rim * depth * np.where(d < 1, np.exp(-((d - 1) / .22) ** 2), np.exp(-(d - 1) / .38))
    return h + np.where(d < 4, np.maximum(bowl, -depth * .82) + lip, 0)

CRATERS = [(-95, 128, 34, 7.5), (168, -58, 46, 9.5), (-300, -260, 72, 14), (355, 170, 58, 12), (-60, -190, 26, 5), (250, 300, 30, 6),
           (70, -330, 40, 8), (-380, 330, 64, 12), (420, -390, 50, 10), (-190, 300, 22, 4)]
for _ in range(70):
    r = 2.2 * rng.pareto(1.7) + 2.2
    if r > 16: continue
    CRATERS.append((*rng.uniform(-500, 500, 2), r, r * .2))
SCARP = (90, 330)     # 冰崖台地中心
PROBE = (268, -236)
CHAN = np.array([(-520, 210), (-440, 150), (-395, 60), (-330, 30), (-280, -45), (-215, -50), (-165, -95)], float)

def chan_dist(x, z):
    # Catmull-Rom 河道中心線距離與沿途參數
    pts = []
    for i in range(len(CHAN) - 1):
        p0, p1, p2, p3 = CHAN[max(i - 1, 0)], CHAN[i], CHAN[i + 1], CHAN[min(i + 2, len(CHAN) - 1)]
        for t in np.linspace(0, 1, 14, endpoint=False):
            pts.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t**3))
    pts = np.array(pts); best = np.full(x.shape, 1e9); par = np.zeros(x.shape)
    for i, (px, pz) in enumerate(pts):
        d = np.hypot(x - px, z - pz); m = d < best; best = np.where(m, d, best); par = np.where(m, i / len(pts), par)
    return best, par

def broad(x, z):
    """大尺度地形，內外圈共用，保證接縫連續。"""
    r = np.hypot(x, z)
    h = 9 * fbm(x / 420, z / 420, 4) + 26 * fbm(x / 1500 + 9, z / 1500, 3) * sst(350, 1500, r)
    ang = np.arctan2(z, x); rr = r * (1 + .13 * perlin(np.cos(ang) * 2.2 + 3, np.sin(ang) * 2.2) + .05 * perlin(np.cos(ang) * 7, np.sin(ang) * 7 + 5))
    wall = sst(1700, 2700, rr) * (1 - .55 * sst(2900, 4300, rr))
    west = np.abs(np.arctan2(np.sin(ang - np.pi + .06), np.cos(ang - np.pi + .06))); wall = wall * (1 - .86 * np.exp(-(west / .30) ** 4))   # 正西方留一個缺口（古河道出口），日落時太陽才看得到
    h += wall * (330 + 170 * ridged(x / 620, z / 620, 5) - 120)
    mesa = sst(.18, .30, fbm(x / 760 + 21, z / 760 + 4, 4)) * sst(650, 1150, r) * (1 - sst(1700, 2200, rr)) * (1 - .9 * np.exp(-(west / .34) ** 4))
    return h + mesa * (70 + 12 * fbm(x / 90, z / 90, 3))

def inner(x, z):
    h = broad(x, z) + 1.6 * fbm(x / 70 + 3, z / 70, 5) + .22 * fbm(x / 9, z / 9, 3)
    for c in CRATERS: h = crater(h, x, z, *c)
    # 冰崖台地：南坡緩、北坡（朝極）陡
    cx, cz = SCARP; u, v = x - cx, z - cz
    v = v + 9 * perlin(u / 38, z / 200 + 2) + 3 * perlin(u / 11, z / 60)
    env = sst(150, 85, np.abs(u) + 14 * perlin(z / 40, u / 90))
    south = sst(-95, -5, v); north = 1 - sst(15, 33, v)
    h += env * south * north * 27
    # 古河道與三角洲
    d, t = chan_dist(x, z); w = 15 + 7 * t
    h -= 5.5 * sst(w + 9, w - 7, d) * (1 - .55 * sst(.8, 1, t)); h += 1.1 * np.exp(-((d - w - 10) / 6) ** 2)
    fx, fz = x + 165, z + 95; fr = np.hypot(fx, fz); fa = np.arctan2(fz, fx)
    fan = sst(78, 15, fr * (1 + .16 * perlin(fa * 3, 4.2))) * sst(1.9, 1.1, np.abs(np.angle(np.exp(1j * (fa + .95)))))
    layer = 6.5 * fan; h += np.floor(layer / .8) * .8 * .6 + layer * .4
    # 東南沙丘（新月形的感覺：迎風緩、背風陡）
    wx, wz = x + 46 * perlin(x / 95 + 3, z / 95), z + 46 * perlin(x / 95, z / 95 + 7)
    dm = sst(120, 230, wx) * sst(-120, -200, wz) * (1 - sst(430, 520, np.hypot(x - 300, z + 300)))
    ph = (x * .8 + z * .6) / 27 + 1.3 * fbm(x / 90, z / 90, 2); f = ph - np.floor(ph)
    h += dm * 2.6 * np.where(f < .72, sst(0, .72, f), 1 - sst(.72, 1, f)) * (.6 + .4 * perlin(x / 45, z / 45))
    # 著陸平原
    r = np.hypot(x, z); base = 1 - sst(34, 92, r)
    h = h * (1 - base) + base * (0.35 * fbm(x / 26, z / 26, 4) + .05 * fbm(x / 4, z / 4, 2))
    # 降落衝擊讓地面裂開的淺溝（練習長跳）
    q = z - 24 - 2.2 * np.sin(x / 9) - .8 * perlin(x / 4, 3.3)
    h -= 2.3 * sst(2.3, 1.0, np.abs(q)) * sst(48, 34, np.abs(x - 6))
    return h

@njit(cache=True)
def erode(h, drops, seed):
    np.random.seed(seed); n = h.shape[0]
    for _ in range(drops):
        x, y = np.random.uniform(1, n - 3), np.random.uniform(1, n - 3); dx = dy = 0.0; sp, water, sed = 1.0, 1.0, 0.0
        for _ in range(42):
            i, j = int(x), int(y); u, v = x - i, y - j
            a, b, c, d = h[j, i], h[j, i + 1], h[j + 1, i], h[j + 1, i + 1]
            gx = (b - a) * (1 - v) + (d - c) * v; gy = (c - a) * (1 - u) + (d - b) * u; h0 = a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v
            dx = dx * .35 - gx * .65; dy = dy * .35 - gy * .65; l = (dx * dx + dy * dy) ** .5
            if l < 1e-6: break
            dx /= l; dy /= l; x += dx; y += dy
            if x < 1 or y < 1 or x > n - 3 or y > n - 3: break
            i2, j2 = int(x), int(y); u2, v2 = x - i2, y - j2
            h1 = h[j2, i2] * (1 - u2) * (1 - v2) + h[j2, i2 + 1] * u2 * (1 - v2) + h[j2 + 1, i2] * (1 - u2) * v2 + h[j2 + 1, i2 + 1] * u2 * v2
            dh = h1 - h0; cap = max(-dh, .008) * sp * water * 3.2
            if sed > cap or dh > 0: q = min(sed, dh) if dh > 0 else (sed - cap) * .3; sed -= q
            else: q = -min((cap - sed) * .22, -dh); sed -= q
            h[j, i] += q * (1 - u) * (1 - v); h[j, i + 1] += q * u * (1 - v); h[j + 1, i] += q * (1 - u) * v; h[j + 1, i + 1] += q * u * v
            sp = min((sp * sp + max(-dh, 0) * 3) ** .5, 4.); water *= .975

ax = np.linspace(-S / 2, S / 2, N); X, Z = np.meshgrid(ax, ax)
H = inner(X, Z); H0 = H.copy(); erode(H, 170000, 5)
keep = sst(46, 80, np.hypot(X, Z)); H = H0 * (1 - keep) + (H * .85 + gaussian_filter(H, .8) * .15) * keep
edge = sst(512, 440, np.maximum(np.abs(X), np.abs(Z)))
B = broad(X, Z); 
fax = np.linspace(-FS / 2, FS / 2, FN); FX, FZ = np.meshgrid(fax, fax); F = broad(FX, FZ)
# 邊緣收斂到外圈的線性插值，接縫不會裂
FB = map_coordinates(F, [(Z + FS / 2) / FS * (FN - 1), (X + FS / 2) / FS * (FN - 1)], order=1)
H = H * edge + FB * (1 - edge)
# 外圈在內圈範圍內用內圈平均高度（遠看用）
m = (np.abs(FX) < 505) & (np.abs(FZ) < 505)
F[m] = map_coordinates(gaussian_filter(H, 6), [FZ[m] + S / 2, FX[m] + S / 2], order=1)

lo, hi = min(H.min(), F.min()) - 1, max(H.max(), F.max()) + 1
q = lambda a: np.round((a - lo) / (hi - lo) * 65535).astype("<u2")
ilo, ihi = H.min() - .5, H.max() + .5
hq = np.round((H - ilo) / (ihi - ilo) * 65535).astype(np.int64); hd = (np.diff(np.diff(hq, axis=1, prepend=0), axis=0, prepend=0) & 65535).astype("<u2").tobytes(); (DATA / "height1.bin").write_bytes(hd[0::2] + hd[1::2]); q(F).tofile(DATA / "far.bin")   # 高度：二維差分、高低位元組分開放

# 法線（加 1 m 以下看不到的細節）與環境遮蔽
gz, gx = np.gradient(H); AO = np.clip(1 + (H - gaussian_filter(H, 3)) * .28 + (H - gaussian_filter(H, 14)) * .035, .45, 1)
hm = lambda a: a[:1024, :1024] * .25 + a[1:, :1024] * .25 + a[:1024, 1:] * .25 + a[1:, 1:] * .25
nx, nz = -gx, -gz; l = np.sqrt(nx**2 + nz**2 + 1); nx, nz = nx / l, nz / l
im = np.stack([hm(nx) * .5 + .5, hm(nz) * .5 + .5, hm(AO)], -1)
Image.fromarray((im * 255 + .5).astype(np.uint8)).save(TEX / "terrain_n.webp", quality=92, method=6)
slope = np.sqrt(gx**2 + gz**2); d, t = chan_dist(X, Z)
bed = np.clip(sst(.32, .62, slope + .18 * fbm(X / 14, Z / 14, 3)) + sst(.35, .75, fbm(X / 55 + 7, Z / 55, 4)) * .85 * sst(30, 70, np.hypot(X, Z)), 0, 1)
fr = np.hypot(X + 165, Z + 95); bed = np.maximum(bed, sst(85, 40, fr) * sst(.1, .35, fbm(X / 12, Z / 12, 3) + .35))
WX, WZ = X + 46 * perlin(X / 95 + 3, Z / 95) + 10 * perlin(X / 21, Z / 21), Z + 46 * perlin(X / 95, Z / 95 + 7) + 10 * perlin(X / 21 + 4, Z / 21)
dm = sst(110, 250, WX) * sst(-110, -220, WZ)
sand = np.clip(dm + sst(20, 8, d) * .75 + sst(.25, .6, fbm(X / 42 - 5, Z / 42 + 8, 4)) * .8, 0, 1) * (1 - sst(.4, .6, slope))
u, v = X - SCARP[0], Z - SCARP[1]; v = v + 9 * perlin(u / 38, Z / 200 + 2) + 3 * perlin(u / 11, Z / 60)
face = sst(12, 17, v) * (1 - sst(29, 34, v)) * sst(112, 80, np.abs(u))
ice = face * sst(.7, 1.1, slope) * sst(-.35, .1, fbm(X / 16, Z / 7, 3) + .15)
bed *= 1 - .8 * sand; 
macro = np.clip(.5 + .33 * fbm(X / 120 + 2, Z / 120, 5), 0, 1)
im = np.stack([bed, sand, ice], -1); Image.fromarray((np.clip(hm(im.transpose(2, 0, 1)[0])[..., None] if 0 else np.stack([hm(im[..., k]) for k in range(3)], -1), 0, 1) * 255).astype(np.uint8)).save(TEX / "terrain_s.webp", quality=90, method=6)
# 小地圖：陰影＋地質色
sh = np.clip(.62 + (nx * -.6 + nz * .5) * 1.4, .12, 1.2)[..., None]
c = np.array([.60, .33, .19]) * (1 - bed[..., None]) + np.array([.66, .47, .33]) * bed[..., None]; c = c * (1 - .45 * sand[..., None]); c = c * (1 - ice[..., None]) + np.array([.75, .85, .92]) * ice[..., None]
Image.fromarray((np.clip(c * sh, 0, 1)[::-1] * 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save(TEX / "map.webp", quality=82, method=6)

# 岩石：冪次大小分布，集中在坑緣噴出物、坡腳與露頭
hs = lambda x, z: map_coordinates(H, [np.atleast_1d(z) + 512, np.atleast_1d(x) + 512], order=1)
K = 60000; rx, rz = rng.uniform(-490, 490, (2, K)); dens = np.full(K, .055) + .22 * sst(.1, .7, fbm(rx / 60 + 50, rz / 60, 4))
for cx, cz, r, dp in CRATERS[:10]: e = np.hypot(rx - cx, rz - cz) / r; dens += .8 * np.exp(-((e - 1.25) / .35) ** 2) + .15 * (e < .8)
dens += .7 * map_coordinates(face + 0 * H, [rz + 512, rx + 512], order=1) * 0 + .7 * sst(28, 36, rz - SCARP[1]) * sst(56, 44, rz - SCARP[1]) * (np.abs(rx - SCARP[0]) < 110)
dens *= 1 - .92 * map_coordinates(sand, [rz + 512, rx + 512], order=1); ok = rng.uniform(size=K) < dens
rx, rz = rx[ok], rz[ok]; size = np.minimum(.13 * (1 + rng.pareto(1.55, rx.size)), 4.2); r0 = np.hypot(rx, rz)
def far_from(p, r): return np.hypot(rx - p[0], rz - p[1]) > r + size
ok = ~((r0 < 40) & (size > .3)) & ~((r0 < 16) & (size > .16)) & far_from(PROBE, 7) & ~((np.abs(rz - 24) < 5) & (np.abs(rx - 6) < 42))
CH, _ = chan_dist(rx, rz); ok &= ~((CH < 13) & (size > .7))
rx, rz, size = rx[ok], rz[ok], size[ok]; o = np.argsort(-size)[:9000]; rx, rz, size = rx[o], rz[o], size[o]
rocks = np.stack([rx, rz, size, rng.integers(0, 6, rx.size), rng.uniform(0, 6.283, rx.size), rng.uniform(.62, 1.05, rx.size)], -1).astype("<f4"); rocks.tofile(DATA / "rocks.bin")
def gy(p): return float(hs(p[0], p[1])[0])
meta = dict(n=N, size=S, lo=float(ilo), hi=float(ihi), fn=FN, fsize=FS, flo=float(lo), fhi=float(hi), rocks=int(rx.size), scarp=SCARP, probe=PROBE)
(DATA / "terrain.json").write_text(json.dumps(meta))
print(meta, "big rocks", int((size > .45).sum()), "maxslope", slope.max(), "base h", H[512, 512], "probe", gy(PROBE), "trench", gy((6, 26)))
sun = np.clip(nx * -.55 + nz * .35 + .55 / l * 1.2, 0, 1)
Image.fromarray((np.clip(c * sun[..., None] * 1.6, 0, 1)[::-1] * 255).astype(np.uint8)).save(ROOT / "art/raw/preview.png")
