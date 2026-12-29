import * as THREE from 'three'

/** 全場共用的光照／天候參數：所有材質都接同一份 uniform，霧色與天空地平線才會一致。 */
/** 畫面大小（resize 時更新）。每幀去讀 innerWidth 會逼瀏覽器當場重排版面 */
export const VIEW = { w: innerWidth, h: innerHeight }
export const U = {
  uSite: { value: new THREE.Vector4() }, // x：巢穴 1、融雪林地 2、風積雪 3；yz：鏡頭起始方向
  uTime: { value: 0 }, uScent: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0.4, 0.3, -0.6).normalize() }, uSunCol: { value: new THREE.Color(1, 0.8, 0.6) },
  uZen: { value: new THREE.Color(0.1, 0.2, 0.45) }, uHor: { value: new THREE.Color(0.6, 0.65, 0.8) }, uGlow: { value: new THREE.Color(1, 0.5, 0.25) },
  uFog: { value: new THREE.Vector4(0.004, 0.02, 0, 0) },      // x 距離濃度 y 高度衰減 z 暴雪白牆(0–1) w 地霧高度
  uWind: { value: new THREE.Vector3(1, 0, 0.3) },             // xz 風向×風速(m/s)
  uSnowCol: { value: new THREE.Color(0.85, 0.9, 1) },
  uNoise: { value: null as THREE.Texture | null }, /** 雜訊的斜率（RG＝R 的、BA＝G 的）：一次取樣就有起伏，不必上下左右各取一次 */ uND: { value: null as THREE.Texture | null },
  /** 天空照下來的柔光（九個球諧係數，乘好強度）。取代環境貼圖：同樣的方向感，不用取樣 */ uSH: { value: Array.from({ length: 9 }, () => new THREE.Vector3()) }, uEnvI: { value: 1 },
  uFocus: { value: new THREE.Vector3() }, uFocus2: { value: new THREE.Vector3() },
  /** 有東西從這棵樹旁邊擠過去：xz 位置、z 搖多大（自己會停）、w 影響半徑 */ uShake: { value: new THREE.Vector4(0, 0, 0, 3) }, /** 雪被抖光、露出深綠色的樹（xz、多光） */ uBare: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 3)) },
  uAurora: { value: 0 }, uStars: { value: 0 }, uCloud: { value: 0.4 }, uMoon: { value: 0 },
  /** 春天：x 雪化了多少、y 河開了多少、z 草和花長了多少（都是 0–1） */ uThaw: { value: new THREE.Vector3() }, /** 老鷹的影子：xz 位置、z 面向、w 多深 */ uHawk: { value: new THREE.Vector4() }, /** 河水：x 流過了多遠（公尺）、y 多急（0–1） */ uFlow: { value: new THREE.Vector2() }, /** 沖下來的浪：x 到了哪個 z、y 多高 */ uWave: { value: new THREE.Vector2() },
}

