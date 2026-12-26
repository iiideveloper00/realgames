"""離線烘貼圖（全部程序化，CPU）：
 地表五層 albedo+高度(alpha) / 法線、雲朵（體積光線步進）、雲杉枝、闊葉叢、水面法線。輸出 public/tex/*.webp"""
import sys
from pathlib import Path
import cv2
import numpy as np
from numba import njit, prange
from scipy.ndimage import gaussian_filter
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/tex"; OUT.mkdir(parents=True, exist_ok=True)
N = 1024
u, v = np.meshgrid(np.arange(N) / N, np.arange(N) / N)
R = np.random.default_rng

def pn(freq, seed, uu=None, vv=None, fy=None):
    """可拼接梯度雜訊；freq 整數週期"""
    fy = fy or freq
    uu = u if uu is None else uu; vv = v if vv is None else vv
    a = R(seed).random((fy, freq)) * 2 * np.pi
    x, y = uu * freq, vv * fy
    i, j = np.floor(x).astype(int), np.floor(y).astype(int)
    fx, fz = x - i, y - j
    s = lambda t: t**3 * (t * (t * 6 - 15) + 10)
    def d(p, q):
        g = a[(j + q) % fy, (i + p) % freq]
        return np.cos(g) * (fx - p) + np.sin(g) * (fz - q)
    sx, sy = s(fx), s(fz)
    return ((d(0, 0) * (1 - sx) + d(1, 0) * sx) * (1 - sy) + (d(0, 1) * (1 - sx) + d(1, 1) * sx) * sy) * 1.5
def fbm(freq, o, seed, g=.5, **k):
    t = r = 0; a = 1
    fy = k.pop("fy", None)
    for n in range(o):
        r = r + a * pn(freq * 2**n, seed + n, fy=fy * 2**n if fy else None, **k); t += a; a *= g
    return r / t
def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t):
    return np.asarray(a) * (1 - t[..., None]) + np.asarray(b) * t[..., None]
def voronoi(n, seed, uu=None, vv=None, jitter=.95):
    uu = u if uu is None else uu; vv = v if vv is None else vv
    r = R(seed); ox, oy, idv = r.random((n, n)) * jitter, r.random((n, n)) * jitter, r.random((n, n))
    x, y = uu * n, vv * n; i, j = np.floor(x).astype(int), np.floor(y).astype(int)
    f1 = np.full(x.shape, 9.); f2 = f1.copy(); cid = np.zeros(x.shape)
    for q in range(-1, 2):
        for p in range(-1, 2):
            jj, ii = (j + q) % n, (i + p) % n
            d = np.hypot(i + p + ox[jj, ii] - x, j + q + oy[jj, ii] - y)
            m = d < f1
            f2 = np.where(m, f1, np.minimum(f2, d)); cid = np.where(m, idv[jj, ii], cid); f1 = np.where(m, d, f1)
    return f1, f2, cid
def wrap_draw(fn, pad=64):
    """在外擴畫布上畫，再把邊緣摺回來，保證可拼接"""
    big = fn(N + 2 * pad, pad); return big
def nrm(h, s):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s
    n = np.dstack([-gx, -gy, np.ones_like(h)]); return n / np.linalg.norm(n, axis=2, keepdims=True)
def norm01(h): return (h - h.min()) / (h.max() - h.min())

