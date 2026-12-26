"""依 SongEval 分數挑版本，量音量與動態，去頭尾、等功率交叉淡接成無縫循環，輸出 public/audio/m_*.m4a 並更新 sounds.json。
python tools/loop_music.py [名稱=版本 ...]  （沒指定就用最高分）"""
import json, re, subprocess, sys
import numpy as np
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import resample_poly
R=Path(__file__).resolve().parent.parent; M=R/'art/music'; SR=32000; TG=dict(dawn=-21,hunt=-18.5,boss=-17,night=-23,coast=-19.5,family=-21)
sc={m[2]:float(m[1]) for m in re.finditer(r'^([\d.]+) (\w+_\d)\.wav',(M/'score.txt').read_text(encoding='utf8'),re.M)}; force=dict(a.split('=') for a in sys.argv[1:]); J=R/'src/core/sounds.json'; D=json.loads(J.read_text())
for n,tg in TG.items():
    c=sorted((k for k in sc if k.startswith(n+'_')),key=lambda k:-sc[k]); k=f'{n}_{force[n]}' if n in force else c[0]
    sr,x=wavfile.read(M/f'{k}.wav'); x=x.astype(np.float64); x/=(32768. if np.abs(x).max()>4 else 1.); x=resample_poly(x,SR,sr,axis=0) if sr!=SR else x
    w=int(.05*SR); r=np.sqrt((x[:len(x)//w*w]**2).mean(1).reshape(-1,w).mean(1)); th=np.percentile(r,80)*.12; on=np.where(r>th)[0]; x=x[on[0]*w:min(len(x),(on[-1]+1)*w)]
    F=int(2.6*SR); x=x[:len(x)-int(1.2*SR)]; t=np.linspace(0,np.pi/2,F)[:,None]; y=np.concatenate([x[F:-F],x[-F:]*np.cos(t)+x[:F]*np.sin(t)])
    a=np.sqrt((y**2).mean()); y=y*10**(tg/20)/a; pk=np.abs(y).max(); y=np.tanh(y/.9)*.9 if pk>.9 else y; seg=[round(20*np.log10(np.sqrt((s**2).mean())+1e-9),1) for s in np.array_split(y,8)]
    D['m_'+n]=round(len(y)/SR,4); z=np.concatenate([y,y[:int(.4*SR)]]); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','aac','-b:a','72k','-movflags','+faststart',str(R/f'public/audio/m_{n}.m4a')],input=(z*32767).astype('<i2').tobytes(),check=True)
    print(k,sc.get(k),f'{len(y)/SR:.1f}s peak {pk:.2f} 分段dB',seg,round((R/f'public/audio/m_{n}.m4a').stat().st_size/1024),'KB')
J.write_text(json.dumps(dict(sorted(D.items()))))
