// 雪原、冰山、冰緣、海面、腳印。地形高度來自 field.ts，和邏輯同一份。
import { scanModel } from './surfaces'
import { scatter } from './scatter'
import * as THREE from 'three'
import type { PlaceId } from '../contract'
import { BERGS, CRACK_W, HOLES, crackZ, edgeZ, fbm, ground, hash, iceUnder, noise, trailX, type Berg } from '../field'
import { FRAG, VERT, LIT_FRAG, LIT_VERT, mat } from './glsl'

const LVS = VERT + /* glsl */`in float ice; out vec3 vW,vN; out float vIce; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vIce=ice; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`
/** 雪：低太陽的長藍影、風刻紋、閃、貼地吹雪；裸冰的地方透青 */
const snowVS=LIT_VERT + /* glsl */`
in float ice; out vec3 vW,vN; out float vIce; out vec2 vWind;
void main(){
  vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vIce=ice;
  lightingAt(vW,vN,.05);
  vec2 wd=normalize(uWind.xy+1e-4);
  vWind=vec2(dot(vW.xz,wd),dot(vW.xz,vec2(-wd.y,wd.x)));
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`
// Only coastal strips intersect the scalloped coast or breathing holes.
const coast = /* glsl */`
  for(int i=0;i<3;i++){
    vec2 q=vW.xz-uHole[i].xy;
    float radius=length(q);
    if(radius>1.085*uHole[i].z)continue;
    float a=atan(q.y,q.x);
    if(radius<uHole[i].z*(1.+.05*sin(a*5.)+.035*sin(a*11.+2.)))discard;
  }
  float x=vW.x;
  if(vW.z<1.6*sin(x*.11)+1.1*sin(x*.31+1.)+.35*sin(x*.83+2.)+.16*sin(x*2.1)-.25)discard;`
