"""把天空圖投影成鏡頭看到的樣子，方便檢查。python tools/skyview.py 輸出.png 名稱..."""
import sys, numpy as np
from PIL import Image
out, names = sys.argv[1], sys.argv[2:]; W, H = 780, 420; rows = []
for n in names:
    a = np.asarray(Image.open(f'public/tex/sky_{n}.webp').convert('RGB')).astype(float); h, w = a.shape[:2]; r = []
    for az, el, fov in ((140, 14, 60), (300, 14, 60), (40, 45, 70)):
        t = np.tan(np.radians(fov / 2)); x, y = np.meshgrid(np.linspace(-1, 1, W) * t * W / H, np.linspace(1, -1, H) * t); e, z = np.radians(el), np.radians(az)
        d = np.stack([x, y * np.cos(e) + np.sin(e), np.cos(e) - y * np.sin(e)], -1); d /= np.linalg.norm(d, axis=-1, keepdims=True); A = (np.arctan2(d[..., 0], d[..., 2]) + z) / (2 * np.pi) % 1; E = np.arcsin(np.clip(d[..., 1], -1, 1))
        v = np.sqrt(np.clip(E, 0, None) / (np.pi / 2)); im = a[np.clip(((1 - v) * h).astype(int), 0, h - 1), (A * w).astype(int) % w]; im[E < 0] = (20, 40, 50); r.append(im)
    rows.append(np.concatenate(r, 1))
Image.fromarray(np.concatenate(rows, 0).astype('uint8')).resize((1755, int(1755 / (W * 3) * H * len(names)))).save(out)
