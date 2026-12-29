import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { ATMOS_PARS, G } from './atmos'
import { rng } from '../core/math'
import { CS, Cell, cells } from './trees'
import { heightAt } from './terrain'
import { baked } from '../core/baked'
import { run } from '../core/slice'

const LIGHT = /* glsl */ `
/** 季節：kind 0 雲杉、1 闊葉；r 是每棵樹自己的亂數 */
vec3 leafTone(vec3 a, vec3 n, float kind, float r, float m){
  float l = dot(a, vec3(.35, .55, .10));
  if (kind > .5) { vec3 f = l * mix(mix(vec3(3.9, 1.45, .22), vec3(3.5, 2.25, .34), smoothstep(.35, .8, r)), vec3(3.0, .72, .20), step(.86, r)); a = mix(a, f, uSeason.y * smoothstep(.10, .32, r + m * .2)); a = mix(a, l * vec3(1.75, 1.42, 1.16) + .012, uSeason.z); }
  float sn = uSeason.x * smoothstep(.40, .92, n.y + (m - .5) * 1.5 + (r - .5) * .22) * (kind > .5 ? .66 : .86);
  return mix(a, vec3(.70, .76, .84), sn);
}
vec3 treeLight(vec3 alb, vec3 N, vec3 V, vec3 w, float ao){
  float sun = auxAt(w.xz).r * cloudShade(w.xz);
  float nl = dot(N, uSunDir); float d = max(nl * .75 + .25, 0.0);
  float tr = pow(max(dot(-V, uSunDir), 0.0), 3.0) * .5;               // 逆光透葉
  vec3 c = alb * (uSunCol * (d + tr) * sun * ao * .3183 * 1.05 + mix(uAmbGround, uAmbSky, N.y * .5 + .5) * ao);
  return c * mix(1.0, .72, uWet);
}`

/** 兩種樹（雲杉、闊葉）各有近景枝葉模型，遠景用同一個模型現場拍出來的替身圖 */
/** 只為了先編譯：樹近、遠、拍替身用的著色器 */
export const treeMats = () => [treeMat(null, 0), farMat({ col: null, nor: null })]
const shotMat = (p: number) => new THREE.ShaderMaterial({
        uniforms: { t: { value: null } }, side: THREE.DoubleSide, vertexShader: `attribute float ao; varying vec2 vU; varying vec3 vN; varying float vA; void main(){ vU = uv; vN = normal; vA = ao; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform sampler2D t; varying vec2 vU; varying vec3 vN; varying float vA; void main(){ vec4 c = vU.x < -.5 ? vec4(.225,.20,.18,1.0) : texture2D(t, vU); if (c.a < .4) discard; gl_FragColor = ${p ? 'vec4(normalize(vN) * .5 + .5, vA)' : 'vec4(c.rgb, 1.0)'}; }`,
      })
