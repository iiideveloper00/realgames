// 雪原、冰山、冰緣、海面、腳印。地形高度來自 field.ts，和邏輯同一份。
import * as THREE from 'three'
import type { PlaceId } from '../contract'
import { BERGS, CRACK_W, HOLES, crackZ, edgeZ, fbm, ground, hash, iceUnder, noise, trailX, type Berg } from '../field'
import { FRAG, VERT, mat } from './glsl'

const LVS = VERT + /* glsl */`in float ice; out vec3 vW,vN; out float vIce; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vIce=ice; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`
/** 雪：低太陽的長藍影、風刻紋、閃、貼地吹雪；裸冰的地方透青 */
const SNOW = FRAG + /* glsl */`
in vec3 vW,vN; in float vIce; uniform float uEdge; uniform vec3 uHole[3];
float edgeAt(float x){ return 1.6*sin(x*.11)+1.1*sin(x*.31+1.)+.35*sin(x*.83+2.)+.16*sin(x*2.1); }
void main(){
  vec3 V0=uEye-vW; float d=length(V0); vec3 V=V0/d;
  if(uEdge>.5){ for(int i=0;i<3;i++){ vec2 q=vW.xz-uHole[i].xy; float a=atan(q.y,q.x); if(length(q)<uHole[i].z*(1.+.05*sin(a*5.)+.035*sin(a*11.+2.))) discard; } if(vW.z<edgeAt(vW.x)-.25) discard; }
  vec2 wd=normalize(uWind.xy+1e-4); mat2 R=mat2(.92,.39,-.39,.92); vec2 uv=vW.xz*R; // 風刻紋順著盛行風
  float nr=smoothstep(26.,4.,d), md=smoothstep(140.,20.,d); vec3 s1=texture(uSnowT,uv*vec2(.16,.24)).rgb, s2=texture(uSnowT,uv*vec2(.73,.95)+.3).rgb, s3=texture(uSnowT,uv*.031).rgb; float big=texture(uNoiseT,vW.xz*.011).r;
  vec2 g=(s1.xy-.5)*1.5*md+(s2.xy-.5)*.95*nr+(s3.xy-.5)*1.1; vec3 N=normalize(vN+vec3(-(g.x*.92-g.y*.39),0.,-(g.x*.39+g.y*.92)));
  float crust=smoothstep(.50,.72,big+s1.b*.28-.14), ic=sat(vIce+0.);
  vec3 snow=mix(vec3(.80,.845,.90),vec3(.87,.885,.90),crust); vec3 ck=texture(uIceT,vW.xz*.09).rgb, ck2=texture(uIceT,vW.xz*.093+V.xz/max(V.y,.25)*.035).rgb;
  vec3 icec=mix(vec3(.10,.30,.42),vec3(.32,.60,.72),ck2.g)+vec3(.5,.62,.66)*(ck.r*.55+ck2.r*.25);
  float ndl=dot(N,uSun), sh=sunlit(vW,vN,.05); float dif=sat((ndl+.06)/1.06);
  // 逆光時雪會透光、被掃過的邊緣特別亮
  float back=pow(sat(dot(-V,uSun)),4.)*sat(.6-ndl)*sh; vec3 L=uSunC*(dif*sh*.32+back*.05);
  vec3 A=ambient(N)*(.80+.28*(s1.b-.5)*md+.16*(s2.b-.5)*nr); vec3 al=mix(snow,icec,ic); vec3 c=al*(L+A);
  // 閃：只有近處、只有照得到太陽的
  float nh=sat(dot(N,normalize(uSun+V))); vec2 gi=vW.xz*mix(95.,55.,smoothstep(3.,9.,d)); vec2 ci=floor(gi); vec3 rn=fract(sin(vec3(dot(ci,vec2(127.1,311.7)),dot(ci,vec2(269.5,183.3)),dot(ci,vec2(419.2,371.9))))*43758.5); vec3 fn=normalize(rn-.5+N*.55); float gl=pow(sat(dot(fn,normalize(uSun+V))),300.)*smoothstep(.42,.05,length(fract(gi)-.5)); c+=(uSunC*sh*(1.-.55*uAurora/1.5)+uSky*.6*uAurora)*gl*smoothstep(15.,2.,d)*3.2*(1.-ic);
  float sp=pow(nh,mix(26.,260.,ic)); c+=uSunC*sh*sp*mix(.045,.8,ic); float fr=pow(1.-sat(dot(N,V)),5.); c+=skyAt(reflect(-V,N))*fr*mix(.10,.65,ic);
  // 貼地吹雪：一條一條往下風處跑
  if(uWind.z>.02){ vec2 q=vec2(dot(vW.xz,wd),dot(vW.xz,vec2(-wd.y,wd.x))); float t=uTime*(3.+uWind.z*9.); float st=texture(uNoiseT,vec2(q.x*.035-t*.035,q.y*.21+sin(q.x*.12+uTime*.5)*.06)).r*texture(uNoiseT,vec2(q.x*.011-t*.017,q.y*.05)).r; float k=smoothstep(.24,.52,st)*uWind.z*(1.-ic*.4)*smoothstep(1.2,5.,d); vec3 sc=uSunC*.26*mix(.4,1.,sh)+uSky*.62+uGnd*.3; c=mix(c,sc,sat(k*1.05)); }
  if(uRip.z>=0.){ float q=length(vW.xz-uRip.xy)-uRip.z; c+=vec3(1.,.5,.15)*exp(-q*q*1.6)*uRip.w*.10; }
  float wq=exp(-dot(vW.xz-uWarmth.xy,vW.xz-uWarmth.xy)/(uWarmth.z*uWarmth.z+.01)*1.6); c+=al*vec3(1.,.44,.13)*wq*uWarmth.w*.16;
  put(fogged(c,vW),1.); }`

