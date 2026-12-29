// 地形與障礙：純函式，邏輯和畫面共用同一份。
import type { PlaceId } from './contract'
const fr = (x: number) => x - Math.floor(x)
export const hash = (x: number, y: number) => { const p = fr(x * 0.1031), q = fr(y * 0.1031), d = p * (q + 33.33) + q * (p + 33.33) + p * (p + 33.33); return fr((p + q + 2 * d) * (p + d) * 7.13) }
export function noise(x: number, y: number) { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1 }
export const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let k = 0; k < n; k++) { s += noise(x, y) * a; const t = x * 1.6 + y * 1.2; y = y * 1.6 - x * 1.2; x = t; a *= 0.5 } return s }
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const mix = (a: number, b: number, k: number) => a + (b - a) * k

/** 隊伍走的路：中心線的 x */
export const trailX = (z: number) => 11 * Math.sin(z * 0.021) + 4 * Math.sin(z * 0.047 + 1.3)
/** 坡：起點高 30，大下坡 z 48–150，小平台，冰縫 z=172，第二段緩坡到山谷 */
const slope = (z: number) => mix(30, 9, sm(44, 156, z)) - 9 * sm(186, 250, z)
/** 冰縫：沿 x 橫過去的一道，中心 z 隨 x 彎 */
export const crackZ = (x: number) => 172 + 1.6 * Math.sin(x * 0.17) + 0.7 * Math.sin(x * 0.53 + 2), CRACK_W = 1.5
/** 長度（公尺） */
export const MARCH_END = 300
export const SEA_Y = 0, ICE_TOP = 1.1
/** 海冰邊緣：z 大於它是冰，小於它是海 */
export const edgeZ = (x: number) => 1.6 * Math.sin(x * 0.11) + 1.1 * Math.sin(x * 0.31 + 1) + 0.35 * Math.sin(x * 0.83 + 2) + 0.16 * Math.sin(x * 2.1)
/** 冰洞（都在冰上，z>0） */
export const HOLES = [{ x: 0, z: 34, r: 2.3 }, { x: -26, z: 48, r: 1.8 }, { x: 24, z: 58, r: 1.8 }] as const
/** 冰底（冰的下緣） */
export const iceUnder = (x: number, z: number) => -1.6 - 0.9 * (noise(x * 0.09, z * 0.09) + 1) - 0.5 * noise(x * 0.31, z * 0.31)
export const seaFloor = (x: number, z: number) => -34 - 5 * noise(x * 0.03, z * 0.03)

/** 風刻的雪紋（sastrugi）：順著風拉長的小起伏，風從 +x 偏 z 吹來 */
const sastrugi = (x: number, z: number) => { const a = x * 0.92 + z * 0.39, b = -x * 0.39 + z * 0.92; return 0.1 * fbm(a * 0.13, b * 0.55, 3) + 0.05 * noise(a * 0.5, b * 1.7) }

/** 站的地方有多高。edge 的海面上回傳 SEA_Y */
export function ground(place: PlaceId, x: number, z: number): number {
  if (place === 'march') {
    const d = Math.abs(x - trailX(z)), bank = Math.max(0, d - 9), open = sm(262, 300, z)
    let h = slope(z) + sastrugi(x, z) + 0.5 * fbm(x * 0.03 + 5, z * 0.03, 3) + (bank * bank * 0.02 / (1 + bank * 0.05)) * (1 - open * 0.85) * (0.8 + 0.5 * noise(x * 0.04, z * 0.05))
    const c = Math.abs(z - crackZ(x)); if (c < CRACK_W) h -= 5 * (1 - sm(CRACK_W * 0.45, CRACK_W * 0.6, c)); return h
  }
  if (place === 'colony') { const r = Math.hypot(x, z); return sastrugi(x, z) * mix(0.35, 1, sm(12, 40, r)) + 0.35 * fbm(x * 0.03, z * 0.03 + 9, 3) + 5 * sm(70, 150, r) * (0.7 + 0.6 * noise(x * 0.02, z * 0.02)) }
  if (z < edgeZ(x)) return SEA_Y
  let k = 1; for (const h of HOLES) k = Math.min(k, sm(h.r * 0.98, h.r * 1.1, Math.hypot(x - h.x, z - h.z))); if (k <= 0.02) return SEA_Y
  return SEA_Y + (ICE_TOP - 0.25 * (1 - sm(0, 6, z - edgeZ(x))) + sastrugi(x, z) * 0.8 + 0.3 * fbm(x * 0.03 + 2, z * 0.03, 3)) * k
}
/** 水裡能不能到（只有 edge）：回傳可以活動的最高 y（在冰底下是冰底、在洞與外海是海面） */
export function ceiling(x: number, z: number): number { if (z < edgeZ(x) - 0.3) return SEA_Y; for (const h of HOLES) if (Math.hypot(x - h.x, z - h.z) < h.r - 0.25) return SEA_Y; return iceUnder(x, z) }

