"""離線烘地形：雜訊 + 河谷 + 海崖 + 水力侵蝕 -> public/data/height.bin.gz（uint16 差分）與 art/terrain_preview.png
座標：+x 東（內陸）、+z 南；海在西邊（-x）。世界 8192 m，2048 格，每格 4 m。"""
import gzip, sys
from pathlib import Path
import numpy as np
from numba import njit, prange
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
N, SIZE = 2048, 8192.0
rng = np.random.default_rng(11)
ax = (np.arange(N) + .5) / N * SIZE - SIZE / 2
X, Z = np.meshgrid(ax, ax)          # 列 = z、欄 = x


def value_noise(scale, seed, ox=0.0, oz=0.0, xx=None, zz=None):
    """平滑梯度雜訊，scale 為波長（公尺）"""
    r = np.random.default_rng(seed)
    G = 256
    ang = r.random((G, G)) * np.pi * 2
    gx, gz = np.cos(ang), np.sin(ang)
    xx = X if xx is None else xx
    zz = Z if zz is None else zz
    u, v = (xx + ox) / scale + 1000, (zz + oz) / scale + 1000
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    fu, fv = u - i, v - j
    su, sv = fu**3 * (fu * (fu * 6 - 15) + 10), fv**3 * (fv * (fv * 6 - 15) + 10)
    def d(a, b):
        ii, jj = (i + a) % G, (j + b) % G
        return gx[jj, ii] * (fu - a) + gz[jj, ii] * (fv - b)
    return ((d(0, 0) * (1 - su) + d(1, 0) * su) * (1 - sv) + (d(0, 1) * (1 - su) + d(1, 1) * su) * sv) * 1.5


def fbm(scale, octv, seed, gain=.5, **k):
    a, s, o = 1.0, scale, 0
    t = 0
    for n in range(octv):
        o = o + a * value_noise(s, seed + n * 7, **k)
        t += a
        a *= gain
        s /= 2.03
    return o / t


def ridged(scale, octv, seed, **k):
    a, s, o, t, w = 1.0, scale, 0, 0, 1.0
    for n in range(octv):
        r = (1 - np.abs(value_noise(s, seed + n * 13, **k))) ** 2
        o = o + a * r * w
        w = np.clip(r * 1.6, 0, 1)
        t += a
        a *= .5
        s /= 2.05
    return o / t


def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


# ---- 大形 ----
wx = X + 260 * fbm(1500, 3, 1)
wz = Z + 260 * fbm(1500, 3, 2)
coast = -1500 + 330 * np.sin(Z / 1050 + .6) + 300 * fbm(980, 3, 3) + 150 * fbm(330, 4, 5)          # 海岸線 x
inland = X - coast                                                          # >0 在陸地
# 河：從東邊山區蜿蜒到海，出海口 z≈+520
river_z = 520 + 330 * np.sin((X + 1500) / 900) + 150 * np.sin((X + 300) / 410 + 1.0) + (X + 1500) * -.10
river_z = river_z + 120 * fbm(420, 3, 7) + 26 * fbm(130, 2, 8)
river_d = np.abs(Z - river_z) * (1 + .45 * fbm(300, 3, 9)) / np.sqrt(1 + (330 / 900 * np.cos((X + 1500) / 900) + 150 / 410 * np.cos((X + 300) / 410 + 1.0) - .10) ** 2)

plateau = 150 + 55 * fbm(1300, 4, 21) + ss(0, 2600, inland) * 40
hills = 210 * ridged(1500, 6, 31, xx=wx, zz=wz) * ss(300, 2400, inland)
mount_mask = ss(1900, 4600, inland + 700 * fbm(2200, 3, 41))
mount = mount_mask * (120 + 760 * ridged(2300, 7, 51, xx=wx, zz=wz) ** 1.35)
land = plateau + hills + mount

# 河谷：寬谷 + 內側較陡
bed = np.clip((X + 1500) / 5600, 0, 1) ** 1.25 * 175 - 3.0
vw = 230 + 170 * ss(-1500, 500, X) + 110 * fbm(700, 3, 61)
t = np.clip((river_d - 24) / vw, 0, 3)
shape = 1 - np.exp(-(t ** 1.7) * 1.35)
land = bed + (land - bed) * shape
land = np.where(river_d < 24, np.minimum(land, bed - 1.8 * (1 - (river_d / 24) ** 2)), land)

