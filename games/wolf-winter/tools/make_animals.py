"""用 SDF（圓錐／橢球平滑融合）雕出四足動物，附骨架權重、毛色遮罩、毛長與毛流方向。
  python tools/make_animals.py wolf [deer bear pup]   → art/raw/<name>.npz（再由 tools/pack_animals.mjs 減面打包）"""
import json, sys, time
from pathlib import Path
import numpy as np
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates

ROOT = Path(__file__).resolve().parent.parent
BONES = ['pelvis','spine','chest','neck','neck2','head','jaw','earL','earR','tail1','tail2','tail3','tail4',
 'scapL','humL','radL','mcpL','ptoL','scapR','humR','radR','mcpR','ptoR',
 'femL','tibL','metL','toeL','femR','tibR','metR','toeR']
BI = {b: i for i, b in enumerate(BONES)}
v = lambda *a: np.array(a, np.float32)
def norm(a): return a / (np.linalg.norm(a) + 1e-9)
def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

class S:
    """一個物種：J 關節（左側 x>0，中線 x=0），prims 圖元"""
    def __init__(s, J): s.J = {k: v(*p) for k, p in J.items()}; s.p = []; s.cuts = []; s.extra = []
    def cone(s, a, b, ra, rb, bone, k=.03, fur=.03, flow=(0, 0, -1), sx=1., side=True):
        a, b = (s.J[q] if isinstance(q, str) else v(*q) for q in (a, b))
        s.p.append(dict(t='c', a=a, b=b, ra=ra, rb=rb, bone=bone, k=k, fur=fur, flow=norm(v(*flow)), sx=sx, side=side))
    def ell(s, c, r, bone, k=.03, fur=.03, flow=(0, 0, -1), rot=0., yaw=0., side=False):
        c = s.J[c] if isinstance(c, str) else v(*c)
        s.p.append(dict(t='e', c=c, r=v(*r), bone=bone, k=k, fur=fur, flow=norm(v(*flow)), rot=rot, yaw=yaw, side=side))

def sdf(p, P):
    if p['t'] == 'c':
        a, b = p['a'], p['b']; q = P - a; d = b - a
        sx = p['sx']
        if sx != 1: q = q * v(1 / sx, 1, 1); d = d * v(1 / sx, 1, 1)
        t = np.clip((q @ d) / (d @ d), 0, 1)
        r = p['ra'] + (p['rb'] - p['ra']) * t
        return (np.linalg.norm(q - t[..., None] * d, axis=-1) - r) * (min(1, sx) if sx != 1 else 1)
    q = P - p['c']
    if p['yaw']:
        c, s = np.cos(p['yaw']), np.sin(p['yaw']); q = np.stack([c*q[..., 0]-s*q[..., 2], q[..., 1], s*q[..., 0]+c*q[..., 2]], -1)
    if p['rot']:   # 繞 x 軸：正值＝前端抬高
        c, s = np.cos(p['rot']), np.sin(p['rot']); q = np.stack([q[..., 0], c*q[..., 1]-s*q[..., 2], s*q[..., 1]+c*q[..., 2]], -1)
    k0 = np.linalg.norm(q / p['r'], axis=-1); k1 = np.linalg.norm(q / (p['r'] ** 2), axis=-1)
    return k0 * (k0 - 1) / (k1 + 1e-6)

def bbox(p, m):
    if p['t'] == 'c':
        r = max(p['ra'], p['rb']) * max(1, p['sx'])
        return np.minimum(p['a'], p['b']) - r - m, np.maximum(p['a'], p['b']) + r + m
    r = p['r'].max(); return p['c'] - r - m, p['c'] + r + m

def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * .25

def build(sp, h, weight_s, patterns, torso):
    lo = np.min([bbox(p, .02)[0] for p in sp.p], 0); hi = np.max([bbox(p, .02)[1] for p in sp.p], 0)
    lo[0] = -h * 3.5; n = np.ceil((hi - lo) / h).astype(int) + 2      # 半邊：|x| 摺疊，之後鏡射
    ax = [lo[i] + h * np.arange(n[i], dtype=np.float32) for i in range(3)]
    D = np.full(n, .08, np.float32)
    for p in sp.p:
        a, b = bbox(p, .05); i0 = np.clip(((a - lo) / h).astype(int), 0, n); i1 = np.clip(((b - lo) / h).astype(int) + 2, 0, n)
        if p['t'] == 'e' and p['c'][0] == 0 or p['t'] == 'c': i0[0] = 0 if a[0] < .02 else i0[0]
        sl = tuple(slice(i0[i], i1[i]) for i in range(3))
        G = np.stack(np.meshgrid(np.abs(ax[0][sl[0]]), ax[1][sl[1]], ax[2][sl[2]], indexing='ij'), -1)
        D[sl] = smin(D[sl], sdf(p, G), p['k'])
    for c in sp.cuts:
        a, b = bbox(c, .02); i0 = np.clip(((a - lo) / h).astype(int), 0, n); i1 = np.clip(((b - lo) / h).astype(int) + 2, 0, n); i0[0] = 0 if a[0] < .02 else i0[0]
        sl = tuple(slice(i0[i], i1[i]) for i in range(3))
        G = np.stack(np.meshgrid(np.abs(ax[0][sl[0]]), ax[1][sl[1]], ax[2][sl[2]], indexing='ij'), -1)
        D[sl] = np.maximum(D[sl], -sdf(c, G))
    # 補成全身
    z0 = int(round(-lo[0] / h)); lo[0] = 0
    xs = np.arange(-(n[0] - 5), n[0] - 4) * h
    ix = (np.abs(xs) - ax[0][0]) / h
    i = np.floor(ix).astype(int); f = (ix - i)[:, None, None].astype(np.float32); i = np.minimum(i, n[0] - 2)
    F = D[i] * (1 - f) + D[i + 1] * f
    V, T, _, _ = marching_cubes(F, 0)
    g = np.stack([map_coordinates(np.gradient(F, axis=a), V.T, order=1) for a in range(3)], -1)
    N = (g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9)).astype(np.float32)
    V = np.stack([xs[0] + V[:, 0] * h, ax[1][0] + V[:, 1] * h, ax[2][0] + V[:, 2] * h], -1).astype(np.float32)
    if (np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]) * N[T[:, 0]]).sum() < 0: T = T[:, ::-1]
    # 權重
    A = np.abs(V[:, 0]); PV = np.stack([A, V[:, 1], V[:, 2]], -1)
    d = np.stack([sdf(p, PV) for p in sp.p], -1); d = d - d.min(1, keepdims=True)
    w = np.exp(-d / weight_s); w /= w.sum(1, keepdims=True)
    fur = w @ v(*[p['fur'] for p in sp.p])
    flow = w @ np.stack([p['flow'] for p in sp.p]); flow[:, 0] *= np.sign(V[:, 0]) * smooth(0, .02, A)
    B = np.zeros((len(V), len(BONES)), np.float32)
    zb = torso(V[:, 2])                                   # pelvis, spine, chest
    for j, p in enumerate(sp.p):
        b = p['bone']
        if b == 'torso':
            for q, nme in enumerate(('pelvis', 'spine', 'chest')): B[:, BI[nme]] += w[:, j] * zb[q]
        elif isinstance(b, tuple):                         # 沿段混合兩根骨
            q = PV - p['a']; dd = p['b'] - p['a']; t = smooth(.15, .85, (q @ dd) / (dd @ dd))
            for nme, ww in ((b[0], 1 - t), (b[1], t)): B[:, BI[nme]] += w[:, j] * ww
        elif b + 'L' in BI:
            B[:, BI[b + 'L']] += w[:, j] * (V[:, 0] >= 0); B[:, BI[b + 'R']] += w[:, j] * (V[:, 0] < 0)
        else: B[:, BI[b]] += w[:, j]
    idx = np.argsort(-B, 1)[:, :4]; ww = np.take_along_axis(B, idx, 1); ww /= ww.sum(1, keepdims=True)
    pat, fur, gloss = patterns(V, N, PV, fur)
    flow -= N * (flow * N).sum(1, keepdims=True); flow /= np.linalg.norm(flow, axis=1, keepdims=True) + 1e-6
    return dict(pos=V, nor=N, idx=T.astype(np.uint32), ji=idx.astype(np.uint8), jw=ww.astype(np.float32),
                pat=np.concatenate([pat, fur[:, None]], 1).astype(np.float32), flow=np.concatenate([flow, gloss[:, None]], 1).astype(np.float32))

