import * as THREE from 'three'
import { U, GLSL_COMMON } from './shared'
import { hyp } from '../core/num'

export type EnvPreset = {
  sun: [number, number]            // 方位角、仰角（度）
  sunCol: number[]; sunI: number; zen: number[]; hor: number[]; glow: number[]; envI: number
  fog: number; fogH: number; storm: number; aurora: number; stars: number; cloud: number; moon: number; exp: number; snowCol: number[]
}
export const PRESETS: Record<string, EnvPreset> = {
  // 早晨：低角度金光、藍影
  morning: { sun: [118, 13], sunCol: [1, 0.80, 0.58], sunI: 3.6, zen: [0.13, 0.26, 0.52], hor: [0.60, 0.68, 0.80], glow: [0.98, 0.80, 0.64], envI: 0.85, fog: 0.0026, fogH: 0.05, storm: 0, aurora: 0, stars: 0, cloud: 0.34, moon: 0, exp: 0.96, snowCol: [0.83, 0.87, 0.96] },
  noon: { sun: [168, 21], sunCol: [1, 0.87, 0.69], sunI: 3.8, zen: [0.14, 0.30, 0.60], hor: [0.62, 0.71, 0.84], glow: [0.95, 0.86, 0.74], envI: 0.85, fog: 0.0024, fogH: 0.05, storm: 0, aurora: 0, stars: 0, cloud: 0.30, moon: 0, exp: 0.92, snowCol: [0.84, 0.88, 0.96] },
  // 暮色：橘紅地平線、藍紫天頂
  dusk: { sun: [236, 5.5], sunCol: [1, 0.52, 0.27], sunI: 3.0, zen: [0.085, 0.125, 0.30], hor: [0.36, 0.36, 0.53], glow: [1.15, 0.52, 0.27], envI: 0.85, fog: 0.0034, fogH: 0.06, storm: 0, aurora: 0.12, stars: 0.25, cloud: 0.5, moon: 0, exp: 1.10, snowCol: [0.62, 0.65, 0.85] },
  // 極光夜：月光為主光
  night: { sun: [205, 34], sunCol: [0.55, 0.70, 1.0], sunI: 1.0, zen: [0.010, 0.020, 0.055], hor: [0.045, 0.075, 0.140], glow: [0.060, 0.100, 0.170], envI: 0.42, fog: 0.0030, fogH: 0.06, storm: 0, aurora: 1, stars: 1, cloud: 0.12, moon: 1, exp: 1.85, snowCol: [0.10, 0.17, 0.27] },
  // 凍霧：整片發亮的灰白，近處才看得清
  fog: { sun: [140, 16], sunCol: [1, 0.90, 0.78], sunI: 1.15, zen: [0.42, 0.48, 0.57], hor: [0.66, 0.70, 0.76], glow: [0.86, 0.80, 0.74], envI: 1.0, fog: 0.0140, fogH: 0.012, storm: 0, aurora: 0, stars: 0, cloud: 0.95, moon: 0, exp: 0.90, snowCol: [0.74, 0.79, 0.88] },
  storm: { sun: [215, 30], sunCol: [0.75, 0.82, 1.0], sunI: 0.75, zen: [0.13, 0.165, 0.235], hor: [0.35, 0.41, 0.50], glow: [0.42, 0.46, 0.52], envI: 1.0, fog: 0.024, fogH: 0.02, storm: 1, aurora: 0, stars: 0, cloud: 1, moon: 0, exp: 1.08, snowCol: [0.52, 0.60, 0.72] },
  // 春天的上午：太陽高了、天更藍，地上反上來的光帶點綠
  spring: { sun: [138, 33], sunCol: [1, 0.92, 0.76], sunI: 3.9, zen: [0.13, 0.32, 0.66], hor: [0.60, 0.74, 0.88], glow: [0.98, 0.92, 0.80], envI: 0.85, fog: 0.0021, fogH: 0.05, storm: 0, aurora: 0, stars: 0, cloud: 0.42, moon: 0, exp: 0.98, snowCol: [0.42, 0.46, 0.36] },
  // 春天的黃昏：金色長影子
  eve: { sun: [242, 9], sunCol: [1, 0.66, 0.36], sunI: 3.5, zen: [0.11, 0.18, 0.42], hor: [0.52, 0.50, 0.58], glow: [1.18, 0.70, 0.38], envI: 0.85, fog: 0.0030, fogH: 0.06, storm: 0, aurora: 0, stars: 0.05, cloud: 0.46, moon: 0, exp: 1.02, snowCol: [0.42, 0.38, 0.32] },
  dawn: { sun: [96, 7], sunCol: [1, 0.66, 0.44], sunI: 3.3, zen: [0.12, 0.20, 0.42], hor: [0.52, 0.55, 0.70], glow: [1.15, 0.70, 0.46], envI: 0.85, fog: 0.0042, fogH: 0.07, storm: 0, aurora: 0, stars: 0.05, cloud: 0.45, moon: 0, exp: 0.98, snowCol: [0.74, 0.76, 0.90] },
}
const lerpP = (a: EnvPreset, b: EnvPreset, t: number): EnvPreset => {
  const o: any = {}; for (const k in a) { const x = (a as any)[k], y = (b as any)[k]; o[k] = Array.isArray(x) ? x.map((q: number, i: number) => q + (y[i] - q) * t) : x + (y - x) * t } return o
}

