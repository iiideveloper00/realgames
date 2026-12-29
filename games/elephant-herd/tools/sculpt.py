"""程序化雕塑引擎：平滑 SDF 肌肉塊 → marching cubes → 減面 → UV → 烘焙法線/膚色 → 蒙皮權重 → 自訂二進位。
座標：x 左右（+x 為動物左側）、y 上、z 前。單位公尺（以成體尺寸雕）。左右對稱，只寫 +x 側。"""
import sys, json, math, time
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / ".pylib"))
import numpy as np, numba as nb
from numba import njit, prange
nb.set_num_threads(10)
F = np.float32

# ---------------------------------------------------------------- 數學工具
def rot(rx=0, ry=0, rz=0):
    rx, ry, rz = map(math.radians, (rx, ry, rz))
    X = np.array([[1,0,0],[0,math.cos(rx),-math.sin(rx)],[0,math.sin(rx),math.cos(rx)]])
    Y = np.array([[math.cos(ry),0,math.sin(ry)],[0,1,0],[-math.sin(ry),0,math.cos(ry)]])
    Z = np.array([[math.cos(rz),-math.sin(rz),0],[math.sin(rz),math.cos(rz),0],[0,0,1]])
    return Y @ X @ Z
class Frame:
    """局部座標：p_world = R*p_local*s + t"""
    def __init__(s, t=(0,0,0), R=None, k=1.0): s.t=np.array(t,float); s.R=np.eye(3) if R is None else R; s.k=k
    def __call__(s, p): return s.R @ (np.array(p,float)*s.k) + s.t
    def sub(s, t, R=None, k=1.0): return Frame(s(t), s.R @ (np.eye(3) if R is None else R), s.k*k)
def catmull(P, n):
    P = np.array(P, float); m = len(P)
    Q = np.vstack([2*P[0]-P[1], P, 2*P[-1]-P[-2]]); out = []
    for i in range(m-1):
        a,b,c,d = Q[i],Q[i+1],Q[i+2],Q[i+3]
        for j in range(n):
            t = j/n; out.append(0.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    out.append(P[-1]); return np.array(out)

# ---------------------------------------------------------------- SDF 核心
# 每個 prim：type, k, op, elem 起訖。elem 24 floats。世界→局部矩陣 3x3 + 平移 + 縮放
@njit(fastmath=True, cache=True)
def _elem(ty, e, x, y, z):
    if ty == 0:   # 圓錐膠囊 a(3) b(3) ra rb flat(x壓扁)
        ax,ay,az,bx,by,bz,ra,rb = e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7]
        dx,dy,dz = bx-ax,by-ay,bz-az; px,py,pz = x-ax,y-ay,z-az
        L = dx*dx+dy*dy+dz*dz+1e-12
        t = (px*dx+py*dy+pz*dz)/L; tc = min(1.0,max(0.0,t))
        qx,qy,qz = px-dx*tc,py-dy*tc,pz-dz*tc
        # e[8] 肌腹鼓起；e[9] x 向比例
        r = ra+(rb-ra)*tc+e[8]*4*tc*(1-tc)
        sx = e[9]
        return math.sqrt((qx/sx)**2+qy*qy+qz*qz)-r, tc
    if ty == 1:   # 橢球 中心在局部原點
        a,b,c = e[0],e[1],e[2]
        k0 = math.sqrt((x/a)**2+(y/b)**2+(z/c)**2); k1 = math.sqrt((x/(a*a))**2+(y/(b*b))**2+(z/(c*c))**2)
        if k1 < 1e-9: return -min(a,min(b,c)), 0.0
        return k0*(k0-1)/k1, 0.0
    # 2: loft 段： y0 z0 y1 z1 | wt wb hu hd n  (x2) | t0 t1 | cap
    y0,z0,y1,z1 = e[0],e[1],e[2],e[3]
    dy,dz = y1-y0,z1-z0; L2 = dy*dy+dz*dz+1e-12; L = math.sqrt(L2)
    py,pz = y-y0,z-z0
    t = (py*dy+pz*dz)/L2; tc = min(1.0,max(0.0,t))
    ty_,tz_ = dy/L,dz/L; uy,uz = tz_,-ty_        # 截面的「上」
    cy,cz = y0+dy*tc,z0+dz*tc
    v = (y-cy)*uy+(z-cz)*uz; ax = (y-cy)*ty_+(z-cz)*tz_
    wt = e[4]+(e[9]-e[4])*tc; wb = e[5]+(e[10]-e[5])*tc; hu = e[6]+(e[11]-e[6])*tc; hd = e[7]+(e[12]-e[7])*tc; n = e[8]+(e[13]-e[8])*tc
    b = hu if v>0 else hd
    s = max(-1.0,min(1.0,v/b)); a = wb+(wt-wb)*(s*0.5+0.5)
    c = min(a,b)*e[16]
    X,V,A = abs(x/a),abs(v/b),abs(ax/c)
    nm = (X**n+V**n+A**n)**(1.0/n)
    k0 = math.sqrt(X*X+V*V+A*A); k1 = math.sqrt((X/a)**2+(V/b)**2+(A/c)**2)
    if k1 < 1e-6: return -min(a,b), e[14]+(e[15]-e[14])*tc
    return (nm-1)*k0/k1, e[14]+(e[15]-e[14])*tc

