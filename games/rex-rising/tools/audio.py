"""合成全部聲音：吼叫（聲帶脈衝＋噪音＋共振峰）、腳步、環境、配樂。輸出 public/audio/*.m4a，並量長度與音量。"""
import numpy as np, subprocess, sys, json
from pathlib import Path
from scipy.signal import butter, sosfilt, fftconvolve, iirpeak, lfilter
from concurrent.futures import ThreadPoolExecutor
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/'public/audio'; OUT.mkdir(parents=True,exist_ok=True); SR=32000
def T(s): return np.arange(int(SR*s))/SR
def nz(n,seed=0): return np.random.default_rng(seed).standard_normal(n)
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo/(SR/2),min(.98,hi/(SR/2))],'band',output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,min(.98,f/(SR/2)),output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x)
def env(n,pts): x=np.linspace(0,1,n); return np.interp(x,[p[0] for p in pts],[p[1] for p in pts])
def slow(n,f,seed): m=max(4,int(n/SR*f)+3); return np.interp(np.linspace(0,m-1,n),np.arange(m),np.random.default_rng(seed).uniform(-1,1,m))
def rev(x,dec=1.6,wet=.3,seed=5,dark=2600):
    n=int(SR*dec*1.4); t=np.arange(n)/SR; ir=lp(nz(n,seed)*np.exp(-t*4.6/dec),dark); ir/=np.sqrt((ir**2).sum()); y=np.r_[x,np.zeros(n)]; return y+fftconvolve(y,ir)[:len(y)]*wet
def voice(dur,f0,forms,rough,noise,seed,am=28,sat=2.5,sub=0.):
    """f0、forms 為 (時間比例, 值) 折線；rough 聲門抖動；noise 氣音比例"""
    n=int(SR*dur); f=env(n,f0)*(1+rough*.10*slow(n,9,seed)+rough*.06*slow(n,45,seed+1)); ph=np.cumsum(f)/SR
    p=ph%1; src=(1-p)**3*2-.5; src+=.6*(((ph/2)%1<.5)*1.-.5)*rough+.35*(((ph/3)%1)-.5)*rough
    g=1+rough*.75*np.sin(2*np.pi*np.cumsum(am*(1+.35*slow(n,7,seed+2)))/SR); src=src*g+noise*nz(n,seed+3)*(.45+.55*(p<.35))*g
    out=np.zeros(n); B=512; k=n//B
    for fi,(pts,q,a) in enumerate(forms):   # 逐段換係數、保留濾波狀態
        fr=env(n,pts); zi=np.zeros(2); y=np.empty(n)
        for i in range(k+1):
            s=slice(i*B,min(n,(i+1)*B)); 
            if s.start>=n: break
            b_,a_=iirpeak(min(.95,fr[s.start]/(SR/2)),q); y[s],zi=lfilter(b_,a_,src[s],zi=zi)
        out+=a*y
    out=np.tanh(out*sat/np.max(np.abs(out)+1e-9)*1.4)
    if sub: out+=sub*np.sin(2*np.pi*np.cumsum(f*.5)/SR)*.6
    return out
def fade(x,a=.01,b=.05): n=len(x); e=np.ones(n); i=int(a*SR); j=int(b*SR); e[:i]=np.linspace(0,1,i); e[-j:]*=np.linspace(1,0,j); return x*e
def roar(dur,base,seed,hi=1.,wet=.45):
    f0=[(0,base*.7),(.12,base*1.25),(.35,base*1.5),(.65,base*1.2),(1,base*.55)]
    v=voice(dur,f0,[([(0,170*hi),(.2,330*hi),(.6,360*hi),(1,180*hi)],2.2,1.),([(0,420*hi),(.2,820*hi),(.6,900*hi),(1,460*hi)],3.,.75),([(0,1100*hi),(.25,1900*hi),(1,1200*hi)],3.5,.42),([(0,2600*hi),(1,2400*hi)],3,.22)],1.,.75,seed,am=31*hi,sub=.5)
    v*=env(len(v),[(0,0),(.05,.55),(.18,1),(.6,.9),(.82,.4),(1,0)]); return rev(v,2.4,wet)
