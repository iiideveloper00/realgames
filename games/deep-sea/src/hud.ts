import { CLOCK, RELAY, VP } from './util'
import { DAILY, HULL_RATING, MISSIONS, MODS, ModId, RELICS, SPECIES, SpeciesId, UPGRADES, UpId } from './config'
import { ZONES, zonePic, type ZoneId } from './daily'
import type { Result } from './dives'
import './style.css'
const S = (d: string, vb = 24) => `<svg viewBox="0 0 ${vb} ${vb}">${d}</svg>`
// 兩站共用原本的冰海底圖，在舷窗上用極光和白鯨辨認站點。
function polarBadge(i:number) {
  if(i!==14 && i!==15)return ''
  const shape=i===14
    ? '<path stroke="#95ffe7" d="M2 15Q6 6 12 11T22 6M3 19Q6 10 12 15T21 11"/><path d="M7 8V4m-2 2h4"/>'
    : '<path fill="white" stroke="none" d="M2 12Q3 6 9 7C14 7 15 13 19 13Q20 10 23 10L22 14L23 17Q20 17 19 15L13 14Q13 17 9 18L10 15Q2 16 1 13Z"/><circle fill="#063040" stroke="none" cx="5" cy="11" r=".9"/>'
  return '<span class="polarBadge" aria-hidden="true">'+S(shape)+'</span>'
}
export const IC = {
  suction: S('<path d="M4 17Q5 10 10 10V6H8V3H16V6H14V10Q19 10 20 17ZM2 20H22M2 7L5 11M22 7L19 11"/>'),
  release: S('<path d="M4 16Q6 11 10 11V5L7 8M17 8L14 5V11Q18 11 20 16ZM2 21H8M16 21H22"/>'),
  ray: S('<path d="M2 6Q9 9 10 5L12 7L14 5Q15 9 22 6Q17 15 12 16Q7 15 2 6ZM12 16Q13 20 10 22"/>'),
  summit: S('<path d="M1 20L8 10L11 14L16 6L23 20ZM14 4L16 1L18 4"/>'),
  hatch: S('<ellipse cx="12" cy="13" rx="5" ry="6"/><circle cx="12" cy="4" r="2"/><path d="M7 10Q1 6 2 15L7 12M17 10Q23 6 22 15L17 12M9 18L6 21M15 18L18 21"/>'),
  flare: S('<path d="M2 9H6L10 6V18L6 15H2ZM14 12H22M13 7L20 3M13 17L20 21M14 9L21 7M14 15L21 17"/>'),
  snip: S('<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M8 15L20 3M16 15L4 3"/>'),
  tide: S('<path d="M2 8Q5 4 10 7T21 7M2 14Q5 10 10 13T21 13M2 20Q5 16 10 19T21 19"/>'),
  wreck: S('<path d="M2 9L10 12L8 17L4 15ZM12 13L22 16L18 20L11 18ZM6 10L8 5L12 7L10 12M15 14L17 8"/>'),
  ribs: S('<path d="M3 19Q0 5 12 4Q24 5 21 19M7 20Q4 9 12 9Q20 9 17 20M12 4V9"/>'),
  dodge: S('<path d="M8 6L2 12L8 18M16 6L22 12L16 18M2 12H22"/>'),
  fish: S('<path d="M2 12Q9 2 17 10L22 7V17L17 14Q9 22 2 12Z"/><circle cx="7" cy="11" r="1"/>'),
  buoy: S('<path d="M3 18Q6 16 9 18T15 18T21 18M6 15Q6 9 12 9T18 15ZM12 9V3L17 5L12 7"/>'),
  cut: S('<circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/><circle cx="12" cy="4" r="2.6" fill="currentColor"/>'),
  ice: S('<path d="M2 16L7 6L11 10L14 4L22 16ZM3 20H21M7 6L8 13L11 10"/>'),
  beluga: S('<path d="M2 12Q3 5 9 7C14 7 15 13 19 13Q20 10 23 10L22 14L23 17Q20 17 19 15L13 14Q13 17 9 18L10 15Q2 16 1 13Z"/><circle cx="5" cy="11" r=".8"/>'),
  shard: S('<path d="M4 5Q12 1 20 5L15 12L17 15L11 21L4 5ZM6 9Q11 6 16 9"/>'),
  sonar: S('<circle cx="12" cy="12" r="1.6"/><path d="M8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 8.2a5.4 5.4 0 0 1 0 7.6M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6"/>'),
  lamp: S('<path d="M3 9.5h4l3.5-3v11L7 14.500H3zM14 12h7M13.600 8l5.900-3M13.600 16l5.900 3"/>'),
  arm: S('<path d="M4 20l5-7 5 1.500M9 13l-1-1.500M14 14.500l2-3M16 11.500c-1.500-2-.8-4.800 1.400-6.200M16 11.500c2.400.4 4.700-1.200 5-3.600"/><circle cx="4" cy="20" r="1.300"/>'),
  scan: S('<path d="M2.500 7V2.500H7M17 2.500h4.500V7M21.500 17v4.500H17M7 21.500H2.500V17"/><path d="M6 9.200h2.600l1.200-1.900h4.400l1.200 1.900H18v7.500H6z"/><circle cx="12" cy="12.700" r="2.200"/>'),
  cam: S('<circle cx="12" cy="12" r="8.500"/><path d="M4 14.500c4.500-2.600 11.500-2.600 16 0M12 3.500v9"/>'),
  film: S('<path d="M3 7.500h11.500v9H3zM14.500 11l6-3.200v8.400l-6-3.200"/><circle cx="6.500" cy="10.500" r="1"/>'), jet: S('<path d="M3 9l5-3v5zM8.500 9.500l5 3M9 7l6.500 1.500M14 15c2-1.600 5-1.600 7 0M12 18.500c3-2 7-2 9.500 0"/>'), vent: S('<path d="M4 9.500a7 6.500 0 0 1 14 0c0 2.300-3 3.700-4.500 5.500h-5C7 13.200 4 11.800 4 9.500zM8.500 15l1 3.500M13.500 15l-1 3.500M8 18.500h6V21H8z"/><circle cx="20.500" cy="5" r="1.300"/><circle cx="21" cy="9.500" r=".9"/><circle cx="19.800" cy="1.800" r=".7"/>'),
  music: S('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'), sfx: S('<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4zM15.500 9a4.500 4.500 0 0 1 0 6M18.200 6.300a8.400 8.400 0 0 1 0 11.400"/>'), voice: S('<path d="M4 5h16v11h-9l-4.500 4v-4H4z"/><path d="M8 10.500h.01M12 10.500h.01M16 10.500h.01" stroke-width="2.400"/>'), gem: S('<path d="M7 4h10l4 5.500L12 20.500 3 9.500zM3 9.500h18M9 9.500l3 11 3-11L12 4z"/>'),
  wing: S('<path d="M12 6.500v11M12 9C8.500 6.200 5 6 1.800 7.200c1 4.300 5 6.300 10.200 6M12 9c3.500-2.800 7-3 10.200-1.800-1 4.300-5 6.300-10.200 6M9.800 19.500L12 17l2.200 2.500"/>'), pause: S('<path d="M9 6v12M15 6v12"/>'), eco: S('<rect x="2.500" y="7" width="16.500" height="10.500" rx="2.200"/><path d="M21.500 10.500v3.500M7 15.200c-.6-3.400 2.200-5.600 7.300-5.400.2 4.300-2.900 6.500-6.300 5.200M6.200 16c1.200-2 2.900-3.200 5-4"/>'), lock: S('<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'), turn: S('<rect x="8" y="3" width="8" height="14" rx="1.500"/><path d="M4 13c0 5 4 8 9 8M10.500 18.500l2.500 2.500-2.500 2.500"/>'), pts: S('<path d="M12 3l7 9-7 9-7-9z"/>'), chart: S('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'), base: S('<path d="M4 17a8 8 0 0 1 16 0zM2 20h20M9 17v-3h6v3M12 9V4.500h3"/>'), sub: S('<path d="M2.500 13.500c0-3 3-4.700 8.500-4.700s9 1.700 10.500 4.700c-1.500 3-5 4.700-10.500 4.700s-8.500-1.700-8.500-4.700zM9 8.800V6h5v2.800"/><circle cx="8.500" cy="13.500" r="1.500"/><circle cx="14" cy="13.500" r="1.500"/>'), book: S('<path d="M12 6.500C10 4.900 7 4.500 3 5v13c4-.5 7-.1 9 1.500 2-1.600 5-2 9-1.500V5c-4-.5-7-.1-9 1.500zM12 6.500v13"/>'), bal: S('<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>'), drop: S('<path d="M12 21V8M7 12l5-5 5 5M5 3h14"/>'),
  ship: S('<path d="M3.500 13.500h17l-3 5.500h-11zM12 13.500V4.500l5.500 5.500H12"/>'), again: S('<path d="M5 12.500a7.200 7.200 0 1 0 2.200-5.600M5 3.500v4.800h4.800"/>'), back: S('<path d="M15 4.500L7.500 12l7.500 7.500"/>'),
}
const ringIc: Record<string, string> = { o2: '<circle class="ic" cx="17.500" cy="19" r="4.200"/><path class="ic" d="M23.500 21.500c0-1.600 3-1.600 3 0 0 1.300-3 2-3 3.600h3"/>', pw: '<path class="ic" d="M21 11l-5.500 10h4.500l-1 8 6-10.500h-4.500z"/>', hull: '<path class="ic" d="M12 20c0-4 4-6.500 8-6.500s8 2.500 8 6.500-4 6.500-8 6.500-8-2.500-8-6.500zM17 20h6"/>' }
const el = <K extends keyof HTMLElementTagNameMap>(t: K, c = '', h = '') => { const e = document.createElement(t); e.className = c; e.innerHTML = h; return e }
export type Act = 'scan' | 'sonar' | 'lamp' | 'arm' | 'cam' | 'pause' | 'drop' | 'film' | 'use' | 'map'
export type HintK = 'lever' | 'stick' | 'steer' | 'scan' | 'sonar' | 'arm' | 'lamp' | 'drag' | 'film' | 'use' | 'map' | 'drop' | 'cam'
export type Tab = 'go' | 'job' | 'day' | 'base' | 'gear' | 'book'
/** 手勢：一隻食指，指尖對準要按的地方 */
export const HAND = '<svg class="hd" viewBox="0 0 40 48"><path d="M13 25V7a4 4 0 0 1 8 0v13l10.500 2.300c3.300.7 5.300 3.200 4.800 6.500l-1.500 9.700C34.200 42.700 31.300 45 27.200 45H18c-2.400 0-4.300-.9-5.700-2.900L3.400 29.700c-2.300-3.300 1.800-6.900 4.900-4.600z"/></svg>'


