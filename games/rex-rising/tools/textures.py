"""程序化貼圖：可無縫拼接的地面四層（枯葉、苔蘚、泥灰、玄武岩）、樹皮、植物圖集、水波法線、腳印、柔粒子。c／n 與 plants 再用 tools/make_ktx2.mjs 壓進 public/tex；print、puff 直接複製成 webp。"""
import sys, math
from pathlib import Path
import numpy as np, cv2
from PIL import Image
from scipy.ndimage import zoom, gaussian_filter, distance_transform_edt
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/'art/tex_src/tex'; OUT.mkdir(parents=True,exist_ok=True)
R=np.random.default_rng(7); S=1024
def vn(n,s=S,rg=R):
    g=rg.random((n,n)); return np.clip(zoom(g,s/n,order=3,mode='grid-wrap',grid_mode=True),-.2,1.2)
def vn2(nx,ny,s=S): g=R.random((ny,nx)); return zoom(g,(s/ny,s/nx),order=3,mode='grid-wrap',grid_mode=True)
def fbm(n,o=5,s=S):
    a=1;t=0;r=0
    for i in range(o):
        if n>=s//2: break
        r=r+a*vn(n,s); t+=a; a*=.5; n*=2
    return r/t
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def mix(a,b,t): return np.asarray(a,float)+(np.asarray(b,float)-np.asarray(a,float))*(t[...,None] if np.ndim(t)==2 else t)
def nrm(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; n=np.stack([-dx,-dy,np.ones_like(h)],-1); return n/np.linalg.norm(n,axis=-1,keepdims=True)
def save(name,c,h,rough,k):
    """albedo.rgb（高度另存在法線圖 B）"""
    c=np.clip(c,0,1)**(1/2.0)*.95; n=nrm(h,k); hh=(h-h.min())/(h.max()-h.min()); print(name,'mean',c.mean((0,1)).round(3))
    Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).save(OUT/f'{name}_c.webp',quality=84,method=6)
    Image.fromarray((np.clip(np.dstack([n[...,0]*.5+.5,n[...,1]*.5+.5,hh]),0,1)*255).astype(np.uint8)).save(OUT/f'{name}_n.webp',quality=88,method=6)
class Canvas:
    """可環繞的筆刷畫布，後畫的在上面，附高度"""
    def __init__(s,c,h): s.c=(np.clip(c,0,1)*255).astype(np.uint8).copy(); s.h=h.astype(np.float32).copy()
    def poly(s,pts,col,dh):
        pts=np.asarray(pts,float)
        for ox in (-S,0,S):
            for oy in (-S,0,S):
                p=pts+[ox,oy]
                if p[:,0].max()<0 or p[:,1].max()<0 or p[:,0].min()>=S or p[:,1].min()>=S: continue
                q=np.round(p*16).astype(np.int32); x0,y0=np.maximum(np.floor(p.min(0)).astype(int)-2,0); x1,y1=np.minimum(np.ceil(p.max(0)).astype(int)+2,S)
                if x1<=x0 or y1<=y0: continue
                m=np.zeros((y1-y0,x1-x0),np.uint8); cv2.fillPoly(m,[q-np.array([x0,y0])*16],255,cv2.LINE_AA,4)
                a=m.astype(np.float32)/255; sub=s.c[y0:y1,x0:x1]; sub[:]=(sub*(1-a[...,None])+np.array(col)*255*a[...,None]).astype(np.uint8)
                hb=s.h[y0:y1,x0:x1]; base=float(hb[a>.5].mean()) if (a>.5).any() else 0; hb[:]=hb*(1-a)+(np.maximum(hb,base)+dh)*a
    def blade(s,x,y,L,w,ang,col,dh,bend=0.,taper=.2):
        t=np.linspace(0,1,6); a=ang+bend*t; px=x+np.cumsum(np.r_[0,np.cos(a[1:])*L/5]); py=y+np.cumsum(np.r_[0,np.sin(a[1:])*L/5]); ww=w*(taper+(1-taper)*np.sin(np.pi*np.clip(t*.9+.08,0,1)))*.5
        nx,ny=-np.sin(a),np.cos(a); s.poly(np.r_[np.c_[px+nx*ww,py+ny*ww],np.c_[px-nx*ww,py-ny*ww][::-1]],col,dh)
