import { clamp, view } from './util';
export interface StickState { id: number; /** 圈畫在哪（不會貼邊） */ x: number; y: number; /** 手指真正按下去的地方，偏移從這裡算 */ ox: number; oy: number; dx: number; dy: number; /** 什麼時候按下去的 */ t: number }
/** 觸控／滑鼠／鍵盤。左下拖＝搖桿，其餘拖在工地上＝指定目標，兩指或右鍵＝轉鏡頭 */
export class Input {
  left: StickState | null = null; right: StickState | null = null; point: { id: number; x: number; y: number; t: number; /** 手指有沒有拖開 */ far?: boolean; x0: number; y0: number } | null = null; private was: StickState | null = null; orbit = { x: 0, y: 0 }; zoom = 0; keys = new Set<string>(); real = false; twoSticks = false; stickOn = true; /** 回傳 true＝這一點可以當目標；false＝拿來轉鏡頭 */ hit: (x: number, y: number) => boolean = () => false; touched = false; /** 在不能當目標的地方（天空、太遠）短短點一下 */ onTap?: () => void; private pts = new Map<number, { x: number; y: number; role: string; t: number; m: number }>(); private pinch = 0; used = false; /** 按過幾下（不管點在哪裡） */ downs = 0; /** 有手指在畫面上 */ get busy() { return this.pts.size > 0; }
  // 甩球取放手當下的座標，兩格之間完成的快拖也算。
  swing?: { down(x:number,y:number): boolean; move(x:number,y:number): void; up(x:number,y:number): void; cancel(): void };
  onCancelPoint?: () => void;
  constructor(readonly el: HTMLElement) {
    el.addEventListener('pointerdown', e => this.down(e)); window.addEventListener('pointermove', e => this.move(e)); window.addEventListener('pointerup', e => this.up(e)); window.addEventListener('pointercancel', e => this.up(e)); el.addEventListener('wheel', e => { this.zoom += Math.sign(e.deltaY) * .1; e.preventDefault(); }, { passive: false }); el.addEventListener('contextmenu', e => e.preventDefault()); window.addEventListener('keydown', e => { if (!e.repeat) this.keys.add(e.code); if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); }); window.addEventListener('keyup', e => this.keys.delete(e.code)); window.addEventListener('blur', () => { this.keys.clear(); this.clear(); });
  }
  clear() { this.swing?.cancel(); this.was = this.left ?? this.was; this.pts.clear(); this.left = this.right = this.point = null; this.late = false; this.pinch = 0; }
  /** 按下又放開都發生在同一格裡：那一點留到遊戲讀過一次再收，快點才不會漏掉 */
  private late = false; private seen = -1; frame() { if (this.late && this.point?.t === this.seen) { this.point = null; this.late = false; } if (this.point) this.seen = this.point.t; }
  /** 左邊搖桿的底圈畫在哪 */
  private center = { x: 0, y: 0 };
  get base() { this.center.x = Math.max(96, view.sl + 80); this.center.y = view.h - Math.max(104, view.sb + 92); return this.center; }
  private down(e: PointerEvent) {
    if (this.swing) {
      e.preventDefault();
      if (this.pts.size) { this.swing.cancel(); return; }
      if (this.swing.down(e.clientX,e.clientY)) {
        this.pts.set(e.pointerId,{x:e.clientX,y:e.clientY,role:'swing',t:performance.now(),m:0});
        this.el.setPointerCapture(e.pointerId);
      }
      return;
    }
    e.preventDefault(); this.used = true; this.downs++; if (e.pointerType !== 'mouse') this.touched = true; const W = innerWidth, H = innerHeight, x = e.clientX, y = e.clientY; let role = 'orbit'; if (this.late) { this.point = null; this.late = false; } const b0 = this.base, /* 底圈以外的地方，點得到東西就算點工地，不要被搖桿吃掉 */ canStick = this.stickOn && y > H * .38, pad = canStick && x < W * .30 && (this.twoSticks || Math.hypot(x - b0.x, y - b0.y) < 84 || !this.hit(x, y));
    if (e.pointerType === 'mouse' && e.button === 2) role = 'orbit'; else if (pad && !this.left) { role = 'left'; this.left = { id: e.pointerId, x: Math.max(view.sl + 68, x), y: clamp(y, 80, H - view.sb - 72), ox: x, oy: y, dx: 0, dy: 0, t: performance.now() }; } else if (this.twoSticks && canStick && x > W * .70 && !this.right) { role = 'right'; this.right = { id: e.pointerId, x: Math.min(W - view.sr - 68, x), y: clamp(y, 80, H - view.sb - 72), ox: x, oy: y, dx: 0, dy: 0, t: performance.now() }; }
    else if (this.point && e.pointerType !== 'mouse') { role = 'orbit'; const p = this.pts.get(this.point.id); if (p) p.role = 'orbit'; this.point = null; this.onCancelPoint?.(); } else if (!this.twoSticks && this.hit(x, y)) { role = 'point'; this.point = { id: e.pointerId, x, y, t: performance.now(), x0: x, y0: y }; }
    this.pts.set(e.pointerId, { x, y, role, t: performance.now(), m: 0 }); this.pinch = 0;
  }
  private move(e: PointerEvent) {
    if (this.swing) {
      if (this.pts.get(e.pointerId)?.role === 'swing') this.swing.move(e.clientX,e.clientY);
      return;
    }
    let p = this.pts.get(e.pointerId); if (!p && e.pointerType !== 'mouse' && e.buttons && e.target === this.el) { this.down(e); p = this.pts.get(e.pointerId); if (this.left && this.was?.id === e.pointerId) { this.left.x = this.was.x; this.left.y = this.was.y; this.left.ox = this.was.ox; this.left.oy = this.was.oy; } this.was = null; }   // 暫停前就按著、回來還沒放開的手指
    if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (p.role === 'left' || p.role === 'right') { const s = p.role === 'left' ? this.left : this.right; if (s) { let a = (e.clientX - s.ox) / 52, b = (e.clientY - s.oy) / 52; const l = Math.hypot(a, b); if (l > 1) { a /= l; b /= l; } s.dx = a; s.dy = b; } } else if (p.role === 'point') { if (this.point) { const q = this.point; q.x = e.clientX; q.y = e.clientY; if (Math.hypot(q.x - q.x0, q.y - q.y0) > 16) q.far = true; } }
    p.x = e.clientX; p.y = e.clientY; p.m += Math.abs(dx) + Math.abs(dy); if (p.role === 'orbit') { const o = [...this.pts.values()].filter(q => q.role === 'orbit'); if (o.length >= 2) { const d = Math.hypot(o[0].x - o[1].x, o[0].y - o[1].y); if (this.pinch) this.zoom += (this.pinch - d) * .004; this.pinch = d; this.orbit.x += dx * .5; this.orbit.y += dy * .5; } else { this.orbit.x += dx; this.orbit.y += dy; } }
  }
  private up(e: PointerEvent) { const p = this.pts.get(e.pointerId); if (!p) return; this.pts.delete(e.pointerId); this.pinch = 0; if (p.role === 'swing') { if (e.type === 'pointerup') this.swing?.up(e.clientX,e.clientY); else this.swing?.cancel(); return; } if (p.role === 'orbit' && p.m < 14 && performance.now() - p.t < 1000 && e.type === 'pointerup') this.onTap?.(); if (p.role === 'left') this.left = null; if (p.role === 'right') this.right = null; if (p.role === 'point' && this.point?.id === e.pointerId) { if (this.point.t === this.seen || e.type !== 'pointerup') this.point = null; else this.late = true; if (e.type === 'pointercancel') this.onCancelPoint?.(); } }
  axis(neg: string, pos: string) { return (this.keys.has(pos) ? 1 : 0) - (this.keys.has(neg) ? 1 : 0); }
}
