"""獅子（母）、斑馬、黑斑羚：同一套四足雕塑參數，實際公尺。 python tools/beasts.py [lion zebra impala] [-q]"""
from sculpt import *
A = np.array
S_ = {
 'lion': dict(size=2.2, body=[(.74,-.70,.05,.07,.07,.10,2),(.76,-.58,.115,.135,.13,.16,2.2),(.77,-.32,.125,.145,.135,.17,2.1),(.75,.0,.130,.155,.15,.205,2.1),(.74,.32,.140,.160,.175,.235,2.1),(.77,.56,.115,.135,.165,.205,2),(.84,.74,.095,.105,.13,.14,2)],
   F=[(.115,.72,.47),(.135,.47,.40),(.125,.24,.46),(.125,.055,.475)], Fr=[.105,.062,.046,.050], Hh=[(.105,.72,-.50),(.135,.46,-.39),(.125,.27,-.60),(.125,.05,-.55)], Hr=[.135,.070,.042,.046], paw=(.062,.045,.095),
   neck=[(.83,.62,.150),(.95,.86,.125)], head=(.99,.95), tail=[(.80,-.70,.030),(.62,-.86,.024),(.38,-.92,.020),(.22,-.99,.018)]),
 'zebra': dict(size=2.7, body=[(1.04,-.84,.06,.08,.10,.12,2),(1.05,-.70,.165,.17,.20,.23,2.2),(1.04,-.42,.225,.235,.225,.27,2.2),(1.00,-.05,.240,.275,.235,.325,2.1),(1.00,.32,.215,.250,.255,.305,2.1),(1.05,.56,.150,.180,.250,.270,2),(1.16,.72,.095,.110,.20,.21,2)],
   F=[(.135,1.00,.52),(.150,.72,.42),(.130,.42,.47),(.125,.085,.485)], Fr=[.130,.066,.040,.036], Hh=[(.140,1.02,-.58),(.165,.74,-.47),(.140,.46,-.72),(.135,.085,-.67)], Hr=[.185,.080,.043,.036], paw=(.046,.050,.055),
   neck=[(1.10,.56,.215),(1.28,.76,.155),(1.45,.93,.110)], head=(1.52,.98), tail=[(1.14,-.86,.030),(.98,-.95,.022),(.78,-.96,.018),(.62,-.95,.020)]),
 'impala': dict(size=1.9, body=[(.72,-.50,.04,.05,.06,.08,2),(.72,-.42,.085,.09,.12,.14,2.1),(.70,-.20,.115,.120,.130,.165,2.1),(.68,.02,.120,.140,.140,.190,2.1),(.69,.24,.105,.125,.150,.180,2.1),(.73,.38,.075,.085,.130,.140,2),(.80,.48,.05,.06,.09,.09,2)],
   F=[(.075,.69,.34),(.080,.50,.28),(.072,.29,.315),(.070,.055,.325)], Fr=[.075,.035,.020,.018], Hh=[(.078,.70,-.33),(.090,.51,-.25),(.076,.33,-.42),(.074,.055,-.385)], Hr=[.105,.044,.022,.018], paw=(.024,.034,.032),
   neck=[(.76,.38,.095),(.90,.50,.060),(1.04,.60,.050)], head=(1.09,.63), tail=[(.78,-.50,.020),(.68,-.56,.018),(.58,-.57,.016),(.50,-.57,.014)]),
}
def beast(n):
    q = S_[n]; mo = Model(n); B = mo.bone; c = mo.cone; L, Zb, I = (n == k for k in ('lion', 'zebra', 'impala')); F_, H_ = [[A(v, float) for v in q[k]] for k in ('F', 'Hh')]; cy = q['body'][3][0]
    B('root', None, (0, cy, 0)); B('pelvis', 'root', (0, cy, H_[0][2])); B('spine', 'root', (0, cy, -.02)); B('chest', 'spine', (0, cy, F_[0][2]-.05))
    mo.loft(q['body'], [('pelvis', 1.8), ('spine', 3.2), ('chest', 5.0)], k=.05, soft=1.5)
    N = [A((0, a, b)) for a, b, _ in q['neck']]; nr = [r for _, _, r in q['neck']]; hd = A((0, *q['head']))
    B('neck', 'chest', N[0]); B('neck2', 'neck', (N[0]+N[1])/2 if L else N[1]); B('head', 'neck2', hd)
    for i in range(len(N)-1): c(N[i], N[i+1], nr[i], nr[i+1], 'neck' if i == 0 else 'neck2', k=.08, flat=.62 if not L else .85, soft=1.6)
    c(N[-1], hd, nr[-1], nr[-1]*.9, 'neck2', k=.06, flat=.7 if not L else .9, soft=1.4)
    for sd, mx in (('.L', 1), ('.R', -1)):
        for a, pa, p in (('fa', 'chest', F_[0]), ('fb', 'fa', F_[1]), ('fc', 'fb', F_[2]), ('ha', 'pelvis', H_[0]), ('hb', 'ha', H_[1]), ('hc', 'hb', H_[2])): B(a+sd, pa if pa in ('chest', 'pelvis') else pa+sd, p*[mx, 1, 1])
    for P, r, k, fl in ((F_, q['Fr'], 'f', .62), (H_, q['Hr'], 'h', .52)):
        c(P[0], P[1], r[0], r[1], k+'a.L', k=.09, flat=fl, soft=1.5); c(P[1], P[2], r[1], r[2], k+'b.L', k=.04, flat=.85); c(P[2], P[3], r[2]*.95, r[3]*.92, k+'c.L', k=.03); mo.ell(P[2], (r[2]*1.12, r[2]*1.35, r[2]*1.25), k+'b.L', k=.03); mo.ell(P[3]+[0, .02, 0], (r[3]*1.2, r[3]*1.3, r[3]*1.25), k+'c.L', k=.02)
        w, h, d = q['paw']; mo.ell(P[3]+[0, -.012, d*.35], (w, h, d), k+'c.L', k=.02)
    mo.ell((.07 if I else .11, H_[0][1]+.02, H_[0][2]+.02), (.07 if I else .115, .14 if I else .19, .13 if I else .19), 'pelvis', k=.10, soft=1.5)
    # ---- 頭
    if L:
        G = Frame(hd, rot(10), 1.10); E = lambda c_, r_, b='head', k=.03, op=0: mo.ell(c_, r_, b, k=k, op=op, fr=G)
        E((0, .010, .00), (.092, .082, .125), k=.05); E((0, .000, .130), (.040, .044, .120), k=.045)                       # 顱、直而寬的鼻梁
        E((0, -.040, .180), (.052, .044, .078), k=.035); E((.026, -.046, .215), (.031, .031, .042), k=.02)                  # 鼻吻、兩片上唇
        E((.066, -.022, .055), (.040, .056, .066), k=.045); E((.054, .024, .128), (.022, .014, .026), k=.018, op=1); E((.047, .046, .108), (.030, .011, .032), k=.02); E((0, .012, .238), (.027, .014, .030), k=.014)
        B('jaw', 'head', G((0, -.05, .06))); E((0, -.094, .150), (.040, .028, .088), 'jaw', k=.018); eye = (.051, .024, .121); er = .0108; ear = ((.070, .056, -.035), (.112, .090, -.034), .044, .046); nose = (0, .004, .262)
    else:
        k = 1.0 if Zb else .56; G = Frame(hd, rot(38 if Zb else 34), k); mo.ell((0, 0, .02), (.098, .125, .16), 'head', k=.05, fr=G); c((0, -.01, .08), (0, -.035, .40), .100, .062, 'head', k=.06, fr=G, flat=.78); mo.ell((0, -.045, .46), (.056, .060, .075), 'head', k=.05, fr=G); mo.ell((.05, -.07, .10), (.045, .10, .13), 'head', k=.05, fr=G)
        B('jaw', 'head', G((0, -.09, .06))); mo.ell((0, -.105, .36), (.040, .035, .13), 'jaw', k=.03, fr=G); eye = (.088, .035, .135); er = .021/k*(1 if Zb else .72); ear = ((.065, .115, -.02), (.105, .275, -.045) if Zb else (.215, .235, -.06), .042, .026); nose = (.03, -.03, .515)
    a_, b_, r0, r1 = ear; B('ear.L', 'head', G(a_)); B('ear.R', 'head', G(a_)*[-1, 1, 1]); m_ = (A(a_)+A(b_))/2; mo.cone(a_, m_, r0*.8, r0*1.15, 'ear.L', k=.015, fr=G, flat=.45); mo.cone(m_, b_, r0*1.15, r1*.6, 'ear.L', k=.01, fr=G, flat=.40); iear = len(mo.P)-2
    EC = G(eye); V, Fc = g_sphere(EC, er*G.k, 10, 7); mo.rigid(V, Fc, 'head', 'eye', uvk=1.5)
    if I:
        for sx in (1, -1):                                                                          # 琴形角
            P = [(.045, .11, .03), (.10, .30, -.10), (.20, .52, -.22), (.17, .74, -.20), (.15, .90, -.10)]; Q = catmull([A(p) for p in P], 5)
            for i in range(len(Q)-1): V, Fc = g_cone(G(Q[i]*[sx, 1, 1]), G(Q[i]*[sx, 1, 1]+(Q[i+1]-Q[i])*A([sx, 1, 1])*2.1), .021*G.k*1.6*(1-i/len(Q)*.72), nu=6, ns=1); mo.rigid(V, Fc, 'head', 'horn', mirror=False)
    if Zb:                                                                                          # 立鬃
        for i in range(26): t = i/25; p = N[0]*(1-t)+(hd+[0, .10, .0])*t+[0, .04*math.sin(t*3.1), 0]; d = A((0, .95, -.55)); p = p+d*(nr[0]*(1-t)*.86+nr[-1]*t*.75); V, Fc = g_cone(p-d*.03, p+d*(.085+.02*(i % 2)), .032, nu=5, ns=1, flat=(.35, 1)); mo.rigid(V, Fc, 'neck' if t < .45 else 'neck2' if t < .85 else 'head', 'mane', mirror=False)
    T = q['tail']
    for i, t in enumerate(T[:3]): B(f'tail{i+1}', 'pelvis' if i == 0 else f'tail{i}', (0, t[0], t[1]))
    mo.loft([(y, z, r, r, r, r, 2) for y, z, r in catmull(T, 3)], [('tail1', 1), ('tail2', 4), ('tail3', 7)], k=.03, n=1, cap=.9)
    te = A((0, T[-1][0], T[-1][1])); rr = np.random.RandomState(2)
    for i in range(12 if not I else 8): a = rr.uniform(0, 6.28); l = (.10 if L else .26 if Zb else .10)*rr.uniform(.7, 1.2); V, Fc = g_cone(te+[math.cos(a)*.008, .05, math.sin(a)*.008], te+[math.cos(a)*.03, -l, math.sin(a)*.03-.01], .014 if L else .012, nu=4, ns=1); mo.rigid(V, Fc, 'tail3', 'tuft', mirror=False)
    top = (1.45 if L else 1.95 if Zb else 1.62); mo.bounds = ((-.38, -.02, -1.12), (.38, top, 1.62 if Zb else 1.35)); mo.size = q['size']; mo.blend = .035; mo.warps = [(tuple(hd+[0, 0, .1]), .30, 1.5)]
    mo.meta = dict(hip=float(H_[0][1]), shoulder=float(F_[0][1]), lidAxis=[1, 0, 0], eye=[float(v) for v in EC], eyeR=float(er*G.k), trunkLen=0., tip=[float(v) for v in G(nose)], mouth=[float(v) for v in G(nose)], len=float(F_[0][2]-H_[0][2]))
    def height(p, g, tone=False): return (noise(p*A([60, 60, 14]), 1., 3)-.5)*.0035*q['size']/2.4+(noise(p, 5, 3)-.5)*.006
    mo.detail = height
    def nk(p): t = np.clip((p[:, 2]-N[0][2])/(hd[2]-N[0][2]), 0, 1); return sstep(.15, .5, t)*sstep(N[0][1]-.05, N[0][1]+.12, p[:, 1])
    def paint(p, g, ao, cav):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; n1, n2, n3 = noise(p, 3, 3), noise(p, 12, 3), noise(p*A([80, 80, 22]), 1., 3); D, _ = prim_dt(mo.p[[iear, iear+1]], mo.m[[iear, iear+1]], mo.e, np.c_[x, y, z].astype(F)); earw = 1-sstep(.0, .012, D.min(1)); hl = (np.c_[x, y, z]-hd)@G.R/G.k; r = np.full(len(p), .72, F)
        if L:
            c_ = mix((.46, .345, .215), (.39, .285, .170), n1); bl = sstep(.25, -.75, g[:, 1])*(1-sstep(.9, 1.05, y)*.6); c_ = mix(c_, (.66, .53, .37), bl*.8); c_ = mix(c_, (.54, .40, .25), 1-sstep(.05, .30, y)); c_ = mix(c_, (.12, .085, .06), earw*sstep(.1, -.4, g[:, 2])*.8)
            ax = np.abs(hl[:, 0]); mz = sstep(.13, .19, hl[:, 2])*sstep(.012, -.012, hl[:, 1]); c_ = mix(c_, (.68, .59, .48), mz*.75); nt = (hl[:, 2] > .235)*sstep(.004, -.004, ax-.030+np.clip(.016-hl[:, 1], 0, 1)*.85)*sstep(-.022, -.016, hl[:, 1]); c_ = mix(c_, (.20, .10, .085), nt)
            lip = np.exp(-((hl[:, 1]+.070-ax*.02)/.006)**2)*(hl[:, 2] > .125)+np.exp(-(ax/.0045)**2)*(hl[:, 2] > .225)*(hl[:, 1] < -.018)*(hl[:, 1] > -.072); c_ = mix(c_, (.07, .045, .04), np.clip(lip, 0, 1)*.85); sp = np.sin(hl[:, 1]*520)*np.sin(hl[:, 2]*430); c_ = mix(c_, (.16, .11, .08), sstep(.55, .85, sp)*(hl[:, 2] > .165)*(hl[:, 2] < .235)*(hl[:, 1] < -.022)*(hl[:, 1] > -.060)*.6); eyd = np.linalg.norm(np.c_[x, y, z]-EC, axis=1); c_ = mix(c_, (.10, .07, .05), 1-sstep(.012, .019, eyd)); c_ = mix(c_, (.72, .62, .48), np.exp(-((eyd-.036)/.010)**2)*(y < EC[1])*.6)
        elif Zb:
            w = noise(p, 4.5, 3)-.5; leg = sstep(.86, .66, y+.10*np.abs(z)); nv = nk(p); hdw = sstep(-.02, .10, hl[:, 2]+.05)*(y > 1.3)
            fb = z*9.5-(y-1.0)*1.6*np.sign(z+.1)*sstep(.15, .5, np.abs(z+.1)); rump = sstep(-.25, -.55, z); an = np.arctan2(y-.62, z+.18); fb = fb*(1-rump)+(4.9-an*4.2)*rump; fn = ((y-N[0][1])*.75+(z-N[0][2])*.75)*12; fl = y*17; fh = (hl[:, 2]*17+np.abs(hl[:, 1])*6)
            f = fb*(1-leg)+fl*leg; s = np.sin((f+w*1.1)*math.pi); s = s*(1-nv)+np.sin((fn+w*.8)*math.pi)*nv; s = s*(1-hdw)+np.sin((fh+w*.5)*math.pi)*hdw
            k = sstep(-.16, .16, s+.12-.5*sstep(.0, -.9, g[:, 1])*(1-leg)*(1-nv)); c_ = mix((.060, .050, .045), (.74, .69, .60), k); c_ = mix(c_, (.055, .045, .04), sstep(.40, .47, hl[:, 2])*(y > 1.1)); c_ = mix(c_, (.60, .47, .34), sstep(1.0, 1.3, y)*k*.16+n1*k*.10); c_ = mix(c_, (.07, .06, .055), 1-sstep(.045, .065, y))
        else:
            up = sstep(.35, .75, (y-.55)/.30+g[:, 1]*.15); c_ = mix((.52, .345, .20), (.36, .185, .085), up); c_ = mix(c_, (.78, .73, .64), sstep(-.35, -.75, g[:, 1])*(y > .42)*(y < .8)); c_ = mix(c_, (.36, .20, .10), nk(p)*.6); c_ = mix(c_, (.04, .03, .03), np.exp(-((x-.045)/.010)**2)*(z < -.42)*(y > .45)*.9); c_ = mix(c_, (.04, .03, .03), (z < -.36)*np.exp(-((y-.20)/.022)**2)); c_ = mix(c_, (.06, .05, .05), 1-sstep(.035, .05, y)); c_ = mix(c_, (.70, .62, .52), sstep(.30, .42, hl[:, 2])*(hl[:, 1] < -.03)*(y > .8)*.7); c_ = mix(c_, (.10, .06, .05), 1-sstep(.05, .09, np.linalg.norm(hl-[0, -.02, .52], axis=1)))
        return c_*(.78+.44*n3)[:, None]*(.9+.2*n2)[:, None]*(.55+.45*ao)[:, None], r
    mo.paint = paint
    def part(nm, p, nn):
        m = len(p)
        if nm == 'eye': d = (np.c_[np.abs(p[:, 0]), p[:, 1:]]-EC)/(er*G.k); k = d@(A([.55, .1, .8]) if L else A([.95, .1, .3])); return mix((.03, .02, .016) if not L else (.42, .27, .07), (.004, .004, .004), sstep(.72, .84, k)), np.full(m, .08, F)
        if nm == 'horn': return np.tile(A([[.11, .085, .07]], F), (m, 1))*(.7+.6*(np.sin(p[:, 1]*230) > 0))[:, None], np.full(m, .45, F)
        if nm == 'mane': k = np.sin((((p[:, 1]-N[0][1])*.75+(p[:, 2]-N[0][2])*.75)*12)*math.pi) > -.1; return np.where(k[:, None], A([[.70, .64, .55]], F), A([[.05, .042, .04]], F)), np.full(m, .8, F)
        return np.tile(A([[.10, .07, .05]] if L else [[.05, .04, .04]] if Zb else [[.62, .56, .48]], F), (m, 1)), np.full(m, .8, F)
    mo.paint_part = part; return mo
if __name__ == '__main__':
    k = '-q' in sys.argv
    for n in [a for a in sys.argv[1:] if a in S_] or S_: build(beast(n), dict(lion=6500, zebra=5200, impala=4600)[n], 512 if k else 1024, .016 if k else dict(lion=.0085, zebra=.0095, impala=.0065)[n])
