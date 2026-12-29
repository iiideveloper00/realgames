import type { PlayerInput } from '../game/contract'
import { el, move } from './icons'

type Finger = { x:number; y:number; cx:number; cy:number; at:number; tap:boolean; button:HTMLElement|null }
const radius = 48

export class Input {
  private fingers = new Map<number,Finger>()
  private keys = new Set<string>()
  private owner?: Finger
  private active = false
  private swapped = false
  private mx = 0
  private my = 0
  private pending = false
  private tapped = false
  private pos = { x:0, y:0 }
  private out: PlayerInput = { mx:0, my:0, press:false, tap:null, aspect:1 }
  private base = el('stick')
  private knob = this.base.querySelector('i')!
  private button = el('action')
  private down?: Finger
  private testX = 0
  private testY = 0
  blocked = false
  sx = 0
  sy = 0
  bx = 0
  by = 0
  left = 20
  right = 20
  top = 20
  bottom = 20
  onButton?: (name:string)=>void
  onBack?: ()=>void
  onTouch?: ()=>void
  onPress?: ()=>void
  onDrag?: (dx:number)=>void
  onTap?: (x:number,y:number)=>boolean

  constructor() {
    addEventListener('pointerdown', e => {
      if (this.blocked || e.button !== 0 || (e.clientX < 28 && Math.abs(e.clientY - innerHeight/2) < 29)) return
      const button = (e.target as Element).closest('button')
      const p: Finger = { x:e.clientX, y:e.clientY, cx:e.clientX, cy:e.clientY, at:e.timeStamp, tap:!button, button }
      this.fingers.set(e.pointerId, p)
      if (button) {
        if (button === this.button && this.active && !this.down) {
          this.down = p
          this.press()
        }
        return
      }
      if (!this.active) return
      this.onTouch?.()
      if (!this.owner && this.side(p.x)) this.claim(p)
    })
    addEventListener('pointermove', e => {
      const p = this.fingers.get(e.pointerId)
      if (!p || p.button) return
      const dx = e.clientX - p.x
      p.x = e.clientX
      p.y = e.clientY
      if (Math.hypot(p.x-p.cx,p.y-p.cy) > 10) p.tap = false
      if (this.active && this.owner === p) this.push(p)
      if (!this.active && !this.blocked) this.onDrag?.(dx)
    })
    const release = (e: PointerEvent) => {
      const p = this.fingers.get(e.pointerId)
      this.fingers.delete(e.pointerId)
      if (!p) return
      if (p === this.owner) { this.owner = undefined; this.rest() }
      if (p === this.down) { this.down = undefined; this.button.classList.remove('down') }
      if (this.blocked || e.type !== 'pointerup') return
      if (p.button) {
        // 第二根手指不一定有 click，按下與放開仍須是同一顆，避免滑出後誤選。
        if (p.button !== this.button && document.elementFromPoint(e.clientX,e.clientY)?.closest('button') === p.button)
          this.onButton?.(p.button.dataset.cmd ?? p.button.id)
        return
      }
      if (e.timeStamp-p.at >= 250 || Math.hypot(e.clientX-p.cx,e.clientY-p.cy) > 10) return
      if (this.active && p.tap) {
        if (!this.onTap?.(e.clientX,e.clientY)) this.tap(e.clientX*2/innerWidth-1, 1-e.clientY*2/innerHeight)
      } else if (!this.active && p.tap) this.onTap?.(e.clientX,e.clientY)
    }
    addEventListener('pointerup', release)
    addEventListener('pointercancel', release)
    addEventListener('keydown', e => {
      if (e.repeat || this.blocked) return
      if (e.code === 'Escape') { e.preventDefault(); this.onBack?.(); return }
      if (!this.active || !['KeyW','KeyA','KeyS','KeyD','Space'].includes(e.code)) return
      e.preventDefault()
      this.onTouch?.()
      this.keys.add(e.code)
      if (e.code === 'Space') this.press()
    })
    addEventListener('keyup', e => {
      this.keys.delete(e.code)
      if (e.code === 'Space' && !this.down) this.button.classList.remove('down')
    })
    addEventListener('blur', () => this.clear())
    addEventListener('resize', () => this.resize())
    addEventListener('contextmenu', e => e.preventDefault())
    this.resize()
  }
  private side(x:number) { return this.swapped ? x >= innerWidth/2 : x < innerWidth/2 }
  private resize() {
    const css = getComputedStyle(document.body)
    this.left = parseFloat(css.paddingLeft)
    this.right = parseFloat(css.paddingRight)
    this.bottom = parseFloat(css.paddingBottom)
    this.top = parseFloat(css.paddingTop)
    this.bx = this.swapped ? this.left+76 : innerWidth-this.right-76
    this.by = innerHeight-this.bottom-67
    // 位移要在按壓縮放之外，否則右手按下時連座標都縮小，按鈕會往左跳。
    this.button.style.translate=this.bx+'px '+this.by+'px'
    this.out.aspect = innerWidth/innerHeight
    if (!this.owner) this.rest()
  }
  handed(swap:boolean) { this.swapped = swap; this.resize() }
  get idleX() { return this.swapped ? innerWidth-this.right-86 : this.left+86 }
  get idleY() { return innerHeight-this.bottom-76 }
  private rest() {
    this.mx = this.my = 0
    this.sx = this.idleX
    this.sy = this.idleY
    this.base.classList.remove('held')
    move(this.base,this.sx,this.sy)
    move(this.knob,0,0)
  }
  private claim(p:Finger) {
    this.owner = p
    this.sx = p.cx
    this.sy = p.cy
    this.base.classList.add('held')
    move(this.base,this.sx,this.sy)
    this.push(p)
  }
  private push(p:Finger) {
    const x = p.x-this.sx, y = this.sy-p.y, d = Math.hypot(x,y)
    const m = d < 3 ? 0 : 1/Math.max(d,radius)
    this.mx = x*m
    this.my = y*m
    move(this.knob,this.mx*radius,-this.my*radius)
  }
  enable(on:boolean) {
    if (this.active === on) return
    this.active = on
    if (!on) {
      this.cancel()
      for (const p of this.fingers.values()) p.tap = false
    } else {
      // 暫停時保留手指的原點，接回時只恢復方向，不補送按鈕或點擊。
      for (const p of this.fingers.values()) if (!p.button && this.side(p.cx)) { this.claim(p); break }
    }
  }
  private cancel() {
    this.pending = this.tapped = false
    this.keys.clear()
    this.owner = this.down = undefined
    this.button.classList.remove('down')
    this.testX = this.testY = 0
    this.rest()
  }
  clear() { this.fingers.clear(); this.cancel() }
  tap(x:number,y:number) { this.pos.x=x; this.pos.y=y; this.tapped=true }
  press() {
    if (!this.active || this.blocked || this.button.hidden) return
    this.pending = true
    if (this.down || this.keys.has('Space')) this.button.classList.add('down')
    navigator.vibrate?.(12)
    this.onPress?.()
  }
  stick(x:number,y:number) { this.testX=x; this.testY=y }
  read() {
    const o = this.out, k = this.keys
    const x = this.owner ? this.mx : this.testX + Number(k.has('KeyD')) - Number(k.has('KeyA'))
    const y = this.owner ? this.my : this.testY + Number(k.has('KeyW')) - Number(k.has('KeyS'))
    const scale = this.active ? 1/Math.max(1,Math.hypot(x,y)) : 0
    o.mx=x*scale; o.my=y*scale
    o.press=this.active && this.pending
    o.tap=this.active && this.tapped ? this.pos : null
    this.pending=this.tapped=false
    return o
  }
}