const snowFS = (colony:boolean,openings=false)=>LIT_FRAG + /* glsl */`
in vec3 vW,vN; in float vIce; in vec2 vWind; uniform vec3 uHole[3];
void main(){
  ${openings?coast:''}
  vec3 V0=uEye-vW; float d=length(V0); vec3 V=V0/d;
  if(vHaze.a>.9995){put(vHaze.rgb,1.);return;}
  mat2 R=mat2(.92,.39,-.39,.92); vec2 uv=vW.xz*R;
  float nr=1.-smoothstep(4.,22.,d), md=1.-smoothstep(28.,128.,d);
  nr*=smoothstep(.02,.045,nr);
  vec3 field=texture(uNoiseT,vW.xz*.013).rgb;
  vec2 warp=(field.rb-.5)*.24;
  // 材質本身已順風拉長。讓兩層雪脊略為交錯，在平坦處漸隱。
  float drift=smoothstep(.32,.69,field.r);
  vec2 bend=vec2(field.r-.5,texture(uIceT,vW.xz*.009).g-.5);
  vec4 s1=surface(0.,uv*vec2(.115,.13)+bend*.13);
  vec2 dx=dFdx(uv),dy=dFdy(uv),fine=vec2(.82,.92);
  vec4 s2=vec4(.5);
  if(nr>0.)s2=textureGrad(uSurface,vec3(uv*fine,2.),dx*fine,dy*fine);
  vec4 s3=surface(1.,(uv*mat2(.97,.24,-.24,.97))*.071-bend*.085);
  float crust=smoothstep(.28,.69,field.r+s1.b*.27-.145);
  float ic=sat(vIce+(s3.b-.5)*.67+.18*(crust-.6));
  float iceWeight=smoothstep(.02,.045,ic);
  vec2 iceUV=uv*.093+warp*.21,crackUV=vW.xz*.09+warp*.19;
  vec2 ix=dFdx(iceUV),iy=dFdy(iceUV),cx=dFdx(crackUV),cy=dFdy(crackUV);
  vec4 iceRelief=vec4(.5);
  float crack=0.;
  if(ic>.02){
    iceRelief=mix(iceRelief,textureGrad(uSurface,vec3(iceUV,3.),ix,iy),iceWeight);
    crack=textureGrad(uIceT,crackUV,cx,cy).r*iceWeight;
  }
  // Steeper lee faces and a sheltered trough, using the signed drift slopes.
  float crest=smoothstep(.54,.76,s1.b)*md*drift;
  vec2 g=(s1.xy-.5)*(.35+.61*drift+.28*crest)*md+(s2.xy-.5)*.60*nr+(s3.xy-.5)*(.52-.29*drift);
  g=mix(g,(iceRelief.rg-.5)*.92,ic);
  vec3 N=normalize(vN+vec3(-(g.x*.92-g.y*.39),0.,-(g.x*.39+g.y*.92)));
  float rough=mix(mix(s1.a,s3.a,crust),iceRelief.a,ic);
  vec3 snow=mix(vec3(.69,.79,.915),vec3(.93,.914,.89),crust);
  snow*=.99+md*((s1.b-.54)*.32*drift+crest*.046)+nr*(s2.b-.52)*.22;
  snow*=1.-.08*md*smoothstep(.035,.21,-g.y);
  vec3 icec=mix(vec3(.082,.24,.38),vec3(.36,.64,.79),iceRelief.b)+vec3(.5,.62,.66)*crack;
  float ndl=dot(N,uSun), sh=shadowAt(vShadowN,vShadowF); float dif=sat((ndl+.06)/1.06);
  // 逆光時雪會透光、被掃過的邊緣特別亮
  float rim=sat(dot(-V,uSun)); rim*=rim;
  float back=rim*rim*sat(.6-ndl)*sh; vec3 L=uSunC*(dif*sh*.32+back*.125);
  vec3 A=ambient(N)*(.80+.28*(s1.b-.5)*md+.16*(s2.b-.5)*nr); vec3 al=mix(snow,icec,ic); vec3 c=al*(L+A*mix(vec3(.70,.88,1.14),vec3(1.),sh));
  // 閃：只有近處、只有照得到太陽的
  float nh=sat(dot(N,normalize(uSun+V)));
  // Fine ice crystals dissolve with distance instead of sparkling on the horizon.
  // In noise.ktx2 the alpha peaks below the sparkle threshold from mip 4.
  // Test the footprint before reading a minified grain on grazing surfaces.
  float footprint=max(dot(dx,dx),dot(dy,dy));
  if(nr*(1.-ic)>.02&&footprint<.0025){
    vec3 grain=textureGrad(uNoiseT,uv*.32,dx*.32,dy*.32).bga;
    float sparkle=smoothstep(.68,.88,grain.z)*smoothstep(.69,.98,grain.x+dot(V.xz,g)*.58);
    c+=(uSunC*sh*.66+uSky*.32)*(1.-ic)*sparkle*nr*(.49+back)*smoothstep(.02,.04,nr*(1.-ic));
  }
  float sp=pow(nh,mix(240.,18.,rough)); c+=uSunC*sh*sp*mix(.045,.64,ic);
  float grazing=1.-sat(dot(N,V)),g2=grazing*grazing,fr=g2*g2*grazing;
  float reflectance=fr*mix(.10,.65,ic);
  if(reflectance>.001)c+=polar(reflect(-V,N),rough)*reflectance*smoothstep(.001,.003,reflectance);
  c+=(uSky+uSunC*.25)*vec3(.30,.60,.83)*fr*back*(.45+ic);
  ${colony?`if(uAurora>.001){
    // A broad, rough reflection of the lower curtain in sky.ts, in the same coordinates.
    vec3 ray=reflect(-V,normalize(mix(vN,N,.24+.38*ic)));
    vec2 p=ray.xz/(max(.025,ray.y)+.16)*1.19;
    float w=texture(uNoiseT,p*.036+vec2(uTime*.0016,uTime*.0007)).r;
    float w2=texture(uNoiseT,p*.10+vec2(-uTime*.004,.4)).r;
    float band=abs(fract((dot(p,vec2(.62,.38))+w*3.4+w2*.55)*.30)-.5)*2.;
    vec3 glow=mix(vec3(.055,.79,.48),vec3(.35,.19,.83),smoothstep(.11,.65,band));
    c+=glow*(1.-smoothstep(.02,.78,band))*uAurora*(.047+.11*ic+.038*fr)*(.65+s1.b)*(.51+.49*sh);
  }`:''}
  // 貼地吹雪：一條一條往下風處跑
  float wind=uWind.z*(1.-ic*.4)*smoothstep(1.2,5.,d);
  vec2 gust=vec2(vWind.x*.035,vWind.y*.21+sin(vWind.x*.12+uTime*.5)*.06);
  vec2 wx=dFdx(gust),wy=dFdy(gust),flow=vWind*vec2(.011,.05);
  vec2 fx=dFdx(flow),fy=dFdy(flow);
  if(wind>.02){
    float t=uTime*(3.+uWind.z*9.);
    float st=textureGrad(uNoiseT,gust-vec2(t*.035,0.),wx,wy).r*textureGrad(uNoiseT,flow-vec2(t*.017,0.),fx,fy).r;
    vec3 sc=uSunC*.26*mix(.4,1.,sh)+uSky*.62+uGnd*.3;
    c=mix(c,sc,sat(smoothstep(.24,.52,st)*wind*smoothstep(.02,.04,wind)*1.05));
  }
  if(uRip.z>=0.){ float q=length(vW.xz-uRip.xy)-uRip.z; c+=vec3(1.,.5,.15)*exp(-q*q*1.6)*uRip.w*.10; }
  if(uWarmth.w>0.){float wq=exp(-dot(vW.xz-uWarmth.xy,vW.xz-uWarmth.xy)/(uWarmth.z*uWarmth.z+.01)*1.6); c+=al*vec3(1.,.44,.13)*wq*uWarmth.w*.16;}
  put(hazed(c),1.); }`