# 海崖：依崖頂高度，讓岸邊在短距離內掉到海平面；岩層造成階狀
cl = inland + 46 * fbm(210, 5, 71) + 13 * ridged(70, 3, 72)
mouth = ss(420, 130, river_d)                                              # 出海口是緩灘
steep = 34 + 330 * mouth + 46 * ss(-.05, .45, fbm(1700, 2, 73))
prof = np.clip(cl / steep, 0, 1)
prof = prof ** .72
strata = prof + .032 * np.sin(prof * 22 + 4 * fbm(500, 2, 74)) * (1 - mouth) * (prof > 0) * (prof < 1)
sea_floor = -4 - np.clip(-cl, 0, 900) * .045 - 9 * ss(0, 260, -cl)
h = np.where(cl > 0, -4 + (land + 4) * np.clip(strata, 0, 1), sea_floor)

# 海蝕柱
stacks = [(-2150, -430, 27, 96), (-2085, -545, 18, 62), (-2240, -360, 15, 44), (-2010, 1190, 30, 84), (-2095, 1265, 17, 50),
          (-1960, -1560, 34, 110), (-2055, -1650, 20, 58), (-2380, 420, 24, 40), (-1890, 2300, 32, 92), (-2000, 2380, 18, 55)]
for (sx, sz, r, top) in stacks:
    d = np.hypot(X - sx, Z - sz) + 9 * value_noise(26, 81) + 4 * value_noise(10, 82)
    c = ss(r * 1.45, r * .72, d)
    h = np.maximum(h, -14 + (top + 14 + 6 * value_noise(20, 83)) * c)

h += 5.5 * fbm(120, 4, 91) * ss(20, 160, inland) * np.clip(shape, .05, 1)
h = h.astype(np.float64)
print("base", h.min(), h.max())


# ---- 水力侵蝕（水滴法，於 1024 格上） ----
@njit(cache=True)
def erode(h, px, pz, steps=70):
    n = h.shape[0]
    R = 3
    bw = np.zeros((2 * R + 1, 2 * R + 1))
    s = 0.0
    for a in range(-R, R + 1):
        for b in range(-R, R + 1):
            w = max(0.0, R - (a * a + b * b) ** .5)
            bw[a + R, b + R] = w
            s += w
    bw /= s
    for k in range(px.size):
        x, z = px[k], pz[k]
        dx = dz = 0.0
        speed, water, sed = 1.0, 1.0, 0.0
        for _ in range(steps):
            i, j = int(x), int(z)
            if i < R + 1 or j < R + 1 or i >= n - R - 2 or j >= n - R - 2:
                break
            u, v = x - i, z - j
            a, b, c, d = h[j, i], h[j, i + 1], h[j + 1, i], h[j + 1, i + 1]
            gx = (b - a) * (1 - v) + (d - c) * v
            gz = (c - a) * (1 - u) + (d - b) * u
            H = a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v
            dx = dx * .08 - gx * .92
            dz = dz * .08 - gz * .92
            L = (dx * dx + dz * dz) ** .5
            if L < 1e-9 or H < 0:
                break
            dx /= L
            dz /= L
            x += dx
            z += dz
            i2, j2 = int(x), int(z)
            if i2 < 1 or j2 < 1 or i2 >= n - 2 or j2 >= n - 2:
                break
            u2, v2 = x - i2, z - j2
            H2 = h[j2, i2] * (1 - u2) * (1 - v2) + h[j2, i2 + 1] * u2 * (1 - v2) + h[j2 + 1, i2] * (1 - u2) * v2 + h[j2 + 1, i2 + 1] * u2 * v2
            dh = H2 - H
            cap = max(-dh, .08) * speed * water * 1.1
            if sed > cap or dh > 0:
                dep = min(dh, sed) if dh > 0 else (sed - cap) * .25
                sed -= dep
                h[j, i] += dep * (1 - u) * (1 - v)
                h[j, i + 1] += dep * u * (1 - v)
                h[j + 1, i] += dep * (1 - u) * v
                h[j + 1, i + 1] += dep * u * v
            else:
                er = min((cap - sed) * .28, -dh)
                for a2 in range(-R, R + 1):
                    for b2 in range(-R, R + 1):
                        h[j + a2, i + b2] -= er * bw[a2 + R, b2 + R]
                sed += er
            speed = min(max(speed * speed - dh * .5, 0.0) ** .5, 5.0)
            water *= .985
    return h


