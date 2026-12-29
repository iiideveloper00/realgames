import {controls} from '../sim/level'
import {clamp} from '../core/math'
export const el=(key:string)=>document.getElementById(key)!

export class Touch {
  data=controls()
  enabled=false
  swap=false
  active=-1
  x=0
  y=0
  private moved=false
  private keys=new Set<string>()
  private stick=el('stick')
  private nub=this.stick.firstElementChild as HTMLElement
  /** A stationary contact remains a tap, including on the stick side. */
  constructor(canvas:HTMLCanvasElement,tap:(x:number,y:number)=>void) {
    canvas.addEventListener('pointerdown',e=>{
      if (!this.enabled || this.active>=0) return
      this.active=e.pointerId
      canvas.setPointerCapture(this.active)
      this.x=e.clientX
      this.y=e.clientY
      this.moved=false
      if (this.stickSide()) {
        const box=this.stick.getBoundingClientRect()
        this.stick.style.transform='translate('+(this.x-box.left-52)+'px,'+(this.y-box.top-52)+'px)'
      }
    })
    canvas.addEventListener('pointermove',e=>{
      if (!this.enabled || e.pointerId!==this.active) return
      const x=e.clientX-this.x,y=e.clientY-this.y
      const r=Math.hypot(x,y)
      if (r>7) this.moved=true
      if (!this.stickSide()) return
      const strength=clamp((r-3)/38)/(r||1)
      this.data.x=x*strength
      this.data.y=-y*strength
      this.nub.style.transform='translate('+this.data.x*33+'px,'+(-this.data.y*33)+'px)'
    })
    canvas.addEventListener('pointerup',e=>{
      if (e.pointerId!==this.active) return
      const hit=this.enabled && !this.moved
      this.clear()
      if (hit) tap(e.clientX,e.clientY)
    })
    canvas.addEventListener('pointercancel',()=>this.clear())
    addEventListener('blur',()=>this.clear())
    addEventListener('keydown',e=>{
      if (!this.enabled || e.repeat) return
      if (e.code==='Space') {
        e.preventDefault()
        this.data.press=true
      }
      this.keys.add(e.code)
      this.keyboard()
    })
    addEventListener('keyup',e=>{
      this.keys.delete(e.code)
      this.keyboard()
    })
    el('goal').onpointerdown=()=>{
      if (this.enabled) this.data.tap=true
    }
    el('act').onpointerdown=()=>{
      if (this.enabled) {
        this.data.press=true
        navigator.vibrate?.(14)
      }
    }
  }
  private stickSide() { return (this.x<innerWidth*.5)!==this.swap }
  private keyboard() {
    if (this.active!==-1) return
    this.data.x=Number(this.keys.has('KeyD'))-Number(this.keys.has('KeyA'))
    this.data.y=Number(this.keys.has('KeyW'))-Number(this.keys.has('KeyS'))
  }
  clear() {
    this.active=-1
    this.keys.clear()
    this.data.x=this.data.y=0
    this.data.press=this.data.tap=false
    this.data.ground=undefined
    this.stick.style.transform=this.nub.style.transform=''
  }
}