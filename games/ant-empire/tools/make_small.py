"""開場用的小貼圖：先上下翻好（位圖上傳時不能翻），256 見方；開始玩之後才在背景換成 KTX2。python tools/make_small.py"""
import glob, os
from PIL import Image
os.makedirs('public/tex/s', exist_ok=True); n = 0
for f in sorted(glob.glob('assets_src/tex/*.webp')):
    k = os.path.basename(f)[:-5]; i = Image.open(f); i = i.convert('RGBA' if k == 'leaf' else 'RGB').transpose(Image.FLIP_TOP_BOTTOM); big = k in ('blade', 'pano')
    if not big: i = i.resize((256, 256), Image.LANCZOS)
    o = f'public/tex/s/{k}.webp'; i.save(o, quality=92 if big else 78 if k.endswith('_n') else 72, method=6); s = os.path.getsize(o); n += s; print(k, i.size, s // 1024, 'KB')
print('共', n // 1024, 'KB')
