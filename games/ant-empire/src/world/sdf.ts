// 世界的距離場：地面高度圖 + 解析形狀。所有爬行、落腳、鏡頭避讓都查這裡，模型也由同一份參數產生。
import * as THREE from 'three'
import { clamp, hyp, smooth } from '../core/math'

export const HALF = 460            // 高度圖半徑（毫米）
export const CELLH = 2
const NH = (HALF * 2) / CELLH + 1
export const heights = new Float32Array(NH * NH)
export function groundH(x: number, z: number) {
  const u = clamp((x + HALF) / CELLH, 0, NH - 1.001), v = clamp((z + HALF) / CELLH, 0, NH - 1.001)
  const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * NH + i
  return (heights[k] * (1 - a) + heights[k + 1] * a) * (1 - b) + (heights[k + NH] * (1 - a) + heights[k + NH + 1] * a) * b
}
/** 背景執行緒用：原始高度一算好就先交出去（花盆的牧場葉還沒墊土；兩邊各自墊一次才會一樣高） */
export const relief: { onBase: ((h: Float32Array) => void) | null } = { onBase: null }
export let terrainRevision = 0
export function bakeHeights(f: Float32Array | ((x: number, z: number) => number)) {
  terrainRevision++
  if (typeof f !== 'function') { heights.set(f); return }
  for (let j = 0; j < NH; j++) for (let i = 0; i < NH; i++) heights[j * NH + i] = f(i * CELLH - HALF, j * CELLH - HALF)
  relief.onBase?.(heights.slice())
}
/** 改寫一小塊高度圖（蟻橋墊高、收橋還原） */
export function patchHeights(x0: number, z0: number, x1: number, z1: number, f: (x: number, z: number, h: number) => number) {
  terrainRevision++
  const c = (v: number) => clamp(Math.round((v + HALF) / CELLH), 0, NH - 1); for (let j = c(z0); j <= c(z1); j++) for (let i = c(x0); i <= c(x1); i++) heights[j * NH + i] = f(i * CELLH - HALF, j * CELLH - HALF, heights[j * NH + i])
}
export function groundN(x: number, z: number, out: THREE.Vector3, e = 2) {
  return out.set(groundH(x - e, z) - groundH(x + e, z), 2 * e, groundH(x, z - e) - groundH(x, z + e)).normalize()
}

