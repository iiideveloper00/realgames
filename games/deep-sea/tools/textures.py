"""程序化貼圖（numpy，不用顯卡）。 python tools/textures.py [名稱...]  → public/tex/*.webp"""
import sys
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
from scipy.spatial import cKDTree
OUT = Path(__file__).resolve().parent.parent / "public" / "tex"; OUT.mkdir(parents=True, exist_ok=True)
def rng(s): return np.random.default_rng(s)
def spec(h, w, beta, seed, lo=0, hi=1e9, ax=1.0):
    """頻譜雜訊：可無縫、0–1（以百分位正規化）"""
    fy = np.fft.fftfreq(h)[:, None] * h; fx = np.fft.rfftfreq(w)[None] * w
    f = np.hypot(fy * ax, fx); f[0, 0] = 1
    a = f ** (-beta / 2) * (f >= lo) * (f <= hi); a[0, 0] = 0
    r = rng(seed); n = np.fft.irfft2(a * np.exp(2j * np.pi * r.random(a.shape)), s=(h, w))
    p, q = np.percentile(n, [1, 99]); return np.clip((n - p) / (q - p), 0, 1)
def worley(n, k, seed, pts=None):
    p = rng(seed).random((k, 2)) * n if pts is None else pts
    al = np.concatenate([p + [dx * n, dy * n] for dx in (-1, 0, 1) for dy in (-1, 0, 1)])
    g = np.stack(np.meshgrid(np.arange(n), np.arange(n), indexing="ij"), -1).reshape(-1, 2)
    d, i = cKDTree(al).query(g, k=2); return d[:, 0].reshape(n, n), d[:, 1].reshape(n, n), (i[:, 0] % k).reshape(n, n)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def ramp(x, stops):
    xs = [s[0] for s in stops]; c = np.array([s[1] for s in stops], float)
    return np.stack([np.interp(x, xs, c[:, i]) for i in range(3)], -1)
