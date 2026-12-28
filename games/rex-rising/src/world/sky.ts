import * as THREE from 'three'
import { G, lerp } from '../core/g'
/** 天空、遠山與火山一次畫進全景貼圖（不佔 draw call），同一份再做成環境光 */
export type Mood = { az: number; el: number; sun: number[]; sunI: number; zen: number[]; hor: number[]; glow: number[]; fog: number[]; fogSun: number[]; dens: number; fall: number; cover: number; ash: number; lava: number; env: number; exp: number; star?: number; /** 地上積的火山灰 0–1，沒寫就照 ash 算 */ soot?: number; rim?: number[] }
export const MOODS: Record<string, Mood> = {
  dawn: { az: 62, el: 24, sun: [1, 0.80, 0.56], sunI: 4.2, zen: [0.16, 0.30, 0.52], hor: [0.66, 0.66, 0.60], glow: [1.0, 0.70, 0.40], fog: [0.46, 0.55, 0.53], fogSun: [1.15, 0.84, 0.50], dens: 0.0115, fall: 0.09, cover: 0.42, ash: 0.12, lava: 0, env: 1.1, exp: 1.25 },
  day: { az: 20, el: 47, sun: [1, 0.93, 0.80], sunI: 5.2, zen: [0.09, 0.27, 0.60], hor: [0.58, 0.72, 0.80], glow: [1.0, 0.88, 0.68], fog: [0.50, 0.66, 0.74], fogSun: [1.0, 0.92, 0.74], dens: 0.0017, fall: 0.03, cover: 0.46, ash: 0.12, lava: 0, env: 1.1, exp: 1.2 },
  dusk: { az: -38, el: 21, sun: [1, 0.70, 0.40], sunI: 5.6, zen: [0.14, 0.24, 0.46], hor: [0.70, 0.60, 0.52], glow: [1.0, 0.58, 0.28], fog: [0.46, 0.47, 0.50], fogSun: [1.0, 0.62, 0.32], dens: 0.0021, fall: 0.026, cover: 0.52, ash: 0.35, lava: 0.15, env: 1.1, exp: 1.2 },
  erupt: { az: -70, el: 17, sun: [1, 0.60, 0.36], sunI: 3.2, zen: [0.085, 0.084, 0.095], hor: [0.36, 0.215, 0.15], glow: [1.0, 0.36, 0.12], fog: [0.215, 0.185, 0.18], fogSun: [0.80, 0.36, 0.17], dens: 0.0052, fall: 0.02, cover: 0.86, ash: 1, lava: 1, env: 1.4, exp: 1.35 },
  // 夜：主光是月亮；雨、雷暴、霧：雲厚、直射光弱、環境光為主
  night: { az: 118, el: 33, sun: [0.56, 0.70, 1], sunI: 2.5, zen: [0.012, 0.024, 0.062], hor: [0.055, 0.088, 0.145], glow: [0.30, 0.42, 0.66], fog: [0.040, 0.066, 0.100], fogSun: [0.17, 0.24, 0.35], dens: 0.0042, fall: 0.03, cover: 0.34, ash: 0.12, lava: 0.2, env: 2.0, exp: 1.75, star: 1 },
  rain: { az: 40, el: 50, sun: [0.86, 0.93, 1], sunI: 1.5, zen: [0.24, 0.29, 0.34], hor: [0.44, 0.50, 0.53], glow: [0.62, 0.68, 0.70], fog: [0.34, 0.40, 0.42], fogSun: [0.46, 0.50, 0.50], dens: 0.0074, fall: 0.022, cover: 0.98, ash: 0.55, lava: 0, env: 1.25, exp: 1.2, star: 0 },
  storm: { az: 70, el: 42, sun: [0.66, 0.78, 1], sunI: 1.25, zen: [0.085, 0.105, 0.135], hor: [0.21, 0.25, 0.28], glow: [0.36, 0.40, 0.44], fog: [0.145, 0.178, 0.200], fogSun: [0.24, 0.27, 0.29], dens: 0.0088, fall: 0.02, cover: 1.0, ash: 0.82, lava: 0, env: 1.55, exp: 1.4, star: 0 },
  // 大遷徙的雷雨夜：雲蓋滿，月光只透下來一點
  gale: { az: 196, el: 56, sun: [0.60, 0.74, 1], sunI: 1.5, zen: [0.020, 0.030, 0.052], hor: [0.060, 0.082, 0.115], glow: [0.13, 0.17, 0.24], fog: [0.036, 0.052, 0.074], fogSun: [0.08, 0.11, 0.15], dens: 0.0068, fall: 0.025, cover: 1.0, ash: 0.95, lava: 0, env: 1.82, exp: 1.49, star: 0, soot: 0 },
  mist: { az: 74, el: 22, sun: [1, 0.86, 0.66], sunI: 2.6, zen: [0.34, 0.42, 0.50], hor: [0.66, 0.70, 0.68], glow: [1.0, 0.82, 0.58], fog: [0.58, 0.63, 0.62], fogSun: [1.0, 0.86, 0.62], dens: 0.021, fall: 0.055, cover: 0.62, ash: 0.12, lava: 0, env: 1.2, exp: 1.15, star: 0 },
}
for (const m of Object.values(MOODS)) { m.star ??= 0; m.soot ??= Math.max(0, (m.ash - 0.6) / 0.4); m.rim ??= [...m.fogSun.map((v) => v * 0.22), 0.05] }
MOODS.dusk.rim = [1.25, 0.88, 0.55, 0.42]; MOODS.erupt.rim = [1.20, 0.62, 0.34, 0.40]; MOODS.night.rim = [0.32, 0.44, 0.68, 0.22]; MOODS.storm.rim = [0.26, 0.32, 0.38, 0.14]; MOODS.gale.rim = [0.45, 0.61, 0.86, 0.34]
const VOL = Math.atan2(-900, -760)
/** 每種天色六個方向的環境光（+x -x +y -y +z -z，各 rgb），由 Sky.probe() 量出來（__game.g.sky.probe('day')）。天色改了要重量；沒寫在這裡的會在第一次用到時現量 */
const AMB: Record<string, number[]> = {
  dawn: [0.3554, 0.3585, 0.3515, 0.2488, 0.2928, 0.3304, 0.2977, 0.3875, 0.536, 0.101, 0.0883, 0.0528, 0.2945, 0.3205, 0.3394, 0.258, 0.2997, 0.3348],
  day: [0.2965, 0.3652, 0.437, 0.2407, 0.3215, 0.4148, 0.2883, 0.4248, 0.6603, 0.1022, 0.0987, 0.0674, 0.3137, 0.379, 0.4462, 0.2402, 0.3229, 0.4186],
  dusk: [0.3008, 0.2872, 0.3057, 0.3221, 0.2906, 0.2977, 0.3209, 0.3442, 0.4712, 0.101, 0.0803, 0.0463, 0.3346, 0.2976, 0.3022, 0.2728, 0.2688, 0.2985],
  erupt: [0.1692, 0.1206, 0.0951, 0.1849, 0.1236, 0.0937, 0.2237, 0.1487, 0.1228, 0.0937, 0.0663, 0.0354, 0.1724, 0.1209, 0.0945, 0.1688, 0.1187, 0.093],
  night: [0.0846, 0.11, 0.1519, 0.0578, 0.0724, 0.0943, 0.06, 0.085, 0.1488, 0.0629, 0.0683, 0.0554, 0.0535, 0.0687, 0.0919, 0.0712, 0.0917, 0.1239],
  rain: [0.3235, 0.3452, 0.3439, 0.2901, 0.3083, 0.3058, 0.5278, 0.5557, 0.5708, 0.0893, 0.091, 0.0649, 0.3281, 0.3503, 0.3491, 0.2897, 0.3083, 0.3061],
  storm: [0.1783, 0.1874, 0.1886, 0.1614, 0.1684, 0.1674, 0.2689, 0.273, 0.2833, 0.0718, 0.0761, 0.0583, 0.1706, 0.1788, 0.1788, 0.1634, 0.1707, 0.1701],
  gale: [0.1017, 0.104, 0.1038, 0.0996, 0.1017, 0.1017, 0.1546, 0.1506, 0.1599, 0.0651, 0.0701, 0.0546, 0.1022, 0.1043, 0.1041, 0.1033, 0.1062, 0.1073],
  mist: [0.4918, 0.4763, 0.4275, 0.3662, 0.3797, 0.3674, 0.5583, 0.5834, 0.5928, 0.1046, 0.094, 0.059, 0.3904, 0.3993, 0.3805, 0.3826, 0.3926, 0.3757],
}
const FRAG = /* glsl */`precision highp float; varying vec2 vUv; uniform vec3 uSun, uSunC, uZen, uHor, uGlow, uFog; uniform float uCover, uAsh, uLava, uLdr, uStar; uniform sampler2D uN;
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return texture2D(uN, (i + f + 0.5) / 256.0).r; }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 6; i++) { s += a * n2(p); a *= 0.5; p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; } return s; }
float ring(float az, float f, float seed){ vec2 c = vec2(cos(az), sin(az)) * f + seed; return fbm(c); }
void main(){ float az = (vUv.x - 0.5) * 6.2831853, el = (vUv.y - 0.5) * 3.14159265; vec3 d = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el));
  float mu = max(dot(d, uSun), 0.0), up = max(d.y, 0.0);
  vec3 c = mix(uHor, uZen, pow(smoothstep(0.0, 0.75, up), 0.55)); c = mix(c, uGlow * 1.25, pow(mu, 5.0) * 0.55 * (1.0 - up * 0.5)); c += uSunC * (pow(mu, 90.0) * 0.8 + pow(mu, 900.0) * 5.0) * (1.0 - uStar) * (1.0 - smoothstep(0.85, 1.0, uCover));
  // 星、銀河、月亮
  if (uStar > 0.0) { vec2 sp = vec2(az * cos(el) * 150.0, el * 150.0), si = floor(sp); float sr = h2(si + 7.0), sd = length(fract(sp) - 0.5 - (vec2(h2(si + 1.0), h2(si + 3.0)) - 0.5) * 0.6); c += vec3(0.8 + 0.4 * h2(si + 5.0), 0.95, 1.25) * smoothstep(0.985 - 0.03 * smoothstep(0.35, 0.0, abs(dot(d, normalize(vec3(0.6, 0.5, -0.62))))), 1.0, sr) * smoothstep(0.42, 0.05, sd) * 0.95 * smoothstep(0.03, 0.3, up);
    float mw = dot(d, normalize(vec3(0.6, 0.5, -0.62))); c += vec3(0.055, 0.065, 0.10) * exp(-mw * mw * 26.0) * (0.35 + 1.3 * fbm(vec2(az * 5.0, el * 9.0))) * smoothstep(0.02, 0.35, up);
    float ma = acos(clamp(dot(d, uSun), -1.0, 1.0)), mr = 0.040; vec3 mx = normalize(cross(uSun, vec3(0.0, 1.0, 0.0))), my = cross(mx, uSun); vec2 mp = vec2(dot(d, mx), dot(d, my)) / mr; float mar = smoothstep(0.42, 0.62, fbm(mp * 1.6 + 3.0)); c = mix(c, vec3(1.5, 1.46, 1.32) * (0.72 - 0.30 * mar) * (0.82 + 0.18 * sqrt(max(0.0, 1.0 - dot(mp, mp)))), smoothstep(mr, mr * 0.90, ma)); c += vec3(0.16, 0.20, 0.28) * exp(-ma * 7.0); }
  // 雲
  { vec2 q = d.xz / (up + 0.16) * 1.25; vec2 w = vec2(fbm(q * 0.9 + 4.0), fbm(q * 0.9 + 9.0)); float n = fbm(q * 1.15 + w * 1.3), cov = smoothstep(1.02 - uCover, 1.32 - uCover, n + 0.12);
    float n1 = fbm(q * 1.15 + w * 1.3 + normalize(uSun.xz + 1e-3) * 0.16); float lit = clamp(0.55 + (n - n1) * 3.6, 0.0, 1.0); vec3 cc = mix(mix(uHor, uZen, 0.45) * 0.62, mix(vec3(1.0), uGlow, 0.45) * 1.15, lit); cc += uGlow * pow(mu, 8.0) * 0.8;
    cc = mix(cc, vec3(0.085, 0.070, 0.066) + uGlow * 0.10 * lit, uAsh * uAsh * 0.85); c = mix(c, cc, cov * smoothstep(0.0, 0.14, up) * 0.94); }
  float dv = atan(sin(az - (${VOL.toFixed(4)})), cos(az - (${VOL.toFixed(4)}))), a = abs(dv);
  // 噴煙柱
  { float hh = max(d.y - 0.215, 0.0), sway = dv - hh * (0.35 + uAsh * 0.55) - (fbm(vec2(hh * 7.0, 2.0)) - 0.5) * 0.10, wid = 0.022 + hh * (0.22 + uAsh * 0.55), pl = fbm(vec2(dv * 16.0 - hh * 5.0, hh * 13.0 - 3.0)); float den = smoothstep(1.0, 0.25, abs(sway) / wid + (pl - 0.5) * 1.2) * step(0.212, d.y) * smoothstep(0.85, 0.2, hh);
    vec3 pc = mix(vec3(0.16, 0.14, 0.135), uHor * 0.75, 0.35) * (0.55 + pl); pc = mix(pc, vec3(0.07, 0.055, 0.052) * (0.5 + pl * 1.4), uAsh); pc += vec3(1.0, 0.24, 0.05) * uLava * exp(-hh * 16.0) * 1.3; c = mix(c, pc, den * (0.5 + 0.5 * uAsh)); }
  // 火山錐與兩層遠山
  { float r = ring(az, 5.0, 2.0), cone = 0.215 * exp(-a * 3.3) - 0.012 * smoothstep(0.028, 0.0, a) + (r - 0.5) * 0.045 * smoothstep(0.0, 0.2, a), far = 0.045 + ring(az, 3.0, 7.0) * 0.10; float m1 = max(far * 0.8, cone);
    float t = d.y; vec2 rp = vec2(az * 34.0, el * 80.0); float rid = fbm(rp + fbm(rp * 0.5) * 2.0); float shade = 0.5 + 0.5 * clamp(sin(dv) * -sign(uSun.x) * 1.5 + (rid - 0.5) * 2.0, -1.0, 1.0);
    if (t < m1) { vec3 rock = vec3(0.13, 0.12, 0.125) * (0.45 + shade * 0.9) + uSunC * 0.05 * shade; vec3 mc = mix(rock, uFog, 0.50 + 0.28 * smoothstep(0.12, 0.0, t));
      float vein = smoothstep(0.045, 0.0, abs(dv * 1.0 + (fbm(vec2(t * 40.0, 3.0)) - 0.5) * 0.12 + (0.215 - t) * 0.22)) + smoothstep(0.03, 0.0, abs(dv - (0.215 - t) * 0.45 + (fbm(vec2(t * 50.0, 8.0)) - 0.5) * 0.10)); mc += vec3(1.6, 0.32, 0.05) * uLava * vein * smoothstep(0.02, 0.2, t) * step(a, 0.5) * step(0.35, uLava); c = mix(mc, c, smoothstep(m1 - 0.004, m1, t)); }
    float nr = 0.012 + ring(az, 9.0, 1.0) * 0.050 + 0.010 * n2(vec2(az * 260.0, 1.0)) * n2(vec2(az * 60.0, 4.0)); if (t < nr) c = mix(mix(vec3(0.055, 0.075, 0.05), uFog, 0.68), c, smoothstep(nr - 0.003, nr, t)); }
  c = mix(c, uFog, smoothstep(0.035, -0.02, d.y)); if (d.y < -0.02) c = mix(c, vec3(0.10, 0.095, 0.06) * (uSunC * 0.6 + 0.3), smoothstep(-0.02, -0.3, d.y));
  gl_FragColor = vec4(uLdr > 0.5 ? sqrt(clamp(c * 0.5, 0.0, 1.0)) + (h2(vUv * 999.0) - 0.5) / 255.0 : c, 1.0); }`
