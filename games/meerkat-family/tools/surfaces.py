"""Bake periodic height fields and packed tangent XY, roughness, cavity maps."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

out=Path('.tmp/bake')
out.mkdir(parents=True,exist_ok=True)
R=np.random.default_rng(120)
N=1024
y,x=np.mgrid[:N,:N]
def noise(s):
    a=gaussian_filter(R.normal(size=x.shape),s,mode='wrap')
    return a/a.std()
def write(name,a):
    im=Image.fromarray(np.clip(a,0,255).astype('uint8')).convert('RGBA')
    if name!='coat': im=im.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
    for folder,w in [('full',im.width),('preview',256 if name in ['sand','clay','leaf','grass'] else 128)]:
        if name=='coat' and folder=='preview': continue
        w=4*max(1,round(w/4))
        h=4*max(1,round(im.height*w/im.width/4))
        b=im if im.size==(w,h) else im.resize((w,h),Image.Resampling.LANCZOS)
        (out/(folder+'-'+name+'.raw')).write_bytes(b.width.to_bytes(4,'little')+b.height.to_bytes(4,'little')+b.tobytes())
def cracks(n):
    q=np.stack([(x+noise(17)*6+noise(3)*1.4)%N,(y+noise(11)*5+noise(2))%N],axis=-1)
    d=cKDTree(R.uniform(0,N,(n,2)),boxsize=N).query(q,k=2)[0]
    return np.exp(-((d[:,:,1]-d[:,:,0])/(2.4+np.clip(noise(20),-1,2)))**2)
fissures=cracks(85)*np.clip(.65+noise(46)*.43,.04,1)+cracks(340)*.26
ripple=np.sin(2*np.pi*(x*4+y*19)/N+noise(52)*2+noise(8)*.18)
for path in sorted(Path('art/tex').glob('*.webp')):
    name=path.stem
    im=Image.open(path).convert('RGBA')
    if name in ['tree','leaf','bush','eagle','grass','coat']:
        write(name,np.asarray(im))
        continue
    a=np.asarray(im.resize((N,N),Image.Resampling.LANCZOS),dtype=float)[:,:,:3]
    grit=noise(.54)*.44+noise(2)*.31+noise(8)*.25
    relief=grit*.3
    if name in ['sand','clay','soil']:
        relief=grit*.57+noise(31)*.29
        # Only the terrain shader knows wind exposure and where paws have landed.
        if name!='sand': relief+=ripple*.16
        relief-=fissures*(2.5 if name=='clay' else .95)
    if name=='bark': relief+=noise((19,1.8))*.46+noise((4,.45))*.22
    h=relief+(a.mean(axis=2)-128)/53
    cavity=np.clip(gaussian_filter(h,5,mode='wrap')-h,0,2)
    write(name,a*np.clip(1+relief[:,:,None]*.085-cavity[:,:,None]*.095,.44,1.33))
    dx,dy=[np.roll(h,1,j)-np.roll(h,-1,j) for j in (1,0)]
    norm=127/np.sqrt(1+dx**2+dy**2)
    rough=np.clip((.34 if name=='scale' else .78)-.065*h+.06*grit,.18,.97)
    write(name+'_n',np.stack([128+dx*norm,128-dy*norm,255*rough,255-52*cavity],axis=2))

