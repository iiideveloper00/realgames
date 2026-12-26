import * as THREE from 'three'
import { ATMOS_PARS, G } from './atmos'
import { heightAt, world } from './terrain'
import { rng } from '../core/math'

export const CLOUD_BASE = 900
const cirrus = /* glsl */ `
vec3 withClouds(vec3 c, vec3 d, float lod){
  if (d.y < .015) return c;
  vec2 p = d.xz / (d.y + .10);
  vec2 w = uWind * uTime * .0016;
  // 高空卷雲
  float a = texture2D(tNoise, p * vec2(.055, .10) + w).r, b = texture2D(tNoise, p * vec2(.16, .30) - w * .6).g, e = texture2D(tNoise, p * .6 + w).b;
  float cir = smoothstep(.50, .86, a * .62 + b * .34 + e * .12) * smoothstep(.02, .3, d.y);
  float s = max(dot(d, uSunDir), 0.0);
  c = mix(c, mix(uHorizon * 1.25, uSunCol * .42, .35 + .5 * pow(s, 6.0)), cir * .50 * (1.0 - uStorm));
  // 暴風雨：低垂翻滾的雨層雲
  if (uStorm > .01) {
    vec2 q = d.xz / (d.y + .16) * .13;
    float n = texture2D(tNoise, q + w * 3.0).r * .55 + texture2D(tNoise, q * 2.7 - w * 4.0).g * .3 + texture2D(tNoise, q * 7.0 + w * 5.0).b * .15;
    vec3 k = mix(vec3(.115, .135, .16), vec3(.46, .50, .53), smoothstep(.30, .72, n)) + vec3(.9, .95, 1.1) * uFlash * smoothstep(.35, .7, n);
    c = mix(c, k, uStorm * smoothstep(.0, .20, d.y));
  }
  return c;
}`

export function makeSky() {
  const m = new THREE.ShaderMaterial({
    uniforms: { ...G }, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `varying vec3 vD; ${ATMOS_PARS}
${cirrus}
void main(){ vec3 d = normalize(vD); vec3 c = skyBase(d);
  float s = dot(d, uSunDir);
  c = withClouds(c, d, 0.0);
  float disc = smoothstep(.99985, .99995, s) * 20.0 + pow(max(s, 0.0), 2600.0) * 1.1;
  c += uSunCol * disc * (1.0 - uStorm) * smoothstep(-.02, .02, d.y);
  if (d.y < 0.0) c = fogColor3(d);
  gl_FragColor = vec4(c, 1.0); }`,
  })
  const s = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), m)
  s.frustumCulled = false; s.renderOrder = 5
  return s
}

