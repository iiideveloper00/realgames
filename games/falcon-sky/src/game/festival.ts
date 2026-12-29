import { PerspectiveCamera, Vector3 } from 'three'
import { clamp, damp, smooth } from '../core/math'
import type { Mission } from './missions'
import type { Cruise } from './cruise'

// 每站有兩個獨立檢查點。奇數步已經站穩，重開時不重發前一次落腳。
export function festival(festival: 1 | 2): Mission {
  const windy = festival === 2, count = windy ? 15 : 10, bonus = windy ? 9 : 5
  return {
    festival, name: windy ? '雲上的孩子' : '熱氣球節', sub: windy ? '捉迷藏' : '借力蹬飛',
    reward: windy ? '一起看日出' : '飛上雲端', mood:'dawn', season:'spring', easy:.8,
    wind:windy ? 8 : 3, par:windy ? 245 : 160, reach:3800, look:4,
    goals:[
      {id:'touchdown',icon:'balloon',text:'親手落腳',v:'×'+count,ok:s=>s.st.hits===count},
      {id:'spring',icon:'kick',text:'趁回彈蹬出',v:'×'+bonus,ok:s=>s.st.precise>=bonus},
    ],
    steps:Array.from({length:count*2-1},(_,i)=>({
      id:i%2 ? 'kick' : 'grip', text:i%2 ? '蹬飛' : '落腳', cp:true, run:()=>false,
    })),
  }
}

