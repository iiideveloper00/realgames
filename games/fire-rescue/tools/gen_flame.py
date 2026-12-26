"""離線 2D 燃燒流體模擬 → 可循環的火焰與煙團逐格動畫圖集（CPU，numba）。
flame.webp：8x8 格，每格 128x192；R=溫度、G=煙灰/遮蔽、B=邊緣細節。puff.webp：4x4 蒸氣／煙團。"""
import numpy as np, sys
from numba import njit, prange, set_num_threads
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter
set_num_threads(6)
OUT = Path(__file__).resolve().parent.parent / "public" / "tex"
@njit(fastmath=True)
def samp(a, y, x):
    H, W = a.shape; y = min(max(y, 0.), H - 1.001); x = min(max(x, 0.), W - 1.001); i = int(y); j = int(x); fy = y - i; fx = x - j
    return (a[i, j] * (1 - fx) + a[i, j + 1] * fx) * (1 - fy) + (a[i + 1, j] * (1 - fx) + a[i + 1, j + 1] * fx) * fy
@njit(parallel=True, fastmath=True)
def advect(a, u, v, dt):
    H, W = a.shape; o = np.empty_like(a)
    for i in prange(H):
        for j in range(W):
            y = i - dt * v[i, j]; x = j - dt * u[i, j]; ym = i - .5 * dt * samp(v, (y + i) / 2, (x + j) / 2) * 2; xm = j - .5 * dt * samp(u, (y + i) / 2, (x + j) / 2) * 2
            o[i, j] = samp(a, ym, xm)
    return o
@njit(parallel=True, fastmath=True)
def project(u, v, p, it):
    H, W = u.shape; d = np.zeros((H, W))
    for i in prange(1, H - 1):
        for j in range(1, W - 1): d[i, j] = .5 * (u[i, j + 1] - u[i, j - 1] + v[i + 1, j] - v[i - 1, j])
    for k in range(it):
        for c in range(2):
            for i in prange(1, H - 1):
                for j in range(1 + (i + c) % 2, W - 1, 2): p[i, j] = p[i, j] * -.7 + 1.7 * .25 * (p[i + 1, j] + p[i - 1, j] + p[i, j + 1] + p[i, j - 1] - d[i, j])
        p[0, :] = p[1, :]; p[-1, :] = 0; p[:, 0] = 0; p[:, -1] = 0
    for i in prange(1, H - 1):
        for j in range(1, W - 1): u[i, j] -= .5 * (p[i, j + 1] - p[i, j - 1]); v[i, j] -= .5 * (p[i + 1, j] - p[i - 1, j])
def vort(u, v, eps, dt):
    w = np.gradient(v, axis=1) - np.gradient(u, axis=0); m = np.abs(w); gy, gx = np.gradient(m); l = np.sqrt(gx * gx + gy * gy) + 1e-5
    u += dt * eps * (gy / l) * w; v -= dt * eps * (gx / l) * w
