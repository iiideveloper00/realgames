"""地面、樹皮、樹葉、水波、塵霧的貼圖原檔：art/img/*.png → art/tex_src/tex/*.webp（再由 make_ktx2.mjs 壓縮）"""
import numpy as np, sys
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
R = Path(__file__).resolve().parent.parent; O = R/'art/tex_src/tex'; O.mkdir(parents=True, exist_ok=True)
def load(n, s=1024): return np.asarray(Image.open(R/f'art/img/{n}.png').convert('RGB').resize((s, s), Image.LANCZOS)).astype(np.float32)/255
def tile(a, w=.12):
    s = a.shape[0]; t = np.abs(np.linspace(-1, 1, s)); m = np.clip((np.maximum(t[None], t[:, None])-(1-w*2))/(w*2), 0, 1); m = m*m*(3-2*m); b = np.roll(a, (s//2, s//2), (0, 1)); return a*(1-m[..., None])+b*m[..., None]
def save(a, n, q=90): Image.fromarray((np.clip(a, 0, 1)*255+.5).astype(np.uint8)).save(O/f'{n}.webp', quality=q, method=5, exact=True)
def nrm(h, k):
    gx = (np.roll(h, -1, 1)-np.roll(h, 1, 1))*k; gy = (np.roll(h, -1, 0)-np.roll(h, 1, 0))*k; l = 1/np.sqrt(gx*gx+gy*gy+1); return -gx*l*.5+.5, -gy*l*.5+.5
def flat(a, r=90):                                                   # 去掉大塊明暗，重複鋪才不會看出方格
    m = gf(a, (r, r, 0), mode='wrap'); return np.clip(a/np.maximum(m, .02)*a.mean((0, 1)), 0, 1)
want = sys.argv[1:]
for n, k, r in (('soil', 5, 90), ('turf', 4, 90), ('mudcrack', 9, 150)):
    if want and n not in want: continue
    a = flat(tile(load(n)), r); l = a.mean(2); h = gf(l, .8, mode='wrap')-gf(l, 24, mode='wrap'); h = np.clip(h/(h.std()*5)+.5, 0, 1); x, y = nrm(h, k); save(a, n+'_c'); save(np.dstack([x, y, h]), n+'_n', 93)
if not want or 'bark' in want:
    a = tile(load('bark', 512)); l = a.mean(2); h = gf(l, .7, mode='wrap'); h = np.clip((h-h.mean())/(h.std()*5)+.5, 0, 1); x, y = nrm(h, 6); save(a, 'bark_c'); save(np.dstack([x, y, h]), 'bark_n', 93)
if not want or 'acacia' in want:
    a = load('acacia'); l = a.max(2); al = np.clip((l-.075)/.09, 0, 1); al = np.maximum(al, 0); c = a/np.maximum(al, .35)[..., None]*np.maximum(al, .35)[..., None]
    w = (al > .8).astype(np.float32); f = c*w[..., None]; b = f; ww = w
    for s in (2, 4, 8, 16, 32): g = gf(f, (s, s, 0)); gw = gf(w, s); m = (ww < .5)[..., None]; b = np.where(m, g/np.maximum(gw, 1e-3)[..., None], b); ww = np.maximum(ww, (gw > .02))
    im = np.dstack([b, al]); Image.fromarray((np.clip(im, 0, 1)*255+.5).astype(np.uint8)).save(O/'acacia.webp', quality=92, exact=True)
def fbm(s, o, seed, p=1.9):                                          # 週期雜訊（頻域）
    r = np.random.RandomState(seed); f = np.fft.fftfreq(s)*s; k = np.hypot(*np.meshgrid(f, f)); k[0, 0] = 1; a = np.where((k >= o[0]) & (k <= o[1]), k**-p, 0); n = np.fft.ifft2(a*np.exp(2j*np.pi*r.rand(s, s))).real; return (n-n.min())/(n.max()-n.min())
if not want or 'water' in want:
    h = fbm(512, (3, 90), 5, 1.75); x, y = nrm(h, 26); save(np.dstack([x, y, h]), 'water_n', 94)
if not want or 'puff' in want:                                       # 2×2：塵團、細沙、水滴、光點
    s = 256; g = np.linspace(-1, 1, s); X, Y = np.meshgrid(g, g); d = np.hypot(X, Y); L = np.zeros((s*2, s*2), np.float32); D = np.zeros_like(L)
    n = fbm(s, (2, 60), 2, 1.7); e = np.clip(1-(d+(n-.5)*.9), 0, 1); e = e*e*(3-2*e)*np.clip((1-d)*4, 0, 1); L[:s, :s] = e; D[:s, :s] = np.clip(.55+(gf(n, 3)-np.roll(gf(n, 3), 10, 0))*3-Y*.25, 0, 1)
    r = np.random.RandomState(4); q = np.zeros((s, s), np.float32)
    for _ in range(420): a, b = r.normal(0, .30, 2); i, j = int((a+1)*s/2), int((b+1)*s/2); (0 < i < s-2 and 0 < j < s-2) and q.__setitem__((slice(i, i+2), slice(j, j+2)), r.uniform(.5, 1))
    L[:s, s:] = np.clip(gf(q, .8)*1.6, 0, 1); D[:s, s:] = .7
    dr = np.clip((1-d*1.05)*7, 0, 1); L[s:, :s] = dr*(.35+.65*np.clip(d, 0, 1)**3); D[s:, :s] = np.clip(.6+.7*np.exp(-((X+.3)**2+(Y+.35)**2)*22)+.25*np.clip(Y, 0, 1), 0, 1)
    L[s:, s:] = np.exp(-d*d*9)*np.clip((1-d)*3, 0, 1); D[s:, s:] = 1
    Image.fromarray((np.dstack([D, L, L])*255).astype(np.uint8)).save(R/'public/tex/puff.webp', quality=88)
