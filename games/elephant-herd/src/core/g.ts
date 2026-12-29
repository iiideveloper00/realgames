import * as THREE from 'three'
/** 全域共用 uniform：所有材質共用同一份參考，改一次全部生效 */
export const G = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5).normalize() },
  uSunC: { value: new THREE.Vector3(4, 3, 2) },
  /** 六個方向的環境光（+x -x +y -y +z -z） */ uAmb: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0.4, 0.42, 0.45)) },
  uFogCol: { value: new THREE.Color(0.7, 0.66, 0.58) },
  uFogSun: { value: new THREE.Color(1, 0.78, 0.5) },
  /** 密度、高度衰減、基準高度、上限 */ uFogP: { value: new THREE.Vector4(0.0035, 0.03, 0, 0.95) },
  /** 風：方向 xz、強度 */ uWind: { value: new THREE.Vector3(0.8, 0.6, 0.35) },
  /** 雨天的濕潤度 0..1 */ uWet: { value: 0 },
  /** 季節：0 乾季金黃、1 雨季全綠 */ uGreen: { value: 0 },
  /** 綠色從哪裡長出去：中心 xz、半徑、邊緣寬（半徑 <0 不用） */ uBloom: { value: new THREE.Vector4(0, 0, -1, 12) },
  /** 把草推開的身體：xyz＋半徑 */ uPush: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, -999, 0, 0.001)) },
}
/** 陰影：固定四點配合硬體雙線性，夠軟又沒有雜點 */
{ const C = THREE.ShaderChunk as Record<string, string>, k = 'shadowmap_pars_fragment', s = C[k], a = s.indexOf('float radius = shadowRadius * texelSize.x;'), b = s.indexOf(') * 0.2;', a)
  if (a > 0 && b > a) C[k] = s.slice(0, a) + `vec4 o_ = vec4( 0.38, 0.92, -0.92, 0.38 ) * shadowRadius * texelSize.x;
  shadow = ( texture( shadowMap, vec3( shadowCoord.xy + o_.xy, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy + o_.zw, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy - o_.xy, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy - o_.zw, shadowCoord.z ) ) ) * 0.25;` + s.slice(b + 8); else console.warn('shadow chunk') }
export const AMB6 = /* glsl */`uniform vec3 uAmb[6]; vec3 amb6( vec3 n ) { vec3 q = n * n; return q.x * uAmb[ n.x > 0.0 ? 0 : 1 ] + q.y * uAmb[ n.y > 0.0 ? 2 : 3 ] + q.z * uAmb[ n.z > 0.0 ? 4 : 5 ]; }`
const IBL = /* glsl */`
#if defined( RE_IndirectDiffuse )
{ vec3 wN_ = inverseTransformDirection( geometryNormal, viewMatrix );
  #if defined( RE_IndirectSpecular )
    iblIrradiance += PI * amb6( wN_ ); radiance += amb6( normalize( mix( inverseTransformDirection( reflect( - geometryViewDir, geometryNormal ), viewMatrix ), wN_, 0.35 ) ) );
  #else
    irradiance += PI * amb6( wN_ );
  #endif
}
#endif`
export const FOG_PARS = /* glsl */`uniform vec3 uSunDir, uFogSun, uFogCol; uniform vec4 uFogP;
vec3 fogged( vec3 col, vec3 wp ) { vec3 fv = wp - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-4);
  float b = uFogP.y, h0 = max(cameraPosition.y - uFogP.z, -20.0), dy = fdir.y * fd, k = abs(dy * b) < 1e-3 ? 1.0 : (1.0 - exp(-dy * b)) / (dy * b);
  float amt = uFogP.w * (1.0 - exp(-uFogP.x * fd * exp(-h0 * b) * k)); float sg = max(dot(fdir, uSunDir), 0.0); sg *= sg; sg *= sg * sg;
  return mix(col, mix(uFogCol, uFogSun, sg * 0.85), clamp(amt, 0.0, 1.0)); }`
export type Hook = { vertPars?: string; /** 在 begin_vertex 之後改 transformed；法線在 beginnormal_vertex 之後改 objectNormal */ vert?: string; vertNormal?: string; fragPars?: string; frag?: [string, string][]; uniforms?: Record<string, { value: unknown }>; key?: string }
/** 幫材質掛上高度霧、六向環境光與自訂片段 */
export function fx<T extends THREE.Material>(m: T, h: Hook = {}): T {
  const lit = !!(m as unknown as THREE.MeshStandardMaterial).isMeshStandardMaterial || !!(m as unknown as THREE.MeshLambertMaterial).isMeshLambertMaterial
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, G, h.uniforms)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vFogW; uniform float uTime; uniform vec3 uWind;\n${h.vertPars ?? ''}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${h.vertNormal ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${h.vert ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n{ vec4 w_ = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n w_ = instanceMatrix * w_;\n#endif\n vFogW = (modelMatrix * w_).xyz; }`)
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vFogW; uniform float uTime, uWet;\n${FOG_PARS}\n${lit ? AMB6 : ''}\n${h.fragPars ?? ''}`)
    if (lit) f = f.replace('#include <lights_fragment_maps>', IBL)
    f = f.replace('#include <tonemapping_fragment>', 'gl_FragColor.rgb = fogged(gl_FragColor.rgb, vFogW);\n#include <tonemapping_fragment>')
    for (const [a, b] of h.frag ?? []) { if (!f.includes(a)) console.warn('shader anchor missing', a); f = f.replace(a, b) }
    s.fragmentShader = f
  }
  const key = (h.key ?? '') + '|fx'; m.customProgramCacheKey = () => key
  return m
}
export const clamp = (x: number, a = 0, b = 1) => x < a ? a : x > b ? b : x
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt))
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
export const wrap = (a: number) => { a = (a + Math.PI) % (Math.PI * 2); return (a < 0 ? a + Math.PI * 2 : a) - Math.PI }
export const TAU = Math.PI * 2
/** 可重現亂數 */
export function rng(seed: number) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
