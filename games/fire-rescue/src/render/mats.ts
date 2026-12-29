// 所有靜態材質共用一段注入：燒焦、濕潤、火光場、餘燼、環境遮蔽、熱像儀溫度（寫進 alpha）、樓板破洞。
import * as THREE from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { previews,upload } from './stream.ts'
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
  /** 大倉庫裡遠處那把火映在鐵皮和屋頂上的光：x、z、強度、範圍 */ uGlow: { value: new THREE.Vector4(0, 0, 0, 1) }, uInv: { value: new THREE.Vector4(1, 1, 1, 1) }, uTime: { value: 0 }, uFireCol: { value: new THREE.Color(1, 0.42, 0.12) }, uFlick: { value: 1 }, uAmb: { value: new THREE.Color(0.085, 0.10, 0.13) }, uAmbO: { value: new THREE.Color(0.16, 0.19, 0.26) }, uIn: { value: 1 }, /** 一公尺外一個像素多大（給手動挑 mip） */ uPx: { value: 1.4 },
}
export const VCOMMON = `
varying vec3 vW; varying vec3 vWN; uniform vec2 uCurve;`
export const FCOMMON = `
varying vec3 vW; varying vec3 vWN;
uniform sampler2D uState,uStat,uSmoke,uNoise,uChar; uniform vec4 uInv,uGlow; uniform float uTime,uFlick,uIn,uRain,uPx,uEnvK; uniform vec3 uFireCol,uAmb,uAmbO; uniform float uHeatSelf; uniform float uBurnable; uniform vec4 uPL[4]; uniform vec3 uPC[4];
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
  vec3 amb=uAmb; if(sc.a>.01) amb=mix(uAmb,uAmbO*(.6+.4*wn.y)+plights(wn),sc.a); gLight=(amb+fc*fl*uFlick*mix(1.,.55,inS)*(.75+.25*wn.y*sign(vW.y-1.)))*gAO; gChar=max(gChar,soot);
  if(sc.a>.5&&uRain>.01&&wn.y>.6){ gWet=max(gWet,uRain*(.45+.55*smoothstep(.35,.6,mc.r+mc.g*.3))); wetSpec(wn); }
  if(uGlow.z>.01&&sc.a<.5){ vec2 gd=uGlow.xy-vW.xz; float gl=length(gd); gLight+=uFireCol*uGlow.z*uFlick*exp(-gl/uGlow.w)*(.22+.78*smoothstep(.2,H,vW.y))*(.45+.55*max(0.,dot(wn,normalize(vec3(gd.x,1.2,gd.y))*(wn.y<-.5?vec3(1.,-1.,1.):vec3(1.)))))*gAO; }
  gLight+=fc*sk.a*sk.a*1.5*smoothstep(H-2.6,H,vW.y)*uFlick;
  gHeat=max(clamp(sk.b*1.15*inS,0.,1.), clamp(st.b*st.b*.9+e*.75,0.,1.))*(1.-gWet*.5)+.07;
}`
/** 自己的光照：手電筒與火光各一盞聚光燈（漫射＋一個高光），火堆旁再補一盞只有漫射的點光。
    標準材質那套每個像素要查好幾次環境貼圖和能量補償表，手機內顯吃不消；粗糙表面用三片柔光的解析式代替環境貼圖，看起來一樣。
    只有鏡面的東西（鍍鉻、烤漆、玻璃）才真的查環境貼圖 */
