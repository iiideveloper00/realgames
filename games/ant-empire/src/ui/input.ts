// 觸控：左半邊浮動搖桿、右半邊拖曳轉鏡頭、右下按鈕；桌機 WASD／滑鼠
import { hyp } from '../core/math'
export class Input {
  mx = 0; my = 0; dx = 0; dy = 0; phero = false; /** 大按鈕正按著（撫摸蚜蟲、拍翅、挖土） */ hold = false; touched = false; /** 每按一下、滑一下就加一：用來知道多久沒動 */ n = 0; /** 搖桿平常待的位置 */ hx = 104; hy = 200; private faint = false
  /** 還按在螢幕上的手指；面板關掉後，左手不用放開就能接著走 */
  private live = new Map<number, { x: number; y: number; free: boolean }>(); private was: { id: number; x: number; y: number } | null = null; private open = false
  get enabled() { return this.open }
  set enabled(v: boolean) { if (v && !this.open && this.stick.id < 0) { const w = this.was; let id = w && this.live.has(w.id) ? w.id : -1; if (id < 0) for (const [k, p] of this.live) if (p.free && p.x < this.boundary) { id = k; break } if (id >= 0) { const p = this.live.get(id)!; this.stick = w && w.id === id ? w : { id, x: p.x, y: p.y }; this.push(p.x, p.y) } this.was = null } this.open = v }
  private lastX = 0; private lastY = 0
  private owners = new Map<string, number>()
  onButtonEnd?: (act: string, cancelled: boolean, quick: boolean) => boolean
  // 拼橋每一下都有意義。用仍按住的指標辨認雙按，已放開的連按保留順序。
  weaving = false
  private chord: 'bite'|'rally'|'both'|'' = ''
  get weaveHeld() { return this.owners.has('bite') || this.owners.has('rally') }
  readonly taps: { key: 'bite'|'rally'|'both'; id: number }[] = []
  private q = new Set<string>(); private keys = new Set<string>(); private stick = { id: -1, x: 0, y: 0 }; private look = { id: -1, x: 0, y: 0 }
  constructor(private root: HTMLElement, private el: { base: HTMLElement; knob: HTMLElement }) {
    root.addEventListener('pointerdown', (e) => {
      if (!this.enabled || (e.target as HTMLElement).closest('.btn,.panel,.rot')) return; this.n++
      if (e.pointerType === 'touch') this.touched = true
      if (e.clientX < this.boundary && this.stick.id < 0 && (e.pointerType !== 'mouse' || hyp(e.clientX - this.hx, e.clientY - this.hy) < 90)) { /* 滑鼠要按在搖桿圈裡 */ this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; this.lastX = e.clientX; this.lastY = e.clientY; this.show(e.clientX, e.clientY, 0, 0) }
      else if (this.look.id < 0) this.look = { id: e.pointerId, x: e.clientX, y: e.clientY }
    })
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.live.set(e.pointerId, { x: e.clientX, y: e.clientY, free: !(e.target as HTMLElement).closest?.('.btn,.panel,.burrow') }) }, true)
    addEventListener('pointermove', (e) => {
      const L = this.live.get(e.pointerId); if (L) { L.x = e.clientX; L.y = e.clientY }
      if (e.pointerId === this.stick.id) {
        if (hyp(e.clientX - this.lastX, e.clientY - this.lastY) >= 5) { this.lastX = e.clientX; this.lastY = e.clientY; this.n++ }
        this.push(e.clientX, e.clientY)
      }
      else if (e.pointerId === this.look.id) { this.n++; const k = e.pointerType === 'mouse' ? 0.0045 : 0.0062; this.dx += (e.clientX - this.look.x) * k; this.dy += (e.clientY - this.look.y) * k; this.look.x = e.clientX; this.look.y = e.clientY }
    })
    const up = (e: PointerEvent) => { this.live.delete(e.pointerId); if (e.pointerId === this.stick.id) { this.stick.id = -1; this.mx = this.my = 0; this.home() } if (e.pointerId === this.look.id) this.look.id = -1 }
    addEventListener('pointerup', up); addEventListener('pointercancel', up)
    addEventListener('keydown', (e) => { if (e.repeat) return; this.n++; this.keys.add(e.code); const m: Record<string, string> = { Space: 'bite', KeyE: 'bite', KeyR: 'rally', KeyQ: 'drop', Escape: 'pause' }; if (m[e.code]) { this.q.add(m[e.code]); e.preventDefault() } if (e.code === 'KeyF') this.phero = true; if (m[e.code] === 'bite') this.hold = this.enabled })
    addEventListener('keyup', (e) => { this.keys.delete(e.code); if (e.code === 'KeyF' && !this.owners.has('phero')) this.phero = false; if (this.hold && !this.owners.has('bite') && (e.code === 'Space' || e.code === 'KeyE')) this.endButton('bite', false) })
    addEventListener('resize', () => this.resize()); this.resize()
    addEventListener('blur', () => { this.onButtonEnd?.('bite', true, false); this.onButtonEnd?.('phero', true, false); this.interrupt() })
  }
  /** 搖桿推到哪裡 */
  private push(px: number, py: number) {
    const R = 58; let x = px - this.stick.x, y = py - this.stick.y; const l = hyp(x, y)
    if (l > R * 1.5) { this.stick.x += x * (1 - (R * 1.5) / l); this.stick.y += y * (1 - (R * 1.5) / l) } if (l > R) { x *= R / l; y *= R / l }
    this.mx = x / R; this.my = -y / R; this.show(this.stick.x, this.stick.y, x, y)
  }
  /** 左拇指現在按在哪裡 */
  get thumb() { return this.stick.id >= 0 ? this.stick : null }
  private show(x: number, y: number, kx: number, ky: number) { x = this.stickX(x); y = this.stickY(y) /* 圈圈整個留在畫面裡 */; const b = this.el.base; b.classList.add('on'); b.style.transform = `translate(${x}px,${y}px)`; this.el.knob.style.transform = `translate(${kx}px,${ky}px)` }
  /** 沒按的時候：搖桿的底圈淡淡地留在左下角 */
  idle(v: boolean) { this.faint = v; this.home() }
  boundary = 0; assistX = 0; assistY = 0; tight = false; left = 18; right = 18; top = 12; bottom = 16
  private resize() {
    if (typeof getComputedStyle !== 'undefined') {
      const s = getComputedStyle(document.getElementById('ui')!)
      this.left = parseFloat(s.paddingLeft); this.right = parseFloat(s.paddingRight)
      this.top = parseFloat(s.paddingTop); this.bottom = parseFloat(s.paddingBottom)
    }
    const edge = innerWidth - this.right, base = innerHeight - this.bottom, boundary = this.boundary = Math.min(innerWidth * .45,edge - 183)
    // 窄框把協助、進巢和暫停排在動作鍵上方，掌心向左，指尖仍在鏡頭區。
    this.tight = edge - boundary < 246
    document.querySelector<HTMLElement>('.hud')!.classList.toggle('tight',this.tight)
    const start = boundary + (this.tight ? 3 : 6), end = edge - (this.tight ? 161 : 216)
    const reach = Math.max(0, Math.min(74, (end - start) / 2))
    const hand = document.querySelector<HTMLElement>('.gk')!
    hand.style.top = this.tight ? (base - 130) + 'px' : ''
    hand.style.left = Math.max(start + reach, Math.min(innerWidth * .64, end - reach)) + 'px'
    hand.style.setProperty('--reach', reach + 'px')
    this.assistX = this.tight ? Math.ceil(boundary) + 30 : Math.max(boundary + 30, Math.min(innerWidth * .5, edge - 208))
    this.assistY = base - (this.tight ? 196 : 30)
    document.querySelector<HTMLElement>('.assist')!.style.left = (this.assistX - 30) + 'px'
    this.home()
  }
  stickX(x: number) { return Math.max(this.left + 66, Math.min(innerWidth - this.right - 66, x)) }
  stickY(y: number) { return Math.max(this.top + 66, Math.min(innerHeight - this.bottom - 66, y)) }
  private home() { this.hx = Math.max(innerWidth * 0.17, this.left + 86); this.hy = this.stickY(innerHeight - this.bottom - 110); const b = this.el.base; if (this.stick.id >= 0) { b.classList.toggle('rest', this.faint); return } b.classList.remove('on'); b.classList.toggle('rest', this.faint); b.style.transform = `translate(${this.hx}px,${this.hy}px)`; this.el.knob.style.transform = 'none' }
  private endButton(act: string, cancelled: boolean) {
    if (act !== 'pause' && this.q.has('pause')) cancelled = true
    if (act === 'phero') this.phero = false
    if (act === 'bite') this.hold = false
    const handled = this.onButtonEnd?.(act, cancelled, this.q.has(act))
    if (cancelled || handled) this.q.delete(act)
  }
  bind(el: HTMLElement, act: string) {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation()
      if (!this.enabled || this.owners.has(act)) return
      this.owners.set(act, e.pointerId); this.n++; el.classList.add('down')
      try { el.setPointerCapture(e.pointerId) } catch { /* 合成事件沒有可捕捉的指標 */ }
      if (act === 'phero') this.phero = true
      else if (this.weaving && (act === 'bite' || act === 'rally')) {
        const other = this.owners.get(act === 'bite' ? 'rally' : 'bite')
        if (other === undefined) this.chord = act
        else if (this.chord) this.chord = 'both'
      } else this.q.add(act)
      if (act === 'bite') this.hold = true
    })
    const off = (e: PointerEvent) => {
      if (this.owners.get(act) !== e.pointerId) return
      this.owners.delete(act); el.classList.remove('down')
      // 等整組放手才提交，任一指取消就整組取消。跨格與同格都只判一次。
      if (this.weaving && (act === 'bite' || act === 'rally')) {
        if (e.type !== 'pointerup') this.chord = ''
        if (!this.weaveHeld && this.chord) {
          this.taps.push({key:this.chord,id:e.pointerId}); this.chord = ''
        }
      }
      this.endButton(act, e.type !== 'pointerup')
    }
    el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('lostpointercapture', off)
  }
  helpMove = false; helpX = 0; helpY = 0; helpHold = false; helpTrail = false; helpPress = ''
  clearHelp() { this.helpMove = false; this.helpX = this.helpY = 0; this.helpHold = this.helpTrail = false; this.helpPress = '' }
  private movement: [number, number] = [0, 0]
  private delta: [number, number] = [0, 0]
  move(): [number, number] {
    const out = this.movement
    if (this.enabled && this.helpMove) { out[0] = this.helpX; out[1] = this.helpY; return out }
    out[0] = this.enabled ? this.mx : 0
    out[1] = this.enabled ? this.my : 0
    if (!this.enabled || this.stick.id >= 0 || !this.keys.size) return out
    const k = (a: string, b: string) => (this.keys.has(a) || this.keys.has(b) ? 1 : 0); const x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown'), l = hyp(x, y) || 1, w = this.keys.has('ShiftLeft') ? 1 : 0.8
    if (x || y) { out[0] = x / l * w; out[1] = y / l * w }
    return out
  }
  take(a: string) { return (this.q.delete(a) || this.helpPress === a) && (this.enabled || a === 'pause') }
  lookDelta(): [number, number] { const r = this.delta; r[0] = this.enabled ? this.dx : 0; r[1] = this.enabled ? this.dy : 0; this.dx = this.dy = 0; return r }
  interrupt() { this.reset(); this.live.clear(); this.was = null }
  reset() { this.clearHelp(); if (this.stick.id >= 0) this.was = { ...this.stick }; if (this.owners.size) { this.owners.clear(); for (const b of this.root.querySelectorAll('.btn.down')) b.classList.remove('down') } this.keys.clear(); this.q.clear(); this.chord = ''; this.taps.length = 0; this.phero = this.hold = false; this.mx = this.my = this.dx = this.dy = 0; this.stick.id = this.look.id = -1; this.home() }
}
