"""圖示：自製的消防員參考圖＋流體模擬火焰圖集合成。python tools/make_icon.py"""
import numpy as np, sys
from PIL import Image, ImageFilter
sys.path.insert(0, 'tools'); from relief import cut
from scipy import ndimage as nd
S = 768; y, x = np.mgrid[0:S, 0:S] / S; r = np.hypot(x - .5, y - .62); k = np.clip(1.15 - r * 1.5, 0, 1)[..., None]
bg = np.array([14, 12, 16]) * (1 - k) + np.array([196, 66, 14]) * k; im = Image.fromarray(bg.clip(0, 255).astype(np.uint8)).convert('RGB')
fl = np.asarray(Image.open('public/tex/flame.webp').convert('RGB')).astype(np.float32) / 255; c = fl.shape[0] // 8; out = np.asarray(im).astype(np.float32)
for i, (fx, w, h, cx) in enumerate([(12, 420, 640, .16), (37, 460, 700, .84), (52, 380, 560, .5)]):
    f = fl[(fx // 8) * c:(fx // 8 + 1) * c, (fx % 8) * c:(fx % 8 + 1) * c, 0]; f = np.asarray(Image.fromarray((f * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)).astype(np.float32) / 255
    x0 = int(cx * S - w / 2); y0 = S - h + 60; X0, X1 = max(0, x0), min(S, x0 + w); Y1 = min(S, y0 + h); q = f[max(0, -y0):Y1 - y0, X0 - x0:X1 - x0][..., None]; out[max(0, y0):Y1, X0:X1] += np.concatenate([q * 330, q ** 1.7 * 210, q ** 3 * 90], -1)
ff = Image.open('assets_src/concepts/ff.png').convert('RGB'); a = np.asarray(ff); m = cut(a); W = a.shape[1]; s = W / 640; box = (int(196 * s), int(22 * s), int(440 * s), int(266 * s)); al = nd.gaussian_filter(nd.binary_erosion(m, iterations=2).astype(np.float32), 1.2)
fg = np.dstack([a, (al * 255).astype(np.uint8)])[box[1]:box[3], box[0]:box[2]]; fg = np.asarray(Image.fromarray(fg, 'RGBA').resize((int(S * .92),) * 2, Image.LANCZOS)).astype(np.float32); n = fg.shape[0]; ox, oy = int(S * .04), S - n; A = fg[..., 3:] / 255; out[oy:oy + n, ox:ox + n] = out[oy:oy + n, ox:ox + n] * (1 - A) + fg[..., :3] * A * np.array([1.04, .97, .92])
Image.fromarray(out.clip(0, 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save('tools/icon.png')
