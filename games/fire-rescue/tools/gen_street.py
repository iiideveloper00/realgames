"""騎樓店面與直式招牌圖集（全程式畫，無外部素材）→ public/tex/shop.webp（1024×1024）
上半：8 格店面 256×256（亮著的店、拉下的鐵捲門）；下半：8 條直式招牌 128×512。"""
import random
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
R = Path(__file__).resolve().parent.parent; random.seed(7); S = 2
F = lambda n: ImageFont.truetype("C:/Windows/Fonts/msjhbd.ttc", n)
A = Image.new("RGB", (1024 * S, 1024 * S), (20, 20, 22))
def shutter(c):
    im = Image.new("RGB", (512, 512), c); d = ImageDraw.Draw(im)
    for y in range(26, 512, 13): d.line([(18, y), (494, y)], tuple(int(v * .55) for v in c), 3); d.line([(18, y + 3), (494, y + 3)], tuple(min(255, int(v * 1.22)) for v in c), 2)
    d.rectangle([0, 0, 512, 26], fill=tuple(int(v * .5) for v in c)); d.rectangle([0, 0, 16, 512], fill=(48, 46, 44)); d.rectangle([496, 0, 512, 512], fill=(48, 46, 44)); d.rectangle([232, 470, 280, 482], fill=(30, 30, 30))
    n = np.asarray(im).astype(float); g = np.random.default_rng(3).normal(0, 5, (512, 512, 1)); st = np.clip(np.random.default_rng(5).random((1, 512, 1)) - .82, 0, 1) * 160 * np.linspace(0, 1, 512)[:, None, None]
    return Image.fromarray(np.clip(n + g - st, 0, 255).astype(np.uint8))
def shop(wall, goods, warm, kind):
    im = Image.new("RGB", (512, 512), wall); d = ImageDraw.Draw(im); d.polygon([(0, 0), (512, 0), (430, 70), (82, 70)], fill=tuple(min(255, v + 26) for v in wall)); d.polygon([(0, 512), (512, 512), (430, 400), (82, 400)], fill=(126, 118, 106)); d.rectangle([82, 70, 430, 400], fill=tuple(int(v * .86) for v in wall))
    for x in (150, 300): d.rectangle([x, 26, x + 74, 40], fill=(255, 255, 246))
    if kind == "shelf":
        for row in range(4):
            y = 130 + row * 72; d.rectangle([92, y, 420, y + 7], fill=(92, 84, 76)); x = 96
            while x < 408: w, h = random.randint(12, 26), random.randint(26, 52); d.rectangle([x, y - h, x + w, y - 1], fill=random.choice(goods)); d.line([(x + w, y - h), (x + w, y)], (40, 36, 32), 1); x += w + random.randint(1, 6)
        for side in (0, 1):
            for row in range(4):
                y0, y1 = 120 + row * 86, 138 + row * 64; X = lambda v: v if not side else 512 - v
                d.polygon([(X(4), y0), (X(80), y1), (X(80), y1 + 30), (X(4), y0 + 44)], fill=random.choice(goods))
    elif kind == "food":
        d.rectangle([60, 330, 452, 440], fill=(176, 178, 180)); d.rectangle([60, 330, 452, 342], fill=(222, 224, 226))
        for i in range(6): d.ellipse([84 + i * 60, 306, 130 + i * 60, 338], fill=random.choice(goods))
        for i in range(4): d.rectangle([110 + i * 76, 100, 176 + i * 76, 196], fill=(250, 244, 222)); [d.line([(118 + i * 76, 116 + k * 16), (166 + i * 76, 116 + k * 16)], (150, 40, 30), 4) for k in range(5)]
        d.ellipse([330, 200, 400, 270], fill=(212, 168, 134)); d.rectangle([318, 262, 412, 334], fill=(236, 236, 232)); d.rectangle([326, 196, 404, 218], fill=(240, 240, 240))
    else:
        for i in range(5): d.rectangle([96 + i * 66, 120, 150 + i * 66, 250], fill=(58, 66, 74)); d.rectangle([100 + i * 66, 124, 146 + i * 66, 246], fill=random.choice(goods))
        d.rectangle([90, 320, 422, 400], fill=(120, 88, 58)); d.rectangle([84, 308, 428, 322], fill=(160, 120, 82))
    d.rectangle([0, 0, 10, 512], fill=(60, 60, 62)); d.rectangle([502, 0, 512, 512], fill=(60, 60, 62)); d.rectangle([0, 0, 512, 12], fill=(60, 60, 62))
    n = np.asarray(im.filter(ImageFilter.GaussianBlur(1.3))).astype(float); yy, xx = np.mgrid[0:512, 0:512] / 511.; L = 1.12 - .62 * yy ** 1.4 - .35 * np.abs(xx - .5) ** 1.5 * 2; return Image.fromarray(np.clip(n * L[..., None] * np.array(warm) + np.random.default_rng(9).normal(0, 3, (512, 512, 1)), 0, 255).astype(np.uint8))
