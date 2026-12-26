"""程序化產生全部地面與人造物貼圖：先做高度場，再推出顏色、凹處遮蔽與法線，四邊無縫。葉子用本地產圖去背。
python tools/prep_tex.py [名稱...]    地面法線貼圖：RG=法線、B=高度；艙板類是標準法線貼圖"""
import sys, numpy as np
from numba import njit, prange
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
R = Path(__file__).resolve().parent.parent; RAW = R / "art/raw"; OUT = R / "public/tex"; N = 1024
Y, X = np.mgrid[0:N, 0:N].astype(np.float64)
G = lambda a, s: gaussian_filter(a, s, mode="wrap")
nz = lambda a: (a - a.mean()) / (a.std() + 1e-9)
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(seed, *oct):      # [(尺度px, 權重)...]
    r = np.random.default_rng(seed); s = 0
    for sc, w in oct:
        k = max(2, int(round(N / sc))); g = r.normal(size=(k, k)); s = s + w * map_coordinates(g, [Y / N * k, X / N * k], order=3, mode="grid-wrap")
    return nz(s)
fb = lambda seed, top, n=6, g=.55: noise(seed, *[(top / 2**i, g**i) for i in range(n)])
warp = lambda a, dx, dy: map_coordinates(a, [Y + dy, X + dx], order=1, mode="grid-wrap")
@njit(parallel=True, cache=True)
def worley(px, py, pts, n, g):
    f1 = np.empty((n, n)); f2 = np.empty((n, n)); ID = np.empty((n, n), np.int64); c = n / g
    for j in prange(n):
        for i in range(n):
            x, y = px[j, i] / c, py[j, i] / c; xi, yi = int(np.floor(x)), int(np.floor(y)); a = b = 1e9; q = 0
            for v in range(-2, 3):
                for u in range(-2, 3):
                    k = ((yi + v) % g) * g + ((xi + u) % g); dx, dy = xi + u + pts[k, 0] - x, yi + v + pts[k, 1] - y; d = (dx * dx + dy * dy) ** .5
                    if d < a: b = a; a = d; q = k
                    elif d < b: b = d
            f1[j, i] = a; f2[j, i] = b; ID[j, i] = q
    return f1, f2, ID
def cells(seed, g, w=0., ws=60): r = np.random.default_rng(seed); dx, dy = (noise(seed + 1, (ws, 1), (ws / 3, .4)) * w, noise(seed + 2, (ws, 1), (ws / 3, .4)) * w) if w else (0, 0); return worley(X + dx, Y + dy, r.uniform(size=(g * g, 2)), N, g)
def pebbles(h, alb, seed, count, rmin, rmax, colors, dust, alpha=1.9):
    """把大小呈冪次分布的石子放上高度場；石子頂面沾塵，邊緣留陰影"""
    r = np.random.default_rng(seed); ao = np.zeros((N, N)); rad = np.minimum(rmin * (1 + r.pareto(alpha, count)), rmax); rad.sort()
    for q in rad:
        cx, cy = r.uniform(0, N, 2); m = int(q * 2.4) + 3; ii = np.arange(-m, m + 1); u, v = np.meshgrid(ii, ii); a = r.uniform(0, 6.28); e = r.uniform(.62, 1); c, s = np.cos(a), np.sin(a); x, y = (u * c + v * s) / q, (-u * s + v * c) / (q * e)
        k = r.integers(5, 9); an = np.sort(r.uniform(0, 6.28, k)) ; an = an * .5 + np.arange(k) / k * 3.14159 * 2 * .5 + a; rr = r.uniform(.72, 1, k); d = np.max([(x * np.cos(t) + y * np.sin(t)) / q_ for t, q_ in zip(an, rr)] + [np.hypot(x, y) / 1.08], 0)
        jx, jy = (np.int64(cx) + ii) % N, (np.int64(cy) + ii) % N; ix = np.ix_(jy, jx); inside = d < 1; tilt = 1 + r.uniform(-.28, .28) * x + r.uniform(-.28, .28) * y; top = np.minimum(np.clip((1 - d) * 2.1, 0, 1) ** .75, .82 + .1 * np.abs(np.sin(x * 2.3 + a))) * q * .55 * tilt
        base = h[ix]; h[ix] = np.where(inside, np.maximum(base, base * .4 + top), base); shade = np.clip(1.5 - d, 0, 1) * np.clip((d - .9) * 9, 0, 1); ao[ix] = np.maximum(ao[ix] * (~inside), shade * min(1, q / 5) * .62)
        col = np.array(colors[r.integers(len(colors))]) * r.uniform(.75, 1.25); du = np.clip(r.uniform(-.1, .5) + .25 * (top / (q * .62)) + .1 * np.sin(x * 9) * np.sin(y * 8), 0, .75)[..., None]; cc = (col * (1 - du) + np.array(dust) * du) * (.72 + .32 * np.clip(top / (q * .5), 0, 1))[..., None]
        w = np.clip((1 - d) * q * .9, 0, 1)[..., None]; alb[ix] = alb[ix] * (1 - w) + cc * w
    return h, alb * (1 - ao)[..., None]
