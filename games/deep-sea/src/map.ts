// 海圖：右上角小地圖（船頭朝上）與全海域大海圖（左岸右外海，下方附側面深度圖）
import { ARCH, BASE, HULL_RATING, ICE, RELIC, VENT, WRECK, clamp, toMeters, toUnits } from './config'
import type { Terrain } from './world'
import type { Mk } from './hud'
import { V } from './util'
type V3 = ReturnType<typeof V>
interface Reg { x0: number; x1: number; z0: number; z1: number; nx: number; nz: number; h: Float32Array; k: number; cv: HTMLCanvasElement; im: ImageData | null; row: number; bm: ImageBitmap | null }
const bare = (t: string) => t.replace(/\s*[\d,]+ ?m$/, '')
export interface Dot { p: V3; k: Mk['k']; txt: string }
export interface MapView { pos: V3; yaw: number; objs: Dot[]; dots: V3[]; ship: V3; sonar: number; sonarAt: V3; hull: number; way: V3 | null; /** 冰面開口：入口還開著嗎、北側裂口找到了嗎 */ lead: boolean; exit: boolean }
const S = 40, N = 28, D = S / N, F = '"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif'
const RAMP: [number, number[]][] = [[0, [214, 226, 190]], [-6, [176, 219, 196]], [-22, [96, 188, 180]], [-46, [46, 142, 156]], [-90, [30, 106, 134]], [-180, [28, 86, 124]], [-320, [26, 72, 114]], [-460, [22, 58, 100]], [-580, [18, 46, 86]]]
const ramp = (h: number) => { for (let i = 1; i < RAMP.length; i++) if (h > RAMP[i][0]) { const [a, A] = RAMP[i - 1], [b, B] = RAMP[i], t = clamp((h - a) / (b - a)); return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t] } return RAMP[RAMP.length - 1][1] }
const band = (h: number) => (h > -60 ? Math.floor(-h / 10) : 6 + Math.floor((-h - 60) / 40))
/** 地標：大海圖上永遠看得到名字 */
export const MARKS = [{ zh: '珊瑚礁坡', x: -6, z: -48, y: -24, dy: 0 }, { zh: '海底基地', x: BASE.x, z: BASE.z, y: BASE.floor, dy: 1 }, { zh: '礁緣海拱', x: ARCH.x, z: ARCH.z, y: -44, dy: 1 }, { zh: '福順號遺址', x: RELIC.x, z: RELIC.z, y: RELIC.floor, dy: 1 }, { zh: '永海號沉船', x: WRECK.x, z: WRECK.z, y: WRECK.floor, dy: 1 }, { zh: '海溝', x: 0, z: -400, y: -330, dy: 0 }, { zh: '熱泉盆地', x: VENT.x, z: VENT.z, y: VENT.floor, dy: 1 }, { zh: '進出口', x: ICE.lead.x, z: ICE.lead.z, y: 0, dy: 1 }, { zh: '冰脊', x: ICE.stuck.x, z: ICE.stuck.z, y: -30, dy: 1 }, { zh: '北側裂口', x: ICE.exit.x, z: ICE.exit.z, y: 0, dy: 1 }]
/** 現在在哪裡 */
export function place(p: V3, ship: V3, floor: number) {
  const n = (x: number, z: number) => Math.hypot(p.x - x, p.z - z)
  if (p.x > 500) return n(ICE.lead.x, ICE.lead.z) < 26 ? '冰間水道' : n(ICE.exit.x, ICE.exit.z) < 22 ? '北側裂口' : n(ICE.stuck.x, ICE.stuck.z) < 24 ? '冰脊' : '海冰底下'
  if (n(ship.x, ship.z) < 20 && p.y > -7) return '磐石號旁'
  if (n(BASE.x, BASE.z) < 24) return '海底基地'; if (n(ARCH.x, ARCH.z) < 28) return '礁緣海拱'; if (n(RELIC.x, RELIC.z) < 28) return '福順號遺址'
  if (n(WRECK.x, WRECK.z) < 46 && p.y < -110) return '永海號沉船'; if (n(VENT.x, VENT.z) < 60 && p.y < -470) return '熱泉盆地'
  if (floor > -62) return '珊瑚礁坡'; if (p.y - floor > 90) return p.z < -300 ? '海溝上方' : '外海'
  return p.z > -170 ? '礁緣陡坡' : p.z > -310 ? '陸棚斜坡' : '海溝'
}

