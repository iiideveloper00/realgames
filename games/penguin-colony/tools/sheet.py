"""python tools/sheet.py 輸出.jpg 每列幾張 圖…"""
import sys; from PIL import Image, ImageDraw
o, c, *f = sys.argv[1:]; c = int(c); I = [Image.open(x).convert("RGB") for x in f]; w = 1830 // c; h = round(w * I[0].height / I[0].width); S = Image.new("RGB", (w * c, h * -(-len(I) // c)))
for i, m in enumerate(I): S.paste(m.resize((w, h)), (i % c * w, i // c * h)); ImageDraw.Draw(S).text((i % c * w + 6, i // c * h + 4), f[i].split("/")[-1], fill=(255, 220, 0))
S.save(o, quality=88)
