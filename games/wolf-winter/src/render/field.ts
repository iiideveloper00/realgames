import * as THREE from 'three'
import { U } from './shared'
import { hyp, hyp3 } from '../core/num'
/** 地形資料：CPU 與 GPU 讀同一份高度圖（二次 B 樣條），腳才會剛好踩在畫面上的雪面。 */
export const N = 512, CELL = 2, HALF = N * CELL / 2
const clamp = THREE.MathUtils.clamp, ss = THREE.MathUtils.smoothstep
let seed = 20261225; const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
const perm = new Uint8Array(512); { const p = Array.from({ length: 256 }, (_, i) => i); for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]] } for (let i = 0; i < 512; i++) perm[i] = p[i & 255] }
export function vnoise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y); let a = x - i, b = y - j; a = a * a * a * (a * (a * 6 - 15) + 10); b = b * b * b * (b * (b * 6 - 15) + 10); const p = perm[i & 255] + j, q = perm[(i + 1) & 255] + j
  return (perm[p & 255] / 255 * (1 - a) + perm[q & 255] / 255 * a) * (1 - b) + (perm[(p + 1) & 255] / 255 * (1 - a) + perm[(q + 1) & 255] / 255 * a) * b
}
export const fbm = (x: number, y: number, o = 4) => { let s = 0, w = .5, n = 0; for (let i = 0; i < o; i++) { s += vnoise(x, y) * w; n += w; w *= .5; x = x * 2.03 + 17.1; y = y * 2.03 + 5.7 } return s / n }

/** 河道中線 x(z) 與半寬 */
export const riverX = (z: number) => 62 * Math.sin(z / 168) + 27 * Math.sin(z / 73 + 1) + 20
export const riverW = (z: number) => 15 + 4.5 * Math.sin(z / 51 + .5) + 5 * Math.exp(-Math.pow((z - 300) / 60, 2))
export function riverDist(x: number, z: number) { const e = 1.5, dx = (riverX(z + e) - riverX(z - e)) / (2 * e); return Math.abs(x - riverX(z)) / hyp(1, dx) - riverW(z) }   // <0 在冰上

/** 重要地點（公尺） */
export const PLACES = {
  start: [-208, -150], mateWhite: [-150, -66], mateBlack: [-262, 22], mateIron: [-128, 104], meadow: [-108, 236], deepA: [-172, 296], deepB: [-52, 176],
  den: [-66, 338], newDen: [168, 318], kill: [186, 176],
  north: [-150, -282], birch: [-92, 22], tundra: [163, -246], gorge: [252, -262], gate: [184, 40],
} as const
/** 領地八區：中心、半徑、熟悉後的好處 */
export type RegionId = 'pine' | 'meadow' | 'ford' | 'home' | 'east' | 'north' | 'tundra' | 'gorge' | 'slope' | 'bend'
export const REGIONS: Record<RegionId, { name: string; x: number; z: number; r: number; perk: string }> = {
  pine: { name: '雪松坡', x: -186, z: -108, r: 92, perk: '回體力更快' },
  meadow: { name: '白樺草原', x: -110, z: 214, r: 98, perk: '鹿更難察覺' },
  ford: { name: '冰河口', x: 16, z: 318, r: 66, perk: '冰更耐踩' },
  home: { name: '新巢谷', x: 172, z: 316, r: 74, perk: '更保暖' },
  east: { name: '東岸松林', x: 176, z: 150, r: 88, perk: '聞得更遠' },
  north: { name: '北岸老林', x: -150, z: -286, r: 92, perk: '多帶食物' },
  tundra: { name: '凍原高地', x: 163, z: -246, r: 78, perk: '跑更省力' },
  gorge: { name: '雪崩谷', x: 280, z: -110, r: 84, perk: '衝刺更快' },
  slope: { name: '花坡', x: -45, z: 52, r: 66, perk: '小狼學更快' },
  bend: { name: '柳灣', x: -22, z: -122, r: 78, perk: '浮冰更穩' },
}
export const regionAt = (x: number, z: number): RegionId | null => { let b: RegionId | null = null, m = 1.15; for (const k in REGIONS) { const R = REGIONS[k as RegionId], d = hyp(x - R.x, z - R.z) / R.r; if (d < m) { m = d; b = k as RegionId } } return b }
const flat: [number, number, number, number][] = [[-208, -150, 30, 9.5], [-150, -66, 26, 7], [-262, 22, 24, 15], [-128, 104, 34, 6], [-108, 236, 88, 5.2], [-66, 338, 26, 5], [168, 318, 30, 6], [186, 176, 44, 7]]
/** 深雪窪地：x z 半徑 深度 */
export const DEEP: [number, number, number, number][] = [[-172, 296, 46, .62], [-52, 176, 34, .58], [-190, 214, 24, .5], [-30, 262, 26, .55], [230, 130, 40, .5], [-95, 20, 30, .45], [120, 60, 50, .5]]
/** 薄冰：任務三渡河口。中間那條白色硬雪路較厚 */
export const CROSS_Z = 326
export const safePath = (x: number) => { const u = (x - riverX(CROSS_Z)) ; return CROSS_Z - 6 + 9 * Math.sin(u / 7.5) + 4 * Math.sin(u / 3.7 + 1) }

