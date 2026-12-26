// 影子車：把自己最快的一次錄下來，下次同一條路線一起跑。存在手機裡，一條路線約 15 KB。
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import type { Rover } from '../actors/rover'
import type { Game } from './game'
import { mat, MarsMat } from '../world/materials'

const HZ = 5, KEY = (id: string) => 'mars-base.ghost.' + id
export class Ghost {
  private rec: number[] = []; private old: number[] | null = null; splits: number[] = []; prev: number[] = []; private m: Mesh | null = null; private mt: MarsMat | null = null
  constructor(private g: Game, private id: string) {
    try { const o = JSON.parse(localStorage.getItem(KEY(id)) ?? 'null'); if (o?.r?.length > 20) { this.old = o.r; this.prev = o.s } } catch { /* 沒有影子就自己跑 */ }
    if (this.old) { this.mt = mat(g.w.scene, 'ghost', { color: [.25, .5, .62], emissive: [.10, .34, .46], rough: .4, alpha: .34, dust: 0 }); this.mt.needDepthPrePass = true; this.m = shape(g.rover, this.mt); this.m.rotationQuaternion = new Quaternion() }
  }
  tick(t: number) {
    const r = this.g.rover.root.absolutePosition, q = this.g.rover.root.absoluteRotationQuaternion; while (this.rec.length / 7 <= t * HZ) this.rec.push(...[r.x * 20, r.y * 20, r.z * 20].map(Math.round), ...[q.x, q.y, q.z, q.w].map(v => Math.round(v * 500)))
    const o = this.old, m = this.m; if (!o || !m) return; const n = o.length / 7, f = Math.min(n - 1.001, t * HZ), i = Math.floor(f), k = f - i, a = i * 7, L = (j: number) => o[a + j] + (o[a + 7 + j] - o[a + j]) * k
    m.position.set(L(0) / 20, L(1) / 20, L(2) / 20); A.set(o[a + 3], o[a + 4], o[a + 5], o[a + 6]).normalize(); B.set(o[a + 10], o[a + 11], o[a + 12], o[a + 13]).normalize(); Quaternion.SlerpToRef(A, B, k, m.rotationQuaternion!); m.setEnabled(Vector3.DistanceSquared(m.position, r) > 7)   // 疊在一起時不擋視線
  }
  /** 過門：回傳跟影子差幾秒（負的是比較快） */
  split(t: number) { this.splits.push(Math.round(t * 100) / 100); const p = this.prev[this.splits.length - 1]; return p === undefined ? null : t - p }
  save() { try { localStorage.setItem(KEY(this.id), JSON.stringify({ r: this.rec, s: this.splits })) } catch { /* 空間不夠就不存影子 */ } }
  dispose() { this.m?.dispose(); this.mt?.dispose() }
}
const A = new Quaternion(), B = new Quaternion()
/** 車身加六個輪子併成一個網格，只要畫一次 */
function shape(r: Rover, m: MarsMat) {
  const s = r.root.getScene(), P: number[] = [], N: number[] = [], I: number[] = [], add = (n: string, x: number, y: number, z: number) => { const o = r.meshes.find(q => q.name === n); if (!o) return; const p = o.getVerticesData('position')!, k = o.getVerticesData('normal')!, b = P.length / 3; for (let i = 0; i < p.length; i += 3) P.push(p[i] + x, p[i + 1] + y, p[i + 2] + z); for (const v of k) N.push(v); for (const v of o.getIndices()!) I.push(v + b) }
  add('rover_shadow', 0, 0, 0); for (const w of r.wheels) add('wheel_shadow', w.hp.x, w.hp.y - .28, w.hp.z)
  const o = new Mesh('ghost', s), d = new VertexData(); d.positions = P; d.normals = N; d.indices = I; d.applyToMesh(o); o.material = m; o.isPickable = false; o.alphaIndex = 40; return o
}
