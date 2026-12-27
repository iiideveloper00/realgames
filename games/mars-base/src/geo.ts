// 程式建模工具：圓角方塊、旋轉體、管線等，累積到同一個網格（每種材質一個繪製呼叫）。
import { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Material } from '@babylonjs/core/Materials/material'
export type V3 = [number, number, number]
const TAU = Math.PI * 2
/** 漆面合併：白漆、橘漆、鋁、深色金屬和小燈號共用一張磨痕貼圖，顏色寫在頂點上、金屬度寫在透明度那格，全部一次畫完 */
export const PAINT = new Map<unknown, { to: Material; c: V3; m: number; e?: boolean }>()
export class Geo {
  p: number[] = []; n: number[] = []; u: number[] = []; i: number[] = []; c: number[] = []
  uv = 1; color: V3 = [1, 1, 1]; hasColor = false
  /** 蒙皮：每個頂點綁兩根骨頭 [骨頭a, 骨頭b, b 的比重]；bone 是目前要綁的 */
  bone: [number, number, number] | null = null; j: number[] = []; w: number[] = []
  private m = Matrix.Identity(); private stack: Matrix[] = []
  /** 精細度：1 是原樣；調低時圓的東西少切幾段、小倒角省掉（永遠站在幾步外的隊友用） */
  static lod = 1
  /** 在手機上用低一點的精細度做一批東西（大圓筒的輪廓不減，看得出來） */
  static low<T>(f: () => T, k = .75) { const o = Geo.lod; if (globalThis.matchMedia?.('(pointer:coarse)').matches) Geo.lod = Math.min(o, k); try { return f() } finally { Geo.lod = o } }
  private static cut(n: number, min: number, k = Geo.lod) { return Geo.lod === 1 ? n : Math.min(n, Math.max(min, Math.round(n * k))) }
  at(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) { this.stack.push(this.m); this.m = Matrix.Compose(new Vector3(s, s, s), Quaternion.RotationYawPitchRoll(ry, rx, rz), new Vector3(x, y, z)).multiply(this.m); return this }
  end() { this.m = this.stack.pop()!; return this }
  col(r: number, g: number, b: number) { this.color = [r, g, b]; this.hasColor = true; return this }
  v(p: Vector3, n: Vector3, u: number, v: number) {
    const a = Vector3.TransformCoordinates(p, this.m), b = Vector3.TransformNormal(n, this.m).normalize()
    this.p.push(a.x, a.y, a.z); this.n.push(b.x, b.y, b.z); this.u.push(u * this.uv, v * this.uv); this.c.push(...this.color, 1); if (this.bone) { const [a0, b0, k] = this.bone; this.j.push(a0, b0, 0, 0); this.w.push(1 - k, k, 0, 0) } return this.p.length / 3 - 1
  }
  private quad(a: number, b: number, c: number, d: number) { this.i.push(a, b, c, a, c, d) }
  /** 面朝 n 的格面，自動決定繞序 */
  private tri(a: number, b: number, c: number) {
    const P = this.p, N = this.n, ax = P[b * 3] - P[a * 3], ay = P[b * 3 + 1] - P[a * 3 + 1], az = P[b * 3 + 2] - P[a * 3 + 2], bx = P[c * 3] - P[a * 3], by = P[c * 3 + 1] - P[a * 3 + 1], bz = P[c * 3 + 2] - P[a * 3 + 2]
    const d = (ay * bz - az * by) * (N[a * 3] + N[b * 3] + N[c * 3]) + (az * bx - ax * bz) * (N[a * 3 + 1] + N[b * 3 + 1] + N[c * 3 + 1]) + (ax * by - ay * bx) * (N[a * 3 + 2] + N[b * 3 + 2] + N[c * 3 + 2])
    // 左手座標系：正面為順時針
    d > 0 ? this.i.push(a, c, b) : this.i.push(a, b, c)
  }
  grid(w: number, h: number, f: (i: number, j: number) => number) { const g: number[] = []; for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) g.push(f(i, j)); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = j * (w + 1) + i; this.tri(g[a], g[a + 1], g[a + w + 2]); this.tri(g[a], g[a + w + 2], g[a + w + 1]) } }
  /** 圓角方塊（倒角帶平滑法線，邊緣會吃到高光） */
  box(x: number, y: number, z: number, r = .02) {
    const hx = x / 2, hy = y / 2, hz = z / 2; if (r <= (Geo.lod < 1 ? .012 : .004)) return this.slab(x, y, z); r = Math.min(r, hx * .99, hy * .99, hz * .99)
    const F: [Vector3, Vector3, Vector3, number, number, number][] = []
    for (const s of [1, -1]) { F.push([new Vector3(s, 0, 0), new Vector3(0, 0, 1), new Vector3(0, 1, 0), hx, hz, hy], [new Vector3(0, s, 0), new Vector3(1, 0, 0), new Vector3(0, 0, 1), hy, hx, hz], [new Vector3(0, 0, s), new Vector3(1, 0, 0), new Vector3(0, 1, 0), hz, hx, hy]) }
    for (const [N, U, W, a, b, c] of F) {
      const K = (h: number) => [-h, -h + r, h - r, h], ku = K(b), kw = K(c)
      this.grid(3, 3, (i, j) => {
        const pu = ku[i], pw = kw[j], cu = Math.max(-b + r, Math.min(b - r, pu)), cw = Math.max(-c + r, Math.min(c - r, pw))
        const nn = N.scale(r).add(U.scale(pu - cu)).add(W.scale(pw - cw)).normalize(); const p = N.scale(a - r).add(U.scale(cu)).add(W.scale(cw)).add(nn.scale(r)); return this.v(p, nn, pu, pw)
      })
    }
    return this
  }
  /** 直角小零件：倒角小到看不見，省下九成的三角形 */
  slab(x: number, y: number, z: number) {
    const h = [x / 2, y / 2, z / 2], A = [Vector3.Right(), Vector3.Up(), Vector3.Forward()]; for (let a = 0; a < 3; a++) for (const s of [1, -1]) { const u = (a + 1) % 3, w = (a + 2) % 3, n = A[a].scale(s); this.grid(1, 1, (i, j) => { const pu = i ? h[u] : -h[u], pw = j ? h[w] : -h[w]; return this.v(n.scale(h[a]).add(A[u].scale(pu)).add(A[w].scale(pw)), n, pu, pw) }) } return this
  }
  /** 一排小螺絲頭：六角柱，只做看得到的面 */
  bolts(pts: V3[], r = .012, h = .008) { for (const p of pts) this.at(...p).lathe([[r, 0], [r * .92, h], [0, h]], 6).end(); return this }
  /** 旋轉體：profile = [半徑, 高度]...，相鄰點夾角大時自動硬邊 */
  lathe(prof: [number, number][], seg = 24, arc = TAU, hard = .6) {
    if (!prof.some(p => p[0] > .8)) seg = Geo.cut(seg, 6)
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, y0] = prof[k], [r1, y1] = prof[k + 1]; const nrm = (a: [number, number], b: [number, number]) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l] }
      const me = nrm(prof[k], prof[k + 1]), blend = (o: number[] | null) => { if (!o || o[0] * me[0] + o[1] * me[1] < 1 - hard) return me; const x = me[0] + o[0], y = me[1] + o[1], l = Math.hypot(x, y); return [x / l, y / l] }
      const n0 = blend(k ? nrm(prof[k - 1], prof[k]) : null), n1 = blend(k < prof.length - 2 ? nrm(prof[k + 1], prof[k + 2]) : null)
      this.grid(seg, 1, (i, j) => { const a = i / seg * arc, s = Math.sin(a), c = Math.cos(a), r = j ? r1 : r0, y = j ? y1 : y0, n = j ? n1 : n0; return this.v(new Vector3(c * r, y, s * r), new Vector3(c * n[0], n[1], s * n[0]), i / seg * arc * Math.max(r0, r1, .05), y + (Math.abs(y1 - y0) < .001 ? r : 0)) })
    }
    return this
  }
  /** 把曲線沿 z 軸拉長成殼，法線平滑；side 決定面朝外或朝內 */
  sweep(f: (t: number) => [number, number], seg: number, len: number, side = 1, off = 0) { let L = 0; const l: number[] = [0]; for (let i = 1; i <= seg; i++) { const a = f((i - 1) / seg), b = f(i / seg); l.push(L += Math.hypot(b[0] - a[0], b[1] - a[1])) } this.grid(seg, 1, (i, j) => { const t = i / seg, a = f(Math.max(0, t - .01)), b = f(Math.min(1, t + .01)), dx = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dx, dy) || 1, n = new Vector3(-dy / q * side, dx / q * side, 0), p = f(t); return this.v(new Vector3(p[0] + n.x * off, p[1] + n.y * off, (j - .5) * len), n, l[i], j * len) }); return this }
  cyl(r: number, h: number, seg = 16, b = .008) { b = Math.min(b, r * .5, h * .4); return this.lathe([[0, -h / 2], [r - b, -h / 2], [r, -h / 2 + b], [r, h / 2 - b], [r - b, h / 2], [0, h / 2]], seg) }
  /** 沿 z 軸的圓柱 */
  cylZ(r: number, h: number, seg = 16, b = .008) { this.at(0, 0, 0, Math.PI / 2); this.cyl(r, h, seg, b); return this.end() }
  cylX(r: number, h: number, seg = 16, b = .008) { this.at(0, 0, 0, 0, 0, Math.PI / 2); this.cyl(r, h, seg, b); return this.end() }
  sphere(r: number, seg = 20, from = 0, to = 1) { const P: [number, number][] = []; const n = Math.max(4, Geo.cut(seg, 7) >> 1); for (let i = 0; i <= n; i++) { const a = Math.PI * (from + (to - from) * i / n); P.push([Math.sin(a) * r, -Math.cos(a) * r]) } return this.lathe(P, seg, TAU, 2) }
  torus(R: number, r: number, seg = 28, s2 = 8, arc = TAU) { seg = Geo.cut(seg, 10); s2 = Geo.cut(s2, 4); this.grid(seg, s2, (i, j) => { const a = i / seg * arc, b = j / s2 * TAU, c = Math.cos(a), s = Math.sin(a), n = new Vector3(c * Math.cos(b), Math.sin(b), s * Math.cos(b)); return this.v(new Vector3(c * R, 0, s * R).add(n.scale(r)), n, a * R, b * r) }); return this }
  /** 沿折線的圓管 */
  tube(pts: V3[], r: number, seg = 7, smooth = 0) {
    if (Geo.lod < 1) { seg = Geo.cut(seg, 4); smooth = Math.min(smooth, 1) }
    let P = pts.map(p => new Vector3(...p))
    for (let k = 0; k < smooth; k++) { const q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { q.push(Vector3.Lerp(P[i], P[i + 1], .25), Vector3.Lerp(P[i], P[i + 1], .75)) } q.push(P[P.length - 1]); P = q }
    let up = Math.abs(P[1].subtract(P[0]).normalize().y) > .9 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0); const fr = P.map((p, i) => { const t = P[Math.min(i + 1, P.length - 1)].subtract(P[Math.max(i - 1, 0)]).normalize(); const s = Vector3.Cross(up, t).normalize(); up = Vector3.Cross(t, s).normalize(); return { p, s, up: up.clone() } })
    this.grid(P.length - 1, seg, (i, j) => { const a = j / seg * TAU, f = fr[i], n = f.s.scale(Math.cos(a)).add(f.up.scale(Math.sin(a))); return this.v(f.p.add(n.scale(r)), n, i * .1, j / seg) }); return this
  }
  /** 連續斷面的軟殼：rows×(seg+1) 個點，法線由曲面自動算（接縫處首尾相接）。f 回傳位置、骨頭與明暗 */
  loft(rows: number, seg: number, f: (j: number, a: number) => { p: Vector3; b?: [number, number, number]; k?: number }, uLen: number, vLen: number, flip = false) {
    rows = Geo.cut(rows, Math.min(rows, 3), Geo.lod ** .7); seg = Geo.cut(seg, 8)
    const P: Vector3[][] = [], X: ReturnType<typeof f>[][] = []; for (let j = 0; j <= rows; j++) { const r: Vector3[] = [], x: ReturnType<typeof f>[] = []; for (let i = 0; i < seg; i++) { const o = f(j / rows, i / seg * TAU); r.push(o.p); x.push(o) } P.push(r); X.push(x) }
    this.hasColor = true; const c0 = this.color, b0 = this.bone
    this.grid(seg, rows, (i, j) => { const q = i % seg, du = P[j][(q + 1) % seg].subtract(P[j][(q + seg - 1) % seg]), dv = P[Math.min(rows, j + 1)][q].subtract(P[Math.max(0, j - 1)][q]); const n = Vector3.Cross(dv, du); if (flip) n.scaleInPlace(-1); if (n.lengthSquared() < 1e-14) n.set(0, j ? 1 : -1, 0); n.normalize(); const x = X[j][q], k = x.k ?? 1; this.color = [c0[0] * k, c0[1] * k, c0[2] * k]; this.bone = x.b ?? b0; return this.v(x.p, n, i / seg * uLen, j / rows * vLen) })
    this.color = c0; this.bone = b0; return this
  }
  /** 曲線下方的整片牆：f(t) 給上緣，y0 是下緣，面朝 ±z */
  wall(f: (t: number) => [number, number], n: number, y0: number, z: number, nz: number) { this.grid(n, 1, (i, j) => { const [x, y] = f(i / n); return this.v(new Vector3(x, j ? y : y0, z), new Vector3(0, 0, nz), x, j ? y : y0) }); return this }
  /** 貼在圓柱面上的貼片，中心朝 +x */
  arcPatch(R: number, h: number, arc: number, u0 = 0, v0 = 0, u1 = 1, v1 = 1, bulge = 0) { const k = this.uv; this.uv = 1; this.grid(8, 6, (i, j) => { const a = (i / 8 - .5) * arc, t = j / 6 - .5, r = R - bulge * t * t * 4; return this.v(new Vector3(Math.cos(a) * r, t * h, Math.sin(a) * r), new Vector3(Math.cos(a), t * bulge * 40, Math.sin(a)).normalize(), u0 + (u1 - u0) * i / 8, v1 + (v0 - v1) * j / 6) }); this.uv = k; return this }
  /** 平面（面朝 +y） */
  plane(x: number, z: number, u0 = 0, v0 = 0, u1 = 1, v1 = 1) { const k = this.uv; this.uv = 1; this.grid(1, 1, (i, j) => this.v(new Vector3((i - .5) * x, 0, (j - .5) * z), Vector3.Up(), i ? u1 : u0, j ? v1 : v0)); this.uv = k; return this }
  merge(o: Geo) { const b = this.p.length / 3; for (const v of o.p) this.p.push(v); for (const v of o.n) this.n.push(v); for (const v of o.u) this.u.push(v); for (const v of o.j) this.j.push(v); for (const v of o.w) this.w.push(v); for (const v of o.c) this.c.push(v); for (const v of o.i) this.i.push(v + b) }
  /** 把另一組零件上色後併進來：a 是「1 − 金屬度」，會發光的寫 2 */
  absorb(o: Geo, c: V3, a: number) { const k = this.c.length; this.merge(o); for (let i = k; i < this.c.length; i += 4) { this.c[i] *= c[0]; this.c[i + 1] *= c[1]; this.c[i + 2] *= c[2]; this.c[i + 3] = a } this.hasColor = true; return this }
  get tris() { return this.i.length / 3 }
  mesh(name: string, scene: Scene, m: Material, shadow = true): Mesh {
    const q = PAINT.get(m); if (q) return new Geo().absorb(this, q.c, q.e ? 2 : 1 - q.m).mesh(name, scene, q.to, shadow)
    const o = new Mesh(name, scene), d = new VertexData(); d.positions = this.p; d.normals = this.n; d.uvs = this.u; if (this.hasColor) d.colors = this.c; if (this.j.length) { d.matricesIndices = this.j; d.matricesWeights = this.w } d.indices = this.i; d.applyToMesh(o); o.material = m; o.receiveShadows = true; o.isPickable = false; (o as any).castS = shadow; return o
  }
}
/** 一組材質各自一個 Geo，最後一起輸出成掛在同一父節點下的網格 */
export class Kit<K extends string> {
  g = {} as Record<K, Geo>
  constructor(private mats: Record<K, Material>, uv: Partial<Record<K, number>> = {}) { for (const k in mats) { this.g[k] = new Geo(); this.g[k].uv = uv[k] ?? 1 } }
  at(...a: number[]) { for (const k in this.g) (this.g[k] as Geo).at(...a); return this }
  end() { for (const k in this.g) (this.g[k] as Geo).end(); return this }
  /** 每種材質一個網格；影子另外用一個合併的替身投射，陰影圖只要畫一次 */
  build(name: string, scene: Scene, parent: any, shadow = true) {
    const r: Mesh[] = [], all = new Geo(), pt = new Geo(); let to: Material | null = null; for (const k in this.g) { const g = this.g[k] as Geo; if (!g.i.length) continue; const q = PAINT.get(this.mats[k]); if (q) { to = q.to; pt.absorb(g, q.c, q.e ? 2 : 1 - q.m); if (shadow) all.merge(g); continue } const m = g.mesh(name + '_' + k, scene, this.mats[k], false); m.parent = parent; r.push(m); if (shadow && k !== 'glass' && k !== 'glow') all.merge(g) }
    if (to) { const m = pt.mesh(name + '_paint', scene, to, false); m.parent = parent; r.push(m) }
    if (all.i.length) { all.hasColor = false; const m = all.mesh(name + '_shadow', scene, null as any, true); m.parent = parent; m.layerMask = 0; m.receiveShadows = false; r.push(m) } return r
  }
}
export const rngOf = (s: number) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
