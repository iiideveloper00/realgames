"""以距離場雕塑第一人稱手套、袖子、救援毯包裹（CPU）。輸出 assets_src/mesh/<名>.npz → simplify.mjs 減面成 public/mesh/<名>.bin
水瞄子座標：前方 -z、上方 +y、公尺。"""
import numpy as np, sys
from pathlib import Path
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter, map_coordinates
R = Path(__file__).resolve().parent.parent; OUT = R / "assets_src/mesh"; OUT.mkdir(parents=True, exist_ok=True)
A = lambda *v: np.array(v, np.float32)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def cap(P, a, b, ra, rb):
    ab = b - a; t = np.clip(((P - a) @ ab) / (ab @ ab), 0, 1); return np.linalg.norm(P - a - t[..., None] * ab, axis=-1) - (ra + (rb - ra) * t), t
def ell(P, c, r, R3=None):
    q = P - c; q = q @ R3 if R3 is not None else q; k0 = np.linalg.norm(q / r, axis=-1); k1 = np.linalg.norm(q / (r * r), axis=-1); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
def chain(P, pts, rs, k=.006):
    d = None
    for i in range(len(pts) - 1): c, _ = cap(P, A(*pts[i]), A(*pts[i + 1]), rs[i], rs[i + 1]); d = c if d is None else smin(d, c, k)
    return d
def noise(shape, s, seed): n = gaussian_filter(np.random.default_rng(seed).standard_normal(shape).astype(np.float32), s); return n / n.std()
def grid(lo, hi, h): ax = [np.arange(l, u, h, np.float32) for l, u in zip(lo, hi)]; return np.stack(np.meshgrid(*ax, indexing="ij"), -1), ax
def mesh(name, F, lo, h, col):
    v, f, n, _ = marching_cubes(F, 0, spacing=(h,) * 3); v = v + A(*lo); g = np.stack(np.gradient(F, h), -1); idx = ((v - A(*lo)) / h).T
    n = np.stack([map_coordinates(g[..., i], idx, order=1) for i in range(3)], 1); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
    c = col(v, n); np.savez(OUT / f"{name}.npz", v=v.astype(np.float32), n=n.astype(np.float32), f=f[:, ::-1].astype(np.uint32), c=np.clip(c, 0, 1).astype(np.float32)); print(name, len(v), len(f), v.min(0).round(3), v.max(0).round(3))
BLK, TAN, GRY = A(.045, .047, .052), A(.42, .27, .13), A(.16, .165, .17)
def right():
    lo, hi, h = (-.075, -.215, -.075), (.115, -.02, .20), .0019; P, _ = grid(lo, hi, h)
    d = ell(P, A(.031, -.100, .046), A(.023, .047, .037)); d = smin(d, chain(P, [(.034, -.104, .066), (.041, -.120, .115)], [.031, .034]), .018)
    fing = None
    for i, (l, r) in enumerate([(1.0, .0142), (1.04, .0146), (1.0, .0140), (.9, .0125)]):
        y = -.060 - i * .0236; z = .0065 * i; f = chain(P, [(.040, y, .030 + z), (.041 * l, y - .001, -.012 + z), (.012, y - .002, -.033 * l + z), (-.016, y - .003, -.031 * l + z), (-.028, y - .003, -.013 + z)], [r * 1.12, r * 1.08, r, r, r * .9], .005); fing = f if fing is None else smin(fing, f, .0035)
    d = smin(d, fing, .010); th = chain(P, [(.020, -.074, .070), (-.012, -.056, .058), (-.031, -.054, .030), (-.034, -.058, .004)], [.0195, .0175, .0155, .0135], .006); d = smin(d, th, .010)
    cuff, t = cap(P, A(.041, -.120, .112), A(.052, -.140, .185), .036, .047); d = smin(d, cuff + .0012 * np.sin(P[..., 2] * 900), .006)
    # 縫線、關節皺摺與厚皮革的不平整
    N = noise(d.shape, 5, 1) * .0011 + noise(d.shape, 1.6, 2) * .00035; d = d + N - .0008 * np.cos(P[..., 2] * 380 + P[..., 0] * 240) * (P[..., 2] < .02)
    grip, _ = cap(P, A(0, -.03, .012), A(0, -.20, .055), .0175, .0185); d = np.maximum(d, -(grip - .0002))
    def col(v, n):
        inner = np.clip((-.012 - v[:, 0]) * 70 + (v[:, 2] < -.005) * .0, 0, 1) * (v[:, 2] < .075); knuck = np.clip(1 - np.linalg.norm((v - A(.052, -.098, .018)) / A(.02, .05, .02), axis=1), 0, 1) * 3
        c = BLK + (TAN - BLK) * inner[:, None]; c = c + (GRY * .8 - c) * np.clip(knuck, 0, 1)[:, None]; band = ((v[:, 2] > .150) & (v[:, 2] < .172)); c[band] = A(.72, .72, .70); return c
    mesh("gloveR", d, lo, h, col)
