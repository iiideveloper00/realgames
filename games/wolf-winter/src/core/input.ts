import { VIEW } from '../render/shared'
import { hyp } from './num'
/** 觸控（浮動搖桿、點目標、情境鍵）＋鍵鼠。 */
export type Order = 'follow' | 'flank' | 'drive' | 'ambush'
export class Input {
  swapped = false
  onAction?: () => void
  onTarget?: (x:number, y:number) => void
  onGrab?: () => void
  private taps = new Map<number, {x:number,y:number}>()
  private stickSide(x:number) { return (x < VIEW.w / 2) !== this.swapped }
  get holding() { return !!this.stick }
  private contacts = new Set<number>()
  get busy() { return !!(this.contacts.size || this.stick || this.look || this.keys.size) }
  mx = 0; my = 0; mag = 0; lookX = 0; lookY = 0; pressed = new Set<string>(); order: Order | null = null; enabled = true; touched = false; dragLook = 0
  private keys = new Set<string>(); private stick: { id: number; x: number; y: number } | null = null; private look: { id: number; x: number; y: number } | null = null; private cmd: { id: number; x: number; y: number } | null = null; private scentIds = new Set<number>()
  private paws = new Set<number>()
  pawCancel = 0
  get pawDown() { return this.paws.size > 0 || this.keys.has(' ') }
  private scentKey = false
  autoScent = false
  scentRelease = 0
  stickCancel = 0
  get manualScent() { return this.scentKey || this.scentIds.size > 0 }
  get scent() { return this.manualScent || this.autoScent }
  set scent(v: boolean) { this.scentKey = v }
  private clearScent() { this.scentIds.clear(); this.autoScent = this.scentKey = false; this.scentRelease++; this.el.querySelector('[data-act=scent]')?.classList.remove('hit') }
  /** 清空輸入時手指還按著搖桿：先記住，面板關掉後接回去 */ private kept: { id: number; x: number; y: number; cx: number; cy: number } | null = null; private cur = { x: 0, y: 0 }
  /** 正按著群令鈕 */ get cmding() { return !!this.cmd } /** 搖桿中心位置版本 */ grabs = 0
  private option: { id: number; item: HTMLElement; x: number; y: number } | null = null
  private el: HTMLElement; private knob: HTMLElement; private ring: HTMLElement; sens = 1; onAny: (() => void) | null = null
  constructor(root: HTMLElement, private canvas: HTMLElement) {
    this.el = root; this.ring = root.querySelector('.stick')!; this.knob = root.querySelector('.knob')!
    // 右半邊、補位板和多指也算。動作鍵按下就可能隱藏，放開由視窗收尾。
    const begin = (e:PointerEvent) => { if(!this.enabled || this.contacts.size>=2&&!this.contacts.has(e.pointerId))return false; this.contacts.add(e.pointerId); return true }
    const release = (e:PointerEvent) => this.contacts.delete(e.pointerId)
    addEventListener('pointerdown',begin,true)
    addEventListener('pointerup',release,true)
    addEventListener('pointercancel',release,true)
    addEventListener('blur',()=>this.contacts.clear())
    const down = (e: PointerEvent) => {
      if (!begin(e)) return; this.onAny?.(); if (e.pointerType === 'touch') this.touched = true
      if (window.parent && window.parent !== window && e.clientX <= 28 && Math.abs(e.clientY - VIEW.h/2) <= 29) return
      this.taps.set(e.pointerId,{x:e.clientX,y:e.clientY})
      if (this.stickSide(e.clientX) && !this.stick) this.grab(e)
      else if (!this.look) this.look = { id: e.pointerId, x: e.clientX, y: e.clientY }
      this.canvas.setPointerCapture?.(e.pointerId)
    }
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', (e) => this.move(e)); for (const n of ['pointerup', 'pointercancel','lostpointercapture']) canvas.addEventListener(n, (e) => this.up(e as PointerEvent))
    canvas.addEventListener('contextmenu', (e) => e.preventDefault())
    root.querySelectorAll<HTMLElement>('[data-act]').forEach((b) => {
      const act = b.dataset.act!
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (!begin(e)) return; this.onAny?.(); b.classList.add('hit'); b.setPointerCapture(e.pointerId)
        if (act === 'pounce' && this.onAction) { this.onAction(); return }
        if (act === 'pounce') this.paws.add(e.pointerId)
        if (act === 'scent') { this.scentIds.add(e.pointerId) } else if (act === 'cmd') { this.option = null; this.cmd = { id: e.pointerId, x: e.clientX, y: e.clientY }; root.classList.toggle('picked', root.classList.contains('cmdopen')); root.classList.add('cmdopen') } else this.pressed.add(act) })
      b.addEventListener('pointermove', (e) => { if (act === 'cmd' && this.cmd?.id === e.pointerId) this.hover(e.clientX - this.cmd.x, e.clientY - this.cmd.y) })
      const end = (e: PointerEvent) => {
        release(e)
        if (act === 'pounce' && this.onAction) { b.classList.remove('hit'); return }
        if (act === 'pounce') {
          if (!this.paws.delete(e.pointerId) || this.pawDown) return
          if (e.type === 'pointerup') this.pressed.add('lift')
          else this.pawCancel++
        }
        if (act === 'scent') {
          if (!this.scentIds.delete(e.pointerId) || this.scentIds.size) return
          if (!this.manualScent) this.scentRelease++
        }
        b.classList.remove('hit'); if (act === 'cmd' && this.cmd?.id === e.pointerId) { const o = this.pick(e.clientX - this.cmd.x, e.clientY - this.cmd.y); if (o && e.type === 'pointerup') this.order = o; this.cmd = null; root.classList.toggle('cmdopen', !o && e.type === 'pointerup' && !root.classList.contains('picked')); root.classList.remove('picked'); this.hover(0, 0) } }
      b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('lostpointercapture', end)
    })
    // 也可先點群令，再點方向。拖曳放開仍走原本的判定。
    for (const item of root.querySelectorAll<HTMLElement>('[data-ord]')) {
      const active = () => this.enabled && !this.cmd && (root.classList.contains('cmdopen') || root.classList.contains('demo'))
      item.addEventListener('pointerdown', e => {
        if (!active() || this.option || !begin(e)) return
        e.preventDefault(); this.onAny?.(); item.setPointerCapture(e.pointerId)
        this.option = { id: e.pointerId, item, x: e.clientX, y: e.clientY }
      })
      const cancel = (e: PointerEvent) => { release(e); if (this.option?.id === e.pointerId) this.option = null }
      item.addEventListener('pointercancel', cancel)
      item.addEventListener('lostpointercapture', cancel)
      item.addEventListener('pointerup', e => {
        release(e)
        const start = this.option
        if (!start || start.id !== e.pointerId || start.item !== item) return
        this.option = null
        if (!active() || hyp(e.clientX - start.x, e.clientY - start.y) > 28) return
        const r = item.getBoundingClientRect()
        if (e.clientX < r.x || e.clientX > r.x + r.width || e.clientY < r.y || e.clientY > r.y + r.height) return
        e.preventDefault()
        this.order = item.dataset.ord as Order
        root.classList.remove('cmdopen')
      })
    }
    addEventListener('keydown', (e) => { if (e.repeat) return; this.onAny?.(); const k = e.key.toLowerCase(); this.keys.add(k); if (!this.enabled) return; if (k === ' ') { if (this.onAction) this.onAction(); else this.pressed.add('pounce'); e.preventDefault() } if (k === 'c') this.pressed.add('stalk'); if (k === 'h') this.pressed.add('howl'); if (k === 'escape' || k === 'p') this.pressed.add('pause'); if (k === 'm') this.pressed.add('map'); if (k === 'q') this.scent = true; const o = ({ '1': 'drive', '2': 'flank', '3': 'ambush', '4': 'follow' } as Record<string, Order>)[k]; if (o) this.order = o })
    addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); if (this.keys.delete(k) && k === ' ' && !this.pawDown && !this.onAction) this.pressed.add('lift'); if (k === 'q') { this.scent = false; if (!this.manualScent) this.scentRelease++ } }); addEventListener('blur', () => { this.reset(); this.forget() })
  }
  /** 面板關掉、換場之後：手指沒放開過就接回原本的搖桿，方向也照舊 */
  back() { const k = this.kept; this.kept = null; if (!k || this.stick || !this.enabled) return; this.grabs++; this.stick = { id: k.id, x: k.x, y: k.y }; this.ring.style.left = k.x + 'px'; this.ring.style.top = k.y + 'px'; this.ring.classList.add('on'); this.push(k.cx, k.cy) }
  forget() { this.kept = null; this.contacts.clear() }
  /** 放開手指：底圈回到原來的位置，不留在螢幕邊上 */
  private home() { this.grabs++; this.ring.classList.remove('on', 'dash'); this.knob.style.transform = ''; this.ring.style.left = this.ring.style.top = '' }
  reset() { this.taps.clear(); this.stickCancel++; this.pawCancel++; this.option = null; if (this.stick) this.kept = { ...this.stick, cx: this.cur.x, cy: this.cur.y }; this.keys.clear(); this.paws.clear(); this.stick = this.look = this.cmd = null; this.clearScent(); this.lookX = this.lookY = this.mx = this.my = this.mag = 0; this.home(); this.el.classList.remove('cmdopen', 'picked'); this.hover(0, 0); for (const b of this.el.querySelectorAll('.btns .hit')) b.classList.remove('hit'); this.pressed.clear(); this.order = null }
  /** 過場開始：清掉按下的動作，但手指還按著的搖桿要留著，演完接著跑 */
  calm() { this.taps.clear(); this.option = null; this.clearScent(); this.pressed.clear(); this.order = null; this.cmd = null; this.el.classList.remove('cmdopen', 'picked'); this.hover(0, 0); this.lookX = this.lookY = 0 }
  private grab(e: PointerEvent) { this.onGrab?.(); this.kept = null; this.grabs++; this.cur = { x: e.clientX, y: e.clientY }; this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; this.ring.style.left = e.clientX + 'px'; this.ring.style.top = e.clientY + 'px'; this.ring.classList.add('on') }
  private pick(x: number, y: number): Order | null { if (hyp(x, y) < 26) return null; return Math.abs(x) > Math.abs(y) ? (x < 0 ? 'flank' : 'ambush') : y < 0 ? 'drive' : 'follow' }
  private hovered: Order | null = null
  private hover(x: number, y: number) { const o = this.pick(x, y); if (o === this.hovered) return; this.hovered = o; this.el.querySelectorAll<HTMLElement>('[data-ord]').forEach((q) => q.classList.toggle('sel', q.dataset.ord === o)) }
  private push(x: number, y: number) { const s0 = this.stick!; this.cur = { x, y }; const R = 44, room = (q: number) => R / Math.max(14, Math.min(R, (q - 6) / 1.25)), rx = x - s0.x, ry = y - s0.y, dx = rx * room(rx < 0 ? s0.x : VIEW.w - s0.x), dy = ry * room(ry < 0 ? s0.y : VIEW.h - s0.y), d = hyp(dx, dy), k = Math.min(1.32, d / R); this.mag = d < 4 ? 0 : k; this.mx = d ? dx / d : 0; this.my = d ? -dy / d : 0; const s = Math.min(d, R * 1.25); this.knob.style.transform = `translate(${d ? dx / d * s : 0}px,${d ? dy / d * s : 0}px)`; this.ring.classList.toggle('dash', k > 1.18) }
  private move(e: PointerEvent) {
    const tap = this.taps.get(e.pointerId)
    if (tap && hyp(tap.x-e.clientX,tap.y-e.clientY)>12) this.taps.delete(e.pointerId)
    if (this.kept?.id === e.pointerId) { this.kept.cx = e.clientX; this.kept.cy = e.clientY; return }
    if (!this.stick && this.enabled && e.pointerType === 'touch' && e.buttons && this.look?.id !== e.pointerId && this.taps.has(e.pointerId) && this.stickSide(e.clientX)) this.grab(e)   // 換章、關掉選單後手指沒放開過：原地重新抓住
    if (this.stick?.id === e.pointerId) this.push(e.clientX, e.clientY)
    else if (!this.onTarget && this.look?.id === e.pointerId) { const dx = e.clientX - this.look.x, dy = e.clientY - this.look.y; this.lookX += dx; this.lookY += dy; this.dragLook += hyp(dx, dy); this.look.x = e.clientX; this.look.y = e.clientY }
  }
  private up(e: PointerEvent) {
    const tap = this.taps.get(e.pointerId)
    this.contacts.delete(e.pointerId)
    this.taps.delete(e.pointerId)
    if (this.enabled && tap && e.type === 'pointerup' && hyp(tap.x-e.clientX,tap.y-e.clientY)<14) this.onTarget?.(tap.x,tap.y)
    if (this.kept?.id === e.pointerId) this.kept = null; if (this.stick?.id === e.pointerId) { if (e.type !== 'pointerup') this.stickCancel++; this.stick = null; this.mx = this.my = this.mag = 0; this.home() } if (this.look?.id === e.pointerId) this.look = null }
  /** 每幀呼叫：合併鍵盤 */
  poll() {
    if (this.stick) return; const k = this.keys; let x = (k.has('d') || k.has('arrowright') ? 1 : 0) - (k.has('a') || k.has('arrowleft') ? 1 : 0), y = (k.has('w') || k.has('arrowup') ? 1 : 0) - (k.has('s') || k.has('arrowdown') ? 1 : 0); const l = hyp(x, y)
    if (!l || !this.enabled) { if (!this.fake) this.mag = 0; return } this.mx = x / l; this.my = y / l; this.mag = k.has('shift') ? 1.3 : k.has('alt') ? .4 : .95
  }
  fake = false   // 自動測試直接寫入 mx/my/mag 時用
  take(a: string) { const h = this.pressed.has(a); this.pressed.delete(a); return h }
  takeOrder() { const o = this.order; this.order = null; return o }
}
