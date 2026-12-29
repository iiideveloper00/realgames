// 場景物件：補給箱、鑽機、老探測器、科學露頭，以及讀取掃描模型的共用函式。
import { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { Geo, Kit, rngOf } from '../geo'
import { M } from '../mats'
import { have } from '../env'
import { mat, tex, RockPlugin, MarsMat } from '../world/materials'
import type { Terrain } from '../world/terrain'

/** 讀 tools/export_models.py 壓縮過的靜態模型；沒有檔案就回傳 null，由呼叫端用程序化模型頂替 */
export async function loadStatic(s: Scene, name: string, dust = .1): Promise<Mesh | null> {
  if (!have(`data/${name}.bin`)) return null
  try {
    const r = await fetch(`./data/${name}.bin`); if (!r.ok || (r.headers.get('content-type') ?? '').includes('html')) return null
    const buf = await r.arrayBuffer(), hl = new Uint32Array(buf, 0, 1)[0], h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl; const take = <T>(C: any, n: number): T => { o = Math.ceil(o / 4) * 4; const a = new C(buf, o, n); o += a.byteLength; return a }
    const nv = h.nv, qp = take<Uint16Array>(Uint16Array, nv * 3), qn = take<Int8Array>(Int8Array, nv * 3), qu = take<Uint16Array>(Uint16Array, nv * 2), qi = take<Uint16Array>(nv > 65535 ? Uint32Array : Uint16Array, h.ni)
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2); for (let i = 0; i < nv * 3; i++) { P[i] = h.min[i % 3] + qp[i] / 65535 * h.ext[i % 3]; N[i] = qn[i] / 127 } for (let i = 0; i < nv * 2; i++) U[i] = qu[i] / 65535
    const m = new Mesh(name, s), v = new VertexData(); v.positions = P; v.normals = N; v.uvs = U; v.indices = qi; v.applyToMesh(m); const k = mat(s, name + 'M', { tex: tex(s, name + '.webp'), rough: 1, metal: 1, dust, low: .2 }); k.metallicTexture = tex(s, name + '_mr.webp', 1, true); k.useRoughnessFromMetallicTextureGreen = true; k.useMetallnessFromMetallicTextureBlue = true; k.useRoughnessFromMetallicTextureAlpha = false
    m.material = k; m.receiveShadows = true; m.isPickable = false; (m as any).castS = true; return m
  } catch (e) { console.warn(name, e); return null }
}
const solid = (s: Scene, p: Vector3, yaw: number, w: number, h: number, d: number) => { const sh = new PhysicsShapeBox(new Vector3(0, h / 2, 0), Quaternion.Identity(), new Vector3(w, h, d), s); sh.filterMembershipMask = 1; const n = new TransformNode('pcol', s); n.position.copyFrom(p); n.rotationQuaternion = Quaternion.RotationYawPitchRoll(yaw, 0, 0); const b = new PhysicsBody(n, PhysicsMotionType.STATIC, false, s); b.shape = sh; return b }

