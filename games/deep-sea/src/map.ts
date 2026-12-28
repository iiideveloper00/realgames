// 海圖：右上角小地圖（船頭朝上）與全海域大海圖（左岸右外海，下方附側面深度圖）
import { HAND } from './hud'
import { ARCH, BASE, FALL, HULL_RATING, ICE, RELIC, STERN, VENT, WRECK, clamp, toMeters, toUnits } from './config'
import { D, height } from './height'
import type { Mk } from './hud'
import { RELAY, V } from './util'
type V3 = ReturnType<typeof V>
interface Reg { x0: number; x1: number; z0: number; z1: number; /** 底圖每單位幾個像素 */ k: number; src: string; im: HTMLImageElement | null }
const bare = (t: string) => t.replace(/\s*[\d,]+ ?m$/, '')
export interface Dot { p: V3; k: Mk['k']; txt: string }
export interface MapView { pos: V3; yaw: number; objs: Dot[]; dots: V3[]; ship: V3; sonar: number; sonarAt: V3; hull: number; way: V3 | null; /** 冰面開口：入口還開著嗎、北側裂口找到了嗎 */ lead: boolean; exit: boolean }
/** 兩張底圖的範圍；圖由 tools/bake.mjs 先畫好（img/map0、map1），遊戲裡不再重畫 */
export const REGS: Reg[] = [{ x0: -116 * D, x1: 116 * D, z0: 42 * D, z1: -455 * D, k: 1.6, src: 'img/map0.webp', im: null }, { x0: 800, x1: 1000, z0: 80, z1: -240, k: 2.6, src: 'img/map1.webp', im: null }]
const F = '"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif'
const RAMP: [number, number[]][] = [[0, [214, 226, 190]], [-6, [176, 219, 196]], [-22, [96, 188, 180]], [-46, [46, 142, 156]], [-90, [30, 106, 134]], [-180, [28, 86, 124]], [-320, [26, 72, 114]], [-460, [22, 58, 100]], [-580, [18, 46, 86]]]
const ramp = (h: number) => { for (let i = 1; i < RAMP.length; i++) if (h > RAMP[i][0]) { const [a, A] = RAMP[i - 1], [b, B] = RAMP[i], t = clamp((h - a) / (b - a)); return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t] } return RAMP[RAMP.length - 1][1] }
const band = (h: number) => (h > -60 ? Math.floor(-h / 10) : 6 + Math.floor((-h - 60) / 40))
/** 等深線底圖（只給烘焙工具用） */
export function paintReg(r: Reg) {
  const w = Math.floor((r.z0 - r.z1) * r.k), H = Math.floor((r.x1 - r.x0) * r.k), d = new Uint8ClampedArray(w * H * 3), e = 1 / r.k
  for (let y = 0; y < H; y++) { const x = r.x0 + y * e; let pb = -1; for (let i = 0; i < w; i++) { const z = r.z0 - i * e, h = height(x, z), hx = height(x + 1.5, z), hz = height(x, z - 1.5), b = band(h), up = y ? band(height(x - e, z)) : b; let [R, G, B] = ramp(h); const sh = clamp(1 + (hx - h) * .16 + (hz - h) * .16, .55, 1.4), ln = (pb >= 0 && b !== pb) || b !== up ? .74 : 1; pb = b; const k = (y * w + i) * 3; d[k] = R * sh * ln; d[k + 1] = G * sh * ln; d[k + 2] = B * sh * ln } }
  return { w, h: H, d }
}
/** 地標：大海圖上永遠看得到名字 */
export const MARKS = [{ zh: '珊瑚礁坡', x: -6, z: -48, y: -24, dy: 0 }, { zh: '海底基地', x: BASE.x, z: BASE.z, y: BASE.floor, dy: 1 }, { zh: '礁緣海拱', x: ARCH.x, z: ARCH.z, y: -44, dy: 1 }, { zh: '福順號遺址', x: RELIC.x, z: RELIC.z, y: RELIC.floor, dy: 1 }, { zh: '福順號後艙', x: STERN.x, z: STERN.z, y: STERN.floor, dy: 1 }, { zh: '永海號沉船', x: WRECK.x, z: WRECK.z, y: WRECK.floor, dy: 1 }, { zh: '鯨落', x: FALL.x, z: FALL.z, y: FALL.floor, dy: 1 }, { zh: '海溝', x: 0, z: -400, y: -330, dy: 0 }, { zh: '熱泉盆地', x: VENT.x, z: VENT.z, y: VENT.floor, dy: 1 }, { zh: '進出口', x: ICE.lead.x, z: ICE.lead.z, y: 0, dy: 1 }, { zh: '冰脊', x: ICE.stuck.x, z: ICE.stuck.z, y: -30, dy: 1 }, { zh: '北側裂口', x: ICE.exit.x, z: ICE.exit.z, y: 0, dy: 1 }]
/** 現在在哪裡 */
export function place(p: V3, ship: V3, floor: number) {
  const n = (x: number, z: number) => Math.hypot(p.x - x, p.z - z)
  if (p.x > 500) return n(ICE.lead.x, ICE.lead.z) < 26 ? '冰間水道' : n(ICE.exit.x, ICE.exit.z) < 22 ? '北側裂口' : n(ICE.stuck.x, ICE.stuck.z) < 24 ? '冰脊' : '海冰底下'
  if (n(-30,-202)<14) return '銅鐘陸棚'
  if (n(64,-392)<14) return '斷艙海溝'
  if (n(ship.x, ship.z) < 20 && p.y > -7) return '磐石號旁'
  if (n(BASE.x, BASE.z) < 24) return '海底基地'; if (n(ARCH.x, ARCH.z) < 28) return '礁緣海拱'; if (n(STERN.x, STERN.z) < 19) return '福順號後艙'; if (n(RELIC.x, RELIC.z) < 28) return '福順號遺址'
  if (n(FALL.x, FALL.z) < 34 && p.y < -110) return '鯨落'; if (n(WRECK.x, WRECK.z) < 46 && p.y < -110) return '永海號沉船'; if (n(VENT.x, VENT.z) < 60 && p.y < -470) return '熱泉盆地'
  if (floor > -62) return '珊瑚礁坡'; if (p.y - floor > 90) return p.z < -300 ? '海溝上方' : '外海'
  return p.z > -170 ? '礁緣陡坡' : p.z > -310 ? '陸棚斜坡' : '海溝'
}

