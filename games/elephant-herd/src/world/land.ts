import { clamp, lerp, smooth, rng } from '../core/g'
/** 大地：高度、草高、裸露程度、水。畫面（貼圖）和規則（腳踩、走不走得過）共用同一份格子，所以腳一定踩在看得到的地面上。
 *  世界 512×512 公尺，中心 0,0；一格 1 公尺。 */
export const N = 513, HALF = 256
export const LM = {
  /** 1 出生的樹林 */ birth: [-150, 128], mom: [-141, 118], twig: [-133, 107],
  /** 2 高草與水塘 */ grass0: [-122, 96], pond: [-62, 58], mudbath: [-76, 72],
  /** 3 圍圈的空地 */ ring: [8, 96],
  /** 4 聽呼喚的小丘、失散的家人、乾河床 */ knoll: [74, 62], lost: [124, 84], dig: [126, 22],
  /** 5 渡口（河水由東往西流） */ fordN: [58, -86], fordS: [54, -103],
  /** 6 枯樹擋路、大平原上的大樹 */ snag: [-14, -156], tree: [-66, -172],
} as const
export type P2 = readonly [number, number]
/** 水面高度（公尺）：水塘與大河。乾河床的井水位由遊戲決定 */
export const WATER = { pond: -1.15, river: -2.35 }
export const riverZ = (x: number) => -104 + Math.sin(x * 0.018 + 0.4) * 11 + Math.sin(x * 0.041) * 4
/** 乾河床中心線：從東北彎進大河 */
export const wadiX = (z: number) => 116 + Math.sin(z * 0.03 + 0.4) * 9 + Math.sin(z * 0.071) * 3
// ---- 雜訊
const Pm = (() => { const r = rng(5315), p = new Uint8Array(512); for (let i = 0; i < 256; i++) p[i] = i; for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0;[p[i], p[j]] = [p[j], p[i]] } for (let i = 0; i < 256; i++) p[i + 256] = p[i]; return p })()
const GX = [1, 1, -1, -1, 1.4, -1.4, 0, 0], GY = [1, -1, 1, -1, 0, 0, 1.4, -1.4]
export function noise2(x: number, y: number) { const X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, a = X & 255, b = Y & 255, u = f * f * f * (f * (f * 6 - 15) + 10), v = g * g * g * (g * (g * 6 - 15) + 10), i = Pm[Pm[a] + b] & 7, j = Pm[Pm[a + 1] + b] & 7, k = Pm[Pm[a] + b + 1] & 7, l = Pm[Pm[a + 1] + b + 1] & 7, p = GX[i] * f + GY[i] * g, q = GX[j] * (f - 1) + GY[j] * g, r = GX[k] * f + GY[k] * (g - 1), s = GX[l] * (f - 1) + GY[l] * (g - 1), m = p + (q - p) * u; return m + (r + (s - r) * u - m) * v }
export const fbm = (x: number, y: number, o = 4) => { let a = 1, s = 0, t = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y); t += a; a *= 0.5; x = x * 2.03 + 11.3; y = y * 2.03 + 7.7 } return s / t }
const near = (x: number, z: number, c: P2, r0: number, r1: number) => 1 - smooth(r0, r1, Math.hypot(x - c[0], z - c[1]))
function shape(x: number, z: number) {
  let h = fbm(x * 0.0075, z * 0.0075, 3) * 7 + fbm(x * 0.035 + 9, z * 0.035, 3) * 0.9 + noise2(x * 0.16, z * 0.16) * 0.12 + 1.2
  h += near(x, z, LM.knoll, 4, 34) * 5.5                                        // 聽呼喚的小丘
  for (const c of [LM.birth, LM.ring, LM.lost, LM.tree] as P2[]) h = lerp(h, 1.2 + (h - 1.2) * 0.25, near(x, z, c, 14, 44))
  { const d = Math.hypot((x - LM.pond[0]) * 0.86, z - LM.pond[1]) + noise2(x * 0.11, z * 0.11) * 2.2; h = lerp(h, 0.1, 1 - smooth(18, 42, d)); h -= (1 - smooth(4, 19, d)) * 2.6 }
  { const d = Math.abs(z - riverZ(x)) + noise2(x * 0.09, z * 0.09 + 5) * 1.6; h = lerp(h, 0.4, 1 - smooth(20, 46, d)); const f = near(x, z, [55, -104], 10, 26); h -= (1 - smooth(7 - f * 2, 19 + f * 5, d)) * lerp(4.6, 3.7, f) }
  /* 渡口南岸：窄窄的泥灘，再來是要互相推才上得去的陡坡 */
  { const w = (1 - smooth(13, 24, Math.abs(x - 52))) * smooth(97, 102, -z) * (1 - smooth(111, 118, -z)); h = lerp(h, -1.95 + 2.3 * smooth(105, 109.4, -z) + noise2(x * 0.5, z * 0.5) * 0.1, w) }
  if (z > -112 && z < 70) { const d = Math.abs(x - wadiX(z)) + noise2(x * 0.12, z * 0.12 + 8) * 1.4, e = smooth(70, 40, z); h = lerp(h, 0.9, (1 - smooth(16, 40, d)) * e); h -= (1 - smooth(6, 14, d)) * 2.0 * e }
  h += smooth(190, 256, Math.max(Math.abs(x), Math.abs(z))) * (10 + fbm(x * 0.02, z * 0.02, 2) * 9)      // 邊緣緩緩升高，看不到世界盡頭
  return h
}
/** 高度格 */ export const H = new Float32Array(N * N)
/** 每格四個 0–255：法線 x、法線 z、裸露（0–150 踩禿的土、150–255 龜裂的泥）、草高（255＝1.8 公尺） */ export const LAND = new Uint8Array(N * N * 4)
/** 家人走過的路：每格 0–255，寫進存檔的是縮小版 */
export function buildLand() {
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = shape(i - HALF, j - HALF)
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i - HALF, z = j - HALF, a = j * N + i, o = a * 4, hx = H[j * N + Math.min(N - 1, i + 1)] - H[j * N + Math.max(0, i - 1)], hz = H[Math.min(N - 1, j + 1) * N + i] - H[Math.max(0, j - 1) * N + i], l = 1 / Math.hypot(hx, 2, hz)
    LAND[o] = Math.round((-hx * l * 0.5 + 0.5) * 255); LAND[o + 1] = Math.round((-hz * l * 0.5 + 0.5) * 255)
    const pd = Math.hypot((x - LM.pond[0]) * 0.86, z - LM.pond[1]), rd = Math.abs(z - riverZ(x)), wd = z > -100 && z < 66 ? Math.abs(x - wadiX(z)) : 99, n = fbm(x * 0.05, z * 0.05, 3), n2 = noise2(x * 0.23, z * 0.23)
    let bare = smooth(0.12, 0.42, n + n2 * 0.18) * 0.42; bare = Math.max(bare, 1 - smooth(13, 27, pd + n2 * 4), 1 - smooth(8, 19, rd + n2 * 3), (1 - smooth(8, 14, wd + n2 * 2)))
    let mud = Math.max(1 - smooth(9, 17, pd + n2 * 3), 1 - smooth(6, 12, wd + n2 * 2), 1 - smooth(7, 13, rd + n2 * 2)); for (const c of [LM.ring, LM.birth, LM.tree, LM.twig] as P2[]) bare = Math.max(bare, near(x, z, c, 3, 15) * 0.42)
    bare = Math.max(bare, (1 - smooth(13, 22, Math.abs(x - 52) + n2 * 6)) * smooth(98, 101, -z) * (1 - smooth(110, 115, -z + n2 * 3)))
    LAND[o + 2] = Math.round(mud > 0.02 ? 150 + mud * 105 : Math.min(1, bare) * 150)
    // 草高：出生地短、往水塘一路變成比小象高的草牆，其他地方及膝到及腰
    let g = 0.34 + fbm(x * 0.022 + 4, z * 0.022, 2) * 0.34 + n2 * 0.08
    { const ax = LM.grass0[0], az = LM.grass0[1], bx = LM.pond[0] - 16, bz = LM.pond[1] + 14, t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)), d = Math.hypot(x - lerp(ax, bx, t), z - lerp(az, bz, t)); g = Math.max(g, (1 - smooth(9, 19, d)) * (0.86 + n2 * 0.1)) }
    g *= 1 - near(x, z, LM.birth, 5, 18) * 0.62; g *= 1 - near(x, z, LM.ring, 9, 22) * 0.6; g *= 1 - near(x, z, LM.twig, 3.5, 9) * 0.86; g *= 1 - near(x, z, LM.tree, 10, 34) * 0.4; g *= 1 - near(x, z, LM.knoll, 3, 12) * 0.55
    LAND[o + 3] = Math.round(clamp(g * (1 - smooth(0.45, 0.9, bare))) * 255)
  }
}
/** 地面高度（和畫面網格同一種三角切法） */
export function ground(x: number, z: number) { const fx = clamp(x + HALF, 0, N - 1.001), fz = clamp(z + HALF, 0, N - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, a = j * N + i, h00 = H[a], h10 = H[a + 1], h01 = H[a + N], h11 = H[a + N + 1]; return u + v <= 1 ? h00 + (h10 - h00) * u + (h01 - h00) * v : h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v) }
const cell = (x: number, z: number, k: number) => LAND[(clamp(Math.round(z + HALF), 0, N - 1) * N + clamp(Math.round(x + HALF), 0, N - 1)) * 4 + k] / 255
/** 草高（公尺） */ export const grassAt = (x: number, z: number) => cell(x, z, 3) * 1.8
/** 水深（公尺，0＝乾地）。wells：玩家挖出來的井 */
export type Well = { x: number; z: number; r: number; level: number }
export function depthAt(x: number, z: number, wells?: readonly Well[]) {
  const h = ground(x, z); if (Math.hypot(x - LM.pond[0], z - LM.pond[1]) < 40) return Math.max(0, WATER.pond - h); if (Math.abs(z - riverZ(x)) < 26) return Math.max(0, WATER.river - h)
  if (wells) for (const w of wells) if (Math.hypot(x - w.x, z - w.z) < w.r) return Math.max(0, w.level - h); return 0
}
/** 踩出路：半徑 r 內變裸、草變矮。回傳有沒有改到（畫面要重傳那一塊） */
export function wear(x: number, z: number, r: number, amt: number) { let hit = false; const i0 = Math.floor(x + HALF - r), j0 = Math.floor(z + HALF - r); for (let j = j0; j <= j0 + 2 * r + 1; j++) for (let i = i0; i <= i0 + 2 * r + 1; i++) { if (i < 0 || j < 0 || i >= N || j >= N) continue; const d = Math.hypot(i - HALF - x, j - HALF - z); if (d > r) continue; const o = (j * N + i) * 4, k = amt * (1 - d / r); if (LAND[o + 2] < 118) { LAND[o + 2] = Math.min(118, LAND[o + 2] + k * 60 + 0.5); hit = true } if (LAND[o + 3] > 26) { LAND[o + 3] = Math.max(26, LAND[o + 3] - k * 90 - 0.5); hit = true } } return hit }
/** 挖井：地面往下凹 */
export function dent(x: number, z: number, r: number, dep: number) { const i0 = Math.floor(x + HALF - r), j0 = Math.floor(z + HALF - r); for (let j = j0; j <= j0 + 2 * r + 1; j++) for (let i = i0; i <= i0 + 2 * r + 1; i++) { if (i < 1 || j < 1 || i >= N - 1 || j >= N - 1) continue; const d = Math.hypot(i - HALF - x, j - HALF - z); if (d < r) H[j * N + i] -= dep * (1 - smooth(r * 0.35, r, d)) } }
