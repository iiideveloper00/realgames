import json,sys,cv2,numpy as np
d=json.load(open(sys.argv[1])); x0,x1,z0,z1=d['b']; k=1100/max(x1-x0,z1-z0); f=lambda x,z:(int((x-x0)*k)+40,int((z-z0)*k)+40)
im=np.full((int((z1-z0)*k)+80,int((x1-x0)*k)+80,3),245,np.uint8); C=[(200,80,40),(40,160,40),(40,40,200),(200,0,200)]
for i,p in enumerate(d['paths']):
    for a,b in zip(p,p[1:]): cv2.line(im,f(*a[:2]),f(*b[:2]),C[i],2)
    for a in p:
        if a[3]%200==0: cv2.putText(im,f"{a[3]}",f(*a[:2]),0,.38,(0,0,0),1)
for q in d['sx']: cv2.circle(im,f(q[1],q[2]),5,(0,120,255),2); cv2.circle(im,f(q[3],q[4]),5,(0,120,255),2)
for s in d['st']: cv2.circle(im,f(s[0],s[1]),6,(0,0,0),-1); cv2.putText(im,s[2],f(s[0]+20,s[1]),0,.7,(0,0,0),2)
cv2.imwrite(sys.argv[2],im)