def flame(frames=64, blend=16, H=384, W=256, BU=.030, VO=.30, C0=.0045, C1=.020, DR=.9915, TU=.05, save=True):
    R = np.random.default_rng(3); u = np.zeros((H, W)); v = np.zeros((H, W)); T = np.zeros((H, W)); S = np.zeros((H, W)); F = np.zeros((H, W)); p = np.zeros((H, W)); y, x = np.mgrid[0:H, 0:W]; out = []
    ph = R.random(8) * 6.28; dt = 1.0; sub = 7; tt = 0.; tb = [(R.uniform(.03, .11), R.uniform(.025, .09), R.random() * 6.28, R.random() * 6.28, R.uniform(-.06, .06), R.uniform(.08, .2)) for _ in range(5)]
    for f in range(-40, frames + blend):
        for s in range(sub):
            tt += 1; sx = (x - W / 2) / (W * .24); n = sum(np.sin(x * (.05 + .06 * k) + ph[k] + tt * (.05 + .021 * k) * (-1) ** k) for k in range(5)) / 5
            src = np.clip(1 - sx ** 2, 0, 1) ** .7 * (.18 + 1.9 * n).clip(0, 1.2) * (y < 13)
            F = np.maximum(F, src); burn = np.minimum(F, .055 * (F > .02)); F -= burn; T = np.minimum(1.25, T + burn * 3.2); S += burn * .35
            v += dt * (T * BU - S * .003); vort(u, v, VO, dt); ps = sum(np.sin(x * kx + fx + tt * w) * np.sin(y * ky + fy - tt * wy) for kx, ky, fx, fy, w, wy in tb); gy, gx = np.gradient(ps); u += TU * gy * 8; v -= TU * gx * 8
            project(u, v, p, 26); u, v = advect(u, u, v, dt) * DR, advect(v, u, v, dt) * DR
            u[:2] = 0; v[:2] = np.maximum(v[:2], 0); u[:, :3] *= .5; u[:, -3:] *= .5
            T = advect(T, u, v, dt); S = advect(S, u, v, dt) * .985; F = advect(F, u, v, dt); T = np.maximum(0, T - C0 - C1 * T ** 3 - .05 * np.maximum(0, gaussian_filter(T, 5) * -1 + T * .75))
        if f >= 0: out.append(np.stack([T, S], 0).copy())
    a = np.array(out); 
    for k in range(blend): t = (k + .5) / blend; a[k] = a[frames + k] * (1 - t) + a[k] * t
    a = a[:frames]; cw, ch = 128, 192; at = np.zeros((8 * ch, 8 * cw, 3)); edge = np.minimum(1, np.minimum(np.arange(cw), cw - 1 - np.arange(cw)) / 14)[None]; top = np.minimum(1, (np.arange(ch)) / 26)[:, None]; bx = (np.arange(cw) - cw / 2 + .5) / (cw * .27); top = top * np.clip((ch - 1 - np.arange(ch)[:, None] - 13 * np.minimum(1, bx * bx)[None]) / 12, 0, 1) ** .8
    for k in range(frames):
        q = a[k].reshape(2, ch, 2, cw, 2).mean((2, 4))[:, ::-1]; t = np.clip(q[0] / 1.05, 0, 1) * edge * top; s = np.clip(q[1] * 1.4, 0, 1) * edge * top
        g = np.hypot(*np.gradient(t)); r, c = divmod(k, 8); at[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw] = np.stack([t, s, np.clip(g * 6, 0, 1)], -1)
    if save: Image.fromarray((at * 255).astype(np.uint8)).save(OUT / "flame.webp", quality=88, method=6)
    return at
def puff():
    sys.path.insert(0, str(Path(__file__).parent)); n = 128; at = np.zeros((4 * n, 4 * n, 4)); y, x = np.mgrid[-1:1:n * 1j, -1:1:n * 1j]
    R = np.random.default_rng(9)
    def fb(b):
        fx = np.fft.fftfreq(n)[None] * n; fy = np.fft.fftfreq(n)[:, None] * n; f = np.hypot(fx, fy); f[0, 0] = 1; a = f ** (-b / 2); a[0, 0] = 0; z = np.fft.ifft2(np.fft.fft2(R.standard_normal((n, n))) * a).real; return z / z.std()
    for k in range(16):
        r = np.hypot(x, y) + .17 * fb(3.4); d = np.clip(1 - r / .82, 0, 1) ** .8 * np.clip(.82 + .24 * fb(3.0), 0, 1.3); d *= np.clip((1 - np.hypot(x, y)) * 5, 0, 1); gy, gx = np.gradient(d); nz = 1 / np.sqrt(1 + 60 * (gx ** 2 + gy ** 2))
        i, j = divmod(k, 4); at[i * n:(i + 1) * n, j * n:(j + 1) * n] = np.stack([.5 - gx * 5 * nz, .5 + gy * 5 * nz, nz, d], -1)
    Image.fromarray((at.clip(0, 1) * 255).astype(np.uint8), "RGBA").save(OUT / "puff.webp", quality=88, method=6)
if __name__ == "__main__":
    a = flame(); puff()
    t = a[..., 0:1]; c = np.concatenate([np.clip(t * 2.6, 0, 1), np.clip(t * 2.6 - .75, 0, 1) , np.clip(t * 3 - 2.1, 0, 1)], -1); Image.fromarray((c * 255).astype(np.uint8)).save(OUT.parent.parent / ".shots" / "flame.jpg")
