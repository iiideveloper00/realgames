import { heightAt } from '../world/terrain'
import { thermals } from '../world/wind'
import { FALCON, I } from './icons'
import { clamp } from '../core/math'

/** 地圖：北邊朝上，x 往東、z 往南；底圖 1024 格涵蓋 8192 公尺 */
const HALF = 4096, PX = 8, SEA = '#5f8a99'
type Icon = keyof typeof I
export interface Pin { x: number; z: number; kind: Icon; name: string }
export interface MapState { you: { x: number; z: number; a: number } | null; nest: { x: number; z: number }; radius: number; target: Pin | null; pins: Pin[]; trail: number[] }

// r：這個地方大約多大；sea：字畫在海上
const PLACES: { n: string; x: number; z: number; r: number; k?: 'sea' | 'big' }[] = [
  { n: '西海', x: -3050, z: -250, r: 1e4, k: 'sea' }, { n: '北礁', x: -2150, z: -1640, r: 420, k: 'sea' }, { n: '鷗礁', x: -2260, z: -470, r: 380, k: 'sea' }, { n: '南礁', x: -2110, z: 1240, r: 420, k: 'sea' }, { n: '雙礁', x: -1980, z: 2360, r: 420, k: 'sea' },
  { n: '巢崖', x: -1290, z: -190, r: 330 }, { n: '北崖', x: -1640, z: -1500, r: 900 }, { n: '長風草原', x: -1050, z: -2950, r: 1000, k: 'big' }, { n: '崖頂草坡', x: -820, z: -900, r: 620 },
  { n: '河口', x: -1230, z: 440, r: 330 }, { n: '背風林', x: -640, z: 330, r: 520 }, { n: '溼草地', x: -480, z: 900, r: 520 }, { n: '河谷', x: 300, z: 700, r: 640 }, { n: '深谷', x: 560, z: 120, r: 620 },
  { n: '雲杉林', x: 150, z: -1500, r: 1000, k: 'big' }, { n: '南崖', x: -1370, z: 2200, r: 800 }, { n: '南岸森林', x: 80, z: 2350, r: 1150, k: 'big' }, { n: '東谷', x: 2050, z: 220, r: 900 }, { n: '赤楊坡', x: 1350, z: 880, r: 800 },
  { n: '雪冠嶺', x: 2250, z: -2100, r: 1500, k: 'big' }, { n: '白脊山', x: 2650, z: 1900, r: 1500, k: 'big' }, { n: '北林', x: 700, z: -3150, r: 900 },
]
/** 現在這個位置叫什麼 */
export function placeAt(x: number, z: number) {
  const sea = heightAt(x, z) < 0 && x < -1150; let b = sea ? '西海' : '荒野', bd = sea ? 1 : 9
  for (const p of PLACES) { if ((p.k === 'sea') !== sea || p.r > 5e3) continue; const d = Math.hypot(p.x - x, p.z - z) / p.r; if (d < bd) { bd = d; b = p.n } }
  return b
}
const icons = new Map<string, HTMLImageElement>()
function icon(k: Icon, c: string) {
  let e = icons.get(k + c); if (!e) { e = new Image(); e.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(I[k].replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" ').replace(/currentColor/g, c)); icons.set(k + c, e) } return e
}
const TINT: Partial<Record<Icon, string>> = { nest: '#ffd9a0', prey: '#ffd9a0', eagle: '#ffb08a', mate: '#d6f5e2', family: '#d6f5e2' }
function disc(g: CanvasRenderingContext2D, x: number, y: number, r: number, k: Icon, hot = false) {
  const c = TINT[k] ?? '#ffffff', e = icon(k, c); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#0b1620d8'; g.fill(); g.lineWidth = hot ? 2.2 : 1.3; g.strokeStyle = hot ? '#ffd9a0' : c; g.stroke(); if (e.complete && e.naturalWidth) g.drawImage(e, x - r * .72, y - r * .72, r * 1.44, r * 1.44)
}
/** 你：俯視的隼，頭朝飛行方向 */
const BIRD = new Path2D(FALCON)
function you(g: CanvasRenderingContext2D, x: number, y: number, a: number, s: number) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.translate(-12, -12); g.lineJoin = 'round'; g.lineWidth = 3.4; g.strokeStyle = '#0b1620'; g.stroke(BIRD); g.fillStyle = '#fff'; g.fill(BIRD); g.restore() }

export class GameMap {
  isOpen = false
  private img = new Image(); private cv!: HTMLCanvasElement; private g!: CanvasRenderingContext2D; private box!: HTMLElement; private lastT = -1; private name = ''
  private cx = 0; private cz = 0; private k = .1; private raf = 0
  constructor() { this.img.decoding = 'async'; this.img.src = './tex/map.webp'; for (const k of ['nest', 'prey', 'flock', 'eagle', 'mate', 'swarm', 'thermal', 'family'] as Icon[]) icon(k, TINT[k] ?? '#ffffff') }

  /** 飛行中的小地圖：前進方向朝上 */
  mount(box: HTMLElement) { this.box = box; this.cv = box.querySelector('canvas')!; this.g = this.cv.getContext('2d')! }
  mini(s: MapState, t: number) {
    if (!s.you || Math.abs(t - this.lastT) < .07) return; this.lastT = t
    const cv = this.cv, w = cv.clientWidth || (t < 0 ? 92 : 0); if (!w) return; const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * dpr); if (cv.width !== W) cv.width = cv.height = W
    const g = this.g, c = w / 2, R = c - 1.5, a = s.you.a, m = R / 560, px = s.you.x, pz = s.you.z; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, w)
    g.save(); g.beginPath(); g.arc(c, c, R, 0, 7); g.clip(); g.fillStyle = SEA; g.fillRect(0, 0, w, w); g.translate(c, c); g.rotate(-a); g.save(); g.scale(m * PX, m * PX); if (this.img.complete && this.img.naturalWidth) g.drawImage(this.img, -(px + HALF) / PX, -(pz + HALF) / PX, 1024, 1024); g.restore()
    g.beginPath(); g.setLineDash([5, 4]); g.lineWidth = 1.6; g.strokeStyle = '#ffb27acc'; g.arc((s.nest.x - px) * m, (s.nest.z - pz) * m, s.radius * m, 0, 7); g.stroke(); g.setLineDash([])
    this.path(g, s.trail, (x, z) => [(x - px) * m, (z - pz) * m], 1.4); g.restore()
    const sn = Math.sin(-a), cs = Math.cos(-a), at = (x: number, z: number, lim: number) => { const dx = (x - px) * m, dz = (z - pz) * m; let u = dx * cs - dz * sn, v = dx * sn + dz * cs; const d = Math.hypot(u, v), f = d > lim ? lim / d : 1; return [c + u * f, c + v * f, d > lim ? 1 : 0] }
    for (const q of thermals) { const [x, y, o] = at(q.x, q.z, R - 7); if (!o) { g.globalAlpha = .9; disc(g, x, y, 6.5, 'thermal'); g.globalAlpha = 1 } }
    for (const p of s.pins) { const [x, y, o] = at(p.x, p.z, R - 8); if (!o) disc(g, x, y, 7, p.kind) }
    { const [x, y] = at(s.nest.x, s.nest.z, R - 8); if (Math.hypot(x - c, y - c) > 10) disc(g, x, y, 8, 'nest') }
    if (s.target && s.target.kind !== 'nest') { const [x, y] = at(s.target.x, s.target.z, R - 9); disc(g, x, y, 9, s.target.kind, true) }
    g.beginPath(); g.arc(c, c, R, 0, 7); g.lineWidth = 1.6; g.strokeStyle = '#ffffffb0'; g.stroke()
    const nx = c + Math.sin(-a) * (R - 8), ny = c - Math.cos(-a) * (R - 8); g.beginPath(); g.arc(nx, ny, 6.5, 0, 7); g.fillStyle = '#fff'; g.fill(); g.fillStyle = '#16222e'; g.font = '700 10px "Noto Sans TC","Microsoft JhengHei",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('北', nx, ny + .5)
    you(g, c, c, 0, .92)
    const n = placeAt(px, pz); if (n !== this.name) { this.name = n; const b = this.box.querySelector('b')!; b.textContent = n; b.classList.remove('nw'); void b.offsetWidth; b.classList.add('nw') }   // 換地方時閃一下地名就收起來
  }
  private path(g: CanvasRenderingContext2D, t: number[], f: (x: number, z: number) => number[], r: number) { g.fillStyle = '#ffffff'; for (let i = 0; i < t.length; i += 2) { const [x, y] = f(t[i], t[i + 1]); g.globalAlpha = .25 + .6 * i / t.length; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() } g.globalAlpha = 1 }

  /** 整張地圖：北邊朝上，可以拖動和縮放 */
  open(p: HTMLElement, s: MapState) {
    this.isOpen = true; const cv = p.querySelector('canvas')!, g = cv.getContext('2d')!, u = s.you, P = new Map<number, [number, number]>(); let gap = 0, moved = true
    const fit = () => { const pts = [s.nest, ...(u ? [u] : []), ...(s.target ? [s.target] : [])], x0 = Math.min(...pts.map(q => q.x)), x1 = Math.max(...pts.map(q => q.x)), z0 = Math.min(...pts.map(q => q.z)), z1 = Math.max(...pts.map(q => q.z)); this.k = clamp(Math.min(innerWidth * .5 / (x1 - x0 + 1), innerHeight * .5 / (z1 - z0 + 1)), .085, .24); this.cx = (x0 + x1) / 2 + 900 - innerWidth * .09 / this.k; this.cz = (z0 + z1) / 2; if (u) { const ax = Math.max(...pts.map(q => Math.abs(q.x - u.x)), 1), az = Math.max(...pts.map(q => Math.abs(q.z - u.z)), 1); this.k = clamp(Math.min(innerWidth * .40 / ax, innerHeight * .38 / az), .075, .24); this.cx = u.x; this.cz = u.z } moved = true }   // 打開就把自己放在正中央，巢和目標都在畫面裡
    const zoom = (f: number, x = innerWidth / 2, y = innerHeight / 2) => { const k = clamp(this.k * f, .06, .4), wx = this.cx + (x - innerWidth / 2) / this.k, wz = this.cz + (y - innerHeight / 2) / this.k; this.k = k; this.cx = wx - (x - innerWidth / 2) / k; this.cz = wz - (y - innerHeight / 2) / k; moved = true }
    fit(); cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); gap = 0 }
    cv.onpointermove = e => { const q = P.get(e.pointerId); if (!q) return; if (P.size === 1) { this.cx -= (e.clientX - q[0]) / this.k; this.cz -= (e.clientY - q[1]) / this.k } q[0] = e.clientX; q[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(d / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = d } moved = true }
    cv.onpointerup = cv.onpointercancel = e => { P.delete(e.pointerId); gap = 0 }; cv.onwheel = e => zoom(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY)
    const draw = (t: number) => { if (!this.isOpen) return; this.raf = requestAnimationFrame(draw); void moved; this.big(g, cv, s, t / 1000) }; cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(draw)
  }
  close() { this.isOpen = false; cancelAnimationFrame(this.raf) }
  private big(g: CanvasRenderingContext2D, cv: HTMLCanvasElement, s: MapState, t: number) {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr) }
    this.cx = clamp(this.cx, -HALF, HALF); this.cz = clamp(this.cz, -HALF, HALF); const k = this.k, X = (x: number) => (x - this.cx) * k + w / 2, Y = (z: number) => (z - this.cz) * k + h / 2
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = SEA; g.fillRect(0, 0, w, h); if (X(HALF) < w || Y(-HALF) > 0 || Y(HALF) < h) { g.fillStyle = '#8c8f8a'; g.fillRect(X(-1500), 0, w, h) }
    g.imageSmoothingQuality = 'high'; if (this.img.complete && this.img.naturalWidth) g.drawImage(this.img, X(-HALF), Y(-HALF), SIZE_PX * k, SIZE_PX * k)
    // 領地外暗下來
    g.beginPath(); g.rect(0, 0, w, h); g.moveTo(X(s.nest.x) + s.radius * k, Y(s.nest.z)); g.arc(X(s.nest.x), Y(s.nest.z), s.radius * k, 0, Math.PI * 2, true); g.fillStyle = '#0b162066'; g.fill(); g.beginPath(); g.setLineDash([9, 7]); g.lineWidth = 2; g.strokeStyle = '#ffcf9ad0'; g.arc(X(s.nest.x), Y(s.nest.z), s.radius * k, 0, 7); g.stroke(); g.setLineDash([])
    const used: number[][] = [], put = (x: number, y: number, a: number, b: number) => { const q = [x - a / 2 - 4, y - b / 2 - 2, x + a / 2 + 4, y + b / 2 + 2]; if (used.some(r => q[0] < r[2] && q[2] > r[0] && q[1] < r[3] && q[3] > r[1])) return false; used.push(q); return true }
    this.path(g, s.trail, (x, z) => [X(x), Y(z)], 1.8)
    const T = s.target, U = s.you; if (T && U) { g.beginPath(); g.setLineDash([3, 6]); g.lineCap = 'round'; g.lineWidth = 2.4; g.strokeStyle = '#ffd9a0'; g.moveTo(X(U.x), Y(U.z)); g.lineTo(X(T.x), Y(T.z)); g.stroke(); g.setLineDash([]); g.lineCap = 'butt' }
    const tag = (x: number, y: number, txt: string, hot = false) => { g.font = `600 ${hot ? 14 : 12.5}px "Noto Sans TC","Microsoft JhengHei",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const a = g.measureText(txt).width + 14; if (!put(x, y, a, 20) && !hot) return; g.beginPath(); if (g.roundRect) g.roundRect(x - a / 2, y - 10, a, 20, 10); else g.rect(x - a / 2, y - 10, a, 20); g.fillStyle = hot ? '#fff6e6' : '#0b1620c8'; g.fill(); g.fillStyle = hot ? '#1b2733' : '#fff'; g.fillText(txt, x, y + .5) }
    // 重要的先放，字撞在一起時讓給重要的
    if (U) put(X(U.x), Y(U.z), 34, 34)
    if (T && T.kind !== 'nest') { put(X(T.x), Y(T.z), 32, 32); if (U) tag(X(T.x), Y(T.z) - 27, `${Math.round(Math.hypot(T.x - U.x, T.z - U.z) / 10) * 10}`, true) }
    put(X(s.nest.x), Y(s.nest.z), 30, 30); for (const p of s.pins) put(X(p.x), Y(p.z), 26, 26)
    for (const q of thermals) { const x = X(q.x), y = Y(q.z); if (x > -20 && x < w + 20 && y > -20 && y < h + 20) { put(x, y, 20, 20); g.globalAlpha = .92; disc(g, x, y, k > .11 ? 11 : 8, 'thermal'); g.globalAlpha = 1 } }
    for (const p of PLACES) { if (p.r < 500 && k < .16 && p.n !== '河口') continue; const sea = p.k === 'sea', z = p.r > 5e3 ? 24 : p.k === 'big' ? 18 : 15.5, x = X(p.x), y = Y(p.z); if (k < .07 && !p.k || x < -60 || x > w + 60 || y < -20 || y > h + 20) continue; g.font = `700 ${z}px "Noto Serif TC","Songti TC","PMingLiU",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const sp = z * .16; (g as any).letterSpacing = sp + 'px'; const a = g.measureText(p.n).width; let yy = y; if (!put(x, yy, a, z)) { yy = y + 34; if (!put(x, yy, a, z)) { yy = y - 34; if (!put(x, yy, a, z)) { (g as any).letterSpacing = '0px'; continue } } } g.lineJoin = 'round'; g.lineWidth = 3.6; g.strokeStyle = sea ? '#1f4a5cb0' : '#fbf5e2d0'; g.strokeText(p.n, x + sp / 2, yy); g.fillStyle = sea ? '#e9f6f8' : '#2b2a1f'; g.fillText(p.n, x + sp / 2, yy); (g as any).letterSpacing = '0px' }
    for (const p of s.pins) disc(g, X(p.x), Y(p.z), 13, p.kind); disc(g, X(s.nest.x), Y(s.nest.z), 15, 'nest', T?.kind === 'nest'); if (T && T.kind !== 'nest') disc(g, X(T.x), Y(T.z), 16, T.kind, true)
    if (U) { const q = (t * .8) % 1; g.beginPath(); g.arc(X(U.x), Y(U.z), 14 + q * 20, 0, 7); g.lineWidth = 2.4; g.strokeStyle = `rgba(255,255,255,${.9 * (1 - q)})`; g.stroke(); you(g, X(U.x), Y(U.z), U.a, 1.55) }
  }
}
const SIZE_PX = HALF * 2
