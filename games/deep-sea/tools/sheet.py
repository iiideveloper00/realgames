import sys
from PIL import Image, ImageDraw
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in fs]; h = [round(i.height * w / i.width) for i in ims]; rows = [ims[i:i+cols] for i in range(0, len(ims), cols)]
H = max(h) + 3; S = Image.new('RGB', (cols * (w + 3), H * len(rows)))
for i, im in enumerate(ims): x, y = i % cols * (w + 3), i // cols * H; S.paste(im.resize((w, h[i]), Image.LANCZOS), (x, y)); ImageDraw.Draw(S).text((x + 5, y + 3), fs[i].replace('\\', '/').split('/')[-1][:-4], fill=(255, 255, 0))
S.save(out, quality=88)
