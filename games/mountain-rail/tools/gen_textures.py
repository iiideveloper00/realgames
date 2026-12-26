"""程序化 PBR 貼圖。 python tools/gen_textures.py [名稱...]  → public/tex/*.webp（_n 為法線）"""
import sys, numpy as np, cv2
from pathlib import Path
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
OUT = Path(__file__).resolve().parent.parent / "public/tex"; OUT.mkdir(parents=True, exist_ok=True)
N = 1024
R = np.random.default_rng(7)
Y, X = np.mgrid[0:N, 0:N].astype(np.float32) / N

def fbm(beta=1.8, sx=1.0, sy=1.0, lo=1, hi=400, seed=0):
    r = np.random.default_rng(seed + 100)
    f = np.fft.fft2(r.standard_normal((N, N)))
    fy = np.fft.fftfreq(N)[:, None] * N * sy; fx = np.fft.fftfreq(N)[None] * N * sx
    k = np.hypot(fx, fy); k0 = np.hypot(np.fft.fftfreq(N)[:, None] * N, np.fft.fftfreq(N)[None] * N)
    a = np.where((k >= lo) & (k <= hi) & (k0 > 0), 1 / np.maximum(k, .5) ** (beta / 2 + .5), 0)
    v = np.fft.ifft2(f * a).real; v = (v - v.mean()) / v.std()
    return v.astype(np.float32)
