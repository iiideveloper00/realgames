"""離線產生「大峽谷」：長途遠征用的第二片地形。格式和 gen_terrain.py 相同，檔名多一個 2。 python tools/gen_canyon.py [preview]
南邊是台地，往北一路下坡進到 90 公尺深的峽谷；中段變寬成盆地（岩塔、凹岸、舊探測器），北段再收窄。"""
import json, sys, numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
SRC = (Path(__file__).parent / "gen_terrain.py").read_text(encoding="utf-8")
exec(SRC[:SRC.index("def crater")]); exec(SRC[SRC.index("@njit"):SRC.index("ax = np.linspace")].replace("cache=True", ""))   # 同一套雜訊和侵蝕
DEEP = 92.0
def c(z): return 78 * np.sin((z + 60) / 158) + 20 * np.sin(z / 61 + 1.3)
def w(z): return 30 + 14 * sst(-420, -250, z) + 46 * np.exp(-((z - 110) / 105) ** 2) + 16 * sst(330, 470, z)
def depth(z): return DEEP * (.62 * np.clip((z + 456) / 390, 0, 1) + .38 * sst(-456, -66, z))   # 一路下坡，最陡約兩成七
CAMP = (float(c(-30.)) - 16, -30.0); RELIC = (float(c(-30.)) - 16, 250.0); START = (float(c(-448.)), -448.0); GATE = (float(c(380.)), 380.0)
TOWERS = [(float(c(92.)) - 44, 92., 15, 64), (float(c(150.)) - 8, 156., 9, 38), (float(c(20.)) + 40, 24., 8, 30)]
PX = [0, .30, .35, .47, .51, .67, .71, 1.0]; PY = [0, .20, .43, .485, .68, .725, .945, 1.0]   # 崩積坡、三層陡崖和之間的平台

def canyon(x, z, fine=True):
    r = np.hypot(x, z); top = 7 * fbm(x / 420 + 4, z / 420 + 9, 4) + 24 * fbm(x / 1500 + 19, z / 1500 + 3, 3) * sst(450, 1500, r); D = depth(z); W = 26 + D * .92
    side = np.sign(x - c(z)); d = np.abs(x - c(z)) - w(z) - 38 * np.exp(-((z - 250) / 34) ** 2) * (side < 0) - 26 * np.exp(-((z + 30) / 30) ** 2) * (side < 0)
    n = 30 * perlin(x / 105 + 3, z / 105 + 8) + 13 * perlin(x / 41, z / 41 + 5) * sst(20, 70, D)
    if fine: n = n + 6 * fbm(x / 17 + 2, z / 17, 3) * sst(20, 70, D) - 9 * (1 - np.abs(perlin(x / 23, z / 23 + 40))) ** 6 * sst(30, 80, D)   # 最後一項是一條一條往下切的沖溝
    t = np.clip((d + n * sst(-12, 30, d + 20)) / W, 0, 1); f = np.interp(t, PX, PY); h = top * (.15 + .85 * f) - D * (1 - f)
    for tx, tz, tr, th in TOWERS:
        q = np.hypot(x - tx, z - tz) + (4 * perlin(x / 13, z / 13 + 3) + 1.6 * perlin(x / 5, z / 5) if fine else 0); u = np.clip(1 - (q - tr) / (th * .62), 0, 1); g = np.interp(u, [0, .45, .62, .72, .86, 1], [0, .16, .52, .58, .94, 1.0]); h = np.maximum(h, h * (1 - sst(0, .2, g)) + (-D + th * g) * sst(0, .2, g))
    ang = np.arctan2(z, x); rr = r * (1 + .13 * perlin(np.cos(ang) * 2.2 + 13, np.sin(ang) * 2.2) + .05 * perlin(np.cos(ang) * 7, np.sin(ang) * 7 + 15)); wall = sst(1900, 2900, rr) * (1 - .55 * sst(3000, 4300, rr))
    west = np.abs(np.arctan2(np.sin(ang - np.pi + .06), np.cos(ang - np.pi + .06))); wall = wall * (1 - .86 * np.exp(-(west / .30) ** 4)); h = h + wall * (310 + 160 * ridged(x / 620 + 7, z / 620, 5) - 120)
    return h, t

