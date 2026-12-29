import * as THREE from 'three'
import { ATMOS_PARS, G } from './atmos'
import { windAt } from './wind'
import { surfaceAt } from './terrain'

/** 最後一道畫面處理：速度徑向模糊、色調映射、色彩調整、暗角、鏡頭雨滴 */
export class Post {
  rt: THREE.WebGLRenderTarget; mat: THREE.ShaderMaterial; private sc = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  constructor(private r: THREE.WebGLRenderer, samples: number) {
    const float = r.extensions.has('EXT_color_buffer_float')
    const half = r.extensions.has('EXT_color_buffer_half_float')
    this.rt = new THREE.WebGLRenderTarget(4, 4, {
      ...(float ? { type: THREE.UnsignedInt101111Type as any, format: THREE.RGBFormat }
        : { type: half ? THREE.HalfFloatType : THREE.UnsignedByteType }),
      depthBuffer: true, resolveDepthBuffer: false, storeMultisampledDepthBuffer: false,
    })
    this.samples(samples)
    this.mat = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { t: { value: this.rt.texture }, uBlur: { value: 0 }, uC: { value: new THREE.Vector2(.5, .5) }, uExp: { value: 1 }, uSat: { value: 1 }, uVig: { value: .3 }, uFade: { value: 0 }, uDim: { value: 0 }, uTaps: { value: 8 }, uAsp: { value: 1 }, uSlow: { value: 0 }, uRed: { value: 0 }, uTime: G.uTime, uWet: G.uWet, tNoise: G.tNoise, uRush: { value: 0 } },
      vertexShader: `varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: `uniform sampler2D t, tNoise; uniform vec2 uC; uniform float uBlur, uExp, uSat, uVig, uFade, uDim, uTaps, uAsp, uSlow, uRed, uTime, uWet, uRush; varying vec2 u;
#include <tonemapping_pars_fragment>
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 q = u, d = u - uC; float r = length(d * vec2(uAsp, 1.0));
  if (uWet > .5) { vec4 n = texture2D(tNoise, u * vec2(uAsp, 1.0) * 1.7 + vec2(0.0, uTime * .02)); float w = smoothstep(.74, .80, n.b) * smoothstep(.2, .7, r); q += (n.rg - .5) * w * .05; }
  vec3 c = vec3(0.0); float k = uBlur * smoothstep(.10, .85, r);
  if (k > .002) { float j = h(gl_FragCoord.xy + fract(uTime) * 61.0), s = 0.0; for (int i = 0; i < 12; i++) { if (float(i) >= uTaps) break; float a = (float(i) + j) / uTaps; float w = 1.0 - a * .5; c += texture2D(t, q - d * a * k).rgb * w; s += w; } c /= s; }
  else c = texture2D(t, q).rgb;
  c = min(c, vec3(60.0)) * uExp;
  float l = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(l), c, uSat), 0.0);
  c = AgXToneMapping(c);
  c = mix(c, c * c * (3.0 - 2.0 * c), .42);                       // AgX 偏平，補一點對比
  l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.22);
  c *= 1.0 - (uVig + uSlow * .25) * smoothstep(.35, 1.05, r);
  c = mix(c, c * vec3(1.0, .42, .36), uRed * smoothstep(.2, .8, r));
  if (uRush > .02) {   // 俯衝：畫面邊緣往外掠過的風線
    vec2 e = d * vec2(uAsp, 1.0); float a = atan(e.y, e.x) * 15.0, k0 = floor(a), n = h(vec2(k0, 7.0)), sp = fract(uTime * (1.3 + n * 1.5) + h(vec2(k0, 3.0))), r0 = mix(.34, 1.15, sp), len = .10 + .22 * n;
    float w = smoothstep(.5, .12, abs(fract(a) - .5) * r / max(r0, .3) * 2.6), s2 = smoothstep(r0 - len, r0, r) * smoothstep(r0 + .015, r0, r);
    c += vec3(.80, .88, .96) * w * s2 * step(.71, n) * smoothstep(.45, .73, r) * uRush * .46; }
  c = mix(c, vec3(0.0), uDim); c = mix(c, vec3(.94, .95, .96), uFade);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (h(gl_FragCoord.xy) - .5) / 255.0;
}`,
    })
    this.mat.uniforms.toneMappingExposure = { value: 1 }; this.mat.toneMapped = false
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2))
    const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; this.sc.add(m)
  }
  private maxSamples = 4
  samples(n: number) {
    const rt = this.rt, r = this.r, gl = r.getContext()
    const samples = rt.texture.type === THREE.UnsignedByteType ? 0 : Math.min(n, this.maxSamples)
    if (rt.samples !== samples) { rt.dispose(); rt.samples = samples }
    const old = r.getRenderTarget()
    // 擴充存在也不保證這個顏色格式可用多重取樣。只在初始化及切畫質時檢查。
    const usable = () => {
      try {
        r.setRenderTarget(rt)
        return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
      } finally { r.setRenderTarget(old) }
    }
    if (usable()) return
    this.maxSamples = 0
    if (rt.samples) { rt.dispose(); rt.samples = 0; if (usable()) return }
    rt.dispose()
    rt.texture.type = THREE.UnsignedByteType
    rt.texture.format = THREE.RGBAFormat
    if (!usable()) throw Error('Framebuffer unavailable')
  }
  size(w: number, h: number) { this.rt.setSize(w, h); this.mat.uniforms.uAsp.value = w / h }
  render(scene: THREE.Scene, cam: THREE.Camera) {
    const r = this.r; r.setRenderTarget(this.rt); r.render(scene, cam); this.calls = r.info.render.calls; this.tris = r.info.render.triangles
    r.setRenderTarget(null); r.render(this.sc, this.cam)
  }
  calls = 0; tris = 0
}

const CAP = 428
/** 柔性粒子：0 羽毛 1 水花/霧 2 塵 3 葉 4 飄種子（跟著風場走，讓上升氣流看得見） */
export class Particles {
  mesh: THREE.Mesh; private a = new Float32Array(CAP * 9); private ib: THREE.InstancedInterleavedBuffer; private P: { p: THREE.Vector3; v: THREE.Vector3; t: number; life: number; s: number; k: number; r: number; w: number; c: number; /** 這顆粒子身邊的風 */ u: THREE.Vector3; n: number }[] = []; private i = 0; private active = false
  seeds: { p: THREE.Vector3; r: number; u: THREE.Vector3; n: number }[] = []; /** 路上要碰的發亮羽毛 */ motes: { p: THREE.Vector3; on: boolean; t: number }[] = []
  constructor() {
    for (let i = 0; i < CAP - 98; i++) this.P.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), t: 9, life: 1, s: 0, k: 0, r: 0, w: 0, c: 1, u: new THREE.Vector3(), n: i & 3 })
    for (let i = 0; i < 90; i++) this.seeds.push({ p: new THREE.Vector3(1e5, 0, 0), r: Math.random() * 6, u: new THREE.Vector3(), n: i & 3 })
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv)
    this.ib = new THREE.InstancedInterleavedBuffer(this.a, 9); this.ib.setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('aP', new THREE.InterleavedBufferAttribute(this.ib, 4, 0)); g.setAttribute('aK', new THREE.InterleavedBufferAttribute(this.ib, 4, 4)); g.setAttribute('aC', new THREE.InterleavedBufferAttribute(this.ib, 1, 8)); g.instanceCount = 0
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...G }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aP, aK; attribute float aC; varying vec2 vU; varying vec4 vK; varying vec3 vW; varying float vC;
void main(){ vec3 f = normalize(cameraPosition - aP.xyz), r = normalize(cross(vec3(0.0,1.0,0.0), f)), u = cross(f, r); float c = cos(aK.x), s = sin(aK.x); vec2 p = position.xy; if (aK.y < .5) p.x *= .42 * (.35 + .65 * abs(cos(aK.x * 1.7 + 1.0))); p = mat2(c, -s, s, c) * p; vW = aP.xyz + (r * p.x + u * p.y) * aP.w; vU = uv; vK = aK; vC = aC; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
      fragmentShader: `varying vec2 vU; varying vec4 vK; varying vec3 vW; varying float vC; ${ATMOS_PARS}
