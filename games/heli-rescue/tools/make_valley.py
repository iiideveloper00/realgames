"""離線烘「青嵐溪谷」：河谷＋峽谷峭壁＋村子＋堰塞湖 → .tmp/land/（高度、法線圖、底色圖、頂點遮罩），再由 make_valley.mjs 減面打包。
區域座標：x 向東、z 向海（下游），水面 y=0。邊長 1500 m。  python tools/make_valley.py [--fast]"""
import json, sys
from pathlib import Path
import numpy as np
from numba import njit, prange
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt
from PIL import Image
OUT = Path(__file__).resolve().parent.parent / '.tmp/land'; OUT.mkdir(parents=True, exist_ok=True)
N, SIZE = 1024, 1500.0; CELL = SIZE / N; FAST = '--fast' in sys.argv
ax = (np.arange(N) + .5) * CELL - SIZE / 2; X, Z = np.meshgrid(ax, ax)      # 列 = z
SUN_AZ, SUN_EL = -0.6, np.radians(36)

def noise(scale, seed, xx=X, zz=Z):
    r = np.random.default_rng(seed); G = 256; ang = r.random((G, G)) * 2 * np.pi; gx, gz = np.cos(ang), np.sin(ang)
    u, v = xx / scale + 1000, zz / scale + 1000; i, j = np.floor(u).astype(int), np.floor(v).astype(int); fu, fv = u - i, v - j
    su, sv = fu**3 * (fu * (fu * 6 - 15) + 10), fv**3 * (fv * (fv * 6 - 15) + 10)
    d = lambda a, b: gx[(j + b) % G, (i + a) % G] * (fu - a) + gz[(j + b) % G, (i + a) % G] * (fv - b)
    return ((d(0, 0) * (1 - su) + d(1, 0) * su) * (1 - sv) + (d(0, 1) * (1 - su) + d(1, 1) * su) * sv) * 1.5
def fbm(scale, n, seed, g=.5, **k):
    o = 0; a = 1; t = 0
    for i in range(n): o = o + a * noise(scale / 2.03**i, seed + 7 * i, **k); t += a; a *= g
    return o / t
def ridged(scale, n, seed, **k):
    o = 0; a = 1; t = 0; w = 1
    for i in range(n): r = (1 - np.abs(noise(scale / 2.05**i, seed + 13 * i, **k)))**2; o = o + a * r * w; w = np.clip(r * 1.6, 0, 1); t += a; a *= .5
    return o / t
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def lerp(a, b, t): return a + (b - a) * t
def knots(z, P): return np.interp(z, [p[0] for p in P], [p[1] for p in P])

