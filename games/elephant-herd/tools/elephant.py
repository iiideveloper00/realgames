"""非洲草原象：成體、少年、新生，共用一套雕塑參數。雕塑單位＝成體公尺（肩高約 2.7），遊戲裡縮放。
  python tools/elephant.py [adult juv calf] [-q]   → art/cache/*.raw、art/tex_src/ele/*.webp（再 node tools/pack.mjs）"""
from sculpt import *
from PIL import Image
NT = 12                                                  # 鼻子節數
B_ = {
 #        頭   鼻長  鼻粗  身長  身深  身寬  腿粗  腿長  耳    牙    眼
 'adult': dict(hs=1.0, tl=1.0, tr=1.0, bl=1.0, bd=1.0, bw=1.0, lw=1.0, ll=1.0, es=1.0, tk=.78, eye=1.0, dome=1.0, tail=1.0, hair=.0),
 'juv':   dict(hs=1.13, tl=.90, tr=.96, bl=.91, bd=.92, bw=.90, lw=1.02, ll=1.03, es=.92, tk=.20, eye=1.28, dome=1.05, tail=.95, hair=.35),
 'calf':  dict(hs=1.36, tl=.60, tr=.92, bl=.80, bd=.86, bw=.88, lw=1.10, ll=1.05, es=.80, tk=0, eye=1.62, dome=1.16, tail=.85, hair=1.0),
}
# ---------------------------------------------------------------- 照片貼圖（皮膚）：亮度當高低、顏色當膚色
@njit(parallel=True, fastmath=True, cache=True)
def _samp(img, u, v):
    h, w, c = img.shape; o = np.empty((len(u), c), np.float32)
    for i in prange(len(u)):
        x = (u[i]-math.floor(u[i]))*w-.5; y = (v[i]-math.floor(v[i]))*h-.5; x0 = int(math.floor(x)); y0 = int(math.floor(y)); fx = x-x0; fy = y-y0
        for k in range(c): o[i,k] = (img[y0%h,x0%w,k]*(1-fx)+img[y0%h,(x0+1)%w,k]*fx)*(1-fy)+(img[(y0+1)%h,x0%w,k]*(1-fx)+img[(y0+1)%h,(x0+1)%w,k]*fx)*fy
    return o
def seamless(a):
    """四邊與平移半格的自己混合，接縫才不會看到線"""
    h, w = a.shape[:2]; b = np.roll(a, (h//2, w//2), (0, 1)); y, x = np.mgrid[0:h, 0:w]; m = np.minimum(np.minimum(x, w-1-x)/w, np.minimum(y, h-1-y)/h); k = sstep(.02, .13, m)[..., None]
    return a*k+b*(1-k)
def photo(n, size=640):
    from scipy.ndimage import gaussian_filter
    im = np.asarray(Image.open(ROOT/f"art/img/{n}.png").convert('RGB').resize((size, size), Image.LANCZOS), F)/255; im = seamless(im); L = im.mean(-1)
    lo = gaussian_filter(L, size/14, mode='wrap'); h = L-lo; h /= np.abs(h).std()*2.6 if False else (h.std()*2.4); h = np.clip(h, -1.3, 1.0)
    flat = im/np.maximum(np.stack([gaussian_filter(im[..., k], size/8, mode='wrap') for k in range(3)], -1), .05)
    return np.concatenate([flat, h[..., None]], -1).astype(F).copy(order='C')
PH = {}
def P_(n):
    if n not in PH: PH[n] = photo(n)
    return PH[n]
def tri(n, p, g, s):
    """三向投影：回傳 色×3＋高低。s＝一張圖幾公尺"""
    im = P_(n); w = np.abs(g)**4; w /= w.sum(1, keepdims=True); p = p.astype(np.float64)/s
    return _samp(im, p[:,2], -p[:,1])*w[:,:1] + _samp(im, p[:,0]+.37, p[:,2]+.21)*w[:,1:2] + _samp(im, p[:,0]+.71, -p[:,1]+.13)*w[:,2:]

def arc(P, n):
    q = catmull(P, 24); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q[:, :2], axis=0), axis=1))]; t = np.linspace(0, d[-1], n)
    return np.stack([np.interp(t, d, q[:, k]) for k in range(q.shape[1])], 1), d[-1]

