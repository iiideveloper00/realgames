"""植物葉片圖集 public/tex/leaves.webp（2048，4x4 格，每格 512；見 CELLS）"""
import numpy as np, cv2
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
OUT = Path(__file__).resolve().parent.parent / "public/tex"
SS = 3
# 名稱: (欄, 列, 寬格, 高格)
CELLS = dict(palm=(0,0,1,2), fern=(1,0,1,2), cedar=(2,0,1,1), cypress=(2,1,1,1), bamboo=(3,0,1,1), broad=(3,1,1,1), under=(0,2,2,1), grass=(0,3,2,1), tea=(2,2,1,1), azalea=(2,3,1,1), banana=(3,2,1,2))
class C:
    """座標：x -w/2..w/2、y 0(底)..h（單位＝512 像素格）"""
    def __init__(s, w, h, seed): s.w, s.h = w, h; s.k = 512 * SS; s.im = np.zeros((h * s.k, w * s.k, 4), np.float32); s.r = np.random.default_rng(seed)
    def P(s, p): p = np.asarray(p, float); return np.stack([(p[..., 0] + s.w / 2) * s.k, (s.h - p[..., 1]) * s.k], -1)
    def poly(s, p, c): cv2.fillPoly(s.im, [(s.P(p) * 16).round().astype(np.int32)], (*np.clip(c, 0, 1).tolist(), 1.), cv2.LINE_8, 4)
    def curve(s, p, a, L, bend, n=8):
        """a：角度（90＝向上），bend：每單位長度轉彎"""
        t = np.linspace(0, 1, n + 1); A = np.radians(a) + np.radians(bend) * t; d = np.stack([np.cos(A), np.sin(A)], 1) * L / n
        return np.concatenate([[p], np.asarray(p) + np.cumsum(d[:-1], 0)])
    def tube(s, q, w0, w1, c):
        d = np.gradient(q, axis=0); d /= np.linalg.norm(d, axis=1)[:, None] + 1e-9; n = np.stack([-d[:, 1], d[:, 0]], 1); w = np.linspace(w0, w1, len(q))[:, None] / 2
        s.poly(np.concatenate([q + n * w, (q - n * w)[::-1]]), np.asarray(c) * .75); s.poly(np.concatenate([q + n * w * .8, q[::-1]]), np.asarray(c) * 1.15)
    def leaf(s, p, a, L, W, c, bend=0, prof=.45, n=8, tip=.1, rib=True, fold=.16):
        q = s.curve(p, a, L, bend, n); t = np.linspace(0, 1, n + 1); d = np.gradient(q, axis=0); d /= np.linalg.norm(d, axis=1)[:, None] + 1e-9; nr = np.stack([-d[:, 1], d[:, 0]], 1)
        w = (W / 2 * np.sin(np.pi * t ** prof) ** .8)[:, None]; w[0] = 0; c = np.asarray(c)
        for i in range(n):
            g = .78 + .34 * t[i] + tip * t[i] ** 3; s.poly([q[i], q[i + 1], q[i + 1] + nr[i + 1] * w[i + 1], q[i] + nr[i] * w[i]], c * g * (1 + fold)); s.poly([q[i], q[i + 1], q[i + 1] - nr[i + 1] * w[i + 1], q[i] - nr[i] * w[i]], c * g * (1 - fold))
        if rib and W * s.k > 9: s.tube(q, W * .09, W * .02, c * 1.35 + .04)
        return q
    def v(s, c, k=.12): return np.array(c) / 255 * s.r.uniform(1 - k, 1 + k) + s.r.normal(0, .008, 3)
def palm():
    s = C(1, 2, 1); r = s.r; q = s.curve((0, .01), 90, 1.93, 4, 40)
    for i in list(range(3, 40)) + [40]:
        t = i / 40; L = .47 * np.sin(np.pi * (.14 + .8 * t) ** .8) ** .7
        for sd in (-1, 1): s.leaf(q[i], 90 - sd * (62 - 34 * t + r.normal() * 4), L * r.uniform(.92, 1.06), .046, s.v([72, 110, 44]), -sd * r.uniform(20, 50), .55, tip=.15)
    s.tube(q, .034, .006, [.52, .56, .26]); return s
def fern():
    s = C(1, 2, 2); r = s.r; q = s.curve((0, .01), 90, 1.93, -5, 52)
    for i in range(5, 52):
        t = i / 52; L = .46 * np.sin(np.pi * (.1 + .88 * t) ** .85) ** .75
        for sd in (-1, 1):
            a = 90 - sd * (72 - 26 * t + r.normal() * 3); w = s.curve(q[i], a, L, sd * 12, 22); cc = s.v([82, 120, 42], .1)
            for j in range(1, 22):
                l = .052 * (1 - (j / 23) ** 1.6) * (.6 + .6 * np.sin(np.pi * min(1, j / 8 + .2)))
                for e in (-1, 1): s.leaf(w[j], a + e * 66, max(l, .008), .015, cc * r.uniform(.88, 1.1), 0, .6, 3, rib=False)
            s.tube(w, .006, .002, cc * .8)
    s.tube(q, .024, .005, [.3, .24, .12]); return s
