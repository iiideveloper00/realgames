"""把幾張截圖拼成一張看：python tools/sheet.py 輸出 圖1 圖2 …（每列兩張）"""
import sys
from PIL import Image
out, *fs = sys.argv[1:]; W = 900; ims = [Image.open(f'shots/{f}.jpg') for f in fs]; ims = [i.resize((W, round(i.height * W / i.width)), Image.LANCZOS) for i in ims]; h = max(i.height for i in ims); n = (len(ims) + 1) // 2
s = Image.new('RGB', (W * 2 + 6, n * (h + 6)))
for k, i in enumerate(ims): s.paste(i, ((k % 2) * (W + 6), (k // 2) * (h + 6)))
s.save(f'shots/{out}.jpg', quality=86)
