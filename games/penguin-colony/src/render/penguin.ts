// 皇帝企鵝：一個模型（四級細度）、一支著色器。姿勢全部在頂點著色器裡由 20 個數字算出來。
import * as THREE from 'three'
import { BN, STRIDE, type Flock } from '../contract'
import { FRAG, VERT, mat } from './glsl'

// ───────────── 模型：身高 1.12 公尺，面向 +z，腳底 y=0 ─────────────
/** 身體的截面：y、中心 z、半寬、前厚、後厚 */
const RINGS = [
  [0.020, -.004, .010, .010, .010], [0.026, -.004, .085, .080, .085], [0.055, -.002, .128, .122, .124], [0.12, 0, .158, .156, .150], [0.24, .005, .181, .184, .164], [0.38, .010, .189, .196, .166], [0.52, .010, .180, .186, .157],
  [0.64, .008, .163, .162, .142], [0.74, .005, .139, .130, .121], [0.80, .007, .114, .104, .103], [0.855, .011, .087, .082, .085], [0.90, .017, .071, .068, .074], [0.94, .023, .0645, .063, .070], [0.985, .027, .0645, .064, .070],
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
  for (let s = 0; s <= shells; s++) M.tube(ys.map((y) => { const [z, w, f, b] = ringAt(y); return oval(R, (x, c) => [x * w, y, z + c * (c > 0 ? f : b)]) }), PART.body, true, shells ? s / shells : 0)
  if (lv < 3) { // 嘴：細長、尖端微微下彎；下緣那片橘粉在著色器裡上色
    const n = [10, 6, 4][lv], K = [7, 4, 2][lv]; M.tube(Array.from({ length: K + 1 }, (_, i) => { const t = i / K, w = .0165 * (1 - t) ** .75 + .0012, h = .0185 * (1 - t) ** .7 + .0016, z = .074 + .098 * t, y = 1.012 - .004 * t - .017 * t * t; return oval(n, (x, c) => [x * w, y + c * h, z]) }), PART.beak)
  } else M.tube([oval(3, (x, c) => [x * .014, 1.01 + c * .014, .08]), oval(3, (x, c) => [x * .002, .995 + c * .002, .17])], PART.beak)
  if (lv < 2) for (const s of [1, -1]) M.tube([0, .35, .7, .92, 1].map((t) => { const a = t * Math.PI / 2; return oval(lv ? 5 : 9, (x, c) => [s * (.0500 + .0072 * Math.sin(a)), 1.030 + c * .0086 * Math.cos(a), .058 + x * .0092 * Math.cos(a)]) }), PART.eye, s > 0)
  for (const s of [1, -1]) { // 鰭翅：肩膀寬、手腕微彎、尖端圓
    const K = [9, 6, 4, 2][lv], n = [10, 8, 4, 3][lv]
    M.tube(Array.from({ length: K + 1 }, (_, i) => { const t = i / K, w = (.020 + .034 * Math.sin(Math.min(1, t * 2.6) * Math.PI * .5)) * Math.sqrt(Math.max(.02, 1 - t ** 4)) * (1 - .30 * t), th = .019 * (1 - .66 * t) + .0015, y = .785 - .37 * t, z = -.004 - .055 * t * t + .012 * Math.sin(t * 3.1); return oval(n, (x, c) => [s * (.108 + .080 * Math.sin(Math.min(t * 2.4, 1.571)) + x * th), y, z + c * w]) }), s > 0 ? PART.flipL : PART.flipR, s < 0)
    const F = s > 0 ? PART.footL : PART.footR, fx = s * .062 // 腳：披羽的短腿、腳背＋三趾＋爪
    if (lv < 3) M.tube([[.150, .060, .058, 0], [.085, .050, .050, -.004], [.045, .040, .044, -.002], [.022, .030, .034, .004]].map(([y, w, d, z]) => oval([10, 7, 4][lv], (x, c) => [fx + x * w, y, z + c * d])), F)
    if (lv < 2) {
      M.tube([[.0, .046, -.02, .024, .022], [.4, .034, .012, .031, .020], [1, .018, .052, .040, .013]].map(([, y, z, w, h]) => oval(lv ? 6 : 8, (x, c) => [fx + x * w, y + c * h, z])), F)
      for (const k of [-1, 0, 1]) M.tube((lv ? [0, .7, 1] : [0, .35, .7, .82, 1]).map((t) => { const L = k ? .072 : .09, w = t > .8 ? .0045 * (1 - t) * 5 + .0006 : .0125 - .003 * t, h = t > .8 ? .006 * (1 - t) * 5 + .0006 : .012 - .0035 * t; return oval(lv ? 4 : 6, (x, c) => [fx + k * (.022 + .022 * t) + x * w, .0135 - .006 * t * t + c * h + (t > .3 && t < .8 ? .003 : 0), .045 + L * t]) }), F)
    } else M.tube([oval(3, (x, c) => [fx + x * .03, .035 + c * .025, -.015]), oval(3, (x, c) => [fx + x * .052, .012 + c * .012, .115])], F)
  }
  if (lv < 3) M.tube([0, .5, 1].map((t) => oval(lv ? 4 : 7, (x, c) => [x * (.055 - .03 * t), .115 - .092 * t + c * (.018 - .014 * t), -.105 - .115 * t])), PART.tail, true)
  if (lv < 3 && !shells) { const n = [16, 9, 6][lv], K = [10, 6, 4][lv]; M.tube(Array.from({ length: K + 1 }, (_, i) => { const a = (i / K) * Math.PI, y = -Math.cos(a), w = Math.sin(a) * (1 - .10 * y); return oval(n, (x, c) => [x * w * .044, .088 + y * .058, .118 + c * w * .044]) }), PART.egg, true) }
  return M.geo()
}

