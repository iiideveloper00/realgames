/** 平地的水田與菜園：斜排的田格，地形著色與植物共用同一份資料 */
import * as THREE from 'three'
import { PW, PH, NU, NV, U0, V0, PC as C, PS as S } from './land.ts'
/** 田的種類：1 青苗、2 熟稻、3 放水、4 菜畦 */
export class Paddy {
  u0 = U0; v0 = V0; tex: THREE.DataTexture; par: THREE.Vector4
  constructor(public d: Uint8Array<ArrayBuffer>) {
    this.tex = new THREE.DataTexture(this.d, NU, NV, THREE.RedFormat, THREE.UnsignedByteType); this.tex.magFilter = this.tex.minFilter = THREE.NearestFilter; this.tex.unpackAlignment = 1; this.tex.needsUpdate = true; this.par = new THREE.Vector4(C, S, this.u0, this.v0)
  }
  static GLSL = `uniform float uTime; uniform sampler2D tP; uniform vec4 uPd;
        void paddy(inout vec3 cc,inout float r,inout vec3 N,float n2){ vec2 w=vec2(vW.x*uPd.x+vW.z*uPd.y,-vW.x*uPd.y+vW.z*uPd.x)-uPd.zw; vec2 c=w/vec2(${PW}.,${PH}.), i=floor(c); if(i.x<0.||i.y<0.||i.x>=${NU}.||i.y>=${NV}.) return;
          float t=floor(texture2D(tP,(i+.5)/vec2(${NU}.,${NV}.)).r*255.+.5); if(t<.5) return; vec2 f=(c-i)*vec2(${PW}.,${PH}.); float e=min(min(f.x,${PW}.-f.x),min(f.y,${PH}.-f.y)), h=hsh(i), px=max(fwidth(vW.x),fwidth(vW.z));
          bool valley=uSe.w==3.;
          if(valley && t<1.5 && h<.56)t=3.;
          float k=smoothstep(.45,.45+max(.18,px),e+(n2-.5)*.3); float per=t>3.5?1.2:.42; float row=mix(smoothstep(.2,.42,abs(fract(w.y/per)-.5)),.5,smoothstep(per*.25,per*.7,px)); float gap=.75+.5*vn(w*vec2(1.7,2.3)); vec3 a; float sd=0.;
          if(t<1.5) a=mix(vec3(.045,.062,.02),mix(vec3(.095,.185,.028),vec3(.15,.235,.04),h),(1.-row*.62)*gap); else if(t<2.5) a=mix(vec3(.2,.16,.04),mix(vec3(.47,.36,.065),vec3(.36,.35,.07),h),(1.-row*.5)*gap); else if(t<3.5) { /* 剛放水的田：泥水映著天光，一叢一叢的秧苗。太黑會像破圖 */ sd=smoothstep(.27,.42,abs(fract(w.y/.55)-.5))*smoothstep(.2,.4,abs(fract(w.x/.45)-.5)); sd=mix(sd,.16,smoothstep(.12,.4,px)); a=mix(mix(vec3(.105,.098,.072),vec3(.17,.178,.15),n2),vec3(.11,.2,.03),sd); } else a=mix(vec3(.115,.078,.045),vec3(.06,.13,.028)*(.8+h*.5),(1.-row)*smoothstep(.35,.6,gap));
          vec3 bund=mix(cc,vec3(.16,.15,.075),.45);
          if(valley){
            vec2 df=f-vec2(11.,6.);
            vec2 edge=abs(df.x)-5.>abs(df.y)?vec2(sign(df.x),0.):vec2(0.,sign(df.y));
            float bank=smoothstep(.08,.37,e)*(1.-smoothstep(.4,.78,e));
            N=normalize(N-vec3(edge.x*uPd.x-edge.y*uPd.y,0.,dot(edge,uPd.yx))*.6*bank);
            bund=mix(bund,vec3(.16,.23,.045)*(.48+gap*.51),.8)*(1.-bank*.37);
            if(t==3.)a=mix(a,vec3(.21,.33,.38)*(.89+n2*.3),.74*(1.-sd));
            a*=1.-bank*.38;
          }
          cc=mix(bund,a,k); if(t>2.5&&t<3.5){ r=mix(r,mix(.09,.75,sd),k); float wave=valley?.065:.02; N=normalize(mix(N,vec3((vn(w*1.3+uTime*.4)-.5)*wave,1.,(vn(w*1.3+9.-uTime*.3)-.5)*wave),k)); } else N=normalize(mix(N,vec3(N.x*.5,1.,N.z*.5),k*.6)); }`
}
