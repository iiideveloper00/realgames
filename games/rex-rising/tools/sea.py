"""滄龍：晚白堊紀內海的頂級掠食者。雕塑空間：軀幹中軸 y=0、頭朝 +z，全長約 11 公尺。"""
from sculpt import *
from rex import part_paint

def mosa(name='mosa'):
    mo=Model(name); B=mo.bone
    st=[(-.62,-6.35,.02,.02,.05,.05,2),(-.46,-5.75,.05,.05,.15,.15,2),(-.22,-5.0,.09,.09,.22,.22,2),(-.06,-4.1,.15,.16,.31,.32,2),(0,-3.0,.25,.27,.42,.43,2),(0,-1.8,.40,.44,.53,.56,2.05),(0,-.5,.56,.62,.62,.68,2.1),(0,.8,.66,.74,.66,.78,2.1),(.0,1.9,.62,.72,.60,.74,2.1),(.04,2.75,.47,.54,.47,.54,2.1),(.08,3.35,.36,.42,.38,.40,2.1)]
    B('root',None,(0,0,0)); B('spine1','root',(0,0,.9)); B('chest','spine1',(0,0,1.9)); B('neck1','chest',(0,.03,2.7)); B('head','neck1',(0,.08,3.30))
    tz=[-.6,-1.6,-2.6,-3.6,-4.5,-5.3]
    for i,z in enumerate(tz): B(f'tail{i+1}','root' if i==0 else f'tail{i}',(0,float(np.interp(z,[s[1] for s in st],[s[0] for s in st])),z))
    sp=[('tail6',.4),('tail5',1.6),('tail4',2.6),('tail3',3.5),('tail2',4.3),('tail1',5.2),('root',6.2),('spine1',7.2),('chest',8.1),('neck1',9.1),('head',10)]
    mo.loft(st,sp,k=.1,soft=1.4)
    # 尾鰭：下葉帶脊椎、上葉為軟組織
    mo.ell((0,-.86,-6.02),(.05,.92,.33),'tail6',k=.14,R=rot(-30)); mo.ell((0,.02,-5.72),(.042,.58,.26),'tail6',k=.14,R=rot(34))
    # 四片鰭肢
    for bn,c,r,ry,rz,pr,root in (('padF',(1.28,-.70,1.50),(.92,.075,.36),24,-28,'chest',(.55,-.35,1.95)),('padB',(.98,-.52,-1.55),(.66,.062,.27),30,-26,'tail1',(.40,-.28,-1.20))):
        for sd,m in (('.L',1),('.R',-1)): B(bn+sd,pr,np.array(root)*[m,1,1])
        mo.ell(c,r,bn+'.L',k=.08,R=rot(0,ry,rz)); mo.cone(root,np.array(root)*.45+np.array(c)*.55,.20,.10,bn+'.L',k=.14,flat=1)
    # 頭
    H=Frame((0,.08,3.30),rot(2)); sk=[(.0,-.10,.30,.38,.34,.32,2.2),(.0,.25,.29,.41,.35,.27,2.3),(-.01,.65,.22,.34,.29,.21,2.3),(-.03,1.05,.155,.25,.215,.185,2.3),(-.05,1.42,.105,.175,.15,.16,2.2),(-.07,1.70,.06,.10,.085,.11,2.1),(-.09,1.82,.02,.03,.03,.05,2)]
    mo.loft(sk,'head',k=.14,fr=H,cap=.6); mo.ell((.30,-.06,.18),(.10,.20,.26),'head',k=.12,fr=H); mo.ell((.215,.215,.50),(.045,.03,.15),'head',k=.10,fr=H)
    mo.ell((.10,.13,1.22),(.022,.02,.05),'head',k=.02,op=1,fr=H)
    ec=np.array([.262,.13,.56]); er=.062; R=rot(0,66); mo.ell(ec+[er*.7,0,er*.2],(er*1.1,er*.95,er*1.1),'head',k=er*.6,op=1,fr=H)
    ring=[(*(ec+R@np.array([math.cos(t)*er*1.02,math.sin(t)*er*.80,er*.5])),er*(.36 if math.sin(t)>.1 else .22)) for t in np.linspace(0,2*math.pi,13)]; mo.tube(ring,'head',k=er*.42,fr=H,n=2)
    Pm=len(mo.P); mo.loft([(-.185,z,w*.74,w*.80,hu,.10,2.2) for z,w,hu in ((.15,.30,.02),(.5,.30,.05),(.95,.22,.06),(1.35,.16,.05),(1.66,.08,.03))],'head',k=.03,op=1,fr=H,cap=.4)
    op=14; J=H.sub((0,-.17,.02),rot(op)); jd=[(-.08,-.02,.27,.23,.08,.12,2.2),(-.09,.22,.33,.26,.10,.14,2.3),(-.09,.6,.28,.21,.09,.12,2.3),(-.09,1.0,.20,.15,.08,.10,2.3),(-.09,1.36,.14,.10,.07,.085,2.3),(-.08,1.62,.07,.045,.055,.055,2.1)]
    mo.loft(jd,'jaw',k=.035,fr=J,cap=.5); mo.ell((0,-.24,.05),(.24,.16,.36),'head',k=.18,fr=J,soft=2.0); mo.ell((.19,-.26,-.02),(.20,.24,.28),'head',k=.16,fr=H,soft=1.6)
    Pj=len(mo.P); mo.loft([(.01,z,w*.74,w*.62,.09,d,2.2) for z,w,d in ((.28,.29,.03),(.55,.27,.055),(.95,.20,.06),(1.3,.145,.05),(1.5,.09,.03))],'jaw',k=.025,op=1,fr=J,cap=.4)
    Pt=len(mo.P); mo.loft([(-.05,z,w,w,.022,.03,2.2) for z,w in ((.2,.09),(.6,.10),(1.0,.075),(1.25,.03))],'jaw',k=.012,fr=J,cap=.6); B('jaw','head',J.t)
    for i,z in enumerate(np.linspace(.42,1.74,15)):
        w=np.interp(z,[q[1] for q in sk],[q[3] for q in sk])*.78; L=.085*(1 if i%2 else .8)*(1-.35*(z>1.6)); V,Fc=g_cone((w,-.14,z),(w*.99,-.16-L,z-L*.30),.026,bend=(0,0,L*.12),nu=6,ns=3); mo.rigid((H.R@V.T).T+H.t,Fc,'head','tooth',uvk=1.4)
    for i,z in enumerate(np.linspace(.40,1.54,14)):
        w=np.interp(z,[q[1] for q in jd],[q[2] for q in jd])*.76; L=.078*(1 if i%2 else .8); V,Fc=g_cone((w,-.04,z),(w*.99,-.01+L,z-L*.28),.025,bend=(0,0,L*.12),nu=6,ns=3); mo.rigid((J.R@V.T).T+J.t,Fc,'jaw','tooth',uvk=1.4)
    EC=H(ec); ER=H.R@R
    for n,m in (('eye.L',1),('eye.R',-1),('lid.L',1),('lid.R',-1)): B(n,'head',EC*[m,1,1])
    V,Fc=g_sphere(EC,er,14,8,hemi=math.pi*.55,R=ER); mo.rigid(V,Fc,'eye.L','eye',uvk=3); V,Fc=g_sphere(EC,er*1.045,10,4,hemi=math.pi*.5,R=H.R@R@rot(-108)); mo.rigid(V,Fc,'lid.L','lid')
    mo.eye=dict(R=ER,c=EC,r=er); mo.bounds=((-2.3,-1.75,-6.9),(2.35,1.45,5.35)); mo.size=6; mo.blend=.06; mo.warps=[((0,.05,4.1),1.1,1.6)]
    lidax=ER@np.array([1.,0,0]); mo.meta=dict(hip=1.0,len=11.6,jawOpen=op+7,lidAxis=[round(float(v),4) for v in lidax],mouth=[round(float(v),3) for v in H((0,-.20,1.6))],eyeR=er)
    def detail(p,n):
        z=p[:,2]; hm=sstep(3.1,3.6,z); f=np.full(len(p),26.,F)+(hm*10).astype(F); a,c,r=voro((p*np.array([1,1,.62])).astype(F),f.astype(F)); sc=sstep(.02,.28,c-a)*(.75+.5*r)
        fold=1-np.abs(noise(p,(1.4,1.2,5.5),3)*2-1); rib=np.sin(z*9)*np.exp(-((z-.8)/1.3)**2)
        D,_=prim_dt(mo.p[[Pm,Pj]],mo.m[[Pm,Pj]],mo.e,p.astype(F)); k=.12+.88*sstep(0,.03,np.min(np.abs(D),1)); return k*(sc*.0048+fold**3*.014*(1-hm)+rib*.006)+noise(p,1.7,3)*.028
    mo.detail=detail
    def paint(p,n,ao,cav):
        D,_=prim_dt(mo.p[[Pm,Pj,Pt]],mo.m[[Pm,Pj,Pt]],mo.e,p.astype(F)); y,z=p[:,1],p[:,2]; n1,n2,n3=noise(p,1.0,4),noise(p,3.0,4),noise(p,9.,4)
        cy=np.interp(z,[s[1] for s in st],[s[0] for s in st]); hu=np.interp(z,[s[1] for s in st],[s[4] for s in st]); sh=np.clip(.65*(y-cy)/hu+.42*n[:,1]+(n1-.5)*.75,-1,1)
        dark,mid,light,band=(.040,.055,.062),(.105,.125,.120),(.56,.55,.48),(.022,.030,.036)
        c=mix(mix(light,mid,sstep(-.55,-.12,sh)),dark,sstep(.0,.6,sh)); bnd=sstep(.2,.8,np.sin(z*3.4+(n2-.5)*4+(n1-.5)*3))*sstep(-.3,.3,sh); c=mix(c,band,bnd*.7); c=mix(c,(.22,.24,.20),sstep(.62,.75,n3)*sstep(-.1,.4,sh)*.4)
        c*=(1+(n3-.5)*.5)[:,None]; e=np.linalg.norm(np.c_[np.abs(p[:,0])-EC[0],y-EC[1],z-EC[2]],axis=1); c=mix(c,(.02,.022,.025),(1-sstep(er*1.05,er*2.2,e))*.85)
        mouth=1-sstep(.0,.022,np.minimum(np.abs(D[:,0]),np.abs(D[:,1]))); tg=1-sstep(.002,.012,D[:,2]); c=mix(c,(.44,.17,.155),mouth); c=mix(c,(.50,.22,.20),tg); wet=np.maximum(mouth,tg)
        return c*(.62+.76*cav)[:,None]*(.45+.55*ao)[:,None],.40-.08*(cav-.5)+(n3-.5)*.1-.10*wet
    mo.paint=paint; mo.paint_part=lambda nm,p,n: part_paint(mo,nm,p,n,iris=(.55,.42,.10),skin=(.03,.035,.04),slit=.42)
    return mo
