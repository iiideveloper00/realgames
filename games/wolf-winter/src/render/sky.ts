import * as THREE from 'three'
import { U, GLSL_COMMON } from './shared'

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
  dawn: { sun: [96, 7], sunCol: [1, 0.66, 0.44], sunI: 3.3, zen: [0.12, 0.20, 0.42], hor: [0.52, 0.55, 0.70], glow: [1.15, 0.70, 0.46], envI: 0.85, fog: 0.0042, fogH: 0.07, storm: 0, aurora: 0, stars: 0.05, cloud: 0.45, moon: 0, exp: 0.98, snowCol: [0.74, 0.76, 0.90] },
}
const lerpP = (a: EnvPreset, b: EnvPreset, t: number): EnvPreset => {
  const o: any = {}; for (const k in a) { const x = (a as any)[k], y = (b as any)[k]; o[k] = Array.isArray(x) ? x.map((q: number, i: number) => q + (y[i] - q) * t) : x + (y - x) * t } return o
}

const SKY_FRAG = /* glsl */ `
varying vec3 vDir; uniform float uAurora, uStars, uCloud, uMoon, uEnvPass;
${GLSL_COMMON}
#include <common>
float curtain(vec2 p){
  vec2 w = texture2D(uNoise, p * .055 + vec2(uTime * .0016, 0.)).rg - .5;
  p += w * 5.5; float a = texture2D(uNoise, vec2(p.x * .052 + uTime * .0022, p.y * .012)).r;
  float r = 1. - abs(a * 2. - 1.); float s = texture2D(uNoise, vec2(p.x * .9 + uTime * .010, p.y * .06)).g;
  return pow(r, 9.) * (.55 + .75 * s);
}
void main(){
  vec3 rd = normalize(vDir); vec3 col; float up = max(rd.y, 0.);
  vec3 hz = hazeCol(rd);
  col = mix(hz, uZen, 1. - exp(-up * 4.2)); 
  float sd = max(dot(rd, uSunDir), 0.);
  float day = 1. - uMoon;
  col += uGlow * pow(sd, 6.) * .22 * day * (1. - uFog.z) + uSunCol * (pow(sd, 90.) * .45 + pow(sd, 900.) * 2.5) * day * (1. - uFog.z);
  // 星、月
  if (uStars > .01 && rd.y > 0.) {
    vec3 q = rd * 190.; vec3 id = floor(q); float h = fract(sin(dot(id, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    float st = step(.9915, h) * smoothstep(.42, .0, length(fract(q) - .5)); float mag = fract(h * 7919.); 
    col += vec3(.85, .92, 1.) * st * (.25 + 1.9 * mag * mag) * uStars * smoothstep(.02, .3, rd.y) * (.75 + .25 * sin(uTime * (1. + mag * 3.) + h * 900.));
    float mw = texture2D(uNoise, rd.xz / (rd.y + .35) * .22).r; col += vec3(.05, .065, .11) * smoothstep(.45, .95, mw) * uStars * .5;
  }
  if (uMoon > .01) {
    float m = acos(clamp(dot(rd, uSunDir), -1., 1.)); float disc = smoothstep(.0165, .0150, m);
    vec3 t = normalize(cross(uSunDir, vec3(0, 1, 0))), b = cross(t, uSunDir); vec2 mp = vec2(dot(rd, t), dot(rd, b)) / .0165;
    float mar = texture2D(uNoise, mp * .16 + .37).r; col = mix(col, vec3(1.25, 1.22, 1.12) * (.62 + .55 * mar), disc * uMoon);
    col += vec3(.30, .42, .62) * (exp(-m * 9.) * .16 + exp(-m * 55.) * .25) * uMoon;
  }
  // 極光：沿視線切多層簾幕
  if (uAurora > .01 && rd.y > .03) {
    vec3 au = vec3(0.); float n = uEnvPass > .5 ? 5. : 18.; float dj = ign(gl_FragCoord.xy) * (uEnvPass > .5 ? 0. : 1.);
    for (float i = 0.; i < 18.; i++) { if (i >= n) break;
      float t = (i + dj) / n; float H = 1. + t * 1.15; vec2 p = rd.xz / (rd.y + .12) * H * 2.1 + vec2(1.7, .4);
      float c = curtain(p); vec3 k = mix(vec3(.10, 1., .46), vec3(.42, .22, .95), smoothstep(.25, .95, t)); k = mix(k, vec3(.55, 1., .62), exp(-t * 9.) * .6);
      au += k * c * exp(-t * 2.1);
    }
    float reg = smoothstep(.25, .75, texture2D(uNoise, rd.xz / (rd.y + .3) * .10 + uTime * .0007).g + .18);
    col += au / n * 3.1 * uAurora * reg * smoothstep(.03, .28, rd.y);
  }
  // 雲：兩層，朝陽側亮
  if (uCloud > .01 && rd.y > .0) {
    vec2 p = rd.xz / (rd.y + .09); vec2 w = uWind.xz * uTime * .00035;
    float a = texture2D(uNoise, p * .085 + w).r * .62 + texture2D(uNoise, p * vec2(.31, .24) + w * 2.1).g * .28 + texture2D(uNoise, p * .95 + w * 3.).r * .10;
    float c = smoothstep(1.02 - uCloud * .78, 1.28 - uCloud * .62, a + .22) * smoothstep(.0, .14, rd.y);
    float a2 = texture2D(uNoise, (p + normalize(uSunDir.xz) * .22) * .085 + w).r; float lit = clamp((a - a2) * 2.2 + .55, 0., 1.);
    vec3 cc = mix(mix(uZen, uHor, .62) * .92, mix(uHor, uGlow, .4 + .6 * pow(sd, 2.)) * 1.25, lit); cc += uSunCol * pow(sd, 10.) * .35 * day * (1. - c * .6);
    col = mix(col, cc, c * mix(.88, .97, uFog.z));
  }
  col = mix(col, hz, exp(-up * mix(16., 5., uFog.z)));       // 地平線霧
  if (rd.y < 0.) col = mix(hz, uSnowCol, uEnvPass > .5 ? smoothstep(0., -.18, rd.y) : 0.);
  gl_FragColor = vec4(col, 1.);
  if (uEnvPass < .5) { gl_FragColor.rgb += (hash12(gl_FragCoord.xy + fract(uTime)) - .5) * .004;
  #include <tonemapping_fragment>
  gl_FragColor.rgb = scentGrade(gl_FragColor.rgb); 
  #include <colorspace_fragment>
  }
}`

