"""參考圖＋relief.py 的骨架標註 → 真的有厚度的身體（只用處理器）。python tools/body.py [名稱…]
骨架做成立體的膠囊、照正面輪廓修邊、補耳朵；貼圖左半是正面原圖，右半是側面與背面（同一件衣服往旁邊接過去，後腦勺補頭髮）。
→ public/mesh/<名>.bin、art/tex/p_<名>.webp（之後 make_ktx2.mjs）、.shots/body/<名>.jpg（五個角度給人看）"""
import json, os, struct, subprocess, sys, numpy as np, cv2
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
from skimage.measure import marching_cubes
from numba import njit
sys.path.insert(0, str(Path(__file__).parent)); from relief import D, cut, SRC
R = Path(__file__).resolve().parent.parent; LO = R / "assets_src/mesh/lo"; ST = 3.0
# hair＝頭髮蓋到後頸多低（頭半徑的倍數，正＝往下）；ear＝有耳朵；helmet＝頭盔（後面整顆同色，下緣以下是深色頭套）；tris＝面數
X = dict(ama=dict(cloth={1: ((294, 288, 348, 334), 402, (275, 432, 360, 468))}, hair=.75, ear=1), agong=dict(cloth={1: ((388, 188, 440, 245), 436, (345, 456, 435, 488))}, hair=.6, ear=1), kid=dict(cloth={1: ((250, 240, 284, 290), 0, None)}, hair=.62, ear=1), guard=dict(cloth={1: ((408, 222, 452, 290), 398, (275, 440, 360, 480))}, hair=.68, ear=1), man=dict(hair=.7, ear=1), worker=dict(hair=.7, ear=1), clerk=dict(hair=1.2),
         aunt=dict(hair=.85, tris=3000), uncle=dict(hair=.66, ear=1, tris=3000), teen=dict(hair=.95, tris=3000, white=246), ff=dict(helmet=.35, top=(188, 20, 22)), medic=dict(helmet=.45, top=(222, 225, 228)), cat=dict(pet=1, tris=4400), dog=dict(pet=1, tris=5000),
         boss=dict(hair=.85, top=(30, 28, 30), back=(40, 54, 98)), hiker=dict(cloth={1: ((402, 242, 450, 318), 425, (372, 442, 440, 480))}, hair=.62, ear=1), girl=dict(cloth={3: ((226, 252, 268, 308), 385, (225, 408, 285, 448)), 4: ((226, 252, 268, 308), 385, (225, 408, 285, 448))}, hair=.8, ear=1, top=(30, 28, 30), gap=192), driver=dict(cloth={1: ((208, 222, 254, 268), 398, (285, 425, 375, 478))}, hair=.62, ear=1), shiba=dict(pet=1, tris=5000), ffh=dict(helmet=.4, top=(196, 20, 20)), ffd=dict(cloth={2: (None, 338, (288, 392, 318, 438)), 8: ((288, 392, 318, 438), 0, None), 12: ((288, 392, 318, 438), 0, None)}, helmet=.4, top=(238, 178, 12)))
def skinny(c): r_ = c[..., 0] + 1e-3; return (r_ > 95) & (c[..., 1] / r_ > .56) & (c[..., 1] / r_ < .85) & (c[..., 2] / r_ > .40) & (c[..., 2] / r_ < .80)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def seg(P, b):   # → 到軸的向量、軸向位置、半徑
    a0 = np.array([b[0], b[1], b[2]], np.float32); d = np.array([b[4], b[5], b[6]], np.float32) - a0; L = max(1e-3, float(d @ d)); t = np.clip(((P - a0) @ d) / L, 0, 1); return P - a0 - t[..., None] * d, t, b[3] + (b[7] - b[3]) * t
def dist(P, b, zs=1.):
    o, t, r = seg(P, b)
    if zs != 1: o = o * np.array([1, 1, 1 / zs], np.float32)
    return np.sqrt((o * o).sum(-1)) - r
