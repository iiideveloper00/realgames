// 場景佈局：地形、草叢、石頭、枯枝、落葉、菇、植物。碰撞形狀與模型參數一起產生。
import * as THREE from 'three'
import { V, rng, fbm, noise2, smooth, clamp, lerp, hyp } from '../core/math'
import { bakeHeights, groundH, groundN, addSeg, addBlob, clearPrims, water } from './sdf'

export const NEST = V(0, 0, 0)
export const PLAY_R = 392
export const SAND = { x: -158, z: 62, r: 92 }
export type MapId = 'yard' | 'kitchen' | 'pot'
export const MAPS: MapId[] = ['yard', 'kitchen', 'pot']
/** mound：聚落等級，蟻丘跟著長高；mound2：花盆裡第二個巢有多高（0＝還沒有） */
export const MAP = { id: 'yard' as MapId, mound: 0, mound2: 0 }
const YPITS = [{ x: -132, z: 30, r: 25 }, { x: -172, z: 74, r: 28 }, { x: -128, z: 96, r: 23 }, { x: -205, z: 32, r: 22 }]
/** 目前地圖上的蟻獅坑（廚房與花盆沒有） */
export const PITS = [...YPITS]
export const SPOT = {
  seed: V(52, 0, -74), plant: V(-62, 0, -118), leg: V(168, 0, 112), cookie: V(-268, 0, 98), rival: V(-318, 0, 196),
  berry: V(118, 0, -196), lair: V(176, 0, -262), arena: V(96, 0, -150),
}
export interface Blade { pts: THREE.Vector3[]; side: THREE.Vector3; w: number; nrm: THREE.Vector3; hue: number; dry: number; group: number }
export interface Stem { pts: THREE.Vector3[]; r: number[]; kind: 'bark' | 'green'; group: number; seed: number }
export interface Rock { c: THREE.Vector3; q: THREE.Quaternion; sc: THREE.Vector3; R: (x: number, y: number, z: number) => number; tint: THREE.Color; moss: number; kind: 'rock' | 'cap' }
export interface Leaf { pts: THREE.Vector3[]; side: THREE.Vector3[]; hw: number; tilt: number; hue: number; green: boolean; group: number; round: boolean }
export const L = { blades: [] as Blade[], stems: [] as Stem[], rocks: [] as Rock[], leaves: [] as Leaf[], dew: [] as { p: THREE.Vector3; r: number; amber?: boolean }[], open: [] as { x: number; z: number; r: number }[], ao: [] as { x: number; z: number; r: number; k: number }[] }

const sandMask = (x: number, z: number) => { const d = hyp(x - SAND.x, z - SAND.z); return 1 - smooth(SAND.r - 14, SAND.r + 16, d + noise2(x * 0.045, z * 0.045) * 12) }
const mossMask = (x: number, z: number) => smooth(0.02, 0.34, fbm(x * 0.008 + 40, z * 0.008 - 12, 3) + (hyp(x - 200, z + 40) < 120 ? 0.18 : 0)) * (1 - sandMask(x, z)) * smooth(30, 70, hyp(x, z))
const YMASK = { sand: sandMask, moss: mossMask, lod: groundH }
/** 地面種類遮罩；每張地圖換一組 */
export const mask: { sand: (x: number, z: number) => number; moss: (x: number, z: number) => number; lod: (x: number, z: number) => number } = { ...YMASK }

function terrain(x: number, z: number) {
  const d = hyp(x, z), s = sandMask(x, z)
  let h = fbm(x * 0.0055, z * 0.0055, 3) * 26 * smooth(30, 170, d)
  h += fbm(x * 0.03 + 9, z * 0.03, 3) * 5 * smooth(18, 60, d) * (1 - s * 0.8)
  h += fbm(x * 0.13, z * 0.13 + 5, 2) * 1.5 * (1 - s * 0.7)
  h = lerp(h, fbm(SAND.x * 0.0055, SAND.z * 0.0055, 3) * 12 + noise2(x * 0.03, z * 0.03) * 2.4, s * 0.9)
  // 蟻丘
  h += 11 * (1 + 0.07 * MAP.mound) * Math.exp(-((d / (25 + MAP.mound * 1.1)) ** 2)) + noise2(x * 0.22, z * 0.22) * 1.1 * Math.exp(-((d / 34) ** 2))
  h -= 17 * smooth(8.5, 2.5, d)
  for (const p of PITS) { const q = hyp(x - p.x, z - p.z); if (q < p.r + 7) h += -Math.max(0, 1 - q / p.r) * p.r * 0.62 + 1.6 * Math.exp(-(((q - p.r) / 3.5) ** 2)) }
  h += smooth(380, 460, d) * 14
  return h
}

