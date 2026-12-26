"""配樂剪成可以無縫循環：python tools/loop_music.py [曲名=第幾版 ...]；沒指定版本就挑節奏最穩的一版"""
import numpy as np, subprocess, sys, os
from scipy.io import wavfile
def load(p):
    sr,x=wavfile.read(p); x=x.astype(np.float64); x/= (np.abs(x).max() or 1); return sr,(x if x.ndim==2 else np.stack([x,x],1))
def beat(x,sr):  # 節奏穩定度：起音包絡自相關峰值
    m=x.mean(1); h=512; e=np.array([np.sqrt((m[i:i+1024]**2).mean()) for i in range(0,len(m)-1024,h)]); d=np.maximum(0,np.diff(np.log(e+1e-4))); d-=d.mean(); a=np.correlate(d,d,'full')[len(d)-1:]; a/=a[0]; lo,hi=int(.3*sr/h),int(1.2*sr/h); return a[lo:hi].max()
for a in (sys.argv[1:] or ['calm','work','storm']):
    n,_,pick=a.partition('=')
    best=None
    for k in ([int(pick)] if pick else [k for k in range(1,9) if os.path.exists(f'art/raw/music/{n}_{k}.wav')]):
        sr,x=load(f'art/raw/music/{n}_{k}.wav'); w=int(.05*sr); r=np.sqrt((x[:len(x)//w*w].mean(1).reshape(-1,w)**2).mean(1)); on=np.where(r>.02)[0]; sp=np.abs(np.fft.rfft(x.mean(1)[sr*20:sr*50])); f=np.fft.rfftfreq(sr*30,1/sr); hi=(sp[(f>4000)&(f<16000)]**2).sum()/(sp**2).sum(); b=beat(x[sr*5:sr*70],sr); print(n,k,'sound %.1f-%.1fs'%(on[0]*.05,on[-1]*.05),'beat %.2f'%b,'highs %.3f'%hi,'level var %.2f'%(r[on].std()/r[on].mean()))
        if best is None or b>best[0]: best=(b,k,x[int(on[0]*w):int(on[-1]*w)],sr)
    b,k,x,sr=best; F=int(3*sr); x=x[:len(x)-int(1.5*sr)]; t=np.linspace(0,np.pi/2,F)[:,None]; y=np.concatenate([x[F:-F], x[-F:]*np.cos(t)+x[:F]*np.sin(t)]); y*=.12/np.sqrt((y**2).mean()); y=np.tanh(y*1.05)/1.05; wavfile.write(f'art/raw/music/{n}_loop.wav',sr,(y*32767).astype(np.int16)); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'art/raw/music/{n}_loop.wav','-c:a','aac','-b:a','96k','-movflags','+faststart',f'public/audio/{n}.m4a'],check=True); print(' use',k,'len %.1f'%(len(y)/sr),'peak %.2f'%np.abs(y).max())
