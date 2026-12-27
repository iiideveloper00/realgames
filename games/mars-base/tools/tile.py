"""把幾張截圖拼成一張：python tools/tile.py <輸出.jpg> <每列幾張> <寬> 圖1 圖2 …（檔名後面加 =文字 會寫在左上角，=_文字 寫在下方中間）"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
out, n, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); L = [(a.split('=') + [''])[:2] for a in sys.argv[4:]]; F = ImageFont.truetype('C:/Windows/Fonts/msjhbd.ttc', w // 22); T = []
for f, t in L:
    if not Path(f).exists(): continue
    i = Image.open(f).convert('RGB'); i = i.resize((w, round(w * i.height / i.width)), Image.LANCZOS)
    if t: d = ImageDraw.Draw(i); b = d.textbbox((0, 0), t.lstrip('_'), font=F); x, y = ((i.width - b[2] - 16) // 2, i.height - b[3] - 10) if t[0] == '_' else (0, 0); d.rectangle((x, y, x + b[2] + 16, y + b[3] + 10), fill=(0, 0, 0)); d.text((x + 8, y + 2), t.lstrip('_'), font=F, fill=(255, 255, 255))
    T.append(i)
h = max(i.height for i in T); S = Image.new('RGB', (w * n + 6 * (n - 1), (h + 6) * -(-len(T) // n) - 6), (20, 20, 20))
for k, i in enumerate(T): S.paste(i, (k % n * (w + 6), k // n * (h + 6)))
S.save(out, quality=86); print(out, S.size)
