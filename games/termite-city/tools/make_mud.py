"""泥土類貼圖：先算真的高度圖（一粒一粒的泥球、抹平的內壁、紅土地、菌圃皺摺），再由高度得顏色與法線。全部左右上下可接。
python tools/make_mud.py → assets_src/tex/{mud,wall,ground,comb}(_n).webp 與 public/tex/s 小圖"""
import sys
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
R = Path(__file__).resolve().parent.parent; SRC = R / "assets_src/tex"; SM = R / "public/tex/s"; SM.mkdir(parents=True, exist_ok=True)
S = 1024; yy, xx = np.mgrid[0:S, 0:S].astype(np.float32); rng = np.random.default_rng(5)
G = lambda s, r=None: (lambda n: n / n.std())(nd.gaussian_filter((r or rng).standard_normal((S, S)).astype(np.float32), s, mode="wrap"))
fbm = lambda s, n=5: sum(G(s / 2 ** i) * .55 ** i for i in range(n))
def pellets(n, warp=2., wob=.18, size=.62):
    """一顆一顆真的球冠（大小、高低不一，互相擠壓取最高的）：回傳高度 0–1、每顆的隨機值兩組、離邊緣多遠"""
    m = int(n ** .5); gx, gy = np.meshgrid(np.arange(m), np.arange(m)); p = np.stack([gx + (gy % 2) * .5 + rng.normal(0, .22, (m, m)), gy + rng.normal(0, .22, (m, m))], -1).reshape(-1, 2) / m % 1 * S; n = len(p)
    X = (xx + G(5) * warp + G(16) * warp * 1.6) % S; Y = (yy + G(5) * warp + G(16) * warp * 1.6) % S; d, i = cKDTree(p, boxsize=S).query(np.dstack([X, Y]).reshape(-1, 2) % S, k=4, workers=4); L = S / n ** .5
    r = (size * L * (1 + rng.normal(0, .15, n))).astype(np.float32); z = (rng.normal(0, wob, n)).astype(np.float32); h = np.sqrt(np.clip(1 - (d / r[i]) ** 2, 0, 1)) + z[i] - (d > r[i]) * .6
    k = h.argmax(1)[:, None]; H = np.take_along_axis(h, k, 1).reshape(S, S).astype(np.float32); s2 = np.sort(h, 1); j = np.take_along_axis(i, k, 1).reshape(S, S); a, b = rng.standard_normal(n).astype(np.float32), rng.random(n).astype(np.float32); return np.clip(H, -.3, 1.4), a[j], b[j], np.clip((s2[:, -1] - s2[:, -2]).reshape(S, S), 0, 1).astype(np.float32)
def ramp(t, stops):
    t = np.clip(t, 0, 1)[..., None]; k = np.linspace(0, 1, len(stops)); out = np.zeros(t.shape[:2] + (3,), np.float32)
    for c in range(3): out[..., c] = np.interp(t[..., 0], k, [s[c] / 255 for s in stops])
    return out
def ao(h, st):   # 凹處變暗：和附近平均高度相比
    return np.clip(1 + sum((h - nd.gaussian_filter(h, s, mode="wrap")) * w for s, w in ((3, st), (9, st * .7), (24, st * .4))), .35, 1.25)
def save(n, col, h, st):
    lin = np.clip(col, 0, 1); im = Image.fromarray((lin * 255 + .5).astype(np.uint8)); im.save(SRC / f"{n}.webp", quality=93); im.resize((256, 256), Image.LANCZOS).save(SM / f"{n}.webp", quality=82)
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * st; dy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * st; N = np.dstack([-dx, -dy, np.ones_like(h)]); N /= np.linalg.norm(N, axis=-1, keepdims=True)
    im = Image.fromarray(((N * .5 + .5) * 255 + .5).astype(np.uint8)); im.resize((512, 512), Image.LANCZOS).save(SRC / f"{n}_n.webp", quality=95); im.resize((256, 256), Image.LANCZOS).save(SM / f"{n}_n.webp", quality=86)
    print(n, lin.mean((0, 1)).round(2), "法線傾斜", round(float((1 - N[..., 2]).mean()), 3))
fine = lambda a: G(.7) * a + G(1.6) * a
def mud():
    h1, r1, u1, e1 = pellets(1300); h2, r2, u2, _ = pellets(5200, 1.2); big = fbm(150, 4); gap = np.clip(.45 - h1, 0, .6); h = h1 + gap * (h2 * .7) + big * .12 + fine(.025) + fbm(10, 4) * .05
    t = .44 + r1 * .085 + big * .07 + G(4) * .03 + (h1 - .6) * .16 + fine(.035); c = ramp(t, [(66, 36, 23), (112, 66, 43), (150, 95, 63), (182, 126, 88), (210, 164, 124)])
    c *= (1 + (u1 - .5)[..., None] * np.array([.08, .02, -.06])) * ao(h, .42)[..., None]; q = G(.8); c[q > 3.1] = c[q > 3.1] * .5 + np.array([.40, .37, .33]); save("mud", c, h, 5.2)