def add_mesh(m, pos, nor, idx, bone, pat, flow4):
    n0 = len(m['pos']); c = len(pos)
    m['pos'] = np.vstack([m['pos'], pos.astype(np.float32)]); m['nor'] = np.vstack([m['nor'], nor.astype(np.float32)])
    m['idx'] = np.vstack([m['idx'], (idx + n0).astype(np.uint32)])
    m['ji'] = np.vstack([m['ji'], np.tile(np.array([BI[bone], 0, 0, 0], np.uint8), (c, 1))]); m['jw'] = np.vstack([m['jw'], np.tile(v(1, 0, 0, 0), (c, 1))])
    m['pat'] = np.vstack([m['pat'], np.tile(np.array(pat, np.float32), (c, 1)) if np.ndim(pat) == 1 else pat])
    m['flow'] = np.vstack([m['flow'], np.tile(np.array(flow4, np.float32), (c, 1)) if np.ndim(flow4) == 1 else flow4])
    m['lock'] = np.concatenate([m.get('lock', np.zeros(n0, bool)), np.ones(c, bool)])

def sphere(c, r, nu=12, nv=8):
    u = np.linspace(0, 2*np.pi, nu, endpoint=False); t = np.linspace(0, np.pi, nv + 1)
    n = np.array([[np.sin(a)*np.cos(b), np.sin(a)*np.sin(b), np.cos(a)] for a in t for b in u])
    f = []
    for i in range(nv):
        for j in range(nu):
            a, b, c2, d = i*nu+j, i*nu+(j+1) % nu, (i+1)*nu+j, (i+1)*nu+(j+1) % nu
            f += [[a, c2, b], [b, c2, d]]
    return np.array(c) + n * r, n, np.array(f)

def eyes(m, c, r, yaw, pitch=0.):
    """眼球：flow 放眼球局部法線（前方＝+z），gloss=1 代表眼睛"""
    for sgn in (1, -1):
        p, n, f = sphere((c[0]*sgn, c[1], c[2]), r)
        a = -yaw * sgn; loc = np.stack([np.cos(a)*n[:, 0] + np.sin(a)*n[:, 2], n[:, 1], -np.sin(a)*n[:, 0] + np.cos(a)*n[:, 2]], -1)
        add_mesh(m, p, n, f, 'head', [0, 0, 0, 0], np.concatenate([loc, np.ones((len(p), 1))], 1))

def tube(m, pts, rad, bone, pat, flow4, ns=6):
    pts = np.array(pts, float); P = []; N = []; F = []
    for i, p in enumerate(pts):
        t = norm(pts[min(i+1, len(pts)-1)] - pts[max(i-1, 0)]); s = norm(np.cross(t, [.3, .2, 1])); b = np.cross(t, s)
        for j in range(ns):
            a = 2*np.pi*j/ns; n = s*np.cos(a) + b*np.sin(a); P.append(p + n*rad[i]); N.append(n)
    for i in range(len(pts)-1):
        for j in range(ns):
            a, b2, c, d = i*ns+j, i*ns+(j+1) % ns, (i+1)*ns+j, (i+1)*ns+(j+1) % ns; F += [[a, b2, c], [b2, d, c]]
    P, N, F = np.array(P), np.array(N), np.array(F)
    if (np.cross(P[F[:, 1]]-P[F[:, 0]], P[F[:, 2]]-P[F[:, 0]])*N[F[:, 0]]).sum() < 0: F = F[:, ::-1]
    add_mesh(m, P, N, F, bone, pat, flow4)

