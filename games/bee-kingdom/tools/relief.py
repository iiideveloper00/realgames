"""Bake linear RGB and packed XY normal/roughness, with periodic fibre and soil detail."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, zoom

src=Path('assets_src/tex')
out=Path('.cache/relief')
out.mkdir(exist_ok=True,parents=True)
rng=np.random.default_rng(120)
N=1024
y,x=np.mgrid[0:N,0:N].astype('f')*(2*np.pi/N)
def noise(n,m=None):
    m=m or n
    grid=rng.standard_normal((m,n),dtype='f')
    return zoom(grid,(N/m,N/n),mode='grid-wrap',grid_mode=True,order=3)
def put(name,rgba):
    data=np.clip(rgba,0,255).astype('uint8')
    (out/(name+'.rgba')).write_bytes(np.array([data.shape[1],data.shape[0]],'<u4').tobytes()+data[::-1].tobytes())
def read(name,size=(N,N)):
    return np.array(Image.open(src/(name+'.webp')).convert('RGBA').resize(size,Image.Resampling.LANCZOS),dtype='f')
def periodic(a):
    # Blend mismatched borders through a half-tile offset, leaving the centre intact.
    for axis in (0,1):
        edge=np.minimum(np.arange(N),np.arange(N)[::-1])/78
        w=(.5+.5*np.cos(np.pi*np.minimum(edge,1))).astype('f')
        a+=((np.roll(a,N//2,axis)-a)*w.reshape((-1,1,1) if not axis else (1,-1,1)))
    return a
for name in ('soil','moss','bark','leaf','daisy','poppy','foxglove','sunflower','disc','wax','stone','lichen','litter','grass'):
    fine=noise(512)*.48+noise(212)*.34+noise(93)*.23
    broad=noise(6)*.54+noise(21)*.26+noise(58)*.2
    ridge=np.abs(noise(12)+.28*noise(39)+.06*fine)
    crack=np.exp(-ridge*15)
    h=fine*.22
    base=.78
    if (src/(name+'.webp')).exists():
        c=read(name)
        if name in ('soil','moss','bark','wax','disc'): c=periodic(c)
        old=read(name+'_n')
        if name in ('soil','moss','bark','wax','disc'): old=periodic(old)
        slope=(old[:,:,:2]-128)/128
    else:
        slope=0
        c=np.ones((N,N,4),dtype='f')*255
        c[:,:,:3]=dict(stone=[146,136,119],lichen=[164,181,109],litter=[149,89,37],grass=[113,163,51])[name]
    if name in ('stone','litter','soil','lichen','moss'):
        h+=broad*.51-crack*.39+np.maximum(0,fine-.39)*.62
        if name=='lichen':h+=.66*np.tanh(7*(broad+.21*fine))
    if name=='bark':
        h+=.46*noise(177,19)-.7*np.exp(-np.abs(noise(57,7)+.13*broad)*12)
    if name in ('grass','daisy','sunflower','poppy','foxglove','leaf','litter'):
        veins=np.cos(21*x+1.2*np.sin(y+x*2)+.7*np.sin(3*y+5*x))
        h+=.36*veins**13+.19*noise(319,8)
        base=.57
    if name=='wax':
        h+=.18*broad+.14*noise(282,72)
        base=.44
    lum=c[:,:,:3].mean(axis=2)/255
    h+=.31*lum
    ao=np.clip(gaussian_filter(h,3,mode='wrap')-h,0,1)
    c[:,:,:3]*=(1+.105*h-.15*ao)[:,:,None]
    put(name,c)
    d=np.stack([(np.roll(h,1,1)-np.roll(h,-1,1)),(np.roll(h,-1,0)-np.roll(h,1,0))],axis=2)*.48+slope
    d/=np.sqrt(1+(d*d).sum(axis=2,keepdims=True))
    c[:,:,:2]=127.5+127.5*d
    c[:,:,2]=255*np.clip(base+.15*(.5-lum)+.105*ao-.066*h,.18,.99)
    c[:,:,3]=255
    put(name+'_n',c)
for name,size in [('back_day',(1024,512)),('back_dusk',(1024,512)),('cells',(1152,768)),('wing',(1024,1024))]:
    c=read(name,size)
    put(name,c)
    if name in ('cells','wing'):
        h=gaussian_filter((c[:,:,3] if name=='wing' else c[:,:,:3].mean(axis=2))/255,1)
        dy,dx=np.gradient(h)
        c[:,:,0]=128-360*dx
        c[:,:,1]=128+360*dy
        c[:,:,2]=255*(.23+.45*h)
        c[:,:,3]=255
        put(name+'_n',c)
# Coverage masks for distant grass and crowns. Keep channels independent for mip filtering.
a=Image.new('LA',(N,N)); b=Image.new('LA',(N,N))
draw=ImageDraw.Draw(a)
for i in range(230):
    u=rng.uniform(0,N); height=rng.uniform(290,1000); w=rng.uniform(2,14); bend=rng.uniform(-155,155)
    for j in range(16):
        def pt(k,s):
            t=k/16
            return (u+bend*t*t+s*w*(1-t*t),N-height*t)
        draw.polygon([pt(j,-1),pt(j,1),pt(j+1,1),pt(j+1,-1)],(int(74+6*j+35*np.sin(i)),255))
draw=ImageDraw.Draw(b)
for i in range(74):
    theta=rng.random()*6.28; r=390*np.sqrt(rng.random())
    for j in range(32):
        u,v=rng.standard_normal(2)*47+512+r*np.array([np.cos(theta),np.sin(theta)])
        angle=rng.random()*6.28
        d=np.array([np.sin(angle),np.cos(angle)])*rng.uniform(21,52)
        w=np.array([-d[1],d[0]])*.39
        leaf=[tuple(np.array([u,v])+d*np.cos(t)+w*np.sin(t)*(1+.12*np.cos(14*t))) for t in np.arange(0,6.28,.21)]
        draw.polygon(leaf,(int(rng.uniform(65,224)),255))
put('foliage',np.dstack([np.array(a),np.array(b)]))