function rockShape(r: () => number, facets: number, rough: number) {
  const N: number[] = []
  for (let i = 0; i < facets; i++) { const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u); N.push(s * Math.cos(a), u, s * Math.sin(a), 0.7 + r() * 0.22) }
  const o1 = r() * 9, o2 = r() * 9
  return (x: number, y: number, z: number) => {
    let R = 1
    for (let i = 0; i < N.length; i += 4) { const c = x * N[i] + y * N[i + 1] + z * N[i + 2]; if (c > 0.35) { const v = N[i + 3] / c, k = 0.1, h = clamp(0.5 + (R - v) / (2 * k), 0, 1); R = lerp(R, v, h) - k * h * (1 - h) } }
    return R + rough * (Math.sin(x * 7 + o1) * Math.sin(y * 6 + o2) * Math.sin(z * 7.3 + o1 + o2)) * 0.5
  }
}
let gid = 1
export const nextGroup = () => gid++
export const free = (x: number, z: number, r: number) => { for (const o of L.open) if (hyp(x - o.x, z - o.z) < o.r + r) return false; return true }
export const claim = (x: number, z: number, r: number) => L.open.push({ x, z, r })

export function blade(r: () => number, x: number, z: number, H: number, w: number, az: number, lean: number, curve: number, group: number, dry: number) {
  const N = 9, pts: THREE.Vector3[] = [], dir = V(Math.cos(az), 0, Math.sin(az)), p = V(x, groundH(x, z) - 2, z)
  for (let i = 0; i <= N; i++) { pts.push(p.clone()); const t = i / N, th = lean + curve * t * t, s = H / N; p.addScaledVector(dir, Math.sin(th) * s); p.y += Math.cos(th) * s; const g = groundH(p.x, p.z) + 0.6; if (p.y < g && i > 2) p.y = g }
  const side = V(-dir.z, 0, dir.x)
  const b: Blade = { pts, side, w, nrm: dir, hue: r(), dry, group }; L.blades.push(b)
  for (let i = 0; i < N; i++) { const a = bladeW(i / N) * w, c = bladeW((i + 1) / N) * w; addSeg(pts[i], pts[i + 1], side, a * 0.85, c * 0.85, 0.3, 0.3, group, true) }
  return b
}
export const bladeW = (t: number) => 0.5 * (0.62 + 0.38 * Math.sin(Math.min(1, t * 2.4) * 1.57)) * Math.pow(Math.max(0, 1 - Math.pow(t, 2.6)), 0.8)