void main(){ vec2 q = vU * 2.0 - 1.0; float a = 0.0; vec3 c = vec3(.8); float k = vK.y;
  if (k < .5) { float w = .92 * sqrt(max(0.0, 1.0 - pow(abs(q.y), 2.6))) * (.55 + .45 * smoothstep(-1.0, .2, q.y)); a = smoothstep(w, w - .25, abs(q.x)) * (.82 + .18 * sin((q.y - abs(q.x) * .7) * 40.0)); c = mix(vec3(.42, .45, .50), vec3(.80, .81, .83), smoothstep(.2, -.6, q.y)) * vC; c *= 1.0 - .4 * smoothstep(.10, .0, abs(q.x)); }
  else if (k < 1.5) { a = exp(-dot(q, q) * 3.2) * .55 * (texture2D(tNoise, vU * .4 + vK.x).b * 1.3); c = vec3(.92, .95, .98); }
  else if (k < 2.5) { a = exp(-dot(q, q) * 3.0) * .4 * texture2D(tNoise, vU * .35 + vK.x).g; c = vec3(.45, .40, .32); }
  else if (k < 3.5) { a = smoothstep(.95, .8, length(q * vec2(1.7, 1.0))); c = mix(vec3(.16, .20, .06), mix(vec3(.62, .30, .05), vec3(.45, .12, .03), fract(vK.x * 3.1)), uSeason.y) * vC; }
  else if (k > 4.5) { vec2 z = vec2(q.x + q.y * q.y * .10, q.y) * vec2(2.7, 1.12); float w = .80 * sqrt(max(0.0, 1.0 - pow(abs(z.y), 2.4))) * (.6 + .4 * smoothstep(-1.0, .3, z.y)), f = smoothstep(w, w - .22, abs(z.x)); float gl = exp(-dot(q, q) * 4.2); a = max(f * .96, gl * .62);
    c = mix(vec3(1.0, .74, .34), vec3(1.0, .95, .82) * (.86 + .14 * sin((z.y - abs(z.x) * .7) * 34.0)) * (1.0 - .35 * smoothstep(.09, .0, abs(z.x))), f); gl_FragColor = vec4(applyAtmos(c * (uAmbSky * .9 + 1.0), (vW - cameraPosition) * .35, cameraPosition), a * vK.z); if (gl_FragColor.a < .01) discard; return; }
  else { a = exp(-dot(q, q) * 9.0) * .85 + .22 * smoothstep(1.0, .2, length(q)) * step(.86, fract(atan(q.y, q.x) * 2.2)); c = vec3(.95, .95, .9); }
  vec3 L = uSunCol * .30 * auxAt(vW.xz).r + uAmbSky * .75; gl_FragColor = vec4(applyAtmos(c * L, vW - cameraPosition, cameraPosition), a * vK.z); if (gl_FragColor.a < .01) discard; }`,
    }))
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 8
  }
  emit(k: number, p: THREE.Vector3, v: THREE.Vector3, n: number, spread: number, size: number, life: number, c = 1) {
    this.active = true
    for (let i = 0; i < n; i++) { const q = this.P[this.i = (this.i + 1) % this.P.length]; q.p.copy(p).add(R3(spread * .12)); q.v.copy(v).add(R3(spread)); q.t = 0; q.life = life * (.6 + Math.random() * .8); q.s = size * (.5 + Math.random()); q.k = k; q.r = Math.random() * 6; q.w = (Math.random() - .5) * 9; q.c = c * (.7 + Math.random() * .5) }
  }
  private used = 0
  private put(p: THREE.Vector3, s: number, r: number, k: number, al: number, c: number) { const a = this.a, o = this.used++ * 9; a[o] = p.x; a[o + 1] = p.y; a[o + 2] = p.z; a[o + 3] = s; a[o + 4] = r; a[o + 5] = k; a[o + 6] = al; a[o + 7] = 0; a[o + 8] = c }
  update(dt: number, t: number, cam: THREE.Vector3, fwd: THREE.Vector3, seedAmt: number) {
    this.used = 0
    if (this.active) {
      this.active = false
      for (const q of this.P) {
        if (q.t >= q.life) continue; this.active = true; q.t += dt
        if (q.t <= dt || (q.n = (q.n + 1) & 3) === 0) q.u.copy(windAt(q.p, t).v); const drag = q.k === 0 || q.k === 3 ? 2.4 : 1.6, w = q.u, e = 1 - Math.exp(-drag * dt);   // 風四格算一次就夠
        q.v.x += (w.x - q.v.x) * e; q.v.z += (w.z - q.v.z) * e; q.v.y += (w.y - (q.k === 0 ? .9 : q.k === 1 ? 2.5 : q.k === 3 ? 1.6 : .2) - q.v.y) * e
        q.p.addScaledVector(q.v, dt); q.r += q.w * dt; const l = q.t / q.life; this.put(q.p, q.s * (q.k === 1 || q.k === 2 ? 1 + l * 3 : 1), q.r, q.k, Math.min(1, (1 - l) * 3) * (q.k === 1 || q.k === 2 ? 1 - l : 1), q.c)
      }
    }
    for (const q of this.motes) if (q.on) { const d = q.p.distanceTo(cam); tmp.copy(q.p); tmp.y += Math.sin(t * 1.7 + q.p.x) * .25; this.put(tmp, Math.max(1.15, d * .062) * Math.min(1, q.t * 3), Math.sin(t * 1.3 + q.p.z) * .5 + .3, 5, 1, 1) }
    if (seedAmt > 0) for (const s of this.seeds) {
      const d = s.p.distanceTo(cam); if (d > 62 || tmp.copy(s.p).sub(cam).dot(fwd) < -8) { s.p.copy(cam).addScaledVector(fwd, 14 + Math.random() * 42).add(R3(30)); const g = surfaceAt(s.p.x, s.p.z) + 1; if (s.p.y < g) s.p.y = g }
      if ((s.n = (s.n + 1) & 3) === 0) s.u.copy(windAt(s.p, t).v); s.p.addScaledVector(s.u, dt); s.r += dt; this.put(s.p, .16, s.r, 4, seedAmt * Math.min(1, d / 9) * Math.min(1, (62 - d) / 20), 1)
    }
    const n = this.used, g = this.mesh.geometry as THREE.InstancedBufferGeometry; if (!n && !this.mesh.visible) return; g.instanceCount = n; this.mesh.visible = n > 0; this.ib.clearUpdateRanges(); this.ib.addUpdateRange(0, n * 9); this.ib.needsUpdate = true
  }
}
const tmp = new THREE.Vector3(), rv = new THREE.Vector3(); const R3 = (s: number) => rv.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(s * 2)

/** 雨：鏡頭周圍循環的線段，依相對速度拉長傾斜 */
export function makeRain(n = 1500) {
  const p = new Float32Array(n * 6), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const a = [Math.random(), Math.random(), Math.random()]; p.set(a, i * 6); p.set(a, i * 6 + 3); s[i * 2] = 0; s[i * 2 + 1] = 1 }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('e', new THREE.BufferAttribute(s, 1))
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...G, uRel: { value: new THREE.Vector3(0, -9, 0) }, uOff: { value: new THREE.Vector3() }, uA: { value: 0 } }, vertexShader: `attribute float e; uniform vec3 uRel, uOff; varying float vA; void main(){ vec3 B = vec3(26.0, 18.0, 26.0); vec3 p = (fract(position + uOff / B) - .5) * B; vec3 w = cameraPosition + p - uRel * e * .028; vA = (1.0 - e * .8) * smoothstep(13.0, 5.0, length(p)) * smoothstep(.6, 2.0, length(p)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`, fragmentShader: `uniform float uA; uniform vec3 uHorizon; varying float vA; void main(){ gl_FragColor = vec4(uHorizon * 1.6, vA * uA * .42); }` })
  const l = new THREE.LineSegments(g, m); l.frustumCulled = false; l.renderOrder = 9; l.visible = false
  return { mesh: l, update(dt: number, vel: THREE.Vector3, amt: number) { l.visible = amt > .02; m.uniforms.uA.value = amt; const r = m.uniforms.uRel.value as THREE.Vector3; r.set(9 - vel.x, -10 - vel.y, 1.5 - vel.z); (m.uniforms.uOff.value as THREE.Vector3).addScaledVector(r, dt) } }
}

/** 雪：鏡頭周圍循環飄落的雪片 */
export function makeSnow(n = 900) {
  const p = new Float32Array(n * 3).map(() => Math.random()), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3))
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...G, uOff: { value: new THREE.Vector3() }, uH: { value: 400 }, uA: { value: 0 } }, vertexShader: `uniform vec3 uOff; uniform float uTime, uH; varying float vA; void main(){ vec3 B = vec3(30.0, 22.0, 30.0); vec3 q = position; vec3 p = (fract(q + uOff / B) - .5) * B; p.x += sin(uTime * 1.3 + q.y * 40.0) * .5; p.z += cos(uTime * 1.1 + q.x * 40.0) * .5; float d = length(p); vA = smoothstep(15.0, 9.0, d) * smoothstep(.8, 2.4, d); vec4 mv = viewMatrix * vec4(cameraPosition + p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp((.030 + .035 * fract(q.z * 91.0)) * uH * projectionMatrix[1][1] / max(-mv.z, .5), 1.5, 26.0); }`, fragmentShader: `uniform float uA; uniform vec3 uAmbSky, uSunCol; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.0; gl_FragColor = vec4(uAmbSky * 1.15 + uSunCol * .12, exp(-r * r * 3.2) * vA * uA); if (gl_FragColor.a < .02) discard; }` })
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 9; o.visible = false; const w = new THREE.Vector3()
  return { mesh: o, update(dt: number, vel: THREE.Vector3, amt: number, h: number) { o.visible = amt > .02; m.uniforms.uA.value = amt; m.uniforms.uH.value = h * .5; (m.uniforms.uOff.value as THREE.Vector3).addScaledVector(w.set(2.4 - vel.x, -1.5 - vel.y, .6 - vel.z), dt) } }
}

/** 指路的風：幾條淡淡的氣流從身邊流向目標 */
export class Breeze {
  mesh: THREE.Mesh; private u = { p0: { value: new THREE.Vector3() }, p1: { value: new THREE.Vector3() }, p2: { value: new THREE.Vector3() }, uA: { value: 0 }, uT: { value: 0 } }; private a = 0
  constructor(n = 11, seg = 22) {
    const p: number[] = [], id: number[] = [], ix: number[] = []; for (let k = 0; k < n; k++) for (let i = 0; i <= seg; i++) for (const m of [-1, 1]) { p.push(i / seg, m, 0); id.push(k, (k * .618) % 1) } for (let k = 0; k < n; k++) for (let i = 0; i < seg; i++) { const o = k * (seg + 1) * 2 + i * 2; ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aI', new THREE.Float32BufferAttribute(id, 2)); g.setIndex(ix)
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...G, ...this.u }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec2 aI; uniform vec3 p0, p1, p2; uniform float uT; varying float vA, vS;
vec3 at(float t, float k){ vec3 b = mix(mix(p0, p1, t), mix(p1, p2, t), t), d = normalize(mix(p1 - p0, p2 - p1, t) + vec3(1e-4)), r = normalize(vec3(-d.z, 0.0, d.x)), u = cross(r, d);
  float a = k * 2.4, w = sin(t * 9.0 + k * 1.7 + uT * .8), sp = 1.0 - .55 * t; return b + r * (cos(a) * (2.2 + mod(k, 4.0) * 1.1) * sp + w * .55) + u * (sin(a) * (1.3 + mod(k, 3.0) * .7) * sp + cos(t * 7.0 + k) * .4); }
void main(){ float k = aI.x, c = fract(uT * (.20 + .09 * aI.y) + aI.y), len = .13, h = mix(-len, 1.0, c), t = clamp(h + position.x * len, 0.0, 1.0); vec3 q = at(t, k), e = at(min(t + .01, 1.01), k), d = normalize(e - q), v = normalize(cross(d, normalize(cameraPosition - q)));
  float dist = distance(cameraPosition, q); q += v * position.y * max(.03, dist * .0034) * sin(position.x * 3.1416); vS = position.y; vA = sin(position.x * 3.1416) * smoothstep(0.0, .12, t) * smoothstep(1.0, .75, t) * smoothstep(1.6, 4.0, dist); gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }`,
      fragmentShader: `uniform float uA; uniform vec3 uHorizon, uSunCol; varying float vA, vS; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uHorizon, .3) * 2.0 + uSunCol * .1, vA * uA * (1.0 - vS * vS * .6)); if (gl_FragColor.a < .008) discard; }`,
    })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; this.mesh.visible = false
  }
  off() { this.a = 0; this.mesh.visible = false }
  update(dt: number, p: THREE.Vector3, v: THREE.Vector3, to: THREE.Vector3, amt: number) {
    this.a += (amt - this.a) * (1 - Math.exp(-2.5 * dt)); this.u.uA.value = this.a * .8; this.u.uT.value += dt; this.mesh.visible = this.a > .02; if (!this.mesh.visible) return
    const d = p.distanceTo(to), L = Math.min(d, 120); tmp.copy(v).normalize(); this.u.p0.value.copy(p).addScaledVector(tmp, 1.5); this.u.p1.value.copy(p).addScaledVector(tmp, L * .42); this.u.p2.value.copy(to).sub(p).multiplyScalar(L / Math.max(d, 1)).add(p); this.u.p2.value.y = Math.max(this.u.p2.value.y, surfaceAt(this.u.p2.value.x, this.u.p2.value.z) + 8)
  }
}

