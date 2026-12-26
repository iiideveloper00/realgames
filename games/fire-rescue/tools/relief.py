"""參考圖＋手工深度標註 → 閉合立體網格與貼圖。座標用 640 格圖（tools 的標註表），z 朝鏡頭。
python tools/relief.py [名稱...] → assets_src/mesh/<名>.npz、public/tex/p_<名>.webp"""
import numpy as np, sys, cv2
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent; SRC = R / "assets_src/concepts"; OUT = R / "assets_src/mesh"
# 每根骨：x1,y1,z1,r1,x2,y2,z2,r2；h=模型高度(公尺)；tilt=俯角修正(度)；hair=背面頭部顏色取樣點；flat=背面厚度倍率
D = {
 "ama": dict(h=.92, tilt=8, b=[(337,105,8,58,337,150,10,46),(335,205,0,74,325,370,-12,86),(330,170,52,30,322,235,50,28),(425,220,10,38,445,300,40,34),(445,300,40,32,350,200,66,24),(250,225,0,34,235,290,15,28),(235,300,30,24,262,328,60,16),(265,400,10,60,215,350,82,44),(215,350,82,42,205,495,92,38),(395,400,10,62,405,350,90,46),(405,350,90,44,392,505,98,34),(330,430,-5,80,420,440,-10,60),(180,565,110,18,250,545,85,16),(385,560,118,28,388,530,95,28)]),
 "agong": dict(h=.92, tilt=8, b=[(325,110,30,56,320,175,42,44),(345,220,5,72,350,360,-10,95),(410,200,0,45,455,330,8,48),(455,330,8,44,470,500,-20,30),(262,240,10,36,250,320,25,30),(270,330,40,28,330,295,76,24),(400,440,5,72,425,370,88,48),(425,370,88,46,300,500,108,32),(300,440,0,60,205,355,78,42),(205,355,78,42,190,500,92,36),(170,555,112,16,230,520,96,18),(225,570,120,16,290,510,104,20)]),
 "man": dict(h=.42, tilt=24, len=1.72, b=[(530,240,10,36,545,248,8,32),(340,232,8,52,455,225,10,58),(390,175,-20,14,300,172,-18,12),(440,185,-6,26,470,200,-4,26),(470,262,40,22,430,285,62,17),(430,285,62,16,402,312,74,17),(300,220,4,46,200,220,-16,28),(200,220,-16,26,90,255,-20,17),(305,252,14,44,215,275,22,30),(215,275,22,26,85,275,14,18)]),
 "worker": dict(h=.42, tilt=24, len=1.74, b=[(512,248,10,36,535,250,8,32),(330,222,8,54,440,222,10,60),(395,172,-20,14,330,170,-18,12),(425,180,-6,26,450,190,-4,26),(440,270,40,20,415,285,60,16),(415,285,60,16,475,310,74,17),(290,215,4,46,195,220,-16,26),(195,220,-16,24,110,245,-20,17),(300,248,14,44,210,272,22,28),(210,272,22,25,80,272,14,20)]),
 "clerk": dict(h=.42, tilt=24, len=1.66, b=[(505,240,14,34,520,245,10,34),(545,245,4,22,578,262,2,14),(330,215,6,54,430,215,8,54),(420,180,26,28,370,210,46,20),(370,210,46,17,450,275,56,14),(400,270,30,20,470,310,60,14),(290,210,6,50,200,235,-10,28),(200,235,-10,26,95,250,-16,17),(300,240,14,46,220,270,20,28),(220,270,20,24,80,272,12,18)]),
 "kid": dict(h=.72, tilt=5, b=[(338,140,10,76,335,175,16,66),(320,260,0,82,310,400,-20,100),(230,300,10,36,205,390,20,36),(205,390,24,32,290,385,82,24),(400,290,10,36,415,380,20,32),(415,385,24,28,280,335,84,24),(270,440,30,52,290,330,66,44),(360,440,30,50,365,330,66,42),(262,440,60,44,262,530,64,34),(350,440,60,44,350,520,60,32),(255,560,92,24,262,535,70,24),(385,555,82,20,345,530,60,22)]),
 "guard": dict(h=.92, tilt=8, b=[(327,120,20,54,325,180,34,42),(325,240,0,80,320,380,-12,92),(400,220,0,48,455,320,0,42),(455,320,0,38,465,500,-20,22),(230,235,20,44,225,270,40,36),(225,270,40,34,340,165,86,22),(340,165,86,18,395,155,84,12),(260,420,10,60,215,345,92,46),(215,345,92,46,205,495,100,38),(400,420,10,60,425,345,92,46),(425,345,92,46,402,495,100,38),(320,450,-5,80,330,480,-5,60),(165,555,124,20,240,530,100,24),(420,555,124,22,385,530,100,24)]),
 "cat": dict(h=.27, tilt=6, b=[(480,275,66,82,480,310,72,66),(280,300,0,130,270,400,0,130),(420,380,30,90,410,460,30,70),(110,470,60,34,300,510,96,36),(300,510,96,34,395,500,92,24),(385,520,98,18,425,515,96,16),(395,190,56,26,390,215,58,30),(530,195,62,18,520,215,62,24)]),
 "dog": dict(h=.72, tilt=6, b=[(345,140,30,62,360,160,56,46),(370,135,84,24,385,140,96,18),(290,80,10,20,300,100,16,28),(400,70,16,18,390,95,20,26),(345,235,10,64,360,320,16,70),(350,320,8,72,240,460,-18,84),(300,420,46,30,295,580,60,18),(385,440,40,32,390,560,50,16),(240,480,-10,76,220,540,6,44),(150,510,-30,18,165,540,-20,22),(270,590,66,20,300,590,72,20),(400,575,60,20,410,578,62,18)]),
 "aunt": dict(h=1.56, tilt=3, b=[(272,95,8,46,275,118,14,40),(280,165,6,34,280,175,6,60),(285,200,0,74,292,320,2,82),(222,190,6,32,200,240,14,26),(200,240,16,24,280,185,72,18),(350,160,0,32,385,160,2,26),(385,158,2,24,470,105,6,14),(470,105,6,13,508,66,8,7),(262,370,2,44,250,480,2,30),(250,480,2,29,258,560,6,20),(326,370,2,44,328,480,2,30),(328,480,2,29,326,560,6,20),(238,585,26,16,258,565,6,18),(334,585,26,16,326,565,6,18)]),
 "uncle": dict(strict=1, h=1.66, tilt=3, b=[(327,85,8,36,325,118,14,28),(320,160,2,46,320,170,2,52),(320,190,0,62,320,310,2,62),(370,165,0,20,382,250,4,17),(382,250,4,16,388,360,14,12),(275,155,0,20,215,130,2,17),(215,130,2,16,140,90,6,12),(140,88,6,14,105,52,8,6),(292,345,2,36,288,440,2,34),(350,345,2,36,356,440,2,34),(280,460,2,18,282,555,4,12),(360,460,2,18,360,555,4,12),(265,592,24,15,284,565,6,14),(378,592,24,15,360,565,6,14)]),
 "teen": dict(strict=1, h=1.62, tilt=3, b=[(320,85,10,38,320,105,14,34),(348,70,-20,18,356,120,-22,13),(320,165,2,54,320,300,2,62),(268,165,4,24,275,205,22,24),(275,205,24,22,310,125,54,14),(372,165,4,24,365,205,22,24),(365,205,24,22,330,125,54,14),(292,340,2,32,288,460,2,24),(288,460,2,23,286,555,4,20),(350,340,2,32,354,460,2,24),(354,460,2,23,356,555,4,20),(282,588,24,16,286,565,6,18),(358,588,24,16,356,565,6,18)]),
 "ff": dict(h=1.86, tilt=3, b=[(310,60,14,40,312,110,16,36),(300,100,44,20,298,120,46,18),(320,170,4,62,318,300,2,64),(320,300,2,62,318,350,2,60),(265,180,4,30,240,250,10,28),(240,250,12,26,220,330,28,20),(385,190,0,36,405,250,4,34),(405,250,4,32,400,330,22,24),(290,370,2,38,284,500,2,30),(284,500,2,28,275,560,8,24),(355,370,2,40,378,500,4,30),(378,500,4,28,378,575,10,24),(245,570,24,14,285,565,6,16),(365,595,28,18,382,575,10,22),(385,150,-34,24,380,280,-30,22)]),
 "medic": dict(h=1.80, tilt=3, b=[(320,75,8,38,320,110,12,32),(320,170,2,62,320,300,2,58),(320,300,2,58,320,330,2,56),(258,180,0,26,238,250,4,24),(235,280,10,28,225,320,14,26),(382,180,0,26,402,250,4,24),(408,280,10,28,412,320,14,26),(218,335,16,12,218,350,16,10),(418,335,16,12,418,350,16,10),(292,360,2,30,292,480,2,24),(292,480,2,22,292,560,4,20),(350,360,2,30,354,480,2,24),(354,480,2,22,358,565,4,20),(265,590,24,14,300,575,6,16),(368,590,26,16,358,575,6,18)]),
}
def cut(rgb, strict=False):
    if strict:  # 白衣、白鞋：只把和背景一樣白的地方當背景，不往內吃灰
        lo = nd.gaussian_filter(rgb.min(2).astype(np.float32), 1.6); lab, _ = nd.label(lo > 251.6); ids = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); fg = nd.binary_fill_holes(nd.binary_closing(~np.isin(lab, ids[ids > 0]), iterations=4)); fg = nd.binary_erosion(nd.binary_opening(fg, iterations=2), iterations=2); lab, n = nd.label(fg); s = nd.sum(fg, lab, range(1, n + 1)); return lab == 1 + int(np.argmax(s))
    a = rgb.astype(np.int16); lo = a.min(2); sat = a.max(2) - lo; bg = (lo > 226) & (sat < 16); lab, _ = nd.label(bg); ids = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); b = np.isin(lab, ids[ids > 0])
    # 地面柔影：從背景往內吃掉低彩度、平滑的灰
    g = nd.gaussian_gradient_magnitude(lo.astype(np.float32), 1.5); sh = (sat < 14) & (lo > 165) & (g < 4.5)
    for _ in range(60): n = nd.binary_dilation(b) & (sh | b); b2 = n | b; 
    b = nd.binary_propagation(b, mask=b | sh); fg = nd.binary_fill_holes(~b); fg = nd.binary_opening(fg, iterations=2); lab, n = nd.label(fg); s = nd.sum(fg, lab, range(1, n + 1)); return lab == 1 + int(np.argmax(s))
