"""暴龍（三種體型共用一套骨架與雕塑參數）。成體約 12 公尺；幼龍、少年以同座標雕塑、遊戲中縮放。"""
from sculpt import *

BUILDS = {
 # 頭長 頭高 頭寬 眼 頸粗 軀深 軀寬 小腿長 腿粗 前肢 尾粗 吻高
 'rex_adult': dict(hl=1.17, hd=1.38, hw=1.24, eye=1.0, nk=1.32, td=1.0, tw=1.0, leg=1.0, lt=1.34, arm=1.0, tail=1.12, sn=1.0, brow=1.0, nl=1.0),
 'rex_juv':   dict(hl=.90, hd=.86, hw=.78, eye=1.22, nk=.86, td=.72, tw=.66, leg=1.22, lt=.90, arm=1.35, tail=.80, sn=.92, brow=.45, nl=1.08),
 'raptor':    dict(hl=.80, hd=.74, hw=.66, eye=1.55, nk=.66, td=.60, tw=.56, leg=1.12, lt=.74, arm=2.35, tail=.50, sn=.72, brow=.1, nl=1.0),
 'ornitho':   dict(hl=.50, hd=.52, hw=.44, eye=1.85, nk=.44, td=.66, tw=.58, leg=1.34, lt=.72, arm=2.05, tail=.52, sn=.55, brow=.0, nl=1.30, ny=2.35),
 'rex_baby':  dict(hl=.86, hd=1.26, hw=1.20, eye=2.25, nk=.86, td=.72, tw=.70, leg=1.06, lt=.92, arm=1.45, tail=.70, sn=.92, brow=.12, nl=.92),
}
def rex(name):
    b = BUILDS[name]; mo = Model(name); B = mo.bone
    adult, baby, orn = name=='rex_adult', name=='rex_baby', name=='ornitho'; rap = name in ('raptor','ornitho')
    lt, lg = b['lt'], b['leg']
    # ---- 腿（先決定髖高）
    ank = np.array([.42, .98*lg+.06, -.20]); mtp = np.array([.42, .22, .10]); knee = ank+np.array([.05, 1.0*lg, .80*(.8+.2*lg)]); hip = knee+np.array([-.10, 1.05, -.62])
    dy = hip[1]-3.05
    hipz = hip[2]; ank[2]-=hipz; mtp[2]-=hipz; knee[2]-=hipz; hip[2]=0
    td, tw, nk, tl, nl = b['td'], b['tw'], b['nk'], b['tail'], b['nl']
    Y = lambda y: y+dy
    # 頸與頭的位置
    nb_ = np.array([3.52, 2.75]); hz = 2.75+(3.80-2.75)*nl; hy = 3.52+(4.42-3.52)*b.get('ny',nl)+(.12 if not adult else 0)
    st = [ # y z wt wb hu hd n
     (2.78,-6.75,.02,.02,.025,.025,2),(2.73,-5.7,.075*tl,.075*tl,.09*tl,.09*tl,2),(2.74,-4.55,.135*tl,.14*tl,.17*tl,.17*tl,2),
     (2.82,-3.4,.21*tl,.22*tl,.27*tl,.29*tl,2),(2.93,-2.3,.29*tl,.34*tl,.38*tl,.44*tl,2),(3.06,-1.3,.36*tw,.44*tw,.46*(td*.6+.45),.56*td,2.1),
     (3.17,-.4,.34*tw,.38*tw,.52*(td*.7+.3),.60*td,2.1),(3.19,.45,.41*tw,.50*tw,.50*(td*.7+.3),.80*td,2.1),(3.22,1.25,.48*tw,.72*tw,.50*(td*.7+.3),1.10*td,2.1),
     (3.32,2.05,.44*tw,.70*tw,.50*(td*.7+.3),1.13*td,2.1),(3.50,2.75,.33*nk,.46*tw,.42*(nk*.6+.4),.88*td,2.1),
     (3.52+(hy-3.52)*.47,2.75+(hz-2.75)*.38,.27*nk,.36*nk,.38*nk,.46*nk,2.1),(3.52+(hy-3.52)*.86,2.75+(hz-2.75)*.70,.23*nk,.30*nk,.34*nk,.36*nk,2.1),(hy,hz+.06,.20*nk,.25*nk,.25*nk,.27*nk,2.1)]
    st = [(Y(s[0]),)+s[1:] for s in st]
    sp = [('tail6',.3),('tail5',1),('tail4',2),('tail3',3),('tail2',4),('tail1',5),('pelvis',6.1),('spine1',7.5),('chest',9),('neck1',10.3),('neck2',11.2),('neck3',12.1),('head',13)]
    B('root',None,(0,hip[1],0)); B('pelvis','root',(0,Y(3.15),0))
    for i,(z,y) in enumerate([(-.85,3.1),(-1.8,2.99),(-2.85,2.87),(-3.95,2.78),(-5.1,2.73),(-5.95,2.74)]): B(f'tail{i+1}','pelvis' if i==0 else f'tail{i}',(0,Y(y),z))
    B('spine1','pelvis',(0,Y(3.15),.5)); B('chest','spine1',(0,Y(3.2),1.5)); B('neck1','chest',(0,Y(3.46),2.55))
    B('neck2','neck1',(0,Y(3.52+(hy-3.52)*.28),2.75+(hz-2.75)*.3)); B('neck3','neck2',(0,Y(3.52+(hy-3.52)*.6),2.75+(hz-2.75)*.58))
    B('head','neck3',(0,Y(hy-.03),hz-.02))
    mo.loft(st, sp, k=.1, soft=1.4)
    # 尾基肌（尾股肌）與腰帶
    mo.cone((.22*tw,Y(2.80),.05),(.10*tl,Y(2.72),-2.3),.36*tl,.16*tl,[('tail1',0)] and 'tail1',k=.35)
    mo.ell((.28*tw,Y(3.32),-.05),(.20*tw,.30*td,.62),'pelvis',k=.3)
    # 肩、胸
    mo.ell((.36*tw,Y(2.95),2.42),(.22*tw,.42*td,.36),'chest',k=.3)
    mo.ell((.0,Y(3.2-.72*td),2.2),(.34*tw,.30*td,.55),'chest',k=.3)
    # ---- 腿
    for n,p,pr in (('femur.L',hip,'pelvis'),('tibia.L',knee,'femur.L'),('meta.L',ank,'tibia.L'),('toe.L',mtp,'meta.L')):
        B(n,pr,p)
    for n,p,pr in (('femur.R',hip,'pelvis'),('tibia.R',knee,'femur.R'),('meta.R',ank,'tibia.R'),('toe.R',mtp,'meta.R')):
        B(n,pr,p*np.array([-1,1,1]))
    fa = math.degrees(math.atan2(knee[2]-hip[2], hip[1]-knee[1]))
    mo.ell(hip*.60+knee*.40+np.array([.055*lt,.10,-.08*lt]),(.25*lt,.86,.50*lt),'femur.L',k=.24,R=rot(-fa*.75),soft=1.6)
    mo.cone(hip+[.05*lt,-.02,0],knee,.42*lt,.205*lt,'femur.L',k=.2,flat=.66,soft=1.4)
    mo.ell(knee+[.0,.02,.03],(.185*lt,.24*lt,.21*lt),'femur.L',k=.12)
    mo.cone(knee+[0,-.02,-.02],ank,.225*lt,.098*lt,'tibia.L',k=.14,bulge=.02*lt,flat=.88)
    mo.ell(knee*.68+ank*.32+np.array([.01,.02,-.13*lt]),(.15*lt,.40*lg,.19*lt),'tibia.L',k=.16,R=rot(math.degrees(math.atan2(knee[2]-ank[2],knee[1]-ank[1]))))
    mo.ell(ank+[0,.0,-.015],(.115*lt,.15*lt,.135*lt),'meta.L',k=.09)
    mo.cone(ank,mtp+[0,.03,-.02],.098*lt,.112*lt,'meta.L',k=.1,flat=.95)
    mo.cone(ank+[0,-.05,-.055*lt],mtp+[0,.12,-.10*lt],.045*lt,.04*lt,'meta.L',k=.08)
    mo.ell(mtp+[0,-.03,0],(.17*lt,.13*(lt*.6+.4),.17*lt),'toe.L',k=.1)
    toes = [((.03,-.02,.03),(.05,-.11,.34),(.06,-.125,.60),1.0),((-.09,-.03,.02),(-.19,-.11,.27),(-.23,-.125,.46),.92),((.12,-.03,.0),(.23,-.115,.22),(.29,-.125,.39),.86)]
    for a_,m_,e_,s in toes:
        a_,m_,e_=[mtp+np.array(q)*np.array([1.0*lt+.0,1,.35+.65*lt]) for q in (a_,m_,e_)]; r=.098*lt*s
        a_[1]=max(a_[1],r*.9)
        m_[1]=r*.88; e_[1]=r*.62
        mo.cone(a_,m_,r*1.15,r*.92,'toe.L',k=.05); mo.cone(m_,e_,r*.92,r*.66,'toe.L',k=.035)
        mo.ell(m_+[0,-.01,.02],(r*1.02,r*.86,r*1.2),'toe.L',k=.03)
        d=(e_-m_)/np.linalg.norm(e_-m_); V,Fc=g_cone(e_+d*r*.1+[0,r*.15,0],e_+d*r*2.3+[0,-r*.42,0],r*.52,bend=(0,r*.42,0),nu=7,ns=4,flat=(.8,1)); mo.rigid(V,Fc,'toe.L','claw',uvk=1.2)
    a_=mtp+np.array([-.10,.17,-.09])*lt; e_=a_+np.array([-.06,-.13,-.06])*lt
    mo.cone(a_,e_,.045*lt,.032*lt,'meta.L',k=.04); V,Fc=g_cone(e_,e_+np.array([-.01,-.09,.02])*lt,.026*lt,nu=6,ns=3); mo.rigid(V,Fc,'meta.L','claw')
    # ---- 前肢
    s=b['arm']; sh=np.array([.40*tw+.03,Y(2.78+(1-td)*.25),2.50]); el=sh+np.array([.05,-.34,-.20])*s; wr=el+np.array([-.02,-.12,.27])*s; ha=wr+np.array([-.02,-.08,.10])*s
    for sd,mx in (('.L',1),('.R',-1)):
        q=np.array([mx,1,1]); B('hum'+sd,'chest',sh*q); B('fore'+sd,'hum'+sd,el*q); B('hand'+sd,'fore'+sd,wr*q)
    mo.cone(sh+[-.03,.03,0],el,.115*s,.072*s,'hum.L',k=.09); mo.cone(el,wr,.070*s,.044*s,'fore.L',k=.04); mo.cone(wr,ha,.046*s,.04*s,'hand.L',k=.03)
    for ox,L in ((-.03,.13),(.03,.11)):
        f0=ha+np.array([ox,0,0])*s; f1=f0+np.array([ox*.4,-L*.6,L*.55])*s; mo.cone(f0,f1,.027*s,.021*s,'hand.L',k=.015)
        V,Fc=g_cone(f1,f1+np.array([0,-.085,.015])*s,.019*s,bend=(0,.0,.02*s),nu=6,ns=3); mo.rigid(V,Fc,'hand.L','claw')
    if rap:
        d=(wr-el)/np.linalg.norm(wr-el); a=math.degrees(math.atan2(-d[1],d[2]))
        mo.ell((el+wr)/2+np.array([.05,-.16,-.30]),(.05,.24,.62),'fore.L',k=.05,R=rot(a-26)); mo.ell(sh*.4+el*.6+np.array([.05,-.05,-.18]),(.05,.26,.42),'hum.L',k=.06,R=rot(30))
        mo.ell((0,Y(2.76),-6.1),(.42,.045,1.05),'tail6',k=.05); mo.ell((0,Y(2.76),-5.1),(.26,.06,.9),'tail5',k=.08)
        if not orn: V,Fc=g_cone(mtp+[-.10,-.02,.22],mtp+[-.10,.06,.50],.055,bend=(0,.16,.02),nu=7,ns=4,flat=(.7,1)); mo.rigid(V,Fc,'toe.L','claw')
    # ---- 頭
    hl,hd,hw,sn=b['hl'],b['hd'],b['hw'],b['sn']
    H=Frame((0,Y(hy),hz),rot(7)); HS=lambda x,y,z:(x*hw,y*hd,z*hl)
    sk=[(0,-.06,.17,.23,.21,.24,2.2),(0,.14,.215,.345,.265,.235,2.35),(0,.38,.195,.355,.275,.215,2.5),(0,.62,.140,.268,.24,.20,2.5),(0,.90,.120,.214,.222,.205,2.5),(0,1.16,.112,.190,.196,.210,2.4),(0,1.34,.098,.160,.135,.195,2.3),(0,1.44,.055,.095,.02,.150,2.1)]
    sk=[(y*hd,z*hl,wt*hw,wb*hw,hu*hd*(1 if z<.5 else sn),hd_*hd,n) for y,z,wt,wb,hu,hd_,n in sk]
    mo.loft(sk,'head',k=.14,fr=H,cap=.5)
    mo.ell(HS(.265,-.04,.10),(.105*hw,.20*hd,.17*hl),'head',k=.10,fr=H)         # 顎肌
    mo.ell(HS(.285,-.12,.36),(.07*hw,.075*hd,.16*hl),'head',k=.08,fr=H)         # 顴骨
    for z,r in ((.62,.030),(.76,.034),(.90,.032),(1.03,.028),(1.16,.024)):       # 鼻脊粗糙隆起
        yt=np.interp(z*hl,[q[1] for q in sk],[q[0]+q[4] for q in sk]); mo.ell((0,yt-.006,z*hl),(.055*hw,r*(.4+.6*b['brow']),.075*hl),'head',k=.05,fr=H)
    bw=b['brow']
    mo.ell(HS(.168,.218,.50),(.050*hw,.034*hd*(.4+.6*bw),.105*hl),'head',k=.075,fr=H,R=rot(12))   # 淚骨角
    mo.ell(HS(.195,.205,.24),(.055*hw,.058*hd*(.4+.6*bw),.085*hl),'head',k=.07,fr=H)            # 眶後骨隆起
    mo.ell(HS(.235,.045,.70),(.075*hw,.075*hd,.135*hl),'head',k=.09,op=1,fr=H)   # 眶前窩
    # 眼
    er=.054*b['eye']*(1 if adult else .82); ez=.385 if not baby else .42; ey=.095
    wx=np.interp(ez*hl,[q[1] for q in sk],[q[3]+(q[2]-q[3])*.70 for q in sk]); ec=np.array([wx-er*.42,ey*hd,ez*hl]); R=rot(0,64)
    mo.ell(ec+np.array([er*.75,0,er*.3]),(er*1.12,er*.98,er*1.12),'head',k=er*.6,op=1,fr=H)
    ring=[]
    for i in range(13):
        a=2*math.pi*i/12; q=R@np.array([math.cos(a)*er*1.02,math.sin(a)*er*.80,er*.50]); ring.append((*(ec+q),er*(.27 if math.sin(a)>.2 else .19)))
    mo.tube(ring,'head',k=er*.42,fr=H,n=2)
    # 鼻孔
    mo.ell(HS(.105,.0,1.335),(.030*hw,.021*hd,.036*hl),'head',k=.02,op=1,fr=H,R=rot(25))
    # 口腔（上）
    Pm=len(mo.P); mo.loft([(-.215*hd,z*hl,w*hw*.70,w*hw*.76,hu*hd,.10*hd,2.2) for z,w,hu in ((.24,.27,.02),(.45,.27,.05),(.8,.21,.06),(1.1,.175,.055),(1.30,.13,.03))],'head',k=.03,op=1,fr=H,cap=.4)
    # 下顎（張口 20 度雕塑）
    op=13; J=H.sub(HS(0,-.185,.09),rot(op)); jw=hw*.97
    jd=[(-.095,.0,.24,.21,.09,.12,2.2),(-.10,.14,.285,.235,.115,.135,2.3),(-.10,.42,.240,.185,.10,.115,2.3),(-.10,.78,.178,.135,.095,.10,2.3),(-.10,1.06,.142,.105,.09,.10,2.3),(-.085,1.22,.095,.06,.075,.075,2.2)]
    jd=[(y*hd,z*hl,a*jw,c*jw,u*hd,d*hd,n) for y,z,a,c,u,d,n in jd]
    mo.loft(jd,'jaw',k=.035,fr=J,cap=.5)
    mo.ell((0,-.24*hd,.08*hl),(.19*hw,.13*hd,.30*hl),'head',k=.16,fr=J,soft=2.0)     # 喉
    mo.ell(HS(.15,-.30,.0),(.17*hw,.20*hd,.24*hl),'head',k=.16,fr=H,soft=1.6)
    Pj=len(mo.P); mo.loft([(.01*hd,z*hl,w*jw*.74,w*jw*.62,.09*hd,d*hd,2.2) for z,w,d in ((.30,.25,.03),(.5,.225,.055),(.8,.176,.06),(1.05,.142,.05),(1.15,.10,.03))],'jaw',k=.025,op=1,fr=J,cap=.4)
    Pt=len(mo.P); mo.loft([(-.055*hd,z*hl,w*hw,w*hw,.022*hd,.03*hd,2.2) for z,w in ((.22,.08),(.5,.095),(.8,.075),(1.0,.04))],'jaw',k=.012,fr=J,cap=.6)
    B('jaw','head',J.t)
    # 牙
    tk=1 if adult else (.72 if not baby else .4)
    zs=[] if orn else np.linspace(.46,1.40,13 if adult else 12)
    for i,z in enumerate(zs):
        w=np.interp(z*hl,[q[1] for q in sk],[q[3] for q in sk])*.77; L=(.034+.036*math.exp(-((z-1.02)/.22)**2))*(1 if i%2 else .78)*tk
        if z>1.33: L*=.62
        V,Fc=g_cone((w,-.150*hd,z*hl),(w*.985,-.178*hd-L,z*hl-L*.24),.0225*tk,bend=(0,0,L*.09),nu=6,ns=3,flat=(1.25,.8)); V=(H.R@V.T).T+H.t; mo.rigid(V,Fc,'head','tooth',uvk=1.5)
    for i,z in enumerate([] if orn else np.linspace(.44,1.18,12)):
        w=np.interp(z*hl,[q[1] for q in jd],[q[2] for q in jd])*.74; L=(.026+.018*math.exp(-((z-.9)/.25)**2))*(1 if i%2 else .75)*tk
        V,Fc=g_cone((w,-.045*hd,z*hl),(w*.985,-.010+L*.8,z*hl-L*.22),.020*tk,bend=(0,0,L*.09),nu=6,ns=3,flat=(1.25,.8)); V=(J.R@V.T).T+J.t; mo.rigid(V,Fc,'jaw','tooth',uvk=1.5)
    # 眼球與眼瞼
    EC=H(ec); ER=H.R@R; B('eye.L','head',EC); B('eye.R','head',EC*[-1,1,1]); B('lid.L','head',EC); B('lid.R','head',EC*[-1,1,1])
    V,Fc=g_sphere(EC,er,16,10,hemi=math.pi*.55,R=ER); mo.rigid(V,Fc,'eye.L','eye',uvk=4.5 if adult else 3)
    V,Fc=g_sphere(EC,er*1.045,12,5,hemi=math.pi*.5,R=H.R@R@rot(-108)); mo.rigid(V,Fc,'lid.L','lid')
    mo.eye=dict(R=ER,c=EC,r=er); mo.H,mo.J=H,J
    # ---- 其他設定
    top=Y(hy)+.45*hd; mo.bounds=((-1.1,-.06,-6.9),(1.15,top+.12,hz+1.62*hl)); mo.size=6; mo.blend=.055
    mo.warps=[((0,Y(hy)-.05,hz+.7*hl),1.0,1.75 if adult else 1.9),((.42,.15,mtp[2]+.2),.6,1.35)]
    eyv=(H.R@R)@np.array([0,0,1.]); lidax=(H.R@R)@np.array([1.,0,0])
    mo.meta=dict(**(dict(fur=dict(len=.10,dens=58.,layers=6)) if baby else dict(fur=dict(len=.14,dens=48.,layers=5)) if rap else {}),corner=[round(float(v),3) for v in H((0,-.19*hd,.42*hl))],hip=float(hip[1]),len=float(hz+1.44*hl+6.75),jawOpen=op+7.5,lidAxis=[round(float(v),4) for v in lidax],mouth=[round(float(v),3) for v in H((0,-.22*hd,1.25*hl))],eyeR=er)
    # ---- 細節位移
    ph=H.t
    def detail(p,n):
        z,y=p[:,2],p[:,1]; ax=np.abs(p[:,0])
        dh=np.linalg.norm(p-(H((0,0,.7*hl))),axis=1); hm=1-sstep(.75,1.15,dh); foot=1-sstep(.5,1.1,y)
        f=np.full(len(p),24.,F); f+=hm*14-foot*7
        f=np.where(z<-2.5,f+4,f).astype(F)
        a,c,r=voro(p.astype(F),f); sc=sstep(.02,.30,c-a)*(.75+.5*r)
        big=np.full(len(p),7.5,F); a2,c2,r2=voro(p.astype(F),big); feat=(1-sstep(.10,.34,a2))*(r2>.72)
        fold=1-np.abs(noise(p,(1.6,1.3,7.5),3)*2-1)                              # 垂直皮褶
        neck=sstep(1.9,2.7,z)*(1-hm); arm=np.exp(-((z-1.1)/.6)**2)*np.exp(-((y-Y(2.3))/.6)**2)
        knee_=np.exp(-((y-knee[1])/.35)**2)*(ax>.25)+np.exp(-((y-ank[1])/.22)**2)
        fine=1-np.abs(noise(p,(5,16,5),3)*2-1)
        rib=np.sin(z*17+y*2.2)*np.exp(-((z-1.35)/.75)**2)*np.exp(-((y-Y(3.0))/.42)**2)
        mus=noise(p,1.9,3)
        Dm,_=prim_dt(mo.p[[Pm,Pj]],mo.m[[Pm,Pj]],mo.e,p.astype(F)); k=(1 if not (baby or rap) else .35)*(.12+.88*sstep(0,.03,np.min(np.abs(Dm),1)))
        return k*(sc*.0050*(1+.5*foot)+feat*.010*(1-hm)*(1-foot)+fold**3*(.006+.022*neck+.014*arm)+fine**4*(.006+.018*np.clip(knee_,0,1))+rib*.007)+mus*.03+hm*k*((1-np.abs(noise(p,(9,9,9),3)*2-1))**4*.010)
    mo.detail=detail
    # ---- 膚色
    idx=dict(mu=Pm,mj=Pj,tg=Pt)
    def paint(p,n,ao,cav):
        D,_=prim_dt(mo.p[[Pm,Pj,Pt]],mo.m[[Pm,Pj,Pt]],mo.e,p.astype(F))
        z,y=p[:,2],p[:,1]
        L=(p-H.t)@H.R; lx,ly,lz=np.abs(L[:,0])/hw,L[:,1]/hd,L[:,2]/hl; hm=sstep(-.12,.12,lz)*sstep(3.0,3.4,z)
        n1,n2,n3=noise(p,1.1,4),noise(p,3.2,4),noise(p,9.,4)
        # 背深腹淺：以法線與相對高度混合
        spy=np.interp(z,[s[1] for s in st],[s[0] for s in st]); rel=np.clip((y-spy)/.75,-1.4,1)
        shade=np.clip(.55*rel+.45*n[:,1]+(n1-.5)*.9,-1,1); lg_=sstep(.30,.48,np.abs(p[:,0]))*(1-sstep(Y(2.9),Y(3.3),y)); shade=shade*(1-lg_)+lg_*(.12+.35*n[:,1]+(n1-.5)*.9)
        if adult: dark,midc,light,band=(.105,.082,.062),(.235,.180,.122),(.44,.375,.28),(.060,.048,.040)
        elif orn: dark,midc,light,band=(.16,.13,.10),(.36,.27,.17),(.66,.60,.50),(.075,.060,.050)
        elif rap: dark,midc,light,band=(.055,.048,.045),(.23,.115,.06),(.60,.55,.47),(.035,.032,.032)
        elif baby: dark,midc,light,band=(.20,.135,.085),(.42,.30,.18),(.68,.58,.44),(.10,.065,.045)
        else: dark,midc,light,band=(.13,.115,.07),(.33,.255,.145),(.58,.50,.36),(.062,.050,.038)
        c=mix(mix(light,midc,sstep(-.75,-.05,shade)),dark,sstep(.05,.75,shade))
        # 斑帶：尾與背側清楚，往腹部淡出
        zz=z*(2.5 if adult else 3.3)+(n2-.5)*2.6+(n1-.5)*3.; bnd=sstep(.25,.80,np.sin(zz*1.9)); bnd*=sstep(-.55,.25,rel)*(.62 if adult else .85)*(1-hm*.75)*sstep(.9,1.6,y)
        c=mix(c,band,bnd)
        c*= (1+(n3-.5)*.55)[:,None]*(1+(n2-.5)*.5)[:,None]
        if orn: c=mix(c,(.10,.09,.085),hm*sstep(.62,.85,lz)*.9); c=mix(c,(.30,.34,.38),sstep(3.0,3.5,z)*(1-hm)*.45); c=mix(c,(.62,.58,.50),sstep(-6.0,-6.7,z)*.7)
        elif rap:
            wing=(np.abs(p[:,0])>.30)*(z>1.2)*(y<Y(2.75))*(y>1.5); q=wing*sstep(.3,.6,np.sin(z*16+y*6)*.5+.5); c=mix(c,(.05,.055,.07),wing*.75); c=mix(c,(.62,.60,.55),q*.5); c=mix(c,(.55,.52,.47),sstep(-6.2,-6.7,z)*.8); c=mix(c,(.32,.10,.05),hm*sstep(.02,.16,ly)*.8)
        # 腳：深灰
        c=mix(c,(.105,.092,.080),(1-sstep(.35,1.15,y))*.8)
        # 臉：眉突鏽紅、眼周深、吻部顏色
        e=np.linalg.norm(np.c_[(np.abs(p[:,0])-EC[0]),y-EC[1],z-EC[2]],axis=1)
        crest=hm*sstep(.12,.24,ly)*sstep(.12,.3,lz)*(1-sstep(1.0,1.3,lz))
        if adult: c=mix(c,(.30,.105,.055),crest*(.55+.4*n2))
        c=mix(c,(.045,.036,.032),hm*(1-sstep(er*1.05,er*2.3,e))*.85)
        jaw_l=(p-J.t)@J.R
        c=mix(c,np.array(light)*.9,hm*sstep(.02,-.18,ly)*(1-sstep(.4,1.2,lz))*.35)
        lip=hm*np.exp(-((ly+.205)/.03)**2)*sstep(.2,.4,lz); c=mix(c,(.07,.05,.045),np.clip(lip,0,1)*.7)
        # 口腔與舌
        mouth=(1-sstep(.0,.022,np.minimum(np.abs(D[:,0]),np.abs(D[:,1])))); tg=1-sstep(.002,.012,D[:,2])
        c=mix(c,np.array((.40,.155,.140))*1.0,mouth); c=mix(c,(.52,.235,.215),tg)
        wet=np.maximum(mouth,tg)
        c=c*(.62+.76*cav)[:,None]*(.42+.58*ao)[:,None]
        r=.66-.10*(cav-.5)+(n3-.5)*.12; r=r-.30*wet-hm*.06*(lz>1.2); 
        if baby: r=r+.18*(1-wet)
        return c,r
    mo.paint=paint
    mo.paint_part=lambda nm,p,n: part_paint(mo,nm,p,n,iris=(.62,.34,.06) if not baby else (.42,.27,.10), slit=.38 if not baby else .60, skin=(.10,.075,.055) if adult else (.17,.12,.075))
    return mo