def canine(pup=0):
    HS = v(1.76,1.62,1.14) if pup else v(1.17,1.14,1.10)
    # 站姿：吻端朝 +z，單位公尺
    J = dict(pelvis=(0,.735,-.40), spine=(0,.745,-.17), chest=(0,.735,.07), neck=(0,.755,.30), neck2=(0,.845,.45), head=(0,.925,.575), jaw=(0,.885,.625),
      ear=(.052,.985,.585), tail1=(0,.740,-.53), tail2=(0,.650,-.625), tail3=(0,.545,-.70), tail4=(0,.42,-.735), tailE=(0,.31,-.745),
      scap=(.062,.80,.215), hum=(.082,.60,.315), rad=(.084,.475,.185), mcp=(.078,.175,.215), pto=(.078,.05,.245), ptE=(.078,.022,.30),
      fem=(.075,.69,-.405), tib=(.092,.475,-.315), met=(.086,.255,-.545), toe=(.084,.05,-.495), toE=(.084,.022,-.435))
    s = S(J); D = (0, -1, -.12); B = (0, -.12, -1)
    # 軀幹
    s.ell((0,.655,.13), (.120,.180,.250), 'torso', .06, .056, (0,-.35,-1), rot=-.10)
    s.ell((0,.705,.20), (.088,.130,.150), 'torso', .06, .055, (0,-.35,-1))
    s.ell((0,.665,-.13), (.098,.122,.27), 'torso', .06, .045, (0,-.25,-1), rot=-.06)
    s.ell((0,.690,-.38), (.100,.112,.165), 'torso', .06, .045, (0,-.4,-1))
    s.cone((0,.775,.20), (0,.765,-.35), .055, .055, 'torso', .06, .055, B)
    s.ell((0,.585,.27), (.070,.095,.100), 'chest', .06, .065, (0,-1,-.1))
    # 頸與鬃毛
    s.cone((0,.730,.24), (0,.835,.43), .136, .112, ('chest','neck'), .06, .068, (0,-.45,-1), sx=.86)
    s.cone((0,.835,.43), (0,.915,.565), .108, .086, ('neck','neck2'), .05, .062, (0,-.4,-1), sx=.92)
    s.cone((0,.70,.33), (0,.845,.53), .078, .055, ('neck','neck2'), .05, .070, (0,-.8,-.6))
    # 頭：顱、頰、眉弓、吻
    s.ell((0,.940,.625), (.066,.058,.080), 'head', .03, .020, (0,.05,-1), rot=.12)
    s.ell((.038,.905,.610), (.044,.050,.062), 'head', .03, .044, (.6,-.45,-.8), side=True)
    s.ell((.028,.954,.682), (.027,.018,.032), 'head', .022, .010, (0,.2,-1), side=True)
    s.ell((0,.930,.700), (.036,.030,.040), 'head', .025, .008, (0,.2,-1))
    s.cone((0,.912,.700), (0,.900,.826), .0360, .0265, 'head', .022, .0055, (0,.1,-1), sx=1.02)
    s.cone((.014,.892,.712), (.0105,.889,.828), .023, .0170, 'head', .012, .0055, (.3,-.1,-1))
    s.ell((0,.9035,.853), (.0135,.0115,.0095), 'head', .010, 0, (0,0,-1))
    # 下顎（靜止姿勢微張）
    s.cone((.020,.868,.640), (.0065,.842,.795), .020, .0110, 'jaw', .014, .008, (0,-.3,-1))
    s.ell((0,.841,.800), (.012,.010,.014), 'jaw', .010, .006, (0,-.3,-1))
    # 耳（薄、圓三角）
    e0 = v(*J['ear']); et = e0 + v(.011,.074,-.004)
    s.cone(e0 + v(.0,-.012,0), e0 + v(.006,.030,-.002), .031, .0275, 'ear', .020, .012, (0,1,-.2))
    s.cone(e0 + v(.006,.030,-.002), et, .0275, .0090, 'ear', .012, .010, (0,1,-.2))
    c = e0 + v(.012,.032,.030); s.cuts.append(dict(t='c', a=c + v(-.006,-.028,0), b=c + v(.004,.040,-.012), ra=.021, rb=.006, sx=1., side=True))
    h0 = v(*J['head']); HP = lambda q: h0 + (v(*q) - h0) * HS; hr = float(HS.mean())
    for p in s.p + s.cuts:
        if p.get('bone', 'ear') in ('head', 'jaw', 'ear'):
            er = .80 if p.get('bone', 'ear') == 'ear' and not pup else 1.
            for q in ('a', 'b', 'c'):
                if q in p: p[q] = h0 + (p[q] - h0) * HS
            for q in ('ra', 'rb', 'r', 'k'):
                if q in p: p[q] = p[q] * hr
    for q in ('ear', 'jaw'): s.J[q] = HP(J[q])
    # 尾：蓬
    s.cone('tail1','tail2', .030, .048, ('pelvis','tail1'), .07, .050, (0,-.7,-.7)); s.cone('tail2','tail3', .050, .054, ('tail1','tail2'), .03, .070, (0,-1,-.4))
    s.cone('tail3','tail4', .053, .045, ('tail2','tail3'), .03, .072, (0,-1,-.15)); s.cone('tail4','tailE', .042, .016, 'tail4', .03, .062, (0,-1,-.05))
    # 前肢
    s.cone('scap','hum', .050, .050, 'scap', .075, .048, (0,-.8,-.6), sx=.72)
    s.cone('hum','rad', .050, .044, 'hum', .070, .040, (0,-.8,-.6), sx=.78)
    s.cone('rad', (.080,.33,.200), .038, .0265, 'rad', .03, .020, D); s.cone((.080,.33,.200), 'mcp', .0265, .0215, 'rad', .02, .013, D)
    s.ell('mcp', (.0215,.026,.024), 'rad', .016, .011, D, side=True)
    s.cone('mcp','pto', .0205, .0215, 'mcp', .016, .012, D)
    paws(s, J['pto'], 'pto', 1.28)
    # 後肢
    s.cone('fem','tib', .092, .052, 'fem', .08, .044, (0,-.75,-.7), sx=.60)
    s.cone((.078,.645,-.47), (.090,.44,-.41), .062, .036, 'fem', .05, .042, (0,-.8,-.6), sx=.62)
    s.cone('tib', (.090,.36,-.44), .046, .031, 'tib', .06, .030, (0,-.8,-.6), sx=.8); s.cone((.090,.36,-.44), 'met', .030, .0195, 'tib', .03, .020, (0,-.8,-.6))
    s.ell((.086,.262,-.562), (.0165,.027,.021), 'met', .016, .012, D, side=True)
    s.cone('met','toe', .0225, .0205, 'met', .02, .013, D)
    paws(s, J['toe'], 'toe', 1.18)
    def patterns(V, N, P, fur):
        hd = (P[:, 2] > .50) & (P[:, 1] > .70); P = np.where(hd[:, None], h0 + (P - h0) / HS, P)
        x, y, z = P.T; top = N[:, 1]
        sp = np.interp(z, [-.6,-.3,.1,.35,.6], [.70,.70,.70,.76,.90])      # 體側中線高度
        dark = smooth(-.05, .10, y - sp) * (z < .56) * .95
        cap = smooth(.930, .975, y) * smooth(.735, .66, z) * (z > .5); dark = np.maximum(dark, cap * .72)
        muz = smooth(.905, .925, y + .0) * smooth(.66, .72, z) * smooth(.0, .5, top); dark = np.maximum(dark, muz * .42)
        t = (z < -.56) & (x < .064); dark = np.where(t, np.maximum(smooth(-.66,-.75, z)*.35 + smooth(.40,.33, y)*.95, smooth(.62,.75,y)*.5), dark)
        light = smooth(.02, -.12, y - sp) * smooth(.4, -.6, top) * .8
        light = np.maximum(light, smooth(.50, .40, y) * .42)
        mouthw = smooth(.905, .885, y) * smooth(.60, .68, z); cheek = smooth(.945, .915, y) * smooth(.56, .60, z) * smooth(.70, .64, z)
        brow = np.exp(-(((x-.026)/.013)**2 + ((y-.968)/.010)**2 + ((z-.692)/.022)**2)); light = np.maximum.reduce([light, mouthw*.95, cheek*.8, brow*.9])
        tan = np.maximum(smooth(.955,.985,y)*smooth(.65,.60,z)*(z>.52)*.7, smooth(.70,.45,y)*.45)
        tan = np.maximum(tan, smooth(.03,.0, np.abs(y - .925))*smooth(.70,.74,z)*.4)
        # 裸皮：鼻、眼框、唇、口內、爪墊
        nose = smooth(.0195,.0140, np.linalg.norm((P - v(0,.9035,.853)) * v(1,1.1,1), axis=1)); ey = np.linalg.norm(P - v(.0365,.936,.708), axis=1)
        rim = smooth(.0165, .0115, ey); gloss = np.maximum(nose*.8, rim*.5)
        inside = (z > .655) & (z < .85) & (((N[:,1] < -.35) & (y > .868) & (y < .8965) & (x < .021)) | ((N[:,1] > .35) & (y < .872) & (y > .835) & (x < .018)))
        gloss = np.where(inside, .6, gloss); bare = np.maximum.reduce([nose, rim, inside * 1.])
        tline = smooth(.030,.012, ey) * smooth(.0, .02, x - .02) * .6; dark = np.maximum(dark, tline)
        pad = (y < .012) * 1.; bare = np.maximum(bare, pad * .8)
        fur = np.maximum(fur * (1 - bare), 0); fur *= 1 - .75*smooth(.030,.014,ey)
        # g：裸皮＝暗；用 dark>1 表示純黑
        dark = np.where(bare > .4, 1.0, dark); light = light * (1 - bare); tan = np.where(inside & (x < .0095), 1., tan * (1 - bare))
        return np.stack([dark, light, tan], -1), fur, gloss
    torso = lambda z: (smooth(-.13,-.36,z), 1 - smooth(-.13,-.36,z) - smooth(-.06,.14,z), smooth(-.06,.14,z))
    m = build(s, .0040, .014, patterns, torso); m['lock'] = np.zeros(len(m['pos']), bool)
    eyes(m, HP((.0338,.9365,.7050)), .0118 * hr, .62)
    white = [0, 1, 0, 0]
    for sg in (1, -1):
        tube(m, [HP(q) for q in [(.0115*sg,.888,.826),(.0125*sg,.878,.829),(.0125*sg,.868,.826)]], [.0032,.0024,.0004], 'head', white, [0,0,1,.55], 5)
        tube(m, [HP(q) for q in [(.0095*sg,.849,.797),(.0100*sg,.859,.800),(.0100*sg,.869,.797)]], [.0030,.0022,.0004], 'jaw', white, [0,0,1,.55], 5)
    return s, m, .80