const LIGHT = `
  vec3 lV=normalize(vViewPosition), lR=vec3(0.), lS=vec3(0.); vec3 dCo=diffuseColor.rgb*(1.-metalnessFactor), sCo=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
  vec3 dxy=max(abs(dFdx(nonPerturbedNormal)),abs(dFdy(nonPerturbedNormal))); float ro=min(max(roughnessFactor,.045)+max(max(dxy.x,dxy.y),dxy.z),1.), al=ro*ro, a2=al*al, nv=abs(dot(normal,lV))+1e-3;
  #if NUM_SPOT_LIGHTS > 0
  { IncidentLight L; SpotLight q;
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
    { q=spotLights[ i ]; getSpotLightInfo(q,-vViewPosition,L); float nl=dot(normal,L.direction);
    if(L.visible&&nl>0.){
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      if(receiveShadow) L.color*=shade(spotShadowMap[ i ],spotLightShadows[ i ].shadowMapSize,spotLightShadows[ i ].shadowBias,spotLightShadows[ i ].shadowRadius,vSpotLightCoord[ i ]);
      #endif
      vec3 e=L.color*nl; lR+=e; vec3 h=normalize(L.direction+lV); float nh=max(dot(normal,h),0.), dn=nh*nh*(a2-1.)+1.; lS+=e*(a2/(dn*dn)*.5/(nl*(nv*(1.-al)+al)+nv*(nl*(1.-al)+al)));
    } }
  }
  #pragma unroll_loop_end
  }
  #endif
  #if NUM_POINT_LIGHTS > 0
  { IncidentLight L; getPointLightInfo(pointLights[0],-vViewPosition,L); lR+=L.color*max(dot(normal,L.direction),0.); }
  #endif
  reflectedLight.directDiffuse=lR*dCo*.3056; reflectedLight.directSpecular=lS*sCo*(.3183*(1.+.3*al*metalnessFactor));
  { vec3 wN=inverseTransformDirection(normal,viewMatrix);
  #ifdef USE_ENVMAP
    vec3 rad=getIBLRadiance(lV,normal,ro); float eK=envMapIntensity;
  #else
    float eK=uEnvK; vec3 rad=vec3(0.); if(metalnessFactor>.3) rad=soft(inverseTransformDirection(reflect(-lV,normal),viewMatrix),2.)*eK;
  #endif
    vec4 r4=ro*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a4=min(r4.x*r4.x,exp2(-9.28*nv))*r4.x+r4.y; vec2 AB=vec2(-1.04,1.04)*a4+r4.zw;
    reflectedLight.indirectDiffuse=dCo*soft(wN,1.)*eK; reflectedLight.indirectSpecular=rad*(sCo*AB.x+AB.y);
  }`