@njit(fastmath=True, cache=True)
def _prim(i, P, M, E, x, y, z):
    m = M[i]; k = m[12]
    X,Y,Z = x-m[9],y-m[10],z-m[11]
    lx = (m[0]*X+m[3]*Y+m[6]*Z)/k; ly = (m[1]*X+m[4]*Y+m[7]*Z)/k; lz = (m[2]*X+m[5]*Y+m[8]*Z)/k
    best = 1e9; bt = 0.0
    if P[i,0] == 4: return y, 0.0                      # 地面：把腳底切平
    if P[i,0] == 3:                                     # 薄片（耳朵）：封閉多邊形往局部 z 方向長出厚度；e = x0 y0 x1 y1 | 根厚 緣厚 寬 彎x 彎y 波
        a = int(P[i,3]); b = int(P[i,4]); e = E[a]; W = e[6]
        d2 = 1e9; sg = 1.0
        for j in range(a, b):
            g = E[j]; ex,ey = g[2]-g[0],g[3]-g[1]; wx,wy = lx-g[0],ly-g[1]
            t = min(1.0,max(0.0,(wx*ex+wy*ey)/(ex*ex+ey*ey+1e-12))); bx,by = wx-ex*t,wy-ey*t; d2 = min(d2,bx*bx+by*by)
            c1 = ly>=g[1]; c2 = ly<g[3]; c3 = ex*wy>ey*wx
            if (c1 and c2 and c3) or (not c1 and not c2 and not c3): sg = -sg
        d2 = sg*math.sqrt(d2); t = min(1.0,max(0.0,lx/W)); th = e[4]+(e[5]-e[4])*math.sqrt(t)
        zo = e[7]*lx*lx+e[8]*ly*ly+e[9]*t*math.sin(ly*9.0+lx*4.0)
        r = e[5]*0.9; q = (abs(lz-zo)-th+r)*0.86; w = d2+r; mx = max(q,w)
        return (min(mx,0.0)+math.sqrt(max(q,0.0)**2+max(w,0.0)**2)-r)*k, t
    for j in range(int(P[i,3]), int(P[i,4])):
        d,t = _elem(int(P[i,0]), E[j], lx, ly, lz)
        if d < best: best = d; bt = t
    return best*k, bt

@njit(fastmath=True, cache=True)
def _sdf1(P, M, E, x, y, z):
    x = abs(x); d = 1e3
    for i in range(P.shape[0]):
        di,_ = _prim(i,P,M,E,x,y,z); k = P[i,1]; op = P[i,2]
        if op == 0:
            h = max(k-abs(d-di),0.0)/k; d = min(d,di)-h*h*k*0.25
        else:      # 平滑挖除
            h = max(k-abs(d+di),0.0)/k; d = max(d,-di)+h*h*k*0.25
    return d

@njit(parallel=True, fastmath=True, cache=True)
def sdf(P, M, E, pts):
    out = np.empty(len(pts), np.float32)
    for i in prange(len(pts)): out[i] = _sdf1(P,M,E,pts[i,0],pts[i,1],pts[i,2])
    return out
@njit(parallel=True, fastmath=True, cache=True)
def sdf_grad(P, M, E, pts, h):
    d = np.empty(len(pts), np.float32); g = np.empty((len(pts),3), np.float32)
    for i in prange(len(pts)):
        x,y,z = pts[i,0],pts[i,1],pts[i,2]
        d[i] = _sdf1(P,M,E,x,y,z)
        g[i,0] = (_sdf1(P,M,E,x+h,y,z)-_sdf1(P,M,E,x-h,y,z))/(2*h)
        g[i,1] = (_sdf1(P,M,E,x,y+h,z)-_sdf1(P,M,E,x,y-h,z))/(2*h)
        g[i,2] = (_sdf1(P,M,E,x,y,z+h)-_sdf1(P,M,E,x,y,z-h))/(2*h)
    return d, g
@njit(parallel=True, fastmath=True, cache=True)
def prim_dt(P, M, E, pts):
    D = np.empty((len(pts),len(P)), np.float32); T = np.empty((len(pts),len(P)), np.float32)
    for i in prange(len(pts)):
        for j in range(len(P)):
            a,b = _prim(j,P,M,E,abs(pts[i,0]),pts[i,1],pts[i,2]); D[i,j]=a; T[i,j]=b
    return D, T