export function tuft(r: () => number, x: number, z: number, n: number, H: number) {
  const g = gid++
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + r() * 0.9, d = 1.5 + r() * 4.5, dry = r() < 0.16 ? 0.6 + r() * 0.4 : r() * 0.2
    blade(r, x + Math.cos(a) * d, z + Math.sin(a) * d, H * (0.55 + r() * 0.6), 3.6 + r() * 3.4, a, 0.06 + r() * 0.16, 0.5 + r() * 1.5, g, dry)
  }
}
export function branch(r: () => number, x: number, z: number, az: number, len: number, rad: number, thin = false, seed = 1) {
  const N = Math.max(5, Math.round(len / 22)), pts: THREE.Vector3[] = [], rs: number[] = []
  let a = az, px = x, pz = z
  for (let i = 0; i <= N; i++) {
    const t = i / N, rr = rad * (1 - 0.55 * t) * (1 + (r() - 0.5) * 0.12)
    pts.push(V(px, groundH(px, pz) + rr * 0.72, pz)); rs.push(rr)
    a += (r() - 0.5) * 0.36; px += Math.cos(a) * (len / N); pz += Math.sin(a) * (len / N)
  }
  // 枯枝是硬的：抹平成接近直線並架在高點上
  for (let k = 0; k < 14; k++) for (let i = 1; i < N; i++) { const y = (pts[i - 1].y + pts[i + 1].y) / 2; pts[i].y = Math.max(groundH(pts[i].x, pts[i].z) + rs[i] * 0.55, lerp(pts[i].y, y, 0.7)) }
  const g = gid++
  for (let i = 0; i < N; i++) addSeg(pts[i], pts[i + 1], null, 0, 0, rs[i], rs[i + 1], g, thin)
  L.stems.push({ pts, r: rs, kind: 'bark', group: g, seed })
  // 斷掉的小側枝
  for (let i = 1; i < N; i++) if (r() < 0.3 && rad > 4) {
    const b = pts[i], d = V(Math.cos(a + (r() < 0.5 ? 1 : -1) * (0.6 + r() * 0.6)), 0.5 + r() * 0.7, Math.sin(a + (r() - 0.5) * 2)).normalize(), l = 10 + r() * 26, q = [b.clone(), b.clone().addScaledVector(d, l * 0.5), b.clone().addScaledVector(d, l).add(V(0, l * 0.08, 0))], rr = [rs[i] * 0.42, rs[i] * 0.33, rs[i] * 0.2]
    for (let k = 0; k < 2; k++) addSeg(q[k], q[k + 1], null, 0, 0, rr[k], rr[k + 1], g, thin)
    L.stems.push({ pts: q, r: rr, kind: 'bark', group: g, seed: seed + i })
  }
}
export function rock(r: () => number, x: number, z: number, size: number, sink = 0.35) {
  const sc = V(size * (0.85 + r() * 0.4), size * (0.55 + r() * 0.3), size * (0.8 + r() * 0.4))
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler((r() - 0.5) * 0.5, r() * 6.28, (r() - 0.5) * 0.5)), R = rockShape(r, size > 14 ? 11 : 7, size > 14 ? 0.05 : 0.03)
  const c = V(x, groundH(x, z) + sc.y * (1 - sink * 2) * 0.75, z), v = r()
  addBlob(c, q, sc, R, gid++)
  const tint = v < 0.5 ? new THREE.Color(0.86, 0.84, 0.8) : v < 0.8 ? new THREE.Color(0.95, 0.83, 0.7) : new THREE.Color(0.66, 0.68, 0.72)
  L.rocks.push({ c, q, sc, R, tint, moss: r() < 0.55 ? r() * 0.9 : 0, kind: 'rock' })
}
export function deadLeaf(r: () => number, x: number, z: number, az: number, len: number, arch: number, green = false, tl?: number) {
  const N = 9, pts: THREE.Vector3[] = [], sides: THREE.Vector3[] = [], g = gid++, tilt = tl ?? (r() - 0.35) * 0.5, hw = len * 0.3
  for (let i = 0; i <= N; i++) {
    const t = i / N, px = x + Math.cos(az) * len * (t - 0.5), pz = z + Math.sin(az) * len * (t - 0.5)
    pts.push(V(px, groundH(px, pz) + 1.1 + Math.sin(t * 3.14) * arch + t * t * arch * 0.35, pz)); sides.push(V(-Math.sin(az), 0, Math.cos(az)))
  }
  for (let k = 0; k < 3; k++) for (let i = 1; i < N; i++) pts[i].y = Math.max(pts[i].y * 0.4 + (pts[i - 1].y + pts[i + 1].y) * 0.3, groundH(pts[i].x, pts[i].z) + 0.8)
  const leaf: Leaf = { pts, side: sides, hw, tilt, hue: r(), green, group: g, round: false }; L.leaves.push(leaf)
  for (let i = 0; i < N; i++) for (const s of [-1, 1]) {
    const a = leafW(i / N) * hw * 0.92, b = leafW((i + 1) / N) * hw * 0.92; if (a + b < 1) continue
    const d = sides[i].clone().multiplyScalar(s * Math.cos(tilt)); d.y = Math.sin(tilt); const A = pts[i].clone().addScaledVector(d, a / 2), B = pts[i + 1].clone().addScaledVector(d, b / 2)
    addSeg(A, B, d, a / 2, b / 2, 0.35, 0.35, g, false)
  }
  return leaf
}
export const leafW = (t: number) => Math.pow(Math.sin(Math.PI * Math.pow(clamp(t, 0, 1), 0.82)), 0.72)