/** 補給箱：鋁框、緩衝氣囊痕跡、可掀的上蓋 */
export class Crate {
  root: TransformNode; meshes: Mesh[] = []; lid: TransformNode; open = 0; openT = 0; on = true; body: PhysicsBody | null
  constructor(private s: Scene, T: Terrain, public x: number, public z: number, private yaw = .5) {
    const r = this.root = new TransformNode('crate', s); r.position.set(x, T.height(x, z), z); r.rotation.y = yaw
    const K = new Kit({ white: M.white, alu: M.alu, dark: M.dark, orange: M.orange, foil: M.foil, lampG: M.lampG }, { foil: 1.2 }), g = K.g
    g.white.at(0, .48, 0).box(1.7, .72, 1.05, .05).end(); for (const X of [-.8, .8]) for (const Z of [-.48, .48]) { g.alu.at(X, .46, Z).box(.09, .88, .09, .015).end(); g.dark.at(X, .03, Z).box(.2, .06, .2, .02).end() } for (const X of [-.4, .4]) g.orange.at(X, .48, 0).box(.12, .73, 1.06, .02).end()
    g.dark.at(0, .55, -.53).box(.34, .16, .03, .01).end(); g.lampG.at(.12, .55, -.55).box(.05, .03, .01, .003).end(); g.foil.at(0, .82, 0).box(1.5, .06, .9, .02).end(); for (const X of [-.62, .62]) g.alu.tube([[X, .7, -.53], [X, .74, -.62], [X + .16 * -Math.sign(X), .74, -.62], [X + .16 * -Math.sign(X), .7, -.53]], .014, 6)
    // 旁邊癱著的降落傘繩
    g.orange.tube([[.9, .8, .3], [1.6, .08, .9], [2.6, .05, .7], [3.4, .05, 1.6]], .014, 5, 2); g.orange.tube([[.9, .8, -.3], [1.5, .07, .2], [2.4, .05, .2], [3.4, .05, 1.5]], .014, 5, 2)
    this.meshes = K.build('crate', s, r); this.lid = new TransformNode('lid', s); this.lid.parent = r; this.lid.position.set(0, .86, .5); const L = new Kit({ white: M.white, alu: M.alu, orange: M.orange }); L.g.white.at(0, .04, -.5).box(1.72, .1, 1.07, .035).end(); for (const X of [-.4, .4]) L.g.orange.at(X, .045, -.5).box(.12, .105, 1.08, .02).end(); L.g.alu.at(0, .1, -.5).box(.5, .02, .3, .008).end(); this.meshes.push(...L.build('lid', s, this.lid)); this.body = solid(s, r.position, yaw, 1.75, .95, 1.1)
  }
  /** 舊存檔的基地那裡可能已經蓋了東西，就不放箱子 */
  show(on: boolean) { this.on = on; this.root.setEnabled(on); if (on && !this.body) this.body = solid(this.s, this.root.position, this.yaw, 1.75, .95, 1.1); if (!on && this.body) { this.body.shape?.dispose(); this.body.transformNode.dispose(); this.body.dispose(); this.body = null } }
  /** 箱身永遠不動；蓋子掀開之後也不會再動 */
  fixed(done: boolean) { return this.meshes.filter(m => (m.material !== M.lampG) && (m.parent === this.root || done)) }
  update(dt: number) { if (this.open === this.openT && this.lid.rotation.x === this.open * 4.05) return; this.open += (this.openT - this.open) * Math.min(1, dt * 2.2); if (Math.abs(this.openT - this.open) < .00001) this.open = this.openT; this.lid.rotation.x = this.open * 4.05 }   // 整片翻到箱子後面靠著，不會像一面牆擋在鏡頭前
}
/** 取冰鑽機：三腳架、馬達、旋轉鑽桿 */
export class Drill {
  root: TransformNode; meshes: Mesh[] = []; head: TransformNode; bit: TransformNode; core: Mesh; spin = 0
  constructor(s: Scene, T: Terrain, x: number, z: number, yaw: number) {
    const r = this.root = new TransformNode('drill', s); r.position.set(x, T.height(x, z), z); r.rotation.y = yaw
    const K = new Kit({ alu: M.alu, dark: M.dark, white: M.white, orange: M.orange }), g = K.g; for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .52; g.alu.tube([[Math.cos(a) * .10, 1.75, Math.sin(a) * .10], [Math.cos(a) * .72, .03, Math.sin(a) * .72]], .024, 8); g.dark.at(Math.cos(a) * .73, .02, Math.sin(a) * .73).cyl(.09, .04, 14).end(); g.alu.tube([[Math.cos(a) * .42, .86, Math.sin(a) * .42], [0, .72, 0]], .012, 6) }
    g.alu.at(-.10, 1.25, 0).box(.045, 1.9, .045, .008).end(); g.alu.at(.10, 1.25, 0).box(.045, 1.9, .045, .008).end(); g.white.at(0, 1.78, 0).box(.3, .1, .22, .02).end(); this.meshes = K.build('rig', s, r)
    this.head = new TransformNode('dh', s); this.head.parent = r; this.head.position.y = 2.0; const H = new Kit({ white: M.white, dark: M.dark, orange: M.orange }); H.g.white.cyl(.13, .34, 22, .03); H.g.dark.at(0, .19, 0).cyl(.09, .06, 18).end(); H.g.orange.at(0, -.1, 0).cyl(.135, .05, 22).end(); H.g.dark.at(.18, 0, 0).box(.14, .05, .05, .01).end(); H.g.dark.at(-.18, 0, 0).box(.14, .05, .05, .01).end(); this.meshes.push(...H.build('dhead', s, this.head))
    this.bit = new TransformNode('bit', s); this.bit.parent = this.head; const B = new Kit({ alu: M.alu, dark: M.dark }); B.g.alu.at(0, -1.0, 0).cyl(.038, 1.7, 14).end(); const sp: [number, number, number][] = []; for (let i = 0; i <= 90; i++) { const t = i / 90; sp.push([Math.cos(t * 9 * 6.283) * .05, -.25 - t * 1.6, Math.sin(t * 9 * 6.283) * .05]) } B.g.alu.tube(sp, .012, 5); this.meshes.push(...B.build('dbit', s, this.bit))
    const c = new Geo(); c.cyl(.036, .5, 20, .004); const im = mat(s, 'core', { tex: tex(s, 'ice.webp'), rough: .18, dust: 0 }); im.albedoColor.set(1.3, 1.35, 1.4); this.core = c.mesh('core', s, im); this.core.parent = r; this.core.setEnabled(false); this.meshes.push(this.core)
  }
  set(depth: number, spin: number, dt: number) { this.head.position.y = 2.0 - depth * 1.55; this.spin += spin * dt * 14; this.bit.rotation.y = this.spin }
  dispose() { this.core.material?.dispose(false, true); this.root.dispose() }
}
export type SiteId = 'pebble' | 'mud' | 'berry' | 'vein' | 'cross' | 'probe'
export interface Site { id: SiteId; x: number; z: number; name: string; text: string; sp: number; spec: [number, number][] }
/** 科學站：文字內容對照真實的火星發現（好奇號、機會號、毅力號） */
export const SITES: Site[] = [
  { id: 'pebble', x: -176, z: -80, name: '圓圓的卵石', sp: 2, text: '河水磨圓的。', spec: [[.18, .3], [.42, .55], [.7, .8]] },
  { id: 'mud', x: -130, z: -126, name: '一頁頁的泥岩', sp: 2, text: '湖底一層層沉下來的。', spec: [[.15, .7], [.36, .35], [.62, .6], [.8, .25]] },
  { id: 'berry', x: 90, z: -48, name: '藍灰小圓珠', sp: 2, text: '地下水養大的鐵珠。', spec: [[.3, .9], [.55, .5], [.86, .4]] },
  { id: 'vein', x: -40, z: 118, name: '白色的線', sp: 2, text: '水走了，石膏留下。', spec: [[.22, .4], [.48, .95], [.52, .7], [.78, .3]] },
  { id: 'cross', x: 150, z: -138, name: '斜斜的紋路', sp: 1, text: '古老的風畫的。', spec: [[.2, .5], [.5, .45], [.74, .55]] },
  { id: 'probe', x: 268, z: -236, name: '老探測器', sp: 3, text: '它睡了很久。', spec: [[.25, .3], [.5, .3], [.75, .3]] },
]
export class SiteView {
  root: TransformNode; meshes: Mesh[] = []; pos: Vector3
  constructor(private s: Scene, private T: Terrain, public d: Site, probe: Mesh | null) {
    const r = this.root = new TransformNode('site_' + d.id, s); r.position.set(d.x, T.height(d.x, d.z), d.z); this.pos = r.position.clone()
    if (d.id === 'probe') { if (probe) { probe.parent = r; this.meshes.push(probe) } else this.oldProbe(); solid(s, r.position, 0, 2.2, 1.3, 2.2); return }
    ;(this as any)[d.id](); for (const m of this.meshes) (m as any).castS ??= true
  }
  static rock: Record<string, MarsMat> = {}
  private rm(n: string, c: [number, number, number], dust = .5) { return SiteView.rock[n] ??= (() => { const m = mat(this.s, 'rk' + n, { color: c, rough: .88, dust }); new RockPlugin(m, { tRock: tex(this.s, 'rock.webp'), tRockN: tex(this.s, 'rock_n.webp', 1, true) }); return m })() }
  /** 不規則岩板 */
  private slab(w: number, h: number, d: number, x: number, y: number, z: number, m: MarsMat, seed: number, rx = 0, ry = 0, rz = 0, rough = .09) {
    // 用隨機直線把橢圓切成不規則多邊形，像岩層沿節理裂開；上緣崩掉一點，頂面微微起伏
    const r = rngOf(seed), ring = 56, nc = 6 + Math.floor(r() * 4), cuts = Array.from({ length: nc }, (_, i) => [(i + (r() - .5) * .8) / nc * 6.283, .80 + r() * .18]), ph = r() * 9, P: Vector3[] = [], I: number[] = []
    const out = (a: number) => { let q = 1.04; for (const [c, e] of cuts) { const k = Math.cos(a - c); if (k > .15) q = Math.min(q, e / k) } return q * (1 + .022 * Math.sin(a * 9 + ph) + .014 * Math.sin(a * 23 + ph * 3)) }, bump = (u: number, v: number) => Math.min(.022, h * .12) * (Math.sin(u * 2.7 + ph) * Math.sin(v * 3.3 + ph * 2) + .4 * Math.sin(u * 7 + v * 5 + ph))
    const L = [[-.5, 1.02], [-.2, 1.0], [.12, .985], [.40, .975], [.5, .945], [.5, .62], [.5, .28]]
    L.forEach(([yy, k], l) => { for (let i = 0; i < ring; i++) { const a = i / ring * 6.283, q = out(a) * k * (l < 5 ? 1 + (r() - .5) * rough * .32 : 1), u = Math.cos(a) * w / 2 * q, v = Math.sin(a) * d / 2 * q; P.push(new Vector3(u, yy * h + (l > 3 ? bump(u, v) - (l === 4 ? r() * h * .06 : 0) : (r() - .5) * h * .08), v)) } }); P.push(new Vector3(0, h * .5 + bump(0, 0), 0))
    const top = P.length - 1, A = L.length - 1; for (let l = 0; l < A; l++) for (let i = 0; i < ring; i++) { const a = l * ring + i, b = l * ring + (i + 1) % ring; I.push(a, b, a + ring, b, b + ring, a + ring) } for (let i = 0; i < ring; i++) I.push(A * ring + i, A * ring + (i + 1) % ring, top)
    // 夾角小的面共用法線，稜線保持銳利
    const F: Vector3[] = [], at: number[][] = P.map(() => []); for (let i = 0; i < I.length; i += 3) { const a = P[I[i]], N = Vector3.Cross(P[I[i + 1]].subtract(a), P[I[i + 2]].subtract(a)); if (Vector3.Dot(N, a.add(P[I[i + 1]]).add(P[I[i + 2]])) < 0) { N.scaleInPlace(-1); const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t } N.normalize(); for (let k = 0; k < 3; k++) at[I[i + k]].push(F.length); F.push(N) }
    const p: number[] = [], n: number[] = []; for (let i = 0; i < I.length; i++) { const f = F[Math.floor(i / 3)], N = new Vector3(), q = P[I[i]]; for (const k of at[I[i]]) if (Vector3.Dot(F[k], f) > .80) N.addInPlace(F[k]); N.normalize(); p.push(q.x, q.y, q.z); n.push(N.x, N.y, N.z) }
    const o = new Mesh('slab', this.s), vd = new VertexData(); vd.positions = p; vd.normals = n; vd.indices = p.filter((_, i) => i % 3 === 0).map((_, i) => i); vd.applyToMesh(o); o.material = m; m.backFaceCulling = false; o.parent = this.root; o.position.set(x, y + this.T.height(this.d.x + x, this.d.z + z) - this.root.position.y, z); o.rotation.set(rx, ry, rz); o.receiveShadows = true; o.isPickable = false; this.meshes.push(o); return o
  }
  private scatter(n: number, rad: number, size: [number, number], m: MarsMat, seed: number, sq = .75, base?: (r: () => number) => [number, number, number]) {
    const g = new Geo(); g.sphere(1, 8); const o = g.mesh('bits', this.s, m); o.parent = this.root; const r = rngOf(seed), b: number[] = [], q = new Quaternion(), M4 = new Matrix(), t = new Array(16).fill(0)
    for (let i = 0; i < n; i++) { let x: number, y: number, z: number; const s = size[0] + (size[1] - size[0]) * r() ** 2.4; if (base) [x, y, z] = base(r); else { const a = r() * 6.283, d = rad * Math.sqrt(r()); x = Math.cos(a) * d; z = Math.sin(a) * d; y = this.T.height(this.d.x + x, this.d.z + z) - this.root.position.y + s * .3 } Quaternion.RotationYawPitchRollToRef(r() * 6, r() * .5, r() * .5, q); Matrix.ComposeToRef(new Vector3(s * (1 + r() * .4), s * sq, s), q, new Vector3(x, y, z), M4); M4.copyToArray(t); b.push(...t) }
    o.thinInstanceSetBuffer('matrix', new Float32Array(b), 16, true); o.alwaysSelectAsActiveMesh = false; o.thinInstanceRefreshBoundingInfo(); this.meshes.push(o); return o
  }
  pebble() { const a = this.rm('peb', [1.0, .92, .86], .25), b = this.rm('bed', [1.25, 1.02, .88], .35); this.slab(3.6, .5, 2.4, 0, .12, 0, b, 3, .05, .3, .06); this.slab(2.2, .42, 1.6, 1.6, .06, 1.6, b, 4, -.04, 1.2, 0); this.scatter(150, 1.5, [.03, .11], a, 5, .7, r => { const x = (r() - .5) * 2.6, z = (r() - .5) * 1.6; return [x, .37 + (r() - .5) * .04 - x * .06 * -1 * .0 - z * .05, z] }); this.scatter(170, 3.6, [.025, .10], a, 6) }
  mud() { const a = this.rm('mudA', [1.5, 1.28, 1.12], .22), b = this.rm('mudB', [1.12, .92, .82], .28); for (let i = 0; i < 11; i++) this.slab(3.8 - i * .24, .075 + (i % 3) * .022, 2.6 - i * .15, Math.sin(i * 1.7) * .10, .04 + i * .098, Math.cos(i * 2.1) * .10, i % 2 ? a : b, 20 + i, .05, .2 + i * .015, .03, .05); for (let i = 0; i < 9; i++) this.slab(.5 + i % 3 * .25, .05, .4, Math.cos(i * 2.4) * (2 + i % 4 * .5), .02, Math.sin(i * 2.4) * (1.8 + i % 3 * .5), a, 40 + i, .1, i, .1) }
  berry() { const a = mat(this.s, 'hema', { color: [.17, .165, .185], rough: .42, metal: .35, dust: .1 }), b = this.rm('bedL', [1.5, 1.25, 1.05], .3); this.slab(2.6, .28, 1.9, 0, .03, 0, b, 60, .02, .5, .03); this.scatter(420, 3.2, [.014, .030], a, 61, .95); this.scatter(120, 1, [.014, .028], a, 62, .95, r => { const x = (r() - .5) * 1.7, z = (r() - .5) * 1.1; return [x, .185, z] }) }
  vein() { const b = this.rm('veinB', [.95, .74, .64], .25), w = mat(this.s, 'gyps', { color: [.80, .79, .76], rough: .42, dust: .05 }); this.slab(3.4, .9, 2.3, 0, .28, 0, b, 70, .03, .1, .05); this.slab(1.7, .6, 1.3, 2.2, .14, .9, b, 71, 0, 1, .1); const r = rngOf(72), g = new Geo(); for (let k = 0; k < 7; k++) { const a = r() * 3.14, o = (r() - .5) * 1.2, pts: [number, number, number][] = []; for (let i = 0; i <= 12; i++) { const t = (i / 12 - .5) * 2.7, x = Math.cos(a) * t - Math.sin(a) * o + Math.sin(i * 1.3 + k) * .05, z = Math.sin(a) * t * .7 + Math.cos(a) * o * .7; if (Math.hypot(x / 1.45, z / .98) > .80) continue; pts.push([x, .724 - x * -.05 - z * .03, z]) } if (pts.length > 3) g.tube(pts, .016 + r() * .014, 6) } const m = g.mesh('veins', this.s, w); m.parent = this.root; this.meshes.push(m) }
  cross() { const a = this.rm('crA', [1.45, 1.16, .96], .2), b = this.rm('crB', [1.12, .86, .72], .2); for (let i = 0; i < 13; i++) this.slab(1.9, .07, 1.9, -1.35 + i * .21, .46, 0, i % 2 ? a : b, 80 + i, 0, .1, .46, .03); this.slab(3.7, .16, 2.3, 0, .06, 0, b, 95, 0, .1, .02); for (let i = 0; i < 4; i++) this.slab(3.3 - i * .15, .08, 2.0, .05 * i, .95 + i * .095, 0, i % 2 ? b : a, 100 + i, 0, .1, .03) }
  private oldProbe() { const K = new Kit({ foil: M.foil, alu: M.alu, cell: M.cell, white: M.white, dark: M.dark }, { foil: 1.4 }), g = K.g; g.foil.at(0, .75, 0).cyl(.75, .5, 8, .04).end(); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; g.alu.tube([[Math.cos(a) * .6, .7, Math.sin(a) * .6], [Math.cos(a) * 1.35, .05, Math.sin(a) * 1.35]], .04, 8); g.dark.at(Math.cos(a) * 1.36, .04, Math.sin(a) * 1.36).cyl(.2, .05, 16).end() } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; K.at(0, 1.02, 0, 0, a); g.cell.at(1.05, .01, 0).plane(.9, .8).end(); g.alu.at(1.05, -.015, 0).box(.94, .03, .84, .008).end(); K.end() } g.alu.tube([[.2, 1, 0], [.2, 1.9, 0]], .03, 8); g.white.at(.2, 1.95, 0).box(.28, .2, .22, .03).end(); g.dark.at(.36, 1.95, 0).cylX(.07, .1, 16).end(); this.meshes = K.build('probe', this.s, this.root) }
}