/** 天空照在每個方向的柔光，壓成九個係數（球諧）。內容和畫出來的天空同一套：地平線、天頂、太陽光暈、雲、極光、雪地反光 */
const DIRS = Array.from({ length: 320 }, (_, i) => { const y = 1 - (i + .5) / 160, r = Math.sqrt(1 - y * y), a = i * 2.399963; return [Math.cos(a) * r, y, Math.sin(a) * r] as const })
const K1 = 2 / 3 * .488603, K2 = .25, ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
function ambient(p: EnvPreset): Float32Array {
  const o = new Float32Array(27), N = (U.uNoise.value!.image as { data: Uint8Array }).data, tx = (u: number, v: number, c: number) => N[(((v * 256) & 255) * 256 + ((u * 256) & 255)) * 4 + c] / 255
  const az = p.sun[0] * Math.PI / 180, el = p.sun[1] * Math.PI / 180, sx = Math.sin(az) * Math.cos(el), sy = Math.sin(el), sz = -Math.cos(az) * Math.cos(el), sl = hyp(sx, sz), day = (1 - p.moon) * (1 - p.storm), L = [0, 0, 0]
  const add = (x: number, y: number, z: number, w: number) => { for (let c = 0; c < 3; c++) { const l = L[c] * w, q = l * .315392 * (3 * z * z - 1) * K2 * .315392; o[c] += l * .282095 * .282095 - q; o[3 + c] += l * .488603 * y * K1; o[6 + c] += l * .488603 * z * K1; o[9 + c] += l * .488603 * x * K1; const k = K2 * 1.092548 * 1.092548 * l; o[12 + c] += k * x * y; o[15 + c] += k * y * z; o[18 + c] += q * 3; o[21 + c] += k * x * z; o[24 + c] += K2 * .546274 * .546274 * l * (x * x - y * y) } }
  for (const [x, y, z] of DIRS) {
    const rl = hyp(x, z) || 1, a = Math.min(1, Math.max(0, .5 + .5 * (x * sx + z * sz) / (rl * sl))), g = (a ** 5 * .75 + a ** 1.6 * .25) * (1 - p.storm), up = Math.max(y, 0), sd = Math.max(0, x * sx + y * sy + z * sz), e = 1 - Math.exp(-up * 4.2), low = Math.exp(-up * (16 - 11 * p.storm)); let cl = 0, lit = 0, au = 0
    if (y > 0 && p.cloud > .01) { const u = x / (y + .09), v = z / (y + .09), f = tx(u * .085 + 5, v * .085 + 5, 0) * .62 + tx(u * .31 + 9, v * .24 + 9, 1) * .28 + .05; cl = ss(1.02 - p.cloud * .78, 1.28 - p.cloud * .62, f + .22) * ss(0, .14, y) * (.88 + .09 * p.storm); lit = .5 }
    if (y > .03 && p.aurora > .01) au = .20 * p.aurora * ss(.03, .28, y)
    for (let c = 0; c < 3; c++) { const hz = p.hor[c] + (p.glow[c] - p.hor[c]) * g; let k = hz + (p.zen[c] - hz) * e + p.glow[c] * sd ** 6 * .22 * day; k += [.30, 1, .52][c] * au; if (cl) { const d = (p.zen[c] + (p.hor[c] - p.zen[c]) * .62) * .92, b = (p.hor[c] + (p.glow[c] - p.hor[c]) * (.4 + .6 * sd * sd)) * 1.25; k += (d + (b - d) * lit + p.sunCol[c] * sd ** 10 * .35 * day * (1 - cl * .6) - k) * cl } k += (hz - k) * low; if (y < 0) k = hz + (p.snowCol[c] - hz) * ss(0, -.18, y); L[c] = k }
    add(x, y, z, 12.56637 / 320)
  }
  for (let c = 0; c < 3; c++) L[c] = p.sunCol[c] * day * .048; add(sx, sy, sz, 1); for (let i = 0; i < 27; i++) o[i] *= p.envI; return o   // 太陽圓盤太小，另外加
}

