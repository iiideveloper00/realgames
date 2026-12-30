export const QUALITY=[
  {name:'high',scale:1,samples:4},
  {name:'94%',scale:.9375,samples:4},
  {name:'mid',scale:.875,samples:4},
  {name:'81%',scale:.8125,samples:4},
  {name:'low',scale:.75,samples:4}
] as const
export function resolution(w:number,h:number,dpr:number,tier:number) {
  const canvas=Math.min(dpr,2),ratio=canvas*QUALITY[tier].scale
  return {width:Math.round(w*ratio),height:Math.round(h*ratio),canvas}
}
export const STEP = 1/60
/** Preserve fractional deadlines on 90/144 Hz displays. */
export class Pace {
  get scale() { return QUALITY[this.tier].scale }
  tier=0
  cap=60
  private deadline=0
  private last=0
  private debt=0
  private since=-1
  private frames=0
  private slow=0
  private steady=0
  constructor(public free=false,private adaptive=true) {}
  reset() {
    this.last=this.deadline=this.debt=0
    this.since=-1
    this.frames=this.slow=this.steady=0
  }
  /** Count delivered frames, including on WebViews without GPU timer queries. */
  private measure(now:number) {
    if (this.since<0 || now-this.last>500) {
      this.since=now
      this.frames=this.slow=this.steady=0
      return
    }
    this.frames++
    const elapsed=now-this.since
    if (elapsed<999.9) return
    const fps=1000*this.frames/elapsed
    this.slow=fps<54.999?this.slow+1:0
    this.steady=fps>=57.999?this.steady+1:0
    if (this.slow>=3 || this.steady>=5) {
      this.tier=Math.max(0,Math.min(QUALITY.length-1,this.tier+(this.slow?1:-1)))
      this.slow=this.steady=0
    }
    this.frames=0
    this.since=now
  }
  frame(now:number,update:()=>void) {
    if (!this.free && now+1<this.deadline) return false
    if (!this.free && this.adaptive) this.measure(now)
    const dt=this.last ? Math.min(.12,(now-this.last)*.001) : STEP
    this.last=now
    const interval=1000/this.cap
    this.deadline=Math.max(now+1,this.deadline+interval,now+interval*.45)
    this.debt+=dt
    while (this.debt>=STEP) {
      update()
      this.debt-=STEP
    }
    return true
  }
}