def drum(f=62,dur=.9,p=1.9,n=.25,seed=1): t=T(dur); s=np.sin(2*np.pi*(f*t+f*p*.055*(1-np.exp(-t/.05))))*np.exp(-t*5.2/dur); return np.tanh(s*1.6)+lp(nz(len(t),seed),1400)*np.exp(-t*42)*n
def step(f,dur,n,seed,crunch): t=T(dur); return np.tanh((np.sin(2*np.pi*(f*t+f*.09*(1-np.exp(-t/.04))))*np.exp(-t*7/dur)*1.2+lp(nz(len(t),seed),260)*np.exp(-t*14/dur*1.3)*.9)*1.4)+bp(nz(len(t),seed+1),500,4200)*np.exp(-t*30)*n*(np.random.default_rng(seed).random(len(t))<crunch)
def crackle(dur,rate,seed,lo=600,hi=6000,dec=70):
    r=np.random.default_rng(seed); x=np.zeros(int(SR*dur))
    for _ in range(int(dur*rate)):
        i=r.integers(0,len(x)-3000); k=np.arange(3000)/SR; x[i:i+3000]+=r.standard_normal(3000)*np.exp(-k*dec*r.uniform(.6,3))*r.uniform(.1,1)
    return bp(x,lo,hi)
S={}
def sfx():
    S['roar']=roar(2.9,62,1); S['roar_rival']=roar(2.7,50,22,.86); S['roar_mom']=roar(3.0,58,41,.95,.6); S['growl_juv']=roar(1.5,118,8,1.5,.3)
    S['growl']=rev(voice(1.6,[(0,38),(.5,46),(1,34)],[([(0,140),(.5,210),(1,130)],2,1.),([(0,380),(.5,520),(1,340)],3,.45)],1.,.4,5,am=22,sub=.6)*env(int(SR*1.6),[(0,0),(.2,1),(.7,.8),(1,0)]),1.2,.25)
    def chirp(seed,fs,d): return rev(voice(d,fs,[([(0,900),(.4,1700),(1,1000)],3,1.),([(0,2600),(.4,3600),(1,2700)],4,.5)],.18,.10,seed,am=40,sat=1.2)*env(int(SR*d),[(0,0),(.12,1),(.6,.8),(1,0)]),.5,.15,dark=5000)
    S['chirp1']=chirp(3,[(0,520),(.3,860),(1,560)],.28); S['chirp2']=chirp(9,[(0,700),(.35,1050),(.6,820),(1,980)],.36); S['chirp_hurt']=chirp(15,[(0,1150),(.3,1300),(1,620)],.42)
    S['screech']=rev(voice(.95,[(0,420),(.15,780),(.6,690),(1,380)],[([(0,1200),(.3,2100),(1,1300)],3,1.),([(0,3000),(1,3300)],3,.6)],.7,.5,13,am=62)*env(int(SR*.95),[(0,0),(.06,1),(.7,.7),(1,0)]),1.,.3,dark=5000)
    S['chatter']=rev(np.concatenate([voice(.09,[(0,620),(1,430)],[([(0,1500),(1,1100)],3,1.)],.4,.4,20+i)*np.hanning(int(SR*.09)) for i in range(6) for _ in (0,)]),.6,.25)
    S['bellow']=rev(voice(1.9,[(0,70),(.3,96),(.7,88),(1,60)],[([(0,240),(.4,420),(1,260)],2.5,1.),([(0,700),(.4,980),(1,700)],3,.5)],.55,.35,33,am=18,sub=.3)*env(int(SR*1.9),[(0,0),(.15,1),(.7,.8),(1,0)]),2.,.4)
    S['honk']=rev(voice(1.5,[(0,150),(.2,215),(.55,190),(1,140)],[([(0,380),(.5,560),(1,380)],4,1.),([(0,1050),(1,900)],4,.45)],.15,.08,37,am=9,sat=1.4)*env(int(SR*1.5),[(0,0),(.12,1),(.75,.7),(1,0)]),2.2,.5)
    t=T(.30); S['snap']=rev(np.tanh(bp(nz(len(t),2),300,5200)*np.exp(-t*60)*2.4+np.sin(2*np.pi*150*t)*np.exp(-t*40)*1.4),.35,.2)
    t=T(.55); S['thud']=np.tanh(np.sin(2*np.pi*(58*t+4*(1-np.exp(-t*26))))*np.exp(-t*9)*1.8+lp(nz(len(t),4),700)*np.exp(-t*26)*1.8); S['clash']=rev(np.tanh(sum(np.sin(2*np.pi*f*T(.5))*np.exp(-T(.5)*d)*a for f,d,a in ((210,18,1),(415,22,.7),(890,30,.5),(1730,40,.3)))+bp(nz(int(SR*.5),6),400,5000)*np.exp(-T(.5)*45)*1.6),.6,.25)
    S['step_big']=rev(step(36,1.0,.5,11,.10),1.0,.25,dark=500); S['step_mid']=step(66,.42,.55,12,.25); S['step_small']=step(150,.13,.9,13,.5)*.8; S['step_big2']=rev(step(32,1.05,.5,18,.12),1.0,.25,dark=500)
    S['splash']=bp(nz(int(SR*.6),7),350,4800)*env(int(SR*.6),[(0,0),(.05,1),(.3,.4),(1,0)])+crackle(.6,60,8,800,5000)*.6
    S['whoosh']=bp(nz(int(SR*.5),9),180,1500)*np.sin(np.pi*np.linspace(0,1,int(SR*.5)))**2.5; S['tailwhoosh']=lp(nz(int(SR*.75),10),620)*np.sin(np.pi*np.linspace(0,1,int(SR*.75)))**3
    S['crack']=crackle(.32,45,14,900,7000,120)+bp(nz(int(SR*.32),15),1200,6000)*np.exp(-T(.32)*70); S['eat']=np.concatenate([(bp(nz(int(SR*.17),30+i),220,2600)*np.exp(-T(.17)*24)+crackle(.17,40,40+i,700,4000)*.7) for i in range(3)])
    c=crackle(1.5,70,16,250,4500,55)*env(int(SR*1.5),[(0,1),(.4,.8),(1,.1)]); c[int(SR*.95):int(SR*.95)+int(SR*.5)]+=np.tanh(np.sin(2*np.pi*44*T(.5))*np.exp(-T(.5)*8)*2)*.9+lp(nz(int(SR*.5),17),900)*np.exp(-T(.5)*9)*.8; S['treefall']=rev(c,1.2,.25)
    S['rustle']=bp(nz(int(SR*.45),18),1600,7500)*env(int(SR*.45),[(0,0),(.2,1),(.5,.5),(.7,.8),(1,0)])*.6
    e=np.tanh(lp(nz(int(SR*5),19),170)*env(int(SR*5),[(0,0),(.02,1),(.2,.7),(1,0)])*7+np.r_[drum(30,2.2,2.4,.8,3),np.zeros(int(SR*5)-int(SR*2.2))]*1.2); S['boom']=rev(e,3,.5,dark=700)
    S['bomb']=rev(np.tanh(lp(nz(int(SR*1.1),21),420)*np.exp(-T(1.1)*5)*4+drum(46,1.1,2.2,.6,5)),1.4,.35,dark=1200)
    S['heart']=np.tanh(np.r_[drum(48,.22,1.2,.05),drum(42,.4,1.2,.05)]*1.3); S['tap']=np.sin(2*np.pi*(520*T(.09)))*np.exp(-T(.09)*55)*.8+bp(nz(int(SR*.09),22),1500,5000)*np.exp(-T(.09)*90)*.4