/** 冰山與冰壁：上面積雪，側面一層一層的壓縮冰，薄的地方透青光 */
const BVS = VERT + /* glsl */`in vec3 bpos; in vec4 bdat; out vec3 vW,vN,vL; out float vS; void main(){ float a=bdat.w*6.2832; vec3 p=position*bdat.xyz; p.xz=rot(a)*p.xz; vec3 n=normal/bdat.xyz; n.xz=rot(a)*n.xz; vW=p+bpos; vN=normalize(n); vL=position; vS=bdat.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`
const BFS = FRAG + /* glsl */`
in vec3 vW,vN,vL; in float vS;
void main(){ vec3 N=normalize(vN), V=normalize(uEye-vW), Ng=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(Ng,V)<0.) Ng=-Ng; N=normalize(mix(N,Ng,.45)); float d=length(uEye-vW);
  vec3 axis=abs(Ng);
  vec2 uv=axis.y>max(axis.x,axis.z)?vW.xz:axis.x>axis.z?vW.zy:vW.xy;
  vec4 bedding=surface(4.,uv*vec2(.052,.13)+vS*.37);
  vec3 s=bedding.rgb,s2=surface(3.,uv*vec2(.35,.43)+bedding.rg*.14).rgb;
  vec3 ck=texture(uIceT,uv*.07+bedding.rg*.03).rgb; vec3 T=normalize(cross(vec3(0,1,0),N)+1e-3), B=cross(N,T); vec2 g=(s.yx-.5)*1.5+(s2.xy-.5)*.9*smoothstep(50.,8.,d); N=normalize(N-T*g.x-B*g.y);
  float strat=texture(uNoiseT,vec2(.13+uv.x*.012,vW.y*.040+uv.x*.010+vS*.37)).r*.75+s.b*.25, top=smoothstep(.34,.71,N.y+(s.b-.5)*.43+.37*smoothstep(.78,.97,vL.y)), low=smoothstep(1.6,0.,vW.y);
  vec3 ice=mix(vec3(.42,.64,.76),vec3(.70,.82,.88),smoothstep(.35,.65,strat)); ice=mix(ice,vec3(.13,.42,.58),smoothstep(.56,.72,strat)*.6+low*.35); ice*=.64+.51*bedding.b+.10*s2.b;
  ice=mix(ice,vec3(.024,.19,.33),smoothstep(.12,.5,ck.r)*.85);
  ice+=vec3(.26,.51,.61)*smoothstep(.43,.8,ck.r); vec3 al=mix(ice,vec3(.85,.88,.92),top);
  float ndl=dot(N,uSun), sh=sunlit(vW,normalize(vN),.12); vec3 L=uSunC*.32*sat((ndl+.12)/1.12)*sh; vec3 c=al*(L+ambient(N)*(.62+.38*smoothstep(0.,2.5,vW.y)));
  float th=pow(1.-abs(dot(normalize(vN),V)),2.); c+=(vec3(.05,.36,.46)*(uSky*1.1+uSunC*.12)+uSunC*vec3(.05,.12,.12)*pow(sat(dot(-V,uSun)),3.))*th*(1.-top)*.9;
  c+=uSunC*sh*pow(sat(dot(N,normalize(uSun+V))),mix(110.,18.,bedding.a))*.22*(1.-top); c+=skyAt(reflect(-V,N))*pow(1.-sat(dot(N,V)),5.)*.22;
  put(fogged(c,vW),1.); }`
const DEP = (inst: boolean) => VERT + `uniform mat4 uLight; ${inst ? 'in vec3 bpos; in vec4 bdat;' : ''} void main(){ vec3 p=position; ${inst ? 'float a=bdat.w*6.2832; p*=bdat.xyz; p.xz=rot(a)*p.xz; p+=bpos;' : ''} gl_Position=uLight*vec4(p,1.); }`
export const depthMat = (inst: boolean, light: { value: THREE.Matrix4 }) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: DEP(inst), fragmentShader: 'precision highp float; out vec4 o; void main(){ o=vec4(1.); }', uniforms: { uLight: light }, side: THREE.DoubleSide })

/** 海面（從上看）：深色、碎浪、反射天空 */
const WVS = VERT + `out vec3 vW; void main(){ vW=position; vW.xz+=0.; vW.y+=.06*sin(vW.x*.35+uTime*.9)+.05*sin(vW.z*.42-uTime*.7+vW.x*.1); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`
const WFS = FRAG + /* glsl */`in vec3 vW; void main(){ vec3 V=normalize(uEye-vW); float d=length(uEye-vW); vec2 q=vW.xz; vec4 wave=surface(16.,q*vec2(.09,.12)+vec2(uTime*.012,uTime*.02)); vec2 g=(wave.xy-.5)+(surface(16.,q.yx*vec2(.21,.17)-vec2(uTime*.03,uTime*.012)).xy-.5)*.8+(surface(16.,q*.031+uTime*.004).xy-.5); g*=mix(.65,.16,smoothstep(10.,140.,d));
  if(uUnder>.5){ vec3 N=normalize(vec3(g.x*1.6,-1.,g.y*1.6)); vec3 r=refract(-V,N,1.33); float win=smoothstep(.0,.35,length(r)>0.?r.y:0.); vec3 c=mix(uWaterC*1.5,skyAt(normalize(vec3(r.x,abs(r.y)+.02,r.z)))*.95+uSunC*.7*pow(sat(dot(r,uSun)),30.),win); float sp=pow(texture(uNoiseT,q*.12+uTime*.03).g*texture(uNoiseT,q*.1-uTime*.025).g,5.); c+=vec3(.5,.9,1.)*sp*.9; put(fogged(c,vW),1.); return; }
  vec3 N=normalize(vec3(-g.x,1.,-g.y)); float fr=.03+.97*pow(1.-sat(dot(N,V)),5.); vec3 R=reflect(-V,N); R.y=abs(R.y); vec3 c=mix(uWaterC*(.43+.24*wave.b)*(uSky+uSunC*.12)*2.2,polar(R,wave.a*.46),fr); vec3 H=normalize(uSun+V); float sh=sunlit(vW,vec3(0,1,0),.1); c+=uSunC*sh*(pow(sat(dot(N,H)),380.)*2.6+pow(sat(dot(N,H)),50.)*.10);
  float e=1.6*sin(q.x*.11)+1.1*sin(q.x*.31+1.)+.35*sin(q.x*.83+2.)+.16*sin(q.x*2.1)-q.y;
  float wash=exp(-abs(e)*1.18);
  c+=vec3(.10,.42,.48)*(uSky+uSunC*.1)*wash*.63;
  float foam=smoothstep(.56,.77,wave.b+.24*g.y+.09*sin(e*5.-uTime*2.1));
  c+=vec3(.59,.78,.84)*foam*wash*(.24+.64*sh);
  put(fogged(c,vW),1.); }`
