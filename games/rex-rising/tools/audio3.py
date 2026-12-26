"""第 7 輪新增音效：踩到岩漿的嘶嘶聲。沿用 audio2.py 的做法，只輸出新檔並併入 sounds.json。"""
import json, re, subprocess
from pathlib import Path
P=Path(__file__).resolve().parent; exec((P/'audio.py').read_text(encoding='utf8').split("\nsfx(); music()")[0].replace("Path(__file__)","Path(P/'audio.py')"))
S.clear()
exec('def wr(kv):'+(P/'audio.py').read_text(encoding='utf8').split('def wr(kv):')[1].split('\nwith ThreadPool')[0])
n=int(SR*1.15); S['sizzle']=np.tanh((bp(nz(n,301),2600,9000)*env(n,[(0,0),(.02,1),(.2,.55),(.6,.22),(1,0)])+crackle(1.15,150,302,1800,8200)[:n]*.8*env(n,[(0,.3),(.08,1),(.5,.4),(1,0)])+lp(nz(n,303),420)*env(n,[(0,1),(.12,.25),(1,0)])*.5)*1.6)
TG={'sizzle':-18.}
rep={}; J=ROOT/'src/core/sounds.json'; old=json.loads(J.read_text())
list(map(wr,S.items()))
J.write_text(json.dumps(dict(sorted((old|{k:v[0] for k,v in rep.items()}).items())))); print(rep)