def jit(c,a=.25): return np.clip(np.array(c)*(1+R.uniform(-a,a))+R.uniform(-.02,.02,3),0,1)
def ground():
    # 1 枯葉層
    f=fbm(4,6); g=fbm(16,5); c=mix(mix((.085,.062,.042),(.16,.115,.075),ss(.3,.7,f)),(.055,.042,.03),ss(.55,.8,g)*.8); cv=Canvas(c,f*.5+g*.3)
    pal=[(.27,.165,.085),(.34,.215,.11),(.20,.125,.07),(.40,.29,.16),(.16,.10,.06),(.30,.20,.12)]
    for i in range(5200): cv.blade(*R.random(2)*S,R.uniform(18,46),R.uniform(1.6,3.2),R.random()*6.28,jit(pal[R.integers(6)]),.05,R.uniform(-.7,.7))
    for i in range(300):   # 羽狀落葉
        x,y=R.random(2)*S; a=R.random()*6.28; L=R.uniform(40,90); col=jit(pal[R.integers(6)])
        for t in np.linspace(.05,1,13):
            for sd in (-1,1): cv.blade(x+math.cos(a)*L*t,y+math.sin(a)*L*t,L*.24*(1.15-t),2.6,a+sd*1.05,col,.05)
        cv.blade(x,y,L,2,a,np.array(col)*.7,.05)
    for i in range(110): cv.blade(*R.random(2)*S,R.uniform(60,170),R.uniform(4,9),R.random()*6.28,jit((.15,.105,.075)),.28,R.uniform(-.5,.5),.6)
    for i in range(120):
        x,y=R.random(2)*S; r=R.uniform(4,12); t=np.linspace(0,6.28,9)[:-1]; rr=r*R.uniform(.75,1.1,8); cv.poly(np.c_[x+np.cos(t)*rr,y+np.sin(t)*rr*.8],jit((.26,.245,.225)),.4)
    c=cv.c/255.; h=cv.h+gaussian_filter(cv.h,3,mode='wrap')*.6; ao=ss(-.25,.2,h-gaussian_filter(h,9,mode='wrap')); save('litter',c*(.5+.6*ao)[...,None],h,.9,2.6)
    # 2 苔蘚與石松
    f=fbm(5,6); c=mix((.055,.052,.03),(.10,.115,.045),ss(.3,.7,f)); cv=Canvas(c,f*.8); pal=[(.13,.20,.055),(.19,.265,.075),(.09,.145,.045),(.245,.30,.10),(.16,.19,.07),(.10,.17,.075)]
    dens=fbm(6,4)
    for i in range(15000):
        x,y=R.random(2)*S; 
        if R.random()>.35+dens[int(y),int(x)]*1.1: continue
        cv.blade(x,y,R.uniform(7,17),R.uniform(2.4,4.4),R.random()*6.28,jit(pal[R.integers(6)],.3),.045,R.uniform(-.6,.6),.3)
    for i in range(420):
        x,y=R.random(2)*S; a0=R.random()*6.28; col=jit(pal[R.integers(6)],.25); n=R.integers(4,7)
        for k in range(n):
            a=a0+k*6.28/n+R.uniform(-.2,.2); L=R.uniform(18,34)
            for t in np.linspace(.15,1,7):
                for sd in (-1,1): cv.blade(x+math.cos(a)*L*t,y+math.sin(a)*L*t,L*.30*(1.2-t),2.8,a+sd*.95,np.array(col)*(.75+.4*t),.05)
    c=cv.c/255.; h=cv.h+gaussian_filter(cv.h,4,mode='wrap'); ao=ss(-.3,.25,h-gaussian_filter(h,10,mode='wrap')); save('moss',c*(.42+.72*ao)[...,None],h,.9,2.2)
    # 3 泥與火山灰
    f=fbm(4,7); g=fbm(24,5); c=mix((.125,.105,.085),(.235,.205,.172),ss(.25,.75,f*.7+g*.3)); h=f*1.4+g*.35
    pts=R.random((230,2))*S; yy,xx=np.mgrid[0:S,0:S].astype(np.float32); wx=xx+(fbm(12,4)-.5)*70; wy=yy+(fbm(12,4)-.5)*70
    from scipy.spatial import cKDTree
    P=np.concatenate([pts+[a*S,b*S] for a in (-1,0,1) for b in (-1,0,1)]); d,_=cKDTree(P).query(np.c_[wx.ravel(),wy.ravel()],k=2,workers=6); e=(d[:,1]-d[:,0]).reshape(S,S)
    cr=(1-ss(1.5,7,e))*ss(.42,.6,fbm(5,3)); h=h-cr*.5; c=c*(1-.55*cr)[...,None]; cv=Canvas(c,h)
    for i in range(700):
        x,y=R.random(2)*S; r=R.uniform(1.5,4.5) if R.random()<.8 else R.uniform(6,15); t=np.linspace(0,6.28,10)[:-1]; rr=r*R.uniform(.78,1.1,9); cv.poly(np.c_[x+np.cos(t)*rr,y+np.sin(t)*rr],jit([(.22,.205,.19),(.13,.12,.115),(.30,.27,.235)][R.integers(3)]),.10+r*.03)
    for i in range(160): cv.blade(*R.random(2)*S,R.uniform(14,60),R.uniform(1.6,3.4),R.random()*6.28,jit((.12,.085,.06)),.08,R.uniform(-.6,.6))
    c=cv.c/255.; h=cv.h; ao=ss(-.3,.15,h-gaussian_filter(h,6,mode='wrap')); save('mud',c*(.6+.5*ao)[...,None],h,.6,3.0)
    # 4 玄武岩
    f=fbm(3,8); r1=1-np.abs(fbm(5,6)*2-1); r2=1-np.abs(fbm(9,6)*2-1); st=vn2(3,22)*.5+vn2(5,60)*.3; h=f*1.6-ss(.93,1,r1)*.8-ss(.94,1,r2)*.45+st*.5+fbm(64,3)*.25
    c=mix((.105,.10,.098),(.255,.24,.222),ss(.3,.9,(h-h.min())/(h.max()-h.min()))); c=mix(c,(.27,.185,.12),ss(.55,.75,fbm(6,5))*.35); li=ss(.62,.72,fbm(9,6))*ss(.35,.6,fbm(40,4)); c=mix(c,(.36,.37,.29),li*.55); c=mix(c,(.10,.125,.055),ss(.6,.75,fbm(4,6))*.45)
    ao=ss(-.35,.15,h-gaussian_filter(h,8,mode='wrap')); save('rock',c*(.45+.65*ao)[...,None]*(.85+.3*fbm(128,2))[...,None],h,.8,3.4)
