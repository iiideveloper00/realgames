import { HALF, PLACES, REGIONS, height, riverDist, regionAt, breathe, type RegionId } from '../render/field'
import { level } from '../game/clan'
import type { Forest } from '../render/forest'
import { S } from '../core/save'
import { SPRING } from '../game/daily'
import { U as UNI } from '../render/shared'
import { hyp } from '../core/num'

let base: HTMLCanvasElement | null = null
const M = 300, B = 450, U = (v: number) => (v + HALF * .8) / (HALF * 1.6) * M     // 地圖只畫走得到的範圍
/** 從地形資料直接畫一張手繪感的雪地圖（只算一次） */
function paint(f: Forest) { if (base) return; const p = sheet(f); for (let j = 0; j < B; j++) p.row(j); p.done() }
/** 載入時分段畫好；一口氣畫完在慢手機上要 75 毫秒 */
export async function prepaint(f: Forest) { if (base) return; const p = sheet(f); for (let j = 0; j < B; j++) { p.row(j); await breathe(12) } if (!base) p.done(); if (SPRING && S.m >= 6) { await breathe(0); green() } }
function sheet(f: Forest) {
  const c = document.createElement('canvas'); c.width = c.height = B; const g = c.getContext('2d')!, im = g.createImageData(B, B), s = HALF * 1.6 / B; const row = (j: number) => { for (let i = 0; i < B; i++) { const x = (i + .5) * s - HALF * .8, z = (j + .5) * s - HALF * .8, h = height(x, z), dx = height(x + 4, z) - h, dz = height(x, z + 4) - h; let l = 214 + (dx * -1 + dz * -.6) * 13 + h * .3; const rd = riverDist(x, z); let r = l, gg = l * 1.0, b = l * 1.02 + 6; const cn = Math.abs(((h / 6) % 1 + 1) % 1 - .5); if (cn < .035 && rd > 0) { r -= 16; gg -= 14; b -= 9 } if (rd < 0) { r = 142; gg = 171; b = 193 } else if (rd < 2) { r -= 40; gg -= 28; b -= 16 } const R = hyp(x, z) / 392; const o = (j * B + i) * 4; im.data[o] = r; im.data[o + 1] = gg; im.data[o + 2] = b; im.data[o + 3] = R > 1 ? Math.max(0, 255 - (R - 1) * 2600) : 255 } }
  const done = () => { g.putImageData(im, 0, 0); g.scale(B / M, B / M); g.fillStyle = '#3d5a5470'; let n = 0; for (const t of f.trees) if (n++ % 3 === 0) { const x = U(t.x), y = U(t.z); g.beginPath(); g.moveTo(x, y - 2.6); g.lineTo(x + 1.5, y + 1); g.lineTo(x - 1.5, y + 1); g.fill() } base = c }
  return { row, done }
}
export type Pin = { x: number; z: number; k: 'me' | 'goal' | 'mate' | 'foe' | 'den'; yaw?: number; c?: string }
function pin(g: CanvasRenderingContext2D, x: number, y: number, q: Pin, k = 1, turn = 0) {
  g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'
  if (q.k === 'me') { g.rotate(Math.PI - (q.yaw || 0) + turn); g.beginPath(); g.moveTo(0, -9); g.lineTo(6.4, 7); g.lineTo(0, 3.4); g.lineTo(-6.4, 7); g.closePath(); g.strokeStyle = '#0c1826'; g.lineWidth = 3.4; g.stroke(); g.fillStyle = '#ff9d4a'; g.fill() }
  else if (q.k === 'goal') { g.beginPath(); g.moveTo(0, -7.5); g.lineTo(6, 0); g.lineTo(0, 7.5); g.lineTo(-6, 0); g.closePath(); g.strokeStyle = '#0c1826'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#ffe08a'; g.fill() }
  else if (q.k === 'den') { g.beginPath(); g.arc(0, 1, 6, Math.PI, 0); g.lineTo(6, 5); g.lineTo(-6, 5); g.closePath(); g.strokeStyle = '#f4f8fb'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#2b4358'; g.fill() }
  else { g.beginPath(); g.arc(0, 0, q.k === 'foe' ? 4 : 3.2, 0, 7); g.strokeStyle = '#0c1826'; g.lineWidth = 2.2; g.stroke(); g.fillStyle = q.k === 'foe' ? '#ff5f4a' : q.c || '#fff'; g.fill() } g.restore()
}
/** 右上角小地圖：自己永遠在中間、鏡頭看的方向永遠朝上；目標太遠就貼在邊上 */
const previous: Pin[] = []
let canvas: HTMLCanvasElement | undefined, angle = 0, radius = 0, spring = false, width = 0, lastX = 0, lastZ = 0
export function invalidateMini() { canvas = undefined }
export function mini(c: HTMLCanvasElement, f: Forest, x: number, z: number, yaw: number, pins: Pin[], R = 78) {
  const thaw = UNI.uThaw.value.x > .5
  let dirty = canvas !== c || lastX !== x || lastZ !== z || width !== c.width || angle !== yaw || radius !== R || spring !== thaw || previous.length !== pins.length
  for (let i = 0; i < pins.length; i++) {
    const p = pins[i], q = previous[i]
    if (!q || p.x !== q.x || p.z !== q.z || p.k !== q.k || p.c !== q.c || p.yaw !== q.yaw) {
      previous[i] = Object.assign(q || {}, p)
      dirty = true
    }
  }
  if (!dirty) return
  canvas = c; lastX = x; lastZ = z; width = c.width; angle = yaw; radius = R; spring = thaw; previous.length = pins.length
  paint(f); const W = c.width, g = c.getContext('2d')!, k = W / 2 / R, t = yaw + Math.PI, cs = Math.cos(t), sn = Math.sin(t); g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.beginPath(); g.arc(W / 2, W / 2, W / 2, 0, 7); g.clip(); g.fillStyle = '#8fa3b5'; g.fillRect(0, 0, W, W)
  g.translate(W / 2, W / 2); g.rotate(t); g.scale(k, k); g.imageSmoothingQuality = 'medium'; g.drawImage(UNI.uThaw.value.x > .5 ? green() : base!, -HALF * .8 - x, -HALF * .8 - z, HALF * 1.6, HALF * 1.6); g.restore()
  for (const q of pins) { let u = (q.x - x) * k, v = (q.z - z) * k; const d = hyp(u, v), lim = W / 2 - 13; if (d > lim) { if (q.k !== 'goal' && q.k !== 'den') continue; u *= lim / d; v *= lim / d } pin(g, W / 2 + u * cs - v * sn, W / 2 + u * sn + v * cs, q, 1.55, t) }
}
export const denPin = (): Pin => ({ x: PLACES.newDen[0], z: PLACES.newDen[1], k: 'den' })
/** 雪退了以後的地圖：同一張，染上草色 */
let leaf: HTMLCanvasElement | null = null
function green() { if (leaf) return leaf; leaf = document.createElement('canvas'); leaf.width = leaf.height = B; const g = leaf.getContext('2d')!; g.drawImage(base!, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#c3cf9a'; g.fillRect(0, 0, B, B); g.globalCompositeOperation = 'destination-in'; g.drawImage(base!, 0, 0); return leaf }
const TINT = ['#5a6b7a', '#8fb4cc', '#e8c27a', '#ff9d5c']
const GLYPH: Record<RegionId, string> = { pine: 'M12 2l5 8h-3l4 6H6l4-6H7zM12 16v5', meadow: 'M4 20c1-6 2-9 3-12M10 21c0-7 1-11 2-15M16 20c0-5 1-8 3-11M3 21h18', ford: 'M2 8c4-4 6 4 10 0s6 4 10 0M2 14c4-4 6 4 10 0s6 4 10 0M2 20c4-4 6 4 10 0s6 4 10 0', home: 'M3 20c0-10 4-15 9-15s9 5 9 15zM9 20c0-5 1-7 3-7s3 2 3 7', east: 'M8 3l4 7h-2l3 6H3l3-6H4zM17 8l3 5h-1l2 4h-8M8 16v5M17 17v4', north: 'M7 3l4 8H3zM7 9l5 8H2zM17 5l4 7h-7zM17 11l5 7H12', tundra: 'M2 19l7-12 4 6 3-4 6 10zM7 11l2 1 2-1', gorge: 'M2 20L8 5l4 9 4-9 6 15M9 20c1-3 2-4 3-4s2 1 3 4', slope: 'M12 21v-8M12 13c-5 0-5-7 0-4 5-3 5 4 0 4zM5 21c0-3-1-5-3-6M19 21c0-3 1-5 3-6M12 9V5', bend: 'M4 9l4-3h7l4 3-3 4H8zM2 17c3-3 5 3 8 0s5 3 8 0 3 1 4 0M2 21c3-3 5 3 8 0s5 3 8 0 3 1 4 0' }
const OLD: RegionId[] = ['pine', 'meadow', 'ford', 'home', 'east', 'north', 'tundra', 'gorge'], ALL: RegionId[] = [...OLD, 'slope', 'bend'], route = () => (SPRING && S.m >= 6 ? ALL : OLD); const been = (r: RegionId) => !!S.book['r-' + r]
const RT = 19   // 小圖半徑
function paw(g: CanvasRenderingContext2D, x: number, y: number, a: number) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 1.1, 1.75, 1.45, 0, 0, 7); for (const [u, v] of [[-1.9, -.9], [-.7, -2.1], [.7, -2.1], [1.9, -.9]]) { g.moveTo(u + .7, v); g.ellipse(u, v, .66, .95, 0, 0, 7) } g.fill(); g.restore() }
/** 還沒去過：一團一團的霧把那裡蓋住 */
function haze(g: CanvasRenderingContext2D, x: number, y: number, r: number, seed: number) {
  const c = document.createElement('canvas'); c.width = c.height = 160; const q = c.getContext('2d')!, puff = (u: number, v: number, s: number, l: string, a: number) => { const k = q.createRadialGradient(u, v, s * .2, u, v, s); k.addColorStop(0, `rgba(${l},${a})`); k.addColorStop(.6, `rgba(${l},${a * .62})`); k.addColorStop(1, `rgba(${l},0)`); q.fillStyle = k; q.fillRect(0, 0, 160, 160) }
  puff(80, 84, 74, '66,90,114', .92); for (let i = 0; i < 30; i++) { const a = i * 2.4 + seed, d = Math.sqrt(i / 30) * 50, u = 80 + Math.cos(a) * d * 1.08, v = 80 + Math.sin(a) * d * .92, s = 14 + ((i * 7 + seed * 5) % 10); puff(u, v + 5, s, '98,122,146', .55); puff(u - 2, v - 4, s * .82, '226,235,243', .74) }   // 每一朵：下面藍灰、上面亮，在白雪上才看得出是雲霧
  g.drawImage(c, x - r * 1.3, y - r * 1.3, r * 2.6, r * 2.6)
}
/** 回傳畫好的地圖；sel＝選取的區域。不寫地名：去過的地方是自己拍到的小照片，一路留下腳印；沒去過的蓋著霧 */
export function map(f: Forest, sel: RegionId | null, open: (r: RegionId) => boolean, dpr = 2, pins: Pin[] = []): HTMLCanvasElement {
  paint(f); const ROUTE = route(), c = document.createElement('canvas'); c.width = c.height = M * dpr; const g = c.getContext('2d')!; g.scale(dpr, dpr); g.imageSmoothingQuality = 'high'; g.drawImage(SPRING && S.m >= 10 ? green() : base!, 0, 0, M, M); g.lineJoin = g.lineCap = 'round'
  const at = (id: RegionId) => { const R = REGIONS[id]; return { x: U(R.x), y: U(R.z), r: R.r / (HALF * 1.6) * M } }, seen = ROUTE.filter(been)
  g.save(); g.globalCompositeOperation = 'source-atop'; for (const [i, id] of ROUTE.entries()) if (!been(id)) { const q = at(id); haze(g, q.x, q.y, q.r * (open(id) ? 1.02 : 1.16), i * 1.7); if (i >= OLD.length && open(id)) { const k = g.createRadialGradient(q.x, q.y, 2, q.x, q.y, q.r * 1.1); k.addColorStop(0, '#ffe39bee'); k.addColorStop(.35, '#ffd27a88'); k.addColorStop(1, '#ffd27a00'); g.fillStyle = k; g.fillRect(q.x - q.r * 1.1, q.y - q.r * 1.1, q.r * 2.2, q.r * 2.2); g.save(); g.translate(q.x - 13, q.y - 13); g.scale(1.08, 1.08); g.strokeStyle = '#4a3512'; g.lineWidth = 2; g.stroke(new Path2D(GLYPH[id])); g.restore() } } g.restore()
  g.fillStyle = '#27405699'; for (let i = 1; i < seen.length; i++) { const a = at(seen[i - 1]), b = at(seen[i]), L = hyp(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, w = L * .09 * (i % 2 ? 1 : -1); let n = 0; for (let d = RT + 6; d < L - RT - 4; d += 6.2) { const k = d / L, o = Math.sin(k * 3.1416) * w + (n++ % 2 ? 2.1 : -2.1), t = Math.cos(k * 3.1416) * w * 3.1416 / L; paw(g, a.x + ux * d - uy * o, a.y + uy * d + ux * o, Math.atan2(uy, ux) + Math.atan(t) + 1.5708) } }
  if (seen.length === 1) { const q = at(seen[0]); for (let i = 0; i < 9; i++) { const a = 2.2 + i * .30, d = RT + 7 + (i % 2 ? 3.8 : 0); paw(g, q.x + Math.cos(a) * d, q.y + Math.sin(a) * d, a + 3.1416) } }   // 只去過一個地方：在旁邊繞一圈
  const me = pins.find((q) => q.k === 'me'), top = () => { for (const q of pins) if (q.k !== 'me') pin(g, U(q.x), U(q.z) - (q.k === 'den' ? RT + 7 : 0), q, q.k === 'mate' ? .7 : .85); if (me) pin(g, U(me.x), U(me.z), me, 1.05) }
  for (const id of ROUTE) { const { x, y, r } = at(id), L = level(id), here = !!me && regionAt(me.x, me.z) === id; if (sel === id) { g.strokeStyle = '#1b2b3a'; g.lineWidth = 1.6; g.setLineDash([4, 3]); g.beginPath(); g.arc(x, y, r * .82, 0, 7); g.stroke(); g.setLineDash([]) } if (!been(id)) continue
    const ring = () => { g.beginPath(); g.arc(x, y, RT, 0, 7); g.strokeStyle = '#13212e'; g.lineWidth = 5; g.stroke(); g.strokeStyle = here ? '#ff9d4a' : L ? TINT[L] : '#f6fafc'; g.lineWidth = 3; g.stroke(); for (let i = 0; i < L; i++) { g.beginPath(); g.arc(x + (i - (L - 1) / 2) * 8, y + RT, 3, 0, 7); g.fillStyle = TINT[3]; g.strokeStyle = '#13212e'; g.lineWidth = 1.6; g.fill(); g.stroke() } }
    g.fillStyle = '#38526a'; g.beginPath(); g.arc(x, y, RT, 0, 7); g.fill(); g.save(); g.translate(x - 13, y - 13); g.scale(1.08, 1.08); g.strokeStyle = '#eef4f8'; g.lineWidth = 1.7; g.stroke(new Path2D(GLYPH[id])); g.restore(); ring()
    const src = S.book['r-' + id]?.img; if (src) { const m = new Image(); m.onload = () => { g.save(); g.beginPath(); g.arc(x, y, RT, 0, 7); g.clip(); const h = RT * 2, w = h * m.width / m.height; g.drawImage(m, x - w / 2, y - RT, w, h); g.restore(); ring(); top() }; m.src = src } }
  top(); return c
}
export const hit = (u: number, v: number) => regionAt(u * HALF * 1.6 - HALF * .8, v * HALF * 1.6 - HALF * .8)
