"""第二階段新增音效：雷、雨、海浪、夜蟲、撕扯、角力、似鳥龍、滄龍、魚、低鳴。沿用 audio.py 的合成函式，只輸出新檔並併入 sounds.json。"""
import json, re, subprocess
from pathlib import Path
P=Path(__file__).resolve().parent; exec((P/'audio.py').read_text(encoding='utf8').split("\nsfx(); music()")[0].replace("Path(__file__)","Path(P/'audio.py')"))
S.clear()
exec('def wr(kv):'+(P/'audio.py').read_text(encoding='utf8').split('def wr(kv):')[1].split('\nwith ThreadPool')[0])
def lpenv(x,pts): return x*env(len(x),pts)
t=T(5.2); r=np.random.default_rng(4); x=np.zeros(len(t))
for i in range(26): a=int(SR*(.02+r.random()**2.2*3.2)); d=r.uniform(.25,.9); k=T(d); b=lp(nz(len(k),100+i),r.uniform(120,700))*np.exp(-k*r.uniform(4,9))*r.uniform(.3,1); x[a:a+len(b)]+=b[:len(x)-a]
x[:int(SR*.25)]+=bp(nz(int(SR*.25),9),500,5000)*np.exp(-T(.25)*18)*.55; S['thunder']=rev(np.tanh(x*3.2)*env(len(x),[(0,.8),(.05,1),(.5,.6),(1,0)]),3.2,.6,dark=900)
S['rip']=np.tanh((crackle(.42,120,51,300,5200,60)*1.2+bp(nz(int(SR*.42),52),250,2400)*(.4+.6*(np.sin(2*np.pi*23*T(.42))>0)))*env(int(SR*.42),[(0,0),(.08,1),(.6,.7),(1,0)])*2.2)+np.r_[drum(58,.3,1.6,.2),np.zeros(int(SR*.42)-int(SR*.3))]*.7
S['strain']=rev(voice(1.5,[(0,52),(.3,66),(.6,60),(1,74)],[([(0,190),(1,260)],2.2,1.),([(0,520),(1,700)],3,.5)],1.,.55,61,am=19,sub=.55)*env(int(SR*1.5),[(0,0),(.12,1),(.85,.9),(1,0)]),.8,.2)
for i,(n,f) in enumerate((('squawk1',(560,980,610)),('squawk2',(720,1120,700)))): S[n]=rev(voice(.34+.1*i,[(0,f[0]),(.35,f[1]),(1,f[2])],[([(0,1300),(.4,2300),(1,1400)],3.5,1.),([(0,3400),(1,3100)],4,.45)],.45,.25,64+i,am=54)*env(int(SR*(.34+.1*i)),[(0,0),(.08,1),(.6,.8),(1,0)]),.7,.25,dark=5200)
S['mosa']=rev(voice(2.0,[(0,34),(.3,52),(.7,44),(1,30)],[([(0,120),(.3,260),(1,130)],2,1.),([(0,340),(.4,640),(1,360)],2.6,.6)],1.,.8,67,am=15,sub=.7)*env(int(SR*2.0),[(0,0),(.1,1),(.6,.85),(1,0)]),2.2,.4,dark=1700)
S['bigsplash']=np.tanh((bp(nz(int(SR*1.7),71),160,3800)*env(int(SR*1.7),[(0,0),(.03,1),(.25,.55),(.6,.22),(1,0)])+np.r_[drum(40,.9,2.2,.6,3),np.zeros(int(SR*1.7)-int(SR*.9))]*.7+crackle(1.7,80,72,900,5200)*.5*env(int(SR*1.7),[(0,0),(.2,1),(1,0)]))*1.5)
S['flap']=np.tanh(sum(np.r_[np.zeros(int(SR*a)),bp(nz(int(SR*.09),73+i),300,2600)*np.exp(-T(.09)*38)*g,np.zeros(int(SR*(.62-a-.09)))][:int(SR*.6)] for i,(a,g) in enumerate(((0,1),(.11,.8),(.2,.9),(.33,.6),(.46,.45))))*2)
S['rumble']=rev(voice(2.4,[(0,30),(.4,41),(1,29)],[([(0,110),(.5,170),(1,105)],2,1.),([(0,300),(.5,380),(1,280)],3,.3)],.8,.18,81,am=13,sub=.8)*env(int(SR*2.4),[(0,0),(.2,1),(.7,.8),(1,0)]),1.,.2,dark=1200)
S['bonk']=np.tanh(np.sin(2*np.pi*(96*T(.4)+3*(1-np.exp(-T(.4)*30))))*np.exp(-T(.4)*13)*1.7+bp(nz(int(SR*.4),84),300,2600)*np.exp(-T(.4)*50)*1.2)
def loopn(d,seed,lo,hi): n=int(SR*d); return bp(np.tile(nz(n//2,seed),3),lo,hi)[n//2:n//2+n]
k=Trk(18); n=k.n; h=loopn(18,5,900,7800); l=loopn(18,6,180,1200); m=1+.18*np.sin(2*np.pi*np.arange(n)/n*2); k.x+=np.c_[h*.42+l*.5,np.roll(h,n//3)*.42+np.roll(l,n//4)*.5]*m[:,None]*.3
r=np.random.default_rng(8)
for i in range(420): d=.03; f=r.uniform(900,3400); y=np.sin(2*np.pi*f*T(d))*np.exp(-T(d)*140); k.add(r.uniform(0,17.9),y,.10*r.uniform(.2,1),r.uniform(-.9,.9))
S['amb_rain']=k.x
k=Trk(24); n=k.n; tt=np.arange(n)/SR; a=loopn(24,11,120,3600); c=loopn(24,12,60,420)
for q,(ph,pan) in enumerate(((0,-.4),(8.3,.35),(15.9,0))):
    u=((tt-ph)%24)/8.; e=np.where(u<1,np.clip(u/.36,0,1)**2*np.clip((1-u)/.64,0,1)**1.4,0); w=(np.roll(a,q*9000)*.55+np.roll(c,q*7000)*.9)*e; k.x+=np.c_[w*(1-max(0,pan)),w*(1+min(0,pan))]*.9
k.x+=np.c_[c,np.roll(c,n//3)]*.12; S['amb_sea']=k.x
k=Trk(22); n=k.n; tt=np.arange(n)/SR; w=loopn(22,21,90,700); k.x+=np.c_[w,np.roll(w,n//3)]*.05
for f,rt,g,p in ((3950,2.5,.030,-.7),(4420,3.0,.024,.6),(3480,1.5,.020,.1),(5150,7,.010,-.2)): y=np.sin(2*np.pi*round(f*22)/22*tt)*np.clip(np.sin(2*np.pi*round(rt*22)/22*tt),0,1)**1.5*(.5+.5*np.sin(2*np.pi*round(26*22)/22*tt))*(.6+.4*np.sin(2*np.pi*tt/22+p*3)); k.x+=np.c_[y*(1-p)*.5+y*.2,y*(1+p)*.5+y*.2]*g
r=np.random.default_rng(23)
for _ in range(14): f=r.uniform(150,300); d=.3; y=np.sin(2*np.pi*np.cumsum(np.linspace(f,f*.86,int(SR*d)))/SR)*np.hanning(int(SR*d)); a0=r.uniform(0,20); q=r.uniform(-.8,.8); [k.add(a0+j*.42,y,.06*r.uniform(.4,1),q) for j in range(r.integers(1,4))]
for i in range(3): k.add(r.uniform(0,18),lp(S['honk'],500),.05,r.uniform(-.7,.7)) if 'honk' in S else None
S['amb_night']=wet(k.x,2.2,.5)
TG={k:-17. for k in S}|{'thunder':-14.5,'amb_rain':-24,'amb_sea':-24,'amb_night':-28,'squawk1':-20,'squawk2':-20,'flap':-22,'mosa':-14,'bigsplash':-15,'rumble':-19,'rip':-16}
rep={}; J=ROOT/'src/core/sounds.json'; old=json.loads(J.read_text())
with ThreadPoolExecutor(4) as ex: list(ex.map(wr,S.items()))
J.write_text(json.dumps(dict(sorted((old|{k:v[0] for k,v in rep.items()}).items())))); print(rep)
