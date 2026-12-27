"""大頭照：參考圖去背、裁臉 → public/thumb/f_<名>.webp。python tools/faces.py 名稱…"""
import sys, numpy as np
from pathlib import Path
from PIL import Image, ImageEnhance
from scipy import ndimage as nd
sys.path.insert(0, str(Path(__file__).parent)); from relief import D, SRC; from body import X, mask
R = Path(__file__).resolve().parent.parent; BG = np.array([52, 64, 74], np.float32)
for n in sys.argv[1:]:
    im = Image.open(SRC / f"{n}.png").convert("RGB"); a = np.asarray(im); k = 640 / max(im.size); m = mask(a, D[n], X.get(n, {}), k); m = nd.gaussian_filter(nd.binary_erosion(m, iterations=2).astype(np.float32), 1.2)[..., None]
    b = D[n]["b"][0]; cx, cy, r = (b[0] + b[4]) / 2 / k, (b[1] + b[5]) / 2 / k, max(b[3], b[7]) / k; s = r * (3.5 if X.get(n, {}).get("pet") else 3.7); x0, y0 = int(cx - s / 2), int(cy - s * .40); o = Image.fromarray((a * m + BG * (1 - m)).astype(np.uint8)).resize(im.size).transform((168, 168), Image.EXTENT, (x0, y0, x0 + s, y0 + s), Image.BICUBIC, fillcolor=(52, 64, 74))
    o.save(R / f"public/thumb/f_{n}.webp", quality=84, method=6); print(n, (R / f"public/thumb/f_{n}.webp").stat().st_size // 1024, "KB")