const SKY_FRAG = /* glsl */ `
varying vec3 vDir; uniform float uAurora, uStars, uCloud, uMoon;
${GLSL_COMMON}
#include <common>
// 取樣都自己指定細緻度：交給顯示卡自己算的話，驅動會把 if 攤平，白天沒有極光也照樣算完整份（內顯上天空佔滿畫面多 4 毫秒）
float curtain(vec2 p, float L){
  float a = textureLod(uNoise, vec2(p.x * .052 + uTime * .0022, p.y * .012), max(L - 4.27, 0.)).r;
  float r = 1. - abs(a * 2. - 1.); if (r < .52) return 0.; float s = textureLod(uNoise, vec2(p.x * .9 + uTime * .010, p.y * .06), max(L - .15, 0.)).g;
  return pow(r, 9.) * (.55 + .75 * s);
}
void main(){
  vec3 rd = normalize(vDir); vec3 col; float up = max(rd.y, 0.); vec2 bp = rd.xz / (up + .10); vec2 bx = dFdx(bp), by = dFdy(bp);   // 雲、極光共用的平面座標
  vec3 hz = hazeCol(rd);
  col = mix(hz, uZen, 1. - exp(-up * 4.2)); 
  float sd = max(dot(rd, uSunDir), 0.);
  float day = 1. - uMoon;
  col += uGlow * pow(sd, 6.) * .22 * day * (1. - uFog.z) + uSunCol * (pow(sd, 90.) * .45 + pow(sd, 900.) * 2.5) * day * (1. - uFog.z);
  // 星、月
  if (uStars > .01 && rd.y > 0.) {
    vec3 q = rd * 190.; vec3 id = floor(q); float h = fract(sin(dot(id, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    float st = step(.986, h) * (1. - smoothstep(.0, .49, length(fract(q) - .5))); float mag = fract(h * 7919.);
    col += vec3(.85, .92, 1.) * st * (.25 + 1.9 * mag * mag) * uStars * smoothstep(.02, .18, rd.y) * (.75 + .25 * sin(uTime * (1. + mag * 3.) + h * 900.));
    float mw = textureLod(uNoise, rd.xz / (rd.y + .35) * .22, 0.).r; col += vec3(.05, .065, .11) * smoothstep(.45, .95, mw) * uStars * .5;
  }
  if (uMoon > .01) {
    float m = acos(clamp(dot(rd, uSunDir), -1., 1.)); float disc = 1. - smoothstep(.0150, .0165, m);
    vec3 t = normalize(cross(uSunDir, vec3(0, 1, 0))), b = cross(t, uSunDir); vec2 mp = vec2(dot(rd, t), dot(rd, b)) / .0165;
    float mar = textureLod(uNoise, mp * .16 + .37, 0.).r; col = mix(col, vec3(1.25, 1.22, 1.12) * (.62 + .55 * mar), disc * uMoon);
    col += vec3(.30, .42, .62) * (exp(-m * 9.) * .16 + exp(-m * 55.) * .25) * uMoon;
  }
  // 極光：沿視線切多層簾幕
  if (uAurora > .01 && rd.y > .03) {
    vec3 au = vec3(0.); const float n = 14.; float dj = ign(gl_FragCoord.xy), L = log2(max(length(bx), length(by)) * 256. * 3.2 + 1e-5);
    vec2 p0 = rd.xz / (rd.y + .12) * 2.1, sh = vec2(uTime * .0016, 0.), w0 = textureLod(uNoise, (p0 + vec2(1.7, .4)) * .055 + sh, 0.).rg, w1 = textureLod(uNoise, (p0 * 1.575 + vec2(1.7, .4)) * .055 + sh, 0.).rg, w2 = textureLod(uNoise, (p0 * 2.15 + vec2(1.7, .4)) * .055 + sh, 0.).rg;   // 扭曲只取三層，中間用插的
    for (float i = 0.; i < n; i++) {
      float t = (i + dj) / n; vec2 w = t < .5 ? mix(w0, w1, t * 2.) : mix(w1, w2, t * 2. - 1.), p = p0 * (1. + t * 1.15) + vec2(1.7, .4) + (w - .5) * 5.5;
      float c = curtain(p, L); if (c < .003) continue; vec3 k = mix(vec3(.10, 1., .46), vec3(.42, .22, .95), smoothstep(.25, .95, t)); k = mix(k, vec3(.55, 1., .62), exp(-t * 9.) * .6);
      au += k * c * exp(-t * 2.1);
    }
    float reg = smoothstep(.25, .75, textureLod(uNoise, rd.xz / (rd.y + .3) * .10 + uTime * .0007, 0.).g + .18);
    col += au / n * 3.1 * uAurora * (.35+.65*reg) * smoothstep(.03, .21, rd.y);
  }
  // 雲：兩層，朝陽側亮
  if (uCloud > .01 && rd.y > .0) {
    vec2 p = rd.xz / (rd.y + .09); vec2 w = uWind.xz * uTime * .00035;
    float a = textureGrad(uNoise, p * .085 + w, bx * .085, by * .085).r * .62 + textureGrad(uNoise, p * vec2(.31, .24) + w * 2.1, bx * .3, by * .3).g * .28 + textureGrad(uNoise, p * .95 + w * 3., bx * .95, by * .95).r * .10;
    float c = smoothstep(1.02 - uCloud * .78, 1.28 - uCloud * .62, a + .22) * smoothstep(.0, .14, rd.y);
    float a2 = textureGrad(uNoise, (p + normalize(uSunDir.xz) * .22) * .085 + w, bx * .085, by * .085).r; float lit = clamp((a - a2) * 2.2 + .55, 0., 1.);
    vec3 cc = mix(mix(uZen, uHor, .62) * .92, mix(uHor, uGlow, .4 + .6 * pow(sd, 2.)) * 1.25, lit); cc += uSunCol * pow(sd, 10.) * .35 * day * (1. - c * .6);
    col = mix(col, cc, c * mix(.88, .97, uFog.z));
  }
  col = mix(col, hz, exp(-up * mix(16., 5., uFog.z)));       // 地平線霧
  if (rd.y < 0.) col = hz;
  gl_FragColor = vec4(col, 1.);
  gl_FragColor.rgb += (hash12(gl_FragCoord.xy + fract(uTime)) - .5) * .004;
  #include <tonemapping_fragment>
  gl_FragColor.rgb = scentGrade(gl_FragColor.rgb); 
  #include <colorspace_fragment>
}`

