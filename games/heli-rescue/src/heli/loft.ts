import { clamp } from '../core/math'
export type P3 = [number, number, number]
// 站位：z, 中心 y, 半寬, 上高, 下高, 超橢圓指數
const ST: number[][] = [
  [6.42, -0.66, 0.02, 0.02, 0.02, 2], [6.34, -0.655, 0.20, 0.15, 0.16, 2.05], [6.12, -0.635, 0.40, 0.29, 0.31, 2.1], [5.75, -0.60, 0.60, 0.44, 0.45, 2.2], [5.3, -0.545, 0.78, 0.64, 0.58, 2.3], [4.8, -0.47, 0.93, 0.98, 0.70, 2.4],
  [4.25, -0.375, 1.04, 1.32, 0.80, 2.5], [3.7, -0.29, 1.11, 1.53, 0.88, 2.6], [3.0, -0.22, 1.15, 1.61, 0.95, 2.75], [2.0, -0.18, 1.17, 1.61, 0.99, 2.85], [0.0, -0.17, 1.17, 1.60, 1.0, 2.85], [-1.8, -0.16, 1.17, 1.58, 0.99, 2.8], [-2.7, -0.08, 1.12, 1.48, 0.93, 2.6],
  [-3.5, 0.12, 0.93, 1.20, 0.82, 2.4], [-4.3, 0.36, 0.68, 0.86, 0.68, 2.2], [-5.1, 0.55, 0.47, 0.60, 0.53, 2.1], [-6.2, 0.70, 0.345, 0.43, 0.41, 2.05], [-7.6, 0.85, 0.27, 0.34, 0.33, 2], [-8.7, 0.97, 0.21, 0.27, 0.27, 2], [-9.25, 1.03, 0.13, 0.17, 0.17, 2], [-9.35, 1.04, 0.01, 0.02, 0.02, 2],
]
const COWL: number[][] = [[2.95, 1.42, 0.05, 0.05, 0.1, 2], [2.8, 1.42, 0.46, 0.14, 0.2, 2.2], [2.3, 1.42, 0.74, 0.38, 0.3, 2.4], [1.6, 1.42, 0.90, 0.62, 0.35, 2.6], [0.6, 1.42, 0.96, 0.74, 0.35, 2.7], [-0.6, 1.42, 0.96, 0.74, 0.35, 2.7], [-1.7, 1.38, 0.90, 0.68, 0.35, 2.6], [-2.7, 1.28, 0.70, 0.50, 0.35, 2.4], [-3.6, 1.12, 0.40, 0.28, 0.3, 2.2], [-4.2, 1.02, 0.05, 0.04, 0.1, 2]]
function interp(T: number[][], z: number) {
  let i = 0; while (i < T.length - 2 && z < T[i + 1][0]) i++
  const a = T[i], b = T[i + 1], p = T[Math.max(0, i - 1)], q = T[Math.min(T.length - 1, i + 2)], h = b[0] - a[0], t = clamp((z - a[0]) / h), r = [z]
  for (let k = 1; k < 6; k++) { // 單調三次內插，避免鼓包
    const d = (b[k] - a[k]) / h, d0 = p === a ? d : (a[k] - p[k]) / (a[0] - p[0]), d1 = q === b ? d : (q[k] - b[k]) / (q[0] - b[0]); let m0 = d * d0 > 0 ? 2 * d * d0 / (d + d0) : 0, m1 = d * d1 > 0 ? 2 * d * d1 / (d + d1) : 0; if (p === a) m0 = d; if (q === b) m1 = d
    const t2 = t * t, t3 = t2 * t; r.push((2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * m0 + (-2 * t3 + 3 * t2) * b[k] + (t3 - t2) * h * m1)
  }
  return r
}
const ring = (s: number[], v: number): P3 => { const a = v * Math.PI * 2, x = Math.sin(a), y = -Math.cos(a), e = 2 / s[5], f = (q: number) => Math.sign(q) * Math.pow(Math.abs(q), e); return [f(x) * s[2], s[1] + f(y) * (y > 0 ? s[3] : s[4]), s[0]] }
export const Z0 = -9.35, Z1 = 6.42
/** 機身：u 0..1 = 尾..頭；v 0 = 機腹，.25 = 右側，.5 = 機背，.75 = 左側 */
export const bodyP = (u: number, v: number): P3 => ring(interp(ST, Z0 + (Z1 - Z0) * u), v)
/** 該站位的截面中心高度：尾桁往上翹，判斷朝外方向要用它 */
export const bodyCY = (z: number) => interp(ST, clamp(z, Z0, Z1))[1]
export const bodyU = (z: number) => (z - Z0) / (Z1 - Z0)
export const CZ0 = -4.2, CZ1 = 2.95
export const cowlP = (u: number, v: number): P3 => ring(interp(COWL, CZ0 + (CZ1 - CZ0) * u), v)
/** 翼型截面放樣：u 沿展向，v 繞一圈 */
export const foil = (v: number, chord: number, thick: number) => { const a = v * Math.PI * 2, x = (1 - Math.cos(a)) / 2, t = 5 * thick * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4); return [(0.3 - x) * chord, (a < Math.PI ? 1 : -1) * t * chord] }
export const finP = (u: number, v: number): P3 => { const c = 2.05 - 0.95 * u, [f, t] = foil(v, c, 0.13); return [t, 0.85 + 2.65 * u, -8.0 - 1.55 * u + f] }
/** 窗與門：距離函數（負 = 在裡面）。side: +1 右、-1 左 */
const rr = (x: number, y: number, cx: number, cy: number, hx: number, hy: number, r: number) => { const a = Math.abs(x - cx) - hx + r, b = Math.abs(y - cy) - hy + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r }
export function glassD(p: P3, n: P3) {
  let d = 9; const ax = Math.abs(p[0])
  if (p[2] > 3.6 && n[2] > 0.12) { d = Math.min(d, rr(ax, p[1], 0.475, 0.50, 0.42, 0.44, 0.13)); if (n[1] < 0.2) d = Math.min(d, rr(ax, p[1], 0.40, -0.80, 0.20, 0.14, 0.09)) }
  if (Math.abs(n[0]) > 0.35 && ax > 0.55) { d = Math.min(d, rr(p[2], p[1], 3.12, 0.46, 0.56, 0.44, 0.16)); d = Math.min(d, rr(p[2] + p[1] * 0.35, p[1], 4.42, 0.26, 0.30, 0.34, 0.12)); if (p[0] < 0) { d = Math.min(d, rr(p[2], p[1], 1.30, 0.42, 0.42, 0.36, 0.13)); d = Math.min(d, rr(p[2], p[1], 0.10, 0.42, 0.42, 0.36, 0.13)) } d = Math.min(d, rr(p[2], p[1], -1.85, 0.42, 0.34, 0.34, 0.13)) }
  return d
}
export const DOOR = { z: 0.55, y: -0.02, hz: 1.12, hy: 1.02 }
export const doorD = (p: P3) => (p[0] > 0.6 ? rr(p[2], p[1], DOOR.z, DOOR.y, DOOR.hz, DOOR.hy, 0.16) : 9)