def left():
    lo, hi, h = (-.165, -.155, -.150), (.075, .072, .085), .0019; P, _ = grid(lo, hi, h); Rr = .0485
    ang = lambda a, z, r=Rr: (r * np.sin(np.radians(a)), -r * np.cos(np.radians(a)), z)
    d = ell(P, A(-.026, -.054, -.058), A(.036, .021, .046)); fing = None
    for i, (l, r) in enumerate([(1.0, .0142), (1.05, .0146), (1.0, .0140), (.88, .0126)]):
        z = -.098 + i * .0242; f = chain(P, [ang(-24, z), ang(28 * l, z - .002), ang(76 * l, z - .003), ang(112 * l, z - .002), ang(140 * l, z)], [r * 1.12, r * 1.08, r, r, r * .9], .005); fing = f if fing is None else smin(fing, f, .0035)
    d = smin(d, fing, .012); th = chain(P, [(-.046, -.038, -.050), (-.056, -.006, -.068), (-.049, .026, -.086), (-.030, .043, -.098)], [.0195, .0178, .0158, .0138], .006); d = smin(d, th, .012)
    d = smin(d, chain(P, [(-.034, -.056, -.045), (-.066, -.078, .000)], [.031, .034]), .018); cuff, _ = cap(P, A(-.064, -.077, -.003), A(-.108, -.108, .058), .036, .047); d = smin(d, cuff + .0012 * np.sin((P[..., 2] - P[..., 0]) * 640), .006)
    d = d + noise(d.shape, 5, 3) * .0011 + noise(d.shape, 1.6, 4) * .00035; bar = np.hypot(P[..., 0], P[..., 1]) - .0335; d = np.maximum(d, -bar)
    def col(v, n):
        a = np.hypot(v[:, 0], v[:, 1]); inner = np.clip((.052 - a) * 120, 0, 1); c = BLK + (TAN - BLK) * inner[:, None]; tip = np.clip((v[:, 1] - .012) * 60, 0, 1) * (v[:, 0] > 0); c = c + (TAN * .9 - c) * tip[:, None]
        q = (v - A(-.064, -.077, -.003)) @ (A(-.044, -.031, .061) / np.linalg.norm(A(-.044, -.031, .061))); c[(q > .042) & (q < .064)] = A(.72, .72, .70); return c
    mesh("gloveL", d, lo, h, col)
def sleeve(name, a, b, c2, seed, rr=(.054, .066, .082)):
    a, b, c2 = A(*a), A(*b), A(*c2); al = np.stack([a, b, c2]); lo = al.min(0) - .11; hi = al.max(0) + .11; h = .0042; P, _ = grid(lo, hi, h)
    d1, t1 = cap(P, a, b, rr[0], rr[1]); d2, t2 = cap(P, b, c2, rr[1], rr[2]); d = smin(d1, d2, .03); L1 = np.linalg.norm(b - a); s = np.where(d1 < d2, t1 * L1, L1 + t2 * np.linalg.norm(c2 - b)); w = noise(d.shape, 7, seed)
    d = d + .0042 * np.sin(s * 105 + w * 1.7) * (.35 + .65 * np.clip(w * .5 + .5, 0, 1)) + .0024 * noise(d.shape, 4, seed + 1); op = P @ ((b - a) / L1) - a @ ((b - a) / L1); d = np.maximum(d, -op); inner, _ = cap(P, a - (b - a) * .3, b, rr[0] - .012, rr[0] - .012); d = np.where(op < .05, np.maximum(d, -inner), d)
    def col(v, n):
        q = (v - a) @ ((b - a) / L1); c = np.tile(A(.052, .060, .085), (len(v), 1)); y = ((q > .055) & (q < .066)) | ((q > .100) & (q < .111)); c[y] = A(.62, .74, .06); c[(q >= .066) & (q <= .100)] = A(.70, .71, .70); c[q < .022] = A(.10, .10, .10); return c
    mesh(name, d, lo, h, col)
def bundle():
    lo, hi, h = (-.30, -.22, -.62), (.30, .30, .62), .0075; P, _ = grid(lo, hi, h)   # 頭在 -z；毯子裹住全身
    d = chain(P, [(0, 0, -.22), (0, .02, .02), (0, .03, .26), (0, -.02, .50)], [.165, .155, .125, .085], .06); hd = ell(P, A(0, .035, -.43), A(.098, .118, .125)); d = smin(d, hd, .03); w = noise(d.shape, 6, 9); s = P[..., 2] * 38 + P[..., 0] * 22
    m = np.clip((P[..., 2] + .30) * 14, 0, 1); d = d + m * (.0095 * np.sin(s + w * 2.1) + .005 * w) + (1 - m) * .0012 * noise(d.shape, 3, 4)
    def col(v, n):
        c = np.tile(A(.40, .41, .42), (len(v), 1)); g = np.clip((v[:, 2] + .31) * 60, 0, 1)[:, None]; hood = np.tile(A(.80, .30, .05), (len(v), 1)); vis = np.linalg.norm((v - A(0, .135, -.455)) / A(.058, .06, .072), axis=1) < 1; hood[vis] = A(.05, .055, .06); return hood * (1 - g) + c * g
    mesh("bundle", d, lo, h, col)
J = {"gloveR": right, "gloveL": left, "sleeveR": lambda: sleeve("sleeveR", (.049, -.134, .165), (.105, -.215, .33), (.18, -.33, .56), 11), "sleeveL": lambda: sleeve("sleeveL", (-.098, -.100, .042), (-.200, -.185, .20), (-.31, -.32, .42), 21), "bundle": bundle}
for k in sys.argv[1:] or J: J[k]()