/** 冰山與冰壁：上面積雪，側面一層一層的壓縮冰，薄的地方透青光 */
const BVS = VERT + /* glsl */`in vec3 bpos; in vec4 bdat; out vec3 vW,vN,vL; out float vS; void main(){ float a=bdat.w*6.2832; vec3 p=position*bdat.xyz; p.xz=rot(a)*p.xz; vec3 n=normal/bdat.xyz; n.xz=rot(a)*n.xz; vW=p+bpos; vN=normalize(n); vL=position; vS=bdat.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`
const BFS = FRAG + /* glsl */`
in vec3 vW,vN,vL; in float vS;
void main(){ vec3 N=normalize(vN), V=normalize(uEye-vW), Ng=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(Ng,V)<0.) Ng=-Ng; N=normalize(mix(N,Ng,.45)); float d=length(uEye-vW);
  vec2 uv=abs(N.x)>abs(N.z)?vW.zy:vW.xy; vec3 s=texture(uSnowT,uv.yx*vec2(.10,.23)).rgb, s2=texture(uSnowT,uv*vec2(.42,.55)).rgb, ck=texture(uIceT,uv*.07).rgb; vec3 T=normalize(cross(vec3(0,1,0),N)+1e-3), B=cross(N,T); vec2 g=(s.yx-.5)*1.5+(s2.xy-.5)*.9*smoothstep(50.,8.,d); N=normalize(N-T*g.x-B*g.y);
  float strat=texture(uNoiseT,vec2(.13+uv.x*.012,vW.y*.040+uv.x*.010+vS*.37)).r*.75+s.b*.25, top=smoothstep(.42,.70,N.y+ (s.b-.5)*.35), low=smoothstep(1.6,0.,vW.y);
  vec3 ice=mix(vec3(.42,.64,.76),vec3(.70,.82,.88),smoothstep(.35,.65,strat)); ice=mix(ice,vec3(.13,.42,.58),smoothstep(.56,.72,strat)*.6+low*.35); ice+=ck.r*vec3(.16,.2,.2); vec3 al=mix(ice,vec3(.85,.88,.92),top);
  float ndl=dot(N,uSun), sh=sunlit(vW,normalize(vN),.12); vec3 L=uSunC*.32*sat((ndl+.12)/1.12)*sh; vec3 c=al*(L+ambient(N)*(.62+.38*smoothstep(0.,2.5,vW.y)));
  float th=pow(1.-abs(dot(normalize(vN),V)),2.); c+=(vec3(.05,.36,.46)*(uSky*1.1+uSunC*.12)+uSunC*vec3(.05,.12,.12)*pow(sat(dot(-V,uSun)),3.))*th*(1.-top)*.9;
  c+=uSunC*sh*pow(sat(dot(N,normalize(uSun+V))),60.)*.22*(1.-top); c+=skyAt(reflect(-V,N))*pow(1.-sat(dot(N,V)),5.)*.22;
  put(fogged(c,vW),1.); }`
