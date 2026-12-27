"""改前改後並排：python tools/pair.py 舊前綴 新前綴 [名稱…] → shots/look/pair_<名稱>.jpg；另列平均色差"""
import sys; from pathlib import Path; from PIL import Image, ImageChops, ImageStat
D = Path('shots/look'); a, b = sys.argv[1:3]
for f in sorted(D.glob(f'{a}_*.png')):
    n = f.stem[len(a) + 1:]
    if sys.argv[3:] and n not in sys.argv[3:]: continue
    g = D / f'{b}_{n}.png'
    if not g.exists(): continue
    x, y = Image.open(f).convert('RGB'), Image.open(g).convert('RGB'); y = y.resize(x.size); o = Image.new('RGB', (x.width, x.height * 2 + 6), 'white'); o.paste(x, (0, 0)); o.paste(y, (0, x.height + 6)); o.save(D / f'pair_{n}.jpg', quality=90)
    print(n, 'mean', [round(v) for v in ImageStat.Stat(x).mean], [round(v) for v in ImageStat.Stat(y).mean], 'diff', round(sum(ImageStat.Stat(ImageChops.difference(x, y)).mean) / 3, 1))
