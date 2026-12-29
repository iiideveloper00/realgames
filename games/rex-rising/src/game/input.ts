import { clamp } from '../core/g'
/** 手指落點就是圓心。另一半只接點選，不拖動鏡頭。 */
const RADIUS = 62, DEAD = 0.065, RANGE = 0.825
export const SNEAK = 0.55, SOFT_LIMIT = DEAD + RANGE * SNEAK
export const SOFT_DRAG = Math.round(RADIUS * SOFT_LIMIT * 0.74), SOFT_RING = 35
export class Input {
  mx = 0; my = 0; act = false; skill = false; /** 這一格有手指按下（畫面任何地方都算） */ down = false; camX = 0; camY = 0; enabled = true; touched = false; stick: { x: number; y: number; dx: number; dy: number } | null = null; any = false
  private keys = new Set<string>(); private pts = new Map<number, { x: number; y: number; sx: number; sy: number; t: number; move: boolean; role: 'stick' | 'tap'; held: boolean }>(); private stickId = -1; private cancelled = false; private pending = new Set<number>(); private confirmTap = false; private confirming = -1
  leftHand = false
  private fingers = new Set<number>()
  get touching() { return !!(this.fingers.size || this.stick || this.keys.size) }
  onTap?: (x: number, y: number) => void
  onReset?: () => void
  onPause?: () => void
  onDrag?: (x: number, y: number) => void
  constructor(el: HTMLElement) {
    // Capture also sees HUD buttons that stop propagation and simultaneous thumbs.
    addEventListener('pointerdown', e => { this.fingers.add(e.pointerId); this.down = true }, true)
    const release = (e: PointerEvent) => this.fingers.delete(e.pointerId)
    addEventListener('pointerup', release, true)
    addEventListener('pointercancel', release, true)
    addEventListener('blur', () => this.fingers.clear())
    addEventListener('keydown', (e) => { if (e.repeat) return; this.keys.add(e.code); this.any = true; if (['Space', 'KeyJ', 'Enter'].includes(e.code)) { this.act = this.down = true; e.preventDefault() } if (['KeyK', 'ShiftLeft', 'KeyR'].includes(e.code)) this.skill = true; if (e.code === 'Escape' || e.code === 'KeyP') this.onPause?.() })
    addEventListener('keyup', (e) => { if (this.keys.delete(e.code) && /^(Arrow|Key[WASD])/.test(e.code)) this.cancelled = false }); addEventListener('blur', () => { this.keys.clear(); this.reset(); if (this.pending.size) { this.pending.clear(); this.cancelled = true } })
    el.addEventListener('contextmenu', (e) => e.preventDefault())
    el.addEventListener('pointerdown', e => {
      if (!this.enabled || this.fingers.size > 2) return
      this.any = true
      if (e.pointerType === 'touch') this.touched = true
      try { el.setPointerCapture(e.pointerId) } catch { /* 合成事件 */ }
      const x = e.clientX, y = e.clientY
      const pad = this.stickId < 0 && (x == null || (x < innerWidth / 2) !== this.leftHand)
      if (pad) {
        this.stickId = e.pointerId
        this.stick = { x, y, dx: 0, dy: 0 }
        if (this.confirmTap) { this.confirming = e.pointerId; this.cancelled = false }
      }
      this.pts.set(e.pointerId, { x, y, sx:x, sy:y, t:performance.now(), move:false, role:pad ? 'stick' : 'tap', held:false })
    })
    el.addEventListener('pointermove', e => {
      const p = this.pts.get(e.pointerId)
      if (!p) return
      const dx = e.clientX - p.sx, dy = e.clientY - p.sy, d = Math.hypot(dx, dy)
      if (!p.move && d > (p.role === 'stick' ? 6 : 18)) { p.move = true; this.onDrag?.(p.sx, p.sy) }
      if (p.role === 'stick' && p.move && this.stick) {
        this.stick.dx = dx / Math.max(d, RADIUS); this.stick.dy = dy / Math.max(d, RADIUS)
      }
    })
    const up = (e: PointerEvent) => {
      const cancel = e.type !== 'pointerup'
      const pending = this.pending.delete(e.pointerId), confirming = this.confirming === e.pointerId
      if (confirming) { this.confirmTap = false; this.confirming = -1 }
      if (pending) this.cancelled ||= cancel
      const p = this.pts.get(e.pointerId); if (!p) return; this.pts.delete(e.pointerId); if (e.pointerId === this.stickId) { if (!pending && !this.pending.size) this.cancelled = cancel; else this.cancelled ||= cancel; this.stickId = -1; this.stick = null } if (confirming || cancel || p.move || p.held) return; if (this.onTap) this.onTap(p.sx, p.sy); else this.act = true }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    el.addEventListener('lostpointercapture', e => { release(e); up(e) })
  }
  /** 左手真的離開螢幕了（推回中間不算） */ get free() { return this.stickId < 0 && !this.pending.size && !this.cancelled }
  get confirmRelease() { return this.stickId < 0 && this.cancelled }
  requireRelease() { if (this.stickId < 0 && !this.pending.size) { this.confirmTap = true; this.cancelled = true } }
  /** 結算畫面用：鍵盤確認 */
  keyAct() { return this.keys.has('Enter') || this.keys.has('Space') }
  reset(scene = false) {
    this.onReset?.()
    if (scene) { this.pending.clear(); this.confirming = -1; this.confirmTap = this.cancelled = false; this.camX = this.camY = 0 }
    else if (this.stickId >= 0) this.pending.add(this.stickId)
    this.mx = this.my = 0; this.pts.clear(); this.stickId = -1; this.stick = null; this.act = this.skill = this.down = false
  }
  poll() {
    let x = 0, y = 0; const k = this.keys; if (k.has('KeyW') || k.has('ArrowUp')) y += 1; if (k.has('KeyS') || k.has('ArrowDown')) y -= 1; if (k.has('KeyA') || k.has('ArrowLeft')) x -= 1; if (k.has('KeyD') || k.has('ArrowRight')) x += 1; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l }
    if (k.has('ControlLeft') || k.has('ControlRight')) { x *= 0.35; y *= 0.35 }
    if (this.stick) { x = this.stick.dx; y = -this.stick.dy; const m = Math.hypot(x, y), q = m < DEAD ? 0 : Math.min(1, (m - DEAD) / RANGE) / m; x *= q; y *= q }

    this.mx = this.enabled ? x : 0; this.my = this.enabled ? y : 0
  }
  private r = { act: false, skill: false, down: false, camX: 0, camY: 0 }
  take() { const r = this.r; r.act = this.act && this.enabled; r.skill = this.skill && this.enabled; r.down = this.down && this.enabled; r.camX = this.camX; r.camY = this.camY; this.act = this.skill = this.down = false; this.camX = this.camY = 0; return r }
}
