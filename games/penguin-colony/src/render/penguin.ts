// 皇帝企鵝：一個模型（四級細度）、一支著色器。姿勢全部在頂點著色器裡由 20 個數字算出來。
import * as THREE from 'three'
import { ground } from '../field'
import { BN, STRIDE, type Flock } from '../contract'
import { FRAG, VERT, LIT_FRAG, LIT_VERT, mat, U } from './glsl'

// ───────────── 模型：身高 1.12 公尺，面向 +z，腳底 y=0 ─────────────
/** 身體的截面：y、中心 z、半寬、前厚、後厚 */
const RINGS = [
  [0.020, -.004, .010, .010, .010], [0.026, -.004, .085, .080, .085], [0.055, -.002, .128, .122, .124], [0.12, 0, .158, .156, .150], [0.24, .005, .181, .184, .164], [0.38, .010, .189, .196, .166], [0.52, .010, .180, .186, .157],
  [0.64, .008, .163, .162, .142], [0.74, .005, .146, .134, .128], [0.80, .007, .114, .104, .103], [0.855, .011, .085, .083, .085], [0.90, .017, .071, .068, .074], [0.94, .023, .0645, .063, .070], [0.985, .027, .0645, .064, .070],
  [1.02, .029, .063, .061, .068], [1.050, .027, .0575, .053, .062], [1.076, .024, .047, .042, .050], [1.094, .021, .031, .028, .033], [1.1025, .019, .015, .014, .016], [1.105, .018, .001, .001, .001],
]
const cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t)
function ringAt(y: number) { let i = 0; while (i < RINGS.length - 2 && RINGS[i + 1][0] < y) i++; const a = RINGS[Math.max(0, i - 1)], b = RINGS[i], c = RINGS[i + 1], d = RINGS[Math.min(RINGS.length - 1, i + 2)], t = Math.min(1, Math.max(0, (y - b[0]) / (c[0] - b[0]))); return [1, 2, 3, 4].map((k) => cr(a[k], b[k], c[k], d[k], t)) }
class Mesher {
  p: number[] = []; part: number[] = []; sh: number[] = []; ix: number[] = []
  v(x: number, y: number, z: number, part: number, shell = 0) { this.p.push(x, y, z); this.part.push(part); this.sh.push(shell); return this.part.length - 1 }
  /** 一圈一圈接起來的管子 */
  tube(rows: [number, number, number][][], part: number, flip = false, shell = 0) { const n = rows[0].length, base = rows.map((r) => r.map((q) => this.v(q[0], q[1], q[2], part, shell))); for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n; j++) { const a = base[i][j], b = base[i][(j + 1) % n], c = base[i + 1][j], d = base[i + 1][(j + 1) % n]; if (flip) this.ix.push(a, b, c, b, d, c); else this.ix.push(a, c, b, b, c, d) } }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(this.part, 1)); g.setAttribute('shell', new THREE.Float32BufferAttribute(this.sh, 1)); g.setIndex(this.ix); g.computeVertexNormals(); return g }
}
/** 橢圓截面的管：center、x 半徑、另一軸半徑、另一軸方向 */
const oval = (n: number, f: (c: number, s: number) => [number, number, number]) => Array.from({ length: n }, (_, j) => { const a = (j / n) * Math.PI * 2; return f(Math.sin(a), Math.cos(a)) })
const PART = { body: 0, flipL: 1, flipR: 2, footL: 3, footR: 4, tail: 5, beak: 6, eye: 7, egg: 8 }
/** lv 0 近看（約 6 千面）1 近 2 中 3 遠。shells>0 只給小企鵝的絨毛用 */
function build(lv: number, shells = 0) {
  const M = new Mesher(), R = [28, 16, 10, 6][lv], ys: number[] = [], N = [40, 20, 12, 7][lv]
  for (let i = 0; i <= N; i++) { const t = i / N; ys.push(0.020 + 1.085 * (lv === 3 ? [0, .04, .28, .60, .77, .87, .965, 1][i] : t < .10 ? t * t * 5 : t < .82 ? .05 + (t - .1) * 1.17 : 1 - (1 - .8924) * ((1 - t) / .18) ** 1.7)) }
  // The opaque outer down masks inner shells through the same alpha cutout.
  for (let s = shells; s >= 0; s--) M.tube(ys.map((y) => { const [z, w, f, b] = ringAt(y); return oval(R, (x, c) => [x * w, y, z + c * (c > 0 ? f : b)]) }), PART.body, true, shells ? s / shells : 0)
  // Close silhouette only. Root the vanes just below the skin and lift
  // their free ends a few millimetres. Opaque, with no overlapping cards.
  if(lv===0){
    const plume=(angle:number,y:number,lift:number)=>{
      const [z,w,f,b]=ringAt(y),c=Math.cos(angle)
      return M.v(Math.sin(angle)*(w+lift),y,z+c*((c>0?f:b)+lift),PART.body)
    }
    for(let j=0;j<560;j++){
      const a=1.05+(j*.61803398875%1)*4.18,y=.13+(j*.41421356237%1)*.68
      const half=.019+.022*(j*.324717957%1)
      M.ix.push(plume(a-half,y,-.0008),plume(a+.011,y-.013-.007*Math.sin(j*1.48),.0028+.0017*Math.cos(j)),plume(a+half,y,-.0008))
    }
  }
  if (lv < 3) { // 嘴：細長、尖端微微下彎；下緣那片橘粉在著色器裡上色
    const n = [10, 6, 4][lv], K = [7, 4, 2][lv]; M.tube(Array.from({ length: K + 1 }, (_, i) => { const t = i / K, w = .0165 * (1 - t) ** .75 + .0012, h = .0185 * (1 - t) ** .7 + .0016, z = .074 + .098 * t, y = 1.012 - .004 * t - .017 * t * t; return oval(n, (x, c) => [x * w, y + c * h, z]) }), PART.beak)
  } else M.tube([oval(3, (x, c) => [x * .014, 1.01 + c * .014, .08]), oval(3, (x, c) => [x * .002, .995 + c * .002, .17])], PART.beak)
  if (lv < 2) for (const s of [1, -1]) M.tube([0, .35, .7, .92, 1].map((t) => { const a = t * Math.PI / 2; return oval(lv ? 5 : 9, (x, c) => [s * (.0500 + .0105 * Math.sin(a)), 1.030 + c * .0086 * Math.cos(a), .058 + x * .0092 * Math.cos(a)]) }), PART.eye, s > 0)
  for (const s of [1, -1]) { // 鰭翅：肩膀寬、手腕微彎、尖端圓
    const K = [9, 6, 4, 2][lv], n = [10, 8, 4, 3][lv]
    M.tube(Array.from({ length: K + 1 }, (_, i) => { const t = i / K, w = (.020 + .034 * Math.sin(Math.min(1, t * 2.6) * Math.PI * .5)) * Math.sqrt(Math.max(.02, 1 - t ** 4)) * (1 - .30 * t), th = .019 * (1 - .66 * t) + .0015, y = .785 - .405 * t, z = -.004 - .055 * t * t + .012 * Math.sin(t * 3.1); return oval(n, (x, c) => [s * (.108 + .080 * Math.sin(Math.min(t * 2.4, 1.571)) + x * th), y, z + c * w]) }), s > 0 ? PART.flipL : PART.flipR, s < 0)
    const F = s > 0 ? PART.footL : PART.footR, fx = s * .062 // 腳：披羽的短腿、腳背＋三趾＋爪
    if (lv < 3) M.tube([[.150, .060, .058, 0], [.085, .050, .050, -.004], [.045, .040, .044, -.002], [.022, .030, .034, .004]].map(([y, w, d, z]) => oval([10, 7, 4][lv], (x, c) => [fx + x * w, y, z + c * d])), F)
    if (lv < 2) {
      M.tube([[.0, .046, -.02, .024, .022], [.4, .034, .012, .031, .020], [1, .018, .052, .040, .013]].map(([, y, z, w, h]) => oval(lv ? 6 : 8, (x, c) => [fx + x * w, y + c * h, z])), F)
      for (const k of [-1, 0, 1]) M.tube((lv ? [0, .7, 1] : [0, .35, .7, .82, 1]).map((t) => { const L = k ? .072 : .09, w = t > .8 ? .0045 * (1 - t) * 5 + .0006 : .0125 - .003 * t, h = t > .8 ? .006 * (1 - t) * 5 + .0006 : .012 - .0035 * t; return oval(lv ? 4 : 6, (x, c) => [fx + k * (.022 + .022 * t) + x * w, .0135 - .006 * t * t + c * h + (t > .3 && t < .8 ? .003 : 0), .045 + L * t]) }), F)
    } else M.tube([oval(3, (x, c) => [fx + x * .03, .035 + c * .025, -.015]), oval(3, (x, c) => [fx + x * .052, .012 + c * .012, .115])], F)
  }
  if (lv < 3) M.tube([0, .5, 1].map((t) => oval(lv ? 4 : 7, (x, c) => [x * (.055 - .03 * t), .115 - .092 * t + c * (.018 - .014 * t), -.105 - .132 * t])), PART.tail, true)
  if (lv < 3 && !shells) { const n = [16, 9, 6][lv], K = [10, 6, 4][lv]; M.tube(Array.from({ length: K + 1 }, (_, i) => { const a = (i / K) * Math.PI, y = -Math.cos(a), w = Math.sin(a) * (1 - .10 * y); return oval(n, (x, c) => [x * w * .044, .088 + y * .058, .118 + c * w * .044]) }), PART.egg, true) }
  return M.geo()
}