const DEP = (inst: boolean) => VERT + `uniform mat4 uLight; ${inst ? 'in vec3 bpos; in vec4 bdat;' : ''} void main(){ vec3 p=position; ${inst ? 'float a=bdat.w*6.2832; p*=bdat.xyz; p.xz=rot(a)*p.xz; p+=bpos;' : ''} gl_Position=uLight*vec4(p,1.); }`
export const depthMat = (inst: boolean, light: { value: THREE.Matrix4 }) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: DEP(inst), fragmentShader: 'precision highp float; out vec4 o; void main(){ o=vec4(1.); }', uniforms: { uLight: light }, side: THREE.DoubleSide })

/** 海面（從上看）：深色、碎浪、反射天空 */
const WVS = VERT + `out vec3 vW; void main(){ vW=position; vW.xz+=0.; vW.y+=.06*sin(vW.x*.35+uTime*.9)+.05*sin(vW.z*.42-uTime*.7+vW.x*.1); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`
const WFS = FRAG + /* glsl */`in vec3 vW; void main(){ vec3 V=normalize(uEye-vW); float d=length(uEye-vW); vec2 q=vW.xz; vec2 g=(texture(uSnowT,q*vec2(.09,.12)+vec2(uTime*.012,uTime*.02)).xy-.5)+(texture(uSnowT,q.yx*vec2(.21,.17)-vec2(uTime*.03,uTime*.012)).xy-.5)*.8+(texture(uSnowT,q*.031+uTime*.004).xy-.5); g*=mix(.65,.16,smoothstep(10.,140.,d)); 
  if(uUnder>.5){ vec3 N=normalize(vec3(g.x*1.6,-1.,g.y*1.6)); vec3 r=refract(-V,N,1.33); float win=smoothstep(.0,.35,length(r)>0.?r.y:0.); vec3 c=mix(uWaterC*1.5,skyAt(normalize(vec3(r.x,abs(r.y)+.02,r.z)))*.95+uSunC*.7*pow(sat(dot(r,uSun)),30.),win); float sp=pow(texture(uNoiseT,q*.12+uTime*.03).g*texture(uNoiseT,q*.1-uTime*.025).g,5.); c+=vec3(.5,.9,1.)*sp*.9; put(fogged(c,vW),1.); return; }
  vec3 N=normalize(vec3(-g.x,1.,-g.y)); float fr=.03+.97*pow(1.-sat(dot(N,V)),5.); vec3 R=reflect(-V,N); R.y=abs(R.y); vec3 c=mix(uWaterC*.55*(uSky+uSunC*.12)*2.2,skyAt(R),fr); vec3 H=normalize(uSun+V); float sh=sunlit(vW,vec3(0,1,0),.1); c+=uSunC*sh*(pow(sat(dot(N,H)),380.)*2.6+pow(sat(dot(N,H)),50.)*.10);
  float e=1.6*sin(q.x*.11)+1.1*sin(q.x*.31+1.)-q.y; c+=vec3(.10,.42,.48)*(uSky+uSunC*.1)*exp(-max(e,0.)*.9)*.55; put(fogged(c,vW),1.); }`