def save(name, alb, h=None, ns=1., size=N, ground=True, q=86):
    a = np.clip(alb, 0, 1) ** (1 / 2.2); Image.fromarray((a * 255 + .5).astype(np.uint8)).resize((size, size), Image.LANCZOS).save(OUT / f"{name}.webp", quality=q, method=5)
    if h is None: return
    gx, gy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * .5 * ns, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * .5 * ns; l = np.sqrt(gx**2 + gy**2 + 1); b = np.clip(.5 + nz(h) * .16, 0, 1) if ground else .5 / l + .5
    Image.fromarray((np.stack([-gx / l * .5 + .5, -gy / l * .5 + .5, b], -1) * 255 + .5).astype(np.uint8)).resize((size, size), Image.LANCZOS).save(OUT / f"{name}_n.webp", quality=90, method=5)
C = lambda *c: np.array(c); DU = (.335, .150, .070); BAS = [(.085, .062, .050), (.12, .085, .065), (.062, .050, .045), (.17, .11, .078)]
mixc = lambda a, b, t: a * (1 - t[..., None]) + b * t[..., None]
def regolith():
    h = fb(1, 260, 7, .56) * 3.2 + noise(4, (3, 1), (1.6, .8)) * .42; t = sst(-1.2, 1.4, fb(2, 200, 6)); a = mixc(C(.255, .108, .050), C(.375, .176, .086), t) * (1 + .055 * noise(5, (2, 1), (1.3, .8)))[..., None]
    h, a = pebbles(h, a, 6, 5200, 1.5, 27, BAS, DU); save("regolith", a * (1 + np.clip((h - G(h, 5)) * .05, -.25, .2))[..., None], h, .75)
def bedrock():
    f1, f2, i = cells(11, 6, 16, 90); g1, g2, k = cells(17, 15, 9, 40); r = np.random.default_rng(3); lv = r.uniform(-1, 1, 36)[i] ; e = f2 - f1; e2 = g2 - g1; ed = sst(.0, .085, e); ed2 = sst(0, .06, e2)
    strat = np.sin(noise(12, (300, 1), (90, .5)) * 5 + fb(13, 60, 4) * .8); h = lv * 3.5 + ed * 9 + ed2 * 2.2 + strat * .8 + fb(14, 120, 7, .6) * 1.7; h = np.where(ed < .5, h * ed * 2 + fb(15, 60, 5) * (1 - ed * 2), h)
    a = mixc(C(.40, .238, .142), C(.51, .345, .222), sst(-1.5, 1.5, fb(16, 170, 6) + lv * .8)) * (1 + .05 * strat + .05 * noise(18, (2, 1), (5, .8)))[..., None]; a = mixc(a, np.broadcast_to(C(*DU) * .8, a.shape), np.clip(1 - ed * .9 - ed2 * .25 + .35 * sst(.5, 2, fb(19, 130, 6)), 0, 1)); h, a = pebbles(h, a, 20, 700, 1.4, 14, BAS, DU)
    save("bedrock", a * (1 + np.clip((h - G(h, 6)) * .035, -.35, .22))[..., None], h, .55)
def rock():
    f1, f2, i = cells(31, 9, 26, 80); rd = 1 - np.abs(fb(32, 210, 7, .6)) * .9; h = rd * 5 + fb(33, 60, 6, .62) * 2.6 + (np.random.default_rng(4).uniform(-1, 1, 81)[i]) * 1.6 * sst(0, .2, f2 - f1); r = np.random.default_rng(5); pit = np.zeros((N, N))
    for q in np.minimum(1.6 * (1 + r.pareto(2.1, 900)), 11):
        cx, cy = r.uniform(0, N, 2); m = int(q) + 2; ii = np.arange(-m, m + 1); u, v = np.meshgrid(ii, ii); d = np.hypot(u, v * r.uniform(1, 1.5)) / q; ix = np.ix_((int(cy) + ii) % N, (int(cx) + ii) % N); pit[ix] = np.maximum(pit[ix], np.clip(1 - d**2, 0, 1) ** .6 * q)
    h -= pit * .8; cav = G(h, 7) - h; a = mixc(C(.092, .068, .056), C(.175, .128, .100), sst(-1.6, 1.6, fb(35, 90, 7, .62))) * (1 + .10 * noise(36, (2, 1), (4, .7)))[..., None]; a = mixc(a, np.broadcast_to(C(*DU), a.shape), np.clip(sst(.4, 3.4, cav) * .62 + .5 * sst(.7, 2.1, fb(37, 240, 6)), 0, .85)); save("rock", a * (1 - np.clip(pit * .09, 0, .55))[..., None], h, .62)