G = [(196, 52, 40), (232, 176, 52), (62, 132, 84), (58, 96, 160), (228, 222, 206), (150, 78, 46), (210, 120, 150)]
C = [shop((206, 206, 200), G, (1, .98, .92), "shelf"), shutter((112, 118, 116)), shop((222, 206, 176), [(214, 190, 140), (140, 72, 40), (90, 140, 70), (232, 226, 214)], (1, .9, .72), "food"), shutter((128, 104, 78)),
     shop((196, 212, 214), [(72, 118, 168), (230, 230, 226), (180, 60, 50)], (.92, 1, 1), "desk"), shutter((74, 92, 110)), shop((214, 214, 210), G[::-1], (1, .95, .84), "shelf"), shutter((140, 138, 130))]
for i, c in enumerate(C): A.paste(c, ((i % 4) * 512, (i // 4) * 512))
V = [("永安牙醫", (236, 238, 238), (24, 84, 150)), ("長青補習班", (196, 40, 30), (255, 238, 190)), ("青田茶行", (30, 92, 58), (244, 226, 160)), ("日昇旅社", (120, 26, 44), (255, 214, 160)), ("聯合五金", (238, 186, 40), (120, 20, 16)), ("好味便當", (222, 98, 30), (255, 250, 236)), ("平安診所", (240, 242, 240), (30, 120, 76)), ("小巷麵館", (36, 34, 36), (240, 190, 90))]
for i, (t, bg, fg) in enumerate(V):
    im = Image.new("RGB", (256, 1024), bg); d = ImageDraw.Draw(im); d.rectangle([5, 5, 250, 1018], outline=fg, width=6); n = len(t); st = 960 / n; f = F(int(min(188, st * .9)))
    for k, ch in enumerate(t): d.text((128, 32 + st * (k + .5)), ch, fg, f, anchor="mm")
    a = np.asarray(im).astype(float); yy, xx = np.mgrid[0:1024, 0:256]; tubes = .8 + .2 * np.cos((xx - 128) / 128 * 2.2); A.paste(Image.fromarray(np.clip(a * tubes[..., None] + np.random.default_rng(i).normal(0, 3, (1024, 256, 1)), 0, 255).astype(np.uint8)), (i * 256, 1024))
E = A.copy(); [E.paste(Image.new("RGB", (512, 512), 0), ((i % 4) * 512, (i // 4) * 512)) for i in (1, 3, 5, 7)]; E.resize((512, 512), Image.LANCZOS).save(R / "public/tex/shop_e.webp", quality=80, method=6)
A = A.resize((1024, 1024), Image.LANCZOS); A.save(R / "public/tex/shop.webp", quality=84, method=6); print((R / "public/tex/shop.webp").stat().st_size // 1024, "KB")