def u(v): return np.clip(v * .25 + .5, 0, 1)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t): t = t[..., None] if np.ndim(t) == 2 else t; return a * (1 - t) + b * t
def col(*c): return np.array(c, np.float32) / 255
def warp(img, dx, dy): return cv2.remap(img, ((X + dx) % 1 * N).astype(np.float32), ((Y + dy) % 1 * N).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
def wblur(h, s): return gaussian_filter(h, s, mode="wrap")
def voro(n, sx=1., sy=1., seed=0, jitter=None):
    r = np.random.default_rng(seed); p = r.random((n, 2)) if jitter is None else jitter
    P = np.concatenate([p + [i, j] for i in (-1, 0, 1) for j in (-1, 0, 1)]) * [sx, sy]
    d, i = cKDTree(P).query(np.stack([X.ravel() * sx, Y.ravel() * sy], 1), k=2, workers=8)
    return d[:, 0].reshape(N, N).astype(np.float32), d[:, 1].reshape(N, N).astype(np.float32), (i[:, 0] % n).reshape(N, N)
def save(name, c, h, strength, size=1024, q=82, nq=86, ao=1.0):
    """c 0..1 sRGB；h 高度（像素單位）"""
    cav = h - wblur(h, 6); cav2 = h - wblur(h, 20); s = max(h.std(), 1e-3)
    sh = np.clip(1 + ao * (.16 * cav / s + .10 * cav2 / s), .35, 1.35)
    c = np.clip(c * sh[..., None], 0, 1)
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * .5 * strength; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * .5 * strength
    n = np.stack([-gx, gy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    def w(p, im, q): cv2.imwrite(str(OUT / p), cv2.resize((np.clip(im, 0, 1) * 255).astype(np.uint8)[..., ::-1], (size, size), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, q])
    w(name + ".webp", c, q); cv2.imwrite(str(OUT / (name + "_n.webp")), cv2.resize((np.clip(n * .5 + .5, 0, 1) * 255).astype(np.uint8)[..., ::-1], (512, 512), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, nq])
    print(name, "mean", c.mean((0, 1)).round(3))

def strokes(c, h, n, L, W, cols, bend=.5, taper=True, ang=None, dh=.15, seed=1, mask=None, seg=5, shade=(.55, 1.15)):
    r = np.random.default_rng(seed)
    for i in range(n):
        x, y = r.random(2) * N
        if mask is not None and r.random() > mask[int(y), int(x)]: continue
        a = r.random() * 6.283 if ang is None else ang + r.normal() * .5
        l = L * r.uniform(.5, 1.25); w = W * r.uniform(.7, 1.3); b = r.normal() * bend / seg
        k = cols[r.integers(len(cols))] * r.uniform(.8, 1.2) + r.normal(0, .012, 3)
        pts = [(x, y)]; aa = a
        for s in range(seg): aa += b; pts.append((pts[-1][0] + np.cos(aa) * l / seg, pts[-1][1] + np.sin(aa) * l / seg))
        pts = np.array(pts); d = np.gradient(pts, axis=0); d /= np.linalg.norm(d, axis=1)[:, None] + 1e-6; nrm = np.stack([-d[:, 1], d[:, 0]], 1)
        t = np.linspace(0, 1, seg + 1); ww = (w * (np.sin(np.pi * np.clip(t * .85 + .12, 0, 1)) if taper else np.ones_like(t)) / 2)[:, None]
        A, B = pts + nrm * ww, pts - nrm * ww; z = h[int(y), int(x)]
        ox = [0] + ([N] if pts[:, 0].min() < 0 else []) + ([-N] if pts[:, 0].max() >= N else [])
        oy = [0] + ([N] if pts[:, 1].min() < 0 else []) + ([-N] if pts[:, 1].max() >= N else [])
        for s in range(seg):
            f = shade[0] + (shade[1] - shade[0]) * (s + .5) / seg
            q1 = np.array([A[s], A[s + 1], pts[s + 1], pts[s]]); q2 = np.array([B[s], B[s + 1], pts[s + 1], pts[s]])
            for a0 in ox:
                for b0 in oy:
                    o = np.array([a0, b0])
                    for q, g in ((q1, .88), (q2, 1.08)):
                        qi = ((q + o) * 16).round().astype(np.int32)
                        cv2.fillConvexPoly(c, qi, (np.clip(k * f * g, 0, 1)).tolist(), cv2.LINE_AA, 4)
                        cv2.fillConvexPoly(h, qi, float(z + dh * (1 + 2 * s / seg)), cv2.LINE_8, 4)

def forest():
    m = u(fbm(2.2, seed=1)); f = u(fbm(1.2, lo=8, seed=2))
    c = mix(col(38, 28, 20), col(70, 52, 36), f).astype(np.float32); h = (fbm(1.8, seed=3) * 1.6).astype(np.float32)
    strokes(c, h, 9000, 34, 2.6, [col(104, 72, 42), col(130, 92, 56), col(86, 58, 36), col(74, 62, 44)], .8, seed=4, dh=.5, shade=(.7, 1.05))
    strokes(c, h, 260, 60, 22, [col(96, 66, 40), col(120, 82, 44), col(80, 60, 42), col(110, 96, 52)], .5, seed=5, dh=1.4)
    strokes(c, h, 60, 170, 6, [col(66, 52, 40), col(92, 76, 60)], .5, taper=False, seed=6, dh=2, shade=(.9, 1))
    moss = ss(.5, .68, m + (f - .5) * .5); fine = u(fbm(.6, lo=60, hi=500, seed=8))
    c = mix(c, mix(col(40, 54, 20), col(96, 116, 44), fine), moss * .92).astype(np.float32); h += (moss * (3 + fine * 3)).astype(np.float32)
    strokes(c, h, 3500, 26, 2.4, [col(110, 76, 44), col(134, 98, 60)], .8, seed=9, dh=.5, shade=(.7, 1.05))
    strokes(c, h, 420, 46, 9, [col(66, 92, 36), col(86, 112, 44)], .6, seed=10, dh=1.4)
    save("forest", c, h, .55)
def grassy(name, cols, n, L, W, seed):
    f = u(fbm(1.6, seed=seed)); c = mix(col(30, 28, 16), col(56, 56, 26), f).astype(np.float32); h = (fbm(1.6, seed=seed + 1) * 1.5).astype(np.float32)
    for k in range(3): strokes(c, h, n // 3, L * (1 - .1 * k), W, [x * (.62 + .2 * k) for x in cols], 1.1, seed=seed + 2 + k, dh=1.2)
    c = c * (0.85 + .3 * u(fbm(2.4, seed=seed + 9)))[..., None]
    save(name, c, h, .4)
def grass(): grassy("grass", [col(92, 118, 48), col(74, 102, 40), col(116, 136, 62), col(132, 128, 72), col(66, 90, 42)], 15000, 62, 6, 20)
def alpine(): grassy("alpine", [col(128, 126, 62), col(150, 140, 80), col(104, 112, 52), col(172, 156, 98), col(92, 104, 48)], 21000, 46, 3.6, 40)
def rock():
    w = fbm(2.4, seed=60) * .035; w2 = fbm(2.0, seed=61) * .03
    lay = warp(fbm(1.7, sx=.35, sy=1.7, lo=1, seed=62), w, w2); d1, d2, i = voro(46, 1, 2.1, 63); d1, d2, i = [warp(v.astype(np.float32), w * 1.2, w2 * 1.2) for v in (d1, d2, i)]
    crack = ss(.0, .035, d2 - d1); tone = np.random.default_rng(3).random(60)[np.clip(i.round().astype(int), 0, 59)]
    e1, e2, _ = voro(420, 1, 2.4, 64); e1, e2 = warp(e1, w, w2), warp(e2, w, w2); chip = ss(0, .012, e2 - e1); fine = fbm(1.1, lo=10, hi=500, seed=65)
    h = lay * 5 + tone * 10 + crack * 7 + chip * 2.2 + fine * .9
    c = mix(col(84, 80, 74), col(150, 142, 128), np.clip(u(lay) * .5 + tone * .35 + u(fine) * .25, 0, 1)); c = mix(c, col(134, 108, 80), ss(.55, .8, u(fbm(2.2, seed=66))) * .5)
    c = c * (.45 + .55 * crack)[..., None] * (.8 + .2 * chip)[..., None]
    c = mix(c, col(74, 84, 42), ss(.62, .82, u(fbm(1.9, seed=67)) + (1 - crack) * .2) * .75); c = mix(c, col(176, 178, 160), ss(.72, .8, u(fbm(1.3, lo=6, seed=68))) * .4)
    save("rock", c, h, .42)
def ballast():
    r = np.random.default_rng(80); g = 30; p = (np.stack(np.meshgrid(np.arange(g), np.arange(g)), -1).reshape(-1, 2) + r.random((g * g, 2)) * .9) / g
    w = fbm(1.4, lo=8, seed=81) * .0035; d1, d2, i = voro(g * g, jitter=p); d1, d2 = warp(d1, w, w), warp(d2, w, w); i = cv2.remap(i.astype(np.float32), ((X + w) % 1 * N).astype(np.float32), ((Y + w) % 1 * N).astype(np.float32), cv2.INTER_NEAREST, borderMode=cv2.BORDER_WRAP).astype(int)
    e = ss(0, .011, d2 - d1); th, sl, k = r.random(g * g) * 6.28, r.random(g * g), r.random(g * g); dx = (X - p[i, 0] + .5) % 1 - .5; dy = (Y - p[i, 1] + .5) % 1 - .5
    fac = np.abs(np.cos(th[i]) * dx + np.sin(th[i]) * dy); h = e * 9 + sl[i] * 9 + (np.cos(th[i]) * dx + np.sin(th[i]) * dy) * 260 * sl[i] - fac * 160 + fbm(1.0, lo=20, seed=82) * .5
    base = mix(col(104, 100, 94), col(158, 150, 138), k[i]); base = mix(base, col(136, 106, 80), (r.random(g * g)[i] > .72) * .7); c = base * (.3 + .7 * e)[..., None] * (.88 + .16 * u(fbm(1, lo=20, seed=83)))[..., None]
    c = mix(c, col(92, 66, 46), ss(.5, .85, u(fbm(2, seed=84))) * .45); save("ballast", c.astype(np.float32), h.astype(np.float32), .3)
def bark():
    w = fbm(3.2, sx=1, sy=1, lo=1, hi=9, seed=100) * .012; a = warp(fbm(1.5, sx=.55, sy=6, lo=6, seed=101), w, w * 0); b = warp(fbm(1.0, sx=.6, sy=9, lo=30, hi=700, seed=102), w, w * 0)
    d1, d2, i = voro(150, 7, 1, 103); d1, d2 = warp(d1, w * 1.4, w), warp(d2, w * 1.4, w); fur = ss(0, .16, d2 - d1)
    h = a * 3.4 + b * 1.1 + fur * 12; t = np.clip(u(a) * .6 + u(b) * .4, 0, 1)
    c = mix(col(74, 50, 38), col(158, 122, 98), t) * (.32 + .68 * fur)[..., None]; c = mix(c, col(150, 140, 128), ss(.5, .8, u(fbm(2, seed=104))) * .4)
    c = mix(c, col(84, 96, 44) * (.7 + .5 * t[..., None]), ss(.7, .9, u(fbm(1.9, seed=105)) + .1 * u(b)) * .55); save("bark", c, h, .42)
def wood():
    k = 8; px = X * k; i = px.astype(int); fx = px - i; r = np.random.default_rng(120); o = r.random((k, 3)); grain = fbm(1.2, sx=.5, sy=14, lo=20, hi=900, seed=121)
    big = fbm(1.6, sx=1, sy=7, lo=4, seed=122); big = np.take_along_axis(big, ((np.arange(N)[:, None] + (o[i, 0] * N).astype(int)) % N), 0)
    ring = np.sin((big * 1.3 + fx * 2.2) * 6); gap = ss(0, .035, fx) * ss(0, .035, 1 - fx); h = ring * .9 + grain * .9 + gap * 9 + o[i, 1] * 3
    c = mix(col(98, 72, 50), col(168, 134, 98), np.clip(.5 + ring * .13 + grain * .1 + (o[i, 2] - .5) * .5, 0, 1)); c = mix(c, col(146, 140, 130), ss(.45, .85, u(fbm(2, sy=2, seed=123))) * .5) * (.25 + .75 * gap)[..., None]
    for _ in range(9):
        kx, ky = (r.integers(k) + r.uniform(.3, .7)) / k, r.random(); d = np.hypot((X - kx) * 1.8, (Y - ky + .5) % 1 - .5); c = mix(c, col(58, 38, 26), ss(.011, .004, d) * .85)
    save("wood", c, h, .5)
def stone():
    r = np.random.default_rng(140); rows = 8; w = fbm(1.8, seed=141) * .004; XX, YY = (X + w) % 1, (Y + fbm(1.8, seed=142) * .004) % 1; j = np.minimum((YY * rows).astype(int), rows - 1); fy = YY * rows - j
    ed = np.zeros((N, N), np.float32); idn = np.zeros((N, N), int)
    for q in range(rows):
        cu = np.sort((np.arange(5) + r.uniform(-.22, .22, 5) + (q % 2) * .5) / 5 % 1); m = j == q; x = XX[m]; s = np.searchsorted(cu, x) % 5; a = cu[s - 1]; b = cu[s]; L = (x - a) % 1; Rr = (b - x) % 1
        ed[m] = np.minimum(np.minimum(L, Rr) * rows, np.minimum(fy[m], 1 - fy[m])); idn[m] = q * 5 + s
    e = ss(.01, .075, ed + fbm(1.2, lo=10, seed=143) * .012); tone = r.random(40)[idn]; rough = fbm(1.5, lo=6, seed=144)
    h = e * 14 + rough * 2.4 + tone * 4; c = mix(col(112, 110, 104), col(172, 166, 154), np.clip(tone * .6 + u(rough) * .4, 0, 1)); c = mix(col(92, 87, 78), c, e)
    c = mix(c, col(46, 46, 42), ss(.52, .8, u(fbm(1.7, sx=2, sy=.5, seed=145))) * .55); c = mix(c, col(78, 90, 44), ss(.6, .8, u(fbm(1.8, seed=146)) + (1 - e) * .16) * .75); save("stone", c, h, .4)
def roof():
    n = 8; fx = X * n % 1; j = (Y * n).astype(int); fy = Y * n % 1; t = np.random.default_rng(160).random((n, n))[j, (X * n).astype(int)]
    prof = np.where(fx < .68, -np.cos((fx / .68) * np.pi * 2) * .5 - .2, .75 * np.sin((fx - .68) / .32 * np.pi)); h = prof * 9 + fy * 13 + t * 1.5 + fbm(1.2, lo=12, seed=161) * .5
    c = mix(col(58, 60, 64), col(104, 106, 108), np.clip(t * .6 + u(fbm(1.4, lo=6, seed=162)) * .4, 0, 1)) * (.45 + .55 * ss(0, .12, fy))[..., None]; c = mix(c, col(118, 116, 92), ss(.66, .82, u(fbm(1.5, seed=163))) * .5); save("roof", c, h, .42, size=512)
def metal():
    """R=髒污 G=刮痕 B=鐵鏽遮罩；法線＝手工鈑金微凹凸"""
    d = u(fbm(1.8, seed=180)); s = u(fbm(1.0, sx=1, sy=12, lo=40, hi=900, seed=181)); rs = ss(.6, .82, u(fbm(1.5, lo=3, seed=182)) + .1 * u(fbm(.8, lo=40, seed=183))); c = np.stack([d, s, rs], -1)
    h = fbm(2.6, hi=30, seed=184) * 2.6 + fbm(.9, lo=60, seed=185) * .22 + rs * 1.0; save("metal", c, h, .4, size=512, ao=0)
def noise():
    c = np.stack([u(fbm(2, seed=200)), u(fbm(1.6, lo=3, seed=201)), u(fbm(1.0, lo=16, seed=202))], -1); cv2.imwrite(str(OUT / "noise.webp"), cv2.resize((c * 255).astype(np.uint8)[..., ::-1], (512, 512), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 92]); print("noise")
def smoke():
    """六向光近似：R 右光 G 左光 B 上光 A 密度，2x2 四種煙團"""
    S = 160; g = np.linspace(-1, 1, S); z, y, x = np.meshgrid(g, g, g, indexing="ij"); sheet = np.zeros((512, 512, 4), np.float32)
    for q in range(4):
        r = np.random.default_rng(300 + q); f = np.fft.rfftn(r.standard_normal((S, S, S))); k = np.sqrt(np.fft.fftfreq(S)[:, None, None] ** 2 + np.fft.fftfreq(S)[None, :, None] ** 2 + np.fft.rfftfreq(S)[None, None] ** 2) * S
        n = np.fft.irfftn(f * np.where(k > 1.2, 1 / np.maximum(k, 1) ** 2.35, 0), s=(S,) * 3); n /= n.std(); b = np.full_like(x, 9)
        for _ in range(13):
            p = r.normal(0, .2, 3); b = np.minimum(b, np.sqrt((x - p[0]) ** 2 + (y - p[1]) ** 2 + (z - p[2]) ** 2) - r.uniform(.3, .46))
        rr = np.sqrt(x * x + y * y + z * z); den = np.clip(-b * 4 + n * .42 - .1, 0, 1) * np.clip((0.96 - rr) * 6, 0, 1); dz = 2 / S; kk = 7.
        T = np.exp(-np.cumsum(den, 0) * dz * kk); w = np.concatenate([np.ones((1, S, S)), T[:-1]]) - T; al = 1 - T[-1]
        def lit(axis, flip): d = np.flip(den, axis) if flip else den; s = np.cumsum(d, axis); s = np.flip(s, axis) if flip else s; return (w * np.exp(-s * dz * kk * .55)).sum(0) / np.maximum(al, 1e-3)
        im = np.stack([lit(2, True), lit(2, False), lit(1, False), al], -1); im = cv2.resize(im.astype(np.float32), (256, 256), interpolation=cv2.INTER_CUBIC); sheet[(q // 2) * 256:(q // 2 + 1) * 256, (q % 2) * 256:(q % 2 + 1) * 256] = im
    c, a = sheet[..., :3], sheet[..., 3:]; m = a[..., 0] > .02; bl = c.copy(); w = m.astype(np.float32); bl = cv2.GaussianBlur(c * w[..., None], (0, 0), 14) / (cv2.GaussianBlur(w, (0, 0), 14)[..., None] + 1e-3); c = np.where(m[..., None], c, bl)
    cv2.imwrite(str(OUT / "smoke.webp"), (np.clip(np.concatenate([c[..., ::-1], a], -1), 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88]); print("smoke")
if __name__ == "__main__":
    from concurrent.futures import ProcessPoolExecutor
    names = sys.argv[1:] or "forest grass alpine rock ballast bark wood stone roof metal noise smoke".split()
    with ProcessPoolExecutor(6) as ex:
        for f in [ex.submit(globals()[n]) for n in names]: f.result()