/** 冰的厚邊與洞壁 */
const EFS = FRAG + /* glsl */`in vec3 vW,vN; in float vIce; void main(){ vec3 V=normalize(uEye-vW), N=normalize(vN); if(dot(N,V)<0.) N=-N; float d=vIce; vec2 uv=vec2(atan(vW.z,vW.x)*4.+vW.x*.3,vW.y); vec3 s=texture(uSnowT,uv.yx*vec2(.5,.22)).rgb, ck=texture(uIceT,uv*.16).rgb; N=normalize(N+vec3(s.x-.5,(s.y-.5),s.x-.5)*.9);
  vec3 al=mix(vec3(.80,.87,.92),mix(vec3(.10,.50,.62),vec3(.02,.22,.34),smoothstep(.5,2.6,d)),smoothstep(.05,.55,d+(s.b-.5)*.5)); al+=ck.r*vec3(.2,.26,.28); vec3 A=ambient(N); float sh=sunlit(vW,N,.1); vec3 c=al*(uSunC*.3*sat(dot(N,uSun)*.8+.2)*sh+A*.9)+vec3(.02,.24,.30)*(uSky+uSunC*.10)*exp(-d*.5)*.9; if(uUnder>.5) c=al*vec3(.3,.62,.75)*(.35+.9*exp(vW.y*.35)); put(fogged(c,vW),1.); }`
/** 冰底：從水下往上看，發亮的一片，厚薄不一 */
const UFS = FRAG + /* glsl */`in vec3 vW,vN; in float vIce; uniform vec3 uHole[3]; void main(){ for(int i=0;i<3;i++) if(length(vW.xz-uHole[i].xy)<uHole[i].z*1.02) discard; vec3 V=normalize(uEye-vW); vec3 a=texture(uIceT,vW.xz*.045).rgb, b=texture(uSnowT,vW.xz*.10).rgb, n=texture(uNoiseT,vW.xz*.02).rgb; float glow=0.; for(int i=0;i<3;i++){ float q=length(vW.xz-uHole[i].xy)-uHole[i].z; glow+=exp(-max(q,0.)*.38); } float thin=smoothstep(-4.2,-1.5,vW.y); vec3 c=mix(vec3(.03,.17,.25),vec3(.16,.50,.58),thin*.7+n.r*.45-.1)*(.55+.6*b.b)+vec3(.35,.62,.66)*a.r*.40+vec3(.35,.80,.90)*glow*.55; c*=.45+uSunC*.22+uSky*.3; c*=.75+.5*sat(-vN.y); put(fogged(c,vW),1.); }`