# ---- 河道 ----
def river(z): return 62 * np.sin(z / 215 + .7) * ss(740, 420, z) + 24 * np.sin(z / 93 + 2.1) - 10
#             湖頭      壩        峽谷                   橋       村子              出海口
FLOOR = [(-750, 8), (-690, 26), (-600, 74), (-470, 80), (-425, 40), (-360, 27), (-120, 25), (10, 27), (70, 44), (130, 104), (300, 118), (420, 96), (520, 130), (640, 240), (750, 420)]
CLIFF = [(-750, 60), (-600, 46), (-440, 120), (-340, 150), (-100, 138), (30, 104), (90, 44), (160, 16), (330, 12), (430, 60), (560, 74), (640, 30), (750, 10)]
CW = [(-750, 60), (-430, 40), (-100, 34), (30, 34), (130, 60), (400, 50), (560, 40), (750, 60)]
s = X - river(Z); side = np.sign(s)
d = np.abs(s) + 7 * fbm(70, 3, 5) + 15 * fbm(190, 2, 6) * ss(-20, 120, Z)
w = knots(Z, FLOOR); e = np.maximum(0, d - w)                                 # 離谷底邊緣的水平距離
wx, wz = X + 60 * fbm(300, 3, 11), Z + 60 * fbm(300, 3, 12)
mount = ridged(560, 6, 21, xx=wx, zz=wz)
# 谷底：主河槽比較深；村子在 -1.6，左岸有一條高一點的路
ch = ss(34, 14, np.abs(s))
floor = -1.7 + .7 * fbm(60, 3, 31) - 4.2 * ch - 5 * ss(600, 740, Z) - 2.5 * ss(-40, -120, Z)
floor = floor + 1.2 * ss(w * .72, w, d)
cl, cw = knots(Z, CLIFF), knots(Z, CW)
t = np.clip(e / cw, 0, 1); cliff = cl * (t**.85) * (.8 + .5 * (fbm(110, 3, 41) + .25))
# 岩層：峭壁上一條一條水平的岩棚
st = cliff / 17 + 1.1 * fbm(160, 2, 42) + .3 * fbm(35, 2, 43); fr = st - np.floor(st); band = (np.floor(st) + ss(.18, .82, fr)) * 17
cliff = np.where(cliff > 5, lerp(cliff, band, .55 * ss(5, 25, cliff)), cliff)
gor = ss(-60, 80, Z) * ss(430, 330, Z)
slope = e * lerp(.46, .44, gor) * (.55 + .85 * mount) + 80 * ss(60, 420, e) * (mount - .35)
h = floor + cliff + slope
h += 24 * fbm(120, 5, 51) * ss(20, 120, e) + 9 * (ridged(42, 4, 52) - .5) * ss(4, 26, e)
# 山體收在邊界內：四面落到海裡
h = np.where(h > 150, 150 + 210 * np.tanh((h - 150) / 210), h)
m = ss(742, 440, np.abs(X) + 60 * fbm(210, 3, 61)) * ss(-748, -520, Z + 40 * fbm(170, 3, 62))
co = 640 + 46 * fbm(170, 4, 63) + 16 * fbm(40, 3, 64); land = ss(co + 34, co - 14, Z + 60 * ss(260, 520, np.abs(X)))
h = lerp(-14, h, m); h = np.where(h > -3, lerp(-9 + 0 * h, h, land), np.minimum(h, lerp(-9, h, land)))
print('base', h.min().round(1), h.max().round(1))

@njit(cache=True)
def erode(h, px, pz, steps=64):
    n = h.shape[0]
    for k in range(px.size):
        x, z = px[k], pz[k]; dx = dz = 0.0; sp, wa, sed = 1.0, 1.0, 0.0
        for _ in range(steps):
            i, j = int(x), int(z)
            if i < 3 or j < 3 or i >= n - 4 or j >= n - 4: break
            u, v = x - i, z - j; a, b, c, d = h[j, i], h[j, i + 1], h[j + 1, i], h[j + 1, i + 1]
            gx = (b - a) * (1 - v) + (d - c) * v; gz = (c - a) * (1 - u) + (d - b) * u; H = a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v
            dx = dx * .1 - gx * .9; dz = dz * .1 - gz * .9; L = (dx * dx + dz * dz)**.5
            if L < 1e-9 or H < 1: break
            dx /= L; dz /= L; x2, z2 = x + dx, z + dz; i2, j2 = int(x2), int(z2)
            if i2 < 3 or j2 < 3 or i2 >= n - 4 or j2 >= n - 4: break
            u2, v2 = x2 - i2, z2 - j2; H2 = h[j2, i2] * (1 - u2) * (1 - v2) + h[j2, i2 + 1] * u2 * (1 - v2) + h[j2 + 1, i2] * (1 - u2) * v2 + h[j2 + 1, i2 + 1] * u2 * v2
            dh = H2 - H; cap = max(-dh, .05) * sp * wa * 2.6
            if sed > cap or dh > 0:
                q = min(dh, sed) if dh > 0 else (sed - cap) * .25; sed -= q
                h[j, i] += q * (1 - u) * (1 - v); h[j, i + 1] += q * u * (1 - v); h[j + 1, i] += q * (1 - u) * v; h[j + 1, i + 1] += q * u * v
            else:
                q = min((cap - sed) * .16, -dh); sed += q
                for a2 in range(-1, 3):
                    for b2 in range(-1, 3):
                        r = 1.9 - ((a2 - v)**2 + (b2 - u)**2)**.5
                        if r > 0: h[j + a2, i + b2] -= q * r / 9.5
            sp = min(6.0, (max(0.0, sp * sp - dh * 1.2))**.5); wa *= .985; x, z = x2, z2
