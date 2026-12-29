"""assets_src/raw/*.png → 無縫貼圖＋法線（assets_src/tex/*.webp）、開場用小圖（public/tex/s）、去背卡片與全景（public/tex）。
python tools/make_tex.py [名稱…]；之後 node tools/make_ktx2.mjs"""
import sys
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parent.parent; RAW = R / "assets_src/raw"; SRC = R / "assets_src/tex"; OUT = R / "public/tex"; (OUT / "s").mkdir(parents=True, exist_ok=True); SRC.mkdir(exist_ok=True)
want = sys.argv[1:]
def load(n): return np.asarray(Image.open(RAW / f"{n}.png").convert("RGB"), np.float32) / 255
def flat(a, s):   # 去掉大範圍明暗，重複鋪時看不出週期
    m = nd.gaussian_filter(a, (s, s, 0), mode="reflect"); return np.clip(a / np.maximum(m, .02) * m.mean((0, 1)), 0, 1)
def seamless(a, k=.16):
    for ax in (0, 1):
        b = int(a.shape[ax] * k); a = np.moveaxis(a, ax, 0); t = np.linspace(0, 1, b)[:, None, None]; t = t * t * (3 - 2 * t)
        head = a[:b].copy(); body = a[b:].copy(); body[-b:] = body[-b:] * (1 - t) + head * t; a = np.moveaxis(body, 0, ax)
    return a
def img(a): return Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
def normal(a, st):
    g = a[..., :3].mean(-1); h = nd.gaussian_filter(g, .8, mode="wrap") + .8 * nd.gaussian_filter(g, 3, mode="wrap") + 1.2 * nd.gaussian_filter(g, 9, mode="wrap")
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * st; dy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * st
    n = np.dstack([-dx, -dy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * .5 + .5
for n, st in (("hide", 3.),):   # 泥土類由 make_mud.py 算
    if (want and n not in want) or not (RAW / f"{n}.png").exists(): continue
    a = np.asarray(img(seamless(flat(load(n), 120))).resize((1024, 1024), Image.LANCZOS), np.float32) / 255
    img(a).save(SRC / f"{n}.webp", quality=92); N = img(normal(a, st)).resize((512, 512), Image.LANCZOS); N.save(SRC / f"{n}_n.webp", quality=95)
    img(a).resize((256, 256), Image.LANCZOS).save(OUT / f"s/{n}.webp", quality=80); N.resize((256, 256), Image.LANCZOS).save(OUT / f"s/{n}_n.webp", quality=84)
    print(n, a.mean((0, 1)).round(2))
def cut(n, size, lo=.035, hi=.13, bottom=True):   # 黑底去背：亮度當透明度，邊緣顏色往外補，裁到外框
    if (want and n not in want) or not (RAW / f"{n}.png").exists(): return
    a = load(n); m = nd.gaussian_filter(1 - a.min(-1) if n == "baobab" else a.max(-1), .6);   # 猴麵包樹是白底
    al = np.clip((m - lo) / (hi - lo), 0, 1)
    if n in ("baobab", "wing"): al = np.maximum(al, nd.binary_fill_holes(nd.binary_closing(al > .5, iterations=3 if n == "wing" else 1)) * 1.)
    if n == "wing": lab, k = nd.label(al > .5); s = nd.sum(al > .5, lab, range(1, k + 1)); al *= nd.binary_dilation(lab == 1 + int(np.argmax(s)), iterations=2)
    ys, xs = np.where(al > .5); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    i = nd.distance_transform_edt(al < .85, return_distances=False, return_indices=True); c = a[i[0], i[1]]
    out = img(np.dstack([c, al])[y0:y1, x0:x1]).resize(size, Image.LANCZOS); out.save(OUT / f"{n}.webp", quality=86, method=6, exact=True); print(n, (x1 - x0, y1 - y0), "→", size, (OUT / f"{n}.webp").stat().st_size // 1024, "KB")
cut("tuft", (512, 512)); cut("baobab", (512, 512)); cut("wing", (128, 512), .05, .2)
if not want or "straw" in want:   # 乾草葉：直向纖維、中肋、褐斑，往葉緣稍深
    rng = np.random.default_rng(9); f = lambda sy, sx: (lambda q: q / q.std())(nd.gaussian_filter(rng.standard_normal((512, 256)), (sy, sx), mode="wrap")); u = np.abs(np.linspace(-1, 1, 256))[None]
    v = .62 + f(60, 1.1) * .05 + f(90, 3) * .05 + f(40, 30) * .05 + .1 * np.exp(-(u / .07) ** 2) - .14 * u ** 3 - np.clip(f(7, 2.2) - 2.1, 0, 1) * .3; g = np.clip(f(80, 40) * .12, 0, .3)[..., None]
    a = v[..., None] * np.array([1.18, .98, .60]) * (1 - g) + v[..., None] * np.array([.72, .86, .40]) * g; img(a).save(OUT / "straw.webp", quality=86)
for n in ("pano_gold", "pano_storm"):   # 左右可接（末段漸變成開頭），上緣淡出交給著色器
    if (want and n not in want) or not (RAW / f"{n}.png").exists(): continue
    a = load(n); L = a.mean(-1, keepdims=True); a = np.clip(L + (a - L) * (.62 if n == "pano_storm" else .9), 0, 1); b = int(a.shape[1] * .14); t = np.linspace(0, 1, b)[None, :, None]; t = t * t * (3 - 2 * t); h = a[:, :b].copy(); a = a[:, b:].copy(); a[:, -b:] = a[:, -b:] * (1 - t) + h * t
    img(a).resize((2048, 768), Image.LANCZOS).save(OUT / f"{n}.webp", quality=84, method=6); print(n, (OUT / f"{n}.webp").stat().st_size // 1024, "KB")
