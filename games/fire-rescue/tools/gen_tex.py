"""程序化 PBR 貼圖（全部可無縫拼接）。 python tools/gen_tex.py [名稱...]
輸出 art/tex/<名>.webp（反照率）與 <名>_n.webp（RG=法線、B=粗糙度），再用 tools/make_ktx2.mjs 壓成遊戲用的檔。"""
import sys
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, distance_transform_edt, map_coordinates
from scipy.spatial import cKDTree
OUT = Path(__file__).resolve().parent.parent / "art" / "tex"; OUT.mkdir(parents=True, exist_ok=True)
R = np.random.default_rng(42)
def spec(n, beta, lo=0, hi=1e9, ax=1.0, ay=1.0):
    """週期性頻譜雜訊，回傳平均 0、標準差 1"""
    fx = np.fft.fftfreq(n)[None] * n * ay; fy = np.fft.fftfreq(n)[:, None] * n * ax
    f = np.hypot(fx, fy); f[0, 0] = 1; a = f ** (-beta / 2) * ((f >= lo) & (f <= hi)); a[0, 0] = 0
    x = np.fft.ifft2(np.fft.fft2(R.standard_normal((n, n))) * a).real; return (x - x.mean()) / (x.std() + 1e-9)
def worley(n, cnt, k=2):
    p = R.random((cnt, 2)) * n; P = np.concatenate([p + [i * n, j * n] for i in (-1, 0, 1) for j in (-1, 0, 1)])
    y, x = np.mgrid[0:n, 0:n]; d, i = cKDTree(P).query(np.stack([y, x], -1).reshape(-1, 2) + .5, k=k)
    return d.reshape(n, n, k), (i % cnt).reshape(n, n, k)
s01 = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t
def col(h): return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)]) / 255.
def save(name, rgb, h, rough, px=1.0, size=None, q=86):
    n = rgb.shape[0]; dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * px; dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * px
    l = np.sqrt(dx * dx + dy * dy + 1); nm = np.stack([-dx / l * .5 + .5, dy / l * .5 + .5, np.broadcast_to(rough, h.shape)], -1)
    for a, s, qq in ((rgb, "", q), (nm, "_n", 90)):
        im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
        if size and size != n: im = im.resize((size, size), Image.LANCZOS)
        im.save(OUT / f"{name}{s}.webp", quality=qq, method=6)
    print(name, flush=True)
def grid(n, nx, ny, gap, stagger=0.0, warp=None):
    y, x = np.mgrid[0:n, 0:n].astype(float)
    if warp is not None: x = x + warp; y = y + np.roll(warp, 77, 0)
    v = y / n * ny; r = np.floor(v); u = x / n * nx + (r % 2) * stagger; c = np.floor(u); fu, fv = u - c, v - r
    d = np.minimum(np.minimum(fu, 1 - fu) * n / nx, np.minimum(fv, 1 - fv) * n / ny)
    return d, ((r % ny) * nx + (c % nx)).astype(int), fu, fv
def plaster():
    n = 1024; a = spec(n, 2.2); f = spec(n, 1.0, 40, 260); st = s01(spec(n, 2.8, ay=.35), .6, 2.4)
    c = col("d9d2c3")[None, None] * (1 + .025 * a[..., None] + .012 * f[..., None]); c = mix(c, c * col("b9a27c") * 1.15, st[..., None] * .35)
    e, _ = worley(n, 26); crack = np.exp(-((e[..., 1] - e[..., 0] + 5 * spec(n, 1.6, 6)) / 1.3) ** 2) * s01(spec(n, 2.5), .7, 1.4)
    c *= 1 - .4 * crack[..., None]; save("plaster", c, .5 * f + .5 * a - 2 * crack, .82 + .05 * a, .35, 512)
def walltile():
    n = 1024; d, i, u, v = grid(n, 8, 8, 0, warp=.7 * spec(n, 3)); t = s01(d, 2.2, 5); k = R.random(64)[i]
    c = mix(col("8d8777")[None, None] * (1 + .08 * spec(n, 1.5)[..., None]), (col("e6e5dc") * (.95 + .07 * k[..., None])), t[..., None])
    g = s01(spec(n, 2.6, ay=.3), .5, 2.5); c = mix(c, c * col("cbb27a"), g[..., None] * .35)
    save("walltile", c, t * 3 + (R.random(64)[i] - .5) * (u - .5) * 5 + .06 * spec(n, 3), mix(.85, .16 + .3 * g, t), .7, 1024)
