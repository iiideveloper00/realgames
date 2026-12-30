"""Periodic material maps. Run from the project root, then node tools/surfaces.mjs."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as blur, map_coordinates
from scipy.spatial import cKDTree

out = Path('.tmp/materials')
out.mkdir(parents=True, exist_ok=True)
n = 1024
y,x = np.mgrid[:n,:n].astype('f')
rng = np.random.default_rng(120)

def noise(w,h=None):
    h = h or w
    grid = rng.normal(size=(h,w)).astype('f')
    return map_coordinates(grid, [y*h/n,x*w/n], order=3, mode='grid-wrap')

def save(name,*channels):
    a = (np.clip(np.dstack(channels),0,1)*255+.5).astype('uint8')
    Image.fromarray(a).save(out/(name+'.png'))

def packed(name,h,rough,k,mask):
    u,v = [(np.roll(h,1,i)-np.roll(h,-1,i))*k for i in [1,0]]
    scale = .5/np.sqrt(1+u*u+v*v)
    save(name,u*scale+.5,v*scale+.5,rough,mask)

def fissures(count,width):
    p = np.stack([(x+noise(9)*6+noise(72)*1.3)%n,(y+noise(12)*4+noise(110))%n],2)
    d = cKDTree(rng.random((count,2))*n,boxsize=n).query(p,k=2)[0]
    return np.exp(-((d[:,:,1]-d[:,:,0])/width)**2)

grain = noise(490)*.026+noise(230)*.033
cloud = noise(5)*.55+noise(14)*.28+noise(41)*.17
# Multiple scales of broken skin creases. B is cavity light, A is dried silt.
furrows = fissures(1580,2.9)*np.clip(.65+noise(17)*.32,.05,1)
pores = fissures(8900,1.4)
h = grain*.65+noise(100)*.048-furrows*.33-pores*.103
packed('hide',h,.62-.42*furrows-.12*pores+grain,1.1,.48+cloud*.26+grain*1.9)
# Ridged cambium, interrupted scars and torn fibres.
u = x+noise(6)*13+noise(34,9)*3.7+noise(180,39)*.9
fold = np.abs(np.sin(u*19*np.pi/n))**.42
fibres = noise(180,9)*.05+noise(470,62)*.027
scr = Image.new('L',(n,n))
draw = ImageDraw.Draw(scr)
for i in range(110):
    a,b = rng.integers(n,size=2)
    dx,dy = rng.integers(-22,23),rng.integers(8,117)
    for ox in [-n,0,n]:
        for oy in [-n,0,n]:
            draw.line([(a+ox,b+oy),(a+ox+dx*.4+2,b+oy+dy*.52),(a+ox+dx,b+oy+dy)],int(rng.integers(80,250)),int(rng.integers(1,6)))
scar = blur(np.asarray(scr,dtype='f')/255,.85,mode='wrap')
h = fold*.64+fibres+grain*.55+cloud*.11-scar*.36
l = .44+.23*(h-.42)+np.minimum(0,h-blur(h,5,mode='wrap'))*.25
save('bole_c',l*1.12+scar*.12,l*.93+scar*.06,l*.8)
packed('bole_n',h,.79+grain-.07*fold,2.1,h)
# Granular ferric stone. Macro variation and a low-frequency water retention mask.
seam = fissures(42,4)
h = .44+cloud*.15+noise(42)*.08+noise(128)*.05+grain-seam*.21
l = .39+.34*(h-.42)+np.minimum(0,h-blur(h,4,mode='wrap'))*.35
save('stone_c',l*1.15+cloud*.025,l,l*.89)
packed('stone_n',h,.79+grain+seam*.1,1.55,h)
for key,base in [('soil',.85),('turf',.91),('mudcrack',.71)]:
    a = np.asarray(Image.open('art/tex_src/tex/'+key+'_n.webp').convert('RGB').resize((n,n)),dtype='f')/255
    h = a[:,:,2]+grain*.6
    packed(key+'_nr',h,base+grain+.075*cloud-.095*h,1.36 if key!='mudcrack' else 2.25,h)
for k in ['sky_day','sky_dawn','sky_dusk','sky_storm','sky_after','puff']:
    im = Image.open('public/tex/'+k+'.webp').convert('RGB')
    if k.startswith('sky'): im=im.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
    im.save(out/(k+'.png'))
