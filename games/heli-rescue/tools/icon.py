# 從 tools/t_icon.mjs 拍的正方形截圖做 Android 圖示與啟動畫面： python tools/icon.py 圖.jpg
import sys, glob, os
from PIL import Image, ImageDraw
a = Image.open(sys.argv[1]).convert('RGB'); R = 'android/app/src/main/res/'
D = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
W = a.width; core = a.crop((W // 6, W // 6, W * 5 // 6, W * 5 // 6))   # 自適應圖示只露出中央 2/3
for d, s in D.items():
    a.resize((s * 108 // 48,) * 2, Image.LANCZOS).save(f'{R}mipmap-{d}/ic_launcher_foreground.png')
    c = core.resize((s * 4,) * 2, Image.LANCZOS)
    for n, r in (('ic_launcher', .18), ('ic_launcher_round', .5)):
        m = Image.new('L', c.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, s * 4 - 1, s * 4 - 1), int(s * 4 * r), fill=255); o = c.convert('RGBA'); o.putalpha(m); o.resize((s, s), Image.LANCZOS).save(f'{R}mipmap-{d}/{n}.png')
for f in glob.glob(R + 'drawable*/splash.png'):
    w, h = Image.open(f).size; Image.new('RGB', (w, h), (11, 20, 24)).save(f, optimize=True)
core.resize((192, 192), Image.LANCZOS).save('public/icon.png', optimize=True)