export class Sky {
  mesh: THREE.Mesh; sun = new THREE.DirectionalLight(0xffffff, 3); cur: EnvPreset = PRESETS.morning
  private from = this.cur; private to = this.cur; private t = 1; private dur = 1; private A: ArrayLike<number> = []; private B: ArrayLike<number> = []
  name = 'morning'
  constructor(private r: THREE.WebGLRenderer, private scene: THREE.Scene) {
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({
      uniforms: { ...U } as any, side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
      fragmentShader: SKY_FRAG }))
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 50; scene.add(this.mesh)     // 最後畫：只填沒被地形遮住的像素
    scene.add(this.sun, this.sun.target)
    this.sun.castShadow = true; this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.03
    this.apply(this.cur); this.A = this.B = ambient(this.cur); this.shine(1)
  }
  setShadow(size: number, half: number) {
    const s = this.sun.shadow; this.sun.castShadow = size > 0; if (!size) return
    if (s.mapSize.x !== size || !s.map) { s.mapSize.set(size, size); s.map?.depthTexture?.dispose(); s.map?.dispose()   // 自己先開好：深度 16 位元、顏色一個通道（three 預設兩張都是 32 位元，記憶體多三倍）
      const m = new THREE.WebGLRenderTarget(size, size, { format: THREE.RedFormat, generateMipmaps: false }), z = new THREE.DepthTexture(size, size, THREE.UnsignedShortType); z.format = THREE.DepthFormat; z.compareFunction = THREE.LessEqualCompare; z.minFilter = z.magFilter = THREE.LinearFilter; m.depthTexture = z; s.map = m as typeof s.map }
    const c = s.camera; c.left = c.bottom = -half; c.right = c.top = half; c.near = 1; c.far = 260; c.updateProjectionMatrix()
  }
  set(name: string, dur = 0) { this.name = name; this.from = this.cur; this.to = PRESETS[name]; this.dur = Math.max(dur, 0.001); this.t = 0; this.A = this.now(); this.B = ambient(this.to); if (!dur) { this.t = 1; this.apply(this.to); this.shine(1) } }
  private now() { const s = U.uSH.value, o = new Float32Array(27); for (let i = 0; i < 9; i++) s[i].toArray(o, i * 3); return o }
  /** 天空柔光：從舊的漸變到新的 */ private shine(k: number) { const { A, B } = this; U.uSH.value.forEach((v, i) => v.set(A[i * 3] + (B[i * 3] - A[i * 3]) * k, A[i * 3 + 1] + (B[i * 3 + 1] - A[i * 3 + 1]) * k, A[i * 3 + 2] + (B[i * 3 + 2] - A[i * 3 + 2]) * k)) }
  private apply(p: EnvPreset) {
    this.cur = p; const az = p.sun[0] * Math.PI / 180, el = p.sun[1] * Math.PI / 180
    U.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el))
    U.uSunCol.value.fromArray(p.sunCol); U.uZen.value.fromArray(p.zen); U.uHor.value.fromArray(p.hor); U.uGlow.value.fromArray(p.glow); U.uSnowCol.value.fromArray(p.snowCol)
    U.uFog.value.set(p.fog, p.fogH, p.storm, 0); U.uAurora.value = p.aurora; U.uStars.value = p.stars; U.uCloud.value = p.cloud; U.uMoon.value = p.moon
    this.sun.color.fromArray(p.sunCol); this.sun.intensity = p.sunI; U.uEnvI.value = p.envI; this.r.toneMappingExposure = p.exp
  }
  update(dt: number, focus: THREE.Vector3) {
    if (this.t < 1) { this.t = Math.min(1, this.t + dt / this.dur); const k = this.t * this.t * (3 - 2 * this.t); this.apply(this.t < 1 ? lerpP(this.from, this.to, k) : this.to); this.shine(k) }
    // 陰影相機對齊紋素，移動時影子不抖
    const c = this.sun.shadow.camera, tex = (c.right - c.left) / this.sun.shadow.mapSize.x, d = U.uSunDir.value
    const R = AX.set(0, 1, 0).cross(d).normalize(), Q = AY.copy(d).cross(R)
    const a = Math.round(focus.dot(R) / tex) * tex, b = Math.round(focus.dot(Q) / tex) * tex, e = focus.dot(d)
    const p = this.sun.target.position.copy(R).multiplyScalar(a).addScaledVector(Q, b).addScaledVector(d, e); this.sun.position.copy(p).addScaledVector(d, 130); this.sun.target.updateMatrixWorld()
  }
}
const AX = new THREE.Vector3(), AY = new THREE.Vector3()
