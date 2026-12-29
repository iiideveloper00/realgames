import * as THREE from 'three'
import { clamp, damp, lerp, rng, smooth } from '../core/math'
import { inject } from '../world/atmos'
import { CELL, contourUV, flightUV, type PlumeSpec, type RGB } from './plumage'
import type { BirdKind } from './species'
import { coat } from './coat'
import { run, type Job } from '../core/slice'
import { baked, type Rec } from '../core/baked'

/** 座標：+z 前、+y 上、+x 左。body 系列頂點用身體座標，翅膀頂點用各自骨頭的局部座標。 */
export interface BirdSpec {
  scale: number
  profile: number[][]              // [z, 半寬, 上半高, 下半高, 中心y]
  headZ: [number, number]          // 頸部混合範圍
  tint: (z: number, ang: number, y: number) => { c: RGB; cell: number }   // ang 0=背 π=腹；線性色
  eye: { z: number; x: number; y: number; r: number; ring: RGB; iris: RGB }
  beak: { z: number; y: number; len: number; w: number; h: number; hook: number; base: RGB; tip: RGB }
  foot: { c: RGB; size: number; tarsus: number }
  wing: { S: [number, number, number]; hum: number; fore: number; hand: number; nPri: number; nSec: number; pri: [number, number, number]; sec: [number, number]; width: number; finger: number; chord: number }
  wingTint: { top: RGB; edge: RGB; under: RGB; topCell: number; underCell: number }
  tail: { len: number; w: number; n: number; z: number; wedge: number }
  featherStep: number
  /** 羽毛圖集的畫法；貼圖由 coat.ts 產生 */ plume: PlumeSpec; kind?: BirdKind
}
export interface Pose { phase: number; amp: number; fold: number; dihedral: number; sweep: number; twist: number; spread: number; tailPitch: number; tailRoll: number; legs: number; headYaw: number; headPitch: number; flutter: number; bend: number; brake: number; perch: number }
export const restPose = (): Pose => ({ phase: 0, amp: 0, fold: 0, dihedral: .06, sweep: 0, twist: 0, spread: .1, tailPitch: 0, tailRoll: 0, legs: 0, headYaw: 0, headPitch: 0, flutter: 0, bend: 0, brake: 0, perch: 0 })

const V3 = THREE.Vector3
class Geo {
  p: number[] = []; n: number[] = []; uv: number[] = []; c: number[] = []; si: number[] = []; sw: number[] = []; ex: number[] = []; idx: number[] = []
  get count() { return this.p.length / 3 }
  v(p: THREE.Vector3, n: THREE.Vector3, uv: [number, number], c: RGB, b: number, flex = 0, gloss = 1, b2 = 0, w2 = 0) {
    this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.uv.push(...uv); this.c.push(...c); this.si.push(b, b2, 0, 0); this.sw.push(1 - w2, w2, 0, 0); this.ex.push(flex, gloss); return this.count - 1
  }
  grid(base: number, w: number, h: number, flip = false) { for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = base + j * w + i, b = a + 1, c = a + w, d = c + 1; if (flip) this.idx.push(a, c, b, b, c, d); else this.idx.push(a, b, c, b, d, c) } }
  /** 依頂點法線自動決定三角形朝向 */
  auto(base: number, w: number, h: number) {
    const P = (i: number) => new V3(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2]), t = (a: number, b: number, c: number) => {
      const A = P(a), x = P(b).sub(A).cross(P(c).sub(A)), n = new V3(); for (const i of [a, b, c]) n.add(v1.set(this.n[i * 3], this.n[i * 3 + 1], this.n[i * 3 + 2])); if (x.dot(n) >= 0) this.idx.push(a, b, c); else this.idx.push(a, c, b)
    }
    for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = base + j * w + i, b = a + 1, c = a + w, d = c + 1; t(a, b, c); t(b, d, c) }
  }
}

