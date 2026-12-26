"""程序化貼圖：雲杉枝（帶雪）、白樺細枝、枯草、樹皮。輸出 public/tex/*.webp"""
import sys
import numpy as np
from scipy.ndimage import gaussian_filter
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
OUT = Path(__file__).resolve().parent.parent / 'public/tex'; OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(5)
def bleed(im, it=24):
    """把顏色往透明區外擴，避免 mipmap 出黑邊"""
    a = np.asarray(im).astype(np.float32); rgb, al = a[..., :3].copy(), a[..., 3:] / 255
    acc, w = rgb * al, al.copy()
    for r in (2, 4, 8, 16, 32, 64):
        blur = lambda x: gaussian_filter(x, (r, r, 0))
        b, bw = blur(acc), blur(w); fill = b / np.maximum(bw, 1e-4); m = (w < .02) & (bw > 1e-3); rgb = np.where(m, fill, rgb); w = np.where(m, .03, w); acc = np.where(m, fill * .03, acc)
    return Image.fromarray(np.concatenate([np.clip(rgb, 0, 255), np.maximum(a[..., 3:], 6)], -1).astype(np.uint8))

def spruce(snow=1., S=2048, out=512):
    """枝從左邊中央（樹幹）往右長；上緣積雪"""
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im); sn = Image.new('RGBA', (S, S), (0, 0, 0, 0)); ds = ImageDraw.Draw(sn)
    def needles(x0, y0, x1, y1, L, dens, snowy):
        n = int(np.hypot(x1-x0, y1-y0) / 4.2 * dens); a0 = np.arctan2(y1-y0, x1-x0)
        for i in range(n):
            t = i / n; x, y = x0+(x1-x0)*t, y0+(y1-y0)*t
            for sd in (-1, 1):
                a = a0 + sd*rng.uniform(.45, 1.05); l = L*rng.uniform(.7, 1.1)*(1-.45*t); g = rng.uniform(.6, 1.25)
                c = (int(26*g), int(46*g), int(34*g), 255); d.line([(x, y), (x+np.cos(a)*l, y+np.sin(a)*l)], fill=c, width=int(rng.integers(5, 9)))
        d.line([(x0, y0), (x1, y1)], fill=(52, 38, 28, 255), width=9)
        if snowy > 0:       # 雪壓在小枝上，成團而不是平均撒
            m = max(3, int(n*.55))
            for i in range(m):
                t = i / m + rng.uniform(-.02, .02); 
                if np.sin(t*9 + x0*.01) + rng.uniform(-.7, .9) > .9 - snowy: continue
                r = L*rng.uniform(.22, .50)*(1-.35*abs(t)); x, y = x0+(x1-x0)*t + rng.uniform(-9, 9), y0+(y1-y0)*t + rng.uniform(-14, 10); g = rng.uniform(.88, 1.)
                ds.ellipse([x-r*1.3, y-r*.8, x+r*1.3, y+r*.8], fill=(int(226*g), int(235*g), int(247*g), 255))
    cy = S/2; X0, X1 = S*.0, S*.97
    for i in range(20):
        t = i/20; x = X0+(X1-X0)*t*.94+20; L = S*.43*(1-t)**.72*(.55+.45*min(1, t*6)) + S*.05
        for sd in (-1, 1):
            a = sd*(.92-.30*t)*rng.uniform(.88, 1.12); l = L*rng.uniform(.82, 1.06); xe, ye = x+np.cos(a)*l, cy+np.sin(a)*l
            needles(x, cy, xe, ye, S*.030, 1.15, snow)
            for j in range(3):
                u = .3+.22*j; xx, yy = x+(xe-x)*u, cy+(ye-cy)*u; b = a - sd*.55; ll = l*.34*(1-u*.5); needles(xx, yy, xx+np.cos(b)*ll, yy+np.sin(b)*ll, S*.024, 1., snow*.8)
    needles(X0, cy, X1, cy, S*.034, 1.2, snow*1.15)
    sn = sn.filter(ImageFilter.GaussianBlur(5)); sa = np.asarray(sn).astype(np.float32); k = np.asarray(Image.fromarray(rng.uniform(0, 255, (S//16, S//16)).astype(np.uint8)).resize((S, S), 3)).astype(np.float32)/255
    sa[..., 3] = np.clip((sa[..., 3]/255 - .25 - .35*k)*3.2, 0, 1)*255; sh = np.roll(sa[..., 3], -10, 0) - sa[..., 3]; sa[..., :3] *= (1 - np.clip(-sh/255, 0, 1)*.28)[..., None]
    im.alpha_composite(Image.fromarray(sa.astype(np.uint8))); return bleed(im.resize((out, out), Image.LANCZOS))
def twigs(S=2048, out=512):
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    def go(x, y, a, l, w, dep):
        n = 6; px, py = x, y
        for i in range(n):
            a += rng.normal(0, .10) - .02*np.sin(a); nx, ny = px+np.cos(a)*l/n, py+np.sin(a)*l/n; g = rng.uniform(.8, 1.15)
            d.line([(px, py), (nx, ny)], fill=(int(74*g), int(60*g), int(54*g), 255), width=max(4, int(w*(1-i/n*.45))))
            if w > 6 and rng.random() < .8: d.line([(px, py-w*.5), (nx, ny-w*.5)], fill=(222, 231, 243, 255), width=max(3, int(w*.5)))
            px, py = nx, ny
            if dep > 0 and i > 0: go(px, py, a + rng.choice([-1, 1])*rng.uniform(.35, .85), l*rng.uniform(.45, .68), w*.55, dep-1)
    go(10, S/2, 0, S*.60, 24, 4); return bleed(im.resize((out, out), Image.LANCZOS))
def grass(S=1024, out=256):
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for _ in range(30):
        x = S/2 + rng.normal(0, S*.15); a = -np.pi/2 + rng.normal(0, .30); l = S*(rng.uniform(.25, .95)); y = S; c = rng.uniform(.55, 1.1); col = (int(158*c), int(136*c), int(102*c), 255); seg = 10
        for i in range(seg):
            a += (1 if np.cos(a) > 0 else -1)*rng.uniform(.0, .10); nx, ny = x+np.cos(a)*l/seg, y+np.sin(a)*l/seg; d.line([(x, y), (nx, ny)], fill=col, width=max(4, int(8*(1-i/seg)))); x, y = nx, ny
        if rng.random() < .35:
            for i in range(9): d.line([(x, y), (x+rng.normal(0, 14), y+rng.uniform(-5, 42))], fill=(int(196*c), int(166*c), int(118*c), 255), width=5)
    return bleed(im.resize((out, out), Image.LANCZOS))
def tile_noise(n, f, o=5):
    r = np.zeros((n, n)); w = .5
    for _ in range(o):
        g = rng.uniform(0, 1, (f[0], f[1])); g = np.pad(g, 2, mode='wrap'); im = Image.fromarray((g*255).astype(np.uint8)).resize(((f[1]+4)*n//f[1], (f[0]+4)*n//f[0]), 3); a = np.asarray(im).astype(float)/255
        oy, ox = 2*n//f[0], 2*n//f[1]; r += a[oy:oy+n, ox:ox+n]*w; w *= .5; f = (min(n//2, f[0]*2), min(n//2, f[1]*2))
    return (r - r.min())/(r.max() - r.min())
def bark(n=256):
    a = tile_noise(n, (4, 16)); b = tile_noise(n, (8, 32)); v = np.clip(.35 + .9*(a*.6 + b*.4 - .25), 0, 1); c = np.stack([v*92, v*76, v*66], -1); return Image.fromarray(np.clip(c, 0, 255).astype(np.uint8))
def birch(n=256):
    a = tile_noise(n, (16, 4)); b = tile_noise(n, (64, 3), 3); v = .80 + .20*a; c = np.stack([v*216, v*210, v*200], -1); m = np.clip((b - .70)*9, 0, 1)[..., None]; c = c*(1-m) + np.array([44, 38, 36])*m; return Image.fromarray(np.clip(c, 0, 255).astype(np.uint8))
J = dict(spruce=lambda: spruce(1.0), twigs=twigs, grass=grass, bark=bark, birch=birch)
for n in sys.argv[1:] or J:
    if n == 'sheet':
        im = Image.new('RGB', (1024+256, 512), (120, 140, 170))
        for i, q in enumerate(('spruce', 'twigs', 'grass')): t = Image.open(OUT/f'{q}.webp').convert('RGBA'); im.paste(t, (i*512, 0), t)
        im.save(OUT.parent.parent/'art/raw/tex_sheet.png'); continue
    im = J[n](); im.save(OUT/f'{n}.webp', quality=86, method=6, exact=True); print(n, im.size, (OUT/f'{n}.webp').stat().st_size//1024, 'KB')