/** 冰的厚邊與洞壁 */
const EFS = FRAG + /* glsl */`in vec3 vW,vN; in float vIce; void main(){ vec3 V=normalize(uEye-vW), N=normalize(vN); if(dot(N,V)<0.) N=-N; float d=vIce;
  vec2 uv=vec2(abs(N.x)>abs(N.z)?vW.z:vW.x,vW.y);
  vec4 relief=surface(5.,uv*.097);
  uv+=vec2(relief.b-.5,relief.g-.5)*.88;
  vec4 bedding=surface(4.,uv*vec2(.072,.18));
  float fissure=texture(uIceT,uv*.064).r;
  vec3 T=normalize(cross(vec3(0,1,0),N)+1.e-4);
  vec2 slope=(relief.rg-.5)*1.4+(bedding.rg-.5)*.78;
  N=normalize(N-T*slope.x-cross(N,T)*slope.y);
  vec3 al=mix(vec3(.80,.87,.92),mix(vec3(.10,.50,.62),vec3(.02,.22,.34),smoothstep(.5,2.6,d)),smoothstep(.05,.55,d+(bedding.b-.5)*.5));
  vec3 c;
  if(uUnder>.5){
    // 藻斑獨立於冰裂紋，用連續世界座標跨過冰壁轉角。
    vec2 bed=vec2(vW.z*.81+vW.x*.59,vW.y+.17*vW.x);
    float patchNoise=texture(uNoiseT,bed*.014).r;
    float speck=texture(uNoiseT,mat2(.8,.6,-.6,.8)*bed*.039+patchNoise*.09).r;
    float algae=smoothstep(.43,.76,.68*patchNoise+.32*speck)*(1.-smoothstep(-6.,-.5,vW.y));
    float facet=sat(dot(N,uSun)*.49+.52);
    c=mix(vec3(.055,.39,.53),vec3(.066,.34,.31),algae);
    c*=max(.16,.37+relief.b*.63+facet*.58)*( .39+.97*exp(min(0.,vW.y)*.16));
    c=mix(c,vec3(.008,.068,.115),smoothstep(.06,.62,fissure)*.87);
    c+=vec3(.19,.48,.52)*smoothstep(.48,.83,fissure)*facet;
  }else{
    al+=fissure*vec3(.2,.26,.28);
    float sh=sunlit(vW,N,.1);
    c=al*(uSunC*.3*sat(dot(N,uSun)*.8+.2)*sh+ambient(N)*.9)+vec3(.02,.24,.30)*(uSky+uSunC*.10)*exp(-d*.5)*.9;
    c+=uSunC*sh*(1.-bedding.a)*.17*pow(sat(dot(N,normalize(V+uSun))),48.);
  }
  put(fogged(c,vW),1.); }`
/** 冰底：從水下往上看，發亮的一片，厚薄不一 */
const UFS = FRAG + /* glsl */`in vec3 vW,vN; in float vIce; uniform vec3 uHole[3]; void main(){ float glow=0.;
  for(int i=0;i<3;i++){
    float d=length(vW.xz-uHole[i].xy);
    if(d<uHole[i].z*1.02)discard;
    glow+=exp((uHole[i].z-d)*.38);
  } vec3 V=normalize(uEye-vW); vec4 keel=surface(5.,vW.xz*.29); vec3 a=texture(uIceT,vW.xz*.045).rgb, b=surface(5.,vW.xz*.10).rgb, n=texture(uNoiseT,vW.xz*.02).rgb;  float thin=smoothstep(-4.2,-1.5,vW.y); vec3 c=mix(vec3(.03,.17,.25),vec3(.16,.50,.58),thin*.7+n.r*.45-.1)*(.55+.6*b.b)+vec3(.35,.62,.66)*a.r*.40+vec3(.35,.80,.90)*glow*.55; c*=.45+uSunC*.22+uSky*.3; vec3 N=normalize(-vN+vec3(b.x+keel.x-1.,0.,b.y+keel.y-1.));
  c*=(.35+.45*sat(-N.y)+.46*keel.b);
  c=mix(c,c*vec3(.82,1.02,.76),smoothstep(.43,.75,n.r+.23*(a.g-.5))*.62);
  c*=1.-.49*smoothstep(.02,.29,a.r);
  c+=vec3(.11,.4,.52)*smoothstep(.28,.78,a.r)*(.55+thin);
  c+=vec3(.09,.35,.48)*pow(1.-sat(dot(N,V)),3.)*(1.-keel.a); put(fogged(c,vW),1.); }`

