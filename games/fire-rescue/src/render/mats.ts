// 所有靜態材質共用一段注入：燒焦、濕潤、火光場、餘燼、環境遮蔽、熱像儀溫度（寫進 alpha）、樓板破洞。
import * as THREE from 'three'
import { leafTex } from './tree.ts'
import type { FireSim } from '../sim/fire.ts'
/** 室外的假點光源：路燈、警示燈（不佔真正的燈、不受數量限制） */
export const PL = { uPL: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, -99, 0, 1)) }, uPC: { value: [0, 1, 2, 3].map(() => new THREE.Color(0, 0, 0)) } }
/** 夜裡室外的底光 */
export const AMB = new THREE.Color(0.16, 0.19, 0.26)
export const W = {
  uState: { value: null as THREE.Texture | null }, uStat: { value: null as THREE.Texture | null }, uSmoke: { value: null as THREE.Texture | null }, uNoise: { value: null as THREE.Texture | null }, uChar: { value: null as THREE.Texture | null },
  /** 老房子的油漆牆裙：顏色與高度 */ uDado: { value: new THREE.Vector4(0.36, 0.52, 0.43, 1.08) },
  /** 道路彎曲與起伏（只給趕赴駕駛）；下雨時室外地面變濕 */
  uCurve: { value: new THREE.Vector2(0, 0) }, uRain: { value: 0 },
  /** 大倉庫裡遠處那把火映在鐵皮和屋頂上的光：x、z、強度、範圍 */ uGlow: { value: new THREE.Vector4(0, 0, 0, 1) }, uInv: { value: new THREE.Vector4(1, 1, 1, 1) }, uTime: { value: 0 }, uFireCol: { value: new THREE.Color(1, 0.42, 0.12) }, uFlick: { value: 1 }, uAmb: { value: new THREE.Color(0.085, 0.10, 0.13) }, uAmbO: { value: new THREE.Color(0.16, 0.19, 0.26) }, uIn: { value: 1 },
}
export const VCOMMON = `
varying vec3 vW; varying vec3 vWN; uniform vec2 uCurve;`
export const FCOMMON = `
varying vec3 vW; varying vec3 vWN;
uniform sampler2D uState,uStat,uSmoke,uNoise,uChar; uniform vec4 uInv,uGlow; uniform float uTime,uFlick,uIn,uRain; uniform vec3 uFireCol,uAmb,uAmbO; uniform float uHeatSelf; uniform float uBurnable; uniform vec4 uPL[4]; uniform vec3 uPC[4];
vec3 plights(vec3 wn){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 d=uPL[i].xyz-vW; float l2=dot(d,d); s+=uPC[i]*max(0.,dot(wn,d)/sqrt(l2)*.8+.2)/(1.+l2*uPL[i].w); } return s; }
float gHeat=0.; float gWet=0.; vec3 gSpec=vec3(0.);
// 濕路面上的燈光倒影：把假點光源拉成長條
void wetSpec(vec3 wn){ if(gWet<.02||wn.y<.6) return; vec3 v=normalize(vW-cameraPosition); vec3 r=reflect(v,vec3(0.,1.,0.)); for(int i=0;i<4;i++){ vec3 d=uPL[i].xyz-vW; float l=length(d); d/=l; vec2 a=normalize(r.xz+1e-4), b=normalize(d.xz+1e-4); float hz=pow(max(dot(a,b),0.),160.); float vt=exp(-abs(d.y-r.y)*5.); gSpec+=uPC[i]*hz*vt*gWet*2.2/(1.+l*.06); } } float gChar=0.; vec3 gEmb=vec3(0.); vec3 gLight=vec3(0.); float gAO=1.,gMac=1.;
void sceneState(vec3 wn){
  vec2 uv=(vW.xz+wn.xz*.16)*uInv.xy; bool inside=uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.&&uIn>.5;
  vec4 mc=texture2D(uNoise,vec2(vW.x+vW.z,vW.y*.6+vW.z*.3)*.071); gMac=mix(.80,1.14,mc.r)*mix(1.,.88,smoothstep(.55,.8,mc.g));
  if(!inside){ gLight=uAmbO*(.6+.4*wn.y)+plights(wn); if(uRain>.01&&wn.y>.6) gWet=uRain*(.45+.55*smoothstep(.35,.6,mc.r+mc.g*.3)); wetSpec(wn); return; }
  vec4 st=texture2D(uState,uv), sc=texture2D(uStat,uv), sk=texture2D(uSmoke,uv);
  float H=sc.g*10.; vec4 n=texture2D(uNoise,vW.xz*.55+vW.y*.37);
  if(wn.y>.6&&vW.y<.06&&vW.y>-.02&&sc.b+(n.g-.5)*.5>.5) discard;
  float up=clamp(vW.y/max(H,.1),0.,1.); float layer=H-sk.r*10.; float inS=smoothstep(layer-.4,layer+.3,vW.y);
  gChar=st.r*uBurnable; gChar=smoothstep(.12,.75,gChar*1.15+(n.r-.5)*.75*step(.03,gChar));
  float soot=clamp(sk.g*inS*.62*smoothstep(0.,1.,sk.b*3.5)+sk.g*smoothstep(H-1.1,H,vW.y)*(.35+n.g*.5)*step(abs(wn.y),.6),0.,.72); 
  gWet=st.g; float e=st.a; gEmb=vec3(1.,.23,.03)*pow(n.b,3.)*smoothstep(.25,.9,e+(n.g-.5)*.8)*smoothstep(.04,.25,e)*(1.6+sin(uTime*3.+n.r*30.)*.5)*uBurnable;
  float nearc=min(vW.y,H-vW.y); gAO=mix(.52,1.,smoothstep(0.,.42,abs(wn.y)>.6?sc.r*1.4:nearc))*mix(.8,1.,smoothstep(0.,.8,sc.r));
  float fl=st.b*st.b*4.2; vec3 fc=uFireCol*(1.+vec3(.0,.16,.09)*min(fl,2.)); 
  vec3 amb=mix(uAmb,uAmbO*(.6+.4*wn.y)+(sc.a>.01?plights(wn):vec3(0.)),sc.a); gLight=(amb+fc*fl*uFlick*mix(1.,.55,inS)*(.75+.25*wn.y*sign(vW.y-1.)))*gAO; gChar=max(gChar,soot);
  if(sc.a>.5&&uRain>.01&&wn.y>.6){ gWet=max(gWet,uRain*(.45+.55*smoothstep(.35,.6,mc.r+mc.g*.3))); wetSpec(wn); }
  if(uGlow.z>.01&&sc.a<.5){ vec2 gd=uGlow.xy-vW.xz; float gl=length(gd); gLight+=uFireCol*uGlow.z*uFlick*exp(-gl/uGlow.w)*(.22+.78*smoothstep(.2,H,vW.y))*(.45+.55*max(0.,dot(wn,normalize(vec3(gd.x,1.2,gd.y))*(wn.y<-.5?vec3(1.,-1.,1.):vec3(1.)))))*gAO; }
  gLight+=fc*sk.a*sk.a*1.5*smoothstep(H-2.6,H,vW.y)*uFlick;
  gHeat=max(clamp(sk.b*1.15*inS,0.,1.), clamp(st.b*st.b*.9+e*.75,0.,1.))*(1.-gWet*.5)+.07;
}`
export function patch(m: THREE.MeshStandardMaterial, o: { burnable?: number; heat?: number; key?: string; extraV?: string; extraF?: string; headV?: string; vm?: boolean; mapF?: string; headF?: string; u?: Record<string, THREE.IUniform> } = {}) {
  const heat = { value: o.heat ?? -1 }, burn = { value: o.burnable ?? 1 }
  m.userData.heat = heat
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, W, PL, o.u ?? {}, { uHeatSelf: heat, uBurnable: burn })
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VCOMMON + (o.headV ?? ''))
      .replace('#include <project_vertex>', (o.extraV ?? '') + `
      vec4 wp4=vec4(transformed,1.); vec3 wn3=objectNormal;
      #ifdef USE_INSTANCING
      wp4=instanceMatrix*wp4; wn3=mat3(instanceMatrix)*wn3;
      #endif
      vW=(modelMatrix*wp4).xyz; vWN=normalize(mat3(modelMatrix)*wn3);
      #include <project_vertex>
      if(uCurve.x!=0.||uCurve.y!=0.){ float cz=mvPosition.z*mvPosition.z; mvPosition.x+=uCurve.x*cz; mvPosition.y+=uCurve.y*cz; gl_Position=projectionMatrix*mvPosition; }` + (o.vm ? '\n gl_Position.z=gl_Position.z*.08-gl_Position.w*.92;' : ''))
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + (o.headF ?? '') + FCOMMON)
      .replace('#include <map_fragment>', `sceneState(normalize(vWN));
      #include <map_fragment>
      ` + (o.mapF ?? '') + `
      { vec3 ch=texture2D(uChar,vW.xz*.7+vec2(vW.y*.7,vW.y*.31)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb,ch*.7,gChar); diffuseColor.rgb*=(1.-gWet*.42)*gMac; }`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness;
      #ifdef USE_ROUGHNESSMAP
      roughnessFactor*=texture2D(roughnessMap,vRoughnessMapUv).b;
      #endif
      roughnessFactor=mix(roughnessFactor,.93,gChar); roughnessFactor=mix(roughnessFactor,.12,gWet*.8);`)
      .replace('#include <normal_fragment_maps>', `
      #ifdef USE_NORMALMAP_TANGENTSPACE
      { vec2 nn=texture2D(normalMap,vNormalMapUv).rg*2.-1.; nn*=normalScale; vec3 mapN=vec3(nn,sqrt(max(.05,1.-dot(nn,nn))));
        #ifdef USE_TANGENT
        normal=normalize(tbn*mapN);
        #else
        normal=normalize(tbn*mapN);
        #endif
      }
      #endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*gLight+gEmb+gSpec;` + (o.extraF ?? ''))
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      gl_FragColor.a=uHeatSelf>=0.?uHeatSelf:clamp(gHeat+dot(gEmb,vec3(.3)),0.,1.);`)
  }
  m.customProgramCacheKey = () => 'fr' + (o.key ?? '') + (o.vm ? 'v' : '')
  return m
}
const loader = new THREE.TextureLoader(), cache = new Map<string, THREE.Texture>()
export let ANISO = 4
export const setAniso = (n: number) => { ANISO = n; for (const t of cache.values()) if (t.generateMipmaps) { t.anisotropy = n } }
let HALF = false
/** 流暢檔起跑的手機：1024 貼圖縮成一半，顯示記憶體約剩四分之一 */
export const halfTex = (v: boolean) => { HALF = v }
const shrink = (t: THREE.Texture) => { const i = t.image as HTMLImageElement; if (!HALF || i.width < 900) return; const c = document.createElement('canvas'); c.width = i.width >> 1; c.height = i.height >> 1; const x = c.getContext('2d'); if (!x) return; x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); t.image = c; t.needsUpdate = true }
/* 在背景執行緒解碼並翻好方向，送進顯示卡時主執行緒只要複製（原本一張 1024 要卡 10 毫秒以上）；Safari 與 Firefox 的翻轉選項不可靠，照舊 */
const BMP = typeof createImageBitmap === 'function' && /Chrom(e|ium)\//.test(navigator.userAgent), OPT: ImageBitmapOptions = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }
/** 每張貼圖什麼時候可以送 */
export const texReady = new Map<THREE.Texture, Promise<void>>()
async function bitmap(t: THREE.Texture, url: string) { const r = await fetch(url); if (!r.ok) throw new Error(url); let b = await createImageBitmap(await r.blob(), OPT); if (HALF && b.width >= 900) { const s = await createImageBitmap(b, { resizeWidth: b.width >> 1, resizeHeight: b.height >> 1, resizeQuality: 'high', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); b.close(); b = s } t.image = b; /* 送進顯示卡就放掉，解開的圖一張要 4 MB */ t.onUpdate = () => { b.close(); t.onUpdate = null }; t.needsUpdate = true }
export function tex(name: string, srgb = true) {
  const old = cache.get(name); if (old) return old; let t: THREE.Texture; const url = './tex/' + name
  if (BMP) { t = new THREE.Texture(); t.flipY = false; const q = t; texReady.set(t, bitmap(t, url).catch(() => new Promise((ok) => setTimeout(ok, 800)).then(() => bitmap(q, url)).catch(() => {}))) } else { let ok = () => {}; const p = new Promise<void>((r) => (ok = r)); t = loader.load(url, (x) => { shrink(x); void ((x.image as HTMLImageElement).decode?.() ?? Promise.resolve()).then(ok, ok) }, undefined, () => ok()); texReady.set(t, p) }
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = ANISO
  cache.set(name, t); return t
}
interface MO { env?: number; nn?: boolean; t?: string; c?: number; r?: number; m?: number; ns?: number; burn?: number; e?: number; ei?: number; side?: THREE.Side; vc?: boolean }
const DEF: Record<string, MO> = {
  plaster: { t: 'plaster', burn: 0.55 }, walltile: { t: 'walltile', burn: 0.3 }, facade_tile: { t: 'facade_tile', burn: 0 }, floor_tile: { t: 'floor_tile', burn: 0.35 }, terrazzo: { t: 'terrazzo', burn: 0.3 },
  wood_floor: { t: 'wood_floor' }, veneer: { t: 'veneer' }, veneerL: { t: 'veneer', c: 0xd8b48c }, whitewood: { t: 'paint', c: 0xd8d4c8, r: 0.8 }, fabric: { t: 'fabric', c: 0x6c7a80 }, fabricR: { t: 'fabric', c: 0x8c5a48 }, fabricW: { t: 'fabric', c: 0xd9d4c6 }, quilt: { t: 'quilt' },
  concrete: { t: 'concrete', burn: 0.35 }, ceiling: { t: 'plaster', c: 0xe8e6e0, burn: 0.5 }, asphalt: { t: 'asphalt', burn: 0, env: 0.03 }, steel: { t: 'steel', m: 0.55, burn: 0.35 }, cardboard: { t: 'cardboard' }, books: { t: 'books' }, decor: { t: 'decor' }, photo: { t: 'photos', nn: true, r: 0.6 },
  doorp: { t: 'paint', c: 0x6d7a76, m: 0.1, r: 0.95, ns: 0.18, burn: 0.45 }, metal: { t: 'paint', c: 0xa9adb0, m: 0.9, r: 0.62, ns: 0.3, burn: 0.35 }, metalD: { t: 'paint', c: 0x3a3d40, m: 0.75, r: 0.8, ns: 0.3, burn: 0.35 }, black: { t: 'paint', c: 0x141416, r: 0.75 }, white: { t: 'paint', c: 0xe4e4e0, r: 0.55 }, orange: { t: 'paint', c: 0xc8581a, r: 0.7, m: 0.2, burn: 0.4 }, blue: { t: 'paint', c: 0x24507e, r: 0.7, m: 0.2, burn: 0.4 }, red: { t: 'paint', c: 0xa01512, r: 0.45, m: 0.15, burn: 0.3 }, yellow: { t: 'paint', c: 0xd8a21c, r: 0.7, burn: 0.4 }, green: { t: 'paint', c: 0x2f6a45, r: 0.8 }, gasgrey: { t: 'paint', c: 0x8f959b, r: 0.55, m: 0.45, burn: 0.2 },
  leafc: { c: 0xc2c4a8, side: THREE.DoubleSide, r: 0.85, env: 0.35, burn: 0 }, leaf: { t: 'fabric', c: 0x34562a, side: THREE.DoubleSide }, curtain: { t: 'fabric', c: 0x9d8a68, side: THREE.DoubleSide }, glass: { t: 'paint', c: 0x0c1418, r: 0.12, m: 0.3, burn: 0.2 }, screen: { c: 0x050607, r: 0.12, burn: 1 }, exitg: { c: 0x0a3018, e: 0x24ff78, ei: 1.6, burn: 0 }, lampOff: { t: 'paint', c: 0xc9c8c0, r: 0.6 }, lampOn: { c: 0xffffff, e: 0xfff0d8, ei: 5, burn: 0 }, turnout: { t: 'turnout', burn: 0 }, reflect: { c: 0xd8d8c8, r: 0.35, e: 0x707064, ei: 0.35, burn: 0 }, pit: { t: 'char', c: 0x8a8078, burn: 0 },
  facadeW: { t: 'facade', nn: true, r: 0.8, e: 0xffffff, ei: 1.1, burn: 0 }, paintR: { c: 0x8e0b0a, r: 0.3, m: 0.05, env: 0.9, burn: 0 }, paintW: { c: 0xd9d9d4, r: 0.32, env: 0.8, burn: 0 }, glassB: { c: 0x07090b, r: 0.06, m: 0.3, env: 1.2, burn: 0 }, chrome: { c: 0xc4c8cc, r: 0.16, m: 1, env: 1.1, burn: 0 }, alu: { t: 'paint', c: 0xb9bec2, r: 0.5, m: 0.85, ns: 0.15, env: 0.8, burn: 0 }, rubber: { c: 0x101011, r: 0.86, burn: 0 }, canvas: { t: 'fabric', c: 0xb99a4e, r: 0.95, burn: 0 }, brass: { c: 0xb58a3a, r: 0.3, m: 1, env: 1, burn: 0 }, headl: { c: 0xffffff, e: 0xfff1d6, ei: 9, burn: 0 }, taill: { c: 0x300000, e: 0xff1408, ei: 2.2, burn: 0 }, amberl: { c: 0x301500, e: 0xff7a10, ei: 2, burn: 0 }, strobeA: { c: 0x061030, e: 0x1f5cff, ei: 0, burn: 0 }, strobeB: { c: 0x300404, e: 0xff1a10, ei: 0, burn: 0 }, sodium: { c: 0xffffff, e: 0xffb050, ei: 7, burn: 0 }, paintS: { c: 0x8d9398, r: 0.3, m: 0.6, env: 0.9, burn: 0 }, paintB: { c: 0x1c2c44, r: 0.3, m: 0.4, env: 0.9, burn: 0 }, paintY: { c: 0xd29a10, r: 0.32, m: 0.05, env: 0.8, burn: 0 }, sign: { t: 'signs', nn: true, r: 0.5, e: 0xffffff, ei: 0.9, burn: 0 }, sign2: { t: 'signs2', nn: true, r: 0.5, e: 0xffffff, ei: 0.75, burn: 0 }, shop: { t: 'shop', nn: true, r: 0.6, e: 0xffffff, ei: 0.95, burn: 0 }, markW: { t: 'paint', c: 0xb8b8b0, r: 0.9, burn: 0 }, bark: { t: 'veneer', c: 0x5b4a3a, burn: 0 }, foliage: { t: 'fabric', c: 0x1d3316, side: THREE.DoubleSide, burn: 0 },
}
/** 牆裙：下半截油漆、上緣一條深色線、磕碰露底、手摸黑的一帶 */
const DADO = `if(uIn>.5&&abs(vWN.y)<.5){ vec3 q=texture2D(uNoise,vec2(vW.x+vW.z,vW.y)*.37).rgb; float e=uDado.a, k=1.-smoothstep(e-.004,e+.004,vW.y), ln=smoothstep(e-.052,e-.046,vW.y)*k; float chip=smoothstep(.745,.775,q.r+smoothstep(.5,.0,vW.y)*.10); float lum=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(diffuseColor.rgb,mix(uDado.rgb*(.55+lum*.75),uDado.rgb*.38,ln),k*(1.-chip*.8)); diffuseColor.rgb*=1.-.20*smoothstep(.45,.75,q.g)*smoothstep(.35,.0,abs(vW.y-1.2)); }`
export const NAMES = Object.keys(DEF)
/** 目前載入過的貼圖 */
export const texes = () => cache.values()
const mats = new Map<string, THREE.MeshStandardMaterial>()
export const ENV: { tex: THREE.Texture | null } = { tex: null }
export function mat(name: string) {
  let m = mats.get(name); if (m) return m
  const d = DEF[name]; if (!d) throw new Error('mat ' + name)
  m = new THREE.MeshStandardMaterial({ color: d.c ?? 0xffffff, roughness: d.r ?? 1, metalness: d.m ?? 0, side: d.side ?? THREE.FrontSide, emissive: d.e ?? 0, emissiveIntensity: d.ei ?? 1 })
  if (d.t) { m.map = tex(d.t + '.webp'); if (!d.nn) { m.normalMap = tex(d.t + '_n.webp', false); m.roughnessMap = m.normalMap } const ns = d.ns ?? (d.t === 'paint' ? 0.35 : 1); m.normalScale.set(ns, ns) }
  if (name === 'sign' || name === 'sign2') m.emissiveMap = m.map
  if (name === 'leafc') { m.map = leafTex(); m.alphaTest = 0.38 }
  if (name === 'shop') m.emissiveMap = tex('shop_e.webp')
  if (name === 'facadeW') { m.emissiveMap = tex('facade_e.webp'); m.emissive.set(0xffffff) } if (ENV.tex) { m.envMap = ENV.tex; m.envMapIntensity = d.env ?? (d.m ? 0.5 : 0.12) }
  m.name = name; patch(m, { burnable: d.burn ?? 1, heat: d.e ? 0.35 : undefined, ...(name === 'plaster' ? { key: 'dado', headF: '\nuniform vec4 uDado;', mapF: DADO } : {}) }); mats.set(name, m); return m
}
const BLANK = new THREE.DataTexture(new Uint8Array(4), 1, 1); BLANK.needsUpdate = true
/** 模擬 → GPU：三張小貼圖 */
export class SimTextures {
  state: THREE.DataTexture; stat: THREE.DataTexture; smoke: THREE.DataTexture; a: Uint8Array; b: Uint8Array; c: Uint8Array
  private vis: { s: Float32Array; d: Float32Array; T: Float32Array }
  sim: FireSim
  constructor(sim: FireSim) {
    this.sim = sim; const { nx, nz, n } = sim.L
    const mk = (d: Uint8Array) => { const t = new THREE.DataTexture(d as Uint8Array<ArrayBuffer>, nx, nz, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t }
    this.a = new Uint8Array(n * 4); this.b = new Uint8Array(n * 4); this.c = new Uint8Array(n * 4); this.vis = { s: new Float32Array(n), d: new Float32Array(n), T: new Float32Array(n) }
    this.state = mk(this.a); this.stat = mk(this.b); this.smoke = mk(this.c)
    W.uState.value = this.state; W.uStat.value = this.stat; W.uSmoke.value = this.smoke; W.uInv.value.set(1 / sim.L.def.w, 1 / sim.L.def.d, nx, nz)
    this.statics(); this.update(1)
  }
  statics() {
    const { L } = this.sim, { nx, nz, n } = L, D = new Float32Array(n).fill(9)
    for (let i = 0; i < n; i++) if (L.solid[i] || L.obst[i] > 0.3) D[i] = 0
    for (let p = 0; p < 2; p++) for (let q = 0; q < n; q++) { const i = p ? n - 1 - q : q, x = i % nx, z = (i / nx) | 0; for (const [a, b, w] of [[-1, 0, 1], [0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, -1, 1.41], [1, 1, 1.41], [1, -1, 1.41], [-1, 1, 1.41]]) { const X = x + a, Z = z + b; if (X < 0 || Z < 0 || X >= nx || Z >= nz) continue; D[i] = Math.min(D[i], D[Z * nx + X] + w * 0.25) } }
    for (let i = 0; i < n; i++) { this.b[i * 4] = Math.min(255, D[i] * 255); let H = L.ceil[i]; if (L.solid[i]) { H = 0; for (const o of [1, -1, nx, -nx]) if (i + o >= 0 && i + o < n && !L.solid[i + o]) H = Math.max(H, L.ceil[i + o]) ; if (!H) H = L.def.h } this.b[i * 4 + 1] = Math.min(255, H * 25.5); const o = L.room[i] >= 0 ? L.rooms[L.room[i]] : L.solid[i] ? [1, -1, nx, -nx].map((q) => L.rooms[L.room[i + q]]).find((q) => q?.out) : undefined; this.b[i * 4 + 3] = o?.out ? 255 : 0 }
    this.stat.needsUpdate = true
  }
  update(k: number) {
    const s = this.sim, { L } = s, { n, room, solid, door, nx } = L, { a, c, vis } = this
    let hole = false
    for (let i = 0; i < n; i++) {
      const o = i * 4; a[o] = s.char[i] * 255; a[o + 1] = s.wet[i] * 255; a[o + 2] = Math.min(255, Math.sqrt(Math.max(0, s.light[i])) * 128)
      a[o + 3] = s.burn[i] > 0.02 ? 80 + s.burn[i] * 175 : Math.min(150, s.heat[i] * 7 * s.char[i] * (1 - s.wet[i]))
      let r = room[i], d = 0, T = 0
      if (r >= 0) { d = s.z[r].dens; T = s.z[r].T } else {
        let cnt = 0; for (const q of [1, -1, nx, -nx, nx + 1, -nx - 1, nx - 1, 1 - nx]) { const j = i + q; if (j >= 0 && j < n && room[j] >= 0) { d += s.z[room[j]].dens; T += s.z[room[j]].T; cnt++ } }
        if (cnt) { d /= cnt; T /= cnt }
      }
      vis.s[i] += (s.sC[i] - vis.s[i]) * k; vis.d[i] += (d - vis.d[i]) * k; vis.T[i] += (T - vis.T[i]) * k
      c[o] = Math.min(255, vis.s[i] * 25.5); c[o + 1] = Math.min(255, vis.d[i] * 180); c[o + 2] = Math.min(255, vis.T[i] * 0.255); c[o + 3] = Math.min(255, s.cf[i] * 255)
      const hv = s.hole[i] * 255; if (this.b[o + 2] !== hv) { this.b[o + 2] = hv; hole = true }
    }
    this.state.needsUpdate = true; this.smoke.needsUpdate = true; if (hole) this.stat.needsUpdate = true
  }
  /** 戶外場景用不到這三張：換成空白，不然釋放後又被重新傳上顯示卡，每換一次場景就多三張 */
  dispose() { for (const [k, t] of [['uState', this.state], ['uStat', this.stat], ['uSmoke', this.smoke]] as const) { if (W[k].value === t) W[k].value = BLANK; t.dispose() } }
}
