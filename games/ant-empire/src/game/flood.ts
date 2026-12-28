// 每一格都是可通行的土、水或岩層。畫面、工蟻和水路共用同一份剖面。
export const W = 81, H = 37
export type Point = [number, number]
export const cell = (x: number, y: number) => Math.round(y) * W + Math.round(x)
export const xy = (k: number): Point => [k % W, Math.floor(k / W)]
const clamp = (x: number, n: number) => Math.max(0, Math.min(x, n))
const near = [-W, 1, W, -1]
export interface FloodSave {
  idle?: number; wrong?: number
  stage: number; fronts?: number[]; holes: number[]; braced: number[]; elapsed: number; pressure: number
  march: number; flood: number; damage: number; assisted: boolean; cracks: [number, number][]
}
interface Spring { from: Point; to: Point; opens: number; connected: boolean; path: number[]; front: number }
export class Flood {
  readonly open = new Uint8Array(W * H)
  readonly solid = new Uint8Array(W * H)
  readonly room = new Uint8Array(W * H)
  readonly braced = new Set<number>()
  readonly cracks = new Map<number, number>()
  readonly wet = new Uint8Array(W*H)
  private head = -1
  readonly queue = new Int16Array(W * H)
  readonly prev = new Int16Array(W * H)
  readonly springs: Spring[] = []
  readonly rocks: [number, number, number, number][] = []
  readonly stages: number
  stage = 0; elapsed = 0; pressure = .28; march = 0; flood = 0; damage = 0; assisted = false
  start!: Point; home!: Point; route: number[] = []; guide: Point[] = []
  target = -1; dirty = true; version = 0; idle = 0; wrong = 0; demo = 0
  get count() { return this.hard ? 7 : 5 }
  // 地下水逐層上漲，局部水壓仍可靠分流降低。洪峰接續當下水線。
  get tide() {
    const base = this.hard ? 36 - 1.7 * (this.stage + 1 - Math.exp(-this.elapsed/22)) : 36
    return base - (base - 14) * Math.min(1,this.flood/3.8)
  }
  get end() { return 1 + (this.count - 1) * .13 }
  get queen() { return this.hard && this.stage === this.stages - 1 }
  get action() { return this.target >= 0 ? 'k:sluice' : 'k:tunnel' }
  get help() { return this.idle >= 20 || this.wrong >= 5 }
  constructor(readonly hard: boolean, readonly daily: boolean, readonly seed: number, readonly rank: number, save?: FloodSave) {
    this.stages = daily ? 2 : hard ? 5 : 3
    this.build(save?.stage ?? 0)
    if (save) {
      for (const k of save.holes) if (!this.solid[k]) this.open[k] = 1
      for (const k of save.braced) this.braced.add(k)
      for (const [k,t] of save.cracks) this.cracks.set(k,t)
      this.elapsed = save.elapsed; this.pressure = save.pressure; this.march = save.march
      this.flood = save.flood; this.damage = save.damage; this.assisted = save.assisted
      this.solve()
      this.idle = Number.isFinite(save.idle) ? save.idle! : 0
      this.wrong = Number.isFinite(save.wrong) ? save.wrong! : 0
      this.springs.forEach((s,i) => { s.front = clamp(save.fronts?.[i] ?? 0,s.path.length) })
    }
  }
  snapshot(): FloodSave {
    const holes = []
    for (let k = 0; k < this.open.length; k++) if (this.open[k] && !this.room[k]) holes.push(k)
    return { stage:this.stage, idle:this.idle, wrong:this.wrong, fronts:this.springs.map(s=>s.front), holes, braced:[...this.braced], cracks:[...this.cracks], elapsed:this.elapsed,
      pressure:this.pressure, march:this.march, flood:this.flood, damage:this.damage, assisted:this.assisted }
  }
  private disk(x: number,y: number,rx: number,ry: number,fn: (k:number)=>void) {
    for (let b = Math.max(1,Math.ceil(y-ry)); b <= Math.min(H-2,y+ry); b++)
      for (let a = Math.max(1,Math.ceil(x-rx)); a <= Math.min(W-2,x+rx); a++)
        if (((a-x)/rx)**2 + ((b-y)/ry)**2 <= 1) fn(cell(a,b))
  }
  build(stage: number) {
    this.stage = stage; this.elapsed = this.march = this.idle = this.wrong = 0
    this.pressure = this.hard ? .38 + stage * .035 : .26
    this.open.fill(0); this.solid.fill(0); this.room.fill(0); this.braced.clear(); this.cracks.clear()
    this.rocks.length = this.springs.length = 0
    const v = (stage + this.seed) % 5, x = (n:number) => v % 2 ? 80-n : n
    this.start = [x(26 - v), 23 + v%3]; this.home = [x(70), 8 + v%2]
    const room = ([a,b]:Point,r:number,h:number) => this.disk(a,b,r,h,k => this.room[k] = this.open[k] = 1)
    room(this.start,6,4); room(this.home,7,4)
    const spring = (a:number,b:number,c:number,d:number,opens:number) => {
      const from:Point = [x(a),b], to:Point = [x(c),d]
      this.springs.push({ from, to, opens, connected:false, path:[], front:0 })
      room(from,3,2); room(to,3,2)
    }
    spring(12+v,14+v,7,32,0)
    if (this.hard || stage > 0 || this.daily) spring(48+v,23,61+v,32,.26)
    if (this.hard) spring(70,20,74,31,.83)
    if (v || this.hard) this.rocks.push([x(43+v),16+v%2,5+v%3,4])
    if (this.hard && stage > 0) this.rocks.push([x(57),8,4,3])
    for (const [a,b,r,h] of this.rocks) this.disk(a,b,r,h,k => this.solid[k] = 1)
    this.target = -2; this.route = []; this.version++; this.solve()
  }
  // 廣度優先搜尋。排水沿重力方向流，不能把水送過高於水頭的稜線。
  private path(from: Point, to: Point, head = 0) {
    const start = cell(...from), end = cell(...to), {prev,queue,open} = this
    prev.fill(-1); prev[start] = start; queue[0] = start
    let n = 1, deepest = start
    for (let i = 0; i < n; i++) {
      const k = queue[i]
      if (k === end) { deepest = end; break }
      if (head && Math.floor(k/W) > Math.floor(deepest/W)) deepest = k
      for (const d of near) {
        const j = k + d
        if (open[j] && prev[j] < 0 && j >= W * head) { prev[j] = k; queue[n++] = j }
      }
    }
    if (deepest === start) return []
    const out = [deepest]
    for (let j = deepest; j !== start;) out.push(j = prev[j])
    return out.reverse()
  }
  private solve() {
    this.dirty = false; this.head = -1
    let target = -1
    for (let i = 0; i < this.springs.length; i++) {
      const s = this.springs[i]
      if (this.march < s.opens) continue
      s.path = this.path(s.from,s.to,s.from[1]-2)
      s.connected = s.path.at(-1) === cell(...s.to)
      s.front = Math.min(s.front,s.path.length)
      if (!s.connected && target < 0) target = i
    }
    this.route = this.path(this.start,this.home)
    if (target < 0 && this.route.length) target = -2
    if (target !== this.target) {
      this.target = target; this.idle = this.wrong = 0; this.demo = 2.5
      const s = this.springs[target]
      const way:Point[] = this.rocks.length ? [[this.rocks[0][0], 9]] : []
      if (this.rocks.length > 1) way.push([this.rocks[1][0], 15])
      this.guide = s ? [s.from,s.to] : target === -1 ? [this.start,...way,this.home] : []
    }
  }
  // 以目前水位為界，從泉眼與低處積水往連通的穴道漫入。岩壁後面保持乾燥。
  water() {
    const head = Math.round(this.flood ? this.tide : Math.min(this.tide,32 - this.pressure*16))
    if (head === this.head) return false
    this.head = head; this.wet.fill(0)
    let n = 0
    const add = (k:number) => { if (this.open[k] && !this.wet[k]) { this.wet[k]=1; this.queue[n++]=k } }
    for (const s of this.springs) if (this.march >= s.opens) add(cell(...s.from))
    const [x,y] = this.start
    if (head <= y+4) add(cell(x,y+4))
    for (let i=0;i<n;i++) for (const d of near) if (this.queue[i]+d >= head*W) add(this.queue[i]+d)
    return true
  }
  // 點一下不挖。連續取樣讓快速拖曳也沒有斷點。太薄的頂板先裂、滲水再塌落，重挖會架起支撐。
  cut(a: Point, b: Point) {
    const n = Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]))
    let dug = 0
    for (let i = 0; i <= n && n; i++) {
      const x = a[0]+(b[0]-a[0])*i/n, y = a[1]+(b[1]-a[1])*i/n
      this.disk(x,y,2,2,k => {
        if (this.solid[k] || this.open[k]) return
        this.open[k] = 1; dug++
        if (this.braced.has(k)) return
        const top = Math.floor(k/W)
        if (top <= 2 || (this.open[k-2*W] && !this.open[k-W] && !this.room[k-2*W] && top >= 5)) {
          const roof = k - W
          if (top <= 2 || this.open[roof-W] && this.open[roof-2*W] && this.open[roof-3*W])
            this.cracks.set(k, 1.9)
        }
      })
    }
    if (dug) { this.dirty = true; this.version++ }
    return dug
  }
  stroke(points: Point[], auto = false, before = this.target, dug = 0, interrupted = false) {
    for (let i=1;i<points.length;i++) dug += this.cut(points[i-1],points[i])
    if (this.dirty) this.solve()
    if (before === -2) return ''
    if (!dug || before === this.target || !(before >= 0 ? this.springs[before]?.connected : this.route.length)) {
      if (!interrupted && ++this.wrong >= 2) this.demo = 3
      return ''
    }
    if (auto) { this.assisted = true; return '' }
    return before >= 0 ? 'k:sluice' : 'k:tunnel'
  }
  tick(dt:number, sound:(id:'thump'|'splash'|'hatch'|'thunder')=>void) {
    this.elapsed += dt; this.idle += dt; this.demo -= dt
    if (this.flood) { this.flood += dt; return this.flood >= 8 }
    for (const [k,t] of this.cracks) {
      if (t > dt*(1+this.pressure)) { this.cracks.set(k,t-dt*(1+this.pressure)); continue }
      this.cracks.delete(k)
      if (!this.open[k]) continue
      const [x,y] = xy(k)
      this.disk(x,y+1,2.5,2.8,j => {
        if (!this.room[j]) { this.open[j] = 0; this.braced.add(j); this.cracks.delete(j) }
      })
      this.damage++; this.pressure += .1; this.version++; this.dirty = true; sound('thump')
    }
    if (this.dirty) this.solve()
    let blocked = 0, flow = 0
    for (const s of this.springs) if (this.march >= s.opens) {
      if (s.front < s.path.length) {
        s.front = Math.min(s.path.length,s.front + dt * (12+24*this.pressure))
        if (s.connected && s.front >= s.path.length) sound('splash')
      }
      if (s.connected && s.front >= s.path.length) flow += Math.min(1,30/s.path.length)
      else blocked++
    }
    const rain = this.hard ? .032 + this.stage*.005 : .017
    this.pressure = clamp(this.pressure + dt * (blocked ? rain * (1-this.rank*.06) + .025*Math.min(2,this.cracks.size) : (.025*Math.min(2,this.cracks.size) - .13*flow)), 1)
    if (this.pressure >= 1) { this.damage++; this.pressure = .68; this.march = Math.max(this.springs.reduce((a,s) => s.opens <= this.march ? s.opens : a,0),this.march-.12); sound('thunder') }
    if (this.route.length && !blocked && this.pressure < .64) {
      const last = this.march
      this.march += dt * (this.hard ? 4.45 : 4.9) / Math.max(46,this.route.length)
      for (const s of this.springs) if (last < s.opens && this.march >= s.opens) {
        this.pressure = Math.max(this.pressure,.52); this.solve(); sound('thunder')
      }
      if (last < 1 && this.march >= 1) sound('hatch')
    }
    if (this.march >= this.end) {
      if (this.stage+1 < this.stages) { this.build(this.stage+1); sound('hatch') }
      else { this.flood = .001; sound('thunder') }
    }
    return false
  }
}