def sand():
    ph = (X * 5 + Y * 19) / N + noise(41, (330, 1), (150, .35)) * .42 + noise(42, (55, 1)) * .05; f = ph % 1; w = np.where(f < .70, sst(0, .70, f), 1 - sst(.70, 1, f)); amp = .75 + .25 * noise(43, (240, 1)); h = G(w * 7.5 * amp, 1.1) + noise(44, (2.2, 1), (1.4, .8)) * .30 + fb(45, 120, 4) * .8
    a = mixc(C(.150, .072, .040), C(.285, .130, .062), sst(.05, .95, w * .8 + .14 * fb(46, 90, 5))) * (1 + .075 * noise(47, (1.5, 1), (2.5, .8)))[..., None]; h, a = pebbles(h, a, 48, 160, 1.2, 6, BAS, DU); save("sand", a, h, .85)
def ice():
    y = Y + fb(51, 420, 5) * 16; r = np.random.default_rng(6); b1 = np.interp((y % N) / N, np.linspace(0, 1, 65), (lambda q: np.append(q, q[0]))(r.uniform(size=64))); b2 = np.interp((y % N) / N, np.linspace(0, 1, 211), (lambda q: np.append(q, q[0]))(r.uniform(size=210) ** 3)); f1, f2, i = cells(52, 5, 40, 160); cr = 1 - sst(0, .035, f2 - f1)
    a = mixc(C(.42, .56, .66), C(.74, .81, .84), np.clip(b1 * .8 + .13 * fb(53, 90, 6), 0, 1)); a = mixc(a, np.broadcast_to(C(.36, .19, .11), a.shape), np.clip(sst(.45, 1, b2) * .9 + .18 * sst(.6, 2, fb(54, 60, 6)), 0, .9)); a = mixc(a, np.broadcast_to(C(.86, .92, .95), a.shape), cr * .5); save("ice", a)