export function prebakeTrees(r: THREE.WebGLRenderer) { const s = new THREE.Scene(), g = new THREE.PlaneGeometry(1, 1); s.add(new THREE.Mesh(g, shotMat(0)), new THREE.Mesh(g, shotMat(1))); return r.compileAsync(s, new THREE.Camera()) }
export class Forest {
  refresh: () => void
  group = new THREE.Group()
  private near: Inst[] = []; private far: Inst
  private fr = new THREE.Frustum(); private pm = new THREE.Matrix4(); private box = new THREE.Box3()
  private lastP = new THREE.Vector3(1e9, 0, 0); private lastD = new THREE.Vector3()
  nearR = 120; farR = 1500; shown = 0; /** 整個畫面的三角形快超過預算時，近樹的範圍往內縮一點，遠景替身早一點接手（stage 決定） */ k = 1; private lastK = 1
  constructor(renderer: THREE.WebGLRenderer, tex: { spruce: THREE.Texture; leaves: THREE.Texture; rock: THREE.Texture }) {
    const one = (k: string, f: () => THREE.BufferGeometry) => run(baked(k, function* () { return { geo: { g: f() }, arr: {}, num: [] } })).geo.g, g0 = one('spruce', spruceGeo), g1 = one('leaf', leafGeo)
    const nm = [treeMat(tex.spruce, 0), treeMat(tex.leaves, 1)]
    const mats = [shotMat(0),shotMat(1)]
    const draw = (targets?: THREE.WebGLRenderTarget[]) => bakeImpostors(renderer,[g0,g1],nm.map(m => m.uniforms.tL.value!),mats,targets)
    const atlas = draw()
    this.refresh = () => { draw(atlas.targets) }
    this.near = [new Inst(g0, nm[0], 700), new Inst(g1, nm[1], 1100)]
    this.far = new Inst(impostorGeo(), farMat(atlas), 16000)
    this.group.add(this.near[0].mesh, this.near[1].mesh, this.far.mesh)
  }
  private b = new Float32Array(6); private wide = new THREE.PerspectiveCamera(); private dir = new THREE.Vector3()   // 重複使用，不在飛行中製造垃圾
  /** 樹腳的灌木：用闊葉樹冠縮小埋進地裡，位置由那棵樹決定，不會跳動 */
  private visible: [number, Cell][] = []
  private pool: [number, Cell][] = []
  private byDistance = (a: [number, Cell], b: [number, Cell]) => a[0] - b[0]
  private bush(a: Float32Array, k: number, q: number) {
    const b = this.b, w = a[k + 4] * 7.3, n = w % 1 > .35 ? 2 : 1, d = Math.sqrt(q)
    for (let i = 0; i < n; i++) { const an = w * 5 + i * 2.6, R = 2.6 + (w * 3.7 + i * .43) % 1 * 3.4, x = a[k] + Math.cos(an) * R, z = a[k + 2] + Math.sin(an) * R, s = (.22 + (w * 9.1 + i * .31) % 1 * .22) * Math.min(1, (80 - d) / 22); b[0] = x; b[1] = heightAt(x, z) - s * 6.4; b[2] = z; b[3] = s; b[4] = an; b[5] = (w * 2.3 + i * .5) % 1; if (!this.near[1].push(b, 0, 0)) return }
  }
  update(cam: THREE.PerspectiveCamera, force = false) {
    const f = cam.getWorldDirection(this.dir)
    if (!force && Math.abs(this.k - this.lastK) < .02 && this.lastP.distanceToSquared(cam.position) < 64 && this.lastD.dot(f) > .9985) return
    this.lastP.copy(cam.position); this.lastD.copy(f); this.lastK = this.k
    const wide = this.wide; wide.fov = cam.fov + 9; wide.aspect = cam.aspect; wide.near = cam.near; wide.far = cam.far; wide.updateProjectionMatrix()
    this.pm.multiplyMatrices(wide.projectionMatrix, cam.matrixWorldInverse); this.fr.setFromProjectionMatrix(this.pm)
    for (const n of this.near) n.n = 0; this.far.n = 0
    const p = cam.position, nr = this.nearR * this.k, list = this.visible; list.length = 0
    for (const c of cells) {
      if (!c) continue
      const dx = Math.max(c.x - p.x, 0, p.x - c.x - CS), dz = Math.max(c.z - p.z, 0, p.z - c.z - CS), dy = Math.max(c.y0 - p.y, 0, p.y - c.y1), d2 = dx * dx + dz * dz + dy * dy
      if (d2 > this.farR ** 2) continue
      this.box.min.set(c.x, c.y0, c.z); this.box.max.set(c.x + CS, c.y1, c.z + CS)
      if (this.fr.intersectsBox(this.box)) { const pair = this.pool[list.length] ??= [0, c]; pair[0] = d2; pair[1] = c; list.push(pair) }
    }
    list.sort(this.byDistance)
    for (const [d2, c] of list) {
      const thin = d2 > (this.farR * .6) ** 2 ? 2 : 1     // 遠處隔一棵畫一棵，底下的樹冠貼圖接手
      let k = 0
      for (let s = 0; s < 2; s++) for (let i = 0; i < c.n[s]; i++, k += 6) {
        const a = c.d
        if (d2 < nr * nr) { const q = (a[k] - p.x) ** 2 + (a[k + 1] + 8 - p.y) ** 2 + (a[k + 2] - p.z) ** 2; if (q < nr * nr * 1.1 && this.near[s].push(a, k, 0)) { if (q < 6400) this.bush(a, k, q); if (q < (nr * .86) ** 2) continue } }
        if (thin === 1 || (i & 1)) this.far.push(a, k, s)
      }
    }
    for (const n of this.near) n.flush(); this.far.flush(); this.shown = this.far.n + this.near[0].n + this.near[1].n
  }
}