/** 冰山：圓形障礙，r 是碰撞半徑，h 是高度。kind 0 尖峰 1 平頂 2 小冰塊 */
export interface Berg { x: number; z: number; r: number; h: number; seed: number; kind: 0 | 1 | 2 }
function bergs(place: PlaceId): Berg[] {
  const L: Berg[] = [], add = (x: number, z: number, r: number, h: number, kind: 0 | 1 | 2) => L.push({ x, z, r, h: kind === 0 ? Math.min(h, r * 1.25) : kind === 1 ? Math.min(h, r * 1.1) : h, kind, seed: hash(x + 7.7, z - 3.1) })
  if (place === 'march') {
    for (let i = 0; i < 26; i++) { const z = 6 + i * 11.5 + 5 * hash(i, 1), s = i % 2 ? 1 : -1, off = 17 + 16 * hash(i, 2); add(trailX(z) + s * off, z, 2 + 4.5 * hash(i, 3), 2.5 + 10 * hash(i, 4) ** 1.5, hash(i, 5) > 0.6 ? 1 : 0) }
    for (let i = 0; i < 22; i++) { const z = 14 + i * 12.5 + 6 * hash(i, 6), s = hash(i, 7) > 0.5 ? 1 : -1; add(trailX(z) + s * (7 + 5 * hash(i, 8)), z, 0.35 + 0.5 * hash(i, 9), 0.4 + 0.8 * hash(i, 10), 2) }
  } else if (place === 'colony') {
    for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283 + 0.3 * hash(i, 1), r = 66 + 40 * hash(i, 2); if (a > 1.2 && a < 1.9) continue; add(Math.cos(a) * r, Math.sin(a) * r, 7 + 8 * hash(i, 3), 9 + 17 * hash(i, 4), hash(i, 5) > 0.5 ? 1 : 0) }
    for (let i = 0; i < 16; i++) { const a = 6.283 * hash(i, 6), r = 30 + 30 * hash(i, 7); add(Math.cos(a) * r, Math.sin(a) * r, 0.4 + 0.9 * hash(i, 8), 0.5 + 1.3 * hash(i, 9), 2) }
  } else {
    for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1; add(s * (42 + 55 * hash(i, 1)), 12 + 95 * hash(i, 2), 6 + 8 * hash(i, 3), 8 + 14 * hash(i, 4), hash(i, 5) > 0.5 ? 1 : 0) }
    for (let i = 0; i < 7; i++) add(-120 + 240 * hash(i, 6), -50 - 110 * hash(i, 7), 8 + 14 * hash(i, 8), 9 + 18 * hash(i, 9), hash(i, 3) > 0.4 ? 1 : 0)
    for (let i = 0; i < 12; i++) add(-34 + 68 * hash(i, 10), 9 + 60 * hash(i, 11), 0.35 + 0.6 * hash(i, 12), 0.4 + 0.8 * hash(i, 13), 2)
    return L.filter((b) => b.kind !== 2 || (HOLES.every((h) => Math.hypot(b.x - h.x, b.z - h.z) > h.r + 3) && Math.abs(b.x) > 5))
  }
  return L
}
const memo: Partial<Record<PlaceId, Berg[]>> = {}
export const BERGS = (p: PlaceId) => (memo[p] ??= bergs(p))
