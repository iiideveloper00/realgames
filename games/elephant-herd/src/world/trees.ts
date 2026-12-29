import { LM, HALF, ground, riverZ, wadiX, noise2, type P2 } from './land'
import { rng, clamp } from '../core/g'
/** 樹、灌木、石頭、白蟻丘的位置：規則（不要撞進去）和畫面共用。r＝擋路的半徑（灌木 0，可以穿過去） */
export type Flora = { k: 'tree' | 'bush' | 'rock' | 'mound'; v: number; x: number; y: number; z: number; yaw: number; S: number; r: number }
export const FLORA: Flora[] = []
/** 平原上的大樹（第六關的終點） */ export const BIG: P2 = [LM.tree[0] - 9, LM.tree[1] - 5]
/** 主要路線：中心線 8 公尺內不放會擋路的東西 */
const ROUTE: P2[] = [LM.birth, LM.mom, LM.twig, LM.grass0, LM.mudbath, LM.pond, [-30, 80], LM.ring, [40, 82], LM.knoll, [100, 84], LM.lost, [122, 60], [124, 44], LM.dig, [100, -50], LM.fordN, LM.fordS, [54, -116], [9, -146], LM.snag, [-40, -166], LM.tree]
const distRoute = (x: number, z: number) => { let m = 1e9; for (let i = 0; i + 1 < ROUTE.length; i++) { const [ax, az] = ROUTE[i], [bx, bz] = ROUTE[i + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)) } return m }
const wet = (x: number, z: number) => Math.hypot(x - LM.pond[0], z - LM.pond[1]) < 25 || Math.abs(z - riverZ(x)) < 21 || (z > -100 && z < 66 && Math.abs(x - wadiX(z)) < 15)
export function buildFlora() {
  FLORA.length = 0; const r = rng(77), add = (k: Flora['k'], x: number, z: number, S: number, rad: number, v = (r() * 3) | 0) => FLORA.push({ k, v, x, y: ground(x, z), z, yaw: r() * 6.283, S, r: rad })
  add('tree', BIG[0], BIG[1], 1.55, 0.75, 0)
  // 出生的樹林：四周圍一圈，中間空出來
  for (const [dx, dz, s] of [[-9, 7, 1.05], [3, 13, 0.9], [-14, -6, 1.15], [13, 9, 0.95], [-4, -15, 0.8]]) add('tree', LM.birth[0] + dx, LM.birth[1] + dz, s, 0.45 * s)
  for (const [x, z, s] of [[LM.pond[0] - 23, LM.pond[1] - 18, 1.2], [LM.pond[0] + 27, LM.pond[1] + 6, 1.0], [LM.ring[0] - 22, LM.ring[1] + 13, 1.1], [LM.ring[0] + 25, LM.ring[1] - 14, 0.9], [LM.knoll[0] + 9, LM.knoll[1] - 11, 1.0], [LM.lost[0] + 14, LM.lost[1] + 12, 1.2], [LM.dig[0] + 21, LM.dig[1] + 9, 1.1], [LM.dig[0] - 20, LM.dig[1] - 13, 0.95], [LM.fordN[0] + 23, LM.fordN[1] + 9, 1.15], [LM.fordS[0] - 21, LM.fordS[1] - 9, 1.05]]) add('tree', x, z, s, 0.45 * s)
  const put = (k: Flora['k'], n: number, gap: number, far: number, sz: () => number, rad: number, lim: number) => { for (let i = 0, t = 0; i < n && t < n * 30; t++) { const x = (r() * 2 - 1) * lim, z = (r() * 2 - 1) * lim; if (wet(x, z) || distRoute(x, z) < far || (k === 'tree' && noise2(x * 0.02 + 3, z * 0.02) < -0.12 + r() * 0.2)) continue; let ok = true; for (const f of FLORA) if (Math.hypot(f.x - x, f.z - z) < (f.k === 'tree' && k === 'tree' ? gap : gap * 0.4)) { ok = false; break } if (!ok) continue; const s = sz(); add(k, x, z, s, rad * s); i++ } }
  put('tree', 74, 17, 13, () => 0.7 + r() * 0.6, 0.45, HALF - 8); put('bush', 130, 6, 5, () => 0.6 + r() * 0.8, 0, HALF - 20); put('rock', 46, 7, 7, () => 0.35 + r() * r() * 1.3, 0.7, HALF - 30); put('mound', 16, 20, 9, () => 0.8 + r() * 0.8, 0.8, HALF - 30)
  return FLORA
}
/** 推出樹幹、石頭之外（rad＝自己的半徑） */
export function pushOut(p: { x: number; z: number }, rad: number) { for (const f of FLORA) if (f.r > 0) { const dx = p.x - f.x, dz = p.z - f.z, m = f.r + rad, d = dx * dx + dz * dz; if (d < m * m && d > 1e-6) { const q = m / Math.sqrt(d); p.x = f.x + dx * q; p.z = f.z + dz * q } } }
