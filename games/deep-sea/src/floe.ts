import { clamp, iceSave } from './config'

export const polar = (m:number) => m === 14 || m === 15
export const TAU = 2*Math.PI
export const wrap = (a:number) => Math.atan2(Math.sin(a),Math.cos(a))

// 船首朝北。每段走到標記下才切到仰視，途中可停船、修正橫流。
export class Passage {
  readonly points: number[][]
  readonly pod: boolean
  index = 0
  x = 900
  z = 18
  time = 0
  air = 38
  minimum = 38
  cutting = false
  arc = 0
  opening = 0
  assisted = false
  clean = true
  retry = false
  idle = 0
  errors = 0
  hot = 0
  guided=false
  precise=false
  crossFlow = .38
  private progress = 0
  private grab = false
  private previous = 0
  private credit = .2
  private last = 0
  constructor(readonly m:number, ck='', readonly day=0) {
    this.pod = m !== 14
    this.points = !this.pod ? [[887,-19],[910,-57],[897,-97],[913,-137]]
      : [[900,13],[885,-24],[912,-62],[896,-104],[918,-144],[905,-184]]
    if (day) this.points = this.points.slice(0,3 + day%2)
    this.cutting=this.pod
    const match = iceSave.exec(ck)
    if (match) {
      const [,mission,date,i,x,z,t,air,a,cut,help,miss,low,elapsed] = match.map(Number)
      const p = this.points[i]
      if (mission!==m || date!==day || !p || x<85500 || x>94500 || z>1800 || z<(p[1]+5)*100 || air>3800 || Math.abs(a)>6284) return
      this.index=i; this.x=clamp(x/100,878,922); this.z=z/100; this.time=t/100; this.air=air/100
      this.cutting=!!cut && this.hole && this.distance<3
      this.arc=this.cutting ? a/1000 : 0; this.progress=Math.abs(this.arc)
      this.assisted=!!help; this.clean=!miss; this.minimum=low?0:38
      if (Math.abs(this.arc)>=TAU) this.opening=clamp((elapsed||0)/100,.001,this.final?9.99:4.59)
    }
  }
  get target(){ return this.points[this.index] }
  get hole(){ return this.pod || this.index===this.points.length-1 }
  get final(){ return this.index===this.points.length-1 }
  get dx(){ return this.target[0]-this.x }
  get dz(){ return this.z-this.target[1]-5 }
  get distance(){ return Math.hypot(this.dx,this.dz) }
  get start(){ return this.pod ? this.index*2.39 : 0 }
  get angle(){ return this.start+this.arc }
  get help(){ return !this.opening && (this.idle>=(this.guided?9.9:26) || this.errors>=5 || this.retry) }
  get showing(){ return this.idle>=3 || this.errors>=2 }
  checkpoint(){
    const n=Math.round
    return ['ice',this.m,this.day,this.index,n(this.x*100),n(this.z*100),n(this.time*100),n(this.air*100),
      this.opening ? 6284 : Math.trunc(this.arc*1000),+this.cutting,+this.assisted,+!this.clean,+(this.minimum<9),n(this.opening*100)].join(':')
  }
  stars():[boolean,boolean] {
    return [!this.assisted && this.clean,!this.assisted && (this.pod ? this.minimum>=9 : this.time<=90)]
  }
  cancel(){ this.grab=false }
  private reject(){
    this.grab=false; this.errors++; this.hot=.55; this.clean=false
    return false
  }
  // 只能從熔縫末端接續。使用遊戲時間限速，短暫的事件批次可用少量餘裕。
  touch(a:number, radius:number, down=false) {
    if (!this.cutting || this.opening || (!down && !this.grab)) return false
    if (!Number.isFinite(a+radius) || Math.abs(radius-1)>(this.guided && !this.precise ? .46 : .31)) return this.reject()
    if (down) {
      if (Math.abs(wrap(a-this.angle))>(this.guided && !this.precise ? .56 : .34)) return this.reject()
      this.grab=true; this.previous=a; this.credit=Math.min(.20,this.credit+(this.time-this.last)*(this.guided?4:2.38)); this.last=this.time
      return true
    }
    const d=wrap(a-this.previous)
    this.previous=a
    this.credit=Math.min(.48,this.credit+(this.time-this.last)*(this.guided?4:2.38))
    this.last=this.time
    if (Math.abs(d)>this.credit+.002 || Math.abs(wrap(a-this.angle))>.55) return this.reject()
    this.credit=Math.max(0,this.credit-Math.abs(d))
    // 手指反向抖動須走回原處，不累積來回刷同一小段的里程。
    const step=wrap(a-this.angle)
    if ((Math.abs(this.arc)<.001 || step*this.arc>0) && step*d>0) {
      this.arc+=Math.sign(step)*Math.min(Math.abs(step),Math.abs(d))
      // 來回擦過幾個像素也可能還在卡關，確實推進一小段才清掉連錯次數。
      this.idle=0
      if (Math.abs(this.arc)-this.progress>.42) {this.progress=Math.abs(this.arc);this.errors=0}
      if (Math.abs(radius-1)>.19) this.clean=false
      if (Math.abs(this.arc)>=TAU-(this.guided && !this.precise ? .28 : .075)) {
        this.opening=.001; this.grab=false
      }
    }
    return true
  }
  assist(timed=false){
    // 導航用實際經過時間計時，連錯時冰面自己的時鐘會慢下來。
    if (this.opening || !(this.help || timed && this.guided && this.cutting && !this.precise)) return
    this.assisted=true; this.cancel(); this.retry=false
    if (this.cutting) this.opening=.001
    else { this.x=this.target[0]; this.z=this.target[1]+5; this.arrive() }
  }
  private arrive(){
    if (this.hole) {
      this.x=this.target[0]; this.z=this.target[1]+5
      this.cutting=true
    } else this.index++
    this.idle=this.errors=0
  }
  advance(dt:number, surge:number, side:number){
    if (!dt) return
    this.time+=dt; this.hot=Math.max(0,this.hot-dt)
    if (this.opening) {
      this.opening+=dt
      if (this.final) return this.opening>=10 ? 'done' : undefined
      if (this.opening<4.6) return
      this.index++; this.cutting=this.retry=false; this.opening=this.arc=this.progress=this.idle=this.errors=0; this.air=38
      return 'next'
    }
    this.idle+=dt
    if (this.pod) {
      this.air=Math.max(0,this.air-dt); this.minimum=Math.min(this.minimum,this.air)
      if (!this.air) {
        this.retry=true; this.clean=false; this.cancel()
        this.air=38; this.arc=this.progress=0
        if (!this.cutting) {
          const p=this.points[this.index-1]
          this.x=p?.[0]??900; this.z=(p?.[1]??13)+5
        }
        return 'retry'
      }
    }
    if (!this.cutting) {
      const before=this.distance
      const current=this.pod ? this.crossFlow*Math.sin(this.time*.44+this.index+this.day%7) : 0
      this.x=clamp(this.x+(side*(this.guided?10:4.1)+current*Math.max(0,surge))*dt,878,922)
      this.z=Math.min(18,this.z-Math.min(this.dz,(this.guided?surge:Math.max(0,surge))*dt*(this.guided?10:this.pod?2.45:3.1)))
      if (this.distance<2.6) { this.arrive(); return 'arrive' }
      if (before-this.distance>dt*.28) this.idle=0
    }
  }
}