/** 解析式的室內柔光（天花板冷光＋兩側橘光）；影子取三點，硬體本身就會把鄰近四格混勻 */
const LFUN = `
vec3 soft(vec3 d,float p){ vec3 k=max(vec3(d.y,dot(d,vec3(.706,.05,-.706)),dot(d,vec3(-.88,.17,.44))),0.); if(p>1.5) k*=k*k*2.; return vec3(.012,.015,.02)+vec3(.17,.22,.33)*k.x+vec3(.27,.05,.004)*k.y+vec3(.082,.029,.007)*k.z; }`
const LSH = `
#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
float shade(sampler2DShadow m,vec2 sz,float bias,float rad,vec4 c){ c.xyz/=c.w; c.z+=bias; if(c.z>1.||c.x<0.||c.y<0.||c.x>1.||c.y>1.) return 1.; float a=interleavedGradientNoise(gl_FragCoord.xy)*6.2832; vec2 r=vec2(cos(a),sin(a))*rad/sz, u=vec2(-r.y,r.x);
  return (texture(m,vec3(c.xy+r*.8,c.z))+texture(m,vec3(c.xy-r*.3+u*.62,c.z))+texture(m,vec3(c.xy-r*.42-u*.55,c.z)))*.3333; }
#endif`
export function patch(m: THREE.MeshStandardMaterial, o: { env?: number; burnable?: number; heat?: number; key?: string; extraV?: string; extraF?: string; headV?: string; vm?: boolean; /** 顏色等參數來自頂點（見 blend） */ mix?: boolean; mapF?: string; headF?: string; u?: Record<string, THREE.IUniform> } = {}) {
  const heat = { value: o.heat ?? -1 }, burn = { value: o.burnable ?? 1 }, envk = { value: o.env ?? (m.envMap ? 0 : 0.12) }
  m.userData.heat = heat
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, W, PL, o.u ?? {}, { uHeatSelf: heat, uBurnable: burn, uEnvK: envk })
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VCOMMON + (o.mix ? '\nattribute vec4 aC,aP; varying vec4 vC,vP;' : '') + (o.headV ?? ''))
      .replace('#include <project_vertex>', (o.extraV ?? '') + (o.mix ? '\n vC=vec4(mix(pow((aC.rgb+.055)/1.055,vec3(2.4)),aC.rgb/12.92,vec3(lessThanEqual(aC.rgb,vec3(.04045)))),aC.a); vP=aP*vec4(1.,1.,1.,2.);' : '') + `
      vec4 wp4=vec4(transformed,1.); vec3 wn3=objectNormal;
      #ifdef USE_INSTANCING
      wp4=instanceMatrix*wp4; wn3=mat3(instanceMatrix)*wn3;
      #endif
      vW=(modelMatrix*wp4).xyz; vWN=normalize(mat3(modelMatrix)*wn3);
      #include <project_vertex>
      if(uCurve.x!=0.||uCurve.y!=0.){ float cz=mvPosition.z*mvPosition.z; mvPosition.x+=uCurve.x*cz; mvPosition.y+=uCurve.y*cz; gl_Position=projectionMatrix*mvPosition; }` + (o.vm ? '\n gl_Position.z=gl_Position.z*.08-gl_Position.w*.92;' : ''))
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + (o.mix ? '\nvarying vec4 vC,vP;' : '') + (o.headF ?? '') + FCOMMON + LFUN)
      .replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>' + LSH)
      .replace('#include <map_fragment>', `sceneState(normalize(vWN));
      #include <map_fragment>
      ` + (o.mix ? 'diffuseColor.rgb*=vC.rgb;' : '') + (o.mapF ?? '') + `
      if(gChar>.004){ /* 沒燒到就不取燒焦貼圖；分支裡要自己算 mip */ vec3 ch=textureLod(uChar,vW.xz*.7+vec2(vW.y*.7,vW.y*.31),clamp(log2(vViewPosition.z*uPx),0.,7.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb,ch*.7,gChar); } diffuseColor.rgb*=(1.-gWet*.42)*gMac;`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness;
      #ifdef USE_NORMALMAP_TANGENTSPACE
      vec3 nTx=texture2D(normalMap,vNormalMapUv).rgb;
      #ifdef USE_ROUGHNESSMAP
      roughnessFactor*=nTx.b;
      #endif
      #endif
      roughnessFactor=mix(roughnessFactor,.93,gChar); roughnessFactor=mix(roughnessFactor,.12,gWet*.8);`)
      .replace('#include <normal_fragment_maps>', `
      #ifdef USE_NORMALMAP_TANGENTSPACE
      { vec2 nn=nTx.rg*2.-1.; nn*=normalScale; normal=normalize(tbn*vec3(nn,sqrt(max(.05,1.-dot(nn,nn))))); }
      #endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*gLight+gEmb+gSpec;` + (o.extraF ?? ''))
      .replace('#include <lights_physical_fragment>', '').replace('#include <lights_fragment_begin>', LIGHT).replace('#include <lights_fragment_maps>', '').replace('#include <lights_fragment_end>', '').replace('#include <aomap_fragment>', '')
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
      gl_FragColor.a=uHeatSelf>=0.?uHeatSelf:clamp(gHeat+dot(gEmb,vec3(.3)),0.,1.);`)
    if (o.mix) s.fragmentShader = s.fragmentShader.replace('uniform float uBurnable;', '').replace(',uPx,uEnvK;', ',uPx;').replace(/uBurnable/g, 'vP.z').replace(/uEnvK/g, 'vP.w').replace('float eK=envMapIntensity;', 'float eK=vP.w;').replace('float roughnessFactor=roughness;', 'float roughnessFactor=vP.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vP.y;').replace('nn*=normalScale;', 'nn*=vC.a;')
  }
  m.customProgramCacheKey = () => 'fr' + (o.key ?? '') + (o.vm ? 'v' : '') + (o.mix ? 'x' : '')
  return m
}
const cache = new Map<string, THREE.Texture>()
export let ANISO = 4
export const setAniso = (n: number) => { ANISO = n; for (const [k, t] of cache) t.anisotropy = an(k) }
/** 斜看才需要的取樣：顏色圖給滿，法線減半，雜訊與燒焦不必 */
const an = (k: string) => (k === 'noise.png' || k === 'char.webp' ? 1 : k.includes('_n.') ? Math.max(1, ANISO >> 1) : ANISO)
let HALF = false
/** 流暢檔起跑的手機：1024 貼圖丟掉最大那一層，顯示記憶體再剩四分之一 */
export const halfTex = (v: boolean) => { HALF = v }
/** 每張貼圖什麼時候可以送 */
export const texReady = new Map<THREE.Texture, Promise<void>>()
/* 壓縮貼圖：背景執行緒轉成這支手機吃的格式（ASTC／ETC2／BC），主執行緒只負責交給顯示卡 */
/* 解碼器要是沒抓到，丟掉重來：同一個載入器會一直記著失敗，全部貼圖都救不回來 */ let KTX: Promise<KTX2Loader> | null = null; const basis = () => (KTX ??= (async () => { const k = new KTX2Loader().setWorkerLimit(2).detectSupport(GL!); try { await k.init(); return k } catch (e) { k.dispose(); KTX = null; throw e } })()); const gate: { ok: () => void; p: Promise<void> } = { ok: () => {}, p: Promise.resolve() }; gate.p = new Promise((r) => (gate.ok = r))
let GL: THREE.WebGLRenderer | null = null
let small:ReturnType<typeof previews>|undefined
const pending:(()=>Promise<void>)[]=[],uploads:Generator<void>[]=[]
let running=0,generation=0
export function initTex(r: THREE.WebGLRenderer, alley=false) {
  GL=r
  if(alley)small=previews().catch(previews).catch(()=>new Map())
  void basis().catch(()=>{});gate.ok()
}
export function streamFrame(){
  if(pending.length && running+uploads.length<3){
    running++
    void pending.shift()!().finally(()=>running--)
  }
  if(!uploads.length)return
  try{if(uploads[0].next().done)uploads.shift()}catch(e){console.warn(e);uploads.shift()}
}
async function timed<T>(p:Promise<T>,ms:number){
  let timer:ReturnType<typeof setTimeout>|undefined
  try{
    return await Promise.race([p,new Promise<never>((_,fail)=>{
      timer=setTimeout(()=>fail(Error('texture timeout')),ms)
    })])
  }finally{clearTimeout(timer)}
}
async function full(t:THREE.Texture,url:string){
  const loader=await timed(basis(),15000)
  const r=await fetch(url,{signal:AbortSignal.timeout?.(15000)})
  if(!r.ok)throw Error(url+' '+r.status)
  const bytes=await r.arrayBuffer()
  const x=await timed(new Promise<THREE.CompressedTexture>((resolve,reject)=>loader.parse(bytes,resolve,reject)),15000)
  const m=x.mipmaps as THREE.CompressedTextureMipmap[]
  if(HALF && m.length>1 && m[0].width>=900)m.shift()
  x.image={width:m[0].width,height:m[0].height} as never
  x.minFilter=m.length>1?THREE.LinearMipmapLinearFilter:THREE.LinearFilter
  x.wrapS=x.wrapT=THREE.RepeatWrapping;x.colorSpace=t.colorSpace;x.anisotropy=t.anisotropy;x.name=t.name
  return x
}
async function ktx(t:THREE.Texture,url:string){
  await gate.p
  const blob=await small?.then(images=>images.get(t.name))
  if(blob){
    const src=URL.createObjectURL(blob)
    try{await png(t,src)}catch{
      // 縮圖損壞仍可用原圖進場。
      t.copy(await full(t,url))
      Object.assign(t,{isCompressedTexture:true})
      return
    }finally{URL.revokeObjectURL(src)}
    const epoch=generation
    const upgrade=async()=>{
      const hi=await full(t,url)
      if(epoch===generation)uploads.push(upload(GL!,t,hi))
      else hi.dispose()
    }
    pending.push(()=>upgrade().catch(upgrade).catch(e=>console.warn(url,e)))
    return
  }
  try{t.copy(await full(t,url))}
  catch(e){
    // 舊裝置轉碼失敗，仍可使用開場包裡同名的 WebP。
    const images=await (small??=previews().catch(()=>new Map()))
    const fallback=images.get(t.name)
    if(!fallback)throw e
    const src=URL.createObjectURL(fallback)
    try{await png(t,src)}finally{URL.revokeObjectURL(src)}
    return
  }
  Object.assign(t,{isCompressedTexture:true})
  t.onUpdate=()=>{t.mipmaps=[];t.onUpdate=null}
}
async function png(t: THREE.Texture, url: string) { const i = new Image(); i.src = url; await timed(i.decode(),12000); t.image = i; t.needsUpdate = true }
/** 抓不到的貼圖：載入畫面的「重試載入」會再抓一次 */ export const texFail = new Map<THREE.Texture, () => void>()
const lost = new Map<THREE.Texture, () => Promise<void>>()
const grab = (t: THREE.Texture, url: string, go: () => Promise<void>) => { texFail.delete(t); const p = go().catch(() => new Promise((ok) => setTimeout(ok, 800)).then(go)).catch((e) => { console.warn(url, e); texFail.set(t, () => void grab(t, url, go)) }); texReady.set(t, p); return p }
/** 顯示卡的內容不見了：壓縮貼圖送上去之後記憶體裡沒有留，要重抓 */
export function reTex(){
  generation++;small=undefined;pending.length=0
  for(const g of uploads)g.return(undefined)
  uploads.length=0
  return Promise.all([...lost.values()].map(f=>f()))
}
/** 環境反射重做一張，換掉所有材質手上的舊的 */
export function swapEnv(old: THREE.Texture | null, t: THREE.Texture | null, roots: THREE.Object3D[]) { const f = (m: THREE.Material) => { const q = m as THREE.MeshStandardMaterial; if (old && q.envMap === old) q.envMap = t }; mats.forEach(f); for (const o of roots) o.traverse((c) => { const m = (c as THREE.Mesh).material; if (Array.isArray(m)) m.forEach(f); else if (m) f(m) }) }
export function tex(name: string, srgb = true) {
  const old = cache.get(name); if (old) return old; const raw = name.endsWith('.png'), t: THREE.Texture = new THREE.Texture(), url = './tex/' + name.replace('.webp', '.ktx2'), go = () => (raw ? png(t, url) : ktx(t, url))
  void grab(t,url,go)
  if(!raw)lost.set(t,()=>grab(t,url,async()=>{
    t.dispose()
    Object.assign(t,{isCompressedTexture:false})
    t.source=new THREE.Source()
    await go()
  }))
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = an(name)
  t.name = name; cache.set(name, t); return t
}
interface MO { env?: number; nn?: boolean; t?: string; c?: number; r?: number; m?: number; ns?: number; burn?: number; e?: number; ei?: number; side?: THREE.Side; vc?: boolean }
const DEF: Record<string, MO> = {
  plaster: { t: 'plaster', burn: 0.55 }, walltile: { t: 'walltile', burn: 0.3 }, facade_tile: { t: 'facade_tile', burn: 0 }, floor_tile: { t: 'floor_tile', burn: 0.35 }, terrazzo: { t: 'terrazzo', burn: 0.3 },
  wood_floor: { t: 'wood_floor' }, veneer: { t: 'veneer' }, veneerL: { t: 'veneer', c: 0xd8b48c }, whitewood: { t: 'paint', c: 0xd8d4c8, r: 0.8 }, fabric: { t: 'fabric', c: 0x6c7a80 }, fabricR: { t: 'fabric', c: 0x8c5a48 }, fabricW: { t: 'fabric', c: 0xd9d4c6 }, quilt: { t: 'quilt' },
  concrete: { t: 'concrete', burn: 0.35 }, ceiling: { t: 'plaster', c: 0xe8e6e0, burn: 0.5 }, asphalt: { t: 'asphalt', burn: 0, env: 0.03 }, steel: { t: 'steel', m: 0.55, burn: 0.35 }, cardboard: { t: 'cardboard' }, books: { t: 'books' }, decor: { t: 'decor' }, photo: { t: 'photos', nn: true, r: 0.6 },
  doorp: { t: 'paint', c: 0x6d7a76, m: 0.1, r: 0.95, ns: 0.18, burn: 0.45 }, metal: { t: 'paint', c: 0xa9adb0, m: 0.9, r: 0.62, ns: 0.3, burn: 0.35 }, metalD: { t: 'paint', c: 0x3a3d40, m: 0.75, r: 0.8, ns: 0.3, burn: 0.35 }, black: { t: 'paint', c: 0x141416, r: 0.75 }, white: { t: 'paint', c: 0xe4e4e0, r: 0.55 }, orange: { t: 'paint', c: 0xc8581a, r: 0.7, m: 0.2, burn: 0.4 }, blue: { t: 'paint', c: 0x24507e, r: 0.7, m: 0.2, burn: 0.4 }, red: { t: 'paint', c: 0xa01512, r: 0.45, m: 0.15, burn: 0.3 }, yellow: { t: 'paint', c: 0xd8a21c, r: 0.7, burn: 0.4 }, green: { t: 'paint', c: 0x2f6a45, r: 0.8 }, gasgrey: { t: 'paint', c: 0x8f959b, r: 0.55, m: 0.45, burn: 0.2 },
  ground: { t: 'ground', burn: 0.3, env: 0.05 }, plank: { t: 'plank', burn: 0.7, env: 0.2 }, sign3: { t: 'signs3', nn: true, r: 0.5, e: 0xffffff, ei: 0.75, burn: 0 }, paperL: { c: 0xc98f52, e: 0xff8a30, ei: 1.5, r: 0.9, burn: 0 }, paintE: { c: 0x7fa9bd, r: 0.32, m: 0.25, env: 0.8, burn: 1 }, glassE: { c: 0x07090b, r: 0.08, m: 0.3, env: 1.1, burn: 0.7 }, rockw: { t: 'concrete', c: 0x6f726c, r: 0.9, burn: 0 }, grass: { t: 'fabric', c: 0x2a3b1c, side: THREE.DoubleSide, r: 0.95, burn: 0 },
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
  if (name === 'sign' || name === 'sign2' || name === 'sign3') m.emissiveMap = m.map
  if (name === 'leafc') { m.map = leafTex(); m.alphaTest = 0.38 }
  if (name === 'shop') m.emissiveMap = tex('shop_e.webp')
  if (name === 'facadeW') { m.emissiveMap = tex('facade_e.webp'); m.emissive.set(0xffffff) } const shiny = (d.env ?? 0) > 0.3 && (d.r ?? 1) <= 0.5, ek = d.env ?? (d.m ? 0.5 : 0.12); if (ENV.tex && shiny) { m.envMap = ENV.tex; m.envMapIntensity = ek }
  m.name = name; patch(m, { env: shiny ? 0 : ek, burnable: d.burn ?? 1, heat: d.e ? 0.35 : undefined, ...(name === 'plaster' ? { key: 'dado', headF: '\nuniform vec4 uDado;', mapF: DADO } : {}) }); mats.set(name, m); return m
}
/** 只差顏色、粗糙、金屬、耐燒的材質併成一種，差別放在頂點上：畫的次數少，也不用一直重送參數。
    遊戲中會變色的（塗裝紅、警示燈）和有特別貼圖的不併 */
const FAM: Record<string, { t?: string; side?: THREE.Side }> = { 'paint+': { t: 'paint' }, 'gloss+': {}, 'veneer+': { t: 'veneer' }, 'fabric+': { t: 'fabric' }, 'fabric2+': { t: 'fabric', side: THREE.DoubleSide } }
export const FAMS = Object.keys(FAM)
export function mix(k: string, vm = false): { key: string; c: number[]; p: number[] } | null {
  const d = DEF[k]; if (!d || d.e || d.nn || k === 'paintR' || k === 'leafc') return null
  const r = d.r ?? 1, m = d.m ?? 0, gl = vm ? r <= 0.5 : (d.env ?? 0) > 0.3 && r <= 0.5, env = vm ? (m > 0.4 ? 0.7 : 0.35) : (d.env ?? (d.m ? 0.5 : 0.12))
  const key = d.t === 'paint' ? (gl && !vm ? '' : 'paint+') : !d.t ? (gl ? 'gloss+' : k === 'rubber' || k === 'screen' ? 'paint+' : '') : d.t === 'veneer' ? 'veneer+' : d.t === 'fabric' ? (d.side === THREE.DoubleSide ? 'fabric2+' : 'fabric+') : ''; if (!key) return null
  const c = d.c ?? 0xffffff, q = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 255); return { key, c: [c >> 16, (c >> 8) & 255, c & 255, q(!d.t ? 0 : (d.ns ?? (d.t === 'paint' ? 0.35 : 1)))], p: [q(r), q(m), vm ? 0 : q(d.burn ?? 1), q(env / 2)] }
}
export function blend(key: string, vm = false) {
  const id = key + (vm ? 'v' : ''); let m = mats.get(id); if (m) return m; const f = FAM[key]
  m = new THREE.MeshStandardMaterial({ side: f.side ?? THREE.FrontSide }); if (f.t) { m.map = tex(f.t + '.webp'); m.normalMap = tex(f.t + '_n.webp', false); m.roughnessMap = m.normalMap } else m.envMap = ENV.tex
  m.name = id; patch(m, { mix: true, vm, env: 0, burnable: vm ? 0 : 1, heat: vm ? 0.16 : undefined }); mats.set(id, m); return m
}
const BLANK = new THREE.DataTexture(new Uint8Array(4), 1, 1); BLANK.needsUpdate = true
/** 模擬 → GPU：三張小貼圖 */
export class SimTextures {
  state: THREE.DataTexture; stat: THREE.DataTexture; smoke: THREE.DataTexture; a: Uint8Array; b: Uint8Array; c: Uint8Array
  private ceiling?:Float32Array
  private vis: { s: Float32Array; d: Float32Array; T: Float32Array }
  sim: FireSim
  constructor(sim: FireSim) {
    this.sim = sim; const { nx, nz, n } = sim.L
    const mk = (d: Uint8Array) => { const t = new THREE.DataTexture(d as Uint8Array<ArrayBuffer>, nx, nz, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t }
    this.a = new Uint8Array(n * 4); this.b = new Uint8Array(n * 4); this.c = new Uint8Array(n * 4); this.vis = { s: new Float32Array(n), d: new Float32Array(n), T: new Float32Array(n) }
    this.state = mk(this.a); this.stat = mk(this.b); this.smoke = mk(this.c)
    W.uState.value = this.state; W.uStat.value = this.stat; W.uSmoke.value = this.smoke; W.uInv.value.set(1 / sim.L.def.w, 1 / sim.L.def.d, nx, nz)
    if(sim.L.def.id==='park'||sim.L.def.id==='tunnel'){
      this.ceiling=new Float32Array(n)
      for(let i=0;i<n;i++)this.ceiling[i]=.88+.16*Math.sin((i%nx)*.21)+.1*Math.cos(Math.floor(i/nx)*.31)
    }
    this.statics(); this.update(1)
  }
  statics() {
    const { L } = this.sim, { nx, nz, n } = L, D = new Float32Array(n).fill(9)
    for (let i = 0; i < n; i++) if (L.solid[i] || L.obst[i] > 0.3) D[i] = 0
    // 保留兩趟掃描方向和 Float32 捨入順序，不在每格建立八組鄰居座標。
    const dx = [-1,0,1,0,-1,1,1,-1], dz = [0,-1,0,1,-1,1,-1,1]
    for (let p = 0; p < 2; p++) for (let q = 0; q < n; q++) {
      const i = p ? n - 1 - q : q, x = i % nx, z = (i / nx) | 0
      if (!D[i]) continue
      for (let j = 0; j < 8; j++) {
        const X = x + dx[j], Z = z + dz[j]
        if (X >= 0 && Z >= 0 && X < nx && Z < nz) D[i] = Math.min(D[i], D[Z*nx+X] + (j < 4 ? 1 : 1.41) * 0.25)
      }
    }
    const near = [1,-1,nx,-nx]
    for (let i = 0; i < n; i++) {
      this.b[i * 4] = Math.min(255, D[i] * 255)
      let H = L.ceil[i], out = L.rooms[L.room[i]]?.out
      if (L.solid[i]) {
        H = 0
        for (const offset of near) {
          const j = i + offset
          if (j < 0 || j >= n) continue
          if (!L.solid[j]) H = Math.max(H, L.ceil[j])
          if (L.room[i] < 0 && L.rooms[L.room[j]]?.out) out = true
        }
        if (!H) H = L.def.h
      }
      this.b[i * 4 + 1] = Math.min(255,H*25.5)
      this.b[i * 4 + 3] = out ? 255 : 0
    }
    this.stat.needsUpdate = true
  }
  /** 大地圖：同一塊記憶體橫切成幾段，一格只送一段 */ private cut = 1; private half: { t: THREE.DataTexture; h: THREE.DataTexture; z: number }[] | null = null
  private send(i: number) { const { nx, nz } = this.sim.L, N = this.cut; this.half ??= [this.state, this.smoke].flatMap((t, k) => { const d = k ? this.c : this.a, mk = (z0: number, z1: number) => ({ t, h: new THREE.DataTexture(d.subarray(z0 * nx * 4, z1 * nx * 4) as Uint8Array<ArrayBuffer>, nx, z1 - z0), z: z0 }); return Array.from({ length: N }, (_, j) => mk(((nz * j) / N) | 0, ((nz * (j + 1)) / N) | 0)) }); const q = this.half[i]; GL!.copyTextureToTexture(q.h, q.t, null, new THREE.Vector2(0, q.z)) }
  private turn = 0
  private fireVersion=-1
  private sending=false
  update(k: number) {
    if(k<=0)return
    if(k>=1){this.fire();this.haze(1);this.sending=false;return}
    // 火場沒變就跳過整批切片。煙的內插仍按原本的頻率跑。
    if(GL && this.sim.L.n>6000){
      const N=this.cut=Math.ceil(this.sim.L.n/6500)
      this.turn=(this.turn+1)%(N*2)
      if(this.turn===0){
        this.sending=this.fireVersion!==this.sim.revision
        if(this.sending)this.fire(false)
      }
      if(this.turn===N)this.haze(1-(1-k)**(N*2),false)
      if(this.turn>=N||this.sending)this.send(this.turn)
      return
    }
    this.turn=(this.turn+1)&1
    if(!this.turn)this.haze(1-(1-k)**2)
    else if(this.fireVersion!==this.sim.revision)this.fire()
  }
  private fire(all = true) {
    this.fireVersion=this.sim.revision
    const s = this.sim, { n } = s.L, { a, b } = this; let hole = false
    for (let i = 0; i < n; i++) {
      const o = i * 4; a[o] = s.char[i] * 255; a[o + 1] = s.wet[i] * 255; a[o + 2] = Math.min(255, Math.sqrt(Math.max(0, s.light[i])) * 128)
      a[o + 3] = s.burn[i] > 0.02 ? 80 + s.burn[i] * 175 : Math.min(150, s.heat[i] * 7 * s.char[i] * (1 - s.wet[i])); const hv = s.hole[i] * 255; if (b[o + 2] !== hv) { b[o + 2] = hv; hole = true }
    }
    if (all) this.state.needsUpdate = true; if (hole) this.stat.needsUpdate = true
  }
  /** 牆裡的格子拿旁邊房間的煙來填：對照表算一次就好 */ private nb: Int32Array | null = null
  private haze(k: number, all = true) {
    const s = this.sim, { L } = s, { n, room } = L, { c, vis } = this, nb = (this.nb ??= this.around())
    for (let i = 0; i < n; i++) {
      const o = i * 4; let r = room[i], d = 0, T = 0
      if (r >= 0) { d = s.z[r].dens; T = s.z[r].T } else {
        let cnt = 0; for (let q = 0; q < 8; q++) { const j = nb[i * 8 + q]; if (j < 0) break; const Z = s.z[j]; d += Z.dens; T += Z.T; cnt++ }
        if (cnt) { d /= cnt; T /= cnt }
      }
      vis.s[i] += (s.sC[i] - vis.s[i]) * k; vis.d[i] += (d - vis.d[i]) * k; vis.T[i] += (T - vis.T[i]) * k
      c[o] = Math.min(255, vis.s[i] * 25.5 * (this.ceiling?.[i]??1)); c[o + 1] = Math.min(255, vis.d[i] * 180); c[o + 2] = Math.min(255, vis.T[i] * 0.255); c[o + 3] = Math.min(255, s.cf[i] * 255)
    }
    if (all) this.smoke.needsUpdate = true
  }
  private around() { const { n, nx, room } = this.sim.L, t = new Int32Array(n * 8).fill(-1), D = [1, -1, nx, -nx, nx + 1, -nx - 1, nx - 1, 1 - nx]; for (let i = 0; i < n; i++) { if (room[i] >= 0) continue; let c = 0; for (const q of D) { const j = i + q; if (j >= 0 && j < n && room[j] >= 0) t[i * 8 + c++] = room[j] } } return t }
  /** 戶外場景用不到這三張：換成空白，不然釋放後又被重新傳上顯示卡，每換一次場景就多三張 */
  dispose() { this.half?.forEach(q=>q.h.dispose()); this.half=null; for (const [k, t] of [['uState', this.state], ['uStat', this.stat], ['uSmoke', this.smoke]] as const) { if (W[k].value === t) W[k].value = BLANK; t.dispose() } }
}