export interface Prim {
  kind: 0 | 1 | 2 | 3; group: number; thin: boolean
  x0: number; y0: number; z0: number; x1: number; y1: number; z1: number
  // 0：帶狀／膠囊段
  a?: THREE.Vector3; t?: THREE.Vector3; s?: THREE.Vector3; m?: THREE.Vector3; len?: number; w0?: number; w1?: number; r0?: number; r1?: number
  // 1：石頭
  c?: THREE.Vector3; q?: THREE.Quaternion; sc?: THREE.Vector3; R?: (x: number, y: number, z: number) => number
}
export const prims: Prim[] = []
const GC = 16, GN = Math.ceil((HALF * 2) / GC)
let grid: Prim[][] = Array.from({ length: GN * GN }, () => [])
// 同一根樹枝可能跨九格。查障礙時每次只量一次，腳底則直接略過細葉。
const solids: Prim[][] = [], nearby: Prim[][] = []
export function clearPrims() { solids.length = nearby.length = prims.length = 0; grid = Array.from({ length: GN * GN }, () => []) }
function insert(p: Prim) {
  prims.push(p); const M = 5
  const i0 = clamp(Math.floor((p.x0 - M + HALF) / GC), 0, GN - 1), i1 = clamp(Math.floor((p.x1 + M + HALF) / GC), 0, GN - 1)
  const j0 = clamp(Math.floor((p.z0 - M + HALF) / GC), 0, GN - 1), j1 = clamp(Math.floor((p.z1 + M + HALF) / GC), 0, GN - 1)
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const cell = j * GN + i
    grid[cell].push(p)
    if (!p.thin) (solids[cell] ??= []).push(p)
  }
  if (!p.thin && nearby.length) nearby.length = 0
}
export function addSeg(a: THREE.Vector3, b: THREE.Vector3, side: THREE.Vector3 | null, w0: number, w1: number, r0: number, r1: number, group: number, thin: boolean) {
  const t = b.clone().sub(a), len = t.length(); t.divideScalar(len || 1)
  const s = side ? side.clone() : new THREE.Vector3(1, 0, 0); s.addScaledVector(t, -s.dot(t))
  if (s.lengthSq() < 1e-4) s.set(0, 0, 1).addScaledVector(t, -t.z)
  s.normalize()
  const m = new THREE.Vector3().crossVectors(s, t), e = Math.max(w0, w1) + Math.max(r0, r1)
  insert({ kind: 0, group, thin, a: a.clone(), t, s, m, len, w0, w1, r0, r1,
    x0: Math.min(a.x, b.x) - e, y0: Math.min(a.y, b.y) - e, z0: Math.min(a.z, b.z) - e, x1: Math.max(a.x, b.x) + e, y1: Math.max(a.y, b.y) + e, z1: Math.max(a.z, b.z) + e })
}
export function addBlob(c: THREE.Vector3, q: THREE.Quaternion, sc: THREE.Vector3, R: (x: number, y: number, z: number) => number, group: number) {
  const e = Math.max(sc.x, sc.y, sc.z) * 1.15
  insert({ kind: 1, group, thin: false, c: c.clone(), q: q.clone().invert(), sc: sc.clone(), R, x0: c.x - e, y0: c.y - e, z0: c.z - e, x1: c.x + e, y1: c.y + e, z1: c.z + e })
}
/** 圓角方塊：櫃腳、方糖、積木 */
export function addBox(c: THREE.Vector3, q: THREE.Quaternion, half: THREE.Vector3, r: number, group: number, thin = false) {
  const m = new THREE.Matrix4().makeRotationFromQuaternion(q).elements, ex = (i: number) => Math.abs(m[i]) * half.x + Math.abs(m[i + 4]) * half.y + Math.abs(m[i + 8]) * half.z, x = ex(0), y = ex(1), z = ex(2)
  insert({ kind: 2, group, thin, c: c.clone(), q: q.clone().invert(), sc: half.clone().addScalar(-r), r0: r, x0: c.x - x, y0: c.y - y, z0: c.z - z, x1: c.x + x, y1: c.y + y, z1: c.z + z })
}
/** 圓柱（軸向是自己的 y）：瓶蓋、硬幣、椅腳 */
export function addCyl(c: THREE.Vector3, q: THREE.Quaternion, R: number, h: number, r: number, group: number, thin = false) {
  const u = new THREE.Vector3(0, 1, 0).applyQuaternion(q), ex = (k: number) => Math.abs(k) * h + Math.sqrt(Math.max(0, 1 - k * k)) * R, x = ex(u.x), y = ex(u.y), z = ex(u.z)
  insert({ kind: 3, group, thin, c: c.clone(), q: q.clone().invert(), sc: new THREE.Vector3(R - r, h - r, 0), r0: r, x0: c.x - x, y0: c.y - y, z0: c.z - z, x1: c.x + x, y1: c.y + y, z1: c.z + z })
}
/** 潑在地上的水：沿 z 蜿蜒的一條，cx 是中線、hw 是半寬。搭好的蟻橋會在上面開一條走道 */
export const water = { on: false, cx: (_z: number) => 0, hw: (_z: number) => 0, bridges: [] as { ax: number; az: number; bx: number; bz: number }[] }
export function wet(x: number, z: number) {
  if (!water.on) return 99; const s = (water.cx(z + 2) - water.cx(z - 2)) / 4, d = Math.abs(x - water.cx(z)) / Math.sqrt(1 + s * s) - water.hw(z); if (d > 12) return d
  for (const b of water.bridges) { const vx = b.bx - b.ax, vz = b.bz - b.az, t = clamp(((x - b.ax) * vx + (z - b.az) * vz) / (vx * vx + vz * vz), 0, 1); if (hyp(x - b.ax - vx * t, z - b.az - vz * t) < 9) return 99 }
  return d
}
/** 蟻橋：把高度圖墊高成一條走道，回傳還原函式 */
export function raiseBridge(ax: number, az: number, bx: number, bz: number, H = 2.3) {
  terrainRevision++
  const old: [number, number][] = [], c = (v: number) => clamp(Math.round((v + HALF) / CELLH), 0, NH - 1), vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz, M = 10
  for (let j = c(Math.min(az, bz) - M); j <= c(Math.max(az, bz) + M); j++) for (let i = c(Math.min(ax, bx) - M); i <= c(Math.max(ax, bx) + M); i++) { const x = i * CELLH - HALF, z = j * CELLH - HALF, t = ((x - ax) * vx + (z - az) * vz) / L2, u = clamp(t, 0, 1), d = hyp(x - ax - vx * u, z - az - vz * u), k = (1 - clamp((d - 4.5) / 4, 0, 1)) * clamp(Math.min(t, 1 - t) * 9 + 0.4, 0, 1), n = j * NH + i; if (k > 0) { old.push([n, heights[n]]); heights[n] = Math.max(heights[n], H * k) } }
  const seg = { ax, az, bx, bz }; water.bridges.push(seg); return () => { terrainRevision++; for (const [n, h] of old) heights[n] = h; water.bridges.splice(water.bridges.indexOf(seg), 1) }
}
/** 要去對岸時先走到橋頭、再過橋；沒有橋就停在岸邊 */
export function ford(x: number, z: number, tx: number, tz: number, out: { x: number; z: number }) {
  out.x = tx; out.z = tz; if (!water.on) return true; const me = bank(x, z), to = bank(tx, tz); let best = null as (typeof water.bridges)[0] | null, bd = 1e9; for (const b of water.bridges) { const d = hyp((b.ax + b.bx) / 2 - x, (b.az + b.bz) / 2 - z); if (d < bd) { bd = d; best = b } }
  if (best) { const vx = best.bx - best.ax, vz = best.bz - best.az, L = hyp(vx, vz), t = ((x - best.ax) * vx + (z - best.az) * vz) / L, s = Math.abs((x - best.ax) * vz - (z - best.az) * vx) / L, east = vx > 0 ? 1 : -1, end = (k: number, m: number) => { const u = k > 0 === east > 0 ? L + m : -m; out.x = best!.ax + (vx / L) * u; out.z = best!.az + (vz / L) * u }
    if (s < 9 && t > -1 && t < L + 1) { end(to, 7); return true } if (me === to) return true; const near = me > 0 === east > 0 ? L + 5 : -5; if (s < 6 && Math.abs(t - near) < 7) end(to, 7); else end(me, 5); return true }
  if (me === to) return true; const m = water.hw(z) + 6; out.x = water.cx(z) + me * m; out.z = z + clamp(tz - z, -8, 8); return false
}
/** 站在哪一岸：-1 巢這邊、1 對岸 */
export const bank = (x: number, z: number) => (water.on && x > water.cx(z) ? 1 : -1)
const _v = new THREE.Vector3()
function primD(p: Prim, x: number, y: number, z: number) {
  if (p.kind === 0) {
    const a = p.a!, t = p.t!, s = p.s!, m = p.m!
    const dx = x - a.x, dy = y - a.y, dz = z - a.z
    const l = dx * t.x + dy * t.y + dz * t.z, lc = clamp(l, 0, p.len!), k = p.len! > 0 ? lc / p.len! : 0
    const w = p.w0! + (p.w1! - p.w0!) * k, r = p.r0! + (p.r1! - p.r0!) * k
    const u = dx * s.x + dy * s.y + dz * s.z, h = dx * m.x + dy * m.y + dz * m.z
    const du = Math.max(Math.abs(u) - w, 0), dl = l - lc
    return Math.sqrt(du * du + dl * dl + h * h) - r
  }
  _v.set(x - p.c!.x, y - p.c!.y, z - p.c!.z)
  if (p.kind === 3) { _v.applyQuaternion(p.q!); const X = hyp(_v.x, _v.z) - p.sc!.x, Y = Math.abs(_v.y) - p.sc!.y; return hyp(Math.max(X, 0), Math.max(Y, 0)) + Math.min(Math.max(X, Y), 0) - p.r0! }
  if (p.kind === 2) { _v.applyQuaternion(p.q!); const X = Math.abs(_v.x) - p.sc!.x, Y = Math.abs(_v.y) - p.sc!.y, Z = Math.abs(_v.z) - p.sc!.z, a = Math.max(X, 0), b = Math.max(Y, 0), c = Math.max(Z, 0); return Math.sqrt(a * a + b * b + c * c) + Math.min(Math.max(X, Y, Z), 0) - p.r0! }
  const real = _v.length(); _v.applyQuaternion(p.q!); _v.divide(p.sc!)
  const l = _v.length() || 1e-6
  return (l - p.R!(_v.x / l, _v.y / l, _v.z / l)) * (real / l)
}

