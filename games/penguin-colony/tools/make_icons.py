"""手機圖示與啟動底色：先跑 W=640 H=640 node tools/lab.mjs icon icon2，再 python tools/make_icons.py"""
from pathlib import Path
from PIL import Image, ImageDraw
R = Path("android/app/src/main/res"); a = Image.open("artifacts/lab/icon.jpg").convert("RGB").crop((120, 0, 900, 780)); b = Image.open("artifacts/lab/icon2.jpg").convert("RGB")
def shape(im, n, round_):
    k = 4; m = Image.new("L", (n * k, n * k), 0); d = ImageDraw.Draw(m); (d.ellipse if round_ else lambda q, fill: d.rounded_rectangle(q, n * k * .22, fill=fill))((0, 0, n * k - 1, n * k - 1), fill=255)
    o = im.resize((n, n), Image.LANCZOS).convert("RGBA"); o.putalpha(m.resize((n, n), Image.LANCZOS)); return o
for q, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    d = R / f"mipmap-{q}"; shape(a, n, False).save(d / "ic_launcher.png"); shape(a, n, True).save(d / "ic_launcher_round.png"); b.resize((n * 9 // 4,) * 2, Image.LANCZOS).save(d / "ic_launcher_foreground.png")
for f in R.glob("drawable*/splash.png"): Image.new("RGB", Image.open(f).size, (11, 24, 38)).save(f)