def paws(s, j, bone, k):
    x, y, z = j
    s.ell((x, .032, z + .012), (.026*k, .024*k, .030*k), bone, .018, .012, (0,-.3,1), side=True)
    for dx, dz in ((-.020,.030), (-.0075,.044), (.0075,.044), (.020,.030)):
        s.ell((x + dx*k, .019, z + dz*k + .006), (.0105*k, .0155*k, .0195*k), bone, .006, .008, (0,-.2,1), side=True)

def cervid(calf=0):
    J = dict(pelvis=(0,1.20,-.62), spine=(0,1.20,-.24), chest=(0,1.19,.14), neck=(0,1.26,.46), neck2=(0,1.50,.66), head=(0,1.72,.82), jaw=(0,1.66,.86),
      ear=(.062,1.785,.80), tail1=(0,1.23,-.86), tail2=(0,1.17,-.90), tail3=(0,1.12,-.915), tail4=(0,1.08,-.92), tailE=(0,1.05,-.925),
      scap=(.085,1.27,.34), hum=(.115,.98,.47), rad=(.115,.80,.29), mcp=(.105,.435,.33), pto=(.103,.10,.335), ptE=(.103,.02,.385),
      fem=(.110,1.12,-.62), tib=(.135,.80,-.47), met=(.115,.545,-.80), toe=(.108,.10,-.745), toE=(.108,.02,-.69))
    s = S(J); D = (0,-1,-.1); B = (0,-.15,-1)
    s.ell((0,1.06,.22), (.175,.265,.38), 'torso', .08, .030, (0,-.35,-1), rot=-.05)
    s.ell((0,1.03,-.20), (.195,.235,.42), 'torso', .09, .028, (0,-.3,-1), rot=-.05)
    s.ell((0,1.10,-.62), (.160,.195,.26), 'torso', .09, .026, (0,-.5,-1))
    s.cone((0,1.245,.34), (0,1.215,-.60), .085, .085, 'torso', .09, .032, B)
    s.cone((0,1.12,.40), (0,1.42,.61), .170, .105, ('chest','neck'), .10, .055, (0,-.8,-.7), sx=.72)
    s.cone((0,1.42,.61), (0,1.69,.79), .100, .070, ('neck','neck2'), .07, .042, (0,-.8,-.7), sx=.80)
    s.ell((0,1.735,.845), (.062,.062,.088), 'head', .04, .014, (0,.1,-1), rot=-.35)
    s.ell((.030,1.690,.870), (.034,.050,.070), 'head', .035, .012, (.2,-.4,-1), rot=-.5, side=True)
    s.cone((0,1.715,.915), (0,1.612,1.105), .050, .0335, 'head', .035, .008, (0,.4,-1), sx=.86)
    s.ell((0,1.605,1.122), (.031,.027,.026), 'head', .018, .002, (0,.4,-1))
    s.cone((0,1.640,.880), (0,1.565,1.075), .032, .021, 'jaw', .020, .008, (0,-.3,-1), sx=.9)
    s.ell((.043,1.752,.905), (.020,.017,.027), 'head', .02, .006, (0,.2,-1), rot=-.4, side=True)
    e0 = v(*J['ear']); e1 = e0 + v(.075,.055,-.030); et = e0 + v(.150,.085,-.055)
    s.cone(e0, e1, .024, .037, 'ear', .02, .014, (.8,.5,-.2)); s.cone(e1, et, .037, .008, 'ear', .015, .012, (.8,.5,-.2))
    s.cuts.append(dict(t='c', a=e0 + v(.028,.020,.026), b=et + v(-.02,-.004,.022), ra=.020, rb=.010, sx=1., side=True))
    s.cone('tail1','tail3', .032, .026, 'tail1', .03, .040, (0,-1,-.2)); s.cone('tail3','tailE', .024, .010, 'tail3', .02, .035, (0,-1,-.1))
    s.cone('scap','hum', .080, .078, 'scap', .12, .028, (0,-.8,-.5), sx=.62); s.cone('hum','rad', .076, .060, 'hum', .10, .022, (0,-.8,-.5), sx=.7)
    s.cone('rad', (.108,.62,.315), .052, .034, 'rad', .04, .014, D); s.cone((.108,.62,.315), 'mcp', .034, .0285, 'rad', .02, .010, D)
    s.ell('mcp', (.0285,.040,.033), 'rad', .02, .008, D, side=True)
    s.cone('mcp','pto', .0230, .0215, 'mcp', .02, .010, D); s.ell('pto', (.026,.030,.030), 'mcp', .02, .010, D, side=True)
    for dx in (-.0135, .0135): s.cone((.103+dx,.075,.350), (.103+dx,.018,.385), .0165, .0195, 'pto', .008, 0, D)
    s.cone('fem','tib', .165, .100, 'fem', .10, .026, (0,-.7,-.7), sx=.52); s.cone((.115,1.05,-.74), (.130,.76,-.62), .105, .055, 'fem', .08, .028, (0,-.8,-.6), sx=.55)
    s.cone('tib', (.123,.66,-.655), .078, .044, 'tib', .06, .018, (0,-.8,-.6), sx=.7); s.cone((.123,.66,-.655), 'met', .042, .030, 'tib', .03, .012, (0,-.8,-.6))
    s.ell((.115,.555,-.815), (.026,.042,.034), 'met', .02, .009, D, side=True)
    s.cone('met','toe', .0290, .0230, 'met', .02, .011, D); s.ell('toe', (.027,.031,.031), 'met', .02, .010, D, side=True)
    for dx in (-.0135, .0135): s.cone((.108+dx,.075,-.730), (.108+dx,.018,-.695), .0165, .0195, 'toe', .008, 0, D)
    def patterns(V, N, P, fur):
        x, y, z = P.T; top = N[:, 1]
        neckt = smooth(.24, .62, z + (y - 1.2) * .25) * smooth(.90, 1.15, y); head = smooth(.78, .86, z) * (y > 1.5)
        dark = neckt * .85 * (1 - head*.45); dark = np.maximum(dark, smooth(.80,.62,y)*.75); dark = np.maximum(dark, smooth(.3,1.,top)*.25*(y > 1))
        belly = smooth(.98, .84, y) * smooth(.1,-.7,top) * (np.abs(z) < .6); dark = np.maximum(dark, belly*.8)
        rump = smooth(.205, .150, np.linalg.norm((P - v(0,1.14,-.86)) * v(1.0,.85,1.25), axis=1)); light = rump * 1.
        light = np.maximum(light, smooth(1.60,1.585,y)*(z>1.03)*.5); dark *= 1 - rump
        ey = np.linalg.norm(P - v(.057,1.735,.925), axis=1); tan = smooth(.05,.03,ey)*.5 + smooth(.8,.3,x*10)*0
        nose = smooth(.036,.028, np.linalg.norm((P - v(0,1.608,1.130))*v(1,1,1.0), axis=1)) * (N[:,2] > .15); rim = smooth(.024,.018,ey)
        hoof = (y < .070) * 1.; bare = np.maximum.reduce([nose, rim, hoof]); gloss = np.maximum.reduce([nose*.7, rim*.4, hoof*.35])
        fur = fur * (1 - bare) * (1 - .7*smooth(.04,.02,ey)); dark = np.where(bare > .4, 1., dark); light *= 1 - bare
        return np.stack([dark, light, np.clip(tan, 0, 1)], -1), fur, gloss
    torso = lambda z: (smooth(-.22,-.52,z), 1 - smooth(-.22,-.52,z) - smooth(-.10,.22,z), smooth(-.10,.22,z))
    m = build(s, .0065, .022, patterns, torso); m['lock'] = np.zeros(len(m['pos']), bool)
    eyes(m, (.0505,1.735,.9230), .0190, 1.15)
    ant = dict(m); ant = {k: q.copy() for k, q in m.items()}
    for sg in (1, -1):       # 公鹿角：主幹後掠，再向前分叉
        beam = [(.035,1.785,.85),(.10,1.88,.78),(.21,2.04,.64),(.31,2.22,.54),(.36,2.41,.53),(.335,2.57,.61)]
        f = lambda q: [(a*sg, b, c) for a, b, c in q]
        pt = [0, .35, .35, 0]; fl = [0, 0, 1, .3]
        tube(ant, f(beam), [.030,.027,.024,.021,.016,.004], 'head', pt, fl, 7)
        for q, r in (([(.055,1.82,.835),(.10,1.80,.98),(.13,1.87,1.12)], .016), ([(.115,1.93,.77),(.17,1.93,.93),(.20,2.02,1.05)], .015),
                     ([(.23,2.07,.62),(.30,2.10,.75),(.33,2.19,.84)], .014), ([(.32,2.25,.54),(.40,2.33,.64),(.42,2.44,.70)], .013), ([(.355,2.41,.53),(.41,2.51,.45),(.42,2.60,.43)], .012)):
            tube(ant, f(q), [r, r*.8, r*.2], 'head', pt, fl, 5)
    return s, m, 1.30, ant

