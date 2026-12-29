// 材質外掛：所有 PBR 材質共用的火星大氣透視、落塵、基地燈光；另有地形與岩石專用的混合。
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture'
import { Constants } from '@babylonjs/core/Engines/constants'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture'
import { Atmosphere, SKY_GLSL } from './atmo'
import { PIT } from './route'

const NL = 8
export interface Lamp { pos: Vector3; color: Color3; power: number; range: number; dir?: Vector3; cone?: number; on: boolean }
export const G = {
  atmo: null as Atmosphere | null, frame: 0, detail: 1, pitY: 0, frost: 0,
  /** 半透明的那一棟：中心 x、z、半徑、多透明；cutD 是鏡頭到人的距離 */
  cut: new Float32Array(4), cutD: 4,
  lamps: [] as Lamp[], lp: new Float32Array(NL * 4), lc: new Float32Array(NL * 4), ld: new Float32Array(NL * 4), ln: 0, noise: null as RawTexture | null,
}
/** 雜訊先算成一張 256 見方的小貼圖；每個像素查表一次，比當場算四次亂數便宜很多 */
function noise(s: Scene) {
  if (G.noise) return G.noise; const f = (x: number) => x - Math.floor(x), d = new Uint8Array(65536)
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { let a = f(x * .1031), b = f(y * .1031), c = a; const k = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += k; b += k; c += k; d[y * 256 + x] = Math.min(255, f((a + b) * c) * 256) }
  const t = G.noise = new RawTexture(d, 256, 256, Constants.TEXTUREFORMAT_R, s, false, false, Texture.BILINEAR_SAMPLINGMODE); t.wrapU = t.wrapV = Texture.WRAP_ADDRESSMODE; return t
}
/** 每影格挑離焦點最近的燈送進著色器 */
export function updateLamps(focus: Vector3) {
  G.frame++
  let n = 0
  for (const l of G.lamps) {
    if (!l.on || l.power <= .004) continue; const d = (l.pos.x - focus.x) ** 2 + (l.pos.z - focus.z) ** 2 - (l.dir ? 900 : 0); if (d >= 14400 || (n === NL && d >= ND[NL - 1])) continue
    let i = n < NL ? n++ : NL - 1; while (i > 0 && ND[i - 1] > d) { ND[i] = ND[i - 1]; NR[i] = NR[i - 1]; i-- } ND[i] = d; NR[i] = l
  }
  G.ln = n; const { lp, lc, ld } = G
  for (let i = 0; i < n; i++) {
    const l = NR[i]!, q = i * 4, p = l.pos, c = l.color, v = l.dir; lp[q] = p.x; lp[q + 1] = p.y; lp[q + 2] = p.z; lp[q + 3] = l.range; lc[q] = c.r * l.power; lc[q + 1] = c.g * l.power; lc[q + 2] = c.b * l.power; lc[q + 3] = l.cone ?? -2
    ld[q] = v ? v.x : 0; ld[q + 1] = v ? v.y : 0; ld[q + 2] = v ? v.z : 0
  }
}
const ND = new Float64Array(NL), NR: (Lamp | null)[] = new Array(NL).fill(null)
/** 這個物件照得到哪幾盞燈（一盞一個位元）；照不到的整段不算 */
function reach(m: any) {
  if (!G.ln || m?.noLamp) return 0; const all = (1 << G.ln) - 1; if (!m || m.alwaysSelectAsActiveMesh || m.hasThinInstances) return all; const b = m.getBoundingInfo().boundingSphere, c = b.centerWorld, r = b.radiusWorld + (m.instances?.length ? 4 : .5), { lp } = G; let k = 0
  for (let i = 0; i < G.ln; i++) { const q = i * 4, x = lp[q] - c.x, y = lp[q + 1] - c.y, z = lp[q + 2] - c.z, R = lp[q + 3] + r; if (x * x + y * y + z * z < R * R) k |= 1 << i } return k
}
const COMMON = `
uniform vec3 mSun;uniform vec4 mSky;uniform vec4 mFog;uniform vec4 mDust;uniform vec4 mLP[${NL}];uniform vec4 mLC[${NL}];uniform vec4 mLD[${NL}];uniform int mLN;uniform int mMask;uniform float mWear;uniform vec4 mCut;uniform float mCutD;uniform sampler2D mNoise;varying vec3 vLoc;varying vec3 vFogC;
float mh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float mn(vec2 p){vec2 i=floor(p),f=p-i;return texture2DLodEXT(mNoise,(i+f*f*(3.-2.*f)+.5)*.00390625,0.).r;}
vec3 mLit=vec3(0.);float tIce=0.;
`
// 交錯點陣的透明：不用排序也不用另外的材質；離鏡頭近的幾乎全透，跟人一樣遠之後留一半
const CUT = `float mDustA=0.;
#ifdef MCUT
if(mCut.w>.01){float q=length(vPositionW-vEyePosition.xyz),c=mCut.w*mix(.97,.62,smoothstep(mCutD-1.4,mCutD+2.5,q))*(1.-smoothstep(mCut.z,mCut.z+1.6,distance(vPositionW.xz,mCut.xy)));if(fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<c)discard;}
#endif
`
const LAMPS = `
if(mMask!=0)for(int i=0;i<${NL};i++){if(i>=mLN)break;if((mMask&(1<<i))==0)continue;vec3 L=mLP[i].xyz-vPositionW;float d2=dot(L,L),r=mLP[i].w;if(d2<r*r){L*=inversesqrt(max(d2,1e-9));
 float cn=mLC[i].w,angle=dot(-L,mLD[i].xyz);if(cn>-1.5 && angle<=cn)continue;
 float fall=1.-d2*d2/(r*r*r*r);float at=fall*fall/(1.+d2*.35);if(cn>-1.5)at*=smoothstep(cn,mix(cn,1.,.78),angle)*4.;at/=1.+dot(mLC[i].rgb,vec3(.3333))*at*.45;
 vec3 H=normalize(L+viewDirectionW);float sp=pow(max(dot(normalW,H),0.),mix(90.,6.,roughness))*(1.-roughness)*.9;
 mLit+=mLC[i].rgb*at*(surfaceAlbedo*max(dot(normalW,L),0.)+sp);}}
`
// low：燈在沙塵裡的光暈往上淡掉。天空沒有這層光，遠山不淡掉就會像剪紙一樣貼在天空前面
const FOG = `
{finalColor.rgb+=mLit;vec3 V=vPositionW-vEyePosition.xyz;float dist=length(V);vec3 vd=V/max(dist,.001);
 float hf=mFog.y>0.0001?mFog.y:.0001;float k=clamp(vd.y*dist*hf,-6.,40.);float od=dist*mFog.x*exp(-max(vEyePosition.y,0.)*hf)*(abs(k)>.001?(1.-exp(-k))/k:1.);
 if(mFog.z>.02){float w=mn(vPositionW.xz*.045+vec2(mFog.w*1.1,mFog.w*.35))+.5*mn(vPositionW.xz*.13+vec2(mFog.w*2.6,0.));od*=1.+mFog.z*(w-.75)*.9;}
 float f=1.-exp(-od);vec3 fc=vFogC;float low=1.-smoothstep(-.02,.11,vd.y);
 if(mFog.z>.05)for(int i=0;i<${NL};i++){if(i>=mLN)break;vec3 L=mLP[i].xyz-vEyePosition.xyz;float t=clamp(dot(L,vd),0.,dist);float q=length(L-vd*t);fc+=mLC[i].rgb*mFog.z*.10*low/(1.+q*q*1.5)*(mLC[i].w>-1.5?.12:1.);}
 finalColor.rgb=mix(finalColor.rgb,fc,f);}
`
// 邊角磨損：用螢幕上法線變化的快慢找出倒角，漆面在那裡磨掉、露出底漆；雜訊用零件自己的座標，車子開動時才不會游動
const WEAR = `
vec4 mRefl=vReflectivityColor;float mWk=mWear;
#if defined(VERTEXCOLOR)
if(mWear>1.5){float m=1.-vColor.a;if(vColor.a>1.5){mLit+=vColor.rgb;surfaceAlbedo=vec3(.05);m=0.;}mRefl.r=m;mRefl.g=m>.65?.36:.48+.2*m;mWk=clamp(1.-m*1.1,0.,1.);}
#endif
#ifdef NORMAL
if(mWk>.001){vec3 N0=normalize(vNormalW),px=dFdx(vPositionW),py=dFdy(vPositionW);float cv=(dot(dFdx(N0),px)+dot(dFdy(N0),py))/max(dot(px,px)+dot(py,py),1e-9);
 float fr=smoothstep(12.,40.,cv)*mWk*(1.-smoothstep(7.,20.,length(vPositionW-vEyePosition.xyz)));if(fr>.01){float n=mn(vLoc.xz*31.+vLoc.y*23.)*.45+mn(vLoc.xy*83.+vLoc.z*57.)*.30+mn(vLoc.yz*9.+vLoc.x*7.)*.45;
 surfaceAlbedo=mix(surfaceAlbedo,vec3(.20,.18,.17),smoothstep(.60,.80,n)*fr*.86);}}
#endif
`
const DUST = `
if(mDust.x+mDust.y>.001){float up=smoothstep(.05,.95,normalW.y);float n=mDust.w>.5?mn(vPositionW.xz*2.3)*.6+mn(vPositionW.xz*9.)*.4:.5;
 float d=clamp(mDust.x*up*(.45+1.1*n)+mDust.y*(1.-smoothstep(mDust.z-.1,mDust.z+.55,vPositionW.y))*(.5+n*.8),0.,1.);
 surfaceAlbedo=mix(surfaceAlbedo,vec3(.33,.185,.105),d*.92);mDustA=d;}
`
export class MarsPlugin extends MaterialPluginBase {
  dust = 0; low = 0; lowY = 0; world = 1; wear = 0; cut = true
  constructor(m: PBRMaterial) { super(m, 'Mars', 200, { MCUT: true }, true, false); noise(m.getScene()); this.registerForExtraEvents = true; (this as any)._enable(true) }
  override getClassName() { return 'MarsPlugin' }
  /** 光圈這類自己發光的東西，縮放不等比也不必另外編一支著色器 */
  flat = false
  override prepareDefines(d: any) { d.MCUT = this.cut; d.VERTEX_PULLING_INDEX_BUFFER_32BITS = false /* 只有 WebGPU 用得到；留著的話，合併網格一超過六萬五千個頂點就會把所有材質重編一次 */; if (this.flat) d.NONUNIFORMSCALING = false }
  override getUniforms() { return { externalUniforms: ['mCut', 'mCutD', 'mSun', 'mSky', 'mFog', 'mDust', 'mLP', 'mLC', 'mLD', 'mLN', 'mMask', 'mWear'] } }
  override getSamplers(s: string[]) { s.push('mNoise') }
  override hardBindForSubMesh(_u: any, _s: any, _e: any, sub: any) {
    const ef = sub.effect, a = G.atmo; if (!ef || !a) return
    if (ef.__mf !== G.frame) {
      ef.__mf = G.frame; ef.setVector3('mSun', a.sun); ef.setFloat4('mSky', a.kg[0], a.kg[1], a.kg[2], a.kg[3]); ef.setFloat4('mFog', a.fog[0], a.fog[1], a.fog[2], a.fog[3])
      ef.setFloat4('mCut', G.cut[0], G.cut[1], G.cut[2], sub.getMesh?.()?.skeleton ? 0 : G.cut[3]) /* 太空人和建築共用材質，但人不可以跟著透明 */; ef.setFloat('mCutD', G.cutD); ef.setInt('mLN', G.ln); if (G.ln) { ef.setArray4('mLP', G.lp); ef.setArray4('mLC', G.lc); ef.setArray4('mLD', G.ld) }
    }
    ef.setTexture('mNoise', G.noise); ef.setInt('mMask', reach(sub.getMesh?.())); ef.setFloat4('mDust', this.dust, this.low, this.lowY, this.world); ef.setFloat('mWear', this.wear)
  }
  override getCustomCode(type: string): any {
    return type === 'vertex' ? { CUSTOM_VERTEX_DEFINITIONS: `varying vec3 vLoc;varying vec3 vFogC;uniform vec3 mSun;uniform vec4 mSky;${SKY_GLSL}`, CUSTOM_VERTEX_MAIN_END: 'vLoc=position;{vec3 v=vPositionW-vEyePosition.xyz;v/=max(length(v),.001);vFogC=skyCol(normalize(vec3(v.x,max(v.y,.012),v.z)),mSun,mSky,.6);}' } : type !== 'fragment' ? null : {
      CUSTOM_FRAGMENT_DEFINITIONS: COMMON, CUSTOM_FRAGMENT_MAIN_BEGIN: CUT, CUSTOM_FRAGMENT_BEFORE_LIGHTS: WEAR + DUST,
      '!reflectivityOut=reflectivityBlock\\(\\s*vReflectivityColor': 'reflectivityOut=reflectivityBlock(mRefl',
      '!float microSurface=reflectivityOut\\.microSurface;': 'reflectivityOut.microSurface=mix(mix(reflectivityOut.microSurface,.72,tIce),.04,mDustA);reflectivityOut.roughness=mix(mix(reflectivityOut.roughness,.28,tIce),.96,mDustA);float microSurface=reflectivityOut.microSurface;',
      CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION: LAMPS, CUSTOM_FRAGMENT_BEFORE_FOG: FOG,
    }
  }
}
const LIVE = new Set<{ m: PBRMaterial; v: Float64Array; hot: number }>(); let envT = -1, envI = -1
/** 材質的數字沒變就凍結：不用每格重新檢查、重送參數。顏色、發光、透明度或天色一變，那幾格自動解凍 */
export function settle(sh: number, env: number) {
  const all = sh !== envT || Math.abs(env - envI) > .004; if (all) { envT = sh; envI = env }
  for (const q of LIVE) {
    const { m, v } = q, e = (m as any)._emissiveColor as Color3, a = (m as any)._albedoColor as Color3; let ch = all
    const al = m.alpha, ro = (m as any)._roughness; if (v[0] !== e.r || v[1] !== e.g || v[2] !== e.b || v[3] !== a.r || v[4] !== a.g || v[5] !== a.b || v[6] !== al || v[7] !== ro) { ch = true; v[0] = e.r; v[1] = e.g; v[2] = e.b; v[3] = a.r; v[4] = a.g; v[5] = a.b; v[6] = al; v[7] = ro }
    if (ch) q.hot = Math.max(q.hot, 1); const on = q.hot === 0; if (!on) q.hot--; if (m.checkReadyOnlyOnce !== on) m.checkReadyOnlyOnce = on
  }
}
/** 換畫質、加新東西：全部解凍幾格，讓著色器有機會重新準備 */
export function thaw(n = 40) { for (const q of LIVE) { q.hot = Math.max(q.hot, n); if (n > 9) { q.m.checkReadyOnlyOnce = false; q.m.markDirty() } } }
/** 放下前的半透明預覽走不透明的那條路：不用排序、不會前後疊著重複畫，著色器也和放下以後同一個 */
class Pbr extends PBRMaterial { override needAlphaBlendingForMesh(m: AbstractMesh) { return (m as any).veil && this.alpha >= 1 ? false : super.needAlphaBlendingForMesh(m) } }
/** 半透明開關。畫布有 4 倍多重取樣，讓每個像素只蓋住一半的取樣點，合起來就是乾淨的半透明 */
export function veil(m: Mesh, on: boolean) {
  const o = m as any, gl = (m.getEngine() as any)._gl as WebGL2RenderingContext; m.visibility = on ? .5 : 1; o.veil = on
  if (on && !o.vb) { o.vb = m.onBeforeRenderObservable.add(() => { if (!m.material?.needAlphaBlendingForMesh(m)) gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE) }); o.va = m.onAfterRenderObservable.add(() => gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)) }
  if (!on && o.vb) { m.onBeforeRenderObservable.remove(o.vb); m.onAfterRenderObservable.remove(o.va); o.vb = o.va = null }
}
export type MarsMat = PBRMaterial & { mars: MarsPlugin }
export interface MatOpt { color?: [number, number, number]; tex?: BaseTexture; nrm?: BaseTexture; rough?: number; metal?: number; dust?: number; low?: number; emissive?: [number, number, number]; alpha?: number; env?: number; world?: number; wear?: number; cut?: boolean }
export function mat(scene: Scene, name: string, o: MatOpt = {}): MarsMat {
  const m = new Pbr(name, scene) as MarsMat
  m.albedoColor = o.color ? new Color3(...o.color) : Color3.White(); m.metallic = o.metal ?? 0; m.roughness = o.rough ?? .8
  if (o.tex) m.albedoTexture = o.tex
  if (o.nrm) m.bumpTexture = o.nrm
  if (o.emissive) m.emissiveColor = new Color3(...o.emissive)
  if (o.alpha !== undefined) { m.alpha = o.alpha }
  m.environmentIntensity = o.env ?? 1; m.maxSimultaneousLights = 1
  m.mars = new MarsPlugin(m); m.mars.dust = o.dust ?? .12; m.mars.low = o.low ?? 0; m.mars.world = o.world ?? 1; m.mars.wear = o.wear ?? 0; m.mars.cut = o.cut ?? true; m.mars.flat = !!o.emissive
  const q = { m, v: new Float64Array(8).fill(NaN), hot: 40 }; LIVE.add(q); m.onDisposeObservable.add(() => LIVE.delete(q)); return m
}
/** 貼圖沒到：隔一下再抓，最多三次；真的抓不到才通知（載入畫面會換成「重試」） */
export const lost = { f: () => {} }
function again(t: Texture, u: string, k: number) {
  let dead = false; t.onDisposeObservable.addOnce(() => { dead = true }); setTimeout(() => { if (!dead) t.updateURL(`${u}?r=${k}`) }, 600 * k)
  setTimeout(() => { if (dead || t.isReady()) return; k < 3 ? again(t, u, k + 1) : lost.f() }, 600 * k + 7000)
}
export function tex(scene: Scene, file: string, scale = 1, linear = false) {
  const u = `./tex/${file.replace('.webp', '.ktx2')}`, t: Texture = new Texture(u, scene, { invertY: false, samplingMode: Texture.TRILINEAR_SAMPLINGMODE, onError: () => again(t, u, 1) }); t.uScale = t.vScale = scale; t.anisotropicFilteringLevel = 4; t.gammaSpace = !linear; return t
}

