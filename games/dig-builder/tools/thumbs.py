"""shots/th_*.png → public/img/<代號>.webp（建築、關卡 300×188；寶物 150×150）"""
from pathlib import Path
from PIL import Image
o = Path('public/img'); o.mkdir(exist_ok=True); n = 0
for f in sorted(Path('shots').glob('th_*.png')):
    a = Image.open(f).convert('RGB'); k = f.stem[3:]
    if k[0] == 'f': w, h = a.size; q = int(h * .8); a = a.crop(((w - q) // 2, (h - q) // 2, (w + q) // 2, (h + q) // 2)).resize((150, 150), Image.LANCZOS)
    else: a = a.resize((300, 188), Image.LANCZOS)
    p = o / f"{k.replace('_', '')}.webp"; a.save(p, quality=80, method=6); n += p.stat().st_size
print('共', round(n / 1024), 'KB')
