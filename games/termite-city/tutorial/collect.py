"""把錄好的圖與影片搬到 tutorial/，並用封面做安裝檔圖示與啟動畫面：python tutorial/collect.py <封面截圖名稱>"""
import glob, shutil, sys
from pathlib import Path
from PIL import Image, ImageDraw
R = Path(__file__).resolve().parent.parent; O = R / "tutorial/out"
one = lambda tag, n: Image.open(glob.glob(str(O / f"termite-city_{tag}_*_{n}.jpg"))[0]).convert("RGB")
for n in ("01", "02", "03", "04", "05", "06"): one("tut", n).save(R / f"tutorial/{n}.jpg", quality=86)
shutil.copy(O / "termite-city_tut.mp4", R / "tutorial/tutorial.mp4")
c = one("cover", sys.argv[1] if len(sys.argv) > 1 else "c"); c.resize((1280, 720), Image.LANCZOS).save(R / "tutorial/cover.jpg", quality=90)
def crop(im, w, h, cx=.5, cy=.5):
    k = min(im.width / w, im.height / h); a, b = w * k, h * k; x = min(max(im.width * cx - a / 2, 0), im.width - a); y = min(max(im.height * cy - b / 2, 0), im.height - b)
    return im.crop((round(x), round(y), round(x + a), round(y + b))).resize((w, h), Image.LANCZOS)
box = tuple(map(float, sys.argv[2:4])) if len(sys.argv) > 3 else (.5, .5)
for f in (R / "android/app/src/main/res").rglob("*.png"):
    w, h = Image.open(f).size; im = crop(c, w, h, *box)
    if f.stem.endswith("_round"):
        m = Image.new("L", (w * 4, h * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, w * 4 - 1, h * 4 - 1), fill=255); im = im.convert("RGBA"); im.putalpha(m.resize((w, h), Image.LANCZOS))
    im.save(f)
print("ok", (R / "tutorial/tutorial.mp4").stat().st_size)
