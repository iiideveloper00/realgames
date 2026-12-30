# CPU radiance atlas. Equal-area latitude, four roughness bands, sqrt encoding.
from pathlib import Path
import re,json
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
out=Path('public/env')
out.mkdir(exist_ok=True)
src=Path('src/render/sky.ts').read_text(encoding='utf8')
Y,A=np.mgrid[:64,:128]
y=((Y+.5)/32-1)[...,None]
a=((A+.5)*np.pi/64-np.pi)[...,None]
for name,line in re.findall(r'^  (\w+): (\{ sun: .*?\}),',src,re.M):
    p=json.loads(re.sub(r'(\w+):',r'"\1":',line))
    az,el=np.radians(p['sun'])
    sun=np.maximum(0,y*np.sin(el)+np.sqrt(1-y*y)*np.cos(el)*np.cos(a-az))
    horizon=np.array(p['hor'])+(np.array(p['glow'])-p['hor'])*(.5+.5*np.cos(a-az))**4
    sky=p['zen']+(horizon-p['zen'])*np.exp(-4.2*np.maximum(0,y))
    lower=np.clip(-y*6,0,1)
    light=sky*(1-lower)+lower*p['snowCol']+np.array(p['sunCol'])*p['sunI']*(.065*sun**8+2*sun**550)
    levels=[gaussian_filter(light,(s,s,0),mode=('nearest','wrap','nearest')) for s in (0,1.7,4.8,11)]
    img=np.uint8(255*np.sqrt(np.clip(np.vstack(levels)/4,0,1)))
    Image.fromarray(img).save(out/(name+'.webp'),quality=94,method=6)
    print(name,(out/(name+'.webp')).stat().st_size)
