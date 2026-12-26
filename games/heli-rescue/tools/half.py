# 中低檔用的半尺寸貼圖：python tools/half.py
from PIL import Image
for n in ['heli_c','heli_n','sky_clear','sky_dusk','sky_night']:
    a=Image.open(f'public/tex/{n}.webp'); b=a.resize((a.width//2,a.height//2),Image.LANCZOS); b.save(f'public/tex/{n}_h.webp',quality=88,method=6); print(n,a.mode,b.size)
# 低檔：岩石、船殼半尺寸；粗糙度圖三檔都用半尺寸（低頻，看不出差別）
for n in ['sky_gold','sky_moon']:
    a=Image.open(f'public/tex/{n}.webp'); a.resize((a.width//2,a.height//2),Image.LANCZOS).save(f'public/tex/{n}_h.webp',quality=86,method=6)
for n in ['rock_c','rock_n','hull_c','hull_n']:
    a=Image.open(f'public/tex/{n}.webp'); a.resize((512,512),Image.LANCZOS).save(f'public/tex/{n}_h.webp',quality=88,method=6)
for n in ['rock_r','hull_r']:
    a=Image.open(f'public/tex/{n}.webp')
    if a.width>512: a.resize((512,512),Image.LANCZOS).save(f'public/tex/{n}.webp',quality=85,method=6)