def ursine():
    J = dict(pelvis=(0,.90,-.62), spine=(0,.93,-.22), chest=(0,.94,.18), neck=(0,.95,.56), neck2=(0,.97,.74), head=(0,.98,.90), jaw=(0,.90,.96),
      ear=(.115,1.105,.905), tail1=(0,.93,-.93), tail2=(0,.89,-.97), tail3=(0,.86,-.985), tail4=(0,.84,-.99), tailE=(0,.82,-.995),
      scap=(.13,1.10,.36), hum=(.185,.80,.50), rad=(.190,.52,.36), mcp=(.180,.165,.42), pto=(.180,.065,.45), ptE=(.18,.03,.58),
      fem=(.150,.84,-.62), tib=(.200,.50,-.47), met=(.175,.175,-.70), toe=(.175,.060,-.60), toE=(.175,.03,-.46))
    s = S(J); D = (0,-1,-.15); B = (0,-.2,-1)
    s.ell((0,.80,.18), (.265,.330,.44), 'torso', .12, .075, (0,-.6,-1)); s.ell((0,.78,-.24), (.290,.320,.50), 'torso', .14, .075, (0,-.6,-1))
    s.ell((0,.80,-.64), (.250,.290,.32), 'torso', .14, .075, (0,-.8,-1)); s.ell((0,1.09,.30), (.120,.150,.24), 'torso', .12, .085, (0,-.4,-1))
    s.cone((0,.92,.42), (0,.965,.84), .245, .165, ('chest','neck'), .12, .075, (0,-.6,-1), sx=.86)
    s.cone((0,.95,.74), (0,.985,.92), .170, .130, ('neck','neck2'), .10, .065, (0,-.5,-1))
    s.ell((0,1.010,.985), (.128,.105,.130), 'head', .06, .036, (0,.1,-1)); s.ell((.075,.955,.950), (.075,.085,.090), 'head', .06, .050, (.6,-.4,-.8), side=True)
    s.ell((0,1.000,1.085), (.070,.055,.060), 'head', .05, .016, (0,.2,-1))
    s.cone((0,.968,1.090), (0,.940,1.245), .066, .045, 'head', .04, .010, (0,.2,-1), sx=.95); s.ell((0,.957,1.282), (.029,.024,.020), 'head', .018, 0, (0,0,-1))
    s.cone((.035,.905,.98), (.014,.872,1.180), .040, .022, 'jaw', .025, .020, (0,-.4,-1)); s.ell((0,.870,1.190), (.024,.018,.026), 'jaw', .02, .012, (0,-.4,-1))
    e0 = v(*J['ear']); s.cone(e0 + v(-.01,-.03,0), e0 + v(.012,.022,.0), .040, .038, 'ear', .03, .030, (0,1,-.3))
    s.cuts.append(dict(t='e', c=e0 + v(.012,.022,.040), r=v(.024,.030,.026), rot=0, yaw=0))
    s.cone('tail1','tailE', .05, .03, 'tail1', .06, .05, (0,-1,-.2))
    s.cone('scap','hum', .150, .145, 'scap', .12, .075, (0,-.9,-.5), sx=.70); s.cone('hum','rad', .140, .110, 'hum', .10, .070, (0,-.9,-.4), sx=.82)
    s.cone('rad','mcp', .108, .076, 'rad', .06, .060, D); s.cone('mcp','pto', .076, .064, 'mcp', .04, .035, D)
    s.cone('fem','tib', .215, .145, 'fem', .14, .070, (0,-.9,-.5), sx=.66); s.cone('tib','met', .130, .080, 'tib', .08, .060, (0,-.9,-.3), sx=.85)
    s.cone('met','toe', .074, .060, 'met', .05, .035, D)
    for (x,_,z), b, L in ((J['pto'],'pto',.030), (J['toe'],'toe',.022)):
        s.ell((x,.055,z+.045), (.078,.050,.095), b, .04, .025, (0,-.3,1), side=True)
        for dx, dz in ((-.054,.100),(-.027,.122),(0,.130),(.027,.122),(.054,.100)): s.ell((x+dx,.032,z+dz), (.0165,.026,.032), b, .012, .014, (0,-.2,1), side=True)
    def patterns(V, N, P, fur):
        x, y, z = P.T; top = N[:, 1]
        dark = np.maximum(smooth(.62,.35,y)*.95, smooth(.4,-.6,top)*.45); hd = z > .86
        light = smooth(.0,.9,top)*.55*(z < .75)*(y > .8); light = np.maximum(light, smooth(1.04,1.12,z)*.45*hd)
        tan = smooth(.70,.95,y)*.6 + hd*.3
        nose = smooth(.036,.027, np.linalg.norm((P - v(0,.957,1.285)), axis=1)); ey = np.linalg.norm(P - v(.058,1.012,1.108), axis=1); rim = smooth(.022,.015,ey)
        inside = (z > .99) & (z < 1.24) & (((N[:,1] < -.35) & (y > .890) & (y < .945) & (x < .035)) | ((N[:,1] > .35) & (y < .915) & (y > .86) & (x < .032) & (z > 1.03)))
        bare = np.maximum.reduce([nose, rim, inside*1.]); gloss = np.maximum.reduce([nose*.8, rim*.5, inside*.6])
        fur = fur*(1-bare)*(1-.7*smooth(.05,.022,ey)); dark = np.where(bare > .4, 1., dark); light = light*(1-bare); tan = np.where(inside, 1., tan*(1-bare))
        return np.stack([dark, light, np.clip(tan,0,1)], -1), fur, gloss
    torso = lambda z: (smooth(-.18,-.52,z), 1 - smooth(-.18,-.52,z) - smooth(-.08,.24,z), smooth(-.08,.24,z))
    m = build(s, .0085, .030, patterns, torso); m['lock'] = np.zeros(len(m['pos']), bool)
    eyes(m, (.0560,1.0105,1.1020), .0135, .60)
    for (x,_,z), b in ((J['pto'],'pto'), (J['toe'],'toe')):
        for dx, dz in ((-.054,.100),(-.027,.122),(0,.130),(.027,.122),(.054,.100)):
            for sg, side in ((1,'L'),(-1,'R')):
                L = 1 if b == 'pto' else .55
                tube(m, [((x+dx)*sg,.040,z+dz+.022),((x+dx)*sg,.040,z+dz+.022+.035*L),((x+dx)*sg,.014,z+dz+.022+.066*L)], [.0085,.0068,.001], b+side, [.6,.4,0,0], [0,0,1,.45], 5)
    for sg in (1,-1):
        tube(m, [(.026*sg,.925,1.225),(.028*sg,.905,1.232),(.028*sg,.886,1.226)], [.0075,.0055,.001], 'head', [0,1,0,0], [0,0,1,.55], 5)
        tube(m, [(.021*sg,.880,1.180),(.022*sg,.898,1.186),(.022*sg,.914,1.180)], [.0065,.0050,.001], 'jaw', [0,1,0,0], [0,0,1,.55], 5)
    return s, m, 1.10