@njit(cache=True)
def raster(T, uv, H, W, idx, bc):
    for f in range(len(T)):
        a, b, c = uv[T[f, 0]], uv[T[f, 1]], uv[T[f, 2]]; ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        if abs(ar) < 1e-9: continue
        for y in range(max(0, int(min(a[1], b[1], c[1]) - 1)), min(H, int(max(a[1], b[1], c[1]) + 2))):
            for x in range(max(0, int(min(a[0], b[0], c[0]) - 1)), min(W, int(max(a[0], b[0], c[0]) + 2))):
                px, py = x + .5, y + .5; w1 = ((px - a[0]) * (c[1] - a[1]) - (py - a[1]) * (c[0] - a[0])) / ar; w2 = ((b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0])) / ar; w0 = 1 - w1 - w2; e = -.02
                if w0 >= e and w1 >= e and w2 >= e: idx[y, x] = f; bc[y, x, 0] = w0; bc[y, x, 1] = w1; bc[y, x, 2] = w2
def pick(img, x, y): return np.stack([nd.map_coordinates(img[..., q], [y, x], order=1, mode="nearest") for q in range(3)], -1)
def mask(rgb, d, o, k):
    """去背：先用 relief.py 的 cut，再補回被吃掉的白髮、挖掉手臂和身體之間的縫"""
    strict = d.get("strict", False); fg = cut(rgb, strict); lo = nd.gaussian_filter(rgb.min(2).astype(np.float32), 1.2)
    if not strict and not o.get("pet"):
        b = d["b"][0]; yy, xx = np.mgrid[0:rgb.shape[0], 0:rgb.shape[1]]; near = np.hypot(xx * k - b[0], yy * k - b[1]) < max(b[3], b[7]) * 1.5; fg |= nd.binary_opening(nd.binary_fill_holes(near & (lo < 246)), iterations=3) & near
    if not strict: fg &= ~nd.binary_dilation(nd.binary_opening(lo > 250, iterations=4), iterations=3)
    if "gap" in o: h = nd.binary_dilation(nd.binary_opening(lo > 246, iterations=3), iterations=4); h[int(o["gap"] / k):] = False; fg &= ~h
    if "white" in o: fg = nd.binary_opening(fg & (lo < o["white"]), iterations=3)
    lab, n = nd.label(fg); return lab == 1 + int(np.argmax(nd.sum(fg, lab, range(1, n + 1))))
