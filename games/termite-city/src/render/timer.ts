import type {Pace} from '../core/pace'

/** Asynchronous GPU timings only. Never infer GPU load from the rAF interval.
 * Leave TIME_ELAPSED free for the external profiler in uncapped runs. */
export class GpuTimer {
  private ext
  private pending:WebGLQuery[]=[]
  private active=false
  private requested=false
  private next=0
  ms:number|null=null
  constructor(private gl:WebGL2RenderingContext) {
    this.ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
  }
  reset() {
    for (const q of this.pending) this.gl.deleteQuery(q)
    this.pending.length=0
    this.ms=null
    this.requested=false
  }
  poll(pace:Pace,now:number) {
    const e=this.ext,g=this.gl
    this.requested=false
    if (!e || pace.free || '__gpuProbe' in globalThis || now<this.next) return
    this.next=now+200
    if (g.getParameter(e.GPU_DISJOINT_EXT)) {
      this.reset()
      return
    }
    while (this.pending.length && g.getQueryParameter(this.pending[0],g.QUERY_RESULT_AVAILABLE)) {
      const q=this.pending.shift()!
      this.ms=Number(g.getQueryParameter(q,g.QUERY_RESULT))/1e6
      g.deleteQuery(q)
    }
    this.requested=true
  }
  begin() {
    if (!this.requested || !this.ext || '__gpuProbe' in globalThis || this.active) return
    this.requested=false
    const e=this.ext,g=this.gl
    if (this.pending.length>=6 || g.getQuery(e.TIME_ELAPSED_EXT,g.CURRENT_QUERY)) return
    const q=g.createQuery()
    if (!q) return
    g.beginQuery(e.TIME_ELAPSED_EXT,q)
    this.pending.push(q)
    this.active=true
  }
  end() {
    if (this.active) this.gl.endQuery(this.ext!.TIME_ELAPSED_EXT)
    this.active=false
  }
}