def mix(a, b, t): return a + (b - a) * (t[..., None] if np.ndim(t) == 2 else t)
def save(name, a, size=None, q=86):
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); im = im.resize(size, Image.LANCZOS) if size else im
    im.save(OUT / f"{name}.webp", quality=q, method=6); print(name, im.size, (OUT / f"{name}.webp").stat().st_size // 1024, "KB")
def warp(img, dx, dy):
    n = img.shape[0]; y, x = np.mgrid[0:n, 0:n].astype(float); return nd.map_coordinates(img, [y + dy, x + dx], order=1, mode="grid-wrap")

def sand():
    n = 1024; y, x = np.mgrid[0:n, 0:n] / n; w = spec(n, n, 3.2, 1); w2 = spec(n, n, 3.0, 2)
    ph = (y * 9 + (w - .5) * 1.5 + .06 * np.sin(2 * np.pi * x * 2)) * 2 * np.pi
    rip = (.5 + .5 * np.sin(ph + .5 * np.sin(ph))) * (.45 + .55 * w2)
    fine = spec(n, n, .3, 3); mid = spec(n, n, 1.6, 4)
    h = .5 * rip + .22 * mid + .28 * fine
    c = ramp(h, [(0, (112, 96, 74)), (.45, (172, 154, 124)), (.8, (214, 198, 166)), (1, (236, 224, 198))])
    # 貝殼屑與珊瑚碎粒
    d1, d2, i = worley(n, 2600, 5); r = rng(6).random(2600); sz = 1.2 + 4.2 * r[i] ** 5; m = ss(sz, sz * .55, d1) * (r[i] > .25)
    tone = rng(7).random(2600)[i]; chip = ramp(tone, [(0, (236, 228, 210)), (.5, (188, 150, 128)), (.8, (120, 100, 92)), (1, (240, 214, 190))])
    c = mix(c, chip, m * .8); sh = nd.shift(m, (2, 2), mode="grid-wrap"); c *= (1 - .35 * np.clip(sh - m, 0, 1))[..., None]
    save("sand", c)
def rock_base(n, seed, k):
    a, b, _ = worley(n, k, seed); dx = (spec(n, n, 2.6, seed + 1) - .5) * 90; dy = (spec(n, n, 2.6, seed + 2) - .5) * 90
    crack = warp(b - a, dx, dy); return crack, warp(a, dx, dy)
def reef():
    n = 1024; crack, cell = rock_base(n, 11, 70); big = spec(n, n, 2.6, 12); mid = spec(n, n, 1.7, 13); fine = spec(n, n, .7, 14)
    h = np.clip(.30 + .35 * (mid - .5) + .3 * (big - .4) + .25 * (fine - .5) + .35 * ss(0, 26, crack) - .1, 0, 1)
    c = ramp(h, [(0, (26, 22, 20)), (.3, (78, 66, 54)), (.6, (128, 110, 88)), (1, (190, 174, 146))])
    def patch(seed, lo, col, amt, tex):
        nonlocal c; m = ss(lo, lo + .10, spec(n, n, 2.3, seed) * .8 + .2 * mid); c = mix(c, np.array(col) * (.55 + .8 * tex[..., None]), m * amt)
    patch(20, .60, (150, 74, 98), .85, .5 * h + .5 * fine); patch(21, .64, (104, 66, 116), .8, h); patch(22, .62, (112, 108, 50), .8, fine * .7 + h * .4)
    patch(23, .70, (190, 112, 44), .85, h); patch(24, .72, (62, 104, 92), .7, h)
    d1, _, i = worley(n, 5200, 25); r = rng(26).random(5200)[i]; reg = ss(.55, .7, spec(n, n, 2.4, 27)); dot = ss(4.6, 2.2, d1) * (r > .3) * reg
    c = mix(c, np.array((214, 186, 150)) * (.8 + .4 * r[..., None]), dot * .75); ring = ss(1.7, .6, d1) * reg; c = mix(c, np.array((70, 50, 44.)), ring * .8)
    save("reef", c)
def basalt():
    n = 1024; crack, cell = rock_base(n, 31, 46); crack2, _ = rock_base(n, 35, 300); big = spec(n, n, 2.5, 32); fine = spec(n, n, .8, 33); mid = spec(n, n, 1.8, 36)
    h = np.clip(.12 + .42 * ss(0, 34, crack) + .16 * ss(0, 8, crack2) + .3 * (mid - .4) + .2 * (fine - .5), 0, 1)
    c = ramp(h, [(0, (10, 11, 13)), (.35, (40, 41, 44)), (.7, (72, 71, 71)), (1, (112, 108, 102))])
    dust = ss(.42, .75, big * .7 + .3 * fine) * ss(.3, .7, h); c = mix(c, np.array((132, 122, 102)) * (.75 + .4 * fine[..., None]), dust * .62)
    rust = ss(.66, .86, spec(n, n, 2.2, 37) * .8 + .2 * mid); c = mix(c, ramp(fine * .6 + h * .5, [(0, (52, 24, 12)), (.6, (150, 78, 28)), (1, (206, 140, 58))]), rust * .7)
    save("basalt", c)
def rust():
    n = 1024; big = spec(n, n, 2.4, 41); mid = spec(n, n, 1.7, 42); fine = spec(n, n, .7, 43); drip = spec(n, n, 1.8, 44, ax=.16)
    h = np.clip(.45 * mid + .3 * drip + .25 * fine, 0, 1)
    c = ramp(h, [(0, (24, 14, 10)), (.35, (74, 38, 22)), (.62, (122, 66, 34)), (.85, (166, 100, 54)), (1, (196, 146, 96))])
    c = mix(c, np.array((70, 76, 74.)) * (.6 + .7 * fine[..., None]), ss(.62, .78, big) * .75)           # 殘留船漆
    y, x = np.mgrid[0:n, 0:n]; seam = np.minimum(np.abs(y % 256 - 128), np.abs((x + (y // 256 % 2) * 256) % 512 - 256)); c *= (1 - .55 * ss(5, 1.5, seam))[..., None]
    rv = np.hypot((y % 256 - 128 + 14), (x % 32) - 16); c *= (1 + .35 * ss(6, 3, rv) - .3 * ss(3, 0, np.abs(rv - 7)))[..., None]
    d1, _, i = worley(n, 1500, 45); r = rng(46).random(1500)[i]; reg = ss(.5, .75, spec(n, n, 2.2, 47)); b = ss(9 * r + 3, 2 + 6 * r, d1) * (r > .5) * reg
    c = mix(c, np.array((206, 200, 184)) * (.6 + .5 * ss(0, 6, d1)[..., None]), b * .85); save("rust", c)
def coral():
    n = 512; pts = []; g = 26; r = rng(51)
    for j in range(g):
        for i in range(g): pts.append(((j + .5 + r.normal(0, .14)) * n / g, (i + .5 * (j % 2) + .25 + r.normal(0, .14)) * n / g))
    d1, d2, _ = worley(n, len(pts), 0, np.array(pts) % n); fine = spec(n, n, 1, 52); big = spec(n, n, 2.5, 53)
    cup = ss(1, 6, d1) - .55 * ss(6.5, 10.5, d1); h = np.clip(.25 + .6 * cup + .2 * (fine - .5) + .2 * (big - .5), 0, 1)
    save("coral", ramp(h, [(0, (92, 78, 66)), (.5, (176, 160, 138)), (1, (244, 234, 214))]))

# ── 生物：u＝頭到尾，v＝背(0)到腹(1)。右側 1/4 是鰭 ──
def canvas(w=1024, h=512): y, x = np.mgrid[0:h, 0:w].astype(float); return x / (w * .75), y / h, w, h
def fin_rays(c, u, v, base, tip, seed, rays=26, edge=None):
    f = (u - 1) * 3; m = u >= 1; n = spec(c.shape[0], c.shape[1], 1.5, seed)
    col = mix(np.array(base, float) * np.ones(c.shape), np.array(tip, float), np.clip(v, 0, 1)); col = col * (.82 + .3 * (.5 + .5 * np.sin(f * np.pi * 2 * rays)) * .8 + .25 * (n[..., None][..., 0] - .5))[..., None]
    c[m] = col[m]; return c
def eye(c, u, v, eu, ev, r, iris, asp, pupil=.55):
    d = np.hypot((u - eu) * asp, v - ev); m = u < 1
    c = mix(c, c * .5, ss(r * 1.35, r, d) * m); c = mix(c, np.array(iris, float), ss(r, r * .88, d) * m); c = mix(c, np.array((6, 7, 9.)), ss(r * pupil, r * pupil * .8, d) * m)
    h = np.hypot((u - eu + r * .25 / asp) * asp, v - ev + r * .3); return mix(c, np.array((235, 240, 245.)), ss(r * .16, r * .08, h) * m)
def line(c, u, v, pts, w, col, asp, a=.9):
    im = Image.new("L", (c.shape[1], c.shape[0])); d = ImageDraw.Draw(im); d.line([(p[0] * c.shape[1] * .75, p[1] * c.shape[0]) for p in pts], fill=255, width=w, joint="curve")
    m = np.asarray(im.filter(ImageFilter.GaussianBlur(w * .35))) / 255.; return mix(c, np.array(col, float), m * a)
def scales(u, v, k, asp): a = np.sin(u * asp * k) * np.sin(v * k + (np.floor(u * asp * k / np.pi) % 2) * 1.57); return a
def sixgill():
    u, v, w, h = canvas(); n = spec(h, w, 1.8, 61); f = spec(h, w, .6, 62); c = ramp(v + .16 * (n - .5), [(0, (62, 54, 48)), (.4, (88, 78, 69)), (.62, (112, 102, 92)), (.8, (166, 158, 146)), (1, (188, 182, 170))]) * (.88 + .24 * f)[..., None]
    c = line(c, u, v, [(0, .405), (.95, .41)], 3, (128, 120, 110), 3, .5)
    for i in range(6): x = .185 + i * .0155; c = line(c, u, v, [(x + .008, .40 + .012 * i), (x - .002, .56), (x + .004, .76 - .01 * i)], 5, (20, 15, 14), 3)
    c = line(c, u, v, [(.035, .80), (.09, .79), (.135, .72)], 6, (30, 22, 20), 3); c = eye(c, u, v, .075, .47, .034, (92, 190, 150), 3, .5)
    save("sixgill", fin_rays(c, u, v, (76, 68, 60), (54, 47, 42), 63, 5))
def spermwhale():
    u, v, w, h = canvas(2048, 1024); n = spec(h, w, 2, 71); f = spec(h, w, .7, 72)
    wr = spec(h, w, 1.3, 73, lo=8, hi=110, ax=.22); wm = ss(.30, .42, u) * ss(1.02, .9, u); wr = np.abs(wr - .5) * 2
    c = ramp(v + .12 * (n - .5), [(0, (58, 61, 66)), (.5, (74, 77, 82)), (.85, (92, 94, 97)), (1, (104, 106, 108))]) * (.86 + .26 * f)[..., None]
    c *= (1 - .5 * wm * ss(.30, .02, wr))[..., None]; c = mix(c, np.array((150, 152, 154.)), ss(.8, .95, n) * .25)
    f2 = OUT.parent.parent / "art_src/raw/whale.png"          # 真實皺褶細節：本地模型的鯨皮取局部當明暗倍率
    if f2.exists():
        import ai_tex; d = ai_tex.tile("whale").mean(-1); d = d / nd.gaussian_filter(d, 90, mode="wrap"); d = np.asarray(Image.fromarray(d.astype(np.float32)).resize((400, 400), Image.LANCZOS))
        d = np.tile(d, (h // 400 + 1, w // 400 + 1))[:h, :w]; c *= (1 + (np.clip(d, .35, 1.8) - 1) * (.30 + .75 * wm))[..., None]
    r = rng(74)
    for _ in range(46):      # 魷魚吸盤圓疤與齒痕
        a, b, s = r.random() * .33, .1 + r.random() * .75, .006 + r.random() * .011; d = np.hypot((u - a) * 3, v - b); c = mix(c, np.array((182, 184, 184.)), ss(s * .32, 0, np.abs(d - s)) * .6)
    for _ in range(26):
        a, b = r.random() * .4, r.random(); q = r.normal(0, .05, 2); c = line(c, u, v, [(a, b), (a + q[0], b + q[1]), (a + q[0] * 2.2, b + q[1] * 1.7)], 2, (176, 178, 180), 3, .55)
    c = line(c, u, v, [(.045, .845), (.16, .835), (.27, .80), (.305, .76)], 9, (20, 20, 22), 3); c = line(c, u, v, [(.045, .865), (.16, .86), (.27, .83)], 8, (196, 192, 186), 3, .55)
    c = eye(c, u, v, .325, .70, .011, (52, 38, 30), 3, .6); save("spermwhale", fin_rays(c, u, v, (66, 69, 74), (84, 87, 92), 75, 2), (1024, 512))
def fusilier():
    u, v, w, h = canvas(512, 256); f = spec(h, w, 1, 81); s = scales(u, v, 60, 2.8); y = ss(.36, .22, v - .18 * ss(.35, 1, u) - .0 + .0)
    c = ramp(v, [(0, (24, 84, 168)), (.35, (46, 128, 214)), (.65, (120, 186, 232)), (1, (232, 240, 246))]); c = mix(c, np.array((240, 196, 40.)), y * ss(.2, .45, u + .1)); c *= (.93 + .1 * s + .1 * (f - .5))[..., None]
    c = line(c, u, v, [(.205, .24), (.23, .45), (.205, .74)], 3, (24, 60, 110), 2.8, .5); c = eye(c, u, v, .085, .40, .075, (214, 222, 226), 2.8); save("fusilier", fin_rays(c, u, v, (236, 190, 40), (246, 208, 70), 82, 14))
def angelfish():
    u, v, w, h = canvas(); f = spec(h, w, 1, 91); s = scales(u, v, 80, 1.7); wv = v + .035 * np.sin(u * 6) - .10 * (u - .5); st = .5 + .5 * np.sin(wv * 2 * np.pi * 13); st = ss(.38, .62, st)
    c = mix(np.array((26, 42, 128.)) * np.ones((h, w, 3)), np.array((246, 200, 34.)), st); c = mix(c, np.array((20, 24, 52.)), ss(.30, .27, u) * 1.); c = mix(c, np.array((52, 96, 170.)), ss(.20, .17, u)); c = mix(c, np.array((22, 24, 46.)), ss(.035, .02, np.abs(u - .135 + .05 * (v - .4))))
    c = mix(c, np.array((226, 228, 226.)), ss(.062, .045, u)); c *= (.92 + .1 * s + .12 * (f - .5))[..., None]; c = eye(c, u, v, .135, .38, .04, (210, 170, 60), 1.7); save("angelfish", fin_rays(c, u, v, (250, 196, 36), (236, 160, 24), 92, 12), (512, 256))
def lanternfish():
    u, v, w, h = canvas(); f = spec(h, w, 1, 101); s = scales(u, v, 46, 3); c = ramp(v, [(0, (28, 34, 48)), (.4, (74, 88, 112)), (.7, (140, 156, 176)), (1, (88, 100, 122))]) * (.86 + .2 * s + .2 * (f - .5))[..., None]
    for i in range(17): x = .16 + i * .045; d = np.hypot((u - x) * 3, v - .86 + .03 * np.sin(i * 1.7)); c = mix(c, np.array((150, 226, 255.)), ss(.028, .016, d)); c = mix(c, np.array((16, 20, 32.)), ss(.008, .0, np.abs(d - .032)) * .7)
    for x, yy in ((.2, .6), (.33, .55), (.5, .58), (.68, .62), (.85, .5)): d = np.hypot((u - x) * 3, v - yy); c = mix(c, np.array((150, 226, 255.)), ss(.026, .015, d))
    c = line(c, u, v, [(.01, .66), (.09, .70), (.15, .66)], 5, (14, 16, 24), 3); c = eye(c, u, v, .10, .40, .145, (120, 150, 176), 3, .62); save("lanternfish", fin_rays(c, u, v, (86, 98, 116), (120, 134, 150), 102, 14), (512, 256))
def angler():
    u, v, w, h = canvas(); n = spec(h, w, 2, 111); f = spec(h, w, .9, 112); c = ramp(n * .7 + f * .3, [(0, (16, 11, 10)), (.5, (40, 28, 24)), (1, (74, 54, 44))]); c = mix(c, np.array((92, 70, 58.)), ss(.75, .95, f) * .25)
    c = line(c, u, v, [(.30, .52), (.55, .46), (.95, .44)], 3, (90, 74, 64), 1.6, .4); c = eye(c, u, v, .23, .20, .022, (150, 160, 150), 1.6, .5); save("angler", fin_rays(c, u, v, (52, 38, 34), (84, 66, 58), 113, 9), (512, 256))
def manta():   # u 頭→尾，v 0=背中線 1=翼尖（上面）；腹面在著色器裡刷白
    u, v, w, h = canvas(); n = spec(h, w, 2, 121); f = spec(h, w, .8, 122); c = ramp(.5 * n + .5 * f, [(0, (16, 18, 22)), (1, (44, 48, 56))])
    c = mix(c, np.array((168, 174, 182.)), ss(.10, .03, np.abs(u - .24 - .16 * v)) * ss(.03, .16, v) * ss(.62, .30, v) * .85); c = mix(c, np.array((120, 126, 134.)), ss(.9, 1, v) * .5); save("manta", c, (512, 256))
def shell():
    n = 512; y, x = np.mgrid[0:n, 0:n] / (n - 1.); X = x * 2 - 1; Y = y * 2 - 1; pts = [(-.80 + i * .40, 0) for i in range(5)] + [(-.55 + i * .37, s * .50) for i in range(4) for s in (-1, 1)] + [(1.05 * np.cos(a), 1.02 * np.sin(a)) for a in np.linspace(0, 2 * np.pi, 24, endpoint=False) + .13]
    p = np.array(pts); d, i = cKDTree(p).query(np.stack([X, Y], -1).reshape(-1, 2), k=2); e = (d[:, 1] - d[:, 0]).reshape(n, n); i = i[:, 0].reshape(n, n); a = np.arctan2(Y - p[i, 1], X - p[i, 0]); r = d[:, 0].reshape(n, n)
    f = spec(n, n, 1.2, 131); st = .5 + .5 * np.sin(a * 11 + 5 * spec(n, n, 2, 132) + i); c = ramp(np.clip(st * .75 + f * .35 - .2 * r, 0, 1), [(0, (44, 28, 16)), (.4, (96, 62, 30)), (.75, (156, 112, 56)), (1, (204, 166, 96))]); c *= (.35 + .65 * ss(0, .045, e))[..., None]; save("shell", c)
def turtleskin():
    n = 256; a, b, i = worley(n, 170, 141); r = rng(142).random(170)[i]; e = ss(1.5, 5, b - a); save("turtleskin", mix(np.array((206, 190, 140.)) * np.ones((n, n, 3)), ramp(r, [(0, (58, 44, 26)), (1, (104, 78, 42))]), e))
def squid():
    n = 512; a = spec(n, n, 2.2, 151); f = spec(n, n, .5, 152); d1, _, i = worley(n, 4200, 153); r = rng(154).random(4200)[i]; c = ramp(.6 * a + .4 * f, [(0, (110, 40, 34)), (.5, (166, 74, 58)), (1, (214, 146, 120))]); c = mix(c, np.array((92, 18, 20.)), ss(3.4, 1.6, d1) * (r > .35) * .75); save("squid", c)
def seafan():
    n = 512; S = 2; im = Image.new("L", (n * S, n * S)); d = ImageDraw.Draw(im); r = rng(161)
    def br(x, y, a, l, w, k):
        if k > 9 or w < 1.1: return
        x2, y2 = x + np.cos(a) * l, y - np.sin(a) * l; d.line([(x, y), (x2, y2)], fill=255, width=max(2, int(w))); d.ellipse([x2 - w / 2, y2 - w / 2, x2 + w / 2, y2 + w / 2], fill=255)
        c = np.pi / 2 + (x2 - n) / n * 1.25
        for s in (-1, 1):
            if r.random() < .97: br(x2, y2, a * .72 + c * .28 + s * (.30 + r.random() * .22), l * (.86 + r.random() * .1), w * .80, k + 1)
    br(n, n * 2 - 4, np.pi / 2, 118, 26, 0)
    for t in (-.5, .5): br(n, n * 2 - 60, np.pi / 2 + t, 118, 20, 1)
    m = np.asarray(im.resize((n, n), Image.LANCZOS)) / 255.; f = spec(n, n, .6, 162); c = ramp(f, [(0, (150, 44, 24)), (1, (236, 128, 62))]); a = np.dstack([c, ss(.2, .6, m) * 255]); im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA"); im.save(OUT / "seafan.webp", quality=84, method=6, exact=True); print("seafan", m.mean())
def sky():
    w, h = 2048, 1024; el = (.5 - (np.arange(h) + .5) / h) * np.pi; az = ((np.arange(w) + .5) / w - .5) * 2 * np.pi; E, A = np.meshgrid(el, az, indexing="ij"); D = np.stack([np.cos(E) * np.cos(A), np.sin(E), np.cos(E) * np.sin(A)], -1); S = np.array([-.42, .72, -.55]); S /= np.linalg.norm(S); sd = np.clip((D * S).sum(-1), 0, 1); up = np.clip(D[..., 1], 0, 1)
    c = ramp(up, [(0, (206, 222, 232)), (.06, (176, 206, 230)), (.2, (116, 170, 218)), (.5, (62, 122, 192)), (1, (34, 84, 156))]); c = mix(c, np.array((255, 246, 224.)), sd ** 6 * .35)
    n = 2048; big = spec(n, n, 2.75, 171); det = spec(n, n, 1.9, 172); dens = .74 * big + .26 * det; cov = .57
    k = 1 / np.maximum(D[..., 1] + .06, .03); px = D[..., 0] * k * 90 + 700; py = D[..., 2] * k * 90 + 300; smp = lambda o=0: nd.map_coordinates(dens, [py + S[2] * o, px + S[0] * o], order=1, mode="grid-wrap")
    a = smp(); m = ss(cov, cov + .13, a) * ss(.012, .10, D[..., 1]); lit = np.clip(.78 + (a - (smp(16) + smp(34)) / 2) * 3.2, .30, 1.08); core = ss(cov + .1, cov + .34, a); cl = ramp(np.clip(lit - .22 * core, 0, 1), [(0, (116, 132, 156)), (.5, (188, 200, 214)), (1, (255, 252, 244))]); c = mix(c, cl, m * .95)
    # 遠方火山島剪影（空氣透視）
    prof = np.zeros(w)
    for a0, wd, ht in ((1.15, .30, .085), (1.38, .20, .055), (.95, .16, .038), (-2.4, .5, .03), (-2.0, .3, .024)): prof = np.maximum(prof, ht * np.exp(-np.abs((az - a0) / wd) ** 1.6 * 2.2))
    prof += (spec(4, w, 2.0, 173)[0] - .5) * .012 * (prof > .006); isl = ss(0, .003, prof[None] - E) * (E > -.002); t = nd.map_coordinates(spec(512, 512, 1.8, 174), [E * 2600 % 512, A * 420 % 512], order=1); c = mix(c, ramp(t, [(0, (92, 122, 142)), (1, (122, 150, 160))]), isl)
    c = mix(c, np.array((38, 84, 108.)), ss(0, -.004, E)); save("sky", c, (2048, 1024), 88)
def whaleshark():   # 深藍灰底、白點排成橫列，之間有淡豎線；腹白
    u, v, w, h = canvas(2048, 1024); n = spec(h, w, 2, 201); f = spec(h, w, .7, 202)
    c = ramp(v + .05 * (n - .5), [(0, (44, 60, 78)), (.45, (58, 78, 98)), (.62, (92, 110, 126)), (.74, (196, 204, 208)), (1, (222, 226, 226))]) * (.88 + .22 * f)[..., None]
    lines = ss(.055, .02, np.abs((u * 34 + .25 * np.sin(v * 9)) % 1 - .5)) * ss(.60, .40, v) * ss(.10, .2, u) * ss(1.0, .9, u); c = mix(c, np.array((150, 168, 182.)), lines * .5)
    r = rng(203); mk = Image.new("L", (w, h)); d = ImageDraw.Draw(mk); W = w * .75
    for i in range(34):
        for j in range(9):
            x = (i + .5 + r.normal(0, .10)) / 34; y = .03 + j * .064 + r.normal(0, .007); s = (6.5 if x > .2 else 3.6) * (1 - .35 * j / 9) * (.8 + .5 * r.random())
            if y < .60: d.ellipse([x * W - s * .95, y * h - s * 1.15, x * W + s * .95, y * h + s * 1.15], fill=int(200 + 55 * r.random()))
    for _ in range(420):
        x = r.random() * .2; y = r.random() * .52; s = 1.6 + r.random() * 2; d.ellipse([x * W - s, y * h - s, x * W + s, y * h + s], fill=210)
    for _ in range(260):
        x = W + r.random() * w * .25; y = r.random() * h; s = 3 + r.random() * 4; d.ellipse([x - s, y - s, x + s, y + s], fill=150)
    m = np.asarray(mk.filter(ImageFilter.GaussianBlur(1.1))).astype(float) / 255; c = fin_rays(c, u, v, (58, 76, 94), (42, 56, 72), 204, 4); c = mix(c, np.array((226, 232, 232.)), m * .86)
    for i in range(5): x = .205 + i * .014; c = line(c, u, v, [(x + .004, .36), (x, .5), (x + .003, .62)], 6, (24, 32, 40), 3)
    c = line(c, u, v, [(.004, .46), (.03, .47), (.05, .50)], 6, (26, 30, 34), 3); c = eye(c, u, v, .052, .44, .013, (40, 40, 44), 3, .7); save("whaleshark", c)
def mola():
    u, v, w, h = canvas(); n = spec(h, w, 1.7, 211); f = spec(h, w, .5, 212); b = spec(h, w, 2.4, 213)
    c = ramp(.55 * v + .45 * n, [(0, (84, 92, 100)), (.4, (128, 134, 138)), (.7, (170, 172, 170)), (1, (206, 206, 200))]) * (.84 + .3 * f)[..., None]; c = mix(c, np.array((214, 216, 212.)), ss(.62, .78, b) * .55)
    c = line(c, u, v, [(.02, .50), (.05, .505)], 7, (52, 50, 50), 3); c = eye(c, u, v, .115, .42, .030, (60, 56, 52), 1.6, .62); c = line(c, u, v, [(.235, .44), (.242, .50), (.236, .56)], 7, (40, 40, 42), 2)
    save("mola", fin_rays(c, u, v, (96, 100, 104), (66, 70, 76), 214, 16))
def oarfish():
    u, v, w, h = canvas(1024, 256); n = spec(h, w, 1.4, 221); f = spec(h, w, .4, 222); c = ramp(.4 * v + .6 * f, [(0, (150, 164, 176)), (.5, (206, 216, 222)), (1, (240, 244, 246))])
    r = rng(223); mk = Image.new("L", (w, h)); d = ImageDraw.Draw(mk)
    for _ in range(150): x = r.random() * w * .74; y = h * (.08 + .8 * r.random()); s = 1.5 + r.random() * 4; d.ellipse([x - s * 1.8, y - s, x + s * 1.8, y + s], fill=230)
    c = mix(c, np.array((42, 58, 92.)), np.asarray(mk.filter(ImageFilter.GaussianBlur(.8))).astype(float) / 255 * .8); c = eye(c, u, v, .030, .45, .16, (210, 214, 210), 14, .5)
    red = np.stack([np.full_like(u, 214.), 40 + 40 * n, 44 + 34 * n], -1) * (.72 + .5 * (np.sin(v * 300) > 0))[..., None]; c = np.where((u > 1.004)[..., None], red, c); save("oarfish", c)
def seal():
    u, v, w, h = canvas(); n = spec(h, w, 1.9, 231); f = spec(h, w, .5, 232, ax=.4); c = ramp(v + .2 * (n - .5), [(0, (58, 56, 58)), (.4, (84, 82, 82)), (.62, (128, 124, 118)), (.8, (182, 176, 164)), (1, (204, 198, 184))]) * (.8 + .36 * f)[..., None]
    m1 = ss(.60, .76, spec(h, w, 2.3, 233, lo=9, ax=1.5)); m2 = ss(.60, .76, spec(h, w, 2.3, 236, lo=9, ax=1.5)); c = mix(c, np.array((212, 206, 194.)), m1 * ss(.08, .34, v) * ss(.10, .2, u) * .7); c = mix(c, np.array((40, 38, 40.)), m2 * ss(.42, .62, v) * .6)
    save("seal", fin_rays(c, u, v, (74, 72, 72), (48, 46, 48), 235, 5))
def icefish():
    u, v, w, h = canvas(); n = spec(h, w, 1.6, 241); f = spec(h, w, .5, 242); c = ramp(.7 * v + .3 * n, [(0, (120, 124, 120)), (.4, (168, 172, 166)), (1, (226, 230, 228))]) * (.86 + .24 * f)[..., None]
    for i, x in enumerate((.26, .42, .58, .74, .88)): c = mix(c, np.array((54, 58, 60.)), ss(.045, .012, np.abs(u - x + .05 * (n - .5))) * ss(.80, .45, v) * .62)
    c = line(c, u, v, [(.0, .56), (.07, .55), (.15, .58)], 5, (60, 60, 62), 3); c = eye(c, u, v, .135, .34, .070, (190, 196, 186), 3, .5); save("icefish", fin_rays(c, u, v, (196, 200, 196), (120, 126, 126), 243, 12))
def ice():       # 海冰底面：柔和起伏、細裂紋與鹵水通道
    n = 1024; a = spec(n, n, 2.6, 201); b = spec(n, n, 1.4, 202, 6); d1, d2, _ = worley(n, 34, 203); wx = (spec(n, n, 2.4, 204) - .5) * 60; e = nd.map_coordinates(d2 - d1, [np.add(np.mgrid[0:n, 0:n][0], wx), np.add(np.mgrid[0:n, 0:n][1], wx.T)], order=1, mode="wrap")
    cr = np.exp(-(e / 3.2) ** 2); hz = np.exp(-(e / 16) ** 2); v = .42 + .34 * a + .20 * b + .16 * hz; c = ramp(np.clip(v, 0, 1), [(0, (70, 110, 118)), (.45, (128, 172, 176)), (.75, (186, 216, 214)), (1, (236, 246, 242))]); c = mix(c, np.array([228, 242, 240.]), cr * .55); sp = spec(n, n, .3, 205, 60); c += (sp[..., None] - .5) * 26; save("ice", c, q=84)
def glacier():   # 冰山側面：分層的藍冰、氣泡帶、貝殼狀凹面
    n = 1024; y = np.mgrid[0:n, 0:n][0] / n; w = spec(n, n, 2.8, 211); band = .5 + .5 * np.sin((y * 9 + w * 1.6) * 2 * np.pi); d1, _, _ = worley(n, 150, 212); sc = np.clip(d1 / 62, 0, 1); b = spec(n, n, 1.2, 213, 10)
    v = .30 + .26 * band * w + .26 * sc ** 2 + .22 * b; c = ramp(np.clip(v, 0, 1), [(0, (28, 84, 112)), (.4, (74, 146, 170)), (.7, (146, 200, 210)), (1, (232, 246, 248))]); bub = (spec(n, n, 0, 214, 90) > .93) * band; c = mix(c, np.array([236, 248, 250.]), nd.gaussian_filter(bub.astype(float), .8) * .6); save("glacier", c, q=84)
def wood():      # 泡在水裡幾百年的船板：u 沿木紋；每 1/4 高一塊板
    h = w = 1024; g = spec(h, w, 1.9, 221, 2, ax=.045); f = spec(h, w, .9, 222, 20, ax=.05); L = spec(h, w, 2.4, 223); y = np.mgrid[0:h, 0:w][0]; k = (y // 256); off = np.array([0, .10, -.07, .05])[k]; e = np.abs((y % 256) - 0.); e = np.minimum(e, 256 - e); gap = np.exp(-(e / 4.5) ** 2)
    v = np.clip(.5 * g + .30 * f + .22 * L + off, 0, 1); c = ramp(v, [(0, (26, 19, 14)), (.35, (66, 49, 36)), (.65, (104, 84, 64)), (1, (154, 136, 112))]); c = mix(c, np.array([12, 9, 7.]), gap * .9); g2 = c.mean(-1, keepdims=True); c = mix(c, g2 * np.array([1.36, 1.38, 1.30]) + 18, np.full((h, w), .62)); a = ss(.58, .82, spec(h, w, 1.8, 224, 2)); c = mix(c, np.array([96, 108, 80.]), a * .5); r = rng(225)
    for i in range(46): cy = int(r.integers(0, 4) * 256 + r.choice([26, 230])); cx = int(r.random() * w); yy, xx = np.ogrid[0:h, 0:w]; d = np.hypot(yy - cy, xx - cx); c = mix(c, np.array([22, 12, 8.]), np.exp(-(d / 6.5) ** 2)); c = mix(c, np.array([112, 56, 26.]), np.exp(-((d - 12) / 7) ** 2) * .5)
    save("wood", c, q=84)
def porcelain(): # 青花：u 繞器身一圈、v 由下到上；上下帶狀邊飾，中間纏枝花
    W, H = 1024, 512; S = 2; im = Image.new("L", (W * S, H * S), 0); d = ImageDraw.Draw(im); r = rng(231)
    def ln(pts, w, v): d.line([(x * S, y * S) for x, y in pts], fill=v, width=int(w * S), joint="curve")
    for y, w in [(26, 4), (40, 2), (92, 2), (102, 5), (H - 30, 5), (H - 44, 2), (H - 96, 2), (H - 106, 4)]: ln([(0, y), (W, y)], w, 215)
    for i in range(32): x = (i + .5) * W / 32; d.pieslice([(x - 15) * S, 46 * S, (x + 15) * S, 104 * S], 180, 360, fill=170); d.pieslice([(x - 8) * S, 58 * S, (x + 8) * S, 96 * S], 180, 360, fill=40)
    for i in range(64): x = i * W / 64; ln([(x, H - 92), (x + 8, H - 70), (x, H - 50)], 2.4, 190)
    for rep in range(4):
        x0 = rep * W / 4; pts = [(x0 + t * W / 4, H / 2 + math_sin(t * 6.2832) * 62) for t in np.linspace(0, 1, 60)]; ln(pts, 4.5, 220)
        for k, (t, s) in enumerate([(.25, 1), (.75, -1)]):
            cx, cy = x0 + t * W / 4, H / 2 - s * 18
            for ring, (n_, R_, v) in enumerate([(9, 46, 150), (8, 32, 205), (6, 18, 120)]):
                for q in range(n_): a = q / n_ * 6.2832 + ring * .3; px, py = cx + np.cos(a) * R_ * .62, cy + np.sin(a) * R_ * .62; rr = R_ * .40; d.ellipse([(px - rr) * S, (py - rr) * S, (px + rr) * S, (py + rr) * S], fill=v, outline=235, width=2 * S)
            d.ellipse([(cx - 8) * S, (cy - 8) * S, (cx + 8) * S, (cy + 8) * S], fill=240)
        for q in range(12):
            t = (q + .5) / 12; bx, by = pts[int(t * 59)]; a = -1.2 if q % 2 else 1.2; ex, ey = bx + 22 * np.cos(a), by + 34 * np.sin(a); d.polygon([((bx) * S, by * S), ((bx + ex) / 2 * S + 9 * S, (by + ey) / 2 * S), (ex * S, ey * S), ((bx + ex) / 2 * S - 9 * S, (by + ey) / 2 * S)], fill=185)
    m = np.asarray(im.filter(ImageFilter.GaussianBlur(1.4)).resize((W, H), Image.LANCZOS)) / 255; wash = spec(H, W, 1.6, 232, 3); m = np.clip(m * (.72 + .5 * wash), 0, 1); base = ramp(spec(H, W, 2.4, 233), [(0, (206, 216, 218)), (1, (236, 240, 238))]); c = mix(base, np.array([26, 52, 132.]), m); sp = spec(H, W, .2, 234, 60); c -= (sp > .985)[..., None] * 40; save("porcelain", c, q=86)
def math_sin(x): return float(np.sin(x))
ALL = [ice, glacier, wood, porcelain, whaleshark, mola, oarfish, seal, icefish, sand, reef, basalt, rust, coral, sixgill, spermwhale, fusilier, angelfish, lanternfish, angler, manta, shell, turtleskin, squid, seafan, sky]
if __name__ == "__main__":
    for f in ALL:
        if len(sys.argv) < 2 or f.__name__ in sys.argv[1:]: f()
