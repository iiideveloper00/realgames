# 三個青花瓷盤＋一格素面，拼成 1024 圖集（海裡的瓷片、展廳的盤子用）和三張 512 圖（拼圖用）
# 有本機模型畫好的原圖就用（art_src/raw/dish/<名>.png），沒有才用剪影自己畫。用法：python tools/make_dish.py
import math, os, random
from PIL import Image, ImageDraw, ImageFilter, ImageChops
os.chdir(os.path.join(os.path.dirname(__file__), '..')); S = 1024; NAMES = ['squid', 'whale', 'reef']; SIL = {'squid': 's_squid', 'whale': 's_spermwhale', 'reef': 's_turtle'}
def blank():
    im = Image.new('RGB', (S, S), (238, 242, 240)); return im
def draw(n):
    r = random.Random(n); im = blank(); d = ImageDraw.Draw(im); B = (28, 62, 140); L = (92, 130, 190); c = S / 2
    ring = lambda q, w, col: d.ellipse([c - q, c - q, c + q, c + q], outline=col, width=w)
    for q, w, col in [(508, 10, B), (488, 3, L), (392, 8, B), (378, 3, L)]: ring(q, w, col)
    for i in range(24):  # 一圈浪花
        a = i / 24 * 2 * math.pi; x = c + math.cos(a) * 440; y = c + math.sin(a) * 440
        for k in range(4): e = 38 - k * 9; d.arc([x - e, y - e, x + e, y + e], math.degrees(a) + 100, math.degrees(a) + 330, fill=B if k % 2 == 0 else L, width=5 - k)
    for i in range(46): x = c + (r.random() - .5) * 700; y = c + (r.random() - .5) * 700; q = 4 + r.random() * 9; (math.hypot(x - c, y - c) < 350) and d.ellipse([x - q, y - q, x + q, y + q], outline=L, width=2)
    for j in range(5):
        y = c + 170 + j * 34; pts = [(x, y + math.sin(x * .03 + j) * 12) for x in range(0, S, 8)]; pts = [p for p in pts if math.hypot(p[0] - c, p[1] - c) < 368]; len(pts) > 2 and d.line(pts, fill=L if j % 2 else B, width=4)
    s = Image.open(f'public/img/{SIL[n]}.webp').convert('RGBA').split()[3]; w = 640; s = s.resize((w, int(w * s.height / s.width)), Image.LANCZOS); s = s.rotate(-58 if n == 'squid' else -12, expand=True, resample=Image.BICUBIC); ink = Image.new('RGB', s.size, B); px = ink.load()
    no = Image.effect_noise(s.size, 90).filter(ImageFilter.GaussianBlur(9)); no = no.point(lambda v: max(0, min(255, (v - 118) * 14 + 90))); ink = Image.composite(Image.new('RGB', s.size, (70, 108, 178)), ink, no); im.paste(ink, (int(c - s.width / 2), int(c - s.height / 2 - 20)), s); return im
def load(n):
    p = f'art_src/raw/dish/{n}.png'; return Image.open(p).convert('RGB').resize((S, S), Image.LANCZOS) if os.path.exists(p) else draw(n)
at = Image.new('RGB', (1024, 1024), (236, 240, 238))
for i, n in enumerate(NAMES):
    im = load(n); im.resize((512, 512), Image.LANCZOS).save(f'public/img/dish_{n}.webp', quality=88); at.paste(im.resize((512, 512), Image.LANCZOS), ((i % 2) * 512, (i // 2) * 512)); print(n, 'raw' if os.path.exists(f'art_src/raw/dish/{n}.png') else '自畫')
at.save('art_src/tex/dish.webp', quality=95)
