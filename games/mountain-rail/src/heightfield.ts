/** 地形：遠景山體函數 ＋ 沿線殘差修正 ＋ 路基整地。純計算，可在 node 測試。 */
import { A, B, C, DS, D_PRE, SPUR, SPUR_AT, STATIONS, PATHS, Path } from './route.ts'
import { clamp, lerp, ss, noise, fbm, ridged, drain } from './util.ts'
export const FS = 3, CS = 24
export type HF = ReturnType<typeof hfOf>
const lineX = (n: number) => { const t = clamp(n / 4749); return lerp(t < .5 ? lerp(60, 420, t * 2) : lerp(500, 1400, (t - .5) * 2), 1435, ss(3450, 3850, n)) }
function farH(x: number, z: number) {
  const n = -z, up = ss(1450, 4700, n), base = 5 + 34 * ss(1450, 2100, n) + 215 * up
  const top = ss(3750, 4150, n) * (1 - ss(5500, 6600, n)), east = ss(-160, 320, x - lineX(n)), amp = (8 * ss(500, 1500, n) + 60 * ss(1500, 2400, n) + 210 * ss(1900, 4200, n)) * (1 - .82 * top)
  const side = Math.abs(x - lineX(n)), wx = x + 90 * noise(x / 700, z / 700), wz = z + 90 * noise(x / 700 + 9, z / 700 + 4)
  const r = ridged(wx / 1150 + 3.3, wz / 1150 + 1.7, 5)
  let h = base + (r - .5) * amp * 1.5
  h += (r * 1.15 - .12) * 420 * ss(650, 2600, side) * ss(700, 2600, n) * (1 - top * (.18 + .74 * east))         // 兩側高山
  h += (r * 1.2 - .1) * 620 * ss(5300, 7600, n)                                // 北方主脊
  h -= (95 + 120 * east) * ss(40, lerp(620, 430, east), side) * top  // 草原稜線兩側下切，看得到雲海
  { // 雪山：西北角的大山塊，主峰在雪山線的迴彎中間
    const dx = x - 590, dn = n - 4330, m = Math.exp(-(dx * dx / 270400 + dn * dn / 384400) * 1.15) * ss(3300, 3800, n) * (1 - ss(930, 1330, x)), p = Math.exp(-(dx * dx + dn * dn) / 72200)
    h += m * (95 + 190 * r) + p * 150 * (.6 + .8 * r)
  }
  h += fbm(x / 120, z / 120, 3) * (2 + 12 * ss(1300, 2400, n)) + ss(-300, -1500, n) * 30 * (r - .3)
  return Math.max(h, 1.5 + 2.2 * noise(x / 140, z / 140))
}
export const buildHeightfield = (detail = true) => drain(hfGen(detail))
export function* hfGen(detail = true) {
  const bx0 = -264, bz0 = -5016, nx = Math.round((1776 + 264) / FS) + 1, nz = Math.round((264 + 5016) / FS) + 1   // 細格
  const cx0 = bx0 - 192 * 24, cz0 = bz0 - 192 * 22, cnx = Math.round((192 * 58) / CS) + 1, cnz = Math.round((192 * 66) / CS) + 1
  // 殘差樣點
  const sx: number[] = [], sz: number[] = [], sr: number[] = []
  const tracks: [Path, number, number][] = [[A, 0, A.len], [B, 0, B.len], [C, 0, C.len], [SPUR, SPUR_AT, SPUR.len], [DS, D_PRE - 9, DS.len]]
  for (const [p, a, b] of tracks) for (let s = a; s <= b; s += 9) {
    const q = p.inStruct(s); let h = p.y[s] - .55
    if (q?.kind === 'trestle' && !q.depth) continue
    if (q?.kind === 'trestle' || q?.kind === 'girder') h -= q.depth! * Math.pow(Math.sin(Math.PI * clamp((s - q.a) / (q.b - q.a))), .7)
    if (q?.kind === 'tunnel') h += 24 * Math.pow(Math.sin(Math.PI * clamp((s - q.a) / (q.b - q.a))), .5) + 5
    sx.push(p.x[s]); sz.push(p.z[s]); sr.push(h - farH(p.x[s], p.z[s]))
  }
  const M = sx.length
  const natural = (x: number, z: number) => {
    let w = 0, r = 0, dm = 1e12
    for (let i = 0; i < M; i++) { const dx = x - sx[i], dz = z - sz[i], d = dx * dx + dz * dz; if (d < dm) dm = d; const q = d + 220, k = 1 / (q * q); w += k; r += k * sr[i] }
    return farH(x, z) + (r / w) * (1 - ss(260, 1500, Math.sqrt(dm)))
  }
  const c = new Float32Array(cnx * cnz)
  for (let j = 0; j < cnz; j++) for (let i = 0; i < cnx; i++) {
    if (!(i & 127)) yield; const x = cx0 + i * CS, z = cz0 + j * CS
    const near = x > bx0 - 1500 && x < bx0 + 3540 && z > bz0 - 1500 && z < 1764
    c[j * cnx + i] = near ? natural(x, z) : farH(x, z)
  }
  const cH = (x: number, z: number) => { const u = clamp((x - cx0) / CS, 0, cnx - 1.001), v = clamp((z - cz0) / CS, 0, cnz - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * cnx + i; return lerp(lerp(c[o], c[o + 1], a), lerp(c[o + cnx], c[o + cnx + 1], a), b) }
  // 細格：離軌道近的地方才算細節
  const f = new Float32Array(nx * nz), dist = new Float32Array(nx * nz).fill(999), wsum = new Float32Array(nx * nz), hsum = new Float32Array(nx * nz), half = new Float32Array(nx * nz)
  const stamp = (x: number, z: number, y: number, hw: number, R: number) => {
    const i0 = Math.max(0, Math.ceil((x - R - bx0) / FS)), i1 = Math.min(nx - 1, Math.floor((x + R - bx0) / FS)), j0 = Math.max(0, Math.ceil((z - R - bz0) / FS)), j1 = Math.min(nz - 1, Math.floor((z + R - bz0) / FS))
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const dx = bx0 + i * FS - x, dz = bz0 + j * FS - z, d = Math.sqrt(dx * dx + dz * dz); if (d > R) continue
      const o = j * nx + i; if (d < dist[o]) dist[o] = d
      if (hw > 0) { const e = Math.max(d - hw, 0), w = 1 / (.4 + e * e * e); wsum[o] += w; hsum[o] += w * y; const g = d - hw; if (half[o] === 0 || g < half[o]) half[o] = g || 1e-3 }
    }
  }
  half.fill(0)
  for (const [p, a, b] of tracks) for (let s = a; s <= b; s++) {
    const q = p.inStruct(s), on = !q || (q.kind === 'girder' && (s < q.a + 4 || s > q.b - 4)); let hw = 4.3
    for (const t of STATIONS) if (PATHS[t.path] === p && s > t.a - 40 && s < t.b + 40) hw = lerp(p === DS ? 21 : 13, 4.3, ss(0, 40, Math.max(t.a - s, s - t.b)))
    stamp(p.x[s], p.z[s], p.y[s] - .62, on ? hw : 0, 58); if (!(s & 31)) yield
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    if (!i && !(j & 3)) yield; const o = j * nx + i, x = bx0 + i * FS, z = bz0 + j * FS, d = dist[o]; let h = cH(x, z)
    if (detail) { const n = -z, e = Math.min(i, j, nx - 1 - i, nz - 1 - j); if (e > 4) { const rough = (.25 + 1.5 * ss(1450, 2300, n)) * ss(5, 40, e); h += (noise(x / 23, z / 23) + .55 * noise(x / 10.5, z / 10.5)) * rough } }
    if (wsum[o] > 0) { const y = hsum[o] / wsum[o], g = half[o]; h = lerp(y, h, ss(0, 7 + clamp(Math.abs(h - y) * .55, 0, 9), g)) }
    f[o] = h; if (d > 900) dist[o] = 999
  }
  // 粗格與細格一致
  for (let j = 0; j < cnz; j++) for (let i = 0; i < cnx; i++) { const u = (cx0 + i * CS - bx0) / FS, v = (cz0 + j * CS - bz0) / FS; if (u >= 0 && v >= 0 && u < nx && v < nz) c[j * cnx + i] = f[v * nx + u] }
  return hfOf({ f, c, dist, nx, nz, bx0, bz0, cnx, cnz, cx0, cz0 })
}
export type HFData = { f: Float32Array, c: Float32Array, dist: Float32Array, nx: number, nz: number, bx0: number, bz0: number, cnx: number, cnz: number, cx0: number, cz0: number }
/** 只有數字的高度圖 → 可以取樣的高度圖 */
export function hfOf(d: HFData) {
  const { f, c, dist, nx, nz, bx0, bz0, cnx, cnz, cx0, cz0 } = d
  const cH = (x: number, z: number) => { const u = clamp((x - cx0) / CS, 0, cnx - 1.001), v = clamp((z - cz0) / CS, 0, cnz - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * cnx + i; return lerp(lerp(c[o], c[o + 1], a), lerp(c[o + cnx], c[o + cnx + 1], a), b) }
  const inF = (x: number, z: number) => x >= bx0 && z >= bz0 && x < bx0 + (nx - 1) * FS && z < bz0 + (nz - 1) * FS
  const height = (x: number, z: number) => {
    if (!inF(x, z)) return cH(x, z)
    const u = (x - bx0) / FS, v = (z - bz0) / FS, i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * nx + i
    return lerp(lerp(f[o], f[o + 1], a), lerp(f[o + nx], f[o + nx + 1], a), b)
  }
  const trackDist = (x: number, z: number) => { if (!inF(x, z)) return 999; return dist[Math.round((z - bz0) / FS) * nx + Math.round((x - bx0) / FS)] }
  const slope = (x: number, z: number, e = 2) => Math.hypot(height(x + e, z) - height(x - e, z), height(x, z + e) - height(x, z - e)) / (2 * e)
  return { ...d, height, trackDist, slope, inF }
}
