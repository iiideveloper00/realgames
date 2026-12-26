import { clamp, damp } from '../core/math'
import { FARM, RIGAT, SEAS, areaAt } from '../game/places'
import { isleH } from '../ships/island'
import { HOSP } from '../ships/structures'
import type { Game } from '../game/game'
type C2 = CanvasRenderingContext2D
/** 基地島的海岸線，從地形高度描一圈 */
let coast: [number, number][] | null = null
const isle = () => (coast ??= Array.from({ length: 72 }, (_, i) => { const a = i / 72 * 6.28319; let r = 130; while (r > 30 && isleH(Math.cos(a) * r, Math.sin(a) * r) < 0.3) r -= 2; return [Math.cos(a) * r, Math.sin(a) * r] as [number, number] }))
/** 港都陸地與兩條防波堤：x0, z0, x1, z1 */
const cx = HOSP.at.x, cz = HOSP.at.z, CITY = [[cx - 750, cz - 445, cx + 750, cz + 25], [cx - 437, cz + 5, cx - 403, cz + 175], [cx + 500, cz + 5, cx + 540, cz + 155]]
const DIR = ['北', '東北', '東', '東南', '南', '西南', '西', '西北']
export const dirName = (a: number) => DIR[((Math.round(a / 0.785398) % 8) + 8) % 8]
export const far = (d: number) => (d < 995 ? `${Math.round(d / 10) * 10} 公尺` : `${(d / 1000).toFixed(1)} 公里`)
const poly = (x: C2, L: [number, number][]) => { x.beginPath(); for (const [a, b] of L) x.lineTo(a, b); x.closePath() }
const plane = (x: C2, s: number, fill: string, edge: string) => { x.beginPath(); x.moveTo(0, -s); x.lineTo(s * 0.72, s * 0.78); x.lineTo(0, s * 0.36); x.lineTo(-s * 0.72, s * 0.78); x.closePath(); x.lineWidth = s * 0.34; x.lineJoin = 'round'; x.strokeStyle = edge; x.stroke(); x.fillStyle = fill; x.fill() }
/** 小地圖：機頭永遠朝上，範圍依目標遠近自動縮放 */
export class MiniMap {
  private R = 700
  draw(x: C2, g: Game, dt: number) {
    const S = 240, m = S / 2, f = g.fl, h = f.heading, s = Math.sin(h), c = Math.cos(h), at = g.goalAt?.() ?? null, d = at ? Math.hypot(at.x - f.pos.x, at.z - f.pos.z) : 500; this.R = damp(this.R, clamp(d * 1.3, 240, 1100), 2.2, dt); const k = (m - 8) / this.R
    const P = (px: number, pz: number): [number, number] => { const a = px - f.pos.x, b = pz - f.pos.z; return [m + (a * c - b * s) * k, m - (a * s + b * c) * k] }, edge = (px: number, pz: number, r: number): [number, number, boolean] => { const [a, b] = P(px, pz), l = Math.hypot(a - m, b - m); return l > r ? [m + (a - m) * r / l, m + (b - m) * r / l, true] : [a, b, false] }
    x.clearRect(0, 0, S, S); x.save(); x.beginPath(); x.arc(m, m, m - 5, 0, 7); x.fillStyle = 'rgba(12,40,54,.80)'; x.fill(); x.clip()
    x.strokeStyle = 'rgba(190,220,230,.16)'; x.lineWidth = 2; const ring = this.R > 520 ? 500 : 100; for (let r = ring; r < this.R; r += ring) { x.beginPath(); x.arc(m, m, r * k, 0, 7); x.stroke() }
    x.fillStyle = '#8f9a72'; x.strokeStyle = '#d9d2a4'; x.lineWidth = 2; poly(x, isle().map(([a, b]) => P(a, b))); x.fill(); x.stroke(); x.fillStyle = '#7f8688'; for (const [a, b, e, q] of CITY) { poly(x, [P(a, b), P(e, b), P(e, q), P(a, q)]); x.fill() }
    x.fillStyle = '#e9eef0'; for (const p of FARM) { const [a, b] = P(p.x, p.z); x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill() } { const [a, b] = P(RIGAT.x, RIGAT.z), q = Math.max(6, 24 * k); x.save(); x.translate(a, b); x.rotate(-h); x.fillStyle = '#ffcf5a'; x.fillRect(-q, -q, q * 2, q * 2); x.restore() }
    const C = g.chart; if (C) { const T = C.cur.x * 60 * C.mins, U = C.cur.z * 60 * C.mins, [a, b] = P(C.lkp.x, C.lkp.z), [e, q] = P(C.lkp.x + T, C.lkp.z + U); x.strokeStyle = '#ff8f78'; x.lineWidth = 3; x.beginPath(); x.moveTo(a, b); x.lineTo(e, q); x.stroke(); x.beginPath(); x.arc(e, q, C.r * k, 0, 7); x.fillStyle = 'rgba(255,110,80,.16)'; x.fill(); x.stroke() }
    x.fillStyle = '#6fe0a0'; for (const v of g.victims) if (v.found && v.state === 'wait') { const [a, b] = P(v.pos.x, v.pos.z); x.beginPath(); x.arc(a, b, 5.5, 0, 7); x.fill() } x.restore()
    x.strokeStyle = 'rgba(230,240,244,.55)'; x.lineWidth = 3; x.beginPath(); x.arc(m, m, m - 5, 0, 7); x.stroke()
    { const [a, b] = edge(0, 0, m - 17); x.fillStyle = '#0c1a21'; x.beginPath(); x.arc(a, b, 14, 0, 7); x.fill(); x.fillStyle = '#ffd98a'; x.beginPath(); x.moveTo(a, b - 11); x.lineTo(a + 11, b - 1); x.lineTo(a + 7, b - 1); x.lineTo(a + 7, b + 9); x.lineTo(a - 7, b + 9); x.lineTo(a - 7, b - 1); x.lineTo(a - 11, b - 1); x.fill() } // 小房子＝基地
    if (at) { const [a, b] = edge(at.x, at.z, m - 15); x.save(); x.translate(a, b); x.rotate(0.7854); x.fillStyle = '#ff8a3c'; x.strokeStyle = '#1a0d04'; x.lineWidth = 3; x.fillRect(-9, -9, 18, 18); x.strokeRect(-9, -9, 18, 18); x.restore() }
    x.font = '700 24px "Microsoft JhengHei",system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; const n = -h, nx = m + Math.sin(n) * (m - 17), ny = m - Math.cos(n) * (m - 17); x.lineWidth = 6; x.strokeStyle = 'rgba(6,16,22,.9)'; x.strokeText('北', nx, ny); x.fillStyle = '#fff'; x.fillText('北', nx, ny); x.save(); x.translate(m, m); plane(x, 17, '#fff', '#0c1a21'); x.restore()
  }
}
/** 大海圖：北方朝上。near＝放大到目前位置附近 */
export function seaMap(x: C2, g: Game, near: boolean, pick = false): (a: number, b: number) => [number, number] {
  const W = x.canvas.width, H = x.canvas.height, f = g.fl.pos, C = pick ? null : g.chart, k = near ? 0.6 : 0.229, ox = near ? (C ? C.lkp.x + C.cur.x * 30 * C.mins : f.x) : pick ? 340 : 230, oz = near ? (C ? C.lkp.z + C.cur.z * 30 * C.mins : f.z) : -290, kx = pick ? Math.max(k, W * 0.40 / 1300) : k, X = (a: number) => W / 2 + (a - ox) * kx, Z = (b: number) => H / 2 - (b - oz) * k
  const T = (t: string, a: number, b: number, c = '#1b3441', px = 27, w = 600) => { x.font = `${w} ${px}px "Microsoft JhengHei",system-ui`; x.lineWidth = 6; x.strokeStyle = 'rgba(217,226,222,.85)'; x.lineJoin = 'round'; x.strokeText(t, a, b); x.fillStyle = c; x.fillText(t, a, b) }
  x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = '#cfdcdb'; x.fillRect(0, 0, W, H); const st = near ? 200 : 500; x.strokeStyle = 'rgba(40,80,95,.20)'; x.lineWidth = 1.5; x.beginPath(); for (let i = -4000; i <= 4000; i += st) { x.moveTo(X(i), 0); x.lineTo(X(i), H); x.moveTo(0, Z(i)); x.lineTo(W, Z(i)) } x.stroke()
  x.strokeStyle = '#6b6847'; x.lineWidth = 3; x.fillStyle = '#c2b98c'; { // 淺水等深線：島、岸、礁石周圍一圈一圈變淡
    const rim = (d: () => void) => { x.save(); x.lineJoin = 'round'; for (const w of [150, 96, 48]) { x.lineWidth = w * (near ? 1.6 : 1); x.strokeStyle = 'rgba(247,250,240,.30)'; d(); x.stroke() } x.restore() }
    rim(() => poly(x, isle().map(([a, b]) => [X(a), Z(b)]))); rim(() => { x.beginPath(); for (const [a, b, e, q] of CITY) x.rect(X(a), Z(q), (e - a) * kx, (q - b) * k) }); rim(() => { x.beginPath(); x.arc(X(-440), Z(560), 6, 0, 7) })
  }
  poly(x, isle().map(([a, b]) => [X(a), Z(b)])); x.fill(); x.stroke(); x.fillStyle = '#b9b3a4'; for (const [a, b, e, q] of CITY) { x.fillRect(X(a), Z(q), (e - a) * kx, (q - b) * k); x.strokeRect(X(a), Z(q), (e - a) * kx, (q - b) * k) }
  const hx = clamp(X(f.x), 26, W - 26), hy = clamp(Z(f.z), 26, H - 26); const tg = pick ? null : g.goalAt?.() ?? null; if (!pick) for (const [n, a, b] of SEAS) if ((Math.abs(X(a) - hx) > 125 || Math.abs(Z(b) - hy) > 78) && !(tg && Math.abs(X(a) - X(tg.x)) < 100 && Math.abs(Z(b) - Z(tg.z)) < 46)) T(n, X(a), Z(b), '#4d7280', near ? 30 : 27) // 名字會被「你在這裡」蓋住就不寫，旁邊的文字會說
  x.strokeStyle = '#1b3441'; x.lineWidth = 3; for (const p of FARM) { const a = X(p.x), b = Z(p.z), r = near ? 13 : 8; x.beginPath(); for (let i = 0; i < 3; i++) { const q = i * 2.0944; x.moveTo(a, b); x.lineTo(a + Math.sin(q) * r, b - Math.cos(q) * r) } x.stroke() } if (!pick) T('離岸風場', X(1130), Z(near ? 440 : 700)); { const r = near ? 18 : 10; x.fillStyle = '#e0a21c'; x.fillRect(X(RIGAT.x) - r, Z(RIGAT.z) - r, r * 2, r * 2); x.strokeRect(X(RIGAT.x) - r, Z(RIGAT.z) - r, r * 2, r * 2) } if (!pick) { T('海神平台', X(RIGAT.x), Z(RIGAT.z) + 36); if (near || Math.hypot(f.x, f.z) > 330) T('基地', X(0), Z(0) - (near ? 76 : 40)) } { const a = X(cx), b = Z(cz) + (near ? 30 : 14); x.fillStyle = '#0c7a4a'; x.fillRect(a - 4, b - 12, 8, 24); x.fillRect(a - 12, b - 4, 24, 8); if (!pick) T('港都醫院', a, b + 32) }
  if (pick) return (a, b) => [X(a) / W, Z(b) / H] // 選任務：只要底圖，圖釘由介面疊上去
  if (g.track.length > 3) { x.strokeStyle = 'rgba(20,90,130,.75)'; x.lineWidth = 4; x.setLineDash([10, 8]); x.beginPath(); for (let i = 0; i < g.track.length; i += 2) x.lineTo(X(g.track[i]), Z(g.track[i + 1])); x.stroke(); x.setLineDash([]) }
  if (C) { const ex = C.lkp.x + C.cur.x * 60 * C.mins, ez = C.lkp.z + C.cur.z * 60 * C.mins, lx = X(C.lkp.x), lz = Z(C.lkp.z); x.strokeStyle = '#b3321c'; x.lineWidth = 4; x.beginPath(); x.moveTo(lx, lz); x.lineTo(X(ex), Z(ez)); x.stroke(); if (near) for (let m = 5; m <= C.mins; m += 5) { const a = X(C.lkp.x + C.cur.x * 60 * m), b = Z(C.lkp.z + C.cur.z * 60 * m); x.beginPath(); x.arc(a, b, 5, 0, 7); x.fillStyle = '#b3321c'; x.fill(); if (m % 10 === 0) T(m + ' 分', a + 30, b + 28, '#8c2613', 24) } x.fillStyle = 'rgba(200,60,30,.14)'; x.beginPath(); x.arc(X(ex), Z(ez), C.r * k, 0, 7); x.fill(); x.stroke(); x.lineWidth = 6; x.beginPath(); x.moveTo(lx - 11, lz - 11); x.lineTo(lx + 11, lz + 11); x.moveTo(lx + 11, lz - 11); x.lineTo(lx - 11, lz + 11); x.stroke(); T('最後座標', lx, lz + 34, '#8c2613') }
  for (const v of g.victims) if (v.found && v.state === 'wait') { x.fillStyle = '#0c7a4a'; x.beginPath(); x.arc(X(v.pos.x), Z(v.pos.z), 9, 0, 7); x.fill() }
  const at = g.goalAt?.() ?? null, a = clamp(X(f.x), 26, W - 26), b = clamp(Z(f.z), 26, H - 26); if (at && !(C && !near)) { const p = clamp(X(at.x), 24, W - 24), q = clamp(Z(at.z), 24, H - 24); x.strokeStyle = 'rgba(214,92,16,.8)'; x.lineWidth = 4; x.setLineDash([4, 9]); x.beginPath(); x.moveTo(a, b); x.lineTo(p, q); x.stroke(); x.setLineDash([]); x.save(); x.translate(p, q); x.rotate(0.7854); x.fillStyle = '#ef6c1a'; x.strokeStyle = '#fff'; x.lineWidth = 4; x.fillRect(-12, -12, 24, 24); x.strokeRect(-12, -12, 24, 24); x.restore(); const dd = Math.hypot(at.x - f.x, at.z - f.z); if (dd > 60) T(far(dd), clamp(p, 90, W - 90), q + (q > H - 80 ? -34 : 38), '#a4420a', 30, 800) }
  x.fillStyle = 'rgba(20,110,190,.18)'; x.beginPath(); x.arc(a, b, 34, 0, 7); x.fill(); x.save(); x.translate(a, b); x.rotate(g.fl.heading); plane(x, 21, '#0f6fc0', '#fff'); x.restore(); const up = b > 110 && !(at && Math.abs(X(at.x) - a) < 130 && Z(at.z) < b && b - Z(at.z) < 90); T('你在這裡', clamp(a, 80, W - 80), b + (up ? -48 : 50), '#0b4f8a', 32, 800)
  x.strokeStyle = '#1b3441'; x.lineWidth = 4; const L = near ? 200 : 500; x.beginPath(); x.moveTo(26, H - 24); x.lineTo(26 + L * k, H - 24); x.stroke(); T(`${L} 公尺`, 26 + L * k / 2, H - 46, '#1b3441', 23); T('北', W - 40, H - 34, '#1b3441', 30, 800); x.beginPath(); x.moveTo(W - 40, H - 84); x.lineTo(W - 30, H - 56); x.lineTo(W - 50, H - 56); x.fillStyle = '#1b3441'; x.fill()
  return (a, b) => [X(a) / W, Z(b) / H]
}
/** 位置說明（給報讀與測試用，畫面上不顯示） */
export function whereText(g: Game): string {
  const f = g.fl.pos, at = g.goalAt?.() ?? null
  const d0 = Math.hypot(f.x, f.z), o = `你在${areaAt(f)}${d0 > 160 ? `，基地在${dirName(Math.atan2(-f.x, -f.z))}方 ${far(d0)}` : ''}`; if (!at) return o; const d = Math.hypot(at.x - f.x, at.z - f.z); return d < 60 ? o + '。目標就在附近' : `${o}。目標在${dirName(Math.atan2(at.x - f.x, at.z - f.z))}方 ${far(d)}`
}