def elephant(name):
    b = B_[name]; mo = Model(name); B = mo.bone; calf, juv, adult = (name == n for n in ('calf', 'juv', 'adult'))
    bl, bd, bw, lw, ll, hs = (b[k] for k in ('bl', 'bd', 'bw', 'lw', 'll', 'hs'))
    HY = 1.95*ll+.0                                   # 肩髖高度
    Y = lambda y: y-1.95+HY
    Z = lambda z: z*bl
    # ---- 骨架：身體
    B('root', None, (0, HY, 0)); B('pelvis', 'root', (0, Y(1.98), Z(-.80))); B('spine', 'root', (0, Y(1.98), Z(-.05))); B('chest', 'spine', (0, Y(1.98), Z(.62)))
    hz, hy = Z(1.22)+.02, Y(2.26)+(.07 if calf else .03 if juv else 0)
    B('neck', 'chest', (0, Y(2.12), Z(.95))); B('head', 'neck', (0, hy, hz))
    st = [(1.93,-1.47,.10,.14,.18,.30,2.1),(1.93,-1.34,.27,.33,.44,.50,2.2),(1.93,-1.02,.40,.49,.62,.72,2.3),(1.88,-.55,.43,.60,.675,.755,2.2),(1.87,-.08,.42,.65,.69,.745,2.15),
          (1.88,.38,.40,.61,.715,.72,2.15),(1.90,.74,.36,.53,.735,.74,2.2),(2.00,1.02,.29,.40,.60,.66,2.1),(2.13,1.28,.25,.30,.46,.50,2.0),(2.22,1.46,.20,.24,.36,.36,2.0)]
    bdn = lambda hd: hd*bd
    st = [(Y(s[0]), Z(s[1]), s[2]*bw, s[3]*bw, s[4]*(bd*.35+.65), bdn(s[5]), s[6]) for s in st]
    mo.loft(st, [('pelvis', 1.6), ('spine', 4.0), ('chest', 6.0), ('neck', 7.6), ('head', 9)], k=.1, soft=1.7)
    mo.ell((0, Y(2.50), Z(.70)), (.19*bw, .15, .34*bl), 'chest', k=.30, soft=1.5)                    # 肩峰
    mo.ell((0, Y(2.44), Z(-.82)), (.21*bw, .13, .30*bl), 'pelvis', k=.32, soft=1.5)                  # 臀峰
    mo.ell((.27*bw, Y(2.24), Z(-.92)), (.17*bw, .22, .24*bl), 'pelvis', k=.22, soft=1.5)            # 髖骨
    mo.ell((.33*bw, Y(1.98), Z(.70)), (.20*bw, .46, .27*bl), 'chest', k=.24, soft=1.6)              # 肩胛
    mo.ell((0, Y(1.50), Z(.98)), (.24*bw, .30, .24*bl), 'chest', k=.22, soft=1.5)                    # 胸前垂皮
    # ---- 腿：柱子一樣直，關節只微微彎
    fx, hx = .335*bw+.02, .30*bw+.02
    F0, F1, F2, F3 = [np.array(q) for q in ((fx*.92, Y(1.86), Z(.72)), (fx+.02, 1.17*ll, Z(.72)-.10), (fx+.005, .56*ll, Z(.72)+.015), (fx, .10, Z(.72)+.03))]
    H0, H1, H2, H3 = [np.array(q) for q in ((hx*.95, Y(1.90), Z(-.86)), (hx+.045, 1.05*ll, Z(-.86)+.12), (hx+.025, .43*ll, Z(-.86)-.13), (hx+.02, .10, Z(-.86)-.10))]
    for sd, mx in (('.L', 1), ('.R', -1)):
        q = np.array([mx, 1, 1])
        for a, pa, p in (('fa', 'chest', F0), ('fb', 'fa', F1), ('fc', 'fb', F2), ('ha', 'pelvis', H0), ('hb', 'ha', H1), ('hc', 'hb', H2)): B(a+sd, pa if pa in ('chest', 'pelvis') else pa+sd, p*q)
    c = mo.cone
    c(F0, F1, .275*lw, .195*lw, 'fa.L', k=.22, flat=.80, soft=1.5); mo.ell(F1+[0, .02, -.05], (.155*lw, .19, .185*lw), 'fa.L', k=.14, soft=1.3)
    c(F1, F2, .182*lw, .152*lw, 'fb.L', k=.12, bulge=.012, flat=.93); mo.ell(F2+[0, .015, .035], (.158*lw, .15, .155*lw), 'fb.L', k=.10)
    c(F2, F3+[0, .06, 0], .146*lw, .170*lw, 'fc.L', k=.08); c(F3+[0, .10, .015], F3+[0, -.03, .03], .176*lw, .212*lw, 'fc.L', k=.06)
    c(H0, H1, .38*lw, .225*lw, 'ha.L', k=.26, flat=.70, soft=1.6); mo.ell(H0*.55+H1*.45+np.array([.02, 0, -.13]), (.19*lw, .42, .25*lw), 'ha.L', k=.22, soft=1.5)
    mo.ell(H1+[0, 0, .03], (.172*lw, .19, .195*lw), 'ha.L', k=.14, soft=1.2)
    c(H1, H2, .195*lw, .142*lw, 'hb.L', k=.13, flat=.92); mo.ell(H2+[0, .02, -.045], (.135*lw, .15, .135*lw), 'hb.L', k=.09)
    c(H2, H3+[0, .06, 0], .138*lw, .156*lw, 'hc.L', k=.08); c(H3+[0, .10, .015], H3+[0, -.03, .05], .160*lw, .186*lw, 'hc.L', k=.06)
    if not calf: mo.ell((.10, Y(1.33), Z(.62)), (.11, .13, .15), 'chest', k=.10, soft=1.4)            # 前腿間的乳房
    for ft, r, ang, bn in ((F3, .212*lw, (-52, -18, 16, 50), 'fc.L'), (H3+[0, 0, .02], .186*lw, (-44, 0, 42), 'hc.L')):
        for a in ang:
            d = np.array([math.sin(math.radians(a)), 0, math.cos(math.radians(a))]); w = (.062 if abs(a) < 30 else .052)*lw
            V, Fc = g_sphere((0, 0, 0), 1, 10, 6, hemi=math.pi*.5, squash=(w, .062, .030)); R = rot(-13, a); V = (R@V.T).T+ft+d*(r*1.005+.004)+[0, -.030, 0]; mo.rigid(V, Fc, bn, 'nail', uvk=1.4)
    mo.floor()
    # ---- 尾巴
    tz = Z(-1.44); ta = [(Y(2.13), tz+.10, .085), (Y(1.96), tz-.10, .062), (Y(1.62), tz-.17, .044), (Y(1.26), tz-.16, .033), (Y(1.96)-.92*b['tail'], tz-.13, .026)]
    for i, q in enumerate(ta[:4]): B(f'tail{i+1}', 'pelvis' if i == 0 else f'tail{i}', (0, q[0], q[1]))
    q = catmull(ta, 3); mo.loft([(y, z, r, r, r, r, 2) for y, z, r in q], [('tail1', 1), ('tail2', 4.5), ('tail3', 7.5), ('tail4', 10.5)], k=.05, n=1, cap=.9)
    r_ = np.random.RandomState(5)
    for i in range(16 if not calf else 10):
        a = r_.uniform(0, 6.28); s = r_.uniform(0, .20); p0 = np.array([math.cos(a)*.012, ta[4][0]+s*.8, ta[4][1]+math.sin(a)*.012]); L = r_.uniform(.20, .36)
        V, Fc = g_cone(p0, p0+[math.cos(a)*.07, -L, math.sin(a)*.09-.02], .0085, bend=(math.cos(a)*.015, 0, math.sin(a)*.015), nu=3, ns=2); mo.rigid(V, Fc, 'tail4', 'hair', mirror=False, uvk=.5)
    # ---- 頭（局部座標：原點在頭關節，成體公尺）
    H = Frame((0, hy, hz), rot(0), hs); dm = b['dome']
    mo.ell((0, .20*dm, .14), (.300, .335*dm, .335), 'head', k=.16, fr=H, soft=1.3)                   # 顱頂
    mo.ell((.125, .335*dm, .16), (.150, .150*dm, .20), 'head', k=.14, fr=H)                         # 兩側頂瓣
    c((0, .16, .28), (0, -.18, .60), .300, .222, 'head', k=.14, fr=H)                                # 前額到鼻根
    mo.ell((.215, -.10, .30), (.125, .165, .200), 'head', k=.12, fr=H)                               # 顴弓
    mo.ell((.190, -.26, .20), (.135, .180, .200), 'head', k=.13, fr=H)                               # 咬肌
    mo.ell((.355, .165, .330), (.072, .125, .105), 'head', k=.16, op=1, fr=H)                        # 太陽穴凹陷
    c((.135, -.13, .56), (.178, -.385, .700), .112, .080 if not calf else .066, 'head', k=.09, fr=H)  # 牙根
    # 下顎與尖尖的下唇
    J = np.array([0, -.20, .16]); B('jaw', 'head', H(J))
    mo.loft([(-.26, .06, .15, .15, .13, .15, 2.1), (-.30, .24, .150, .135, .13, .14, 2.1), (-.375, .40, .105, .092, .09, .095, 2), (-.455, .52, .066, .056, .055, .06, 2), (-.505, .585, .036, .030, .03, .034, 2)], 'jaw', k=.06, fr=H, soft=.8)
    mo.ell((0, -.30, .02), (.17, .20, .22), 'neck', k=.16, fr=H, soft=1.6)                           # 喉
    # 鼻子：從臉一路長出去，微微前彎垂下，離胸口與下唇有距離
    tl = b['tl']; T0 = np.array([-.10, .50])
    raw = [(-.10, .50, .238, .225), (-.24, .675, .198, .182), (-.46, .815, .165, .150), (-.76, .905, .138, .125), (-1.08, .955, .116, .105), (-1.40, .995, .097, .088), (-1.70, 1.055, .081, .074), (-1.93, 1.150, .068, .062)]
    raw = [(T0[0]+(y-T0[0])*(tl if i > 1 else tl*.4+.6), T0[1]+(z-T0[1])*(tl*.7+.3), w*(1-(1-b['tr'])*(i/7)), h*(1-(1-b['tr'])*(i/7))) for i, (y, z, w, h) in enumerate(raw)]
    TP, TL = arc(raw, NT+1)
    for i in range(NT): B(f'tr{i+1}', 'head' if i == 0 else f'tr{i}', H((0, TP[i, 0], TP[i, 1])))
    itk = len(mo.P)
    mo.loft([(y, z, w, w*.96, h, h*.97, 2.15) for y, z, w, h in TP], [('head', -.4)]+[(f'tr{i+1}', i+.65) for i in range(NT)], k=.10, fr=H, n=3, cap=.35)
    # 鼻端：上下兩指、兩個鼻孔
    e0, e1 = TP[-1], TP[-2]; d = np.array([0, e0[0]-e1[0], e0[1]-e1[1]]); d /= np.linalg.norm(d); fr = np.array([0, d[2], -d[1]]); tip = np.array([0, e0[0], e0[1]]); R9 = e0[2]
    c(tip+fr*R9*.62-d*R9*.3, tip+fr*R9*.55+d*R9*1.05, R9*.42, R9*.24, f'tr{NT}', k=.03, fr=H); c(tip-fr*R9*.60-d*R9*.3, tip-fr*R9*.62+d*R9*.62, R9*.42, R9*.27, f'tr{NT}', k=.03, fr=H)
    ino = len(mo.P)
    mo.cone((R9*.36, *(tip+d*R9*.45)[1:]), (R9*.36, *(tip-d*R9*.95)[1:]), R9*.30, R9*.17, f'tr{NT}', k=.012, op=1, fr=H)
    TPw = np.array([H((0, q[0], q[1])) for q in TP])
    # ---- 耳朵：非洲象的大扇子，根部朝後外張開
    es = b['es']; pol = [(-.05, .27), (.06, .46), (.26, .62), (.52, .665), (.77, .58), (.96, .37), (1.04, .09), (.985, -.17), (.865, -.36), (.80, -.55), (.68, -.80), (.50, -1.02), (.345, -1.10), (.245, -.96), (.17, -.70), (.08, -.44), (-.03, -.22), (-.06, .04)]
    q = np.array(pol)*[es, es*(1.0 if not calf else .94)]; m = len(q); cl = []
    for i in range(m):
        A_, B1, C_, D_ = q[i-1], q[i], q[(i+1) % m], q[(i+2) % m]
        for t in (0, .5): cl.append(.5*((2*B1)+(-A_+C_)*t+(2*A_-5*B1+4*C_-D_)*t*t+(-A_+3*B1-3*C_+D_)*t**3))
    ea = math.radians(49 if adult else 52 if juv else 56); X_ = np.array([math.sin(ea), 0, -math.cos(ea)]); Yv = np.array([.10, .99, .06]); Zv = np.cross(X_, Yv); Zv /= np.linalg.norm(Zv); Yv = np.cross(Zv, X_)
    EF = H.sub((.262, .02, .150), np.stack([X_, Yv, Zv], 1), 1.0)
    iea = len(mo.P); mo.plate(cl, .030, .0145, .9*es, [('ea.L', .05), ('eb.L', .55)], k=.055, fr=EF, bend=(-.16, .10, .024), soft=.55)
    for sd, mx in (('.L', 1), ('.R', -1)): B('ea'+sd, 'head', EF((0, 0, 0))*[mx, 1, 1]); B('eb'+sd, 'ea'+sd, EF((.42*es, 0, 0))*[mx, 1, 1])
    # ---- 眼睛：在鼻根兩側，小而深，外圈有皺褶
    er = .036*b['eye']/hs*1.0; er = max(er, .030); R = rot(4, 68); ec = np.array([.268, -.015, .485]);
    mo._eyepos = None
    mo.ell(ec, (er*1.75, er*1.45, er*1.75), 'head', k=.09, fr=H)
    mo.ell(ec+R@np.array([0, 0, er*1.5]), (er*1.10, er*.86, er*1.3), 'head', k=er*.7, op=1, fr=H, R=R)
    for rr, wd, z0 in ((1.10, .23, 1.28), (1.66, .13, 1.02)):
        ring = []
        for i in range(13):
            a = 2*math.pi*i/12; p = R@np.array([math.cos(a)*er*rr*1.08, math.sin(a)*er*rr*.84, er*z0]); ring.append((*(ec+p), er*(wd*1.35 if math.sin(a) > .2 else wd)))
        mo.tube(ring, 'head', k=er*.5, fr=H, n=2)
    EC = H(ec+R@np.array([0, 0, er*.55])); er_ = er*hs*1.0; ER = R
    for n in ('eye', 'lid'):
        for sd, mx in (('.L', 1), ('.R', -1)): B(n+sd, 'head', EC*[mx, 1, 1])
    V, Fc = g_sphere(EC, er_, 16, 10, hemi=math.pi*.55, R=ER); mo.rigid(V, Fc, 'eye.L', 'eye', uvk=5)
    V, Fc = g_sphere(EC, er_*1.05, 12, 5, hemi=math.pi*.5, R=R@rot(-104)); mo.rigid(V, Fc, 'lid.L', 'lid', uvk=1.5)
    for i in range(9):                                                                               # 長睫毛
        a = math.radians(28+i*15.5); p0 = EC+ER@np.array([math.cos(a)*er_*1.0, math.sin(a)*er_*.80, er_*.62]); p1 = p0+ER@np.array([math.cos(a)*er_*.75, -er_*.10+math.sin(a)*er_*.25, er_*1.15])
        V, Fc = g_cone(p0, p1, er_*.045, bend=(0, er_*.12, 0), nu=3, ns=2); mo.rigid(V, Fc, 'head', 'hair', uvk=.5)
    mo.eye = dict(R=ER, c=EC, r=er_)
    # ---- 牙
    if b['tk']:
        L = b['tk']; q = catmull([(.180, -.36, .690), (.216, -.36-.34*L, .690+.15*L), (.248, -.36-.64*L, .690+.36*L), (.250, -.36-.82*L, .690+.64*L), (.220, -.36-.86*L, .690+.92*L)], 5); n = len(q); V = []; Fc = []; nu = 10
        for j, p in enumerate(q):
            t = j/(n-1); d1 = q[min(j+1, n-1)]-q[max(j-1, 0)]; d1 /= np.linalg.norm(d1); u = np.cross(d1, [1, 0, 0]); u /= np.linalg.norm(u); w = np.cross(d1, u); r = .046*(.55+.45*min(1, L/.6))*(1-t**2.6)**.6+.002
            for i in range(nu): a = 2*math.pi*i/nu; V.append(H(p+u*math.cos(a)*r+w*math.sin(a)*r))
        for j in range(n-1):
            for i in range(nu): a, bb = j*nu+i, j*nu+(i+1) % nu; Fc += [[a, a+nu, bb], [bb, a+nu, bb+nu]]
        mo.rigid(V, Fc, 'head', 'tusk', uvk=1.2)
    # ---- 稀疏的胎毛
    if b['hair']:
        ps = []; r_ = np.random.RandomState(9)
        for i in range(int(90*b['hair'])):
            a = r_.uniform(-1.3, 1.3); t = r_.uniform(-.25, 1.15); ps.append((math.sin(a)*.27, .22*dm+math.cos(a)*.34*dm*(1-.35*max(0, t-.4)), .02+t*.36))
        mo._hair = [H(p) for p in ps]
    # ---- 其他設定
    top = max(Y(2.80), float(H((0, .72*dm, 0))[1]))+.06; xm = float(EF((1.0*es, 0, 0))[0])+.12; zmx = float(max(TPw[:, 2].max(), H((0, 0, .69+1.05*b['tk']))[2]))+.16
    mo.bounds = ((-xm, -.03, tz-.34), (xm, top, zmx)); mo.size = 6; mo.blend = .052
    mo.warps = [(tuple(H((0, 0, .42))), .62*hs, 1.55 if adult else 1.7), (tuple(EC), .22*hs, 1.6)]
    n_ = ER@np.array([0, 0, 1.]); lid = ER@np.array([1., 0, 0])
    mo.meta = dict(hip=float(HY), shoulder=float(Y(2.70)), lidAxis=[round(float(v), 4) for v in lid], eyeR=er_, eye=[round(float(v), 4) for v in EC], trunkLen=float(TL*hs), tip=[round(float(v), 4) for v in H(tip+d*R9)], mouth=[round(float(v), 4) for v in H((0, -.36, .52))], earOut=round(math.degrees(ea)), len=float(zmx-tz), footF=round(float(.21*lw), 3), footH=round(float(.186*lw), 3))
    # ---------------------------------------------------------------- 皮膚細節
    itr = [itk]; mo.earF = (EF.R, EF.t, EF.k)
    def earuv(p):
        q = p*np.where(p[:, :1] < 0, -1, 1)*np.array([1, 1, 1]) if False else np.c_[np.abs(p[:, 0]), p[:, 1:]]; L = (q-EF.t)@EF.R/EF.k; return L
    def ears(p):
        L = earuv(p); im = P_('skin_ear'); return _samp(im, (L[:, 0]/(.62*kS)).astype(np.float64), (-L[:, 1]/(.62*kS)).astype(np.float64))
    def veins(p):
        L = earuv(p); a = np.arctan2(L[:, 1], L[:, 0]+.12); rr = np.hypot(L[:, 0]+.12, L[:, 1]); w = noise(np.c_[a*3, rr*2.2, a*0], 1., 3)-.5; return np.maximum(0, 1-np.abs(np.sin(a*7+w*5+rr*1.3))*5)*sstep(.15, .3, rr)*(1-sstep(.75, 1.05, rr))
    def efl(g): return sstep(.35, .7, np.maximum(np.abs(g@EF.R[:, 2]), np.abs((g*np.array([-1, 1, 1]))@EF.R[:, 2])))
    def reg(p):
        D, T = prim_dt(mo.p[[itk, iea]], mo.m[[itk, iea]], mo.e, p.astype(F)); trk = 1-sstep(.0, .055, D[:, 0]); trk *= sstep(.2, 1.4, T[:, 0]); ear = 1-sstep(.004, .03, D[:, 1]); ear *= sstep(.03, .16, T[:, 1]); return trk, T[:, 0], ear, T[:, 1]
    kS = 1.0 if adult else (1.05 if juv else 1.30)                                                     # 幼象皺紋相對粗
    def height(p, g, tone=False):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; trk, ts, ear, te = reg(p); ear = ear*efl(g)
        s1 = tri('skin_body', p, g, .62*kS)[:, 3]; s2 = tri('skin_body', p[:, [2, 0, 1]], g[:, [2, 0, 1]], 1.7*kS)[:, 3]
        # 鼻子：環紋（沿長度走）＋照片
        arcl = ts*TL*hs/NT; an = np.arctan2(x, z-np.interp(ts, np.arange(NT+1), TPw[:, 2])); im = P_('skin_trunk'); s3 = _samp(im, (an*.17/.42).astype(np.float64), (arcl/(.44*kS)).astype(np.float64))[:, 3]
        w0 = noise(p, 3.2, 3)*.9; ringf = arcl*(17.5/kS)+w0*2+.25*np.sin(an*3); rg = np.abs(np.sin(ringf*math.pi/1.0)); rings = -(1-rg)**3
        e3 = ears(p)[:, 3]; vn = veins(p)
        body = s1*.0040+s2*.0075
        # 大皺褶：垂在臀、脇、頸的豎褶；膝與腕的橫褶；肩前斜褶
        fold = lambda f, o: (1-np.abs(noise(p, f, o)*2-1))**5
        vert = fold((3.2, .85, 4.6), 3); hori = fold((1.4, 6.5, 1.4), 3)
        leg = (1-sstep(1.15*ll, 1.55*ll, y)); kn = np.exp(-((y-F2[1])/.17)**2)*(z > 0)+np.exp(-((y-H1[1])/.22)**2)*(z < 0)*1.1+np.exp(-((y-.25)/.10)**2)*.9+np.exp(-((y-H2[1])/.13)**2)*(z < 0)
        rump = np.exp(-((z-Z(-1.05))/.42)**2)*sstep(.75, 1.3, y); flank = np.exp(-((z-Z(-.42))/.25)**2)*sstep(.9, 1.2, y)*(1-sstep(2.1, 2.5, y)); neck = np.exp(-((z-Z(1.06))/.20)**2)*sstep(.9, 1.2, y)
        big = (.08 if tone else 1)*vert*(rump*.016+flank*.013+neck*.018)*(1-leg)+(.10 if tone else 1)*hori*(kn*leg*.016+leg*.005)
        dE = np.linalg.norm(np.c_[x, y, z]-EC, axis=1)/hs; eyeW = np.exp(-((dE-.075)/.045)**2); body = body*(1-ear*.75)+eyeW*np.sin(dE*150+noise(p, 9, 2)*5)*.0022
        out = (body+big)*(1-trk)*(1-ear)+trk*(rings*.0085*(1-.35*ts/NT)+s3*.0052+s1*.0015)+ear*(e3*.0034+vn*(0 if tone else .0045)+noise(p, (2.2, 5, 2.2), 3)*(0 if tone else .02))
        out *= 1-.65*(1-sstep(.02, .10, y)); return out
    mo.detail = height; mo.tone = lambda p, g: height(p, g, True)
    def paint(p, g, ao, cav):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; trk, ts, ear, te = reg(p); ear = ear*efl(g)
        s = tri('skin_body', p, g, .62*kS); e3 = ears(p); n1, n2, n3 = noise(p, .9, 4), noise(p, 2.7, 4), noise(p, 11, 3)
        base = np.array((.318, .294, .270) if adult else (.330, .300, .272) if juv else (.345, .303, .268), F)
        k = (s[:, :3].mean(1)-1)*.55; k = k*(1-ear)+(e3[:, :3].mean(1)-1)*.45*ear
        c = base[None]*(1+k)[:, None]*(.80+.42*n1)[:, None]*(.88+.24*n2)[:, None]
        # 紅土：背上、頭頂厚一層塵；腿下段沾泥
        dust = np.clip(sstep(.05, .9, g[:, 1])*.75+sstep(1.7, 2.6, y)*.30, 0, 1)*sstep(.28, .66, n2*.6+n3*.4); c = mix(c, (.455, .365, .275), dust*.42)
        mud = (1-sstep(.10, .62+.35*n1, y))*sstep(.25, .7, n2+.15); c = mix(c, (.34, .255, .180), mud*.42); c = mix(c, (.235, .195, .165), (1-sstep(.0, .10, y))*.5)
        # 耳緣、鼻根、額頭的粉色斑（年紀越大越多）
        pk = (.75 if adult else .35 if juv else .25); rim = ear*sstep(.62, 1.0, te); spot = sstep(.60, .74, noise(p, 17, 3)); c = mix(c, (.56, .37, .315), np.clip(rim*.55+trk*(1-sstep(0, 5, ts))*.55+trk*sstep(NT-1.2, NT, ts)*.5, 0, 1)*spot*pk)
        inner = ear*sstep(.2, .75, g[:, 2]*.2-(g@Zv if False else 0)+.5); c = c*(1-.10*ear)[:, None]
        # 鬢腺：眼耳之間一道深色濕痕
        tg = np.exp(-(((p-H((0, 0, 0)))[:, 2]/hs-.300)/.018)**2)*np.exp(-(((p-H((0, 0, 0)))[:, 1]/hs+.06)/.09)**2)*sstep(.22, .27, x/hs); c = mix(c, (.105, .085, .07), np.clip(tg, 0, 1)*(.55 if adult else .1))
        dE = np.linalg.norm(np.c_[x, y, z]-EC, axis=1)/er_; c = mix(c, (.105, .082, .070), (1-sstep(1.15, 2.3, dE))*.8)
        nos, _ = prim_dt(mo.p[[ino]], mo.m[[ino]], mo.e, p.astype(F)); c = mix(c, (.16, .09, .08), 1-sstep(0, .010, nos[:, 0]))
        lip = np.exp(-(((p-H((0, 0, 0)))[:, 1]/hs+.36)/.10)**2)*sstep(.42, .50, (p-H((0, 0, 0)))[:, 2]/hs)*(1-trk); c = mix(c, (.50, .33, .29), np.clip(lip, 0, 1)*.35)
        c = c*(.72+.52*cav**1.1)[:, None]*(.50+.50*ao)[:, None]
        r = .80-.10*(cav-.5)+(n3-.5)*.12+dust*.10-ear*.06
        return c, r
    mo.paint = paint
    def part(nm, p, n):
        m = len(p); q = np.c_[np.abs(p[:, 0]), p[:, 1:]]
        if nm == 'eye':
            L = (q-EC)@ER/er_; rr = np.hypot(L[:, 0], L[:, 1]); a = np.arctan2(L[:, 1], L[:, 0]); f = noise(np.c_[np.cos(a)*8, np.sin(a)*8, rr*1.5], 1., 3)
            col = np.array((.125, .088, .056))[None]*(.5+1.0*f)[:, None]; col = mix(col, (.30, .20, .10), np.exp(-((rr-.42)/.10)**2)*.40); col = mix(col, (.006, .005, .005), 1-sstep(.30, .38, rr)); col = mix(col, (.02, .015, .013), sstep(.60, .70, rr)*(1-sstep(.74, .80, rr))); col = mix(col, (.10, .080, .070), sstep(.78, .90, rr)); return col, np.full(m, .05, F)
        if nm == 'tusk':
            L = (q-H((0, 0, 0)))/hs; k = noise(p, (22, 22, 5), 4); t = sstep(-.36, -.44, L[:, 1])*0+sstep(.70, .95, L[:, 2]); return mix(mix((.46, .36, .24), (.80, .72, .57), sstep(.69, .80, L[:, 2])), (.70, .60, .45), k*.6), .30+.15*k
        if nm == 'nail': k = noise(p, 22, 3); return mix((.30, .25, .20), (.56, .49, .40), k*.7+.2*sstep(.04, .12, p[:, 1])), np.full(m, .50, F)
        if nm == 'lid': k = tri('skin_body', p, n, .30)[:, 3]; return np.array((.215, .180, .152), F)[None]*(1+.5*k)[:, None], np.full(m, .62, F)
        return np.tile(np.array([[.035, .028, .024]], F), (m, 1)), np.full(m, .55, F)
    mo.paint_part = part
    if b['hair']:                                                                                     # 頭頂與背上稀疏的硬毛
        P, M, E = mo.pack(); pts = np.array(mo._hair, F); pts = np.r_[pts, np.c_[np.random.RandomState(3).uniform(-.2, .2, int(60*b['hair'])), np.full(int(60*b['hair']), Y(2.6)), np.random.RandomState(4).uniform(Z(-1.0), Z(.7), int(60*b['hair']))].astype(F)]
        for _ in range(6): dd, g = sdf_grad(P, M, E, pts, .004); pts = pts-(g*(dd/np.maximum((g*g).sum(1), .2))[:, None]).astype(F)
        dd, g = sdf_grad(P, M, E, pts, .006); g /= np.linalg.norm(g, axis=1, keepdims=True); r_ = np.random.RandomState(8)
        for p0, n0 in zip(pts, g):
            hd = p0[2] > hz-.15*hs; L = r_.uniform(.05, .10)*(1 if hd else .7); d0 = n0*.8+r_.normal(0, .25, 3)+[0, 0, .15 if hd else -.5]
            V, Fc = g_cone(p0-n0*.004, p0+d0/np.linalg.norm(d0)*L, .0022, bend=(0, .004, 0), nu=3, ns=1); mo.rigid(V, Fc, 'head' if hd else 'chest' if p0[2] > Z(.3) else 'spine' if p0[2] > Z(-.45) else 'pelvis', 'hair', mirror=False, uvk=.35)
    return mo

if __name__ == '__main__':
    quick = '-q' in sys.argv
    for n in [a for a in sys.argv[1:] if a in B_] or B_:
        t = dict(adult=(15000, 2048), juv=(12500, 1536), calf=(14500, 2048))[n]
        build(elephant(n), t[0], 1024 if quick else t[1], .026 if quick else .0150)
