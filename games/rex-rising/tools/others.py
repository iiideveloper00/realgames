"""四足恐龍：三角龍、埃德蒙頓龍、甲龍、阿拉摩龍（雕塑縮成 1/2.4，遊戲裡 S 約 2.4 ＝ 28 公尺）。共用骨架（QUAD），數值各自雕。"""
from sculpt import *
from rex import part_paint

SPEC = {
 'trike': dict(
  st=[(1.42,-3.7,.03,.03,.03,.03,2),(1.55,-2.9,.12,.13,.14,.15,2),(1.80,-2.1,.24,.27,.28,.30,2),(2.08,-1.2,.42,.48,.42,.55,2.1),(2.28,-.3,.62,.74,.48,.80,2.2),(2.32,.7,.72,.98,.50,1.02,2.25),(2.26,1.6,.68,.95,.50,1.02,2.2),(2.08,2.35,.54,.72,.48,.86,2.2),(1.98,2.95,.38,.46,.42,.62,2.1),(1.97,3.35,.32,.36,.36,.46,2)],
  sp=[('tail5',.2),('tail4',.8),('tail3',1.5),('tail2',2.3),('tail1',3.1),('pelvis',4),('spine1',5.3),('chest',6.7),('neck1',7.8),('neck2',8.4),('head',9)],
  tail=[-1.0,-1.65,-2.25,-2.8,-3.3], spine1=(2.3,.45), chest=(2.2,1.5), neck1=(2.05,2.55), neck2=(2.0,2.95), head=(2.0,3.25),
  hip=(.50,2.10,-.05), knee=(.74,1.30,.38), ank=(.70,.52,-.16), mtp=(.70,.17,.06), hr=(.50,.30,.17,.19),
  sho=(.52,1.80,2.15), elb=(.86,1.12,1.86), wri=(.74,.40,2.10), han=(.74,.16,2.18), fr=(.34,.22,.14,.17), dig=(.30,.10)),
 'edmonto': dict(
  st=[(1.95,-5.9,.03,.03,.04,.04,2),(2.02,-4.7,.08,.08,.17,.17,2),(2.15,-3.4,.15,.16,.31,.31,2),(2.32,-2.1,.25,.28,.44,.46,2),(2.50,-.9,.40,.44,.52,.58,2.1),(2.58,.2,.46,.60,.54,.78,2.1),(2.52,1.25,.48,.76,.52,.98,2.1),(2.40,2.15,.42,.62,.48,.84,2.1),(2.42,2.8,.28,.36,.38,.52,2),(2.66,3.3,.19,.23,.29,.35,2),(2.98,3.72,.15,.18,.23,.26,2),(3.16,4.02,.13,.15,.19,.20,2)],
  sp=[('tail5',.3),('tail4',1.1),('tail3',2),('tail2',2.8),('tail1',3.7),('pelvis',4.8),('spine1',6),('chest',7.2),('neck1',8.4),('neck2',9.6),('head',11)],
  tail=[-.9,-1.8,-2.9,-4.1,-5.2], spine1=(2.6,.6), chest=(2.5,1.7), neck1=(2.45,2.65), neck2=(2.68,3.25), head=(3.14,3.96),
  hip=(.36,2.42,-.05), knee=(.50,1.52,.46), ank=(.46,.66,-.22), mtp=(.46,.19,.06), hr=(.42,.24,.115,.14),
  sho=(.42,2.0,2.10), elb=(.56,1.36,1.80), wri=(.48,.46,2.06), han=(.48,.15,2.14), fr=(.21,.115,.075,.085), dig=(.24,.095)),
 'anky': dict(
  st=[(.80,-3.35,.10,.10,.09,.09,2),(.86,-2.7,.10,.10,.09,.09,2),(.98,-1.9,.18,.20,.17,.18,2),(1.16,-1.1,.38,.42,.26,.34,2.1),(1.32,-.2,.78,.90,.34,.58,2.3),(1.38,.7,.98,1.16,.36,.72,2.4),(1.34,1.5,.92,1.08,.36,.70,2.4),(1.24,2.15,.66,.74,.34,.54,2.3),(1.16,2.6,.42,.46,.29,.36,2.1),(1.13,2.95,.32,.34,.24,.27,2)],
  sp=[('tail5',.2),('tail4',.9),('tail3',1.6),('tail2',2.3),('tail1',3.1),('pelvis',4),('spine1',5.3),('chest',6.5),('neck1',7.6),('neck2',8.4),('head',9)],
  tail=[-.85,-1.45,-1.95,-2.4,-2.85], spine1=(1.35,.4), chest=(1.35,1.3), neck1=(1.24,2.15), neck2=(1.17,2.55), head=(1.13,2.85),
  hip=(.62,1.22,-.05), knee=(.86,.80,.26), ank=(.82,.36,-.12), mtp=(.82,.14,.04), hr=(.34,.22,.145,.155),
  sho=(.62,1.06,1.75), elb=(.98,.72,1.52), wri=(.88,.30,1.70), han=(.88,.13,1.76), fr=(.26,.17,.12,.14), dig=(.20,.085)),
 'titan': dict(
  st=[(1.05,-6.3,.015,.015,.018,.018,2),(1.24,-5.2,.045,.045,.055,.055,2),(1.48,-4.0,.10,.11,.13,.13,2),(1.72,-2.8,.18,.20,.23,.24,2),(1.95,-1.7,.30,.34,.36,.38,2),(2.15,-.7,.50,.58,.48,.58,2.1),(2.25,.2,.66,.82,.54,.82,2.1),(2.28,1.1,.70,.92,.54,.92,2.1),(2.34,1.9,.58,.74,.50,.78,2.1),(2.54,2.5,.36,.46,.40,.54,2.1),(2.84,3.1,.24,.29,.29,.33,2),(3.28,3.8,.17,.20,.21,.23,2),(3.74,4.5,.135,.155,.165,.175,2),(4.12,5.1,.115,.13,.135,.14,2),(4.32,5.5,.10,.115,.12,.12,2)],
  sp=[('tail5',.4),('tail4',1.3),('tail3',2.3),('tail2',3.2),('tail1',4.2),('pelvis',5.4),('spine1',6.6),('chest',7.8),('neck1',9.7),('neck2',12),('head',14)],
  tail=[-1.1,-2.1,-3.1,-4.2,-5.3], spine1=(2.3,.6), chest=(2.3,1.7), neck1=(2.62,2.6), neck2=(3.42,4.0), head=(4.30,5.46),
  hip=(.42,2.05,-.10), knee=(.54,1.15,.14), ank=(.52,.42,-.04), mtp=(.52,.16,.04), hr=(.48,.29,.205,.235),
  sho=(.50,1.95,1.92), elb=(.64,1.16,1.76), wri=(.57,.50,1.88), han=(.57,.16,1.92), fr=(.34,.22,.165,.19), dig=(.07,.085)),
}
def quad(name):
    q=SPEC[name]; mo=Model(name); B=mo.bone; st=q['st']; A=lambda k: np.array(q[k],float)
    zz=[s[1] for s in st]; yy=lambda z: float(np.interp(z,zz,[s[0] for s in st])); wd=lambda z,i: float(np.interp(z,zz,[s[i] for s in st]))
    hip,knee,ank,mtp,sho,elb,wri,han=[A(k) for k in ('hip','knee','ank','mtp','sho','elb','wri','han')]
    B('root',None,(0,hip[1],0)); B('pelvis','root',(0,yy(0),0))
    for i,z in enumerate(q['tail']): B(f'tail{i+1}','pelvis' if i==0 else f'tail{i}',(0,yy(z)+.03,z))
    B('spine1','pelvis',(0,*q['spine1'])); B('chest','spine1',(0,*q['chest'])); B('neck1','chest',(0,*q['neck1'])); B('neck2','neck1',(0,*q['neck2'])); B('head','neck2',(0,*q['head']))
    mo.loft(st,q['sp'],k=.1,soft=1.4)
    for sd,m in (('.L',1),('.R',-1)):
        M_=np.array([m,1,1]); B('femur'+sd,'pelvis',hip*M_); B('tibia'+sd,'femur'+sd,knee*M_); B('meta'+sd,'tibia'+sd,ank*M_); B('toe'+sd,'meta'+sd,mtp*M_)
        B('hum'+sd,'chest',sho*M_); B('fore'+sd,'hum'+sd,elb*M_); B('wrist'+sd,'fore'+sd,wri*M_); B('hand'+sd,'wrist'+sd,han*M_)
    a,b,c,d=q['hr']; ang=lambda u,v: math.degrees(math.atan2(v[2]-u[2],u[1]-v[1])); L=lambda u,v: np.linalg.norm(v-u)
    mo.ell(hip*.6+knee*.4+[0,.10,-.06],(a*.62,L(hip,knee)*.72,a*1.12),'femur.L',k=.28,R=rot(-ang(hip,knee)*.7),soft=1.6)
    mo.cone(hip+[.02,0,0],knee,a*.92,b,'femur.L',k=.2,flat=.72,soft=1.4); mo.ell(knee,(b*.95,b*1.1,b),'femur.L',k=.12)
    mo.cone(knee,ank,b*1.02,c,'tibia.L',k=.14,bulge=b*.12,flat=.9); mo.ell(knee*.66+ank*.34+[0,0,-b*.45],(b*.7,L(knee,ank)*.34,b*.8),'tibia.L',k=.15)
    mo.cone(ank,mtp+[0,.02,0],c*1.02,d,'meta.L',k=.1)
    a,b,c,e=q['fr']
    mo.ell(sho*.62+elb*.38+[-.04,.10,.06],(a*.66,L(sho,elb)*.75,a*1.1),'hum.L',k=.26,R=rot(-ang(sho,elb)*.7),soft=1.5)
    mo.cone(sho,elb,a*.9,b*1.05,'hum.L',k=.18,flat=.75,soft=1.3); mo.cone(elb,wri,b*1.05,c,'fore.L',k=.12,bulge=b*.10); mo.cone(wri,han+[0,.02,0],c,e,'wrist.L',k=.08)
    ln,tr=q['dig']
    def foot(p,r,bone,n,k=1.):
        mo.ell(p+[0,-p[1]*.38,.0],(r*1.12,p[1]*.72,r*1.16),bone,k=.06)
        for t in (np.linspace(-1,1,n)):
            an=t*.85; dr=np.array([math.sin(an),0,math.cos(an)]); u=p+dr*r*.6; v=p+dr*(ln*k*(1-.18*abs(t))+r*.35); u[1]=p[1]*.55; v[1]=tr*.72
            mo.cone(u,v,tr*1.12,tr*.86,bone,k=.05)
            V,Fc=g_sphere(v+dr*tr*.45+[0,-.004,0],tr*.80,8,5,squash=(1,1,1)); V[:,1]=np.maximum(V[:,1]*.86,.004); mo.rigid(V,Fc,bone,'claw')
    foot(mtp,d,'toe.L',3 if name!='anky' else 4); foot(han,e,'hand.L',4 if name=='trike' else 3 if name=='edmonto' else 4,.72)
    # ---- 頭
    if name=='trike':
        H=Frame((0,*q['head']),rot(16)); sk=[(.0,-.10,.34,.36,.32,.36,2.2),(.02,.25,.33,.42,.34,.36,2.3),(.0,.60,.25,.36,.33,.32,2.3),(-.03,.95,.15,.24,.28,.26,2.2),(-.10,1.25,.075,.12,.22,.20,2.1),(-.20,1.48,.035,.05,.13,.13,2)]
        mo.loft(sk,'head',k=.14,fr=H,cap=.5)
        fr_=H.sub((0,.34,-.28),rot(-70)); mo.ell((0,.42,0),(.93,.86,.095),'head',k=.14,fr=fr_,soft=.7)
        mo.ell((0,.30,-.05),(.16,.66,.09),'head',k=.12,fr=fr_)
        mo.ell((.46,.62,.10),(.22,.28,.07),'head',k=.12,op=1,fr=fr_); mo.ell((.42,.55,-.13),(.30,.36,.06),'head',k=.1,op=1,fr=fr_)
        for i in range(10):
            an=math.radians(-28+i*12.6); c0=np.array([math.cos(an)*.90,.42+math.sin(an)*.83,0]); o=np.array([math.cos(an),math.sin(an),0]); mo.ell(c0+o*.02,(.085,.075,.075),'head',k=.05,fr=fr_)
        mo.ell((.34,-.14,.38),(.13,.14,.19),'head',k=.10,fr=H); mo.cone((.38,-.16,.24),(.52,-.24,.10),.09,.02,'head',k=.06,fr=H)
        mo.ell((.21,.28,.44),(.14,.12,.16),'head',k=.1,fr=H); mo.ell((0,.26,1.02),(.09,.10,.14),'head',k=.07,fr=H)
        mo.ell((.145,-.02,1.02),(.04,.10,.12),'head',k=.05,op=1,fr=H)
        V,Fc=g_cone((.20,.30,.44),(.40,.92,1.18),.128,bend=(.05,-.10,.10),nu=10,ns=7); mo.rigid((H.R@V.T).T+H.t,Fc,'head','horn',uvk=1.2)
        V,Fc=g_cone((0,.26,1.02),(0,.60,1.16),.095,bend=(0,.0,.04),nu=9,ns=4); mo.rigid((H.R@V.T).T+H.t,Fc,'head','horn',mirror=False)
        J=H.sub((0,-.30,.12)); B('jaw','head',J.t); mo.loft([(-.06,-.05,.22,.18,.10,.14,2.2),(-.08,.35,.23,.17,.11,.13,2.2),(-.12,.75,.15,.11,.10,.10,2.2),(-.10,1.08,.075,.05,.10,.08,2),(-.02,1.24,.03,.03,.05,.05,2)],'jaw',k=.025,fr=J,cap=.5)
        ec=(.315,.13,.52); er=.062; ry=72; mouth=(0,-.35,1.45); beak=lambda l:sstep(.98,1.12,l[:,2]); top=3.75; zmax=4.9; xmax=1.1; warp_=((0,2.2,3.7),1.2,1.35)
        pal=dict(dark=(.125,.105,.075),mid=(.255,.205,.135),light=(.44,.385,.285),band=(.085,.065,.048)); tris=(9500,1024)
    elif name=='edmonto':
        H=Frame((0,*q['head']),rot(24)); sk=[(.0,-.08,.12,.15,.17,.19,2.1),(.0,.16,.14,.18,.19,.20,2.2),(-.02,.42,.105,.16,.20,.20,2.2),(-.05,.68,.080,.12,.165,.165,2.1),(-.09,.90,.095,.14,.115,.115,2.2),(-.135,1.08,.145,.175,.06,.075,2.3),(-.17,1.17,.10,.115,.03,.04,2.2)]
        mo.loft(sk,'head',k=.12,fr=H,cap=.5); mo.ell((.12,-.05,.18),(.06,.12,.14),'head',k=.07,fr=H); mo.ell((.10,.12,.32),(.045,.035,.08),'head',k=.05,fr=H)
        mo.ell((.075,.0,.82),(.03,.04,.12),'head',k=.05,op=1,fr=H)
        J=H.sub((0,-.17,.06)); B('jaw','head',J.t); mo.loft([(-.02,-.03,.11,.09,.06,.08,2.1),(-.05,.35,.10,.08,.06,.07,2.1),(-.08,.68,.075,.06,.05,.05,2.1),(-.075,.95,.12,.10,.03,.035,2.3)],'jaw',k=.018,fr=J,cap=.5)
        ec=(.135,.07,.27); er=.045; ry=76; mouth=(0,-.2,1.15); beak=lambda l:sstep(.93,1.02,l[:,2]); top=3.6; zmax=5.3; xmax=.85; warp_=((0,3.0,4.4),.9,1.6)
        pal=dict(dark=(.085,.082,.062),mid=(.225,.185,.115),light=(.50,.44,.33),band=(.055,.05,.042)); tris=(8500,1024)
    elif name=='titan':
        H=Frame((0,*q['head']),rot(34)); sk=[(.0,-.07,.095,.11,.11,.11,2.1),(.02,.09,.12,.135,.135,.12,2.2),(.01,.25,.105,.125,.115,.10,2.2),(-.03,.40,.09,.105,.075,.075,2.3),(-.06,.50,.055,.065,.035,.045,2.2)]
        mo.loft(sk,'head',k=.09,fr=H,cap=.5); mo.ell((0,.13,.22),(.06,.055,.10),'head',k=.06,fr=H); mo.ell((.035,.165,.27),(.02,.022,.03),'head',k=.018,op=1,fr=H)
        J=H.sub((0,-.11,.04)); B('jaw','head',J.t); mo.loft([(-.02,-.03,.095,.08,.04,.06,2.1),(-.03,.18,.10,.085,.04,.055,2.2),(-.04,.36,.075,.06,.03,.035,2.2)],'jaw',k=.014,fr=J,cap=.5)
        ec=(.115,.045,.13); er=.034; ry=78; mouth=(0,-.13,.5); beak=lambda l:l[:,2]*0; top=4.85; zmax=6.25; xmax=1.15; warp_=((0,4.3,5.6),.7,1.9)
        for z in np.arange(-1.6,2.2,.42):
            for xf in (.36,.74): mo.ell((wd(z,2)*xf,yy(z)+wd(z,4)*(1-xf**2.2)**.45,z+xf*.2),(.085,.05,.105),'tail1' if z<-.7 else 'pelvis' if z<.4 else 'spine1' if z<1.4 else 'chest',k=.04)
        pal=dict(dark=(.118,.112,.100),mid=(.225,.205,.172),light=(.44,.40,.325),band=(.080,.074,.066)); tris=(10500,1024)
    else:
        H=Frame((0,*q['head']),rot(14)); sk=[(.0,-.10,.28,.30,.20,.22,2.3),(.0,.20,.33,.35,.21,.22,2.5),(-.02,.45,.25,.28,.18,.19,2.4),(-.07,.66,.17,.19,.12,.13,2.3),(-.11,.76,.09,.10,.05,.07,2.1)]
        mo.loft(sk,'head',k=.12,fr=H,cap=.5)
        for a_,b_,r_ in (((.27,.13,.06),(.50,.20,-.12),.10),((.30,-.10,.10),(.50,-.17,-.02),.085)): mo.cone(a_,b_,r_,.018,'head',k=.05,fr=H)
        for z in (.12,.30,.46):
            for x in (.0,.13,.24): mo.ell((x,.185-x*.25-max(0,z-.3)*.25,z),(.075,.04,.085),'head',k=.025,fr=H)
        J=H.sub((0,-.17,.05)); B('jaw','head',J.t); mo.loft([(-.03,-.02,.22,.18,.05,.07,2.2),(-.05,.35,.19,.15,.05,.06,2.2),(-.06,.62,.10,.07,.04,.04,2.1)],'jaw',k=.02,fr=J,cap=.5)
        ec=(.285,.05,.36); er=.036; ry=68; mouth=(0,-.18,.75); beak=lambda l:sstep(.60,.70,l[:,2]); top=2.05; zmax=3.9; xmax=1.35; warp_=((0,1.05,3.2),.75,1.5)
        # 骨板：沿背部成排，越靠外越尖；尾錘
        for row,(xf,h,sz) in enumerate(((.0,.05,.12),(.30,.09,.15),(.62,.13,.16),(.90,.19,.15))):
            for z in np.arange(-1.7,2.5,.40):
                z=z+(row%2)*.2; w=wd(z,2); hu=wd(z,4)
                if row==0 and z<-1: continue
                x=w*xf; y=yy(z)+hu*(1-min(.999,xf)**2.4)**(1/2.4); s_=sz*(.55+.45*w); 
                if xf>.8: mo.cone((x,y-.02,z+.03),(x+h*1.2*(.6+w*.5),y+h*.55,z-.10),s_*.62,.012,[('chest',0)] and ('tail2' if z<-1.2 else 'tail1' if z<-.7 else 'pelvis' if z<.4 else 'spine1' if z<1.3 else 'chest'),k=.03)
                else: mo.ell((x,y,z),(s_*.62,h*(.7+.5*w),s_*.85),('tail2' if z<-1.2 else 'tail1' if z<-.7 else 'pelvis' if z<.4 else 'spine1' if z<1.3 else 'chest'),k=.025)
        for z in (2.32,2.62):
            for x in (.12,.36): mo.ell((x*(1.1 if z<2.5 else .9),yy(z)+wd(z,4)*(.98 if x<.2 else .62),z),(.12,.07,.11),'neck1',k=.025)
        mo.ell((.17,.80,-3.55),(.27,.17,.32),'tail5',k=.08); mo.ell((0,.80,-3.78),(.18,.15,.20),'tail5',k=.08)
        pal=dict(dark=(.15,.105,.07),mid=(.27,.20,.135),light=(.42,.36,.27),band=(.10,.072,.05)); tris=(9500,1024)
    ec=np.array(ec); R=rot(0,ry); mo.ell(ec+np.array([er*.7,0,er*.2]),(er*1.1,er*.95,er*1.1),'head',k=er*.6,op=1,fr=H)
    ring=[(*(ec+R@np.array([math.cos(t)*er*1.02,math.sin(t)*er*.80,er*.5])),er*(.32 if math.sin(t)>.1 else .22)) for t in np.linspace(0,2*math.pi,13)]
    mo.tube(ring,'head',k=er*.42,fr=H,n=2)
    EC=H(ec); ER=H.R@R
    for n,m in (('eye.L',1),('eye.R',-1),('lid.L',1),('lid.R',-1)): B(n,'head',EC*[m,1,1])
    V,Fc=g_sphere(EC,er,14,8,hemi=math.pi*.55,R=ER); mo.rigid(V,Fc,'eye.L','eye',uvk=3)
    V,Fc=g_sphere(EC,er*1.045,10,4,hemi=math.pi*.5,R=H.R@R@rot(-108)); mo.rigid(V,Fc,'lid.L','lid')
    mo.eye=dict(R=ER,c=EC,r=er); mo.bounds=((-xmax,-.06,st[0][1]-.6),(xmax,top,zmax)); mo.size=5; mo.blend=.055; mo.warps=[warp_]; mo.tris=tris
    lidax=ER@np.array([1.,0,0]); mo.meta=dict(hip=float(hip[1]),len=float(zmax-st[0][1]),jawOpen=0,lidAxis=[round(float(v),4) for v in lidax],mouth=[round(float(v),3) for v in H(mouth)],eyeR=er)
    armour=name=='anky'
    def detail(p,n):
        y,z=p[:,1],p[:,2]; hm=sstep(st[-1][1]-.2,st[-1][1]+.3,z); f=np.full(len(p),18. if name=='trike' else 20.,F)+(hm*8).astype(F)
        a,c,_=voro(p.astype(F),f.astype(F)); sc=sstep(.02,.28,c-a); a2,_,r2=voro(p.astype(F),np.full(len(p),4.6,F)); feat=(1-sstep(.08,.40,a2))*(r2>.45)
        fold=1-np.abs(noise(p,(1.5,1.4,6.5),3)*2-1); fine=1-np.abs(noise(p,(7,7,7),3)*2-1)
        return sc*(.0042 if name!='edmonto' else .003)+feat*(.016 if name in ('trike','titan') else .006)*(1-hm)+fold**3*.018*(1-hm*.7)*(.35 if armour else 1)+fine**4*.012+noise(p,1.9,3)*.03
    mo.detail=detail
    ly_=[s[0] for s in st]; hu_=[s[4] for s in st]; hd_=[s[5] for s in st]
    def paint(p,n,ao,cav):
        y,z=p[:,1],p[:,2]; n1,n2,n3=noise(p,1.0,4),noise(p,3.0,4),noise(p,9.,4); l=(p-H.t)@H.R; hm=sstep(-.05,.15,l[:,2])*sstep(st[-1][1]-.3,st[-1][1]+.1,z)
        sy=np.interp(z,zz,ly_); up=np.interp(z,zz,hu_); dn=np.interp(z,zz,hd_); rel=np.where(y>sy,(y-sy)/up,(y-sy)/dn)
        sh=np.clip(.6*np.clip(rel,-1.2,1)+.4*n[:,1]+(n1-.5)*.9,-1,1); leg=(1-sstep(.55,.85,y/hip[1]))*(np.abs(p[:,0])>.25)
        sh=np.where(leg>0,sh*(1-leg)+leg*(.05+(n1-.5)*.8),sh)
        c=mix(mix(pal['light'],pal['mid'],sstep(-.8,-.1,sh)),pal['dark'],sstep(.1,.85,sh))
        bnd=sstep(.35,.85,np.sin((z*(2.6 if name=='edmonto' else 1.5)+(n2-.5)*2.4+(n1-.5)*3)*1.9))*sstep(-.4,.4,rel)*(.7 if name=='edmonto' else .35); c=mix(c,pal['band'],bnd*(1-hm))
        c=c*(1+(n3-.5)*.55)[:,None]*(1+(n2-.5)*.5)[:,None]
        if name=='trike':
            fl=(p-H.sub((0,.34,-.28),rot(-70)).t)@H.sub((0,0,0),rot(-70)).R; fm=sstep(.12,.35,fl[:,1])*(np.abs(fl[:,2])<.32)*(z>2.0)*(y>2.0); rr=np.hypot(np.abs(fl[:,0])-.44,fl[:,1]-.55)
            c=mix(c,(.40,.135,.06),fm*np.exp(-((rr-.24)/.075)**2)*.8); c=mix(c,(.10,.06,.045),fm*(1-sstep(.10,.20,rr))*.75); c=mix(c,(.52,.42,.28),fm*np.exp(-((rr-.36)/.06)**2)*.5)
        if armour:
            pl=sstep(.35,.8,rel)*sstep(.55,.8,cav); c=mix(c,(.34,.275,.19),pl*.5); c=mix(c,(.30,.24,.165),sstep(-3.1,-3.3,z)*.7)
        e=np.linalg.norm(np.c_[np.abs(p[:,0])-EC[0],y-EC[1],z-EC[2]],axis=1); c=mix(c,(.045,.036,.03),(1-sstep(er*1.1,er*2.4,e))*.8)
        bk=beak(l)*hm*(np.abs(l[:,0])<.5); c=mix(c,(.115,.095,.075),bk*.9); c=mix(c,np.array(pal['dark'])*.75,(1-sstep(.12,.6,y))*.6)
        return c*(.62+.76*cav)[:,None]*(.42+.58*ao)[:,None],.72-.10*(cav-.5)+(n3-.5)*.12-bk*.25
    mo.paint=paint; mo.paint_part=lambda nm,p,n: part_paint(mo,nm,p,n,iris=(.30,.17,.06),skin=pal['dark'],slit=.52)
    return mo
if __name__=='__main__':
    for n in [a for a in sys.argv[1:] if a in SPEC] or SPEC:
        m=quad(n); build(m,m.tris[0],m.tris[1],.026 if '-q' in sys.argv else .018)
