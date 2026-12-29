import { VIEW } from './view'
import { clamp, damp } from './math'

/** 只收一次快速橫撥。從按下的位置量，不累加來回摩擦的距離。 */
export class Flick {
  private id = -1; private x = 0; private y = 0; private t = 0
  private vertical = false
  private armed = false
  value = 0
  down(e: PointerEvent, vertical = false, armed = true) {
    if (this.id !== -1 && e.timeStamp - this.t <= 480) return
    this.vertical = vertical; this.armed = armed
    this.id = e.pointerId; this.x = e.clientX; this.y = e.clientY; this.t = e.timeStamp
  }
  move(e: PointerEvent) {
    if (this.id !== e.pointerId) return
    const x = e.clientX - this.x, y = e.clientY - this.y
    if (e.timeStamp - this.t > 480) this.id = -1
    else if (this.vertical) {
      if (y <= -34 || Math.abs(x) >= 66 || y >= 34) {
        this.value = this.armed && y <= -34 && Math.abs(x) < -y * 1.65
          ? 2 + (Math.abs(x) < -y * .32 ? 0 : Math.sign(x)) : -2
        this.id = -1
      }
    }
    else if (Math.abs(x) >= 34 && Math.abs(x) > Math.abs(y) * 1.45) { this.value = Math.sign(x); this.id = -1 }
  }
  up(id: number) { if (this.id === id) this.id = -1 }
  reset() { this.id = -1; this.value = 0 }
  take() { const v = this.value; this.value = 0; return v }
}

