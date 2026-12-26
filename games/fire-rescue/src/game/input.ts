// 觸控（左搖桿、右拖視角、水柱鍵可邊按邊瞄）＋鍵盤滑鼠
import { view } from './screen.ts'
export class Input {
  mx = 0; my = 0; lx = 0; ly = 0; spray = false; hold = false; private keys = new Set<string>(); private ev = new Set<string>(); private stick = -1; private look = new Map<number, [number, number]>(); private sx = 0; private sy = 0; private on = false; private burst = 0; private sprayT = 0
  /** 能操作時，搖桿淡淡地待在左下角，不必靠說明 */
  get enabled() { return this.on } set enabled(v: boolean) { this.on = v; this.ring.classList.toggle('rest', v && this.touch); if (v) { this.home(); this.rejoin() } }
  private home() { this.ring.style.transform = `translate(${Math.max(74, view.w * 0.17)}px,${view.h - 96}px)` }
  el: HTMLElement; knob: HTMLElement; ring: HTMLElement; sens = 1; touch = matchMedia('(pointer:coarse)').matches; private mouse = false; private kSpray = false; private bSpray = false; private bHold = false
  /** 教學判定用：累計移動與轉頭量 */
  moved = 0; looked = 0
  /** 輕點畫面的位置（fire('tap') 時有效） */
  tap: [number, number] = [0, 0]; private downs = new Map<number, [number, number, number]>()
  constructor(el: HTMLElement) {
    this.el = el; this.ring = document.createElement('div'); this.ring.className = 'stick'; this.knob = document.createElement('i'); this.ring.append(this.knob); el.append(this.ring)
    el.addEventListener('pointerdown', (e) => this.down(e)); el.addEventListener('pointermove', (e) => this.move(e)); for (const t of ['pointerup', 'pointercancel'] as const) el.addEventListener(t, (e) => this.up(e))
    addEventListener('keydown', (e) => { if (e.repeat) return; const k = e.code; this.keys.add(k); const m: Record<string, string> = { KeyE: 'act', KeyF: 'act2', KeyC: 'crouch', ControlLeft: 'crouch', KeyT: 'tic', KeyQ: 'fog', Escape: 'pause', KeyG: 'drop', Space: 'act' }; if (m[k]) this.fire(m[k]); if (k === 'KeyE' || k === 'Space') this.bHold = true; if (k === 'Tab') e.preventDefault() })
    addEventListener('keyup', (e) => { this.keys.delete(e.code); if (e.code === 'KeyE' || e.code === 'Space') this.bHold = false }); addEventListener('blur', () => this.reset()); this.adopt(); addEventListener('contextmenu', (e) => e.preventDefault())
    document.addEventListener('mousemove', (e) => { if (document.pointerLockElement) { this.lx += e.movementX * 0.7; this.ly += e.movementY * 0.7; this.looked += Math.abs(e.movementX) } })
    document.addEventListener('mousedown', (e) => { if (document.pointerLockElement) { if (e.button === 0) this.kSpray = true; if (e.button === 2) this.fire('fog') } }); document.addEventListener('mouseup', () => (this.kSpray = false))
  }
  /** 還按著的手指：按下去的位置、現在的位置 */ private born = new Map<number, [number, number, number, number]>(); private mine = new Set<number>(); private again: (() => void)[] = []
  /** 還在過場或選單時手指就已經按著：輪到玩家操作時直接接手，不必放開再按一次 */
  private adopt() {
    const T = { capture: true, passive: true } as const; addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') this.born.set(e.pointerId, [e.clientX, e.clientY, e.clientX, e.clientY]) }, T); document.addEventListener('visibilitychange', () => { if (document.hidden) { this.born.clear(); this.mine.clear() } })
    addEventListener('pointermove', (e) => { const b = this.born.get(e.pointerId), id = e.pointerId; if (b) { b[2] = e.clientX; b[3] = e.clientY } if (!b || !this.on || id === this.stick || this.look.has(id) || this.mine.has(id)) return; if (this.stick < 0 && b[0] < view.w * 0.42) { this.hold1(id, b[0], b[1]); this.move(e) } else this.look.set(id, [e.clientX, e.clientY]); try { this.el.setPointerCapture(id) } catch { /* 合成事件 */ } }, T)
    for (const t of ['pointerup', 'pointercancel'] as const) addEventListener(t, (e) => { this.born.delete(e.pointerId); this.mine.delete(e.pointerId); if (e.pointerId === this.stick || this.look.has(e.pointerId)) this.up(e) }, T) }
  /** 面板關掉（或過場結束）的那一刻：還按著的手指馬上接回搖桿、視角、水柱，不必放開重按，也不必先動一下 */
  private rejoin() { for (const [id, b] of this.born) { if (id === this.stick || this.look.has(id) || this.mine.has(id)) continue; if (this.stick < 0 && b[0] < view.w * 0.42) { this.hold1(id, b[0], b[1]); this.drag(b[2], b[3]) } else this.look.set(id, [b[2], b[3]]) } for (const f of this.again) f() }
  private hold1(id: number, x: number, y: number) { this.stick = id; this.sx = Math.max(74, Math.min(view.w * 0.36, x)); this.sy = Math.min(view.h - 74, Math.max(90, y)); this.ring.style.transform = `translate(${this.sx}px,${this.sy}px)`; this.ring.classList.add('on') }
  /** 把 DOM 按鈕接成動作；aim=true 時按住拖曳也能轉視角 */
  button(b: HTMLElement, name: string, o: { aim?: boolean; hold?: 'spray' | 'act' } = {}) {
    let id = -1, x = 0, y = 0; const grip = () => { if (o.hold === 'spray') { this.bSpray = true; this.sprayT = performance.now() } if (o.hold === 'act') this.bHold = true }; /* 暫停時手指還按著就接回來；已經在別處放開的，這顆鈕也要放開 */ this.again.push(() => { if (id < 0) return; if (!this.mine.has(id)) { id = -1; b.classList.remove('on'); return } if (o.hold === 'spray') this.bSpray = true; if (o.hold === 'act') this.bHold = true })
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); id = e.pointerId; this.mine.add(id); x = e.clientX; y = e.clientY; b.setPointerCapture(id); b.classList.add('on'); this.fire(name); grip() })
    b.addEventListener('pointermove', (e) => { if (e.pointerId !== id || !o.aim) return; this.addLook(e.clientX - x, e.clientY - y); x = e.clientX; y = e.clientY })
    const up = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; b.classList.remove('on'); if (o.hold === 'spray') { this.bSpray = false; if (performance.now() - this.sprayT < 500) this.burst = 0.7 } if (o.hold === 'act') this.bHold = false }
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up)
  }
  fire(n: string) { this.ev.add(n) }
  take(n: string) { return this.ev.delete(n) }
  private addLook(dx: number, dy: number) { const k = 844 / Math.max(600, view.w) * 1.5; this.lx += dx * k; this.ly += dy * k; this.looked += Math.abs(dx) }
  private down(e: PointerEvent) {
    if (!this.enabled) return; if (e.pointerType === 'mouse') { this.mouse = true; if (!document.pointerLockElement && e.button === 0) { try { const r = this.el.requestPointerLock?.() as Promise<void> | undefined; r?.catch?.(() => {}) } catch { /* 無頭環境沒有指標鎖定 */ } } }
    if (!this.mouse || e.pointerType !== 'mouse') this.downs.set(e.pointerId, [e.clientX, e.clientY, performance.now()])
    try { this.el.setPointerCapture(e.pointerId) } catch { /* 合成事件 */ }
    if (e.clientX < view.w * 0.42 && this.stick < 0) { this.hold1(e.pointerId, e.clientX, e.clientY); this.move(e) }
    else this.look.set(e.pointerId, [e.clientX, e.clientY])
  }
  private move(e: PointerEvent) {
    if (e.pointerId === this.stick) { this.drag(e.clientX, e.clientY); return }
    const p = this.look.get(e.pointerId); if (p) { this.addLook(e.clientX - p[0], e.clientY - p[1]); p[0] = e.clientX; p[1] = e.clientY }
  }
  private drag(x: number, y: number) { let dx = x - this.sx, dy = y - this.sy; const l = Math.hypot(dx, dy), R = 52; if (l > R) { dx *= R / l; dy *= R / l } this.knob.style.transform = `translate(${dx}px,${dy}px)`; const d = Math.min(1, l / R), k = d < 0.14 ? 0 : (d - 0.14) / 0.86 / Math.max(d, 0.01); this.tx = (dx / R) * k; this.ty = (dy / R) * k }
  private tx = 0; private ty = 0
  private up(e: PointerEvent) { const q = this.downs.get(e.pointerId); if (q) { this.downs.delete(e.pointerId); if (e.type === 'pointerup' && performance.now() - q[2] < 280 && Math.hypot(e.clientX - q[0], e.clientY - q[1]) < 12) { this.tap = [e.clientX, e.clientY]; this.fire('tap') } } if (e.pointerId === this.stick) { this.stick = -1; this.tx = this.ty = 0; this.knob.style.transform = ''; this.ring.classList.remove('on'); this.home() } this.look.delete(e.pointerId) }
  poll(dt: number) {
    const k = this.keys, h = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0), v = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0), l = Math.hypot(h, v) || 1
    this.mx = this.tx || h / l; this.my = this.ty || v / l; this.burst = Math.max(0, this.burst - dt); this.spray = this.bSpray || this.kSpray || this.burst > 0 || k.has('KeyR'); this.hold = this.bHold; this.moved += Math.hypot(this.mx, this.my) * dt
  }
  look2() { const r = [this.lx * this.sens, this.ly * this.sens]; this.lx = this.ly = 0; return r }
  reset() { this.keys.clear(); this.look.clear(); this.downs.clear(); this.stick = -1; this.tx = this.ty = this.mx = this.my = 0; this.spray = this.hold = this.bSpray = this.kSpray = this.bHold = false; this.lx = this.ly = this.burst = 0; this.ev.clear(); this.ring.classList.remove('on'); this.knob.style.transform = ''; if (document.pointerLockElement) document.exitPointerLock() }
}