def run(name):
    d = D[name]; im = Image.open(SRC / f"{name}.png").convert("RGB"); W, H = im.size; k = 640 / max(W, H); rgb = np.asarray(im); fg = cut(rgb, d.get('strict', False)); S = 384 / 640  # 深度圖用 384 格
    gw, gh = int(W * k * S), int(H * k * S); m = cv2.resize(fg.astype(np.float32), (gw, gh), interpolation=cv2.INTER_AREA); m = nd.gaussian_filter(m, .8); M = m > .5; yy, xx = np.mgrid[0:gh, 0:gw].astype(np.float32); X, Y = xx / S, yy / S; dt = nd.distance_transform_edt(M) / S
    F = np.full((gh, gw), -200., np.float32); B = np.full((gh, gw), 200., np.float32); wsum = np.zeros((gh, gw), np.float32); wf = np.zeros_like(wsum); wb = np.zeros_like(wsum)
    for x1, y1, z1, r1, x2, y2, z2, r2 in d["b"]:
        L = max(1., (x2 - x1) ** 2 + (y2 - y1) ** 2); t = np.clip(((X - x1) * (x2 - x1) + (Y - y1) * (y2 - y1)) / L, 0, 1); zc = z1 + (z2 - z1) * t; r = r1 + (r2 - r1) * t; rho = np.hypot(X - x1 - (x2 - x1) * t, Y - y1 - (y2 - y1) * t); u = rho / r; h = np.where(u < 1, np.sqrt(np.maximum(0, 1 - np.minimum(u, 1) ** 2)) * r, -(u - 1) * r * 1.2)
        F = np.maximum(F, zc + h * .92); B = np.minimum(B, zc - np.maximum(h, -30) * .82)
    F = np.maximum(F, nd.grey_closing(np.where(M, F, -200), 5)); mid = (F + B) / 2; e = np.clip(dt / 11, 0, 1); e = np.sqrt(1 - (1 - e) ** 2)     # 輪廓收圓
    good = M; idx = nd.distance_transform_edt(~good, return_distances=False, return_indices=True); mid = nd.gaussian_filter(mid[tuple(idx)], 3); F = mid + (F - mid) * e; B = mid + np.minimum(-1.5, (B - mid)) * e; w = nd.gaussian_filter(M.astype(np.float32), 1.6) + 1e-4; F = nd.gaussian_filter(np.where(M, F, 0), 1.6) / w; B = nd.gaussian_filter(np.where(M, B, 0), 3.2) / (nd.gaussian_filter(M.astype(np.float32), 3.2) + 1e-4); B = np.minimum(B, F - 1)
    # 網格：前後兩片＋縫邊，邊界頂點移到輪廓上
    step = 2; ys, xs = np.arange(0, gh - step, step), np.arange(0, gw - step, step); id_ = -np.ones((gh // step + 2, gw // step + 2), np.int64); V = []; gy, gx = np.gradient(nd.gaussian_filter(m, 1.2)); use = np.zeros_like(id_, bool)
    MM = nd.binary_dilation(M, iterations=1)
    for i, y in enumerate(ys):
        for j, x in enumerate(xs): use[i, j] = M[y, x] or MM[y, x]
    quads = [(i, j) for i in range(len(ys) - 1) for j in range(len(xs) - 1) if use[i, j] and use[i + 1, j] and use[i, j + 1] and use[i + 1, j + 1]]
    for i, j in quads:
        for a, b in ((i, j), (i + 1, j), (i, j + 1), (i + 1, j + 1)):
            if id_[a, b] < 0: id_[a, b] = len(V); V.append((ys[a], xs[b]))
    V = np.array(V, np.float32); cnt = {}
    for i, j in quads:
        q = [id_[i, j], id_[i + 1, j], id_[i + 1, j + 1], id_[i, j + 1]]
        for a in range(4): ed = (q[a], q[(a + 1) % 4]); cnt[ed] = cnt.get(ed, 0) + 1
    border = [e_ for e_ in cnt if (e_[1], e_[0]) not in cnt]; bi = np.unique(np.array(border).ravel())
    for _ in range(6):
        v = V[bi]; c = v.T; val = nd.map_coordinates(m, c, order=1) - .62; g0 = nd.map_coordinates(gy, c, order=1); g1 = nd.map_coordinates(gx, c, order=1); l = np.hypot(g0, g1) + 1e-3; s = np.clip(val / l, -1.2, 1.2) * .5; V[bi, 0] -= g0 / l * s; V[bi, 1] -= g1 / l * s
    c = V.T; zf = nd.map_coordinates(F, c, order=1); zb = nd.map_coordinates(B, c, order=1); zm = (zf + zb) / 2; zf[bi] = zm[bi]; zb[bi] = zm[bi]; n = len(V); px = V[:, 1] / S; py = V[:, 0] / S
    T = []
    for i, j in quads: a, b2, c2, d2 = id_[i, j], id_[i + 1, j], id_[i + 1, j + 1], id_[i, j + 1]; T += [(a, b2, c2), (a, c2, d2)]
    T = np.array(T); isb = np.zeros(n, bool); isb[bi] = True
    P = np.r_[np.c_[px, -py, zf], np.c_[px, -py, zb]]; tri = np.r_[T, T[:, ::-1] + n]; hgt = py.max() - py.min(); sc = d["len"] / (px.max() - px.min()) if "len" in d else d["h"] / hgt
    P[:, 0] -= (px.max() + px.min()) / 2; P[:, 1] += py.max(); P[:, 2] -= np.median(zf); P *= sc; a = np.radians(d["tilt"]); y, z = P[:, 1].copy(), P[:, 2].copy(); P[:, 1] = y * np.cos(a) - z * np.sin(a) * (1 if "len" in d else 1); P[:, 2] = z * np.cos(a) + y * np.sin(a); P[:, 1] -= np.percentile(P[:, 1], .4); P[:, 1] = np.maximum(P[:, 1], -.004)
    # 法線（前後縫邊共用，避免明顯折線）
    fn = np.cross(P[tri[:, 1]] - P[tri[:, 0]], P[tri[:, 2]] - P[tri[:, 0]]); N = np.zeros_like(P); [np.add.at(N, tri[:, q], fn) for q in range(3)]; s = N[:n][isb] + N[n:][isb]; N[:n][isb] = s; N[n:][isb] = s; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    # 貼圖：左半正面、右半背面（把正面拉遠模糊，臉換成頭髮色）
    bx = np.array([px.min() - 6, px.max() + 6]) / k; by = np.array([py.min() - 6, py.max() + 6]) / k; TW, TH = (1024, 512) if name in ("man", "worker", "clerk") else (512, 1024); x0, x1, y0, y1 = max(0, int(bx[0])), min(W, int(bx[1])), max(0, int(by[0])), min(H, int(by[1]))
    er = nd.binary_erosion(fg, iterations=4); ii = nd.distance_transform_edt(~er, return_distances=False, return_indices=True); full = rgb[tuple(ii)]; fr = np.asarray(Image.fromarray(full[y0:y1, x0:x1]).resize((TW, TH), Image.LANCZOS)).astype(np.float32)
    f32 = full.astype(np.float32); bk = np.stack([nd.gaussian_filter(np.where(er, f32[..., q], 0), 16) / (nd.gaussian_filter(er.astype(np.float32), 16) + 1e-3) for q in range(3)], -1); hd = d["b"][0]; hx, hy, hr = (hd[0] + hd[4]) / 2 / k, (hd[1] + hd[5]) / 2 / k, max(hd[3], hd[7]) / k * 1.25; yy2, xx2 = np.mgrid[0:H, 0:W]; hm = np.clip((1.15 - np.hypot(xx2 - hx, yy2 - hy) / hr) * 4, 0, 1)[..., None]; top = full[int(max(0, hy - hr * .72)), int(hx)].astype(np.float32) if name not in ("man", "worker", "clerk", "aunt", "teen") else np.array([22, 20, 20.])
    if name in ("cat", "dog"): hm = hm * 0
    bk = bk * (1 - hm) + top * hm; hf = f32 - np.stack([nd.gaussian_filter(f32[..., q], 6) for q in range(3)], -1); bk = np.clip(bk + hf * .25 * (1 - hm), 0, 255); bkr = np.asarray(Image.fromarray(bk[y0:y1, x0:x1].astype(np.uint8)).resize((TW, TH), Image.LANCZOS))
    at = np.concatenate([fr, bkr], 1 if TH > TW else 0); Image.fromarray(at.clip(0, 255).astype(np.uint8)).save(R / f"public/tex/p_{name}.webp", quality=84, method=6)
    U = (px / k - x0) / (x1 - x0); Vv = (py / k - y0) / (y1 - y0)
    uv = np.r_[np.c_[U / 2, 1 - Vv], np.c_[U / 2 + .5, 1 - Vv]] if TH > TW else np.r_[np.c_[U, 1 - Vv / 2], np.c_[U, .5 - Vv / 2]]
    np.savez(OUT / f"{name}.npz", v=P.astype(np.float32), n=N.astype(np.float32), f=tri.astype(np.uint32), uv=np.clip(uv, 0, 1).astype(np.float32)); print(name, len(P), len(tri), P.min(0).round(2), P.max(0).round(2), flush=True)
if __name__ == "__main__":
    for n in sys.argv[1:] or D: run(n)
