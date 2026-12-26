import json,sys,numpy as np,cv2
d=sys.argv[1]; m=json.load(open(d+'/h.json')); f=np.fromfile(d+'/f.bin','f4').reshape(m['nz'],m['nx']); c=np.fromfile(d+'/c.bin','f4').reshape(m['cnz'],m['cnx'])
def sh(h,s):
    gy,gx=np.gradient(h,s); n=1/np.sqrt(1+gx**2+gy**2); l=np.clip((-gx*-.6+-gy*-.5+.62)*n,0,1); t=np.clip(h/450,0,1)[...,None]; k=(1-t)*np.array([70,130,90])+t*np.array([200,210,215]); return (k*l[...,None]*1.25).clip(0,255).astype(np.uint8)
a=sh(f,3); mp=json.load(open(d+'/map.json'))
for p in mp['paths']: cv2.polylines(a,[np.array([[(q[0]-m['bx0'])/3,(q[1]-m['bz0'])/3] for q in p],np.int32)],False,(40,40,255),1)
b=sh(c,24); b=cv2.resize(b,None,fx=1760/b.shape[0],fy=1760/b.shape[0]); a=a[:1760]
cv2.imwrite(d+'/hill.jpg',np.hstack([a,b[:a.shape[0]]])); print(f.min(),f.max(),c.min(),c.max())
