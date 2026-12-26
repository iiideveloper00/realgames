# 本機模型畫的瓷盤（art_src/raw/v41、v42）→ 裁圓、把藍色調成青花的鈷藍＋微黃釉色 → art_src/raw/dish/<名>.png；之後跑 make_dish.py、make_ktx2.mjs dish
import os, numpy as np
from PIL import Image
os.chdir(os.path.join(os.path.dirname(__file__), '..')); os.makedirs('art_src/raw/dish', exist_ok=True)
for n, f in {'squid': 'v41/dish_squid', 'whale': 'v41/dish_whale', 'reef': 'v42/dish_reef'}.items():
    im = Image.open(f'art_src/raw/{f}.png').convert('RGB'); L = np.asarray(im).max(2) > 60; x = np.where(L.sum(0) > 30)[0]; y = np.where(L.sum(1) > 30)[0]
    b = np.asarray(im.crop((x[0] + 3, y[0] + 3, x[-1] - 2, y[-1] - 2)).resize((1024, 1024), Image.LANCZOS)).astype(float) / 255; lum = (b * [.3, .59, .11]).sum(2, keepdims=True)
    glaze, mid, cob = np.array([.93, .945, .925]), np.array([.30, .45, .70]), np.array([.055, .135, .36]); t = np.clip((b[..., 2:] - b[..., :1]) * 1.05 + np.clip(.35 - lum, 0, 1) * .9, 0, 1)
    c = np.where(t < .5, glaze + (mid - glaze) * t * 2, mid + (cob - mid) * (t - .5) * 2); q, p = np.mgrid[0:1024, 0:1024]; c = np.where((np.hypot(p - 511.5, q - 511.5) > 502)[..., None], glaze, c)
    Image.fromarray((np.clip(c, 0, 1) * 255).astype('uint8')).save(f'art_src/raw/dish/{n}.png')