def inner2(x, z):
    h, t = canyon(x, z); D = depth(z); fl = sst(.06, 0, t) * sst(20, 60, D)
    h = h + (1.2 * fbm(x / 60 + 3, z / 60, 4) + .20 * fbm(x / 8, z / 8, 3)) * (1 - .55 * fl)
    # 谷底：靠牆的沙丘、橫向的小沙脊、北段的山崩丘
    dm = fl * sst(.0, .5, fbm(x / 70 + 8, z / 70, 2) + .15); ph = (z + 22 * perlin(x / 60, z / 90)) / 19; f = ph - np.floor(ph); h = h + dm * 1.7 * np.where(f < .7, sst(0, .7, f), 1 - sst(.7, 1, f)) * sst(6, 26, np.abs(x - c(z)))
    sl = np.exp(-((z - 300) / 38) ** 2) * sst(-20, 40, x - c(z)) * sst(.30, .06, t); h = h + sl * 7 * np.clip(fbm(x / 19, z / 19 + 60, 3) + .35, 0, 1.4)
    for (px, pz), r0 in ((CAMP, 26), (RELIC, 24), (START, 24)):
        q = np.hypot(x - px, z - pz); k = sst(r0 + 16, r0 - 6, q); i = np.unravel_index(np.argmin(q), q.shape); h = h * (1 - k) + (h[i] + .22 * fbm(x / 9, z / 9, 3)) * k
    q = np.hypot((x - RELIC[0] - 1.6) / 6.5, (z - RELIC[1]) / 4.6); h = h + 1.05 * np.exp(-q ** 2)   # 埋住舊探測器的沙堆
    return h