def bark():
    global S
    s0=S; S=512
    a=vn2(14,3,512)*1.0+vn2(28,5,512)*.6+vn2(60,10,512)*.35; a=a/1.95; wob=vn2(3,2,512); x=np.mgrid[0:512,0:512][1]/512; r1=np.abs(np.sin((x*13+wob*.8+a*.9)*np.pi)); r2=np.abs(np.sin((x*29+wob*1.3+vn2(9,5,512)*1.4)*np.pi)); h=ss(.0,.75,r1)*.9+ss(0,.6,r2)*.45+vn2(110,14,512)*.55+vn2(200,60,512)*.25
    n=(h-h.min())/(h.max()-h.min()); c=mix((.06,.042,.032),(.29,.195,.135),ss(.15,.85,n)); c=mix(c,(.36,.28,.21),ss(.7,1,n)*.5); c=mix(c,(.115,.14,.06),ss(.55,.75,fbm(4,5,512))*.45*(1-n))
    save('bark',c,h,.9,3.2); S=s0
# ---- 植物圖集：在 2 倍畫布畫葉片，後縮小並把顏色擴散到透明處
class Leaf:
    def __init__(s,w,h,k=3): s.k=k; s.w,s.h=w,h; s.c=np.zeros((h*k,w*k,3),np.float32); s.a=np.zeros((h*k,w*k),np.float32)
    def poly(s,p,col):
        q=np.round(np.asarray(p)*s.k*16).astype(np.int32); lo=np.maximum((q.min(0)//16)-2,0); hi=np.minimum((q.max(0)//16)+3,[s.w*s.k,s.h*s.k])
        if (hi<=lo).any(): return
        m=np.zeros((hi[1]-lo[1],hi[0]-lo[0]),np.uint8); cv2.fillPoly(m,[q-lo*16],255,cv2.LINE_AA,4); m=m[...,None]/255.
        sl=np.s_[lo[1]:hi[1],lo[0]:hi[0]]; s.c[sl]=s.c[sl]*(1-m)+np.array(col)*m; s.a[sl]=np.maximum(s.a[sl],m[...,0])
    def leaf(s,x,y,L,w,a,col,bend=0.,tip=1.,rib=True):
        t=np.linspace(0,1,9); an=a+bend*t; px=x+np.r_[0,np.cumsum(np.cos(an[1:]))]*L/8; py=y+np.r_[0,np.cumsum(np.sin(an[1:]))]*L/8; ww=w*.5*np.sin(np.pi*np.clip(t,0,1)**.62)**.8*(1-.0*t)+.25
        ww[-1]=.15; nx,ny=-np.sin(an),np.cos(an); up=np.c_[px+nx*ww,py+ny*ww]; dn=np.c_[px-nx*ww,py-ny*ww]
        s.poly(np.r_[up,dn[::-1]],col); s.poly(np.r_[up,np.c_[px,py][::-1]],np.array(col)*1.16)
        if rib: s.poly(np.r_[np.c_[px+nx*ww*.10,py+ny*ww*.10],np.c_[px-nx*ww*.10,py-ny*ww*.10][::-1]],np.array(col)*1.45)
    def stem(s,pts,w0,w1,col):
        p=np.array(pts,float); d=np.gradient(p,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-9; n=np.c_[-d[:,1],d[:,0]]; w=np.linspace(w0,w1,len(p))[:,None]*.5; s.poly(np.r_[p+n*w,(p-n*w)[::-1]],col)
    def out(s):
        a=cv2.resize(s.a,(s.w,s.h),interpolation=cv2.INTER_AREA); c=cv2.resize(s.c,(s.w,s.h),interpolation=cv2.INTER_AREA)/np.maximum(a,1e-3)[...,None]; ok=a>.35; _,ix=distance_transform_edt(~ok,return_indices=True); return np.dstack([np.where(ok[...,None],c,c[ix[0],ix[1]]),a])
def plants():
    A=np.zeros((1024,1024,4)); g=lambda c,a=.16: np.clip(np.array(c)*(1+R.uniform(-a,a))*np.array([1+R.uniform(-.08,.12),1,1]),0,1)
    # 蕨葉（二回羽狀），基部在下
    W,H=320,1024; L=Leaf(W,H); y0,y1=1010,14
    for y in np.linspace(y0-150,y1+4,29):
        u=(y0-y)/(y0-y1); ln=150*math.sin(math.pi*min(1,(1-u)*1.02+.02)**.72)**.9*(.55+.45*min(1,(u-.1)*4.))
        ln=max(5,ln)
        for sd in (-1,1):
            an=-math.pi/2+sd*(1.32-.42*u); L.stem([(W/2+math.cos(an)*ln*t,y+math.sin(an)*ln*t) for t in np.linspace(0,1,6)],2.4,.8,(.21,.25,.09)); n=max(3,int(ln/5.6))
            for i,t in enumerate(np.linspace(.05,.97,n)):
                px,py=W/2+math.cos(an)*ln*t,y+math.sin(an)*ln*t; ll=(9.5*(1-t)**.5+3.5)*(ln/150)**.45
                for s2 in (-1,1): L.leaf(px,py,ll,5.2*(ln/150)**.4,an+s2*1.05,g((.17+.06*u,.30+.05*u,.062)),-s2*.3,rib=False)
            L.leaf(W/2+math.cos(an)*ln*.93,y+math.sin(an)*ln*.93,10,4.5,an,g((.19,.31,.075)),rib=False)
    L.stem([(W/2+math.sin(t*3)*1.5,y0+14-(y0+14-y1)*t) for t in np.linspace(0,1,20)],8,1.4,(.27,.21,.10)); A[:,0:320]=L.out()
    # 蘇鐵
    W,H=224,1024; L=Leaf(W,H)
    for y in np.linspace(880,20,74):
        u=(1010-y)/1000; ln=104*math.sin(math.pi*min(1,.12+u*.86))**.55+4
        for sd in (-1,1): L.leaf(W/2,y,ln,9.5,-math.pi/2+sd*(1.12-.55*u),g((.075,.165,.055)),-sd*.18)
    L.stem([(W/2,1022-1005*t) for t in np.linspace(0,1,12)],10,2.5,(.24,.23,.10)); A[:,320:544]=L.out()
    # 針葉枝
    W,H=480,512; L=Leaf(W,H)
    # 細枝彎著下垂、前後兩層：後層暗、前層亮，越往枝梢越嫩；邊緣參差，近看不像剪紙
    def curve(x,y,a,ln,bend,n=9):
        t=np.linspace(0,1,n); an=a+bend*t; return np.c_[x+np.r_[0,np.cumsum(np.cos(an[1:]))]*ln/(n-1),y+np.r_[0,np.cumsum(np.sin(an[1:]))]*ln/(n-1)],an
    def twig(x,y,a,ln,bend,k,age,sz=7.5):
        p,an=curve(x,y,a,ln,bend)
        for q in np.linspace(0,.999,max(4,int(ln/2.5))):
            f=q*8; i=int(f); u=f-i; px,py=p[i]*(1-u)+p[min(8,i+1)]*u; aa=an[i]; tip=q**1.6; c=mix(np.array((.055,.125,.05)),np.array((.165,.30,.085)),min(1,age*.55+tip*.55))*k
            for sd in (-1,1):
                if R.random()<.10: continue
                L.leaf(px,py,sz*R.uniform(.7,1.2)*(1-.45*q),R.uniform(2.0,2.9),aa+sd*R.uniform(.55,1.05),g(c,.20) if R.random()>.015 else (.22,.15,.07),rib=False)
    def spray(k,wd,jx,n,age0):
        X,_=curve(240,509,-math.pi/2+jx*.007,488,-jx*.009,24)
        for i,t in enumerate(np.linspace(.05,.96,n)):
            sd=1 if i%2 else -1; px,py=X[int(t*23)]; l2=wd*(math.sin(math.pi*min(1,.20+t*.82))**.75)*R.uniform(.55,1.15); c2=-math.pi/2+sd*(1.18-.50*t+R.uniform(-.16,.16)); bd=-sd*R.uniform(-.10,.50); P,an=curve(px,py,c2,l2,bd)
            for q in np.linspace(.10,.98,max(3,int(l2/11))):
                f=q*8; m=int(min(7,f)); qx,qy=P[m]*(1-(f-m))+P[m+1]*(f-m)
                for s2 in (-1,1):
                    if R.random()<.16: continue
                    twig(qx,qy,an[m]+s2*R.uniform(.55,.95),(40-24*q)*(l2/170)**.5*R.uniform(.6,1.25),-s2*R.uniform(.1,.7),k*R.uniform(.82,1.15),min(1,age0+q*.6))
            twig(px,py,c2,l2,bd,k,min(1,age0+.35),8); L.stem(P,2.4,.8,(.13*k,.09*k,.055*k))
        twig(*X[17],-math.pi/2,130,0,k,1,8); L.stem(X,7,1.2,(.15,.10,.06))
    spray(.58,236,-10,15,.0); spray(1.0,205,8,17,.25)
    A[0:512,544:1024]=L.out()
    # 闊葉枝、地被、木賊
    W,H=160,512; L=Leaf(W,H)
    L.stem([(80,510),(84,360),(76,220),(82,90),(80,30)],6,2,(.17,.12,.07))
    for i,y in enumerate(np.linspace(430,24,15)):
        sd=1 if i%2 else -1; a=-math.pi/2+sd*R.uniform(.7,1.15); L.leaf(80,y,R.uniform(62,84)*(.75+.25*(y/430)),R.uniform(30,38),a,g((.115,.21,.065),.22),-sd*.35)
    L.leaf(80,44,44,24,-1.57,g((.16,.27,.08))); A[512:1024,544:704]=L.out()
    L=Leaf(W,H)
    for i in range(34):
        x=80+R.uniform(-34,34); a=-math.pi/2+(x-80)/44+R.uniform(-.25,.25); ln=R.uniform(190,470)*(1-abs(x-80)/90); L.stem([(80+(x-80)*.5+math.cos(a)*ln*t,508+math.sin(a)*ln*t*(1-.12*t)) for t in np.linspace(0,1,8)],3.4,1,(.15,.20,.07))
        for t in np.linspace(.12,1,int(ln/9)):
            for sd in (-1,1): L.leaf(80+(x-80)*.5+math.cos(a)*ln*t,508+math.sin(a)*ln*t*(1-.12*t),15,4,a+sd*.7,g((.14,.235,.07),.3),rib=False)
    A[512:1024,704:864]=L.out()
    L=Leaf(W,H)
    for i in range(11):
        x=80+R.uniform(-58,58); ln=R.uniform(280,500); tilt=(x-80)/500; w=R.uniform(6,9); L.stem([(x+tilt*ln*t,511-ln*t) for t in np.linspace(0,1,6)],w,w*.45,g((.15,.22,.085)))
        for t in np.linspace(.08,.97,int(ln/26)):
            px,py=x+tilt*ln*t,511-ln*t; L.poly([(px-w*.55,py-2),(px+w*.55,py-2),(px+w*.55,py+1.6),(px-w*.55,py+1.6)],(.055,.06,.035))
            if t>.45:
                for sd in np.linspace(-1,1,8): L.leaf(px,py,20*(1.2-t),1.9,-1.57+sd*1.1,g((.15,.24,.08)),rib=False)
    A[512:1024,864:1024]=L.out()
    A[...,:3]=np.clip(A[...,:3],0,1)**.74; im=(np.clip(A,0,1)*255).astype(np.uint8); Image.fromarray(im,'RGBA').save(OUT/'plants.webp',quality=86,method=6,exact=True); im2=im.copy(); bg=np.full_like(im[...,:3],120); al=im[...,3:]/255.; Image.fromarray((im[...,:3]*al+bg*(1-al)).astype(np.uint8)).save(ROOT/'.tmp/plants.png')
def misc():
    h=sum(vn(n,512)*a for n,a in ((8,1),(16,.6),(32,.35),(64,.18))); n=nrm(gaussian_filter(h,1.2,mode='wrap'),5); Image.fromarray(((n*.5+.5)*255).astype(np.uint8)).save(OUT/'water_n.webp',quality=90)
    # 三趾腳印（A=深度）
    L=Leaf(128,128,4)
    for a,l in ((-1.57,62),(-2.2,48),(-.94,48)): L.stem([(64,86),(64+math.cos(a)*l*.6,86+math.sin(a)*l*.6),(64+math.cos(a)*l,86+math.sin(a)*l)],25,7,(1,1,1))
    t=np.linspace(0,6.28,20); L.poly(np.c_[64+np.cos(t)*17,90+np.sin(t)*19],(1,1,1)); a=gaussian_filter(L.out()[...,3],2.2); Image.fromarray((np.dstack([np.zeros((128,128,3)),a])*255).astype(np.uint8),'RGBA').save(OUT/'print.webp',lossless=True)
    y,x=np.mgrid[-1:1:128j,-1:1:128j]; r=np.hypot(x,y); f=fbm(4,5,128); a=np.clip(1-r-(f-.5)*.9,0,1)**1.3; Image.fromarray((np.dstack([np.repeat((.75+.35*f)[...,None],3,2),a]).clip(0,1)*255).astype(np.uint8),'RGBA').save(OUT/'puff.webp',lossless=True)
for k in (sys.argv[1:] or ['ground','bark','plants','misc']): print(k); globals()[k]()
if (OUT/'rock_c.webp').exists():
    W=Image.new('RGB',(1536,1024)); 
    for i,n in enumerate(('litter','moss','mud','rock','bark')): W.paste(Image.open(OUT/f'{n}_c.webp').convert('RGB').resize((512,512)),((i%3)*512,(i//3)*512))
    if (ROOT/'.tmp/plants.png').exists(): W.paste(Image.open(ROOT/'.tmp/plants.png').resize((512,512)),(1024,512))
    W.save(ROOT/'.tmp/sheet.jpg')
