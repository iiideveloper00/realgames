import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export { mergeVertices }
import { mulberry } from './rand'
export { mulberry }
const h2 = (x: number, y: number, z: number) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295 }
const L = (a: number, b: number, t: number) => a + (b - a) * t
const f = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
export function noise3(x: number, y: number, z: number) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = f(x - X), v = f(y - Y), w = f(z - Z)
  return L(L(L(h2(X, Y, Z), h2(X + 1, Y, Z), u), L(h2(X, Y + 1, Z), h2(X + 1, Y + 1, Z), u), v), L(L(h2(X, Y, Z + 1), h2(X + 1, Y, Z + 1), u), L(h2(X, Y + 1, Z + 1), h2(X + 1, Y + 1, Z + 1), u), v), w) * 2 - 1
}
export const noise2 = (x: number, y: number) => {
  const X = Math.floor(x), Y = Math.floor(y), u = f(x - X), v = f(y - Y), a = h2(X, Y, 7), b = h2(X + 1, Y, 7), c = h2(X, Y + 1, 7), d = h2(X + 1, Y + 1, 7)
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1
}
export const fbm2 = (x: number, y: number, o = 4) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * noise2(x, y); x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= 0.5 } return s }
/** 合併幾何並塗上頂點色（自動補齊缺的屬性） */
export function paint(g: THREE.BufferGeometry, c: THREE.ColorRepresentation | ((p: THREE.Vector3, n: THREE.Vector3) => THREE.Color)) {
  const p = g.attributes.position, n = g.attributes.normal, a = new Float32Array(p.count * 3), v = new THREE.Vector3(), nn = new THREE.Vector3(), k = new THREE.Color(c as any instanceof Function ? 0 : (c as any))
  for (let i = 0; i < p.count; i++) { const q = typeof c === 'function' ? c(v.fromBufferAttribute(p, i), nn.fromBufferAttribute(n, i)) : k; a[i * 3] = q.r; a[i * 3 + 1] = q.g; a[i * 3 + 2] = q.b }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g
}
/** 看不見的整組物件不必每格更新矩陣；重新出現時強制更新一次 */
export function lazyMatrix(o: THREE.Object3D) { const f = o.updateMatrixWorld; let was = false; o.updateMatrixWorld = function (force?: boolean) { if (!this.visible) { was = false; return } f.call(this, force || !was); was = true } }
/** 永遠不動的整組物件：算過一次就不再走訪 */
export function stillMatrix(o: THREE.Object3D) { const f = o.updateMatrixWorld; let done = false; o.updateMatrixWorld = function (force?: boolean) { if (done && !force) return; done = true; f.call(this, true) } }
/** 長度為零的法線在著色器裡會變成無效值（黑點、整片白光），一律改成朝上 */
export function safeNormals(g: THREE.BufferGeometry) { const n = g.attributes.normal; if (!n || n.itemSize !== 3) return g; const a = n.array as Float32Array; let hit = false; for (let i = 0; i < a.length; i += 3) if (!(a[i] * a[i] + a[i + 1] * a[i + 1] + a[i + 2] * a[i + 2] > 1e-12)) { a[i] = 0; a[i + 1] = 1; a[i + 2] = 0; hit = true } if (hit) n.needsUpdate = true; return g }
/** 合併幾何，保留索引：共用的頂點只算一次，手機的頂點量約剩四分之一 */
export function merge(gs: THREE.BufferGeometry[]) {
  const col = gs.some((g) => g.attributes.color), aux = gs.every((g) => g.attributes.aux); let nv = 0, ni = 0; for (const g of gs) { const c = g.attributes.position.count; nv += c; ni += g.index ? g.index.count : c }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), T = new Float32Array(nv * 2), C = col ? new Float32Array(nv * 3).fill(1) : null, as = aux ? gs[0].attributes.aux.itemSize : 1, A = aux ? new Float32Array(nv * as) : null, I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let v = 0, k = 0
  for (const g of gs) { const a = g.attributes, c = a.position.count, x = g.index; P.set(a.position.array as Float32Array, v * 3); N.set(a.normal.array as Float32Array, v * 3); if (a.uv) T.set(a.uv.array as Float32Array, v * 2); if (C && a.color) C.set(a.color.array as Float32Array, v * 3); if (A) A.set(a.aux.array as Float32Array, v * as); if (x) { const q = x.array, m = x.count; for (let i = 0; i < m; i++) I[k++] = q[i] + v } else for (let i = 0; i < c; i++) I[k++] = v + i; v += c }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(N, 3)); o.setAttribute('uv', new THREE.BufferAttribute(T, 2)); if (C) o.setAttribute('color', new THREE.BufferAttribute(C, 3)); if (A) o.setAttribute('aux', new THREE.BufferAttribute(A, as)); o.setIndex(new THREE.BufferAttribute(I, 1)); return safeNormals(o)
}
export function tube(pts: THREE.Vector3[], r0: number, r1: number, seg = 12, rad = 6) {
  const c = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(c, seg, 1, rad, false), p = g.attributes.position, q = new THREE.Vector3(), o = new THREE.Vector3()
  for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, o); const r = r0 + (r1 - r0) * (i / seg); for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; q.fromBufferAttribute(p, k).sub(o).multiplyScalar(r).add(o); p.setXYZ(k, q.x, q.y, q.z) } }
  return g
}
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export function xf(g: THREE.BufferGeometry, pos: [number, number, number], rot: [number, number, number] = [0, 0, 0], s: number | [number, number, number] = 1) {
  const sc = typeof s === 'number' ? V(s, s, s) : V(...s)
  return g.applyMatrix4(new THREE.Matrix4().compose(V(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), sc))
}
const oq = V()
/** 從岩面往外的方向 */
export const outward = (f: (p: THREE.Vector3) => number, p: THREE.Vector3, d: number, n: THREE.Vector3) => { const e = .4, q = oq.copy(p); q.x += e; const x = f(q) - d; q.x = p.x; q.y += e; const y = f(q) - d; q.y = p.y; q.z += e; const z = f(q) - d; n.set(x, y, z); return n.lengthSq() < 1e-6 ? n.set(0, 1, 0) : n.normalize() }
const RG = Array.from({ length: 96 }, () => new THREE.Vector3()); let rg = 0
/** 當格就用完的暫用向量：96 個輪流用，不配置記憶體。不可以存起來 */
export const T3 = (x = 0, y = 0, z = 0) => RG[rg = (rg + 1) % 96].set(x, y, z)