def part_paint(mo,nm,p,n,iris=(.6,.35,.06),skin=(.1,.08,.06),slit=.40):
    m=len(p); q=p*np.where(p[:,:1]<0,-1,1)*np.array([1,1,1]) ; q=np.c_[np.abs(p[:,0]),p[:,1:]]
    if nm=='eye':
        L=(q-mo.eye['c'])@mo.eye['R']/mo.eye['r']; rr=np.hypot(L[:,0],L[:,1])/.74
        a=np.arctan2(L[:,1],L[:,0]); f=noise(np.c_[np.cos(a)*7,np.sin(a)*7,rr*1.5],1.,3)
        c=np.array(iris)[None]*(.55+.9*f)[:,None]*(1.15-.45*sstep(.55,1.,rr))[:,None]
        c=mix(c,(.95,.72,.25),np.exp(-((rr-.42)/.12)**2)*.35)
        pup=1-sstep(.86,1.05,np.sqrt((L[:,0]/slit)**2+(L[:,1]/max(.50,slit))**2)); c=mix(c,(.006,.005,.005),pup)
        c=mix(c,(.03,.022,.018),sstep(.92,1.06,rr)); return c,np.full(m,.06,F)
    if nm=='tooth':
        k=noise(p,30,3); return mix((.62,.52,.36),(.80,.74,.60),k),np.full(m,.28,F)
    if nm in('claw','beak'):
        k=noise(p,(14,14,14),3); return mix((.045,.038,.034),(.13,.11,.092),k),np.full(m,.36,F)
    if nm=='horn':
        k=noise(p,(7,7,7),4); return mix((.20,.165,.125),(.46,.40,.31),k),np.full(m,.48,F)
    if nm=='lid':
        k=noise(p,60,3); return np.array(skin,F)[None]*(.6+.8*k)[:,None],np.full(m,.6,F)
    return np.tile(np.array([[.5,.5,.5]],F),(m,1)),np.full(m,.6,F)

if __name__=='__main__':
    quick='-q' in sys.argv
    for n in [a for a in sys.argv[1:] if a in BUILDS] or BUILDS:
        t=dict(rex_adult=(13500,2048),rex_juv=(11000,1536),rex_baby=(9500,1024),raptor=(6500,1024),ornitho=(6500,1024))[n]
        build(rex(n), t[0], 1024 if quick else t[1], .026 if quick else .017)
