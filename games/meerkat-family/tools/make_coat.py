"""把參考圖做成毛色圖集 public/tex/coat.webp（1024×1024）：上半＝身體側面，左下＝臉正面，右下＝頭側面。背景往外補毛色，投影稍微超出輪廓也不會露灰底。"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, distance_transform_edt, binary_erosion, binary_fill_holes, gaussian_filter, label
R = Path(__file__).resolve().parent.parent; I = lambda n: np.asarray(Image.open(R / f'art/img/{n}.png').convert('RGB'), np.float32)
def fill(a, er=5):
    """去背並把最近的毛色往外推，再略糊，避免灰底混進來"""
    bg = np.median(np.concatenate([a[:20].reshape(-1,3), a[:, :8].reshape(-1,3)]), 0); d = np.abs(a - bg).max(-1); sat = a.max(-1) - a.min(-1)
    lum = a.mean(-1); m = (lum < bg.mean() - 30) | (sat > 22); m = binary_fill_holes(m); lb, n = label(m); sz = np.bincount(lb.ravel()); sz[0] = 0; m = sz[lb] > 4000; m = binary_erosion(m, iterations=er)
    i = distance_transform_edt(~m, return_distances=False, return_indices=True); f = a[i[0], i[1]]; b = np.stack([gaussian_filter(f[..., c], 5) for c in range(3)], -1); return np.where(m[..., None], a, b), m
def warp(a, w, h, fx):
    v, u = np.mgrid[0:h, 0:w].astype(np.float32); px, py = fx((u + .5) / w, (v + .5) / h); k = max(1., abs(px[0, 1] - px[0, 0]))
    a = np.stack([gaussian_filter(a[..., c], .42 * k if k > 1.2 else 0) for c in range(3)], -1); return np.stack([map_coordinates(a[..., c], [py - .5, px - .5], order=1, mode='nearest') for c in range(3)], -1)
out = np.zeros((1024, 1024, 3), np.float32)
Q, mq = fill(I('ref_quad')); out[:512] = warp(Q, 1024, 512, lambda u, v: (u * 1774, v * 887))
H = I('ref_head'); W = H.shape[1]
F, mf = fill(H[:, :724], 4); S, ms = fill(H[:, 1449:], 4)
# 正面：u → x ±.20、v → y .95→.69；眼、鼻、下巴分段對齊
ys = [.95, .931, .835, .784, .718, .69]; ps = [36, 70, 250, 385, 466, 520]
out[512:, :512] = warp(F, 512, 512, lambda u, v: (370 + (u - .5) * .40 * 1835, np.interp(-(.95 - v * .26), [-q for q in ys], ps)))
# 側面：u → z .46→.90、v → y .95→.69；用鼻尖、眼、耳三點對齊
A = np.array([[.891,.781,1],[.7375,.835,1],[.571,.80,1]]); X = np.linalg.solve(A, np.array([2152,1918,1655.]) - 1449); Y = np.linalg.solve(A, np.array([370,245,345.])); print('頭頂應在 70：', Y @ [.61,.931,1], '下巴應在 480：', Y @ [.70,.72,1])
yt = [.95,.931,.835,.784,.718,.69]
def side(u, v):
    z = .46 + u * .44; y = .95 - v * .26; py = np.interp(-y, [-q for q in yt], [40, 72, 245, 372, 478, 530]) + (z - .72) * 0; ear = np.clip((.70 - z) / .13, 0, 1) * np.clip((.90 - y) / .05, 0, 1); return X[0]*z + X[1]*np.clip(y, .74, .90) + X[2], py + ear * 12
out[512:, 512:] = warp(S, 512, 512, side)
im = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)); im.save(R / 'art/raw/coat.png'); im.save(R / 'public/tex/coat.webp', quality=88); print('coat', (R / 'public/tex/coat.webp').stat().st_size // 1024, 'KB')