export class Bird {
  mesh!: THREE.SkinnedMesh
  pose = restPose()
  private M!: Float32Array; private skel!: THREE.Skeleton; readonly uni = { uFl: { value: new THREE.Vector4() }, /** 逆著灰暗背景時，輪廓的亮度 */ uLit: { value: 0 }, /** 晴天：翅膀上緣的陽光亮邊 */ uEdge: { value: 0 }, /** 背後是中間調的岩壁：自己壓暗，剪影才清楚 */ uDim: { value: 0 } }
  private nb = 0; private iHead: number; private iLeg: number; private iTail: number; private iF: number[] = []; private iC: number[] = []
  private stations: { s: number; seg: number }[] = []
  readonly footPos = new V3(); /** 左翼尖（鳥身座標；右翼 x 反號） */ readonly tip = new V3()
  private readonly legY: number
  private readonly primaryCurve: number[]
  constructor(readonly sp: BirdSpec, readonly lod = 0, mat?: THREE.MeshStandardMaterial, from?: Bird, later = false) {
    this.legY = -this.prof(-.012)[2] * .55
    this.primaryCurve = Array.from({ length: sp.wing.nPri }, (_, i) => Math.pow(i / (sp.wing.nPri - 1), .9))
    const w = sp.wing
    this.iHead = 1; this.iLeg = 2; this.iTail = 4; this.nb = 4 + sp.tail.n
    const nf = w.nPri + w.nSec
    this.stations = [{ s: 0, seg: -1 }]                                                                      // 肩
    for (let i = 0; i < w.nSec; i++) this.stations.push({ s: (i + .5) / w.nSec, seg: 0 })                    // 前臂
    for (let i = 0; i < w.nPri; i += 2) this.stations.push({ s: (i + .7) / w.nPri, seg: 1 })                 // 掌
    for (let k = 0; k < 2; k++) { this.iF[k] = this.nb; this.nb += nf; this.iC[k] = this.nb; this.nb += this.stations.length }
    if (from) { this.uni = from.uni; this.footPos.copy(from.footPos); this.cut = from.cut; this.rig(from.mesh.geometry, from.mesh.material as THREE.MeshStandardMaterial); return }   // 同一種鳥的第二隻：共用模型與材質，只有骨架自己一份
    if (!later) run(this.grow(mat))
  }
  /** 分段長出一隻鳥，中間可以隨時停下來讓畫面先走 */
  static *make(sp: BirdSpec, lod = 0): Job<Bird> { const b = new Bird(sp, lod, undefined, undefined, true); yield* b.grow(); return b }
  private *build(): Job<Rec> {
    const g = new Geo(), r = rng(4)
    yield* this.body(g, r); this.head(g); yield; if (!this.lod) yield* this.legs(g)
    for (let k = 0; k < 2; k++) { yield* this.wing(g, k, r); yield }
    this.tail(g); yield
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(g.uv, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(g.c, 3)); yield
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(g.si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(g.sw, 4)); geo.setAttribute('aEx', new THREE.Float32BufferAttribute(g.ex, 2)); geo.setIndex(g.idx); yield
    return { geo: { g: geo }, arr: {}, num: this.footPos.toArray() }
  }
  private *grow(mat?: THREE.MeshStandardMaterial): Job<void> {
    const sp = this.sp, rec = yield* baked(`bird_${sp.kind}_${this.lod}`, () => this.build()), geo = rec.geo.g; this.footPos.fromArray(rec.num); { const n = geo.index!.count, f = rec.num[3] ?? n; this.cut = [f, n - f]; geo.setDrawRange(0, f) }
    mat = mat ?? new THREE.MeshStandardMaterial({ map: coat(sp), vertexColors: true, roughness: .78, metalness: 0, alphaTest: .42, envMapIntensity: 1 })
    const u = this.uni
    mat.onBeforeCompile = s => {
      inject(s); Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec2 aEx; uniform vec4 uFl; varying float vGl; varying vec3 vWp;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
{ float f2 = aEx.x * aEx.x; float ph = float(skinIndex.x) * 2.4;
  transformed.y += f2 * (uFl.z + uFl.x * (sin(uFl.y * 61.0 + ph + aEx.x * 3.0) + .6 * sin(uFl.y * 97.0 + ph * 1.7 + position.x * 60.0))); vGl = aEx.y; }`)
        .replace('#include <project_vertex>', `#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`)
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vGl; varying vec3 vWp; uniform float uLit, uEdge, uDim; uniform vec4 uFl;`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
if(uFl.w>0.) diffuseColor.rgb*=vec3(.68,.81,1.);
roughnessFactor = mix(.14, roughnessFactor, vGl); roughnessFactor *= mix(1.0, .72, uWet * vGl);`)
        // uFl.w 只在岩縫內啟用。圓截面上視角餘弦低於 .39 約佔單側體寬 4%，平坦飛羽另限羽尖。
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ float sh = auxAt(vWp.xz).r; sh = mix(sh, 1.0, smoothstep(0.0, 120.0, vWp.y - 150.0)); reflectedLight.directDiffuse *= sh; reflectedLight.directSpecular *= sh;
  float e = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
  #ifdef USE_MAP
  if(uFl.w>0.) reflectedLight.indirectDiffuse+=vec3(.16,.22,.29)*smoothstep(.61,.94,e)*(vMapUv.x<.75?smoothstep(.88,.98,vMapUv.y):1.);
  else
  #endif
  reflectedLight.indirectDiffuse += diffuseColor.rgb * pow(e, 3.0) * (uAmbSky * .5 + uSunCol * .06 * sh) * vGl;
  reflectedLight.indirectDiffuse += uLit * (diffuseColor.rgb * uAmbSky * 1.1 + uHorizon * (e * e * .5 + .04));
  if (uStorm > 0.0) reflectedLight.indirectDiffuse += uStorm * (diffuseColor.rgb * .42 + vec3(.62, .74, .80) * pow(e, 2.0) * .55); /* 灰天灰海裡，鳥的輪廓要跳出來 */
  if (uNight > 0.0) reflectedLight.indirectDiffuse += uNight * (diffuseColor.rgb * mix(vec3(.62, .46, .32), vec3(.20, .26, .40), .5 + .5 * dot(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz))) + mix(vec3(.55, .40, .26), vec3(.40, .52, .80), .5 + .5 * normal.y) * pow(e, 2.6) * .40);
  vec3 up = normalize((viewMatrix * vec4(uSunDir * .55 + vec3(0.0, .8, 0.0), 0.0)).xyz); reflectedLight.indirectDiffuse += uEdge * mix(.45, 1.0, sh) * uSunCol * pow(e, 4.0) * smoothstep(-.1, .5, dot(normal, up));
  reflectedLight.directDiffuse *= 1.0 - uDim; reflectedLight.indirectDiffuse *= 1.0 - uDim * .8; reflectedLight.directSpecular *= 1.0 - uDim * .6; }`)
    }
    this.rig(geo, mat)
  }
  /** 完整外形和精簡外形各有多少個索引（tools/lean.mjs 接在後面的） */ private cut: [number, number] = [0, 0]
  /** 不是主角、或只是要投影子時，畫三分之一三角形的精簡外形；畫完立刻換回來，因為同種鳥共用同一份模型 */
  thin(m: number) { const [f, n] = this.cut, g = this.mesh.geometry, e = this.mesh.matrixWorld.elements; if (n) { this.mesh.onBeforeRender = (_r, _s, cam) => { const c = cam.matrixWorld.elements; if ((e[12] - c[12]) ** 2 + (e[13] - c[13]) ** 2 + (e[14] - c[14]) ** 2 > m * m) g.setDrawRange(f, n) }; this.mesh.onAfterRender = () => g.setDrawRange(0, f) } return this }
  slim() { const [f, n] = this.cut, g = this.mesh.geometry; if (n) { this.mesh.onBeforeRender = () => g.setDrawRange(f, n); this.mesh.onAfterRender = () => g.setDrawRange(0, f) } return this }
  private rig(geo: THREE.BufferGeometry, mat: THREE.MeshStandardMaterial) {
    this.M = new Float32Array(this.nb * 16)
    const dummy = Array.from({ length: this.nb }, () => new THREE.Bone())
    this.skel = new THREE.Skeleton(dummy, dummy.map(() => new THREE.Matrix4()))
    this.skel.boneMatrices = this.M as any; this.skel.computeBoneTexture(); this.M = this.skel.boneMatrices as any   // three 會另外配一塊陣列，之後都直接寫那一塊
    ;(this.skel as any).update = () => { if (this.skel.boneTexture) this.skel.boneTexture.needsUpdate = true }
    this.mesh = new THREE.SkinnedMesh(geo, mat); this.mesh.boundingSphere = new THREE.Sphere(new V3(), 1.2)   /* 直接給定，不然第一次畫時要把每個頂點都算一遍 */; this.mesh.bindMode = THREE.DetachedBindMode
    this.mesh.bind(this.skel, new THREE.Matrix4()); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.receiveShadow = false
    this.mesh.scale.setScalar(this.sp.scale)
    { const [f, n] = this.cut; if (n) { this.mesh.onBeforeShadow = () => geo.setDrawRange(f, n); this.mesh.onAfterShadow = () => geo.setDrawRange(0, f) } }
    this.apply(0)
  }
  /** 黏在同一副骨架上的附加物（換羽時的殘絨） */
  attach(geo: THREE.BufferGeometry, mat: THREE.Material) { const m = new THREE.SkinnedMesh(geo, mat); m.boundingSphere = new THREE.Sphere(new V3(), 1.2); m.bindMode = THREE.DetachedBindMode; m.bind(this.skel, new THREE.Matrix4()); m.frustumCulled = false; this.mesh.add(m); return m }
  /** 腳掌現在的位置（世界座標） */
  footAt(out: THREE.Vector3) { this.mesh.updateMatrix(); return out.copy(this.footPos).applyMatrix4(m4.fromArray(this.M, this.iLeg * 16)).applyMatrix4(this.mesh.matrix) }
  get tris() { return this.cut[0] / 3 }

  // ---------- 身體 ----------
  private prof(z: number) {
    const P = this.sp.profile; let i = 0; while (i < P.length - 2 && z > P[i + 1][0]) i++
    const a = P[Math.max(i - 1, 0)], b = P[i], c = P[i + 1], d = P[Math.min(i + 2, P.length - 1)], t = clamp((z - b[0]) / (c[0] - b[0]))
    return [1, 2, 3, 4].map(k => { const m0 = (c[k] - a[k]) / ((c[0] - a[0]) || 1) * (c[0] - b[0]), m1 = (d[k] - b[k]) / ((d[0] - b[0]) || 1) * (c[0] - b[0]), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * m1 })
  }
  private surf(z: number, a: number, out = new V3()) { const [w, u, d, y] = this.prof(z), ca = Math.cos(a), sa = Math.sin(a); return out.set(Math.sign(sa) * Math.pow(Math.abs(sa), .92) * w, y + (ca > 0 ? u : d) * Math.sign(ca) * Math.pow(Math.abs(ca), .92), z) }
  private snorm(z: number, a: number) { const e = .002, p = this.surf(z + e, a), q = this.surf(z - e, a), r = this.surf(z, a + .03), s = this.surf(z, a - .03); const n = p.sub(q).cross(r.sub(s)).normalize(); const o = this.surf(z, a); o.y -= this.prof(z)[3]; if (n.dot(o.setZ(0)) < 0) n.negate(); return n }
  private hw(z: number) { return smooth(this.sp.headZ[0], this.sp.headZ[1], z) }
  private *body(g: Geo, r: () => number): Job<void> {
    const P = this.sp.profile, z0 = P[0][0], z1 = P[P.length - 1][0], A = this.lod > 1 ? 6 : this.lod ? 12 : 36, R = this.lod > 1 ? 7 : this.lod ? 15 : 58, base = g.count
    for (let j = 0; j <= R; j++) { const q = j / R, z = lerp(z0, z1, 1 - Math.pow(1 - q, 1.35)); for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2, p = this.surf(z, a), t = this.sp.tint(z, a, p.y); g.v(p, this.snorm(z, a), contourUV(0, .5, .62), t.c, 0, 0, 1, this.iHead, this.hw(z)) } if (j % 6 === 5) yield }
    g.auto(base, A + 1, R + 1); yield
    if (this.lod) return
    // 體羽：貼著曲面、一片疊一片
    const E = this.sp.eye, st = this.sp.featherStep, headTop = this.sp.headZ[1] + .004
    for (let z = z1 - .004, row = 0; z > z0 + .012; row++) {
      const fine = z > headTop ? .55 : z > this.sp.headZ[0] ? .78 : 1, s = st * fine, [w, u, d] = this.prof(z), per = Math.PI * (w + (u + d) / 2), n = Math.max(6, Math.round(per / (s * 1.05)))
      for (let i = 0; i < n; i++) {
        const a = (i + (row & 1) * .5 + (r() - .5) * .3) / n * Math.PI * 2, zz = z + (r() - .5) * s * .4, L = s * (1.9 + r() * .4), W = s * 1.62, mid = this.surf(zz - L * .5, a); if (Math.hypot(mid.y - E.y, mid.z - E.z) < E.r * 1.25 + L * .42 && Math.abs(mid.x) > E.x * .5) continue   // 眼周留空，眼圈才露得出來
        const b = g.count, tt = this.sp.tint(zz - L * .45, a, this.surf(zz - L * .45, a).y), j = .88 + r() * .24
        for (let q = 0; q < 3; q++) for (let k = 0; k < 3; k++) {
          const t = q / 2, zq = clamp(zz - t * L, z0 + .001, z1 - .001), rr = Math.max(this.prof(zq)[0], .006), aa = a + (k - 1) * W * .5 / rr, p = this.surf(zq, aa), nn = this.snorm(zq, aa)
          p.addScaledVector(nn, .0006 * fine + t * .0021 * fine * (.7 + r() * .5) + (k === 1 ? .0005 : 0))
          g.v(p, nn, contourUV(tt.cell, k / 2, t), [tt.c[0] * j, tt.c[1] * j, tt.c[2] * j], 0, t * .16 * fine, 1, this.iHead, this.hw(zq))
        }
        g.auto(b, 3, 3); if (i % 12 === 11) yield
      }
      z -= s * .92; yield
    }
  }
  private ball(g: Geo, c: THREE.Vector3, r: number, col: RGB, bone: number, gloss: number, sq = 1, seg = 12) {
    const b = g.count; for (let j = 0; j <= seg / 2; j++) for (let i = 0; i <= seg; i++) { const t = j / (seg / 2) * Math.PI, a = i / seg * Math.PI * 2, n = new V3(Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)); g.v(n.clone().multiply(new V3(r * sq, r, r)).add(c), n, contourUV(0, .5, .62), col, bone, 0, gloss) }
    g.auto(b, seg + 1, seg / 2 + 1)
  }
  /** 沿路徑長出的管（喙、趾、爪、跗蹠） */
  private tube(g: Geo, pts: THREE.Vector3[], rad: number[][], cols: RGB[], bone: number, gloss: number, seg = 8) {
    const b = g.count, up = new V3(0, 1, 0)
    pts.forEach((p, j) => {
      const d = pts[Math.min(j + 1, pts.length - 1)].clone().sub(pts[Math.max(j - 1, 0)]).normalize(), x = Math.abs(d.y) > .95 ? new V3(1, 0, 0) : up.clone().cross(d).normalize(), y = d.clone().cross(x).normalize()
      for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2, n = x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y, Math.sin(a)); g.v(p.clone().addScaledVector(x, Math.cos(a) * rad[j][0]).addScaledVector(y, Math.sin(a) * rad[j][1]), n, contourUV(0, .5, .62), cols[j], bone, 0, gloss) }
    })
    g.auto(b, seg + 1, pts.length)
  }
  private head(g: Geo) {
    const { eye: e, beak: k } = this.sp, H = this.iHead, L = this.lod
    for (const s of [1, -1]) {
      if (L > 1) continue
      if (L) { this.ball(g, new V3((e.x + e.r * .3) * s, e.y, e.z), e.r * 1.1, [.01, .008, .008], H, 0, .7, 6); continue }
      this.ball(g, new V3((e.x + e.r * .10) * s, e.y, e.z), e.r * 1.26, e.ring, H, .8, .42, 18)   // 眼圈只露出一圈細邊
      this.ball(g, new V3((e.x + e.r * .24) * s, e.y, e.z), e.r * 1.0, e.iris, H, 0, .66, 18)
      this.ball(g, new V3((e.x + e.r * .44) * s, e.y, e.z), e.r * .66, [.004, .004, .005], H, 0, .74, 14)
      // 眉骨：猛禽銳利的眼神來自壓低的眉緣
      if (k.hook > .3) { const c = this.sp.tint(e.z, .7, e.y).c; this.tube(g, [new V3((e.x - e.r * .1) * s, e.y + e.r * .85, e.z - e.r * 1.7), new V3((e.x + e.r * .45) * s, e.y + e.r * 1.22, e.z), new V3((e.x - e.r * .2) * s, e.y + e.r * .75, e.z + e.r * 1.7)], [[.0003, .0003], [e.r * .42, e.r * .3], [.0003, .0003]], [c, c, c], H, 1, 6) }
    }
    const pts: THREE.Vector3[] = [], rad: number[][] = [], col: RGB[] = [], N = L > 1 ? 3 : L ? 4 : 9
    for (let i = 0; i < N; i++) { const t = i / (N - 1), dz = k.len * Math.sin(Math.min(t * 1.25, 1.2) * 1.25) * .98, dy = -k.hook * k.len * Math.pow(t, 2.6); pts.push(new V3(0, k.y + dy, k.z + dz)); const q = Math.pow(1 - t, .62) + .015; rad.push([k.w * q, k.h * q]); const m = smooth(.18, .34, t); col.push([lerp(k.base[0], k.tip[0], m), lerp(k.base[1], k.tip[1], m), lerp(k.base[2], k.tip[2], m)]) }
    this.tube(g, pts, rad, col, H, .28, L > 1 ? 3 : L ? 6 : 12)
    if (L) return
    // 下喙
    this.tube(g, [0, .4, .75, .95].map(t => new V3(0, k.y - k.h * .72, k.z + k.len * t * .72)), [0, .4, .75, .95].map(t => [k.w * .62 * (1 - t * .85), k.h * .42 * (1 - t * .8)]), [k.base, k.tip, k.tip, k.tip], H, .35, 10)
  }
  private *legs(g: Geo): Job<void> {
    const f = this.sp.foot, z = -.012, y0 = -this.prof(z)[2] * .72 + this.prof(z)[3]
    for (let k = 0; k < 2; k++) {
      const s = k ? -1 : 1, b = this.iLeg + k, hip = new V3(this.sp.profile[7][1] * .5 * s, y0, z), t = this.sp.tint(z, 2.5, -1).c, kn = hip.clone().add(new V3(.004 * s, -.030 * f.size, .008)), an = kn.clone().add(new V3(0, -f.tarsus, -.012))
      this.tube(g, [hip.clone().add(new V3(0, .02, 0)), hip.clone().lerp(kn, .45), kn, kn.clone().lerp(an, .12)], [[.019 * f.size, .021 * f.size], [.017 * f.size, .018 * f.size], [.0085 * f.size, .009 * f.size], [.002, .002]], [t, t, t, t], b, 1, 10)
      // 腿羽：一圈圈往下垂的細橫斑羽
      for (let q = 0; q < 6; q++) for (let i = 0; i < 9; i++) {
        const c0 = hip.clone().lerp(kn, q / 6 * .95 - .08), c1 = hip.clone().lerp(kn, q / 6 * .95 + .34), a = (i + (q & 1) * .5) / 9 * Math.PI * 2, r0 = lerp(.0192, .0098, q / 6) * f.size, r1 = lerp(.0192, .0098, Math.min(1, q / 6 + .34)) * f.size + .0022, b0 = g.count, j = .92 + ((i * 7 + q * 3) % 5) * .035
        for (let v = 0; v < 3; v++) for (let w = 0; w < 3; w++) { const aa = a + (w - 1) * .44, n = new V3(Math.cos(aa), .15, Math.sin(aa)).normalize(), rr = lerp(r0, r1, v / 2) + (w === 1 ? .0006 : 0); g.v(c0.clone().lerp(c1, v / 2).addScaledVector(n, rr), n, contourUV(1, w / 2, v / 2), [t[0] * j, t[1] * j, t[2] * j], b, v * .04, 1) }
        g.auto(b0, 3, 3)
      }
      this.tube(g, [kn, kn.clone().lerp(an, .5), an], [[.0038 * f.size, .004 * f.size], [.0032 * f.size, .0036 * f.size], [.0044 * f.size, .0042 * f.size]], [f.c, f.c, f.c], b, .55, 8)
      for (const [ang, len] of [[-.42, .85], [0, 1], [.42, .85], [Math.PI, .62]] as const) {
        const L = .042 * f.size * len, d = new V3(Math.sin(ang), 0, Math.cos(ang)), p = (u: number, h: number) => an.clone().addScaledVector(d, L * u).add(new V3(0, h * f.size, 0)), rr = .0030 * f.size
        this.tube(g, [p(0, 0), p(.3, .001), p(.62, -.002), p(.85, -.010)], [[rr, rr], [rr * 1.12, rr], [rr * .95, rr * .95], [rr * .72, rr * .72]], [f.c, f.c, f.c, f.c], b, .55, 7)
        this.tube(g, [p(.82, -.009), p(.96, -.014), p(1.0, -.022), p(.96, -.028)], [[rr * .7, rr * .8], [rr * .5, rr * .55], [rr * .3, rr * .33], [.0001, .0001]], [[.02, .02, .022], [.02, .02, .022], [.03, .03, .03], [.03, .03, .03]], b, .25, 6)
      }
      if (!k) this.footPos.copy(an).setX(0); yield
    }
  }
  // ---------- 飛羽與覆羽 ----------
  /** 一根飛羽：局部座標 -z 為羽尖方向；正反兩層，各自單面 */
  private quill(g: Geo, bone: number, L: number, W: number, cellT: number, sg: number, y: number, lead: number, tint: RGB = [1, 1, 1], flexK = 1) {
    for (const under of [0, 1]) {
      const b = g.count, S = this.lod > 1 ? 1 : this.lod ? 2 : 6, C = this.lod > 1 ? 2 : 3, sh = .3
      for (let j = 0; j <= S; j++) for (let i = 0; i < C; i++) {
        const t = j / S, u = i / (C - 1), x = (u - sh) * W * lead, cam = -(1 - Math.abs(u - sh) * 1.6) * -.0016 - t * t * L * .05
        const nx = (u - .4) * .5 * lead * (under ? -1 : 1)
        g.v(new V3(x * sg, y + cam - (under ? .0005 : 0), -t * L), new V3(-nx * sg * 0 + (u - .4) * .35 * sg * lead, under ? -1 : 1, 0).normalize(), flightUV(cellT + under, u, t), tint, bone, t * flexK * Math.sqrt(L / .25))
      }
      g.auto(b, C, S + 1)
    }
  }
  private *wing(g: Geo, k: number, r: () => number): Job<void> {
    const sg = k ? -1 : 1, w = this.sp.wing, T = this.sp.wingTint
    for (let i = 0; i < w.nSec; i++) { const q = i / (w.nSec - 1); this.quill(g, this.iF[k] + i, lerp(w.sec[0], w.sec[1], q) * (i === 0 ? .80 : i === 1 ? .90 : i === 2 ? .97 : 1), w.width * (1.25 - .1 * q), CELL.secT, sg, i * -.00035, -1) }
    for (let i = 0; i < w.nPri; i++) { const q = i / (w.nPri - 1), L = q < .86 ? lerp(w.pri[0], w.pri[1], Math.pow(q / .86, .92)) : lerp(w.pri[1], w.pri[2], (q - .86) / .14); this.quill(g, this.iF[k] + w.nSec + i, L, w.width * lerp(1.12, .92, q) * (1 - w.finger * .25 * q), CELL.priT, sg, -.0035 - i * .0004, -1) }
    yield; if (this.lod > 1) {   // 遠景：翼面只留五個點一圈、隔一站一圈，不畫覆羽
      const Q = this.stations.map((_, j) => j).filter((j, _, a) => j % 2 === 0 || j === a.length - 1), pf = [[1, 0], [.55, .8], [-.62, .1], [.4, -.18], [1, 0]], b1 = g.count
      Q.forEach(j => { const th = lerp(.0145, .0045, Math.min(1, j / (this.stations.length - 1) * 1.15)) * (w.chord / .035); pf.forEach(([z, y], i) => g.v(new V3(0, y * th, z), new V3(0, i === 0 || i === 4 ? 0 : i < 3 ? 1 : -1, z > .7 ? .9 : .1).normalize(), contourUV(0, .5, .62), i < 3 ? (i ? T.top : T.edge) as RGB : T.under, this.iC[k] + j)) })
      g.grid(b1, pf.length, Q.length, sg > 0); return
    }
    // 翼面：每個站位一圈翼型，z=1 為前緣
    const ST = this.stations, n = ST.length, prof = [[1.0, 0], [.96, .30], [.80, .62], [.55, .80], [.2, .72], [-.2, .45], [-.62, .16], [-.62, .04], [-.1, -.10], [.4, -.18], [.8, -.20], [.97, -.14], [1.0, 0]], b0 = g.count
    ST.forEach((s, j) => {
      const th = lerp(.0145, .0045, Math.min(1, j / (n - 1) * 1.15)) * (w.chord / .035)
      prof.forEach(([z, y], i) => { const top = i < 7, e = smooth(.72, 1, z), c: RGB = top ? [lerp(T.top[0], T.edge[0], e), lerp(T.top[1], T.edge[1], e), lerp(T.top[2], T.edge[2], e)] : T.under; const ny = i === 0 || i === 12 ? 0 : top ? 1 : -1; g.v(new V3(0, y * th, z), new V3(0, ny, z > .7 ? .9 : .1).normalize(), contourUV(0, .5, .62), c, this.iC[k] + j) })
    })
    g.grid(b0, prof.length, n, sg > 0)
    // 覆羽：由前緣往後一排排疊，最後一排（大覆羽）最長
    const rows = [[.93, .30, 1], [.76, .34, 1], [.58, .40, 1], [.38, .48, 1], [.14, .72, 0]]
    for (let j = 0; j < n - 1; j++) { yield; for (const under of [0, 1]) rows.forEach(([z, len], q) => {
      if (this.lod && (under || (q !== 4 && q !== 1))) return
      if (j === 0 && q === 4) return
      const cnt = this.lod ? 1 : 2; for (let m = 0; m < cnt; m++) {
        const f = (m + (q & 1) * .5) / cnt, th = lerp(.0145, .0045, Math.min(1, (j + f) / (n - 1) * 1.15)) * (w.chord / .035), hand = ST[j].seg === 1, b = g.count, dark = 1 - .22 * (q / 4) * (under ? 0 : 1), e = under ? 0 : smooth(.7, 1, z)
        const base = under ? T.under : [lerp(T.top[0], T.edge[0], e), lerp(T.top[1], T.edge[1], e), lerp(T.top[2], T.edge[2], e)], jj = (.86 + r() * .26) * dark, c: RGB = [base[0] * jj, base[1] * jj, base[2] * jj]
        const L = len * (q === 4 && hand ? 1.25 : 1) * (.9 + r() * .2), hy = (zz: number) => { let i = 0; const P = under ? prof.slice(6).reverse() : prof.slice(0, 7); while (i < P.length - 2 && zz < P[i + 1][0]) i++; const t = clamp((zz - P[i][0]) / (P[i + 1][0] - P[i][0])); return lerp(P[i][1], P[i + 1][1], t) * th }
        for (let a = 0; a < 3; a++) for (let c2 = 0; c2 < 3; c2++) {
          const t = a / 2, zz = z - t * L, u = f + (c2 / 2 - .5) * (q === 4 ? .86 : .78)
          const lift = (.0007 + t * .0017) * (under ? -1 : 1), y = zz > -.62 ? hy(zz) : under ? -.0012 : .0016
          // 站與站之間用權重內插，翅膀一彎覆羽跟著走
          const b2 = clamp(u, 0, 1)
          g.v(new V3(0, y + lift, zz), new V3(sg * (c2 - 1) * .22, under ? -1 : 1, z > .8 ? .5 : .05).normalize(), contourUV(under ? T.underCell : q > 2 ? 0 : T.topCell, c2 / 2, t), c, this.iC[k] + j, t * .14, 1, this.iC[k] + j + 1, b2)
        }
        g.grid(b, 3, 3, (sg > 0) === !!under)
      }
    }) }
  }
  private tail(g: Geo) {
    const t = this.sp.tail
    for (let i = 0; i < t.n; i++) { const c = (i - (t.n - 1) / 2) / ((t.n - 1) / 2), L = t.len * (1 - t.wedge * Math.abs(c)); this.quill(g, this.iTail + i, L, t.w, CELL.tailT, c >= 0 ? 1 : -1, (1 - Math.abs(c)) * .004, -1, [1, 1, 1], .55) }
  }

  /** 目前姿勢下的頂點與法線（CPU 蒙皮），給群鳥的頂點動畫貼圖用 */
  snapshot(pos: Float32Array, nor: Float32Array, o = 0) {
    const g = this.mesh.geometry, P = g.attributes.position.array, N = g.attributes.normal.array, I = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, M = this.M, k = this.sp.scale
    for (let v = 0; v < P.length / 3; v++) for (let c = 0; c < 3; c++) {
      let a = 0, b = 0
      for (let q = 0; q < 2; q++) { const w = W[v * 4 + q]; if (!w) continue; const m = I[v * 4 + q] * 16 + c; a += w * (M[m] * P[v * 3] + M[m + 4] * P[v * 3 + 1] + M[m + 8] * P[v * 3 + 2] + M[m + 12]); b += w * (M[m] * N[v * 3] + M[m + 4] * N[v * 3 + 1] + M[m + 8] * N[v * 3 + 2]) }
      pos[o + v * 4 + c] = a * k; nor[o + v * 4 + c] = b
    }
  }

  // ---------- 姿勢 ----------
  private set(i: number, x: THREE.Vector3, y: THREE.Vector3, z: THREE.Vector3, p: THREE.Vector3, mir: boolean, sz = 1) {
    const m = this.M, o = i * 16, a = mir ? -1 : 1
    // mir：以 Mir·M·Mir 共軛，右翅是左翅的鏡像但仍為正旋轉
    m[o] = x.x; m[o + 1] = x.y * a; m[o + 2] = x.z * a; m[o + 3] = 0
    m[o + 4] = y.x * a; m[o + 5] = y.y; m[o + 6] = y.z; m[o + 7] = 0
    m[o + 8] = z.x * a * sz; m[o + 9] = z.y * sz; m[o + 10] = z.z * sz; m[o + 11] = 0
    m[o + 12] = p.x * a; m[o + 13] = p.y; m[o + 14] = p.z; m[o + 15] = 1
  }
  private pivot(i: number, p: THREE.Vector3, e: THREE.Euler) { const m = m4.makeRotationFromEuler(e), v = v1.copy(p).applyMatrix4(m); m.elements[12] = p.x - v.x; m.elements[13] = p.y - v.y; m.elements[14] = p.z - v.z; m.toArray(this.M, i * 16) }
  apply(time: number) {
    const p = this.pose, sp = this.sp, w = sp.wing
    m4.identity().toArray(this.M, 0)
    this.uni.uFl.value.set(p.flutter * .0035, time, p.bend * .05, 0)
    this.pivot(this.iHead, v2.set(0, sp.profile[5][4], (sp.headZ[0] + sp.headZ[1]) / 2 - .01), e1.set(-p.headPitch, p.headYaw, 0, 'YXZ'))
    const hz = -.012, hy = this.legY
    for (let k = 0; k < 2; k++) { this.pivot(this.iLeg + k, v2.set(0, hy, hz), e1.set(lerp(1.72, -.75, p.legs), 0, 0)); const s = lerp(.42, 1, smooth(0, .4, p.legs)), o = (this.iLeg + k) * 16, M = this.M; for (let c = 0; c < 12; c++) M[o + c] *= s; M[o + 13] = hy + (M[o + 13] - hy) * s; M[o + 14] = hz + (M[o + 14] - hz) * s }   // 平時腳收進腹部羽毛裡
    // 尾
    const n = sp.tail.n, tp = p.tailPitch, rollSin = Math.sin(p.tailRoll)
    for (let i = 0; i < n; i++) {
      const c = (i - (n - 1) / 2) / ((n - 1) / 2), a = -c * (.05 + p.spread * .62), sa = Math.sin(a)
      Z.set(sa, tp - sa * rollSin - Math.abs(c) * p.spread * .10, Math.cos(a)).normalize(); Y.set(-rollSin, 1, 0); X.crossVectors(Y, Z).normalize(); Y.crossVectors(Z, X)
      this.set(this.iTail + i, X, Y, Z, O.set(-c * -.008 * 1, .002, sp.tail.z), false)
    }
    // 翅
    const up = Math.max(0, Math.cos(p.phase)) * p.amp          // 上舉時手腕收
    const f = clamp(p.fold + up * .22), ff = smooth(0, 1, f)
    const flap = p.dihedral + p.amp * Math.sin(p.phase), lag = p.amp * .55 * Math.sin(p.phase - 1.0)
    const drape = lerp(0, -.80, ff * ff)                          // 收翅時翼面貼著體側
    const phi = lerp(flap, 0, ff) + drape, phiH = phi + lerp(lag + p.bend * .10, 0, ff)
    const aH = lerp(-.34 - p.sweep * .5, -1.50, ff), aF = lerp(.42 + p.sweep * .25, 1.42, ff), aM = lerp(-.12 - p.sweep * .75 - p.brake * -.15, -1.54, ff)
    const S = O2.set(w.S[0], w.S[1], w.S[2])
    const dir = (a: number, ph: number, out: THREE.Vector3) => { const ca = Math.cos(a); return out.set(ca * Math.cos(ph), ca * Math.sin(ph), Math.sin(a)) }
    dir(aH, phi, A1); dir(aF, phi, A2); dir(aM, phiH, A3)
    E.copy(S).addScaledVector(A1, w.hum); W.copy(E).addScaledVector(A2, w.fore); T.copy(W).addScaledVector(A3, w.hand)
    const nS = w.nSec, nP = w.nPri, tw = p.twist
    for (let i = 0; i < nS + nP; i++) {
      const sec = i < nS, q = sec ? i / (nS - 1) : (i - nS) / (nP - 1), ph = sec ? lerp(phi, phiH, q * .3) : phiH
      let a = sec ? lerp(-1.62, -1.30, q) : lerp(-1.24, -.30 - w.finger * .0 - p.sweep * .72, this.primaryCurve[i - nS])
      a = lerp(a, -1.545 + (sec ? .05 * q : .055 - .05 * q), ff)
      if (sec) { if (i < 3) O.copy(S).lerp(E, .30 + i * .27); else O.copy(E).lerp(W, (i - 3 + .3) / (nS - 3)) }   // 前三根是三級飛羽，填滿翅膀與身體之間
      else O.copy(W).lerp(T, (i - nS + .3) / nP)
      dir(a, ph, Z).negate()                                        // 局部 -z 指向羽尖
      N0.set(-Math.sin(ph), Math.cos(ph), 0)
      // 迎角扭轉與手指狀翼尖上翹
      const lift = sec ? 0 : w.finger * q * (.16 + p.bend * .10) * (1 - ff)
      Z.addScaledVector(N0, -lift + tw * (sec ? .5 : 1) + (ff > .5 ? (i - nS) * -.0006 : 0)).normalize()
      X.crossVectors(N0, Z).normalize(); Y.crossVectors(Z, X)
      O.addScaledVector(N0, -.001)
      this.set(this.iF[0] + i, X, Y, Z, O, false); this.set(this.iF[1] + i, X, Y, Z, O, true)
    }
    this.tip.copy(O).addScaledVector(Z, -w.pri[2] * .92)
    // 翼面站位：從骨頭指向「肩—腕」前緣線
    const ST = this.stations
    dir(1.2, phi, A1); dir(aM + 1.35, phiH, A2)
    LE.copy(S).add(v1.set(.006, 0, .022 * (w.chord / .035)))
    for (let j = 0; j < ST.length; j++) {
      const s = ST[j]; let ph = phi
      if (s.seg < 0) { O.copy(S).add(v1.set(-.012, 0, -.030)); Q.copy(LE).add(v1.set(-.012, 0, .004)) }
      else if (s.seg === 0) { O.copy(E).lerp(W, s.s); Q.copy(LE).lerp(W, .12 + .88 * s.s); Q.addScaledVector(A1, w.chord * .42) }
      else { ph = phiH; O.copy(W).lerp(T, s.s); Q.copy(O).addScaledVector(A2, w.chord * lerp(.55, .22, s.s)) }
      Z.copy(Q).sub(O); let l = Z.length(); const mn = w.chord * .3; if (l < mn) { dir(1.2, ph, Z); l = mn } Z.normalize()
      l = Math.max(l, mn); N0.set(-Math.sin(ph), Math.cos(ph), 0); X.crossVectors(N0, Z).normalize(); Y.crossVectors(Z, X).normalize()
      this.set(this.iC[0] + j, X, Y, Z, O, false, l); this.set(this.iC[1] + j, X, Y, Z, O, true, l)
    }
  }
}
const m4 = new THREE.Matrix4(), v1 = new V3(), v2 = new V3(), e1 = new THREE.Euler(), X = new V3(), Y = new V3(), Z = new V3(), O = new V3(), O2 = new V3(), A1 = new V3(), A2 = new V3(), A3 = new V3(), E = new V3(), W = new V3(), T = new V3(), N0 = new V3(), LE = new V3(), Q = new V3()
void damp
