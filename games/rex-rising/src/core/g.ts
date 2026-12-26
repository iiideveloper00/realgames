import * as THREE from 'three'
/** 全域共用 uniform：所有材質共用同一份參考 */
export const G = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5).normalize() },
  uFogSun: { value: new THREE.Color(1, 0.8, 0.55) },
  uFogCol: { value: new THREE.Color(0.6, 0.7, 0.75) },
  /** 恐龍的逆光輪廓（rgb）與暗部補光（w） */ uRim: { value: new THREE.Vector4(0.2, 0.18, 0.15, 0.05) },
  uFogP: { value: new THREE.Vector4(0.006, 0.05, 0, 0.9) }, // 密度、高度衰減、基準高度、上限
  uWind: { value: new THREE.Vector3(1, 0.3, 0.35) },          // 方向 xz、強度
  uWet: { value: 0 },                                          // 雨天地面與皮膚的濕潤度
  /** 發亮的藏身處：xz、半徑、亮度 */ uGlow: { value: new THREE.Vector4(0, 0, 1.4, 0) },
  uAsh: { value: 0 },                                          // 落在地面上的火山灰 0..1
  /** 地面裂縫裡的岩漿亮度 */ uLava: { value: 0 },
  uRain: { value: 0 },                                         // 雨勢 0..1
  uPush: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, -999, 0, 0.001)) }, // 把植物推開的身體
}
const FOG_FRAG = /* glsl */`
{ vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-4);
  float b = uFogP.y; float h0 = max(cameraPosition.y - uFogP.z, -20.0);
  float dy = fdir.y * fd; float k = abs(dy * b) < 1e-3 ? 1.0 : (1.0 - exp(-dy * b)) / (dy * b);
  float amt = uFogP.w * (1.0 - exp(-uFogP.x * fd * exp(-h0 * b) * k));
  float sg = pow(max(dot(fdir, uSunDir), 0.0), 6.0);
  vec3 fc = mix(uFogCol, uFogSun, sg * 0.85);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(amt, 0.0, 1.0)); }`
export type Hook = { vertPars?: string; vert?: string; vertAfter?: string; fragPars?: string; frag?: [string, string][]; uniforms?: Record<string, { value: unknown }>; key?: string }
/** 幫材質掛上高度霧與自訂片段 */
export function fx<T extends THREE.Material>(m: T, h: Hook = {}): T {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTime: G.uTime, uSunDir: G.uSunDir, uFogSun: G.uFogSun, uFogCol: G.uFogCol, uFogP: G.uFogP, uWind: G.uWind, uPush: G.uPush }, h.uniforms)
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vFogW; uniform float uTime; uniform vec3 uWind; uniform vec4 uPush[4];\n${h.vertPars ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${h.vert ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n${h.vertAfter ?? ''}\n{ vec4 w_ = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n w_ = instanceMatrix * w_;\n#endif\n vFogW = (modelMatrix * w_).xyz; }`)
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vFogW; uniform float uTime; uniform vec3 uSunDir, uFogSun, uFogCol; uniform vec4 uFogP;\n${h.fragPars ?? ''}`)
    f = f.replace('#include <tonemapping_fragment>', FOG_FRAG + '\n#include <tonemapping_fragment>')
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