layers = []
# 0 海崖岩：水平岩層（貼圖的 v 對應世界高度）、垂直節理、裂縫、地衣
w = .035 * fbm(4, 4, 1); y = v + w
bed = np.zeros((N, N)); rr = R(5); edges = np.sort(rr.random(17)); tone = rr.random(18); prot = rr.random(18)
yy = y % 1
idx = np.searchsorted(edges, yy) % 17
ledge = prot[idx]; tint = tone[idx]
de = np.min(np.stack([np.minimum(np.abs(yy - e), 1 - np.abs(yy - e)) for e in edges]), 0)
seam = ss(.0065, 0, de + .004 * fbm(24, 3, 9))
f1, f2, cid = voronoi(7, 3, uu=(u + .02 * fbm(9, 3, 11)) % 1, vv=(v * 1 + idx * .137) % 1)
crack = ss(.045, 0, (f2 - f1) + .05 * fbm(20, 3, 12))
f1b, f2b, cidb = voronoi(22, 4, uu=(u + .02 * fbm(9, 3, 11)) % 1, vv=(v + .02 * fbm(9, 3, 31)) % 1)
crack2 = ss(.06, 0, (f2b - f1b)) * ss(-.05, .3, fbm(5, 3, 13))
fine = fbm(32, 5, 14, .62)
h = .5 * ledge + .22 * cid + .1 * cidb + .3 * fbm(8, 6, 15, .55) + .13 * fine - .42 * seam - .4 * crack - .16 * crack2
c = mix([.52, .49, .44], [.66, .63, .57], tint * .7 + .3 * cid)
c = c * (1 + .34 * fine[..., None] + .16 * fbm(6, 5, 16)[..., None])
streak = ss(.05, .5, fbm(26, 3, 17, fy=3)); c = mix(c, c * np.array([.62, .6, .58]), streak * .55)
lich = ss(.18, .42, fbm(12, 5, 18, .6)) * ss(.0, .3, fbm(3, 2, 19)); c = mix(c, [.62, .52, .27], lich * .5)
moss = ss(.2, .5, fbm(9, 5, 20)) * ledge; c = mix(c, [.3, .33, .19], moss * .45)
dark = np.clip(seam * .8 + crack * .8 + crack2 * .4, 0, 1); c = mix(c, [.17, .16, .15], dark * .8)
layers.append(("rock", c, h, 5.5))

def blades(n, seed, cols, L=(14, 34), base=(.2, .22, .1), width=1):
    P = 64; S = N + 2 * P; r = R(seed)
    img = np.zeros((S, S, 3), np.float32) + np.array(base, np.float32); hh = np.zeros((S, S), np.float32)
    x, y0 = r.random(n) * N, r.random(n) * N; clump = fbm(6, 4, seed + 1)
    a0 = 2.2 * clump[y0.astype(int), x.astype(int)] * 3
    for k in range(n):
        a = a0[k] + r.normal() * .75; l = r.uniform(*L); b = a + r.normal() * .5
        p = np.array([[0, 0], [np.cos(a) * l * .5, np.sin(a) * l * .5], [np.cos(a) * l * .5 + np.cos(b) * l * .5, np.sin(a) * l * .5 + np.sin(b) * l * .5]])
        cc = np.array(cols[int(r.random() ** 1.4 * len(cols))]) * r.uniform(.6, 1.15) * (.62 + .55 * k / n)
        for ox in ((0,) if 40 < x[k] < N - 40 else (-N, 0, N)):
            for oy in ((0,) if 40 < y0[k] < N - 40 else (-N, 0, N)):
                q = p + [x[k] + ox + P, y0[k] + oy + P]
                if q.min() < 0 or q.max() > S: continue
                qi = np.round(q * 16).astype(np.int32).reshape(-1, 1, 2)
                cv2.polylines(img, [qi], False, cc.tolist(), width, cv2.LINE_AA, 4)
                cv2.polylines(hh, [qi], False, float(k / n), width, cv2.LINE_AA, 4)
    return img[P:-P, P:-P].astype(np.float64), hh[P:-P, P:-P].astype(np.float64)
