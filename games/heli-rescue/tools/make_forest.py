"""離線畫山谷用的貼圖：從上往下看的林冠（底色＋法線，可無縫拼接）與樹的立牌（闊葉×2、柳杉、檳榔）。 → .tmp/land/"""
from pathlib import Path
import numpy as np, cv2
from scipy.ndimage import gaussian_filter
from PIL import Image
OUT = Path(__file__).resolve().parent.parent / '.tmp/land'; OUT.mkdir(parents=True, exist_ok=True)
r = np.random.default_rng(5)
# ---- 林冠：40 公尺一格 ----
N, S = 1024, 40.0; px = N / S; H = np.zeros((N, N), np.float32); C = np.zeros((N, N, 3), np.float32); yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)
def wrapn(sig, seed): return (lambda a: (a - a.mean()) / a.std())(gaussian_filter(np.random.default_rng(seed).standard_normal((N, N)).astype(np.float32), sig, mode='wrap'))
leaf, clump, tuft = wrapn(1.3, 1), wrapn(4.5, 2), wrapn(11, 3)
P = []
while len(P) < 230:
    q = r.random(2) * S; R = 1.5 + 2.1 * r.random()**1.5
    if all(np.hypot(*(((q - p[0] + S / 2) % S) - S / 2)) > (R + p[1]) * .56 for p in P): P.append((q, R))
for q, R in P:
    top = R * (1.1 + .9 * r.random()) + 2.2 * r.random(); hue = r.random(); base = np.array([.050, .088, .026]) * (1 - hue) + np.array([.098, .128, .036]) * hue; base = base * (.75 + .5 * r.random()); base = np.array([.115, .105, .035]) if r.random() < .03 else base
    dx = ((xx / px - q[0] + S / 2) % S) - S / 2; dy = ((yy / px - q[1] + S / 2) % S) - S / 2; a = np.arctan2(dy, dx); ph = r.random(3) * 6.28
    rr = np.hypot(dx, dy) / (R * (1 + .10 * np.sin(a * 5 + ph[0]) + .07 * np.sin(a * 9 + ph[1]) + .05 * tuft)); k = np.clip(1 - rr * rr, 0, 1); h = top * k**.5 + .42 * clump * k**.3 + .16 * leaf
    m = (rr < 1) & (h > H); H[m] = h[m]; t = np.clip(k, 0, 1)**.45; c = base[None, :] * (.52 + .62 * t[m] + .15 * clump[m] + .13 * leaf[m])[:, None]; C[m] = c
