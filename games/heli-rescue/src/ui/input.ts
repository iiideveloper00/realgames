import { clamp } from '../core/math'
import type { Stick } from '../heli/flight'
/** 還按在螢幕上的手指：x0,y0 是搖桿中心；side 是它原本握著哪一根 */
interface Ptr { x0: number; y0: number; x: number; y: number; side: '' | 'L' | 'R'; btn: boolean; touch: boolean }
interface Pad { id: number; x0: number; y0: number; x: number; y: number; el: HTMLElement; nub: HTMLElement }
/** 左拇指：高度＋轉向；右拇指：前後左右；上半部拖曳：轉視角。桌機：WASD＋方向鍵、Q/E 絞車。 */
export class Input {
  stick: Stick = { up: 0, yaw: 0, fwd: 0, right: 0 }; winch = 0; /** 點一下絞車鈕就自己動：1 放、-1 收 */ auto = 0; look = { dx: 0, dy: 0, active: false }; keys = new Set<string>(); onKey: (k: string) => void = () => {}; sens = 1; usedTouch = false
  private L: Pad | null = null; private R: Pad | null = null; private lookId = -1; private lx = 0; private ly = 0; private ghosts: HTMLElement[] = []
  private on = false; get enabled() { return this.on } set enabled(v: boolean) { if (v && !this.on) this.parked = true; this.on = v }
  /** 所有還按著的手指。海圖、暫停、換場時搖桿先收起來，回來時手指還在就直接接回去 */ private ptr = new Map<number, Ptr>(); private parked = false
  constructor(private host: HTMLElement) {
    const cap = { capture: true }; window.addEventListener('pointerdown', (e) => {
      const touch = e.pointerType !== 'mouse'; if (touch && e.isPrimary) for (const [id, q] of this.ptr) if (q.touch) { this.ptr.delete(id); this.drop(id) } // 第一根手指落下＝之前的都已經放開，漏掉的放開事件在這裡補上
      this.ptr.set(e.pointerId, { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, side: '', btn: !!(e.target as Element | null)?.closest?.('button,input,[data-a]'), touch }) }, cap)
    window.addEventListener('pointermove', (e) => { const q = this.ptr.get(e.pointerId); if (q) { q.x = e.clientX; q.y = e.clientY } }, cap); for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, (e) => this.ptr.delete((e as PointerEvent).pointerId), cap)
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.release() })
    host.addEventListener('pointerdown', (e) => this.down(e)); window.addEventListener('pointermove', (e) => this.move(e)); for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, (e) => this.up(e as PointerEvent))
    window.addEventListener('keydown', (e) => { if (e.repeat) return; const k = e.key.toLowerCase(); this.keys.add(k); this.onKey(k); if (k.startsWith('arrow') || k === ' ') e.preventDefault() }); window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase())); window.addEventListener('blur', () => this.release()); host.addEventListener('contextmenu', (e) => e.preventDefault())
    for (const s of ['l', 'r']) { const g = document.createElement('div'); g.className = 'pad ghost ' + s; g.innerHTML = '<i></i>'; host.appendChild(g); this.ghosts.push(g) }
  }
  /** 全部放掉：切到別的程式、失去焦點 */
  release() { this.keys.clear(); this.ptr.clear(); for (const p of [this.L, this.R]) p?.el.remove(); this.L = this.R = null; this.lookId = -1; this.look.active = false; this.winch = this.auto = 0; this.show() }
  /** 暫時收起來（海圖、暫停、結算）：記得哪根手指握著哪根搖桿，下次讀搖桿時自動接回 */
  park() { for (const [k, p] of [['L', this.L], ['R', this.R]] as const) if (p) { const q = this.ptr.get(p.id); if (q) { q.side = k; q.x0 = p.x0; q.y0 = p.y0 } p.el.remove() } this.L = this.R = null; this.lookId = -1; this.look.active = false; this.parked = true; this.show() }
  private regrip() { this.parked = false; const W = innerWidth, H = innerHeight; for (const own of [true, false]) for (const [id, q] of this.ptr) { if (q.btn || !!q.side !== own || this.L?.id === id || this.R?.id === id || id === this.lookId) continue; const s = q.side || (q.y > H * 0.34 && q.x < W * 0.42 ? 'L' : q.y > H * 0.34 && q.x > W * 0.58 ? 'R' : ''); if (s === 'L' && !this.L) this.nub((this.L = this.mk(id, q))); else if (s === 'R' && !this.R) this.nub((this.R = this.mk(id, q))) } this.show() }
  private mk(id: number, q: { x0: number; y0: number; x: number; y: number }): Pad { const el = document.createElement('div'); el.className = 'pad'; el.innerHTML = '<i></i>'; el.style.left = q.x0 + 'px'; el.style.top = q.y0 + 'px'; this.host.appendChild(el); return { id, x0: q.x0, y0: q.y0, x: q.x, y: q.y, el, nub: el.firstChild as HTMLElement } }
  private nub(p: Pad) { const dx = p.x - p.x0, dy = p.y - p.y0, k = Math.min(1, 58 / Math.max(1, Math.hypot(dx, dy))); p.nub.style.transform = `translate(${dx * k}px,${dy * k}px)` }
  private drop(id: number) { if (this.L?.id === id) { this.L.el.remove(); this.L = null } if (this.R?.id === id) { this.R.el.remove(); this.R = null } if (id === this.lookId) { this.lookId = -1; this.look.active = false } }
  private show() { this.ghosts[0].style.opacity = this.L ? '0' : ''; this.ghosts[1].style.opacity = this.R ? '0' : '' }
  private down(e: PointerEvent) {
    if (!this.enabled) return; if (e.pointerType === 'touch') this.usedTouch = true; const W = innerWidth, H = innerHeight, x = e.clientX, y = e.clientY
    const mk = () => this.mk(e.pointerId, { x0: x, y0: y, x, y })
    if (y > H * 0.34 && x < W * 0.42 && !this.L) this.L = mk(); else if (y > H * 0.34 && x > W * 0.58 && !this.R) this.R = mk(); else if (this.lookId < 0) { this.lookId = e.pointerId; this.lx = x; this.ly = y; this.look.active = true } this.show()
  }
  private move(e: PointerEvent) { for (const p of [this.L, this.R]) if (p?.id === e.pointerId) { const M = 58; let dx = e.clientX - p.x0, dy = e.clientY - p.y0; const l = Math.hypot(dx, dy); if (l > M * 1.35) { const k = (l - M * 1.35) / l; p.x0 += dx * k; p.y0 += dy * k; dx = e.clientX - p.x0; dy = e.clientY - p.y0; p.el.style.left = p.x0 + 'px'; p.el.style.top = p.y0 + 'px' } p.x = p.x0 + dx; p.y = p.y0 + dy; this.nub(p) } if (e.pointerId === this.lookId) { this.look.dx += e.clientX - this.lx; this.look.dy += e.clientY - this.ly; this.lx = e.clientX; this.ly = e.clientY } }
  private up(e: PointerEvent) { this.drop(e.pointerId); this.show() }
  read() {
    if (this.on && this.parked) this.regrip()
    const s = this.stick, ax = (p: Pad | null) => { if (!p) return [0, 0]; const x = (p.x - p.x0) / 58, y = (p.y0 - p.y) / 58, f = (v: number) => { const a = Math.abs(v); return a < 0.12 ? 0 : Math.sign(v) * clamp((a - 0.12) / 0.88) ** 1.35 }; return [f(x), f(y)] }, k = (a: string, b: string) => (this.keys.has(a) ? 1 : 0) - (this.keys.has(b) ? 1 : 0), l = ax(this.L), r = ax(this.R)
    // 主要方向明顯時忽略另一軸，拇指畫歪不會誤轉
    const dom = (p: number[]) => { if (Math.abs(p[0]) < Math.abs(p[1]) * 0.45) p[0] = 0; else if (Math.abs(p[1]) < Math.abs(p[0]) * 0.45) p[1] = 0 }; dom(l)
    s.up = this.enabled ? clamp(l[1] + k('w', 's'), -1, 1) : 0; s.yaw = this.enabled ? clamp((l[0] + k('d', 'a')) * this.sens, -1.3, 1.3) : 0; s.fwd = this.enabled ? clamp(r[1] + k('arrowup', 'arrowdown'), -1, 1) : 0; s.right = this.enabled ? clamp(r[0] + k('arrowright', 'arrowleft'), -1, 1) : 0; return s
  }
  get winchCmd() { return this.enabled ? clamp((this.winch || this.auto) + (this.keys.has('q') ? 1 : 0) - (this.keys.has('e') ? 1 : 0), -1, 1) : 0 }
}
