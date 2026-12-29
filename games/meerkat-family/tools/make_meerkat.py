"""狐獴（成體 meerkat、幼體 kit）。1 單位 = 20 公分。 python tools/make_meerkat.py meerkat kit"""
import sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from make_animals import S, v, norm, smooth, build, eyes, tube, save

def feet(s, j, bone, k, spread=1.):
    """掌與四趾；狐獴只有四趾，前後腳都是"""
    x, y, z = j
    s.ell((x, .030, z + .004), (.030*k, .024*k, .040*k), bone, .018, .012, (0,-.3,1), side=True)
    for dx, dz in ((-.0225,.036), (-.0078,.050), (.0078,.050), (.0225,.036)):
        s.ell((x + dx*k*spread, .019, z + dz*k), (.0098*k, .0140*k, .0235*k), bone, .006, .008, (0,-.2,1), side=True)

def soften(m, near=130):
    """肩胛與大腿根的權重沿著網格抹開約 4 公分寬，站起來時皮膚才會滑順地拉過去，不會在胸口對折"""
    from scipy.sparse import coo_matrix, diags
    from make_animals import BONES
    V, T = m['pos'], m['idx'].astype(int); n = len(V); B = np.zeros((n, len(BONES)), np.float32); np.put_along_axis(B, m['ji'].astype(int), m['jw'], 1)
    i = np.concatenate([T[:,0],T[:,1],T[:,2],T[:,1],T[:,2],T[:,0]]); j = np.concatenate([T[:,1],T[:,2],T[:,0],T[:,0],T[:,1],T[:,2]])
    A = coo_matrix((np.ones(len(i), np.float32), (i, j)), (n, n)).tocsr(); A.data[:] = 1; A = diags(1 / np.asarray(A.sum(1)).ravel().astype(np.float32)) @ A
    y, z = V[:,1], V[:,2]; k = smooth(.36,.46,y) * smooth(-.50,-.42,z) * smooth(.47,.40,z); S = B
    for _ in range(near): S = S + (A @ S - S) * (k[:,None] * .9)
    ji = np.argsort(-S, 1)[:, :4]; jw = np.take_along_axis(S, ji, 1); m['ji'] = ji.astype(np.uint8); m['jw'] = (jw / jw.sum(1, keepdims=True)).astype(np.float32)