def leporid():
    """雪兔（冬毛）：弓背、長後腳、黑耳尖"""
    J = dict(pelvis=(0,.200,-.140), spine=(0,.226,-.060), chest=(0,.190,.050), neck=(0,.206,.108), neck2=(0,.232,.142), head=(0,.262,.172), jaw=(0,.244,.190),
      ear=(.015,.292,.160), tail1=(0,.196,-.205), tail2=(0,.203,-.224), tail3=(0,.207,-.236), tail4=(0,.209,-.246), tailE=(0,.210,-.254),
      scap=(.030,.195,.075), hum=(.038,.148,.100), rad=(.036,.104,.070), mcp=(.032,.040,.092), pto=(.032,.015,.100), ptE=(.032,.006,.120),
      fem=(.044,.185,-.135), tib=(.060,.108,-.060), met=(.055,.058,-.176), toe=(.055,.014,-.088), toE=(.055,.006,-.045))
    s = S(J); D = (0,-1,-.1); B = (0,-.2,-1)
    s.ell((0,.172,.034), (.047,.057,.074), 'torso', .035, .020, B); s.ell((0,.176,-.052), (.054,.061,.092), 'torso', .04, .021, (0,-.35,-1)); s.ell((0,.178,-.134), (.058,.070,.074), 'torso', .04, .021, (0,-.6,-1))
    s.cone((0,.190,.078), (0,.246,.152), .042, .033, ('chest','neck'), .03, .020, (0,-.4,-1))
    s.ell((0,.266,.180), (.0265,.0275,.036), 'head', .018, .009, (0,.1,-1), rot=-.25); s.ell((.012,.252,.200), (.015,.017,.022), 'head', .014, .008, (.4,-.3,-1), side=True)
    s.ell((0,.2535,.2165), (.0150,.0145,.0165), 'head', .012, .004, (0,.2,-1)); s.ell((0,.241,.203), (.011,.009,.017), 'jaw', .008, .005, (0,-.4,-1))
    e0 = v(*J['ear']); e1 = e0 + v(.010,.050,-.018); et = e0 + v(.017,.098,-.040)
    s.cone(e0 + v(0,-.008,0), e1, .0085, .0125, 'ear', .010, .005, (0,1,-.3)); s.cone(e1, et, .0125, .0042, 'ear', .008, .005, (0,1,-.3))
    s.cuts.append(dict(t='c', a=e0 + v(.007,.018,.004), b=et + v(.004,-.016,.007), ra=.0072, rb=.0040, sx=1., side=True))
    s.ell((0,.207,-.222), (.019,.021,.026), 'tail1', .016, .020, (0,.2,-1))
    s.cone('scap','hum', .026, .021, 'scap', .03, .017, (0,-.8,-.5), sx=.7); s.cone('hum','rad', .019, .0145, 'hum', .025, .014, (0,-.8,-.4), sx=.8); s.cone('rad','mcp', .0125, .0088, 'rad', .012, .008, D); s.cone('mcp','pto', .0088, .0090, 'mcp', .008, .006, D)
    s.ell((.032,.0110,.110), (.0108,.0105,.0175), 'pto', .008, .006, (0,-.2,1), side=True)
    s.cone('fem','tib', .050, .029, 'fem', .04, .019, (0,-.7,-.7), sx=.62); s.cone('tib','met', .024, .0125, 'tib', .025, .014, (0,-.7,-.6), sx=.8); s.cone('met','toe', .0125, .0118, 'met', .012, .008, (0,-.4,1))
    s.ell((.055,.0105,-.066), (.0135,.0105,.031), 'toe', .010, .007, (0,-.2,1), side=True)
    def patterns(V, N, P, fur):
        x, y, z = P.T; top = N[:, 1]; et0 = e0 + v(.017,.098,-.040); tipd = np.linalg.norm(P - et0, axis=1)
        dark = smooth(.034,.020,tipd) * (y > .34); ey = np.linalg.norm(P - v(.0245,.2705,.190), axis=1); rim = smooth(.0108,.0078,ey); nose = smooth(.0062,.0045, np.linalg.norm(P - v(0,.2570,.2325), axis=1))
        light = smooth(.0,-.6,top)*.5 + .15; tan = smooth(.24,.29,y)*(z>.12)*.35 + smooth(.4,1,top)*(y>.2)*.18
        inner = (y > e0[1] + .012) & (N[:,2] > .25) & (y < e0[1] + .080); bare = np.maximum.reduce([nose, rim]); gloss = np.maximum(nose*.5, rim*.5); fur = fur*(1-bare)*(1-.6*smooth(.018,.009,ey)); fur = np.where(inner, fur*.35, fur); tan = np.where(inner, .8, tan)
        dark = np.where(bare > .4, 1., dark); return np.stack([dark, light*(1-bare), np.clip(tan*(1-bare),0,.85)], -1), fur, gloss
    torso = lambda z: (smooth(-.075,-.150,z), 1 - smooth(-.075,-.150,z) - smooth(-.030,.045,z), smooth(-.030,.045,z))
    m = build(s, .0017, .0055, patterns, torso); m['lock'] = np.zeros(len(m['pos']), bool); eyes(m, (.0218,.2705,.1895), .0076, 1.25); return s, m, .24