ROUTE = [(float(c(float(z))) + o, float(z)) for z, o in [(-440, 0), (-385, 0), (-330, 3), (-270, 0), (-210, -3), (-150, 0), (-92, 0), (-44, 0), (6, -8), (58, 14), (112, 26), (166, 34), (214, 14), (262, -6), (324, -10), (380, 0)]]
def road(x, z):
    b = np.full(np.shape(x), 1e9)
    for (ax_, az), (bx, bz) in zip(ROUTE[:-1], ROUTE[1:]): dx, dz = bx - ax_, bz - az; t = np.clip(((x - ax_) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); b = np.minimum(b, np.hypot(x - ax_ - dx * t, z - az - dz * t))
    return b

ax = np.linspace(-S / 2, S / 2, N); X, Z = np.meshgrid(ax, ax); H = inner2(X, Z); H0 = H.copy(); erode(H, 120000, 9)
RD = road(X, Z); keep = sst(4, 20, RD); H = H0 * (1 - keep) + (H * .85 + gaussian_filter(H, .8) * .15) * keep; H = H * (1 - .8 * sst(12, 3, RD)) + gaussian_filter(H, 5) * .8 * sst(12, 3, RD)   # 車道順一點
edge = sst(512, 440, np.maximum(np.abs(X), np.abs(Z))); fax = np.linspace(-FS / 2, FS / 2, FN); FX, FZ = np.meshgrid(fax, fax); F, _ = canyon(FX, FZ, False)
FB = map_coordinates(F, [(Z + FS / 2) / FS * (FN - 1), (X + FS / 2) / FS * (FN - 1)], order=1); H = H * edge + FB * (1 - edge)
m = (np.abs(FX) < 505) & (np.abs(FZ) < 505); F[m] = map_coordinates(gaussian_filter(H, 6), [FZ[m] + S / 2, FX[m] + S / 2], order=1)
lo, hi = F.min() - 1, F.max() + 1; ilo, ihi = H.min() - .5, H.max() + .5
u16 = lambda a, l, h: np.round((a - l) / (h - l) * 65535).astype(np.int64)
def delta(a):   # 二維差分＋高低位元組分開放：同樣的內容，安裝檔裡小三分之一
    d = (np.diff(np.diff(a, axis=1, prepend=0), axis=0, prepend=0) & 65535).astype("<u2").tobytes(); return d[0::2] + d[1::2]
gz, gx = np.gradient(H); AO = np.clip(1 + (H - gaussian_filter(H, 3)) * .20 + (H - gaussian_filter(H, 16)) * .018, .42, 1)
hm = lambda a: a[:1024, :1024] * .25 + a[1:, :1024] * .25 + a[:1024, 1:] * .25 + a[1:, 1:] * .25
nx, nz = -gx, -gz; l = np.sqrt(nx**2 + nz**2 + 1); nx, nz = nx / l, nz / l; slope = np.sqrt(gx**2 + gz**2); _, T = canyon(X, Z)
bed = np.clip(sst(.45, .85, slope + .18 * fbm(X / 14, Z / 14, 3)) + sst(.45, .8, fbm(X / 55 + 7, Z / 55, 4)) * .6, 0, 1)
sand = np.clip(sst(.10, 0, T) * sst(20, 60, depth(Z)) * (.55 + .8 * sst(-.1, .5, fbm(X / 48 - 5, Z / 48 + 8, 4))) + sst(.3, .65, fbm(X / 42 - 5, Z / 42 + 8, 4)) * .7, 0, 1) * (1 - sst(.45, .65, slope)); q = np.hypot((X - RELIC[0] - 1.6) / 9, (Z - RELIC[1]) / 7); sand = np.maximum(sand, np.exp(-q ** 2)); bed *= 1 - .8 * sand
ice = np.zeros_like(bed)
sh = np.clip(.62 + (nx * -.6 + nz * .5) * 1.1, .10, 1.2)[..., None]; col = np.array([.60, .33, .19]) * (1 - bed[..., None]) + np.array([.62, .42, .29]) * bed[..., None]; col = col * (1 - .35 * sand[..., None]) * (1 - .32 * sst(0, -DEEP, H)[..., None])
if len(sys.argv) > 1:
    sun = np.clip(nx * -.55 + nz * .35 + .55 / l * 1.2, .05, 1)[..., None]; im = (np.clip(col * sun * 1.7, 0, 1) * 255).astype(np.uint8); 
    for x, z in ROUTE: im[int(z + 512) - 2:int(z + 512) + 3, int(x + 512) - 2:int(x + 512) + 3] = (255, 255, 255)
    for x, z in (CAMP, RELIC, START): im[int(z + 512) - 4:int(z + 512) + 5, int(x + 512) - 4:int(x + 512) + 5] = (0, 255, 255)
    Image.fromarray(im[::-1]).save(ROOT / "art/raw/canyon.png")
    P_ = np.array(ROUTE); hs = map_coordinates(H, [P_[:, 1] + 512, P_[:, 0] + 512], order=1); print("路線高度", hs.round(1).tolist()); print("路線坡度", [round(float(abs(hs[i + 1] - hs[i]) / np.hypot(*(P_[i + 1] - P_[i]))), 2) for i in range(len(hs) - 1)]); print("範圍", H.min(), H.max(), "最陡", slope.max()); sys.exit()
(DATA / "height2.bin").write_bytes(delta(u16(H, ilo, ihi))); u16(F, lo, hi).astype("<u2").tofile(DATA / "far2.bin"); OUT = ROOT / "art/tex"
Image.fromarray((np.stack([hm(nx) * .5 + .5, hm(nz) * .5 + .5, hm(AO)], -1) * 255 + .5).astype(np.uint8)).save(OUT / "canyon_n.webp", quality=92, method=6)
Image.fromarray((np.clip(np.stack([hm(bed), hm(sand), hm(ice)], -1), 0, 1) * 255).astype(np.uint8)).save(OUT / "canyon_s.webp", quality=90, method=6)
Image.fromarray((np.clip(col * sh, 0, 1)[::-1] * 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save(TEX / "map2.webp", quality=82, method=6)
# 岩石：集中在崩積坡腳和山崩丘，車道上只留小的
rng = np.random.default_rng(77); K = 60000; rx, rz = rng.uniform(-490, 490, (2, K)); at = lambda a: map_coordinates(a, [rz + 512, rx + 512], order=1); tt = at(T); dens = .05 + .75 * np.exp(-((tt - .10) / .07) ** 2) * sst(20, 60, depth(rz)) + .5 * np.exp(-((rz - 300) / 40) ** 2) * (tt < .1); dens *= 1 - .75 * at(sand) * (tt < .04)
ok = rng.uniform(size=K) < dens; rx, rz = rx[ok], rz[ok]; size = np.minimum(.14 * (1 + rng.pareto(1.45, rx.size)), 4.6); rd = road(rx, rz); ff = lambda p, r: np.hypot(rx - p[0], rz - p[1]) > r + size
ok = ~((rd < 5 + size * 1.4) & (size > .30)) & ff(CAMP, 13) & ff(RELIC, 11) & ff(START, 12); rx, rz, size = rx[ok], rz[ok], size[ok]; o = np.argsort(-size)[:8000]; rx, rz, size = rx[o], rz[o], size[o]
np.stack([rx, rz, size, rng.integers(0, 6, rx.size), rng.uniform(0, 6.283, rx.size), rng.uniform(.62, 1.05, rx.size)], -1).astype("<f4").tofile(DATA / "rocks2.bin")
meta = dict(n=N, size=S, lo=float(ilo), hi=float(ihi), fn=FN, fsize=FS, flo=float(lo), fhi=float(hi), rocks=int(rx.size), camp=CAMP, relic=RELIC, start=START, gate=GATE, route=[[round(a, 1), b] for a, b in ROUTE]); (DATA / "canyon.json").write_text(json.dumps(meta)); print(meta)