class Inst {
  mesh: THREE.Mesh; n = 0; private a: Float32Array; private ib: THREE.InstancedInterleavedBuffer; private g: THREE.InstancedBufferGeometry
  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, private cap: number) {
    this.a = new Float32Array(cap * 7); this.ib = new THREE.InstancedInterleavedBuffer(this.a, 7); this.ib.setUsage(THREE.DynamicDrawUsage)
    const g = this.g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k])
    g.setAttribute('aP', new THREE.InterleavedBufferAttribute(this.ib, 4, 0)); g.setAttribute('aK', new THREE.InterleavedBufferAttribute(this.ib, 3, 4)); g.instanceCount = 0
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false
  }
  push(d: Float32Array, k: number, kind: number) { if (this.n >= this.cap) return false; const o = this.n++ * 7, a = this.a; for (let i = 0; i < 6; i++) a[o + i] = d[k + i]; a[o + 6] = kind; return true }
  flush() { this.g.instanceCount = this.n; this.mesh.visible = this.n > 0; this.ib.clearUpdateRanges(); this.ib.addUpdateRange(0, this.n * 7); this.ib.needsUpdate = true }
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
/** 一片枝葉卡：從 a 點沿 dir 長出 */
function card(o: THREE.Vector3, dir: THREE.Vector3, side: THREE.Vector3, L: number, W: number, nrm: (p: THREE.Vector3) => THREE.Vector3, ao: number, center = false, droop = 0) {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], c: number[] = [], S = droop ? 2 : 1
  for (let i = 0; i <= S; i++) for (const s of [-1, 1]) {
    const t = i / S, p = o.clone().addScaledVector(dir, (center ? t - .5 : t) * L).addScaledVector(side, s * W / 2); p.y -= droop * t * t * L
    const n = nrm(p); pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); uv.push(s * .5 + .5, t); c.push(ao * (.55 + .45 * t))
  }
  const idx: number[] = []; for (let i = 0; i < S; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
  return mk(pos, nor, uv, c, idx)
}
function mk(pos: number[], nor: number[], uv: number[], ao: number[], idx: number[]) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('ao', new THREE.Float32BufferAttribute(ao, 1)); g.setIndex(idx); return g
}
function trunk(h: number, r: number) {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], ao: number[] = [], idx: number[] = [], S = 6
  for (let j = 0; j < 3; j++) for (let i = 0; i <= S; i++) { const a = i / S * 6.283, t = j / 2, R = r * (1 - t * .85) * (j === 0 ? 1.35 : 1); pos.push(Math.cos(a) * R, t * h, Math.sin(a) * R); nor.push(Math.cos(a), 0, Math.sin(a)); uv.push(-1, t); ao.push(.7) }
  for (let j = 0; j < 2; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i; idx.push(a, a + S + 1, a + 1, a + 1, a + S + 1, a + S + 2) }
  return mk(pos, nor, uv, ao, idx)
}
function spruceGeo() {
  const r = rng(3), L = [trunk(18.2, .24)], H = 19
  for (let k = 0; k < 14; k++) {
    const t = k / 13.2, y = 1.9 + t * 15.5, len = (1 - t) ** .85 * 3.7 + .7, n = k < 4 ? 6 : 5
    for (let i = 0; i < n; i++) {
      const a = (i + r() * .5 + k * .37) / n * 6.283, up = -.14 + t * .55 + r() * .1, d = V(Math.cos(a), up, Math.sin(a)).normalize(), l = len * (.85 + r() * .3)
      const tw = (i & 1 ? 1 : -1) * (.45 + r() * .4)   // 枝片左右翻斜，平視時才不會只剩一條線
      L.push(card(V(0, y + r() * .7, 0), d, V(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(Math.cos(tw)).add(V(-d.y * Math.cos(a), 1, -d.y * Math.sin(a)).multiplyScalar(Math.sin(tw))).normalize(), l, l * 1.02, p => V(p.x, 1.2 + (p.y - y) * .3 + 1.2, p.z).normalize(), .55 + .45 * t, false, .20))
    }
  }
  for (let i = 0; i < 2; i++) L.push(card(V(0, 15.6, 0), V(0, 1, 0), V(Math.cos(i * 1.57), 0, Math.sin(i * 1.57)), H - 15.4, 1.5, p => V(p.x, .8, p.z).normalize(), 1))
  return mergeGeometries(L)!
}
function leafGeo() {
  const r = rng(8), L = [trunk(9.5, .32)]
  for (let k = 0; k < 30; k++) {
    const v = V(r() - .5, r() - .5, r() - .5).normalize(), R = .55 + .45 * Math.sqrt(r()), c = V(v.x * 3.7 * R, 8.5 + v.y * 4.3 * R, v.z * 3.7 * R), s = 3.3 + r() * 1.5
    const n = v.clone().lerp(V(r() - .5, r() - .5, r() - .5), .75).normalize(), a = V(-n.z, .2, n.x).normalize(), b = n.clone().cross(a).normalize(); const a2 = b.clone().cross(n).normalize()
    L.push(card(c, a2, b, s, s, p => V(p.x, (p.y - 7.4) * .95, p.z).normalize(), .5 + .5 * Math.min(1, R * .7 + v.y * .35 + .15), true))
  }
  return mergeGeometries(L)!
}

const NEAR_V = `attribute vec4 aP; attribute vec3 aK; attribute float ao; varying vec2 vU; varying vec3 vN, vW; varying vec2 vA; uniform float uTime, uStorm; uniform vec2 uWind;
void main(){ float c = cos(aK.x), s = sin(aK.x); vec3 p = position * aP.w; p.xz = mat2(c, -s, s, c) * p.xz; vec3 n = normal; n.xz = mat2(c, -s, s, c) * n.xz;
  float sw = position.y * position.y * .0016 * (1.0 + 2.2 * uStorm); float ph = uTime * 1.5 + aP.x * .13 + aP.z * .09;
  p.xz += uWind * sw * (sin(ph) + .7 + .35 * sin(uTime * 6.1 + position.x * 2.0 + aP.x));
  vW = aP.xyz + p; vN = n; vU = uv; vA = vec2(ao, aK.y); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`
function treeMat(t: THREE.Texture | null, kind: number) {
  return new THREE.ShaderMaterial({
    uniforms: { ...G, tL: { value: t }, uKind: { value: kind } }, side: THREE.DoubleSide, vertexShader: NEAR_V,
    fragmentShader: `uniform sampler2D tL; uniform float uKind; varying vec2 vU, vA; varying vec3 vN, vW; ${ATMOS_PARS}
${LIGHT}
void main(){ vec3 ray = vW - cameraPosition; float d = length(ray); vec4 t = vU.x < -.5 ? vec4(.225, .20, .18, 1.0) : texture2D(tL, vU);
  float m = texture2D(tNoise, vU * 2.3 + vA.y * 7.0).b; if (t.a < .42 || uKind > .5 && vU.x > -.5 && uSeason.z > .3 && m > .50 - .06 * uSeason.x) discard; if (d < 2.6) { if (fract(sin(dot(gl_FragCoord.xy, vec2(12.98, 78.23))) * 43758.5) > smoothstep(.8, 2.6, d)) discard; }
  vec3 a = t.rgb * t.rgb * mix(vec3(.80, .88, .84), vec3(1.12, 1.0, .80), vA.y) * 1.75;
  if (vU.x > -.5) { float hi = texture2D(tNoise, vU * vec2(6.0, 2.6) + vA.y * 3.0 + vW.y * .07).b, h2 = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * .11).b; a *= mix(.50, 1.62, smoothstep(.28, .74, hi)) * mix(.72, 1.28, h2) * mix(.66, 1.22, uKind > .5 ? .55 : vU.y); a.rg *= vec2(1.0 + (h2 - .5) * .35, 1.0); }   // 枝葉裡的明暗與新芽，近看才有層次
  if (vU.x > -.5) a = leafTone(a, normalize(vN), uKind, vA.y, m); else a *= .35 + 1.3 * texture2D(tNoise, vec2((vW.x - vW.z) * .55 + vN.x * .12, vW.y * .06)).b;   // 樹皮
  gl_FragColor = vec4(applyAtmos(treeLight(a, normalize(vN), -ray / d, vW, vA.x), ray, cameraPosition), 1.0); }`,
  })
}
/** 遠景替身：兩片直立＋一片水平（俯視用） */
function impostorGeo() {
  const L: THREE.BufferGeometry[] = []
  for (let i = 0; i < 2; i++) { const a = i * Math.PI / 2 + .3, s = V(Math.cos(a), 0, Math.sin(a)); L.push(mk([-s.x, 0, -s.z, s.x, 0, s.z, -s.x, 1, -s.z, s.x, 1, s.z], Array(4).fill([0, 1, 0]).flat(), [0, 0, 1, 0, 0, 1, 1, 1], [0, 0, 0, 0], [0, 1, 2, 1, 3, 2])) }
  L.push(mk([-1, .42, -1, 1, .42, -1, -1, .42, 1, 1, .42, 1], Array(4).fill([0, 1, 0]).flat(), [0, 0, 1, 0, 0, 1, 1, 1], [1, 1, 1, 1], [0, 2, 1, 1, 2, 3]))
  return mergeGeometries(L)!
}
const BOX = [[4.4, 19.6], [6.0, 14.2]]     // 每種樹替身的半寬與高
function farMat(atlas: { col: THREE.Texture | null; nor: THREE.Texture | null }) {
  return new THREE.ShaderMaterial({
    uniforms: { ...G, tL: { value: atlas.col }, tNr: { value: atlas.nor } }, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 aP; attribute vec3 aK; attribute float ao; varying vec2 vU; varying vec3 vW; varying vec4 vA; varying float vTop, vK;
void main(){ vK = aK.z; float c = cos(aK.x), s = sin(aK.x); vec2 b = aK.z > .5 ? vec2(${BOX[1][0].toFixed(1)}, ${BOX[1][1].toFixed(1)}) : vec2(${BOX[0][0].toFixed(1)}, ${BOX[0][1].toFixed(1)});
  vec3 p = position * vec3(b.x, b.y, b.x) * aP.w; p.xz = mat2(c, -s, s, c) * p.xz; vW = aP.xyz + p;
  vU = vec2((uv.x + aK.z * 2.0 + ao) * .25, uv.y); vTop = ao; vA = vec4(c, s, aK.y, position.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: `uniform sampler2D tL, tNr; varying vec2 vU; varying vec3 vW; varying vec4 vA; varying float vTop, vK; ${ATMOS_PARS}
${LIGHT}
void main(){ vec3 ray = vW - cameraPosition; float d = length(ray); vec3 V = -ray / d;
  if (vTop > .5 && abs(V.y) < .28) discard;
  vec4 t = texture2D(tL, vU); float m = texture2D(tNoise, vU * vec2(5.0, 1.4) + vA.z * 5.0).b; if (t.a < .38 || vK > .5 && uSeason.z > .3 && m > .56 && d < 500.0) discard;
  vec4 n4 = texture2D(tNr, vU); vec3 n = n4.xyz / max(t.a, .38) * 2.0 - 1.0; /* 邊緣混到了空白，要除回來，不然法線朝下、樹會描一圈黑邊 */ n.xz = mat2(vA.x, -vA.y, vA.y, vA.x) * n.xz; if (vTop < .5 && dot(n.xz, V.xz) < 0.0) n.xz = -n.xz * .4;
  vec3 a = t.rgb / max(t.a, .4); a = a * a * mix(vec3(.80, .88, .84), vec3(1.12, 1.0, .80), vA.z) * 1.75; a = leafTone(a, vTop > .5 ? vec3(0.0, .9, 0.0) : normalize(n + vec3(0.0, .25, 0.0)), vK, vA.z, m);
  gl_FragColor = vec4(applyAtmos(treeLight(a, normalize(n), V, vW, clamp(n4.a / max(t.a, .35), 0.0, 1.0)), ray, cameraPosition), 1.0); }`,
  })
}
function bakeImpostors(renderer: THREE.WebGLRenderer, geos: THREE.BufferGeometry[], texs: THREE.Texture[], mats: THREE.ShaderMaterial[], targets: THREE.WebGLRenderTarget[] = []) {
  const W = 256, H = 256, out: THREE.Texture[] = []
  const old = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(), ac = renderer.autoClear
  for (let pass = 0; pass < 2; pass++) {
    const rt = targets[pass] ??= new THREE.WebGLRenderTarget(W * 4, H, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 })
    rt.viewport.set(0,0,W*4,H); renderer.setRenderTarget(rt); renderer.setClearColor(pass ? 0x80ff80 : 0x1a2410, 0); renderer.clear(); renderer.autoClear = false
    geos.forEach((g, k) => {
      const m = mats[pass]; m.uniforms.t.value = texs[k]; m.uniformsNeedUpdate = true
      const mesh = new THREE.Mesh(g, m), sc = new THREE.Scene(); sc.add(mesh); const [w, h] = BOX[k]
      const side = new THREE.OrthographicCamera(-w, w, h, 0, -30, 30), top = new THREE.OrthographicCamera(-w, w, w, -w, -30, 30); side.position.set(0, 0, 0)
      top.up.set(0, 0, 1); top.position.set(0, 0, 0); top.lookAt(0, -1, 0)
      rt.viewport.set(k * 2 * W, 0, W, H); renderer.setRenderTarget(rt); renderer.render(sc, side)
      top.scale.x = -1; top.updateMatrixWorld()
      rt.viewport.set((k * 2 + 1) * W, 0, W, H); renderer.setRenderTarget(rt); renderer.render(sc, top)
    })
    out.push(rt.texture)
  }
  renderer.setRenderTarget(old); renderer.setClearColor(cc, ca); renderer.autoClear = ac
  return { col: out[0], nor: out[1], targets }
}

