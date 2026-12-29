export const STEP = 1/60
/** Preserve fractional deadlines on 90/144 Hz displays. */
export class Pace {
  scale=1
  tier=0
  cap=60
  private deadline=0
  private last=0
  private debt=0
  private elapsed=0
  private frames=0
  private steady=0
  constructor(public free=false) {}
  reset() {
    this.last=this.deadline=this.debt=this.elapsed=this.frames=0
  }
  frame(now:number,update:()=>void) {
    if (!this.free && now+1<this.deadline) return false
    const dt=this.last ? Math.min(.12,(now-this.last)*.001) : STEP
    this.last=now
    const interval=1000/this.cap
    this.deadline=Math.max(now+1,this.deadline+interval,now+interval*.45)
    this.debt+=dt
    while (this.debt>=STEP) {
      update()
      this.debt-=STEP
    }
    this.frames++
    this.elapsed+=dt
    if (!this.free && this.elapsed>=2) {
      const rate=this.frames/this.elapsed
      if (rate<this.cap*.87) {
        this.steady=0
        if (this.scale>.7) this.scale=Math.max(.7,this.scale-.15)
        else if (this.tier<2) this.tier++
        else this.cap=30
      } else if (rate>this.cap*.97 && ++this.steady>=8) {
        this.steady=0
        if (this.cap===30) this.cap=60
        else if (this.tier) this.tier--
        else this.scale=Math.min(1,this.scale+.1)
      }
      this.frames=this.elapsed=0
    }
    return true
  }
}