# 1 崖頂草地
c, h = blades(90000, 21, [(.34, .37, .16), (.40, .42, .2), (.29, .33, .14), (.52, .48, .28), (.60, .54, .34)])
patch = ss(.12, .42, fbm(5, 5, 23)); c = mix(c, c * np.array([1.25, 1.06, .85]) + .02, patch * .7)
soil = ss(.36, .52, fbm(7, 5, 24)); c = mix(c, np.array([.34, .28, .2]) * (1 + .4 * fbm(40, 4, 25)[..., None]), soil * .7)
heath = ss(.3, .5, fbm(8, 5, 26)); c = mix(c, np.array([.36, .25, .27]) * (1 + .8 * fbm(64, 3, 27)[..., None]), heath * .6)
layers.append(("grass", c, .55 * h + .45 * fbm(6, 4, 28) - .4 * soil, 3.2))
# 2 森林樹冠（俯視；約 90 m 見方）
P = 80; S = N + 2 * P; r = R(33)
img = np.full((S, S, 3), (.05, .065, .035), np.float32); hh = np.zeros((S, S), np.float32)
pts = r.random((2600, 2)) * N; order = r.permutation(2600)
gy_, gx_ = np.mgrid[-48:49, -48:49]; rad = np.hypot(gx_, gy_); ang = np.arctan2(gy_, gx_)
for n, k in enumerate(order):
    spruce = r.random() < .62; rr_ = r.uniform(13, 24) if spruce else r.uniform(18, 38)
    if spruce:
        nb = r.integers(9, 15); edge = rr_ * (.72 + .28 * np.abs(np.cos(ang * nb / 2 + r.random() * 6)) + .1 * r.normal(size=rad.shape))
        dome = np.clip(1 - rad / edge, 0, 1); tex = .75 + .35 * np.cos(ang * nb + rad * .2) * (rad > 3) + .35 * r.normal(size=rad.shape) * .5
        col = np.array([.115, .16, .085]) * r.uniform(.75, 1.25)
    else:
        lob = sum(np.sin(ang * q + r.random() * 6) / q for q in (3, 5, 8, 13)); edge = rr_ * (.86 + .16 * lob)
        dome = np.sqrt(np.clip(1 - (rad / edge) ** 2, 0, 1)); nn = gaussian_filter(r.normal(size=rad.shape), 1.6) * 4
        tex = .85 + .55 * nn; col = np.array([.22, .27, .1]) * r.uniform(.72, 1.2) * (np.array([1.35, 1.0, .75]) if r.random() < .12 else 1)
    lit = np.clip(.55 + .75 * dome, 0, 1.3) * np.clip(tex, .35, 1.7); al = np.clip((edge - rad) / 2, 0, 1)
    hz = dome * (rr_ / 24) + .25
    for ox in (-N, 0, N):
        for oy in (-N, 0, N):
            cx, cy = int(pts[k, 0]) + ox + P, int(pts[k, 1]) + oy + P
            if 48 <= cx < S - 49 and 48 <= cy < S - 49:
                sl = np.s_[cy - 48:cy + 49, cx - 48:cx + 49]
                m = al * np.clip((hz - hh[sl]) * 8 + .5, 0, 1)
                img[sl] = img[sl] * (1 - m[..., None]) + col * lit[..., None] * m[..., None]; hh[sl] = hh[sl] * (1 - m) + hz * m
c = img[P:-P, P:-P].astype(float); h = hh[P:-P, P:-P].astype(float); c *= (.55 + .6 * np.clip(h, 0, 1))[..., None]
layers.append(("canopy", c, h, 9.0))
# 3 碎石坡
def stones(ns, seed, cols, gap, squash=1):
    H = np.full((N, N), -1.); C = np.zeros((N, N, 3)) + np.array(gap); warp = .012
    for lv, n in enumerate(ns):
        f1, f2, cid = voronoi(n, seed + lv, uu=(u + warp * fbm(n, 3, seed + 40 + lv)) % 1, vv=(v + warp * fbm(n, 3, seed + 50 + lv)) % 1)
        e = f2 - f1; dome = np.clip(e / .5, 0, 1) ** (.45 if squash else .6)
        keep = (cid * 7919 % 1) < (.55 if lv < len(ns) - 1 else .97)
        hh = np.where(keep & (e > .06), dome * (16 / n) ** .5 + .12 * (cid * 331 % 1), -1); m = ss(-.01, .03, hh - H)
        k = (cid * 113 % 1) * (len(cols) - 1); a = np.floor(k).astype(int); cc = np.array(cols)[a] * (.72 + .5 * (cid * 17 % 1))[..., None]
        cc = cc * (1 + .3 * fbm(48, 4, seed + 60 + lv)[..., None]) * (.5 + .55 * dome[..., None])
        C = C * (1 - m[..., None]) + cc * m[..., None]; H = np.maximum(H, hh)
    return C, np.clip(H, 0, 2)