/** 可爬的草本植物：直立莖＋互生圓葉；回傳莖上某高度的點 */
export function herb(r: () => number, x: number, z: number, H: number, rad: number, leaves: number) {
  const N = 9, pts: THREE.Vector3[] = [], rs: number[] = [], g = gid++, a = r() * 6.28, b = 0.12 + r() * 0.16
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push(V(x + Math.cos(a) * b * H * t * t + Math.sin(t * 5 + a) * 1.2, groundH(x, z) - 2 + H * t, z + Math.sin(a) * b * H * t * t)); rs.push(rad * (1 - 0.45 * t)) }
  for (let i = 0; i < N; i++) addSeg(pts[i], pts[i + 1], null, 0, 0, rs[i], rs[i + 1], g, true)
  L.stems.push({ pts, r: rs, kind: 'green', group: g, seed: r() * 99 })
  for (let i = 0; i < leaves; i++) {
    const t = 0.35 + (0.62 * i) / Math.max(1, leaves - 1), k = Math.min(N - 1, Math.floor(t * N)), p = pts[k].clone().lerp(pts[k + 1], t * N - k), az = i * 2.4 + a, ln = H * (0.34 - 0.16 * t), lp: THREE.Vector3[] = [], sd: THREE.Vector3[] = []
    for (let j = 0; j <= 9; j++) { const u = j / 9, s = ln * u; lp.push(V(p.x + Math.cos(az) * s, p.y + Math.sin(u * 2.3) * ln * 0.24, p.z + Math.sin(az) * s)); sd.push(V(-Math.sin(az), 0, Math.cos(az))) }
    const hw = ln * 0.26; L.leaves.push({ pts: lp, side: sd, hw, tilt: 0.22, hue: r(), green: true, group: g, round: true })
    for (let j = 0; j < 9; j++) { const w0 = leafW(j / 9) * hw * 0.8, w1 = leafW((j + 1) / 9) * hw * 0.8; addSeg(lp[j], lp[j + 1], sd[j], w0, w1, 0.35, 0.35, g, true) }
  }
  return { pts, group: g, rs }
}
export function mushroom(r: () => number, x: number, z: number, H: number, R: number) {
  const g = gid++, a = r() * 6.28, top = V(x + Math.cos(a) * H * 0.12, groundH(x, z) + H, z + Math.sin(a) * H * 0.12), pts = [V(x, groundH(x, z) - 2, z), V(x + Math.cos(a) * H * 0.02, groundH(x, z) + H * 0.5, z + Math.sin(a) * H * 0.02), top]
  const rs = [R * 0.2, R * 0.15, R * 0.14]
  for (let i = 0; i < 2; i++) addSeg(pts[i], pts[i + 1], null, 0, 0, rs[i], rs[i + 1], g, false)
  L.stems.push({ pts, r: rs, kind: 'green', group: -1, seed: 7 })
  const Rf = (_x: number, y: number) => (y > 0 ? 1 : 1 / (1 + 2.6 * -y)) , sc = V(R, R * 0.62, R)
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(a) * 0.18, r() * 6, -Math.cos(a) * 0.18)), c = top.clone().add(V(0, -R * 0.12, 0))
  addBlob(c, q, sc, Rf, g); L.rocks.push({ c, q, sc, R: Rf, tint: new THREE.Color(0.78, 0.5, 0.28), moss: 0, kind: 'cap' })
}

