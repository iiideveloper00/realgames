/** 共用材質：高度霧（含日光散射）、濕潤、貼圖載入 */
import * as THREE from 'three'
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js'
import { ktx, detail } from './jobs.ts'
const C = THREE.ShaderChunk as Record<string, string>
C.fog_pars_vertex = `#ifdef USE_FOG
varying vec3 vFogMv;
#endif`
C.fog_vertex = `#ifdef USE_FOG
vFogMv = mvPosition.xyz;
#endif`
C.fog_pars_fragment = `#ifdef USE_FOG
uniform vec3 fogColor; uniform float fogDensity; uniform vec3 uFogSun; uniform vec3 uSunDir; uniform vec4 uFogH; varying vec3 vFogMv;
vec3 applyFog(vec3 c){
  vec3 d = (vec4(vFogMv,0.)*viewMatrix).xyz; float L = length(d); vec3 n = d/max(L,.001);
  float k = clamp(d.y/uFogH.z,-6.,6.); float a = abs(k)<.01 ? 1. : (1.-exp(-k))/k;
  float od = L*(fogDensity*min(exp(-(cameraPosition.y-uFogH.y)/uFogH.z),4.)*a + uFogH.x) + L*L*uFogH.w;
  float s = max(dot(n,uSunDir),0.); vec3 fc = mix(fogColor,uFogSun,clamp(pow(s,5.)*.75,0.,1.));
  return mix(fc,c,exp(-od));
}
#endif`
C.fog_fragment = ''
C.tonemapping_fragment = `#ifdef USE_FOG
gl_FragColor.rgb = applyFog(gl_FragColor.rgb);
#endif
` + C.tonemapping_fragment
/* 陰影強度 0＝整段跳過。改畫質只動這個數字，著色器不用重編，畫面就不會停住 */
C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replaceAll('float shadow = 1.0;', 'if ( shadowIntensity <= 0. ) return 1.; float shadow = 1.0;')
/* 陰影取樣：three 每點算 5 次三角函數；轉盤的位置先算好，每點只轉一次，畫面一模一樣 */
{ const V = [0, 1, 2, 3, 4].map(i => { const r = Math.sqrt((i + .5) / 5), a = i * 2.399963229728653; return `rot * vec2( ${(Math.cos(a) * r).toFixed(6)}, ${(Math.sin(a) * r).toFixed(6)} )` }); let s = C.shadowmap_pars_fragment.replaceAll(/(float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;)/g, '$1 mat2 rot; { float sp = sin( phi ), cp = cos( phi ); rot = mat2( cp, sp, - sp, cp ); }'); V.forEach((v, i) => { s = s.replaceAll(`vogelDiskSample( ${i}, 5, phi )`, v) }); C.shadowmap_pars_fragment = s }
/* 沒開的車頭燈、背光面、整片陰影裡：光是 0，就不要再算反光；背光面也不用查陰影 */
C.lights_fragment_begin = C.lights_fragment_begin.replaceAll('( directLight.visible && receiveShadow )', '( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0. )').replaceAll('RE_Direct( directLight, geometryPosition,', 'if ( directLight.color.r + directLight.color.g + directLight.color.b > 0. && dot( geometryNormal, directLight.direction ) > 0. ) RE_Direct( directLight, geometryPosition,')
/** 雜訊的格點亂數。原本每點要算四次三角函數，現在用顯示晶片的內插讀一次；樣子相同 */
const vnTex = (() => { const d = new Uint8Array(65536); let s = 20261226; for (let i = 0; i < 65536; i++) { s = Math.imul(s ^ s >>> 15, 1 | s); s = s + Math.imul(s ^ s >>> 7, 61 | s) ^ s; d[i] = (s ^ s >>> 14) >>> 24; s = s + 0x6D2B79F5 | 0 } const t = new THREE.DataTexture(d, 256, 256, THREE.RedFormat, THREE.UnsignedByteType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t })()
export const VN = 'uniform sampler2D tVn; float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return textureLod(tVn,(i+f+.5)/256.,0.).r; }'
/** 葉子用的簡化打光：只算漫射，加一點點固定的天光反射。葉面粗糙，看不出差別，每點省掉一整套反光計算 */
export const SOFT = `#include <lights_physical_pars_fragment>
#undef RE_Direct
#undef RE_IndirectDiffuse
#undef RE_IndirectSpecular
void softDirect(const in IncidentLight l, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 cn, const in PhysicalMaterial m, inout ReflectedLight r){ r.directDiffuse += saturate(dot(n,l.direction))*l.color*(RECIPROCAL_PI*m.diffuseColor+.006); }
void softIndirect(const in vec3 irr, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 cn, const in PhysicalMaterial m, inout ReflectedLight r){ r.indirectDiffuse += irr*RECIPROCAL_PI*(m.diffuseColor*.95+.04); }
#define RE_Direct softDirect
#define RE_IndirectDiffuse softIndirect`
export const G = {
  tVn: { value: vnTex },
  uWindows: { value: new THREE.Vector4(0,0,0,0) },
  uTime: { value: 0 }, uWet: { value: 0 }, uFogSun: { value: new THREE.Color(1, .9, .7) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uFogH: { value: new THREE.Vector4(0, 0, 60, 0) },
  uWind: { value: 1 }, uFocus: { value: new THREE.Vector3() }, uCam: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uSunMul: { value: 1 }, uLiv: { value: new THREE.Color(.022, .085, .058) },
  /** 修車廠選到的零件發亮：一段線段（兩端）加半徑；uGlA＝亮度 */
  uGl0: { value: new THREE.Vector4(0, 0, 0, 1) }, uGl1: { value: new THREE.Vector3() }, uGlA: { value: 0 },
  /** 景色：雪、櫻花、紅葉的濃度 */ uSe: { value: new THREE.Vector4(0, 0, 0, 0) },
  /** 夜裡月光勾出車身輪廓；黑＝沒有 */
  uRim: { value: new THREE.Color(0, 0, 0) },
  /** 天黑的程度：站燈、門燈、燈籠、窗戶一起亮 */ uNi: { value: 0 },
  /** 全部的地面、木石、金屬貼圖疊成兩張陣列：顏色、法線（最後一層是髒污） */ tCol: { value: null as THREE.CompressedArrayTexture | null }, tNrm: { value: null as THREE.CompressedArrayTexture | null },
}
type Hook = (s: THREE.WebGLProgramParametersWithUniforms) => void
export function fx<T extends THREE.Material>(m: T, key = '', hook?: Hook): T {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, G); hook?.(s)
    // 夜車窗光只落在原有地形、近樹草和道床。共用暖機程式，無額外光源或透明層。
    if (key.startsWith('terrain') || key.startsWith('vegnear') || key === 'arch') {
      s.fragmentShader = 'uniform vec4 uWindows;\n' + s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        #ifdef USE_FOG
        if(uWindows.w>0.) {
          vec3 d=uWindows.xyz-cameraPosition-(vec4(vFogMv,0.)*viewMatrix).xyz;
          float d2=dot(d,d);
          if(d2<196.) {
            float f=1.-d2/196.;
            float face=max(0.,dot(normal,mat3(viewMatrix)*d)*inversesqrt(max(.1,d2)));
            reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.54,.21)*(.23+.77*face)*f*f*18./(9.+d2);
          }
        }
        #endif
      `)
    }
  }
  m.customProgramCacheKey = () => 'mr' + key
  return m
}
/** 還在下載的東西 */
const pend = new Set<Promise<unknown>>()
export const loading = <T,>(p: Promise<T>) => { pend.add(p); void p.then(() => pend.delete(p), () => pend.delete(p)); return p }
export const settled = async () => { while (pend.size) await Promise.allSettled([...pend]) }
/** 剛下載好、還沒送進顯示卡的貼圖；每幀送一張，免得第一次出現時卡一下 */
export const fresh: THREE.Texture[] = []
/** 陣列貼圖：第一層先送，其餘一層一層補 */
export const layers: THREE.CompressedArrayTexture[] = []
const cache = new Map<string, THREE.Texture>()
let aniso = 4; export const setAniso = (n: number) => { aniso = n }
/** 圖片在背景解碼，畫面不會停 */
async function grab(t: THREE.Texture, url: string) {
  try { t.image = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }) } catch { const im = new Image(); im.src = url; await im.decode(); t.flipY = true; t.image = im }
  t.needsUpdate = true; fresh.push(t)
}
export function tex(name: string, srgb = !name.endsWith('_n')) {
  let t = cache.get(name); if (t) return t
  t = new THREE.Texture(); t.flipY = false; void loading(grab(t, `tex/${name}.webp`).catch(e=>console.warn(name,e))); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace
  cache.set(name, t); return t
}
/** 顏色層、法線層的順序要和 jobs.ts 的下載清單一樣 */
export const LAYER: Record<string, number> = { forest: 0, grass: 1, alpine: 2, rock: 3, ballast: 4, wood: 5, stone: 6, roof: 7, bark: 8 }, METAL_N = 9, METAL = 10
/** 樹葉圖集：先給一個空殼，內容解好再換上去 */
export const leaves = { value: new THREE.CompressedTexture([], 4, 4) as THREE.CompressedTexture }
/** 壓縮貼圖：下載早就開始了，這裡解成這支手機吃的格式（在背景執行緒），一層一層疊進陣列 */
export function openTex(gl: THREE.WebGLRenderer) {
  const L = new KTX2Loader().setTranscoderPath('basis/').setWorkerLimit(2).detectSupport(gl)
  if(L.workerConfig.etc2Supported)L.workerConfig.astcSupported=false
  const init=L.init().catch(()=>{L.transcoderPending=null;return L.init()})
  const read=async (b:Promise<ArrayBuffer>)=>{
    const [q]=await Promise.all([b,init])
    return new Promise<THREE.CompressedTexture>((ok,no)=>{
      const timer=setTimeout(no,30000,new Error('解碼太久'))
      L.parse(q,t=>{clearTimeout(timer);ok(t)},e=>{clearTimeout(timer);no(e)})
    })
  }
  const wrap = (t: THREE.Texture, srgb: boolean) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = false; t.anisotropy = aniso; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace }
  const stack = (B: Promise<ArrayBuffer>[], u: typeof G.tCol, srgb: boolean, full=false) => { let t: THREE.CompressedArrayTexture | null = null; const n = B.length, hit: number[] = []; return Promise.all(B.map(async (b, k) => { try {
    const q = await read(b), M = q.mipmaps as { data: Uint8Array, width: number, height: number }[]; if (!t) { t = new THREE.CompressedArrayTexture(M.map(m => ({ data: new Uint8Array(m.data.length * n), width: m.width, height: m.height })) as never, M[0].width, M[0].height, n, q.format as THREE.CompressedPixelFormat, q.type); wrap(t, srgb) }
    (t.mipmaps as unknown as { data: Uint8Array }[]).forEach((m, i) => m.data.set(M[i].data, k * M[i].data.length)); hit.push(k) } catch (e) { console.warn('貼圖沒載到', k, e) } })).then(() => { if (!t || full && hit.length<n) return; const a = t as THREE.CompressedArrayTexture; /* 少一層就拿最近的那層頂替，不要整組都沒有 */ for (let k = 0; k < n; k++) if (!hit.includes(k)) { const j = hit.reduce((p, q) => Math.abs(q - k) < Math.abs(p - k) ? q : p); for (const m of a.mipmaps as unknown as { data: Uint8Array }[]) { const l = m.data.length / n; m.data.copyWithin(k * l, j * l, (j + 1) * l) } } if(full)return a
    if (a.format as unknown as number !== THREE.RGBAFormat) { a.addLayerUpdate(0); layers.push(a) }
    a.needsUpdate = true; u.value = a; fresh.push(a)
  }) }
  function foliage(q:THREE.CompressedTexture) {
    const t=leaves.value
    t.mipmaps=q.mipmaps;t.image=q.image;t.format=q.format;t.type=q.type
    wrap(t,true);t.needsUpdate=true
  }
  void loading(stack(ktx.col,G.tCol,true))
  void loading(stack(ktx.nrm,G.tNrm,false))
  void loading(read(ktx.leaves).then(q=>{foliage(q);fresh.push(leaves.value)},()=>{
    // 葉片圖集缺失仍能開車。
    const t=leaves.value
    t.mipmaps=[{data:new Uint8Array([90,124,52,255]),width:1,height:1}] as never
    t.format=THREE.RGBAFormat as never;t.minFilter=THREE.LinearFilter;t.needsUpdate=true
  }))
  // 只有列車開動後才呼叫。新陣列完整上傳前保留原材質和小圖。
  return async (bake:()=>void)=>{
    const frame=()=>new Promise(r=>requestAnimationFrame(r))
    try {
      // 不支援壓縮陣列的手機保留小圖，避免一次展開、上傳整套 RGBA。
      if([G.tCol,G.tNrm].some(u=>Number(u.value?.format)===THREE.RGBAFormat))return
      const high=detail()
      if(!high)return
      for(const [data,u,srgb] of [[high.col,G.tCol,true],[high.nrm,G.tNrm,false]] as const){
        const next=await stack(data,u,srgb,true)
        if(!next)continue
        const compressed=Number(next.format)!==THREE.RGBAFormat
        for(let i=0;i<=(compressed?data.length:0);i++){
          await frame()
          if(compressed)next.addLayerUpdate(i%data.length) // WebView 最後再補第 0 層
          next.needsUpdate=true;gl.initTexture(next)
        }
        const old=u.value;u.value=next;old?.dispose()
      }
      const leaf=await read(high.leaves)
      await frame();leaves.value.dispose();foliage(leaf);gl.initTexture(leaves.value)
      await frame();bake()
    } finally { L.dispose() }
  }
}
export type StdOpt = { /** 和另一份材質共用同一個髒污值 */ ud?: { value: number }, map?: string, n?: number, rough?: number, metal?: number, color?: THREE.ColorRepresentation, vc?: boolean, side?: THREE.Side, wet?: number, dirt?: number, emissive?: THREE.ColorRepresentation, ei?: number, env?: number, rust?: number, cab?: { value: THREE.Vector4 }, /** 會不會積雪 */ snow?: number, /** 一個材質畫完所有材料：每個頂點自己帶貼圖層號、粗糙、金屬、髒污（kit.ts 寫進去） */ arch?: Record<string, Lay> }
/** 一種材料：[顏色層（−1＝純色）, 法線層, 法線強度, 粗糙, 金屬（>1＝發光代號）, 髒污（<0＝跟著車走）, 生鏽, 積雪, 底色] */
export type Lay = [number, number, number, number, number, number, number, number, number?]
const GL = `precision highp sampler2DArray; uniform sampler2DArray tCol,tNrm; varying vec2 vUv;
mat3 tbnOf(vec3 e,vec3 N,vec2 uv){ vec3 a=dFdx(e),b=dFdy(e); vec2 s=dFdx(uv),t=dFdy(uv); vec3 p=cross(b,N),q=cross(N,a),T=p*s.x+q*t.x,B=p*s.y+q*t.y; float d=max(dot(T,T),dot(B,B)),k=d==0.?0.:inversesqrt(d); return mat3(T*k,B*k,N); }`
const f1 = (x: number) => { const s = String(x); return s.includes('.') ? s : s + '.' }
/** 標準材質；map 會自動帶法線；dirt＝用 metal 貼圖做髒污、刮痕、鐵鏽。貼圖都從陣列取，整個場景共用兩張 */
export function std(o: StdOpt) {
  const A = !!o.arch, m = new THREE.MeshStandardMaterial({ color: o.color ?? 0xffffff, roughness: o.rough ?? .8, metalness: o.metal ?? 0, vertexColors: A || (o.vc ?? false), side: o.side ?? THREE.FrontSide })
  if (o.emissive !== undefined) { m.emissive.set(o.emissive); m.emissiveIntensity = o.ei ?? 1 }
  if (o.env !== undefined) m.envMapIntensity = o.env
  const dirt = o.ud ?? { value: o.dirt ?? 0 }; m.userData.dirt = dirt; m.userData.lay = o.arch; const D = A || o.dirt !== undefined, col = o.map ? LAYER[o.map] : -1, nl = o.map ? col : D ? METAL_N : -1, ns = o.n ?? (o.map ? 1 : .35), wet = 'uMa.w', sn = o.snow ?? .94
  /* 層號、強度這些數字用參數傳，不寫死在著色器裡：長相類似的材質共用同一份，不必開到一半才各編一份 */ const uMa = { value: new THREE.Vector4(col, nl, ns, o.wet ?? 1) }, uMb = { value: new THREE.Vector2(o.rust ?? 1, sn) }
  return fx(m, A ? 'arch' + (o.cab ? 'c' : '') : `s${D ? 'd' : ''}${o.cab ? 'c' : ''}${sn ? '' : 'w'}${col < 0 ? '' : 'm'}${nl < 0 ? '' : 'n'}`, s => {
    s.uniforms.uMa = uMa; s.uniforms.uMb = uMb
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec2 vUv; ${A ? 'attribute vec4 aA,aB; uniform float uDirt,uNi; flat varying vec4 vA,vB,vE;' : ''}${o.cab ? 'varying vec3 vLoc;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvUv=uv; ${o.cab ? 'vLoc=position;' : ''}${A ? `
      { vA=vec4(floor(aA.x*255.+.5)-1.,floor(aA.y*255.+.5),aA.z*2.,aA.w); float m=floor(aB.y*255.+.5), r=aB.w; vB=vec4(aB.x,m<101.?m*.01:0.,aB.z>.998?uDirt:aB.z,r);
        vE=vec4(m<101.?vec3(0.):m<200.?color*(m-100.)*.1:m<201.?vec3(1.,.462,.117)*uNi*2.1:m<202.?vec3(1.,.042,.007)*(.15+uNi*1.7):vec3(1.,.584,.216)*(1.2+uNi*4.),0.); }` : ''}`)
    s.uniforms.uDirt = dirt
    if (o.cab) { /* 車廂裡的燈：模型座標落在車廂內側的面才照亮。uCab＝中心 z、半長、燈的高度、亮度 */
      s.uniforms.uCab = o.cab
      s.fragmentShader = s.fragmentShader.replace('#include <aomap_fragment>', '#include <aomap_fragment>\n{ float k = 1.+uRim.b*1.1; reflectedLight.indirectSpecular *= k; reflectedLight.indirectDiffuse *= k; } /* 夜裡只把火車的反光提亮，地面和草照舊 */').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (uCab.w > .001) { vec3 q = vLoc; q.z -= uCab.x; if (abs(q.x) < .966 && abs(q.z) < uCab.y && q.y > .83 && q.y < 2.55+.3*(1.-q.x*q.x*1.085)) { q.z -= 2.*clamp(floor(q.z*.5+.5),-1.,1.)*step(1.,uCab.y); q.y -= uCab.z; totalEmissiveRadiance += diffuseColor.rgb*vec3(1.,.68,.38)*uCab.w*(.16+.62/(.3+dot(q,q))); } }')
    }
    const DT = A ? 'vB.z' : 'uDirt', RU = A ? 'vB.w' : 'uMb.x', CO = A ? 'vA.x' : 'uMa.x', SN = A ? 'vA.w' : 'uMb.y'
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${GL}\n${A ? 'flat varying vec4 vA,vB,vE;' : ''}${o.cab ? 'varying vec3 vLoc; uniform vec4 uCab; uniform vec3 uLiv;' : ''} uniform vec4 uSe,uMa; uniform vec2 uMb; uniform float uWet,uDirt; uniform vec4 uGl0; uniform vec3 uGl1,uRim; uniform float uGlA;`)
      .replace('#include <map_fragment>', A ? 'diffuseColor.rgb *= mix(vec3(1.),texture(tCol,vec3(vUv,max(vA.x,0.))).rgb,step(-.5,vA.x));' : col >= 0 ? `diffuseColor.rgb *= texture(tCol,vec3(vUv,${CO})).rgb;` : '')
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = ${A ? 'vB.x' : 'roughness'}, rust = 0.;
      ${o.cab ? 'if (vA.x > 4.5) { roughnessFactor = .3+uDirt*.6; diffuseColor.rgb *= 1.12-.5*uDirt; }' : ''}
      ${A ? 'if (vA.x > -.5)' : col >= 0 ? '' : 'if (false)'} roughnessFactor *= clamp(1.25-.5*dot(diffuseColor.rgb,vec3(.6)),.6,1.2);
      ${o.cab ? 'diffuseColor.rgb = mix(diffuseColor.rgb, uLiv, 1.-smoothstep(.008,.03,distance(vColor.rgb,vec3(.022,.085,.058))));' : ''}
      ${D ? `${A ? 'if (vB.z > .003)' : ''} { float dd = ${DT}; vec3 dm = texture(tNrm,vec3(vUv,${f1(METAL)})).rgb, dm2 = texture(tNrm,vec3(vUv*.31+.2,${f1(METAL)})).rgb;
      roughnessFactor = clamp(roughnessFactor + (dm.g-.5)*.22 + (dm2.r-.4)*.35*dd, .06, 1.);
      rust = smoothstep(.78-.34*dd, 1.02-.3*dd, dm.b*.75+dm2.b*.35)*smoothstep(.12,.5,dd)*${RU};
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.09,.075,.06),vec3(.2,.15,.1),dm.r), clamp(dd*(dm2.r*1.3-.25),0.,.75));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16,.062,.022)*(.6+dm.r*.8), rust); roughnessFactor = mix(roughnessFactor,.92,rust); }` : ''}
      roughnessFactor = mix(roughnessFactor, roughnessFactor*.42, uWet*${wet}); diffuseColor.rgb *= 1.-.32*uWet*${wet}; float snw = 0.;${!A && sn === 0 ? '' : ` if (uSe.x > .001) { snw = uSe.x*smoothstep(.45,.8,dot(normalize(vNormal),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)))${o.cab ? '*smoothstep(2.5,2.72,vLoc.y)' : ''}*${SN}; diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.74,.79,.86),snw); roughnessFactor = mix(roughnessFactor,.72,snw); }`}`)
      .replace('#include <metalnessmap_fragment>', `${D ? `if ((uGlA > .001 || uRim.b > .001)${A ? ' && vB.z > .003' : ''}) { vec3 ml = normalize((viewMatrix*vec4(uSunDir,0.)).xyz); float fr = 1.-abs(dot(normalize(vViewPosition),normalize(vNormal))); float cv = length(fwidth(normalize(vNormal)))/max(length(fwidth(vViewPosition)),1e-4); /* 彎的邊緣才亮；車頂、月台這種平面不亮，免得像積雪 */ totalEmissiveRadiance += uRim*pow(fr,3.)*(.06+.94*smoothstep(.5,1.6,cv))*smoothstep(-.35,.65,dot(normalize(vNormal),ml))*smoothstep(.5,-.6,dot(normalize(vViewPosition),ml)); vec3 gp = cameraPosition + (vec4(vFogMv,0.)*viewMatrix).xyz - uGl0.xyz, ga = uGl1 - uGl0.xyz; totalEmissiveRadiance += vec3(1.,.74,.36)*uGlA*(1.-smoothstep(.7,1.,length(gp-ga*clamp(dot(gp,ga)/max(dot(ga,ga),1e-4),0.,1.))/uGl0.w))*pow(fr,3.4); }` : ''} float metalnessFactor = ${A ? 'vB.y' : 'metalness'}*(1.-rust)*(1.-snw);${A ? ' totalEmissiveRadiance += vE.rgb;' : ''}`)
      .replace('#include <normal_fragment_maps>', nl < 0 && !A ? '' : `{ vec3 mn = texture(tNrm,vec3(vUv,${A ? 'vA.y' : 'uMa.y'})).xyz*2.-1.; mn.xy *= ${A ? 'vA.z' : 'uMa.z'}; normal = normalize(tbnOf(-vViewPosition,normal,vUv)*mn); }`)
  })
}