def ovibos():
    """麝牛：肩峰、拖到膝下的長裙毛、中分下彎的角"""
    J = dict(pelvis=(0,1.02,-.66), spine=(0,1.12,-.22), chest=(0,1.14,.20), neck=(0,1.09,.54), neck2=(0,1.02,.74), head=(0,.98,.90), jaw=(0,.865,.945),
      ear=(.165,1.000,.850), tail1=(0,1.06,-.98), tail2=(0,.99,-1.02), tail3=(0,.94,-1.03), tail4=(0,.90,-1.035), tailE=(0,.86,-1.04),
      scap=(.13,1.18,.36), hum=(.175,.86,.47), rad=(.170,.61,.34), mcp=(.155,.31,.385), pto=(.152,.080,.392), ptE=(.152,.02,.45),
      fem=(.150,.98,-.64), tib=(.185,.68,-.50), met=(.165,.40,-.745), toe=(.158,.080,-.690), toE=(.158,.02,-.63))
    s = S(J); D = (0,-1,-.08); K = (0,-1,-.10)
    s.ell((0,.99,.20), (.285,.355,.46), 'torso', .14, .085, (0,-.9,-.6)); s.ell((0,.96,-.24), (.305,.330,.52), 'torso', .16, .085, (0,-.9,-.6)); s.ell((0,.97,-.64), (.275,.310,.33), 'torso', .16, .085, (0,-1,-.6))
    s.ell((0,1.275,.28), (.150,.160,.30), 'torso', .14, .085, (0,-.4,-1)); s.ell((0,1.17,-.55), (.170,.130,.36), 'torso', .14, .070, (0,-.5,-1))
    s.cone((.205,.70,.42), (.228,.665,-.05), .165, .185, 'torso', .14, .190, K, sx=.60); s.cone((.228,.665,-.05), (.205,.71,-.68), .185, .165, 'torso', .14, .190, K, sx=.60)
    s.cone((0,.66,.52), (0,.64,-.58), .155, .155, 'torso', .14, .170, K)
    s.cone((0,1.10,.42), (0,1.00,.80), .270, .185, ('chest','neck'), .14, .100, (0,-1,-.5), sx=.90); s.cone((0,.86,.62), (0,.88,.86), .165, .115, ('neck','neck2'), .10, .120, K)
    s.ell((0,1.000,.945), (.120,.120,.140), 'head', .06, .040, (0,-.3,-1), rot=-.35); s.cone((0,.945,1.010), (0,.805,1.150), .098, .068, 'head', .05, .022, (0,.5,-1), sx=.92); s.ell((0,.800,1.168), (.060,.047,.040), 'head', .025, .008, (0,.4,-1))
    s.cone((0,.850,.985), (0,.775,1.115), .058, .042, 'jaw', .03, .045, (0,-1,-.3)); s.ell((0,1.075,.930), (.105,.055,.100), 'head', .04, .030, (0,.2,-1))
    e0 = v(*J['ear']); s.cone(e0 + v(-.03,.01,.01), e0 + v(.035,-.035,-.045), .030, .018, 'ear', .02, .035, (.6,-.6,-.6))
    s.cone('tail1','tailE', .05, .03, 'tail1', .06, .07, (0,-1,-.2))
    s.cone('scap','hum', .155, .135, 'scap', .12, .085, K, sx=.68); s.cone('hum','rad', .120, .090, 'hum', .08, .060, D, sx=.82); s.cone('rad','mcp', .076, .048, 'rad', .04, .024, D); s.cone('mcp','pto', .043, .040, 'mcp', .02, .016, D)
    s.cone('fem','tib', .190, .120, 'fem', .12, .085, K, sx=.60); s.cone('tib','met', .100, .054, 'tib', .06, .030, D, sx=.80); s.cone('met','toe', .049, .042, 'met', .03, .016, D)
    for b, (x,_,z), dz in (('pto', J['pto'], .055), ('toe', J['toe'], .052)):
        for dx in (-.0235, .0235): s.cone((x+dx,.072,z+dz*.3), (x+dx*1.15,.020,z+dz), .031, .036, b, .012, 0, D)
    def patterns(V, N, P, fur):
        x, y, z = P.T; top = N[:, 1]
        saddle = smooth(1.16,1.27,y) * smooth(-.62,-.40,z) * smooth(.16,-.04,z); leg = smooth(.47,.36,y); light = np.maximum(saddle*.85, leg*.72); light = np.maximum(light, smooth(.86,.80,y)*smooth(1.08,1.14,z)*.45)
        dark = np.maximum(smooth(.98,.62,y)*(1-leg)*.75, smooth(.80,.92,z)*(1-smooth(1.09,1.14,z))*.55); tan = smooth(1.02,1.24,y)*smooth(.62,.2,z)*.75*(1-saddle)
        nose = smooth(.040,.026, np.linalg.norm((P - v(0,.812,1.200))*v(.8,1,1), axis=1)); ey = np.linalg.norm(P - v(.106,.968,1.030), axis=1); rim = smooth(.028,.019,ey); hoof = (y < .066)*1.; bare = np.maximum.reduce([nose, rim, hoof]); gloss = np.maximum.reduce([nose*.7, rim*.5, hoof*.3])
        fur = fur*(1-bare)*(1-.7*smooth(.06,.028,ey)); dark = np.where(bare > .4, 1., dark); light = light*(1-bare); return np.stack([dark, light, np.clip(tan*(1-bare),0,.85)], -1), fur, gloss
    torso = lambda z: (smooth(-.20,-.54,z), 1 - smooth(-.20,-.54,z) - smooth(-.08,.24,z), smooth(-.08,.24,z))
    m = build(s, .0095, .034, patterns, torso); m['lock'] = np.zeros(len(m['pos']), bool); eyes(m, (.0985,.968,1.028), .0185, 1.0)
    for sg in (1, -1):
        pts = [(.012,1.118,.985),(.085,1.118,.990),(.150,1.070,.985),(.196,.965,1.000),(.212,.860,1.040),(.232,.800,1.110),(.258,.812,1.190),(.274,.880,1.245)]; rad = [.060,.058,.050,.040,.034,.027,.017,.003]; n0 = len(m['pos'])
        tube(m, [(a*sg, b, c) for a, b, c in pts], rad, 'head', [0, 1, 0, 0], [0,0,1,.34], 9); k = np.repeat(np.arange(len(pts)), 9)
        m['pat'][n0:, 1] = np.where(k < 5, .62, .2); m['pat'][n0:, 2] = .55; m['pat'][n0:, 0] = np.where(k > 5, .8, np.where(k < 2, .18, 0.))
    return s, m, 1.35

