/** 幾何積木：把很多零件合併成「每種材質一個網格」，UV 以公尺為單位 */
import * as THREE from 'three'
import type { Lay } from './mats.ts'
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export type Mat = string
const tmp2 = new THREE.Matrix4(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), tmp = new THREE.Matrix4(), nm = new THREE.Matrix3(), a = v(), b = v()
class Buf { p: number[] = []; n: number[] = []; u: number[] = []; c: number[] = []; i: number[] = []; m: number[] = [] }
export class Kit {
  bufs = new Map<Mat, Buf>(); stack: THREE.Matrix4[] = [new THREE.Matrix4()]; col: [number, number, number] = [1, 1, 1]; mr: [number, number] | null = null; bone = -1; bones: Map<Mat, number[]> = new Map()
  get m() { return this.stack[this.stack.length - 1] }
  at(x: number, y: number, z: number, f: () => void, ry = 0, rx = 0, rz = 0, s = 1) {
    const M = this.m, m = new THREE.Matrix4(); if (ry || rx || rz || s !== 1) m.multiplyMatrices(M, tmp2.compose(a.set(x, y, z), QT.setFromEuler(EU.set(rx, ry, rz, 'YXZ')), b.set(s, s, s))); else { const e = m.copy(M).elements; e[12] += e[0] * x + e[4] * y + e[8] * z; e[13] += e[1] * x + e[5] * y + e[9] * z; e[14] += e[2] * x + e[6] * y + e[10] * z }
    this.stack.push(m); f(); this.stack.pop(); return this
  }
  in(m: THREE.Matrix4, f: () => void) { this.stack.push(new THREE.Matrix4().multiplyMatrices(this.m, m)); f(); this.stack.pop() }
  tint(r: number, g = r, b2 = r) { this.col = [r, g, b2]; return this }
  buf(m: Mat) { let q = this.bufs.get(m); if (!q) this.bufs.set(m, q = new Buf()); return q }
  add(mat: Mat, g: THREE.BufferGeometry, uvs?: number) {
    const q = this.buf(mat), o = q.p.length / 3, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, n = P.count, e = this.m.elements, f = nm.getNormalMatrix(this.m).elements, [cr, cg, cb] = this.col, mr = this.mr
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), u = N.getX(i), v = N.getY(i), w = N.getZ(i); q.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14])
      const X = f[0] * u + f[3] * v + f[6] * w, Y = f[1] * u + f[4] * v + f[7] * w, Z = f[2] * u + f[5] * v + f[8] * w, l = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); q.n.push(X * l, Y * l, Z * l)
      if (uvs) { const nx = Math.abs(u), ny = Math.abs(v), nz = Math.abs(w); if (nx > ny && nx > nz) q.u.push(z * uvs, y * uvs); else if (ny > nz) q.u.push(x * uvs, z * uvs); else q.u.push(x * uvs, y * uvs) } else if (U) q.u.push(U.getX(i), U.getY(i)); else q.u.push(0, 0)
      q.c.push(cr, cg, cb); if (mr) q.m.push(mr[0], mr[1])
    }
    this.tail(mat, n); const I = g.index; if (I) for (let i = 0; i < I.count; i++) q.i.push(o + I.getX(i)); else for (let i = 0; i < n; i++) q.i.push(o + i)
    return this
  }
  private tail(mat: Mat, n: number) { if (this.bone < 0) return; let bb = this.bones.get(mat); if (!bb) this.bones.set(mat, bb = []); for (let i = 0; i < n; i++) bb.push(this.bone) }
  /** 方塊佔零件的大半：形狀只算一次，之後每塊直接照長寬高放大，不用每塊重建一個模型 */
  private block(mat: Mat, w: number, h: number, d: number, bev: number, uv: number) {
    const T = bev ? BEV ??= shape(1) : BOX ??= shape(0), q = this.buf(mat), o = q.p.length / 3, n = T.n, e = this.m.elements, f = nm.getNormalMatrix(this.m).elements, [cr, cg, cb] = this.col, mr = this.mr, W = w / 2, H = h / 2, D = d / 2, K = T.v
    for (let i = 0, k = 0; i < n; i++, k += 10) {
      const x = K[k] * (W - K[k + 3] * bev), y = K[k + 1] * (H - K[k + 4] * bev), z = K[k + 2] * (D - K[k + 5] * bev), u = K[k + 6], v = K[k + 7], s = K[k + 8]; q.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14])
      const X = f[0] * u + f[3] * v + f[6] * s, Y = f[1] * u + f[4] * v + f[7] * s, Z = f[2] * u + f[5] * v + f[8] * s, l = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); q.n.push(X * l, Y * l, Z * l)
      const t = K[k + 9]; if (t === 0) q.u.push(z * uv, y * uv); else if (t === 1) q.u.push(x * uv, z * uv); else q.u.push(x * uv, y * uv); q.c.push(cr, cg, cb); if (mr) q.m.push(mr[0], mr[1])
    }
    this.tail(mat, n); const I = T.i; for (let i = 0; i < I.length; i++) q.i.push(o + I[i]); return this
  }
  /** 倒角方塊（中心、尺寸），邊緣會吃到高光 */
  box(mat: Mat, x: number, y: number, z: number, w: number, h: number, d: number, bev = .012, uv = 1, r?: [number, number, number]) {
    const v = bev > 0 && Math.min(w, h, d) > bev * 2.5; return this.at(x, y, z, () => uv ? this.block(mat, w, h, d, v ? bev : 0, uv) : this.add(mat, v ? bevel(w, h, d, bev) : new THREE.BoxGeometry(w, h, d), uv), r?.[1] ?? 0, r?.[0] ?? 0, r?.[2] ?? 0)
  }
  /** 沿 z 軸的圓柱 */
  cylZ(mat: Mat, x: number, y: number, z: number, r: number, len: number, seg = 16, r2 = r, open = false) { return this.at(x, y, z, () => this.add(mat, cyl(r2, r, len, seg, open, 2))) }
  cylX(mat: Mat, x: number, y: number, z: number, r: number, len: number, seg = 16, open = false) { return this.at(x, y, z, () => this.add(mat, cyl(r, r, len, seg, open, 0))) }
  cylY(mat: Mat, x: number, y: number, z: number, r: number, len: number, seg = 16, r2 = r, open = false) { return this.at(x, y, z, () => this.add(mat, cyl(r2, r, len, seg, open, 1))) }
  /** 旋轉體：profile [半徑, 沿軸]；axis z 或 y */
  lathe(mat: Mat, x: number, y: number, z: number, prof: [number, number][], seg = 24, axis: 'y' | 'z' = 'y') { const g = new THREE.LatheGeometry(prof.map(q => new THREE.Vector2(Math.max(q[0], 1e-4), q[1])), seg); if (axis === 'z') g.rotateX(Math.PI / 2); return this.at(x, y, z, () => this.add(mat, g)) }
  pipe(mat: Mat, pts: number[][], r = .02, seg = 6, curve = true, n = 0) { const P = pts.map(q => v(q[0], q[1], q[2])); const c = curve && P.length > 2 ? new THREE.CatmullRomCurve3(P, false, 'centripetal') : P.length === 2 ? new THREE.LineCurve3(P[0], P[1]) : (() => { const k = new THREE.CurvePath<THREE.Vector3>(); for (let i = 0; i < P.length - 1; i++) k.add(new THREE.LineCurve3(P[i], P[i + 1])); return k })(); return this.add(mat, new THREE.TubeGeometry(c as THREE.Curve<THREE.Vector3>, n || (P.length === 2 ? 1 : curve ? P.length * 3 : P.length * 4), r, r < .03 ? Math.min(seg, 5) : seg)) }
  /** 兩點之間的方木 */
  beam(mat: Mat, p: THREE.Vector3, q: THREE.Vector3, w: number, h: number, uv = 1) { const d = q.clone().sub(p), L = d.length(); tmp.lookAt(v(), d, Math.abs(d.y / L) > .98 ? v(1, 0, 0) : v(0, 1, 0)); const m = tmp.clone(); m.setPosition(p.clone().add(q).multiplyScalar(.5)); this.in(m, () => uv ? this.block(mat, w, h, L, 0, uv) : this.add(mat, new THREE.BoxGeometry(w, h, L), uv)); return this }
  sphere(mat: Mat, x: number, y: number, z: number, r: number, w = 10, h = 8, th = Math.PI) { return this.at(x, y, z, () => this.add(mat, ball(r, w, h, th))) }
  /** 鉚釘 */
  rivet(mat: Mat, x: number, y: number, z: number, nx: number, ny: number, nz: number, r = .012) { const g = RIV; tmp.lookAt(v(), v(-nx, -ny, -nz), Math.abs(ny) > .9 ? v(1, 0, 0) : v(0, 1, 0)); const m = tmp.clone().scale(v(r, r, r)); m.setPosition(x, y, z); this.in(m, () => this.add(mat, g)); return this }
  extrude(mat: Mat, pts: [number, number][], depth: number, bev = 0, uv = 1) { const s = new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1]))); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 1 }); g.translate(0, 0, -depth / 2); return this.add(mat, g, uv) }
  quad(mat: Mat, p: THREE.Vector3[], uv: number[][]) { const q = this.buf(mat), o = q.p.length / 3, n = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).normalize(); nm.getNormalMatrix(this.m); n.applyMatrix3(nm).normalize(); p.forEach((k, i) => { a.copy(k).applyMatrix4(this.m); q.p.push(a.x, a.y, a.z); q.n.push(n.x, n.y, n.z); q.u.push(uv[i][0], uv[i][1]); q.c.push(...this.col); if (this.mr) q.m.push(...this.mr) }); q.i.push(o, o + 1, o + 2, o, o + 2, o + 3); return this }
  geo(m: Mat) { const q = this.bufs.get(m)!, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(q.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(q.c, 3)); if (q.m.length && q.m.length / 2 === q.p.length / 3) g.setAttribute('mr', new THREE.Float32BufferAttribute(q.m, 2)); g.setIndex(q.i); return g }
  /** 把好幾種材料疊成一個網格：每個頂點帶著自己的貼圖層號、粗糙、金屬、髒污，整團只畫一次 */
  pack(T: Record<string, Lay>, keys = [...this.bufs.keys()].filter(k => T[k])) {
    const Q = keys.map(k => this.bufs.get(k)!), nv = Q.reduce((a, q) => a + q.p.length / 3, 0), ni = Q.reduce((a, q) => a + q.i.length, 0), p = new Float32Array(nv * 3), n = new Float32Array(nv * 3), u = new Float32Array(nv * 2), c = new Float32Array(nv * 3), A = new Uint8Array(nv * 4), B = new Uint8Array(nv * 4), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let v0 = 0, i0 = 0
    keys.forEach((k, j) => { const q = Q[j], m = q.p.length / 3, [col, nrm, ns, ro, me, di, ru, sn, hex] = T[k], own = q.m.length === m * 2, t = TINT.set(hex ?? 0xffffff), flat = k === 'ballast' || k === 'lamp'; p.set(q.p, v0 * 3); n.set(q.n, v0 * 3); u.set(q.u, v0 * 2); for (let i = 0; i < q.i.length; i++) I[i0 + i] = q.i[i] + v0
      for (let i = 0; i < m; i++) { const o = (v0 + i) * 4, w = (v0 + i) * 3, x = i * 3, r = own ? q.m[i * 2 + 1] : ro, e = own ? q.m[i * 2] : me; c[w] = t.r * (flat ? 1 : q.c[x]); c[w + 1] = t.g * (flat ? 1 : q.c[x + 1]); c[w + 2] = t.b * (flat ? 1 : q.c[x + 2]); A[o] = col + 1; A[o + 1] = nrm; A[o + 2] = Math.min(255, ns * 127.5); A[o + 3] = sn * 255; B[o] = r * 255; B[o + 1] = own ? e > 1.5 ? 100 + Math.min(99, (e - 1) * 10) : e * 100 : e > 1.5 ? e : e * 100; B[o + 2] = di < 0 ? 255 : di * 250; B[o + 3] = ru * 255 }
      v0 += m; i0 += q.i.length })
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('aA', new THREE.BufferAttribute(A, 4, true)); g.setAttribute('aB', new THREE.BufferAttribute(B, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g
  }
  build(mats: Record<string, THREE.Material>, shadow = true) { const g = new THREE.Group(), T = mats.arch?.userData.lay as Record<string, Lay> | undefined; if (T && [...this.bufs.keys()].some(k => T[k])) { const m = new THREE.Mesh(this.pack(T), mats.arch); m.name = 'arch'; m.castShadow = shadow; m.receiveShadow = true; g.add(m) } for (const k of this.bufs.keys()) { if (T?.[k]) continue; const mt = mats[k]; if (!mt) throw new Error('mat ' + k); const m = new THREE.Mesh(this.geo(k), mt); m.name = k; m.castShadow = shadow && !mt.transparent; m.receiveShadow = true; g.add(m) } return g }
}
/** 影子用的替身：頂點併進格子、重複的面拿掉，三角形剩一成。影子圖一格四公分半，看不出差別 */
export function rough(list: { g: THREE.BufferGeometry, m?: THREE.Matrix4 }[], cell: number, extra: THREE.BufferGeometry[] = []) {
  const K = new Map<number, number>(), S: number[] = [], I: number[] = [], seen = new Set<number>(), F = 1 / cell
  for (const { g, m } of list) { const P = g.attributes.position, id = new Uint32Array(P.count); for (let i = 0; i < P.count; i++) { a.fromBufferAttribute(P, i); if (m) a.applyMatrix4(m); const k = ((Math.round(a.x * F) + 512) * 1024 + Math.round(a.y * F) + 512) * 1024 + Math.round(a.z * F) + 512; let q = K.get(k); if (q === undefined) { K.set(k, q = S.length / 4); S.push(0, 0, 0, 0) } const o = q * 4; S[o] += a.x; S[o + 1] += a.y; S[o + 2] += a.z; S[o + 3]++; id[i] = q }
    const X = g.index, n = X ? X.count : P.count; for (let i = 0; i < n; i += 3) { const p = id[X ? X.getX(i) : i], q = id[X ? X.getX(i + 1) : i + 1], r = id[X ? X.getX(i + 2) : i + 2]; if (p === q || q === r || p === r) continue; const l = Math.min(p, q, r), h = Math.max(p, q, r), k = (l * 16384 + (p + q + r - l - h)) * 16384 + h; if (seen.has(k)) continue; seen.add(k); I.push(p, q, r) } }
  const V: number[] = []; for (let i = 0; i < S.length; i += 4) V.push(S[i] / S[i + 3], S[i + 1] / S[i + 3], S[i + 2] / S[i + 3]); for (const g of extra) { const P = g.attributes.position, o = V.length / 3, X = g.index!; for (let i = 0; i < P.count; i++) V.push(P.getX(i), P.getY(i), P.getZ(i)); for (let i = 0; i < X.count; i++) I.push(o + X.getX(i)) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setIndex(I); return g
}
/** 只在影子圖裡出現的東西放第 1 層（world.ts 畫影子時才打開） */
export const SHADE = new THREE.MeshBasicMaterial(); /** 影子的深度材質：骨架的、一排排複製的各用一份，混著用的話引擎每格都要重查著色器 */ export const D_SKIN = new THREE.MeshDepthMaterial(), D_INST = new THREE.MeshDepthMaterial()
/** 裡面幾乎都不動的一大群：位置算過一次就不再每格走訪，只走會動的那幾個 */
export function quiet(g: THREE.Object3D) {
  let n = -1, live: THREE.Object3D[] = []; const base = THREE.Object3D.prototype.updateMatrixWorld
  const moves = (c: THREE.Object3D) => { let a = false; c.traverse(q => { a ||= q.matrixAutoUpdate }); return a }
  g.updateMatrixWorld = function (this: THREE.Object3D, force?: boolean) {
    if (n >= 0 && this.children.length > n && !force && !this.matrixWorldNeedsUpdate) { /* 只多了幾個：只算新的 */ for (; n < this.children.length; n++) { const c = this.children[n]; c.updateMatrixWorld(true); if (moves(c)) live.push(c) } }
    if (n === this.children.length && !force && !this.matrixWorldNeedsUpdate) { for (const c of live) c.updateMatrixWorld(false); return }
    base.call(this, true); n = this.children.length; live = this.children.filter(moves)
  }
}
/** 整個場景：看不見的不算，自己也不強迫全部重算 */
export function calm(s: THREE.Scene) { s.matrixAutoUpdate = false; s.updateMatrixWorld = function (this: THREE.Object3D) { for (const c of this.children) if (c.visible) c.updateMatrixWorld(false) } }
/** 固定不動 */ export const fixed = (g: THREE.Object3D) => { g.traverse(o => { o.updateMatrix(); o.matrixAutoUpdate = false }); quiet(g) }
export const ghost = <T extends THREE.Object3D>(o: T) => { o.layers.set(1); o.castShadow = true; const q = o as unknown as THREE.SkinnedMesh & THREE.InstancedMesh; if (q.isSkinnedMesh) q.customDepthMaterial = D_SKIN; else if (q.isInstancedMesh) q.customDepthMaterial = D_INST; return o }
/** 方塊的樣板：每個頂點記「哪一側、有沒有往內縮、法線、貼圖朝哪一面攤」 */
type Shape = { n: number, v: Float64Array, i: number[] }; let BOX: Shape | undefined, BEV: Shape | undefined
function shape(bev: 0 | 1): Shape {
  const g = bev ? bevel(2, 2, 2, .25) : new THREE.BoxGeometry(2, 2, 2), P = g.attributes.position, N = g.attributes.normal, n = P.count, v = new Float64Array(n * 10); for (let i = 0; i < n; i++) { const p = [P.getX(i), P.getY(i), P.getZ(i)], q = [N.getX(i), N.getY(i), N.getZ(i)], [x, y, z] = q.map(Math.abs); for (let j = 0; j < 3; j++) { v[i * 10 + j] = Math.sign(p[j]); v[i * 10 + 3 + j] = Math.abs(p[j]) < .9 ? 1 : 0; v[i * 10 + 6 + j] = q[j] } v[i * 10 + 9] = x > y && x > z ? 0 : y > z ? 1 : 2 }
  return { n, v, i: Array.from(g.index!.array) }
}
/** 一樣大小的圓球、圓柱只算一次；拿到的人不可以改它 */
export function ball(r: number, w: number, h: number, th = Math.PI, sy = 1) { const k = `${r},${w},${h},${th},${sy}`; let g = CYL.get(k); if (!g) { if (CYL.size > 500) CYL.clear(); g = new THREE.SphereGeometry(r, w, h, 0, Math.PI * 2, 0, th); if (sy !== 1) g.scale(1, sy, 1); CYL.set(k, g) } return g }
const CYL = new Map<string, THREE.BufferGeometry>()
function cyl(r2: number, r: number, len: number, seg: number, open: boolean, ax: number) { const k = `${r2},${r},${len},${seg},${open},${ax}`; let g = CYL.get(k); if (!g) { if (CYL.size > 500) CYL.clear(); g = new THREE.CylinderGeometry(r2, r, len, seg, 1, open); if (ax === 2) g.rotateX(Math.PI / 2); else if (!ax) g.rotateZ(Math.PI / 2); CYL.set(k, g) } return g }
const TINT = new THREE.Color(), RIV = new THREE.SphereGeometry(1, 5, 1, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2)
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