export const GLSL_COMMON = /* glsl */ `
uniform float uTime, uScent; uniform vec3 uSunDir, uSunCol, uZen, uHor, uGlow, uWind, uSnowCol, uFocus, uFocus2; uniform vec4 uSite, uFog, uShake, uHawk; uniform vec2 uFlow, uWave; uniform sampler2D uNoise, uND; uniform vec3 uSH[9], uThaw; uniform float uEnvI;
// 這裡還剩多少雪（0–1）：樹蔭下、窪地化得慢；草和雪地用同一個算法才對得起來
float snowLeft(vec2 W, float shade, float l){ float n = textureLod(uNoise, W * .0137, max(0., l - 6.2)).r * .62 + textureLod(uNoise, W * .083, max(0., l - 3.6)).g * .38; return smoothstep(-.05, .05, n + shade * .30 - uThaw.x * 1.12 + .04); }
vec3 thawed(vec3 c, float k){ float l = dot(c, vec3(.36)); return mix(c, mix(vec3(.026, .058, .038), vec3(.046, .088, .028), uThaw.z) * (.80 + l * 1.05), k); }   // 積雪的枝葉化開後的深綠：原本有雪的地方只比旁邊亮一點，不要一塊一塊的
float ign(vec2 p){ return fract(52.9829189 * fract(dot(floor(p), vec2(.06711056, .00583715)))); }   // 規律的抖動，比亂數細緻
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 hazeCol(vec3 rd){
  vec2 s = normalize(uSunDir.xz + 1e-4), r = normalize(rd.xz + 1e-4);
  float a = clamp(.5 + .5 * dot(s, r), 0., 1.); float g = pow(a, 5.) * .75 + pow(a, 1.6) * .25;
  return mix(uHor, uGlow, g * (1. - uFog.z));
}
vec4 fogAt(vec3 wp, vec3 cam){
  vec3 d = wp - cam; float L = length(d); vec3 rd = d / max(L, .001);
  float h = max(0., (wp.y + cam.y) * .5 - uFog.w); float dens = uFog.x * (.55 + .75 * exp(-h * uFog.y));
  float f = 1. - exp(-pow(L * dens, 1.25)); return vec4(hazeCol(rd), clamp(f, 0., 1.));
}
vec3 applyFog(vec3 c, vec3 wp, vec3 cam){ vec4 f = fogAt(wp, cam); return mix(c, f.rgb, f.a); }
vec3 skyAmb(vec3 n){ return max(vec3(0.), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * (n.x * n.y) + uSH[5] * (n.y * n.z) + uSH[6] * (n.z * n.z) + uSH[7] * (n.x * n.z) + uSH[8] * (n.x * n.x - n.y * n.y)); }
vec3 scentGrade(vec3 c){ return c * (1. - uScent * .07); }   // 聞的時候顏色照舊，只壓暗四周（HUD 的 .sniff）
`

/** 太陽影子：四個硬體柔化取樣排成斜方格，邊緣漸漸收掉。一個像素只算一次，大家共用 gSh */
const SHADE = /* glsl */ `
float sunSh(){
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 c = vDirectionalShadowCoord[0].xyz; vec2 e = abs(c.xy - .5); float m = max(e.x, e.y); if (m > .5 || c.z > 1. || !receiveShadow) return 1.;
    c.z += directionalLightShadows[0].shadowBias; vec2 t = 1. / directionalLightShadows[0].shadowMapSize;
    float s = texture(directionalShadowMap[0], c + vec3(-.35 * t.x, -.95 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(.95 * t.x, -.35 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(.35 * t.x, .95 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(-.95 * t.x, .35 * t.y, 0.));
    return mix(s * .25, 1., smoothstep(.46, .5, m));
  #else
    return 1.;
  #endif
}
float sunSh1(){
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 c = vDirectionalShadowCoord[0].xyz; vec2 e = abs(c.xy - .5); float m = max(e.x, e.y); if (m > .5 || c.z > 1. || !receiveShadow) return 1.;
    c.z += directionalLightShadows[0].shadowBias; vec2 t = .6 / directionalLightShadows[0].shadowMapSize; return mix((texture(directionalShadowMap[0], c + vec3(t, 0.)) + texture(directionalShadowMap[0], c - vec3(t, 0.))) * .5, 1., smoothstep(.46, .5, m));
  #else
    return 1.;
  #endif
}
#define SUN directionalLights[0].color
`
/** 預設打光：太陽（漫射）＋天空柔光。粗糙表面的反光很弱，折算成一點點底色 */
const LIGHT = `vec3 gN = normalize((vec4(normal, 0.) * viewMatrix).xyz); float gSh = sunSh(), gNL = max(dot(gN, uSunDir), 0.); vec3 gDif = diffuseColor.rgb + .018; reflectedLight.directDiffuse = gDif * RECIPROCAL_PI * SUN * (gNL * gSh); reflectedLight.indirectDiffuse = gDif * skyAmb(gN);`

/** 只有影子要用、畫面上不畫的東西都放這裡：畫影子那一刻才打開 */
/** 動態資料只送前 n 個數，不整塊重送 */
export function send(b: THREE.BufferAttribute, n: number) { b.clearUpdateRanges(); b.addUpdateRange(0, n); b.needsUpdate = true }
export function casters(s: THREE.Scene): THREE.Group { return (s.userData.cast ||= (() => { const g = new THREE.Group(); g.visible = false; s.add(g); return g })()) }
export function hookCasters(r: THREE.WebGLRenderer, s: THREE.Scene) { const m = r.shadowMap as unknown as { render: (a: unknown, b: unknown, c: unknown) => void }, f = m.render, g = casters(s); m.render = (a, b, c) => { g.visible = true; f.call(m, a, b, c); g.visible = false } }