/** 翼尖拉出的兩條淡淡氣流：背景再暗也看得出自己在哪裡 */
export class Wake {
  mesh: THREE.Mesh; private P: { p: THREE.Vector3; t: number }[][]; private count = [0, 0]; private pos: Float32Array; private al: Float32Array; private amt = 0; private t = 0
  constructor(private n = 16) {
    this.P = [0, 1].map(() => Array.from({ length: n }, () => ({ p: new THREE.Vector3(), t: 0 })))
    const g = new THREE.BufferGeometry(), ix: number[] = []; this.pos = new Float32Array(n * 4 * 3); this.al = new Float32Array(n * 4 * 2)
    for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const o = (k * n + i) * 2; this.al[o * 2 + 1] = -1; this.al[o * 2 + 3] = 1; if (i < n - 1) ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2) }
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aA', new THREE.BufferAttribute(this.al, 2).setUsage(THREE.DynamicDrawUsage)); g.setIndex(ix)
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...G }, vertexShader: `attribute vec2 aA; varying vec2 vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uHorizon, uSunCol; varying vec2 vA; void main(){ float a = vA.x * (1.0 - vA.y * vA.y); if (a < .006) discard; gl_FragColor = vec4(mix(uHorizon, vec3(1.0), .6) * 1.15 + uSunCol * .06, a); }` }))
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; this.mesh.visible = false
  }
  off() { this.count[0] = this.count[1] = 0; this.amt = 0; this.mesh.visible = false }
  update(dt: number, L: THREE.Vector3, R: THREE.Vector3, cam: THREE.Vector3, amt: number) {
    this.t += dt; this.amt += (amt - this.amt) * (1 - Math.exp(-5 * dt)); const n = this.n; this.mesh.visible = this.amt > .02
    for (let k = 0; k < 2; k++) {
      const Q = this.P[k], h = k ? R : L; let count = this.count[k]
      while (count && (this.t - Q[count - 1].t > .5 || count >= n)) count--
      if (!count || Q[0].p.distanceToSquared(h) > .012) {
        const q = Q[count]; for (let i = count++; i > 0; i--) Q[i] = Q[i - 1]
        Q[0] = q; q.t = this.t
      }
      Q[0].p.copy(h); this.count[k] = count
      if (!this.mesh.visible) continue
      for (let i = 0; i < n; i++) {
        const q = Q[Math.min(i, count - 1)], a = Q[Math.max(0, Math.min(i, count - 1) - 1)].p, b = Q[Math.min(i + 1, count - 1)].p, v = (k * n + i) * 2, d = q.p.distanceTo(cam)
        W1.copy(a).sub(b); W2.copy(cam).sub(q.p); W1.cross(W2); const l = W1.length() || 1, s = Math.min(1, q.p.distanceTo(h) / .95), w = .005 + .016 * s + d * .0008; W1.multiplyScalar(w / l)
        this.pos[v * 3] = q.p.x + W1.x; this.pos[v * 3 + 1] = q.p.y + W1.y; this.pos[v * 3 + 2] = q.p.z + W1.z; this.pos[v * 3 + 3] = q.p.x - W1.x; this.pos[v * 3 + 4] = q.p.y - W1.y; this.pos[v * 3 + 5] = q.p.z - W1.z
        const o = i >= count ? 0 : this.amt * (1 - s) * (1 - s) * Math.min(1, Math.max(0, (d - .4) / .8)) * Math.min(1, s * 14 + .1); this.al[v * 2] = this.al[v * 2 + 2] = o
      }
    }
    if (!this.mesh.visible) return
    const g = this.mesh.geometry; g.attributes.position.needsUpdate = true; g.attributes.aA.needsUpdate = true
  }
}
const W1 = new THREE.Vector3(), W2 = new THREE.Vector3()