h0 = h.copy(); r = np.random.default_rng(4); K = 60000 if FAST else 420000; erode(h, r.random(K) * (N - 8) + 4, r.random(K) * (N - 8) + 4)
hold = ss(26, 6, e) * ss(-560, -430, Z); h = lerp(h, h0, .55 * hold); print('eroded', h.min().round(1), h.max().round(1))

# ---- 特別地形 ----
def at(A, x, z): return map_coordinates(A, [[(z + SIZE / 2) / CELL - .5], [(x + SIZE / 2) / CELL - .5]], order=1, mode='nearest')[0]
LEDGE = []
def ledge(z, sd, H, L=8.5, D=9.5, name=''):
    """在峭壁上切出一塊岩棚：前緣離谷中央 D 公尺深的平台，上方的岩壁往後退，旋翼才放得進去"""
    global h
    x = river(np.array(z)) + sd * float(knots(z, FLOOR)); x0 = float(x)
    while at(h, x, z) < H and abs(x - x0) < 160: x += sd * .7
    lip = x - sd * 1.5; a = Z - z; b = (X - lip) * sd                          # b>0 往岩壁裡
    ln = np.abs(a) + 1.6 * fbm(14, 2, 71 + len(LEDGE)); fl = H + .10 * fbm(6, 2, 81) + .02 * b
    inside = ss(L + 2.2, L, ln) * ss(-.9, .2, b) * ss(D + 1.8, D, b); h = lerp(h, fl, inside)
    back = (ln < L + 4) & (b > D) & (b < D + 14); h = np.where(back, np.maximum(h, np.minimum(H + (b - D) * 3.4, H + 34)), h)                       # 後面的岩壁
    out = (ln < L + 7) & (b < -.2) & (b > -26); h = np.where(out, np.minimum(h, H - .4 + (b + .2) * 3.1), h)                            # 前面往下掉，機身才靠得過去
    LEDGE.append(dict(p=[round(float(lip + sd * 1.1), 2), round(H, 2), float(z)], n=[-sd, 0], len=L, deep=D, name=name))
ledge(-20, 1, 46, 13, 10, '鐵杉棚'); ledge(-150, -1, 62, 13, 10, '鷹嘴'); ledge(-265, 1, 84, 12, 9.5, '一線天'); ledge(-335, -1, 54, 13, 10, '瀑布口'); ledge(455, 1, 40, 14, 11, '海望台')
# 堰塞壩：山崩堆成的土石壩，左邊山壁留下一大片崩塌痕
DZ, DH = -432.0, 34.0; dd = np.abs(Z - DZ + 9 * fbm(50, 3, 91)); mound = DH + 5 * fbm(30, 4, 92) + .10 * (X - river(np.array(DZ))) - np.maximum(0, dd - 9) * lerp(.62, .42, (Z > DZ)); mx = ss(150, 90, np.abs(X - river(np.array(DZ)))); h = np.where((dd < 95) & (mx > 0), np.maximum(h, mound * mx + h * (1 - mx)), h)
scar = ss(130, 60, np.hypot((Z - DZ) * 1.25, (X - river(np.array(DZ)) + 175) * .8) + 18 * fbm(60, 3, 95)) * (h > 40)
h = np.where(scar > 0, lerp(h, gaussian_filter(h, 9) - 7, scar * .75), h)
# 橋頭與公路平台
BZ = 40.0; bx = float(river(np.array(BZ)));
for sd in (-1, 1):
    x = bx + sd * 27.0
    while at(h, x, BZ) < 13 and abs(x - bx) < 90: x += sd * .7
    k = ss(13, 6, np.abs(Z - BZ)) * ss(26, 12, np.abs(X - (x + sd * 12))); h = lerp(h, 13.2, k)
BR = [float(bx), 13.2, BZ]
# 村子上方的高地（停機坪、避難所）
CAMP = (float(river(np.array(250.0)) + 178), 250.0); q = np.hypot(X - CAMP[0], Z - CAMP[1]); hc = 24.0; h = lerp(h, hc, ss(46, 25, q))
h = gaussian_filter(h, .55)
np.save(OUT / 'h.npy', h.astype(np.float32))