/** 畫面大小。手機瀏覽器每次讀 innerWidth／innerHeight 都會當場重算樣式和版面，每格讀好幾次很貴，所以記下來，轉向時才更新 */
export const VP = { w: innerWidth, h: innerHeight, now() { VP.w = innerWidth; VP.h = innerHeight } }
addEventListener('resize', VP.now, true)
/** 頁面自己要重排的，登記在這裡；頁面丟掉就跟著消失，不用另外拆監聽 */
export const RELAY = new WeakMap<Element, () => void>()
/** 遊戲裡的計時器（字幕、提示、失敗畫面）：入口網站的選單開著、或玩家按了暫停時一起停住，回來接著數 */
export const CLOCK = new (class {
  private l = new Map<number, { f: () => void; left: number; at: number; h: number }>(); private n = 0; private off = false
  set(f: () => void, ms: number) { const k = ++this.n, q = { f, left: ms, at: 0, h: 0 }; this.l.set(k, q); if (!this.off) this.arm(k, q); return k }
  clear(k: number) { const q = this.l.get(k); if (q) { clearTimeout(q.h); this.l.delete(k) } }
  private arm(k: number, q: { f: () => void; left: number; at: number; h: number }) { q.at = performance.now(); q.h = window.setTimeout(() => { this.l.delete(k); q.f() }, q.left) }
  freeze(on: boolean) { if (on === this.off) return; this.off = on; this.l.forEach((q, k) => { if (on) { clearTimeout(q.h); q.left = Math.max(0, q.left - (performance.now() - q.at)) } else this.arm(k, q) }) }
})()