# ---------------------------------------------------------------- 雜訊
@njit(fastmath=True, cache=True)
def _hash(ix, iy, iz):
    n = (ix*374761393 + iy*668265263 + iz*2147483647) & 0xffffffff
    n = ((n ^ (n >> 13))*1274126177) & 0xffffffff
    return ((n ^ (n >> 16)) & 0xffffff)/16777215.0
@njit(fastmath=True, cache=True)
def _vn(x, y, z):
    ix,iy,iz = math.floor(x),math.floor(y),math.floor(z); fx,fy,fz = x-ix,y-iy,z-iz
    ix,iy,iz = int(ix),int(iy),int(iz)
    ux,uy,uz = fx*fx*(3-2*fx),fy*fy*(3-2*fy),fz*fz*(3-2*fz); r = 0.0
    for a in range(2):
        for b in range(2):
            for c in range(2):
                r += _hash(ix+a,iy+b,iz+c)*(ux if a else 1-ux)*(uy if b else 1-uy)*(uz if c else 1-uz)
    return r
@njit(parallel=True, fastmath=True, cache=True)
def fbm(p, f, octv):
    """0..1 的 fbm；f 可為 3 向頻率"""
    o = np.empty(len(p), np.float32)
    for i in prange(len(p)):
        s=0.0; a=0.5; t=0.0; x,y,z = p[i,0]*f[0]+100,p[i,1]*f[1]+100,p[i,2]*f[2]+100
        for k in range(octv):
            s += a*_vn(x,y,z); t += a; a*=0.5; x=x*2.03+17; y=y*2.01+9; z=z*1.99+31
        o[i]=s/t
    return o
@njit(parallel=True, fastmath=True, cache=True)
def voro(p, f):
    """回傳 F1, F2, 細胞亂數"""
    n=len(p); A=np.empty(n,np.float32); B=np.empty(n,np.float32); C=np.empty(n,np.float32)
    for i in prange(n):
        x,y,z = p[i,0]*f[i]+500,p[i,1]*f[i]+500,p[i,2]*f[i]+500
        ix,iy,iz = int(math.floor(x)),int(math.floor(y)),int(math.floor(z)); d1=9.0; d2=9.0; c=0.0
        for a in range(-1,2):
            for b in range(-1,2):
                for e in range(-1,2):
                    X,Y,Z = ix+a,iy+b,iz+e
                    dx,dy,dz = X+_hash(X,Y,Z)-x,Y+_hash(X+71,Y,Z)-y,Z+_hash(X,Y+53,Z)-z
                    d = dx*dx+dy*dy+dz*dz
                    if d<d1: d2=d1; d1=d; c=_hash(X+7,Y+11,Z+13)
                    elif d<d2: d2=d
        A[i]=math.sqrt(d1); B[i]=math.sqrt(d2); C[i]=c
    return A,B,C
def noise(p, f, o=4):
    f = (f,f,f) if np.isscalar(f) else f
    return fbm(np.ascontiguousarray(p, F), np.array(f, F), o)
def sstep(a, b, x):
    t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
def mix(a, b, t):
    a = np.asarray(a, F); b = np.asarray(b, F); return a+(b-a)*t[:,None]

