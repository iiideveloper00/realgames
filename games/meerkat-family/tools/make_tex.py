"""art/img/*.png → public/tex/*.webp。沙、龜裂地、土牆、樹皮做成可平鋪；草去黑底留透明並把草色往外推。"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import binary_erosion, distance_transform_edt, gaussian_filter
R = Path(__file__).resolve().parent.parent; T = R / 'public/tex'; T.mkdir(exist_ok=True)
def load(n, s): return np.asarray(Image.open(R / f'art/img/{n}.png').convert('RGB').resize(s, Image.LANCZOS), np.float32) / 255
def tile(a, m=48):
    """邊緣和對邊交疊漸變；再拿掉大範圍明暗，鋪開才看不出重複"""
    for ax in (0, 1):
        n = a.shape[ax]; b = np.roll(a, n // 2, ax); w = np.clip((np.abs(np.arange(n) - n / 2) - 4) / m, 0, 1); w = w.reshape((-1, 1, 1) if ax == 0 else (1, -1, 1)); a = b * w + a * (1 - w)
    lo = np.stack([gaussian_filter(a[..., c], 90, mode='wrap') for c in range(3)], -1); return np.clip(a - (lo - a.mean((0, 1))) * .8, 0, 1)
def tone(a, sat, mul): g = (a @ np.array([.3, .55, .15]))[..., None]; return np.clip((g + (a - g) * sat) * np.array(mul), 0, 1)
def save(a, n, q=82, m='RGB'): im = Image.fromarray((a * 255).astype(np.uint8), m); im.save(T / f'{n}.webp', quality=q); print(n, im.size, (T / f'{n}.webp').stat().st_size // 1024, 'KB')
save(tone(tile(load('sand', (1024, 1024))), .72, (.98, 1.02, 1.02)), 'sand'); save(tone(tile(load('clay', (1024, 1024))), .85, (1, 1, 1)), 'clay', 78)
save(tone(tile(load('soil', (1024, 1024))), .85, (.95, 1, 1)), 'soil', 80); save(tile(load('bark', (512, 512)), 32), 'bark', 80)
g = load('grass', (1536, 1024)); lum = g.max(-1); al = np.clip((lum - .10) / .22, 0, 1); i = distance_transform_edt(al < .85, return_distances=False, return_indices=True); c = g[i[0], i[1]]
out = np.concatenate([c, al[..., None]], -1); im = Image.fromarray((out * 255).astype(np.uint8), 'RGBA').resize((768, 512), Image.LANCZOS); im.save(T / 'grass.webp', quality=86, exact=True); print('grass', im.size, (T / 'grass.webp').stat().st_size // 1024, 'KB')

# 蛇鱗：淺色再收一點飽和，由著色器分背腹
save(tone(tile(load('snake_skin', (512, 512)), 32), .80, (.86, .92, 1.0)), 'scale', 84)

def key(n, size, lo=.05, w=.10, sat=1., mul=(1, 1, 1), q=84):
    """黑底去背：透明邊的顏色往外推，縮小後才不會有黑邊"""
    im = Image.open(R / f'art/img/{n}.png').convert('RGB'); a = np.asarray(im, np.float32) / 255; al = np.clip((gaussian_filter(a.max(-1), .7) - lo) / w, 0, 1); from_ = ~binary_erosion(al > .97, iterations=2); i = distance_transform_edt(from_, return_distances=False, return_indices=True); c = tone(np.where(al[..., None] > .97, np.maximum(a, a[i[0], i[1]] * .8), a[i[0], i[1]]), sat, mul)
    im = Image.fromarray((np.concatenate([c, al[..., None]], -1) * 255).astype(np.uint8), 'RGBA'); y = np.where(al.max(1) > .5)[0]; im = im.crop((0, y[0], im.width, y[-1] - 3)).resize(size, Image.LANCZOS); im.save(T / f'{n}.webp', quality=q, exact=True); print(n, (T / f'{n}.webp').stat().st_size // 1024, 'KB')
key('tree', (640, 448), .035, .07, .80, (1.0, .98, .90)); key('leaf', (768, 384), .05, .10, .78, (1.02, 1., .92)); key('bush', (768, 288), .05, .10, .85, (1.02, .98, .9))
