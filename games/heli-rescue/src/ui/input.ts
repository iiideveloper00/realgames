import { clamp } from '../core/math'
import type { Stick } from '../heli/flight'
import { PADS } from './lesson'
/** 還按在螢幕上的手指：x0,y0 是搖桿中心；side 是它原本握著哪一根 */
interface Ptr { x0: number; y0: number; x: number; y: number; side: '' | 'L' | 'R'; btn: boolean; touch: boolean; look?: boolean }
interface Pad { id: number; x0: number; y0: number; x: number; y: number; el: HTMLElement; nub: HTMLElement }
const curve = (v: number) => { const a = Math.abs(v); return a < 0.12 ? 0 : Math.sign(v) * clamp((a - 0.12) / 0.88) ** 1.35 }
/** 單桿模式以畫面為座標，另一側也接受輕點。 */
export class Input {
  single = true
  swapped = false
  onTap?: (x: number, y: number) => void
  onGrip?: () => void
  get touching() { return !!this.R || (!this.single && !!this.ptr.size) }
  private taps = new Map<number, {x:number,y:number}>()
  stick: Stick = { up: 0, yaw: 0, fwd: 0, right: 0 }; winch = 0; /** 點一下絞車鈕就自己動：1 放、-1 收 */ auto = 0; /** auto 是玩家自己點的（不是機工長幫忙） */ mine = false; look = { dx: 0, dy: 0, active: false }; /** 轉頭教學：實際鏡頭轉角（弧度） */ looked = 0; keys = new Set<string>(); onKey: (k: string) => void = () => {}; sens = 1; usedTouch = false
  private L: Pad | null = null; private R: Pad | null = null; private lookId = -1; private lx = 0; private ly = 0; private ghosts: HTMLElement[] = []
  private on = false; get enabled() { return this.on } set enabled(v: boolean) { if (v && !this.on) this.parked = true; this.on = v }
  /** 所有還按著的手指。海圖、暫停、換場時搖桿先收起來，回來時手指還在就直接接回去 */ private ptr = new Map<number, Ptr>(); private parked = false
  // 兩個拇指各自重用一個節點，不在連續觸控時解析 HTML。
  private pads = [document.createElement('div'), document.createElement('div')]
  constructor(private host: HTMLElement) {
    for (const el of this.pads) el.appendChild(document.createElement('i'))
    const cap = { capture: true }; window.addEventListener('pointerdown', (e) => {
      const touch = e.pointerType !== 'mouse'; if (touch && e.isPrimary) for (const [id, q] of this.ptr) if (q.touch) { this.ptr.delete(id); this.taps.delete(id); this.drop(id) } // 第一根手指落下＝之前的都已經放開，漏掉的放開事件在這裡補上
      this.ptr.set(e.pointerId, { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, side: '', btn: !!(e.target as Element | null)?.closest?.('button,input,[data-a],.chart,.turn'), touch }) }, cap)
    window.addEventListener('pointermove', (e) => { const tap=this.taps.get(e.pointerId); if(tap && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>14) this.taps.delete(e.pointerId); const q = this.ptr.get(e.pointerId); if (q) { q.x = e.clientX; q.y = e.clientY } }, cap); for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, (e) => this.ptr.delete((e as PointerEvent).pointerId), cap)
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.release() })
    host.addEventListener('lostpointercapture', e => {
      if (!this.ptr.has(e.pointerId)) return
      this.ptr.delete(e.pointerId); this.up(e)
    })
    host.addEventListener('pointerdown', (e) => this.down(e)); window.addEventListener('pointermove', (e) => this.move(e)); for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, (e) => this.up(e as PointerEvent))
    window.addEventListener('keydown', (e) => { if (e.repeat) return; const k = e.key.toLowerCase(); this.keys.add(k); this.onKey(k); if (k.startsWith('arrow') || k === ' ') e.preventDefault() }); window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase())); window.addEventListener('blur', () => this.release()); host.addEventListener('contextmenu', (e) => e.preventDefault())
    for (const s of ['l', 'r']) { const g = document.createElement('div'); g.className = 'pad ghost ' + s; g.innerHTML = '<i></i>' + PADS[s as 'l']; host.appendChild(g); this.ghosts.push(g) }
  }
  /** 全部放掉：切到別的程式、失去焦點 */
  release() { this.taps?.clear(); this.keys.clear(); this.ptr.clear(); for (const p of [this.L, this.R]) p?.el.remove(); this.L = this.R = null; this.lookId = -1; this.look.active = false; this.clearLook(); this.winch = this.auto = 0; this.show() }
  /** 暫時收起來（海圖、暫停、結算）：記得哪根手指握著哪根搖桿，下次讀搖桿時自動接回 */
  park() { this.taps?.clear(); for (const [k, p] of [['L', this.L], ['R', this.R]] as const) if (p) { const q = this.ptr.get(p.id); if (q) { q.side = k; q.x0 = p.x0; q.y0 = p.y0 } p.el.remove() } this.L = this.R = null; this.lookId = -1; this.look.active = false; this.clearLook(); this.parked = true; this.show() }
  clearLook() { this.look.dx = this.look.dy = this.looked = 0 }
  private regrip() { this.parked = false; const W = innerWidth, H = innerHeight; for (const own of [true, false]) for (const [id, q] of this.ptr) { if (q.btn || q.look || !!q.side !== own || this.L?.id === id || this.R?.id === id || id === this.lookId) continue; const s = q.side || (q.y > H * 0.34 && q.x < W * 0.42 ? 'L' : q.y > H * 0.34 && q.x > W * 0.58 ? 'R' : ''); if (s === 'L' && !this.L) this.nub((this.L = this.mk(id, q))); else if (s === 'R' && !this.R) this.nub((this.R = this.mkR(id, q))) } this.show() }
  private mk(id: number, q: { x0: number; y0: number; x: number; y: number }): Pad { const el = this.pads[this.L?.el === this.pads[0] || this.R?.el === this.pads[0] ? 1 : 0]; el.className = 'pad'; (el.firstChild as HTMLElement).style.transform = ''; el.style.transform = `translate(${q.x0}px,${q.y0}px)`; this.host.appendChild(el); return { id, x0: q.x0, y0: q.y0, x: q.x, y: q.y, el, nub: el.firstChild as HTMLElement } }
  private mkR(id: number, q: { x0: number; y0: number; x: number; y: number }) { const p = this.mk(id, q); p.el.classList.add('r'); return p }
  private nub(p: Pad) { const dx = p.x - p.x0, dy = p.y - p.y0, k = Math.min(1, 58 / Math.max(1, Math.hypot(dx, dy))); p.nub.style.transform = `translate(${dx * k}px,${dy * k}px)` }
  private drop(id: number) { if (this.L?.id === id) { this.L.el.remove(); this.L = null } if (this.R?.id === id) { this.R.el.remove(); this.R = null } if (id === this.lookId) { this.lookId = -1; this.look.active = false } }
  private show() { this.ghosts[0].style.opacity = this.L ? '0' : ''; this.ghosts[1].style.opacity = this.R ? '0' : '' }
  topInset = 10
  onFieldDown?: (x: number, y: number) => void
  private down(e: PointerEvent) {
    if (!this.enabled || this.ptr.get(e.pointerId)?.btn) return; if (e.pointerType === 'touch') this.usedTouch = true; const W = innerWidth, H = innerHeight, x = e.clientX, y = e.clientY
    const mk = () => this.mk(e.pointerId, { x0: x, y0: y, x, y })
    if (this.single) {
      if (x < 30 && Math.abs(y-H/2)<30 && window.parent !== window) return
      // 單桿只收一根操縱指與一根點選指。被系統取消的接觸不能觸發點選。
      if (this.ptr.size > 2 || this.taps.size >= 2 || (this.R && (x<W/2)!==this.swapped)) return
      this.taps.set(e.pointerId,{x,y})
      this.host.setPointerCapture?.(e.pointerId)
      if ((x < W/2) !== this.swapped && !this.R) {
        this.R = mk()
        this.onGrip?.()
        this.show()
      }
      return
    }
    this.onFieldDown?.(x, y)
    const lookRow = (W <= 355 || H <= 260) && y <= (this.topInset ?? 10) + 78 && !!this.host.querySelector('.tm.look.show')
    if (lookRow) { const q = this.ptr.get(e.pointerId); if (q) q.look = true }
    if (!lookRow && y > H * 0.34 && x < W * 0.42 && !this.L) this.L = mk(); else if (!lookRow && y > H * 0.34 && x > W * 0.58 && !this.R) this.R = this.mkR(e.pointerId, { x0: x, y0: y, x, y }); else if (this.lookId < 0) { const q = this.ptr.get(e.pointerId); if (q) q.look = true; this.lookId = e.pointerId; this.lx = x; this.ly = y; this.look.active = true } this.show()
  }
  private move(e: PointerEvent) { for (const p of [this.L, this.R]) if (p?.id === e.pointerId) { const M = 58; let dx = e.clientX - p.x0, dy = e.clientY - p.y0; const l = Math.hypot(dx, dy); if (l > M * 1.35) { const k = (l - M * 1.35) / l; p.x0 += dx * k; p.y0 += dy * k; dx = e.clientX - p.x0; dy = e.clientY - p.y0; p.el.style.transform = `translate(${p.x0}px,${p.y0}px)` } p.x = p.x0 + dx; p.y = p.y0 + dy; this.nub(p) } if (e.pointerId === this.lookId) { this.look.dx += e.clientX - this.lx; this.look.dy += e.clientY - this.ly; this.lx = e.clientX; this.ly = e.clientY } }
  private up(e: PointerEvent) {
    const q = this.taps?.get(e.pointerId)
    this.taps?.delete(e.pointerId)
    this.drop(e.pointerId); this.show()
    if (q && this.enabled && e.type === 'pointerup' && Math.hypot(q.x-e.clientX,q.y-e.clientY)<14)
      this.onTap?.(e.clientX,e.clientY)
  }
  /** 手指現在按著的那根搖桿中心；沒按著是 null */ at(s: 'L' | 'R') { return this[s] }
  /** 遊戲在幫忙推的時候，沒被按著的搖桿自己動給玩家看；null＝回到中間 */
  mimic(s: Stick | null) {
    this.ghost(0, s && !this.L ? s.yaw : 0, s && !this.L ? s.up : 0)
    this.ghost(1, s && !this.R ? s.right : 0, s && !this.R ? s.fwd : 0)
  }
  private mim = [0, 0]
  private ghost(i: number, x: number, y: number) {
    const on = Math.hypot(x, y) >= 0.06, dx = Math.round(clamp(x, -1, 1) * 42), dy = Math.round(-clamp(y, -1, 1) * 42)
    const key = on ? (dx + 43) * 100 + dy : 0
    if (key === this.mim[i]) return
    this.mim[i] = key
    const nub = this.ghosts[i].firstChild as HTMLElement
    nub.style.transform = on ? `translate(${dx}px,${dy}px)` : ''
  }
  read() {
    if (this.on && this.parked) { if (this.single) {
      this.parked=false
      if (!this.R) for (const [id,q] of this.ptr) if (q.side==='R' && !q.btn) {
        this.R=this.mk(id,q); this.nub(this.R); this.show(); break
      }
    } else this.regrip() }
    if (this.single) {
      const p=this.R, s=this.stick
      const x=(p ? (p.x-p.x0)/54 : 0)+this.k('d','a')+this.k('arrowright','arrowleft')
      const y=(p ? (p.y0-p.y)/54 : 0)+this.k('w','s')+this.k('arrowup','arrowdown')
      const length=Math.hypot(x,y), scale=this.enabled && length>.055 ? clamp((length-.055)/.945)**1.35/length : 0
      s.up=s.yaw=0; s.right=x*scale; s.fwd=y*scale
      return s
    }
    const s = this.stick, L = this.L, R = this.R; let lx = 0, ly = 0, rx = 0, ry = 0; if (L) { lx = curve((L.x - L.x0) / 58); ly = curve((L.y0 - L.y) / 58) } if (R) { rx = curve((R.x - R.x0) / 58); ry = curve((R.y0 - R.y) / 58) }
    // 主要方向明顯時忽略另一軸，拇指畫歪不會誤轉
    if (Math.abs(lx) < Math.abs(ly) * 0.45) lx = 0; else if (Math.abs(ly) < Math.abs(lx) * 0.45) ly = 0
    s.up = this.enabled ? clamp(ly + this.k('w', 's'), -1, 1) : 0; s.yaw = this.enabled ? clamp((lx + this.k('d', 'a')) * this.sens, -1.3, 1.3) : 0; s.fwd = this.enabled ? clamp(ry + this.k('arrowup', 'arrowdown'), -1, 1) : 0; s.right = this.enabled ? clamp(rx + this.k('arrowright', 'arrowleft'), -1, 1) : 0; return s
  }
  private k(a: string, b: string) { return (this.keys.has(a) ? 1 : 0) - (this.keys.has(b) ? 1 : 0) }
  get winchCmd() { return this.enabled ? clamp((this.winch || this.auto) + (this.keys.has('q') ? 1 : 0) - (this.keys.has('e') ? 1 : 0), -1, 1) : 0 }
}
