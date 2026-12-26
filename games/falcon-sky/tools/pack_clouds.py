"""藍幕雲圖 → 1024 圖集（R=亮度、A=不透明度）"""
import numpy as np
from pathlib import Path
from PIL import Image
R = Path(__file__).resolve().parent.parent
atlas = Image.new("RGBA", (1024, 1024))
for k, n in enumerate(["cloud1", "cloud2", "cloud4", "cloud3"]):
    a = np.asarray(Image.open(R / f"art/raw/{n}.png").convert("RGB")).astype(float) / 255
    bg = np.stack([np.median(np.concatenate([a[:40].reshape(-1, 3), a[:, :30].reshape(-1, 3)]), 0)])[0]
    al = 1 - np.clip((a[..., 2] - a[..., 0]) / (bg[2] - bg[0]), 0, 1)
    L = np.clip((a[..., 0] - (1 - al) * bg[0]) / np.maximum(al, .05), 0, 1)
    al = np.clip((al - .10) / .86, 0, 1)
    ys, xs = np.where(al > .12); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    if n == "cloud3":                                   # 這張下緣被裁到，讓雲底淡出
        al *= np.clip((y1 - np.arange(1024)) / 260, 0, 1)[:, None] ** .8
    lo, hi = np.percentile(L[al > .6], [2, 99]); L = np.clip((L - lo) / (hi - lo), 0, 1)
    L = L * al + .72 * (1 - al)                          # 薄邊不要發黑
    im = Image.fromarray((np.dstack([L, L, L, al]) * 255).astype(np.uint8), "RGBA").crop((x0, y0, x1, y1))
    s = 472 / max(im.size); im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    atlas.paste(im, ((k % 2) * 512 + (512 - im.width) // 2, (k // 2) * 512 + (512 - im.height) // 2)); print(n, bg.round(2), im.size)
atlas.save(R / "public/tex/clouds.webp", quality=88, method=6, exact=True)
bgc = Image.new("RGBA", atlas.size, (90, 130, 190, 255)); bgc.alpha_composite(atlas); bgc.convert("RGB").resize((700, 700)).save(R / "art/_s.png")
