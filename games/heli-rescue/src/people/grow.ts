import { clamp, fbm3, noise3 } from '../core/num'
type C3 = [number, number, number]
export type Outfit = 'swimmer' | 'oilskin' | 'crew' | 'captain' | 'dummy'
// 骨架（公尺，面向 +Z，手臂微張）
export const J: Record<string, C3> = { pelvis: [0, 0.96, 0], spine: [0, 1.10, 0], chest: [0, 1.27, 0], head: [0, 1.52, 0.005], uaR: [0.185, 1.425, 0], faR: [0.285, 1.165, 0], haR: [0.365, 0.915, 0.03], uaL: [-0.185, 1.425, 0], faL: [-0.285, 1.165, 0], haL: [-0.365, 0.915, 0.03], thR: [0.10, 0.92, 0], shR: [0.125, 0.50, 0.012], ftR: [0.135, 0.09, -0.015], thL: [-0.10, 0.92, 0], shL: [-0.125, 0.50, 0.012], ftL: [-0.135, 0.09, -0.015] }
export const PAR: Record<string, string | null> = { pelvis: null, spine: 'pelvis', chest: 'spine', head: 'chest', uaR: 'chest', faR: 'uaR', haR: 'faR', uaL: 'chest', faL: 'uaL', haL: 'faL', thR: 'pelvis', shR: 'thR', ftR: 'shR', thL: 'pelvis', shL: 'thL', ftL: 'shL' }
export const NAMES = Object.keys(J)
interface Prim { a: C3; b: C3; ra: number; rb: number; bone: string; mat: number; k: number }
const PAL: Record<Outfit, C3[]> = { // 0 衣 1 膚 2 手套靴 3 背心 4 帽 5 反光 6 髮
  swimmer: [[0.60, 0.10, 0.02], [0.46, 0.28, 0.20], [0.03, 0.03, 0.033], [0.75, 0.52, 0.03], [0.78, 0.55, 0.04], [0.75, 0.77, 0.78], [0.02, 0.02, 0.02]],
  oilskin: [[0.72, 0.42, 0.03], [0.45, 0.27, 0.19], [0.05, 0.06, 0.05], [0.62, 0.09, 0.02], [0.72, 0.42, 0.03], [0.70, 0.72, 0.72], [0.02, 0.018, 0.016]],
  crew: [[0.045, 0.07, 0.13], [0.42, 0.26, 0.19], [0.05, 0.045, 0.04], [0.70, 0.13, 0.02], [0.75, 0.76, 0.74], [0.75, 0.77, 0.78], [0.02, 0.018, 0.016]],
  captain: [[0.62, 0.62, 0.60], [0.44, 0.28, 0.21], [0.025, 0.025, 0.028], [0.70, 0.13, 0.02], [0.05, 0.05, 0.06], [0.75, 0.77, 0.78], [0.16, 0.16, 0.16]],
  dummy: [[0.62, 0.13, 0.03], [0.55, 0.50, 0.42], [0.10, 0.10, 0.10], [0.55, 0.45, 0.05], [0.55, 0.50, 0.42], [0.7, 0.7, 0.7], [0.55, 0.50, 0.42]],
}
function prims(o: Outfit): Prim[] {
  const P: Prim[] = [], add = (bone: string, mat: number, a: C3, ra: number, b: C3 = a, rb = ra, k = 0.035) => P.push({ a, b, ra, rb, bone, mat, k }), vest = o !== 'dummy'
  add('pelvis', 0, [-0.065, 0.955, 0], 0.118, [0.065, 0.955, 0], 0.118, 0.06); add('spine', 0, [0, 1.02, 0], 0.135, [0, 1.17, 0], 0.142, 0.06); add('chest', 0, [-0.075, 1.31, 0], 0.128, [0.075, 1.31, 0], 0.128, 0.06); add('chest', 0, [-0.13, 1.42, -0.005], 0.07, [0.13, 1.42, -0.005], 0.07, 0.05)
  add('head', 1, [0, 1.47, 0], 0.058, [0, 1.56, 0.01], 0.056); add('head', 1, [0, 1.655, 0.012], 0.093, [0, 1.60, 0.030], 0.070, 0.03); add('head', 1, [0, 1.622, 0.105], 0.014, [0, 1.655, 0.098], 0.009, 0.02)
  if (o === 'swimmer' || o === 'crew') { add('head', 4, [0, 1.695, -0.012], 0.115, [0, 1.71, 0.02], 0.108, 0.012); add('head', 4, [0, 1.66, -0.05], 0.092) } else if (o === 'oilskin') { add('head', 4, [0, 1.68, -0.022], 0.115, [0, 1.60, -0.045], 0.10, 0.02) } else if (o === 'captain') { add('head', 4, [0, 1.735, 0], 0.105, [0, 1.75, 0.01], 0.105, 0.01); add('head', 6, [0, 1.665, -0.025], 0.093) } else add('head', 6, [0, 1.68, -0.018], 0.096)
  if (vest) { for (const s of [-1, 1]) add('chest', 3, [s * 0.082, 1.385, 0.085], 0.066, [s * 0.088, 1.15, 0.098], 0.070, 0.02); add('chest', 3, [0, 1.40, -0.075], 0.075, [0, 1.20, -0.085], 0.075, 0.02); add('chest', 3, [-0.075, 1.475, -0.03], 0.048, [0.075, 1.475, -0.03], 0.048, 0.02) }
  for (const s of [1, -1]) {
    const n = s > 0 ? 'R' : 'L', q = (k: string): C3 => J[k + n]; add('ua' + n, 0, q('ua'), 0.070, q('fa'), 0.055); add('fa' + n, 0, q('fa'), 0.056, q('ha'), 0.043)
    const h = q('ha'); add('ha' + n, o === 'oilskin' || o === 'captain' ? 1 : 2, h, 0.036, [h[0] + s * 0.022, h[1] - 0.085, h[2] + 0.012], 0.036, 0.02); add('ha' + n, o === 'oilskin' || o === 'captain' ? 1 : 2, [h[0] - s * 0.005, h[1] - 0.03, h[2] + 0.03], 0.016, [h[0] - s * 0.002, h[1] - 0.075, h[2] + 0.052], 0.014, 0.015)
    add('th' + n, 0, q('th'), 0.098, q('sh'), 0.067, 0.045); add('sh' + n, 0, q('sh'), 0.068, [q('ft')[0], 0.20, q('ft')[2]], 0.056); add('ft' + n, 2, [q('ft')[0], 0.24, q('ft')[2]], 0.060, [q('ft')[0], 0.075, q('ft')[2]], 0.052, 0.02); add('ft' + n, 2, [q('ft')[0], 0.050, -0.045], 0.046, [q('ft')[0] + s * 0.018, 0.042, 0.155], 0.040, 0.03)
  }
  return P
}
/** 一種衣服的人體：先算距離場再取表面，附骨頭權重 */
export interface Body { pos: Float32Array; nor: Float32Array; col: Float32Array; uv: Float32Array; mi: Float32Array; mw: Float32Array; idx: Uint32Array }
export function* grow(o: Outfit): Generator<undefined, Body> {
  const P = prims(o), pal = PAL[o], h = 0.027, nx = 36, ny = 70, nz = 19, ox = -0.486, oy = -0.03, oz = -0.215, sx = nx + 1, sy = ny + 1, F = new Float32Array(sx * sy * (nz + 1)), at = (i: number, j: number, k: number) => (k * sy + j) * sx + i
  const cone = (p: Prim, x: number, y: number, z: number) => { const dx = p.b[0] - p.a[0], dy = p.b[1] - p.a[1], dz = p.b[2] - p.a[2], l = dx * dx + dy * dy + dz * dz, t = l < 1e-9 ? 0 : clamp(((x - p.a[0]) * dx + (y - p.a[1]) * dy + (z - p.a[2]) * dz) / l); return Math.hypot(x - p.a[0] - dx * t, y - p.a[1] - dy * t, z - p.a[2] - dz * t) - p.ra - (p.rb - p.ra) * t }
  const sdf = (x: number, y: number, z: number) => { let d = 9; for (const p of P) { const e = cone(p, x, y, z); if (d > 8) { d = e; continue } const m = clamp(0.5 + 0.5 * (d - e) / p.k); d = d + (e - d) * m - p.k * m * (1 - m) } if (y < 1.5) d += (noise3(x * 11, y * 17, z * 11) * 0.5 + noise3(x * 5, y * 26, z * 5) * 0.5) * 0.0085; return d }
  for (let k = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) { if (!(j % 12)) yield; for (let i = 0; i <= nx; i++) F[at(i, j, k)] = sdf(ox + i * h, oy + j * h, oz + k * h) }
  // surface nets
  const id = new Int32Array(nx * ny * nz).fill(-1), cid = (i: number, j: number, k: number) => (k * ny + j) * nx + i, pos: number[] = [], nor: number[] = [], col: number[] = [], uv: number[] = [], mi: number[] = [], mw: number[] = [], idx: number[] = []
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (!i && !(j % 12)) yield; let mask = 0; const v: number[] = []; for (let q = 0; q < 8; q++) { const f = F[at(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]; v.push(f); if (f < 0) mask |= 1 << q } if (mask === 0 || mask === 255) continue
    let x = 0, y = 0, z = 0, n = 0; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) { if (a & b) continue; const c2 = a | b; if (v[a] < 0 === v[c2] < 0) continue; const t = v[a] / (v[a] - v[c2]); x += (a & 1) + (b === 1 ? t : 0); y += ((a >> 1) & 1) + (b === 2 ? t : 0); z += (a >> 2) + (b === 4 ? t : 0); n++ }
    const X = ox + (i + x / n) * h, Y = oy + (j + y / n) * h, Z = oz + (k + z / n) * h, e = 0.006, gx = sdf(X + e, Y, Z) - sdf(X - e, Y, Z), gy = sdf(X, Y + e, Z) - sdf(X, Y - e, Z), gz = sdf(X, Y, Z + e) - sdf(X, Y, Z - e), l = Math.hypot(gx, gy, gz) || 1
    id[cid(i, j, k)] = pos.length / 3; pos.push(X, Y, Z); nor.push(gx / l, gy / l, gz / l); uv.push(X * 3 + Z, Y * 3)
    let b0 = 9, m0 = 0; const bd: Record<string, number> = {}; for (const p of P) { const d = cone(p, X, Y, Z); if (d < b0) { b0 = d; m0 = p.mat } const s = Math.max(d + 0.03, 0.004); if (bd[p.bone] === undefined || s < bd[p.bone]) bd[p.bone] = s }
    let cc = pal[m0]; if (o !== 'dummy' && m0 === 3 && Math.abs(Y - 1.30) < 0.018) cc = pal[5]; if ((o === 'swimmer' || o === 'oilskin') && m0 === 0 && ((Y > 0.34 && Y < 0.385) || (Math.abs(X) > 0.24 && Math.abs(Y - 1.06) < 0.02))) cc = pal[5]; if (m0 === 1 && Y > 1.63 && Y < 1.655 && Math.abs(Math.abs(X) - 0.034) < 0.016 && Z > 0.05) cc = [0.03, 0.02, 0.02]
    const w = 0.86 + 0.28 * (fbm3(X * 9, Y * 9, Z * 9, 3) + 0.25); col.push(cc[0] * w, cc[1] * w, cc[2] * w, 1)
    const S = Object.entries(bd).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([b, d]) => [NAMES.indexOf(b), 1 / d ** 3]); const r0 = NAMES[S[0][0]], ok = S.filter(([b], q) => q === 0 || PAR[NAMES[b]] === r0 || PAR[r0] === NAMES[b]), sum = ok.reduce((a, b) => a + b[1], 0); for (let q = 0; q < 4; q++) { mi.push(ok[q]?.[0] ?? 0); mw.push(ok[q] ? ok[q][1] / sum : 0) }
  }
  const quad = (a: number, b: number, c2: number, d: number) => { if (a < 0 || b < 0 || c2 < 0 || d < 0) return; for (const [p, q, r] of [[a, b, c2], [a, c2, d]]) { const A = [pos[p * 3] - pos[q * 3], pos[p * 3 + 1] - pos[q * 3 + 1], pos[p * 3 + 2] - pos[q * 3 + 2]], B = [pos[r * 3] - pos[q * 3], pos[r * 3 + 1] - pos[q * 3 + 1], pos[r * 3 + 2] - pos[q * 3 + 2]], s = (A[1] * B[2] - A[2] * B[1]) * nor[p * 3] + (A[2] * B[0] - A[0] * B[2]) * nor[p * 3 + 1] + (A[0] * B[1] - A[1] * B[0]) * nor[p * 3 + 2]; if (s >= 0) idx.push(p, q, r); else idx.push(p, r, q) } }
  for (let k = 1; k < nz; k++) for (let j = 1; j < ny; j++) for (let i = 1; i < nx; i++) { const f = F[at(i, j, k)] < 0; if (f !== F[at(i + 1, j, k)] < 0) quad(id[cid(i, j - 1, k - 1)], id[cid(i, j, k - 1)], id[cid(i, j, k)], id[cid(i, j - 1, k)]); if (f !== F[at(i, j + 1, k)] < 0) quad(id[cid(i - 1, j, k - 1)], id[cid(i, j, k - 1)], id[cid(i, j, k)], id[cid(i - 1, j, k)]); if (f !== F[at(i, j, k + 1)] < 0) quad(id[cid(i - 1, j - 1, k)], id[cid(i, j - 1, k)], id[cid(i, j, k)], id[cid(i - 1, j, k)]) }
  const F32 = (a: number[]) => new Float32Array(a); return { pos: F32(pos), nor: F32(nor), col: F32(col), uv: F32(uv), mi: F32(mi), mw: F32(mw), idx: new Uint32Array(idx) }
}