export let honeyStem: ReturnType<typeof herb>
export const setHoneyStem = (h: ReturnType<typeof herb>) => { honeyStem = h }
export function resetLayout(id: MapId) { MAP.id = id; clearPrims(); gid = 1; water.on = false; water.bridges.length = 0; for (const k of Object.keys(L) as (keyof typeof L)[]) (L[k] as unknown[]).length = 0 }
/** H：背景執行緒已經算好的高度圖；沒有就自己算 */
export function buildYard(H?: Float32Array) {
  resetLayout('yard'); PITS.length = 0; PITS.push(...YPITS); Object.assign(mask, YMASK)
  bakeHeights(H ?? terrain)
  const r = rng(20261225)
  for (const p of Object.values(SPOT)) p.y = groundH(p.x, p.z)
  NEST.y = groundH(0, 0)
  // 保留的空地
  claim(0, 0, 46); claim(SAND.x, SAND.z, SAND.r + 4); claim(SPOT.seed.x, SPOT.seed.z, 14); claim(SPOT.leg.x, SPOT.leg.z, 26); claim(SPOT.cookie.x, SPOT.cookie.z, 28)
  claim(SPOT.berry.x, SPOT.berry.z, 26); claim(SPOT.arena.x, SPOT.arena.z, 52); claim(SPOT.rival.x, SPOT.rival.z, 24); claim(SPOT.lair.x, SPOT.lair.z, 10)
  // 主要地標
  honeyStem = herb(r, SPOT.plant.x, SPOT.plant.z, 112, 1.9, 5); claim(SPOT.plant.x, SPOT.plant.z, 16)
  rock(r, 92, 26, 34, 0.3); claim(92, 26, 40); rock(r, 128, 48, 13); claim(128, 48, 16)
  rock(r, 246, -66, 62, 0.3); claim(246, -66, 66); rock(r, -40, 150, 42, 0.32); claim(-40, 150, 46); rock(r, -300, -40, 74, 0.32); claim(-300, -40, 80); rock(r, 40, -300, 50); claim(40, -300, 54)
  rock(r, -76, -46, 12); claim(-76, -46, 14); rock(r, 26, -112, 9); claim(26, -112, 11)
  branch(r, 60, 122, -0.55, 170, 7.5, false, 3); for (let i = 0; i < 6; i++) claim(60 + Math.cos(-0.55) * i * 30, 122 + Math.sin(-0.55) * i * 30, 13)
  branch(r, -190, -150, 0.5, 210, 9, false, 11); for (let i = 0; i < 7; i++) claim(-190 + Math.cos(0.5) * i * 32, -150 + Math.sin(0.5) * i * 32, 14)
  branch(r, 180, 220, 2.5, 190, 6, false, 5); branch(r, -60, 260, 0.2, 230, 10, false, 8); branch(r, 280, 60, 1.9, 160, 6, false, 4)
  deadLeaf(r, SPOT.lair.x, SPOT.lair.z, 0.9, 128, 24); claim(SPOT.lair.x, SPOT.lair.z, 50)
  deadLeaf(r, 34, 92, 2.2, 78, 9); claim(34, 92, 30); deadLeaf(r, -66, 62, 0.3, 66, 7); claim(-66, 62, 24)
  for (const [x, z, h, R] of [[206, -8, 44, 20], [222, 14, 30, 14], [194, 18, 20, 9], [-232, 204, 40, 17], [-216, 222, 26, 11]]) { mushroom(r, x, z, h, R); claim(x, z, R * 0.8) }
  // 自然散布
  for (let i = 0, n = 0; i < 400 && n < 13; i++) { const x = (r() - 0.5) * 800, z = (r() - 0.5) * 800, l = 58 + r() * 62; if (hyp(x, z) > 420 || !free(x, z, l * 0.36)) continue; deadLeaf(r, x, z, r() * 6.28, l, 4 + r() * 12); claim(x, z, l * 0.32); n++ }
  for (let i = 0, n = 0; i < 700 && n < 74; i++) { const x = (r() - 0.5) * 820, z = (r() - 0.5) * 820, s = 3.5 + r() ** 3 * 20; if (hyp(x, z) > 420 || !free(x, z, s + 1)) continue; rock(r, x, z, s); claim(x, z, s); n++ }
  for (let i = 0, n = 0; i < 500 && n < 15; i++) { const x = (r() - 0.5) * 760, z = (r() - 0.5) * 760; if (!free(x, z, 9)) continue; herb(r, x, z, 60 + r() * 80, 1.2 + r() * 0.8, 3 + Math.floor(r() * 4)); claim(x, z, 10); n++ }
  for (let i = 0, n = 0; i < 3000 && n < 104; i++) {
    const x = (r() - 0.5) * 860, z = (r() - 0.5) * 860, d = hyp(x, z), dens = 0.42 + fbm(x * 0.012 + 3, z * 0.012, 2) + (d > 300 ? 0.35 : 0)
    if (d > 440 || r() > dens || !free(x, z, 8)) continue
    tuft(r, x, z, 3 + Math.floor(r() * 5), 70 + r() * 95); claim(x, z, 10); n++
  }
  for (let i = 0, n = 0; i < 500 && n < 26; i++) { const x = (r() - 0.5) * 760, z = (r() - 0.5) * 760; if (!free(x, z, 5)) continue; branch(r, x, z, r() * 6.28, 24 + r() * 60, 0.9 + r() * 1.7, true, i); n++ }
  // 露珠：葉面、草尖、石頭
  for (const b of L.blades) if (r() < 0.3) { const k = 3 + Math.floor(r() * 5), p = b.pts[k].clone().lerp(b.pts[k + 1], r()), rr = 0.7 + r() * 1.5; p.addScaledVector(b.nrm, -rr * 0.5).y += rr * 0.75; L.dew.push({ p, r: rr }) }
  for (const f of L.leaves) if (f.round && r() < 0.7) { const p = f.pts[4 + Math.floor(r() * 3)].clone(); const rr = 1.2 + r() * 2.2; p.y += rr * 0.85; L.dew.push({ p, r: rr }) }
}
export { groundN }
