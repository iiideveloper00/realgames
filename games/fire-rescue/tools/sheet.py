"""把 .shots 的截圖拼成一張：python tools/sheet.py 輸出 每列張數 名稱..."""
import sys
from PIL import Image
o, n, fs = sys.argv[1], int(sys.argv[2]), sys.argv[3:]; w = 1720 // n; ims = [Image.open(f".shots/{f}.png").convert("RGB") for f in fs]; h = max(int(i.height * w / i.width) for i in ims); S = Image.new("RGB", (w * n, h * ((len(ims) + n - 1) // n)))
for i, im in enumerate(ims): S.paste(im.resize((w, int(im.height * w / im.width))), (i % n * w, i // n * h))
S.save(f".shots/{o}.jpg", quality=90)