def spray(s, p, a, L, c, lv, droop):
    """柳杉：下垂的針葉小枝"""
    r = s.r; n = max(6, int(L * 60)); q = s.curve(p, a, L, droop, n)
    if lv:
        for i in range(2, n, 2):
            t = i / n
            for sd in (-1, 1): spray(s, q[i], a + droop * t + sd * r.uniform(32, 55), L * .42 * (1 - t * .75) * r.uniform(.7, 1.15), c * r.uniform(.8, 1.15), lv - 1, droop * .5)
    for i in range(1, n + 1):
        t = i / n; aa = a + droop * t
        for sd in (-1, 1):
            for _ in range(2): s.leaf(q[i], aa + sd * r.uniform(18, 46), .034 * r.uniform(.7, 1.1), .0062, c * (.72 + .5 * t) * r.uniform(.8, 1.2), -sd * 25, .6, 3, rib=False, fold=.25)
def cedar():
    s = C(1, 1, 3); r = s.r; q = s.curve((0, .0), 90, .96, 6, 24); s.tube(q, .03, .008, [.32, .22, .15])
    for ly in range(2):
        for i in range(2, 25):
            t = i / 24
            for sd in (-1, 1): spray(s, q[i], 90 - sd * (66 - 34 * t + r.normal() * 7), .46 * (1 - t * .82) * r.uniform(.75, 1.08) * (.55 + .45 * min(1, t * 4)), s.v([48, 78, 40] if ly == 0 else [70, 100, 48]) * (.7 if ly == 0 else 1), 1, -sd * r.uniform(15, 45))
    return s
def flat(s, p, a, L, c, lv):
    """檜木鱗葉：扁平羽狀分枝"""
    r = s.r; n = max(4, int(L * 46)); q = s.curve(p, a, L, r.normal() * 14, n)
    if lv:
        for i in range(1, n):
            t = i / n
            for sd in (-1, 1):
                if r.random() < .92: flat(s, q[i], a + sd * r.uniform(34, 50), L * .5 * (1 - t * .72) * r.uniform(.75, 1.2), c * r.uniform(.86, 1.12), lv - 1)
    s.tube(q, .0135, .0085, c * (.85 + .1 * (2 - lv)))
def cypress():
    s = C(1, 1, 4); r = s.r; q = s.curve((0, 0), 90, .9, -8, 16); s.tube(q, .032, .008, [.36, .24, .17])
    for ly in range(2):
        for i in range(2, 17):
            t = i / 16
            for sd in (-1, 1): flat(s, q[i], 90 - sd * (64 - 40 * t + r.normal() * 8), .46 * (1 - t * .75) * r.uniform(.75, 1.05), s.v([58, 92, 52] if ly else [36, 60, 36]), 2)
    return s
def bamboo():
    s = C(1, 1, 5); r = s.r; q = s.curve((0, 0), 90, .8, -16, 14)
    for ly in range(3):
        for i in range(2, 15):
            for sd in (-1, 1):
                w = s.curve(q[i], 90 - sd * r.uniform(25, 75), r.uniform(.12, .34) * (1.2 - i / 20), -sd * 30, 5); s.tube(w, .006, .003, [.45, .52, .26])
                for k in range(5): a = r.uniform(-1, 1) * 60 - 90 * (.35) + (0 if sd > 0 else 0); s.leaf(w[r.integers(2, 6)], 90 - sd * r.uniform(60, 165), r.uniform(.13, .23), .027, s.v([98, 132, 56]) * (.62 + .2 * ly), -sd * r.uniform(5, 35), .5, 6)
    s.tube(q, .016, .006, [.5, .56, .28]); return s
def broad(cl=((74, 104, 44), (98, 126, 56)), seed=6, n=1500, L=.085, W=.042):
    s = C(1, 1, seed); r = s.r
    for a in np.linspace(35, 145, 8): s.tube(s.curve((0, 0), a, .72, r.normal() * 20, 8), .022, .006, [.34, .26, .19])
    for i in range(n):
        th = r.uniform(0, np.pi); R = .41 * np.sqrt(r.random()); th *= 2; w = 1 + .09 * np.sin(th * 5 + seed) + .06 * np.sin(th * 9); p = (R * np.cos(th) * w, .5 + R * np.sin(th) * w); f = i / n; b = .5 + .5 * f + .22 * (p[1] - .5)
        s.leaf(p, r.uniform(0, 360), L * r.uniform(.7, 1.15), W * r.uniform(.8, 1.1), s.v(cl[r.integers(2)]) * b, r.normal() * 25, .7, 5)
    return s