# ---------------------------------------------------------------- 模型
class Model:
    def __init__(s, name):
        s.name=name; s.P=[]; s.M=[]; s.E=[]; s.tags=[]; s.bones=[]; s.extra=[]; s.warps=[]
    def bone(s, name, parent, pos): s.bones.append((name, parent, [float(v) for v in pos])); return name
    def _add(s, ty, elems, bones, k, op, fr, soft):
        a = len(s.E); s.E += elems; s.P.append([ty,k,op,a,len(s.E)])
        fr = fr or Frame(); s.M.append(list(fr.R.reshape(-1))+list(fr.t)+[fr.k]); s.tags.append((bones, soft))
    def cone(s, a, b, ra, rb, bone, k=.1, op=0, fr=None, bulge=0, flat=1, soft=1.0):
        s._add(0, [[*a,*b,ra,rb,bulge,flat]+[0]*7], bone, k, op, fr, soft)
    def tube(s, pts, bone, k=.1, op=0, fr=None, soft=1.0, n=6, flat=1):
        """pts: (x,y,z,r) 折線，平滑化後的圓管"""
        q = catmull(pts, n); s._add(0, [[*q[i][:3],*q[i+1][:3],q[i][3],q[i+1][3],0,flat]+[0]*7 for i in range(len(q)-1)], bone, k, op, fr, soft)
    def ell(s, c, r, bone, k=.1, op=0, R=None, fr=None, soft=1.0):
        fr = (fr or Frame()).sub(c, R); s._add(1, [list(r)+[0]*14], bone, k, op, fr, soft)
    def loft(s, st, bone, k=.1, op=0, fr=None, n=6, cap=.6, soft=1.0):
        """st: (y,z,wt,wb,hu,hd,expo)；bone 可為名稱或 [(bone,站序)...]"""
        q = catmull(st, n); q[:,2:6]=np.maximum(q[:,2:6],.004); el=[]
        for i in range(len(q)-1):
            a,b = q[i],q[i+1]; el.append([a[0],a[1],b[0],b[1],*a[2:7],*b[2:7],i/n,(i+1)/n,cap])
        s._add(2, el, bone, k, op, fr, soft)
    def plate(s, poly, th0, th1, W, bone, k=.04, fr=None, bend=(0,0,0), soft=1.0):
        q=np.array(poly,float); m=len(q); s._add(3, [[*q[i],*q[(i+1)%m],th0,th1,W,*bend]+[0]*7 for i in range(m)], bone, k, 0, fr, soft)
    def floor(s): s._add(4, [[0]*17], 'root', .03, 1, None, 1)
    def rigid(s, V, Fc, bone, part, mirror=True, uvk=1.0):
        """額外剛性零件（眼、牙、爪）。part 給上色用"""
        V=np.array(V,F); Fc=np.array(Fc,int); s.extra.append((V,Fc,bone,part,uvk,V.mean(0)))
        if mirror:
            W=V*np.array([-1,1,1],F); s.extra.append((W,Fc[:,::-1],bone.replace('.L','.R'),part,uvk,W.mean(0)))
    def pack(s):
        s.p=np.array(s.P,F); s.m=np.array(s.M,F); s.e=np.array(s.E,F); return s.p,s.m,s.e

# ---------------------------------------------------------------- 剛性零件
def g_sphere(c, r, nu=14, nv=9, hemi=None, R=None, squash=(1,1,1)):
    V=[];Fc=[]; v1 = math.pi if hemi is None else hemi
    for j in range(nv+1):
        t=v1*j/nv
        for i in range(nu+1):
            a=2*math.pi*i/nu; V.append([math.sin(t)*math.cos(a),math.sin(t)*math.sin(a),math.cos(t)])
    for j in range(nv):
        for i in range(nu):
            a=j*(nu+1)+i; b=a+nu+1
            if j>0: Fc.append([a,b,a+1])
            if not(j==nv-1 and hemi is None): Fc.append([a+1,b,b+1])
    V=np.array(V)*r*np.array(squash); V = V@R.T if R is not None else V
    return V+np.array(c), Fc
def g_cone(a, b, r, bend=(0,0,0), nu=6, ns=2, flat=(1,1)):
    """從 a 到 b 的彎錐（牙、爪、角）"""
    a=np.array(a,float); b=np.array(b,float); ax=b-a; L=np.linalg.norm(ax); ax/=L
    u=np.cross(ax,[0,0,1] if abs(ax[2])<.9 else [1,0,0]); u/=np.linalg.norm(u); w=np.cross(ax,u); V=[];Fc=[]
    for j in range(ns+1):
        t=j/ns; c=a+(b-a)*t+np.array(bend)*4*t*(1-t); rr=r*(1-t)**.75
        if j==ns: V.append(c); break
        for i in range(nu):
            q=2*math.pi*i/nu; V.append(c+u*math.cos(q)*rr*flat[0]+w*math.sin(q)*rr*flat[1])
    for j in range(ns-1):
        for i in range(nu):
            p,q=j*nu+i,j*nu+(i+1)%nu; Fc += [[p,q,p+nu],[q,q+nu,p+nu]]
    j=ns-1
    for i in range(nu): Fc.append([j*nu+i,j*nu+(i+1)%nu,ns*nu])
    return np.array(V), Fc

