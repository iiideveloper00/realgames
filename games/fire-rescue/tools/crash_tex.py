"""車禍關卡的兩張透明貼圖：裂開的擋風玻璃、煞車痕。純程式產生。"""
import math, random
from PIL import Image, ImageDraw, ImageFilter
random.seed(11); S = 1024; a = Image.new('L', (S, S), 0); d = ImageDraw.Draw(a)
for cx, cy, n, big in ((330, 560, 34, 1), (720, 380, 24, .7)):
    A = sorted((i + random.uniform(-.35, .35)) / n * 2 * math.pi for i in range(n)); R = [0]; 
    while R[-1] < 760 * big: R.append(R[-1] + 16 + R[-1] * random.uniform(.18, .34))
    P = [[(cx + math.cos(t + random.uniform(-.05, .05)) * r * random.uniform(.93, 1.07), cy + math.sin(t + random.uniform(-.05, .05)) * r * random.uniform(.93, 1.07)) for r in R] for t in A]
    for i in range(n):
        far = random.uniform(.45, 1) * len(R)
        for j in range(len(R) - 1):
            if j < far: d.line([P[i][j], P[i][j + 1]], fill=int(255 - 130 * j / len(R)), width=3 if j < 5 else 2)
            if j and random.random() < .82 - j / len(R) * .6: d.line([P[i][j], P[(i + 1) % n][j]], fill=int(215 - 140 * j / len(R)), width=2)
    d.ellipse([cx - 13, cy - 13, cx + 13, cy + 13], fill=255)
g = a.filter(ImageFilter.GaussianBlur(9)); L = Image.new('RGBA', (S, S))
px, pa, pg = L.load(), a.load(), g.load()
for y in range(S):
    for x in range(S): c = pa[x, y]; h = pg[x, y]; v = min(255, 120 + c); px[x, y] = (v, v, v, min(255, int(26 + c * .8 + h * .9)))
L.resize((512, 512), Image.LANCZOS).save('public/tex/crack.webp', quality=82)
W, H = 512, 64; k = Image.new('RGBA', (W, H)); p = k.load(); rows = [random.uniform(.55, 1) for _ in range(H)]
for y in range(H):
    for x in range(W): u = x / W; e = min(1, y / 7, (H - 1 - y) / 7); v = e * min(1, u * 3) * rows[y] * (.75 + .25 * math.sin(x * .11 + y * .4)) * (1 if y % 13 > 1 else .55); p[x, y] = (0, 0, 0, int(165 * v))
k.save('public/tex/skid.webp', quality=80)
