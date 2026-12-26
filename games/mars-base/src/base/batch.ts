// 把不會動的零件依材質合併成一個網格：基地蓋得再大，繪製次數也不會跟著長。
import type { Scene } from '@babylonjs/core/scene'
import type { Material } from '@babylonjs/core/Materials/material'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'

interface Grp { mesh: Mesh; src: Mesh[]; key: string }
export class Batch {
  private g = new Map<Material | null, Grp>(); private own = new Map<Mesh, Grp>(); private todo: [Material | null, Mesh[], string][] = []
  constructor(private s: Scene, private name: string) {}
  get meshes() { return [...this.g.values()].map(x => x.mesh) }
  get busy() { return this.todo.length > 0 }
  /** 已經併進去的零件本身是關著的，要看它的上一層 */
  on(m: Mesh) { return this.own.has(m) ? !m.parent || m.parent.isEnabled() : m.isEnabled() }
  /** 拆掉合併結果，把原本的零件放回來 */
  clear() { this.todo = []; for (const x of this.g.values()) this.free(x); this.g.clear() }
  private free(x: Grp, keep?: Set<Mesh>) { x.mesh.dispose(); for (const m of x.src) if (this.own.get(m) === x && !keep?.has(m)) { this.own.delete(m); if (!m.isDisposed()) { this.s.addMesh(m); m.setEnabled(true) } } }
  /** 比對每種材質的零件有沒有變；沒變的那幾組完全不動 */
  plan(ms: Mesh[]) {
    const by = new Map<Material | null, Mesh[]>(); for (const m of ms) if (this.on(m) && m.getTotalVertices()) { if (this.own.has(m)) m.setEnabled(false); (by.get(m.material) ?? by.set(m.material, []).get(m.material)!).push(m) }
    const key = (l: Mesh[]) => l.map(m => { const w = m.computeWorldMatrix(true).m; return m.uniqueId + ':' + m.getTotalVertices() + ':' + (w[12] + w[13] * 3 + w[14] * 7 + w[0] * 11 + w[5] * 13 + w[8] * 17).toFixed(3) }).join()
    this.todo = []; for (const [mat, l] of by) { const k = key(l); if (this.g.get(mat)?.key !== k) this.todo.push([mat, l, k]) } for (const mat of this.g.keys()) if (!by.has(mat)) this.todo.push([mat, [], ''])
  }
  /** 一格只做 ms 毫秒（至少一組），舊的留到新的做好才換；回傳換掉的和新的 */
  step(ms: number): [Mesh[], Mesh[]] {
    const out: Mesh[] = [], add: Mesh[] = [], t = performance.now()
    while (this.todo.length && (!(out.length + add.length) || performance.now() - t < ms)) {
      const [mat, all, key] = this.todo.shift()!, l = all.filter(m => !m.isDisposed()), old = this.g.get(mat); let x: Grp | null = null
      if (l.length) { const mesh = this.merge(mat, l); x = { mesh, src: l, key }; add.push(mesh); for (const m of l) { if (!this.own.has(m)) this.s.removeMesh(m) /* 移出場景清單，每格就不必再檢查它 */; m.setEnabled(false) } }
      if (old) { out.push(old.mesh); this.free(old, new Set(l)) } if (x) { for (const m of l) this.own.set(m, x); this.g.set(mat, x) } else this.g.delete(mat)
    }
    return [out, add]
  }
  private merge(mat: Material | null, list: Mesh[]) {
    let nv = 0, ni = 0; for (const m of list) { nv += m.getTotalVertices(); ni += m.getTotalIndices() }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), C = list.some(m => m.isVerticesDataPresent('color')) ? new Float32Array(nv * 4).fill(1) : null, I = new Uint32Array(ni); let v = 0, i = 0
    for (const m of list) {
      const p = m.getVerticesData('position')!, n = m.getVerticesData('normal')!, u = m.getVerticesData('uv'), x = m.getIndices()!, w = m.computeWorldMatrix(true).m, c = p.length / 3
      for (let k = 0; k < c; k++) {
        const a = k * 3, o = (v + k) * 3, X = p[a], Y = p[a + 1], Z = p[a + 2], A = n[a], B = n[a + 1], C = n[a + 2]
        P[o] = X * w[0] + Y * w[4] + Z * w[8] + w[12]; P[o + 1] = X * w[1] + Y * w[5] + Z * w[9] + w[13]; P[o + 2] = X * w[2] + Y * w[6] + Z * w[10] + w[14]
        const nx = A * w[0] + B * w[4] + C * w[8], ny = A * w[1] + B * w[5] + C * w[9], nz = A * w[2] + B * w[6] + C * w[10], l = Math.hypot(nx, ny, nz) || 1; N[o] = nx / l; N[o + 1] = ny / l; N[o + 2] = nz / l
      }
      if (u) U.set(u, v * 2); if (C) { const q = m.getVerticesData('color'); if (q) C.set(q, v * 4) } for (let k = 0; k < x.length; k++) I[i + k] = x[k] + v; v += c; i += x.length
    }
    const o = new Mesh(`${this.name}_${mat?.name ?? 'shadow'}`, this.s), d = new VertexData(); d.positions = P; d.normals = N; d.uvs = U; if (C) d.colors = C; d.indices = I; d.applyToMesh(o); o.material = mat; o.receiveShadows = !!mat; o.isPickable = false; o.freezeWorldMatrix(); (o as any).castS = !mat; if (!mat) o.layerMask = 0; return o
  }
}
