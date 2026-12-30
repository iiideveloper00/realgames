// Keep refresh pacing independent of the GPU measurement clock.
export class Pace {
  free=false
  eco=false
  period=1000/60
  get cap(){return this.eco?30:60}
  private last=0; private drawn=0; private next=0; private lo=1e9; private seen=0
  private since=-1; private sampleAt=-1
  private windowAt=-1; private frames=0; private slow=0; private stable=0
  private step=0
  suspend(){
    this.since=this.sampleAt=this.windowAt=-1
    this.frames=this.slow=this.stable=0
  }
  // Count displayed draws after pacing, including phones without GPU timers.
  scale(now:number){
    if(this.free||this.eco){
      this.suspend()
      if(this.free)this.step=0
    }else if(this.windowAt<0||now<this.windowAt){
      this.windowAt=now;this.frames=0
    }else{
      const elapsed=now-this.windowAt
      this.frames++
      if(elapsed>=1000){
        const fps=this.frames*1000/elapsed
        this.slow=fps<55?this.slow+1:0
        this.stable=fps>=58?this.stable+1:0
        if(this.slow>=3||this.stable>=6){
          this.step=Math.min(5,Math.max(0,this.step+(this.slow>=3?1:-1)))
          this.slow=this.stable=0
        }
        this.windowAt=now;this.frames=0
      }
    }
    return (20-this.step)/20
  }
  deferRecovery(){this.stable=0}
  fresh(){this.suspend()}
  gpu(now:number,ms:number){
    if(this.free || !Number.isFinite(ms) || ms<=1000/this.cap){
      this.since=this.sampleAt=-1;return false
    }
    if(this.since<0 || now-this.sampleAt>400 || now<this.sampleAt)this.since=now
    this.sampleAt=now
    if(now-this.since<3000)return false
    this.since=this.sampleAt=-1;return true
  }
  due(t: number) {
    const d = t - this.last; this.last = t; if (d > 0.05 && d < 60) { if (d < this.lo) this.lo = d; if (++this.seen >= 40) { if (this.lo < 18) this.period = this.lo < this.period * 0.9 || this.lo > this.period * 1.1 ? this.lo : this.period + (this.lo - this.period) * 0.2; this.lo = 1e9; this.seen = 0 } }
    if (this.free) { this.drawn = t; return true } const T = 1000 / this.cap, P = this.period, k = T / P, n = Math.round(k); if (k < 1.12) { this.drawn = t; return true }
    if (k < 6 && Math.abs(k - n) < n * 0.045) { if (t - this.drawn < (n - 0.5) * P) return false; this.drawn = t; return true } // 剛好整除：固定每 n 次畫一次（刷新率高到不像螢幕時改看時鐘，零頭才不會越積越多）
    if (t < this.next - P * 0.5) return false; this.next = Math.max(this.next + T, t); this.drawn = t; return true
  }
  /** 間隔的小抖動抹平：動作才會勻 */
  smooth(ms: number) { const P = this.period, n = Math.round(ms / P); return n > 0 && Math.abs(ms - n * P) < P * 0.3 ? n * P : ms }
}
export const pace = new Pace()

// Only completed TIME_ELAPSED queries count, never substitute frame time.
export class GpuTimer {
  private ext: {TIME_ELAPSED_EXT:number; GPU_DISJOINT_EXT:number}|null
  private pending: WebGLQuery|null=null
  private at=-1e3
  private active=false
  ms:number|null=null
  constructor(private gl:WebGL2RenderingContext){
    this.ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
  }
  begin(now:number){
    const gl=this.gl,e=this.ext
    if(!e||pace.free||'__gpuProbe' in globalThis)return
    if(this.pending){
      if(!gl.getQueryParameter(this.pending,gl.QUERY_RESULT_AVAILABLE))return
      if(gl.getParameter(e.GPU_DISJOINT_EXT))pace.suspend()
      else {
        this.ms=Number(gl.getQueryParameter(this.pending,gl.QUERY_RESULT))/1e6
        if(pace.gpu(this.at,this.ms))pace.deferRecovery()
      }
      gl.deleteQuery(this.pending);this.pending=null
    }
    if(now-this.at<250 || gl.getQuery(e.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return
    this.pending=gl.createQuery()
    if(!this.pending)return
    this.at=now;this.active=true
    gl.beginQuery(e.TIME_ELAPSED_EXT,this.pending)
  }
  end(){
    if(this.active){this.gl.endQuery(this.ext!.TIME_ELAPSED_EXT);this.active=false}
  }
  reset(){
    if(this.pending)this.gl.deleteQuery(this.pending)
    this.pending=null;pace.suspend()
  }
}