const tmp = new Vector3(), look = new Vector3()
export class Festival {
  readonly windy: boolean
  readonly last: number
  readonly seats: Vector3[]
  private slip = 0
  private lift = 0
  private fraction = 0
  private boost = 0
  private arc = 0
  private turn = 0
  private seconds = 0
  private rise = 0
  index = 0
  kick = false
  duration = 0
  action = 0
  pressure = 0
  sun = 0
  gust = 0
  side = 1
  child = new Vector3()
  heading = new Vector3()
  constructor(readonly c: Cruise) {
    this.windy = c.s.mission.festival === 2
    this.last = c.s.mission.steps.length >> 1
    this.seats = Array.from({length:this.last+1},()=>new Vector3())
  }
  radius(i: number) { return i === this.last ? 16 : 8.1 + (i*7%5)*.66 }
  basket(i: number) { return i !== this.last && i%3 === 1 }
  hideout(i: number) { return this.windy && (i === 0 || i === this.last || i%4 === 2) }
  get final() { return this.index === this.last && !this.kick }
  get contact() { return this.kick ? this.action < .17 : this.action >= .49 }
  get perfect() { return this.kick && !this.c.automatic && this.c.wait < (this.windy ? 1.15 : 1.65) }
  get steer() { return this.side }
  get destination() { return this.index + +this.kick }
  begin() {
    const c = this.c, s = c.s
    this.kick = !!(s.step%2)
    this.index = s.step >> 1
    this.fraction = 0
    c.action = s.cur.id
    c.target.kind = this.kick ? 'kick' : this.final ? (this.windy ? 'family' : 'sun') : 'balloon'
    this.side = (this.destination%4 < 2 ? 1 : -1)
    this.duration = this.kick ? 1.45 : this.final ? 8 : 1.38
    this.seconds = !this.index ? 1.75 : (this.windy ? 10.6 : 10) + this.index%3*.6
    this.slip = this.lift = this.action = this.turn = this.sun = this.gust = 0
    this.pose(0,0,0)
  }
  // 穿過北方河谷，氣球本身持續浮升。落點和光路都用同一個受風座標。
  private floats(t: number) {
    const sweep = this.windy ? smooth(2,7,this.destination - 1 + this.fraction) : 0
    for (let i=0;i<=this.last;i++) {
      const p=this.seats[i], phase=i*2.41, push=(i%4<2 ? 1 : -1)
      const z=770 - 26*i + Math.sin(phase*.53)*38 + push*sweep*(36+13*Math.sin(t*.41+phase))
      p.set(-703 + i*(this.windy ? 130 : 148) + 9*Math.sin(phase+t*.13),
        110 + (this.windy ? 32 : 45)*i + 4*Math.sin(t*.29+phase) + this.rise,
        z + 7*Math.sin(t*.18+phase))
    }
    this.seats[this.index].y -= this.pressure
  }
  point(k: number, p: Vector3) {
    // 提示從當下鳥身出發。前方只留小弧度，避免近鏡把整段航線的側風放大。
    const c=this.c, from=c.s.falcon.pos
    const behind=tmp.subVectors(c.target.p,from).dot(this.heading)<0
    const bend=behind ? this.arc : this.side*Math.min(.11,c.distance*.02)
    return p.lerpVectors(from,c.target.p,k).addScaledVector(c.right,4*k*(1-k)*bend)
  }
  private flightPosition(p: Vector3) {
    const c=this.c, t=this.fraction, arc=Math.sin(t*Math.PI)
    p.lerpVectors(c.from,c.target.p,t).addScaledVector(c.right,arc*this.arc+this.slip)
    p.y += arc*(!this.destination ? .4 : this.basket(this.destination-1) ? -5 : 5) + this.lift
    // 爬升航線的直線末段會切過弧形球冠，先掠過頂面再收爪。
    if (!this.basket(this.destination)) {
      const d=(1-t)*c.from.distanceTo(c.target.p)
      p.y=Math.max(p.y,c.target.p.y+Math.min(.46,d*.18)-.008*d*d)
    }
  }
  pose(dt: number, real: number, a: number) {
    const c=this.c,s=c.s,f=s.falcon,i=this.index, j=this.destination, t=s.t
    const prior=this.action
    if (this.kick && !prior && a) this.boost = this.perfect ? 1 : 0
    this.action=a
    this.rise=75*(1-Math.exp(-s.t0/130))
    const hit=this.kick ? 0 : Math.max(0,a-.49)*this.duration
    this.pressure=this.kick ? .18*(1-smooth(.12,.4,a))+.24*Math.sin(Math.PI*smooth(0,.26,a))
      : .18*smooth(0,.14,hit)+.51*Math.sin(hit*7.2)*Math.exp(-hit*3.7)
    const lean=clamp(s.input.x*this.side)
    if (!a) c.travel=clamp(c.travel+real*(1+.18*lean*this.gust)/(this.kick ? .3 : this.seconds))
    this.floats(t)
    c.target.p.copy(this.seats[j])
    if (!j) c.from.copy(c.target.p).add(tmp.set(-30,1.4,-5))
    else c.from.copy(this.seats[j-1])
    c.forward.subVectors(c.target.p,c.from).normalize()
    c.right.set(-c.forward.z,0,c.forward.x).normalize()
    const length=c.from.distanceTo(c.target.p)
    const launch=smooth(.16,1,a)**(1-.3*this.boost)
    const end=1-5/length
    const land=smooth(0,.49,a)
    this.fraction=this.kick ? launch*14/length : (j ? 14/length : 0)*(1-c.travel)+end*c.travel+(1-end)*land
    this.gust=this.windy && !this.kick && i>1 ? Math.sin(Math.PI*c.travel)**2 : 0
    const gain=(1-smooth(4.5,6,c.lost))*(1-smooth(.72,1,c.travel))
    this.slip=damp(this.slip,s.input.x*gain*5,5,dt)
    this.lift=damp(this.lift,s.input.y*gain*1.65,5,dt)
    if(this.kick || c.travel===1) this.slip=this.lift=0
    this.arc=-this.side*(this.windy ? 12 : 5)
    const prev=tmp.copy(f.pos)
    this.flightPosition(f.pos)
    if(this.kick) f.pos.y+=Math.sin(launch*Math.PI)*(this.basket(i) ? .34+.4*this.boost : 1.45+1.9*this.boost)
    else f.pos.y+=(1-land)*(.75*smooth(.82,1,c.travel))+.36*Math.sin(land*Math.PI)
    if(real) f.dist+=prev.distanceTo(f.pos)
    this.turn=this.kick ? 0 : smooth(.49,1,a)
    this.heading.copy(c.forward)
    if(this.turn && !this.final) this.heading.lerp(tmp.subVectors(this.seats[i+1],c.target.p).normalize(),this.turn).normalize()
    this.sun=this.final ? smooth(.17,.91,a) : 0
    f.perched=this.contact
    f.air.copy(this.heading).multiplyScalar(f.perched ? .01 : this.kick ? 16+(9+11*this.boost)*Math.sin(Math.PI*launch) : c.ready ? 2 : 14)
    f.vel.copy(f.air); f.agl=f.pos.y; f.phase+=dt*19
    f.bank=damp(f.bank,(-.44*s.input.x*gain+.32*this.side*this.gust*(1-.8*lean)*Math.sin(t*3))*(this.kick ? 0 : 1),6,dt)
    f.brake=this.kick ? 0 : smooth(.88,1,c.travel)*(1-land)
    f.flapping=f.perched ? 0 : this.kick || c.ready ? .92 : .35+.19*Math.sin(t*2)
    f.load=1+this.pressure*5+this.gust
    s.topSpeed=Math.max(s.topSpeed,f.speed)
    if(!this.kick && prior<.49 && a>=.49) s.emit('fabric')
    if(this.kick && prior<.17 && a>=.17) s.emit('spring',this.perfect)
    if (this.windy) {
      const rim=this.basket(i)
      this.child.copy(this.seats[i]).add(rim ? tmp.set(.61,0,.16) : tmp.set(.18,-.022,.68))
      if(!this.final && this.hideout(i) && this.kick) {
        const flee=smooth(.12,.92,a)
        this.child.addScaledVector(this.heading,19*flee).addScaledVector(c.right,8*flee*flee).y+=9*flee*flee
      }
      if(this.hideout(i) && prior<.35 && a>=.35) s.emit('call')
    }
  }
  camera(cam: PerspectiveCamera) {
    const c=this.c, p=c.s.falcon.pos, v=this.heading
    const sweep=this.final ? smooth(.52,.95,this.action) : 0
    const back=3.3+1.2*sweep
    const axis=tmp.subVectors(c.target.p,p).normalize()
    if(this.action) axis.lerp(v,smooth(0,.32,this.action)).normalize()
    cam.fov=50+Math.max(0,axis.y-.205)*70+(this.kick ? (4+5*this.boost)*Math.sin(Math.PI*this.action) : 0)
    cam.position.copy(p).addScaledVector(axis,-back)
    // 蹬向較高的下一顆時，視線不可切過腳下的布面。
    cam.position.y+=.83
    if (this.contact || this.kick) cam.position.y=Math.max(p.y+.08,cam.position.y)
    if(sweep) cam.position.lerp(tmp.copy(p).add(look.set(-3.85,1.12,1.65)),sweep)
    look.copy(c.target.p)
    if(!this.kick && this.action) {
      const near=smooth(.03,.45,this.action)
      look.lerp(tmp.copy(p).addScaledVector(v,12),near)
      if(sweep) look.lerp(tmp.copy(p).add(lookDir),sweep)
    }
    cam.up.set(0,1,0); cam.lookAt(look)
    cam.rotateX(.045+.04*sweep)
    cam.rotateY(this.side*.085*(1-c.travel)*(this.kick ? 0 : 1))
    cam.near=.075; cam.updateProjectionMatrix()
  }
}
const lookDir=new Vector3(.2,.28,.35)
