"""把 shots/ 裡的截圖拼成一張看。python tools/contact.py 輸出.jpg 圖名..."""
import os, sys
from PIL import Image, ImageDraw
out, names, c, w = sys.argv[1], sys.argv[2:], 3, 640
ims = [(n, Image.open(f"shots/{n}.png").convert("RGB")) for n in names if os.path.exists(f"shots/{n}.png")]
h = int(w * ims[0][1].height / ims[0][1].width); r = (len(ims) + c - 1) // c; S = Image.new("RGB", (c * w, r * h))
for i, (n, im) in enumerate(ims):
    S.paste(im.resize((w, h)), ((i % c) * w, (i // c) * h)); ImageDraw.Draw(S).text(((i % c) * w + 4, (i // c) * h + h - 14), n, fill="yellow")
S.save(out, quality=85)