def hull():
    r = np.random.default_rng(8); h = np.zeros((N, N)); tone = np.ones((N, N)); dark = np.zeros((N, N)); S = []
    def split(x, y, w, hh, d):
        if d == 0 or (d < 3 and r.uniform() < .22) or min(w, hh) < 110: S.append((x, y, w, hh)); return
        if (w > hh) ^ (r.uniform() < .15): k = int(w * r.uniform(.32, .68)); split(x, y, k, hh, d - 1); split(x + k, y, w - k, hh, d - 1)
        else: k = int(hh * r.uniform(.32, .68)); split(x, y, w, k, d - 1); split(x, y + k, w, hh - k, d - 1)
    split(0, 0, N, N, 5); d = np.full((N, N), 1e9)
    for x, y, w, hh in S:
        q = np.minimum(np.minimum(X - x, x + w - 1 - X), np.minimum(Y - y, y + hh - 1 - Y)); m = q >= 0; d = np.where(m, q, d); tone[m] *= r.uniform(.90, 1.04); h[m] += r.uniform(-.25, .25)
        for (ax, bx, ay, by) in ((x + 12, x + w - 12, y + 12, y + 12), (x + 12, x + w - 12, y + hh - 12, y + hh - 12), (x + 12, x + 12, y + 12, y + hh - 12), (x + w - 12, x + w - 12, y + 12, y + hh - 12)):
            L = max(bx - ax, by - ay); n = max(1, L // 27)
            for t in range(n + 1):
                cx, cy = ax + (bx - ax) * t / n, ay + (by - ay) * t / n; sl = np.s_[max(0, int(cy) - 5):int(cy) + 6, max(0, int(cx) - 5):int(cx) + 6]; e = np.hypot(X[sl] - cx, Y[sl] - cy); h[sl] += np.clip(1 - (e / 3.6) ** 2, 0, 1) * 1.3; dark[sl] = np.maximum(dark[sl], np.clip(1 - abs(e - 4.2) / 1.3, 0, 1) * .35)
        k = r.uniform()
        if k < .20 and min(w, hh) > 130:      # 檢修蓋
            cx, cy, a, b = x + w / 2, y + hh / 2, w * .28, hh * .28; e = np.maximum(np.abs(X - cx) - a + 14, 0) ** 2 + np.maximum(np.abs(Y - cy) - b + 14, 0) ** 2; e = np.sqrt(e) - 14; h += np.where(e < 0, 1.4, 0) - np.clip(1 - np.abs(e) / 2, 0, 1) * 2; tone = np.where(e < 0, tone * r.uniform(.82, .96), tone); dark = np.maximum(dark, np.clip(1 - np.abs(e) / 2, 0, 1) * .7)
        elif k < .34 and min(w, hh) > 120:    # 散熱百葉
            m = (np.abs(X - x - w / 2) < w * .26) & (np.abs(Y - y - hh / 2) < hh * .24); f = ((Y - y) % 15) / 15; h += np.where(m, (f - .5) * 3.5, 0); dark = np.maximum(dark, np.where(m & (f < .25), .62, 0))
    seam = np.clip(1 - d / 2.4, 0, 1); h -= seam * 3; dark = np.maximum(dark, seam * .78); st = sst(.3, 1.8, noise(61, (26, 1), (9, .5)) + 0) * G(np.roll(seam, 24, 0), (26, 2)) * 5; base = C(.60, .592, .570) * tone[..., None] * (1 + .018 * fb(62, 160, 6))[..., None]; a = base * (1 - dark)[..., None]; a = mixc(a, np.broadcast_to(C(*DU), a.shape), np.clip(st * .5 + .10 * sst(.3, 2, fb(63, 300, 7)), 0, .5)); save("hull", a, G(h, .6), .55, ground=False)
def suit():
    u, v = X * 2 * np.pi / 8, Y * 2 * np.pi / 8; we = np.sin(u) * np.sin(v) * .35; rip = np.maximum(sst(.90, 1, np.cos(X * 2 * np.pi / 64)), sst(.90, 1, np.cos(Y * 2 * np.pi / 64))); wr = 1 - np.abs(fb(71, 330, 5)); h = we + rip * .5 + wr * 5; a = C(.62, .60, .565) * (1 + .05 * we + .04 * rip + .045 * fb(72, 200, 6))[..., None]; a = mixc(a, np.broadcast_to(C(*DU), a.shape), np.clip(.05 + .08 * fb(73, 240, 7), 0, .3)); save("suit", a, h, .5, 512, False)
def foil():
    f1, f2, i = cells(81, 14, 14, 50); g1, g2, k = cells(82, 34, 6, 24); r = np.random.default_rng(9); g = r.normal(size=(196, 2)) * .30; g3 = r.normal(size=(1156, 2)) * .24; h = f1 * 16 + g1 * 6; gx = G(g[i, 0] + g3[k, 0], .8); gy = G(g[i, 1] + g3[k, 1], .8); l = np.sqrt(gx**2 + gy**2 + 1); a = mixc(C(.50, .27, .070), C(.80, .50, .17), sst(-1.4, 1.4, fb(83, 120, 6))); save("foil", a, h, 0, 512, False); Image.fromarray((np.stack([-gx / l * .5 + .5, -gy / l * .5 + .5, .5 / l + .5], -1) * 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save(OUT / "foil_n.webp", quality=90, method=5)
def leaf():
    for name in ("leaf", "leaf2"):
        f = RAW / f"{name}.png"
        if not f.exists(): print("缺", name); continue
        a = np.asarray(Image.open(f).convert("RGB")).astype(np.float32) / 255; al = np.clip((a.max(-1) - .10) * 9, 0, 1); al = gaussian_filter(al, 1); ys, xs = np.where(al > .5); sl = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; a, al = a[sl], al[sl]; fill = np.stack([gaussian_filter(a[..., k] * al, 12) / (gaussian_filter(al, 12) + 1e-3) for k in range(3)], -1); a = np.where(al[..., None] > .6, a, fill); g = a.mean(-1, keepdims=True); a = (g + (a - g) * .72) ** 1.15 * .85
        Image.fromarray((np.dstack([np.clip(a, 0, 1), al]) * 255).astype(np.uint8)).resize((256, 256), Image.LANCZOS).save(OUT / f"{name}.webp", quality=86, method=6)
ALL = dict(regolith=regolith, bedrock=bedrock, rock=rock, sand=sand, ice=ice, hull=hull, suit=suit, foil=foil, leaf=leaf)
for n in sys.argv[1:] or ALL: ALL[n]()
