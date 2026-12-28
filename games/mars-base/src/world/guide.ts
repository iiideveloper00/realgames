// 地上的路標：一排會往目標流動的箭頭，貼著地形走，遇到建築會繞開。整排只要一個繪製呼叫。
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { mat } from './materials'
import type { Terrain } from './terrain'
const N = 9, RN = 40
export type P2 = [number, number]
const SC = Array.from({ length: (RN + 1) * 2 }, (_, i) => (i & 1 ? Math.cos : Math.sin)((i >> 1) / RN * Math.PI * 2))
/** 從 a 到 b 的折線；中間卡到圓形障礙 [x, z, 半徑] 時，在旁邊多加一個轉折點 */
export function route(a: P2, b: P2, blocks: [number, number, number][]): P2[] {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 1) return [a, b]
  const ux = dx / L, uz = dz / L; let hit: { s: number; o: number; r: number } | null = null
  // 人已經貼在障礙旁邊、直線又要穿過去：先沿著外圍往近的那一側繞
  for (const [x, z, r] of blocks) {
    const ax = a[0] - x, az = a[1] - z, bx = b[0] - x, bz = b[1] - z, s = -(ax * ux + az * uz), o = Math.abs(ax * uz - az * ux); if (Math.hypot(ax, az) > r + .05 || Math.hypot(bx, bz) <= r || s <= .2 || s >= L || o > r * .92) continue
    const al = Math.atan2(az, ax), be = Math.atan2(bz, bx), q = Math.atan2(Math.sin(be - al), Math.cos(be - al)), t = al + Math.sign(q || 1) * Math.min(Math.abs(q), .8); return [a, [x + Math.cos(t) * (r + .7), z + Math.sin(t) * (r + .7)], b]
  }
  for (const [x, z, r] of blocks) { const s = (x - a[0]) * ux + (z - a[1]) * uz, o = (x - a[0]) * uz - (z - a[1]) * ux; if (s > 0 && s < L && Math.abs(o) < r && Math.hypot(x - a[0], z - a[1]) > r && Math.hypot(x - b[0], z - b[1]) > r && (!hit || s < hit.s)) hit = { s, o, r } }
  if (!hit) return [a, b]; const k = hit.o > 0 ? hit.o - hit.r - .9 : hit.o + hit.r + .9; return [a, [a[0] + ux * hit.s + uz * k, a[1] + uz * hit.s - ux * k], b]
}
/** 再繞開居住艙門口的樓梯：路線橫切過樓梯時，改從樓梯腳下繞過去（人會被扶手擋住，不能只當成圓形）。habs＝x、z、轉向 */
export function detour(a: P2, b: P2, blocks: [number, number, number][], habs: [number, number, number][], far = 0): P2[] {
  const R = route(a, b, blocks)
  for (const [x, z, w] of habs) {
    const s = Math.sin(w), c = Math.cos(w)
    for (let i = 1; i < R.length; i++) {
      const p = R[i - 1], q = R[i], px = (p[0] - x) * c - (p[1] - z) * s, qx = (q[0] - x) * c - (q[1] - z) * s; if (px * qx >= 0) continue
      const pz = (p[0] - x) * s + (p[1] - z) * c, qz = (q[0] - x) * s + (q[1] - z) * c, cz = pz + (qz - pz) * px / (px - qx); if (cz > -2.2 || cz < -7 - far) continue
      const e = 7.7 + far * 1.3, h = Math.sign(px) * (pz < -7 - far ? -1.4 : 1.4) * (1 + far), foot: P2 = [x + c * h - s * e, z - s * h - c * e]   // 先到自己這一側的樓梯腳，過了再橫過去
      return i === 1 ? [...route(a, foot, blocks), b] : [...R.slice(0, i), foot, b]
    }
  }
  return R
}
export class Guide {
  private mesh: Mesh; private m = new Float32Array(N * 16); private k = 0; private t = 0; shown = 0; private ring: Mesh; private rp = new Float32Array((RN + 1) * 6); private rk = 0; private rt = 0; private rx = 0; private rz = 0
  constructor(s: Scene) {
    const g = this.mesh = new Mesh('guide', s), v = new VertexData(), w = .5, h = .24, q = .2
    v.positions = [-w, 0, -h, 0, 0, h, w, 0, -h, w, 0, -h - q, 0, 0, h - q, -w, 0, -h - q]; v.normals = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]; v.uvs = new Array(12).fill(0); v.indices = [0, 1, 4, 0, 4, 5, 1, 2, 3, 1, 3, 4]; v.applyToMesh(g)
    const m = mat(s, 'guide', { color: [.05, .02, 0], emissive: [2.3, 1.02, .2], dust: 0, cut: false }); m.backFaceCulling = false; m.zOffset = -3; g.material = m; g.isPickable = false; g.alwaysSelectAsActiveMesh = true; g.thinInstanceSetBuffer('matrix', this.m, 16, false); g.setEnabled(false)
    const o = this.ring = new Mesh('goalring', s), u = new VertexData(), ix: number[] = []; for (let i = 0; i < RN; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3)
    u.positions = this.rp; u.indices = ix; u.normals = Array.from({ length: (RN + 1) * 6 }, (_, i) => i % 3 === 1 ? 1 : 0); u.uvs = new Array((RN + 1) * 4).fill(0); u.applyToMesh(o, true)
    const halo=mat(s,'halo',{color:[.05,.02,0],emissive:[1.85,.94,.27],alpha:.62,dust:0,cut:false})
    halo.backFaceCulling=false;halo.zOffset=-3
    o.material = halo; o.isPickable = false; o.alwaysSelectAsActiveMesh = true; o.setEnabled(false)
  }
  private hold = false; private rl = 0; private rb: any = null; private L: number[] = []; private nr = new Vector3(); private f = new Vector3(); private r = new Vector3()
  /** 載入畫面還蓋著時先畫過箭頭和橘圈：兩個都要等到能走路才會出現，那時才準備著色器會頓一下 */
  prime(on: boolean, x: number, z: number, T: Terrain) {
    this.hold = false; this.rx = x; this.rz = z; this.rk = on ? 1 : 0; this.rl = 0; this.circle(0, on, x, z, 1.7, T); this.m.fill(0); if (on) this.m.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, T.height(x, z) + .07, z, 1]); this.mesh.thinInstanceBufferUpdated('matrix'); this.mesh.setEnabled(on); if (!on) this.ring.setEnabled(false); this.shown = 0; this.hold = on
  }
  /** 目標腳下的橘圈：貼著地形，慢慢一縮一放 */
  circle(dt: number, on: boolean, x: number, z: number, r: number, T: Terrain) {
    if (this.hold) return
    if (!on) this.rk = 0
    if (on && Math.hypot(x - this.rx, z - this.rz) > 3) { this.rk = 0; this.rx = x; this.rz = z } if (on) { this.rx = x; this.rz = z }
    this.rk += ((on ? 1 : 0) - this.rk) * Math.min(1, dt * 5); if (this.rk < .03) { if (this.rl) { this.rl = 0; this.ring.setEnabled(false) } return } this.rt += dt; const P = this.rp, w = Math.max(.032, r * .019), R = r * .81 * this.rk * (1 + .035 * Math.sin(this.rt * 3.2))
    for (let i = 0; i <= RN; i++) { const s = SC[i * 2], c = SC[i * 2 + 1]; for (let k = 0; k < 2; k++) { const q = R + (k ? w : -w), X = this.rx + s * q, Z = this.rz + c * q, o = (i * 2 + k) * 3; P[o] = X; P[o + 1] = T.height(X, Z) + .07; P[o + 2] = Z } }
    (this.rb ??= (this.ring.getVertexBuffer('position') as any)._buffer).updateDirectly(P, 0); if (!this.rl) { this.rl = 1; this.ring.setEnabled(true) }
  }
  /** pts：折線，第一點是玩家；big：開車時箭頭大一點、隔遠一點 */
  update(dt: number, on: boolean, pts: P2[] | null, T: Terrain, big: boolean, stop = 0, feet = false) {
    if (this.hold) return
    this.k += ((on && pts ? 1 : 0) - this.k) * Math.min(1, dt * 4); if (this.k < .02 || !pts) { if (this.shown) { this.mesh.setEnabled(false); this.shown = 0 } return }
    const L=this.L
    L.length=0
    let len=0
    for(let i=1;i<pts.length;i++){
      const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])
      L.push(d);len+=d
    }
    const s0=big?2:.48,end=Math.min(stop,len*.3)
    const gap=Math.max(big?2.3:.8,(len-s0-end)/(N-1)),s1=s0+gap*N
    this.t=(this.t+dt*(big?5:1.5))%gap
    let n=0
    const m=this.m,{nr,f,r}=this
    // 位置從目標往回量，人在走的時候箭頭留在原地，不會跟著人跑
    for (let u = Math.ceil((len - s1 + this.t) / gap) * gap - this.t; n < N && len - u > s0; u += gap) {
      if (u < end) continue; const s = len - u; let i = 0, q = s; while (i < L.length - 1 && q > L[i]) q -= L[i++]; const A = pts[i], B = pts[i + 1], e = q / (L[i] || 1), x = A[0] + (B[0] - A[0]) * e, z = A[1] + (B[1] - A[1]) * e
      const al = Math.min(1, (s - s0) / gap, (s1 - s) / gap + .15, (u - end) / gap + .3) * this.k, c = Math.max(0, al) * (big ? 2.6 : Math.min(2.4, .84 + s * .06)) * (feet ? 1.14+.14*Math.sin(this.rt*10) : 1); T.normal(x, z, nr, big ? 1.4 : .5); f.set((B[0] - A[0]) / (L[i] || 1), 0, (B[1] - A[1]) / (L[i] || 1)); Vector3.CrossToRef(nr, f, r); r.normalize(); Vector3.CrossToRef(r, nr, f)
      const o = n++ * 16; m[o] = r.x * c; m[o + 1] = r.y * c; m[o + 2] = r.z * c; m[o + 4] = nr.x * c; m[o + 5] = nr.y * c; m[o + 6] = nr.z * c; m[o + 8] = f.x * c; m[o + 9] = f.y * c; m[o + 10] = f.z * c; m[o + 3] = m[o + 7] = m[o + 11] = 0; m[o + 12] = x + nr.x * .07; m[o + 13] = T.height(x, z) + nr.y * (.07 + s * .004); m[o + 14] = z + nr.z * .07; m[o + 15] = 1
    }
    if (!!this.shown !== n > 0) this.mesh.setEnabled(n > 0); this.shown = n; if (n) { m.fill(0, n * 16); this.mesh.thinInstanceBufferUpdated('matrix') }
  }
}