// ───────────── 姿勢 ─────────────
export const POSE = /* glsl */`
in float part; in float shell; in vec4 loc,stance,headPose,coat,identity;
uniform float uOrigin,uOriginX;
vec4 iA,iB,iC,iD,iE;
void unpackBird(){
  iA=loc/vec4(256.,512.,256.,10000.); iA.z+=uOrigin;iA.x+=uOriginX;
  iB=stance/vec4(32.,64.,127.,127.);
  iC=headPose/vec4(56.,48.,120.,90.);
  iD=coat/vec4(127.,127.,127.,60.);
  iE=identity/vec4(100.,127.,127.,1.);
}
const float ST=${STRIDE.toFixed(3)};
void rx(inout vec3 p, inout vec3 n, vec3 o, float a){ mat2 m=rot(a); p-=o; p.yz=m*p.yz; n.yz=m*n.yz; p+=o; }
void ry(inout vec3 p, inout vec3 n, vec3 o, float a){ mat2 m=rot(-a); p-=o; p.xz=m*p.xz; n.xz=m*n.xz; p+=o; }
void rz(inout vec3 p, inout vec3 n, vec3 o, float a){ mat2 m=rot(a); p-=o; p.xy=m*p.xy; n.xy=m*n.xy; p+=o; }
/** p、n：站直的模型 → 世界 */
void pose(inout vec3 p, inout vec3 n){
  float P=iB.x, ph=iB.z, ga=iB.w, tuck=iD.x, kind=iD.w, chick=1.-smoothstep(1.,2.,kind); if(kind<.5) chick=0.; float seed=iE.y, T=uTime+seed*40.;
  float s=part==1.||part==3.?1.:-1.; bool head=part==6.||part==7., flip=part==1.||part==2., foot=part==3.||part==4., egg=part==8.;
  float lie=smoothstep(.25,1.35,P);
  // 小企鵝：頭大、身體圓、翅膀短
  if(chick>0.){ if(flip){ p.y=mix(p.y,.785+(p.y-.785)*.72,chick); } else if(!foot){ float up=head?1.:smoothstep(.70,.90,p.y); p.xz*=1.+chick*(.20*(1.-up)); vec3 h=vec3(0.,.93,.02); p=mix(p,h+(p-h)*(head&&part==6.?vec3(1.15,1.2,.80):vec3(1.72,1.56,1.62))+vec3(0,-.040,part==6.?.062:0.),chick*up); if(part==7.) p.x*=1.+chick*.02; } }
  if(egg){ if(iE.z<.02){ p=vec3(0); } else { float k=smoothstep(1.,.35,iE.z); p+=vec3(0,-.010*k,.072-.036*k); } }
  if(!foot&&!egg){
    // 呼吸、頂蛋時肚皮鼓一塊
    if(!flip&&!head){ float b=.021*sin(T*(1.6+seed))+.085*(seed-.5); p.xz*=1.+b*smoothstep(.1,.4,p.y)*(1.-smoothstep(.6,.8,p.y)); float e=iE.z*smoothstep(.30,.10,p.y)*smoothstep(.0,.12,p.z); p.z+=e*.045; p.y-=e*.012*(1.-smoothstep(.35,1.,iE.z)); }
    // 擠團：縮脖子、聳肩、變圓
    float up=smoothstep(.62,1.02,p.y); p.y-=tuck*.115*up; p.z+=tuck*.05*up; if(!head&&!flip) p.xz*=1.+tuck*.055*smoothstep(.05,.3,p.y)*(1.-smoothstep(.72,.9,p.y));
    // 游泳：身體收成水滴形，尾端變細
    if(!flip&&!head&&uUnder>.5){ float k=lie*smoothstep(.46,.04,p.y); p.xz*=1.-.50*k; p.xz*=1.-.06*lie; }
    // 頭頸：一段一段慢慢彎，趴下時自動抬頭看前面
    float idle=(1.-lie)*(1.-ga)*(1.-tuck)*step(iE.w,.1);
    float preen=idle*smoothstep(.69,.93,sin(T*.71+seed*21.))*step(.6,seed);
    float nod=idle*smoothstep(.35,.92,cos(T*.56))*step(seed,.46);
    float str=lie*(uUnder>.5?1.:.55), hw=head?1.:smoothstep(.76+.12*str,.985+.01*str,p.y); if(!flip){ float bend=iC.x+preen*1.12+nod*.64+tuck*.62-1.5*lie+chick*.05+.05*sin(T*.7)*(1.-tuck), yaw=iC.y+preen*sign(seed-.8)*1.19+.10*sin(T*.43+seed*9.)*(1.-lie); vec3 piv=vec3(0,.835-.09*tuck+.115*str,-.004+.014*str); ry(p,n,piv,yaw*hw); rx(p,n,piv,bend*hw); if(lie>0.) p.z-=lie*.012*hw; }
    if(flip){ vec3 o=vec3(s*.138,.782-.05*tuck,-.004); float t=sat((o.y-p.y)/.405), beat=iC.w; rx(p,n,o,-.16*lie-.10*ga*sin(6.2832*ph)*s-tuck*.10); rz(p,n,o,s*(.05+iC.z*1.35+beat+.05*ga+.05*sin(T*1.1+s)*(1.-lie))); p.xy+=vec2(s,0.)*t*t*beat*-.06; }
    // 走路：重心移到站著的那隻腳上，身體跟著倒過去
    float sw=sin(6.2832*(ph-.05))*ga; rz(p,n,vec3(0,.03,0),(-.145*sw+.033*sin(T*1.38)*(1.-ga)*(1.-tuck))*(1.-lie)); p.x+=.018*sw*(1.-lie); ry(p,n,vec3(0),.10*sw*(1.-lie)); p.y+=.012*ga*abs(cos(6.2832*(ph-.05)));
  }
  if(foot){ float f=fract(ph+(s>0.?0.:.5)); const float D=.60; float st=f<D?D*.5-f:0., u=(f-D)/(1.-D), z=f<D?st*ST:mix(-D*.5,D*.5,u*u*(3.-2.*u))*ST; float lift=f<D?0.:sin(3.1416*u)*.055; vec3 o=vec3(s*.062,.04,0.); rx(p,n,o,ga*(f<D?0.:.55*sin(3.1416*u)*(u<.5?1.:-.5))); float an=1.-.85*smoothstep(.04,.15,position.y); ry(p,n,o,s*.20*(1.-lie)); p.z+=z*ga*(1.-lie)*an; p.y+=lift*ga*(1.-lie)*an; rx(p,n,o,1.35*lie); p.z-=.05*lie; p.y+=.05*lie+iE.z*.0; }
  if(egg) p.y+=0.;
  // 發抖
  // Alternate the supporting foot without changing the simulation coordinates.
  if(uFog.z>.05&&iE.w!=1.){
    float shift=sin(T*(2.1+seed))*smoothstep(-.4,.7,sin(T*.91))*uFog.z;
    p.x+=shift*(foot?.015:.027);
    if(foot)p.y+=max(0.,s*shift)*.019;
    p.y*=.965+.07*fract(seed*7.);
  }
  float cold=(1.-iD.z)*(1.-iD.z)*step(iD.z,.55); p.x+=sin(uTime*47.+seed*50.+p.y*9.)*.0035*cold*(foot?0.:1.);
  // 倒下：站直→趴平，肚子貼地
  float pr=sin(clamp(P,0.,1.571)); rx(p,n,vec3(0,.10*(1.-lie),0.),foot?P*lie:P); p.y+=.185*pr*lie; p.z-=.50*pr*lie;
  rz(p,n,vec3(0,.18*lie,0),-iB.y); p*=iE.x; ry(p,n,vec3(0),iA.w); p+=iA.xyz; }
`
const VS = LIT_VERT + POSE + /* glsl */`
uniform float uPixelHeight; uniform bool uCutout;
flat out float vDetail;
out vec3 vW,vN,vP; flat out vec4 vD,vE; flat out float vPart; flat out float vFade; flat out float vSh; uniform float uShellLen;
void main(){
  vec3 p=position, n=normal; unpackBird();
  { vec2 q=iA.xz-uEye.xz, l=uFocus.xz-uEye.xz; float d=length(q), L=max(length(l),.01), t=dot(q,l)/L, w=abs(q.x*l.y-q.y*l.x)/L;
    float a=max(1.-smoothstep(1.62,1.72,d),(1.-smoothstep(.44,.52,w))*step(0.,t)*(1.-smoothstep(L-.46,L-.36,t)));
    vFade=iE.w>.5&&iE.w<2.5||uUnder>.5?0.:clamp(a*5.-2.,0.,1.)*step(abs(iA.y-uEye.y),3.); }
  // Fully faded birds and collapsed eggs cannot contribute any samples.
  if(vFade*1.04-.02>=1.||(part==8.&&iE.z<.02)||
     (uShellLen==0.&&uCutout!=(vFade*1.04>.02))){gl_Position=vec4(2.,2.,2.,1.);return;}
  vP=p; if(uShellLen>0.){ float fa=atan(abs(p.x),p.z), sl=uShellLen*(1.-.86*smoothstep(1.75,1.2,fa)*smoothstep(.93,.97,p.y))*(1.-.45*smoothstep(.86,.95,p.y)); p+=n*shell*sl; p.y-=shell*shell*sl*.45; } pose(p,n); vW=p; vN=n; vD=iD; vE=iE; vPart=part; vSh=shell;
  lightingAt(p,n,.045);
  float depth=-(viewMatrix*vec4(iA.xyz+vec3(0.,.55*iE.x,0.),1.)).z;
  float pixels=.56*iE.x*projectionMatrix[1][1]*uPixelHeight/max(.06,depth);
  vDetail=smoothstep(60.,90.,pixels);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
const fadeTest = `if(vFade>.01){ vec2 q=floor(gl_FragCoord.xy); if(fract(52.9829*fract(dot(q,vec2(.06711,.00584))))<vFade*1.04-.02) discard; }`
const downTest = /* glsl */`
  if(uShellLen>0.&&chickK>=.5&&!foot&&vPart<=5.){
    if(vSh>0.){
      float h=texture(uNoiseT,vec2(full*.955,y*3.1)).b+texture(uNoiseT,vec2(full*1.91,y*5.7)+.37).b*.5;
      if(h*.86<vSh+.12)discard;
    }
    fur=.42+.95*vSh;
  }else if(uShellLen>0.&&vSh>0.)discard;`
const birdFS = (cutout:boolean)=>LIT_FRAG + /* glsl */`
flat in float vDetail;
in vec3 vW,vN,vP; flat in vec4 vD,vE; flat in float vPart; flat in float vFade; flat in float vSh; uniform float uShellLen; uniform float uNear;
void main(){
  ${cutout?fadeTest:''}
  vec3 eye=uEye-vW; float dist=length(eye);
  vec3 N=normalize(vN), V=eye/dist, P=vP; float y=P.y, kind=vD.w, seed=vE.y; bool flip=vPart==1.||vPart==2., foot=vPart==3.||vPart==4., head=vPart==6.||vPart==7.;
  float full=atan(P.x,P.z), a=abs(full), rough=.62, spec=.10, ao=1.; vec3 c;
  float chickK=kind<.5?0.:1.-smoothstep(1.,2.,kind);
  vec2 fu=vec2(full*(5./6.283185),-y*4.15);
  if(flip)fu=vec2(P.z*7.,-y*3.);
  if(foot)fu=P.xz*8.;
  fu+=vec2(seed,seed*.57);
  // noise.ktx2 packs the broad colour variation and the fine edge grain in RB.
  // The other read packs slope XY, feather colour and roughness in RGBA.
  float storm=smoothstep(.05,.38,uFog.z);
  float grainWeight=vDetail*(1.-storm*smoothstep(10.,16.,dist));
  float sn=max(vD.y,uFog.z*(.74+.26*seed)),snow=0.;
  bool snowZone=sn>.01&&uUnder<.5&&(vPart==0.||flip)&&y>.56;
  // Away from the breast boundary, neither channel affects the dark back
  // below the neck once tip lighting has faded and there is no snow.
  bool plainBack=vPart==0.&&a>1.82&&y<.78&&dist>=5.&&!snowZone;
  vec2 grainUV=vec2(full*.63662,y*1.8)+seed;
  vec2 gx=dFdx(grainUV),gy=dFdy(grainUV),grain=vec2(0.);
  if(!head&&!plainBack&&grainWeight>.02)grain=(textureGrad(uNoiseT,grainUV,gx,gy).rb-.5)*grainWeight;
  float cl=grain.x;
  float layer=vPart==8.?14.:foot?10.:flip?8.:chickK>.3?9.:a<1.31?7.:6.;
  vec4 ft=vec4(.5,.5,.54,.67);
  vec2 dx=dFdx(fu),dy=dFdy(fu),baseUV=fu+cl*.048;
  vec2 bx=dFdx(baseUV),by=dFdy(baseUV);
  if(snowZone){
    float crown=smoothstep(1.037,1.086,y+cl*.023);
    float upper=smoothstep(.57,.75,y)*(1.-smoothstep(.79,.875,y));
    float shoulder=upper*(flip?1.:smoothstep(1.16,1.84,a));
    snow=max(crown,shoulder)*smoothstep(.12,.69,N.y+.13*dot(N.xz,-uWind.xy)+cl*.28);
  }
  // The last mips of mantle, breast and wing converge to the same values.
  vec4 featherMean=vec4(.5,.5,149./255.,148./255.);
  bool plumage=layer>=6.&&layer<=8.;
  if(uNear>0.&&!head&&(vPart!=0.||dist<5.||snow>0.)){
    float baseWeight=plumage?vDetail*(1.-storm*smoothstep(5.,8.,dist)):1.;
    ft=featherMean;
    if(baseWeight>.02){
      ft=textureGrad(uSurface,vec3(baseUV,layer),bx,by);
      ft=mix(featherMean,ft,baseWeight);
      if(dist<4.){
        float detail=plumage?1.-storm*smoothstep(1.4,2.4,dist):1.;
        vec4 fine=featherMean;
        if(detail>.02)fine=textureGrad(uSurface,vec3(fu*2.8+seed,layer),dx*2.8,dy*2.8);
        ft=mix(ft,mix(featherMean,fine,detail),.24);
      }
    }
  }
  // ── 成鳥花色 ──
  float tips=(1.-smoothstep(1.4,3.6,dist))*uNear;
  vec3 back=mix(vec3(.024,.033,.050),vec3(.072,.092,.118),seed)*(1.+tips*(ft.b-.57)*.21);
  vec3 black=vec3(.008,.010,.014),white=vec3(.92,.884,.78);
  if(vPart==0.||vPart==5.){
    float w=grain.y*.09, edge=mix(1.58,1.30,smoothstep(.12,.55,y)); edge=mix(edge,1.02,smoothstep(.62,.86,y)); float d=a-edge+w*.7;
    c=mix(white,back,smoothstep(-.02,.05,d)); float band=smoothstep(.15,.03,abs(d-.05))*smoothstep(.18,.5,y); c=mix(c,black*1.6,band*.92);          // 前胸白、背灰藍、中間一道黑邊
    c=mix(c,vec3(.99,.66,.18),smoothstep(.44,.85,y+cl*.06)*(1.-smoothstep(-.06,.08,d))*.85);                                                                 // 上胸淡黃
    float hy=y+w*.25, throat=0.;
    if(hy>.80){
      throat=smoothstep(.85,.902,hy-.030*cos(a)*step(0.,P.z)); c=mix(c,black,max(throat,smoothstep(.80,.90,hy)*smoothstep(1.75,2.05,a)));                // 頭與後頸黑
      vec2 q=vec2((a-1.32)/.44,(hy-.925)/(hy>.925?.044:.080)); q.x+=(hy-.925)*3.2; float ear=1.-smoothstep(.39,1.27,length(q)+cl*.11); vec3 gold=mix(vec3(.95,.60,.13),vec3(.98,.34,.02),smoothstep(.90,.965,y)); gold=mix(vec3(.90,.72,.30),gold,smoothstep(.845,.90,y)); c=mix(c,gold,ear);  // 耳斑：上橘下黃，往胸口淡掉
    }
    c*=1.+tips*((ft.b-.57)*.12+cl*.032); rough=mix(.58,ft.a,tips); spec=mix(.035,.025,throat); if(vPart==5.) c=back*.6; ao=smoothstep(.02,.22,y)*.45+.55; }
  else if(flip){ float side=vPart==1.?1.:-1., out_=sat((P.x*side-(.108+.080*sin(min((.785-y)/.405*2.4,1.571))))*90.+.5); float rim=smoothstep(.030,.044,abs(P.z+.004+.055*pow((.785-y)/.405,2.))); c=mix(mix(white*.92,black,max(rim,smoothstep(.45,.42,y))),back*.92,out_); c*=mix(.85,1.1,ft.b); float edge=smoothstep(.62,.98,abs(P.z+.004+.055*pow((.785-y)/.405,2.))/.045);
    c=mix(c,vec3(.53,.61,.68)*(.5+ft.b),edge*.54); rough=ft.a; spec=.07; }
  else if(foot){ float leg=smoothstep(.030,.046,y); c=mix(vec3(.034,.038,.045)*(1.+.8*texture(uNoiseT,P.xz*9.).b),mix(back*.8,white*.75,smoothstep(-.01,.03,P.z)),leg); c*=.42+ft.b; rough=ft.a; spec=mix(.18,.05,leg); ao=mix(1.,.55,leg); }
  else if(vPart==6.){ float t=(P.z-.074)/.098, lo=smoothstep(.001,-.004,P.y-(1.0105-.004*t-.017*t*t)); c=mix(vec3(.018,.017,.02),mix(vec3(.95,.36,.20),vec3(.62,.24,.42),t),lo*(1.-smoothstep(.78,.96,t))*smoothstep(.04,.16,t)*smoothstep(.18,.60,abs(P.x)*64.)); rough=.22; spec=.5; }
  else if(vPart==7.){ c=vec3(.018,.010,.007); rough=.05; spec=1.; }
  else { float cr=0.; c=vec3(.78,.76,.68); c*=.84+.16*ft.b+.12*texture(uNoiseT,P.xy*7.).r; rough=ft.a; spec=.18; ao=smoothstep(.02,.16,y)*.6+.4; }
  // ── 絨毛小企鵝：銀灰絨、黑頭、白臉 ──
  if(chickK>0.&&vPart<6.&&!foot){ float nz=texture(uNoiseT,vec2(full*1.3,y*5.)+seed).b; vec3 down=mix(vec3(.27,.285,.31),vec3(.47,.48,.50),nz)*mix(1.,1.18,smoothstep(1.4,.5,a)); vec2 f=vec2((a-.70)/.86,(y-.992)/.064); float face=1.-smoothstep(.85,1.08,length(f)+nz*.12); vec3 k=mix(down,vec3(.022,.022,.026),smoothstep(.93,.965,y+nz*.02)); k=mix(k,vec3(.80,.80,.78),face*smoothstep(.915,.945,y)); if(flip) k=down*.85;
    if(kind<1.02)c=k; else c=mix(c,k,smoothstep(kind-1.15,kind-.95,texture(uNoiseT,vec2(full*.32,y*.9)+seed*3.).r*.9+.05)); spec=mix(spec,.03,chickK); rough=.9; }
  if(kind>=1.98){ c=mix(c,vec3(dot(c,vec3(.33)))*1.15,vPart==0.&&y>.84&&y<.99?.55:.12); }  // 剛換好羽的少年：耳斑還是淡的
  float fur=1.;
  ${cutout?downTest:''}
  // Only upward-facing crown, shoulders and upper mantle collect snow.
  vec3 Nw=N;
  if(snow>.02){
    float rime=132./255.;
    if(grainWeight>.02)rime=mix(rime,textureGrad(uSurface,vec3(fu,17.),dx,dy).b,grainWeight);
    float nz=rime*.62+ft.b*.38;
    float k=snow*smoothstep(.31,.83,sn*.76+nz*.55)*.83;
    c=mix(c,vec3(.79,.845,.90),k); spec=mix(spec,.04,k); rough=mix(rough,.86,k);
  }
  float near=uNear*(1.-smoothstep(2.,5.,dist));
  if(near>0.&&(tips>0.||foot||chickK>.5)&&(vPart==0.||flip||foot)){ vec3 T=normalize(cross(vec3(0,1,0),N)+1e-4), Bt=cross(N,T); vec2 g=(ft.xy-.5)*2.*near*(foot?.89:chickK>.5?.26:.22*tips); g+=vec2(cl,cl*.6)*.04*tips; N=normalize(N-T*g.x+Bt*g.y); }
  float ndl=dot(N,uSun), wrap=.18; float sh=shadowAt(vShadowN,vShadowF); float dif=sat((ndl+wrap)/(1.+wrap)); vec3 L=uSunC*dif*sh;
  vec3 H=normalize(uSun+V); float nh=sat(dot(N,H)), sp=pow(nh,2./(rough*rough+.01))*(.4/(rough*rough+.04));
  float rim=1.-sat(dot(N,V)),rim2=rim*rim,fr=rim2*rim2;
  vec3 A=ambient(N)*ao; vec3 col=c*(L*.32+A)*fur+uSunC*sp*spec*sh*.25*step(0.,ndl+.1)+ polar(reflect(-V,N),rough)*(.018+fr*(.15+spec*.44));
  if((vPart==0.||flip)&&near>0.){
    vec3 fiber=normalize(vec3(0.,1.,0.)-Nw*Nw.y+vec3(.001));
    float sheen=pow(sat(1.-abs(dot(fiber,H))),7.)*sat(.3+ndl);
    col+=(uSunC*sh*.066+uSky*.18)*sheen*(.38+ft.b)*near;
    col+=fr*(.4+ft.b)*(uSky*.21+uSunC*sh*.051);
  }
  if(uFog.z>.05){
    float inner=1.-smoothstep(1.2,3.2,length(vW.xz));
    col*=mix(1.12,.68,inner);
    col+=vec3(.105,.049,.017)*inner*(.45+fr)*vD.z*uFog.z;
    col+=uSky*fr*(.11+.19*seed)*uFog.z;
    col+=vec3(.18,.086,.008)*smoothstep(.35,.65,c.r-c.b)*uFog.z;
  }
  if(vPart==7.) { col+=vec3(1.6)*smoothstep(.968,.999,dot(N,normalize(V+vec3(.14,.52,.12)))); col+=vec3(1.)*pow(nh,300.)*3.*max(uSunC.r,.4)+skyAt(reflect(-V,N))*.10; }
  // 背光時絨毛邊透光
  float backlight=sat(dot(-V,uSun)),bk=backlight*backlight*backlight*fr*sh; col+=uSunC*bk*.35*(.4+chickK);
  // 體溫：冷的發藍、暖的有暖色邊光
  float warm=vD.z; float tk=vD.x; col=mix(col,col*vec3(.72,.90,1.22)+vec3(.0,.012,.03),sat(.55-warm)*1.4);
  if(uWarmth.w*tk>0.&&warm>.55)col+=vec3(1.,.42,.10)*(uWarmth.w*tk*smoothstep(.55,1.,warm))*(.012+.34*pow(rim,2.4));
  if(uRip.z>=0.){ float d=length(vW.xz-uRip.xy)-uRip.z; col+=vec3(1.,.55,.18)*exp(-d*d*2.2)*uRip.w*(.035+.62*rim*sqrt(rim))*smoothstep(.1,.9,y); }
  float mk=vE.w; if(mk>2.5) col+=vec3(1.,.58,.16)*rim2*(.9+.4*sin(uTime*4.)); else if(mk>1.5) col+=vec3(1.,.66,.30)*pow(rim,2.6)*.45; else if(mk>.5) col+=(uHor+uSky)*rim2*rim*.22;
  if(uUnder>.5){ float ca=texture(uNoiseT,vW.xz*.16+vec2(uTime*.05,0)).g*texture(uNoiseT,vW.xz*.13-vec2(0,uTime*.06)).g; col=col*vec3(.58,.83,.94)+c*vec3(.35,.75,.8)*pow(ca,3.)*max(N.y,0.)*2.2*exp(vW.y*.08); }
  if(uAurora>.0&&vE.z>.0&&near>0.&&(vPart==0.||vPart==8.)){
    float breast=vPart==8.?1.:smoothstep(.39,.79,c.b)*(1.-smoothstep(1.03,1.33,a));
    float feather=vPart==8.?1.:1.+tips*((ft.b-.57)*2.4+cl*.10+(ft.g-.5)*.52);
    float light=dot(col,vec3(.26,.62,.12));
    vec3 fill=vec3(1.12,1.,.84)*(light+.075*ao+.045*max(0.,N.y))*feather;
    col=mix(col,fill,breast*near*sat(uAurora)*.86);
  }
  col=uUnder>.5?fogged(col,vW):hazed(col);
  if(uFog.z>.05&&(vPart==0.||flip||vPart==5.)){
    // 近處背羽保留暗灰，霧中的遠景、積雪、胸口和耳斑仍用原色。
    float dark=(1.-smoothstep(.13,.36,c.r))*smoothstep(.06,.32,uFog.z)
      *(1.-smoothstep(5.,16.,dist));
    float luma=dot(col,vec3(.26,.62,.12));
    col=mix(col,luma*vec3(1.045,1.,.96),dark*(.89+.11*dif*sh));
  }
  put(col,1.); }`
const DVS=VERT+POSE+`uniform mat4 uLight;
void main(){
  unpackBird();
  vec2 center=(uLight*vec4(iA.xyz,1.)).xy;
  // Orthographic half-width 13 m. Include the entire leaning, moving bird.
  if(max(abs(center.x),abs(center.y))>1.+2.*iE.x/13.){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  vec3 p=position,n=normal;pose(p,n);gl_Position=uLight*vec4(p,1.);
}`

// Both passes and the soft footprint reuse the same 24 bytes per bird.
const contactVS=VERT+POSE+`out vec2 corner;
void main(){
  unpackBird();corner=position.xz;
  vec3 p=position*vec3(.32,0.,.29+.32*smoothstep(.4,1.4,iB.x))*iE.x;
  p.xz=rot(-iA.w)*p.xz;
  p+=iA.xyz;p.y+=.018;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
const contactFS=FRAG+`in vec2 corner;
void main(){if(uUnder>.5)discard;vec2 q=corner;q.x+=.13*q.y*q.y;oC=vec4(.012,.029,.071,.41*(1.-smoothstep(.02,.92,dot(q,q))));}`
const factors=[32,64,127,127,56,48,120,90,127,127,127,60,100,127,127,1]
export class Crowd {
  group=new THREE.Group()
  shadow=new THREE.Group()
  dist=[2.6,9,22]
  private marchAt=-1
  private march=new Float32Array(20)
  private eff=this.dist.slice()
  private caps:number[]
  private buckets:ReturnType<Crowd['bucket']>[]=[]
  private origin={value:0}
  private originX={value:0}
  readonly pixelHeight={value:824}
  private fades:ReturnType<Crowd['bucket']>[]=[]
  private fadeCount=0
  private n=new Int32Array(6)
  private want=new Int32Array(4)
  private bucket(cap:number){
    const loc=new THREE.InstancedInterleavedBuffer(new Int16Array(4*cap),4)
    const pose=new THREE.InstancedInterleavedBuffer(new Int8Array(16*cap),16)
    loc.setUsage(THREE.DynamicDrawUsage);pose.setUsage(THREE.DynamicDrawUsage)
    const parts:THREE.InstancedBufferGeometry[]=[]
    function dress(base:THREE.BufferGeometry){
      const g=new THREE.InstancedBufferGeometry()
      g.index=base.index
      for(const k in base.attributes)g.setAttribute(k,base.attributes[k])
      g.setAttribute('loc',new THREE.InterleavedBufferAttribute(loc,4,0))
      ;['stance','headPose','coat','identity'].forEach((k,i)=>g.setAttribute(k,new THREE.InterleavedBufferAttribute(pose,4,4*i)))
      parts.push(g);g.instanceCount=0
      return g
    }
    return {loc,pose,parts,dress,order:new Int32Array(cap)}
  }
  constructor(cap:number,light:{value:THREE.Matrix4}){
    this.caps=[4,34,80,cap,3,48]
    const proxy=build(3),plane=new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2)
    const depth=mat(DVS,'precision highp float;out vec4 o;void main(){o=vec4(1.);}',{
      u:{uLight:light,uOrigin:this.origin,uOriginX:this.originX},side:THREE.DoubleSide,colorWrite:false})
    const ao=mat(contactVS,contactFS,{u:{uOrigin:this.origin,uOriginX:this.originX},transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})
    const add=(parent:THREE.Group,g:THREE.BufferGeometry,m:THREE.Material,order:number)=>{
      const mesh=new THREE.Mesh(g,m)
      mesh.frustumCulled=mesh.matrixAutoUpdate=false
      mesh.renderOrder=order;parent.add(mesh)
    }
    this.caps.forEach((max,i)=>{
      const b=this.bucket(max);this.buckets.push(b)
      if(i<5){
        const u={uOrigin:this.origin,uOriginX:this.originX,uPixelHeight:this.pixelHeight,uNear:{value:i===3?0:1},uShellLen:{value:i===4?.036:0}}
        const base=i===4?build(1,6):build(i)
        const body=(cut:boolean)=>mat(VS,birdFS(cut),{u:{...u,uCutout:{value:cut}}})
        add(this.group,b.dress(base),body(i===4),i===4?-5:-6+i)
        if(i!==4){
          // Reuse the static mesh. Only the narrow band crossing the camera
          // needs a second instance stream, never the entire sorted flock.
          const fade=this.bucket(max)
          this.fades.push(fade)
          add(this.group,fade.dress(base),body(true),-6+i+.1)
        }
        if(i!==3)add(this.group,b.dress(plane),ao,.75)
      }
      add(this.shadow,b.dress(proxy),depth,0)
    })
  }
  update(f:Flock,cam:THREE.Vector3,dir:THREE.Vector3,tan:number,shadowR:number,focus:THREE.Vector3,_time:number,aurora=false){
    const n=this.n,D=f.data,C=this.caps,[d0,d1,d2]=this.eff,W=this.want
    n.fill(0);W.fill(0)
    this.origin.value=Math.round(cam.z);this.originX.value=Math.round(cam.x)
    const cone=1/Math.sqrt(1+tan*tan)
    const closeAurora=aurora&&cam.distanceToSquared(focus)<5
    for(let i=0;i<f.n;i++){
      const o=i*BN,x=D[o],y=D[o+1],z=D[o+2],s=D[o+16]
      const ax=x-cam.x,ay=y+.5*s-cam.y,az=z-cam.z,q=ax*dir.x+ay*dir.y+az*dir.z
      const d=Math.sqrt(ax*ax+ay*ay+az*az),rx=x-focus.x,rz=z-focus.z
      const hero=D[o+19]===1
      // 極光最後一鏡，避免正前方的同伴擋住腳上的蛋。
      if(closeAurora&&!hero&&rx*rx+rz*rz<1.2&&
        rx*(cam.x-focus.x)+rz*(cam.z-focus.z)>.08&&
        Math.abs(rx*dir.z-rz*dir.x)<.54)continue
      if(!hero&&(q<d*cone-1.25||d>115||Math.abs(az)>127||Math.abs(ax)>127||U.uUnder.value>.5&&y>.5)){
        if(rx*rx+rz*rz<shadowR*shadowR&&n[5]<C[5]&&U.uUnder.value<.5)this.copy(D,o,5,n[5]++)
        continue
      }
      const e=d/(.35+s*.65),k=D[o+15]
      // Keep the same LOD quotas. Sort only the selected instances, by camera
      // depth in millimetres, with the original bird index in the low 12 bits.
      const key=(Math.round(q*1000)<<12)|i
      if(k>.5&&k<1.5&&d<7&&n[4]<C[4]){this.buckets[4].order[n[4]++]=key;continue}
      let lv=e<d0||hero&&d<9?0:e<d1?1:e<d2?2:3
      W[lv]++
      while(lv<3&&n[lv]>=C[lv])lv++
      if(n[lv]<C[lv])this.buckets[lv].order[n[lv]++]=key
    }
    for(let lv=0;lv<5;lv++){
      const count=n[lv],order=this.buckets[lv].order
      if(count>1)(count===order.length?order:order.subarray(0,count)).sort()
      for(let j=0;j<count;j++)this.copy(D,(order[j]&4095)*BN,lv,j)
    }
    // Distant return parties share the cheapest body and never enter game.birds.
    if(!aurora)this.marchAt=-1
    if(aurora){
      if(this.marchAt<0)this.marchAt=_time
      const p=this.march
      for(let j=0;j<44&&n[3]<C[3];j++){
        const angle=(j>>3)*1.14+.41,seed=(j*.618)%1
        const r=18+(j%8)*.88+seed*.62-.6*(_time-this.marchAt)
        const x=Math.sin(angle)*r+.34*Math.sin(r),z=Math.cos(angle)*r
        if((x-cam.x)*dir.x+(z-cam.z)*dir.z<0)continue
        p[0]=x;p[1]=ground('colony',x,z);p[2]=z;p[3]=angle+Math.PI
        p[6]=_time*1.37+seed;p[7]=.83;p[14]=.84;p[16]=.88+.21*seed;p[17]=seed
        this.copy(p,0,3,n[3]++)
      }
    }
    for(let i=0;i<3;i++)this.eff[i]=W[i]>C[i]?this.eff[i]*.97:W[i]<C[i]*.8?Math.min(this.dist[i],this.eff[i]*1.01):this.eff[i]
    const lx=focus.x-cam.x,lz=focus.z-cam.z,L=Math.max(.01,Math.hypot(lx,lz))
    this.fadeCount=0
    for(let i=0;i<6;i++){
      const b=this.buckets[i]
      if(i<4){
        // Conservative bounds for the two smoothstep ramps in VS. Use the
        // packed coordinates, including finale birds. Fully hidden birds are
        // clipped in VS and do not require the dither program.
        const loc=b.loc.array,pose=b.pose.array,fade=this.fades[i]
        let count=0
        if(U.uUnder.value<.5)for(let j=0;j<n[i];j++){
          const k=j*4,mark=pose[j*16+15]
          if(mark===1||mark===2||Math.abs(loc[k+1]/512-cam.y)>3.001)continue
          const x=loc[k]/256+this.originX.value-cam.x,z=loc[k+2]/256+this.origin.value-cam.z
          const d2=x*x+z*z,t=(x*lx+z*lz)/L,w=Math.abs(x*lz-z*lx)/L
          if(d2<1.65**2||t>.001&&t<L-.43&&w<.46)continue
          if(d2<1.69**2||t>=-.001&&t<L-.39&&w<.50){
            for(let m=0;m<4;m++)fade.loc.array[count*4+m]=loc[k+m]
            for(let m=0;m<16;m++)fade.pose.array[count*16+m]=pose[j*16+m]
            count++
          }
        }
        fade.parts[0].instanceCount=count
        this.fadeCount+=count
        if(count)for(const a of [fade.loc,fade.pose]){
          a.clearUpdateRanges();a.addUpdateRange(0,count*a.stride);a.needsUpdate=true
        }
      }
      for(const g of b.parts)g.instanceCount=n[i]
      if(n[i])for(const a of [b.loc,b.pose]){
        a.clearUpdateRanges();a.addUpdateRange(0,n[i]*a.stride);a.needsUpdate=true
      }
    }
  }
  private copy(src:Float32Array,o:number,k:number,j:number){
    const b=this.buckets[k],a=b.loc.array,p=b.pose.array,i=4*j
    a[i]=Math.round((src[o]-this.originX.value)*256);a[i+1]=Math.round(src[o+1]*512)
    a[i+2]=Math.round((src[o+2]-this.origin.value)*256)
    const yaw=src[o+3]
    a[i+3]=Math.round((yaw-6.283185307*Math.round(yaw/6.283185307))*10000)
    for(let t=0;t<16;t++){
      const x=src[o+4+t]
      p[j*16+t]=Math.max(-127,Math.min(127,Math.round((t===2?x-Math.floor(x):x)*factors[t])))
    }
  }
  get counts(){return [...this.n]}
  get uploadBytes(){return this.n.reduce((sum,n)=>sum+n*24,this.fadeCount*24)}
}
