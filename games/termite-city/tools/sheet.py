"""把同一標籤的截圖拼成一張：python tools/sheet.py <標籤> [欄數] [每張寬]"""
import sys, glob
from PIL import Image
t = sys.argv[1]; c = int(sys.argv[2]) if len(sys.argv) > 2 else 2; w = int(sys.argv[3]) if len(sys.argv) > 3 else 1000
L = [Image.open(f).convert("RGB") for f in sorted(glob.glob(f"artifacts/shots/termite-city_{t}_*.jpg"))]; h = round(L[0].height * w / L[0].width)
S = Image.new("RGB", (w * c, h * -(-len(L) // c)))
for i, im in enumerate(L): S.paste(im.resize((w, h), Image.LANCZOS), (i % c * w, i // c * h))
S.save(f"artifacts/shots/sheet_{t}.jpg", quality=88)
