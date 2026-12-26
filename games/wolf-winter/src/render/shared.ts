import * as THREE from 'three'

/** 全場共用的光照／天候參數：所有材質都接同一份 uniform，霧色與天空地平線才會一致。 */
/** 畫面大小（resize 時更新）。每幀去讀 innerWidth 會逼瀏覽器當場重排版面 */
export const VIEW = { w: innerWidth, h: innerHeight }
export const U = {
  uTime: { value: 0 }, uScent: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0.4, 0.3, -0.6).normalize() }, uSunCol: { value: new THREE.Color(1, 0.8, 0.6) },
  uZen: { value: new THREE.Color(0.1, 0.2, 0.45) }, uHor: { value: new THREE.Color(0.6, 0.65, 0.8) }, uGlow: { value: new THREE.Color(1, 0.5, 0.25) },
  uFog: { value: new THREE.Vector4(0.004, 0.02, 0, 0) },      // x 距離濃度 y 高度衰減 z 暴雪白牆(0–1) w 地霧高度
  uWind: { value: new THREE.Vector3(1, 0, 0.3) },             // xz 風向×風速(m/s)
  uSnowCol: { value: new THREE.Color(0.85, 0.9, 1) },
  uNoise: { value: null as THREE.Texture | null },
  uFocus: { value: new THREE.Vector3() }, uFocus2: { value: new THREE.Vector3() },
  /** 有東西從這棵樹旁邊擠過去：xz 位置、z 搖多大（自己會停）、w 影響半徑 */ uShake: { value: new THREE.Vector4(0, 0, 0, 3) }, /** 雪被抖光、露出深綠色的樹（xz、多光） */ uBare: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 3)) },
  uAurora: { value: 0 }, uStars: { value: 0 }, uCloud: { value: 0.4 }, uMoon: { value: 0 },
}

export const GLSL_COMMON = /* glsl */ `
uniform float uTime, uScent; uniform vec3 uSunDir, uSunCol, uZen, uHor, uGlow, uWind, uSnowCol, uFocus, uFocus2; uniform vec4 uFog, uShake; uniform sampler2D uNoise;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(floor(p), vec2(.06711056, .00583715)))); }   // 規律的抖動，比亂數細緻
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 hazeCol(vec3 rd){
  vec2 s = normalize(uSunDir.xz + 1e-4), r = normalize(rd.xz + 1e-4);
  float a = clamp(.5 + .5 * dot(s, r), 0., 1.); float g = pow(a, 5.) * .75 + pow(a, 1.6) * .25;
  return mix(uHor, uGlow, g * (1. - uFog.z));
}
vec3 applyFog(vec3 c, vec3 wp, vec3 cam){
  vec3 d = wp - cam; float L = length(d); vec3 rd = d / max(L, .001);
  float h = max(0., (wp.y + cam.y) * .5 - uFog.w); float dens = uFog.x * (.55 + .75 * exp(-h * uFog.y));
  float f = 1. - exp(-pow(L * dens, 1.25)); 
  return mix(c, hazeCol(rd), clamp(f, 0., 1.));
}
vec3 scentGrade(vec3 c){ return c * (1. - uScent * .07); }   // 聞的時候顏色照舊，只壓暗四周（HUD 的 .sniff）
`

type Opt = { key: string; vertHead?: string; vert?: Record<string, string>; fragHead?: string; frag?: Record<string, string>; uniforms?: Record<string, { value: any }>; noFog?: boolean }

/** 在標準 PBR 材質上掛共用霧、氣味視覺與自訂片段。vert/frag 的鍵是 chunk 名稱；值取代該 chunk（用 #C 代表原本內容）。 */
export function patch<T extends THREE.Material>(mat: T, o: Opt): T {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, o.uniforms || {})
    let v = sh.vertexShader, f = sh.fragmentShader
    v = v.replace('#include <common>', `#include <common>\n${GLSL_COMMON}\nvarying vec3 vWP;\n${o.vertHead || ''}`)
    f = f.replace('#include <common>', `#include <common>\n${GLSL_COMMON}\nvarying vec3 vWP;\n${o.fragHead || ''}`)
    const V: Record<string, string> = { ...(o.vert || {}) }, F: Record<string, string> = { ...(o.frag || {}) }
    const pj = `{ vec4 wp4 = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n wp4 = instanceMatrix * wp4;\n#endif\n vWP = (modelMatrix * wp4).xyz; }`
    V.project_vertex = (V.project_vertex || '#C') + '\n' + pj
    if (!o.noFog) F.tonemapping_fragment = `gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vWP, cameraPosition);\n` + (F.tonemapping_fragment || '') + `\n#C\ngl_FragColor.rgb = scentGrade(gl_FragColor.rgb);`
    for (const [k, c] of Object.entries(V)) v = v.replace(`#include <${k}>`, c.replace('#C', `#include <${k}>`))
    for (const [k, c] of Object.entries(F)) f = f.replace(`#include <${k}>`, c.replace('#C', `#include <${k}>`))
    sh.vertexShader = v; sh.fragmentShader = f
  }
  mat.customProgramCacheKey = () => o.key
  return mat
}

/** 可平鋪雜訊：R fbm、G 另一組 fbm、B 脊狀、A 白噪 */
export function makeNoise(size = 256): THREE.DataTexture {
  const d = new Uint8Array(size * size * 4)
  let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
  const layer = (f: number) => {
    const g = new Float32Array(f * f).map(() => rnd())
    return (x: number, y: number) => {
      const u = x * f, v = y * f, i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b)
      const i0 = i % f, i1 = (i + 1) % f, j0 = (j % f) * f, j1 = ((j + 1) % f) * f
      return (g[j0 + i0] * (1 - a) + g[j0 + i1] * a) * (1 - b) + (g[j1 + i0] * (1 - a) + g[j1 + i1] * a) * b
    }
  }
  const A = [4, 8, 16, 32, 64].map(layer), B = [6, 12, 24, 48, 96].map(layer), C = [5, 10, 20, 40, 80].map(layer)
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, k = (y * size + x) * 4; let a = 0, b = 0, c = 0, w = 0.5
    for (let o = 0; o < 5; o++) { a += A[o](u, v) * w; b += B[o](u, v) * w; c += (1 - Math.abs(2 * C[o](u, v) - 1)) * w; w *= 0.5 }
    d[k] = Math.min(255, Math.max(0, (a / 0.97 - 0.5) * 1.5 + 0.5) * 255); d[k + 1] = Math.min(255, Math.max(0, (b / 0.97 - 0.5) * 1.5 + 0.5) * 255); d[k + 2] = (c / 0.97) * 255; d[k + 3] = rnd() * 255
  }
  const t = new THREE.DataTexture(d, size, size, THREE.RGBAFormat)
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true
  return t
}
U.uNoise.value = makeNoise()