/** 256×256 的格點亂數：天空的雲、山、煙都從這張查，不在著色器裡現算 */
function lattice() { const N = 256, d = new Uint8Array(N * N), f = (x: number) => x - Math.floor(x); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = f(x * 123.34), b = f(y * 456.21); const k = a * (a + 45.32) + b * (b + 45.32); a += k; b += k; d[y * N + x] = f(a * b) * 255 } const t = new THREE.DataTexture(d, N, N, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t }
export class Sky {
  dome: THREE.Mesh; light = new THREE.DirectionalLight(0xffffff, 4); cur: Mood = { ...MOODS.dawn }; private r: THREE.WebGLRenderer; private pm: THREE.PMREMGenerator
  private quad: THREE.Mesh; private qs = new THREE.Scene(); private qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private A: THREE.WebGLRenderTarget; private B: THREE.WebGLRenderTarget; private hdr: THREE.WebGLRenderTarget; private env: THREE.WebGLRenderTarget | null = null
  private u: Record<string, { value: any }>; private du; private from: Mood | null = null; private to: Mood | null = null; private t = 1; private dur = 1; envTex = { value: null as THREE.Texture | null }
  constructor(r: THREE.WebGLRenderer, public scene: THREE.Scene, w = 2048) {
    this.r = r; this.pm = new THREE.PMREMGenerator(r); const mk = () => new THREE.WebGLRenderTarget(w, w / 2, { depthBuffer: false, wrapS: THREE.RepeatWrapping }); this.A = mk(); this.B = mk(); this.hdr = new THREE.WebGLRenderTarget(512, 256, { depthBuffer: false, type: THREE.HalfFloatType }); this.hdr.texture.mapping = THREE.EquirectangularReflectionMapping
    const v3 = () => ({ value: new THREE.Vector3() }); this.u = { uSun: v3(), uSunC: v3(), uZen: v3(), uHor: v3(), uGlow: v3(), uFog: v3(), uCover: { value: 0 }, uAsh: { value: 0 }, uLava: { value: 0 }, uStar: { value: 0 }, uLdr: { value: 1 }, uN: { value: lattice() } }
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FRAG, depthTest: false, toneMapped: false })); this.quad.frustumCulled = false; this.qs.add(this.quad)
    this.du = { a: { value: this.A.texture }, b: { value: this.B.texture }, m: { value: 0 }, fl: { value: 0 }, vd: { value: new THREE.Vector3(Math.sin(VOL), 0.25, Math.cos(VOL)).normalize() } }
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: this.du, vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }',
      fragmentShader: 'varying vec3 vD; uniform sampler2D a, b; uniform float m, fl; uniform vec3 vd; void main(){ vec3 d = normalize(vD); vec2 uv = vec2(atan(d.x, d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5); vec2 gx = dFdx(uv), gy = dFdy(uv); if (abs(gx.x) > 0.5) gx.x = 0.0; if (abs(gy.x) > 0.5) gy.x = 0.0; vec3 c = textureGrad(a, uv, gx, gy).rgb; if (m > 0.0) c = mix(c, textureGrad(b, uv, gx, gy).rgb, m); c = c * c * 2.0; c += vec3(1.0, 0.35, 0.12) * fl * pow(max(dot(d, vd), 0.0), 22.0); gl_FragColor = vec4(c, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }))
    this.dome.frustumCulled = false; this.dome.renderOrder = 1; scene.add(this.dome); scene.add(this.light, this.light.target)
    // 下載素材的同時就讓顯示卡在背景編譯，等用到時已經好了