# ---------------------------------------------------------------- 建模流程
def build_mesh(mo, res):
    from skimage.measure import marching_cubes
    P,M,E = mo.pack()
    # 粗網格找範圍
    lo,hi = np.array(mo.bounds[0],float),np.array(mo.bounds[1],float)
    B=8; nx=int(math.ceil((hi[0]+res*2)/res/B))*B; ny=int(math.ceil((hi[1]-lo[1])/res/B))*B; nz=int(math.ceil((hi[2]-lo[2])/res/B))*B
    x0=-2*res
    X=x0+np.arange(nx+1)*res; Y=lo[1]+np.arange(ny+1)*res; Z=lo[2]+np.arange(nz+1)*res
    vol=np.empty((nx+1,ny+1,nz+1),F)
    cx,cy,cz=[a[:-1:B]+res*B/2 for a in (X,Y,Z)]
    C=np.stack(np.meshgrid(cx,cy,cz,indexing='ij'),-1).reshape(-1,3).astype(F)
    dc=sdf(P,M,E,C).reshape(len(cx),len(cy),len(cz))
    vol[:]=np.pad(np.repeat(np.repeat(np.repeat(dc,B,0),B,1),B,2),((0,1),)*3,mode='edge')
    act=np.argwhere(np.abs(dc)<res*B*2.2)
    off=np.stack(np.meshgrid(*[np.arange(B+1)]*3,indexing='ij'),-1).reshape(-1,3)
    for ch in np.array_split(act,max(1,len(act)//1500)):
        idx=(ch[:,None,:]*B+off[None]).reshape(-1,3)
        pts=np.stack([X[idx[:,0]],Y[idx[:,1]],Z[idx[:,2]]],-1).astype(F)
        vol[idx[:,0],idx[:,1],idx[:,2]]=sdf(P,M,E,pts)
    # 鏡射：X 以 0 對稱，X[2]=0
    full=np.concatenate([vol[:2:-1],vol[2:]],0); xs=-X[-1]
    V,T,_,_=marching_cubes(full,0.0)
    V=V*res+np.array([xs,Y[0],Z[0]]); T=T[:,::-1]
    # 只留最大連通塊
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    n,l=connected_components(coo_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,1]],np.r_[T[:,1],T[:,2]])),shape=(len(V),)*2),directed=False)
    keep=np.argmax(np.bincount(l)); print("  components",n,"kept",np.mean(l==keep).round(4))
    T=T[l[T[:,0]]==keep]; u,inv=np.unique(T,return_inverse=True); V=V[u]; T=inv.reshape(-1,3)
    g=face_n(V,T); c=V[T].mean(1); _,gr=sdf_grad(P,M,E,c.astype(F),res*.5)
    if (g*gr).sum(1).mean()<0: T=T[:,::-1]
    return V,T
def face_n(V,T): return np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]])
def warp(mo,V):
    """把頭（與其他重點部位）放大，讓減面與 UV 分配更多給它"""
    W=V.astype(float).copy()
    for c,r,k in mo.warps:
        for sx in ((1,-1) if abs(c[0])>1e-6 else (1,)):
            C=np.array(c)*[sx,1,1]; d=np.linalg.norm(V-C,axis=1); w=1-sstep(r*.75,r*1.6,d); W+=(V-C)*(k-1)*w[:,None]
    return W
def simplify(mo,V,T,target):
    import fast_simplification as fs
    W=warp(mo,V); idxV=W.astype(F)
    v2,f2=fs.simplify(idxV,T.astype(np.int32),target_count=target,agg=4)
    from scipy.spatial import cKDTree
    # 反變形：以最近原頂點位移近似，再投影回 SDF 表面
    tr=cKDTree(W); d,i=tr.query(v2,k=4); w=1/(d+1e-9); w/=w.sum(1,keepdims=True); V2=(V[i]*w[...,None]).sum(1)
    P,M,E=mo.p,mo.m,mo.e
    for _ in range(3):
        dd,g=sdf_grad(P,M,E,V2.astype(F),.004); V2=V2-(g*(dd/np.maximum((g*g).sum(1),.05))[:,None])
    return V2,f2.astype(int)
def weights(mo,V):
    names=[b[0] for b in mo.bones]; D,T=prim_dt(mo.p,mo.m,mo.e,V.astype(F)); n=len(V); W=np.zeros((n,len(names)))
    add=[i for i in range(len(mo.P)) if mo.P[i][2]==0]
    dm=D[:,add].min(1)
    s=mo.blend
    for i in add:
        bones,soft=mo.tags[i]; w=np.exp(-np.clip((D[:,i]-dm)/(s*soft),0,40))
        w[w<.02]=0
        L=[(bones,0)] if isinstance(bones,str) else bones
        t=T[:,i]
        for j,(b,tb) in enumerate(L):
            if len(L)==1: q=np.ones(n)
            else:
                q=np.ones(n)
                if j>0: q=np.minimum(q,np.clip((t-L[j-1][1])/(tb-L[j-1][1]),0,1))
                if j<len(L)-1: q=np.minimum(q,np.clip((L[j+1][1]-t)/(L[j+1][1]-tb),0,1))
            if b.endswith('.L'):
                r=names.index(b[:-2]+'.R'); W[:,names.index(b)]+=w*q*(V[:,0]>=0); W[:,r]+=w*q*(V[:,0]<0)
            else: W[:,names.index(b)]+=w*q
    return W
def smooth_w(W,T,it=2):
    from scipy.sparse import coo_matrix
    n=len(W); r=np.r_[T[:,0],T[:,1],T[:,2]]; c=np.r_[T[:,1],T[:,2],T[:,0]]
    A=coo_matrix((np.ones(len(r)),(r,c)),shape=(n,n)).tocsr(); A=A+A.T; A.data[:]=1; d=np.asarray(A.sum(1)).ravel()
    for _ in range(it): W=.5*W+.5*(A@W)/np.maximum(d,1)[:,None]
    return W