def under():
    s = C(2, 1, 7); r = s.r
    for f in range(26):
        a = r.uniform(18, 162); L = r.uniform(.6, 1.08) * (.72 + .28 * abs(np.cos(np.radians(a)))); sd = np.sign(np.cos(np.radians(a))) or 1; q = s.curve((r.normal() * .05, 0), a + sd * 0 + (90 - a) * .35, L, -sd * r.uniform(40, 85), 30); c = s.v([86, 122, 46]) * (.55 + .5 * f / 26)
        for i in range(3, 31):
            t = i / 30; d = q[i] - q[i - 1]; aa = np.degrees(np.arctan2(d[1], d[0]))
            for e in (-1, 1): s.leaf(q[i], aa + e * 68, .1 * np.sin(np.pi * (.12 + .85 * t)) ** .8, .021, c * r.uniform(.9, 1.1), 0, .5, 4, rib=False)
        s.tube(q, .009, .003, c * .7)
    for _ in range(5):
        a = r.uniform(45, 135); q = s.curve((r.normal() * .08, 0), a, r.uniform(.3, .55), 0, 6); s.tube(q, .014, .009, [.36, .48, .24]); s.leaf(q[-1], a - 90 + r.uniform(-50, 50), .26, .19, s.v([66, 108, 50]), 10, .55, 10)
    return s
def grass():
    s = C(2, 1, 8); r = s.r
    for i in range(330):
        a = 90 + r.normal() * 24; sd = 1 if a < 90 else -1; f = i / 330; c = np.array([116, 128, 60]) / 255 * (1 - f * .3) + np.array([176, 158, 100]) / 255 * f * .3; s.leaf((r.normal() * .16, 0), a, r.uniform(.45, 1.05), .013, c * (.5 + .5 * f) * r.uniform(.85, 1.15), -sd * r.uniform(5, 85), .35, 9, tip=.35, rib=False)
    for _ in range(9):
        a = 90 + r.normal() * 13; q = s.curve((r.normal() * .1, 0), a, r.uniform(.72, .8), (90 - a) * -1, 14); s.tube(q, .006, .004, [.6, .55, .35])
        for k in range(110): t = r.uniform(0, 1); i = 9 + int(t * 5); s.leaf(q[i], a + r.normal() * 30, .085 * (1.1 - t * .6), .0035, np.array([.74, .69, .58]) * r.uniform(.8, 1.12), r.normal() * 40, .5, 4, rib=False)
    return s
def tea(): return broad(((58, 92, 34), (112, 146, 58)), 9, 1700, .07, .03)
def azalea():
    s = broad(((66, 88, 44), (88, 108, 54)), 10, 1100, .07, .026); r = s.r
    for _ in range(60):
        th = r.uniform(0, 6.28); R = .42 * np.sqrt(r.random()); p = np.array([R * np.cos(th), .5 + R * np.sin(th)]); c = np.array([[.93, .82, .86], [.88, .62, .72]][r.integers(2)]) * r.uniform(.85, 1.05)
        for k in range(5): s.leaf(p, k * 72 + r.uniform(0, 30), .036, .032, c, 0, .75, 5, rib=False, fold=.06)
    return s
def banana():
    s = C(1, 2, 11); r = s.r; q = s.curve((0, .01), 90, 1.92, 5, 60)
    for i in range(10, 60):
        t = (i - 10) / 50; L = .43 * np.sin(np.pi * (.08 + .88 * t) ** .75) ** .6
        for sd in (-1, 1): c = s.v([98, 134, 50], .05); s.poly([q[i], q[i + 1] if i < 59 else q[i], q[min(i + 1, 60)] + np.array([sd * L, .13 + r.normal() * .008]), q[i] + np.array([sd * L * r.uniform(.96, 1), .105 + (r.random() > .8) * .02])], c * (1.05 if sd > 0 else .88))
    s.tube(q, .042, .008, [.62, .68, .36]); return s
def run(n):
    s = globals()[n](); im = cv2.resize(s.im, (s.w * 512, s.h * 512), interpolation=cv2.INTER_AREA); a = im[..., 3:]; c = im[..., :3] / np.maximum(a, 1e-4)
    f, w = c * a, a.copy()                        # 顏色往透明處擴張，mipmap 才不會出現黑邊
    out = c.copy(); done = a[..., 0] > .5
    for sg in (2, 5, 14, 60): b = cv2.GaussianBlur(f, (0, 0), sg); bw = cv2.GaussianBlur(w[..., 0], (0, 0), sg)[..., None]; m = ~done & (bw[..., 0] > .02); out[m] = (b / np.maximum(bw, 1e-4))[m]; done |= m
    out[~done] = (f.sum((0, 1)) / w.sum()); return n, np.concatenate([np.clip(out, 0, 1), a], -1)
if __name__ == "__main__":
    atlas = np.zeros((2048, 2048, 4), np.float32)
    with ProcessPoolExecutor(6) as ex:
        for n, im in ex.map(run, CELLS): x, y, w, h = CELLS[n]; atlas[y * 512:(y + h) * 512, x * 512:(x + w) * 512] = im; print(n, "coverage", (im[..., 3] > .5).mean().round(2))
    cv2.imwrite(str(OUT / "leaves.webp"), (np.concatenate([atlas[..., 2::-1], atlas[..., 3:]], -1) * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 84])