export class SeaMap {
  private R: Reg[]; private mini: HTMLCanvasElement; private g: CanvasRenderingContext2D; private lbl: HTMLElement; private t = 1; trail: number[] = []; private ice: Path2D[] = []
  constructor(terrain: Terrain, btn: HTMLElement) {
    this.mini = btn.querySelector('canvas')!; this.g = this.mini.getContext('2d')!; this.lbl = btn.querySelector('span')!
    const mk = (x0: number, x1: number, z0: number, z1: number, k: number): Reg => { const nx = Math.round((x1 - x0) / D) + 1, nz = Math.round((z0 - z1) / D) + 1, cv = document.createElement('canvas'); cv.width = (z0 - z1) * k; cv.height = (x1 - x0) * k; return { x0, x1, z0, z1, nx, nz, h: new Float32Array(nx * nz), k, cv, im: null, row: 0, bm: null } }
    this.R = [mk(-116 * D, 116 * D, 42 * D, -455 * D, 1.6), mk(800, 1000, 80, -240, 2.6)]
    // 地形網格已經算過高度，直接抄過來
    for (const c of terrain.chunks) { const ox = c.x - S / 2, oz = c.z - S / 2, a = c.m.geometry.attributes.position.array; for (const r of this.R) { if (ox > r.x1 || ox + S < r.x0 || oz > r.z0 || oz + S < r.z1) continue; const ix = Math.round((ox - r.x0) / D), iz = Math.round((r.z0 - oz) / D); for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const u = ix + i, w = iz - j; if (u >= 0 && w >= 0 && u < r.nx && w < r.nz) r.h[u * r.nz + w] = a[(j * (N + 1) + i) * 3 + 1] } } }
    for (const e of [ICE.lead, ICE.exit]) { const p = new Path2D(); p.ellipse(80 - e.z, e.x - 800, e.rz, e.rx, 0, 0, 7); this.ice.push(p) }
  }
  reg(x: number) { return this.R[x > 500 ? 1 : 0] }
  floor(r: Reg, x: number, z: number) { const u = clamp((r.z0 - z) / D, 0, r.nz - 1.01), v = clamp((x - r.x0) / D, 0, r.nx - 1.01), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * r.nz + i, h = r.h; return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + r.nz] * (1 - a) + h[k + r.nz + 1] * a) * b }
  /** 分批把等深線地圖畫好，一次最多 ms 毫秒，不讓畫面頓一下 */
  build(ms: number, only?: Reg) {
    const t0 = performance.now(); for (const r of only ? [only] : this.R) { const w = r.cv.width, H = r.cv.height, c = r.cv.getContext('2d')!; if (r.row >= H && !r.im) continue; r.im ??= c.createImageData(w, H); const d = r.im.data, e = 1 / r.k
      while (r.row < H) { const y = r.row++, x = r.x0 + y * e; let pb = -1; for (let i = 0; i < w; i++) { const z = r.z0 - i * e, h = this.floor(r, x, z), hx = this.floor(r, x + 1.5, z), hz = this.floor(r, x, z - 1.5), b = band(h), up = y ? band(this.floor(r, x - e, z)) : b; let [R, G, B] = ramp(h); const sh = clamp(1 + (hx - h) * .16 + (hz - h) * .16, .55, 1.4), ln = (pb >= 0 && b !== pb) || b !== up ? .74 : 1; pb = b; const k = (y * w + i) * 4; R *= sh * ln; G *= sh * ln; B *= sh * ln; d[k] = R; d[k + 1] = G; d[k + 2] = B; d[k + 3] = 255 } if (ms && r.row < H && performance.now() - t0 > ms) return }
      c.putImageData(r.im, 0, 0); r.im = null; void createImageBitmap(r.cv).then((b) => (r.bm = b)).catch(() => 0) }
  }
  reset() { this.trail = []; this.t = 1 }
  /** 記路線：每走 3 單位一點，滿了就抽掉一半 */
  track(p: V3) { const t = this.trail, n = t.length; if (n && Math.hypot(p.x - t[n - 3], p.y - t[n - 2], p.z - t[n - 1]) < 3) return; t.push(p.x, p.y, p.z); if (t.length > 1800) { const o: number[] = []; for (let i = 0; i < t.length; i += 6) o.push(t[i], t[i + 1], t[i + 2]); this.trail = o } }
  private glyph(c: CanvasRenderingContext2D, k: string, x: number, y: number, s: number) { c.beginPath(); if (k === 's') { c.fillStyle = '#fff'; c.moveTo(x - s, y - s * .15); c.lineTo(x + s, y - s * .15); c.lineTo(x + s * .6, y + s * .7); c.lineTo(x - s * .6, y + s * .7); c.closePath(); c.rect(x - s * .25, y - s * .8, s * .5, s * .6) } else if (k === 'w') { c.fillStyle = '#ff8fb0'; c.moveTo(x, y + s); c.lineTo(x - s * .75, y - s * .2); c.arc(x, y - s * .25, s * .75, Math.PI, 0); c.closePath() } else { c.fillStyle = '#ffb648'; c.moveTo(x, y - s); c.lineTo(x + s, y); c.lineTo(x, y + s); c.lineTo(x - s, y); c.closePath() } c.lineWidth = 1.6; c.strokeStyle = 'rgba(2,16,24,.8)'; c.stroke(); c.fill() }
  private arrow(c: CanvasRenderingContext2D, x: number, y: number, a: number, s: number) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(s, 0); c.lineTo(-s * .75, s * .72); c.lineTo(-s * .35, 0); c.lineTo(-s * .75, -s * .72); c.closePath(); c.fillStyle = '#fff'; c.strokeStyle = '#04222c'; c.lineWidth = 2; c.stroke(); c.fill(); c.restore() }

  /** 小地圖：自己在正中間，上方就是船頭方向 */
  drawMini(v: MapView, dt: number) {
    this.build(1, this.reg(v.pos.x)); this.track(v.pos); if ((this.t += dt) < .05) return; this.t = 0
    const cs = 96, dp = Math.min(2, devicePixelRatio || 1), px = Math.round(cs * dp), m = this.mini, c = this.g; if (m.width !== px) m.width = m.height = px
    const r = this.reg(v.pos.x), C = cs / 2, k = C / 58, th = v.yaw - Math.PI / 2, co = Math.cos(th), si = Math.sin(th), Q = (x: number, z: number): [number, number] => { const a = -(z - v.pos.z) * k, b = (x - v.pos.x) * k; return [C + a * co - b * si, C + a * si + b * co] }
    c.setTransform(dp, 0, 0, dp, 0, 0); c.fillStyle = '#0b3340'; c.fillRect(0, 0, cs, cs)
    c.save(); c.translate(C, C); c.rotate(th); c.scale(k, k); c.translate(v.pos.z - r.z0, r.x0 - v.pos.x); if (r.row >= r.cv.height && !r.im) c.drawImage(r.bm ?? r.cv, 0, 0, r.z0 - r.z1, r.x1 - r.x0); if (r === this.R[1]) { c.fillStyle = 'rgba(235,250,255,.5)'; if (v.lead) c.fill(this.ice[0]); if (v.exit) c.fill(this.ice[1]) } c.restore()
    // 視野、聲納波、走過的路
    c.fillStyle = 'rgba(255,255,255,.17)'; c.beginPath(); c.moveTo(C, C); c.arc(C, C, C, -Math.PI / 2 - .5, -Math.PI / 2 + .5); c.fill(); const T = this.trail; if (T.length > 6) { c.strokeStyle = 'rgba(255,255,255,.42)'; c.lineWidth = 1.2; c.beginPath(); for (let i = Math.max(0, T.length - 90); i < T.length; i += 3) { const [x, y] = Q(T[i], T[i + 2]); c.lineTo(x, y) } c.stroke() }
    if (v.sonar >= 0) { const [x, y] = Q(v.sonarAt.x, v.sonarAt.z); c.strokeStyle = 'rgba(123,232,212,.75)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, v.sonar * k, 0, 7); c.stroke() }
    for (const p of v.dots) { const [x, y] = Q(p.x, p.z); c.fillStyle = '#7be8d4'; c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill() }
    const put = (p: V3, g: string) => { let [x, y] = Q(p.x, p.z); const d = Math.hypot(x - C, y - C), L = C - 8; if (d > L) { x = C + (x - C) * L / d; y = C + (y - C) * L / d } this.glyph(c, g, x, y, g === 's' ? 6 : 5.5); const e = p.y - v.pos.y; if (g !== 's' && Math.abs(e) > 12) { const s = e > 0 ? -1 : 1, o = y + s * 8.5; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 3, o); c.lineTo(x + 3, o); c.lineTo(x, o + s * 3.5); c.fill() } }
    if (!v.objs.some((o) => o.k === 's')) put(v.ship, 's'); for (const o of v.objs) if (o.p !== v.way) put(o.p, o.k === 's' ? 's' : 'o'); if (v.way) put(v.way, 'w'); this.arrow(c, C, C, -Math.PI / 2, 7.5)
    const n = place(v.pos, v.ship, this.floor(r, v.pos.x, v.pos.z)); if (this.lbl.textContent !== n) this.lbl.textContent = n
  }

  /** 載入時把小地圖會用到的畫法各畫一次（畫在暖機盒子裡的畫布上），第一次打開小地圖才不會停。n＝第幾次 */
  warm(m: HTMLCanvasElement, im: CanvasImageSource) {
    const cs = 96, dp = Math.min(2, devicePixelRatio || 1); if (!m.dataset.w) { m.width = m.height = Math.round(cs * dp); m.dataset.w = '1' } const c = m.getContext('2d')!; c.setTransform(dp, 0, 0, dp, 0, 0); c.fillStyle = '#0b3340'; c.fillRect(0, 0, cs, cs); c.save(); c.translate(48, 48); c.rotate(.7); c.scale(.8, .8); c.drawImage(im, -90, -80, 170, 170); c.fillStyle = 'rgba(235,250,255,.5)'; c.fill(this.ice[0]); c.restore()
    c.fillStyle = 'rgba(255,255,255,.17)'; c.beginPath(); c.moveTo(48, 48); c.arc(48, 48, 48, -2, -1); c.fill(); c.strokeStyle = 'rgba(255,255,255,.42)'; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < 12; i++) c.lineTo(20 + i * 4, 60 + Math.sin(i) * 9); c.stroke(); c.strokeStyle = 'rgba(123,232,212,.75)'; c.lineWidth = 2; c.beginPath(); c.arc(40, 50, 26, 0, 7); c.stroke(); c.fillStyle = '#7be8d4'; c.beginPath(); c.arc(30, 30, 2.5, 0, 7); c.fill(); this.glyph(c, 's', 60, 20, 6); this.glyph(c, 'w', 70, 40, 5.5); this.glyph(c, 'o', 24, 70, 5.5); this.arrow(c, 48, 48, -1.57, 7.5);
  }
  /** 碼頭的海圖板：上面俯視、下面側面，圖釘由介面自己放。回傳畫面座標換算與實際高度 */
  board(cv: HTMLCanvasElement, w: number, h: number, hull: number, route: [number, number][]) {
    const r = this.R[0]; this.build(0, r); const L = r.z0 - r.z1, B = r.x1 - r.x0, k = Math.min(w / 618, (h - 54) / B), H = B * k, ph = Math.min(92, h - H - 5), hh = Math.round(H + 5 + ph), dp = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d')!, X = (z: number) => (r.z0 - z) * k, Y = (x: number) => (x - r.x0) * k; cv.width = w * dp; cv.height = hh * dp; cv.style.width = w + 'px'; cv.style.height = hh + 'px'; c.setTransform(dp, 0, 0, dp, 0, 0); c.beginPath(); c.roundRect(0, 0, w, H, 12); c.roundRect(0, H + 5, w, ph, 10); c.clip(); c.fillStyle = '#14305f'; c.fillRect(0, 0, w, hh); c.drawImage(r.cv, 0, 0, L * k, H)
    c.setLineDash([2, 7]); c.lineCap = 'round'; c.lineWidth = 2.4; c.strokeStyle = 'rgba(255,255,255,.62)'; c.beginPath(); for (const [x, z] of route) c.lineTo(X(z), Y(x)); c.stroke(); c.setLineDash([])
    const y0 = H + 12, low = -590, Z = (y: number) => y0 + Math.pow(clamp(y / low), .62) * (ph - 14), g = c.createLinearGradient(0, H, 0, hh); g.addColorStop(0, '#3aa0ab'); g.addColorStop(.3, '#165a76'); g.addColorStop(1, '#05162a'); c.fillStyle = g; c.fillRect(0, H + 5, w, ph); c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w; x += 2) c.lineTo(x, Z(this.floor(r, 0, r.z0 - x / k))); c.lineTo(w, hh); c.fillStyle = '#16262b'; c.fill(); c.strokeStyle = '#9fb59b'; c.lineWidth = 1.4; c.stroke()
    const lim = -toUnits(HULL_RATING[hull]); if (lim > low) { c.setLineDash([5, 4]); c.strokeStyle = '#ff7a55'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(0, Z(lim)); c.lineTo(w, Z(lim)); c.stroke(); c.setLineDash([]) }
    return { h: hh, top: H, X, Y, Z, c }
  }

  /** 大海圖（遊戲暫停）。點圖可以放標記 */
  open(v: MapView, cb: { close: () => void; way: (p: V3 | null) => void }) {
    const r = this.reg(v.pos.x); this.build(0, r); const e = document.createElement('div'); e.className = 'scr mapv'; e.innerHTML = '<div class="mpl"><canvas></canvas><div class="me"><i></i><b>你在這裡</b></div></div><div class="mpr"><h1></h1><p></p><button class="go">繼續</button></div>'; (e.querySelector('.go') as HTMLElement).onclick = cb.close; let out = -1; const off = (t: EventTarget | null) => !(t as Element).closest('.mpl,button'); e.addEventListener('pointerdown', (q) => { out = off(q.target) ? q.pointerId : -1 }); e.addEventListener('pointerup', (q) => { if (out === q.pointerId && off(q.target)) cb.close() }) /* 點海圖外面也會關 */
    const cv = e.querySelector('canvas')!, me = e.querySelector('.me') as HTMLElement, L = r.z0 - r.z1, B = r.x1 - r.x0, PH = 68, GAP = 6, main = r === this.R[0]; let k = 1, way = v.way
    const draw = () => {
      const st = getComputedStyle(e), aw = innerWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight) - 150, ah = innerHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom) - PH - GAP; k = Math.min(aw / L, ah / B); const w = L * k, h = B * k, dp = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d')!; cv.width = w * dp; cv.height = (h + PH + GAP) * dp; cv.style.width = w + 'px'; cv.style.height = h + PH + GAP + 'px'; c.setTransform(dp, 0, 0, dp, 0, 0); const X = (z: number) => (r.z0 - z) * k, Y = (x: number) => (x - r.x0) * k
      c.drawImage(r.cv, 0, 0, w, h); if (!main) { c.save(); c.scale(k, k); c.fillStyle = 'rgba(235,250,255,.55)'; if (v.lead) c.fill(this.ice[0]); if (v.exit) c.fill(this.ice[1]); c.restore() }
      const text = (t: string, x: number, y: number, col = '#fff', f = '500 12px', al: CanvasTextAlign = 'center') => { c.font = f + ' ' + F; c.textAlign = al; const tw = c.measureText(t).width / 2; if (al === 'center') x = clamp(x, tw + 4, w - tw - 4); c.lineWidth = 3; c.strokeStyle = 'rgba(2,18,28,.75)'; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y) }
      // 側面圖：沿著現在這條線切開海底。深度刻度與真實深度對應
      const y0 = h + GAP + 4, ph = PH - 6, low = main ? -585 : -78, Z = (y: number) => y0 + clamp(y / low) * ph; c.fillStyle = '#0d3d4e'; c.fillRect(0, h + GAP, w, PH); const g = c.createLinearGradient(0, y0, 0, y0 + ph); g.addColorStop(0, '#2f8fa0'); g.addColorStop(.25, '#14506c'); g.addColorStop(1, '#061a30'); c.fillStyle = g; c.fillRect(0, y0, w, ph + 2)
      c.beginPath(); c.moveTo(0, y0 + ph + 2); for (let x = 0; x <= w; x += 2) c.lineTo(x, Z(this.floor(r, v.pos.x, r.z0 - x / k))); c.lineTo(w, y0 + ph + 2); c.closePath(); c.fillStyle = '#1b2a2c'; c.fill(); c.strokeStyle = '#a9b79a'; c.lineWidth = 1.4; c.stroke()
      const lim = -toUnits(HULL_RATING[v.hull]); if (lim > low) { c.setLineDash([5, 4]); c.strokeStyle = '#ff6a45'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, Z(lim)); c.lineTo(w, Z(lim)); c.stroke(); c.setLineDash([]); text(`${HULL_RATING[v.hull].toLocaleString()} m`, w - 6, Z(lim) - 3, '#ff9b7d', '11px', 'right') }
      const T = this.trail; for (const s of [0, 1]) { c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.5; c.setLineDash([3, 3]); c.beginPath(); for (let i = 0; i < T.length; i += 3) c.lineTo(X(T[i + 2]), s ? Z(T[i + 1]) : Y(T[i])); c.stroke(); c.setLineDash([]) }
      // 圖示先畫、先佔位；名字依重要程度找空位，擠不下的地標就不寫，字不互相蓋住
      const box: number[][] = [], hit = (q: number[]) => q[0] < 2 || q[2] > w - 2 || q[1] < 2 || q[3] > h - 2 || box.some((o) => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1]), keep = (x: number, y: number, s: number) => box.push([x - s, y - s, x + s, y + s]), sx = X(v.pos.z), sy = Y(v.pos.x)
      const spot = (tw: number, th: number, x: number, y: number, g: number): number[] | null => { for (const [cx, cy] of [[x, y + g + th / 2], [x, y - g - th / 2], [x + g + tw / 2, y], [x - g - tw / 2, y], [x + g + tw / 2, y + g], [x - g - tw / 2, y + g], [x + g + tw / 2, y - g], [x - g - tw / 2, y - g]]) { const q = [cx - tw / 2, cy - th / 2, cx + tw / 2, cy + th / 2]; if (!hit(q)) { box.push(q); return [cx, cy] } } return null }
      const label = (t: string, x: number, y: number, g: number, sub = '') => { c.font = '500 12.5px ' + F; const tw = c.measureText(t).width + 6, q = spot(tw, sub ? 29 : 16, x, y, g); if (!q) return; text(t, q[0], q[1] + (sub ? -2 : 4.5), '#fff', '500 12.5px'); if (sub) text(sub, q[0], q[1] + 11.5, 'rgba(214,240,238,.9)', '11px') }
      const pt = (p: V3, q: string) => { this.glyph(c, q, X(p.z), Y(p.x), 7); keep(X(p.z), Y(p.x), 8); this.glyph(c, q, X(p.z), Z(Math.min(-4, p.y)), 5) }, ob = v.objs.filter((o) => o.k !== 's' && o.p !== way && o.p !== v.way), marks = MARKS.filter((m) => this.reg(m.x) === r && (m.zh !== '北側裂口' || v.exit) && (m.zh !== '進出口' || v.lead))
      for (const m of marks) if (m.dy) { c.fillStyle = 'rgba(255,255,255,.92)'; c.strokeStyle = '#04222c'; c.lineWidth = 1.6; c.beginPath(); c.arc(X(m.z), Y(m.x), 3.4, 0, 7); c.stroke(); c.fill() }
      keep(sx, sy, 12); pt(v.ship, 's'); for (const o of ob) pt(o.p, 'o'); if (way) pt(way, 'w'); this.arrow(c, sx, Z(v.pos.y), 0, 6); this.arrow(c, sx, sy, -v.yaw, 10)
      const at = spot(80, 21, sx, sy, 15) ?? [sx, sy + 27]; me.style.transform = `translate(${sx}px,${sy}px)`; (me.lastElementChild as HTMLElement).style.cssText = `left:${at[0] - sx}px;top:${at[1] - sy}px`
      label('磐石號', X(v.ship.z), Y(v.ship.x), 9); const seen = new Set<string>(); for (const o of ob) { const n = bare(o.txt); if (!seen.has(n)) { seen.add(n); label(n, X(o.p.z), Y(o.p.x), 9) } } 
      for (const m of marks) label(m.zh, X(m.z), Y(m.x), m.dy ? 6 : 0, m.dy && m.y < -9 ? `${Math.round(toMeters(-m.y)).toLocaleString()} m` : '')
      for (const d of main ? [200, 600, 1200] : [20, 50]) { const y = Z(-toUnits(d)); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, y, 7, 1); text(`${d.toLocaleString()} m`, 10, y + 4, 'rgba(226,244,242,.85)', '11px', 'left') }
    }
    const f = this.floor(r, v.pos.x, v.pos.z), $ = (q: string) => e.querySelector(q)!; $('h1').textContent = place(v.pos, v.ship, f); $('p').textContent = `${Math.round(toMeters(Math.max(0, -v.pos.y))).toLocaleString()} m`
    cv.addEventListener('pointerdown', (q) => { const b = cv.getBoundingClientRect(), z = r.z0 - (q.clientX - b.left) / k, x = r.x0 + (q.clientY - b.top) / k; if (x > r.x1) return; way = way && Math.hypot(way.x - x, way.z - z) * k < 26 ? null : V(x, Math.min(-3, this.floor(r, x, z) + 7), z); cb.way(way); draw() }); requestAnimationFrame(draw); addEventListener('resize', function rs() { if (!e.isConnected) { removeEventListener('resize', rs); return } draw() }); return e
  }
}