/** 海：以鏡頭為中心的同心網格，近處有真的起伏，遠處靠法線 */
export function makeSea(quality: number) {
  const seg = quality > 1 ? 128 : 88, rings = quality > 1 ? 84 : 58
  const pos: number[] = [0, 0, 0], idx: number[] = []
  for (let r = 0; r < rings; r++) { const R = 1.2 * Math.pow(18000 / 1.2, Math.pow(r / (rings - 1), .82)); for (let i = 0; i < seg; i++) { const a = (i + (r & 1) * .5) / seg * Math.PI * 2; pos.push(Math.cos(a) * R, 0, Math.sin(a) * R) } }
  for (let i = 0; i < seg; i++) idx.push(0, 1 + (i + 1) % seg, 1 + i)
  for (let r = 0; r < rings - 1; r++) for (let i = 0; i < seg; i++) { const a = 1 + r * seg + i, b = 1 + r * seg + (i + 1) % seg, c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx)
  const m = new THREE.ShaderMaterial({
    uniforms: { ...G, uC: { value: new THREE.Vector2() }, uAmp: { value: 1 } },
    vertexShader: `uniform vec2 uC; uniform float uTime, uAmp; uniform sampler2D tAux; varying vec3 vW; varying float vCrest;
vec3 gw(vec2 p, vec2 d, float L, float A, float sp){ float k = 6.28318 / L; float f = k * (dot(d, p) - sp * uTime); return vec3(d.x * A * cos(f), A * sin(f), d.y * A * cos(f)); }
void main(){ vec2 p = position.xz + uC; float r = length(position.xz);
  float fade = 1.0 - smoothstep(250.0, 1400.0, r);
  vec3 o = gw(p, normalize(vec2(1.0, .22)), 46.0, .55, 8.4) + gw(p, normalize(vec2(.8, -.5)), 27.0, .30, 6.4) + gw(p, normalize(vec2(.6, .75)), 14.5, .15, 4.7) + gw(p, normalize(vec2(1.0, -.1)), 8.0, .075, 3.5);
  vec2 au = clamp(p / 8192.0 + .5, 0.0, 1.0); float dep = p.x < -4090.0 ? 40.0 : 32.0 - texture2D(tAux, au).b * 64.0;   // 水淺的地方浪就平
  o *= uAmp * fade * smoothstep(3.5, 15.0, dep); vCrest = o.y; vW = vec3(p.x, 0.0, p.y) + o;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: `varying vec3 vW; varying float vCrest; uniform sampler2D tWaterN; uniform float uAmp;
${ATMOS_PARS}
${cirrus}
void main(){
  vec3 ray = vW - cameraPosition; float dist = length(ray); vec3 V = -ray / dist;
  vec2 u = vW.xz; float t = uTime;
  vec2 n1 = texture2D(tWaterN, u * .021 + vec2(-t * .028, t * .004)).xy * 2.0 - 1.0;
  vec2 n2 = texture2D(tWaterN, u.yx * vec2(-.047, .047) + vec2(t * .012, -t * .042)).yx * 2.0 - 1.0;
  vec2 n3 = texture2D(tWaterN, u * .0043 + vec2(-t * .006, 0.0)).xy * 2.0 - 1.0;
  vec2 n4 = texture2D(tWaterN, u * .19 + vec2(-t * .12, t * .05)).xy * 2.0 - 1.0;
  float far = smoothstep(150.0, 2600.0, dist);
  vec2 n = n1 * mix(.34, .10, far) + n2 * mix(.26, .05, far) + n3 * mix(.16, .22, far) + n4 * .22 * exp(-dist * .02);
  n *= .62 * mix(1.0, 1.55, uStorm);
  vec3 N = normalize(vec3(n.x, 1.0, n.y));
  // 遠處法線平均後等於變粗糙：把反射方向抬高
  vec3 R = reflect(-V, N); R.y = abs(R.y) + .05 * far; R = normalize(R);
  float f0 = .02, ndv = max(dot(N, V), 0.0);
  float fr = f0 + (1.0 - f0) * pow(1.0 - ndv, 5.0); fr = min(fr, mix(.9, .52, far));
  vec3 refl = skyBase(R); refl = mix(refl, withClouds(refl, R, 1.0), .8);
  // 水色：外海深藍綠，靠岸變淺
  vec4 ax = auxAt(u); float h = ax.b * 64.0 - 32.0; float out_ = step(-4090.0, u.x);
  float depth = mix(60.0, max(-h, 0.0), out_);
  float shal = exp(-depth * .22);
  float cs = cloudShade(u); float lit = mix(1.0, ax.r, out_) ;
  vec3 light = uSunCol * max(uSunDir.y, 0.0) * cs * lit * .42 + uAmbSky * .8;
  vec3 deep = vec3(.006, .032, .045), sh = vec3(.05, .19, .17);
  vec3 body = mix(deep, sh, shal * .8) * light * 1.5;
  body += vec3(.01, .09, .075) * light * smoothstep(.1, 1.1, vCrest) * .8;
  vec3 col = mix(body, refl * mix(.8, 1.0, cs), fr);
  // 太陽碎光
  vec3 H = normalize(V + uSunDir); float nh = max(dot(N, H), 0.0);
  float gl = pow(nh, mix(520.0, 170.0, far)) * mix(5.0, 1.5, far);
  float spk = texture2D(tNoise, u * .9 + t * .05).b; gl *= mix(.35 + 1.5 * spk, 1.0, smoothstep(30.0, 300.0, dist));
  col += uSunCol * gl * cs * lit * (1.0 - uStorm);
  // 浪花：岸邊推進的浪帶＋開闊海面的白沫
  float fn = texture2D(tNoise, u * .045 + n1 * .05).b * .6 + texture2D(tNoise, u * .17 - t * .015).g * .4;
  float band = sin(depth * 1.05 + t * .85 + texture2D(tNoise, u * .006).r * 9.0) * .5 + .5;
  float foam = smoothstep(.40, .75, fn + band * .28 * exp(-depth * .09) + exp(-depth * .55) * .42 - .06 * depth * .2) * exp(-depth * .13) * out_;
  float caps = smoothstep(mix(.70, .60, uStorm), mix(.80, .76, uStorm), texture2D(tNoise, u * vec2(.012, .03) + vec2(-t * .011, 0.0)).b * .62 + fn * .32 + vCrest * .07) * mix(.55, .82, uStorm) * (1.0 - far * .65) * (1.0 - .8 * smoothstep(260.0, 620.0, cameraPosition.y - 0.0));   // 飛很高時收掉，免得看到重複花紋
  foam = clamp(max(foam, caps), 0.0, 1.0);
  col = mix(col, (uSunCol * max(uSunDir.y, .1) * lit * cs * .5 + uAmbSky) * .78, foam * .88);
  gl_FragColor = vec4(applyAtmos(col, ray, cameraPosition), 1.0); }`,
  })
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 2
  return mesh
}

/** 河：沿谷底的水面帶，交給地形自己切出河岸 */
export function makeRiver() {
  const L = world.river.filter(p => p[0] > -1440), pts: number[][] = []
  // 平滑中心線，水位只准往下游變低
  for (let i = 0; i < L.length; i++) { let z = 0, w = 0; for (let k = -3; k <= 3; k++) { const q = L[Math.min(Math.max(i + k, 0), L.length - 1)]; z += q[1]; w++ } pts.push([L[i][0], z / w, Math.max(L[i][2] - .15, .22)]) }
  const pos: number[] = [], uv: number[] = [], idx: number[] = []; let s = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, pts.length - 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz)
    if (i) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    for (let k = 0; k < 5; k++) { const o = (k / 4 - .5) * 96; pos.push(pts[i][0] - dz / l * o, pts[i][2], pts[i][1] + dx / l * o); uv.push(o, s) }
    if (i) for (let k = 0; k < 4; k++) { const q = (i - 1) * 5 + k; idx.push(q, q + 1, q + 5, q + 1, q + 6, q + 5) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx)
  const m = new THREE.ShaderMaterial({
    uniforms: { ...G }, side: THREE.DoubleSide, transparent: true, depthWrite: false,
    vertexShader: `varying vec3 vW; varying vec2 vU; void main(){ vW = position; vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vW; varying vec2 vU; uniform sampler2D tWaterN; ${ATMOS_PARS}
void main(){ vec3 ray = vW - cameraPosition; float dist = length(ray); vec3 V = -ray / dist; float t = uTime;
  vec2 n = (texture2D(tWaterN, vU * vec2(.05, .025) + vec2(0.0, t * .05)).xy + texture2D(tWaterN, vU * vec2(.13, .07) + vec2(.3, t * .11)).xy - 1.0) * .35 * exp(-dist * .0012);
  vec3 N = normalize(vec3(n.x, 1.0, n.y)); vec3 R = reflect(-V, N); R.y = abs(R.y);
  float fr = .025 + .75 * pow(1.0 - max(dot(N, V), 0.0), 5.0); vec4 ax = auxAt(vW.xz); float cs = cloudShade(vW.xz);
  vec3 light = uSunCol * max(uSunDir.y, 0.0) * ax.r * cs * .4 + uAmbSky * .8;
  float mouth = smoothstep(200.0, 620.0, vU.y), edge = smoothstep(6.0, 30.0, abs(vU.x)) * mouth;
  vec3 col = mix(mix(vec3(.022, .062, .055), vec3(.10, .13, .09), edge) * light * 1.35, skyBase(R) * .85, fr);
  float fo = texture2D(tNoise, vU * vec2(.05, .012) + vec2(0.0, t * .03)).b * .6 + texture2D(tNoise, vU * vec2(.2, .05) + vec2(0.0, t * .08)).g * .4;
  float rap = smoothstep(.45, .75, texture2D(tNoise, vec2(.5, vU.y * .0011)).r); // 有些河段是急流
  col = mix(col, light * .55, smoothstep(.60 - rap * .1, .74, fo) * (.25 + .65 * rap));
  col += uSunCol * pow(max(dot(N, normalize(V + uSunDir)), 0.0), 380.0) * 2.5 * ax.r * cs;
  gl_FragColor = vec4(applyAtmos(col, ray, cameraPosition), mouth); }`,
  })
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 2
  return mesh
}

export interface Thermal { x: number; z: number; r: number; w: number; top: number }
/** 積雲：體積感來自雲圖；熱氣流的上方一定有一朵，玩家可以看雲找氣流 */
export class Clouds {
  mesh: THREE.Mesh; private data: Float32Array; private attr: THREE.InstancedBufferAttribute; private base: number[][] = []
  constructor(tex: THREE.Texture, thermals: Thermal[]) {
    const r = rng(77), L = this.base
    for (const t of thermals) L.push([t.x, CLOUD_BASE + 40 + r() * 40, t.z, 330 + t.r * 1.6, Math.floor(r() * 2) * 2, r()])
    for (let i = 0; i < 46; i++) { const a = r() * 6.283, d = 3600 + Math.sqrt(r()) * 8000; L.push([Math.cos(a) * d, CLOUD_BASE + 60 + r() * 420, Math.sin(a) * d, 560 + r() * 1100, [0, 2, 0, 3][Math.floor(r() * 4)], r()]) }
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv)
    this.data = new Float32Array(L.length * 6); const ib = new THREE.InstancedInterleavedBuffer(this.data, 6); ib.setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('aP', new THREE.InterleavedBufferAttribute(ib, 4, 0)); g.setAttribute('aK', new THREE.InterleavedBufferAttribute(ib, 2, 4)); this.attr = ib as any
    g.instanceCount = L.length
    const m = new THREE.ShaderMaterial({
      uniforms: { ...G, tC: { value: tex } }, transparent: true, depthWrite: false,
      vertexShader: `attribute vec4 aP; attribute vec2 aK; varying vec2 vU; varying vec3 vW; varying float vF;
void main(){ vec3 c = aP.xyz; vec3 f = normalize(cameraPosition - c); vec3 r = normalize(cross(vec3(0.0,1.0,0.0), f)); vec3 u = normalize(mix(cross(f, r), vec3(0.0,1.0,0.0), .35));
  float fl = aK.y > .5 ? -1.0 : 1.0; vW = c + (r * position.x * fl + u * position.y * .82) * aP.w;
  float k = floor(aK.x + .1); vU = (uv * .985 + .0075 + vec2(mod(k, 2.0), 1.0 - floor(k / 2.0))) * .5;
  vF = smoothstep(aP.w * .25, aP.w * .75, distance(cameraPosition, c)); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
      fragmentShader: `uniform sampler2D tC; varying vec2 vU; varying vec3 vW; varying float vF; ${ATMOS_PARS}
void main(){ vec4 t = texture2D(tC, vU); if (t.a < .01) discard; vec3 ray = vW - cameraPosition; vec3 d = normalize(ray);
  float s = max(dot(d, uSunDir), 0.0); float l = t.r;
  vec3 lit = uSunCol * (.30 + .10 * pow(s, 4.0)) + uAmbSky * .34, shd = mix(vec3(dot(uHorizon, vec3(.33))), uHorizon, .5) * .74 + uSunCol * .035;
  vec3 c = mix(shd, lit, smoothstep(.12, .82, l));
  c += uSunCol * pow(s, 20.0) * t.a * (1.0 - t.a) * .25;         // 逆光銀邊；最外圈的薄霧不亮，不然會變成一個圓環
  c = mix(c, vec3(.20,.225,.25) * (.6 + .8 * l) , uStorm * .9) + vec3(.4,.45,.6) * uFlash * l;
  gl_FragColor = vec4(applyAtmos(c, ray * .62, cameraPosition), t.a * vF * mix(1.0, .55, uStorm)); }`,
    })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6
  }
  private o: number[] = []
  update(cam: THREE.Vector3) {   // 由遠到近排序，半透明才不會互相切掉
    const L = this.base, o = this.o.length ? this.o : (this.o = L.map((_, i) => i))
    const d = L.map(p => (p[0] - cam.x) ** 2 + (p[1] - cam.y) ** 2 + (p[2] - cam.z) ** 2)
    o.sort((a, b) => d[b] - d[a]); for (let i = 0; i < o.length; i++) this.data.set(L[o[i]], i * 6)
    this.attr.needsUpdate = true
  }
}

/** 可拼接的多尺度雜訊貼圖（R 大尺度、G 中、B 細） */
export function makeNoiseTex() {
  const S = 256, d = new Uint8Array(S * S * 4), chans: Float32Array[] = []
  for (let c = 0; c < 3; c++) {
    const out = new Float32Array(S * S); let amp = 1
    for (let o = 0; o < 5; o++) {
      const f = (c === 0 ? 4 : c === 1 ? 7 : 12) << o; if (f > 128) break
      const r = rng(c * 31 + o * 7 + 1), g = Float32Array.from({ length: f * f }, r)
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const u = x / S * f, v = y / S * f, i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b)
        const q = (p: number, w: number) => g[((j + w) % f) * f + (i + p) % f]
        out[y * S + x] += amp * ((q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - b) + (q(0, 1) * (1 - a) + q(1, 1) * a) * b)
      }
      amp *= .55
    }
    let mn = 9, mx = -9; for (const v of out) { mn = Math.min(mn, v); mx = Math.max(mx, v) } for (let i = 0; i < out.length; i++) out[i] = (out[i] - mn) / (mx - mn); chans.push(out)
  }
  for (let i = 0; i < S * S; i++) { d[i * 4] = chans[0][i] * 255; d[i * 4 + 1] = chans[1][i] * 255; d[i * 4 + 2] = chans[2][i] * 255; d[i * 4 + 3] = 255 }
  const t = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true
  return t
}
void heightAt