const MK = 48 / 58 /* 小地圖比例：半徑 58 單位 */, GL: Record<string, string> = { s: '<path fill="#fff" d="M1 7.500h14l-2.800 5.500H3.800zM6 2.500h4v5H6z"/>', w: '<path fill="#ff8fb0" d="M8 15L3.300 7.200a4.800 4.800 0 1 1 9.400 0z"/>', o: '<path fill="#ffb648" d="M8 2.500L13.500 8 8 13.500 2.500 8z"/>' }
export class SeaMap {
  private R = REGS; private lbl: HTMLElement; private t = 1; trail: number[] = []; private ice: Path2D[] = []; private cur = -1
  private ro: HTMLElement; private img: HTMLImageElement; private ring: HTMLElement; private gl: HTMLElement[] = []; private dt: HTMLElement[] = []; private cr: HTMLElement[] = []; private le: HTMLElement[] = []; private was = new Map<HTMLElement, string>(); private cn = 0; private lt = 0
  constructor(btn: HTMLElement) {
    // 小地圖全部是疊好的圖層：底圖只算一次，之後只轉動、平移（transform），不重畫也不重新上傳
    const el = (p: HTMLElement, c: string, n = 1, h = '') => Array.from({ length: n }, () => { const e = document.createElement('i'); e.className = c; e.innerHTML = h; p.append(e); return e })
    const m = btn.querySelector('.mm') as HTMLElement; this.lbl = btn.querySelector('span')!; this.ro = el(m, 'ro')[0]; this.img = new Image(); this.img.alt = ''; this.ro.append(this.img); this.le = el(this.ro, 'le', 2); this.cr = el(this.ro, 'cr', 26); el(m, 'fv', 1, '<svg viewBox="0 0 96 96"><path d="M48 48L25 5.900A48 48 0 0 1 71 5.900z" fill="#fff" fill-opacity=".17"/></svg>'); this.ring = el(m, 'rg')[0]; this.dt = el(m, 'dt', 12); this.gl = el(m, 'gl', 7, '<svg viewBox="0 0 16 16"></svg><b></b>'); el(m, 'me', 1, '<svg viewBox="0 0 16 16"><path d="M8 1.500L13.400 14 8 11.200 2.600 14z" fill="#fff" stroke="#04222c" stroke-width="1.600"/></svg>')
    for (const [i, e] of [ICE.lead, ICE.exit].entries()) { const q = new Path2D(); q.ellipse(80 - e.z, e.x - 800, e.rz, e.rx, 0, 0, 7); this.ice.push(q); this.le[i].style.cssText = `width:${e.rz * 2 * MK}px;height:${e.rx * 2 * MK}px;left:${(80 - e.z - e.rz) * MK}px;top:${(e.x - 800 - e.rx) * MK}px` }
  }
  /** 底圖先解碼好 */
  async load() { await Promise.all(this.R.map(async (r) => { const i = new Image(); i.src = r.src; await i.decode().then(() => { r.im = i }, () => 0) /* 底圖壞了就沒有底圖，圖釘照樣能按 */ })) }
  reg(x: number) { return this.R[x > 500 ? 1 : 0] }
  reset() { this.trail = []; this.t = 1; this.lt = 0; for (const c of this.cr) this.set(c, '') }
  /** 記路線：每走 3 單位一點，滿了就抽掉一半 */
  track(p: V3) { const t = this.trail, n = t.length; if (n && Math.hypot(p.x - t[n - 3], p.y - t[n - 2], p.z - t[n - 1]) < 3) return; t.push(p.x, p.y, p.z); if (t.length > 1800) { const o: number[] = []; for (let i = 0; i < t.length; i += 6) o.push(t[i], t[i + 1], t[i + 2]); this.trail = o } }
  private glyph(c: CanvasRenderingContext2D, k: string, x: number, y: number, s: number) { c.beginPath(); if (k === 's') { c.fillStyle = '#fff'; c.moveTo(x - s, y - s * .15); c.lineTo(x + s, y - s * .15); c.lineTo(x + s * .6, y + s * .7); c.lineTo(x - s * .6, y + s * .7); c.closePath(); c.rect(x - s * .25, y - s * .8, s * .5, s * .6) } else if (k === 'w') { c.fillStyle = '#ff8fb0'; c.moveTo(x, y + s); c.lineTo(x - s * .75, y - s * .2); c.arc(x, y - s * .25, s * .75, Math.PI, 0); c.closePath() } else { c.fillStyle = '#ffb648'; c.moveTo(x, y - s); c.lineTo(x + s, y); c.lineTo(x, y + s); c.lineTo(x - s, y); c.closePath() } c.lineWidth = 1.6; c.strokeStyle = 'rgba(2,16,24,.8)'; c.stroke(); c.fill() }
  private arrow(c: CanvasRenderingContext2D, x: number, y: number, a: number, s: number) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(s, 0); c.lineTo(-s * .75, s * .72); c.lineTo(-s * .35, 0); c.lineTo(-s * .75, -s * .72); c.closePath(); c.fillStyle = '#fff'; c.strokeStyle = '#04222c'; c.lineWidth = 2; c.stroke(); c.fill(); c.restore() }

  private set(e: HTMLElement, t: string) { const old = this.was.get(e); if (old === t) return; this.was.set(e, t); if (t) { e.style.transform = t; if (!old) e.style.opacity = '1' } else e.style.opacity = '0' }
  /** 小地圖：自己在正中間，上方就是船頭方向 */
  drawMini(v: MapView, dt: number) {
    const T = this.trail, n0 = T.length; this.track(v.pos); const ri = v.pos.x > 500 ? 1 : 0, r = this.R[ri]; if (ri !== this.cur) { this.cur = ri; this.img.src = r.src; this.img.style.width = (r.z0 - r.z1) * MK + 'px'; this.img.style.height = (r.x1 - r.x0) * MK + 'px'; for (const c of this.cr) this.set(c, '') }
    if (this.trail.length !== n0 && (this.trail.length / 3) % 2 === 0) { const c = this.cr[this.cn = (this.cn + 1) % this.cr.length]; this.set(c, `translate(${((r.z0 - v.pos.z) * MK).toFixed(1)}px,${((v.pos.x - r.x0) * MK).toFixed(1)}px)`) }
    if ((this.t += dt) < .03) return; this.t = 0; const th = v.yaw - Math.PI / 2, co = Math.cos(th), si = Math.sin(th), P = v.pos; this.set(this.ro, `rotate(${th.toFixed(3)}rad) translate(${((P.z - r.z0) * MK).toFixed(1)}px,${((r.x0 - P.x) * MK).toFixed(1)}px)`); if (ri) { this.set(this.le[0], v.lead ? 'none' : ''); this.set(this.le[1], v.exit ? 'none' : '') } else for (const e of this.le) this.set(e, '')
    let x = 0, y = 0; const Q = (p: V3) => { const a = (P.z - p.z) * MK, b = (p.x - P.x) * MK; x = a * co - b * si; y = a * si + b * co }
    if (v.sonar >= 0 && v.sonar < 118) { Q(v.sonarAt); this.set(this.ring, `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(v.sonar * MK / 48).toFixed(3)})`) } else this.set(this.ring, '')
    for (let i = 0; i < this.dt.length; i++) { const p = v.dots[i]; if (!p) { this.set(this.dt[i], ''); continue } Q(p); this.set(this.dt[i], x * x + y * y > 2500 ? '' : `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`) }
    let g = 0; const put = (p: V3, k: 's' | 'w' | 'o') => { const e = this.gl[g++]; if (!e) return; Q(p); const d = Math.sqrt(x * x + y * y); if (d > 40) { x *= 40 / d; y *= 40 / d } if (e.dataset.k !== k) { e.dataset.k = k; e.firstElementChild!.innerHTML = GL[k] } const u = p.y - P.y, a = k === 's' || Math.abs(u) < 12 ? '' : u > 0 ? 'u' : 'd'; if (e.dataset.a !== a) e.dataset.a = a; this.set(e, `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`) }
    let hs = false; for (const o of v.objs) if (o.k === 's') hs = true; if (!hs) put(v.ship, 's'); for (const o of v.objs) if (o.p !== v.way) put(o.p, o.k === 's' ? 's' : 'o'); if (v.way) put(v.way, 'w'); while (g < this.gl.length) this.set(this.gl[g++], '')
    if ((this.lt -= dt) < 0) { this.lt = .4; const n = place(P, v.ship, height(P.x, P.z)); if (this.lbl.textContent !== n) this.lbl.textContent = n }
  }

  /** 碼頭的海圖板：上面俯視、下面側面，圖釘由介面自己放。回傳畫面座標換算與實際高度 */
  board(cv: HTMLCanvasElement, w: number, h: number, hull: number, route: [number, number][]) {
    const r = this.R[0], L = r.z0 - r.z1, B = r.x1 - r.x0, k = Math.min(w / 618, (h - 54) / B), H = B * k, ph = Math.min(92, h - H - 5), hh = Math.round(H + 5 + ph), dp = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d')!, X = (z: number) => (r.z0 - z) * k, Y = (x: number) => (x - r.x0) * k; cv.width = w * dp; cv.height = hh * dp; cv.style.width = w + 'px'; cv.style.height = hh + 'px'; c.setTransform(dp, 0, 0, dp, 0, 0); c.beginPath(); c.roundRect(0, 0, w, H, 12); c.roundRect(0, H + 5, w, ph, 10); c.clip(); c.fillStyle = '#14305f'; c.fillRect(0, 0, w, hh); if (r.im) c.drawImage(r.im, 0, 0, L * k, H)
    c.setLineDash([2, 7]); c.lineCap = 'round'; c.lineWidth = 2.4; c.strokeStyle = 'rgba(255,255,255,.62)'; c.beginPath(); for (const [x, z] of route) c.lineTo(X(z), Y(x)); c.stroke(); c.setLineDash([])
    const y0 = H + 12, low = -590, Z = (y: number) => y0 + Math.pow(clamp(y / low), .62) * (ph - 14), g = c.createLinearGradient(0, H, 0, hh); g.addColorStop(0, '#3aa0ab'); g.addColorStop(.3, '#165a76'); g.addColorStop(1, '#05162a'); c.fillStyle = g; c.fillRect(0, H + 5, w, ph); c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w; x += 2) c.lineTo(x, Z(height(0, r.z0 - x / k))); c.lineTo(w, hh); c.fillStyle = '#16262b'; c.fill(); c.strokeStyle = '#9fb59b'; c.lineWidth = 1.4; c.stroke()
    const lim = -toUnits(HULL_RATING[hull]); if (lim > low) { c.setLineDash([5, 4]); c.strokeStyle = '#ff7a55'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(0, Z(lim)); c.lineTo(w, Z(lim)); c.stroke(); c.setLineDash([]) }
    return { h: hh, top: H, X, Y, Z, c }
  }

  /** 大海圖（遊戲暫停）。點圖可以放標記 */
  open(v: MapView, cb: { close: () => void; way?: (p: V3 | null) => void; /** 還沒取消過標記：手指示範再點一次就拿掉 */ hand: () => boolean }) {
    const r = this.reg(v.pos.x), e = document.createElement('div'); e.className = 'scr mapv'; e.innerHTML = '<div class="mpl"><canvas></canvas><div class="me"><i></i><b>你在這裡</b></div></div><div class="mpr"><h1></h1><p></p><button class="go">繼續</button></div>'; (e.querySelector('.go') as HTMLElement).onclick = cb.close; let out = -1; const off = (t: EventTarget | null) => !(t as Element).closest('.mpl,button'); e.addEventListener('pointerdown', (q) => { out = off(q.target) ? q.pointerId : -1 }); e.addEventListener('pointerup', (q) => { if (out === q.pointerId && off(q.target)) cb.close() }) /* 點海圖外面也會關 */
    const cv = e.querySelector('canvas')!, me = e.querySelector('.me') as HTMLElement, L = r.z0 - r.z1, B = r.x1 - r.x0, PH = 68, GAP = 6, main = r === this.R[0]; let k = 1, way = v.way; const mh = document.createElement('div'); mh.className = 'mh'; mh.innerHTML = HAND; mh.hidden = true; e.querySelector('.mpl')!.append(mh)
    const draw = () => {
      const st = getComputedStyle(e), aw = innerWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight) - 150, ah = innerHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom) - PH - GAP; k = Math.min(aw / L, ah / B); const w = L * k, h = B * k, dp = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d')!; cv.width = w * dp; cv.height = (h + PH + GAP) * dp; cv.style.width = w + 'px'; cv.style.height = h + PH + GAP + 'px'; c.setTransform(dp, 0, 0, dp, 0, 0); const X = (z: number) => (r.z0 - z) * k, Y = (x: number) => (x - r.x0) * k
      if (r.im) c.drawImage(r.im, 0, 0, w, h); if (!main) { c.save(); c.scale(k, k); c.fillStyle = 'rgba(235,250,255,.55)'; if (v.lead) c.fill(this.ice[0]); if (v.exit) c.fill(this.ice[1]); c.restore() }
      const text = (t: string, x: number, y: number, col = '#fff', f = '500 12px', al: CanvasTextAlign = 'center') => { c.font = f + ' ' + F; c.textAlign = al; const tw = c.measureText(t).width / 2; if (al === 'center') x = clamp(x, tw + 4, w - tw - 4); c.lineWidth = 3; c.strokeStyle = 'rgba(2,18,28,.75)'; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y) }
      // 側面圖：沿著現在這條線切開海底。深度刻度與真實深度對應
      const y0 = h + GAP + 4, ph = PH - 6, low = main ? -585 : -78, Z = (y: number) => y0 + clamp(y / low) * ph; c.fillStyle = '#0d3d4e'; c.fillRect(0, h + GAP, w, PH); const g = c.createLinearGradient(0, y0, 0, y0 + ph); g.addColorStop(0, '#2f8fa0'); g.addColorStop(.25, '#14506c'); g.addColorStop(1, '#061a30'); c.fillStyle = g; c.fillRect(0, y0, w, ph + 2)
      c.beginPath(); c.moveTo(0, y0 + ph + 2); for (let x = 0; x <= w; x += 2) c.lineTo(x, Z(height(v.pos.x, r.z0 - x / k))); c.lineTo(w, y0 + ph + 2); c.closePath(); c.fillStyle = '#1b2a2c'; c.fill(); c.strokeStyle = '#a9b79a'; c.lineWidth = 1.4; c.stroke()
      const lim = -toUnits(HULL_RATING[v.hull]); if (lim > low) { c.setLineDash([5, 4]); c.strokeStyle = '#ff6a45'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, Z(lim)); c.lineTo(w, Z(lim)); c.stroke(); c.setLineDash([]); text(`${HULL_RATING[v.hull].toLocaleString()} m`, w - 6, Z(lim) - 3, '#ff9b7d', '11px', 'right') }
      const T = this.trail; for (const s of [0, 1]) { c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.5; c.setLineDash([3, 3]); c.beginPath(); for (let i = 0; i < T.length; i += 3) c.lineTo(X(T[i + 2]), s ? Z(T[i + 1]) : Y(T[i])); c.stroke(); c.setLineDash([]) }
      // 圖示先畫、先佔位；名字依重要程度找空位，擠不下的地標就不寫，字不互相蓋住
      const box: number[][] = [], hit = (q: number[]) => q[0] < 2 || q[2] > w - 2 || q[1] < 2 || q[3] > h - 2 || box.some((o) => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1]), keep = (x: number, y: number, s: number) => box.push([x - s, y - s, x + s, y + s]), sx = X(v.pos.z), sy = Y(v.pos.x)
      const spot = (tw: number, th: number, x: number, y: number, g: number): number[] | null => { for (const [cx, cy] of [[x, y + g + th / 2], [x, y - g - th / 2], [x + g + tw / 2, y], [x - g - tw / 2, y], [x + g + tw / 2, y + g], [x - g - tw / 2, y + g], [x + g + tw / 2, y - g], [x - g - tw / 2, y - g]]) { const q = [cx - tw / 2, cy - th / 2, cx + tw / 2, cy + th / 2]; if (!hit(q)) { box.push(q); return [cx, cy] } } return null }
      const label = (t: string, x: number, y: number, g: number, sub = '') => { c.font = '500 12.5px ' + F; const tw = c.measureText(t).width + 6, q = spot(tw, sub ? 29 : 16, x, y, g); if (!q) return; text(t, q[0], q[1] + (sub ? -2 : 4.5), '#fff', '500 12.5px'); if (sub) text(sub, q[0], q[1] + 11.5, 'rgba(214,240,238,.9)', '11px') }
      const pt = (p: V3, q: string) => { this.glyph(c, q, X(p.z), Y(p.x), 7); keep(X(p.z), Y(p.x), 8); this.glyph(c, q, X(p.z), Z(Math.min(-4, p.y)), 5) }, ob = v.objs.filter((o) => o.k !== 's' && o.p !== way && o.p !== v.way), marks = MARKS.filter((m) => this.reg(m.x) === r && (m.zh !== '北側裂口' || v.exit) && (m.zh !== '進出口' || v.lead))
      for (const m of marks) if (m.dy) { c.fillStyle = 'rgba(255,255,255,.92)'; c.strokeStyle = '#04222c'; c.lineWidth = 1.6; c.beginPath(); c.arc(X(m.z), Y(m.x), 3.4, 0, 7); c.stroke(); c.fill() }
      keep(sx, sy, 12); pt(v.ship, 's'); for (const o of ob) pt(o.p, 'o'); if (way) pt(way, 'w'); this.arrow(c, sx, Z(v.pos.y), 0, 6); this.arrow(c, sx, sy, -v.yaw, 10)
      const at = spot(80, 21, sx, sy, 15) ?? [sx, sy + 27]; me.style.transform = `translate(${sx}px,${sy}px)`; mh.hidden = !cb.hand(); if (!mh.hidden) mh.style.transform = `translate(${way ? X(way.z) : w * .6}px,${way ? Y(way.x) : h * .48}px)`; (me.lastElementChild as HTMLElement).style.cssText = `left:${at[0] - sx}px;top:${at[1] - sy}px`
      label('磐石號', X(v.ship.z), Y(v.ship.x), 9); const seen = new Set<string>(); for (const o of ob) { const n = bare(o.txt); if (!seen.has(n)) { seen.add(n); label(n, X(o.p.z), Y(o.p.x), 9) } } 
      for (const m of marks) label(m.zh, X(m.z), Y(m.x), m.dy ? 6 : 0, m.dy && m.y < -9 ? `${Math.round(toMeters(-m.y)).toLocaleString()} m` : '')
      for (const d of main ? [200, 600, 1200] : [20, 50]) { const y = Z(-toUnits(d)); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, y, 7, 1); text(`${d.toLocaleString()} m`, 10, y + 4, 'rgba(226,244,242,.85)', '11px', 'left') }
    }
    const f = height(v.pos.x, v.pos.z), $ = (q: string) => e.querySelector(q)!; $('h1').textContent = place(v.pos, v.ship, f); $('p').textContent = `${Math.round(toMeters(Math.max(0, -v.pos.y))).toLocaleString()} m`
    const placeWay = cb.way
    if (placeWay) cv.addEventListener('pointerdown', (q) => { const b = cv.getBoundingClientRect(), z = r.z0 - (q.clientX - b.left) / k, x = r.x0 + (q.clientY - b.top) / k; if (x > r.x1) return; way = way && Math.hypot(way.x - x, way.z - z) * k < 40 ? null : V(x, Math.min(-3, height(x, z) + 7), z); placeWay(way); draw() })
    requestAnimationFrame(draw); RELAY.set(e, draw); return e
  }
}
