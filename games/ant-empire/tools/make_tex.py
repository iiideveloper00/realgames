"""把 assets_src/raw 的圖做成無縫貼圖＋法線圖（webp）。缺圖時先用雜訊代替，讓程式能跑。"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
R = Path(__file__).resolve().parent.parent; RAW = R / "assets_src/raw"; OUT = R / "assets_src/tex"; OUT.mkdir(parents=True, exist_ok=True)
FB = dict(soil=(62, 44, 30), sand=(190, 165, 130), moss=(70, 98, 30), rock=(135, 130, 124), bark=(100, 74, 52), blade=(88, 130, 44), leaf=(150, 96, 52), cookie=(200, 150, 85), pano=(120, 140, 70))
GR = dict(soil=((2400, .17, (.03, 0, -.02)), (15000, .3, (.05, 0, -.05)), (60000, .26, (.03, 0, -.03))), sand=((5000, .22, (.05, .01, -.05)), (30000, .3, (.1, .02, -.09))), moss=((9000, .4, (.08, 0, -.05)), (60000, .3, (0, 0, 0))))   # 顆粒層：數量、明暗、色偏
def load(n, size):
    p = RAW / f"{n}.png"
    if p.exists(): return np.asarray(Image.open(p).convert("RGB").resize(size, Image.LANCZOS), np.float32) / 255
    rng = np.random.default_rng(3); a = sum(nd.gaussian_filter(rng.standard_normal(size[::-1]), s, mode="wrap") * s for s in (1, 3, 9, 27)); a = a / a.std() * .16
    c = np.array(FB[n], np.float32) / 255 * (1 + a[..., None] * (.55 if n in GR else 1))
    if n == 'bark':      # 直向纖維與裂紋
        f = sum(nd.gaussian_filter(rng.standard_normal(size[::-1]), (s * 14, s), mode='wrap') * s for s in (1.2, 3, 7)); f /= f.std(); c = c * (1 + f[..., None] * .2 - (np.abs(f) < .14)[..., None] * .28)
    for cnt, amp, tint in GR.get(n, ()):      # 週期性的顆粒：每顆有自己的顏色與圓弧明暗
        w, h = size; p = rng.random((cnt, 2)) * (w, h); t = cKDTree(p, boxsize=(w, h)); yy, xx = np.mgrid[0:h, 0:w].astype(np.float64); L = (w * h / cnt) ** .5; wx, wy = (nd.gaussian_filter(rng.standard_normal((h, w)), max(1, L * .3), mode='wrap') for _ in 'ab'); xx = (xx + wx / wx.std() * L * .22) % w; yy = (yy + wy / wy.std() * L * .22) % h; d, i = t.query(np.dstack([xx, yy]).reshape(-1, 2) + .01, k=2); d = d.reshape(h, w, 2); i = i.reshape(h, w, 2)[..., 0]
        edge = np.clip((d[..., 1] - d[..., 0]) / (d.mean() * .55), 0, 1); shade = (edge ** .6 - .62) * amp; own = rng.standard_normal(cnt)[i] * amp * .55; warm = rng.standard_normal(cnt)[i][..., None] * np.array(tint)
        c = c * (1 + (shade + own)[..., None] + warm)
    return np.clip(c, 0, 1)
def flat(a, s):      # 去掉大範圍明暗不均，重複鋪時才看不出接縫週期
    m = nd.gaussian_filter(a, (s, s, 0), mode="reflect"); return np.clip(a / np.maximum(m, .02) * m.mean((0, 1)), 0, 1)
def seamless(a, k=.16):
    h, w, _ = a.shape
    for ax, n in ((0, h), (1, w)):
        b = int(n * k); a = np.moveaxis(a, ax, 0); t = np.linspace(0, 1, b)[:, None, None]; t = t * t * (3 - 2 * t)
        # 末段漸變成「開頭之前」的內容，再裁掉重疊
        head = a[:b].copy(); body = a[b:].copy(); body[-b:] = body[-b:] * (1 - t) + head * t; a = np.moveaxis(body, 0, ax)
    return a
def save(a, n, size=None, q=86):
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)); im = im.resize(size, Image.LANCZOS) if size else im; im.save(OUT / f"{n}.webp", quality=q, method=6); print(n, im.size, (OUT / f"{n}.webp").stat().st_size // 1024, "KB", im.resize((1, 1), Image.BOX).getpixel((0, 0)))
def normal(a, st):
    g = a[..., :3].mean(-1); h = nd.gaussian_filter(g, .7, mode="wrap") + .8 * nd.gaussian_filter(g, 3, mode="wrap") + 1.2 * nd.gaussian_filter(g, 9, mode="wrap")
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * st; dy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * st; n = np.dstack([-dx, -dy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * .5 + .5
for n, sz, st in (("soil", 1024, 3.2), ("sand", 1024, 3.), ("moss", 1024, 3.), ("rock", 1024, 2.4), ("bark", 1024, 3.2), ("cookie", 512, 2.6)):
    a = load(n, (1024, 1024)); a = seamless(flat(a, 130)) if (RAW / f'{n}.png').exists() else a
    if n == 'rock': a = np.clip((a / a.mean((0, 1)) - 1) * .8 + 1, 0, 2) * np.array(FB[n]) / 255 * .95
    a = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((sz, sz), Image.LANCZOS), np.float32) / 255
    save(a, n); save(normal(a, st), n + "_n", (sz // 2, sz // 2) if sz > 512 else None, 88)
b = load("blade", (512, 512)); m = b.mean((0, 1)); b = seamless(np.dstack([flat(b, 60)]), .2); save(np.asarray(Image.fromarray((b * 255).astype(np.uint8)).resize((256, 512))) / 255 * np.minimum(1.9, .5 / m.max()), "blade")
# 落葉：白底去背，依外接框裁切
a = load("leaf", (1024, 1024))
if (RAW / "leaf.png").exists():
    mask = (a.min(-1) < .86) & ((a.max(-1) - a.min(-1) > .07) | (a.max(-1) < .6)); lab, k = nd.label(nd.binary_closing(mask, iterations=2)); s = nd.sum(mask, lab, range(1, k + 1)); mask = nd.binary_fill_holes(lab == 1 + int(np.argmax(s))) & ~((a.min(-1) > .9)); ys, xs = np.where(mask)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max(); al = nd.gaussian_filter(nd.binary_erosion(mask, iterations=1).astype(np.float32), .8)
    idx = nd.distance_transform_edt(~nd.binary_erosion(mask, iterations=3), return_distances=False, return_indices=True); a = a[idx[0], idx[1]]; rgba = np.dstack([a, al])[y0:y1, x0:x1]; print("leaf box", x1 - x0, y1 - y0)
else: yy, xx = np.mgrid[0:1024, 0:1024] / 1024; rgba = np.dstack([a, (np.abs(xx - .5) < .5 * np.sin(np.pi * yy ** .85) ** .7).astype(np.float32)])
save(rgba, "leaf", (512, 1024)); p = load("pano", (1472, 832)); save(nd.gaussian_filter(p, (5, 5, 0), mode="nearest"), "pano", (736, 416), 90)
if (RAW / "cover.png").exists(): Image.open(RAW / "cover.png").convert("RGB").save(R / "public/cover.webp", quality=84)