interface Part { o: THREE.Object3D; geos: THREE.BufferGeometry[]; mats: THREE.Material[] }
export interface Land { detail(z:number,under:boolean):void; group: THREE.Group; casters: THREE.Group; dispose(): void; bounds: [number, number, number, number]; water: THREE.Mesh | null }
/** 不等距的格子：中間密、外面疏 */
function spread(half: number, step: number, max: number, grow: number) { const a: number[] = [0]; let s = step, x = 0; while (x < max) { if (x >= half) s *= grow; x += s; a.push(x) } return [...a.slice(1).reverse().map((v) => -v), ...a] }
/** 由座標與高度函式建一張網，切成幾塊讓鏡頭外的不畫 */
function grid(us: number[], vs: number[], at: (u: number, v: number) => [number, number], h: (x: number, z: number) => number, ice: (x: number, z: number, y: number) => number, chunk: number, m: THREE.Material, wrap = false): THREE.Mesh[] {
  const W = us.length, H = vs.length, P = new Float32Array(W * H * 3), N = new Float32Array(W * H * 3), I = new Float32Array(W * H)
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const [x, z] = at(us[i], vs[j]), y = h(x, z), k = (j * W + i) * 3; P[k] = x; P[k + 1] = y; P[k + 2] = z; I[j * W + i] = ice(x, z, y) }
  const nx = (i: number) => wrap ? (i + W) % W : Math.min(W - 1, Math.max(0, i)), ny = (j: number) => Math.min(H - 1, Math.max(0, j)), a = new THREE.Vector3(), b = new THREE.Vector3()
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const l = (j * W + nx(i - 1)) * 3, r = (j * W + nx(i + 1)) * 3, u = (ny(j - 1) * W + i) * 3, d = (ny(j + 1) * W + i) * 3; a.set(P[r] - P[l], P[r + 1] - P[l + 1], P[r + 2] - P[l + 2]); b.set(P[d] - P[u], P[d + 1] - P[u + 1], P[d + 2] - P[u + 2]); b.cross(a).normalize(); if (b.y < 0) b.negate(); b.toArray(N, (j * W + i) * 3) }
  const out: THREE.Mesh[] = []
  for (let j0 = 0; j0 < H - 1; j0 += chunk) { const ix: number[] = [], j1 = Math.min(H - 1, j0 + chunk); for (let j = j0; j < j1; j++) for (let i = 0; i < (wrap ? W : W - 1); i++) { const q = (j-j0) * W + i, r = (j-j0) * W + (i + 1) % W; ix.push(q, q + W, r, r, q + W, r + W) }
    const start=j0*W,end=(j1+1)*W
    const pa=new THREE.BufferAttribute(P.subarray(start*3,end*3),3)
    const na=new THREE.BufferAttribute(N.subarray(start*3,end*3),3)
    const ia=new THREE.BufferAttribute(I.subarray(start,end),1)
    const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('ice', ia); g.setIndex(ix); const box = new THREE.Box3(); for (const k of ix) box.expandByPoint(a.fromArray(P, (start+k) * 3)); g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); const o = new THREE.Mesh(g, m); o.matrixAutoUpdate = false; out.push(o) }
  return out
}
/** 冰山的形狀：kind 0 風化尖峰 1 平頂斷崖 2 推擠出來的碎冰塊 */
function bergGeo(kind: number, seed: number) {
  const seg = kind === 2 ? 10 : 32, rows = kind === 2 ? 5 : 17, P: number[] = [], ix: number[] = []
  for (let j = 0; j <= rows; j++) for (let i = 0; i < seg; i++) {
    const t = j / rows, a = i / seg * 6.2832, cx = Math.cos(a), cz = Math.sin(a); let r: number, y: number
    if (kind === 1) { const out = .92 + .16 * fbm(cx * 1.4 + seed * 9, cz * 1.4, 4) + .10 * Math.abs(noise(cx * 4 + seed, cz * 4)); const cl = Math.min(1, t / .68), over = 1 - .06 * cl - .05 * noise(a * 3 + seed, t * 6); r = t < .68 ? out * over * (1 + .08 * (1 - cl) ** 3) : out * .94 * (1 - ((t - .68) / .32)) ** .8; y = t < .68 ? cl * .90 + .03 * noise(cx * 3 + seed, cz * 3) * cl : .90 + .10 * Math.sin((t - .68) / .32 * 1.57) + .06 * fbm(cx * r * 2 + seed, cz * r * 2, 3) }
    else if (kind === 0) { const px = cx * (1 - t), pz = cz * (1 - t), rid = 1 - Math.abs(fbm(px * 1.7 + seed * 7, pz * 1.7 + 3, 4)) * 1.7; r = (1 - t) * (.95 + .22 * noise(cx * 2 + seed * 5, cz * 2)) ; const e = Math.max(0, 1 - Math.hypot(px * 1.05 + .16, pz * 1.25 - .1)); y = (e ** 1.15 * (.45 + .95 * Math.max(0, rid)) + .16 * Math.max(0, 1 - Math.hypot(px - .45, pz + .25) * 2.6)) * (t > .02 ? 1 : 0); r *= 1 + .1 * noise(a * 2, t * 5 + seed) }
    else { r = (t < .75 ? 1 : (1 - t) * 4) * (.72 + .4 * Math.abs(noise(cx * 1.7 + seed * 3, cz * 1.7))) * (1 - .22 * t); y = Math.min(1, t / .75) * (.62 + .5 * noise(cx * .9 + seed * 4, cz * .9)) }
    if(kind===1){
      const fault=fbm(cx*3.4+seed,cz*4.3,3)
      const slot=Math.max(0,1-Math.abs(fault)*12)
      r*=1-.24*slot*(.3+t)+.052*Math.sin(35*t+cx*3)
      y*=1+.17*fault-.10*slot
    }
    P.push(cx * r, y - (j === 0 ? .08 : 0), cz * r); if (j < rows) { const q = j * seg + i, n = j * seg + (i + 1) % seg; ix.push(q, q + seg, n, n, q + seg, n + seg) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
function bergMesh(list: Berg[], place: PlaceId, kind: number, v: number, light: { value: THREE.Matrix4 }, land: THREE.Group, cast: THREE.Group, bin: Part) {
  if (!list.length) return; const base = scanModel(["peak","cliff","calf"][kind]) ?? bergGeo(kind, v * 3.7 + kind + .5), g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k in base.attributes) g.setAttribute(k, base.attributes[k]); g.instanceCount = list.length
  const p = new Float32Array(list.length * 3), d = new Float32Array(list.length * 4); list.forEach((b, i) => { const y = place === 'edge' && b.z < 0 ? -1.5 : Math.min(ground(place, b.x, b.z), ground(place, b.x + b.r * .7, b.z), ground(place, b.x - b.r * .7, b.z), ground(place, b.x, b.z + b.r * .7), ground(place, b.x, b.z - b.r * .7)) - .15; p.set([b.x, y, b.z], i * 3); d.set([b.r * 1.12, b.h, b.r * (kind === 2 ? .8 + .5 * b.seed : 1.12), b.seed], i * 4) })
  g.setAttribute('bpos', new THREE.InstancedBufferAttribute(p, 3)); g.setAttribute('bdat', new THREE.InstancedBufferAttribute(d, 4)); const m = mat(BVS, BFS, { side: THREE.DoubleSide }), o = new THREE.Mesh(g, m), dm = depthMat(true, light), s = new THREE.Mesh(g, dm); o.frustumCulled = s.frustumCulled = false; o.userData.top=1; land.add(o); cast.add(s); bin.geos.push(g); bin.mats.push(m, dm)
}
export function buildLand(place: PlaceId, light: { value: THREE.Matrix4 }, scanned=false): Land {
  const group = new THREE.Group(), casters = new THREE.Group(), bin: Part = { o: group, geos: [], mats: [] }, holes = { uHole: { value: HOLES.map((h) => new THREE.Vector3(h.x, h.z, h.r)) } }
  const m = mat(snowVS, snowFS(place==='colony')); bin.mats.push(m); let ms: THREE.Mesh[], bounds: [number, number, number, number], water: THREE.Mesh | null = null
  const put = (o: THREE.Mesh, cast = false) => { group.add(o); bin.geos.push(o.geometry); bin.mats.push(o.material as THREE.Material); if (cast) { const d = depthMat(false, light), s = new THREE.Mesh(o.geometry, d); s.frustumCulled = false; casters.add(s); bin.mats.push(d) } }
  if (place === 'march') {
    const vs: number[] = []; for (let z = -70; z < 420;) { vs.push(z); z += z < -8 ? 3 : z > 168 && z < 176.5 ? .28 : z > 310 ? 4 : .95 } const h = (x: number, z: number) => ground('march', x, z)
    ms = grid(spread(8, .75, 170, 1.24), vs, (u, v) => [trailX(v) + u, v], h, (x, z, y) => { const c = Math.abs(z - crackZ(x)); return c < CRACK_W * 1.1 ? 1 : 0.55 * Math.max(0, noise(x * .07 + 3, z * .05) - .38) * 2.2 }, 34, m); bounds = [-45, 40, -10, 310]
  } else if (place === 'colony') {
    const r: number[] = []; let s = .6; for (let q = 0.01; q < 260;) { r.push(q); if (q > 14) s *= 1.085; q += s } const A = 88, us = Array.from({ length: A }, (_, i) => -i / A * 6.28318)
    ms = grid(us, r, (a, q) => [Math.cos(a) * q, Math.sin(a) * q], (x, z) => ground('colony', x, z), (x, z) => 1.1 * Math.max(0, noise(x * .06 + 8, z * .06) - .42) * 1.6 * Math.min(1, Math.hypot(x, z) / 24), 14, m, true); bounds = [-90, 90, -90, 90]
  } else {
    const vs: number[] = []; for (let z = -4.2; z < 260;) { vs.push(z); z += z < 46 ? .7 : 2.2 * (1 + (z - 46) * .02) } const top = (x: number, z: number) => { let g = ground('edge', x, z); for (const h of HOLES) if (g < .6 && Math.hypot(x - h.x, z - h.z) < h.r * 1.3) g = .95; return z < edgeZ(x) ? .84 : Math.max(g, .8) }
    ms = grid(spread(12, .8, 200, 1.2), vs, (u, v) => [u, v], top, (x, z) => .9 * Math.max(0, noise(x * .08 + 8, z * .08) - .30) * 1.7, 30, m); bounds = [-70, 70, -25, 110]
    const cut=mat(snowVS,snowFS(false,true),{u:holes})
    for(const o of ms){
      const {min,max}=o.geometry.boundingBox!
      if(min.z<3.21||HOLES.some(h=>min.z<=h.z+1.085*h.r&&max.z>=h.z-1.085*h.r))o.material=cut
    }
    // 冰緣的厚邊與洞壁
    const wall = (pts: [number, number][], close: boolean) => { const P: number[] = [], D: number[] = [], ix: number[] = [], K = 7, n = pts.length; for (let j = 0; j <= K; j++) pts.forEach(([x, z], i) => { const y0 = .86, t = j / K, y1 = iceUnder(x, z) - .1, y = y0 + (y1 - y0) * t, [ax, az] = pts[close ? (i + 1) % n : Math.min(n - 1, i + 1)], [bx, bz] = pts[close ? (i + n - 1) % n : Math.max(0, i - 1)], l = Math.hypot(ax - bx, az - bz) || 1, k = .30 * fbm(x * .8 + z * .5, y * 1.3, 3) + (t > .3 && t < .45 ? .22 : 0); P.push(x + (az - bz) / l * k * -1, y, z + (ax - bx) / l * k); D.push(y0 - y); if (j < K && (close || i < n - 1)) { const q = j * n + i, r = j * n + (i + 1) % n; ix.push(q, q + n, r, r, q + n, r + n) } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('ice', new THREE.Float32BufferAttribute(D, 1)); g.setIndex(ix); g.computeVertexNormals(); put(new THREE.Mesh(g, mat(LVS, EFS, { side: THREE.DoubleSide }))) }
    const line: [number, number][] = []; for (let x = -150; x <= 150; x += Math.abs(x) < 24 ? .7 : 3) line.push([x, edgeZ(x) - .25]); wall(line, false)
    for (const h of HOLES) wall(Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 6.2832, r = h.r * (1 + .05 * Math.sin(a * 5) + .035 * Math.sin(a * 11 + 2)); return [h.x + Math.cos(a) * r, h.z + Math.sin(a) * r] as [number, number] }), true)
    // Submerged flanks outside the fish routes. One static batch with
    // undercuts, sloping beds and tapering ends, sharing the hole wall shader.
    const flank=new THREE.BufferGeometry(),verts:number[]=[],depths:number[]=[],ids:number[]=[]
    for(const side of [-1,1]){
      const start=depths.length
      for(let j=0;j<=10;j++)for(let i=0;i<=48;i++){
        const t=j/10,z=5-i*1.65,y=-.02-t*(14+5*noise(i*.13,side))
        const ridge=fbm(z*.14+side*8,y*.29,3)
        const x=side*(19+Math.max(0,-z-14)*.62+ridge*4+t*t*5+1.6*noise(z*.054,side))
        verts.push(x,y,z);depths.push(-y)
        if(i<48&&j<10){
          const a=start+j*49+i
          ids.push(a,a+49,a+1,a+1,a+49,a+50)
        }
      }
    }
    flank.setAttribute('position',new THREE.Float32BufferAttribute(verts,3))
    flank.setAttribute('ice',new THREE.Float32BufferAttribute(depths,1))
    flank.setIndex(ids);flank.computeVertexNormals()
    const face=new THREE.Mesh(flank,mat(LVS,EFS,{side:THREE.DoubleSide}))
    face.userData.under=1;put(face)
    const um = mat(LVS, UFS, { u: holes, side: THREE.DoubleSide }), ug = grid(spread(20, 1.8, 170, 1.2), Array.from({ length: 74 }, (_, i) => -2 + i * 1.8 * (1 + i * .004)), (u, v) => [u, v], (x, z) => z < edgeZ(x) ? iceUnder(x, edgeZ(x)) : iceUnder(x, z), () => 0, 40, um); ug.forEach((o) => { o.userData.under = 1; o.renderOrder=1; put(o) })
    const wg = new THREE.PlaneGeometry(700, 560, 60, 60); wg.rotateX(-Math.PI / 2); wg.translate(0, 0, -160); water = new THREE.Mesh(wg, mat(WVS, WFS, { side: THREE.DoubleSide })); water.renderOrder=2; water.frustumCulled = false; put(water)
  }
  ms.forEach((o) => { o.userData.top = 1; put(o, place === 'march') })
  if(scanned)return {group,casters,bounds,water,detail(){},dispose(){
    bin.geos.forEach(g=>g.dispose());bin.mats.forEach(m=>m.dispose())
  }}
  const B = BERGS(place).slice()
  for(const b of BERGS(place)){
    if(b.kind===2)continue
    for(let j=0;j<4;j++){
      const a=6.283*(b.seed+j*.061),r=b.r*(.055+.13*hash(b.x,j))
      B.push({kind:2,x:b.x+Math.cos(a)*b.r,z:b.z+Math.sin(a)*b.r,r,h:r*(.6+hash(b.z,j)),seed:hash(j,b.x)})
    }
  }
  for (const k of [0, 1, 2]) for (const v of [0, 1]) bergMesh(B.filter((b, i) => b.kind === k && i % 2 === v), place, k, v, light, group, casters, bin)
  const detail=scatter(place,group,bin.geos,bin.mats)
  return { group, casters, bounds, water, detail, dispose() { bin.geos.forEach((g) => g.dispose()); bin.mats.forEach((q) => q.dispose()) } }
}

/** 腳印與肚子滑痕：環狀緩衝，一次繪製 */
export class Prints {
  mesh: THREE.Mesh; private a: THREE.InstancedBufferAttribute; private b: THREE.InstancedBufferAttribute; private at = 0; private n = 0; private pending = 0; static CAP = 700
  constructor() {
    const q = new THREE.PlaneGeometry(1, 1); q.rotateX(-Math.PI / 2); const g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.instanceCount = 0
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(Prints.CAP * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(Prints.CAP * 4), 4); g.setAttribute('pa', this.a); g.setAttribute('pb', this.b)
    // Resolve against the completed depth texture, never the active scene attachment.
    const m = mat(VERT + /* glsl */`
      in vec4 pa,pb; out vec3 vW; out vec2 corner; flat out vec4 vA,vB;
      void main(){
        if(pb.w>=0.&&(uTime-pb.w)*.012*(1.+uWind.z*8.)>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
        vA=pa; vB=pb; corner=position.xz*2.;
        vec3 p=position*vec3(pb.x,0.,pb.y)*1.55;
        p.y=(pb.z-floor(pb.z+.5))*p.z;
        p.xz=rot(-pa.w)*p.xz; vW=p+pa.xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
      }`, FRAG + /* glsl */`
      in vec3 vW; in vec2 corner; flat in vec4 vA,vB;
      void main(){
        float ratio=gl_FragCoord.w*sceneDepth();
        vec3 hit=uEye+(vW-uEye)*ratio;
        vec2 right=vec2(cos(vA.w),-sin(vA.w)), forward=vec2(-right.y,right.x);
        vec3 delta=hit-vA.xyz;
        vec2 q=vec2(dot(delta.xz,right),dot(delta.xz,forward))*2./vB.xy;
        float errorY=delta.y-(vB.z-floor(vB.z+.5))*dot(delta.xz,forward);
        float fade=(1.-smoothstep(.024,.096,abs(errorY)))*(1.-smoothstep(.68,1.,max(abs(corner.x),abs(corner.y))));
        float d=distance(hit,uEye);
        float age=vB.w<0.?.33:(uTime-vB.w)*.012*(1.+uWind.z*8.);
        fade*=(1.-smoothstep(.21,1.,age))*(1.-smoothstep(12.,30.,d));
        if(fade<.002||max(abs(q.x),abs(q.y))>1.1)discard;
        vec2 grain=texture(uNoiseT,hit.xz*vec2(.48,.27)).rb-.5;
        q+=grain*vec2(.13,.085);
        float basin,bank,lip;
        if(vB.z<.5){
          // 只壓暗雪面，保留原來的顆粒與極光反射，不畫亮邊。
          float foot=length(vec2(q.x,(q.y+.26)*1.13))-.35;
          for(int k=-1;k<=1;k++){
            float toe=float(k);
            vec2 e=q-vec2(toe*.31,.21-.10*abs(toe));
            foot=min(foot,length(vec2(e.x-toe*e.y*.52,e.y*.32))-.16);
          }
          basin=1.-smoothstep(-.15,.087,foot);
          oC=vec4(0.,0.,0.,fade*basin*(.18+.06*grain.y-.045*q.y));
          return;
        }else{
          float side=abs(q.x)+grain.y*.084;
          basin=.49+.51*smoothstep(.13,.59,side);
          basin*=1.-smoothstep(.51,.72,side);
          bank=.56*(1.-smoothstep(.018,.30,abs(side-.718)));
          lip=bank*sign(q.x)*dot(right,uSun.xz)*clamp((side-.718)*8.,-1.,1.);
          fade*=(1.-smoothstep(.28,.98,abs(q.y)))*(.45+.37*smoothstep(.35,.7,texture(uNoiseT,hit.xz*.05).r));
        }
        float weight=basin+bank;
        if(weight<.003)discard;
        float light=sunlit(hit,vec3(0,1,0),.05);
        vec3 shade=(uSky*.45+uGnd*.21+uSunC*light*.014)*vec3(.64,.77,.94);
        vec3 ridge=uSky*1.12+uSunC*light*(.09+.29*max(0.,uSun.y+lip));
        vec3 c=mix(shade,ridge,bank/weight)*(.96+grain.x*.26+lip*.24);
        oC=vec4(displayColor(tone(fogged(c,hit))),fade*sat(weight)*(.43+grain.y*.15));
      }`, {transparent:true,depthTest:false,depthWrite:false})
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1
  }
  add(x: number, y: number, z: number, yaw: number, w: number, l: number, kind: number, t: number, place?:PlaceId) {
    if(this.pending>=60)return
    let slope=0
    if(place){
      const dx=Math.sin(yaw)*.17,dz=Math.cos(yaw)*.17
      const center=ground(place,x,z)
      if(Math.abs(y-center)>.25)return
      y=center
      slope=THREE.MathUtils.clamp((ground(place,x+dx,z+dz)-ground(place,x-dx,z-dz))/.34,-.46,.46)
    }
    const i = this.at
    const turn=kind?0:(hash(x,z)-.5)*.33
    this.a.setXYZW(i, x, y, z, yaw+turn)
    this.b.setXYZW(i, kind?w*1.46:w, l, kind+slope, t); this.at = (i + 1) % Prints.CAP; this.n = Math.min(Prints.CAP, this.n + 1); this.pending++ }
  seedTrail(place:PlaceId){
    this.clear()
    const run=(xAt:(z:number)=>number,start:number,end:number,slide=false)=>{
      const step=slide?.39:.31
      for(let z=start,j=0;z<end;z+=step,j++){
        const x=xAt(z)+(slide?0:(j%2?1:-1)*.073)
        if(place==='march'&&Math.abs(z-crackZ(x))<2)continue
        const yaw=Math.atan2(xAt(z+.1)-xAt(z),.1)
        this.add(x,ground(place,x,z),z,yaw,slide?.33:.15,slide?.72:.2,+slide,-1,place)
        if(this.pending>=60)this.flush()
      }
    }
    if(place==='march'){
      run(z=>trailX(z)-1.12,-5,46)
      run(z=>trailX(z)-1.12,46,247,true)
    }else if(place==='colony'){
      run(z=>1.8+Math.sin(z*.24)*.65,-21,56)
      run(z=>-.28*z-1.4+Math.cos(z*.32),-21,41)
      run(z=>.52*z+1.5,-19,35)
    }else run(z=>3.2+Math.sin(z*.12),4,102,true)
    this.flush()
    for(const a of [this.a,this.b]){a.clearUpdateRanges();a.needsUpdate=true}
  }
  uploaded=0
  flush() {
    this.uploaded=this.pending*32
    const n=this.pending
    if(!n)return
    // Split a wrapped run at index zero instead of resending the entire pool.
    for(const q of [this.a,this.b]){
      q.clearUpdateRanges()
      if(this.at<n)q.addUpdateRange((Prints.CAP+this.at-n)*4,(n-this.at)*4)
      if(this.at)q.addUpdateRange(Math.max(0,this.at-n)*4,Math.min(n,this.at)*4)
      q.needsUpdate=true
    }
    this.pending=0
    ;(this.mesh.geometry as THREE.InstancedBufferGeometry).instanceCount=this.n
  }
  clear() { this.pending = this.at = this.n = 0; (this.mesh.geometry as THREE.InstancedBufferGeometry).instanceCount = 0 }
}