g = H <= 0; C[g] = np.array([.020, .028, .012]) * (1 + .3 * leaf[g])[:, None]
occ = np.clip((H - gaussian_filter(H, 14, mode='wrap')) * .30 + .82, .30, 1.12); C *= occ[..., None]
Hs = gaussian_filter(H, .8, mode='wrap'); gx = (np.roll(Hs, -1, 1) - np.roll(Hs, 1, 1)) * px / 2; gy = (np.roll(Hs, -1, 0) - np.roll(Hs, 1, 0)) * px / 2; n = 1 / np.sqrt(1 + (gx * gx + gy * gy) * .22); s = .47
srgb = lambda c: (np.clip(c, 0, 1)**(1 / 2.2) * 255 + .5).astype(np.uint8)
C *= .085 / C.mean(); Image.fromarray(srgb(C * 1.6)[::-1]).save(OUT / 'leaf_c.png'); Image.fromarray(np.dstack([127.5 - gx * s * n * 127.5, 127.5 - gy * s * n * 127.5, n * 127.5 + 127.5]).clip(0, 255).astype(np.uint8)[::-1]).save(OUT / 'leaf_n.png')
# ---- 樹的立牌：一千多團葉子由後往前疊，上面亮、裡面暗 ----
W, HT, Q = 256, 320, 2
def sheet(kind, seed):
    r = np.random.default_rng(seed); w, h = W * Q, HT * Q; im = np.zeros((h, w, 3), np.float32); al = np.zeros((h, w), np.uint8); bark = (.105, .085, .065)
    def line(a, b, t0, t1, c=bark):
        for i in range(16):
            u, v = i / 16, (i + 1) / 16; p, q = (int(a[0] + (b[0] - a[0]) * u), int(a[1] + (b[1] - a[1]) * u)), (int(a[0] + (b[0] - a[0]) * v), int(a[1] + (b[1] - a[1]) * v)); th = max(1, int(t0 + (t1 - t0) * u)); k = .8 + .4 * r.random(); cv2.line(im, p, q, [x * k for x in c], th, cv2.LINE_AA); cv2.line(al, p, q, 255, th)
    L = []; cx = w / 2; gr = h - 4
    if kind < 2:                                                                 # 闊葉
        top = h * (.06 if kind else .12); ch = (gr - top) * (.74 if kind else .70); cy = top + ch / 2; cw = w * (.40 if kind else .46)
        line((cx, gr), (cx + 6, cy), 20, 9)
        for _ in range(7): a = r.uniform(-1.1, 1.1); line((cx, gr - (gr - cy) * r.uniform(.45, .9)), (cx + np.sin(a) * cw * .8, cy - np.cos(a) * ch * .25), 8, 2)
        # 樹冠：先決定幾個大枝團，再在每個大團表面長出小葉團，輪廓自然不規則、中間不會空
        big = [(0, 0, 0, .62)] + [(np.cos(a) * .52 * r.uniform(.7, 1.15), np.sin(a) * .46 * r.uniform(.7, 1.1), r.uniform(-.5, .5), r.uniform(.30, .46)) for a in np.arange(8 if kind else 10) / (8 if kind else 10) * 6.283 + r.random()]
        for bx, by, bz, br in big:
            for _ in range(int(95 * br)):
                a, u = r.random() * 6.283, r.uniform(-1, 1); q = (1 - u * u)**.5; x, y, z = bx + np.cos(a) * q * br, by + np.sin(a) * q * br * .9, bz + u * br; L.append((z, cx + x * cw, cy + y * ch * .52, r.uniform(.075, .135) * w * .5, r.uniform(.78, 1.22)))
        L.sort(); base = np.array([.080, .118, .034]) if kind else np.array([.056, .098, .034])
        for z, x, y, R, b in L:
            ht = (y - cy) / (ch * .52)
            for _ in range(46):
                a, q = r.random() * 6.283, r.random()**.5; dx, dy = np.cos(a) * q, np.sin(a) * q; nz = (1 - q * q)**.5; lt = .30 + .70 * max(0, -dy * .70 + nz * .45 + .12); lt *= .42 + .58 * np.clip(.62 + z * .55 - ht * .42, 0, 1.3); c = base * b * lt * r.uniform(.65, 1.5) * 2.1; p = (int(x + dx * R * 1.25), int(y + dy * R)); ax2 = (int(r.uniform(2, 5)), int(r.uniform(1, 3))); an = r.random() * 180
                cv2.ellipse(im, p, ax2, an, 0, 360, c.tolist(), -1, cv2.LINE_AA); cv2.ellipse(al, p, ax2, an, 0, 360, 255, -1)
    elif kind == 2:                                                              # 柳杉
        line((cx, gr), (cx, h * .04), 13, 2)
        for i in range(44):
            v = i / 43; y = h * (.90 - .86 * v); half = w * .30 * (1 - v)**.8 * r.uniform(.72, 1.1) + 5
            for sd in (-1, 1):
                for _ in range(56):
                    u = r.random()**.8; x = cx + sd * u * half; yy2 = y + u * half * .34 + r.normal() * 7; c = np.array([.046, .085, .036]) * (.45 + 1.05 * u + .35 * v) * r.uniform(.7, 1.4) * 1.9; p = (int(x), int(yy2)); a2 = (int(r.uniform(4, 9)), 2); an = sd * r.uniform(12, 50); cv2.ellipse(im, p, a2, an, 0, 360, c.tolist(), -1, cv2.LINE_AA); cv2.ellipse(al, p, a2, an, 0, 360, 255, -1)
    else:                                                                        # 檳榔
        line((cx, gr), (cx + 5, h * .30), 9, 6, (.23, .22, .19)); line((cx + 5, h * .30), (cx + 5, h * .24), 9, 8, (.10, .16, .05))
        for i in range(15):
            a = -np.pi / 2 + (i - 7) / 7 * 1.75; Ln = w * r.uniform(.36, .46); p0 = np.array([cx + 5, h * .235]); pts = [p0 + np.array([np.cos(a) * Ln * u, np.sin(a) * Ln * u * .8 + 95 * u**2.1]) for u in np.linspace(0, 1, 26)]
            for j in range(25):
                p, q = pts[j], pts[j + 1]; cv2.line(im, tuple(int(v) for v in p), tuple(int(v) for v in q), (.12, .17, .06), 2, cv2.LINE_AA); cv2.line(al, tuple(int(v) for v in p), tuple(int(v) for v in q), 255, 2)
                for sd in (-1, 1): e = p + np.array([sd * 9 * np.sin(j / 25 * 3.0 + .15), 21 * np.sin(j / 25 * 3.0 + .15)]); c = np.array([.075, .125, .038]) * r.uniform(.6, 1.5) * 1.5; cv2.line(im, tuple(int(v) for v in p), tuple(int(v) for v in e), c.tolist(), 2, cv2.LINE_AA); cv2.line(al, tuple(int(v) for v in p), tuple(int(v) for v in e), 255, 2)
    fill = im.copy(); m = (al > 0).astype(np.float32)                            # 去背邊緣往外長色，縮小後不會有黑邊
    for sg in (2, 6, 18): b = gaussian_filter(im * m[..., None], (sg, sg, 0)); q = gaussian_filter(m, sg)[..., None]; fill = np.where((m[..., None] > 0) | (fill.sum(2, keepdims=True) > 0), fill, np.where(q > .004, b / np.maximum(q, 1e-4), 0))
    im = cv2.resize(fill, (W, HT), interpolation=cv2.INTER_AREA); a = cv2.resize(al, (W, HT), interpolation=cv2.INTER_AREA); return np.dstack([srgb(im * 1.6), a])
Z = np.concatenate([sheet(k, 20 + k) for k in range(4)], 1); Z = np.concatenate([Z, np.zeros((512 - HT, 1024, 4), np.uint8)], 0); Image.fromarray(Z).save(OUT / 'tree.png')
bg = np.full((HT, 1024, 3), (150, 170, 190), np.uint8); a = Z[:HT, :, 3:] / 255; T = (Z[:HT, :, :3] * a + bg * (1 - a)).astype(np.uint8); L2 = np.array(Image.open(OUT / 'leaf_c.png').resize((512, 512))); N2 = np.array(Image.open(OUT / 'leaf_n.png').resize((512, 512))); Image.fromarray(np.concatenate([T, np.concatenate([L2, N2], 1)], 0)).save(OUT / 'forest_view.png')