def facade_tile():
    n = 1024; d, i, u, v = grid(n, 10, 22, 0, .5, warp=.6 * spec(n, 3)); t = s01(d, 1.5, 4); N = 220; k = R.random(N)[i]; k2 = R.random(N)[(i * 7) % N]
    base = mix(col("b9b2a6"), col("9d968c"), k[..., None]) * (.9 + .2 * k2[..., None])
    st = s01(spec(n, 2.4, ay=.12), .2, 2.3); c = mix(col("6f685d")[None, None] * (1 + .1 * spec(n, 1.2)[..., None]), base * (1 + .05 * spec(n, 1.4)[..., None]), t[..., None]) * (1 - .10 * st[..., None])
    save("facade_tile", c, t * 3 + (k - .5) * (u - .5) * 3 + .15 * spec(n, 1.4), mix(.9, .42 + .25 * st, t), .7, 1024)
def floor_tile():
    n = 1024; d, i, u, v = grid(n, 2, 2, 0); t = s01(d, 1.5, 3.5); a = spec(n, 2.4); w = spec(n, 2.0)
    vein = np.exp(-(np.abs(spec(n, 2.4, 2)) / .06) ** 1.0) * s01(w, -.5, 1.5); k = R.random(4)[i]
    c = mix(col("6c6558")[None, None], (col("c9b99c") * (.96 + .07 * k[..., None])) * (1 + .035 * a[..., None]) - .10 * vein[..., None] * col("a08860"), t[..., None])
    save("floor_tile", c, t * 2, mix(.9, .2 + .07 * s01(w, -1, 2), t), .6, 1024)
def terrazzo():
    n = 1024; e, i = worley(n, 5200); r = R.random(5200); pal = np.stack([col(h) for h in ("e6e1d5", "b9ac95", "6d665c", "8a5b45", "cfc4ae", "9da08f", "3f3d3a")])
    pc = pal[R.integers(0, 7, 5200)][i[..., 0]]; ed = e[..., 1] - e[..., 0]; m = s01(ed, 1.2 + 4 * r[i[..., 0]], 2.4 + 4 * r[i[..., 0]])
    c = mix(col("a59b88")[None, None] * (1 + .04 * spec(n, 1)[..., None]), pc, m[..., None]); d, *_ = grid(n, 1, 1, 0); br = 1 - s01(d, 2.5, 4)
    c = mix(c, np.broadcast_to(col("8d6b32"), c.shape), br[..., None]) * (1 + .04 * spec(n, 2.4)[..., None]); save("terrazzo", c, .1 * m + br * .6, .3 + .1 * s01(spec(n, 2.2), -1, 2), .5, 1024)
def grain(n, seed_scale=1.0):
    w = spec(n, 2.6, ax=1, ay=.16); g = spec(n, 1.2, 8, 400, 1, .03); y, x = np.mgrid[0:n, 0:n] / n
    ring = .5 + .5 * np.sin(2 * np.pi * (x * 9 + .75 * w)); pore = s01(spec(n, .7, 60, 500, 1, .03), 1.2, 2.4); return ring, g, pore, w
