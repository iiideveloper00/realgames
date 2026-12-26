import { clamp } from './util';
export interface StickState { id: number; x: number; y: number; dx: number; dy: number; /** 什麼時候按下去的 */ t: number }
/** 觸控／滑鼠／鍵盤。左下拖＝搖桿，其餘拖在工地上＝指定目標，兩指或右鍵＝轉鏡頭 */
export class Input {
  left: StickState | null = null; right: StickState | null = null; point: { id: number; x: number; y: number; t: number; /** 手指有沒有拖開 */ far?: boolean; x0: number; y0: number } | null = null; private was: StickState | null = null; orbit = { x: 0, y: 0 }; zoom = 0; keys = new Set<string>(); real = false; twoSticks = false; stickOn = true; /** 回傳 true＝這一點可以當目標；false＝拿來轉鏡頭 */ hit: (x: number, y: number) => boolean = () => false; touched = false; /** 在不能當目標的地方（天空、太遠）短短點一下 */ onTap?: () => void; private pts = new Map<number, { x: number; y: number; role: string; t: number; m: number }>(); private pinch = 0; used = false;
  constructor(readonly el: HTMLElement) {
    el.addEventListener('pointerdown', e => this.down(e)); window.addEventListener('pointermove', e => this.move(e)); window.addEventListener('pointerup', e => this.up(e)); window.addEventListener('pointercancel', e => this.up(e)); el.addEventListener('wheel', e => { this.zoom += Math.sign(e.deltaY) * .1; e.preventDefault(); }, { passive: false }); el.addEventListener('contextmenu', e => e.preventDefault()); window.addEventListener('keydown', e => { if (!e.repeat) this.keys.add(e.code); if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); }); window.addEventListener('keyup', e => this.keys.delete(e.code)); window.addEventListener('blur', () => { this.keys.clear(); this.clear(); });
  }
  clear() { this.was = this.left ?? this.was; this.pts.clear(); this.left = this.right = this.point = null; this.pinch = 0; }
  private down(e: PointerEvent) {
    e.preventDefault(); this.used = true; if (e.pointerType !== 'mouse') this.touched = true; const W = innerWidth, H = innerHeight, x = e.clientX, y = e.clientY; let role = 'orbit'; const canStick = this.stickOn && y > H * .38;
    if (e.pointerType === 'mouse' && e.button === 2) role = 'orbit'; else if (canStick && x < W * .30 && !this.left) { role = 'left'; this.left = { id: e.pointerId, x: Math.max(82, x), y: clamp(y, 80, H - 84), dx: 0, dy: 0, t: performance.now() }; } else if (this.twoSticks && canStick && x > W * .70 && !this.right) { role = 'right'; this.right = { id: e.pointerId, x: Math.min(W - 82, x), y: clamp(y, 80, H - 84), dx: 0, dy: 0, t: performance.now() }; }
    else if (this.point && e.pointerType !== 'mouse') { role = 'orbit'; const p = this.pts.get(this.point.id); if (p) p.role = 'orbit'; this.point = null; } else if (!this.twoSticks && this.hit(x, y)) { role = 'point'; this.point = { id: e.pointerId, x, y, t: performance.now(), x0: x, y0: y }; }
    this.pts.set(e.pointerId, { x, y, role, t: performance.now(), m: 0 }); this.pinch = 0;
  }
  private move(e: PointerEvent) {
    let p = this.pts.get(e.pointerId); if (!p && e.pointerType !== 'mouse' && e.buttons && e.target === this.el) { this.down(e); p = this.pts.get(e.pointerId); if (this.left && this.was?.id === e.pointerId) { this.left.x = this.was.x; this.left.y = this.was.y; } this.was = null; }   // 暫停前就按著、回來還沒放開的手指
    if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (p.role === 'left' || p.role === 'right') { const s = p.role === 'left' ? this.left : this.right; if (s) { let a = (e.clientX - s.x) / 52, b = (e.clientY - s.y) / 52; const l = Math.hypot(a, b); if (l > 1) { a /= l; b /= l; } s.dx = a; s.dy = b; } } else if (p.role === 'point') { if (this.point) { const q = this.point; q.x = e.clientX; q.y = e.clientY; if (Math.hypot(q.x - q.x0, q.y - q.y0) > 16) q.far = true; } }
    p.x = e.clientX; p.y = e.clientY; p.m += Math.abs(dx) + Math.abs(dy); if (p.role === 'orbit') { const o = [...this.pts.values()].filter(q => q.role === 'orbit'); if (o.length >= 2) { const d = Math.hypot(o[0].x - o[1].x, o[0].y - o[1].y); if (this.pinch) this.zoom += (this.pinch - d) * .004; this.pinch = d; this.orbit.x += dx * .5; this.orbit.y += dy * .5; } else { this.orbit.x += dx; this.orbit.y += dy; } }
  }
  private up(e: PointerEvent) { const p = this.pts.get(e.pointerId); if (!p) return; this.pts.delete(e.pointerId); this.pinch = 0; if (p.role === 'orbit' && p.m < 14 && performance.now() - p.t < 1000 && e.type === 'pointerup') this.onTap?.(); if (p.role === 'left') this.left = null; if (p.role === 'right') this.right = null; if (p.role === 'point' && this.point?.id === e.pointerId) this.point = null; }
  axis(neg: string, pos: string) { return (this.keys.has(pos) ? 1 : 0) - (this.keys.has(neg) ? 1 : 0); }
}
