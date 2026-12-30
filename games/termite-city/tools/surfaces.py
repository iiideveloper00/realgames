"""Generate seamless millimetre-scale albedo and linear XY-normal / B-roughness maps."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as blur
from scipy.spatial import cKDTree

src=Path('assets_src/tex')
out=Path('.cache/surfaces')
out.mkdir(parents=True,exist_ok=True)
rng=np.random.default_rng(120)
S=1024
y,x=np.indices((S,S),dtype=np.float32)
def noise(s):
    v=blur(rng.standard_normal(x.shape,dtype=np.float32),s,mode='wrap')
    return v/v.std()
def photo(name):
    return np.asarray(Image.open(src/(name+'.webp')).convert('RGB'),np.float32)/255
def save(name,c,h,r,strength):
    cavity=h-blur(h,6,mode='wrap')
    occlusion=np.clip(1+.55*cavity+.26*(h-blur(h,17,mode='wrap')),.36,1.1)
    dx=(np.roll(h,1,1)-np.roll(h,-1,1))*strength
    dy=(np.roll(h,-1,0)-np.roll(h,1,0))*strength
    scale=.5/np.sqrt(1+dx*dx+dy*dy)
    nr=np.dstack([.5+dx*scale,.5+dy*scale,np.clip(r-.21*cavity+.045*noise(2),.14,.98)])
    for suffix,a in [('',c*occlusion[:,:,None]),('_n',nr)]:
        im=Image.fromarray(np.clip(a*255+.5,0,255).astype('uint8'))
        im.save(out/(name+suffix+'.png'),compress_level=1)
        im.resize((192,192),Image.Resampling.LANCZOS).save(out/('small_'+name+suffix+'.png'))
for name in ['wall','mud','ground','comb','hide','wood','shale','leaf','cuticle']:
    coarse=noise(44)+.48*noise(14)+.23*noise(5)
    grain=noise(.7)
    if name in ['wall','mud']:
        # Smooth overlapping domes without linear nearest-neighbour borders.
        pts=rng.random((610 if name=='wall' else 920,2))*S
        q=np.dstack([x+noise(12)*3+noise(3),y+noise(10)*3+noise(3)])%S
        radius=8+17*rng.random(len(pts))
        d,i=cKDTree(pts,boxsize=S).query(q,k=6,workers=2)
        cap=1-np.exp(-1.65*np.sum(np.maximum(0,1-(d/radius[i])**2)**2,axis=2))
        silt=.05*noise(19)+.025*noise(3)
        h=.48*cap+silt+.09*coarse+.017*grain
        v=.56+.22*cap+.055*coarse+silt+.035*grain
        save(name,v[:,:,None]*[.83,.59,.385],h,.81,2.9)
    elif name in ['ground','comb','hide']:
        c=photo(name)
        v=c.mean(2)
        h=blur(v,1,mode='wrap')+blur(v,4,mode='wrap')*.7+.1*coarse+.018*grain
        if name=='ground': c=.65*c+.35*v[:,:,None]*[1.42,1.22,.86]
        if name=='comb': c=.18*c+.82*v[:,:,None]*[1.15,1.21,1.22]
        save(name,c,h,.72 if name!='hide' else .46,4.2)
    else:
        fibre=noise((24,1.1))+.42*noise((7,.6))
        v=.52+.08*coarse+.035*grain
        if name=='wood':
            h=.09*fibre+.17*coarse+.018*grain-.22*np.maximum(0,-fibre-1.25)
            c=(v+.08*fibre)[:,:,None]*[1.38,1.09,.68]
        elif name=='shale':
            vein=np.exp(-np.abs(coarse+.15*noise(6))*16)
            h=.09*coarse+.035*grain-.18*vein
            c=(v+.1*vein)[:,:,None]*[.95,.94,.88]
        elif name=='leaf':
            ribs=np.maximum(0,np.cos((y+np.abs(x-512)*.5)*np.pi/64+coarse*.35))**18
            h=.075*fibre+.13*ribs+.016*grain
            c=(v+.12*ribs)[:,:,None]*[1.1,.87,.36]
        else:
            h=.035*noise(2)+.009*grain+.012*fibre
            c=(.88+.02*coarse+.04*grain)[:,:,None]*[1,.99,.94]
        save(name,c,h,.32 if name=='cuticle' else .74,3.4)
    print(name,flush=True)
