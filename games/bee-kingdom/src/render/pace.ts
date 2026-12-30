// 算圖比例以真正送出的格數判斷，與 GPU 計時擴充是否可用無關。
export class Pace {
  free=false
  period=1000/60
  private last=0; private drawn=0; private next=0; private lo=1e9; private seen=0
  private readonly cap=60
  /** 螢幕每次更新都問一次：這一次要不要畫。每一格都趕不上時會量到 33 毫秒，那是我們慢、不是螢幕慢，不能當成螢幕的週期 */
  due(t: number) {
    const d = t - this.last; this.last = t; if (d > 1.5 && d < 60) { if (this.seen === 0 && d < this.period * .9 && d >= 4) this.period = d; if (d < this.lo) this.lo = d; if (++this.seen >= 40) { if (this.lo < 18) this.period = this.lo < this.period * 0.9 || this.lo > this.period * 1.1 ? this.lo : this.period + (this.lo - this.period) * 0.2; this.lo = 1e9; this.seen = 0 } }
    if (this.free) { this.drawn = t; return true } const T = 1000 / this.cap, P = this.period, k = T / P, n = Math.round(k); if (k < 1.12) { this.drawn = t; return true }
    if (n < 5 && Math.abs(k - n) < n * 0.12) { if (t - this.drawn < (n - 0.5) * P) return false; this.drawn = t; return true } // 剛好整除：固定每 n 次畫一次；300 赫茲以上的訊號會成批來，改走下面會補回時間的算法，才不漏拍
    if (t < this.next - P * 0.5) return false; this.next = Math.max(this.next + T, t); this.drawn = t; return true
  }
  /** 間隔的小抖動抹平：動作才會勻 */
  smooth(ms: number) { const P = this.period, n = Math.round(ms / P); return n > 0 && Math.abs(ms - n * P) < P * 0.3 ? n * P : ms }
}
export const pace = new Pace()

// 單一慢格不降檔。連續三個一秒區間低於 55 fps 才降，回到 58 fps 五秒再升。
export class Budget {
  private since=-1
  private last=-1
  private frames=0
  private elapsed=0
  private stable=0
  reset(){this.since=this.last=-1;this.frames=this.elapsed=this.stable=0}
  sample(time:number,ms:number,span=0) {
    if(!(ms>1000/55) || !Number.isFinite(ms)){this.since=this.last=-1;return false}
    if(this.last<0 || time-this.last>span+300 || time<=this.last)this.since=time-span
    this.last=time
    if(time-this.since<3000)return false
    this.reset()
    return true
  }
  frame(now:number,delta:number,scale:number){
    if(!(delta>0) || delta>250){this.reset();return scale}
    this.frames++
    this.elapsed+=delta
    if(this.elapsed<1000)return scale
    const span=this.elapsed,ms=span/this.frames
    this.frames=this.elapsed=0
    this.stable=ms<=1000/58?this.stable+span:0
    if(this.sample(now,ms,span))return Math.max(.75,Math.round(scale*20-1)/20)
    if(this.stable>=5000){this.reset();return Math.min(1,Math.round(scale*20+1)/20)}
    return scale
  }
}

export class GpuTimer {
  private ext
  private pending?:WebGLQuery
  private start=-Infinity
  private running=false
  ms:number|null=null
  constructor(private gl:WebGL2RenderingContext){
    this.ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
  }
  reset(){
    if(this.pending)this.gl.deleteQuery(this.pending)
    this.pending=undefined
    this.ms=null
  }
  begin(now:number){
    const g=this.gl,e=this.ext
    if(!e || '__gpuProbe' in globalThis || g.isContextLost())return
    if(this.pending){
      if(!g.getQueryParameter(this.pending,g.QUERY_RESULT_AVAILABLE))return
      if(g.getParameter(e.GPU_DISJOINT_EXT)){this.reset();return}
      const ms=Number(g.getQueryParameter(this.pending,g.QUERY_RESULT))/1e6
      g.deleteQuery(this.pending);this.pending=undefined
      this.ms=ms
    }
    if(now-this.start<100 || g.getQuery(e.TIME_ELAPSED_EXT,g.CURRENT_QUERY))return
    this.pending=g.createQuery()??undefined
    if(!this.pending)return
    this.start=now
    g.beginQuery(e.TIME_ELAPSED_EXT,this.pending)
    this.running=true
  }
  end(){
    if(this.running)this.gl.endQuery(this.ext!.TIME_ELAPSED_EXT)
    this.running=false
  }
}