// ───────────── 姿勢 ─────────────
export const POSE = /* glsl */`
in float part; in float shell; in vec4 iA,iB,iC,iD,iE;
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
    if(!flip&&!head){ float b=.010*sin(T*(1.6+seed)); p.xz*=1.+b*smoothstep(.1,.4,p.y)*(1.-smoothstep(.6,.8,p.y)); float e=iE.z*smoothstep(.30,.10,p.y)*smoothstep(.0,.12,p.z); p.z+=e*.045; p.y-=e*.012*(1.-smoothstep(.35,1.,iE.z)); }
    // 擠團：縮脖子、聳肩、變圓
    float up=smoothstep(.62,1.02,p.y); p.y-=tuck*.115*up; p.z+=tuck*.05*up; if(!head&&!flip) p.xz*=1.+tuck*.055*smoothstep(.05,.3,p.y)*(1.-smoothstep(.72,.9,p.y));
    // 游泳：身體收成水滴形，尾端變細
    if(!flip&&!head&&uUnder>.5){ float k=lie*smoothstep(.46,.04,p.y); p.xz*=1.-.50*k; p.xz*=1.-.06*lie; }
    // 頭頸：一段一段慢慢彎，趴下時自動抬頭看前面
    float str=lie*(uUnder>.5?1.:.55), hw=head?1.:smoothstep(.76+.12*str,.985+.01*str,p.y); if(!flip){ float bend=iC.x+tuck*.62-1.5*lie+chick*.05+.05*sin(T*.7)*(1.-tuck), yaw=iC.y+.10*sin(T*.43+seed*9.)*(1.-lie); vec3 piv=vec3(0,.835-.09*tuck+.115*str,-.004+.014*str); ry(p,n,piv,yaw*hw); rx(p,n,piv,bend*hw); if(lie>0.) p.z-=lie*.012*hw; }
    if(flip){ vec3 o=vec3(s*.138,.782-.05*tuck,-.004); float t=sat((o.y-p.y)/.37), beat=iC.w; rx(p,n,o,-.16*lie-.10*ga*sin(6.2832*ph)*s-tuck*.10); rz(p,n,o,s*(.05+iC.z*1.35+beat+.05*ga+.05*sin(T*1.1+s)*(1.-lie))); p.xy+=vec2(s,0.)*t*t*beat*-.06; }
    // 走路：重心移到站著的那隻腳上，身體跟著倒過去
    float sw=sin(6.2832*(ph-.05))*ga; rz(p,n,vec3(0,.03,0),-.155*sw*(1.-lie)); p.x+=.018*sw*(1.-lie); ry(p,n,vec3(0),.10*sw*(1.-lie)); p.y+=.012*ga*abs(cos(6.2832*(ph-.05)));
  }
  if(foot){ float f=fract(ph+(s>0.?0.:.5)); const float D=.60; float st=f<D?D*.5-f:0., u=(f-D)/(1.-D), z=f<D?st*ST:mix(-D*.5,D*.5,u*u*(3.-2.*u))*ST; float lift=f<D?0.:sin(3.1416*u)*.055; vec3 o=vec3(s*.062,.04,0.); rx(p,n,o,ga*(f<D?0.:.55*sin(3.1416*u)*(u<.5?1.:-.5))); float an=1.-.85*smoothstep(.04,.15,position.y); p.z+=z*ga*(1.-lie)*an; p.y+=lift*ga*(1.-lie)*an; ry(p,n,o,s*.20*(1.-lie)); rx(p,n,o,1.35*lie); p.z-=.05*lie; p.y+=.05*lie+iE.z*.0; }
  if(egg) p.y+=0.;
  // 發抖
  float cold=(1.-iD.z)*(1.-iD.z)*step(iD.z,.55); p.x+=sin(uTime*47.+seed*50.+p.y*9.)*.0035*cold*(foot?0.:1.);
  // 倒下：站直→趴平，肚子貼地
  float pr=sin(clamp(P,0.,1.571)); rx(p,n,vec3(0,.10*(1.-lie),0.),P); p.y+=.185*pr*lie; p.z-=.50*pr*lie;
  rz(p,n,vec3(0,.18*lie,0),-iB.y); p*=iE.x; ry(p,n,vec3(0),iA.w); p+=iA.xyz; }
`
const VS = VERT + POSE + /* glsl */`
out vec3 vW,vN,vP; out vec4 vD,vE; flat out float vPart; flat out float vFade; out float vSh; uniform float uShellLen;
void main(){ vec3 p=position, n=normal; vP=p; if(uShellLen>0.){ float fa=atan(abs(p.x),p.z), sl=uShellLen*(1.-.86*smoothstep(1.75,1.2,fa)*smoothstep(.93,.97,p.y))*(1.-.45*smoothstep(.86,.95,p.y)); p+=n*shell*sl; p.y-=shell*shell*sl*.45; } pose(p,n); vW=p; vN=n; vD=iD; vE=iE; vPart=part; vSh=shell; { vec2 q=iA.xz-uEye.xz, l=uFocus.xz-uEye.xz; float d=length(q), L=max(length(l),.01), t=dot(q,l)/L, w=abs(q.x*l.y-q.y*l.x)/L; float a=max(smoothstep(1.72,1.62,d), smoothstep(.52,.44,w)*step(0.,t)*smoothstep(L-.36,L-.46,t)); vFade=iE.w>.5&&iE.w<2.5||uUnder>.5?0.:clamp(a*5.-2.,0.,1.)*step(abs(iA.y-uEye.y),3.); } gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`
const FS = FRAG + /* glsl */`
in vec3 vW,vN,vP; in vec4 vD,vE; flat in float vPart; flat in float vFade; in float vSh; uniform float uShellLen; uniform float uNear;
void main(){
  if(vFade>.01){ vec2 q=floor(gl_FragCoord.xy); if(fract(52.9829*fract(dot(q,vec2(.06711,.00584))))<vFade*1.04-.02) discard; }
  vec3 N=normalize(vN), V=normalize(uEye-vW), P=vP; float y=P.y, kind=vD.w, seed=vE.y; bool flip=vPart==1.||vPart==2., foot=vPart==3.||vPart==4., head=vPart==6.||vPart==7.;
  float a=atan(abs(P.x),P.z), full=atan(P.x,P.z), rough=.62, spec=.10, ao=1.; vec3 c;
  vec2 fu=vec2(full*(6./6.2832)*1., y*4.6); if(flip) fu=vec2(P.z*9.,y*7.5); else if(y>.86) fu*=vec2(1.,1.7);
  float cl=texture(uNoiseT,vec2(full*.64,y*2.1)+seed).r-.5; vec3 ft=vec3(.5,.5,.7); if(uNear>0.) ft=texture(uFeatherT,vec2(fu.x,-fu.y)*vec2(1.,1.)).rgb;
  float chickK=kind<.5?0.:1.-smoothstep(1.,2.,kind);
  // ── 成鳥花色 ──
  vec3 back=mix(vec3(.050,.062,.088),vec3(.15,.175,.215),smoothstep(.45,1.,ft.b)*(uNear>0.?1.:.6)), black=vec3(.012,.013,.017), white=vec3(.735,.725,.69);
  if(vPart==0.||vPart==5.){
    float w=texture(uNoiseT,vec2(full*.5,y*1.7)+seed).b*.09-.045, edge=mix(1.58,1.30,smoothstep(.12,.55,y)); edge=mix(edge,1.02,smoothstep(.62,.86,y)); float d=a-edge+w*.7;
    c=mix(white,back,smoothstep(-.02,.05,d)); float band=smoothstep(.15,.03,abs(d-.05))*smoothstep(.18,.5,y); c=mix(c,black*1.6,band*.92);          // 前胸白、背灰藍、中間一道黑邊
    c=mix(c,vec3(.80,.66,.32),smoothstep(.60,.80,y)*(1.-smoothstep(.0,.05,d))*.55);                                                                 // 上胸淡黃
    float hy=y+w*.25, throat=smoothstep(.868,.884,hy-.030*cos(a)*step(0.,P.z)); c=mix(c,black,max(throat,smoothstep(.80,.90,hy)*smoothstep(1.75,2.05,a)));                // 頭與後頸黑
    vec2 q=vec2((a-1.32)/.44,(hy-.925)/(hy>.925?.044:.080)); q.x+=(hy-.925)*3.2; float ear=1.-smoothstep(.72,1.02,length(q)); vec3 gold=mix(vec3(.95,.60,.13),vec3(.98,.34,.02),smoothstep(.90,.965,y)); gold=mix(vec3(.90,.72,.30),gold,smoothstep(.845,.90,y)); c=mix(c,gold,ear);  // 耳斑：上橘下黃，往胸口淡掉
    c*=mix(.86,1.08,ft.b)*(1.+cl*.30); rough=.7; spec=mix(.06,.045,throat); if(vPart==5.) c=back*.6; ao=smoothstep(.02,.22,y)*.45+.55; }
  else if(flip){ float side=vPart==1.?1.:-1., out_=sat((P.x*side-(.108+.080*sin(min((.785-y)/.37*2.4,1.571))))*90.+.5); float rim=smoothstep(.030,.044,abs(P.z+.004+.055*pow((.785-y)/.37,2.))); c=mix(mix(white*.92,black,max(rim,smoothstep(.45,.42,y))),back*.92,out_); c*=mix(.85,1.1,ft.b); spec=.14; }
  else if(foot){ float leg=smoothstep(.030,.046,y); c=mix(vec3(.020,.019,.022)*(1.+.8*texture(uNoiseT,P.xz*9.).b),mix(back*.8,white*.75,smoothstep(-.01,.03,P.z)),leg); rough=.42; spec=mix(.25,.05,leg); ao=mix(1.,.55,leg); }
  else if(vPart==6.){ float t=(P.z-.074)/.098, lo=smoothstep(.001,-.004,P.y-(1.0105-.004*t-.017*t*t)); c=mix(vec3(.018,.017,.02),mix(vec3(.95,.36,.20),vec3(.62,.24,.42),t),lo*smoothstep(.98,.80,t)*smoothstep(.0,.10,t)); rough=.22; spec=.5; }
  else if(vPart==7.){ c=vec3(.018,.010,.007); rough=.05; spec=1.; }
  else { float cr=0.; c=vec3(.78,.76,.68); c*=.94+.12*texture(uNoiseT,P.xy*7.).r; rough=.45; spec=.18; ao=smoothstep(.02,.16,y)*.6+.4; }
  // ── 絨毛小企鵝：銀灰絨、黑頭、白臉 ──
  if(chickK>0.&&vPart<6.&&!foot){ float nz=texture(uNoiseT,vec2(full*1.3,y*5.)+seed).b; vec3 down=mix(vec3(.27,.285,.31),vec3(.47,.48,.50),nz)*mix(1.,1.18,smoothstep(1.4,.5,a)); vec2 f=vec2((a-.70)/.86,(y-.992)/.064); float face=1.-smoothstep(.85,1.08,length(f)+nz*.12); vec3 k=mix(down,vec3(.022,.022,.026),smoothstep(.93,.965,y+nz*.02)); k=mix(k,vec3(.80,.80,.78),face*smoothstep(.915,.945,y)); if(flip) k=down*.85;
    float molt=smoothstep(kind-1.15,kind-.95,texture(uNoiseT,vec2(full*.32,y*.9)+seed*3.).r*.9+.05); c=mix(c,k,kind<1.02?1.:molt); spec=mix(spec,.03,chickK); rough=.9; }
  if(kind>=1.98){ c=mix(c,vec3(dot(c,vec3(.33)))*1.15,vPart==0.&&y>.84&&y<.99?.55:.12); }  // 剛換好羽的少年：耳斑還是淡的
  float fur=1.; if(uShellLen>0.){ float h=texture(uNoiseT,vec2(full*.955,y*3.1)).b+texture(uNoiseT,vec2(full*1.91,y*5.7)+.37).b*.5; if(chickK<.5||foot||vPart>5.) { if(vSh>0.) discard; } else { if(h*.86<vSh+.12&&vSh>0.) discard; fur=.42+.95*vSh; } }
  // ── 霜雪：朝上與迎風面先白 ──
  float sn=vD.y; vec3 Nw=N; if(sn>.01&&!foot){ float nz=texture(uNoiseT,vec2(full*.9,y*2.6)+seed).b*.7+texture(uFeatherT,vec2(fu.x,-fu.y)).b*.3; float wd=dot(N.xz,-normalize(uWind.xy+1e-4))*.5+.5, k=sat((sn*1.10+N.y*.35+wd*.62-.60-nz*.80)*3.2); k*=vPart==7.?0.:mix(1.,.38,smoothstep(.80,.90,y)); c=mix(c,vec3(.80,.86,.95),k*.94); spec=mix(spec,.05,k); rough=mix(rough,.85,k); }
  float near=uNear*smoothstep(9.,2.5,length(uEye-vW));
  if(near>0.&&(vPart==0.||flip)){ vec3 T=normalize(cross(vec3(0,1,0),N)+1e-4), Bt=cross(N,T); vec2 g=(ft.xy-.5)*2.*near*(chickK>.5?.1:.62); g+=vec2(cl,cl*.6)*.35; N=normalize(N-T*g.x+Bt*g.y); }
  float ndl=dot(N,uSun), wrap=.18; float sh=sunlit(vW,Nw,.045); float dif=sat((ndl+wrap)/(1.+wrap)); vec3 L=uSunC*dif*sh;
  vec3 H=normalize(uSun+V); float nh=sat(dot(N,H)), sp=pow(nh,2./(rough*rough+.01))*(.4/(rough*rough+.04)); float fr=pow(1.-sat(dot(N,V)),4.);
  float gnd=sat((vW.y-0.)*0.+1.); vec3 A=ambient(N)*ao*gnd; vec3 col=c*(L*.32+A)*fur+uSunC*sp*spec*sh*.25*step(0.,ndl+.1)+ (skyAt(reflect(-V,N))*.5+A*.5)*fr*(.10+spec*.5);
  if(vPart==7.) { col+=vec3(1.)*pow(nh,300.)*3.*max(uSunC.r,.4)+skyAt(reflect(-V,N))*.10; }
  // 背光時絨毛邊透光
  float bk=pow(sat(dot(-V,uSun)),3.)*fr*sh; col+=uSunC*bk*.35*(.4+chickK);
  // 體溫：冷的發藍、暖的有暖色邊光
  float warm=vD.z; float tk=vD.x; col=mix(col,col*vec3(.72,.90,1.22)+vec3(.0,.012,.03),sat(.55-warm)*1.4); col+=vec3(1.,.42,.10)*(uWarmth.w*tk*smoothstep(.55,1.,warm))*(.012+.34*pow(1.-sat(dot(N,V)),2.4));
  if(uRip.z>=0.){ float d=length(vW.xz-uRip.xy)-uRip.z; col+=vec3(1.,.55,.18)*exp(-d*d*2.2)*uRip.w*(.035+.62*pow(1.-sat(dot(N,V)),1.5))*smoothstep(.1,.9,y); }
  float mk=vE.w; if(mk>2.5) col+=vec3(1.,.58,.16)*pow(1.-sat(dot(N,V)),2.)*(.9+.4*sin(uTime*4.)); else if(mk>1.5) col+=vec3(1.,.66,.30)*pow(1.-sat(dot(N,V)),2.6)*.45; else if(mk>.5) col+=(uHor+uSky)*pow(1.-sat(dot(N,V)),3.)*.22;
  if(uUnder>.5){ float ca=texture(uNoiseT,vW.xz*.16+vec2(uTime*.05,0)).g*texture(uNoiseT,vW.xz*.13-vec2(0,uTime*.06)).g; col=col*vec3(.45,.8,.95)+c*vec3(.35,.75,.8)*pow(ca,3.)*max(N.y,0.)*2.2*exp(vW.y*.08); }
  put(fogged(col,vW),1.); }`
