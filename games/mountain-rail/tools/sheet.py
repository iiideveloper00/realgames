import cv2,sys,numpy as np
from pathlib import Path
o=sys.argv[1]; ims=[]
for p in sys.argv[2:]:
    i=cv2.imread(p,cv2.IMREAD_UNCHANGED)
    if i.ndim==3 and i.shape[2]==4: a=i[...,3:]/255.; i=(i[...,:3]*a+np.array([90,70,60])*(1-a)).astype(np.uint8)
    ims.append(cv2.resize(i,(480,480),interpolation=cv2.INTER_AREA))
while len(ims)%4: ims.append(np.zeros((480,480,3),np.uint8))
cv2.imwrite(o,np.vstack([np.hstack(ims[k:k+4]) for k in range(0,len(ims),4)]))