def wall():   # 抹平的內壁：泥球被壓扁、抹開，留下淺淺的鼓包、顎刮的短痕、細裂
    h1, r1, u1, e1 = pellets(900, 4, .3, .8); h1 = nd.gaussian_filter(h1, 2.2, mode="wrap"); big = fbm(170, 5); lay = np.sin((yy / S * 2 * np.pi * 5) + G(90) * 1.5 + big * .7) * .5; m = nd.gaussian_filter((rng.random((S, S)) > .9994).astype(np.float32), (1.6, 7), mode="wrap")
    s = G(40); crack = np.clip(1 - np.abs(G(44) + G(6) * .05) * 60, 0, 1) * np.clip(s * .9 - .7, 0, 1); keep = np.clip(.55 + G(60) * .4, .12, 1); h = big * .18 + lay * .08 + h1 * .42 * keep + fbm(22, 5) * .09 + fine(.022) - m / m.max() * .22 - crack * .3
    t = .52 + big * .08 + lay * .045 + r1 * .022 * keep + G(5) * .025 + fine(.03); c = ramp(t, [(84, 50, 32), (126, 80, 53), (162, 110, 75), (190, 141, 101), (214, 176, 137)]); c *= (1 - crack[..., None] * .4) * ao(h, .75)[..., None]
    q = G(.9); c[q > 3.3] = c[q > 3.3] * .4 + np.array([.5, .46, .40]); save("wall", c, h, 6)
def ground():
    big = fbm(140, 5); h1, r1, u1, e1 = pellets(12000, 1); h0, r0, u0, e0 = pellets(300, 5, .1, .38); k0 = (u0 > .62) * np.clip(h0 * 3, 0, 1); h = big * .22 + h1 * .12 + k0 * h0 * .9 + fine(.03) + fbm(12, 4) * .06
    t = .45 + big * .08 + r1 * .05 + k0 * r0 * .06 + fine(.04); c = ramp(t, [(80, 44, 28), (124, 72, 46), (158, 98, 64), (186, 130, 90), (212, 168, 128)]); q = G(1.1); w = q > 3.0; c[w] = np.array([.72, .66, .58]) * (.8 + .3 * rng.random(int(w.sum()))[:, None]); c *= ao(h, .5)[..., None]
    for _ in range(46):   # 碎草桿
        x, y, a, L, b = rng.random() * S, rng.random() * S, rng.random() * 6.28, rng.uniform(14, 60), rng.uniform(1.4, 3.2); dx = (xx - x + S / 2) % S - S / 2; dy = (yy - y + S / 2) % S - S / 2; u = dx * np.cos(a) + dy * np.sin(a); v = -dx * np.sin(a) + dy * np.cos(a) + (u / L) ** 2 * 3; k = np.clip((L - np.abs(u)) / 2, 0, 1) * np.clip(b - np.abs(v) + .6, 0, 1); c = c * (1 - k[..., None]) + np.array([.80, .68, .44]) * (.7 + .3 * rng.random()) * (1 - .25 * np.abs(v / b))[..., None].clip(.5) * k[..., None]; h = h * (1 - k) + (h + .35) * k
    save("ground", c, h, 6)
def comb():   # 菌圃：核桃般的皺摺＋一粒粒嚼過的草屑＋白色菌絲絨與小白球
    f = G(26) + G(11) * .22; ridge = nd.gaussian_filter(np.clip(1 - np.abs(f) * 1.25, 0, 1), 2, mode="wrap"); h1, r1, u1, e1 = pellets(7200, 1.5, .25); big = fbm(120, 4); h = ridge * 1.6 + h1 * .26 + big * .12 + fine(.02)
    bloom = np.clip(ridge * 1.1 - .28 + G(16) * .22 + G(3) * .10, 0, 1); c = ramp(.45 + r1 * .10 + big * .06 + ridge * .1, [(88, 66, 48), (128, 100, 74), (160, 132, 100), (188, 164, 130)]); c = c * (1 - bloom[..., None] * .72) + np.array([.93, .92, .87]) * bloom[..., None] * .72
    n = 230; p = rng.random((n, 2)) * S; rad = rng.uniform(7, 15, n); d, i = cKDTree(p, boxsize=S).query(np.dstack([xx, yy]).reshape(-1, 2) % S); d = d.reshape(S, S).astype(np.float32) / rad[i].reshape(S, S); k = np.clip((1 - d) * 5, 0, 1); dome = np.sqrt(np.clip(1 - d * d, 0, 1)); h = h * (1 - k) + (h * .3 + 1.2 + dome * 1.3) * k; c = c * ao(h, .28)[..., None]; c = c * (1 - k[..., None]) + np.array([.97, .965, .93]) * (.72 + .28 * dome)[..., None] * k[..., None]; save("comb", c, h, 3.4)
for n in sys.argv[1:] or ["mud", "wall", "ground", "comb"]: globals()[n]()
