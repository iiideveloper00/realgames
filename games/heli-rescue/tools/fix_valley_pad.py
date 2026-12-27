import struct,json,numpy as np,sys
p='E:/1000_claude/realgames/heli-rescue/public/land/valley.bin'; b=bytearray(open(p,'rb').read()); hl=struct.unpack('<I',b[:4])[0]; M=json.loads(b[4:4+hl]); o=4+hl; n=M['n']; al=lambda n:(n+3)&~3
def load():
    q=np.frombuffer(b,np.uint16,n*3,o).reshape(-1,3).astype(float); S=M['size']; return np.stack([(q[:,0]/65535-.5)*S,q[:,1]/65535*M['yr']+M['y0'],(q[:,2]/65535-.5)*S],1)
oi=o+al(n*6)+n*4; I=np.frombuffer(b,np.uint32 if M['wide'] else np.uint16,M['tri']*3,oi).reshape(-1,3).astype(int); c=M['camp']
def hits(P,r=13,y=c[1]-.15):
    T=P[I]; bad={}; 
    for a in np.linspace(0,6.283,24,endpoint=False):
        for k in (0,.35,.7,1):
            x,z=c[0]+np.cos(a)*r*k,c[2]+np.sin(a)*r*k; A,B,C=T[:,0],T[:,1],T[:,2]; d=(B[:,2]-C[:,2])*(A[:,0]-C[:,0])+(C[:,0]-B[:,0])*(A[:,2]-C[:,2]); d=np.where(abs(d)<1e-9,1e-9,d); u=((B[:,2]-C[:,2])*(x-C[:,0])+(C[:,0]-B[:,0])*(z-C[:,2]))/d; v=((C[:,2]-A[:,2])*(x-C[:,0])+(A[:,0]-C[:,0])*(z-C[:,2]))/d; w=1-u-v; m=np.where((u>=-1e-6)&(v>=-1e-6)&(w>=-1e-6))[0]
            for i in m:
                h=u[i]*A[i,1]+v[i]*B[i,1]+w[i]*C[i,1]
                if h>y: bad[i]=max(bad.get(i,-9),h-y)
    return bad
P=load(); e=hits(P); print('超出的三角形',len(e),max(e.values()) if e else 0)
if len(sys.argv)>1 and e:
    for it in range(12):
        e=hits(P)
        if not e: break
        vs=set(I[list(e)].ravel()); k=np.array(list(vs)); P[k,1]=np.where(P[k,1]>c[1]-.3,np.maximum(c[1]-.3,P[k,1]-max(e.values())*1.5),P[k,1])
    print('剩',len(hits(P)),'輪',it); q=np.frombuffer(b,np.uint16,n*3,o).reshape(-1,3).copy(); q[:,1]=np.clip(np.round((P[:,1]-M['y0'])/M['yr']*65535),0,65535); b[o:o+n*6]=q.tobytes(); open(p,'wb').write(b)
