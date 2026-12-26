"""新篇章「洋流與巨影」的照片與剪影：art_src/raw/photos/w_*.jpg（遊戲畫面 1280×600）→ public/img/<物種>.webp、z_<地點>.webp、b_<地點>.webp、eye.webp；silh2/ 的白底黑圖 → s_<物種>.webp"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
R = Path(__file__).resolve().parent.parent; W = R / "art_src/raw/photos"; O = R / "public/img"
def cut(src, out, size, zoom, cx, cy, q=74):
    im = Image.open(W / f"w_{src}.jpg").convert("RGB"); w, h = im.size; r = size[0] / size[1]; ch = h / zoom; cw = ch * r
    if cw > w: cw = w; ch = cw / r
    x, y = min(max(cx * w - cw / 2, 0), w - cw), min(max(cy * h - ch / 2, 0), h - ch); im = im.crop((int(x), int(y), int(x + cw), int(y + ch))).resize(size, Image.LANCZOS); f = O / f"{out}.webp"; im.save(f, quality=q, method=6); print(out, f.stat().st_size)
for n, z, cx, cy in [("eagleray", 1.35, .50, .50), ("hagfish", 1.15, .47, .55), ("isopod", 1.15, .55, .52), ("osedax", 1.5, .47, .38), ("octopus", 1.08, .52, .48)]: cut(n, n, (336, 210), z, cx, cy)
for n, z, cx, cy in [("stream", 1.12, .55, .5), ("fall", 1.1, .58, .5), ("stern", 1.05, .52, .45), ("giant", 1.0, .48, .5)]: cut(n, "z_" + n, (560, 350), z, cx, cy); cut(n, "b_" + n, (1280, 600), 1, .5, .5, 70)
cut("eye", "eye", (1024, 544), 1, .48, .5, 80)
S = R / "art_src/raw/silh2"; w, h = 288, 180
def silh(im, out):
    m = im.convert("L").point(lambda v: 255 if v > 200 else 0 if v < 50 else int((v - 50) * 1.7)); m = m.crop(m.getbbox()); k = min((w - 44) / m.width, (h - 34) / m.height); m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    if k > 1.05: m = m.filter(ImageFilter.GaussianBlur(k * .7)).point(lambda v: max(0, min(255, int((v - 88) * 3.2))))
    o = Image.new("L", (w, h)); o.paste(m, ((w - m.width) // 2, (h - m.height) // 2)); a = Image.new("RGBA", (w, h), (190, 234, 228, 0)); a.putalpha(o); f = O / f"s_{out}.webp"; a.save(f, quality=60, alpha_quality=70, method=6); print("s_" + out, f.stat().st_size)
s = Image.open(S / "sheet.jpg")
for i, n in enumerate(["_", "eagleray", "hagfish", "isopod", "osedax"]):
    if n != "_": silh(s.crop((i % 3 * 426, i // 3 * 280, i % 3 * 426 + 420, i // 3 * 280 + 262)), n)
if (S / "octopus.jpg").exists(): silh(Image.open(S / "octopus.jpg").crop((0, 0, 420, 262)), "octopus")
