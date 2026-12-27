import { clamp } from '../core/g'
/** 單手：拖曳移動、點一下攻擊、按住不動用技能。雙手：右側有大按鈕，第二根手指拖曳轉鏡頭。桌機：WASD＋空白鍵＋K，右鍵拖曳轉鏡頭 */
/** 按住多久算長按（毫秒）：比這短就是點一下，中間沒有空檔 */ const HOLD = 400
const RADIUS = 62, DEAD = 0.14, RANGE = 0.7
export const SNEAK = 0.55, SOFT_LIMIT = DEAD + RANGE * SNEAK
export const SOFT_DRAG = Math.round(RADIUS * SOFT_LIMIT * 0.74), SOFT_RING = 35
export class Input {
  mx = 0; my = 0; act = false; skill = false; /** 這一格有手指按下（畫面任何地方都算） */ down = false; camX = 0; camY = 0; enabled = true; touched = false; stick: { x: number; y: number; dx: number; dy: number } | null = null; any = false
  private keys = new Set<string>(); private pts = new Map<number, { x: number; y: number; sx: number; sy: number; t: number; move: boolean; role: 'stick' | 'cam'; held: boolean }>(); private stickId = -1; private cancelled = false; private pending = new Set<number>(); private confirmTap = false; private confirming = -1
  onPause?: () => void
  onDrag?: (x: number, y: number) => void
  constructor(el: HTMLElement) {
    addEventListener('pointerdown', () => { this.down = true }, true)
    addEventListener('keydown', (e) => { if (e.repeat) return; this.keys.add(e.code); this.any = true; if (['Space', 'KeyJ', 'Enter'].includes(e.code)) { this.act = this.down = true; e.preventDefault() } if (['KeyK', 'ShiftLeft', 'KeyR'].includes(e.code)) this.skill = true; if (e.code === 'Escape' || e.code === 'KeyP') this.onPause?.() })
    addEventListener('keyup', (e) => { if (this.keys.delete(e.code) && /^(Arrow|Key[WASD])/.test(e.code)) this.cancelled = false }); addEventListener('blur', () => { this.keys.clear(); this.reset(); if (this.pending.size) { this.pending.clear(); this.cancelled = true } })
    el.addEventListener('contextmenu', (e) => e.preventDefault())
    el.addEventListener('pointerdown', (e) => { this.any = true; if (e.pointerType === 'touch') this.touched = true; try { el.setPointerCapture(e.pointerId) } catch { /* 合成事件 */ } const cam = e.button === 2 || this.stickId >= 0; if (!cam) { this.stickId = e.pointerId; if (this.confirmTap) { this.confirming = e.pointerId; this.cancelled = false } } this.pts.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), move: false, role: cam ? 'cam' : 'stick', held: false }) })
    el.addEventListener('pointermove', (e) => { let p = this.pts.get(e.pointerId); if (!p) { if (e.pointerType !== 'touch' || !this.enabled || this.stickId >= 0) return; /* 換場景時手指沒離開：從現在的位置接著當搖桿 */ this.stickId = e.pointerId; p = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), move: false, role: 'stick', held: true }; this.pts.set(e.pointerId, p) } const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (!p.move && Math.hypot(p.x - p.sx, p.y - p.sy) > 14) { p.move = true; this.onDrag?.(p.sx, p.sy) } if (p.role === 'cam') { this.camX += dx; this.camY += dy } else if (p.move) { const R = RADIUS, ox = p.x - p.sx, oy = p.y - p.sy, l = Math.hypot(ox, oy); if (l > R * 1.25) { p.sx += (ox / l) * (l - R * 1.25); p.sy += (oy / l) * (l - R * 1.25) } this.stick = { x: p.sx, y: p.sy, dx: clamp(ox / R, -1, 1), dy: clamp(oy / R, -1, 1) } } })
    const up = (e: PointerEvent) => { const pending = this.pending.delete(e.pointerId), confirming = this.confirming === e.pointerId
      if (confirming) { this.confirmTap = false; this.confirming = -1 }
      if (pending) this.cancelled ||= e.type === 'pointercancel'
      const p = this.pts.get(e.pointerId); if (!p) return; this.pts.delete(e.pointerId); if (e.pointerId === this.stickId) { if (!pending && !this.pending.size) this.cancelled = e.type === 'pointercancel'; else this.cancelled ||= e.type === 'pointercancel'; this.stickId = -1; this.stick = null } if (confirming || e.type === 'pointercancel' || p.move || p.held) return; /* 系統收走手指不算點擊 */ if (performance.now() - p.t < HOLD) this.act = true; else if (p.role === 'stick') this.skill = true }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  }
  /** 左手真的離開螢幕了（推回中間不算） */ get free() { return this.stickId < 0 && !this.pending.size && !this.cancelled }
  get confirmRelease() { return this.stickId < 0 && this.cancelled }
  requireRelease() { if (this.stickId < 0 && !this.pending.size) { this.confirmTap = true; this.cancelled = true } }
  /** 結算畫面用：鍵盤確認 */
  keyAct() { return this.keys.has('Enter') || this.keys.has('Space') }
  reset(scene = false) {
    if (scene) { this.pending.clear(); this.confirming = -1; this.confirmTap = this.cancelled = false; this.camX = this.camY = 0 }
    else if (this.stickId >= 0) this.pending.add(this.stickId)
    this.pts.clear(); this.stickId = -1; this.stick = null; this.act = this.skill = this.down = false
  }
  poll() {
    let x = 0, y = 0; const k = this.keys; if (k.has('KeyW') || k.has('ArrowUp')) y += 1; if (k.has('KeyS') || k.has('ArrowDown')) y -= 1; if (k.has('KeyA') || k.has('ArrowLeft')) x -= 1; if (k.has('KeyD') || k.has('ArrowRight')) x += 1; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l }
    if (k.has('ControlLeft') || k.has('ControlRight')) { x *= 0.35; y *= 0.35 }
    if (this.stick) { x = this.stick.dx; y = -this.stick.dy; const m = Math.hypot(x, y), q = m < DEAD ? 0 : Math.min(1, (m - DEAD) / RANGE) / m; x *= q; y *= q }
    if (k.has('KeyQ')) this.camX -= 9; if (k.has('KeyE')) this.camX += 9
    for (const p of this.pts.values()) if (!this.confirmTap && p.role === 'stick' && !p.move && !p.held && performance.now() - p.t >= HOLD) { p.held = true; this.skill = true }
    this.mx = this.enabled ? x : 0; this.my = this.enabled ? y : 0
  }
  private r = { act: false, skill: false, down: false, camX: 0, camY: 0 }
  take() { const r = this.r; r.act = this.act && this.enabled; r.skill = this.skill && this.enabled; r.down = this.down && this.enabled; r.camX = this.camX; r.camY = this.camY; this.act = this.skill = this.down = false; this.camX = this.camY = 0; return r }
}