def note(m): return 440*2**((m-69)/12)
def pad(m,d,seed=0,br=900,amp=1.):
    t=T(d); x=0
    for i,dt in enumerate((-.09,-.04,.03,.08)): p=(note(m+dt)*t+i*.27)%1; x=x+(2*p-1)
    return lp(x,br+note(m),2)*env(len(t),[(0,0),(.22,1),(.72,.9),(1,0)])*amp*.25
def flute(m,d,seed): t=T(d); v=1+.0055*np.sin(2*np.pi*5.1*t)*np.clip(t*2.4,0,1); ph=np.cumsum(note(m)*v)/SR; return (np.sin(2*np.pi*ph)+.28*np.sin(4*np.pi*ph)+.09*np.sin(6*np.pi*ph)+bp(nz(len(t),seed),note(m)*.9,note(m)*2.6)*.16)*env(len(t),[(0,0),(.10,1),(.7,.8),(1,0)])
def horn(m,d,seed): t=T(d); ph=np.cumsum(note(m)*(1+.004*np.sin(2*np.pi*4.6*t)))/SR; p=ph%1; return lp((2*p-1)+.5*(2*((ph*1.003)%1)-1),420+note(m)*1.7,2)*env(len(t),[(0,0),(.12,1),(.75,.85),(1,0)])
def mal(m,d=1.1): t=T(d); f=note(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*16))*np.exp(-t*5.4)
class Trk:
    def __init__(s,sec): s.n=int(sec*SR); s.x=np.zeros((s.n,2))
    def add(s,t,y,g=1.,pan=0.):
        i=int(t*SR)%s.n; y=y*g; L=np.array([1-max(0,pan),1+min(0,pan)]); 
        while len(y): k=min(len(y),s.n-i); s.x[i:i+k]+=y[:k,None]*L; y=y[k:]; i=0   # 尾巴繞回開頭 → 無縫循環