c, h = stones([9, 17, 34, 70], 61, [(.5, .49, .47), (.42, .41, .4), (.58, .55, .5), (.46, .42, .38)], (.2, .18, .15))
gc, gh = blades(26000, 62, [(.36, .37, .17), (.5, .46, .27)], (10, 22), (.24, .24, .12))
g = ss(.12, .34, fbm(6, 5, 63)) * ss(.75, .3, h); c = mix(c, gc, g)
layers.append(("scree", c, h + .3 * g, 5.0))
# 4 礫灘
c, h = stones([22, 40, 78, 130], 71, [(.42, .4, .37), (.52, .48, .42), (.34, .33, .33), (.58, .53, .45), (.45, .38, .32)], (.3, .27, .22), 0)
layers.append(("shingle", c, h, 3.0))

srgb = lambda c: np.clip(c, 0, 1)          # 上面的色值即 sRGB 感知值
sheetA = []; 
for name, c, h, s in layers:
    hn = norm01(gaussian_filter(h, .7, mode="wrap")); n = nrm(hn, s * 4)
    a = np.dstack([srgb(c), .15 + .85 * hn])
    cv2.imwrite(str(OUT / f"{name}.webp"), (a[..., [2, 1, 0, 3]] * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
    nn = cv2.resize(((n * .5 + .5)), (512, 512), interpolation=cv2.INTER_AREA); hs = cv2.resize(hn, (512, 512), interpolation=cv2.INTER_AREA)
    # 法線 xy + 高度 放 RGB
    cv2.imwrite(str(OUT / f"{name}_n.webp"), (np.dstack([hs, nn[..., 1], nn[..., 0]]) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86])
    sheetA.append(np.hstack([a[..., :3], n * .5 + .5]))
    print(name, flush=True)

# 水面法線（可拼接，方向性波譜）
H = np.zeros((512, 512)); uu, vv = u[::2, ::2], v[::2, ::2]; r = R(91)
for k in range(260):
    fr = r.integers(2, 46) ; th = r.normal(0, .85); kx, ky = int(round(fr * np.cos(th))), int(round(fr * np.sin(th)))
    if kx == ky == 0: continue
    H += np.sin(2 * np.pi * (kx * uu + ky * vv) + r.random() * 6.28) / np.hypot(kx, ky) ** 1.25
H = -np.abs(H * .7) ** .85 * .6 + H * .5
n = nrm(H, 6.0); cv2.imwrite(str(OUT / "water_n.webp"), ((n[..., [2, 1, 0]] * .5 + .5) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])

# 雲杉枝（俯視）與闊葉叢：RGBA
def spruce():
    S = 1024; r = R(101); img = np.zeros((S, S, 4), np.float32); img[..., :3] = (.13, .17, .08)
    def twig(x, y, a, L, w):
        n = int(L / 1.5)
        for i in range(n):
            t = i / n; px, py = x + np.cos(a) * L * t, y + np.sin(a) * L * t
            for sd in (-1, 1):
                for _ in range(2):
                    b = a + sd * r.uniform(.5, 1.15); l = w * (1 - .55 * t) * r.uniform(.7, 1.1)
                    c = np.array([.17, .235, .1]) * r.uniform(.55, 1.35) + np.array([.05, .06, .0]) * t
                    q = np.round(np.array([[px, py], [px + np.cos(b) * l, py + np.sin(b) * l]]) * 16).astype(np.int32)
                    cv2.line(img, tuple(map(int, q[0])), tuple(map(int, q[1])), (*c.tolist(), 1.), 2, cv2.LINE_AA, 4)
        q = np.round(np.array([[x, y], [x + np.cos(a) * L, y + np.sin(a) * L]]) * 16).astype(np.int32)
        cv2.line(img, tuple(map(int, q[0])), tuple(map(int, q[1])), (.24, .17, .1, 1.), max(1, int(w / 9)), cv2.LINE_AA, 4)
    for i in range(24):
        t = i / 24; y = S - 40 - t * (S - 130); sd = 1 if i % 2 else -1
        L = (1 - t) ** .75 * 440 * r.uniform(.8, 1.05) + 36; a = -np.pi / 2 + sd * r.uniform(.85, 1.15)
        x0 = S / 2
        for j in range(int(L / 62)):
            s = (j + 1) / (L / 62 + 1); px, py = x0 + np.cos(a) * L * s, y + np.sin(a) * L * s
            for s2 in (-1, 1): twig(px, py, a + s2 * r.uniform(.5, .8), L * .3 * (1 - .6 * s) + 18, 20)
        twig(x0, y, a, L, 22)
    twig(S / 2, S - 20, -np.pi / 2, S - 80, 26); return img
def leaves():
    S = 1024; r = R(111); img = np.zeros((S, S, 4), np.float32); img[..., :3] = (.17, .22, .08)
    for _ in range(26):
        a = r.random() * 6.28; p = [S / 2, S / 2]
        for _ in range(6):
            q = [p[0] + np.cos(a) * 68, p[1] + np.sin(a) * 68]; a += r.normal() * .4
            cv2.line(img, tuple(int(k) for k in p), tuple(int(k) for k in q), (.23, .18, .12, 1.), 3, cv2.LINE_AA); p = q
    for k in range(2300):
        a = r.random() * 6.28; lob = .78 + .2 * np.sin(a * 5 + 1) + .1 * np.sin(a * 9); d = 440 * lob * r.random() ** .6
        x, y = S / 2 + np.cos(a) * d, S / 2 + np.sin(a) * d; b = r.random() * 6.28; l = r.uniform(17, 30); w_ = l * .36; tt = np.linspace(0, 1, 9)
        sil = np.sin(np.pi * tt ** .8) * w_; ca, sa = np.cos(b), np.sin(b)
        pts = np.concatenate([np.stack([tt * l, sil], 1), np.stack([tt * l, -sil], 1)[::-1]]) @ np.array([[ca, sa], [-sa, ca]]) + [x, y]
        c = np.array([.27, .345, .12]) * r.uniform(.5, 1.3) * (.6 + .5 * k / 2300)
        cv2.fillPoly(img, [np.round(pts * 16).astype(np.int32)], (*c.tolist(), 1.), cv2.LINE_AA, 4)
        e = np.array([[x, y], [x + ca * l, y + sa * l]]); cv2.line(img, tuple(map(int, e[0] * 16)), tuple(map(int, e[1] * 16)), (*(c * 1.35).tolist(), 1.), 1, cv2.LINE_AA, 4)
    return img
for nm, f in (("spruce", spruce), ("leaves", leaves)):
    im = f(); im = cv2.resize(im, (512, 512), interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(OUT / f"{nm}.webp"), (np.clip(im[..., [2, 1, 0, 3]], 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88]); print(nm, flush=True)
cv2.imwrite(str(ROOT / "art/tex_sheet.png"), (np.vstack([s[::3, ::3] for s in sheetA])[..., ::-1] * 255).astype(np.uint8))