const DVS = VERT + POSE + 'uniform mat4 uLight; void main(){ vec3 p=position,n=normal; pose(p,n); gl_Position=uLight*vec4(p,1.); }'

/** 共用一份實例資料的四級細度＋影子。每格把企鵝照距離分進各級 */
export class Crowd {
  group = new THREE.Group(); shadow = new THREE.Group(); caps: number[]; private bufs: THREE.InstancedInterleavedBuffer[] = []; private geos: THREE.InstancedBufferGeometry[] = []; private near = { value: 1 }; dist = [2.2, 7, 17]; private eff = [2.2, 7, 17]; private want = [0, 0, 0, 0]
  private n = new Int32Array(6); private sh!: THREE.InstancedBufferGeometry
  constructor(cap: number, light: { value: THREE.Matrix4 }) {
    this.caps = [4, 44, 110, cap, 3, cap]
    const dress = (g: THREE.BufferGeometry, b: THREE.InstancedInterleavedBuffer) => { const q = new THREE.InstancedBufferGeometry(); q.index = g.index; for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); ['iA', 'iB', 'iC', 'iD', 'iE'].forEach((k, i) => q.setAttribute(k, new THREE.InterleavedBufferAttribute(b, 4, i * 4))); q.instanceCount = 0; return q }
    const buf = (n: number) => { const b = new THREE.InstancedInterleavedBuffer(new Float32Array(n * BN), BN); b.setUsage(THREE.DynamicDrawUsage); return b }
    for (let i = 0; i < 5; i++) {
      const b = buf(this.caps[i]), g = dress(i === 4 ? build(1, 9) : build(i), b); this.bufs.push(b); this.geos.push(g)
      const m = new THREE.Mesh(g, mat(VS, FS, { u: { uNear: { value: i === 3 ? 0 : 1 }, uShellLen: { value: i === 4 ? .055 : 0 } }, side: i === 4 ? THREE.FrontSide : THREE.FrontSide })); m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = -2; m.name = 'penguin' + i; this.group.add(m)
    }
    const b = buf(cap); this.bufs.push(b); this.sh = dress(build(3), b); this.geos.push(this.sh)
    const d = new THREE.Mesh(this.sh, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: DVS, fragmentShader: 'precision highp float; out vec4 o; void main(){ o=vec4(1.); }', uniforms: { uTime: { value: 0 }, uLight: light }, side: THREE.DoubleSide })); d.frustumCulled = false; this.shadow.add(d); this.depth = d
  }
  private depth: THREE.Mesh
  /** 分級、裁掉看不到的、上傳。fx fz 是鏡頭看的方向，影子只算主角附近 shadowR 公尺 */
  update(f: Flock, cam: THREE.Vector3, dir: THREE.Vector3, fovK: number, shadowR: number, focus: THREE.Vector3, time: number) {
    const n = this.n; n.fill(0); const D = f.data, B = this.bufs, C = this.caps, [d0, d1, d2] = this.eff, W = this.want; W.fill(0); (this.depth.material as THREE.RawShaderMaterial).uniforms.uTime.value = time
    for (let i = 0; i < f.n; i++) {
      const o = i * BN, x = D[o], y = D[o + 1], z = D[o + 2], s = D[o + 16], ax = x - cam.x, ay = y + .5 * s - cam.y, az = z - cam.z, q = ax * dir.x + ay * dir.y + az * dir.z, d = Math.sqrt(ax * ax + ay * ay + az * az), rx = x - focus.x, rz = z - focus.z
      if (rx * rx + rz * rz < shadowR * shadowR && n[5] < C[5]) this.copy(D, o, 5, n[5]++)
      if (q < -1.2 || d - q > d * fovK + 1.4) continue
      const e = d / (0.35 + s * .65), hero = D[o + 19] === 1, k = D[o + 15]; let lv = e < d0 || (hero && d < 9) ? 0 : e < d1 ? 1 : e < d2 ? 2 : 3
      if (k > .5 && k < 1.5 && d < 7 && n[4] < C[4]) { this.copy(D, o, 4, n[4]++); continue }
      W[lv]++; while (lv < 3 && n[lv] >= C[lv]) lv++; if (n[lv] < C[lv]) this.copy(D, o, lv, n[lv]++)
    }
    // 名額不夠就把那一級的距離縮短，讓細緻的模型永遠給最近的（不是編號在前面的）
    for (let i = 0; i < 3; i++) this.eff[i] = W[i] > C[i] ? this.eff[i] * .97 : W[i] < C[i] * .8 ? Math.min(this.dist[i], this.eff[i] * 1.01) : this.eff[i]
    for (let i = 0; i < 6; i++) { const b = B[i], g = this.geos[i]; g.instanceCount = n[i]; if (n[i]) { b.clearUpdateRanges(); b.addUpdateRange(0, n[i] * BN); b.needsUpdate = true } } for (let i = 0; i < 5; i++) this.group.children[i].visible = n[i] > 0
  }
  private copy(D: Float32Array, o: number, k: number, j: number) { const a = this.bufs[k].array as Float32Array, q = j * BN; for (let i = 0; i < BN; i++) a[q + i] = D[o + i] }
  get counts() { return [...this.n] }
}
