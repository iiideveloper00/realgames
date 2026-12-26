"""把本地 Qwen-Image 產的原圖做成可無縫重複的遊戲貼圖。 python tools/ai_tex.py [名稱...]  art_src/raw/*.png → public/tex/*.webp"""
import sys
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent; RAW = R / "art_src/raw"; OUT = R / "public/tex"
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def seamless(a, seed=1, w=.10):
    n = a.shape[0]; g = np.random.default_rng(seed)
    for ax in (1, 0):
        x = np.abs(np.arange(n) / n - .5) * 2; x = np.broadcast_to(x if ax else x[:, None], (n, n))
        nz = nd.gaussian_filter(g.random((n, n)), 14, mode="wrap"); nz = (nz - nz.mean()) / nz.std() * .07
        k = ss(.62 + w, .62 - w, x + nz)[..., None]; k *= ss(1, .93, x)[..., None]; a = a * k + np.roll(a, n // 2, ax) * (1 - k)
    return a
def flat(a, s=120, k=.8):   # 去掉大範圍明暗，避免重複時看出方塊
    l = a.mean(-1); lo = nd.gaussian_filter(l, s, mode="wrap"); return a * (1 + k * (lo.mean() / np.maximum(lo, 1) - 1))[..., None]
def notch(a):   # 本地模型的細格紋是固定週期：在頻譜上把尖峰壓回周圍水準
    n = a.shape[0]; fy, fx = np.mgrid[0:n, 0:n] - n // 2; far = np.hypot(fy, fx) > n * .045; o = np.empty_like(a)
    for c in range(3):
        F = np.fft.fftshift(np.fft.fft2(a[..., c])); m = np.log(np.abs(F) + 1); med = nd.median_filter(m, 9); k = np.where(far & (m - med > 1.3), np.exp(med - m), 1); o[..., c] = np.fft.ifft2(np.fft.ifftshift(F * k)).real
    return nd.gaussian_filter(o, (.6, .6, 0))
def load(n):
    f = n + "2" if (RAW / f"{n}2.png").exists() else n; im = Image.open(RAW / f"{f}.png").convert("RGB"); b = CROP.get(n); im = im.crop(b).resize((1024, 1024), Image.LANCZOS) if b else im; return notch(np.asarray(im, float))
CROP = {"whale": (200, 330, 760, 890), "squid": (500, 475, 750, 725), "chimney": (330, 330, 700, 700)}
def tile(n, mean=None, con=1., sat=1.): 
    a = flat(seamless(flat(load(n)))); l = a.mean(-1, keepdims=True); a = l + (a - l) * sat; m = a.mean(); a = (a - m) * con + (mean or m); return a
def save(n, a, size=1024, q=82):
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((size, size), Image.LANCZOS); im.save(OUT / f"{n}.webp", quality=q, method=6); print(n, im.size, (OUT / f"{n}.webp").stat().st_size // 1024, "KB", "mean", np.round(a.mean((0, 1))))
JOBS = {"sand": dict(mean=158, con=1.1), "reef": dict(mean=122, con=1.1, sat=1.1), "basalt": dict(mean=82, con=1.1, sat=.7), "rust": dict(mean=88, con=1.1, sat=.75), "chimney": dict(mean=100, con=1.05), "squid": dict(mean=128, con=1.05, sat=.95)}
if __name__ == "__main__":
    for n in sys.argv[1:] or JOBS:
        if (RAW / f"{n}.png").exists(): save(n, tile(n, **JOBS[n]), 512 if n in ("squid", "chimney") else 1024)