/** 風造成的場位移：高處擺動，地面不動。GPU 端用同一條公式。 */
export const wind = { t: 0, amp: 1 }
export function swayX(x: number, y: number, z: number) { const h = clamp(y / 100, 0, 2); return wind.amp * 2.6 * h * h * (Math.sin(wind.t * 1.3 + x * 0.011 + z * 0.017) + 0.35 * Math.sin(wind.t * 3.1 + x * 0.05)) }

export const ALL = -1, SOLID = -2
/** mode：ALL＝全部；SOLID＝不含草葉等細物；其他＝細物只算該株 */
export function sdf(x: number, y: number, z: number, mode: number) {
  if (y > 8) x -= swayX(x, y, z)
  // 地面：用坡度修正成近似距離
  const h = groundH(x, z); let d = y - h
  if (d < 12) { const gx = groundH(x + 1.5, z) - h, gz = groundH(x, z + 1.5) - h; d /= Math.sqrt(1 + (gx * gx + gz * gz) / 2.25) }
  const i = clamp(Math.floor((x + HALF) / GC), 0, GN - 1), j = clamp(Math.floor((z + HALF) / GC), 0, GN - 1)
  const L = mode === SOLID ? solids[j * GN + i] : grid[j * GN + i]
  if (!L) return d
  for (let n = 0; n < L.length; n++) {
    const p = L[n]
    if (p.thin && mode !== ALL && p.group !== mode) continue
    if (y < p.y0 - 6 || y > p.y1 + 6 || x < p.x0 - 6 || x > p.x1 + 6 || z < p.z0 - 6 || z > p.z1 + 6) continue
    const e = primD(p, x, y, z), k = 1.3, q = k - Math.abs(d - e)
    d = Math.min(d, e); if (q > 0) d -= (q * q) / (4 * k)
  }
  return d
}
const E1 = 0.35
export function grad(p: THREE.Vector3, mode: number, out: THREE.Vector3) {
  const { x, y, z } = p
  const a = sdf(x + E1, y - E1, z - E1, mode), b = sdf(x - E1, y - E1, z + E1, mode), c = sdf(x - E1, y + E1, z - E1, mode), d = sdf(x + E1, y + E1, z + E1, mode)
  return out.set(a - b - c + d, -a - b + c + d, -a + b - c + d).multiplyScalar(1 / (4 * E1))
}
const _g = new THREE.Vector3()
/** 把點推到距離 H 的等值面，回傳殘差；n 收到單位法線 */
export function settle(p: THREE.Vector3, H: number, mode: number, n: THREE.Vector3, iter = 2, maxStep = 3) {
  let f = 0
  for (let i = 0; i < iter; i++) {
    grad(p, mode, _g); const g = _g.length() || 1; f = (sdf(p.x, p.y, p.z, mode) - H) / g
    p.addScaledVector(_g, -clamp(f, -maxStep, maxStep) / g); n.copy(_g).divideScalar(g)
  }
  return f
}
/** 水比螞蟻深的地方：身體浮在水面上划，不沉到水底；回傳浮起來多少（0～1） */
const FLOAT = 1.9
export function afloat(p: THREE.Vector3, x: number, z: number) { if (!water.on || p.y >= FLOAT) return 0; const k = smooth(0.5, -2.5, wet(x, z)); if (k > 0) { p.y += (FLOAT - p.y) * k; p.x += (x - p.x) * k; p.z += (z - p.z) * k /* 貼地計算會沿著池底的斜坡把牠推回岸邊，浮著就不理它 */ } return k }
/** 最近的細物（草葉、花莖）：給碰撞與「要不要爬上去」判斷 */
export function nearestThin(p: THREE.Vector3, maxD: number, skip: number) {
  let best = maxD, hit: Prim | null = null
  const x = p.y > 8 ? p.x - swayX(p.x, p.y, p.z) : p.x
  const i = clamp(Math.floor((x + HALF) / GC), 0, GN - 1), j = clamp(Math.floor((p.z + HALF) / GC), 0, GN - 1)
  for (const q of grid[j * GN + i]) {
    if (!q.thin || q.group === skip || p.y < q.y0 - 4 || p.y > q.y1 + 4) continue
    const d = primD(q, x, p.y, p.z); if (d < best) { best = d; hit = q }
  }
  return hit ? { d: best, prim: hit } : null
}
export const primDist = primD
/** 沿射線走，回傳可以到達的距離（只看實心物） */
export function march(o: THREE.Vector3, dir: THREE.Vector3, max: number, rad: number) {
  let t = 0
  for (let i = 0; i < 24 && t < max; i++) { const d = sdf(o.x + dir.x * t, o.y + dir.y * t, o.z + dir.z * t, SOLID) - rad; if (d < 0.05) return Math.max(t - 0.2, 0); t += Math.max(d * 0.8, 0.12) }
  return Math.min(t, max)
}
/** 只看石頭、枯枝、落葉這類障礙（不含地面與細物），給大型食物碰撞用 */
export function obst(x: number, y: number, z: number) {
  let d = 99; const i = clamp(Math.floor((x + HALF) / GC), 0, GN - 1), j = clamp(Math.floor((z + HALF) / GC), 0, GN - 1)
  const cell = j * GN + i
  let list = nearby[cell]
  if (!list) {
    list = nearby[cell] = []
    for (let b = Math.max(0, j - 1); b <= Math.min(GN - 1, j + 1); b++)
      for (let a = Math.max(0, i - 1); a <= Math.min(GN - 1, i + 1); a++) {
        const group = solids[b * GN + a]
        if (group) for (const p of group) if (!list.includes(p)) list.push(p)
      }
  }
  for (const p of list) d = Math.min(d, primD(p, x, y, z))
  return d
}