half = h.reshape(1024, 2, 1024, 2).mean((1, 3))
before = half.copy()
M = 420_000
half = erode(half, rng.random(M) * 1010 + 6, rng.random(M) * 1010 + 6)
delta = gaussian_filter(half - before, .6)
yy, xx = np.meshgrid((np.arange(N) - .5) / 2, (np.arange(N) - .5) / 2, indexing="ij")
h = h + map_coordinates(delta, [yy, xx], order=1, mode="nearest") * ss(5, 60, inland)
# 陡處加上岩石碎裂，讓崖面與山壁不是光滑布幕
gz, gx = np.gradient(h, 4.0)
slope = np.hypot(gx, gz)
rock = ss(.75, 1.7, gaussian_filter(slope, 1.0))
h += rock * (9 * fbm(58, 4, 101) + 5.5 * (ridged(26, 2, 103) - .5))
# 重新確保河道
h = np.where(river_d < 26, np.minimum(h, bed - 1.8 * (1 - (river_d / 26) ** 2) + .2), h)
rim = ss(26, 60, river_d)
h = np.where((river_d >= 26) & (river_d < 60), np.minimum(h, bed + .4 + rim * 5 + 200 * rim ** 3), h)

# 巢穴平台：出海口北岸海崖上找一個崖面，挖出面海岩架
row = int((-120 + SIZE / 2) / 4)
col = int(np.argmax(h[row] > 92))
nx, nz = ax[col], ax[row]
ny = 92.0
d = np.hypot((X - nx) * .8, Z - nz)
ledge = ss(17, 9, d)
h = h * (1 - ledge) + ny * ledge
print("NEST", nx, ny, nz)
np.save(ROOT / "art/river_z.npy", np.stack([ax, river_z[np.clip(((river_z[N//2]+SIZE/2)/4).astype(int),0,N-1), np.arange(N)], np.clip((ax + 1500) / 5600, 0, 1) ** 1.25 * 175 - 3.0]))

print("final", h.min(), h.max())
q = np.clip(np.round((h + 60) / .025), 0, 65535).astype(np.uint16)      # 2.5 cm 解析
q = (q // 4) * 4                                                           # 10 cm，壓縮率較好
qq = (q // 4).astype(np.int32)
# 二維預測差分後 zigzag，分高低位元組
p = qq.copy()
p[:, 1:] -= qq[:, :-1]
p[1:, 1:] -= qq[:-1, 1:] - qq[:-1, :-1]
p[1:, 0] -= qq[:-1, 0]
zz = np.where(p >= 0, p * 2, -p * 2 - 1).astype(np.uint16)
raw = (zz & 255).astype(np.uint8).tobytes() + (zz >> 8).astype(np.uint8).tobytes()
out = ROOT / "public/data"
out.mkdir(parents=True, exist_ok=True)
(out / "height.bin").write_bytes(gzip.compress(raw, 9))
print("gz MB", (out / "height.bin").stat().st_size / 1e6)

# 預覽
gz, gx = np.gradient(h, 4.0)
nrm = np.dstack([-gx, np.ones_like(h), -gz])
nrm /= np.linalg.norm(nrm, axis=2, keepdims=True)
L = np.array([-.62, .55, -.35])
L = L / np.linalg.norm(L)
sh = np.clip((nrm @ L), 0, 1)
col3 = np.where((h < 0)[..., None], [.16, .3, .4], np.where((nrm[..., 1] < .72)[..., None], [.62, .6, .56], [.36, .43, .24]))
img = np.clip(col3 * (0.35 + 1.1 * sh[..., None]), 0, 1)
(ROOT / "art").mkdir(exist_ok=True)
# 河流中心線：沿 x 每 32 m 取谷底最低點，給水面帶使用
line = []
for i in range(0, N, 8):
    r_ = int(np.argmin(river_d[:, i])); line.append([round(float(ax[i])), round(float(ax[r_])), round(float(bed[r_, i]), 2)])
import json
(out / "world.json").write_text(json.dumps({"nest": [float(nx), float(ny), float(nz)], "river": line}))
Image.fromarray((img * 255).astype(np.uint8)).resize((1400, 1400), Image.LANCZOS).save(ROOT / "art/terrain_preview.png")