interface Part { o: THREE.Object3D; geos: THREE.BufferGeometry[]; mats: THREE.Material[] }
export interface Land { group: THREE.Group; casters: THREE.Group; dispose(): void; bounds: [number, number, number, number]; water: THREE.Mesh | null }
/** 不等距的格子：中間密、外面疏 */
function spread(half: number, step: number, max: number, grow: number) { const a: number[] = [0]; let s = step, x = 0; while (x < max) { if (x >= half) s *= grow; x += s; a.push(x) } return [...a.slice(1).reverse().map((v) => -v), ...a] }
/** 由座標與高度函式建一張網，切成幾塊讓鏡頭外的不畫 */
function grid(us: number[], vs: number[], at: (u: number, v: number) => [number, number], h: (x: number, z: number) => number, ice: (x: number, z: number, y: number) => number, chunk: number, m: THREE.Material, wrap = false): THREE.Mesh[] {
  const W = us.length, H = vs.length, P = new Float32Array(W * H * 3), N = new Float32Array(W * H * 3), I = new Float32Array(W * H)
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const [x, z] = at(us[i], vs[j]), y = h(x, z), k = (j * W + i) * 3; P[k] = x; P[k + 1] = y; P[k + 2] = z; I[j * W + i] = ice(x, z, y) }
  const nx = (i: number) => wrap ? (i + W) % W : Math.min(W - 1, Math.max(0, i)), ny = (j: number) => Math.min(H - 1, Math.max(0, j)), a = new THREE.Vector3(), b = new THREE.Vector3()
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const l = (j * W + nx(i - 1)) * 3, r = (j * W + nx(i + 1)) * 3, u = (ny(j - 1) * W + i) * 3, d = (ny(j + 1) * W + i) * 3; a.set(P[r] - P[l], P[r + 1] - P[l + 1], P[r + 2] - P[l + 2]); b.set(P[d] - P[u], P[d + 1] - P[u + 1], P[d + 2] - P[u + 2]); b.cross(a).normalize(); if (b.y < 0) b.negate(); b.toArray(N, (j * W + i) * 3) }
  const out: THREE.Mesh[] = [], pa = new THREE.BufferAttribute(P, 3), na = new THREE.BufferAttribute(N, 3), ia = new THREE.BufferAttribute(I, 1)
  for (let j0 = 0; j0 < H - 1; j0 += chunk) { const ix: number[] = [], j1 = Math.min(H - 1, j0 + chunk); for (let j = j0; j < j1; j++) for (let i = 0; i < (wrap ? W : W - 1); i++) { const q = j * W + i, r = j * W + (i + 1) % W; ix.push(q, q + W, r, r, q + W, r + W) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('ice', ia); g.setIndex(ix); const box = new THREE.Box3(); for (const k of ix) box.expandByPoint(a.fromArray(P, k * 3)); g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); const o = new THREE.Mesh(g, m); o.matrixAutoUpdate = false; out.push(o) }
  return out
}
/** 冰山的形狀：kind 0 風化尖峰 1 平頂斷崖 2 推擠出來的碎冰塊 */
function bergGeo(kind: number, seed: number) {
  const seg = kind === 2 ? 12 : 40, rows = kind === 2 ? 6 : 22, P: number[] = [], ix: number[] = []
  for (let j = 0; j <= rows; j++) for (let i = 0; i < seg; i++) {
    const t = j / rows, a = i / seg * 6.2832, cx = Math.cos(a), cz = Math.sin(a); let r: number, y: number
    if (kind === 1) { const out = .92 + .16 * fbm(cx * 1.4 + seed * 9, cz * 1.4, 4) + .10 * Math.abs(noise(cx * 4 + seed, cz * 4)); const cl = Math.min(1, t / .68), over = 1 - .06 * cl - .05 * noise(a * 3 + seed, t * 6); r = t < .68 ? out * over * (1 + .08 * (1 - cl) ** 3) : out * .94 * (1 - ((t - .68) / .32)) ** .8; y = t < .68 ? cl * .90 + .03 * noise(cx * 3 + seed, cz * 3) * cl : .90 + .10 * Math.sin((t - .68) / .32 * 1.57) + .06 * fbm(cx * r * 2 + seed, cz * r * 2, 3) }
    else if (kind === 0) { const px = cx * (1 - t), pz = cz * (1 - t), rid = 1 - Math.abs(fbm(px * 1.7 + seed * 7, pz * 1.7 + 3, 4)) * 1.7; r = (1 - t) * (.95 + .22 * noise(cx * 2 + seed * 5, cz * 2)) ; const e = Math.max(0, 1 - Math.hypot(px * 1.05 + .16, pz * 1.25 - .1)); y = (e ** 1.15 * (.45 + .95 * Math.max(0, rid)) + .16 * Math.max(0, 1 - Math.hypot(px - .45, pz + .25) * 2.6)) * (t > .02 ? 1 : 0); r *= 1 + .1 * noise(a * 2, t * 5 + seed) }
    else { r = (t < .75 ? 1 : (1 - t) * 4) * (.72 + .4 * Math.abs(noise(cx * 1.7 + seed * 3, cz * 1.7))) * (1 - .22 * t); y = Math.min(1, t / .75) * (.62 + .5 * noise(cx * .9 + seed * 4, cz * .9)) }
    P.push(cx * r, y - (j === 0 ? .08 : 0), cz * r); if (j < rows) { const q = j * seg + i, n = j * seg + (i + 1) % seg; ix.push(q, q + seg, n, n, q + seg, n + seg) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
function bergMesh(list: Berg[], place: PlaceId, kind: number, v: number, light: { value: THREE.Matrix4 }, land: THREE.Group, cast: THREE.Group, bin: Part) {
  if (!list.length) return; const base = bergGeo(kind, v * 3.7 + kind + .5), g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k in base.attributes) g.setAttribute(k, base.attributes[k]); g.instanceCount = list.length
  const p = new Float32Array(list.length * 3), d = new Float32Array(list.length * 4); list.forEach((b, i) => { const y = place === 'edge' && b.z < 0 ? -1.5 : Math.min(ground(place, b.x, b.z), ground(place, b.x + b.r * .7, b.z), ground(place, b.x - b.r * .7, b.z), ground(place, b.x, b.z + b.r * .7), ground(place, b.x, b.z - b.r * .7)) - .15; p.set([b.x, y, b.z], i * 3); d.set([b.r * 1.12, b.h, b.r * (kind === 2 ? .8 + .5 * b.seed : 1.12), b.seed], i * 4) })
  g.setAttribute('bpos', new THREE.InstancedBufferAttribute(p, 3)); g.setAttribute('bdat', new THREE.InstancedBufferAttribute(d, 4)); const m = mat(BVS, BFS, { side: THREE.DoubleSide }), o = new THREE.Mesh(g, m), dm = depthMat(true, light), s = new THREE.Mesh(g, dm); o.frustumCulled = s.frustumCulled = false; land.add(o); cast.add(s); bin.geos.push(g); bin.mats.push(m, dm)
}
export function buildLand(place: PlaceId, light: { value: THREE.Matrix4 }): Land {
  const group = new THREE.Group(), casters = new THREE.Group(), bin: Part = { o: group, geos: [], mats: [] }, holes = { uHole: { value: HOLES.map((h) => new THREE.Vector3(h.x, h.z, h.r)) }, uEdge: { value: place === 'edge' ? 1 : 0 } }
  const m = mat(LVS, SNOW, { u: holes }); bin.mats.push(m); let ms: THREE.Mesh[], bounds: [number, number, number, number], water: THREE.Mesh | null = null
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
    // 冰緣的厚邊與洞壁
    const wall = (pts: [number, number][], close: boolean) => { const P: number[] = [], D: number[] = [], ix: number[] = [], K = 7, n = pts.length; for (let j = 0; j <= K; j++) pts.forEach(([x, z], i) => { const y0 = .86, t = j / K, y1 = iceUnder(x, z) - .1, y = y0 + (y1 - y0) * t, [ax, az] = pts[close ? (i + 1) % n : Math.min(n - 1, i + 1)], [bx, bz] = pts[close ? (i + n - 1) % n : Math.max(0, i - 1)], l = Math.hypot(ax - bx, az - bz) || 1, k = .30 * fbm(x * .8 + z * .5, y * 1.3, 3) + (t > .3 && t < .45 ? .22 : 0); P.push(x + (az - bz) / l * k * -1, y, z + (ax - bx) / l * k); D.push(y0 - y); if (j < K && (close || i < n - 1)) { const q = j * n + i, r = j * n + (i + 1) % n; ix.push(q, q + n, r, r, q + n, r + n) } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('ice', new THREE.Float32BufferAttribute(D, 1)); g.setIndex(ix); g.computeVertexNormals(); put(new THREE.Mesh(g, mat(LVS, EFS, { side: THREE.DoubleSide }))) }
    const line: [number, number][] = []; for (let x = -150; x <= 150; x += Math.abs(x) < 24 ? .7 : 3) line.push([x, edgeZ(x) - .25]); wall(line, false)
    for (const h of HOLES) wall(Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 6.2832, r = h.r * (1 + .05 * Math.sin(a * 5) + .035 * Math.sin(a * 11 + 2)); return [h.x + Math.cos(a) * r, h.z + Math.sin(a) * r] as [number, number] }), true)
    const um = mat(LVS, UFS, { u: holes, side: THREE.DoubleSide }), ug = grid(spread(20, 1.8, 170, 1.2), Array.from({ length: 74 }, (_, i) => -2 + i * 1.8 * (1 + i * .004)), (u, v) => [u, v], (x, z) => z < edgeZ(x) ? iceUnder(x, edgeZ(x)) : iceUnder(x, z), () => 0, 40, um); ug.forEach((o) => { o.userData.under = 1; put(o) })
    const wg = new THREE.PlaneGeometry(700, 560, 60, 60); wg.rotateX(-Math.PI / 2); wg.translate(0, 0, -160); water = new THREE.Mesh(wg, mat(WVS, WFS, { side: THREE.DoubleSide })); water.frustumCulled = false; put(water)
  }
  ms.forEach((o) => { o.userData.top = 1; put(o, place === 'march') })
  const B = BERGS(place); for (const k of [0, 1, 2]) for (const v of [0, 1]) bergMesh(B.filter((b, i) => b.kind === k && i % 2 === v), place, k, v, light, group, casters, bin)
  return { group, casters, bounds, water, dispose() { bin.geos.forEach((g) => g.dispose()); bin.mats.forEach((q) => q.dispose()) } }
}

/** 腳印與肚子滑痕：環狀緩衝，一次繪製 */
export class Prints {
  mesh: THREE.Mesh; private a: THREE.InstancedBufferAttribute; private b: THREE.InstancedBufferAttribute; private at = 0; private n = 0; private lo = 1e9; private hi = -1; static CAP = 700
  constructor() {
    const q = new THREE.PlaneGeometry(1, 1); q.rotateX(-Math.PI / 2); const g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.instanceCount = 0
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(Prints.CAP * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(Prints.CAP * 4), 4); g.setAttribute('pa', this.a); g.setAttribute('pb', this.b)
    const m = mat(VERT + /* glsl */`in vec2 uv; in vec4 pa,pb; out vec3 vW; out vec2 vU; flat out vec4 vB; void main(){ vec3 p=position*vec3(pb.x,0.,pb.y); p.xz=rot(-pa.w)*p.xz; vW=p+pa.xyz; vU=uv*2.-1.; vU.y=-vU.y; vB=pb; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
      FRAG + /* glsl */`in vec3 vW; in vec2 vU; flat in vec4 vB; void main(){ float d=length(uEye-vW), age=(uTime-vB.w)*.012*(1.+uWind.z*8.); float dp; vec2 q=vU; if(vB.z<.5){ vec2 r=vec2(q.x*1.15,q.y); float pad=1.-smoothstep(.34,.50,length(r*vec2(1.,.9)+vec2(0,.35))); float t=0.; for(int k=-1;k<=1;k++){ vec2 e=r-vec2(float(k)*.42,.38-abs(float(k))*.10); t=max(t,1.-smoothstep(.10,.19,length(vec2(e.x-float(k)*e.y*.35,e.y*.42)))); } dp=max(pad*.9,t); } else { float w=texture(uNoiseT,vW.xz*1.7).b; dp=(1.-smoothstep(.55,.95,abs(q.x)+w*.16-.05))*smoothstep(1.,.5,abs(q.y))*(.35+1.1*w); }
        float k=dp*sat(1.-age)*smoothstep(32.,16.,d); if(k<.02) discard; vec2 g=vec2(dFdx(dp),dFdy(dp)); vec3 sd=normalize(vec3(uSun.x,0.,uSun.z)); float lit=dot(normalize(vec3(vW.x,0,vW.z)+1e-3),sd)*0.; vec3 c=vec3(.62,.72,.86)*(uSky*.85+uGnd*.4)+uSunC*.03; put(fogged(c,vW),k*(vB.z<.5?.62:.30)); }`, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1
  }
  add(x: number, y: number, z: number, yaw: number, w: number, l: number, kind: number, t: number) { const i = this.at; this.a.setXYZW(i, x, y + .012, z, yaw); this.b.setXYZW(i, w, l, kind, t); this.at = (i + 1) % Prints.CAP; this.n = Math.min(Prints.CAP, this.n + 1); this.lo = Math.min(this.lo, i); this.hi = Math.max(this.hi, i) }
  flush() { if (this.hi < 0) return; for (const q of [this.a, this.b]) { q.clearUpdateRanges(); q.addUpdateRange(this.lo * 4, (this.hi - this.lo + 1) * 4); q.needsUpdate = true } (this.mesh.geometry as THREE.InstancedBufferGeometry).instanceCount = this.n; this.lo = 1e9; this.hi = -1 }
  clear() { this.at = this.n = 0; (this.mesh.geometry as THREE.InstancedBufferGeometry).instanceCount = 0 }
}
void hash