@njit(cache=True)
def raster(uv, T, S):
    tid=-np.ones((S,S),np.int32); bc=np.zeros((S,S,2),np.float32); best=np.full((S,S),-1e9,np.float32)
    for t in range(len(T)):
        a,b,c=uv[T[t,0]]*S-.5,uv[T[t,1]]*S-.5,uv[T[t,2]]*S-.5
        den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(den)<1e-12: continue
        x0=max(0,int(min(a[0],b[0],c[0])-1.5)); x1=min(S-1,int(max(a[0],b[0],c[0])+2.5)); y0=max(0,int(min(a[1],b[1],c[1])-1.5)); y1=min(S-1,int(max(a[1],b[1],c[1])+2.5))
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                l0=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/den; l1=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/den; l2=1-l0-l1
                m=min(l0,l1,l2)*math.sqrt(abs(den))      # 約略像素距離
                if m>-1.2 and m>best[y,x]: best[y,x]=m; tid[y,x]=t; bc[y,x,0]=l0; bc[y,x,1]=l1
    return tid,bc

def build(mo, tris, tex, res, quick=False):
    import xatlas
    from PIL import Image
    t0=time.time(); V,T=build_mesh(mo,res); print(f"[{mo.name}] mc {len(T)} tris {time.time()-t0:.0f}s",flush=True)
    V,T=simplify(mo,V,T,tris); a=np.linalg.norm(face_n(V,T),axis=1); T=T[a>1e-10]
    W=smooth_w(weights(mo,V),T,5)
    names=[b[0] for b in mo.bones]
    part=np.zeros(len(V),int); uvV=warp(mo,V)
    parts=['skin']
    for (v,f,bone,p,uvk,c) in mo.extra:
        if p not in parts: parts.append(p)
        T=np.vstack([T,f+len(V)]); V=np.vstack([V,v]); part=np.r_[part,np.full(len(v),parts.index(p))]
        uvV=np.vstack([uvV,(v-c)*uvk+c]); w=np.zeros((len(v),len(names))); w[:,names.index(bone)]=1; W=np.vstack([W,w])
    # 法線：皮膚用 SDF 梯度，零件用面積加權
    _,g=sdf_grad(mo.p,mo.m,mo.e,V.astype(F),.006); N=g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-6)
    fn=face_n(V,T); G=np.zeros_like(V)
    for k in range(3): np.add.at(G,T[:,k],fn)
    G/=np.maximum(np.linalg.norm(G,axis=1,keepdims=True),1e-12); ex=part>0; N[ex]=G[ex]
    bad=(N*G).sum(1)<.2; N[bad]=G[bad]
    if hasattr(mo,'earF'):                                               # 耳朵再厚一點點：減面後前後兩面才不會互相穿出來
        ie=[i for i,n_ in enumerate(names) if n_[:3] in ('ea.','eb.')]; nz=(G*np.c_[np.where(V[:,0]<0,-1.,1.),np.ones((len(V),2))])@mo.earF[0][:,2]; k=sstep(.35,.8,W[:,ie].sum(1))*(part==0)*np.clip(nz/.5,-1,1); dz=mo.earF[0][:,2][None]*(k*.011)[:,None]; dz[:,0]*=np.where(V[:,0]<0,-1.,1.); V=V+dz
    uvN=N.copy()
    if hasattr(mo,'earF'):                                               # 耳朵：前後兩面各自攤平成一張（薄片交給 xatlas 會切成又細又長的碎片）
        R_,t_,k_=mo.earF; ie=[i for i,n_ in enumerate(names) if n_[:3] in ('ea.','eb.')]; we=W[:,ie].sum(1); fw=we[T].mean(1); fc=face_n(V,T); fc/=np.maximum(np.linalg.norm(fc,axis=1,keepdims=True),1e-9)
        sx=np.where(V[T].mean(1)[:,0]<0,-1.,1.); fz=(fc*np.c_[sx,np.ones((len(T),2))])@R_[:,2]; lab=np.where((fw>.45)&(np.abs(fz)>.30)&(part[T[:,0]]==0),1+(sx<0)+2*(fz<0),0)
        for _ in range(3):                                               # 邊緣零星的面併進周圍
            ed=np.sort(np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]],1); fi=np.tile(np.arange(len(T)),3); o_=np.lexsort((ed[:,1],ed[:,0])); a_,b_=o_[:-1],o_[1:]; q_=(ed[a_]==ed[b_]).all(1); nb=np.zeros((len(T),5)); np.add.at(nb,(fi[a_[q_]],lab[fi[b_[q_]]]),1); np.add.at(nb,(fi[b_[q_]],lab[fi[a_[q_]]]),1); mj=nb.argmax(1); ch=(nb.max(1)>=2)&(mj!=lab); lab=np.where(ch,mj,lab)
        cnt=np.zeros((len(V),5),bool)
        for q_ in range(3): cnt[T[:,q_],lab]=True
        lone=cnt.sum(1)==1; T=T.copy(); eV,eU,eN,eS=[],[],[],[]; pushV=[]
        for l in (1,2,3,4):
            f=np.where(lab==l)[0]; u_,inv=np.unique(T[f],return_inverse=True); s_=-1. if l in (2,4) else 1.; L=((V[u_]*[s_,1,1])-t_)@R_/k_; fr=1. if l<3 else -1.
            q=np.c_[(L[:,0]+L[:,2]*.35)*s_*fr,L[:,1]-L[:,2]*.2,np.zeros(len(u_))]*k_*1.25+[0,0,20.*l]; base=len(V)+sum(map(len,eS)); T[f]=base+inv.reshape(-1,3); eU.append(q); eS.append(u_); pushV.append(R_[:,2][None]*[s_,1,1]*fr*.013*lone[u_][:,None]); eN.append(np.tile([[0,0,1.]],(len(u_),1)))
        eS=np.concatenate(eS); uvV=np.vstack([uvV]+eU); uvN=np.vstack([uvN]+eN); V=np.vstack([V,V[eS]+np.vstack(pushV)]); N=np.vstack([N,N[eS]]); W=np.vstack([W,W[eS]]); part=np.r_[part,part[eS]]; print('  ear sheets',[int((lab==l).sum()) for l in (1,2,3,4)],flush=True)
    at=xatlas.Atlas(); at.add_mesh(uvV.astype(F),T.astype(np.uint32),uvN.astype(F))
    co=xatlas.ChartOptions(); co.max_iterations=2; co.normal_deviation_weight=1.2; co.max_cost=4.0
    po=xatlas.PackOptions(); po.resolution=tex; po.padding=4; po.bilinear=True; po.create_image=False
    at.generate(co,po); vm,T2,uv=at[0]; T2=T2.astype(int)
    print(f"  atlas {at.width}x{at.height} charts {at.chart_count} util {at.utilization:.2f} verts {len(vm)} tris {len(T2)} {time.time()-t0:.0f}s",flush=True)
    V,N,W,part=V[vm],N[vm],W[vm],part[vm]
    # ---- 烘焙
    S=tex; tid,bc=raster(uv.astype(np.float64),T2,S); m=tid>=0; ti=tid[m]; b=bc[m]; b=np.c_[b,1-b.sum(1)]
    b=np.clip(b,-.3,1.3); tv=T2[ti]
    pos=(V[tv]*b[...,None]).sum(1); nv=(N[tv]*b[...,None]).sum(1); nv/=np.maximum(np.linalg.norm(nv,axis=1,keepdims=True),1e-6); pt=part[tv[:,0]]
    sk=pt==0; ps=pos[sk].astype(F)
    for _ in range(2):
        d,g=sdf_grad(mo.p,mo.m,mo.e,ps,.004); st=np.clip(d/np.maximum((g*g).sum(1),.1),-.05*mo.size,.05*mo.size); ps=ps-(g*st[:,None]).astype(F)
    d,g=sdf_grad(mo.p,mo.m,mo.e,ps,.003); gn=g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-6)
    # 薄片（耳朵）投影時會跳到另一面：跳掉的那些點改用原本的位置與法線
    jump=((gn*nv[sk]).sum(1)<.45)|(np.linalg.norm(ps-pos[sk],axis=1)>.02*mo.size); gn[jump]=nv[sk][jump]; ps[jump]=pos[sk][jump].astype(F)
    # 耳朵整片都用低模自己的位置與法線（SDF 在薄片中間的梯度不可靠，會拉出條紋）
    ie=[i for i,n_ in enumerate(names) if n_[:3] in ('ea.','eb.')]
    if ie:
        we=(W[tv[sk]][:,:,ie].sum(2)*b[sk]).sum(1); we=sstep(.12,.4,we)[:,None].astype(F); ps=(ps*(1-we)+pos[sk]*we).astype(F); gn=gn*(1-we)+nv[sk]*we; gn/=np.maximum(np.linalg.norm(gn,axis=1,keepdims=True),1e-6)
    # 細節位移 h(p)：切平面差分取得法線擾動
    e=mo.size*2.2/S*1.2
    up=np.where(np.abs(gn[:,1:2])<.9,np.array([[0,1,0]],F),np.array([[1,0,0]],F)); t1=np.cross(up,gn); t1/=np.linalg.norm(t1,axis=1,keepdims=True); t2=np.cross(gn,t1)
    ctx=dict(n=gn)
    h0=mo.detail(ps,gn); h1=mo.detail(ps+(t1*e).astype(F),gn); h2=mo.detail(ps+(t2*e).astype(F),gn)
    hn=gn-t1*np.clip((h1-h0)/e,-1.2,1.2)[:,None]-t2*np.clip((h2-h0)/e,-1.2,1.2)[:,None]; hn/=np.linalg.norm(hn,axis=1,keepdims=True)
    # AO：沿法線取樣
    ao=np.zeros(len(ps)); wt=0
    for q,wq in ((.03,1),(.08,.9),(.18,.8),(.4,.6)):
        q*=mo.size/6; dq=sdf(mo.p,mo.m,mo.e,(ps+gn*q).astype(F)); ao+=wq*np.clip((q-dq)/q,0,1); wt+=wq
    ao=1-np.clip(ao/wt*1.1,0,1)
    hc=mo.tone(ps,gn) if hasattr(mo,'tone') else h0; cavity=np.clip(.5+(hc-np.mean(hc))/(np.std(hc)*4+1e-9),0,1)
    ln=nv.copy(); ln[sk]=hn
    col=np.zeros((len(pos),3),F); rough=np.full(len(pos),.6,F)
    c,r=mo.paint(ps,gn,ao,cavity); col[sk]=c; rough[sk]=r
    for i,nm in enumerate(parts):
        if i==0: continue
        q=pt==i
        if q.any(): col[q],rough[q]=mo.paint_part(nm,pos[q],nv[q])
    # 切線空間（與 three 的 cotangent frame 相同）
    A,B_,C=V[T2[ti,0]],V[T2[ti,1]],V[T2[ti,2]]; q0,q1=B_-A,C-A; s0=uv[T2[ti,1]]-uv[T2[ti,0]]; s1=uv[T2[ti,2]]-uv[T2[ti,0]]
    # 貼圖 flipY=false，shader 直接用原始 uv 求導，這裡同樣不翻轉
    sg=np.sign(s0[:,0]*s1[:,1]-s0[:,1]*s1[:,0])
    p1=np.cross(q1,nv); p0=np.cross(nv,q0)
    Tt=p1*s0[:,:1]+p0*s1[:,:1]; Bt=p1*s0[:,1:]+p0*s1[:,1:]
    det=np.maximum((Tt*Tt).sum(1),(Bt*Bt).sum(1)); sc=1/np.sqrt(np.maximum(det,1e-30)); Tt*=sc[:,None]; Bt*=sc[:,None]
    MM=np.stack([Tt,Bt,nv],-1); dd=np.abs(np.linalg.det(MM)); ok=dd>1e-3
    tn=np.tile(np.array([[0,0,1.]]),(len(ln),1)); tn[ok]=np.linalg.solve(MM[ok],ln[ok][...,None])[...,0]
    tn[:,2]=np.maximum(tn[:,2],.15); tn/=np.linalg.norm(tn,axis=1,keepdims=True)
    from scipy.ndimage import distance_transform_edt
    def fill(img):
        _,ix=distance_transform_edt(~m,return_indices=True); return img[ix[0],ix[1]]
    alb=np.zeros((S,S,3),F); alb[m]=np.clip(col,0,1); nr=np.zeros((S,S,3),F); nr[m]=np.c_[tn[:,0]*.5+.5,tn[:,1]*.5+.5,np.clip(rough,0,1)]
    alb,nr=fill(alb),fill(nr)
    od=ROOT/"art/tex_src/ele"; od.mkdir(parents=True,exist_ok=True)
    Image.fromarray((np.clip(alb,0,1)*255+.5).astype(np.uint8)).save(od/f"{mo.name}_c.webp",quality=86,method=5)
    Image.fromarray((np.clip(nr,0,1)*255+.5).astype(np.uint8)).save(od/f"{mo.name}_n.webp",quality=93,method=5,exact=True)
    # ---- 匯出（之後由 node 工具加 LOD）
    o=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True); wi=np.round(w*255).astype(int); wi[:,0]+=255-wi.sum(1)
    (ROOT/"art/cache").mkdir(parents=True,exist_ok=True)
    head=dict(name=mo.name,verts=len(V),tris=len(T2),bones=[dict(n=b[0],p=b[1],t=[round(x,4) for x in b[2]]) for b in mo.bones],meta=mo.meta)
    np.savez(ROOT/f"art/cache/{mo.name}.npz",V=V.astype(F),N=N.astype(F),uv=uv.astype(F),T=T2.astype(np.uint32),o=o.astype(np.uint8),w=wi.astype(np.uint8))
    raw=V.astype(F).tobytes()+N.astype(F).tobytes()+uv.astype(F).tobytes()+o.astype(np.uint8).tobytes()+wi.astype(np.uint8).tobytes()+T2.astype(np.uint32).tobytes()
    (ROOT/f"art/cache/{mo.name}.raw").write_bytes(raw); (ROOT/f"art/cache/{mo.name}.json").write_text(json.dumps(head))
    print(f"  done {time.time()-t0:.0f}s",flush=True)
