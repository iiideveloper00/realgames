"""Periodic polar materials. Feed linear RGBA layers to make_ktx2.mjs."""
import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree
from subprocess import Popen, PIPE
import sys

n = 1024
rng = np.random.default_rng(120)
y, x = np.mgrid[:n,:n].astype('f') / n
enc = Popen(['node','tools/make_ktx2.mjs'], stdin=PIPE)
def noise(s, anis=1):
    a = gaussian_filter(rng.standard_normal(x.shape, dtype='f'), (s,s*anis), mode='wrap')
    return (a-a.mean()) / a.std()
def cells(count, warp):
    pts = np.stack(((x+noise(17)*warp)%1,(y+noise(13)*warp)%1),-1)
    d = cKDTree(rng.random((count,2)),boxsize=1).query(pts,2)[0]
    return (d[:,:,1]-d[:,:,0]).astype('f')*n
def write(name,*planes):
    if len(sys.argv)>1 and name not in sys.argv[1:]: return
    enc.stdin.write(name.encode().ljust(16))
    enc.stdin.write((np.clip(np.stack(planes,-1),0,1)*255+.5).astype('uint8').tobytes())
def relief(name,h,k,value,rough):
    # Concavity occlusion is baked before filtering the mips.
    a,b = [(np.roll(h,-1,i)-np.roll(h,1,i))*k for i in (1,0)]
    l = .5 / np.sqrt(1+a*a+b*b)
    ao = np.maximum(0,gaussian_filter(h,4,mode='wrap')-h)
    write(name,.5+a*l,.5+b*l,value-.27*ao,rough+.12*ao+.035*noise(3))
cloud = noise(38)*.14+noise(9)*.062+noise(2)*.03
write('noise',.5+cloud,1-abs(noise(9)+.3*noise(2))*.72,.5+noise(3)*.19,.5+noise(1)*.15)
vein = np.exp(-cells(26,.006)/2)
cracks = vein+.5*np.exp(-cells(135,.003)/1.35)*np.clip(noise(42)+.25,0,1)
write('ice',cracks+.21*np.sqrt(vein),.48+cloud,.5+noise(6)*.16,.5+noise(3)*.12)
for i,name in enumerate(['drift','firn','powder']):
    # Wind scours elongated troughs. A contour of constant noise produces rings.
    ridge = noise(9,8)*.5+noise(3,9)*.19+noise(24,4)*.31
    crest = np.maximum(0,ridge)**1.65
    h = ridge*.32+crest*.44+noise(1)*(.019+i*.014)+noise(2,5)*.045
    relief(name,h,1.22,.54+h*.18+cloud*.11,.77+.06*crest-i*.05)
for name,s in [('blue',1),('strata',2),('keel',3)]:
    band = np.sin((y*13+x*2+cloud*.8)*6.2831853)*.12+noise(3,10)*.08
    h = cloud*1.6+band*(1 if s==2 else .34)+noise(3)*.06-cracks*.6
    relief(name,h,1.45,.47+cloud+band+cracks*.52,.26+s*.045+cloud*.42+cracks*.21)
for name,cols,rows in [('mantle',28,12),('breast',34,16),('wing',19,8),('down',44,22)]:
    # Staggered overlapping vanes, fine barbs and a recessed shaft.
    u = x*cols+noise(24)*.09+noise(5)*.02
    v = y*rows+noise(25)*.105+noise(5)*.015
    h = np.zeros_like(x)
    val = h.copy()
    for j in (0,1,2):
        a = (u+.5*j)%1-.5
        t = (v-j/3)%1
        edge = t+.64*a*a
        rachis = np.exp(-abs(a)*49)
        barb = np.sin((t+abs(a)*.35+.22*a*a)*121+noise(3)*.52)
        mask = (edge<.93)&(abs(a)<.48)
        h[mask] = (.34*t+.21*(1-4*a*a)-.073*rachis+.038*barb)[mask]
        val[mask] = (.64-.33*np.exp(-abs(.93-edge)*11)+.14*rachis+.077*barb-.24*a*a)[mask]
    tips=noise(1,.65)
    fibers=noise(5,.44)
    if name=='down':
        relief(name,h+tips*.024,1.35,val+cloud*.56+fibers*.053,.57+.14*val)
    else:
        relief(name,h*.64+tips*.015,.82,.49+val*.16+fibers*.016,.53+.08*val)
for name,count,r in [('foot',850,.53),('scale',1500,.24),('basalt',105,.8),('gravel',340,.7)]:
    h = 1-np.exp(-cells(count,.001 if count>800 else .007)/4)
    h += noise(2)*.075+noise(9)*.12+cloud*.55
    relief(name,h,1.,.23+h*.42+cloud*.35,r-.11*(h-.5))
for name,r,ax in [('shell',.55,1),('seal',.39,4),('water',.16,3),('rime',.86,1)]:
    h = noise(2,ax)*.11+noise(7,ax)*.22+noise(1)*.035+cloud
    relief(name,h,1.4,.51+h*.4,r+cloud*.4)
enc.stdin.close()
raise SystemExit(enc.wait())