const star = (n: number, of = 3) => `<span class="st">${Array.from({ length: of }, (_, i) => `<svg viewBox="0 0 24 24" class="${i < n ? 'on' : ''}"><path d="M12 3.200l2.700 5.700 6.100.8-4.500 4.300 1.200 6.200L12 17.100 6.500 20.200l1.200-6.200-4.500-4.300 6.100-.8z"/></svg>`).join('')}</span>`
const MKP = { e: '<path d="M5 4l15 8-15 8 4-8z"/>', c: '<circle cx="12" cy="12" r="5"/>', d: '<circle cx="12" cy="12" r="5"/>', s: '<path d="M4 13h16l-3 5H7zM12 13V5l5 5"/>', o: '<path d="M12 4l8 8-8 8-8-8z"/>', w: '<path d="M12 4l8 8-8 8-8-8z"/>' }
const MKC = Object.fromEntries(['o', 'c', 's', 'w', 'd'].map((k) => [k, ['mk ' + k, `mk ${k} e`, `mk ${k} hi`, `mk ${k} e hi`]])) as Record<'o' | 'c' | 's' | 'w' | 'd', string[]>
export interface Mk { tx?: number; ty?: number; x: number; y: number; k: 'o' | 'c' | 's' | 'w' | 'd'; txt: string; a: number; edge: number | null }
export class Hud {
  root = document.getElementById('ui')!; hud = el('div', 'hud off'); zone = el('div', 'zone'); stick = el('div', 'stick', '<i></i><svg viewBox="0 0 124 124"><path d="M54 17l8-8 8 8M54 107l8 8 8-8M17 54l-8 8 8 8M107 54l8 8-8 8"/></svg><u><svg viewBox="0 0 40 30"><path d="M3 27L20 4l17 23-17-8z"/></svg></u>'); lever = el('div', 'lever', `<div class="rail"></div><div class="mid"></div><div class="kn">${IC.bal}</div><u class="a"><svg viewBox="0 0 40 30"><path d="M3 27L20 4l17 23-17-8z"/></svg></u><u class="b"><svg viewBox="0 0 40 30"><path d="M3 27L20 4l17 23-17-8z"/></svg></u>`); btn = {} as Record<Act, HTMLButtonElement>; scr: HTMLElement | null = null
  private dep = el('div', 'depth', '<b>0</b><i>m</i><div class="lim"><span></span><em></em></div>'); private rings: Record<string, HTMLElement> = {}; private obj = el('div', 'obj'); private mks: HTMLElement[] = []; private ret = el('div', 'ret'); card = el('div', 'card'); private toastE = el('div', 'toast'); private hintE = el('div', 'hint'); private red = el('div', 'crack'); private vf = el('div', 'vf'); private rad = el('div', 'rad'); private rdt = 0; private ct = 0; private tt = 0; private objK = ''; private hk = ''
  private gaugeBox = el('div', 'gauge')
  private obstacles: Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>[] | null = null
  steerLength = 96
  private guiding = false
  private steerStick?: Pick<DOMRect, 'left' | 'top' | 'right' | 'bottom'>
  private stickRadius = 0
  private stickMoved = true
  private steerBounds: Hud['obstacles'] = null
  private slotCount = 0
  resize() { this.stickMoved = true; this.stickRadius = 0; this.obstacles = null; this.redo(); if (this.isSlots) this.placeSlots(this.slotCount) }
  private placeSlots(count: number) {
    this.slotCount = count
    const a = this.gaugeBox.getBoundingClientRect(), b = this.btn.cam.getBoundingClientRect()
    const w = count * 55 - 9, room = b.left - a.right - 20
    // 上排不足時，整排放到儀表下方；左右安全區已包含在實測位置。
    const below = room < w
    let left = a.right + 10, right = b.left - 10
    const top = Math.max(a.bottom, b.bottom) + 8
    if (below) {
      left = this.lever.getBoundingClientRect().right + 6
      const lamp = this.btn.lamp.getBoundingClientRect()
      // 矮螢幕的展翼鍵在燈鍵左邊，即使尚未解鎖也保留這一格。
      right = top + 46 > lamp.top ? lamp.left - 76 : VP.w - 10
      // 兩側安全區都很寬時，緊鄰壓載桿，右端到展翼鍵左緣。
      if (right - left < 74) { left -= 6; right = left + 74 }
    }
    const width = Math.min(w, Math.max(1, right - left))
    this.obj.style.top = below ? top + 'px' : ''
    this.obj.style.left = Math.max(left + width / 2, Math.min(VP.w / 2, right - width / 2)) + 'px'
    this.obj.style.transform = width < w ? 'translateX(-50%) scale(' + width / w + ')' : ''
  }
  // 只在尺寸或可用按鍵改變時量一次。箭頭上下都預留距離文字的位置。
  private bounds() {
    const b = this.btn
    return this.obstacles ??= [...(this.guiding ? [b.cam, b.pause, b.map] : Object.values(b)), this.lever].filter(e => !e.hidden)
      .map(e => {
        const b = e.getBoundingClientRect()
        // 壓載桿 ::before 的可按範圍比本體寬。
        if (e !== this.lever || !b.width) return b
        return {left:b.left-9, right:b.right+(VP.w<=520?1:10), top:b.top, bottom:b.bottom, width:b.width+(VP.w<=520?10:19), height:b.height}
      }).filter(r => r.width && r.height)
  }
  private fits(x: number, y: number, dx: number, dy: number, pad: number, right = pad, top = pad, bottom = pad, stick?: Hud['steerStick']) {
    const l = Math.min(x, x + dx) - pad, r = Math.max(x, x + dx) + right
    const t = Math.min(y, y + dy) - top, b = Math.max(y, y + dy) + bottom
    if (l < 0 || r > VP.w || t < 0 || b > VP.h) return false
    if (stick && l < stick.right && r > stick.left && t < stick.bottom && b > stick.top) return false
    for (const q of this.bounds()) if (l < q.right && r > q.left && t < q.bottom && b > q.top) return false
    return true
  }
  placeMarker(q: { x: number; y: number; edge?: number | null; tx?: number; ty?: number }) {
    if (q.tx !== undefined) q.tx = q.ty = undefined
    const stick = this.stickBounds()
    if (this.fits(q.x, q.y, 0, 0, 46, 46, 46, 46, stick)) return
    const move = (x: number, y: number) => {
      if (!this.fits(x, y, 0, 0, 46, 46, 46, 46, stick)) return false
      if (q.edge === null) { q.tx = q.x; q.ty = q.y }
      q.x = x; q.y = y; return true
    }
    for (let i = 1; i <= 16; i++)
      if (move(q.x + (VP.w / 2 - q.x) * i / 16, q.y + (VP.h / 2 - q.y) * i / 16)) return
    for (let d = 0; d <= VP.w / 2 - 47; d += 8)
      for (let y = 48; y <= VP.h - 47; y += 8)
        if (move(VP.w / 2 - d, y) || move(VP.w / 2 + d, y)) return
    for (const b of this.bounds()) if (move(b.right + 46, 48)) return
  }
  private stickBounds() {
    if (this.stickMoved || !this.steerStick) {
      const k = this.sk
      if (!k.on) {
        const r = this.stick.getBoundingClientRect()
        this.steerStick = r; this.stickRadius = r.width / 2
      } else {
        const r = this.stickRadius ||= this.stick.offsetWidth / 2
        const x = k.x + k.w, y = k.y + k.h
        this.steerStick = { left: Math.min(k.x-r,x-27), right: Math.max(k.x+r,x+27),
          top: Math.min(k.y-r,y-27), bottom: Math.max(k.y+r,y+27) }
      }
      this.stickMoved = false
      this.steerBounds = null
    }
    return this.steerStick
  }
  private steerAt(dir: number): { x: number; y: number; dx: number; dy: number; side: boolean; n: number } | null {
    const w = VP.w, h = VP.h
    const stick = this.stickBounds(), margin = Math.max(15, Math.ceil(24 * Math.abs(Math.cos(dir))))
    // 手指從指尖往右下延伸，窄處可改從左邊指過來。箭頭半寬 22，含描邊留 24。
    for (const n of [96, 72, 48, 36]) for (const side of [false, true]) {
      const dx = Math.round(Math.sin(dir) * n), dy = Math.round(-Math.cos(dir) * n)
      for (let i = 0; i < h; i += 8) for (const sign of [1, -1]) {
        const y = h * .41 + i * sign
        for (let x = Math.floor(w * .46) + 1; x < w - 24; x += 8) {
          const ok = side ? this.fits(x, y, dx, dy, 68, margin, 26, 36, stick) : this.fits(x, y, dx, dy, 26, 36, 24, 68, stick)
          if (ok) return { x, y, dx, dy, side, n }
        }
      }
    }
    if (!this.guiding) {
      this.guiding = true; this.hud.classList.add('guiding'); this.obstacles = null
      return this.steerAt(dir)
    }
    return null
  }
  constructor() {
    const g = this.gaugeBox, bars = el('div', 'bars'); g.append(this.dep, bars)
    for (const [k, c] of [['o2', '#7cc8ff'], ['pw', '#ffcf5c'], ['hull', '#84e39a']]) { const r = el('div', 'ring', `<svg viewBox="0 0 40 40"><circle class="bg" cx="20" cy="20" r="17"/><circle class="fg" cx="20" cy="20" r="17" stroke-dasharray="106.800"/>${ringIc[k]}</svg><span></span>`); r.style.setProperty('--k', c); this.rings[k] = r; bars.append(r) }
    const tr = el('div', 'tr'); const b = (k: Act, c: string, ic: string, l = '') => { const e = el('button', c, ic); e.setAttribute('aria-label', l || k); this.btn[k] = e; return e }
    tr.append(b('cam', 'ib', IC.cam), b('pause', 'ib', IC.pause)); b('map', 'mini', '<div class="mm"></div><span></span>').setAttribute('aria-label', '海圖'); this.hud.append(this.zone, this.red, g, this.obj, this.stick, this.lever, b('scan', 'act scan', IC.scan + S('<path d="M6 6l12 12M18 6L6 18"/>').replace('<svg', '<svg class="x"'), '掃描'), b('sonar', 'act sonar', IC.sonar, '聲納'), b('lamp', 'act lampb', IC.lamp, '燈'), b('film', 'act filmb', IC.film, '攝影'), b('arm', 'act armb hot', IC.arm, '機械臂'), b('use', 'act armb hot', IC.jet, '水刀'), b('drop', 'act drop', IC.drop + '<svg class="pg" viewBox="0 0 100 100" style="stroke-width:4"><circle cx="50" cy="50" r="47" stroke-dasharray="295.300" stroke-dashoffset="295.300"/></svg>', '按住'), tr, this.btn.map)
    for (let i = 0; i < 14; i++) { const m = el('div', 'mk', '<svg viewBox="0 0 24 24"></svg><i></i><span></span>'); m.hidden = true; this.mks.push(m); this.hud.append(m) }
    this.ret.innerHTML = '<svg viewBox="0 0 100 100"><path d="M2 22V2h20M78 2h20v20M98 78v20H78M22 98H2V78"/><path class="p" d="M2 98h96" stroke="#ffb648" stroke-width="5" stroke-dasharray="96" stroke-dashoffset="96"/></svg><div class="nm"></div>'; this.ret.hidden = true
    this.vf.innerHTML = '<svg class="fr" viewBox="0 0 160 90" preserveAspectRatio="none"><path d="M2 20V2h22M136 2h22v18M158 70v18h-22M24 88H2V70"/></svg><div class="rec"><i></i><span>0:00</span></div><div class="msg"></div><div class="bar"><i></i></div><div class="lv"><i></i></div>'; this.vf.hidden = true; this.hud.insertBefore(this.vf, this.obj); this.hud.append(this.ret, this.card, this.rad, this.toastE, this.hintE); this.btn.arm.hidden = this.btn.drop.hidden = this.btn.use.hidden = true; this.hud.append(el('div', 'skp', '<svg viewBox="0 0 24 24"><path d="M6 6l7 6-7 6zM15 6v12"/></svg>')); this.root.append(this.hud, el('div', 'rot', IC.turn)); this.restStick()
  }
  private yr = el('div', 'yr', '<b></b><span>年</span>'); private yn = 0
  /** 縮時：只留一個大大的年數；0 就收起來 */
  year(n: number) { if (n === this.yn) return; if (!n !== !this.yn) { this.root.append(this.yr); this.yr.classList.toggle('in', !!n); this.hud.classList.toggle('cine', !!n) } this.yn = n; if (n) this.yr.firstChild!.textContent = String(n) }
  /** 被拖著跑：只留搖桿 */ tow(on: boolean) { if (this.ch('tow', on)) this.hud.classList.toggle('tow', on) }
  /** 播一段鏡頭時只留字幕 */ cine(on: boolean) { if (this.ch('cine', on)) this.hud.classList.toggle('cine', on) } get inCine() { return this.hud.classList.contains('cine') }
  show(v: boolean) { this.hud.classList.toggle('off', !v); this.hud.style.visibility = v ? 'visible' : 'hidden' }
  so: [number, number] | null = null /* 搖桿休息的位置：量一次就好，轉向時重量 */; restStick() { if (this.sk.on) this.stickMoved = true; if (this.hi === 'stick') this.redo(); this.sk.on = this.sk.p = false; this.ch('sk', ''); this.stick.style.transform = ''; this.stick.style.opacity = '.9'; (this.stick.firstChild as HTMLElement).style.transform = '' }
  private sk = { on: false, p: false, x: 0, y: 0, dx: 0, dy: 0, w: 0, h: 0 }
  /** 圓點跟著拇指：剛按下、或一次移動超過五點馬上畫，慢慢推時等統一寫介面的那一格 */
  setStick(x: number, y: number, dx: number, dy: number) { const k = this.sk; k.x = x; k.y = y; k.dx = dx; k.dy = dy; k.p = true; if (!k.on || Math.abs(dx - k.w) + Math.abs(dy - k.h) > 5) this.putStick() }
  putStick() { const k = this.sk; if (!k.p) return; k.p = false; k.on = true; const { x, y, dx, dy } = k; if (k.w !== dx || k.h !== dy) this.stickMoved = true; k.w = dx; k.h = dy; this.so ??= [this.stick.offsetLeft + this.stick.offsetWidth / 2, this.stick.offsetTop + this.stick.offsetHeight / 2]; const t = `translate(${Math.round(x - this.so[0])}px,${Math.round(y - this.so[1])}px)`; if (this.ch('sk', t)) { this.stickMoved = true; this.stick.style.transform = t } if (this.stick.style.opacity !== '1') this.stick.style.opacity = '1'; (this.stick.firstChild as HTMLElement).style.transform = `translate(${dx}px,${dy}px)` }
  /** 值有變才寫進 DOM；每格重寫一樣的字也會拖慢手機 */
  private was = new Map<string, unknown>(); private ch(k: string, v: unknown) { if (this.was.get(k) === v) return false; this.was.set(k, v); return true }
  wrongCode(a: 'lamp' | 'sonar') {
    for (const el of [this.btn[a], this.obj]) el.animate?.(
      [{ backgroundColor: '#ef493a', color: '#fff' }, { backgroundColor: 'transparent' }], 450)
  }
  cipher(on: boolean) {
    this.hud.classList.toggle('cipher', on)
    this.stickMoved = true
    this.obstacles = null
  }
  armMode(on: boolean) { if (this.ch('armMode', on)) { this.hud.classList.toggle('armon', on); this.obstacles = null } }
  chartHint(on: boolean, firstStick = false) { if (this.ch('firstStick', firstStick)) { this.btn.map.hidden = firstStick; this.obstacles = null } if (this.ch('mapNew', on)) this.btn.map.classList.toggle('nw', on) }
  actions(arm: boolean, film: boolean, recording: boolean) {
    const b = this.btn
    if (this.ch('dropHidden', b.drop.hidden)) this.obstacles = null
    if (this.ch('armVisible', arm)) { b.arm.hidden = !arm; this.obstacles = null }
    if (this.ch('filmVisible', film)) { b.film.hidden = !film; this.obstacles = null }
    if (this.ch('filmActive', recording)) { b.film.classList.toggle('on', recording); b.scan.hidden = recording; this.obstacles = null }
  }
  controls(scanning: boolean, fresh: boolean, target: boolean, arm: boolean, lamp: boolean, power: boolean, ready: boolean, ping: boolean, cam: boolean) {
    const b = this.btn
    if (this.ch('scanning', scanning)) b.scan.classList.toggle('on', scanning)
    if (this.ch('canScan', fresh && !scanning)) b.scan.classList.toggle('hot', fresh && !scanning)
    if (this.ch('scanOff', !target && !arm)) b.scan.classList.toggle('no', !target && !arm)
    if (this.ch('retract', arm)) { const st = arm ? '收回' : '掃描'; b.scan.dataset.k = st; b.scan.setAttribute('aria-label', st) }
    if (this.ch('lampOn', lamp && power)) b.lamp.classList.toggle('on', lamp && power)
    if (this.ch('power', power)) b.lamp.classList.toggle('no', !power)
    if (this.ch('sonarOff', !ready || (!power && !ping))) b.sonar.classList.toggle('no', !ready || (!power && !ping))
    if (this.ch('pingHot', ping)) b.sonar.classList.toggle('hot', ping)
    if (this.ch('cockpit', cam)) b.cam.classList.toggle('on', cam)
  }
  leverHidden(on: boolean) { if (this.ch('leverHidden', on)) this.lever.style.visibility = on ? 'hidden' : '' }
  setLever(v: number) { if (this.ch('lever', Math.round(v * 148))) (this.lever.querySelector('.kn') as HTMLElement).style.transform = `translateY(${-v * 74}px)` }
  private hv = 1; private hvT = 0
  gauges(m: number, rating: number, o2: number, pw: number, hull: number) {
    if (this.ch('m', Math.round(m))) (this.dep.children[0] as HTMLElement).textContent = Math.round(m).toLocaleString(); const f = m / rating, col = f > 1 ? 'var(--r)' : f > .85 ? 'var(--a)' : 'var(--c)', w = Math.round(Math.min(1, f) * 200) / 2; if (this.ch('f', col + w)) { const s = this.dep.querySelector('span') as HTMLElement; s.style.transform = `scaleX(${w / 100})`; if (this.ch('fc', col)) s.style.background = col } if (this.ch('rt', rating)) this.dep.querySelector('em')!.textContent = `${rating.toLocaleString()} m`; if (this.ch('nl', f > .7)) this.dep.classList.toggle('nl', f > .7)
    this.gauge('o2', o2); this.gauge('pw', pw); this.gauge('hull', hull)
  }
  private gauge(k: 'o2' | 'pw' | 'hull', v: number) {
    { if (!this.ch(k, Math.ceil(v * 200))) return; const r = this.rings[k]; (r.querySelector('.fg') as SVGElement).style.strokeDashoffset = String(106.8 * (1 - Math.max(0, Math.min(1, v)))); r.lastElementChild!.textContent = Math.ceil(v * 100) + ''; if (k === 'hull') { if (v < this.hv - 2e-4) { r.classList.add('hot'); CLOCK.clear(this.hvT); this.hvT = CLOCK.set(() => r.classList.remove('hot'), 3000) } else if (v > this.hv + .01) r.classList.remove('hot') /* 重新出發，船殼補滿了 */; this.hv = v } r.classList.toggle('low', v < .22); r.classList.toggle('half', v < .5) }
  }
  /** 目標：剛換的時候顯示名稱，幾秒後淡出，只留圓點或數字 */
  private ot = 0; private objT = ''
  /** 四個剪影，記到的換成照片；不用文字說明要做什麼 */
  private slotK = ''; get isSlots() { return this.objK.startsWith('S') }
  slots(l: { k: SpeciesId; on: boolean; nx: boolean }[]) { const k = 'S' + l.map((q) => q.k + (q.on && this.fly !== q.k) + q.nx).join(); if (k === this.objK) return; const was = this.objK; this.objK = k; this.objT = ''; this.obj.classList.remove('q'); const ks = l.map((q) => q.k).join(); if (!was.startsWith('S') || ks !== this.slotK) this.placeSlots(l.length); if (!was.startsWith('S') || ks !== this.slotK) this.obj.innerHTML = `<div class="slots">${l.map((q) => `<i data-k="${q.k}"><img src="img/s_${q.k}.webp" alt=""></i>`).join('')}</div>`; this.slotK = ks; l.forEach((q) => { const e = this.obj.querySelector(`[data-k=${q.k}]`) as HTMLElement, on = q.on && this.fly !== q.k; e.classList.toggle('nx', q.nx); if (on !== e.classList.contains('on')) { e.classList.toggle('on', on); (e.firstChild as HTMLImageElement).src = `img/${on ? '' : 's_'}${q.k}.webp` } }) }
  objective(t: string, s = '', dots?: [number, number]) { const k = t + s + dots; if (k === this.objK) return; if (this.isSlots) this.obj.style.transform = this.obj.style.left = this.obj.style.top = ''; this.objK = k; if (t !== this.objT) { this.objT = t; this.obj.classList.remove('q'); CLOCK.clear(this.ot); this.ot = CLOCK.set(() => this.obj.classList.add('q'), 4500) } this.obj.innerHTML = `${dots ? `<div class="dots">${Array.from({ length: dots[1] }, (_, i) => `<i class="${i < dots[0] ? 'on' : ''}"></i>`).join('')}</div>` : ''}${s ? `<span>${s}</span>` : ''}<b>${t}</b>` }
  private mx = Array.from({ length: 14 }, () => ({ on: false /* 跟剛做好的標記一樣是收著的 */, x: NaN, y: NaN, a: -1, e: NaN, t: ' ', c: '', p: '', link: false, dx: NaN, dy: NaN }))
  /** 這一格不是統一寫介面的那一格：位置差不到兩點就先不動 */ near = false
  private markerCount = 0
  markers(l: Mk[], n: number) {
    const end = Math.min(this.mks.length, Math.max(n, this.markerCount))
    this.markerCount = n
    for (let i = 0; i < end; i++) {
      const m = this.mks[i], w = this.mx[i], on = i < n; if (w.on !== on) { w.on = on; m.hidden = !on } if (!on) continue; const d = l[i], ed = d.edge !== null, cn = MKC[d.k][(ed ? 1 : 0) + (d.y > VP.h - 96 ? 2 : 0)], changed = w.c !== cn; if (changed) { w.c = cn; m.className = cn }
      const x = Math.round(d.x * 2) / 2, y = Math.round(d.y * 2) / 2; if ((x !== w.x || y !== w.y) && (!this.near || Math.abs(x - w.x) + Math.abs(y - w.y) >= 2)) { w.x = x; w.y = y; m.style.transform = `translate(${x}px,${y}px)` } const a = Math.round(d.a * 20) / 20; if (a !== w.a) { w.a = a; m.style.opacity = a as unknown as string }
      const linked = d.tx !== undefined && d.ty !== undefined && !ed && (d.k === 'o' || d.k === 's' || d.k === 'w')
      if (changed || linked !== w.link) m.classList.toggle('link', linked)
      if (linked && (!this.near || !w.link)) {
        const dx = Math.round(d.tx! - w.x), dy = Math.round(d.ty! - w.y)
        if (w.dx !== dx || w.dy !== dy) {
          w.dx = dx; w.dy = dy
          m.style.setProperty('--tx', dx+'px'); m.style.setProperty('--ty', dy+'px')
          m.style.setProperty('--angle', Math.atan2(dy,dx)+'rad'); m.style.setProperty('--line', Math.hypot(dx,dy)+'px')
        }
      }
      w.link = linked
      const p = ed ? MKP.e : MKP[d.k]; if (w.p !== p) { w.p = p; m.firstElementChild!.innerHTML = p } const r = ed ? Math.round(d.edge! * 50) / 50 : 9; if (r !== w.e && !(this.near && w.e !== 9 && r !== 9)) { w.e = r; (m.firstElementChild as SVGElement).style.transform = ed ? `rotate(${r}rad)` : '' } if (w.t !== d.txt) { w.t = d.txt; m.lastElementChild!.textContent = d.txt }
    }
  }
  private rv!: SVGElement; private rp!: SVGElement; private rn!: HTMLElement
  /** 框的大小用縮放，不改寬高，不觸發重排 */
  reticle(x: number, y: number, s: number, name: string, p: number, on: boolean) { const fr = this.ch('ro', on) /* 剛出現：這一格就寫齊 */; if (fr) this.ret.hidden = !on; if (!on) return; if (!this.rp) { this.rv = this.ret.firstElementChild as SVGElement; this.rp = this.rv.querySelector('.p') as SVGElement; this.rn = this.ret.lastElementChild as HTMLElement } const X = Math.round(x * 2) / 2, Y = Math.round(y * 2) / 2, Z = Math.round(s); if ((!this.near || fr || Math.abs(X - this.rX) + Math.abs(Y - this.rY) >= 2) && this.ch('rx', X * 1e5 + Y)) { this.rX = X; this.rY = Y; this.ret.style.transform = `translate(${X}px,${Y}px)` } if (this.near && !fr) return; if (this.ch('rs', Z)) { this.rv.style.transform = `scale(${Z / 96})`; this.rn.style.transform = `translate(-50%,${Z / 2 + 6}px)` } if (this.ch('rq', Math.round(p * 96))) this.rp.style.strokeDashoffset = String(96 - Math.round(p * 96)); if (this.ch('rn', name)) this.rn.textContent = name }
  private rX = 0; private rY = 0; private pA: Animation[] = []; private pT = 0
  /** 會一直循環的小動畫（光圈、提示的手指）在樣式裡是停住的，由這裡一秒推 20 次：畫布每格都在更新時，跑著的 CSS 動畫會讓瀏覽器每格重算樣式 */
  pulse(dt: number) { if ((this.pT -= dt) < 0) { this.pT = .3; this.pA = this.hud.getAnimations({ subtree: true }).filter((a) => a.playState === 'paused') } for (const a of this.pA) if (a.currentTime !== null) a.currentTime = +a.currentTime + dt * 1000 }
  /** 新生物：閃一下、照片定住半秒，再飛進目標格（沒有格子就飛進圖鑑） */
  fly = ''
  /** 照片飛進格子的動作 */ private flyK(dx: number, dy: number): Keyframe[] { const c = 'translate(-50%,-50%)'; return [{ transform: `${c} scale(1.35)`, opacity: 0 }, { transform: `${c} scale(1) rotate(-3deg)`, opacity: 1, offset: .12 }, { transform: `${c} scale(1.03) rotate(-2deg)`, opacity: 1, offset: .68 }, { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.13) rotate(4deg)`, opacity: .9 }] }
  clearPhotos() {
    this.fly = ''
    for (const e of this.hud.querySelectorAll('.pho,.fl,.bk')) {
      for (const a of e.getAnimations()) { a.onfinish = a.oncancel = null; a.cancel() }
      e.remove()
    }
  }
  photo(id: SpeciesId, cv: HTMLCanvasElement, pts: number) {
    const f = el('div', 'fl'), e = el('div', 'pho'), n = el('p', '', `<b>${SPECIES[id].zh}</b><em>+${pts}</em>`); e.append(cv, n); this.hud.append(f, e); f.animate([{ opacity: .9 }, { opacity: 0 }], { duration: 380, easing: 'ease-out' }).onfinish = () => f.remove(); this.fly = id
    let s = (this.hud.querySelector('.itinerary .next') ?? this.obj.querySelector(`[data-k=${id}]`)) as HTMLElement | null, bk: HTMLElement | null = null; if (!s) { bk = s = el('div', 'bk', IC.book); this.hud.insertBefore(bk, e) } const r = s.getBoundingClientRect(), dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight * .44
    const land = () => { if (!e.isConnected) return; if (this.fly === id) this.fly = ''; e.remove(); if (bk) { bk.classList.add('hit'); CLOCK.set(() => bk!.remove(), 520) } }, a = e.animate(this.flyK(dx, dy), { duration: 1700, easing: 'cubic-bezier(.4,.1,.4,1)' }); a.onfinish = land; a.oncancel = land
  }
  /** 記錄到生物：只報名字、星等、點數；介紹在圖鑑 */
  species(id: SpeciesId, pts: number, st = 0) { this.card.innerHTML = `<b>${SPECIES[id].zh}</b>${st ? star(st) : ''}<em>+${pts}</em>`; this.card.classList.add('in'); CLOCK.clear(this.ct); this.ct = CLOCK.set(() => this.card.classList.remove('in'), 2600) }
  /** 無線電字幕；顏色分辨是誰在說 */
  radio(who: string, txt: string, sec: number) { CLOCK.clear(this.rdt); if (!txt) { this.rad.classList.remove('in'); return } this.rad.className = 'rad in ' + who; this.rad.textContent = txt; this.rdt = CLOCK.set(() => this.rad.classList.remove('in'), sec * 1000) }
  private fon = false
  finder(on: boolean, sec: number, q: number, p: number, msg: string) {
    const fresh = this.fon !== on
    if (fresh) { this.fon = on; this.vf.hidden = !on }
    if (!on || (!fresh && this.near)) return
    const c = this.vf.children
    if (this.ch('ftime', Math.floor(sec))) c[1].lastElementChild!.textContent = `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`
    if (this.ch('fmsg', msg)) c[2].textContent = msg
    if (this.ch('fprog', Math.round(p * 500))) (c[3].firstChild as HTMLElement).style.transform = `scaleX(${p})`
    if (this.ch('fqual', Math.round(q * 500))) (c[4].firstChild as HTMLElement).style.transform = `scaleY(${q})`
    if (this.ch('fok', q > .55)) this.vf.classList.toggle('ok', q > .55)
  }
  useBtn(k: '' | 'jet' | 'vent' | 'wing', on = false) { const b = this.btn.use; if (this.ch('useon', on)) b.classList.toggle('on', on); if (!this.ch('use', k)) return; this.obstacles = null; b.hidden = !k; if (!k || b.dataset.k === k) return; b.dataset.k = k; b.innerHTML = IC[k]; b.setAttribute('aria-label', { jet: '水刀', vent: '排氣', wing: '滑翔翼' }[k]) }
  clearToast() { this.toastE.classList.remove('in') }
  toast(t: string, warn = false, ms = 2600) { this.toastE.textContent = t; this.toastE.className = 'toast in' + (warn ? ' w' : ''); CLOCK.clear(this.tt); this.tt = CLOCK.set(() => this.toastE.classList.remove('in'), ms) }
  /** 現在該往哪推：搖桿圈外的箭頭（null＝不用）、壓載桿的上下箭頭（正＝上） */
  private au: HTMLElement | null = null; aim(a: number | null, v: number) { if (this.hi === 'stick' || this.hi === 'lever') { a = null; v = 0 } /* 大手指正在示範，小箭頭先收起來 */ const q = a === null ? 999 : Math.round(a * 9.55) * 6; if (this.ch('aim', q)) { this.stick.classList.toggle('aim', q < 999); if (q < 999) (this.au ??= this.stick.querySelector('u')!).style.transform = `rotate(${q}deg)` } if (this.ch('av', v)) this.lever.dataset.a = v > 0 ? 'u' : v < 0 ? 'd' : '' }
  /** 現在示範的是哪個操作、往哪邊 */ get hintK() { return this.hi as '' | HintK } hintD = 0; get hintT() { return this.ht }
  /** 搖桿跑掉了、螢幕轉了：下一格重新量位置 */ redo() { this.hk = this.hi = '-'; this.ht = this.hq = '' }
  /** 玩家正在照做：手指先讓開，放手又回來 */ doing(on: boolean) { if (!this.ch('hdo', on)) return; this.hintE.classList.toggle('do', on); if (!on && (this.hi === 'stick' || this.ht === 'mid')) this.redo() /* 搖桿這時在拇指底下 */ }
  /** 操作示範：手指畫在那個操作真正的位置上。點＝外圈擴散，按住＝外圈慢慢填滿，拖＝箭頭指著方向。dir：0＝上，順時針為正 */
  hint(kind: '' | HintK, txt = '', dir = 0) {
    if (kind !== 'steer' && this.guiding) {
      this.guiding = false; this.hud.classList.remove('guiding'); this.obstacles = null
    }
    const steering = kind === 'steer' && this.hk === kind + txt
    const moved = kind === 'steer' && (this.stickMoved || Math.round(dir * 5.73) !== Math.round(this.hintD * 5.73) || !this.obstacles || this.steerBounds !== this.obstacles)
    this.hintD = dir; const E = this.hintE; if (txt !== 'mid' && (kind === 'stick' || kind === 'lever' || kind === 'steer' || kind === 'drag')) { const r = Math.round(dir * 5.73) * 10; if (this.ch('hr', r + (kind === 'steer' ? 2000 : kind === 'lever' ? 1000 : 0))) { const n = kind === 'steer' ? 96 : kind === 'lever' ? 60 : 50, d = r / 57.3; E.style.setProperty('--r', r + 'deg'); E.style.setProperty('--dx', Math.round(Math.sin(d) * n) + 'px'); E.style.setProperty('--dy', Math.round(-Math.cos(d) * n) + 'px'); E.dataset.dir = d.toFixed(2) } }
    if (!moved && kind === this.hi && txt === this.ht) return; const k = kind + txt; if (k === this.hq && --this.hqN > 0) return; this.hq = ''; this.hi = kind; this.ht = txt; if (!moved && k === this.hk) return; this.hk = k; E.dataset.k = kind; E.dataset.t = txt; if (!kind) { E.innerHTML = ''; return }
    const R = (e: HTMLElement) => e.getBoundingClientRect(), W = VP.w, H = VP.h, F = (c: string) => `<div class="f ${c}"><b></b>${HAND}</div>`; let x = W * .56, y = H * .41, h = ''
    if (kind === 'stick' || kind === 'lever' || kind === 'steer' || kind === 'drag') {
      if (kind === 'stick' || kind === 'lever') { const r = R(kind === 'stick' ? this.stick : this.lever); x = r.left + r.width / 2; y = r.top + r.height / 2 }
      if (kind === 'steer') {
        const p = this.steerAt(Math.round(dir * 5.73) / 5.73)
        this.steerBounds = this.obstacles
        if (!p) return this.late(k)
        this.steerLength = p.n
        {
          x = p.x; y = p.y
          E.style.setProperty('--dx', p.dx + 'px'); E.style.setProperty('--dy', p.dy + 'px')
          E.style.setProperty('--len', p.n + 'px'); E.dataset.side = p.side ? '1' : ''
        }
        if (steering) { E.style.left = x + 'px'; E.style.top = y + 'px'; return }
      }
      const hid = kind === 'lever' ? this.lever : null; if (hid && getComputedStyle(hid).visibility === 'hidden') return this.late(k)
      if (txt === 'rel') h = `<svg class="rp" viewBox="0 0 100 100" style="width:84px;height:84px;margin:-42px"><circle class="c0" cx="50" cy="50" r="45"/><circle class="c2" cx="50" cy="50" r="45"/></svg>${F('lf')}` /* 放開 */; else if (txt === 'mid') { /* 從桿子現在的位置推回正中間 */ const q = R(this.lever.querySelector('.kn') as HTMLElement), y1 = q.top + q.height / 2, shift = Math.round(y - y1); E.style.setProperty('--dx', '0px'); E.style.setProperty('--dy', shift + 'px'); this.was.delete('hr'); y = y1; h = `<svg class="rp" viewBox="0 0 100 100" style="width:64px;height:64px;margin:${shift - 32}px -32px"><circle class="c0" cx="50" cy="50" r="45"/><circle class="c2" cx="50" cy="50" r="45"/></svg>${F('dg')}` } else {
      const n = kind === 'lever' || kind === 'steer' ? 96 : 92, a = `<svg viewBox="0 0 44 ${n}" style="height:${kind === 'steer' ? 'var(--len,96px)' : n + 'px'}"><path d="M15 ${n}V25H3L22 3l19 22H29v${n - 25}z"/></svg>`; h = `<div class="trk${kind === 'steer' ? ' w' : ''}">${a}</div>${F('dg')}` }
    } else { const e = this.btn[kind], r = R(e), z = e.offsetWidth, hold = txt === '按住', cs = getComputedStyle(e); if (!r.width || cs.visibility === 'hidden' || cs.pointerEvents === 'none') return this.late(k); x = r.left + r.width / 2; y = r.top + (kind === 'map' ? r.height * 48 / 114 : r.height / 2); const s = z + 20; h = `<svg class="rp ${hold ? 'hl' : 'tp'}" viewBox="0 0 100 100" style="width:${s}px;height:${s}px;margin:${-s / 2}px"><circle class="c0" cx="50" cy="50" r="45"/><circle class="c1" cx="50" cy="50" r="45"/></svg>${F(hold ? 'hp' : 'tp')}${txt ? `<p style="top:${-z / 2 - 38}px">${txt}</p>` : ''}` }
    this.pT = 0; E.style.left = x + 'px'; E.style.top = y + 'px'; E.innerHTML = h
  }
  /** 按鈕還沒出現、或還按不到：過十幾格再看，量位置會逼瀏覽器重排 */ private late(k: string) { this.hk = this.hi = this.ht = ''; this.hq = k; this.hqN = 15; this.hintE.replaceChildren() }
  private hi = ''; private ht = ''; private hq = ''; private hqN = 0
  danger(v: number) { if (this.ch('red', Math.round(v * 50))) this.red.style.opacity = String(v) }
  drop(v: number) { if (this.ch('drop', Math.round(v * 295))) (this.btn.drop.querySelector('.pg circle') as SVGElement).style.strokeDashoffset = String(295.3 * (1 - v)) }
  private sink: ((e: HTMLElement) => void) | null = null
  /** 等那片海域準備好：主按鈕轉圈 */ busy(on: boolean, txt = '') { this.scr?.querySelectorAll<HTMLElement>('.go').forEach((b) => { b.classList.toggle('w', on); const q = b.firstChild; if (q?.nodeType !== 3) return; if (on && txt) { b.dataset.t ??= q.textContent!; q.textContent = txt } else if (!on && b.dataset.t) { q.textContent = b.dataset.t; delete b.dataset.t } }) }
  screen(e: HTMLElement | null) { if (this.sink) { if (e) this.sink(e); return } this.offs.forEach(f=>f()); this.scr?.remove(); this.scr = e; if (e) this.root.insertBefore(e, this.root.lastElementChild) }
  /** 載入中就能按「下潛」：按了先記著，載完自動出發。整段載入都是同一顆按鈕，手指按到一半才不會被換掉 */
  want = false
  loading(p: number) { let e = this.root.querySelector('.scr.load') as HTMLElement | null; if (!e) { e = el('div', 'scr title load', '<h1>深海潛航</h1><div class="row"><button class="go">玩</button>' + HAND + '</div>'); this.scr = e; this.root.prepend(e) } if (!this.scr) this.scr = e; const b = e.querySelector('.go') as HTMLButtonElement; if ((window as any).W1) this.want = true; if (!b.dataset.k) { b.dataset.k = '1'; b.onclick = null; e.onclick = () => { this.want = true; b.classList.add('w') } /* 點畫面任何地方都算 */ } b.classList.toggle('w', this.want); b.style.setProperty('--p', String(p)) }
  private portalHome(parent:HTMLElement){
    if(window.parent===window)return
    const b=el('button','ib portal',S('<path d="M3 11l9-8 9 8M5 10v11h5v-7h4v7h5V10"/>'))
    b.setAttribute('aria-label','主頁')
    b.onclick=()=>window.parent.postMessage({type:'portal-home'},location.origin)
    parent.append(b)
  }
  title(go:()=>void,chart:()=>void,_meet?:unknown,_eco?:HTMLElement,_nova?:unknown,next='',pod=0){
    const e=el('div','scr title','<h1>深海潛航</h1>'),r=el('div','row'),b=el('button','go','玩')
    const k=el('button','ib atlasEntry',IC.chart)
    k.setAttribute('aria-label','碼頭海圖');k.onclick=chart;b.onclick=go
    r.append(b);r.insertAdjacentHTML('beforeend',HAND)
    e.append(el('p','','下一站　'+next),r,k)
    if(pod)e.append(el('div','homePod',IC.ray+(pod>1?IC.beluga+IC.beluga:'')))
    this.portalHome(e);this.screen(e)
  }
  /** 入口網站的選單開著：按到一半的長按取消、飛到一半的照片停住，回來接著演 */
  private offs = new Set<() => void>(); private fz: Animation[] = []
  private diveAnimations: Animation[] = []
  pauseDive(on: boolean) {
    if (on) {
      this.diveAnimations = this.hud.getAnimations({ subtree: true }).filter(a => a.playState === 'running')
      for (const a of this.diveAnimations) { a.pause(); a.currentTime = a.currentTime }
    } else {
      for (const a of this.diveAnimations) if (a.playState === 'paused') a.play()
      this.diveAnimations = []
    }
  }
  freeze(on: boolean) { this.root.inert = on; if (on) { this.offs.forEach((f) => f()); this.fz = this.root.getAnimations({ subtree: true }).filter((a) => a.playState === 'running'); for (const a of this.fz) { a.pause(); a.currentTime = a.currentTime /* 立刻停，不等下一格 */ } } else { for (const a of this.fz) if (a.playState === 'paused') a.play(); this.fz = [] } }
  paused(cb:{go:()=>void;again:()=>void;home:()=>void;ql:()=>void;ask:()=>void;chart:()=>void;
    camera:()=>boolean;raised:boolean;swap:()=>boolean;aid:()=>boolean;left:boolean;easy:boolean},extra:HTMLElement,q:number,eco?:HTMLElement){
    const e=el('div','scr mid ps'),c=el('div','cn'),m=el('div','pg0')
    const add=(root:HTMLElement,ic:string,label:string,run:()=>void)=>{
      const b=el('button','ib',ic);b.setAttribute('aria-label',label)
      b.onclick=()=>{if(!this.root.inert && !root.inert)run()};root.append(b);return b
    }
    const ask=(ic:string,name:string,run:()=>void)=>{
      add(c,ic,name,()=>{
        const panel=el('div','decide',ic)
        const dismiss=()=>{panel.inert=true;panel.remove();this.offs.delete(dismiss);c.inert=m.inert=extra.inert=false}
        c.inert=m.inert=extra.inert=true;this.offs.add(dismiss)
        add(panel,'✓','是',()=>{dismiss();run()})
        add(panel,'✕','否',dismiss);e.append(panel)
      })
    }
    ask(IC.ship,'回首頁',cb.home);ask(IC.again,'重來',cb.again)
    add(c,IC.chart,'海圖',cb.chart)
    const view=add(c,IC.cam,'俯視',()=>view.classList.toggle('on',cb.camera()))
    view.classList.toggle('on',cb.raised)
    const swap=add(c,'⇄','左右手互換',()=>swap.classList.toggle('on',cb.swap()))
    const aid=add(c,'幫忙','幫忙',()=>aid.classList.toggle('on',cb.aid()))
    swap.classList.toggle('on',cb.left);aid.classList.toggle('on',cb.easy)
    ask(IC.gem,'畫質 '+(q+1),cb.ql)
    if(eco)c.append(eco)
    this.portalHome(c)
    const b=add(m,'繼續','繼續',cb.go);b.className='go'
    add(m,'？','操作',cb.ask).className='qm'
    e.append(c,m,extra);this.screen(e)
  }
  private next(s: DockState, cb: DockCb) {
    const g = s.big, e = el('div', 'scr big', `<img class="bp" src="img/b_${g.pic}.webp" alt=""><h2>${g.name}${g.st ? star(g.st) : ''}</h2>`), m = el('button', 'ib bm', IC.chart + (s.dots.length ? '<i></i>' : '')), b = el('button', 'go', (g.cost ? `升級${IC.pts}${g.cost.toLocaleString()}` : '出發') + HAND), t = performance.now(); m.setAttribute('aria-label', '海圖'); b.setAttribute('aria-label', g.cost ? '升級' : '出發')
    m.onclick = () => cb.tab(cb.home()); b.onclick = cb.go; e.onclick = (ev) => { if (!g.cost /* 要花點數的只認按鈕 */ && !(ev.target as Element).closest('button') && performance.now() - t > 350) cb.go() }; e.append(m, b); this.screen(e)
  }
  private album(d:DockState['day']){
    const album=el('section','atlas')
    for(const zone of Object.keys(ZONES) as ZoneId[]){
      const grade=' CBAS'[d.atlas?.[zone]??0]?.trim() || ''
      const card=el('span', (grade?'earned ':'')+(zone===d.today?'today':''),
        '<img loading="lazy" src="img/'+(zone==='passage'?'whaleshark':zone==='moon'?'turtle':'z_'+zonePic(zone))+'.webp" alt="'+ZONES[zone].zh+'">'+(zone==='floe'&&grade?polarBadge(15):'')+'<b>'+grade+'</b>')
      card.dataset.grade=grade
      album.append(card)
    }
    return album
  }
  private pics = new Map<string, HTMLImageElement>()
  /** 先把下一張大照片解碼好，換頁時不會閃 */
  ready(pic: string) { if (this.pics.has(pic)) return; const i = new Image(); i.src = `img/b_${pic}.webp`; i.decode?.().catch(() => {}); this.pics.set(pic, i) }
  dock(s: DockState, cb: DockCb) {
    if (s.tab === 'go') return this.next(s, cb)
    const sea = s.tab === 'job' || s.tab === 'day', e = el('div', 'scr dk t-' + s.tab), top = el('div', 'tabs'), bk = el('button', 'bkk', IC.back), body = el('div', 'dkb'), P = (n: number) => IC.pts + n.toLocaleString()
    bk.setAttribute('aria-label', '返回'); bk.onclick = () => (s.tab === 'book' ? cb.back() : cb.tab('go')); top.append(bk); if (s.tab !== 'book') /* 圖鑑只有照片，其他都從海圖進去 */ { for (const [k, n, ic] of [['job', '海圖', IC.chart], ['base', '基地', IC.base], ['gear', '潛艇', IC.sub], ['book', '圖鑑', IC.book]] as [Tab, string, string][]) { const on = k === s.tab || (k === 'job' && sea), b = el('button', on ? 'on' : '', `${ic}<span>${n}</span>${s.dots.includes(k) ? '<i></i>' : ''}`); b.setAttribute('aria-label', n); b.onclick = () => { if (!on) cb.tab(k === 'job' ? cb.home() : k) }; top.append(b) } top.append(el('span', 'sp')); if (!sea) { const b = el('button', 'go tg', '出發'); b.onclick = cb.go; top.append(b) } /* 每一頁都看得到出發 */ top.append(el('b', 'pt', P(s.pts))) } e.append(top, body)
    if (sea) { // 海圖上的照片圖釘：點哪裡就去哪裡
      const l = el('div', 'sea', '<canvas></canvas>'), r = el('div', 'det'), pins: { b: HTMLElement; x: number; z: number; far: boolean; i: number }[] = [], day = s.tab === 'day', d = s.day
      const thumb=(i:number,pic:string)=>i===18?'spermwhale':i===17||i===DAILY&&d.today==='passage'?'whaleshark':i===16 || (i===DAILY && d.today==='moon')?'turtle':'z_'+pic
      const pin = (i: number, pic: string, name: string, x: number, z: number, cls: string, h: string, f: () => void) => { const b = el('button', 'pin ' + cls, `<img src="img/${thumb(i,pic)}.webp" alt="">${(i===14||i===15)&&s.open(i)?polarBadge(i):''}${h}`); if (i === s.current) { b.classList.add('here'); b.setAttribute('aria-current','location') }
        b.setAttribute('aria-label', name + (i === s.current ? ' 目前位置' : '')); b.dataset.i = String(i); b.onclick = f; l.append(b); pins.push({ b, x, z, far: x > 500, i }); return b }
      MISSIONS.forEach((m, i) => { const lock = !s.open(i), b = pin(i, m.pic, m.name, m.at[0], m.at[1], `${s.fin[i] ? 'ok' : ''} ${lock ? 'lock' : ''} ${!day && i === s.sel ? 'sel' : ''} ${s.next.tab === 'job' && s.next.sel === i ? 'rec' : ''}`, lock ? IC.lock : s.fin[i] ? star(s.fin[i]) : '', () => { if (!lock) return cb.sel(i); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); const q = pins.find((q) => q.i === (s.fin[m.after] || m.after < 0 ? m.also : m.after))!.b; q.classList.add('rec') }) })
      pin(DAILY, d.pic, '今天', d.at[0], d.at[1], `day ${day ? 'sel' : ''} ${d.best ? 'ok' : s.next.tab === 'day' ? 'rec' : ''}`, `<u>${d.best ? d.best.g : '今天'}</u>`, () => cb.tab('day'))
      let pic = '', name = '', h = '', go = '出發', f = cb.go
      if (day) { pic = d.pic; name = d.zone; if (d.best) go = '再潛'; h = `<ul class="ck">${d.goals.map((g) => `<li>${g.txt}</li>`).join('')}</ul>` } /* 天候看海水、成績看圖釘 */
      else { const m = MISSIONS[s.sel]; pic = m.pic; name = m.name; if (m.hull > s.ups.hull) { go = '升級'; f = () => cb.tab('gear') } h = `<ul class="ck"><li class="${s.fin[s.sel] ? 'ok' : ''}">完成<em>${P(m.reward)}</em></li>${m.ch.map((c, i) => `<li class="${s.ch[s.sel * 2 + i] ? 'ok' : ''}">${c}</li>`).join('')}</ul>${s.best[s.sel] ? `<p class="bt">${Math.floor(s.best[s.sel] / 60)}:${String(Math.floor(s.best[s.sel] % 60)).padStart(2, '0')}</p>` : ''}` }
      r.innerHTML = `<div class="pic"><img src="img/${thumb(day?DAILY:s.sel,pic)}.webp" alt=""><h2>${name}</h2></div><p class="seaDepth">${day ? d.m : MISSIONS[s.sel].sub}　耐壓 ${HULL_RATING[s.ups.hull]} m</p>${h}`; if(!day&&(s.sel===14||s.sel===15))r.firstElementChild!.classList.add('icePic'); const g = el('button', 'go', go); g.onclick = f; r.firstElementChild!.append(g)
      if(day){
        const strip=el('section','diveWeek')
        for(let i=0;i<7;i++){
          const row=d.log[i], stamp=el('span','')
          if(row){stamp.textContent=row.g;stamp.setAttribute('aria-label',row.d+' '+row.g)}
          strip.append(stamp)
        }
        r.append(strip,this.album(d))
      }
      body.append(l, r)
      const lay = () => { const w = l.clientWidth, hh = l.clientHeight; if (!w) return; l.classList.toggle('grid', w < 310); if (w < 310) { for (const q of pins) q.b.style.cssText = ''; return } /* 太窄排不下圖釘：改成格子 */ const M = cb.board(l.querySelector('canvas')!, w, hh), R = w < 400 ? 28 : 29, ps = pins.map((q) => ({ q, x: q.far ? w - R - 10 : M.X(q.z), y: q.far ? R + 10 : M.Y(q.x), ox: 0, oy: 0 })); for (const o of ps) { o.ox = o.x; o.oy = o.y; if (o.q.i === DAILY) { o.x += 3; o.y -= 5 } }
        for (let n = 0; n < 60; n++) { for (let i = 0; i < ps.length; i++) for (let j = 0; j < i; j++) { const A = ps[i], B = ps[j], dx = A.x - B.x || .1, dy = A.y - B.y || .1, D = Math.hypot(dx, dy), k = (R * 2 + 11 - D) / 2; if (k > 0) { A.x += dx / D * k; A.y += dy / D * k; B.x -= dx / D * k; B.y -= dy / D * k } } for (const o of ps) { o.x = Math.max(R + 9, Math.min(w - R - 11, o.x)); o.y = Math.max(R + 9, Math.min(M.top - R - 13, o.y)) } }
        // 圖釘互推到邊界仍放不下（包括選中放大的那顆），退回可捲動格子。
        if (ps.some((a, i) => ps.some((b, j) => j < i && Math.hypot(a.x - b.x, a.y - b.y) < R * 2.16 + 1))) {
          l.classList.add('grid'); for (const q of pins) q.b.style.cssText = ''; return
        }
        const c = M.c; for (const o of ps) { o.q.b.style.cssText = `left:${o.x}px;top:${o.y}px;width:${R * 2}px;height:${R * 2}px`; if (o.q.far) continue; if (Math.hypot(o.x - o.ox, o.y - o.oy) > 6) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(o.ox, o.oy); c.lineTo(o.x, o.y); c.stroke() } c.fillStyle = '#fff'; c.beginPath(); c.arc(o.ox, o.oy, 3.5, 0, 7); c.fill() }
        for (const o of ps) if (!o.q.far && (o.q.i === DAILY) === day && (day || o.q.i === s.sel)) { const y = M.Z(day ? d.at[2] : MISSIONS[s.sel].at[2]); c.strokeStyle = 'rgba(255,182,72,.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(o.ox, M.top + 9); c.lineTo(o.ox, y); c.stroke(); c.fillStyle = '#ffb648'; c.beginPath(); c.arc(o.ox, y, 5, 0, 7); c.fill(); const t = day ? d.m : MISSIONS[s.sel].sub; c.font = '600 14px sans-serif'; c.textAlign = o.ox > w * .7 ? 'right' : 'left'; c.lineWidth = 3; c.strokeStyle = 'rgba(2,18,28,.8)'; const tx = o.ox + (o.ox > w * .7 ? -11 : 11), ty = Math.min(M.h - 6, Math.max(M.top + 22, y + 4)); c.strokeText(t, tx, ty); c.fillStyle = '#fff'; c.fillText(t, tx, ty) } }
      requestAnimationFrame(lay); RELAY.set(e, lay)
    }
    if (s.tab === 'base' || s.tab === 'gear') { const r = el('div', 'col side'); const row = (n: string, d: string, v: number, max: number, c: number | undefined, buy: () => void, need = false) => { const x = el('div', 'up', `<div><b>${n}</b><span>${d}</span><div class="pip">${Array.from({ length: max }, (_, q) => `<i class="${v > q ? 'on' : ''}"></i>`).join('')}</div></div>`), b = el('button', 'buy' + (need && c && s.pts >= c ? ' need' : ''), c ? P(c) : '✓'); b.disabled = !c || s.pts < c; b.onclick = buy; x.append(b); r.append(x) }
      const to = (a: string, b?: string) => (b ? `${a} <u>→</u> <em>${b}</em>` : a); if (s.tab === 'base') for (const k of Object.keys(MODS) as ModId[]) { if (!s.can(k)) continue; const m = MODS[k], v = s.base[k] ?? 0; row(m.zh, m.eff[0] + ' ' + (v ? to(m.eff[v], m.eff[v + 1]) : `<em>${m.eff[1]}</em>`), v, 3, m.cost[v], () => cb.build(k)) } else for (const k of Object.keys(UPGRADES) as UpId[]) { if (!s.can(k)) continue; const u = UPGRADES[k], v = s.ups[k]; row(u.zh, to(u.desc[v], u.desc[v + 1]), v, 2, u.cost[v], () => cb.buy(k), k === 'hull' && s.needHull) } body.append(el('div', 'sp'), r) }
    if (s.tab === 'book') { const ph = (k: string) => `<img src="img/${k}.webp" alt="" loading="lazy">`, g = el('div', 'book'), add = (n: string, h: string) => { const b = el('button', '', n + `<div hidden>${h}</div>`); b.onclick = () => { const d = b.lastElementChild as HTMLElement, v = !!d.hidden; g.querySelectorAll<HTMLElement>('button>div').forEach((q) => { q.hidden = true; q.parentElement!.classList.remove('op') }); d.hidden = !v; b.classList.toggle('op', v) }; g.append(b) }; for (const [k, q] of Object.entries(SPECIES)) if (s.seen[k]) add(ph(k) + `<b>${q.zh}</b>${star(s.photo[k] ?? 0)}`, `<i>${q.sci}　${q.depth}</i>${q.fact}`); else g.append(el('div', 'no', ph('s_' + k))); g.append(el('div', 'bh', `福順號　${s.relics.length}/${RELICS.length}`)); for (const q of RELICS) if (s.relics.includes(q.id)) add(ph(q.id) + `<b>${q.zh}</b>`, q.note); else g.append(el('div', 'no', ph('s_' + q.id))); if (s.fin[12]) {
        g.append(el('div','bh','沉艦打撈　'+(s.fin[13]?2:1)+'/2'))
        for (const i of [12,13]) {
          const m = MISSIONS[i], pic = ph('z_'+m.pic)
          if (s.fin[i]) add(pic+'<b>'+m.name.split('・')[1]+'</b>'+star(s.fin[i]),i===12?'浮出海面的第一聲鐘響。':'三條吊索，帶回整截耐壓艙。')
          else g.append(el('div','no',pic))
        }
      }
      if (s.fin[14]) {
        g.append(el('div','bh','冰層之下　'+(s.fin[15]?2:1)+'/2'))
        for(const i of [14,15]){
          const pic='<span class="icePrint">'+ph('z_ice')+(s.fin[i]?polarBadge(i):'')+'</span>'
          if(s.fin[i]) add(pic+'<b>'+MISSIONS[i].name.split('・')[1]+'</b>'+star(s.fin[i]),MISSIONS[i].ch.join('　'))
          else g.append(el('div','no',pic))
        }
      }
      if(s.fin[16])add(ph('turtle')+'<b>'+MISSIONS[16].name+'</b>'+star(s.fin[16]),'最後一隻也跟上了。')
      if(s.day.atlas)g.append(this.album(s.day))
      body.append(g) }
    this.screen(e)
  }
  result(r: Result, cb: { ok: () => void; again: () => void; home: () => void; next?: () => void }) {
    const page=el('div','scr res',star(r.stars.filter(s=>s.ok).length))
    const row=el('div','row'), go=el('button','go',cb.next?'下一關':'回船上')
    const again=el('button','ib',IC.again),home=el('button','ib',S('<path d="M3 11l9-8 9 8M5 10v11h5v-7h4v7h5V10"/>'))
    again.setAttribute('aria-label','重玩');home.setAttribute('aria-label','主頁')
    go.onclick=cb.next??cb.ok;again.onclick=cb.again;home.onclick=cb.home
    row.append(again,go,home);page.append(row)
    this.screen(page)
  }
  middle(t: string, p: string, bs: [string, () => void, boolean?][], extra?: HTMLElement) { const e = el('div', 'scr mid', `${t ? `<h1>${t}</h1>` : ''}${p ? `<p>${p}</p>` : ''}`); if (extra) e.append(extra); const r = el('div', 'row'); for (const [n, f, main] of bs) { const b = el('button', main ? 'go' : 'ghost', n); b.onclick = f; r.append(b) } e.append(r); this.screen(e) }
  /** 省電：一顆圖示，亮著就是開 */
  eco(on: boolean, f: (on: boolean) => void) { const b = el('button', 'ib eco' + (on ? ' on' : ''), IC.eco); b.setAttribute('aria-label', '省電'); b.setAttribute('aria-pressed', String(on)); b.onclick = (e) => { e.stopPropagation(); on = !on; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); f(on) }; return b }
  hasVoice = false; private keep: HTMLImageElement[] = []
  /** 瀏覽器第一次畫到某種介面樣式才會去編繪圖程式，下潛那一刻會停 0.1～0.3 秒。所以載入時先用幾乎看不見的濃度，把潛航介面和各頁輪流畫一次 */
  async prewarm(pages: (() => void)[], stop: () => boolean, hud = true) {
    const box = el('div', 'warm'), put = (e: HTMLElement) => { e.querySelectorAll('button,input').forEach((b) => ((b as HTMLButtonElement).disabled = true)); box.replaceChildren(e) } /* 看不見的按鈕不能按，也不會被讀出來 */; box.inert = true; box.setAttribute('aria-hidden', 'true'); const wait = (ms: number) => new Promise((r) => setTimeout(r, ms)), raf = () => new Promise((r) => requestAnimationFrame(r)), shown = () => Promise.race([raf().then(raf).then(() => wait(0)), wait(400)]); this.root.append(box)
    /* 畫兩次：第一次整張重畫，第二次只更新一小塊——瀏覽器這兩種用的繪圖程式不一樣，玩的時候多半是後者 */ const both = async () => { box.classList.remove('n'); await shown(); box.classList.add('n'); await shown() }
    if (hud) {
      await raf()
      const h = this.hud.cloneNode(true) as HTMLElement, q = (s: string) => h.querySelector(s) as HTMLElement; h.className = 'hud guided'
      const context=h.querySelector('.context')
      if(context){
        context.innerHTML=IC.scan
        q('.destination i').innerHTML=IC.arm
        q('.destination').style.transform='translate(320px,145px)'
        q('.itinerary').innerHTML='<i>✓</i><i class="next">'+IC.sonar+'</i><i>'+IC.ship+'</i>'
        q('.current').innerHTML='<i style="opacity:1;transform:translate(220px,300px) rotate(-1rad)"><b style="transform:translateX(calc(-100% + 180px))"></b></i>'
      }
      h.style.visibility = 'visible'; h.querySelectorAll<HTMLElement>('[hidden]').forEach((e) => (e.hidden = false))
      h.querySelectorAll<HTMLElement>('.mk').forEach((m, i) => { const e = i > 6; m.className = 'mk ' + 'ocswd'[i % 5] + (e ? ' e' : ''); m.style.transform = `translate(${60 + i * 50}px,${120 + (i % 3) * 60}px)`; m.firstElementChild!.innerHTML = e ? '<path d="M5 4l15 8-15 8 4-8z"/>' : ['<path d="M12 4l8 8-8 8-8-8z"/>', '<circle cx="12" cy="12" r="5"/>', '<path d="M4 13h16l-3 5H7zM12 13V5l5 5"/>'][i % 3]; if (e) (m.firstElementChild as SVGElement).style.transform = `rotate(${i}rad)`; m.lastElementChild!.textContent = `${i}62 m？` })
      await raf()
      const fly: [HTMLElement, number][] = [] /* 照片飛到一半的三個樣子 */; q('.crack').style.opacity = '.5'; q('.card').className = 'card in'; q('.card').innerHTML = `<b>鯨鯊</b>${star(2)}<em>+1234567890</em>`; q('.toast').className = 'toast in w'; q('.toast').textContent = '超過耐壓'; q('.rad').className = 'rad in'; q('.rad').textContent = '永海號失聯'; q('.vf').classList.add('ok'); q('.vf .msg').textContent = '靠近一點'
      q('.obj').innerHTML = '<div class="dots"><i class="on"></i><i></i></div><span>0:00</span>'; { const c = document.createElement('canvas'), e = el('div', 'pho', '<p><b>綠蠵龜</b><em>+90</em></p>'); c.width = 320; c.height = 200; e.prepend(c); c.getContext('2d')?.fillRect(0, 0, 320, 200); const f = el('div', 'fl'); f.style.opacity = '.5'; for (const t of [60, 500, 1500]) { const g = e.cloneNode(true) as HTMLElement, k = g.querySelector('canvas')!; k.getContext('2d')?.drawImage(c, 0, 0); fly.push([g, t]); h.append(g) } h.append(f, e, el('div', 'bk', IC.book)); }; q('.depth').classList.add('nl'); q('.depth em').textContent = '1,500 m'; h.querySelectorAll('.ring').forEach((r, i) => { r.classList.add(i ? 'half' : 'low'); r.lastElementChild!.textContent = '20' }); q('.sonar').classList.add('on')
      await raf()
      q('.ret').style.transform = 'translate(300px,160px)'; q('.ret .nm').textContent = '？'; q('.hint').style.cssText = 'left:420px;top:200px'
      // 和實際的拖曳、點按一樣使用 SVG 箭頭、光圈及暫停中的動畫。
      q('.hint').innerHTML = '<div class="trk"><svg viewBox="0 0 44 92" style="height:92px"><path d="M15 92V25H3L22 3l19 22H29v67z"/></svg></div><div class="f dg"><b></b>' + HAND + '</div>'
      const tap = el('div', 'hint big'); tap.style.cssText = 'left:220px;top:200px'; h.append(tap)
      tap.innerHTML = '<svg class="rp tp" viewBox="0 0 100 100" style="width:100px;height:100px;margin:-50px"><circle class="c1" cx="50" cy="50" r="45"/></svg><div class="f tp"><b></b>' + HAND + '</div>'
      if (stop()) return box.remove(); put(h); for (const [g, t] of fly) { const a = g.animate(this.flyK(-90, -120), { duration: 1700 }); a.pause(); a.currentTime = t } await both()
    }
    for (const [i, f] of pages.entries()) { if (stop()) break; /* 各頁照原本的寫法產生，只是放進看不見的盒子 */ this.sink = put; try { f() } finally { this.sink = null } await (i ? shown() : both()) }
    box.remove()
  }
  sliders(v: { music: number; sfx: number; voice: number }, cb: (m: number, s: number, v: number) => void) { const d = el('div', 'sls', ([['音樂', IC.music, v.music], ['音效', IC.sfx, v.sfx], ['語音', IC.voice, v.voice]] as [string, string, number][]).map(([n, i, x]) => `<label class="sl">${i}<input aria-label="${n}" type="range" min="0" max="1" step=".05" value="${x}"></label>`).join('')), i = d.querySelectorAll('input'); (d.children[2] as HTMLElement).hidden = !this.hasVoice; i.forEach((x) => (x.oninput = () => cb(+i[0].value, +i[1].value, +i[2].value))); return d }
}
export interface DockState { current: number; can: (k: UpId | ModId) => boolean; open: (i: number) => boolean; tab: Tab; pts: number; sel: number; fin: Record<number, number>; ch: Record<number, boolean>; best: Record<number, number>; ups: Record<UpId, number>; base: Partial<Record<ModId, number>>; seen: Record<string, number>; photo: Record<string, number>; relics: string[]; needHull: boolean; big: { pic: string; name: string; st: number; cost: number }; next: { txt: string; tab: Tab; sel?: number }; dots: Tab[]; day: { atlas?:Record<string,number>; today:string; at: [number, number, number]; m: string; zone: string; pic: string; cond: string[]; mul: number; goals: { txt: string; pts: number }[]; rare: string; best: { s: number; g: string } | null; log: { d: string; g: string }[] } }
export interface DockCb { tab: (t: Tab) => void; /** 圖鑑的返回：從哪裡來就回哪裡 */ back: () => void; sel: (i: number) => void; go: () => void; buy: (k: UpId) => void; build: (k: ModId) => void; /** 海圖頁：今天的還沒潛就先看今天 */ home: () => Tab; board: (cv: HTMLCanvasElement, w: number, h: number) => ReturnType<import('./map').SeaMap['board']> }
export { DAILY }