/** 浮動搖桿以實際落指位置為原點，方向與畫面一致。 */
export class Controls {
  flick = new Flick()
  bindFlick(pad: HTMLElement) {
    pad.addEventListener('pointerdown', e => {
      if (!this.on) return
      this.flick.down(e, pad.classList.contains('talon'), pad.classList.contains('lit')); try { pad.setPointerCapture(e.pointerId) } catch {}
    })
    pad.addEventListener('pointermove', e => this.flick.move(e))
    pad.addEventListener('pointerup', e => { this.flick.move(e); this.flick.up(e.pointerId) })
    pad.addEventListener('pointercancel', e => this.flick.up(e.pointerId))
    pad.addEventListener('lostpointercapture', e => this.flick.up(e.pointerId))
  }
  x = 0; y = 0; tuck = false; brake = false; invert = false; touched = 0
  private sx = 0; private sy = 0; private id = -1; private ox = 0; private oy = 0; private keys = new Set<string>(); private kx = 0; private ky = 0; private held = { tuck: new Set<number>(), brake: new Set<number>() }
  onKey: (k: string) => boolean = () => false
  /** 還按在螢幕上的手指，不管面板開著或關著都記得；own 是它原本握著什麼 */
  private live = new Map<number, { x: number; y: number; own: 'pad' | 'tuck' | 'brake' | 'free' | 'btn' | 'ui'; t: boolean; /** 搖桿的圓心，接回時用原來的 */ o?: [number, number, boolean] }>(); private on = false
  anchor = ''; private bounds?: DOMRect
  constructor(private pad: HTMLElement, private stick: HTMLElement, private knob: HTMLElement, private tuckB: HTMLElement, private brakeB: HTMLElement) {
    const D = (n: string, f: (e: PointerEvent) => void) => document.addEventListener(n, f as EventListener, { capture: true, passive: true })
    D('pointerdown', e => { if (this.on && e.pointerType === 'touch' && this.live.size >= 2) { e.stopImmediatePropagation(); return }
      const t = e.target as Element | null, own = !this.on || t?.closest?.('#panel') ? 'ui' : !t ? 'free' : pad.contains(t) ? 'pad' : tuckB.contains(t) ? 'tuck' : brakeB.contains(t) ? 'brake' : t.closest('button, input') ? 'btn' : 'free'; this.live.set(e.pointerId, { x: e.clientX, y: e.clientY, own, t: e.pointerType === 'touch' }) })
    D('pointermove', e => { if (!e.buttons && e.pointerType === 'mouse') { up(e.pointerId); return } const q = this.live.get(e.pointerId); if (q) { q.x = e.clientX; q.y = e.clientY } if (e.pointerId === this.id) this.move(e.clientX, e.clientY) })
    const up = (id: number) => { this.live.delete(id); if (id === this.id) this.drop(); this.let(id) }
    D('pointerup', e => up(e.pointerId)); D('pointercancel', e => up(e.pointerId))
    D('lostpointercapture', e => { if (e.pointerId === this.id || this.held.tuck.has(e.pointerId) || this.held.brake.has(e.pointerId)) up(e.pointerId) })
    pad.addEventListener('pointerdown', e => { if (!this.on || this.id >= 0) return; try { pad.setPointerCapture(e.pointerId) } catch { } this.grab(e.pointerId, e.clientX, e.clientY); e.preventDefault() })
    for (const [k, b] of [['tuck', tuckB], ['brake', brakeB]] as const) b.addEventListener('pointerdown', e => { if (!this.on) return; this.held[k].add(e.pointerId); b.classList.add('on'); try { b.setPointerCapture(e.pointerId) } catch { } e.preventDefault() })
    // 備援：有些裝置多指時會漏送 pointerup；螢幕上的手指比記得的少，多出來的就放掉
    const left = (e: TouchEvent) => {
      const gone = [...this.live].filter(([, q]) => q.t && ![...e.touches].some(t => Math.hypot(t.clientX - q.x, t.clientY - q.y) < 40))
      setTimeout(() => { for (const [id,q] of gone) if (this.live.get(id) === q) up(id) }, 30)
    }
    addEventListener('touchend', left, true); addEventListener('touchcancel', left, true)
    addEventListener('keydown', e => { if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return } if (this.onKey(e.code)) { e.preventDefault(); return } this.keys.add(e.code); if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault() })
    addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => { this.live.clear(); this.release() })
  }
  get touching() { return this.live.size > 0 }
  get enabled() { return this.on }
  /** 有手指握著搖桿 */ get holding() { return this.id >= 0 }
  /** 面板關掉、輪到你飛的那一刻：手指還在螢幕上，就接回原本的搖桿或按鈕，不必放開重按 */
  set enabled(v: boolean) {
    const was = this.on; this.on = v; if (!v || was) return
    for (const [id, q] of this.live) { if (q.own === 'tuck' || q.own === 'brake') { this.held[q.own].add(id); (q.own === 'tuck' ? this.tuckB : this.brakeB).classList.add('on') } else if (this.id < 0 && (q.own === 'pad' || q.own === 'free' && (q.x < VIEW.w * .5) !== this.swap)) { this.grab(id, q.x, q.y); if (q.o) { [this.ox, this.oy, this.regrip] = q.o; this.place(); this.move(q.x, q.y) } } }
  }
  private let(id: number) { for (const k of ['tuck', 'brake'] as const) if (this.held[k].delete(id)) (k === 'tuck' ? this.tuckB : this.brakeB).classList.toggle('on', this.held[k].size > 0) }
  /** 手指按在哪，哪裡就是中心，不會一按就轉。離螢幕邊太近、推不滿一圈時，剩下的那一小段就當作推到底 */
  private grab(id: number, x: number, y: number) { this.bounds = this.pad.getBoundingClientRect(); this.id = id; this.ox = x; this.oy = y; this.repress = false; this.place(true); this.stick.classList.add('on'); this.move(x, y) }
  get R() { return Math.min(64, VIEW.h * .17) }
  private cx = 0; private cy = 0; private travel = 60
  regrip = false; repress = false; scale = 1; liftAt = ''
  liftX = 0; liftY = 0
  get guideRadius() { return (this.holding ? this.R + 25 : this.R) * this.scale }
  get centerX() { return this.holding ? this.cx : (this.swap ? .79 : .21) * VIEW.w }
  get centerY() { return this.holding ? this.cy : Math.min(VIEW.h * .7, VIEW.h - VIEW.bottom - 112) }
  swap = false
  private place(grab = false) {
    const b = this.bounds!, left = b.left, top = b.top + 66, right = b.right, bottom = b.bottom
    // 手掌、箭頭離圓心最多 110px。上方留出任務圈，縮短示範時同步縮短行程。
    const fit = Math.min(1, (bottom - top) / 224, (right - left) / 224)
    const room = Math.min(this.ox - left, right - this.ox, this.oy - top, bottom - this.oy)
    // 靠邊放不下可辨識的示範：先示範抬指重新落在圈內，不從錯誤的圓心畫反向箭頭。
    if (grab) this.regrip = room < 45
    const scale = this.scale = this.regrip ? fit : clamp(room / 112, .4, fit)
    this.travel = 56 * clamp(room / 112, .4, 1)
    const edge = 112 * scale
    this.cx = clamp(this.ox, left + edge, right - edge)
    this.cy = clamp(this.oy, top + edge, bottom - edge)
    const pos = `translate(${this.cx}px,${this.cy}px)`
    this.stick.style.transform = this.anchor = scale < 1 ? `${pos} scale(${scale})` : pos
    this.stick.style.setProperty('--r', this.R + 'px')
    this.stick.style.setProperty('--hand', String(1 / scale))
  }
  private move(X: number, Y: number) {
    if (this.regrip) {
      const b = this.bounds!, scale = clamp((b.bottom - b.top - 66) / 112)
      this.liftX = clamp(X, b.left + 22, b.right - 48)
      this.liftY = clamp(Y, b.top + 66 + 60 * scale, b.bottom - 52 * scale)
      this.liftAt = `translate(${this.liftX}px,${this.liftY}px) scale(${scale})`
    }
    const R = this.R; let dx = X - this.ox, dy = Y - this.oy; const d = Math.hypot(dx, dy)
    if (d > R * 1.35) { const k = (d - R * 1.35) / d; this.ox += dx * k; this.oy += dy * k; this.place(); dx = X - this.ox; dy = Y - this.oy }   // 手指滑遠時搖桿跟著走
    const b = this.bounds!
    dx *= R / clamp(dx < 0 ? this.ox - b.left : b.right - this.ox, 8, this.travel)
    dy *= R / clamp(dy < 0 ? this.oy - b.top : b.bottom - this.oy, 8, this.travel)
    const l = Math.hypot(dx, dy), m = Math.min(1, l / R); if (l > 0) { dx /= l; dy /= l } this.knob.style.transform = `translate(${dx * m * R}px,${dy * m * R}px)`
    const c = m < .08 ? 0 : Math.pow((m - .08) / .92, 1.25); this.sx = dx * c; this.sy = -dy * c; this.touched = Math.max(this.touched, m)
  }
  /** 沒碰的時候底圈停在左下角等手指（位置寫在樣式裡） */
  private rest() { this.scale = 1; this.regrip = false; this.stick.classList.remove('on'); this.anchor = this.stick.style.transform = this.knob.style.transform = '' }
  private drop() { this.repress = this.regrip; this.id = -1; this.sx = this.sy = 0; this.rest() }
  release(forget = false) { if (forget) this.live.clear(); this.x = this.y = 0; this.tuck = this.brake = false; this.flick.reset(); this.repress = false; const q = this.live.get(this.id); if (q) q.o = [this.ox, this.oy, this.regrip]; this.keys.clear(); this.held.tuck.clear(); this.held.brake.clear(); this.id = -1; this.sx = this.sy = this.kx = this.ky = 0; this.rest(); document.querySelectorAll('.act.on').forEach(b => b.classList.remove('on')) }
  private key = (a: string, b: string) => (this.keys.has(a) || this.keys.has(b) ? 1 : 0)
  update(dt: number) {
    const k = this.key
    this.kx = damp(this.kx, k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), 7, dt); this.ky = damp(this.ky, k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown'), 7, dt)
    const y = clamp(this.sy + this.ky, -1, 1); this.x = clamp(this.sx + this.kx, -1, 1); this.y = this.invert ? -y : y
    this.tuck = this.held.tuck.size > 0 || this.keys.has('Space'); this.brake = this.held.brake.size > 0 || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')
  }
}
