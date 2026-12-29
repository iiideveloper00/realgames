"""近看皮膚的細裂紋：art/img/skin_body.png → public/tex/skin_d.webp（rg＝法線、b＝明暗）"""
import sys; sys.argv=sys.argv[:1]
from elephant import *
h=photo('skin_body',512); L=h[...,3]; dx=(np.roll(L,-1,1)-np.roll(L,1,1))*.5; dy=(np.roll(L,-1,0)-np.roll(L,1,0))*.5; k=2.2; n=np.stack([-dx*k,-dy*k,np.ones_like(L)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
o=np.stack([n[...,0]*.5+.5,n[...,1]*.5+.5,np.clip(.5+L*.32,0,1)],-1); Image.fromarray((o*255+.5).astype(np.uint8)).save(ROOT/'public/tex/skin_d.webp',quality=82)
