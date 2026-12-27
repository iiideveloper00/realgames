"""轉場底圖：先把風景糊好、壓暗、縮到 96 寬；放大就是柔的，不必在手機上即時模糊。python tools/make_blur.py"""
import glob, os
from PIL import Image, ImageFilter, ImageEnhance
n = 0
for f in sorted(glob.glob('public/pic/at_*.webp')):
    i = Image.open(f).convert('RGB'); w = 96; h = round(i.height * w / i.width); i = ImageEnhance.Brightness(i.filter(ImageFilter.GaussianBlur(i.width / 60)).resize((w, h), Image.LANCZOS)).enhance(0.5); o = f.replace('at_', 'bl_'); i.save(o, quality=80, method=6); n += os.path.getsize(o)
print(n, 'bytes')