def wood_floor():
    n = 1024; ring, g, pore, w = grain(n); y, x = np.mgrid[0:n, 0:n]; P = 6; p = x * P // n; off = np.array([0, .45, .2, .7, .33, .85]) * n
    yy = (y + off[p]) % n; seg = (yy * 1 // n); d = np.minimum(np.minimum(x % (n / P), n / P - x % (n / P)), np.minimum(yy, n - yy)); t = s01(d, .6, 2.6)
    idx = (y + (p * 171)) % n, (x + p * 389) % n; ring, g, pore = ring[idx], g[idx], pore[idx]; k = np.array([.0, .55, .25, .85, .4, .7])[p]
    c = mix(col("a8794a"), col("7d5230"), (.45 * ring + .4 * k)[..., None]) * (1 + .06 * g[..., None]) * (1 - .28 * pore[..., None]); c = c * mix(.35, 1, t)[..., None]
    wear = s01(spec(n, 2.2), .4, 2); save("wood_floor", c, t * 1.6 - pore * .5 + g * .08, mix(.9, .38 + .2 * wear + .1 * pore, t), .6, 1024)
def veneer():
    n = 512; ring, g, pore, w = grain(n); c = mix(col("7b5234"), col("4f321f"), ring[..., None] * .8) * (1 + .07 * g[..., None]) * (1 - .3 * pore[..., None])
    save("veneer", c, -pore * .5 + g * .1, .42 + .12 * pore, .6)
def fabric():
    n = 512; y, x = np.mgrid[0:n, 0:n]; P = 64; a = np.abs(np.sin(np.pi * x * P / n)); b = np.abs(np.sin(np.pi * y * P / n)); ch = ((x * P // n) + (y * P // n)) % 2
    h = np.where(ch, a * (.6 + .4 * b), b * (.6 + .4 * a)); f = spec(n, .4, 30); c = np.ones(3)[None, None] * (.62 + .22 * h[..., None] + .035 * f[..., None]) * (1 + .05 * spec(n, 2.4)[..., None])
    save("fabric", c, h * 1.2 + .1 * f, .92, .8)
def turnout():
    n = 512; y, x = np.mgrid[0:n, 0:n]; P = 96; h = .5 + .5 * np.sin(2 * np.pi * (x + y) * P / n / 2) * np.cos(np.pi * y * P / n); rip = np.maximum(np.exp(-((x % 64 - 32) / 1.8) ** 2), np.exp(-((y % 64 - 32) / 1.8) ** 2))
    dirt = s01(spec(n, 2.4), -.3, 2.2); c = col("9a7b4a") * (.8 + .2 * h[..., None] + .16 * rip[..., None]) * (1 - .5 * dirt[..., None]); save("turnout", c, h * .5 + rip + .3 * spec(n, 2.6), .88, .9)
def concrete():
    n = 1024; a = spec(n, 2.3); f = spec(n, .8, 40); st = s01(spec(n, 2.6), .3, 2); e, _ = worley(n, 9)
    crack = np.exp(-((e[..., 1] - e[..., 0] + 9 * spec(n, 1.8, 4)) / 1.2) ** 2) * s01(spec(n, 2.4), .1, .8); pit = s01(spec(n, .8, 50, 300), 2.4, 3.2)
    c = col("8b8881") * (1 + .07 * a[..., None] + .035 * f[..., None]) * (1 - .3 * st[..., None]); c *= (1 - .55 * crack - .35 * pit)[..., None]
    save("concrete", c, .35 * f + .4 * a - 3 * crack - 2 * pit, .78 - .25 * st + .05 * a, .4, 1024)
def asphalt():
    n = 1024; e, i = worley(n, 26000); k = R.random(26000)[i[..., 0]]; h = s01(e[..., 0], 5, 0); c = col("35363a") * (.55 + .75 * k[..., None] * h[..., None] + .15 * spec(n, 2.2)[..., None])
    w = s01(spec(n, 2.8), .1, 1.3); save("asphalt", c * (1 - .35 * w[..., None]), h * 2.2 * (1 - .85 * w), mix(.8, .08, w), .8, 1024)
def steel():
    n = 1024; y, x = np.mgrid[0:n, 0:n]; ph = (x * 8 / n) % 1; h = s01(np.abs(ph - .5), .16, .34); ru = s01(spec(n, 2.0, ay=.15) + .5 * (1 - h), .9, 2.4); a = spec(n, 2.4, ay=.3)
    c = mix(col("8a9296") * (1 + .05 * a[..., None]), col("6d3f22") * (1 + .15 * spec(n, 1.5)[..., None]), ru[..., None]) * (.86 + .14 * h[..., None]); save("steel", c, h * 26 + ru * spec(n, 1.2) * .3, mix(.42 + .05 * a, .9, ru), .5, 1024)
def cardboard():
    n = 512; y, x = np.mgrid[0:n, 0:n]; f = np.sin(2 * np.pi * x * 48 / n); d, *_ = grid(n, 1, 1, 0); seam = np.exp(-((y - n / 2) / 1.6) ** 2); tape = s01(np.abs(y - n / 2), 34, 30)
    c = col("a9804f") * (1 + .025 * f[..., None] + .05 * spec(n, 2.2)[..., None] + .03 * spec(n, .6, 40)[..., None]); c = mix(c, col("b89762") * 1.02, tape[..., None] * .7) * (1 - .5 * seam[..., None] - .35 * s01(d, 9, 0)[..., None])
    save("cardboard", c, f * .15 - seam + .1 * spec(n, 1.5), mix(.88, .35, tape), .8)
def char():
    n = 1024; e, i = worley(n, 420); g = e[..., 1] - e[..., 0] + 2.5 * spec(n, 1.6, 8); t = s01(g, 1, 13); a = spec(n, 1.4); ash = s01(spec(n, 2.2), .2, 1.8)
    c = mix(col("0b0a0a"), col("2c2825"), (t * (.5 + .25 * a))[..., None]) + ash[..., None] * .13 * (1 - t[..., None] * .5); save("char", c, t * 5 + .5 * a, mix(.95, .62, t), .7, 512)
def quilt():
    n = 512; d, i, u, v = grid(n, 4, 4, 0); h = np.sin(np.pi * u) * np.sin(np.pi * v); y, x = np.mgrid[0:n, 0:n] / n; st = (np.sin(2 * np.pi * x * 16) > .55)
    c = np.where(st[..., None], col("7f95a8"), col("d9dcd8")) * (.9 + .1 * h[..., None]); save("quilt", c, h * 10 + .3 * spec(n, 2) , .9, .7)
def paint():
    """烤漆／塑膠面的細微桔皮與髒污，灰階，由材質著色"""
    n = 512; a = spec(n, 2.2); s = s01(spec(n, 1.0, 20, 300, 1, .1), 2, 3.2); c = np.ones(3) * (.93 + .03 * a[..., None] - .12 * s[..., None]); save("paint", c, .25 * spec(n, 1.8, 10, 90), .5 + .12 * a + .2 * s, .5)
def books():
    n = 1024; im = Image.new("RGB", (n, n), (14, 11, 9)); dr = ImageDraw.Draw(im); pal = ["6b2a22", "22384d", "3e4a33", "8a7a55", "2b2b2e", "7a4a2a", "b9ab8c", "4c2d40", "1f4a4a", "94431f", "c4c0b4", "31456b"]
    for r in range(4):
        y1 = (r + 1) * 256 - 14; x = 6
        while x < n - 22:
            w = int(R.integers(16, 48)); hh = int(R.integers(165, 232)); w = min(w, n - 6 - x); c = (col(pal[R.integers(12)]) * R.uniform(.7, 1.15) * 255).clip(0, 255)
            for q in range(w): sh = .62 + .42 * np.sin(np.pi * (q + .5) / w); dr.line([(x + q, y1 - hh), (x + q, y1)], fill=tuple(int(v) for v in np.minimum(255, c * sh)))
            g = tuple(int(v) for v in (c * .4 + np.array([200, 170, 110]) * .6)); 
            if w > 18:
                dr.rectangle([x + 3, y1 - hh + 18, x + w - 4, y1 - hh + 21], fill=g); dr.rectangle([x + 3, y1 - 30, x + w - 4, y1 - 27], fill=g)
                for q in range(int(R.integers(2, 6))): dr.rectangle([x + w // 2 - 4, y1 - hh + 40 + q * 17, x + w // 2 + 4, y1 - hh + 51 + q * 17], fill=g)
            x += w + (int(R.integers(20, 70)) if R.random() < .06 else 1)
        dr.rectangle([0, y1, n, y1 + 14], fill=(74, 48, 30))
    a = np.asarray(im) / 255.; save("books", a, a.mean(-1) * 2, .62, .6, 512)
def decor():
    n = 1024; H = 512; y, x = np.mgrid[0:H, 0:H] / H; out = np.zeros((n, n, 3))
    ink = np.ones((H, H, 3)) * col("e6dfcc") * (1 + .015 * spec(H, 1.2)[..., None])
    for k in range(6):
        l = .32 + k * .1 + .13 * spec(H, 3.6)[40 + k * 60] * (1 - k * .08); m = s01(y, l[None] , l[None] + .012); fade = np.exp(-(y - l[None]).clip(0) * 6); ink = mix(ink, ink * (.25 + .1 * (5 - k)), (m * fade * .8)[..., None])
    out[:H, :H] = ink
    im = Image.new("RGB", (H, H), (243, 240, 230)); d = ImageDraw.Draw(im); L = lambda p, c, w: [d.line([(a + R.uniform(-2, 2), b + R.uniform(-2, 2)) for a, b in p], fill=c, width=w, joint="curve") for _ in range(3)]
    for q in range(60): L([(40 + q * 7, 400 + R.uniform(-5, 5)), (52 + q * 7, 440)], (80, 150, 70), 4)
    for q in range(46): L([(70 + q * 5, 250), (74 + q * 5, 350)], (205, 40, 35), 5)
    L([(70, 250), (300, 250), (330, 300), (330, 352), (70, 352), (70, 250)], (150, 20, 20), 6); L([(80, 235), (280, 205)], (90, 90, 90), 6)
    for cx in (120, 275): d.ellipse([cx - 28, 330, cx + 28, 386], fill=(40, 40, 45)); d.ellipse([cx - 11, 347, cx + 11, 369], fill=(190, 190, 190))
    for cx, s, c in ((370, 1.2, (40, 80, 170)), (425, 1.05, (220, 120, 160)), (468, .75, (240, 170, 40))):
        d.ellipse([cx - 18 * s, 300 - 60 * s, cx + 18 * s, 300 - 24 * s], outline=(60, 40, 30), width=4); L([(cx, 300 - 24 * s), (cx, 300 + 45 * s)], c, 10); L([(cx - 24, 310), (cx, 292), (cx + 24, 310)], c, 6); L([(cx, 300 + 45 * s), (cx - 14, 395)], c, 7); L([(cx, 300 + 45 * s), (cx + 14, 395)], c, 7)
    d.ellipse([400, 30, 470, 100], fill=(250, 200, 40)); out[:H, H:] = np.asarray(im.filter(ImageFilter.GaussianBlur(.7))) / 255.
    sky = mix(col("27304f"), col("f0914a"), s01(y, 0, .55)[..., None]); sun = np.exp(-(((x - .5) ** 2 + (y - .5) ** 2) / .003)); sky = sky + sun[..., None] * col("ffe0a0")
    sea = mix(col("a8583c"), col("141c30"), s01(y, .55, 1)[..., None]) * (1 + .25 * spec(H, 1.2, 4, 200, .12, 1)[..., None]) + (np.exp(-((x - .5) / .06) ** 2) * (.5 + .5 * spec(H, .8, 8, 200, .1, 1)))[..., None] * .3 * col("ffd090"); out[H:, :H] = np.where((y < .55)[..., None], sky, sea)
    ab = np.ones((H, H, 3)) * col("d8c6a4")
    for cx, cy, r, c in ((.35, .4, .25, "b5562f"), (.62, .55, .3, "2f4a52"), (.55, .25, .14, "d9a441"), (.3, .75, .16, "7a2f28")): ab = mix(ab, np.broadcast_to(col(c), ab.shape), s01(np.hypot(x - cx, y - cy), r, r - .006)[..., None] * .88)
    out[H:, H:] = ab * (1 + .04 * spec(H, 1.2)[..., None]); save("decor", out, spec(n, 1) * .05, .55, .3, 512)
def facade():
    """背景樓房夜景：兩棟並排，RGB 反照率、另存發光圖"""
    W, Hh = 1024, 1024; tile = np.asarray(Image.open(OUT / "facade_tile.webp").resize((256, 256), Image.LANCZOS)) / 255.; a = np.tile(tile, (4, 4, 1)); a[:, 512:] = a[:, 512:].mean(-1, keepdims=True) * np.array([.92, .95, 1.0])
    im = Image.fromarray((a * 200).astype(np.uint8)); em = Image.new("RGB", (W, Hh)); d = ImageDraw.Draw(im); g = ImageDraw.Draw(em)
    for fl in range(4):
        for c in range(6):
            bx = c * 170 + 22 + (6 if c > 2 else 0); by = fl * 256 + 56; w, h = 122, 136; lit = R.random(); warm = [(255, 190, 105), (255, 214, 150), (190, 220, 255)][int(R.integers(3))]
            d.rectangle([bx - 6, by - 6, bx + w + 6, by + h + 6], fill=(58, 56, 53)); d.rectangle([bx, by, bx + w, by + h], fill=(24, 29, 34)); 
            if lit < .3:
                b = R.uniform(.35, .8); 
                for yy in range(h): g.line([(bx, by + yy), (bx + w, by + yy)], fill=tuple(int(v * b * (1 - .45 * yy / h)) for v in warm))
                for q in range(9): xx = bx + int(R.uniform(0, .32) * w) if q % 2 else bx + w - int(R.uniform(0, .3) * w); g.line([(xx, by), (xx, by + h)], fill=tuple(int(v * b * .5) for v in warm), width=5)
            for z in (d, g):
                k = (46, 46, 46) if z is d else (0, 0, 0); z.rectangle([bx + w // 2 - 3, by, bx + w // 2 + 3, by + h], fill=k)
            if (c * 7 + fl * 3) % 5 < 3:
                for z in (d, g):
                    for q in range(0, w + 13, 11): z.line([(bx - 6 + q, by + 20), (bx - 6 + q, by + h + 16)], fill=(92, 92, 90) if z is d else (0, 0, 0), width=2)
                    for q in (20, 62, 104, h + 14): z.line([(bx - 8, by + q), (bx + w + 8, by + q)], fill=(100, 100, 98) if z is d else (0, 0, 0), width=3)
            if (c * 5 + fl) % 4 == 1:
                d.rectangle([bx + 20, by + h + 20, bx + 96, by + h + 60], fill=(150, 150, 144)); d.ellipse([bx + 26, by + h + 23, bx + 60, by + h + 57], fill=(70, 72, 72)); 
                for q in range(5): d.line([(bx + 66, by + h + 27 + q * 6), (bx + 92, by + h + 27 + q * 6)], fill=(110, 110, 106), width=2)
        d.rectangle([0, fl * 256, W, fl * 256 + 12], fill=(84, 80, 73)); d.rectangle([0, fl * 256 + 12, W, fl * 256 + 20], fill=(38, 36, 34))
    d.rectangle([508, 0, 518, Hh], fill=(26, 25, 24))
    x = np.asarray(im) / 255. * (1 - .35 * s01(spec(1024, 2.4, ay=.1), .2, 2.2))[..., None]; Image.fromarray((x.clip(0, 1) * 255).astype(np.uint8)).save(OUT / "facade.webp", quality=84, method=6); em.filter(ImageFilter.GaussianBlur(1.1)).save(OUT / "facade_e.webp", quality=80, method=6); print("facade")
def noise():
    """著色器用雜訊：R 柔和 fbm、G 細 fbm、B worley、A 脊狀"""
    n = 256; f = lambda x: np.clip(x * .2 + .5, 0, 1); e, _ = worley(n, 70); w = np.clip(1 - e[..., 0] / 26, 0, 1); a = np.stack([f(spec(n, 2.4, 2)), f(spec(n, 1.7, 5)), w, 1 - np.clip(np.abs(spec(n, 2.0, 3)) * .8, 0, 1)], -1)
    Image.fromarray((a * 255).astype(np.uint8), "RGBA").save(OUT.parent.parent / "public/tex/noise.png", optimize=True); print("noise")
def signs():
    """招牌、門牌（原創店名）與車身字樣；1024x512，八列。"""
    from PIL import ImageFont
    im = Image.new("RGB", (1024, 512), (20, 20, 22)); d = ImageDraw.Draw(im); F = lambda s: ImageFont.truetype(r"C:/Windows/Fonts/msjhbd.ttc", s)
    def row(k, bg, fg, txt, s, w=1024): d.rectangle([0, k * 64, w, k * 64 + 64], fill=bg); d.text((w / 2, k * 64 + 31), txt, font=F(s), fill=fg, anchor="mm")
    row(0, (18, 70, 48), (240, 240, 235), "老街 27", 40, 256); row(1, (150, 34, 26), (252, 226, 170), "阿 春 麵 店", 46); row(2, (30, 60, 96), (236, 240, 244), "永 和 五 金 行", 44); row(3, (210, 214, 216), (24, 60, 104), "港 東 倉 儲  三 號 倉", 46); row(4, (142, 11, 10), (240, 240, 236), "消 防  1 1 9", 50); row(5, (24, 90, 50), (240, 240, 235), "安 和 社 區", 46); row(6, (240, 170, 20), (20, 20, 20), "禁止進入  火災現場", 46); row(7, (30, 30, 34), (240, 240, 240), "三 樓", 46)
    im.save(OUT / "signs.webp", quality=88, method=6)
def ground():
    """山上的泥土地：碎石、踩實的土、一塊塊青苔與短草"""
    n = 1024; e, i = worley(n, 5200); r = R.random(5200)[i[..., 0]]; st = s01(e[..., 1] - e[..., 0], 1, 3.5) * (r > .55); a = spec(n, 2.3); f = spec(n, .9, 30); m = s01(spec(n, 2.5), .1, 1.2); g = spec(n, .5, 80, 420, .5, 1)
    c = mix(col("5b4a37"), col("463a2d"), s01(a, -1, 1.4)[..., None]) * (1 + .1 * f[..., None]); c = mix(c, np.stack([col("7c776c"), col("625c50"), col("8a8172")])[(r * 97).astype(int) % 3], (st * .85)[..., None]); c = mix(c, col("3c4a22") * (1 + .28 * g[..., None]), (m * (1 - st * .7) * .9)[..., None])
    save("ground", c, st * 2.4 + .35 * f + m * g * .5, .86 - .22 * s01(spec(n, 2.6), .5, 1.6) * (1 - m), .7, 1024)
def plank():
    """深色木板牆：橫向搭接，每片一道陰影"""
    n = 1024; P = 8; ring, g, pore, w = grain(n); ring, g, pore = ring.T, g.T, pore.T; y, x = np.mgrid[0:n, 0:n]; p = y * P // n; fy = (y * P / n) % 1; k = R.random(P)[p]; idx = (y + p * 331) % n, (x + p * 517) % n; ring, g, pore = ring[idx], g[idx], pore[idx]
    c = mix(col("6b4a31"), col("41291b"), (.5 * ring + .45 * k)[..., None]) * (1 + .09 * g[..., None]) * (1 - .3 * pore[..., None]) * (1 - .62 * np.exp(-((fy - 0) / .05) ** 2) - .3 * np.exp(-((1 - fy) / .03) ** 2))[..., None]; wet = s01(spec(n, 2.4, ay=.3), .5, 2); save("plank", c * (1 - .2 * wet[..., None]), fy * 5 - pore * .5 + g * .12, .72 + .1 * pore - .2 * wet, .6, 1024)
def signs3():
    """城外篇的招牌（原創地名）：停車場、民宿、隧道、出口"""
    from PIL import ImageFont
    im = Image.new("RGB", (1024, 256), (20, 20, 22)); d = ImageDraw.Draw(im); F = lambda s: ImageFont.truetype(r"C:/Windows/Fonts/msjhbd.ttc", s)
    def row(k, bg, fg, txt, s, w=1024): d.rectangle([0, k * 64, w, k * 64 + 64], fill=bg); d.text((w / 2, k * 64 + 31), txt, font=F(s), fill=fg, anchor="mm")
    row(0, (22, 74, 128), (244, 246, 248), "P  B1  停 車 場", 48); row(1, (62, 40, 24), (246, 214, 150), "山 霧 民 宿", 48); row(2, (18, 84, 58), (240, 244, 240), "青 嵐 隧 道  1.2 km", 46); row(3, (12, 96, 52), (236, 255, 240), "出 口", 46, 512); d.rectangle([512, 192, 1024, 256], fill=(236, 176, 24)); d.text((768, 223), "充 電", font=F(46), fill=(18, 18, 20), anchor="mm"); im.save(OUT / "signs3.webp", quality=90, method=6); print("signs3")
ALL = [ground, plank, signs3, signs, plaster, walltile, facade_tile, floor_tile, terrazzo, wood_floor, veneer, fabric, turnout, concrete, asphalt, steel, cardboard, char, quilt, paint, books, decor, facade, noise]
for f in ALL:
    if len(sys.argv) < 2 or f.__name__ in sys.argv[1:]: f()
if len(sys.argv) < 2 or "sheet" in sys.argv:
    fs = [p for p in sorted(OUT.glob("*.webp")) if not p.stem.endswith("_n")]; S = Image.new("RGB", (6 * 330, ((len(fs) + 5) // 6) * 330))
    for i, p in enumerate(fs): S.paste(Image.open(p).convert("RGB").resize((320, 320)), (i % 6 * 330, i // 6 * 330))
    (OUT.parent.parent / ".shots").mkdir(exist_ok=True); S.save(OUT.parent.parent / ".shots" / "tex.jpg")
