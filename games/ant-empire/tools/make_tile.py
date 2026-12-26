"""磨石子地磚（可無縫重複）：石米大小混合、斷面有角、水泥底有細孔。輸出 tile.webp（顏色）；粗糙度由著色器用亮度推。"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy.spatial import cKDTree
from scipy import ndimage as nd
S = 1024; rng = np.random.default_rng(31); OUT = Path(__file__).resolve().parent.parent / "assets_src/tex"  # 之後跑 make_ktx2.mjs
yy, xx = np.mgrid[0:S, 0:S].astype(np.float64)
def warp(s, a):
    n = nd.gaussian_filter(rng.standard_normal((S, S)), s, mode="wrap"); return n / n.std() * a
base = np.ones((S, S, 3)) * np.array([.70, .67, .60]); base *= (1 + warp(40, .03) + warp(3, .02) + rng.standard_normal((S, S)) * .025)[..., None]
pore = nd.gaussian_filter(rng.random((S, S)), 1.2, mode="wrap"); base[pore < np.quantile(pore, .012)] *= .5
img = base.copy(); taken = np.zeros((S, S), bool)
PAL = np.array([[.93, .91, .86], [.80, .74, .64], [.62, .50, .37], [.34, .33, .32], [.17, .17, .18], [.45, .50, .45], [.72, .40, .29], [.88, .80, .62]]); W = np.array([.27, .19, .13, .12, .08, .1, .05, .06])
# 石米：Voronoi 的胞收縮後就是有稜角的碎石；三種大小疊著放
for n, shrink, keep in ((150, 9, .62), (900, 4.2, .5), (5200, 1.9, .36)):
    p = rng.random((n, 2)) * S; t = cKDTree(p, boxsize=S); X = (xx + warp(14, 2.2)) % S; Y = (yy + warp(14, 2.2)) % S
    d, i = t.query(np.dstack([X, Y]).reshape(-1, 2), k=2); d = d.reshape(S, S, 2); i = i.reshape(S, S, 2)[..., 0]; edge = d[..., 1] - d[..., 0]
    on = rng.random(n) < keep; m = on[i] & (edge > shrink) & ~taken; near = nd.distance_transform_edt(~np.pad(taken, 0)) if taken.any() else np.full((S, S), 99.); m &= near > shrink * .5
    col = PAL[rng.choice(len(PAL), n, p=W)] * (1 + rng.standard_normal((n, 1)) * .1); vein = warp(5, .05) + warp(1.4, .035)
    k = np.clip((edge - shrink) / 2.2, 0, 1)[..., None] * m[..., None]; img = img * (1 - k) + col[i] * (1 + vein[..., None]) * k; taken |= m
img = np.clip(img, 0, 1); Image.fromarray((img * 255).astype(np.uint8)).save(OUT / "tile.webp", quality=84, method=6); print((OUT / "tile.webp").stat().st_size // 1024, "KB")
