import { heightAt, place } from '../world/terrain'
import { thermals } from '../world/wind'
import { FALCON, I } from './icons'
import { clamp, hyp } from '../core/math'

/** 地圖：北邊朝上，x 往東、z 往南；底圖 1024 格涵蓋 8192 公尺 */
const HALF = 4096, SEA = '#5f8a99', /** 小地圖：半徑幾個畫面點、一公尺幾個畫面點 */ MC = 46, MM = 44.5 / 560
type Icon = keyof typeof I
export interface Pin { x: number; z: number; kind: Icon; name: string }
export interface MapState { bank?: number; you: { x: number; z: number; a: number } | null; nest: { x: number; z: number; k: Icon }; radius: number; target: Pin | null; pins: Pin[]; trail: number[] }

// r：這個地方大約多大；sea：字畫在海上
const PLACES: { n: string; x: number; z: number; r: number; k?: 'sea' | 'big' }[] = [
  { n: '西海', x: -3050, z: -250, r: 1e4, k: 'sea' }, { n: '北礁', x: -2150, z: -1640, r: 420, k: 'sea' }, { n: '鷗礁', x: -2260, z: -470, r: 380, k: 'sea' }, { n: '南礁', x: -2110, z: 1240, r: 420, k: 'sea' }, { n: '雙礁', x: -1980, z: 2360, r: 420, k: 'sea' },
  { n: '巢崖', x: -1290, z: -190, r: 330 }, { n: '北崖', x: -1640, z: -1500, r: 900 }, { n: '長風草原', x: -1050, z: -2950, r: 1000, k: 'big' }, { n: '崖頂草坡', x: -820, z: -900, r: 620 },
  { n: '河口', x: -1230, z: 440, r: 330 }, { n: '背風林', x: -640, z: 330, r: 520 }, { n: '溼草地', x: -480, z: 900, r: 520 }, { n: '河谷', x: 300, z: 700, r: 640 }, { n: '深谷', x: 560, z: 120, r: 620 },
  { n: '雲杉林', x: 150, z: -1500, r: 1000, k: 'big' }, { n: '南崖', x: -1370, z: 2200, r: 800 }, { n: '南岸森林', x: 80, z: 2350, r: 1150, k: 'big' }, { n: '東谷', x: 2050, z: 220, r: 900 }, { n: '赤楊坡', x: 1350, z: 880, r: 800 },
  { n: '雪冠嶺', x: 2250, z: -2100, r: 1500, k: 'big' }, { n: '白脊山', x: 2650, z: 1900, r: 1500, k: 'big' }, { n: '北林', x: 700, z: -3150, r: 900 },
]
/** 海峽對岸的南方 */
const SOUTH: typeof PLACES = [
  { n: '海峽', x: 900, z: -1150, r: 1e4, k: 'sea' }, { n: '外海', x: -2900, z: 1500, r: 1e4, k: 'sea' }, { n: '踏石島', x: -315, z: -2095, r: 380 }, { n: '浪心島', x: 478, z: -1320, r: 340 }, { n: '長島', x: -1500, z: -1710, r: 480 }, { n: '圓島', x: 1870, z: -2050, r: 480 },
  { n: '北岸', x: 70, z: -2900, r: 1300, k: 'big' }, { n: '燈塔岬', x: 24, z: -760, r: 360 }, { n: '千鳥濕地', x: -420, z: 420, r: 1050, k: 'big' }, { n: '東坡草原', x: 1500, z: 200, r: 1200 }, { n: '大河', x: 150, z: 1500, r: 260 }, { n: '海港城', x: 40, z: 2560, r: 1500, k: 'big' }, { n: '東嶺', x: 3000, z: 900, r: 1500, k: 'big' },
]
const FILES = ['./tex/map.webp', './tex/map_south.webp']
/** 現在這個位置叫什麼 */
export function placeAt(x: number, z: number) {
  if (!place && Math.abs(x + 2700) < 80 && z >= -1220 && z <= 1410) return '海蝕門'
  const sea = heightAt(x, z) < 0 && (place ? z < -560 || x < -1700 : x < -1150); let b = sea ? place ? z < -400 ? '海峽' : '外海' : '西海' : '荒野', bd = sea ? 1 : 9
  for (const p of place ? SOUTH : PLACES) { if ((p.k === 'sea') !== sea || p.r > 5e3) continue; const d = hyp(p.x - x, p.z - z) / p.r; if (d < bd) { bd = d; b = p.n } }
  return b
}
let iconVersion = 0
const icons = new Map<string, HTMLImageElement>()
function icon(k: Icon, c: string) {
  let e = icons.get(k + c); if (!e) { e = new Image(); e.onload = () => { iconVersion++ }; e.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(I[k].replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" ').replace(/currentColor/g, c)); icons.set(k + c, e) } return e
}
const TINT: Partial<Record<Icon, string>> = { perch: '#ffd9a0', light: '#ffe9b8', nest: '#ffd9a0', prey: '#ffd9a0', eagle: '#ffb08a', mate: '#d6f5e2', family: '#d6f5e2' }
function disc(g: CanvasRenderingContext2D, x: number, y: number, r: number, k: Icon, hot = false) {
  const c = TINT[k] ?? '#ffffff', e = icon(k, c); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#0b1620d8'; g.fill(); g.lineWidth = hot ? 2.2 : 1.3; g.strokeStyle = hot ? '#ffd9a0' : c; g.stroke(); if (e.complete && e.naturalWidth) g.drawImage(e, x - r * .72, y - r * .72, r * 1.44, r * 1.44)
}
/** 你：俯視的隼，頭朝飛行方向 */
const BIRD = new Path2D(FALCON)
function you(g: CanvasRenderingContext2D, x: number, y: number, a: number, s: number) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.translate(-12, -12); g.lineJoin = 'round'; g.lineWidth = 3.4; g.strokeStyle = '#0b1620'; g.stroke(BIRD); g.fillStyle = '#fff'; g.fill(BIRD); g.restore() }

export class GameMap {
  isOpen = false
  private img = new Image(); private box!: HTMLElement; private lastT = -1; private name = ''
  private cx = 0; private cz = 0; private k = .1; private raf = 0
  private at = 0
  private version = 0
  async ready() {
    const img = this.mr.querySelector('img'), version = ++this.version
    if (!img) return
    try {
      await img.decode()
      if (version === this.version && this.at === place) img.style.visibility = ''
    } catch { /* 底圖缺檔仍能飛，保留地標 */ }
  }
  /** 切換時先藏起舊圖，晚到的解碼結果不能蓋回去。 */
  land() {
    if (this.at === place) return
    this.at = place; this.lastT = -1; this.clearDots()
    this.img = new Image(); this.img.decoding = 'async'; this.img.src = FILES[place]
    const img = this.mr.querySelector('img')!
    img.style.visibility = 'hidden'; img.src = FILES[place]; void this.ready()
  }
  constructor() { this.img.decoding = 'async'; this.img.src = FILES[0]; for (const k of ['perch', 'light', 'nest', 'prey', 'flock', 'eagle', 'mate', 'swarm', 'thermal', 'family', 'quill'] as Icon[]) icon(k, TINT[k] ?? '#ffffff') }

  /** 飛行中的小地圖：前進方向朝上。底圖固定一張，只移動和旋轉；標記固定幾顆輪流用，不重畫任何東西 */
  private mr!: HTMLElement; private pins: { e: HTMLElement; k: string; on: boolean; x: number; y: number }[] = []; private dots: HTMLElement[] = []; private rad!: HTMLElement; private north!: HTMLElement; private di = 0; private rk = NaN; private nx = NaN; private nz = NaN; private bearing = NaN; private used = 0
  mount(box: HTMLElement) {
    this.box = box; box.querySelector('.mm')!.innerHTML = `<div class="mr"><img src="./tex/map.webp" decoding="async" alt=""><i class="rd"></i>${'<i class="dt"></i>'.repeat(14)}</div><i class="no">北</i>${'<i class="pn"></i>'.repeat(12)}<i class="me">${`<svg viewBox="0 0 24 24"><path d="${FALCON}" fill="#fff" stroke="#0b1620" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke"/></svg>`}</i>`
    this.mr = box.querySelector('.mr')!; this.rad = box.querySelector('.rd')!; this.north = box.querySelector('.no')!; this.dots = [...box.querySelectorAll<HTMLElement>('.dt')]; this.pins = [...box.querySelectorAll<HTMLElement>('.pn')].map(e => ({ e, k: '', on: false, x: -1, y: -1 }))
  }
  /** 走過的路：每秒留一點，固定 14 顆輪流用 */
  dot(x: number, z: number) { const e = this.dots[this.di++ % this.dots.length]; e.style.transform = `translate(${((x + HALF) * MM).toFixed(1)}px,${((z + HALF) * MM).toFixed(1)}px)`; e.classList.add('on') }
  clearDots() { for (const e of this.dots) e.classList.remove('on') }
  private pin(x: number, z: number, k: Icon, lim: number, clampIt: boolean, hot = false) {
    const dx = (x - this.mx) * MM, dz = (z - this.mz) * MM, u = dx * this.cs - dz * this.sn, v = dx * this.sn + dz * this.cs, d = hyp(u, v); if (d > lim && !clampIt || this.used >= this.pins.length) return
    const f = d > lim ? lim / d : 1, p = this.pins[this.used++], px = Math.round((MC + u * f) * 2) / 2, py = Math.round((MC + v * f) * 2) / 2, key = hot ? k + '!' : k
    if (p.k !== key) { p.k = key; p.e.innerHTML = I[k]; p.e.className = 'pn on' + (hot ? ' hot' : '') + (TINT[k] ? ' t' : ''); p.on = true } if (!p.on) { p.on = true; p.e.classList.add('on') } if (p.x !== px || p.y !== py) { p.x = px; p.y = py; p.e.style.transform = `translate(${px}px,${py}px)` }
  }
  private mx = 0; private mz = 0; private cs = 1; private sn = 0
  mini(s: MapState, t: number) {
    if (!s.you || Math.abs(t - this.lastT) < .048) return; this.lastT = t
    const a = s.you.a, x = this.mx = s.you.x, z = this.mz = s.you.z; this.sn = Math.sin(-a); this.cs = Math.cos(-a); this.used = 0
    this.mr.style.transform = `translate(${MC}px,${MC}px) rotate(${(-a).toFixed(3)}rad) translate(${(-(x + HALF) * MM).toFixed(2)}px,${(-(z + HALF) * MM).toFixed(2)}px)`
    if (this.rk !== s.radius || this.nx !== s.nest.x || this.nz !== s.nest.z) { this.rk = s.radius; this.nx = s.nest.x; this.nz = s.nest.z; const r = s.radius * MM; this.rad.style.cssText = `width:${2 * r}px;height:${2 * r}px;transform:translate(${(s.nest.x + HALF) * MM - r}px,${(s.nest.z + HALF) * MM - r}px)` }
    // 風羽指示左右壓翼，不是地面座標。只在朝前的小地圖邊緣畫。
    if (s.bank) this.pin(x + s.bank * this.cs * 500, z - s.bank * this.sn * 500, 'quill', MC - 10, true, true)
    else if (s.target && s.target.kind !== s.nest.k) this.pin(s.target.x, s.target.z, s.target.kind, MC - 10, true, true)
    if (hyp(s.nest.x - x, s.nest.z - z) * MM > 10) this.pin(s.nest.x, s.nest.z, s.nest.k, MC - 10, true)
    for (const p of s.pins) this.pin(p.x, p.z, p.kind, MC - 9, false); for (const q of thermals) this.pin(q.x, q.z, 'thermal', MC - 9, false)
    for (let i = this.used; i < this.pins.length; i++) { const p = this.pins[i]; if (p.on) { p.on = false; p.e.classList.remove('on') } }
    const bearing = Math.round(a * 1000); if (bearing !== this.bearing) { this.bearing = bearing; this.north.style.transform = `translate(${(MC + this.sn * (MC - 9)).toFixed(1)}px,${(MC - this.cs * (MC - 9)).toFixed(1)}px)` }
    const n = placeAt(x, z); if (n !== this.name) { this.name = n; const b = this.box.querySelector('b')!; b.textContent = n; b.classList.remove('nw'); requestAnimationFrame(() => b.classList.add('nw')) }   // 換地方時閃一下地名就收起來
  }
  private path(g: CanvasRenderingContext2D, t: number[], f: (x: number, z: number) => number[], r: number) { g.fillStyle = '#ffffff'; for (let i = 0; i < t.length; i += 2) { const [x, y] = f(t[i], t[i + 1]); g.globalAlpha = .25 + .6 * i / t.length; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() } g.globalAlpha = 1 }

  /** 玩家真的拖過、縮放過了 */ did: (k: 'pan' | 'zoom') => void = () => { }
  /** 整張地圖：北邊朝上，可以拖動和縮放 */
  open(p: HTMLElement, s: MapState) {
    this.isOpen = true; const dot = p.querySelector('.yp') as HTMLElement, cv = p.querySelector('canvas')!, g = cv.getContext('2d')!, u = s.you, P = new Map<number, [number, number]>(); let gap = 0, moved = true, went = 0, k0 = 0
    const fit = () => { const pts = [s.nest, ...(u ? [u] : []), ...(s.target ? [s.target] : [])], x0 = Math.min(...pts.map(q => q.x)), x1 = Math.max(...pts.map(q => q.x)), z0 = Math.min(...pts.map(q => q.z)), z1 = Math.max(...pts.map(q => q.z)); this.k = clamp(Math.min(innerWidth * .5 / (x1 - x0 + 1), innerHeight * .5 / (z1 - z0 + 1)), .085, .24); this.cx = (x0 + x1) / 2 + 900 - innerWidth * .09 / this.k; this.cz = (z0 + z1) / 2; if (u) { const ax = Math.max(...pts.map(q => Math.abs(q.x - u.x)), 1), az = Math.max(...pts.map(q => Math.abs(q.z - u.z)), 1); this.k = clamp(Math.min(innerWidth * .40 / ax, innerHeight * .38 / az), .075, .24); this.cx = u.x; this.cz = u.z } moved = true }   // 打開就把自己放在正中央，巢和目標都在畫面裡
    const zoom = (f: number, x = innerWidth / 2, y = innerHeight / 2) => { const k = clamp(this.k * f, .06, .4), wx = this.cx + (x - innerWidth / 2) / this.k, wz = this.cz + (y - innerHeight / 2) / this.k; this.k = k; this.cx = wx - (x - innerWidth / 2) / k; this.cz = wz - (y - innerHeight / 2) / k; moved = true }
    fit(); cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; if (P.size === 2) { const [a, b] = [...P.values()]; gap = hyp(a[0] - b[0], a[1] - b[1]); k0 = this.k } }   // 第二指一按下就記住原本的大小，捏得再快也算得到
    cv.onpointermove = e => { const q = P.get(e.pointerId); if (!q) return; if (P.size === 1) { this.cx -= (e.clientX - q[0]) / this.k; this.cz -= (e.clientY - q[1]) / this.k; if ((went += hyp(e.clientX - q[0], e.clientY - q[1])) > 60) this.did('pan') } q[0] = e.clientX; q[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = hyp(a[0] - b[0], a[1] - b[1]); if (gap) { zoom(d / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); if (k0 && Math.abs(Math.log(this.k / k0)) > .1) this.did('zoom') } gap = d } moved = true }
    cv.onpointerup = cv.onpointercancel = e => { P.delete(e.pointerId); gap = 0 }; cv.onwheel = e => { zoom(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY); this.did('zoom') }
    let last = 0, W = 0, H = 0, ok = false, drawnIcons = -1; const draw = (t: number) => {
      if (!this.isOpen) return; this.raf = requestAnimationFrame(draw); const img = this.img.complete && this.img.naturalWidth > 0; if (!moved && W === innerWidth && H === innerHeight && ok === img && drawnIcons === iconVersion || t - last < this.gap) return
      moved = false; last = t; W = innerWidth; H = innerHeight; ok = img; drawnIcons = iconVersion; this.big(g, cv, s); dot.style.display = u ? '' : 'none'; if (u) dot.style.transform = `translate(${(u.x - this.cx) * this.k + W / 2}px,${(u.z - this.cz) * this.k + H / 2}px)`   // 沒動就不重畫；自己的位置那一圈脈動交給樣式表
    }; cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(draw)
  }
  /** 兩張之間至少隔幾毫秒（省電時 30 格） */ gap = 14
  close() { this.isOpen = false; cancelAnimationFrame(this.raf) }
  private big(g: CanvasRenderingContext2D, cv: HTMLCanvasElement, s: MapState) {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2); if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr) }
    this.cx = clamp(this.cx, -HALF, HALF); this.cz = clamp(this.cz, -HALF, HALF); const k = this.k, X = (x: number) => (x - this.cx) * k + w / 2, Y = (z: number) => (z - this.cz) * k + h / 2
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = SEA; g.fillRect(0, 0, w, h); if (X(HALF) < w || Y(-HALF) > 0 || Y(HALF) < h) { g.fillStyle = '#8c8f8a'; if (place) { g.fillStyle = '#55694a'; g.fillRect(0, 0, w, Math.max(0, Y(-HALF) + 1)); g.fillStyle = '#8c8f8a'; g.fillRect(X(HALF) - 1, 0, w, h); g.fillRect(X(-1950), Y(HALF) - 1, w * 3, h) } else g.fillRect(X(-1500), 0, w, h) }
    g.imageSmoothingQuality = 'high'; if (this.img.complete && this.img.naturalWidth) g.drawImage(this.img, X(-HALF), Y(-HALF), SIZE_PX * k, SIZE_PX * k)
    // 領地外暗下來
    g.beginPath(); g.rect(0, 0, w, h); g.moveTo(X(s.nest.x) + s.radius * k, Y(s.nest.z)); g.arc(X(s.nest.x), Y(s.nest.z), s.radius * k, 0, Math.PI * 2, true); g.fillStyle = '#0b162066'; g.fill(); g.beginPath(); g.setLineDash([9, 7]); g.lineWidth = 2; g.strokeStyle = '#ffcf9ad0'; g.arc(X(s.nest.x), Y(s.nest.z), s.radius * k, 0, 7); g.stroke(); g.setLineDash([])
    const used: number[][] = [], put = (x: number, y: number, a: number, b: number) => { const q = [x - a / 2 - 4, y - b / 2 - 2, x + a / 2 + 4, y + b / 2 + 2]; if (used.some(r => q[0] < r[2] && q[2] > r[0] && q[1] < r[3] && q[3] > r[1])) return false; used.push(q); return true }
    this.path(g, s.trail, (x, z) => [X(x), Y(z)], 1.8)
    const T = s.target, U = s.you; if (T && U) { g.beginPath(); g.setLineDash([3, 6]); g.lineCap = 'round'; g.lineWidth = 2.4; g.strokeStyle = '#ffd9a0'; g.moveTo(X(U.x), Y(U.z)); g.lineTo(X(T.x), Y(T.z)); g.stroke(); g.setLineDash([]); g.lineCap = 'butt' }
    const tag = (x: number, y: number, txt: string, hot = false) => { g.font = `600 ${hot ? 14 : 12.5}px "Noto Sans TC","Microsoft JhengHei",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const a = g.measureText(txt).width + 14; if (!put(x, y, a, 20) && !hot) return; g.beginPath(); if (g.roundRect) g.roundRect(x - a / 2, y - 10, a, 20, 10); else g.rect(x - a / 2, y - 10, a, 20); g.fillStyle = hot ? '#fff6e6' : '#0b1620c8'; g.fill(); g.fillStyle = hot ? '#1b2733' : '#fff'; g.fillText(txt, x, y + .5) }
    // 重要的先放，字撞在一起時讓給重要的
    if (U) put(X(U.x), Y(U.z), 34, 34)
    if (T && T.kind !== s.nest.k) { put(X(T.x), Y(T.z), 32, 32); if (U) tag(X(T.x), Y(T.z) - 27, `${Math.round(hyp(T.x - U.x, T.z - U.z) / 10) * 10}`, true) }
    put(X(s.nest.x), Y(s.nest.z), 30, 30); for (const p of s.pins) put(X(p.x), Y(p.z), 26, 26)
    for (const q of thermals) { const x = X(q.x), y = Y(q.z); if (x > -20 && x < w + 20 && y > -20 && y < h + 20) { put(x, y, 20, 20); g.globalAlpha = .92; disc(g, x, y, k > .11 ? 11 : 8, 'thermal'); g.globalAlpha = 1 } }
    for (const p of place ? SOUTH : PLACES) { if (p.r < 500 && k < .16 && p.n !== '河口' && !place) continue; const sea = p.k === 'sea', z = p.r > 5e3 ? 24 : p.k === 'big' ? 18 : 15.5, x = X(p.x), y = Y(p.z); if (k < .07 && !p.k || x < -60 || x > w + 60 || y < -20 || y > h + 20) continue; g.font = `700 ${z}px "Noto Serif TC","Songti TC","PMingLiU",serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const sp = z * .16; (g as any).letterSpacing = sp + 'px'; const a = g.measureText(p.n).width; let yy = y; if (!put(x, yy, a, z)) { yy = y + 34; if (!put(x, yy, a, z)) { yy = y - 34; if (!put(x, yy, a, z)) { (g as any).letterSpacing = '0px'; continue } } } g.lineJoin = 'round'; g.lineWidth = 3.6; g.strokeStyle = sea ? '#1f4a5cb0' : '#fbf5e2d0'; g.strokeText(p.n, x + sp / 2, yy); g.fillStyle = sea ? '#e9f6f8' : '#2b2a1f'; g.fillText(p.n, x + sp / 2, yy); (g as any).letterSpacing = '0px' }
    for (const p of s.pins) disc(g, X(p.x), Y(p.z), 13, p.kind); disc(g, X(s.nest.x), Y(s.nest.z), 15, s.nest.k, T?.kind === s.nest.k); if (T && T.kind !== s.nest.k) disc(g, X(T.x), Y(T.z), 16, T.kind, true)
    if (U) { you(g, X(U.x), Y(U.z), U.a, 1.55) }
  }
}
const SIZE_PX = HALF * 2