# ---- 法線、環境遮蔽、陽光遮擋 ----
gz, gx = np.gradient(h, CELL); nn = 1 / np.sqrt(1 + gx * gx + gz * gz); NX, NY, NZ = -gx * nn, nn, -gz * nn; steep = 1 - NY
@njit(parallel=True, cache=True)
def horizon(h, cell, dirs, steps, k):
    n = h.shape[0]; o = np.zeros((n, n))
    for j in prange(n):
        for i in range(n):
            s = 0.0
            for a in range(dirs):
                c, d = np.cos(a / dirs * 6.28318), np.sin(a / dirs * 6.28318); mx = 0.0; t = 1.5
                for _ in range(steps):
                    x, z = int(i + c * t), int(j + d * t)
                    if x < 0 or z < 0 or x >= n or z >= n: break
                    q = (h[z, x] - h[j, i]) / (t * cell)
                    if q > mx: mx = q
                    t *= k
                s += 1 - mx / (1 + mx * mx)**.5
            o[j, i] = s / dirs
    return o
@njit(parallel=True, cache=True)
def sunvis(h, cell, sx, sy, sz):
    n = h.shape[0]; o = np.ones((n, n)); L = (sx * sx + sz * sz)**.5; ux, uz, k = sx / L, sz / L, sy / L
    for j in prange(n):
        for i in range(n):
            v = 1.0; t = 1.2
            while t < 420:
                x, z = i + ux * t, j + uz * t
                if x < 0 or z < 0 or x >= n - 1 or z >= n - 1: break
                a, b = int(x), int(z); u, w = x - a, z - b; H = (h[b, a] * (1 - u) + h[b, a + 1] * u) * (1 - w) + (h[b + 1, a] * (1 - u) + h[b + 1, a + 1] * u) * w; dy = h[j, i] + .6 + t * cell * k - H
                v = min(v, .5 + dy / (t * cell) * 14)
                if v <= 0: v = 0.0; break
                t *= 1.02; t += .6
            o[j, i] = min(1.0, max(0.0, v))
    return o
ao = horizon(h, CELL, 16, 26 if not FAST else 14, 1.22 if not FAST else 1.4); se = (np.sin(SUN_AZ) * np.cos(SUN_EL), np.sin(SUN_EL), np.cos(SUN_AZ) * np.cos(SUN_EL)); vis = gaussian_filter(sunvis(h, CELL, *se), .8)
# ---- 地表分類：森林／岩石／泥 ----
n1, n2 = fbm(90, 4, 101), fbm(16, 3, 102); lap = gaussian_filter(h, 3) - h
rock = ss(.42, .58, steep + .12 * n1 + .06 * n2); rock = np.maximum(rock, ss(8, 2, np.abs(h - 1.0)) * ss(.10, .22, steep) * .8); rock = np.maximum(rock, scar * .55)
for L in LEDGE: rock = np.maximum(rock, ss(20, 11, np.hypot((X - L['p'][0]) * .9, Z - L['p'][2])) * .9)
mud = np.clip(ss(3.6, .6, h + 1.2 * n2) + scar * .8 + ss(100, 70, dd) * mx * .9 * (h < DH + 9), 0, 1)
grass = np.clip(ss(.30, .05, steep) * ss(20, 4, h) * .8 + ss(44, 30, q), 0, 1) * (1 - mud)
forest = np.clip(1 - rock - mud - grass, 0, 1)
col = np.zeros((N, N, 3)); G1, G2, G3 = np.array([.052, .092, .030]), np.array([.105, .135, .045]), np.array([.036, .070, .034])
fc = G1 + (G2 - G1) * ss(-.25, .35, n1)[..., None] * .8 + (G3 - G1) * ss(.0, .4, fbm(260, 3, 103))[..., None] * .7; fc *= (1 + .5 * n2)[..., None]
rc = np.array([.150, .146, .136]) * (1 + .55 * fbm(30, 3, 104) + .25 * np.sin(h / 3.1 + 3 * n1))[..., None] * np.where(noise(48, 105)[..., None] > .1, np.array([1.05, 1, .92]), 1)
mc = np.array([.150, .112, .070]) * (1 + .35 * n2 + .3 * n1)[..., None]; gc = np.array([.105, .150, .050]) * (1 + .4 * n2)[..., None]
sm = rock + mud + grass + forest + 1e-6; col = (rc * rock[..., None] + mc * mud[..., None] + gc * grass[..., None] + fc * forest[..., None]) / sm[..., None]
flow = ss(.4, 2.4, lap) * rock; col *= (1 - .35 * flow)[..., None]
col *= (.30 + .70 * np.clip(ao * 1.12, 0, 1))[..., None]
srgb = lambda c: np.clip(np.clip(c, 0, 1)**(1 / 2.2) * 255 + .5, 0, 255).astype(np.uint8)
C = srgb(col * 2.2)                                                            # 遊戲裡再除回來（低亮度才有層次）
Image.fromarray(np.dstack([C, (vis * 255).astype(np.uint8)])[::-1]).save(OUT / 'valley_c.png')                       # 圖檔第一列＝z 最大（v=0 在下）
Image.fromarray(np.dstack([(NX * 127.5 + 127.5), (NZ * 127.5 + 127.5), np.clip(rock * 255, 0, 255)]).clip(0, 255).astype(np.uint8)[::-1]).save(OUT / 'valley_n.png')
np.save(OUT / 'mask.npy', np.dstack([rock, mud, grass, forest]).astype(np.float32))