/** 凍原高地：風把雪吹薄的平台 */
export const TUNDRA = { x: 163, z: -246, r: 74, h: 33 }
/** 雪崩谷：從高地東緣一路彎下來的窄谷。S 為沿線距離（公尺） */
const GP: [number, number, number][] = [[214, -262, 33.5], [252, -262, 33], [286, -232, 31], [264, -182, 27.5], [300, -134, 23.5], [270, -84, 19.5], [292, -34, 15.5], [250, 4, 11.5], [206, 24, 8.4], [176, 44, 7]]
export const GORGE: { x: number; z: number; y: number; s: number; w: number; dx: number; dz: number }[] = []; {
  const c = (a: number, b: number, d: number, e: number, t: number) => .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t); let s = 0
  for (let i = 0; i < GP.length - 1; i++) for (let k = 0; k < 12; k++) { const q = (j: number) => GP[clamp(j, 0, GP.length - 1)], t = k / 12, p = [0, 1, 2].map((m) => c(q(i - 1)[m], q(i)[m], q(i + 1)[m], q(i + 2)[m], t)); const l = GORGE[GORGE.length - 1]; if (l) s += hyp(p[0] - l.x, p[1] - l.z); GORGE.push({ x: p[0], z: p[1], y: p[2], s, w: 8.2 + 2.6 * Math.sin(s * .043 + 1), dx: 0, dz: 0 }) }
  GORGE.forEach((g, i) => { const a = GORGE[Math.max(0, i - 1)], b = GORGE[Math.min(GORGE.length - 1, i + 1)], L = hyp(b.x - a.x, b.z - a.z); g.dx = (b.x - a.x) / L; g.dz = (b.z - a.z) / L })
}
export const GORGE_LEN = GORGE[GORGE.length - 1].s
/** 谷中某點：最近的沿線距離 s、側向偏移 d（右為正）、半寬 w、谷底高 y */
export function gorgeAt(x: number, z: number) {
  let m = 1e18, n = 0; for (let i = 0; i < GORGE.length - 1; i++) { const a = GORGE[i], b = GORGE[i + 1], ex = b.x - a.x, ez = b.z - a.z, ax = x - a.x, az = z - a.z, q = (ax * ex + az * ez) / (ex * ex + ez * ez), t = q < 0 ? 0 : q > 1 ? 1 : q, u = ax - ex * t, v = az - ez * t, D = u * u + v * v; if (D < m) { m = D; n = i } }   // 先只比距離平方：開圖時要算四萬多次
  { const a = GORGE[n], b = GORGE[n + 1], ex = b.x - a.x, ez = b.z - a.z, L2 = ex * ex + ez * ez, t = clamp(((x - a.x) * ex + (z - a.z) * ez) / L2, 0, 1), px = a.x + ex * t, pz = a.z + ez * t, D = hyp(x - px, z - pz); return { s: a.s + (b.s - a.s) * t, d: (x - px) * a.dz - (z - pz) * a.dx, w: a.w + (b.w - a.w) * t, y: a.y + (b.y - a.y) * t, D } }
}
export function gorgePt(s: number, d = 0) { s = clamp(s, 0, GORGE_LEN); let i = 0; while (i < GORGE.length - 2 && GORGE[i + 1].s < s) i++; const a = GORGE[i], b = GORGE[i + 1], t = (s - a.s) / (b.s - a.s), dx = a.dx + (b.dx - a.dx) * t, dz = a.dz + (b.dz - a.dz) * t; return { x: a.x + (b.x - a.x) * t + dz * d, z: a.z + (b.z - a.z) * t - dx * d, yaw: Math.atan2(dx, dz), y: a.y + (b.y - a.y) * t } }
const NEWB = [90, 380, -340, 90]     // 新地形影響範圍 x0 x1 z0 z1
function carve(x: number, z: number, h: number) {
  if (x < NEWB[0] - 40 || x > NEWB[1] || z < NEWB[2] || z > NEWB[3]) return h
  { const d = hyp(x - TUNDRA.x, (z - TUNDRA.z) * 1.08), k = 1 - ss(d, TUNDRA.r * .82, TUNDRA.r * 1.75); if (k > 0) { const top = TUNDRA.h + (fbm(x / 26 + 5, z / 26, 3) - .5) * 4.2 + (fbm(x / 8, z / 8 + 9, 2) - .5) * .8; h = h * (1 - k) + top * k } }
  const g = gorgeAt(x, z); if (g.D < 78) {
    const e = Math.max(0, g.D - g.w), rough = (fbm(x / 9 + 30, z / 9, 3) - .5), end = ss(g.s, GORGE_LEN - 62, GORGE_LEN - 8), st = 1 - ss(g.s, 0, 46), wall = (1 - end) * (1 - st * .96), floor = g.y + rough * 1.1 + (g.D / g.w) ** 2 * .35
    const rim = 21 * wall * Math.pow(ss(e, 0, 13 + rough * 5), .72) * (1 + rough * .5), near = 1 - ss(g.D, g.w + 12, g.w + 62); h = h * (1 - near) + (floor + rim) * near }
  return h
}
/** 算久了就讓一下：載入時播放鈕隨時按得動 */
let turn = performance.now(); const line = new MessageChannel(), wait: (() => void)[] = []; line.port1.onmessage = () => wait.shift()?.()   // 用訊息排隊讓一下：計時器一次至少 4 毫秒，切到背景更會變成 1 秒
export const breathe = async (ms = 22) => { if (performance.now() - turn < ms) return; await new Promise<void>((r) => { wait.push(r); line.port2.postMessage(0) }); turn = performance.now() }
const H = new Float32Array(N * N); let H0: typeof H | null = null
{
  for (let j = 0; j < N; j++) { await breathe(); const z = (j + .5) * CELL - HALF, rx = riverX(z), rh = hyp(1, (riverX(z + 1.5) - riverX(z - 1.5)) / 3), rw = riverW(z); for (let i = 0; i < N; i++) {   // 河道只跟 z 有關，一列算一次
    const x = (i + .5) * CELL - HALF; const rd = Math.abs(x - rx) / rh - rw, r = hyp(x * .95, z), side = x < rx ? 1 : 1.15
    const far = ss(rd, 6, 210); let h = 1.5 + far * 13 * side * fbm(x / 120 + 3, z / 120, 4) * 1.6 + (fbm(x / 34, z / 34, 3) - .5) * 3.4 * ss(rd, 4, 40) + (fbm(x / 11, z / 11, 2) - .5) * .9
    for (const [fx, fz, fr, fh] of flat) { if (Math.abs(x - fx) > fr * 1.5 || Math.abs(z - fz) > fr * 1.5) continue; const k = 1 - ss(hyp(x - fx, z - fz), fr * .55, fr * 1.5); h = h * (1 - k) + (fh + (h - fh) * .16) * k }
    if (r > 300) h += Math.pow(ss(r, 300, 540), 1.7) * (92 + 120 * fbm(x / 95 + 9, z / 95 + 2, 4))
    for (const [dx, dz, dr] of DEEP) h -= (1 - ss(hyp(x - dx, z - dz), dr * .3, dr * 1.15)) * .9
    h = h * ss(rd, .3, 9) ; if (rd < 1) h = Math.max(0, Math.min(h, Math.max(0, rd) * .4))
    H[j * N + i] = rd < 0 ? 0 : Math.max(h, 0)
  } }
  H0 = H.slice(); for (let j = 0; j < N; j++, await breathe()) for (let i = 0; i < N; i++) H[j * N + i] = Math.max(0, carve((i + .5) * CELL - HALF, (j + .5) * CELL - HALF, H[j * N + i]))
}
/** 二次 B 樣條取樣（C1 連續），回傳高度 */
export function height(x: number, z: number, H_ = H) {
  const u = clamp((x + HALF) / CELL - .5, 1, N - 2.01), v = clamp((z + HALF) / CELL - .5, 1, N - 2.01), i = Math.round(u), j = Math.round(v), a = u - i, b = v - j
  const x0 = .5 * (.5 - a) * (.5 - a), x1 = .75 - a * a, x2 = .5 * (.5 + a) * (.5 + a), o = (j - 1) * N + i - 1, p = o + N, q = p + N   // 每幀呼叫上千次，所以不開陣列
  return (H_[o] * x0 + H_[o + 1] * x1 + H_[o + 2] * x2) * .5 * (.5 - b) * (.5 - b) + (H_[p] * x0 + H_[p + 1] * x1 + H_[p + 2] * x2) * (.75 - b * b) + (H_[q] * x0 + H_[q + 1] * x1 + H_[q + 2] * x2) * .5 * (.5 + b) * (.5 + b)
}
/** 刻新區域之前的高度：樹林用它撒點，原有的樹才不會搬家 */
export const heightOld = (x: number, z: number) => height(x, z, H0 || H); export const dropOld = () => { H0 = null }
export function normalAt(x: number, z: number, o: THREE.Vector3) { const e = .8; return o.set(height(x - e, z) - height(x + e, z), 2 * e, height(x, z - e) - height(x, z + e)).normalize() }
export function deepness(x: number, z: number) { let d = 0; for (let i = 0; i < DEEP.length; i++) { const D = DEEP[i], dx = D[0], dz = D[1], dr = D[2], dd = D[3]; if (Math.abs(x - dx) > dr + 5 || Math.abs(z - dz) > dr + 5) continue; d = Math.max(d, (1 - ss(hyp(x - dx, z - dz) + (vnoise(x / 9, z / 9) - .5) * 10, dr * .55, dr)) * dd) } return d && riverDist(x, z) >= 2 ? d : 0 }
/** 可踩深度（公尺）：林間 0.12–0.2，深雪 0.6 */
export const snowMod = { deep: 0 }   // 「深雪」天候：到處多積這麼深
/** 路上的水窪：這幾塊沒有雪 */ export const BARE: { x: number; z: number; r: number }[] = []
/** 春天：這裡還剩多少雪（0–1）。和顯示卡上的 snowLeft 同一個算法，腳印才會只留在雪上 */
export function snowLeft(x: number, z: number) { const k = U.uThaw.value.x; if (k <= 0) return 1; const D = (U.uNoise.value!.image as { data: Uint8Array }).data, at = (s: number, c: number) => D[(((Math.floor(z * s * 256) & 255) << 8) + (Math.floor(x * s * 256) & 255)) * 4 + c] / 255, i = clamp(Math.floor((x + HALF) / (HALF * 2) * SPLAT_N), 0, SPLAT_N - 1), j = clamp(Math.floor((z + HALF) / (HALF * 2) * SPLAT_N), 0, SPLAT_N - 1); return ss(at(.0137, 0) * .62 + at(.083, 1) * .38 + splat[(j * SPLAT_N + i) * 4] / 255 * .30 - k * 1.12 + .04, -.05, .05) }
export function snowDepth(x: number, z: number, rd = riverDist(x, z)) {
  const k = U.uThaw.value.x
  if (k <= 0) return depth0(x, z, rd)
  const left = snowLeft(x, z)
  return left ? Math.max(.015, depth0(x, z, rd) * left * (1 - k * .5)) : .015
}
function depth0(x: number, z: number, r = riverDist(x, z)) { if (r < 0) return .015; for (let i = 0; i < BARE.length; i++) { const b = BARE[i], p = x - b.x, q = z - b.z; if (p * p + q * q < b.r * b.r) return .015 } const t = hyp(x - TUNDRA.x, z - TUNDRA.z) < TUNDRA.r * 1.2 ? .55 : 1; return Math.min(1, r / 5) * ((.13 + .07 * vnoise(x / 6, z / 6)) * t + snowMod.deep * (.4 + .6 * vnoise(x / 23 + 3, z / 23)) * t) + deepness(x, z) * .8 }
/** 冰厚 0–1（1 很厚）；只有渡河口一帶薄 */
export function iceThick(x: number, z: number) {
  const rd = riverDist(x, z); if (rd > -1.5) return 1
  const zone = (1 - ss(Math.abs(z - CROSS_Z), 34, 48)) * ss(-rd, 2, 6); if (zone < .01) return 1
  const p = 1 - ss(Math.abs(z - safePath(x)), 1.5, 4.2); const n = vnoise(x / 4.2, z / 4.2); return 1 - zone * (1 - Math.max(p, n > .66 ? .8 : 0)) * .95
}
export const HTEX = new THREE.DataTexture(H, N, N, THREE.RedFormat, THREE.FloatType); HTEX.minFilter = HTEX.magFilter = THREE.NearestFilter; HTEX.needsUpdate = true
/** 每一格的坡向（法線的 x、z）。露岩的地方逐像素用，一次取樣就好 */
const NN = new Uint8Array(N * N * 2); for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const o = j * N + i, d = (a: number, s: number, w: number) => (H[o + a + s] - H[o + a - s]) * w, x = -(d(0, 1, .75) + d(-N, 1, .125) + d(N, 1, .125)) * .5 / CELL, z = -(d(0, N, .75) + d(-1, N, .125) + d(1, N, .125)) * .5 / CELL, l = 1 / hyp3(x, 1, z); NN[o * 2] = 127.5 + x * l * 127.5; NN[o * 2 + 1] = 127.5 + z * l * 127.5 }
export const NTEX = new THREE.DataTexture(NN, N, N, THREE.RGFormat); NTEX.minFilter = NTEX.magFilter = THREE.LinearFilter; NTEX.needsUpdate = true
/** 分布圖：R 樹蔭（之後由樹林寫入）G 深雪 B 薄冰 A 河（帶符號距離編碼） */
export const SPLAT_N = 768; export const splat = new Uint8Array(SPLAT_N * SPLAT_N * 4)
export const STEX = new THREE.DataTexture(splat, SPLAT_N, SPLAT_N); STEX.minFilter = STEX.magFilter = THREE.LinearFilter
export async function bakeSplat() {
  for (let j = 0; j < SPLAT_N; j++) { await breathe(); const z = (j + .5) * (HALF * 2 / SPLAT_N) - HALF, rx = riverX(z), rh = hyp(1, (riverX(z + 1.5) - riverX(z - 1.5)) / 3), rw = riverW(z); for (let i = 0; i < SPLAT_N; i++) {
    const x = (i + .5) * (HALF * 2 / SPLAT_N) - HALF, k = (j * SPLAT_N + i) * 4; const rd = Math.abs(x - rx) / rh - rw
    splat[k + 1] = rd > 60 && Math.abs(x) > 420 ? 0 : deepness(x, z) / .65 * 255; splat[k + 2] = rd < 0 ? (1 - iceThick(x, z)) * 255 : 0; splat[k + 3] = clamp(.5 + rd / 24, 0, 1) * 255
  } }
}
export { rnd }