export class Sky {
  mesh: THREE.Mesh; sun = new THREE.DirectionalLight(0xffffff, 3); cur: EnvPreset = PRESETS.morning
  private from = this.cur; private to = this.cur; private t = 1; private dur = 1; private envScene = new THREE.Scene(); private pm: THREE.PMREMGenerator; private rt: THREE.WebGLRenderTarget | null = null; private envAge = 1e9
  name = 'morning'
  constructor(private r: THREE.WebGLRenderer, private scene: THREE.Scene) {
    const mk = (env: number) => new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({
      uniforms: { ...U, uEnvPass: { value: env } } as any, side: THREE.BackSide, depthWrite: false, depthTest: env < 0.5, toneMapped: env < 0.5,
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
      fragmentShader: SKY_FRAG }))
    this.mesh = mk(0); this.mesh.frustumCulled = false; this.mesh.renderOrder = 50; scene.add(this.mesh)     // 最後畫：只填沒被地形遮住的像素
    const e = mk(1); e.frustumCulled = false; this.envScene.add(e)
    this.pm = new THREE.PMREMGenerator(r); scene.add(this.sun, this.sun.target)
    this.sun.castShadow = true; this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.03
    this.apply(this.cur)
  }
  setShadow(size: number, half: number) {
    const s = this.sun.shadow; this.sun.castShadow = size > 0; if (!size) return
    if (s.mapSize.x !== size) { s.mapSize.set(size, size); s.map?.dispose(); s.map = null }
    const c = s.camera; c.left = c.bottom = -half; c.right = c.top = half; c.near = 1; c.far = 260; c.updateProjectionMatrix()
  }
  set(name: string, dur = 0) { this.name = name; this.from = this.cur; this.to = PRESETS[name]; this.dur = Math.max(dur, 0.001); this.t = 0; if (!dur) { this.t = 1; this.apply(this.to); if (this.lazy) this.stale = true; else this.bake() } }
  /** 載入時先記著，等 settle() 再烤環境光，不和開場佈置擠在同一格 */ lazy = false; private stale = false
  settle() { this.lazy = false; if (this.stale) { this.stale = false; this.bake() } }
  private apply(p: EnvPreset) {
    this.cur = p; const az = p.sun[0] * Math.PI / 180, el = p.sun[1] * Math.PI / 180
    U.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el))
    U.uSunCol.value.fromArray(p.sunCol); U.uZen.value.fromArray(p.zen); U.uHor.value.fromArray(p.hor); U.uGlow.value.fromArray(p.glow); U.uSnowCol.value.fromArray(p.snowCol)
    U.uFog.value.set(p.fog, p.fogH, p.storm, 0); U.uAurora.value = p.aurora; U.uStars.value = p.stars; U.uCloud.value = p.cloud; U.uMoon.value = p.moon
    this.sun.color.fromArray(p.sunCol); this.sun.intensity = p.sunI; this.scene.environmentIntensity = p.envI; this.r.toneMappingExposure = p.exp
  }
  bake() { const o = this.rt; this.rt = this.pm.fromScene(this.envScene, 0, 0.1, 10, { size: 128 }); this.scene.environment = this.rt.texture; o?.dispose(); this.envAge = 0 }
  update(dt: number, focus: THREE.Vector3) {
    this.envAge += dt
    if (this.t < 1) { this.t = Math.min(1, this.t + dt / this.dur); const k = this.t * this.t * (3 - 2 * this.t); this.apply(lerpP(this.from, this.to, k)); if (this.envAge > 3 || this.t === 1) this.bake() }
    // 陰影相機對齊紋素，移動時影子不抖
    const c = this.sun.shadow.camera, tex = (c.right - c.left) / this.sun.shadow.mapSize.x, d = U.uSunDir.value
    const R = new THREE.Vector3(0, 1, 0).cross(d).normalize(), Up = d.clone().cross(R)
    const a = Math.round(focus.dot(R) / tex) * tex, b = Math.round(focus.dot(Up) / tex) * tex, e = focus.dot(d)
    const p = R.multiplyScalar(a).add(Up.multiplyScalar(b)).addScaledVector(d, e)
    this.sun.target.position.copy(p); this.sun.position.copy(p).addScaledVector(d, 130); this.sun.target.updateMatrixWorld()
  }
}