def wet(x,dec,w):
    n=len(x); y=np.zeros_like(x)
    for c in (0,1): ir=lp(nz(int(SR*dec*1.3),50+c)*np.exp(-np.arange(int(SR*dec*1.3))*4.6/dec/SR),3000); ir/=np.sqrt((ir**2).sum()); r=fftconvolve(np.r_[x[:,c],x[:,c]],ir)[n:2*n]; y[:,c]=x[:,c]+r*w
    return y
def music():
    # 清晨：鼓墊＋木笛（D dorian）
    b=60/66; k=Trk(b*4*16); ch=[(50,57,62,65),(48,55,60,64),(46,53,58,62),(45,52,57,60),(50,57,62,65),(53,60,65,69),(43,50,55,58),(45,52,57,61)]
    for i,c in enumerate(ch*1):
        for m in c: k.add(i*8*b,pad(m,8*b*1.35,i,700),.30,(m%5-2)*.16)
        k.add(i*8*b,pad(c[0]-12,8*b*1.3,i,300),.5)
        for j,q in enumerate((0,2,3,1,2,3,2,1)): k.add((i*8+j)*b,mal(c[q]+12),.13,(j%3-1)*.4)
    mel=[(0,69,2),(2,72,1),(3,74,3),(8,72,1.5),(9.5,69,1),(10.5,67,3),(16,65,2),(18,67,1),(19,69,4),(26,64,3),(32,69,2),(34,74,2),(36,77,3),(40,76,1.5),(41.5,74,1),(42.5,72,3),(48,70,2),(50,69,1),(51,67,4),(57,69,4)]
    for i,(t,m,d) in enumerate(mel): k.add(t*b,flute(m,d*b*1.12,60+i),.20,.12)
    S['m_dawn']=wet(k.x,2.8,.42)
    # 狩獵：7/8 感的手鼓＋低音弦
    b=60/132; k=Trk(b*4*16)
    for bar in range(16):
        o=bar*4; r=(38,38,41,36)[bar//2%4]
        for j,g in ((0,1.),(1.5,.6),(2.5,.75),(3.25,.45)): k.add((o+j)*b,drum(74,.55,1.7,.35,bar),.55*g)
        for j in np.arange(0,4,.5): k.add((o+j)*b,drum(190 if j%1 else 240,.16,.8,.7,int(j*8)),.20 if j%1 else .13,.35 if j%1 else -.35)
        for j in (0,.75,1.5,2,2.75,3.5): k.add((o+j)*b,pad(r,.42*b*2,1,520)*3.2,.32)
        if bar%2==0:
            for m in (r+12,r+19,r+24): k.add(o*b,pad(m,8*b*1.1,2,900),.24,(m%3-1)*.4)
        if bar%4>=2: k.add((o+(bar%2)*1.)*b,horn((62,65,60,57)[bar//4]+(0 if bar%2 else -5),2.6*b,3),.13,-.2)
    S['m_hunt']=wet(k.x,1.5,.22)
    # 決戰：重鼓＋銅管
    b=60/104; k=Trk(b*4*16)
    for bar in range(16):
        o=bar*4; r=(38,38,34,36)[bar//2%4]
        for j,g in ((0,1.),(.75,.55),(1.5,.8),(2,.95),(3,.7),(3.5,.6)): k.add((o+j)*b,drum(50,1.0,2.2,.5,bar),.62*g)
        for j in np.arange(0,4,.25): k.add((o+j)*b,drum(150,.18,.9,.8,int(j*4)),(.16 if j%1 else .26),.45*np.sin(j*3))
        for m in (r,r+7,r+12): k.add(o*b,pad(m,4*b*1.15,3,620),.5)
        for m in (r+24,r+27 if r!=34 else r+28,r+31): k.add(o*b,pad(m,4*b*1.1,4,1100),.16,(m%3-1)*.5)
        ln=((0,62,1.5),(1.5,65,.5),(2,69,2)) if bar%4==0 else ((0,67,1.5),(1.5,65,.5),(2,62,2)) if bar%4==1 else ((0,58,1.5),(1.5,62,.5),(2,65,2)) if bar%4==2 else ((0,64,1),(1,60,1),(2,57,2))
        if bar>=4:
            for j,m,d in ln: k.add((o+j)*b,horn(m,d*b*1.15,3)+horn(m-12,d*b*1.15,4)*.8,.17,-.1)
    S['m_boss']=wet(k.x,1.9,.3)
    # 環境聲：清晨蟲鳴蛙聲；風與灰燼
    k=Trk(22); n=k.n; r=np.random.default_rng(3); w=lambda s,lo,hi:bp(np.tile(nz(n//2,s),3),lo,hi)[n//2:n//2+n]
    base=w(1,200,1400); base*=.55+.45*np.sin(2*np.pi*np.arange(n)/n*3); k.x+=np.c_[base,np.roll(base,n//3)]*.10
    t=np.arange(n)/SR
    for f,rt,g,p in ((4300,17,.022,-.6),(5200,23,.016,.6),(3700,11,.012,.1)): y=np.sin(2*np.pi*round(f*22)/22*t)*np.clip(np.sin(2*np.pi*round(rt*22)/22*t),0,1)**2*(.5+.5*np.sin(2*np.pi*t/22*2+p)); k.x+=np.c_[y*(1-p)*.5+y*.2,y*(1+p)*.5+y*.2]*g
    for _ in range(26): f=r.uniform(260,520); d=.16; y=np.sin(2*np.pi*np.cumsum(np.linspace(f,f*1.25,int(SR*d)))/SR)*np.hanning(int(SR*d)); a=r.uniform(0,21); q=r.uniform(-.8,.8); [k.add(a+j*.21,y,.055*r.uniform(.4,1),q) for j in range(r.integers(2,5))]
    for i in range(7): y=voice(.5,[(0,r.uniform(900,1500)),(.5,r.uniform(1300,2100)),(1,1000)],[([(0,1800),(1,2400)],5,1.)],.05,.03,70+i,sat=1.1)*np.hanning(int(SR*.5)); k.add(r.uniform(0,21),y,.035,r.uniform(-.9,.9))
    S['amb_forest']=wet(k.x,1.8,.5)
    k=Trk(20); n=k.n; a=bp(np.tile(nz(n//2,5),3),90,700)[n//2:n//2+n]*(.6+.4*np.sin(2*np.pi*np.arange(n)/n*2)); c=lp(np.tile(nz(n//2,6),3),80)[n//2:n//2+n]*2.2; k.x+=np.c_[a+c,np.roll(a,n//4)+c]*.35; S['amb_ash']=k.x
    # 成就短句
    for nm,ns in (('win',((0,62),(.14,65),(.28,69),(.42,74))),('grow',((0,50),(.25,57),(.5,62),(.75,65),(1.,69),(1.3,74)))):
        k=Trk(3.2 if nm=='win' else 4.6)
        for t,m in ns: k.add(t,horn(m,1.3,2)+mal(m+12,1.3)*.8,.35)
        k.add(ns[-1][0],pad(50,2.,1,700)+pad(57,2.,1,800)+pad(62,2,1,900),.5); k.add(ns[-1][0],drum(50,1.2,2),.8); S[nm]=wet(k.x,1.6,.3)
sfx(); music()
TG={k:-17. for k in S}|{'m_dawn':-21,'m_hunt':-18.5,'m_boss':-17,'amb_forest':-27,'amb_ash':-25,'chirp1':-20,'chirp2':-20,'chirp_hurt':-19,'step_small':-26,'step_mid':-21,'step_big':-15.5,'step_big2':-15.5,'rustle':-27,'tap':-24,'roar':-13,'roar_rival':-13,'roar_mom':-14,'boom':-14}
rep={}
def wr(kv):
    k,x=kv; x=np.asarray(x,float); x=x if x.ndim==2 else x[:,None]; loop=k[:2]=='m_' or k[:3]=='amb'
    if not loop:
        e=np.abs(x).max(1); i=np.nonzero(e>e.max()*.004)[0]; x=x[:i[-1]+1]; m=min(len(x)//4,int(.03*SR)); x[-m:]*=np.linspace(1,0,m)[:,None]
    a=np.sqrt((np.sort((x**2).mean(1))[-max(1,int(len(x)*.4)):]).mean()); x=x*(10**(TG[k]/20)/a); pk=np.abs(x).max()
    if pk>.95: x=np.tanh(x/pk*1.6)/np.tanh(1.6)*.95 if pk>1.5 else x/pk*.95
    dur=len(x)/SR
    if loop: x=np.concatenate([x,x[:int(.4*SR)]])   # 循環點前後多留 0.4 秒，避開 AAC 填補
    raw=(x*32767).astype('<i2').tobytes(); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac',str(x.shape[1]),'-i','-','-c:a','aac','-b:a','72k' if loop else '64k','-movflags','+faststart',str(OUT/f'{k}.m4a')],input=raw,check=True)
    rep[k]=(round(dur,4),round(20*np.log10(np.sqrt((x**2).mean())),1),round(float(np.abs(x).max()),2))
with ThreadPoolExecutor(6) as ex: list(ex.map(wr,S.items()))
(ROOT/'src/core/sounds.json').write_text(json.dumps({k:v[0] for k,v in sorted(rep.items())})); print({k:v for k,v in sorted(rep.items())})
