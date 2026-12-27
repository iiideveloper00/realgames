import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import type { Material } from '@babylonjs/core/Materials/material'
import { whole } from './math'
type P3 = [number, number, number]
/** 幾何累加器：把很多零件合成一個網格（一次繪製），頂點色帶材質顏色。 */
export class Geo {
  p: number[] = []; n: number[] = []; uv: number[] = []; c: number[] = []; idx: number[] = []
  m = Matrix.Identity(); color: P3 = [1, 1, 1]; uvs = 0.5
  private stack: Matrix[] = []
  col(r: number, g: number, b: number) { this.color = [r, g, b]; return this }
  /** 在目前座標系下再套位移／旋轉（度），執行 fn 後還原 */
  at(pos: P3, rot: P3 | null, fn: (g: Geo) => void, scale?: P3) {
    this.stack.push(this.m); const d = Math.PI / 180
    const q = rot ? Quaternion.RotationYawPitchRoll(rot[1] * d, rot[0] * d, rot[2] * d) : Quaternion.Identity()
    this.m = Matrix.Compose(scale ? new Vector3(...scale) : Vector3.One(), q, new Vector3(...pos)).multiply(this.m); fn(this); this.m = this.stack.pop()!; return this
  }
  private vt = new Vector3(); private vn = new Vector3()
  v(x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, w: number) {
    Vector3.TransformCoordinatesFromFloatsToRef(x, y, z, this.m, this.vt); Vector3.TransformNormalFromFloatsToRef(nx, ny, nz, this.m, this.vn); this.vn.normalize()
    this.p.push(this.vt.x, this.vt.y, this.vt.z); this.n.push(this.vn.x, this.vn.y, this.vn.z); this.uv.push(u, w); this.c.push(this.color[0], this.color[1], this.color[2], 1); return this.p.length / 3 - 1
  }
  /** 三角形自動依法線決定正反面 */
  tri(a: number, b: number, c: number) {
    const P = this.p, N = this.n, ax = P[a * 3] - P[b * 3], ay = P[a * 3 + 1] - P[b * 3 + 1], az = P[a * 3 + 2] - P[b * 3 + 2], cx = P[c * 3] - P[b * 3], cy = P[c * 3 + 1] - P[b * 3 + 1], cz = P[c * 3 + 2] - P[b * 3 + 2]
    const x = ay * cz - az * cy, y = az * cx - ax * cz, z = ax * cy - ay * cx, s = x * (N[a * 3] + N[b * 3] + N[c * 3]) + y * (N[a * 3 + 1] + N[b * 3 + 1] + N[c * 3 + 1]) + z * (N[a * 3 + 2] + N[b * 3 + 2] + N[c * 3 + 2])
    if (x * x + y * y + z * z < 1e-14) return; if (s >= 0) this.idx.push(a, b, c); else this.idx.push(a, c, b)
  }
  /** 依每個三角形的朝向選俯視、正視或側視投影當貼圖座標（陡坡不會拉長）；共用頂點朝向不同時會複製一份 */
  boxUv(size: number) {
    const P = this.p, N = this.n, at = new Map<number, number>(), first = new Map<number, number>()
    for (let t = 0; t < this.idx.length; t += 3) {
      let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { const i = this.idx[t + k] * 3; x += N[i]; y += N[i + 1]; z += N[i + 2] } x = Math.abs(x); y = Math.abs(y) * 0.95; z = Math.abs(z); const ax = y >= x && y >= z ? 1 : x > z ? 0 : 2
      for (let k = 0; k < 3; k++) { const i = this.idx[t + k], key = i * 3 + ax; let j = at.get(key); if (j === undefined) { if (!first.has(i)) { first.set(i, ax); j = i } else { j = P.length / 3; P.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); N.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); this.c.push(...this.c.slice(i * 4, i * 4 + 4)); this.uv.push(0, 0) } at.set(key, j); const a = P[i * 3], b = P[i * 3 + 1], c = P[i * 3 + 2]; this.uv[j * 2] = (ax === 0 ? c : a) / size; this.uv[j * 2 + 1] = (ax === 1 ? c : b) / size } this.idx[t + k] = j }
    } return this
  }
  quad(a: number, b: number, c: number, d: number) { this.tri(a, b, c); this.tri(a, c, d) }
  /** 有倒角的方塊（中心在原點） */
  box(w: number, h: number, d: number, bev = Math.min(w, h, d) * 0.06) {
    const X = w / 2, Y = h / 2, Z = d / 2, b = Math.min(bev, X * 0.9, Y * 0.9, Z * 0.9), s = this.uvs, ax: P3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
    const pts: Record<string, number> = {}, key = (i: number, sx: number, sy: number, sz: number) => `${i},${sx},${sy},${sz}`
    ax.forEach(([nx, ny, nz], i) => { const q: number[] = []; for (const [s1, s2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { let sx = 0, sy = 0, sz = 0; if (nx) { sx = nx; sy = s1; sz = s2 } else if (ny) { sy = ny; sx = s1; sz = s2 } else { sz = nz; sx = s1; sy = s2 } const x = sx * (nx ? X : X - b), y = sy * (ny ? Y : Y - b), z = sz * (nz ? Z : Z - b); const e = 0.0, id = this.v(x, y, z, nx + e * sx, ny + e * sy, nz + e * sz, (nx ? z : x) * s + 0.13 * i, (ny ? z : y) * s); pts[key(i, sx, sy, sz)] = id; q.push(id) } this.quad(q[0], q[1], q[2], q[3]) })
    if (b < 0.006) return this // 幾公釐的倒角看不出來，窗戶、薄板省四分之三的三角形
    const f = { x: (s: number) => (s > 0 ? 0 : 1), y: (s: number) => (s > 0 ? 2 : 3), z: (s: number) => (s > 0 ? 4 : 5) }
    for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) {
      this.quad(pts[key(f.x(s1), s1, s2, -1)], pts[key(f.x(s1), s1, s2, 1)], pts[key(f.y(s2), s1, s2, 1)], pts[key(f.y(s2), s1, s2, -1)])
      this.quad(pts[key(f.x(s1), s1, -1, s2)], pts[key(f.x(s1), s1, 1, s2)], pts[key(f.z(s2), s1, 1, s2)], pts[key(f.z(s2), s1, -1, s2)])
      this.quad(pts[key(f.y(s1), -1, s1, s2)], pts[key(f.y(s1), 1, s1, s2)], pts[key(f.z(s2), 1, s1, s2)], pts[key(f.z(s2), -1, s1, s2)])
      for (const s3 of [-1, 1]) this.tri(pts[key(f.x(s1), s1, s2, s3)], pts[key(f.y(s2), s1, s2, s3)], pts[key(f.z(s3), s1, s2, s3)])
    }
    return this
  }
  /** 沿 Y 軸的圓柱／圓錐（中心在原點） */
  cyl(r0: number, r1: number, h: number, seg = 14, caps = true) {
    const sl = (r0 - r1) / h, a: number[] = [], b: number[] = []; for (let i = 0; i <= seg; i++) { const t = i / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); a.push(this.v(c * r0, -h / 2, s * r0, c, sl, s, i / seg * r0 * 6.28 * this.uvs, 0)); b.push(this.v(c * r1, h / 2, s * r1, c, sl, s, i / seg * r0 * 6.28 * this.uvs, h * this.uvs)) }
    for (let i = 0; i < seg; i++) this.quad(a[i], a[i + 1], b[i + 1], b[i])
    if (caps) for (const [r, y, n] of [[r0, -h / 2, -1], [r1, h / 2, 1]]) { if (r < 1e-4) continue; const o = this.v(0, y, 0, 0, n, 0, 0, 0), e: number[] = []; for (let i = 0; i <= seg; i++) { const t = i / seg * Math.PI * 2; e.push(this.v(Math.cos(t) * r, y, Math.sin(t) * r, 0, n, 0, Math.cos(t) * r * this.uvs, Math.sin(t) * r * this.uvs)) } for (let i = 0; i < seg; i++) this.tri(o, e[i], e[i + 1]) }
    return this
  }
  sphere(rx: number, ry = rx, rz = rx, seg = 16, t0 = 0, t1 = Math.PI) { return this.surf((u, v) => { const a = u * Math.PI * 2, b = t0 + (t1 - t0) * v, s = Math.sin(b), nx = Math.cos(a) * s, ny = Math.cos(b), nz = Math.sin(a) * s; return [nx * rx, ny * ry, nz * rz, nx / rx, ny / ry, nz / rz, u, v] }, seg, Math.max(6, seg >> 1)) }
  torus(R: number, r: number, seg = 24, s2 = 8) { return this.surf((u, v) => { const a = u * 6.283185, b = v * 6.283185, c = Math.cos(b), s = Math.sin(b); return [(R + r * c) * Math.cos(a), r * s, (R + r * c) * Math.sin(a), c * Math.cos(a), s, c * Math.sin(a), u * 6, v] }, seg, s2) }
  surf(f: (u: number, v: number) => number[], nu: number, nv: number, keep?: (u: number, v: number) => boolean) { return whole(this.surfS(f, nu, nv, keep)) }
  /** 一排一排做，中間可以讓出主執行緒 */
  *surfS(f: (u: number, v: number) => number[], nu: number, nv: number, keep?: (u: number, v: number) => boolean): Generator<undefined, this> {
    const id: number[] = []; for (let j = 0; j <= nv; j++, nu > 60 ? yield : 0) for (let i = 0; i <= nu; i++) { const a = f(i / nu, j / nv); id.push(this.v(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7])) }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { if (keep && !keep((i + 0.5) / nu, (j + 0.5) / nv)) continue; const a = j * (nu + 1) + i; this.quad(id[a], id[a + 1], id[a + nu + 2], id[a + nu + 1]) }
    return this
  }
  /** 只給位置的曲面，法線由數值微分取得；out 決定哪邊是外側 */
  loft(f: (u: number, v: number) => P3, nu: number, nv: number, out: (p: P3) => P3, keep?: (u: number, v: number) => boolean, off = 0, uvf?: (u: number, v: number) => [number, number]) { return whole(this.loftS(f, nu, nv, out, keep, off, uvf)) }
  loftS(f: (u: number, v: number) => P3, nu: number, nv: number, out: (p: P3) => P3, keep?: (u: number, v: number) => boolean, off = 0, uvf?: (u: number, v: number) => [number, number]) {
    const e = 1e-3
    return this.surfS((u, v) => { const u0 = Math.max(0, u - e), u1 = Math.min(1, u + e), v0 = Math.max(0, v - e), v1 = Math.min(1, v + e), p = f(u, v), a = f(u0, v), b = f(u1, v), c = f(u, v0), d = f(u, v1), A = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], B = [d[0] - c[0], d[1] - c[1], d[2] - c[2]]; let n = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]], l = Math.hypot(n[0], n[1], n[2]); const o = out(p); if (l < 1e-9) { n = o; l = Math.hypot(...o) || 1 } const s = (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0 ? -1 : 1) / l; n = [n[0] * s, n[1] * s, n[2] * s]; const t = uvf ? uvf(u, v) : [u, v]; return [p[0] + n[0] * off, p[1] + n[1] * off, p[2] + n[2] * off, n[0], n[1], n[2], t[0], t[1]] }, nu, nv, keep)
  }
  /** 沿折線的圓管 */
  tube(path: P3[], r: number, seg = 8) {
    let pr: number[] | null = null; const up = [0.123, 0.98, 0.15]
    for (let i = 0; i < path.length; i++) {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], t = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), s = Vector3.Cross(t, Math.abs(t.y) > 0.95 ? new Vector3(1, 0, 0.1) : new Vector3(...(up as P3))).normalize(), q = Vector3.Cross(t, s), ring: number[] = []
      for (let k = 0; k <= seg; k++) { const w = k / seg * 6.283185, c = Math.cos(w), d = Math.sin(w), n = s.scale(c).add(q.scale(d)); ring.push(this.v(path[i][0] + n.x * r, path[i][1] + n.y * r, path[i][2] + n.z * r, n.x, n.y, n.z, k / seg, i * 0.5)) }
      if (pr) for (let k = 0; k < seg; k++) this.quad(pr[k], pr[k + 1], ring[k + 1], ring[k]); pr = ring
    }
    return this
  }
  build(name: string, scene: Scene, mat: Material | null, parent?: any) {
    const m = new Mesh(name, scene), d = new VertexData(); d.positions = new Float32Array(this.p); d.normals = new Float32Array(this.n); d.uvs = new Float32Array(this.uv); d.colors = new Float32Array(this.c); d.indices = new Uint32Array(this.idx); d.applyToMesh(m); m.material = mat; m.isPickable = false; if (parent) m.parent = parent; return m
  }
}
