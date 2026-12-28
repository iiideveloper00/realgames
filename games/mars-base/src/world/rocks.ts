// 岩石：四種程序化岩型 × 五級細節，全部用 thin instance；大石頭合併成一個靜態碰撞網格。
import { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { CreateIcoSphere } from '@babylonjs/core/Meshes/Builders/icoSphereBuilder'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { mat, tex, RockPlugin, MarsMat } from './materials'
import { rngOf } from '../geo'
import type { Terrain } from './terrain'
import { roadDist } from './route'
import { bin } from '../pre'

const SUB = [1, 2, 4, 8, 16], TYPES = 4      // 細分 → 20/80/320/1280/5120 三角形
export interface Rock { x: number; z: number; s: number; t: number; m: Matrix; y: number; gone?: boolean; never?: boolean }
/** 會蓋東西的範圍：石頭碰撞分成裡外兩塊，蓋房子時只重建裡面那塊 */
export const NEAR = 60
export class Rocks {
  all: Rock[] = []; mat!: MarsMat; private meshes: Mesh[][] = []; private cx = 1e9; private cz = 1e9; private pebble!: Mesh; private grid = new Map<number, Rock[]>()
  casters: Mesh[] = []; tris = 0
  constructor(private scene: Scene, private terrain: Terrain) {}
  async load(n: number, rest: () => Promise<void>) {
    this.fill(new Float32Array(await bin('./data/rocks.bin', n * 24)), n, true)
    await rest(); this.mat = mat(this.scene, 'rock', { rough: .86, dust: .72, cut: false }); new RockPlugin(this.mat, { tRock: tex(this.scene, 'rock.webp'), tRockN: tex(this.scene, 'rock_n.webp', 1, true) })
    for (let t = 0; t < TYPES; t++) { await rest(); this.meshes.push(SUB.map((s, l) => { const m = this.shape(t, s, l); m.material = this.mat; m.receiveShadows = true; m.isPickable = false; m.alwaysSelectAsActiveMesh = true; m.doNotSyncBoundingInfo = true; m.freezeWorldMatrix(); m.setEnabled(false); return m })) }
    this.casters = this.meshes.flatMap(m => [m[2], m[3], m[4]])
    this.pebble = this.shape(9, 1, 0); this.pebble.material = this.mat; this.pebble.alwaysSelectAsActiveMesh = true; this.pebble.isPickable = false; this.pebble.receiveShadows = true; this.pebble.doNotSyncBoundingInfo = true; this.pebble.freezeWorldMatrix(); this.groupDraws()
  }
  // 這些網格的世界矩陣皆為單位矩陣，材質、燈光遮罩及頂點欄位也完全相同。
  // 借碎石的主畫面 pass 綁定一次 PBR，仍逐批送出原來的 VAO、索引和份數。
  // 碎石不投影，陰影 pass 仍由原本的各級岩石獨立處理。
  private batches: Mesh[] = []
  get grouped() { return !this.hidden && this.pebble.isEnabled() && this.pebble.thinInstanceCount > 0 }
  private groupDraws() {
    const lead = this.pebble
    this.batches = this.meshes.flat()
    for (const m of this.batches) (m as any).rockBatch = true
    const draw = lead._renderWithThinInstances.bind(lead)
    lead._renderWithThinInstances = (sub, fill, effect, engine) => {
      for (const m of this.batches) if (m.isEnabled() && m.isVisible && m.thinInstanceCount)
        m._renderWithThinInstances(m.subMeshes[0], fill, effect, engine)
      draw(sub, fill, effect, engine)
    }
  }
  private fill(f: Float32Array, n: number, road: boolean) {
    const q = new Quaternion(), nrm = new Vector3()
    for (let i = 0; i < n; i++) {
      const [x, z, s, t, yaw, sq] = f.subarray(i * 6, i * 6 + 6); if (road && s > .42 && roadDist(x, z) < 4.5 + s * 1.3) continue; this.terrain.normal(x, z, nrm, 1); if (s > .3 && nrm.y < .80) continue   // 陡坡上留不住大石頭
      Quaternion.RotationYawPitchRollToRef(yaw, nrm.z * .7, -nrm.x * .7, q); const y = this.terrain.height(x, z) + s * (sq * .30 - .12)
      const r: Rock = { x, z, s, t: t % TYPES, y, m: Matrix.Compose(new Vector3(s, s * sq * .86, s * (1.35 - sq * .35)), q, new Vector3(x, y, z)) }
      this.all.push(r); const k = this.key(x, z); (this.grid.get(k) ?? this.grid.set(k, []).get(k)!).push(r)
    }
  }
  /** 0 基地、1 大峽谷：石頭清單、格子、碰撞分塊整組換 */
  private sets: { all: Rock[]; grid: Map<number, Rock[]>; cells: Rock[][] | null }[] = []; private land = 0
  async load2() { if (this.sets[1]) return; const f = new Float32Array(await bin('./data/rocks2.bin', this.terrain.canyon.rocks * 24)); this.sets[0] = { all: this.all, grid: this.grid, cells: this.cells }; this.all = []; this.grid = new Map(); this.cells = null; this.terrain.peek(1, () => this.fill(f, f.length / 6, false)); this.sets[1] = { all: this.all, grid: this.grid, cells: null }; this.take(0) }
  private take(k: number) { const s = this.sets[k]; this.all = s.all; this.grid = s.grid; this.cells = s.cells }
  use(k: number) { if (k === this.land || !this.sets[k]) return; this.sets[this.land].cells = this.cells; this.land = k; this.take(k); this.cx = 1e9 }
  private key(x: number, z: number) { return (Math.floor(x / 32) + 64) * 1000 + Math.floor(z / 32) + 64 }
  /** 圓球底稿：同一種細分只算一次；合併重複頂點才能算平滑法線 */
  private balls = new Map<number, { V: number[]; J: number[] }>()
  private ball(sub: number) {
    const o = this.balls.get(sub); if (o) return o; const src = CreateIcoSphere('r', { radius: 1, subdivisions: sub, flat: false }, this.scene), P = src.getVerticesData('position')!, I = src.getIndices()!; src.dispose()
    const map = new Map<number, number>(), V: number[] = [], J: number[] = []; for (const i of I) { const k = ((Math.round(P[i * 3] * 5e3) + 8192) * 16384 + Math.round(P[i * 3 + 1] * 5e3) + 8192) * 16384 + Math.round(P[i * 3 + 2] * 5e3) + 8192; let j = map.get(k); if (j === undefined) { j = V.length / 3; map.set(k, j); V.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]) } J.push(j) } const r = { V, J }; this.balls.set(sub, r); return r
  }
  /** 隨機平面切出稜角，再加上風蝕起伏 */
  private shape(type: number, sub: number, lod: number) {
    const r = rngOf(type * 77 + 5), planes = Array.from({ length: 13 + type * 3 }, () => { const y = r() * 2 - 1, a = r() * 6.283, h = Math.sqrt(1 - y * y); return { n: new Vector3(Math.cos(a) * h, y, Math.sin(a) * h), d: .72 + r() * .30 } })
    const { V: V0, J } = this.ball(sub), V = V0.slice()
    const wob = (x: number, y: number, z: number, f: number) => Math.sin(x * f + type * 3.1 + Math.sin(y * f * 1.3)) * Math.sin(y * f * 1.1 + type + Math.sin(z * f * .9)) * Math.sin(z * f * 1.2 + 1.7 + Math.sin(x * f * 1.1))
    for (let i = 0; i < V.length; i += 3) {
      const l = Math.hypot(V[i], V[i + 1], V[i + 2]), x = V[i] / l, y = V[i + 1] / l, z = V[i + 2] / l; let d = 1.12
      for (const p of planes) { const c = p.n.x * x + p.n.y * y + p.n.z * z; if (c > .05) { const e = p.d / c; d = d < e ? d : e + (d - e) * .06 } }
      d *= 1 + .07 * wob(x, y, z, 3.2) + (lod > 1 ? .028 * wob(x, y, z, 9) : 0) + (lod > 2 ? .012 * wob(x, y, z, 23) : 0); V[i] = x * d; V[i + 1] = y * d; V[i + 2] = z * d
    }
    const N: number[] = []; VertexData.ComputeNormals(V, J, N); const vd = new VertexData(); vd.positions = V; vd.indices = J; vd.normals = N
    const C: number[] = []; for (let i = 0; i < V.length; i += 3) { const a = Math.min(1, .62 + Math.max(0, V[i + 1] + .75) * .5); C.push(a, a, a, 1) } vd.colors = C      // 底部烘暗，接地感
    const m = new Mesh('rock' + type + '_' + lod, this.scene); vd.applyToMesh(m); return m
  }
  /** 這一帶沒有會撞到的大石頭 */
  free(x: number, z: number, rad: number) { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const r of this.grid.get(this.key(x + i * 32, z + j * 32)) ?? []) if (r.s > .4 && !r.gone && Math.hypot(r.x - x, r.z - z) < rad + r.s) return false; return true }
  /** 取已建好的 80 面岩石，供飛行關合併碎石。 */
  fragment(type: number) { return this.meshes[type][1] }
  /** 給洞穴落石用的同款石頭 */
  clone(t: number, name: string) { const o = this.shape(t, 4, 2); o.name = name; o.setEnabled(true); return o }
  hide(on: boolean) { this.hidden = on; for (const m of [...this.meshes.flat(), this.pebble]) m.isVisible = !on } private hidden = false
  /** 大石頭的碰撞三角形（供 Havok 靜態網格） */
  private cells: Rock[][] | null = null
  /** 碰撞分塊：0 是基地附近，1～64 是 128 公尺一格的外圍 */
  cellOf(r: { x: number; z: number }) { return Math.hypot(r.x, r.z) < NEAR ? 0 : 1 + Math.max(0, Math.min(7, Math.floor((r.x + 512) / 128))) + 8 * Math.max(0, Math.min(7, Math.floor((r.z + 512) / 128))) }
  collider(cell: number, min = .38): Mesh | null {
    if (!this.cells) { this.cells = Array.from({ length: 65 }, () => []); for (const r of this.all) if (r.s >= min) this.cells[this.cellOf(r)].push(r) }
    const P: number[] = [], I: number[] = [], v = new Vector3(), o = new Vector3(); const src = this.meshes.map(m => [m[0], m[1]].map(q => ({ p: q.getVerticesData('position')!, i: q.getIndices()! })))
    for (const r of this.cells[cell]) { if (r.gone) continue; const s = src[r.t][r.s > .6 ? 1 : 0], b = P.length / 3; for (let i = 0; i < s.p.length; i += 3) { v.set(s.p[i], s.p[i + 1], s.p[i + 2]); Vector3.TransformCoordinatesToRef(v, r.m, o); P.push(o.x, o.y, o.z) } for (const i of s.i) I.push(b + i) }
    if (!I.length) return null; const m = new Mesh('rockCol', this.scene), vd = new VertexData(); vd.positions = P; vd.indices = I; vd.applyToMesh(m); m.isVisible = false; m.isPickable = false; return m
  }
  /** 基地附近少了哪些大石頭（碰撞要不要重建的依據） */
  goneKey() { let k = 0; this.all.forEach((r, i) => { if (r.gone && r.s >= .38 && Math.hypot(r.x, r.z) < NEAR) k = (k * 31 + i + 1) | 0 }); return k }
  private readonly empty: Rock[] = []
  private readonly groups = Array.from({ length: TYPES }, () => [] as Rock[])
  private collect = (r: Rock) => { this.groups[r.t].push(r) }
  near(x: number, z: number, rad: number, f: (r: Rock) => void) { const a = Math.floor((x - rad) / 32), b = Math.floor((x + rad) / 32), c = Math.floor((z - rad) / 32), d = Math.floor((z + rad) / 32); for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) for (const r of this.grid.get((i + 64) * 1000 + j + 64) ?? this.empty) if (!r.gone && (r.x - x) ** 2 + (r.z - z) ** 2 < rad * rad) f(r) }
  /** 清掉建築位置下的石頭 */
  clear(x: number, z: number, rad: number) { let n = 0; this.near(x, z, rad + 4, r => { if (Math.hypot(r.x - x, r.z - z) < rad + r.s * .7) { r.gone = true; n++ } }); if (n) this.cx = 1e9; return n }
  /** 載入時就永久清掉（科學點、天窗坑、降落場），不會被 restore 放回來 */
  clearForever(x: number, z: number, rad: number) { this.clear(x, z, rad); for (const r of this.all) if (r.gone) r.never = true }
  /** 讀檔重來時把清掉的石頭放回來 */
  restore() { for (const r of this.all) r.gone = !!r.never; this.cx = 1e9 }
  /** 走了五公尺才重排一次，而且一格只排一種石頭：緩衝區重複使用，不會一次送一大包 */
  update(c: Vector3, quality: number) {
    if (this.hidden) return; const far = (c.x - this.cx) ** 2 + (c.z - this.cz) ** 2
    if (far >= 25) { this.cx = c.x; this.cy = c.y; this.cz = c.z; this.k = [.62, .85, 1.1][quality]; this.rad = [8, 12, 16][quality]; this.st = 0; if (far > 900) while (this.st <= TYPES) this.stage(); return }
    if (this.st <= TYPES) this.stage()
  }
  private cy = 0; private k = 1; private rad = 12; private st = 99; private bufs = new Map<Mesh, Float32Array>(); private cnt = new Map<Mesh, number>(); private ct = [0, 0, 0, 0, 0]
  private pick = (r: Rock) => {
    if (r.gone) return; const d = Math.sqrt((r.x - this.cx) ** 2 + (r.z - this.cz) ** 2 + (r.y - this.cy) ** 2) - r.s, e = d / (r.s * this.k); if (e > 240) return
    const l = e < 5.5 && r.s > .5 ? 4 : e < 17 ? 3 : e < 46 ? 2 : e < 130 ? 1 : 0; this.push(this.meshes[r.t][l], r.m); this.ct[r.t] += SUB[l] ** 2 * 20
  }
  private push(m: Mesh, x: Matrix) { const n = this.cnt.get(m) ?? 0; let b = this.bufs.get(m); if (!b || b.length < (n + 1) * 16) { const o = b; b = new Float32Array(Math.max(64, n * 2) * 16); if (o) b.set(o); this.bufs.set(m, b) } b.set(x.m as unknown as Float32Array, n * 16); this.cnt.set(m, n + 1) }
  /** 換掉一個網格的實例；裝得下就只更新用到的那一段 */
  private send(m: Mesh) {
    const n = this.cnt.get(m) ?? 0, b = this.bufs.get(m); if (!n || !b) { m.setEnabled(false); return } const st = (m as any)._thinInstanceDataStorage
    if (st.matrixData !== b) m.thinInstanceSetBuffer('matrix', b, 16, false); else st.matrixBuffer.updateDirectly(b, 0, n); m.thinInstanceCount = n; m.setEnabled(true)
  }
  private stage() {
    const t = this.st
    // 四種細節批次共用同一次格網查詢。每批仍分格上傳，避免換鏡時掃四次。
    if (t === 0) {
      for (const group of this.groups) group.length = 0
      this.near(this.cx, this.cz, 330 * this.k, this.collect)
    }
    if (t < TYPES) { for (const m of this.meshes[t]) this.cnt.set(m, 0); this.ct[t] = 0; for (const r of this.groups[t]) this.pick(r); for (const m of this.meshes[t]) this.send(m) } else {
      // 腳邊的小碎石：由座標決定，走回來還在原地
      const S = .62, nr = Math.ceil(this.rad / S), ci = Math.round(this.cx / S), cj = Math.round(this.cz / S), p = this.pebble; this.cnt.set(p, 0)
      let sd = 0; const r = () => { sd = sd + 0x6d2b79f5 | 0; let q = Math.imul(sd ^ sd >>> 15, 1 | sd); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296 };
      for (let j = -nr; j <= nr; j++) for (let i = -nr; i <= nr; i++) {
        sd = ((ci + i) * 73856093) ^ ((cj + j) * 19349663); const a = r(); if (a > .55 || i * i + j * j > nr * nr) continue
        const x = (ci + i + r()) * S, z = (cj + j + r()) * S, s = .014 + .05 * r() ** 3; Quaternion.RotationYawPitchRollToRef(r() * 6, r() * 6, r(), QT); Matrix.ComposeToRef(VS.set(s, s * .7, s * 1.2), QT, VP.set(x, this.terrain.height(x, z) + s * .25, z), MT); this.push(p, MT)
      }
      this.send(p); this.ct[TYPES] = this.cnt.get(p)! * 20
    }
    this.st++; this.tris = this.ct.reduce((a, b) => a + b, 0)
  }
}
const QT = new Quaternion(), MT = new Matrix(), VS = new Vector3(), VP = new Vector3()
