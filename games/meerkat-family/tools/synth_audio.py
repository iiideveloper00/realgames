"""喀拉哈里音效。固定種子，單聲道 24 kHz。"""
import numpy as np
import subprocess
from pathlib import Path

R = 24000
out = Path(__file__).resolve().parents[1] / 'public/audio'
out.mkdir(exist_ok=True)
rng = np.random.default_rng(421)
def time(s):
    return np.arange(round(s*R))/R
def save(name, x):
    raw = (x * (24000 / max(abs(x)))).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','56k',str(out/(name+'.mp3'))],input=raw,check=True)
def noise(t,lo,hi):
    f=np.fft.rfftfreq(len(t),1/R)
    return np.fft.irfft(np.fft.rfft(rng.normal(size=len(t))) * (1-np.exp(-(f/lo)**2))*np.exp(-(f/hi)**2),n=len(t))
def call(t,start,dur,hz,end,bend,rough=.05):
    u=np.clip((t-start)/dur,0,1)
    p=np.cumsum(hz+(end-hz)*u+bend*np.sin(np.pi*u)+hz*.025*np.sin(t*93))/R*2*np.pi
    return np.sqrt(np.sin(np.pi*u))*(np.sin(p)+.28*np.sin(2*p)+.13*np.sin(p*3)+rough*noise(t,350,4200))
t=time(11)
save('wind',noise(t,75,640)*(.7+.24*np.sin(t*1.14))+noise(t,750,5400)*(.055+.025*np.sin(t*2.85)))
save('birds',sum(call(t,s,.19,2200+i*103,1730,560) for i,s in enumerate([.22,.48,.93,3.3,3.55,6.6,8.3,8.55])))
for name,dur,hz,end,bend,n,rough in [('peep',.14,780,680,270,2,.05),('kit',.23,1120,840,340,3,.1),('sky',.12,1560,990,630,5,.15),('snake',.31,380,235,170,3,.87),('eagle',1.16,1690,940,630,1,.23)]:
    t=time((dur+.065)*n)
    save(name,sum(call(t,i*(dur+.065),dur,hz,end,bend,rough) for i in range(n)))
for name,dur,lo,hi,n in [('dig',1.2,140,3700,6),('soil',1.6,75,2050,9),('step',.15,130,2000,1),('bite',.33,600,6300,3),('wing',1.26,55,760,3),('hiss',1.55,3200,9600,1)]:
    t=time(dur)
    env=np.sin(np.pi*(t*n/dur%1))**1.8
    if name in ['dig','step','bite','soil']: env*=np.exp(-4*(t*n/dur%1))*(.25+rng.random(len(t)))
    save(name,env*noise(t,lo,hi))
t=time(.85)
save('heart',sum(np.exp(-((t-s)/.055)**2)*np.sin(t*2*np.pi*f) for s,f in [(.12,76),(.31,65)]))
t=time(1.8)
save('win',sum(np.sin(2*np.pi*f*t)*np.exp(-4*np.maximum(0,t-s))*np.clip((t-s)*80,0,1) for s,f in [(0,523.25),(.17,784),(.32,659.25),(.57,1046.5),(.58,784)]))
print('15 sounds')