const nm = (t: Record<string, Texture>) => ({ n: Object.keys(t), v: Object.values(t) })
const set = (ef: any, q: { n: string[]; v: Texture[] }) => { for (let i = 0; i < q.n.length; i++) ef.setTexture(q.n[i], q.v[i]) }
const rdy = (q: { v: Texture[] }) => { for (const t of q.v) if (!t.isReady()) return false; return true }
/** 地形：全域法線與地質分布圖決定哪裡是風化土、泥岩、沙、冰，再用細節貼圖按高度混合 */
export class TerrainPlugin extends MaterialPluginBase {
  private t: Record<string, Texture>; private q
  constructor(m: PBRMaterial, t: Record<string, Texture>) { super(m, 'Terrain', 150, {}, false); this.t = t; this.q = nm(t); this.registerForExtraEvents = true; (this as any)._pluginManager._addPlugin(this); (this as any)._enable(true) }
  override getClassName() { return 'TerrainPlugin' }
  /** 換一片地：同一套細節貼圖，只換全域法線與地質分布 */
  swap(t: Record<string, Texture>) { Object.assign(this.t, t); this.q = nm(this.t) }
  override getSamplers(s: string[]) { s.push(...Object.keys(this.t)) }
  override getUniforms() { return { externalUniforms: ['tDet', 'uPitY', 'uFrost'] } }
  override isReadyForSubMesh() { return rdy(this.q) }
  override hasTexture(x: any) { return this.q.v.includes(x) }
  override getActiveTextures(a: any[]) { for (const t of this.q.v) a.push(t) }
  override hardBindForSubMesh(_u: any, _s: any, _e: any, sub: any) { const ef = sub.effect; if (!ef) return; set(ef, this.q); ef.setFloat('tDet', G.detail); ef.setFloat('uPitY', G.pitY - .3); ef.setFloat('uFrost', G.frost) }
  override getCustomCode(type: string) {
    return type !== 'fragment' ? null : {
      CUSTOM_FRAGMENT_DEFINITIONS: Object.keys(this.t).map(k => `uniform sampler2D ${k};`).join('') + `uniform float tDet;uniform float uPitY;uniform float uFrost;
vec3 lin(vec3 c){return c*(c*(c*.305306+.682171)+.012523);}
vec3 bi(sampler2D s,vec2 x,vec2 z,vec2 a){vec3 c=vec3(0.);if(a.x>.04)c+=texture2D(s,x).rgb*a.x;if(a.y>.04)c+=texture2D(s,z).rgb*a.y;return c;}
vec2 wt(vec3 n){vec2 a=n.xz*n.xz+.0001;a*=a;a/=a.x+a.y;a=clamp((a-.04)/.92,0.,1.);return a;}`,
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: `{if(length(vPositionW.xz-vec2(${PIT[0]}.,${PIT[1]}.))<10.2&&uPitY>vPositionW.y)discard;
 vec2 p=vPositionW.xz;float dist=length(vPositionW-vEyePosition.xyz);float inn=1.-smoothstep(490.,511.,max(abs(p.x),abs(p.y)));
 vec2 guv=p/1024.+.5;vec3 gn=texture2D(tNrm,guv).xyz;vec2 g2=gn.xy*2.-1.;vec3 gN=normalize(vec3(g2.x,sqrt(max(.04,1.-dot(g2,g2))),g2.y));
 vec3 spl=texture2D(tSpl,guv).rgb;float macro=mn(p/61.)*.6+mn(p/17.)*.4;
 float slope0=1.-normalize(normalW).y;vec3 baseN=normalize(mix(normalW,gN,inn));float slope=1.-baseN.y;
 float bed=mix(smoothstep(.12,.34,slope0+.12*(macro-.5)),spl.r,inn),sand=spl.g*inn;tIce=spl.b*inn;
 float farK=smoothstep(9.,46.,dist);vec2 r1=mat2(.8,.6,-.6,.8)*p+vec2(mn(p/39.),mn(p/33.+9.))*15.;float fz=smoothstep(38.,130.,dist)*.8; // 扭一下座標，遠看才不會一格一格重複
 // 近處的裂地和風紋共用同一片形變場，色圖與法線一起走，不多取樣。
 vec2 nearUV=p+(r1-mat2(.8,.6,-.6,.8)*p)*.32+vec2(.85,-.54)*macro;
 float st=smoothstep(.16,.42,slope),fk=smoothstep(140.,620.,dist),g0=.5,kb=(bed-.5)*1.5,ks=(sand-.5)*1.4;
 // 這一點用不到的地質就不去查它的貼圖；遠處只看得到大尺度的那一層
 vec3 nr=vec3(.5),reg=vec3(0.),bd=vec3(0.),sd=vec3(0.);if(dist<150.)nr=texture2D(tRegN,p*.42).xyz;vec3 nb=nr,ns=nr;
 if(kb<.62||fk>.01){reg=texture2D(tReg,r1*.071).rgb;if(farK<.99)reg=mix(texture2D(tReg,p*.42).rgb,reg,.35+.65*farK);if(fz>.01)reg=mix(reg,texture2D(tReg,r1.yx*.0173+.3).rgb,fz);reg=lin(reg);}
 // 法線藍色通道最多為 1。混合權重上限仍是零時，略過整組貼圖。
 if((kb>-.62 && (fk>0. || kb+(1.-nr.z)*.55>-.16))||st>.01||fk>.01){bd=texture2D(tBed,r1*.047).rgb;if(farK<.99){bd=mix(texture2D(tBed,nearUV*.21).rgb,bd,.25+.75*farK);}if(dist<150.)nb=texture2D(tBedN,nearUV*.21).xyz;bd=lin(bd);}
 if(ks>-.50 && ks+(1.-nr.z)*.35>-.18){sd=texture2D(tSand,r1*.06).rgb;if(farK<.99)sd=mix(texture2D(tSand,nearUV*.36).rgb,sd,.2+.8*farK);if(dist<150.)ns=texture2D(tSandN,nearUV*.36).xyz;sd=lin(sd);}
 // 陡坡改用側向投影，岩壁不會被拉長
 if(st>.01){vec2 a=wt(baseN);vec2 ux=vec2(p.y,vPositionW.y)*.16,uz=vec2(p.x,vPositionW.y)*.16;vec3 w=lin(bi(tRock,ux,uz,a));
  float lay=.82+.3*(1.-.85*smoothstep(260.,700.,dist))*mix(mn(vec2(vPositionW.y*1.9+macro*3.,p.x*.02)),mn(vec2(vPositionW.y*.22+macro*3.,p.x*.004)),smoothstep(70.,240.,dist));w*=lay*vec3(1.55,1.22,1.02);bd=mix(bd,w,st);if(dist<300.)nb=mix(nb,bi(tRockN,ux,uz,a),st);}
 float hb=smoothstep(-.16,.16,kb+(nb.z-nr.z)*.55);float hs=smoothstep(-.18,.18,ks+(ns.z-nr.z)*.35)*(1.-hb*.9);
 hb=mix(hb,.42+.22*st,fk*.82);hs*=1.-fk*.35; // 遠處把地質斑塊融在一起，免得像迷彩
 vec3 col=mix(mix(reg,bd,hb),sd,hs);vec2 dn=mix(mix(nr.xy,nb.xy,hb),ns.xy,hs)*2.-1.;
 col*=.72+.58*macro;col=mix(col,col*vec3(1.16,.98,.86),smoothstep(.45,.75,mn(p/140.+7.)));
 // 遠山：用岩石貼圖放大當沖蝕溝和崩積，沿著坡面走，不再是一格一格的雜訊
 if(fk>.01){vec2 a=wt(baseN);vec2 w=vec2(macro*.22,mn(p/210.)*.16);vec2 ux=vec2(p.y*.0072,vPositionW.y*.0046)+w,uz=vec2(p.x*.0072,vPositionW.y*.0046)+w;
  vec3 n1=bi(tRockN,ux,uz,a),n2=bi(tRockN,ux*.31+.4,uz*.31+.4,a);vec2 e=(n1.xy*2.-1.)*.55+(n2.xy*2.-1.)*.95;
  g0=bi(tRock,ux*.37,uz*.37,a).g*.6+bi(tRock,ux*1.3,uz*1.3,a).g*.4;float s=fk*(.35+.65*st);
  baseN=normalize(baseN+vec3(e.x*a.y,e.y*.5,e.x*a.x)*s*1.15);col*=1.+s*clamp((g0-.352)*6.5,-.40,.45);
  col*=1.+fk*.20*(mn(vec2(vPositionW.y*.034+(g0-.352)*26.+macro*1.4,(p.x-p.y)*.0008))-.5);}
 {float l=dot(col,vec3(.34,.52,.14));col=mix(l*vec3(1.42,1.02,.74),col,.40)*1.12;} // 火星塵土其實是黃褐色，不是正紅
 if(tIce>.02){vec3 ic=lin(bi(tIceT,vec2(p.y,vPositionW.y)*.12,vec2(p.x,vPositionW.y)*.12,wt(baseN)));float m=smoothstep(.25,.6,tIce+(mn(vec2(p.x*.6,vPositionW.y*2.2))-.5)*.5);
  col=mix(col,ic*1.25,m);tIce=m*(1.-.55*smoothstep(14.,60.,dist));}else tIce=0.;
 // 沙塵暴：貼著地面往下風處竄的流沙，一條一條的
 if(mFog.z>.36 && dist<95. && baseN.y>.45){float q=smoothstep(.36,.8,mFog.z)*(1.-smoothstep(45.,95.,dist))*smoothstep(.45,.85,baseN.y);float wv=mn(vec2((p.x-mFog.w*7.)*.11,p.y*.17))*3.4;float a1=mn(vec2((p.x-mFog.w*12.)*.13,p.y*.95+wv)),a2=mn(vec2((p.x-mFog.w*17.)*.42,p.y*2.7+wv*2.));float a=smoothstep(.50,.84,a1*.68+a2*.34)*q*(.55+.45*mn(vec2((p.x-mFog.w*9.)*.03,p.y*.05)));col=mix(col,vec3(.60,.34,.185),a*.86);dn*=1.-a*.8;}
 float dk=(1.-farK*.75)*tDet;baseN=normalize(baseN+vec3(dn.x,0.,dn.y)*(.95+.5*st)*dk);
 normalW=normalize(baseN);surfaceAlbedo=col*mix(1.,.35+.65*gn.z,inn);
 if(uFrost>.01){float fm=mn(p*.11)*.55+.225,q0=1.-smoothstep(25.,70.,dist),q1=1.-smoothstep(220.,480.,dist);if(q1>0.)fm+=(mn(p*.9)-.5)*.25*q1;if(q0>0.)fm+=(mn(p*4.7)-.5)*.2*q0;float fr=smoothstep(.62-uFrost*.42,.80-uFrost*.36,fm+.28*(1.-gn.z)+.16*(normalW.y-.8)-.25*max(0.,dot(normalize(normalW),mSun))*smoothstep(.2,.5,mSun.y));fr*=smoothstep(.55,.9,normalW.y)*(1.-.85*fk);surfaceAlbedo=mix(surfaceAlbedo,vec3(.70,.71,.74),fr*.88);}
}`,
    }
  }
}
/** 岩石：三向投影，不需要 UV，縮放再大紋理密度也一致 */
export class RockPlugin extends MaterialPluginBase {
  private t: Record<string, Texture>; private q
  constructor(m: PBRMaterial, t: Record<string, Texture>) { super(m, 'Rock', 150, {}, false); this.t = t; this.q = nm(t); this.registerForExtraEvents = true; (this as any)._pluginManager._addPlugin(this); (this as any)._enable(true) }
  override getClassName() { return 'RockPlugin' }
  override getSamplers(s: string[]) { s.push(...Object.keys(this.t)) }
  override isReadyForSubMesh() { return rdy(this.q) }
  override getActiveTextures(a: any[]) { for (const t of this.q.v) a.push(t) }
  override hardBindForSubMesh(_u: any, _s: any, _e: any, sub: any) { const ef = sub.effect; if (ef) set(ef, this.q) }
  override getCustomCode(type: string) {
    return type !== 'fragment' ? null : {
      CUSTOM_FRAGMENT_DEFINITIONS: Object.keys(this.t).map(k => `uniform sampler2D ${k};`).join(''),
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: `{vec3 a=normalW*normalW;a*=a;a/=a.x+a.y+a.z;a=max(a-.06,0.);a/=a.x+a.y+a.z;vec3 q=vPositionW*.62,c=vec3(0.),t=vec3(0.);vec2 h;
 if(a.x>0.){c+=texture2D(tRock,q.zy).rgb*a.x;h=texture2D(tRockN,q.zy).xy*2.-1.;t+=vec3(0.,h.y,h.x)*a.x;}
 if(a.y>0.){c+=texture2D(tRock,q.xz).rgb*a.y;h=texture2D(tRockN,q.xz).xy*2.-1.;t+=vec3(h.x,0.,h.y)*a.y;}
 if(a.z>0.){c+=texture2D(tRock,q.xy).rgb*a.z;h=texture2D(tRockN,q.xy).xy*2.-1.;t+=vec3(h.x,h.y,0.)*a.z;}
 normalW=normalize(normalW+t*1.1);
 float v=mn(vPositionW.xz*.35+3.);surfaceAlbedo=pow(c,vec3(2.2))*mix(vec3(.80,.74,.74),vec3(1.42,1.14,.96),v)*albedoOpacityOut.surfaceAlbedo;}`,
    }
  }
}
