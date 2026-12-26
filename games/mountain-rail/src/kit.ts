/** 幾何積木：把很多零件合併成「每種材質一個網格」，UV 以公尺為單位 */
import * as THREE from 'three'
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export type Mat = string
const tmp = new THREE.Matrix4(), nm = new THREE.Matrix3(), a = v(), b = v()
class Buf { p: number[] = []; n: number[] = []; u: number[] = []; c: number[] = []; i: number[] = []; m: number[] = [] }
export class Kit {
  bufs = new Map<Mat, Buf>(); stack: THREE.Matrix4[] = [new THREE.Matrix4()]; col: [number, number, number] = [1, 1, 1]; mr: [number, number] | null = null; bone = -1; bones: Map<Mat, number[]> = new Map()
  get m() { return this.stack[this.stack.length - 1] }
  at(x: number, y: number, z: number, f: () => void, ry = 0, rx = 0, rz = 0, s = 1) { const m = new THREE.Matrix4().compose(v(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), v(s, s, s)); this.stack.push(this.m.clone().multiply(m)); f(); this.stack.pop(); return this }
  in(m: THREE.Matrix4, f: () => void) { this.stack.push(this.m.clone().multiply(m)); f(); this.stack.pop() }
  tint(r: number, g = r, b2 = r) { this.col = [r, g, b2]; return this }
  buf(m: Mat) { let q = this.bufs.get(m); if (!q) this.bufs.set(m, q = new Buf()); return q }
  add(mat: Mat, g: THREE.BufferGeometry, uvs?: number) {
    const q = this.buf(mat), o = q.p.length / 3, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv; nm.getNormalMatrix(this.m)
    for (let i = 0; i < P.count; i++) { a.fromBufferAttribute(P, i); b.fromBufferAttribute(N, i); const lx = a.x, ly = a.y, lz = a.z, nx = Math.abs(b.x), ny = Math.abs(b.y), nz = Math.abs(b.z); a.applyMatrix4(this.m); b.applyMatrix3(nm).normalize(); q.p.push(a.x, a.y, a.z); q.n.push(b.x, b.y, b.z); if (uvs) { if (nx > ny && nx > nz) q.u.push(lz * uvs, ly * uvs); else if (ny > nz) q.u.push(lx * uvs, lz * uvs); else q.u.push(lx * uvs, ly * uvs) } else if (U) q.u.push(U.getX(i), U.getY(i)); else q.u.push(0, 0); q.c.push(...this.col); if (this.mr) q.m.push(...this.mr) }
    if (this.bone >= 0) { let bb = this.bones.get(mat); if (!bb) this.bones.set(mat, bb = []); for (let i = 0; i < P.count; i++) bb.push(this.bone) }
    const I = g.index; if (I) for (let i = 0; i < I.count; i++) q.i.push(o + I.getX(i)); else for (let i = 0; i < P.count; i++) q.i.push(o + i)
    return this
  }
  /** 倒角方塊（中心、尺寸），邊緣會吃到高光 */
  box(mat: Mat, x: number, y: number, z: number, w: number, h: number, d: number, bev = .012, uv = 1, r?: [number, number, number]) {
    const g = bev > 0 && Math.min(w, h, d) > bev * 2.5 ? bevel(w, h, d, bev) : new THREE.BoxGeometry(w, h, d); return this.at(x, y, z, () => this.add(mat, g, uv), r?.[1] ?? 0, r?.[0] ?? 0, r?.[2] ?? 0)
  }
  /** 沿 z 軸的圓柱 */
  cylZ(mat: Mat, x: number, y: number, z: number, r: number, len: number, seg = 16, r2 = r, open = false) { const g = new THREE.CylinderGeometry(r2, r, len, seg, 1, open); g.rotateX(Math.PI / 2); return this.at(x, y, z, () => this.add(mat, g)) }
  cylX(mat: Mat, x: number, y: number, z: number, r: number, len: number, seg = 16, open = false) { const g = new THREE.CylinderGeometry(r, r, len, seg, 1, open); g.rotateZ(Math.PI / 2); return this.at(x, y, z, () => this.add(mat, g)) }
  cylY(mat: Mat, x: number, y: number, z: number, r: number, len: number, seg = 16, r2 = r, open = false) { return this.at(x, y, z, () => this.add(mat, new THREE.CylinderGeometry(r2, r, len, seg, 1, open))) }
  /** 旋轉體：profile [半徑, 沿軸]；axis z 或 y */
  lathe(mat: Mat, x: number, y: number, z: number, prof: [number, number][], seg = 24, axis: 'y' | 'z' = 'y') { const g = new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(Math.max(q[0], 1e-4), q[1])), seg); if (axis === 'z') g.rotateX(Math.PI / 2); return this.at(x, y, z, () => this.add(mat, g)) }
  pipe(mat: Mat, pts: number[][], r = .02, seg = 6, curve = true, n = 0) { const P = pts.map(q => v(q[0], q[1], q[2])); const c = curve && P.length > 2 ? new THREE.CatmullRomCurve3(P, false, 'centripetal') : P.length === 2 ? new THREE.LineCurve3(P[0], P[1]) : (() => { const k = new THREE.CurvePath<THREE.Vector3>(); for (let i = 0; i < P.length - 1; i++) k.add(new THREE.LineCurve3(P[i], P[i + 1])); return k })(); return this.add(mat, new THREE.TubeGeometry(c as THREE.Curve<THREE.Vector3>, n || (P.length === 2 ? 1 : P.length * 4), r, seg)) }
  /** 兩點之間的方木 */
  beam(mat: Mat, p: THREE.Vector3, q: THREE.Vector3, w: number, h: number, uv = 1) { const d = q.clone().sub(p), L = d.length(); tmp.lookAt(v(), d, Math.abs(d.y / L) > .98 ? v(1, 0, 0) : v(0, 1, 0)); const m = tmp.clone(); m.setPosition(p.clone().add(q).multiplyScalar(.5)); this.in(m, () => { const g = new THREE.BoxGeometry(w, h, L); this.add(mat, g, uv) }); return this }
  sphere(mat: Mat, x: number, y: number, z: number, r: number, w = 10, h = 8, th = Math.PI) { return this.at(x, y, z, () => this.add(mat, new THREE.SphereGeometry(r, w, h, 0, Math.PI * 2, 0, th))) }
  /** 鉚釘 */
  rivet(mat: Mat, x: number, y: number, z: number, nx: number, ny: number, nz: number, r = .012) { const g = RIV; tmp.lookAt(v(), v(-nx, -ny, -nz), Math.abs(ny) > .9 ? v(1, 0, 0) : v(0, 1, 0)); const m = tmp.clone().scale(v(r, r, r)); m.setPosition(x, y, z); this.in(m, () => this.add(mat, g)); return this }
  extrude(mat: Mat, pts: [number, number][], depth: number, bev = 0, uv = 1) { const s = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1]))); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 1 }); g.translate(0, 0, -depth / 2); return this.add(mat, g, uv) }
  quad(mat: Mat, p: THREE.Vector3[], uv: number[][]) { const q = this.buf(mat), o = q.p.length / 3, n = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).normalize(); nm.getNormalMatrix(this.m); n.applyMatrix3(nm).normalize(); p.forEach((k, i) => { a.copy(k).applyMatrix4(this.m); q.p.push(a.x, a.y, a.z); q.n.push(n.x, n.y, n.z); q.u.push(uv[i][0], uv[i][1]); q.c.push(...this.col); if (this.mr) q.m.push(...this.mr) }); q.i.push(o, o + 1, o + 2, o, o + 2, o + 3); return this }
  geo(m: Mat) { const q = this.bufs.get(m)!, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(q.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(q.c, 3)); if (q.m.length && q.m.length / 2 === q.p.length / 3) g.setAttribute('mr', new THREE.Float32BufferAttribute(q.m, 2)); g.setIndex(q.i); return g }
  build(mats: Record<string, THREE.Material>, shadow = true) { const g = new THREE.Group(); for (const k of this.bufs.keys()) { const mt = mats[k]; if (!mt) throw new Error('mat ' + k); const m = new THREE.Mesh(this.geo(k), mt); m.name = k; m.castShadow = shadow && !mt.transparent; m.receiveShadow = true; g.add(m) } return g }
}
const RIV = new THREE.SphereGeometry(1, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2)
function bevel(w: number, h: number, d: number, b: number) {
  const g = new THREE.BufferGeometry(), P: number[] = [], N: number[] = [], I: number[] = [], X = w / 2, Y = h / 2, Z = d / 2
  const f = (pts: number[][], n: number[]) => { const o = P.length / 3; { const [a, b, c] = pts, e = b.map((q, i) => q - a[i]), g2 = c.map((q, i) => q - a[i]); if ((e[1] * g2[2] - e[2] * g2[1]) * n[0] + (e[2] * g2[0] - e[0] * g2[2]) * n[1] + (e[0] * g2[1] - e[1] * g2[0]) * n[2] < 0) pts = pts.slice().reverse() } for (const q of pts) { P.push(...q); N.push(...n) } I.push(o, o + 1, o + 2, o, o + 2, o + 3) }
  for (const s of [1, -1]) {
    const q = (l: number[][]) => s > 0 ? l : l.reverse()
    f(q([[X * s, -Y + b, Z - b], [X * s, -Y + b, -Z + b], [X * s, Y - b, -Z + b], [X * s, Y - b, Z - b]]), [s, 0, 0]); f(q([[-X + b, Y * s, Z - b], [X - b, Y * s, Z - b], [X - b, Y * s, -Z + b], [-X + b, Y * s, -Z + b]]), [0, s, 0]); f(q([[-X + b, -Y + b, Z * s], [X - b, -Y + b, Z * s], [X - b, Y - b, Z * s], [-X + b, Y - b, Z * s]]), [0, 0, s])
  }
  const k = Math.SQRT1_2
  for (const s of [1, -1]) for (const t of [1, -1]) {
    const fl = (l: number[][], r: boolean) => r ? l.reverse() : l
    f(fl([[s * (X - b), t * Y, Z - b], [s * X, t * (Y - b), Z - b], [s * X, t * (Y - b), -Z + b], [s * (X - b), t * Y, -Z + b]], s * t < 0), [s * k, t * k, 0])
    f(fl([[X - b, t * Y, s * (Z - b)], [-X + b, t * Y, s * (Z - b)], [-X + b, t * (Y - b), s * Z], [X - b, t * (Y - b), s * Z]], s * t < 0), [0, t * k, s * k])
    f(fl([[s * X, Y - b, t * (Z - b)], [s * (X - b), Y - b, t * Z], [s * (X - b), -Y + b, t * Z], [s * X, -Y + b, t * (Z - b)]], s * t < 0), [s * k, 0, t * k])
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g
}
