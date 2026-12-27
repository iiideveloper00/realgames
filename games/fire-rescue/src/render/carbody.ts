// 轎車與電動車的車體：沿車長放樣，車頭車尾收圓、肩線圓滑、輪拱往上拱；玻璃、車頂、柱子、燈條都貼著同一張曲面，不會浮起來。
import * as THREE from 'three'
import type { Builder } from './geo.ts'
type P2 = [number, number]
const lin = (P: P2[], x: number) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, c] = P[i - 1], [b, d] = P[i]; return c + ((d - c) * (x - a)) / (b - a) } return P[P.length - 1][1] }
/** 折線先畫，再左右平均磨圓 */
const soft = (P: P2[], w: number) => (x: number) => { let s = 0; for (let i = -3; i <= 3; i++) s += lin(P, x + (i * w) / 3); return s / 7 }
type Surf = (x: number, a: number) => [number, number]
function loft(xs: number[], nv: number, f: Surf, a0 = 0, a1 = Math.PI, off = 0) {
  const p: number[] = [], u: number[] = [], ix: number[] = [], n = nv + 1
  for (const x of xs) for (let j = 0; j <= nv; j++) { const a = a0 + ((a1 - a0) * j) / nv, [y, z] = f(x, a); p.push(x * (1 + off * 0.5), y + off * 0.6, z * (1 + off)); u.push(x * 0.5, j / nv) }
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < nv; j++) { const q = i * n + j; ix.push(q, q + n, q + 1, q + 1, q + n, q + n + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g }
const span = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
const L = 2.22, AX = [1.36, -1.34], AR = 0.385, sg = (c: number, p: number) => Math.sign(c) * Math.abs(c) ** p
export function* bodyIn(b: Builder, paint: string, glass: string, ev: boolean, off: boolean) {
  const Wd = ev ? 0.91 : 0.88, top = soft(ev ? [[-2.22, 0.98], [-1.7, 1.04], [1.0, 1.0], [1.8, 0.88], [2.22, 0.72]] : [[-2.22, 0.88], [-1.7, 0.99], [-1.1, 1.0], [0.95, 0.96], [1.85, 0.82], [2.22, 0.66]], 0.16)
  const low = (x: number) => { let y = 0.27 + 0.1 * Math.abs(x / L) ** 6; for (const c of AX) { const d = Math.abs(x - c); if (d < AR) y = Math.max(y, 0.32 + Math.sqrt(AR * AR - d * d)) } return y }
  const wide = (x: number) => Wd * Math.max(0, 1 - Math.abs(x / L) ** 7) ** 0.31
  const body: Surf = (x, a) => { const c = Math.cos(a), s = Math.sin(a), y0 = low(x), y1 = top(x), t = Math.max(0, s) ** 0.62, W = wide(x), z = W * sg(c, 0.3) * (1 - 0.055 * Math.max(0, 1 - t * 2.1) ** 2 - 0.02 * t); return [y0 + (y1 - y0) * t + (x > 0.8 ? 0.03 * (1 - (W ? z / W : 0) ** 2) * Math.min(1, (x - 0.8) * 2) * (W / Wd) : 0), z] }
  const xs = [...span(-L, L, 34), ...AX.flatMap((c) => Array.from({ length: 11 }, (_, k) => c + AR * Math.cos((k * Math.PI) / 10))), ...[0.8, 0.6, 0.38, 0.17].flatMap((w) => { const x = L * (1 - w ** (1 / 0.31)) ** (1 / 7); return [x, -x] })].sort((p, q) => p - q).filter((x, i, A) => !i || x - A[i - 1] > 1e-5)
  b.geo(paint, loft(xs, 18, body)); b.box('black', 0, 0.26, 0, 3.9, 0.5, 1.24, 0.05)
  yield
  // 車艙：整片玻璃，再貼上車頂和柱子
  const X0 = ev ? -2.02 : -1.72, X1 = ev ? 1.3 : 1.05, R0 = ev ? -1.42 : -1.02, R1 = ev ? 0.18 : 0.1, roof = soft(ev ? [[X0, 0.93], [-1.55, 1.42], [-0.7, 1.57], [0.05, 1.54], [X1, 0.93]] : [[X0, 0.92], [-1.02, 1.38], [-0.4, 1.46], [0.05, 1.42], [X1, 0.92]], 0.14), B = 0.93
  const cab: Surf = (x, a) => { const c = Math.cos(a), s = Math.sin(a), t = Math.max(0, s) ** 0.5, h = Math.max(0, roof(x) - B); return [B + h * t, sg(c, 0.28) * (wide(x) * 0.925 - 0.25 * h * t)] }
  b.geo(glass, loft(span(X0 - 0.06, X1 + 0.06, 26), 14, cab)); b.geo(paint, loft(span(R0, R1, 12), 8, cab, 1.0, Math.PI - 1.0, 0.012))
  const both = (m: string, x0: number, x1: number, a0: number, a1: number, f: Surf, n = 6, o = 0.012, k = 2) => { /* 貼車身的用車身自己的分段，才不會陷進去 */ const X = f === body ? [x0, ...xs.filter((x) => x > x0 + 1e-4 && x < x1 - 1e-9), x1] : span(x0, x1, n); b.geo(m, loft(X, k, f, a0, a1, o)); b.geo(m, loft(X, k, f, Math.PI - a1, Math.PI - a0, o)) }
  both(paint, R1, X1, 0.62, 1.0, cab, 8); both(paint, X0, R0, ev ? 0.55 : 0.4, 1.0, cab, 8); both(paint, R0 - 0.24, R0 + 0.02, 0.02, 1.0, cab, 3, 0.014, 6); both('black', -0.5, -0.38, 0.02, 1.0, cab, 1, 0.01, 6)
  yield
  // 燈：電動車前後各一整條，轎車兩顆
  const hl = off ? 'alu' : 'headl', tl = off ? 'red' : 'taill', E = L
  if (ev) { both(hl, 1.86, E, 0.74, 0.84, body, 9, 0.01); both(tl, -E, -1.86, 0.74, 0.84, body, 9, 0.01); both('black', 1.9, E, 0.3, 0.68, body, 9, 0.006) } else { both(hl, 1.9, 2.17, 0.62, 0.95, body, 6, 0.01); both(tl, -2.17, -1.9, 0.6, 0.95, body, 6, 0.01); both('black', 2.17, E, 0.5, 0.95, body, 4, 0.008) }
  both('black', 1.8, E, 0.0, 0.14, body, 9, 0.01); both('black', -E, -1.8, 0.0, 0.14, body, 9, 0.01); both('black', -0.93, 0.95, 0.0, 0.07, body, 4, 0.012)
  for (const e of [-1, 1]) { for (const x of [0.66, -0.4, -1.12]) { const q: number[][] = []; for (let i = 0; i <= 6; i++) { const [y, z] = body(x - (x < -1 ? 0.12 * (i / 6 - 1) : 0), 0.03 + i * 0.13); q.push([x, y, e * (Math.abs(z) + 0.001)]) } b.tube('black', q, 0.005, 6, 4) }
    for (const x of [0.28, -0.8]) b.box(ev ? 'black' : 'alu', x, 0.79, e * (Wd * 0.985 + 0.002), 0.17, 0.026, 0.022, 0.008)
    b.sphere(paint, 0.82, 1.02, e * (Wd + 0.1), 0.1, [0.75, 0.7, 1], 8, 6); for (const x of AX) b.geo('black', new THREE.TorusGeometry(AR + 0.004, 0.02, 5, 16, Math.PI), x, 0.32, e * Wd * 0.978) }
  b.box('white', L + 0.012, 0.47, 0, 0.012, 0.12, 0.34, 0.004); b.box('white', -L - 0.012, 0.56, 0, 0.012, 0.12, 0.34, 0.004) }