def save(name, s, m, h):
    out = ROOT / 'art/raw'; out.mkdir(parents=True, exist_ok=True)
    J = {}
    for k, p in s.J.items():
        if k == 'tailE' or k + 'L' not in BI and k not in ('ptE','toE'): J[k] = [round(float(q), 4) for q in p]
        else:
            J[k + 'L'] = [round(float(q), 4) for q in p]; J[k + 'R'] = [round(float(-p[0]), 4), round(float(p[1]), 4), round(float(p[2]), 4)]
    meta = dict(name=name, height=h, bones=BONES, joints=J, nv=len(m['pos']), nt=len(m['idx']))
    with open(out / f'{name}.raw', 'wb') as f:
        for k in ('pos','nor','idx','ji','jw','pat','flow'): f.write(m[k].astype({'idx': np.uint32, 'ji': np.uint8}.get(k, np.float32)).tobytes())
        f.write(m['lock'].astype(np.uint8).tobytes())
    (out / f'{name}.json').write_text(json.dumps(meta)); print(name, len(m['pos']), 'verts', len(m['idx']), 'tris')

if __name__ == '__main__':
    for n in sys.argv[1:] or ['wolf', 'deer', 'bear']:
        t = time.time()
        if n == 'wolf': save('wolf', *canine()); save('pup', *canine(1))
        if n == 'deer': s, m, h, a = cervid(); save('deer', s, m, h); save('stag', s, a, h)
        if n == 'bear': save('bear', *ursine())
        if n == 'hare': save('hare', *leporid())
        if n == 'musk': save('musk', *ovibos())
        print(n, f'{time.time()-t:.1f}s')