type Opt = { key: string; vertHead?: string; vert?: Record<string, string>; fragHead?: string; frag?: Record<string, string>; uniforms?: Record<string, { value: any }>; noFog?: boolean }

/** 在 Lambert 材質上換成自己的打光，掛共用霧（每個頂點算一次）、氣味視覺與自訂片段。vert/frag 的鍵是 chunk 名稱；值取代該 chunk（用 #C 代表原本內容）。 */
export function patch<T extends THREE.Material>(mat: T, o: Opt): T {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, o.uniforms || {})
    let v = sh.vertexShader, f = sh.fragmentShader
    v = v.replace('#include <common>', `#include <common>\n${GLSL_COMMON}\nvarying vec3 vWP; varying vec4 vFog;\n${o.vertHead || ''}`)
    f = f.replace('#include <common>', `#include <common>\n${GLSL_COMMON}\nvarying vec3 vWP; varying vec4 vFog;\n${o.fragHead || ''}`).replace('#include <shadowmap_pars_fragment>', `#include <shadowmap_pars_fragment>\n${SHADE}`)
    const V: Record<string, string> = { ...(o.vert || {}) }, F: Record<string, string> = { lights_lambert_fragment: '', lights_fragment_begin: LIGHT, lights_fragment_maps: '', lights_fragment_end: '', ...(o.frag || {}) }
    const pj = `{ vec4 wp4 = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n wp4 = instanceMatrix * wp4;\n#endif\n vWP = (modelMatrix * wp4).xyz; ${o.noFog ? 'vFog = vec4(0.);' : 'vFog = fogAt(vWP, cameraPosition);'} }`
    V.project_vertex = (V.project_vertex || '#C') + '\n' + pj
    if (!o.noFog) F.tonemapping_fragment = `gl_FragColor.rgb = mix(gl_FragColor.rgb, vFog.rgb, vFog.a);\n` + (F.tonemapping_fragment || '') + `\n#C\ngl_FragColor.rgb = scentGrade(gl_FragColor.rgb);`
    for (const [k, c] of Object.entries(V)) v = v.replace(`#include <${k}>`, c.replace('#C', `#include <${k}>`))
    for (const [k, c] of Object.entries(F)) f = f.replace(`#include <${k}>`, c.replace('#C', `#include <${k}>`))
    sh.vertexShader = v; sh.fragmentShader = f
  }
  mat.customProgramCacheKey = () => o.key
  return mat
}

/** 斜率貼圖的滿格值 */ export const NDK = 24
/** 可平鋪雜訊：R fbm、G 另一組 fbm、B 脊狀、A 白噪 */
export function makeNoise(size = 256): THREE.DataTexture {
  const d = new Uint8Array(size * size * 4), H = [new Float32Array(size * size), new Float32Array(size * size)]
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
    d[k] = (H[0][k >> 2] = Math.min(1, Math.max(0, (a / 0.97 - 0.5) * 1.5 + 0.5))) * 255; d[k + 1] = (H[1][k >> 2] = Math.min(1, Math.max(0, (b / 0.97 - 0.5) * 1.5 + 0.5))) * 255; d[k + 2] = (c / 0.97) * 255; d[k + 3] = rnd() * 255
  }
  const D = new Uint8ClampedArray(size * size * 4), m = size - 1; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const k = (y * size + x) * 4; for (let c = 0; c < 2; c++) { const h = H[c]; D[k + c * 2] = 127.5 + (h[y * size + (x + 1 & m)] - h[y * size + (x - 1 & m)]) * size * .5 / NDK * 127.5; D[k + c * 2 + 1] = 127.5 + (h[(y + 1 & m) * size + x] - h[(y - 1 & m) * size + x]) * size * .5 / NDK * 127.5 } }
  const mk = (q: Uint8Array) => { const t = new THREE.DataTexture(q, size, size, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t }
  U.uND.value = mk(new Uint8Array(D.buffer)); U.uND.value.anisotropy = 1; return mk(d)
}
U.uNoise.value = makeNoise()