def croc(name='croc'):
    """古鱷（北鱷）：扁平的身體、背上兩排骨板、側扁的長尾。雕塑比例放大 2.4 倍，遊戲裡 S 約 0.42 ＝ 4.7 公尺。"""
    mo=Model(name); B=mo.bone; k_=2.4
    st=[tuple(v*k_ for v in s[:6])+(s[6],) for s in ((-.03,-2.50,.010,.010,.028,.028,2),(0,-2.15,.020,.026,.088,.060,2),(0,-1.65,.045,.058,.118,.088,2),(0,-1.15,.088,.112,.125,.120,2.1),(0,-.62,.160,.195,.132,.150,2.2),(0,-.1,.245,.300,.145,.185,2.4),(0,.4,.285,.345,.150,.195,2.5),(0,.8,.240,.290,.142,.185,2.4),(.015,1.08,.175,.215,.128,.160,2.3),(.03,1.32,.150,.180,.112,.135,2.3))]
    B('root',None,(0,0,0)); B('spine1','root',(0,0,.7)); B('chest','spine1',(0,0,1.65)); B('neck1','chest',(0,.03,2.4)); B('head','neck1',(0,.07,3.10))
    tz=[-.9,-1.8,-2.7,-3.6,-4.4,-5.2]
    for i,z in enumerate(tz): B(f'tail{i+1}','root' if i==0 else f'tail{i}',(0,0,z))
    mo.loft(st,[('tail6',.4),('tail5',1.0),('tail4',1.7),('tail3',2.4),('tail2',3.1),('tail1',3.8),('root',4.8),('spine1',5.8),('chest',6.8),('neck1',8),('head',9)],k=.1,soft=1.3)
    # 四條往外撐的短腿（骨頭名字沿用鰭肢，游泳程式直接用）
    for bn,rt,kn,ft,r0,r1,pr in (('padF',(.52,-.18,1.75),(1.02,-.30,1.52),(1.10,-.72,1.86),.20,.105,'chest'),('padB',(.52,-.16,-.35),(1.12,-.26,-.10),(1.10,-.74,-.55),.26,.12,'tail1')):
        for sd,m in (('.L',1),('.R',-1)): B(bn+sd,pr,np.array(rt)*[m,1,1])
        rt,kn,ft=map(np.array,(rt,kn,ft)); mo.cone(rt,kn,r0,r1*1.15,bn+'.L',k=.16); mo.cone(kn,ft,r1*1.1,r1*.72,bn+'.L',k=.08)
        for t in (-.8,-.27,.27,.8):
            dr=np.array([.45+.25*abs(t),-.10,1.0*(1 if bn=='padF' else .8)]); dr[0]+=t*.55; dr/=np.linalg.norm(dr); v=ft+dr*.34; mo.cone(ft+dr*.05,v,.058,.036,bn+'.L',k=.05)
            V,Fc=g_cone(v,v+dr*.10+[0,-.03,0],.026,bend=(0,.02,0),nu=6,ns=3); mo.rigid(V,Fc,bn+'.L','claw')
    # 頭：寬而扁，吻端圓鈍，眼睛和鼻孔長在最上面
    H=Frame((0,.07,3.10),rot(1)); sk=[(.0,-.12,.33,.40,.25,.22,2.4),(.0,.28,.37,.46,.22,.18,2.6),(-.02,.72,.26,.35,.16,.14,2.5),(-.05,1.20,.20,.28,.115,.11,2.5),(-.05,1.64,.175,.245,.105,.10,2.4),(-.05,1.94,.125,.17,.10,.09,2.2),(-.07,2.08,.05,.07,.05,.05,2)]
    mo.loft(sk,'head',k=.12,fr=H,cap=.6); mo.ell((.21,.235,.42),(.085,.075,.16),'head',k=.09,fr=H); mo.ell((0,.075,1.86),(.115,.055,.12),'head',k=.07,fr=H); mo.ell((.045,.125,1.90),(.022,.03,.03),'head',k=.018,op=1,fr=H)
    mo.ell((.31,-.03,.02),(.13,.15,.26),'head',k=.14,fr=H)
    ec=np.array([.265,.262,.47]); er=.058; R=rot(0,66); mo.ell(ec+[er*.7,0,er*.2],(er*1.1,er*.95,er*1.1),'head',k=er*.6,op=1,fr=H)
    ring=[(*(ec+R@np.array([math.cos(t)*er*1.02,math.sin(t)*er*.80,er*.5])),er*(.40 if math.sin(t)>.1 else .24)) for t in np.linspace(0,2*math.pi,13)]; mo.tube(ring,'head',k=er*.42,fr=H,n=2)
    Pm=len(mo.P); mo.loft([(-.135,z,w*.72,w*.78,hu,.08,2.3) for z,w,hu in ((.30,.36,.02),(.72,.31,.04),(1.2,.25,.045),(1.64,.215,.04),(1.92,.13,.03))],'head',k=.026,op=1,fr=H,cap=.4)
    op=12; J=H.sub((0,-.14,.06),rot(op)); jd=[(-.05,-.03,.33,.28,.07,.10,2.3),(-.05,.30,.36,.30,.08,.11,2.4),(-.05,.72,.29,.23,.075,.10,2.4),(-.05,1.2,.225,.17,.065,.08,2.4),(-.05,1.60,.195,.14,.06,.07,2.3),(-.05,1.86,.10,.07,.045,.045,2.1)]
    mo.loft(jd,'jaw',k=.03,fr=J,cap=.5); mo.ell((0,-.18,.05),(.28,.14,.34),'head',k=.16,fr=J,soft=2.0)
    Pj=len(mo.P); mo.loft([(.02,z,w*.72,w*.60,.08,d,2.2) for z,w,d in ((.32,.32,.03),(.72,.27,.045),(1.2,.21,.045),(1.58,.17,.04),(1.76,.09,.025))],'jaw',k=.022,op=1,fr=J,cap=.4)
    Pt=len(mo.P); mo.loft([(-.04,z,w,w,.022,.03,2.2) for z,w in ((.3,.13),(.8,.13),(1.3,.09),(1.55,.04))],'jaw',k=.012,fr=J,cap=.6); B('jaw','head',J.t)
    for i,z in enumerate(np.linspace(.50,2.00,17)):
        w=np.interp(z,[q[1] for q in sk],[q[3] for q in sk])*.90; L=(.115 if i in (4,5,12,13) else .065)*(1 if i%2 else .85); V,Fc=g_cone((w,-.095,z),(w*1.02,-.11-L,z-L*.12),.026,bend=(0,0,L*.08),nu=6,ns=3); mo.rigid((H.R@V.T).T+H.t,Fc,'head','tooth',uvk=1.4)
    for i,z in enumerate(np.linspace(.46,1.80,15)):
        w=np.interp(z,[q[1] for q in jd],[q[2] for q in jd])*.88; L=(.105 if i in (3,12) else .058); V,Fc=g_cone((w,.01,z),(w*1.02,.03+L,z-L*.12),.024,bend=(0,0,L*.08),nu=6,ns=3); mo.rigid((J.R@V.T).T+J.t,Fc,'jaw','tooth',uvk=1.4)
    # 背上的骨板：身體四排，到尾巴併成兩排再變一排的尾脊
    for z in np.arange(-5.7,2.7,.27):
        t='tail6' if z<-4.8 else 'tail5' if z<-4.0 else 'tail4' if z<-3.15 else 'tail3' if z<-2.25 else 'tail2' if z<-1.35 else 'tail1' if z<-.45 else 'root' if z<.35 else 'spine1' if z<1.2 else 'chest'
        w=np.interp(z,[s[1] for s in st],[s[2] for s in st]); hu=np.interp(z,[s[1] for s in st],[s[4] for s in st]); yc=np.interp(z,[s[1] for s in st],[s[0] for s in st])
        for xf in ((0,) if z<-3.7 else (.26,.70) if z>-1.2 else (.30,)): x=w*xf; y=yc+hu*(1-xf**2.4)**(1/2.4); h=.085 if z<-1.2 else .062-.02*xf; mo.cone((x,y-.03,z+.07),(x*1.04,y+h,z-.09),.075,.018,t,k=.035,flat=.55)
    EC=H(ec); ER=H.R@R
    for n,m in (('eye.L',1),('eye.R',-1),('lid.L',1),('lid.R',-1)): B(n,'head',EC*[m,1,1])
    V,Fc=g_sphere(EC,er,14,8,hemi=math.pi*.55,R=ER); mo.rigid(V,Fc,'eye.L','eye',uvk=3); V,Fc=g_sphere(EC,er*1.045,10,4,hemi=math.pi*.5,R=H.R@R@rot(-108)); mo.rigid(V,Fc,'lid.L','lid')
    mo.eye=dict(R=ER,c=EC,r=er); mo.bounds=((-1.75,-1.0,-6.3),(1.8,.75,5.45)); mo.size=6; mo.blend=.05; mo.warps=[((0,.05,4.0),1.1,1.6)]
    lidax=ER@np.array([1.,0,0]); mo.meta=dict(hip=1.0,len=11.4,jawOpen=op+6,lidAxis=[round(float(v),4) for v in lidax],mouth=[round(float(v),3) for v in H((0,-.12,1.7))],eyeR=er)
    def detail(p,n):
        z=p[:,2]; hm=sstep(2.9,3.4,z); q=(p*np.array([1,1,.8])).astype(F); a,c,r=voro(q,np.full(len(p),11.,F)); sc=sstep(.02,.24,c-a)*(.7+.5*r); a2,c2,_=voro(q,np.full(len(p),30.,F)); fine=sstep(.02,.25,c2-a2); top=sstep(-.1,.4,n[:,1]); pit=np.abs(noise(p,(11,11,11),3)*2-1)
        D,_=prim_dt(mo.p[[Pm,Pj]],mo.m[[Pm,Pj]],mo.e,p.astype(F)); k=.12+.88*sstep(0,.03,np.min(np.abs(D),1)); return k*(sc*.014*(.45+.55*top)*(1-hm*.6)+fine*.0045+hm*top*(1-pit)**3*.016)+noise(p,1.7,3)*.02
    mo.detail=detail
    def paint(p,n,ao,cav):
        D,_=prim_dt(mo.p[[Pm,Pj,Pt]],mo.m[[Pm,Pj,Pt]],mo.e,p.astype(F)); y,z=p[:,1],p[:,2]; n1,n2,n3=noise(p,1.2,4),noise(p,3.4,4),noise(p,9.,4)
        cy=np.interp(z,[s[1] for s in st],[s[0] for s in st]); hu=np.interp(z,[s[1] for s in st],[s[4] for s in st]); sh=np.clip(.65*(y-cy)/hu+.42*n[:,1]+(n1-.5)*.6,-1,1)
        dark,mid,light,band=(.060,.062,.040),(.150,.142,.088),(.50,.47,.33),(.030,.031,.022)
        c=mix(mix(light,mid,sstep(-.55,-.10,sh)),dark,sstep(.0,.7,sh)); c=mix(c,band,sstep(.25,.8,np.sin(z*2.9+(n2-.5)*2.6))*sstep(-.35,.2,sh)*.72); c=mix(c,(.10,.125,.05),sstep(.56,.72,n2)*sstep(.0,.5,sh)*.55)
        c*=(1+(n3-.5)*.55)[:,None]; e=np.linalg.norm(np.c_[np.abs(p[:,0])-EC[0],y-EC[1],z-EC[2]],axis=1); c=mix(c,(.025,.025,.02),(1-sstep(er*1.05,er*2.0,e))*.8)
        mouth=1-sstep(.0,.022,np.minimum(np.abs(D[:,0]),np.abs(D[:,1]))); tg=1-sstep(.002,.012,D[:,2]); c=mix(c,(.56,.40,.30),mouth); c=mix(c,(.58,.38,.28),tg); wet=np.maximum(mouth,tg)
        return c*(.55+.90*cav)[:,None]*(.45+.55*ao)[:,None],.46-.10*(cav-.5)+(n3-.5)*.1-.10*wet
    mo.paint=paint; mo.paint_part=lambda nm,p,n: part_paint(mo,nm,p,n,iris=(.62,.46,.10),skin=(.05,.05,.035),slit=.24)
    return mo
if __name__=='__main__':
    for n,f,v in (('mosa',mosa,.02),('croc',croc,.019)):
        if n in sys.argv[1:] or not [a for a in sys.argv[1:] if a in ('mosa','croc')]: build(f(),8000 if n=='croc' else 9000,1024,.026 if '-q' in sys.argv else v)
