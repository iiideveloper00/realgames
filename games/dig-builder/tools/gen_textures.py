"""程序化素材：地面四層（反照率＋高度、法線）、三種天空全景、葉叢、草、房屋立面、圖示。只用 CPU。
   python tools/gen_textures.py [ground|sky|cards|facade|misc]"""
import sys
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
from scipy.spatial import cKDTree
OUT = Path(__file__).resolve().parent.parent / "public" / "tex"; OUT.mkdir(parents=True, exist_ok=True)

def fnoise(h, w, beta, seed, lo=1, hi=1e9):
    """可無縫拼接的 1/f^beta 雜訊（FFT），正規化到 0..1"""
    r = np.random.default_rng(seed)
    fy = np.fft.fftfreq(h)[:, None] * h; fx = np.fft.rfftfreq(w)[None, :] * w * (h / w if w > h else 1)
    f = np.hypot(fy, fx); f[0, 0] = 1
    a = f ** (-beta / 2) * (f >= lo) * (f <= hi)
    n = np.fft.irfft2(np.fft.rfft2(r.standard_normal((h, w))) * a, s=(h, w))
    lo_, hi_ = np.percentile(n, [0.5, 99.5]); return np.clip((n - lo_) / (hi_ - lo_), 0, 1)

def line(w, beta, seed, lo):
    f = np.arange(w // 2 + 1).astype(float); f[0] = 1; a = f ** (-beta / 2) * (f >= lo) * (f < w / 6)
    n = np.fft.irfft(np.fft.rfft(np.random.default_rng(seed).standard_normal(w)) * a, w); return (n - n.min()) / np.ptp(n)

def stones(S, count, seed, rough=0.25):
    """週期性不規則石塊／土塊：回傳 (圓頂高度, 塊編號亂數, 邊界距離)"""
    r = np.random.default_rng(seed); p = r.random((count, 2)) * S
    tree = cKDTree(p, boxsize=S)
    wob = S / np.sqrt(count) * rough
    y, x = np.mgrid[0:S, 0:S].astype(np.float32)
    x = (x + (fnoise(S, S, 2.2, seed + 1, 4) - .5) * wob * 4) % S; y = (y + (fnoise(S, S, 2.2, seed + 2, 4) - .5) * wob * 4) % S
    d, i = tree.query(np.stack([x.ravel(), y.ravel()], 1), k=2)
    d1, d2 = d[:, 0].reshape(S, S), d[:, 1].reshape(S, S); i = i[:, 0].reshape(S, S)
    edge = (d2 - d1) / (S / np.sqrt(count))
    return np.clip(edge * 1.5, 0, 1) ** .55, r.random(count)[i], edge

def lerp(a, b, t): return a + (b - a) * t
def col(*c): return np.array(c, np.float32) / 255
def ramp(t, stops):
    t = t[..., None]; out = np.zeros(t.shape[:-1] + (3,), np.float32) + stops[0][1]
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        k = np.clip((t - a) / (b - a), 0, 1); out = np.where(t >= a, ca + (cb - ca) * k, out)
    return out
def save(name, a, q=86):
    Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(OUT / name, quality=q, method=6); print(name, (OUT / name).stat().st_size // 1024, "KB")
def normal(h, k):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k
    n = np.stack([-gx, -gy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n
def shade(alb, h, k=1.0):
    """把細縫加暗（凹處遮蔽），不烘方向光"""
    ao = np.clip(.5 + (h - nd.gaussian_filter(h, 9, mode="wrap")) * 2.2, 0, 1); ao2 = np.clip(.5 + (h - nd.gaussian_filter(h, 2.5, mode="wrap")) * 3, 0, 1)
    return alb * (lerp(1 - .55 * k, 1.12, ao) * lerp(1 - .3 * k, 1.1, ao2))[..., None]

def ground():
    S = 1024; res = []
    fine = fnoise(S, S, 1.0, 5, 24); mid = fnoise(S, S, 2.0, 6, 5); big = fnoise(S, S, 2.6, 7, 2, 24)
    # 0 草地：先畫土底，再畫上萬根草葉
    base = ramp(mid * .6 + fine * .4, [(0, col(58, 46, 32)), (1, col(116, 97, 70))]); gh = mid * .25 + fine * .1
    sc = 2; im = Image.fromarray((base * 255).astype(np.uint8)).resize((S * sc, S * sc)); hi = Image.fromarray((gh * 255).astype(np.uint8)).resize((S * sc, S * sc))
    d, dh = ImageDraw.Draw(im), ImageDraw.Draw(hi); r = np.random.default_rng(11); dens = nd.zoom(fnoise(256, 256, 2.4, 12, 3), 4, order=1)
    N = 60000
    for k in range(N):
        x, y = r.random(2) * S
        if r.random() > .25 + dens[int(y) % 1024, int(x) % 1024] * 1.2: continue
        a = r.random() * 6.283; L = r.uniform(10, 36); t = k / N; c = r.random(); curve = r.uniform(-.7, .7)
        dry = r.random() < .2 + .3 * (1 - dens[int(y) % 1024, int(x) % 1024])
        cc = lerp(np.array([112, 100, 60]), np.array([184, 168, 112]), c) if dry else lerp(np.array([44, 62, 24]), np.array([120, 142, 62]), c * (.35 + .65 * t))
        cc = cc * (.55 + .5 * t); pts = [(x + np.cos(a + curve * s) * L * s, y + np.sin(a + curve * s) * L * s) for s in (0, .35, .7, 1)]
        for ox in (-S, 0, S):
            for oy in (-S, 0, S):
                q = [((px + ox) * sc, (py + oy) * sc) for px, py in pts]
                if max(p[0] for p in q) < 0 or min(p[0] for p in q) > S * sc or max(p[1] for p in q) < 0 or min(p[1] for p in q) > S * sc: continue
                w = 3 if L > 20 else 2
                d.line(q[:3], fill=tuple(int(v) for v in cc), width=w); d.line(q[2:], fill=tuple(int(min(255, v * 1.12)) for v in cc), width=max(1, w - 1))
                dh.line(q, fill=int(70 + 180 * t), width=w)
    alb = np.asarray(im.resize((S, S), Image.LANCZOS), np.float32) / 255; h = np.asarray(hi.resize((S, S), Image.LANCZOS), np.float32) / 255
    res.append((alb * lerp(.82, 1.12, big)[..., None], h, 3.0))
    # 1 表土、2 紅黃黏土、3 碎石
    def soil(seed, layers, stops, tint):
        h = fnoise(S, S, 1.7, seed, 3) * .35; idc = np.zeros((S, S))
        for cnt, amp, keep, rg in layers:
            s, i, e = stones(S, cnt, seed + cnt, rg); m = (i < keep) * np.clip(e * 6, 0, 1); hh = s * amp * (.5 + i / keep * .5)
            idc = np.where(m * hh + .0 > .05, lerp(idc, i / keep, m), idc); h = np.maximum(h, h * .55 + hh * m)
        h = np.clip(h + (fine - .5) * .12, 0, 1); t = np.clip(h * .45 + idc * .3 + mid * .3 + (fine - .5) * .25, 0, 1)
        a = ramp(t, stops); a *= lerp(1 - tint, 1 + tint, big)[..., None]; return shade(a, h), h
    a, h = soil(101, [(26000, .3, .7, .3), (5000, .5, .45, .35), (900, .85, .25, .35)], [(0, col(38, 27, 19)), (.45, col(84, 62, 43)), (1, col(140, 112, 82))], .14); res.append((a, h, 5.0))
    a, h = soil(202, [(30000, .22, .5, .3), (3000, .4, .22, .4), (420, .6, .14, .4)], [(0, col(92, 54, 28)), (.45, col(158, 104, 58)), (1, col(205, 157, 103))], .12); res.append((a, h, 4.2))
    s1, i1, e1 = stones(S, 2600, 303, .18); s2, i2, e2 = stones(S, 14000, 304, .18); sand = fnoise(S, S, .8, 305, 40)
    k1 = (i1 < .62) * np.clip(e1 * 5, 0, 1); k2 = (i2 < .7) * np.clip(e2 * 5, 0, 1)
    h = np.maximum(sand * .18, s2 * .45 * k2 * (.6 + i2 * .5)); h = np.maximum(h, s1 * k1 * (.6 + .5 * i1))
    st = lambda i, m: ramp((i * 7.3) % 1, [(0, col(92, 90, 86)), (.5, col(136, 132, 124)), (.8, col(158, 148, 132)), (1, col(116, 104, 92))]) * (.86 + .28 * mid[..., None])
    a = ramp(sand, [(0, col(104, 95, 82)), (1, col(158, 147, 128))]); a = lerp(a, st(i2, k2), k2[..., None]); a = lerp(a, st(i1, k1), k1[..., None])
    res.append((shade(a, h), h, 5.0))
    strip = np.concatenate([np.concatenate([a, h[..., None]], -1) for a, h, _ in res], 0)
    save("ground_a.webp", strip[..., :3], 82)
    # 法線 xy + 高度放一張 512
    ns = []
    for a, h, k in res:
        n = normal(h, k); rgb = np.stack([n[..., 0] * .5 + .5, n[..., 1] * .5 + .5, h], -1)
        ns.append(np.asarray(Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).resize((512, 512), Image.BOX), np.float32) / 255)
    save("ground_n.webp", np.concatenate(ns, 0), 88)
    n4 = np.stack([fnoise(256, 256, 1.2, 1, 3), fnoise(256, 256, 2.2, 2, 2), fnoise(256, 256, .6, 3, 12)], -1); save("noise.webp", n4, 92)

def sky(name, seed, zen, hor, cl_lit, cl_dark, cover, soft, sun_az, sun_el, sun_col, hill, haze, streak=1.0):
    W, H = 4096, 1024      # 360 x 90 度，底邊是地平線下 6 度
    el = np.linspace(90, -6, H)[:, None] * np.pi / 180; az = np.linspace(-np.pi, np.pi, W, endpoint=False)[None, :]
    e = np.clip(np.sin(np.maximum(el, 0)), 0, 1); base = lerp(hor, zen, (1 - np.exp(-e * 4.2))[..., None]) + 0 * az[..., None]
    sd = np.sin(sun_el) * np.sin(el) + np.cos(sun_el) * np.cos(el) * np.cos(az - sun_az)
    base = base + sun_col * (np.clip(sd, 0, 1) ** 6 * .18 + np.clip(sd, 0, 1) ** 60 * .35)[..., None]
    # 雲層：投影到高空平面取樣週期雜訊
    N = 2048; f = lerp(fnoise(N, N, 3.0, seed, 2), fnoise(N, N, 2.1, seed + 1, 8), .38); f = f + (fnoise(N, N, 1.6, seed + 3, 40) - .5) * .16
    f = (f - f.min()) / (f.max() - f.min()); th = np.quantile(f, 1 - cover); den = np.clip((f - th) / soft, 0, 1)
    d = 1 / np.maximum(np.sin(np.maximum(el, .012)) + .10, .02); px = d * np.sin(az) * 260; py = d * np.cos(az) * 260 * streak
    smp = lambda a, ox=0, oy=0: nd.map_coordinates(a, [(py + oy) % N, (px + ox) % N], order=1, mode="wrap")
    den0 = nd.gaussian_filter(den, 1.0, mode="wrap"); lod = np.clip((d - 3) / 7, 0, 1); c = lerp(smp(den0), smp(nd.gaussian_filter(den, 5, mode="wrap")), lod)
    sh = smp(nd.gaussian_filter(den, 9, mode="wrap"), np.sin(sun_az) * 22, np.cos(sun_az) * 22); thick = smp(nd.gaussian_filter(den, 14, mode="wrap"))
    light = np.clip(1.08 - sh * .75 - thick * .35, 0, 1)[..., None]; edge = (np.clip(sd, 0, 1) ** 5 * (1 - c) * .5)[..., None]
    cc = lerp(cl_dark, cl_lit, light) + sun_col * edge; far = np.exp(-e * 9)[..., None]; cc = lerp(cc, hor * 1.0, far * .55)
    a = (np.clip(c, 0, 1) ** .8 * np.clip((el + .01) / .05, 0, 1))[..., None]; img = lerp(base, cc, a)
    # 三層山稜（週期性）
    x = np.arange(W)
    def ridge(sd_, amp, b, lo): return amp * (.35 + .65 * line(W, b, sd_, lo + 1))
    for k, (amp, b, mix, y0) in enumerate([(7.5, 2.7, .80, .4), (5.0, 2.4, .58, .2), (2.8, 2.0, .34, 0)]):
        r = ridge(seed + 20 + k, amp, b, 2) * np.pi / 180 + y0 * np.pi / 180; r = r + (line(W, 1.0, seed + 30 + k, 120) - .5) * .004 * (k + 1)
        m = np.clip((r[None, :] - el) / .0016, 0, 1)[..., None]; tex = fnoise(H, W, 1.7, seed + 40 + k, 20)[..., None]
        depth = np.clip((r[None, :] - el) / .09, 0, 1)[..., None]
        hc = lerp(hill * (.72 + .5 * tex), haze, np.clip(mix + depth * .28 * (1 - mix) - .1 * tex * (1 - mix), 0, 1)); img = lerp(img, hc, m)
    img = lerp(img, haze * 1.0, np.clip((.004 - el) / .02, 0, 1)[..., None]); img += (np.random.default_rng(1).random(img.shape) - .5) / 200
    save(name, img ** (1 / 1.0), 88)

def skies():
    c = lambda *v: col(*v)
    sky("sky_clear.webp", 900, c(58, 112, 186), c(196, 214, 226), c(255, 253, 248), c(158, 172, 190), .36, .20, 2.35, .72, c(255, 236, 200), c(48, 78, 66), c(184, 204, 216))
    sky("sky_storm.webp", 950, c(62, 70, 80), c(134, 144, 150), c(150, 158, 164), c(44, 51, 60), .80, .42, 2.35, .6, c(120, 126, 128), c(38, 48, 50), c(120, 130, 136), 1.3)
    sky("sky_gold.webp", 990, c(78, 122, 178), c(250, 212, 166), c(255, 226, 190), c(150, 138, 156), .46, .26, 2.35, .24, c(255, 190, 110), c(58, 74, 78), c(232, 200, 168), 1.2)

def leaf(d, x, y, a, L, w, c):
    p = []; q = []
    for t in np.linspace(0, 1, 7):
        o = np.sin(np.pi * t ** .8) * w; cx, cy = x + np.cos(a) * L * t, y + np.sin(a) * L * t; p.append((cx - np.sin(a) * o, cy + np.cos(a) * o)); q.append((cx + np.sin(a) * o, cy - np.cos(a) * o))
    f = lambda k: tuple(int(min(255, v * k)) for v in c) + (255,)
    d.polygon(p + q[::-1], fill=f(1)); mid = [((a_[0] + b_[0]) / 2, (a_[1] + b_[1]) / 2) for a_, b_ in zip(p, q)]; d.polygon(p + mid[::-1], fill=f(.84)); d.line(mid, fill=f(1.22), width=2)

def bleed(im):
    a = np.asarray(im).astype(np.float32); m = a[..., 3] > 40; i = nd.distance_transform_edt(~m, return_distances=False, return_indices=True); a[..., :3] = a[i[0], i[1], :3]; return Image.fromarray(a.astype(np.uint8))

def cards():
    """1024x512 圖集：[葉叢 512][竹葉/草 256x2]。左：闊葉葉叢；右上：芒草；右下：短草"""
    A = Image.new("RGBA", (2048, 1024)); r = np.random.default_rng(3)
    L = Image.new("RGBA", (1024, 1024)); d = ImageDraw.Draw(L)
    tw = []
    for k in range(26):
        a = k * 2.4 + r.normal() * .2; R = r.uniform(180, 455) if k % 2 else r.uniform(330, 470); tw.append((a, R)); d.line([(512, 512), (512 + np.cos(a + .2) * R * .5, 512 + np.sin(a + .2) * R * .5), (512 + np.cos(a) * R, 512 + np.sin(a) * R)], fill=(70, 56, 40, 255), width=6)
    lv = []
    for a, R in tw:
        for t in np.linspace(.25, 1.02, 13):
            aa = a + (1 - t) * .15; x, y = 512 + np.cos(aa) * R * t, 512 + np.sin(aa) * R * t
            for s in (-1, 1): lv.append((x, y, aa + s * r.uniform(.4, 1.2), r.uniform(48, 82), r.uniform(12, 19)))
    r.shuffle(lv)
    for k, (x, y, a, l, w) in enumerate(lv):
        t = k / len(lv); g = r.random(); c = lerp(np.array([34, 58, 24]), np.array([104, 138, 58]), t * .6 + g * .4)
        if r.random() < .04: c = np.array([150, 132, 62])
        leaf(d, x, y, a, l, w, c)
    A.paste(L, (0, 0))
    def tuft(w, h, n, lo, hi, plume):
        T = Image.new("RGBA", (w, h)); d = ImageDraw.Draw(T)
        for k in range(n):
            x0 = w / 2 + r.normal() * w * .07; top = r.uniform(lo, hi) * h; bend = r.normal() * w * .22; t = k / n; dry = r.random() < .28
            c = lerp(np.array([120, 108, 62]), np.array([196, 178, 118]), r.random()) if dry else lerp(np.array([44, 62, 24]), np.array([132, 150, 70]), t * .6 + r.random() * .4)
            P = [(x0 + bend * s ** 2.2, h - 2 - top * (s - .32 * s ** 3 * abs(bend) / (w * .22 + 1))) for s in np.linspace(0, 1, 12)]
            for i in range(11):
                k2 = .55 + .55 * i / 11; d.line([P[i], P[i + 1]], fill=tuple(int(min(255, v * k2)) for v in c) + (255,), width=max(2, int(7 * (1 - i / 11) * h / 512) + 1))
            if plume and r.random() < .09:
                for i in range(110):
                    s = r.random(); px, py = P[-1]; d.line([(px + bend * .12 * s, py - s * 70 + 30), (px + bend * .12 * s + r.normal() * 13 * (1.1 - s), py - s * 70 + 22 + r.random() * 14)], fill=(222, 208, 184, 255), width=2)
        return T
    A.paste(tuft(1024, 512, 210, .45, .84, True), (1024, 0)); A.paste(tuft(1024, 512, 260, .3, .9, False), (1024, 512))
    im = bleed(A.resize((1024, 512), Image.LANCZOS)); im.save(OUT / "cards.webp", quality=84, method=6, exact=True); print("cards", (OUT / "cards.webp").stat().st_size // 1024)

def facade():
    """四棟連棟透天厝，1024x768"""
    W, H = 2048, 1536; im = Image.new("RGB", (W, H)); d = ImageDraw.Draw(im); r = np.random.default_rng(8); bw = W // 4; fh = H // 3
    walls = [(206, 198, 180), (196, 172, 160), (172, 176, 174), (188, 172, 142)]
    for b in range(4):
        x0 = b * bw; w = walls[b]; d.rectangle([x0, 0, x0 + bw, H], fill=w)
        ts = (18, 10) if b % 2 else (12, 12)
        for y in range(0, H, ts[1]):
            for x in range(x0, x0 + bw, ts[0]):
                k = r.normal(1, .035); d.rectangle([x, y, x + ts[0] - 2, y + ts[1] - 2], fill=tuple(int(min(255, v * k)) for v in w))
        d.rectangle([x0, 0, x0 + 10, H], fill=tuple(int(v * .7) for v in w))
        for f in range(3):
            y0 = f * fh
            d.rectangle([x0, y0 + fh - 34, x0 + bw, y0 + fh], fill=tuple(int(v * .82) for v in w)); d.rectangle([x0, y0 + fh - 36, x0 + bw, y0 + fh - 32], fill=(90, 88, 84))
            if f == 2:
                sx0, sx1 = x0 + 60, x0 + bw - 60; g = [(150, 156, 158), (116, 128, 132), (160, 150, 136), (98, 118, 112)][b]
                d.rectangle([sx0 - 14, y0 + 40, sx1 + 14, H], fill=(70, 70, 70))
                for y in range(y0 + 90, H, 14): d.rectangle([sx0, y, sx1, y + 9], fill=tuple(int(v * r.uniform(.94, 1.04)) for v in g)); d.line([sx0, y + 11, sx1, y + 11], fill=tuple(int(v * .55) for v in g), width=3)
                d.rectangle([sx0 - 6, y0 + 40, sx1 + 6, y0 + 92], fill=(188, 188, 184)); continue
            for wx, ww in ((x0 + 46, 190), (x0 + 280, 180)):
                y1, y2 = y0 + 110, y0 + 350; d.rectangle([wx - 12, y1 - 12, wx + ww + 12, y2 + 14], fill=(210, 210, 206)); d.rectangle([wx, y1, wx + ww, y2], fill=(44, 54, 60))
                for y in range(y1, y2): k = (y - y1) / (y2 - y1); d.line([wx, y, wx + ww, y], fill=(int(lerp(120, 34, k)), int(lerp(138, 44, k)), int(lerp(150, 50, k))))
                if r.random() < .6: d.polygon([(wx, y1), (wx + ww * .4, y1), (wx + ww * .3, y2), (wx, y2)], fill=(176, 166, 146))
                d.rectangle([wx + ww // 2 - 5, y1, wx + ww // 2 + 5, y2], fill=(196, 198, 196))
                if b != 2:
                    for gx in range(wx - 8, wx + ww + 9, 22): d.line([gx, y1 - 6, gx, y2 + 6], fill=(150, 150, 146), width=4)
                    for gy in range(y1, y2 + 7, 60): d.line([wx - 8, gy, wx + ww + 8, gy], fill=(150, 150, 146), width=4)
                d.rectangle([wx - 14, y2 + 14, wx + ww + 14, y2 + 24], fill=(120, 116, 108))
            if r.random() < .75: ax = x0 + 330; d.rectangle([ax, y0 + 385, ax + 120, y0 + 455], fill=(214, 212, 204)); d.ellipse([ax + 20, y0 + 392, ax + 76, y0 + 448], fill=(90, 92, 92))
            if b in (0, 3):
                d.rectangle([x0 + 30, y0 + 380, x0 + 300, y0 + 470], fill=tuple(int(v * .9) for v in w))
                for gx in range(x0 + 34, x0 + 300, 16): d.line([gx, y0 + 330, gx, y0 + 380], fill=(120, 124, 122), width=4)
                for _ in range(120): px, py = x0 + 40 + r.random() * 250, y0 + 380 - abs(r.normal()) * 36; d.ellipse([px, py, px + 14, py + 10], fill=(int(40 + r.random() * 40), int(80 + r.random() * 50), 40))
    a = np.asarray(im, np.float32) / 255; st = nd.gaussian_filter1d(np.random.default_rng(4).random((1, W)), 3, axis=1); st = (st - st.min()) / np.ptp(st); m = nd.zoom(fnoise(512, 512, 2.2, 41, 3), (H / 512, W / 512), order=1)
    y = (np.arange(H) % fh / fh)[:, None]; a *= (1 - .38 * np.clip(st * 1.5 - .75, 0, 1) * (1 - y) ** .6 * m - .16 * m)[..., None]
    save("facade.webp", np.asarray(Image.fromarray((a * 255).clip(0, 255).astype(np.uint8)).resize((1024, 768), Image.LANCZOS), np.float32) / 255, 82)

def misc():
    S = 256; y, x = np.mgrid[-1:1:256j, -1:1:256j]; rr = np.hypot(x, y); n = fnoise(S, S, 2.4, 77, 2); n2 = fnoise(S, S, 1.8, 78, 6)
    a = np.clip(1.05 - rr * 1.1 - (1 - (n * .6 + n2 * .4)) * .75, 0, 1) ** 1.1 * np.clip((1 - rr) * 4, 0, 1); a /= a.max()
    im = np.dstack([np.ones((S, S, 3)) * (.82 + .18 * n2)[..., None], a]); Image.fromarray((im * 255).astype(np.uint8)).save(OUT / "puff.webp", quality=86, exact=True)
    h = fnoise(256, 256, 2.6, 60, 2, 40) * .75 + fnoise(256, 256, 1.8, 61, 8, 80) * .25; n = normal(h, 9); save("water_n.webp", n * .5 + .5, 92)

want = sys.argv[1:] or ["ground", "sky", "cards", "facade", "misc"]
for w in want: {"ground": ground, "sky": skies, "cards": cards, "facade": facade, "misc": misc}[w]()
