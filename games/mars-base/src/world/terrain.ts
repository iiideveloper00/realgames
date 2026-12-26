// 地形：四元樹分塊 LOD（離鏡頭近細、遠粗），高度資料與物理共用同一份。
import { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Camera } from '@babylonjs/core/Cameras/camera'
import { mat, tex, TerrainPlugin, MarsMat } from './materials'
import { PAD, PIT } from './route'
import { breathe, get } from '../pre'
import type { Cave } from './cave'

const Q = 32
interface Node { x: number; z: number; s: number; kids?: Node[]; mesh?: Mesh }
export interface TMeta { n: number; size: number; lo: number; hi: number; fn: number; fsize: number; flo: number; fhi: number; rocks: number; scarp: [number, number]; probe: [number, number] }
export class Terrain {
  h!: Float32Array; far!: Float32Array; meta!: TMeta; mat!: MarsMat
  private root: Node = { x: -4096, z: -4096, s: 8192 }; private idx!: Uint16Array; private shown = new Set<Mesh>(); private budget = 0; nodes = 0
  constructor(private scene: Scene) {}
  async load() {
    const [m, a, b] = await Promise.all([get('./data/terrain.json').then(r => r.json()), get('./data/height.bin').then(r => r.arrayBuffer()), get('./data/far.bin').then(r => r.arrayBuffer())])
    this.meta = m
    const conv = (buf: ArrayBuffer, lo: number, hi: number) => { const u = new Uint16Array(buf), f = new Float32Array(u.length), k = (hi - lo) / 65535; for (let i = 0; i < u.length; i++) f[i] = lo + u[i] * k; return f }
    this.h = conv(a, m.lo, m.hi); this.far = conv(b, m.flo, m.fhi)
    await breathe(); this.carve()
    // 索引：主面＋四邊裙襬
    const I: number[] = [], w = Q + 1
    for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const p = j * w + i; I.push(p, p + 1, p + w + 1, p, p + w + 1, p + w) }
    let k = w * w
    const skirt = (get: (i: number) => number, flip: boolean) => { for (let i = 0; i < Q; i++) { const p = get(i), q = get(i + 1), r = k + i, s = k + i + 1; flip ? I.push(p, r, q, q, r, s) : I.push(p, q, r, q, s, r) } k += w }
    skirt(i => i, false); skirt(i => Q * w + i, true); skirt(i => i * w, true); skirt(i => i * w + Q, false)
    this.idx = new Uint16Array(I)
    const s = this.scene, T = (f: string, l = false) => tex(s, f, 1, l), nr = T('terrain_n.webp', true), sp = T('terrain_s.webp', true)
    for (const t of [nr, sp]) { t.wrapU = t.wrapV = 0 }
    this.mat = mat(s, 'terrain', { rough: .95, dust: 0, cut: false }); new TerrainPlugin(this.mat, { tNrm: nr, tSpl: sp, tReg: T('regolith.webp'), tRegN: T('regolith_n.webp', true), tBed: T('bedrock.webp'), tBedN: T('bedrock_n.webp', true), tSand: T('sand.webp'), tSandN: T('sand_n.webp', true), tRock: T('rock.webp'), tRockN: T('rock_n.webp', true), tIceT: T('ice.webp') })
    this.mat.specularIntensity = .55
  }
  pitY = 0; cave: Cave | null = null
  /** 挖出天窗坑（裡面會被著色器挖空，看到的是豎井網格），並把降落場整平 */
  private carve() {
    const n = this.meta.n, h = this.h; this.pitY = this.smp(h, n, PIT[0] + 512, PIT[1] + 512); const padY = this.smp(h, n, PAD[0] + 512, PAD[1] + 512)
    for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const r = Math.hypot(i, j), a = (PIT[1] + 512 + j) * n + PIT[0] + 512 + i, b = (PAD[1] + 512 + j) * n + PAD[0] + 512 + i; if (r < 15) { const k = Math.min(1, Math.max(0, (15 - r) / 4)); h[a] += (this.pitY - h[a]) * k } if (r < 9.2) h[a] = this.pitY - 18; else if (r < 10.4) h[a] = this.pitY - .5; if (r < 12) { const k = Math.min(1, (12 - r) / 4); h[b] += (padY - h[b]) * k } }
  }
  /** 在洞裡時整片地形不畫 */
  hide(on: boolean) { for (const m of this.shown) m.setEnabled(!on) }
  private smp(a: Float32Array, n: number, u: number, v: number) {
    u = Math.max(0, Math.min(n - 1.0001, u)); v = Math.max(0, Math.min(n - 1.0001, v)); const i = u | 0, j = v | 0, x = u - i, y = v - j, p = j * n + i, A = a[p], B = a[p + 1], C = a[p + n], D = a[p + n + 1]
    return x > y ? A + (B - A) * x + (D - B) * y : A + (D - C) * x + (C - A) * y    // 與三角形切法一致
  }
  height(x: number, z: number) {
    if (this.cave) return this.cave.height(x, z)
    return this.surface(x, z)
  }
  /** 角色最低不能低於這裡（洞裡的裂口邊緣公式和網格有落差，放寬一點） */
  safe(x: number, z: number) { return this.cave ? this.cave.height(x, z) - 6 : this.surface(x, z) }
  surface(x: number, z: number) {
    const m = this.meta
    return Math.abs(x) <= 512 && Math.abs(z) <= 512 ? this.smp(this.h, m.n, x + 512, z + 512) : this.smp(this.far, m.fn, (x / m.fsize + .5) * (m.fn - 1), (z / m.fsize + .5) * (m.fn - 1))
  }
  normal(x: number, z: number, out = new Vector3(), e = .6) { return out.set(this.height(x - e, z) - this.height(x + e, z), 2 * e, this.height(x, z - e) - this.height(x, z + e)).normalize() }
  private build(n: Node) {
    const w = Q + 1, st = n.s / Q, P = new Float32Array((w * w + 4 * w) * 3), N = new Float32Array(P.length), v = new Vector3(), cx = n.x + n.s / 2, cz = n.z + n.s / 2; let k = 0
    const put = (i: number, j: number, dy: number) => { const x = n.x + i * st, z = n.z + j * st; P[k] = x - cx; P[k + 1] = this.surface(x, z) - dy; P[k + 2] = z - cz; this.normal(x, z, v, Math.max(1, st)); N[k] = v.x; N[k + 1] = v.y; N[k + 2] = v.z; k += 3 }
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) put(i, j, 0)
    const d = st * 2.4 + .3; for (let i = 0; i < w; i++) put(i, 0, d); for (let i = 0; i < w; i++) put(i, Q, d); for (let i = 0; i < w; i++) put(0, i, d); for (let i = 0; i < w; i++) put(Q, i, d)
    const m = new Mesh('t', this.scene), vd = new VertexData(); vd.positions = P; vd.normals = N; vd.indices = this.idx; vd.applyToMesh(m)
    m.position.set(cx, 0, cz); m.material = this.mat; m.receiveShadows = true; m.isPickable = false; m.freezeWorldMatrix(); m.doNotSyncBoundingInfo = true; m.setEnabled(false); n.mesh = m; this.nodes++; return m
  }
  update(cam: Camera, quality: number) {
    if (this.cave) return
    const c = cam.globalPosition, next = new Set<Mesh>(), K = [.75, .9, 1.02][quality]; this.budget = 5
    const visit = (n: Node) => {
      const dx = Math.max(n.x - c.x, c.x - n.x - n.s, 0), dz = Math.max(n.z - c.z, c.z - n.z - n.s, 0), y = this.height(Math.max(n.x, Math.min(n.x + n.s, c.x)), Math.max(n.z, Math.min(n.z + n.s, c.z))), d = Math.hypot(dx, dz, Math.max(0, c.y - y) * .6)
      const inner = n.x < 512 && n.x + n.s > -512 && n.z < 512 && n.z + n.s > -512, min = inner ? 32 : 512
      if (n.s > min && d < n.s * K) {
        if (!n.kids) { const h = n.s / 2; n.kids = [0, 1, 2, 3].map(i => ({ x: n.x + (i & 1) * h, z: n.z + (i >> 1) * h, s: h })) }
        let ok = true
        for (const q of n.kids) if (!q.mesh) { if (this.budget-- > 0 || !n.mesh) this.build(q); else ok = false }
        if (ok) { for (const q of n.kids) visit(q); return }
      } else if (n.kids && d > n.s * K * (this.nodes > 190 ? 1.12 : 2.2)) { this.drop(n) }   // 平常多留一圈免得來回重建；磚太多就早點回收
      if (!n.mesh) this.build(n)
      next.add(n.mesh!)
    }
    visit(this.root)
    for (const m of this.shown) if (!next.has(m)) m.setEnabled(false)
    for (const m of next) if (!this.shown.has(m)) m.setEnabled(true)
    this.shown = next
  }
  private drop(n: Node) { for (const k of n.kids!) { if (k.kids) this.drop(k); if (k.mesh) { this.shown.delete(k.mesh); k.mesh.dispose(); this.nodes-- } } n.kids = undefined }
}
