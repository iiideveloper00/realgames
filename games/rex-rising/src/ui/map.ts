import { AREAS, type Hunts, type Area } from '../game/hunt'
import type { Game } from '../game/game'
import { ICON } from './hud'
import { save } from '../game/save'
import { H, N, SIZE, HALF, LM, beach, ashy } from '../world/terrain'
import { clamp, smooth } from '../core/g'
const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T
/** 大河和南原的名字直接寫在河面和平原上 */
const LABEL: Partial<Record<Area, [number, number]>> = { river: [-104, 211], south: [92, 266] }
const PLACES: [string, number, number, Area?][] = [...(Object.keys(AREAS) as Area[]).map((a) => [a === 'nest' ? '暴龍巢' : AREAS[a].name, ...AREAS[a].c, a] as [string, number, number, Area]), ['鏡湖', LM.lake[0], LM.lake[1]], ['蕨叢', LM.fernDeep[0], LM.fernDeep[1]]]
const DPR = () => Math.min(2, devicePixelRatio || 1)
/** 小地圖（自己在中間、上方是前方）與大地圖（上方是北方、打開時暫停）。地形圖用現成的高度格子畫一次 */
export class GameMap {
  open = false; onOpen?: () => void; onClose?: () => void; private base = document.createElement('canvas'); private mini = document.createElement('canvas'); private t = 0; private trail: [number, number][] = []; private name = ''; private lab: HTMLElement; private btn: HTMLButtonElement; private big: HTMLElement
  constructor(private g: Game, private hunts: Hunts) {
    const b = this.btn = document.createElement('button'); b.id = 'mini'; b.setAttribute('aria-label', '打開地圖'); this.lab = document.createElement('em'); b.append(this.mini, this.lab); $('#fade').before(b); b.addEventListener('pointerdown', (e) => e.stopPropagation()); b.addEventListener('click', () => this.onOpen?.())
    const m = this.big = document.createElement('div'); m.id = 'map'; m.innerHTML = `<canvas></canvas><button aria-label="關閉地圖">${ICON.close}</button>`; document.body.append(m); m.addEventListener('click', () => this.onClose?.()); m.addEventListener('pointermove', () => this.keep())
  }
  /** 地形底圖：水深、岸邊、灰原、山坡陰影 */
  bake() {
    const n = N - 1, c = this.base; c.width = c.height = n; const x = c.getContext('2d')!, im = x.createImageData(n, n), d = im.data
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = j * N + i, h = H[k], w = i * 2 - HALF, z = j * 2 - HALF, s = clamp(1 + (H[k + 1] - h + H[k + N] - h) * 0.16, 0.62, 1.32), ash = ashy(w, z) * 0.9, b = w > 150 ? beach(w, z) : 0, hi = smooth(6, 34, h); let r = 72 + hi * 58, g = 84 + hi * 34, u = 48 + hi * 42
      r += (70 - r) * ash; g += (58 - g) * ash; u += (54 - u) * ash; r += (176 - r) * b; g += (156 - g) * b; u += (116 - u) * b; r *= s; g *= s; u *= s
      const q = smooth(0.25, -0.25, h); if (q > 0) { const e = smooth(0, -5, h); r += (62 - e * 34 - r) * q; g += (98 - e * 40 - g) * q; u += (104 - e * 32 - u) * q }
      d.set([r, g, u, 255], (j * n + i) * 4)
    }
    x.putImageData(im, 0, 0)
  }
  where(x: number, z: number) { if (x < -104 && z < -78 && ashy(x, z) > 0.35) return AREAS.caldera.name; if (ashy(x, z) > 0.4) return AREAS.ash.name; if (z > 178) return z < 240 ? AREAS.river.name : AREAS.south.name; let b = PLACES[0], m = 1e9; for (const p of PLACES) { const d = Math.hypot(x - p[1], z - p[2]); if (d < m) { m = d; b = p } } return b[0] }
  private tri(c: CanvasRenderingContext2D, x: number, y: number, a: number, s: number, f: string) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.72, s * 0.8); c.lineTo(0, s * 0.38); c.lineTo(-s * 0.72, s * 0.8); c.closePath(); c.fillStyle = f; c.strokeStyle = 'rgba(12,9,6,.85)'; c.lineWidth = s * 0.22; c.stroke(); c.fill(); c.restore() }
  private dot(c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = f; c.strokeStyle = 'rgba(12,9,6,.8)'; c.lineWidth = r * 0.5; c.stroke(); c.fill() }
  private kids() { return this.g.actors.filter((a) => !a.dead && this.hunts.on && this.hunts.kids.includes(a)) }
  private uv: [number, number, number] = [0, 0, 0]
  private project(x: number, z: number, k: number, co: number, si: number, S: number, D: number) {
    const p = this.g.player, u = (x - p.x) * k, v = (z - p.z) * k
    const f = Math.min(1, (S / 2 - 6 * D) / (Math.hypot(u, v) || 1))
    this.uv[0] = S / 2 + (u * co - v * si) * f
    this.uv[1] = S / 2 + (u * si + v * co) * f
    this.uv[2] = f
    return this.uv
  }
  private last = { x: NaN, z: 0, yaw: 0, angle: 0, scale: 0, size: 0, ox: 0, oz: 0 }
  update(dt: number) {
    const p = this.g.player; if (!p || !this.g.playing) return; const l = this.trail[this.trail.length - 1], q = l ? Math.hypot(l[0] - p.x, l[1] - p.z) : 0; if (!l || q > 40) this.trail = [[p.x, p.z]]; else if (q > 3) { this.trail.push([p.x, p.z]); if (this.trail.length > 240) this.trail.shift() }
    if (this.g.hud.mapHidden || (this.t -= dt) > 0) return; this.t = 0.1; const D = DPR(), S = Math.round(84 * D), m = this.mini; if (m.width !== S) m.width = m.height = S; const c = m.getContext('2d')!, R = this.g.stage === 'baby' ? 34 : this.g.stage === 'juv' ? 60 : 92, k = S / 2 / R, a = this.g.cy - Math.PI
    const last = this.last, ox = this.g.objective?.x ?? Infinity, oz = this.g.objective?.z ?? Infinity
    if (!this.hunts.on && p.x === last.x && p.z === last.z && p.yaw === last.yaw && a === last.angle && k === last.scale && S === last.size && ox === last.ox && oz === last.oz) return
    last.x = this.hunts.on ? NaN : p.x; last.z = p.z; last.yaw = p.yaw; last.angle = a; last.scale = k; last.size = S; last.ox = ox; last.oz = oz
    const co = Math.cos(a), si = Math.sin(a)
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#2b3526'; c.fillRect(0, 0, S, S); c.translate(S / 2, S / 2); c.rotate(a); c.scale(k, k); c.translate(-p.x, -p.z); c.drawImage(this.base, -HALF, -HALF, SIZE, SIZE); c.setTransform(1, 0, 0, 1, 0, 0)
    const nn = this.project(LM.nest[0], LM.nest[1], k, co, si, S, D); if (nn[2] === 1) this.dot(c, nn[0], nn[1], 3 * D, '#c9a06a'); if (this.hunts.on) for (const b of this.hunts.kids) { if (b.dead || !this.g.actors.includes(b)) continue; const v = this.project(b.x, b.z, k, co, si, S, D); if (v[2] === 1) this.dot(c, v[0], v[1], 2.4 * D, '#f1e8d6') }
    const o = this.g.objective; if (o) { const v = this.project(o.x, o.z, k, co, si, S, D); this.dot(c, v[0], v[1], 4 * D, '#ff7b32') } this.tri(c, S / 2, S / 2, a + Math.PI - p.yaw, 7.5 * D, '#f1e8d6')
    const w = this.where(p.x, p.z); if (w !== this.name) { this.lab.textContent = this.name = w; this.lab.style.animation = 'none'; void this.lab.offsetWidth; this.lab.style.animation = '' }
  }
  private idle = 0
  /** 五秒沒碰就自己關掉，回到遊戲 */
  private keep() { clearTimeout(this.idle); this.idle = window.setTimeout(() => { if (this.open) this.onClose?.() }, 5000) }
  show() {
    const p = this.g.player; if (!p) return; this.open = true; this.keep(); this.big.classList.add('on'); const D = DPR(), S = Math.round(Math.min(innerHeight - 20, innerWidth * 0.6)) * D, m = this.big.querySelector('canvas')!, c = m.getContext('2d')!, k = S / SIZE, at = (x: number, z: number): [number, number] => [(x + HALF) * k, (z + HALF) * k], T = (t: string, x: number, y: number, s: number, f = '#f1e8d6') => { c.font = `700 ${s * D}px "Noto Sans TC","Microsoft JhengHei",sans-serif`; c.lineWidth = 3.4 * D; c.strokeStyle = 'rgba(14,11,8,.8)'; c.lineJoin = 'round'; c.strokeText(t, x, y); c.fillStyle = f; c.fillText(t, x, y) }
    m.width = m.height = S; m.style.width = m.style.height = `${S / D}px`; c.imageSmoothingQuality = 'high'; c.drawImage(this.base, 0, 0, S, S); c.textAlign = 'center'; c.textBaseline = 'middle'; const o = this.g.objective, fam = save.h?.fam, terr = save.h?.terr as Record<string, number> | undefined
    c.setLineDash([3 * D, 5 * D]); c.lineCap = 'round'; c.strokeStyle = 'rgba(241,232,214,.75)'; c.lineWidth = 2 * D; c.beginPath(); this.trail.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...at(...q))); c.stroke(); c.setLineDash([])
    const put: [number, number, number][] = [], busy = [at(p.x, p.z), ...(o ? [at(o.x, o.z)] : [])]; for (const [n, x, z, a] of PLACES) { let [u, v] = at(...(a && LABEL[a] || [x, z] as [number, number])); for (const [bu, bv] of busy) if (Math.abs(bu - u) < 42 * D && bv - v > -34 * D && bv - v < 44 * D) v = Math.min(v, bv - 44 * D); /* 名字疊到前面放好的就往上讓 */ for (const [qu, qv, qw] of put) if (Math.abs(qv - v) < 17 * D && Math.abs(qu - u) < (qw + n.length * 13 * D) / 2 + 8 * D) v = qv - 19 * D; put.push([u, v, n.length * 13 * D]); const l = a ? terr?.[a] ?? 0 : 0, g = a ? (fam?.grown ?? []).filter((q: any) => q.a === a).map((q: any) => q.n) : []; T(n, u, v, 13, l ? '#ffb27a' : '#f1e8d6'); for (let i = 0; i < l; i++) { c.save(); c.translate(u + (i - (l - 1) / 2) * 8 * D, v - 15 * D); c.rotate(0.22); c.beginPath(); c.ellipse(0, 0, 2 * D, 6 * D, 0, 0, 7); c.fillStyle = '#ff7b32'; c.fill(); c.restore() } /* 住在這裡的孩子：兩個以內寫名字，再多就一個點加數量，不會疊到別的地名 */ if (g.length > 2) { this.dot(c, u - 7 * D, v + 16 * D, 3 * D, '#e7dcc4'); T(String(g.length), u + 5 * D, v + 16 * D, 12, '#e7dcc4') } else if (g.length) T(g.join('、'), u, v + 16 * D, 11, '#e7dcc4'); /* 成家的孩子：一個點一隻小的 */ if (a) { const k = Math.min(6, (fam?.grown ?? []).filter((q: any) => q.a === a).reduce((s: number, q: any) => s + Math.max(0, (q.k ?? 0) - 1), 0)); for (let i = 0; i < k; i++) { c.beginPath(); c.arc(u + (i - (k - 1) / 2) * 8 * D, v + 27 * D, 2.6 * D, 0, 7); c.fillStyle = '#ffd9a0'; c.fill() } } }
    T('火山', 30 * D, 16 * D, 12, '#ffb27a'); for (const b of this.kids()) this.dot(c, ...at(b.x, b.z), 3 * D, '#f1e8d6')
    if (o) { const v = at(o.x, o.z); this.dot(c, ...v, 6 * D, '#ff7b32'); c.beginPath(); c.arc(...v, 12 * D, 0, 7); c.strokeStyle = '#ff7b32'; c.lineWidth = 2 * D; c.stroke() } const v = at(p.x, p.z); c.beginPath(); c.arc(...v, 19 * D, 0, 7); c.fillStyle = 'rgba(255,255,255,.22)'; c.strokeStyle = '#fff'; c.lineWidth = 2.4 * D; c.fill(); c.stroke(); this.tri(c, ...v, Math.PI - p.yaw, 12 * D, '#fff')
  }
  hide() { clearTimeout(this.idle); this.open = false; this.big.classList.remove('on') }
}
