// Linear radiance, stored as sqrt(L/4). Each row group is a wider spherical lobe.
import {mkdirSync,writeFileSync} from 'node:fs'
mkdirSync('public/env',{recursive:true})
const {sin,cos,PI,max,min,sqrt,exp}=Math,W=96,H=48
for(const [name,elevation,sky,land,sun] of [
  ['morning',.57,[.39,.68,.94],[.13,.22,.049],[1,.76,.36]],
  ['noon',1.12,[.28,.52,.86],[.19,.31,.055],[1,.93,.72]],
  ['dusk',.13,[.43,.25,.38],[.19,.116,.04],[1,.41,.085]],
  ['rain',.72,[.23,.32,.49],[.072,.15,.065],[.16,.18,.22]],
  ['hive',-.54,[.25,.087,.015],[.38,.13,.016],[1,.76,.35]]
]){
  const buf=Buffer.alloc(W*H*4*4)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)for(let l=0;l<4;l++){
    const phi=((x+.5)/W-.5)*2*PI,t=((y+.5)/H-.5)*PI
    const n=[1,12,40,96][l],rgb=[0,0,0]
    for(let i=0;i<n;i++){
      const a=i*2.399963,r=[0,.14,.44,1.22][l]*sqrt((i+.5)/n)
      const f=phi+cos(a)*r/max(.25,cos(t)),h=min(PI/2,max(-PI/2,t+sin(a)*r))
      const woods=.14+.087*sin(f*11)+.059*sin(33*f+sin(f*7))+.025*cos(f*95)
      const light=max(0,sin(h)*sin(elevation)+cos(h)*cos(elevation)*cos(f))
      const gap=name==='hive'?light**26:light**205
      for(let c=0;c<3;c++){
        const field=land[c]*(.83+.14*sin(f*31+h*15)+.12*cos(f*9-h*22))
        const atmosphere=sky[c]+sun[c]*.42*exp(-h*4)
        const base=name==='hive'?land[c]*(.26+.19*cos(f*13+h*6)):h<0?field:h<woods?field*.64:atmosphere
        rgb[c]+=base+sun[c]*(gap*3.7+.49*light**9)
      }
    }
    const k=((l*H+y)*W+x)*4
    for(let c=0;c<3;c++)buf[k+c]=Math.round(255*sqrt(min(1,rgb[c]/(4*n))))
    buf[k+3]=255
  }
  writeFileSync('public/env/'+name+'.bin',buf)
}