# ---- 樹、房子的位置 ----
def grid(A, x, z): return map_coordinates(A, [(np.asarray(z) + SIZE / 2) / CELL - .5, (np.asarray(x) + SIZE / 2) / CELL - .5], order=1, mode='nearest')
r = np.random.default_rng(9); M = 90000; px, pz = r.random(M) * 1300 - 650, r.random(M) * 1330 - 700; hh = grid(h, px, pz); fo = grid(forest, px, pz); st2 = grid(steep, px, pz); dr = np.abs(px - river(pz))
p = fo * (hh > 5) * (st2 < .5) * np.where(dr < 230, 1, .33) * np.where((pz > -460), 1, .55) * ss(.15, .6, grid(ss(-.3, .4, fbm(50, 3, 111)), px, pz)); keep = r.random(M) < p * .115
T = np.c_[px, hh, pz][keep]; print('樹', len(T)); K = r.random(len(T)); kind = np.where(K < .52, 0, np.where(K < .80, 1, 2)); size = .8 + .7 * r.random(len(T))**1.6
# 村子的檳榔與路樹
vz = r.random(400) * 260 + 80; vx = river(vz) + (r.random(400) - .5) * 230; vh = grid(h, vx, vz); ok = (vh > -2.6) & (vh < 9) & (np.abs(vx - river(vz)) > 36); V = np.c_[vx, vh, vz][ok][:90]; T = np.r_[T, V]; kind = np.r_[kind, np.where(r.random(len(V)) < .6, 3, 0)]; size = np.r_[size, .7 + .4 * r.random(len(V))]
json.dump(dict(size=SIZE, ledge=LEDGE, bridge=BR, camp=[CAMP[0], hc, CAMP[1]], dam=[float(river(np.array(DZ))), DH, DZ], river=[[float(z), float(river(np.array(float(z)))), float(knots(z, FLOOR))] for z in range(-740, 741, 20)], trees=[[round(float(a), 1), round(float(b), 1), round(float(c), 1), int(k), round(float(s), 2)] for (a, b, c), k, s in zip(T, kind, size)]), open(OUT / 'meta.json', 'w'))
# ---- 預覽 ----
L = np.clip(NX * se[0] + NY * se[1] + NZ * se[2], 0, 1) * vis; P = np.clip((col * (.35 + 2.0 * L[..., None])) * 2.4, 0, 1)**(1 / 2.2); P[h < 0] = P[h < 0] * .4 + np.array([.42, .36, .27]) * .6
for L2 in LEDGE: i, j = int((L2['p'][0] + 750) / CELL), int((L2['p'][2] + 750) / CELL); P[j - 5:j + 5, i - 5:i + 5] = [1, .3, 0]
Image.fromarray((P * 255).astype(np.uint8)).save(OUT / 'top.png'); print(json.dumps(LEDGE, ensure_ascii=False)); print('橋', BR, '營地', CAMP)
for z in (-560, -335, -150, -20, 40, 200, 300, 455): c = grid(h, river(np.array(float(z))) + np.arange(-200, 201, 20), np.full(21, z)); print(z, ' '.join(f'{v:.0f}' for v in c))