const o = r.getRenderTarget(), pm = this.pm as any; r.setRenderTarget(this.A); r.compile(this.qs, this.qc)
    try { pm._setSize(this.hdr.width / 4); const t = pm._allocateTargets(); r.setRenderTarget(t); this.pm.compileEquirectangularShader(); for (const m of [pm._equirectMaterial, pm._ggxMaterial]) r.compile(new THREE.Mesh(pm._lodMeshes[0].geometry, m), this.qc); t.dispose() } catch { /* 內部名稱改了也只是少了提早編譯 */ } r.setRenderTarget(o)
  }
  /** 閃電：整個場景亮一下 */
  bolt = 0
  set flash(v: number) { this.du.fl.value = v }
  private paint(m: Mood, rt: THREE.WebGLRenderTarget, ldr: boolean) { const a = THREE.MathUtils.degToRad(m.az), e = THREE.MathUtils.degToRad(m.el), u = this.u; u.uSun.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)); u.uSunC.value.fromArray(m.sun); u.uZen.value.fromArray(m.zen); u.uHor.value.fromArray(m.hor); u.uGlow.value.fromArray(m.glow); u.uFog.value.fromArray(m.fog); u.uCover.value = m.cover; u.uAsh.value = m.ash; u.uLava.value = m.lava; u.uStar.value = m.star ?? 0; u.uLdr.value = ldr ? 1 : 0
    const o = this.r.getRenderTarget(); this.r.setRenderTarget(rt); this.r.render(this.qs, this.qc); this.r.setRenderTarget(o) }
  private apply(m: Mood) { const a = THREE.MathUtils.degToRad(m.az), e = THREE.MathUtils.degToRad(m.el); G.uSunDir.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)); (G.uFogCol.value as THREE.Color).setRGB(m.fog[0], m.fog[1], m.fog[2]); (G.uFogSun.value as THREE.Color).setRGB(m.fogSun[0], m.fogSun[1], m.fogSun[2]); G.uRim.value.fromArray(m.rim!); G.uAsh.value = m.soot!; G.uFogP.value.set(m.dens, m.fall, 0, 0.97); this.light.color.setRGB(m.sun[0], m.sun[1], m.sun[2]); this.light.intensity = m.sunI; this.scene.environmentIntensity = m.env; this.r.toneMappingExposure = m.exp; const q = G.uAmb.value; for (let i = 0; i < 6; i++) q[i].set(this.amb[i * 3], this.amb[i * 3 + 1], this.amb[i * 3 + 2]).multiplyScalar(m.env); this.sunny() }
  private sunny() { const c = this.light.color, k = this.light.intensity; G.uSunC.value.set(c.r * k, c.g * k, c.b * k) }
  private ambOf(n: string) { return AMB[n] ?? (AMB[n] = this.probe(n)) } private ambA: number[] = []; private ambB: number[] = []
  private setEnv(m: Mood) { this.paint(m, this.hdr, false); const e = this.pm.fromEquirectangular(this.hdr.texture); this.scene.environment = e.texture; this.envTex.value = e.texture; this.env?.dispose(); this.env = e }
  /** 量一種天色的六向環境光（開發用）：畫成小張全景、讀回來、依方向做餘弦加權平均 */
  probe(name: string) { const W = 128, H = 64, rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, type: THREE.FloatType }), d = new Float32Array(W * H * 4); this.paint(MOODS[name], rt, false); this.r.readRenderTargetPixels(rt, 0, 0, W, H, d); rt.dispose(); const o: number[] = []; for (let a = 0; a < 6; a++) { const s = [0, 0, 0]; let w = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const az = ((x + 0.5) / W - 0.5) * 2 * Math.PI, el = ((y + 0.5) / H - 0.5) * Math.PI, v = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], k = Math.max(0, v[a >> 1] * (a & 1 ? -1 : 1)) * Math.cos(el); w += k; for (let c = 0; c < 3; c++) s[c] += Math.min(d[(y * W + x) * 4 + c], 6) * k } o.push(...s.map((q) => +(q / w).toFixed(4))) } return o }
  private amb = [...Array(18).keys()].map(() => 0.3)
  name = 'dawn'
  private blendKeys: (keyof Mood)[] = []
  set(name: string, seconds = 0) { this.name = name; const m = MOODS[name]; if (seconds <= 0) { this.amb = this.ambOf(name).slice(); this.cur = { ...m }; this.paint(m, this.A, true); this.setEnv(m); this.apply(m); this.du.m.value = 0; this.t = 1; this.to = null; return }
    this.ambA = this.amb.slice(); this.ambB = this.ambOf(name); this.from = this.cur
    // 轉場只配置一次輸出陣列，避免修改共用天色或中途切換時的起點。
    this.blendKeys = Object.keys(this.cur) as (keyof Mood)[]
    this.cur = structuredClone(this.cur); this.to = m; this.t = 0; this.dur = seconds; this.paint(m, this.B, true) }
  update(dt: number, cam: THREE.Vector3) { this.dome.position.copy(cam); if (this.bolt > 0) { this.bolt = Math.max(0, this.bolt - dt * 3.2); const f = this.bolt * (0.6 + 0.4 * Math.sin(this.bolt * 40)); if (!this.to) { this.r.toneMappingExposure = this.cur.exp * (1 + f * 1.5); this.light.intensity = this.cur.sunI * (1 + f * 2.4); this.sunny() } } if (this.to) { const p = this.t; this.t = Math.min(1, this.t + dt / this.dur); const a = this.from!, b = this.to, k = this.t, o = this.cur as any; for (const key of this.blendKeys) {
      const v = a[key], end = b[key]
      if (Array.isArray(v)) { for (let j = 0; j < v.length; j++) o[key][j] = lerp(v[j], (end as number[])[j], k) }
      else o[key] = lerp(v!, end as number, k)
    } this.du.m.value = k; for (let i = 0; i < 18; i++) this.amb[i] = lerp(this.ambA[i], this.ambB[i], k); this.apply(this.cur); if (p < 0.5 && k >= 0.5) this.setEnv(b)
    if (k >= 1) { this.to = null;[this.A, this.B] = [this.B, this.A]; this.du.a.value = this.A.texture; this.du.b.value = this.B.texture; this.du.m.value = 0 } } }
}
