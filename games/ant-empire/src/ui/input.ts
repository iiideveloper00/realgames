// 觸控：左半邊浮動搖桿、右半邊拖曳轉鏡頭、右下按鈕；桌機 WASD／滑鼠
export class Input {
  mx = 0; my = 0; dx = 0; dy = 0; phero = false; touched = false
  /** 還按在螢幕上的手指；面板關掉後，左手不用放開就能接著走 */
  private live = new Map<number, { x: number; y: number; free: boolean }>(); private was: { id: number; x: number; y: number } | null = null; private open = false
  get enabled() { return this.open }
  set enabled(v: boolean) { if (v && !this.open && this.stick.id < 0) { const w = this.was; let id = w && this.live.has(w.id) ? w.id : -1; if (id < 0) for (const [k, p] of this.live) if (p.free && p.x < innerWidth * 0.45) { id = k; break } if (id >= 0) { const p = this.live.get(id)!; this.stick = w && w.id === id ? w : { id, x: p.x, y: p.y }; this.push(p.x, p.y) } this.was = null } this.open = v }
  private q = new Set<string>(); private keys = new Set<string>(); private stick = { id: -1, x: 0, y: 0 }; private look = { id: -1, x: 0, y: 0 }
  constructor(private root: HTMLElement, private el: { base: HTMLElement; knob: HTMLElement }) {
    root.addEventListener('pointerdown', (e) => {
      if (!this.enabled || (e.target as HTMLElement).closest('.btn,.panel')) return
      if (e.pointerType === 'touch') this.touched = true
      if (e.clientX < innerWidth * 0.45 && this.stick.id < 0 && e.pointerType !== 'mouse') { this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; this.show(e.clientX, e.clientY, 0, 0) }
      else if (this.look.id < 0) this.look = { id: e.pointerId, x: e.clientX, y: e.clientY }
    })
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.live.set(e.pointerId, { x: e.clientX, y: e.clientY, free: !(e.target as HTMLElement).closest?.('.btn,.panel') }) }, true)
    addEventListener('pointermove', (e) => {
      const L = this.live.get(e.pointerId); if (L) { L.x = e.clientX; L.y = e.clientY }
      if (e.pointerId === this.stick.id) this.push(e.clientX, e.clientY)
      else if (e.pointerId === this.look.id) { const k = e.pointerType === 'mouse' ? 0.0045 : 0.0062; this.dx += (e.clientX - this.look.x) * k; this.dy += (e.clientY - this.look.y) * k; this.look.x = e.clientX; this.look.y = e.clientY }
    })
    const up = (e: PointerEvent) => { this.live.delete(e.pointerId); if (e.pointerId === this.stick.id) { this.stick.id = -1; this.mx = this.my = 0; this.el.base.classList.remove('on') } if (e.pointerId === this.look.id) this.look.id = -1 }
    addEventListener('pointerup', up); addEventListener('pointercancel', up)
    addEventListener('keydown', (e) => { if (e.repeat) return; this.keys.add(e.code); const m: Record<string, string> = { Space: 'bite', KeyE: 'bite', KeyR: 'rally', KeyQ: 'drop', Escape: 'pause' }; if (m[e.code]) { this.q.add(m[e.code]); e.preventDefault() } if (e.code === 'KeyF') this.phero = true })
    addEventListener('keyup', (e) => { this.keys.delete(e.code); if (e.code === 'KeyF') this.phero = false })
    addEventListener('blur', () => { this.reset(); this.live.clear(); this.was = null })
  }
  /** 搖桿推到哪裡 */
  private push(px: number, py: number) {
    const R = 58; let x = px - this.stick.x, y = py - this.stick.y; const l = Math.hypot(x, y)
    if (l > R * 1.5) { this.stick.x += x * (1 - (R * 1.5) / l); this.stick.y += y * (1 - (R * 1.5) / l) } if (l > R) { x *= R / l; y *= R / l }
    this.mx = x / R; this.my = -y / R; this.show(this.stick.x, this.stick.y, x, y)
  }
  /** 左拇指現在按在哪裡 */
  get hold() { return this.stick.id >= 0 ? this.stick : null }
  private show(x: number, y: number, kx: number, ky: number) { const b = this.el.base; b.classList.add('on'); b.style.transform = `translate(${x}px,${y}px)`; this.el.knob.style.transform = `translate(${kx}px,${ky}px)` }
  bind(el: HTMLElement, act: string) {
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (!this.enabled) return; el.classList.add('down'); try { el.setPointerCapture(e.pointerId) } catch { /* 合成事件沒有可捕捉的指標 */ } if (act === 'phero') this.phero = true; else this.q.add(act) })
    const off = () => { el.classList.remove('down'); if (act === 'phero') this.phero = false }
    el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off)
  }
  move(): [number, number] {
    if (!this.enabled) return [0, 0]
    if (this.stick.id >= 0) return [this.mx, this.my]
    const k = (a: string, b: string) => (this.keys.has(a) || this.keys.has(b) ? 1 : 0); const x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown'), l = Math.hypot(x, y) || 1, w = this.keys.has('ShiftLeft') ? 1 : 0.8
    return x || y ? [(x / l) * w, (y / l) * w] : [this.mx, this.my]
  }
  take(a: string) { const h = this.q.has(a); this.q.delete(a); return h && (this.enabled || a === 'pause') }
  lookDelta(): [number, number] { const r: [number, number] = [this.dx, this.dy]; this.dx = this.dy = 0; return this.enabled ? r : [0, 0] }
  reset() { if (this.stick.id >= 0) this.was = { ...this.stick }; this.keys.clear(); this.q.clear(); this.phero = false; this.mx = this.my = this.dx = this.dy = 0; this.stick.id = this.look.id = -1; this.el.base.classList.remove('on') }
}
