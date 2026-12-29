// 觸控（左搖桿、右拖視角、水柱鍵可邊按邊瞄）＋鍵盤滑鼠
import type { Pin } from './hud.ts'
import { buttons, layout, view } from './screen.ts'
const BUTTON: Record<string, string> = { act: '.a1', act2: '.a2', sprayd: '.spray', fog: '.fogb', crouch: '.crb', tic: '.ticb' }
export class Input {
  simple=false; left=false
  private stickSide(x:number,y:number){return this.simple ? (x>=view.w/2)===this.left && !(x<28 && Math.abs(y-view.h/2)<29) : x<view.w*.42}
  mx = 0; my = 0; lx = 0; ly = 0; spray = false; hold = false; private keys = new Set<string>(); private ev = new Set<string>(); private stick = -1; private look = new Map<number, [number, number]>(); private sx = 0; private sy = 0; private on = false; private burst = 0; private sprayT = 0
  /** 能操作時，搖桿淡淡地待在左下角，不必靠說明 */
  get enabled() { return this.on } set enabled(v: boolean) { this.on = v; this.ring.classList.toggle('rest', v && this.touch); if (v) { this.home(); this.rejoin() } }
  /** 搖桿待機時的圓心。教學、觸控和標記共用同一位置。 */
  private readonly center: [number, number] = [0, 0]
  homeAt(): [number, number] {
    if (this.stick >= 0) { this.center[0] = this.sx; this.center[1] = this.sy; return this.center }
    this.center[0] = Math.max(98, view.w * 0.17, view.left + 68)
    if(this.left)this.center[0]=view.w-this.center[0]
    this.center[1] = view.h - Math.max(88, view.bottom + 68)
    return this.center
  }
  pickPin?: (x:number, y:number) => Pin | null
  tapPin?: Pin
  private taps: {id:number; at:[number,number]; pin?:Pin}[] = []
  private ox = 0; private oy = 0
  released = false
  private releasePending = false
  private pending = new Map<number,Pin>()
  frozen = false
  private cancels: (() => void)[] = []
  freeze(on: boolean) {
    this.frozen = on
    if (!on) return
    this.reset()
  }
  guideRoot?:HTMLElement
  onSlide?: (x:number,y:number,dx:number,dy:number)=>void
  onStick?: () => void
  home() { if (this.stick >= 0) return; this.onStick?.(); const [x, y] = this.homeAt(); this.ring.style.transform = `translate(${x}px,${y}px)` }
  el: HTMLElement; knob: HTMLElement; ring: HTMLElement; sens = 1; touch = matchMedia('(pointer:coarse)').matches; private mouse = false; private kSpray = false; private bSpray = false; private bHold = false
  /** 教學判定用：累計移動、滑了多少（上下左右都算） */
  moved = 0; looked = 0; /** 往右滑為正 */ turned = 0; /** 往下滑為正（手指真的滑了幾像素，不管靈敏度、螢幕多寬） */ dropped = 0; /** 按著水柱鈕拖了多少 */ aimed = 0
  /** 手指真的按著水柱（點一下噴一小段的不算） */ get spraying() { return this.bSpray || this.kSpray || this.keys.has('KeyR') }
  /** 輕點畫面的位置（fire('tap') 時有效） */
  tap: [number, number] = [0, 0]; private downs = new Map<number, [number, number, number]>()
  constructor(el: HTMLElement) {
    this.el = el; this.ring = document.createElement('div'); this.ring.className = 'stick'; this.ring.innerHTML = '<svg viewBox="0 0 120 120"><polygon class="u" points="60,7 68,16 52,16"/><polygon points="60,113 68,104 52,104"/><polygon points="7,60 16,52 16,68"/><polygon points="113,60 104,52 104,68"/></svg>'; this.knob = document.createElement('i'); this.ring.append(this.knob); el.append(this.ring)
    el.addEventListener('pointerdown', (e) => this.down(e)); el.addEventListener('pointermove', (e) => this.move(e)); for (const t of ['pointerup', 'pointercancel'] as const) el.addEventListener(t, (e) => this.up(e))
    addEventListener('keydown', (e) => { if (this.frozen || e.repeat) return; const k = e.code; this.keys.add(k); const m: Record<string, string> = { KeyE: 'act', KeyF: 'act2', KeyC: 'crouch', ControlLeft: 'crouch', KeyT: 'tic', KeyQ: 'fog', Escape: 'pause', KeyG: 'drop', Space: 'act' }; if (m[k]) this.fire(m[k]); if (k === 'Tab') e.preventDefault() })
    addEventListener('keyup', (e) => { if (this.keys.delete(e.code) && (e.code === 'KeyE' || e.code === 'Space') && !this.holding) this.releasePending = true }); addEventListener('blur', () => this.reset()); this.adopt(); addEventListener('contextmenu', (e) => e.preventDefault())
    document.addEventListener('mousemove', (e) => { if (!this.frozen && document.pointerLockElement) { this.lx += e.movementX * 0.7; this.ly += e.movementY * 0.7; this.swiped(e.movementX, e.movementY) } })
    document.addEventListener('mousedown', (e) => { if (!this.frozen && document.pointerLockElement) { if (e.button === 0) this.kSpray = true; if (e.button === 2) this.fire('fog') } }); document.addEventListener('mouseup', () => (this.kSpray = false))
  }
  /** 還按著的手指：按下去的位置、現在的位置 */ private born = new Map<number, [number, number, number, number]>(); private mine = new Set<number>(); private again: (() => void)[] = []
  get touching(){return !!(this.born.size || this.downs.size || this.stick>=0 || this.look.size || this.keys.size)}
  /** 還在過場或選單時手指就已經按著：輪到玩家操作時直接接手，不必放開再按一次 */
  private adopt() {
    const T = { capture: true, passive: true } as const; addEventListener('pointerdown', (e) => { if (this.frozen || e.pointerType === 'mouse' && !this.simple) return; if(this.simple && this.born.size>=2 && !this.born.has(e.pointerId)){e.stopImmediatePropagation();return} this.born.set(e.pointerId, [e.clientX, e.clientY, e.clientX, e.clientY]); /* 按在按鈕、滑桿上的手指不接去轉視角 */ if ((e.target as Element | null)?.closest?.('button,input')) this.mine.add(e.pointerId) }, T); document.addEventListener('visibilitychange', () => { if (document.hidden) { this.born.clear(); this.mine.clear() } })
    addEventListener('pointermove', (e) => { const b = this.born.get(e.pointerId), id = e.pointerId; if (b) { b[2] = e.clientX; b[3] = e.clientY } if (!b || !this.on || this.pending.has(id) || id === this.stick || this.look.has(id) || this.mine.has(id)) return; if (this.stick < 0 && this.stickSide(b[0],b[1])) { this.hold1(id, b[0], b[1]); this.move(e) } else this.look.set(id, [e.clientX, e.clientY]); try { this.el.setPointerCapture(id) } catch { /* 合成事件 */ } }, T)
    for (const t of ['pointerup', 'pointercancel','lostpointercapture'] as const) addEventListener(t, (e) => { this.born.delete(e.pointerId); this.mine.delete(e.pointerId); this.up(e) }, T) }
  /** 面板關掉（或過場結束）的那一刻：還按著的手指馬上接回搖桿、視角、水柱，不必放開重按，也不必先動一下 */
  private rejoin() { for (const [id, b] of this.born) { if (id === this.stick || this.look.has(id) || this.mine.has(id)) continue; if (this.stick < 0 && this.stickSide(b[0],b[1])) { this.hold1(id, b[0], b[1]); this.drag(b[2], b[3]) } else this.look.set(id, [b[2], b[3]]) } for (const f of this.again) f() }
  private hold1(id: number, x: number, y: number) { this.stick = id; this.ox=x; this.oy=y
    const [r,b,d]=buttons.cr, l=layout(), edge=view.w-l.right-r-d
    this.sx = Math.max(74, view.left + 68, Math.min(view.w * 0.36, x)); this.sy = Math.min(view.h - Math.max(74, view.bottom + 68), Math.max(90, view.top + 68, y))
    if (this.sy+66 > view.h-l.bottom-b-d) this.sx=Math.max(view.left+62,Math.min(this.sx,edge-66))
    if(this.simple){this.sx=x;this.sy=y}
    this.ring.style.transform = `translate(${this.sx}px,${this.sy}px)`; this.ring.classList.add('on'); this.onStick?.() }
  /** 把 DOM 按鈕接成動作；aim=true 時按住拖曳也能轉視角 */
  button(b: HTMLElement, name: string, o: { aim?: boolean; hold?: 'spray' | 'act' } = {}) {
    if(name==='primary'){
      b.addEventListener('pointerdown',e=>{
        if(this.frozen || b.hidden)return
        e.stopPropagation();e.preventDefault();this.fire(name)
      })
      return
    }
    const ids = new Map<number, [number, number]>(), grip = (at: number) => { if (o.hold === 'spray') { this.bSpray = true; this.sprayT = at } if (o.hold === 'act') this.bHold = true }; /* 暫停時手指還按著就接回來；已經在別處放開的，這顆鈕也要放開 */ this.again.push(() => { if (!ids.size) return; for (const k of [...ids.keys()]) if (!this.mine.has(k)) ids.delete(k); if (!ids.size) { b.classList.remove('on'); return } if (o.hold === 'spray') this.bSpray = true; if (o.hold === 'act') this.bHold = true })
    this.cancels.push(() => {
      for (const id of ids.keys()) if (b.hasPointerCapture?.(id)) b.releasePointerCapture(id)
      ids.clear(); b.classList.remove('on')
    })
    b.addEventListener('pointerdown', (e) => { if (this.frozen) return; e.stopPropagation(); e.preventDefault(); const id = e.pointerId; /* 同一顆鈕壓上第二根手指不算再按一次；全部放開才算放開 */ for (const k of [...ids.keys()]) if (k === id || !this.born.has(k)) ids.delete(k); const first = !ids.size; ids.set(id, [e.clientX, e.clientY]); this.mine.add(id); try { b.setPointerCapture(id) } catch { /* 合成事件 */ } b.classList.add('on'); if (first) { this.fire(name); grip(e.timeStamp) } })
    b.addEventListener('pointermove', (e) => { const p = ids.get(e.pointerId); if (this.frozen || !p || !o.aim) return; if (o.hold === 'spray') this.aimed += Math.hypot(e.clientX - p[0], e.clientY - p[1]); this.addLook(e.clientX - p[0], e.clientY - p[1]); p[0] = e.clientX; p[1] = e.clientY })
    const up = (e: PointerEvent) => { if (!ids.delete(e.pointerId) || ids.size) return; b.classList.remove('on'); if (o.hold === 'spray') { this.bSpray = false; /* 被系統打斷的不算「點一下」 */ if (e.type === 'pointerup' && e.timeStamp - this.sprayT < 500) this.burst = 0.7 } if (o.hold === 'act') { this.bHold = false; this.releasePending = !this.holding && e.type === 'pointerup' } }
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up)
  }
  onButton?: (selector: string) => void
  fire(n: string) { if (this.frozen) return; this.ev.add(n); if (BUTTON[n]) this.onButton?.(BUTTON[n]) }
  take(n: string) {
    if (n==='tap' && this.taps?.length) {
      const q=this.taps.shift()!
      this.tap=q.at; this.tapPin=q.pin
      return true
    }
    return this.ev.delete(n)
  }
  private addLook(dx: number, dy: number) { if(this.simple)return; const k = 844 / Math.max(600, view.w) * 1.5; this.lx += dx * k; this.ly += dy * k; this.swiped(dx, dy) }
  private swiped(dx: number, dy: number) { this.looked += Math.abs(dx) + Math.abs(dy); this.turned += dx; this.dropped += dy; if (this.kSpray) this.aimed += Math.hypot(dx, dy) }
  private down(e: PointerEvent) {
    if (this.frozen || !this.enabled || this.simple && e.clientX<28 && Math.abs(e.clientY-view.h/2)<29) return; if (!this.simple && e.pointerType === 'mouse') { this.mouse = true; if (!document.pointerLockElement && e.button === 0) { try { const r = this.el.requestPointerLock?.() as Promise<void> | undefined; r?.catch?.(() => {}) } catch { /* 無頭環境沒有指標鎖定 */ } } }
    if (!this.mouse || e.pointerType !== 'mouse') this.downs.set(e.pointerId, [e.clientX, e.clientY, e.timeStamp])
    try { this.el.setPointerCapture(e.pointerId) } catch { /* 合成事件 */ }
    // 標記可能在下一格重新排位。短按沿用按下時的目標，拖出門檻才啟動搖桿。
    const pin = this.downs.has(e.pointerId) && this.pickPin?.(e.clientX, e.clientY)
    if (pin) { this.pending.set(e.pointerId, pin); return }
    if (this.stickSide(e.clientX,e.clientY) && this.stick < 0) { this.hold1(e.pointerId, e.clientX, e.clientY); this.move(e) }
    else this.look.set(e.pointerId, [e.clientX, e.clientY])
  }
  private move(e: PointerEvent) {
    const start=this.downs.get(e.pointerId)
    if(this.onSlide && start && Math.hypot(e.clientX-start[0],e.clientY-start[1])>14)
      this.onSlide(start[0],start[1],e.clientX-start[0],e.clientY-start[1])
    if (this.pending.has(e.pointerId)) {
      const [x,y] = this.downs.get(e.pointerId)!
      if (Math.hypot(e.clientX-x,e.clientY-y) < 12) return
      this.pending.delete(e.pointerId); this.downs.delete(e.pointerId)
      if (this.stickSide(x,y) && this.stick < 0) this.hold1(e.pointerId,x,y)
      else this.look.set(e.pointerId,[x,y])
    }
    if (e.pointerId === this.stick) { this.drag(e.clientX, e.clientY); return }
    const p = this.look.get(e.pointerId); if (p) { this.addLook(e.clientX - p[0], e.clientY - p[1]); p[0] = e.clientX; p[1] = e.clientY }
  }
  private drag(x: number, y: number) { let dx = x - this.ox, dy = y - this.oy; const l = Math.hypot(dx, dy), R = 52; if (l > R) { dx *= R / l; dy *= R / l } // 觸控仍推滿 52px，圓鈕半徑 27px，留在 62px 底圈內。
    const scale = 35 / R
    this.knob.style.transform = `translate(${dx*scale}px,${dy*scale}px)`; const d = Math.min(1, l / R), k = d === 1 ? 1 : d < .07 ? 0 : (d - .07) / .93 / Math.max(d, 0.01); this.tx = (dx / R) * k; this.ty = (dy / R) * k }
  private tx = 0; private ty = 0
  private up(e: PointerEvent) { const q = this.downs.get(e.pointerId); if (q) { this.downs.delete(e.pointerId); if (e.type === 'pointerup' && e.timeStamp - q[2] < (this.simple?1200:280) && Math.hypot(e.clientX - q[0], e.clientY - q[1]) < 12) { this.taps.push({id:e.pointerId,at:[e.clientX,e.clientY],pin:this.pending.get(e.pointerId)}) } this.pending.delete(e.pointerId) } if (e.pointerId === this.stick) { this.stick = -1; this.tx = this.ty = 0; this.knob.style.transform = ''; this.ring.classList.remove('on'); this.home() } this.look.delete(e.pointerId) }
  private get holding() { return this.bHold || this.keys.has('KeyE') || this.keys.has('Space') }
  poll(dt: number) {
    this.released=this.releasePending && !this.holding; this.releasePending=false
    const k = this.keys, h = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0), v = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0), l = Math.hypot(h, v) || 1
    this.mx = this.tx || h / l; this.my = this.ty || v / l; this.burst = Math.max(0, this.burst - dt); this.spray = this.bSpray || this.kSpray || this.burst > 0 || k.has('KeyR'); this.hold = this.holding; this.moved += Math.hypot(this.mx, this.my) * dt
  }
  private delta = [0, 0]
  look2() { const r = this.delta; r[0] = this.lx * this.sens; r[1] = this.ly * this.sens; this.lx = this.ly = 0; return r }
  reset() {
    this.born.clear();this.mine.clear()
    for(const cancel of this.cancels)cancel()
    this.taps.length=0; this.released=this.releasePending=false; this.keys.clear(); this.look.clear(); this.downs.clear(); this.pending.clear(); this.tapPin = undefined; this.stick = -1; this.home(); this.tx = this.ty = this.mx = this.my = 0; this.spray = this.hold = this.bSpray = this.kSpray = this.bHold = false; this.lx = this.ly = this.burst = 0; this.sprayT = -Infinity; this.ev.clear(); this.ring.classList.remove('on'); this.knob.style.transform = ''; if (document.pointerLockElement) document.exitPointerLock() }
}
