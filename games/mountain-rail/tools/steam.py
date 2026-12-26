"""蒸汽貼圖：python tools/steam.py。steam.webp 四邊都接得起來（轉場用）；wisp.webp 左右接得起來、上緣淡掉（定格首頁用）"""
import numpy as np
from PIL import Image
R = np.random.default_rng(17)
def fbm(w, h, base, wrapy, cut=26):
    # 用傅立葉做柔軟的雲：頻率越高越弱，天生可以無縫拼接
    H = h if wrapy else h * 2
    fy, fx = np.fft.fftfreq(H)[:, None] * H, np.fft.rfftfreq(w)[None] * w
    r = np.hypot(fx * (H / w) * .9, fy); amp = np.where(r > 0, 1 / np.maximum(r, base) ** 2.1, 0) * np.exp(-(r / cut) ** 2)
    n = np.fft.irfft2(amp * np.exp(2j * np.pi * R.random(amp.shape)), (H, w))[:h]
    return (n - n.min()) / np.ptp(n)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def save(name, a, shade):
    v = 178 + 76 * shade; im = np.dstack([v, v * .995, v * .975, a * 255]).clip(0, 255).astype(np.uint8)
    Image.fromarray(im, 'RGBA').save(f'public/tex/{name}.webp', quality=60, alpha_quality=100, method=6)
w, h = 512, 256
n = fbm(w, h, 2.2, True, 9); save('steam', .25 + .75 * ss(.12, .6, n), n)
m = fbm(w, h, 2.2, False); y = np.linspace(0, 1, h)[:, None]; save('wisp', ss(.22 , .72, m * .62 + ss(.05, .95, y) * .5 - .12) * ss(.0, .5, y), m)
