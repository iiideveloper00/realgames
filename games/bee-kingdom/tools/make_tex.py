"""在專案根目錄執行。保留原稿，讓缺圖的版本也能預覽。"""
from pathlib import Path
from shutil import copyfile
import numpy as np
from PIL import Image, ImageFilter

art = Path('art')
out = Path('assets_src/tex')
out.mkdir(parents=True, exist_ok=True)
shared = Path('../ant-empire/assets_src/tex')
for k in ['soil', 'soil_n', 'moss', 'moss_n', 'leaf', 'leaf_n']:
    src = shared / (k + '.webp')
    if src.exists() and not (art / src.name).exists():
        copyfile(src, art / src.name)

def temporary(key, size):
    w, h = size
    y, x = np.mgrid[:h, :w] / np.array([h, w])[:, None, None]
    shade = .94 + .06 * np.cos(82*x + 4*np.sin(3*y))
    if key.startswith('back'):
        a = np.clip((y-.42)*4, 0, 1)[..., None]
        c = (1-a)*[246, 182, 96] + a*[84, 103, 42]
    elif key == 'wing':
        c = np.repeat((245-160*(np.cos(22*x+5*y)>.97))[..., None], 3, 2)
    else:
        c = shade[..., None]*dict(poppy=[212,36,19], daisy=[252,248,237],
            sunflower=[255,184,22], foxglove=[215,99,153], disc=[152,87,19],
            bark=[116,84,52], wax=[255,178,73]).get(key, [95,120,46])
    return Image.fromarray(c.astype('uint8'))

def normal(im, strength):
    h = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(.65)), np.float32)/255
    dy, dx = np.gradient(h)
    # 原圖 y 朝下，UV 的 v 朝上
    v = np.stack([-dx*strength, dy*strength, np.ones_like(h)], axis=2)
    v /= np.linalg.norm(v, axis=2, keepdims=True)
    return Image.fromarray((127.5+v*127.5).astype('uint8'))

def save(im, key, quality):
    im.save(out / (key+'.webp'), quality=quality, method=4)

for key in 'soil moss leaf bark daisy poppy sunflower foxglove disc wing wax back_day back_dusk'.split():
    size = (1024,512) if key.startswith('back') else (512,512)
    file = next((p for p in (art/(key+'.png'), art/(key+'.webp')) if p.exists()), None)
    im = Image.open(file).convert('RGB').resize(size, Image.Resampling.LANCZOS) if file else temporary(key,size)
    print(key, file or 'preview')
    if key == 'wing':
        # 純白背景透明，暗脈不透明，膜保留一點霧度
        lum = np.array(im.convert('L'), np.float32)
        d = np.clip((253-lum)/160, 0, 1)
        alpha = np.clip((253-lum)*.1, 0, 1)*.12 + .87*d
        im = Image.fromarray(np.dstack([(1-d[...,None])*[233,217,186]+d[...,None]*[76,43,21], alpha*255]).astype('uint8'))
    elif not key.startswith('back'):
        f = art/(key+'_n.webp')
        nm = Image.open(f).convert('RGB').resize(size) if f.exists() else normal(im, 4 if key=='bark' else 2.5)
        save(nm, key+'_n', 82)
    save(im, key, 89)
print('webp bytes', sum(p.stat().st_size for p in out.glob('*.webp')))