def run(name):
    d, o = D[name], X.get(name, {}); im = Image.open(SRC / f"{name}.png").convert("RGB"); W, H = im.size; k = 640 / max(W, H); rgb = np.asarray(im); fg = mask(rgb, d, o, k); gw, gh = round(W * k), round(H * k)
    m = nd.gaussian_filter(cv2.resize(fg.astype(np.float32), (gw, gh), interpolation=cv2.INTER_AREA), 1.) > .5; sd = nd.distance_transform_edt(m) - nd.distance_transform_edt(~m); sd = nd.gaussian_filter(sd.astype(np.float32), 1.)
    er = nd.binary_erosion(fg, iterations=4); ii = nd.distance_transform_edt(~er, return_distances=False, return_indices=True); full = cv2.resize(rgb[tuple(ii)], (gw, gh), interpolation=cv2.INTER_AREA).astype(np.float32)   # 640 格、輪廓外補色
    B = [tuple(map(float, b)) for b in d["b"]]; hd = B[0]; hr = max(hd[3], hd[7]); hc = np.array([hd[0], hd[1], hd[2]], np.float32); pet = o.get("pet"); zs = [1.12 if i == 0 and not pet else 1. for i in range(len(B))]
    # ---- 立體身體
    ys, xs = np.nonzero(m); z0 = min(min(b[2] - b[3], b[6] - b[7]) for b in B) - 16; z1 = max(max(b[2] + b[3], b[6] + b[7]) for b in B) + 20; lo = np.array([xs.min() - 9, ys.min() - 9, z0], np.float32); ax = [np.arange(l, h, ST, np.float32) for l, h in zip(lo, (xs.max() + 9, ys.max() + 9, z1))]
    G = np.stack(np.meshgrid(*ax, indexing="ij"), -1); d2 = None; near = np.full(G.shape[:2], 1e9, np.float32); zc = np.zeros_like(near); g2 = G[:, :, 0].copy(); g2[..., 2] = 0
    ci = [g2[..., 1], g2[..., 0]]; s2 = nd.map_coordinates(sd, ci, order=1, mode="nearest")
    for b, z in zip(B, zs):                                                # 每一節各自照輪廓修，愈往前後愈往內收，頭頂和肩膀才是圓的
        q = dist(G, b, z); ov, _, r3 = seg(G, b); dz = np.minimum(np.abs(ov[..., 2]) / (r3 * z), .97); q = -smin(-q, (s2 + 2.4)[..., None] - r3 * (1 - np.sqrt(1 - dz * dz)) * .8, 7.); d2 = q if d2 is None else smin(d2, q, 9.); o2, t2, r2 = seg(g2, (b[0], b[1], 0, b[3], b[4], b[5], 0, b[7])); e = np.hypot(o2[..., 0], o2[..., 1]) - r2; z3 = b[2] + (b[6] - b[2]) * t2; u = e < near; near[u] = e[u]; zc[u] = z3[u]
    th = np.clip(s2 * 1.1 + 1, .5, 26); wz = np.clip(near / 8 + .3, 0, 1); zc = zc * (1 - wz) + nd.gaussian_filter(zc, 2.5) * wz
    d2 = smin(d2, np.abs(G[..., 2] - zc[..., None]) - th[..., None], 7.)   # 骨架沒蓋到的衣角、鞋尖
    if o.get("ear"):
        for sx in (-1, 1): e = (G - (hc + np.array([sx * hr * .96, hr * .12, -hr * .08], np.float32))) / (hr * np.array([.10, .25, .15], np.float32)); q = (np.sqrt((e * e).sum(-1)) - 1) * hr * .12; d2 = smin(d2, q, 3.)
    d2 = -smin(-d2, (s2 + 2.4)[..., None], 9.)                             # 照正面輪廓修邊，邊緣收圓
    v, f, _, _ = marching_cubes(d2, 0, spacing=(ST,) * 3); lab = None; g = np.stack(np.gradient(d2, ST), -1); ix = (v / ST).T; n = np.stack([nd.map_coordinates(g[..., i], ix, order=1) for i in range(3)], 1); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; v = v + lo
    import scipy.sparse as sp; from scipy.sparse.csgraph import connected_components as cc
    _, lab = cc(sp.coo_matrix((np.ones(len(f)), (f[:, 0], f[:, 1])), (len(v),) * 2), False); big = np.bincount(lab); keep = big[lab[f[:, 0]]] > big.max() * .02; f = f[keep]
    if ((np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]) * n[f[:, 0]]).sum(1) < 0).mean() > .5: f = f[:, ::-1]
    LO.mkdir(parents=True, exist_ok=True); np.savez(LO / f"{name}.npz", v=v.astype(np.float32), n=n.astype(np.float32), f=np.ascontiguousarray(f).astype(np.uint32)); subprocess.run(["node", "tools/simplify.mjs", f"{name}:{o.get('tris', 5600)}"], cwd=R, env=dict(os.environ, MESH_IN="assets_src/mesh/lo", MESH_OUT="assets_src/mesh/lo"), check=True, stdout=subprocess.DEVNULL)
    b = (LO / f"{name}.bin").read_bytes(); hl = struct.unpack_from("<I", b)[0]; J = json.loads(b[4:4 + hl]); c = 4 + hl; nv = J["n"]; V = np.frombuffer(b, np.int16, nv * 4, c).reshape(-1, 4)[:, :3] * J["s"] + np.array(J["c"]); c += nv * 8; N = np.frombuffer(b, np.int8, nv * 4, c).reshape(-1, 4)[:, :3] / 127.; c += nv * 8; F = np.frombuffer(b, np.uint16, J["i"], c).reshape(-1, 3).astype(np.int64)
    # ---- 哪些面從正面看得到
    zi = np.where((d2 < 0).any(2), G.shape[2] - 1 - np.argmax((d2 < 0)[:, :, ::-1], 2), 0); zf = np.where((d2 < 0).any(2), ax[2][zi] + ST * .5, -999.); fz = nd.map_coordinates(nd.grey_erosion(zf, 3), [(V[:, 0] - lo[0]) / ST, (V[:, 1] - lo[1]) / ST], order=0, mode="nearest"); vis = V[:, 2] > fz - 2.2 * ST
    fr = vis[F].all(1) & (N[F][..., 2].mean(1) > .22) & (N[F][..., 2].min(1) > .02)
    # ---- 每一節身體自己的顏色層
    yy, xx = np.mgrid[0:gh, 0:gw].astype(np.float32); best = np.full((gh, gw), -1e9, np.float32); own = -np.ones((gh, gw), np.int32)
    for i, bb in enumerate(B):
        o2, t2, r2 = seg(np.stack([xx, yy, 0 * xx], -1), (bb[0], bb[1], 0, bb[3], bb[4], bb[5], 0, bb[7])); rho = np.hypot(o2[..., 0], o2[..., 1]) / r2; z = np.where(rho < 1, bb[2] + (bb[6] - bb[2]) * t2 + np.sqrt(np.maximum(0, 1 - rho ** 2)) * r2, -1e9); u = z > best; best[u] = z[u]; own[u] = i
    own[~(sd > 3)] = -1; lay = []
    for i in range(len(B)):
        q = own == i; sk_ = nd.binary_opening(skinny(full) & q, iterations=3); lum = full.mean(2); q = q & (lum > np.percentile(lum[q], 30)) if q.sum() > 300 and np.median(lum[q]) > 95 else q; q = q & ~nd.binary_dilation(sk_, iterations=2) if not pet and i > 0 and sk_.sum() < .5 * q.sum() and (q & ~sk_).sum() > 80 else q; q0 = q; q = nd.binary_erosion(q, iterations=1); q = q if q.sum() > 200 else q0; q = q if q.sum() > 60 else own == i
        if q.sum() < 20: q = sd > 3
        ii = nd.distance_transform_edt(~q, return_distances=False, return_indices=True); e = full[tuple(ii)]; s = np.stack([nd.gaussian_filter(e[..., c], 5) for c in range(3)], -1); w = np.clip(nd.distance_transform_edt(~q) / 8, 0, 1)[..., None]; lay.append(e * (1 - w) + s * w)
    if not pet:                                                             # 頭：頭髮（或頭盔）一層、皮膚一層
        hz = (np.hypot(xx - hc[0], yy - hc[1]) < hr * 1.25) & (sd > 3); top = np.median(full[hz & (yy < hc[1] - hr * .72)].reshape(-1, 3), 0) if (hz & (yy < hc[1] - hr * .72)).sum() > 30 else np.array([25, 22, 22.]); 
        if "len" in d or name in ("aunt", "teen"): top = np.array([26, 23, 23.])
        q = hz & (np.abs(full - top).sum(2) < 80) & (yy < hc[1] - hr * .35); q = q & (full[..., 0] - full[..., 2] < 26) if top.mean() < 110 else q; q = q if q.sum() > 80 else hz & (yy < hc[1] - hr * .5); ii = nd.distance_transform_edt(~q, return_distances=False, return_indices=True); hair = full[tuple(ii)]; hair = np.broadcast_to(np.array(o['top'], np.float32), full.shape) if 'top' in o else hair; hair = hair * .5 + np.stack([nd.gaussian_filter(hair[..., c], 4) for c in range(3)], -1) * .5
        fc = full[hz & (np.abs(xx - hc[0]) < hr * .6) & (yy > hc[1] - hr * .1) & (yy < hc[1] + hr * .75)]; sk = fc[(fc[:, 0] > fc[:, 2] * 1.12) & (fc[:, 0] > 90)]; skin = np.median(sk, 0) * .94 if len(sk) > 40 else top * .5
    soft = np.stack([nd.gaussian_filter(lay[0][..., c], 16) for c in range(3)], -1) + (full - np.stack([nd.gaussian_filter(full[..., c], 2.5) for c in range(3)], -1)) * .6 if pet else None
    low_ = np.stack([nd.gaussian_filter(lay[1][..., c], 4) for c in range(3)], -1)
    def col(P, Nn, front):
        ds = np.stack([dist(P, b, z) for b, z in zip(B, zs)], -1); w = np.exp(-np.clip(ds - ds.min(-1, keepdims=True), 0, 60) / 5.); w /= w.sum(-1, keepdims=True); C = np.zeros((len(P), 3))
        for i, bb in enumerate(B):
            u = w[:, i] > .02
            if not u.any(): continue
            ov, t, r = seg(P[u], bb); a = np.array([bb[4] - bb[0], bb[5] - bb[1]]); L = np.hypot(*a); cx = np.array([-a[1], a[0]]) / L if L > 6 and L > abs(bb[6] - bb[2]) * .5 else np.array([1., 0.]); cr = ov[:, 0] * cx[0] + ov[:, 1] * cx[1]; al = ov[:, 0] * -cx[1] + ov[:, 1] * cx[0]; an = np.degrees(np.arctan2(cr, ov[:, 2])); aa = np.abs(an)
            v2 = np.clip((aa - 58) / 122, 0, 1); s = np.where(aa < 58, np.sin(np.radians(aa)), .85 - .42 * (1 - np.abs(v2 * 2 - 1))) * np.sign(an); s = np.where(aa > 168, s * np.sign(s) * np.where(P[u][:, 0] >= bb[0], 1, -1), s)
            A = np.array([bb[0], bb[1]]) + t[:, None] * a; q = A + (s * r)[:, None] * cx + (np.clip(al, -r, r) * .8)[:, None] * np.array([-cx[1], cx[0]]); cc_ = pick(lay[i], q[:, 0], q[:, 1])
            if i == 0 and not pet:
                rl = (P[u] - hc) / hr; an = np.abs(np.degrees(np.arctan2(rl[:, 0], rl[:, 2] / 1.12))); y = rl[:, 1]; hh = pick(hair, P[u][:, 0], np.minimum(P[u][:, 1], hc[1] + hr * .2)); S = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)
                if "helmet" in o: g = 1 - S(y, o["helmet"] - .06, o["helmet"] + .06); dk = np.array([26, 27, 30.]); cc_ = hh * g[:, None] + dk * (1 - g)[:, None]
                else:
                    low = o.get("hair", .5); line = np.where(an < 108, -.12 + S(an, 62, 70) * .0 + S(an, 96, 112) * (low + .12), low); g = 1 - S(y, line - .05, line + .05); sh = skin * (1 - .10 * S(y, .5, 1.1))[:, None]; cc_ = hh * g[:, None] + sh * (1 - g)[:, None]
                    if o.get("ear"): e = np.hypot((y - .12) / .27, (rl[:, 2] + .08) / .17) + (np.abs(rl[:, 0]) < .86) * 9; g = (1 - S(e, .9, 1.1))[:, None]; cc_ = cc_ * (1 - g) + skin * (1.02 - .22 * (1 - S(np.hypot((y - .12) / .15, (rl[:, 2] + .06) / .08), .7, 1.2)))[:, None] * g
            if i == 1 and "back" in o: g = np.clip((aa - 60) / 14, 0, 1)[:, None]; cc_ = cc_ * (1 - g) + (np.array(o["back"]) + (cc_ - pick(low_, q[:, 0], q[:, 1])) * .6) * g
            if i in o.get("cloth", {}):   # 背後看不到的布：從乾淨的一塊取花紋鋪滿，腰以下換褲子
                R1, wy_, R2 = o["cloth"][i]; g = np.clip((aa - 62) / 16, 0, 1)[:, None]; sd = np.sign(an) * np.radians(180 - aa) * bb[3] + 1000; py_ = P[u][:, 1] + 1000
                tile = lambda Q: pick(full, *[Q[c] + np.abs((v_ - Q[c]) % (2 * (Q[c + 2] - Q[c])) - (Q[c + 2] - Q[c])) for c, v_ in ((0, sd), (1, py_))]); bk = tile(R1) if R1 else cc_ / .94
                if R2: h_ = np.clip((P[u][:, 1] - wy_) / 5 + .5, 0, 1)[:, None]; bk = bk * (1 - h_) + tile(R2) * h_
                cc_ = cc_ * (1 - g) + bk * .94 * g
            if i == 0 and pet: g = np.clip((aa - 50) / 25, 0, 1)[:, None]; cc_ = cc_ * (1 - g) + pick(soft, P[u][:, 0], P[u][:, 1]) * g
            C[u] += cc_ * w[u, i][:, None]
        g = (np.clip((Nn[:, 2] - .10) / .28, 0, 1) * front)[:, None]; return C * (1 - g) + pick(full, P[:, 0], P[:, 1]) * g
    # ---- 貼圖座標：左半正面投影，右半每節身體攤開成一塊
    TS = 1024; HW = TS // 2; x0, x1, y0, y1 = xs.min() - 5, xs.max() + 5, ys.min() - 5, ys.max() + 5; wide = (x1 - x0) > (y1 - y0)   # 躺著的：正面放上半
    FW, FH = (TS, HW) if wide else (HW, TS); Fi = F[fr]; Ri = F[~fr]; cen = V[Ri].mean(1); ds = np.stack([dist(cen, b, z) for b, z in zip(B, zs)], -1); part = ds.argmin(1); ch = []
    for i, bb in enumerate(B):
        t = Ri[part == i]
        if not len(t): continue
        P = V[t].reshape(-1, 3); a0 = np.array(bb[:3]); a = np.array(bb[4:7]) - a0; L = np.linalg.norm(a); a = a / L if L > 6 else np.array([0, 1., 0]); e1 = np.array([0, 0, -1.]) - a * -a[2]; e1 = e1 / np.linalg.norm(e1) if np.linalg.norm(e1) > .3 else np.cross(a, [1., 0, 0]) / np.linalg.norm(np.cross(a, [1., 0, 0])); e2 = np.cross(a, e1); q = P - a0; th = np.arctan2(q @ e2, q @ e1).reshape(-1, 3); r = max(bb[3], bb[7])   # 角度 0＝正後方，接縫在正面
        th = np.where(th - th[:, :1] > np.pi, th - 2 * np.pi, np.where(th - th[:, :1] < -np.pi, th + 2 * np.pi, th)); uv = np.stack([th.ravel() * r, q @ a + np.hypot(q @ e1, q @ e2) * 0], 1); uv -= uv.min(0); ch.append([t, uv * (1.5 if i == 0 else 1.), uv.max(0) * (1.5 if i == 0 else 1.)])
    RW, RH = (TS, HW) if wide else (HW, TS); ch.sort(key=lambda c: -min(c[2])); 
    for c in ch:
        if c[2][0] < c[2][1] if wide else c[2][0] > c[2][1] * 1.0 and c[2][0] > c[2][1]: pass
    sc = 4.
    while True:                                                            # 由大到小一列一列排，放得下的最大倍率
        x = y = row = 0; pos = []; ok = True
        for t, uv, sz in sorted(ch, key=lambda c: -c[2][1]):
            w_, h_ = sz * sc + 8
            if x + w_ > RW: x = 0; y += row; row = 0
            if w_ > RW or y + h_ > RH: ok = False; break
            pos.append((t, uv * sc + [x + 4, y + 4])); x += w_; row = max(row, h_)
        if ok: break
        sc *= .97
    off = np.array([0, HW]) if wide else np.array([HW, 0]); uf = np.stack([(V[:, 0] - x0) / (x1 - x0) * FW, (V[:, 1] - y0) / (y1 - y0) * FH], 1); us = np.unique(Fi); rm = -np.ones(len(V), np.int64); rm[us] = np.arange(len(us)); src = [us]; UV = [uf[us]]; TT = [rm[Fi]]; c = len(us)
    for t, uv in pos:                                                      # 同一塊裡座標一樣的點共用
        key = np.c_[t.ravel(), np.round(uv).astype(int)]; _, a, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); src.append(t.ravel()[a]); UV.append(uv[a] + off); TT.append(inv.reshape(-1, 3) + c); c += len(a)
    src = np.concatenate(src); UV = np.concatenate(UV); TT = np.concatenate(TT); PV, PN = V[src], N[src]
    # ---- 上色
    crop = Image.fromarray(rgb[tuple(nd.distance_transform_edt(~er, return_distances=False, return_indices=True))]).crop((int(x0 / k), int(y0 / k), int(x1 / k), int(y1 / k))).resize((FW, FH), Image.LANCZOS); at = np.zeros((TS, TS, 3), np.float32); at[:FH, :FW] = np.asarray(crop); idx = -np.ones((TS, TS), np.int64); bc = np.zeros((TS, TS, 3), np.float32); raster(TT[len(Fi):], UV.astype(np.float64), TS, TS, idx, bc)
    if wide: idx[:HW] = -1
    else: idx[:, :HW] = -1
    yy, xx = np.nonzero(idx >= 0); t = TT[len(Fi):][idx[yy, xx]]; w = bc[yy, xx][..., None]; P = (PV[t] * w).sum(1); Q = (PN[t] * w).sum(1); Q /= np.linalg.norm(Q, axis=1, keepdims=True) + 1e-9
    fz = nd.map_coordinates(zf, [(P[:, 0] - lo[0]) / ST, (P[:, 1] - lo[1]) / ST], order=0, mode="nearest"); at[yy, xx] = col(P.astype(np.float32), Q, (P[:, 2] > fz - 3 * ST).astype(float)); hole = idx < 0; hole[:FH, :FW] = False; ii = nd.distance_transform_edt(hole, return_distances=False, return_indices=True); at = at[tuple(ii)]
    Image.fromarray(at.clip(0, 255).astype(np.uint8)).save(R / f"art/tex/p_{name}.webp", quality=93, method=6)
    # ---- 換成公尺、擺正（和 relief.py 同一套算法，揮手的手肘位置才不會跑掉）
    s = d["len"] / (xs.max() - xs.min()) if "len" in d else d["h"] / (ys.max() - ys.min()); zm = np.median(zf[(zf > -900)]); M = lambda p, y1_: np.stack([(p[:, 0] - (xs.max() + xs.min()) / 2) * s, (y1_ - p[:, 1]) * s, (p[:, 2] - zm) * s], 1); a = np.radians(d["tilt"]); cs, sn = np.cos(a), np.sin(a); rt = lambda q: np.stack([q[:, 0], q[:, 1] * cs - q[:, 2] * sn, q[:, 2] * cs + q[:, 1] * sn], 1)
    P = rt(M(PV, ys.max())); P[:, 1] -= np.percentile(P[:, 1], .4); P[:, 1] = np.maximum(P[:, 1], -.004); Q = rt(np.stack([PN[:, 0], -PN[:, 1], PN[:, 2]], 1)); T3 = TT[:, ::-1]
    if ((np.cross(P[T3[:, 1]] - P[T3[:, 0]], P[T3[:, 2]] - P[T3[:, 0]]) * Q[T3[:, 0]]).sum(1) < 0).mean() > .5: T3 = T3[:, ::-1]
    l2, h2 = P.min(0), P.max(0); q = max(h2 - l2) / 65534; ce = (l2 + h2) / 2; nv = len(P); assert nv < 65536; P4 = np.zeros((nv, 4), np.int16); P4[:, :3] = np.round((P - ce) / q); N4 = np.zeros((nv, 4), np.int8); N4[:, :3] = np.round(Q * 127); U2 = np.round(np.clip(np.stack([UV[:, 0] / TS, 1 - UV[:, 1] / TS], 1), 0, 1) * 65535).astype(np.uint16)
    hb = json.dumps(dict(n=nv, i=T3.size, s=float(q), c=[float(x) for x in ce], uv=True)).ljust(196).encode(); (R / f"public/mesh/{name}.bin").write_bytes(struct.pack("<I", len(hb)) + hb + P4.tobytes() + N4.tobytes() + np.full((nv, 4), 255, np.uint8).tobytes() + U2.tobytes() + T3.astype(np.uint16).tobytes())
    print(name, "點", nv, "面", len(T3), "正面", int(fr.sum()), "寬高深", np.round(h2 - l2, 2), "攤開倍率", round(sc, 2), (R / f"public/mesh/{name}.bin").stat().st_size // 1024, "KB", flush=True)
if __name__ == "__main__": run(sys.argv[1]) if len(sys.argv) == 2 else sys.exit(max(p.wait() for p in [subprocess.Popen([sys.executable, "-X", "utf8", __file__, n]) for n in (sys.argv[1:] or D)][:12]))
