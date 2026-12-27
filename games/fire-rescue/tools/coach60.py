# 五張（第 3、10、20、40、60 秒）拼成一張：python tools/coach60.py .shots/coach tutorial/coach60.jpg
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A, O = Path(sys.argv[1]), sys.argv[2]; T = [3, 10, 20, 40, 60]; W, H, G = 844, 390, 10
im = Image.new("RGB", (W * 2 + G * 3, (H + G) * 3 + G), (20, 22, 26)); d = ImageDraw.Draw(im); f = ImageFont.truetype("C:/Windows/Fonts/msjhbd.ttc", 26)
for i, t in enumerate(T):
    x, y = G + (i % 2) * (W + G), G + (i // 2) * (H + G); im.paste(Image.open(A / f"c{t:02d}.jpg").convert("RGB").resize((W, H), Image.LANCZOS), (x, y)); d.rectangle((x + W // 2 - 62, y + H - 40, x + W // 2 + 62, y + H - 4), fill=(0, 0, 0)); d.text((x + W // 2, y + H - 22), f"第 {t} 秒", font=f, fill=(255, 210, 120), anchor="mm")
im.save(O, quality=86); print(O, im.size)
