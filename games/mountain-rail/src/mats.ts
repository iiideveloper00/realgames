/** 共用材質：高度霧（含日光散射）、濕潤、貼圖載入 */
import * as THREE from 'three'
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
export const G = {
  uTime: { value: 0 }, uWet: { value: 0 }, uFogSun: { value: new THREE.Color(1, .9, .7) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uFogH: { value: new THREE.Vector4(0, 0, 60, 0) },
  uWind: { value: 1 }, uFocus: { value: new THREE.Vector3() }, uCam: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uSunMul: { value: 1 }, uLiv: { value: new THREE.Color(.022, .085, .058) },
  /** 修車廠選到的零件發亮：一段線段（兩端）加半徑；uGlA＝亮度 */
  uGl0: { value: new THREE.Vector4(0, 0, 0, 1) }, uGl1: { value: new THREE.Vector3() }, uGlA: { value: 0 },
  /** 景色：雪、櫻花、紅葉的濃度 */ uSe: { value: new THREE.Vector4(0, 0, 0, 0) },
  /** 夜裡月光勾出車身輪廓；黑＝沒有 */
  uRim: { value: new THREE.Color(0, 0, 0) },
}
type Hook = (s: THREE.WebGLProgramParametersWithUniforms) => void
export function fx<T extends THREE.Material>(m: T, key = '', hook?: Hook): T {
  m.onBeforeCompile = s => { Object.assign(s.uniforms, G); hook?.(s) }
  m.customProgramCacheKey = () => 'mr' + key
  return m
}
/** 還在下載的東西 */
const pend = new Set<Promise<unknown>>()
export const loading = <T,>(p: Promise<T>) => { pend.add(p); void p.finally(() => pend.delete(p)); return p }
export const settled = async () => { while (pend.size) await Promise.allSettled([...pend]) }
/** 剛下載好、還沒送進顯示卡的貼圖；每幀送一張，免得第一次出現時卡一下 */
export const fresh: THREE.Texture[] = []
const cache = new Map<string, THREE.Texture>()
let aniso = 4; export const setAniso = (n: number) => { aniso = n }
/** 圖片在背景解碼，畫面不會停 */
async function grab(t: THREE.Texture, url: string) {
  try { t.image = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }) } catch { const im = new Image(); im.src = url; await im.decode(); t.flipY = true; t.image = im }
  t.needsUpdate = true; fresh.push(t)
}
export function tex(name: string, srgb = !name.endsWith('_n')) {
  let t = cache.get(name); if (t) return t
  t = new THREE.Texture(); t.flipY = false; void loading(grab(t, `tex/${name}.webp`)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace
  cache.set(name, t); return t
}
export type StdOpt = { map?: string, n?: number, rough?: number, metal?: number, color?: THREE.ColorRepresentation, vc?: boolean, side?: THREE.Side, wet?: number, key?: string, dirt?: number, emissive?: THREE.ColorRepresentation, ei?: number, env?: number, rust?: number, mr?: boolean, cab?: { value: THREE.Vector4 }, /** 會不會積雪 */ snow?: number }
/** 標準材質；map 會自動帶 _n；dirt＝用 metal 貼圖做髒污、刮痕、鐵鏽 */
export function std(o: StdOpt) {
  const m = new THREE.MeshStandardMaterial({ color: o.color ?? 0xffffff, roughness: o.rough ?? .8, metalness: o.metal ?? 0, vertexColors: o.vc ?? false, side: o.side ?? THREE.FrontSide })
  if (o.map) { m.map = tex(o.map); m.normalMap = tex(o.map + '_n'); m.normalScale.setScalar(o.n ?? 1) }
  if (o.emissive !== undefined) { m.emissive.set(o.emissive); m.emissiveIntensity = o.ei ?? 1 }
  if (o.env !== undefined) m.envMapIntensity = o.env
  const dirt = { value: o.dirt ?? 0 }; m.userData.dirt = dirt; const hasD = o.dirt !== undefined
  if (hasD && !o.map) { m.normalMap = tex('metal_n'); m.normalScale.setScalar(o.n ?? .35) }
  return fx(m, `s${o.wet ?? 1}${hasD ? 'd' + (o.rust ?? 1) : ''}${o.mr ? 'mr' : ''}${o.cab ? 'c' : ''}${o.snow ?? ''}`, s => {
    if (o.mr) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 mr; varying vec2 vMr;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMr=mr;')
    if (o.cab) { /* 車廂裡的燈：模型座標落在車廂內側的面才照亮。uCab＝中心 z、半長、燈的高度、亮度 */
      s.uniforms.uCab = o.cab; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc=position;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc; uniform vec4 uCab;' + (hasD || o.mr ? '' : ' uniform vec3 uRim;')).replace('#include <aomap_fragment>', '#include <aomap_fragment>\n{ float k = 1.+uRim.b*1.1; reflectedLight.indirectSpecular *= k; reflectedLight.indirectDiffuse *= k; } /* 夜裡只把火車的反光提亮，地面和草照舊 */').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (uCab.w > .001) { vec3 q = vLoc; q.z -= uCab.x; if (abs(q.x) < .966 && abs(q.z) < uCab.y && q.y > .83 && q.y < 2.55+.3*(1.-q.x*q.x*1.085)) { q.z -= 2.*clamp(floor(q.z*.5+.5),-1.,1.)*step(1.,uCab.y); q.y -= uCab.z; totalEmissiveRadiance += diffuseColor.rgb*vec3(1.,.68,.38)*uCab.w*(.16+.62/(.3+dot(q,q))); } }')
    }
    s.uniforms.uDirt = dirt; if (hasD) s.uniforms.uDirtMap = { value: tex('metal', false) }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${o.mr ? 'varying vec2 vMr; uniform vec3 uLiv;' : ''}uniform vec4 uSe; uniform float uWet;uniform float uDirt;uniform sampler2D uDirtMap;${hasD || o.mr ? 'uniform vec4 uGl0; uniform vec3 uGl1,uRim; uniform float uGlA;' : ''}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = ${o.mr ? 'vMr.y' : 'roughness'};
      ${o.map ? 'roughnessFactor *= clamp(1.25-.5*dot(diffuseColor.rgb,vec3(.6)),.6,1.2);' : ''}
      ${o.mr ? 'diffuseColor.rgb = mix(diffuseColor.rgb, uLiv, 1.-smoothstep(.008,.03,distance(vColor.rgb,vec3(.022,.085,.058))));' : ''}
      ${hasD ? `vec3 dm = texture2D(uDirtMap, vNormalMapUv).rgb; vec3 dm2 = texture2D(uDirtMap, vNormalMapUv*.31+.2).rgb;
      roughnessFactor = clamp(roughnessFactor + (dm.g-.5)*.22 + (dm2.r-.4)*.35*uDirt, .06, 1.);
      float rust = smoothstep(.78-.34*uDirt, 1.02-.3*uDirt, dm.b*.75+dm2.b*.35)*smoothstep(.12,.5,uDirt)*${(o.rust ?? 1).toFixed(2)};
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.09,.075,.06),vec3(.2,.15,.1),dm.r), clamp(uDirt*(dm2.r*1.3-.25),0.,.75));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16,.062,.022)*(.6+dm.r*.8), rust); roughnessFactor = mix(roughnessFactor,.92,rust);` : ''}
      roughnessFactor = mix(roughnessFactor, roughnessFactor*.42, uWet*${(o.wet ?? 1).toFixed(2)}); diffuseColor.rgb *= 1.-.32*uWet*${(o.wet ?? 1).toFixed(2)};${o.snow === 0 ? '' : ` float snw = 0.; if (uSe.x > .001) { snw = uSe.x*smoothstep(.45,.8,dot(normalize(vNormal),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)))${o.cab ? '*smoothstep(2.5,2.72,vLoc.y)' : ''}*${(o.snow ?? .94).toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.74,.79,.86),snw); roughnessFactor = mix(roughnessFactor,.72,snw); }`}`)
      .replace('#include <metalnessmap_fragment>', `${hasD || o.mr ? 'if (uGlA > .001 || uRim.b > .001) { vec3 ml = normalize((viewMatrix*vec4(uSunDir,0.)).xyz); float fr = 1.-abs(dot(normalize(vViewPosition),normalize(vNormal))); float cv = length(fwidth(normalize(vNormal)))/max(length(fwidth(vViewPosition)),1e-4); /* 彎的邊緣才亮；車頂、月台這種平面不亮，免得像積雪 */ totalEmissiveRadiance += uRim*pow(fr,3.)*(.06+.94*smoothstep(.5,1.6,cv))*smoothstep(-.35,.65,dot(normalize(vNormal),ml))*smoothstep(.5,-.6,dot(normalize(vViewPosition),ml)); vec3 gp = cameraPosition + (vec4(vFogMv,0.)*viewMatrix).xyz - uGl0.xyz, ga = uGl1 - uGl0.xyz; totalEmissiveRadiance += vec3(1.,.74,.36)*uGlA*(1.-smoothstep(.7,1.,length(gp-ga*clamp(dot(gp,ga)/max(dot(ga,ga),1e-4),0.,1.))/uGl0.w))*pow(fr,3.4); }' : ''} float metalnessFactor = ${o.mr ? 'min(vMr.x,1.)*step(vMr.x,1.5)' : 'metalness'}; ${o.mr ? 'totalEmissiveRadiance += vColor.rgb*step(1.5,vMr.x)*(vMr.x-1.);' : ''}${hasD ? 'metalnessFactor *= 1.-rust;' : ''}${o.snow === 0 ? '' : ' metalnessFactor *= 1.-snw;'}`)
  })
}