def suricate(kit=0):
    # 靜止姿勢對齊 art/img/ref_quad.png 的側面輪廓：z=(px-990)/800、y=(815-py)/800，毛色貼圖才投影得準（見 tools/make_coat.py）
    J = dict(pelvis=(0,.605,-.34), spine=(0,.655,-.08), chest=(0,.615,.18), neck=(0,.645,.33), neck2=(0,.735,.43), head=(0,.815,.520), jaw=(0,.765,.610),
      ear=(.112,.790,.565), tail1=(0,.565,-.47), tail2=(0,.335,-.625), tail3=(0,.140,-.790), tail4=(0,.046,-.975), tailE=(0,.024,-1.160),
      scap=(.070,.625,.225), hum=(.098,.495,.375), rad=(.102,.370,.250), mcp=(.088,.110,.325), pto=(.088,.036,.350), ptE=(.088,.020,.450),
      fem=(.080,.565,-.330), tib=(.116,.380,-.185), met=(.094,.200,-.440), toe=(.092,.036,-.392), toE=(.092,.020,-.310))
    s = S(J); D = (0,-1,-.12); B = (0,-.12,-1)
    # 軀幹：側面高、正面窄，背在腰部最高
    s.ell((0,.560,.170), (.108,.160,.215), 'torso', .06, .036, (0,-.45,-1), rot=-.04)
    s.ell((0,.555,-.085), (.120,.158,.245), 'torso', .07, .034, (0,-.45,-1), rot=.02)
    s.ell((0,.535,-.310), (.112,.140,.150), 'torso', .07, .034, (0,-.55,-1))
    s.cone((0,.680,.240), (0,.700,-.060), .040, .044, 'torso', .06, .036, B); s.cone((0,.700,-.060), (0,.620,-.370), .044, .046, 'torso', .06, .036, B)
    s.ell((0,.512,.338), (.112,.128,.094), 'chest', .09, .036, (0,-1,-.2))
    # 頸
    s.cone((0,.605,.320), (0,.735,.470), .112, .096, ('chest','neck'), .06, .036, (0,-.5,-1), sx=.90)
    s.cone((0,.735,.470), (0,.800,.565), .096, .092, ('neck','neck2'), .05, .032, (0,-.4,-1), sx=.98)
    h0 = v(*J['head']); n0 = len(s.p)
    # 頭：正面寬圓、額頭高、吻短尖
    s.ell((0,.842,.600), (.103,.080,.100), 'head', .03, .017, (0,.05,-1), rot=.06)
    s.ell((.062,.778,.618), (.056,.050,.072), 'head', .035, .020, (.5,-.45,-.8), side=True)
    s.ell((.046,.866,.692), (.040,.028,.042), 'head', .026, .009, (0,.25,-1), side=True)
    s.ell((0,.852,.705), (.052,.046,.060), 'head', .030, .009, (0,.2,-1))
    s.cone((0,.806,.735), (0,.777,.846), .0600, .0330, 'head', .030, .0060, (0,.1,-1), sx=.92)
    s.cone((.018,.772,.730), (.013,.7615,.838), .0320, .0200, 'head', .016, .0060, (.3,-.1,-1))
    s.ell((0,.7840,.8745), (.0225,.0190,.0150), 'head', .010, 0, (0,0,-1))
    s.cone((.024,.741,.655), (.0075,.7305,.822), .0285, .0130, 'jaw', .016, .008, (0,-.3,-1)); s.ell((0,.7300,.829), (.0140,.0100,.0150), 'jaw', .010, .006, (0,-.3,-1))
    e = v(.1190,.795,.566)
    s.ell(e, (.0215,.0480,.0330), 'ear', .010, .006, (.3,.8,-.5), yaw=-.45, side=True)
    s.cuts.append(dict(t='e', c=e + v(.0165,-.0010,.0170), r=v(.0165,.0330,.0220), rot=0., yaw=-.45))
    if kit:   # 小的：頭大、吻短、耳貼著
        HS = v(1.26,1.28,1.06); hr = 1.20
        for p in s.p[n0:] + s.cuts:
            for q in ('a','b','c'):
                if q in p: p[q] = h0 + (p[q] - h0) * HS
            for q in ('ra','rb','r','k'):
                if q in p: p[q] = p[q] * hr
        for q in ('ear','jaw'): s.J[q] = h0 + (s.J[q] - h0) * HS
    else: HS = v(1,1,1); hr = 1.
    HP = lambda q: h0 + (v(*q) - h0) * HS
    # 尾：細長、末端黑
    tk = .80 if kit else 1.
    s.cone((0,.590,-.400), 'tail1', .066, .046, ('pelvis','tail1'), .06, .028, (0,-.8,-.7)); s.cone('tail1','tail2', .043, .0315*tk, 'tail1', .04, .024, (0,-.85,-.6)); s.cone('tail2','tail3', .0315*tk, .0255*tk, 'tail2', .015, .021, (0,-.7,-.7))
    s.cone('tail3','tail4', .0255*tk, .0195*tk, 'tail3', .012, .020, (0,-.4,-.9)); s.cone('tail4','tailE', .0195*tk, .0100*tk, 'tail4', .012, .020, (0,-.15,-1))
    # 前肢
    s.cone('scap','hum', .058, .043, 'scap', .10, .032, (0,-.8,-.6), sx=.72); s.cone('hum','rad', .043, .040, 'hum', .075, .028, (0,-.8,-.6), sx=.84)
    s.cone('rad', (.094,.225,.290), .0410, .0300, 'rad', .035, .018, D); s.cone((.094,.225,.290), 'mcp', .0300, .0255, 'rad', .02, .014, D)
    s.ell('mcp', (.0265,.0270,.0270), 'rad', .016, .011, D, side=True); s.cone('mcp','pto', .0255, .0260, 'mcp', .016, .010, D); feet(s, J['pto'], 'pto', 1.12)
    # 後肢
    s.cone('fem','tib', .100, .066, 'fem', .08, .032, (0,-.75,-.7), sx=.62); s.cone((.085,.520,-.400), (.106,.345,-.330), .070, .050, 'fem', .05, .030, (0,-.8,-.6), sx=.68)
    s.cone('tib', (.104,.275,-.350), .056, .040, 'tib', .05, .024, (0,-.8,-.6), sx=.82); s.cone((.104,.275,-.350), 'met', .038, .0275, 'tib', .03, .018, (0,-.8,-.6))
    s.ell((.094,.198,-.448), (.0240,.0300,.0260), 'met', .016, .011, D, side=True); s.cone('met','toe', .0275, .0275, 'met', .02, .012, D); feet(s, J['toe'], 'toe', 1.16)
    def patterns(V, N, P, fur):
        """x 暗（尾端、耳、裸皮）y 淺（腹、喉）z 橫紋；主要毛色由照片投影提供，這裡只管照片照不到的地方與裸皮"""
        hd = (P[:,2] > .47) & (P[:,1] > .62); P = np.where(hd[:,None], h0 + (P - h0) / HS, P); x, y, z = P.T; top = N[:,1]
        tl = smooth(.085,.055,y) * (z < -.80); dark = tl * 1.
        light = smooth(-.25,-.8,top) * (y > .12) * (~hd) * (z > -.5)                                            # 腹面
        chest = smooth(.35,.8,N[:,2]) * (~hd) * (z > .30) * (y > .38); light = np.maximum(light, chest * .9)
        band = np.zeros(len(x))
        ear = np.linalg.norm((P - e) / v(.030,.056,.044), axis=1); er = smooth(1.10,.94,ear) * (x > .108); dark = np.maximum(dark, er)
        nose = smooth(.0290,.0215, np.linalg.norm((P - v(0,.7840,.8745)) * v(1,1.15,1), axis=1)); E1 = v(.0600,.8350,.7230); ed = np.linalg.norm(P - E1, axis=1); rim = smooth(.0250,.0195, ed)
        inside = (z > .66) & (z < .858) & (((N[:,1] < -.35) & (y > .738) & (y < .768) & (x < .024)) | ((N[:,1] > .35) & (y < .750) & (y > .716) & (x < .018)))
        gloss = np.maximum(nose*.8, rim*.5); gloss = np.where(inside, .6, gloss); bare = np.maximum.reduce([nose, rim, inside*1.]); pad = (y < .010) * 1.; bare = np.maximum(bare, pad*.8)
        fur = np.maximum(fur * (1 - bare), 0) * (1 - .6*smooth(.050,.028,ed)); dark = np.where(bare > .4, 1., dark); light = light * (1 - bare); tan = np.where(inside & (x < .012), 1., band * (1 - bare))
        return np.stack([dark, light, np.clip(tan,0,1)], -1), fur, gloss
    torso = lambda z: (smooth(-.12,-.34,z), 1 - smooth(-.12,-.34,z) - smooth(-.03,.17,z), smooth(-.03,.17,z))
    m = build(s, .0036, .012, patterns, torso); soften(m); m['lock'] = np.zeros(len(m['pos']), bool)
    eyes(m, HP((.0585,.8350,.7170)), .0190*hr, .66)
    # 爪：前爪很長、微彎
    for (x,_,z), b, k, L in ((J['pto'],'pto',1.12,.082), (J['toe'],'toe',1.16,.036)):
        for dx, dz in ((-.0225,.036), (-.0078,.050), (.0078,.050), (.0225,.036)):
            for sg, sd in ((1,'L'),(-1,'R')):
                q = v((x+dx*k)*sg, .020, z+dz*k+.018); tube(m, [q, q+v(0,.004,L*.45), q+v(0,-.012,L)], [.0062,.0048,.0008], b+sd, [.62,.25,.25,0], [0,0,1,.42], 5)
    for sg in (1,-1):
        tube(m, [HP(q) for q in [(.0120*sg,.748,.836),(.0125*sg,.738,.838),(.0125*sg,.731,.836)]], [.0026,.0019,.0003], 'head', [0,1,0,0], [0,0,1,.55], 5)
    return s, m, .75
def one(n):
    import json; from make_animals import ROOT
    s, m, h = suricate(n == 'kit'); save(n, s, m, h); f = ROOT / f'art/raw/{n}.json'; j = json.loads(f.read_text()); j['hs'] = [1.26,1.28,1.06] if n == 'kit' else [1,1,1]; f.write_text(json.dumps(j)); return n
if __name__ == '__main__':
    with ProcessPoolExecutor(2) as ex: list(ex.map(one, sys.argv[1:] or ['meerkat','kit']))
