import { Quaternion, type Vector3 } from '@babylonjs/core/Maths/math.vector'
import { clamp, damp, hdist, smooth, V } from '../core/math'
import { save, store, type WashSave } from '../core/save'
import type { Game } from './game'
import type { Mission } from './missions'
import type { WashView } from '../ships/wash'

export const anchorage = [395, -360] as const
const names = [['輪機長','水手','船醫'], ['嚮導','巡山員','山屋管理員']]
export class Wash {
  readonly snow: boolean
  readonly sites: Vector3[]
  readonly dock = V(anchorage[0], 0, anchorage[1]+53)
  readonly target = V()
  readonly raft = V()
  private drift = V()
  private view!: WashView
  floatRafts(dt:number){this.view.draw(this,dt)}
  private best = Infinity
  private stall = 0
  private assist = false
  private used = false
  private lowered = false
  private steer = 0
  private saveIn = 6
  private pulse = 0
  private errors = 0
  private wrong = 0
  private landing = 0
  private departure = 0
  n = 0
  phase = 0
  cleared = 0
  bearing = 0
  roll = 0
  blowing = false
  finale = 0
  deliveryTime?: number
  get floor() { return this.snow ? 16 : 0 }
  get boarding() { return this.snow && this.phase === 2 }
  get stars() { return this.used ? 1 : this.errors === 0 && this.deliveryTime! <= (this.snow ? 210 : 125) ? 3 : 2 }
  get remaining() { return Math.max(0, Math.ceil(210-this.g.elapsed)) }
  constructor(private g: Game, readonly id: 'm16'|'m17') {
    this.snow = id === 'm17'
    this.sites = this.snow ? [[47,139],[-4,266],[53,406]].map(([x,z])=>g.valley!.at(x,this.floor,z))
      : [[0,0],[13,10],[-6,17]].map(([x,z])=>V(anchorage[0]+x,0,anchorage[1]+z))
  }
  start(r?: WashSave) {
    const g = this.g, a = this.sites[0]
    g.place(r ? V(r.x,r.y,r.z) : V(a.x+(this.snow ? -10 : 0),this.floor+17,a.z-(this.snow ? 19 : g.pilot ? 21 : 8)),0)
    this.n = r?.n ?? 0
    for (let i=0;i<this.n;i++) g.take(names[+this.snow][i])
    this.phase = r?.phase ?? 0; this.cleared = r?.cleared ?? 0
    this.used = !!r?.used; this.errors = r?.errors ?? 0
    this.lowered = !!r?.lowered; this.steer = r?.steer ?? 0
    this.assist = !!r?.assist
    this.departure = r?.departure ?? 0
    this.raft.copyFrom(r ? V(r.rx,0,r.rz) : a)
    this.view = g.buildWash(this)
    if (this.n === 3) this.end()
    else { this.route(); this.stall = r?.stall ?? 0; if (r) this.best=this.metric() }
  }
  checkpoint() {
    const g = this.g, p = g.fl.pos
    if (g.mode === 'result' || g.mission?.id !== this.id) return
    ;(save.wash ??= {})[this.id] = { n:this.n, phase:this.phase, cleared:this.cleared,
      x:p.x,y:p.y,z:p.z,rx:this.raft.x,rz:this.raft.z,t:this.deliveryTime ?? g.elapsed,
      used:this.used, errors:this.errors, lowered:this.lowered, steer:this.steer,
      assist:this.assist,stall:this.stall,departure:this.departure }
    save.washLast = this.id
    store()
  }
  dispose() { this.view?.dispose() }
  private aim() {
    const q = this.target
    if (this.snow) {
      q.copyFrom(this.sites[this.n])
      if (!this.phase) { q.x += this.n === 1 ? 10 : -10; q.z -= 11 }
      else q.z -= this.boarding ? 13 : 6
    } else {
      const a = this.raft, d = hdist(a,this.dock) || 1
      q.set(a.x+7*(a.x-this.dock.x)/d,0,a.z+7*(a.z-this.dock.z)/d)
    }
  }
  private route() {
    this.best = Infinity; this.aim()
    this.g.goal(this.boarding ? '接人' : this.snow ? '掃雪' : '推筏',()=>this.target)
  }
  private end() {
    this.deliveryTime = this.g.elapsed
    this.finale = .001; this.g.goal('',null); this.g.fl.vel.setAll(0)
    this.g.snd.good(); this.g.op = ''; this.blowing = false
  }
  private advance() {
    const g = this.g
    g.snd.clip(); g.buzz(32); g.hud.pop(this.assist ? '✓' : '★')
    if (this.assist) this.lowered=false
    this.assist = this.blowing = false
    this.stall = this.cleared = this.steer = this.landing = 0
    if (this.snow && this.phase < 2) this.phase++
    else {
      const name = names[+this.snow][this.n]
      if (this.snow) this.view.board(this.n,name)
      else g.take(name)
      this.n++; this.phase = 0; this.drift.setAll(0)
      if (this.n < 3) {
        this.raft.copyFrom(this.sites[this.n])
        if (this.snow) { this.departure = 1; this.lowered = false }
      } else this.end()
    }
    if (!this.finale) this.route()
    this.checkpoint()
  }
  private metric() {
    const p=this.g.fl.pos, d=hdist(this.target,p), y=p.y-this.floor
    return this.snow ? d + Math.abs(y-(this.boarding ? 2 : 10)) - this.cleared*30 :
      hdist(this.raft,this.dock)+Math.max(0,d-3)+Math.max(0,y-11)
  }
  begin(mine:boolean) {
    this.assist=!mine
    if(!mine)this.used=true
    this.g.snd.clip()
    this.checkpoint()
  }
  private guided(dt:number) {
    const p=this.g.pilot!
    this.blowing=false
    if(!p.work)return
    if(this.boarding){
      if(this.g.fl.pos.y-this.floor<2.4)this.landing+=dt
      this.view.approach(this.n,this.g.fl.pos,this.landing)
      if(this.landing>=4.3){
        if(!this.assist)this.g.hud.les.got('man')
        this.advance()
      }
      return
    }
    this.blowing=true
    if(this.snow)this.cleared=clamp(this.cleared+dt/3.6)
    else {
      const b=this.raft,d=hdist(b,this.dock)||1
      const speed=damp(this.drift.z,6.5,3,dt)
      this.drift.z=speed
      b.x+=dt*speed*(this.dock.x-b.x)/d
      b.z+=dt*speed*(this.dock.z-b.z)/d
      this.aim()
      this.cleared=clamp(1-hdist(b,this.dock)/hdist(this.sites[this.n],this.dock))
    }
    if((this.pulse-=dt)<=0){
      this.pulse=.14; this.g.fx.splash(this.snow ? this.target : this.raft,5,4,.55,3,4)
    }
    if(this.snow ? this.cleared>=1 : hdist(this.raft,this.dock)<4.5){
      if(!this.assist)this.g.hud.les.got(this.snow?'snow':'wash')
      this.advance()
    }
  }
  private fly(dt:number) {
    const g=this.g, p=g.fl.pos, v=g.fl.vel, h=g.hand, q=this.target
    this.aim()
    const dx=q.x-p.x, dz=q.z-p.z, d=Math.hypot(dx,dz), y=p.y-this.floor
    const metric = this.metric()
    if (metric < this.best-.65) { this.best=metric; this.stall=0 }
    else this.stall+=dt
    this.bearing=Math.atan2(dx,dz)
    // 教練只接手這個步驟。停在原地不會完成整關，每次都要重新給輸入。
    const moving=Math.max(Math.abs(h.right),Math.abs(h.fwd),Math.abs(h.up))>.25
    if (this.stall>48 && moving) this.assist=this.used=true
    g.aid=this.assist; g.coachLv=this.stall>20 ? 2 : 1
    const lift = this.departure || (!this.lowered && !this.assist && y<10 && !this.boarding) || y<7 && (!this.boarding || d>3)
    const high = !this.boarding && !this.lowered && !this.assist || y>11.3 || (this.boarding && d<2.2 && y>2.35)
    g.op = lift ? 'lup' : d>2.1 ? 'rdir' : high ? 'ldown' : 'release'
    const bad = g.op==='rdir' ? h.right*dx+h.fwd*dz<-.25*d : g.op==='lup' ? h.up<-.25 : g.op==='ldown' ? h.up>.25 : false
    this.wrong = bad ? this.wrong+dt : 0
    if (this.wrong>1) { g.hud.les.again(); this.wrong=0 }
    if (this.departure && y>14) this.departure=0
    const u=this.assist ? (lift ? 1 : high && d<2.2 ? -1 : 0) : h.up
    const sx=this.assist ? clamp(dx,-1,1) : h.right, sz=this.assist ? clamp(dz,-1,1) : h.fwd
    const speed=(this.snow ? 2.65+2.35*smooth(4,18,d) : 2.15+4.7*smooth(5,16,d))/Math.max(1,Math.hypot(sx,sz))
    const gust=this.snow && !this.assist && y>5 ? (.32+.14*this.n)*Math.sin(g.elapsed*.82) : 0
    v.x=damp(v.x,sx*speed+gust,4,dt); v.z=damp(v.z,sz*speed,4,dt)
    v.y=damp(v.y,u*(y<12 ? 2.4 : 3.6),5,dt)
    const a=this.sites[0]
    p.x=clamp(p.x+v.x*dt,a.x-(this.snow ? 68 : 17),a.x+26)
    p.z=clamp(p.z+v.z*dt,a.z-(this.snow ? 34 : 23),a.z+(this.snow ? 269 : 56))
    p.y=clamp(p.y+v.y*dt,this.floor+(this.departure || this.boarding && d<2.6 ? 1.96 : this.snow ? 6.5 : 4),this.floor+23)
    if (!this.assist && u<-.3 && y<=12) this.lowered=true
    if (this.roll>0) { this.roll=Math.max(y<7 && !this.assist ? 1 : 0,this.roll-dt); this.blowing=false; return }
    if (this.boarding) {
      const down=d<2.2 && y<2.35 && Math.hypot(v.x,v.z)<.8
      this.landing=down ? this.landing+dt : 0
      this.view.approach(this.n,p,this.landing)
      if (this.landing>4.3) this.advance()
      return
    }
    if (!this.snow && y<6.4 && hdist(p,this.raft)<13.5) {
      this.roll=2.5; this.errors++; this.steer=0
      this.blowing=false; this.drift.setAll(0); g.shakeBy(.85); g.buzz(80); g.snd.splash(1.3)
      g.fx.splash(this.raft,34,7); g.hud.les.again()
      this.checkpoint(); return
    }
    const active=y>=7 && y<=12 && !this.departure && (this.lowered || this.assist)
    const prev=this.blowing
    let good=false
    if (this.snow) {
      this.blowing=active && d<4.5
      if (this.blowing) {
        this.cleared=clamp(this.cleared+dt*(1-.5*smooth(1.4,4.5,d))/(this.phase ? 10 : 8))
        good=d<3 && (h.right*dx+h.fwd*dz>.18*d || Math.abs(u)>.25 || this.lowered && d<2.1 && !moving)
      } else if (this.cleared && this.n && !this.landing) this.cleared=Math.max(0,this.cleared-dt*.013*this.n)
    } else {
      const b=this.raft, r=hdist(p,b), vx=b.x-p.x, vz=b.z-p.z, before=hdist(b,this.dock)
      const force=active ? smooth(2,5,r)*smooth(13,8,r)*(2.65-.17*(y-8)) : 0
      this.blowing=force>.12
      // 徑向推力，水阻消耗動量。順著筏尾跟進才有持續的推力。
      this.drift.x=damp(this.drift.x,force*vx/(r||1),1.8,dt)
      this.drift.z=damp(this.drift.z,force*vz/(r||1),1.8,dt)
      b.x=clamp(b.x+dt*this.drift.x,a.x-10,a.x+18)
      b.z=clamp(b.z+dt*this.drift.z,a.z-13,a.z+53)
      good=this.blowing && before>hdist(b,this.dock) && h.right*vx+h.fwd*vz>.32*r
      this.cleared=clamp(1-hdist(b,this.dock)/hdist(this.sites[this.n],this.dock))
    }
    if (this.blowing && !prev) { g.snd.splash(.48); g.buzz(15); g.shakeBy(.18) }
    if (this.blowing && (this.pulse-=dt)<=0) {
      this.pulse=.14; g.fx.splash(this.snow ? q : this.raft,5,4,.55,3,4)
    }
    if (!this.assist && good) this.steer+=dt
    if (this.steer>=(this.snow ? .22 : .45) && !this.assist && !save.tips.op_wash) {
      g.hud.les.got('wash'); g.snd.clip(); g.buzz(24)
    }
    if (this.snow ? this.cleared>=1 : hdist(this.raft,this.dock)<4.5) {
      if (this.assist || save.tips.op_wash) this.advance()
      else { g.op='rdir'; this.bearing=Math.atan2(dx,dz) }
    }
  }
  step(dt:number) {
    const g=this.g, f=g.fl
    if(!g.pilot)g.aid=false
    if (this.finale) {
      this.finale+=dt
      if (this.snow) f.pos.y=this.floor+1.96
    } else if(g.pilot)this.guided(dt)
    else this.fly(dt)
    g.landed=this.snow && f.pos.y-this.floor<2.35 && Math.hypot(f.vel.x,f.vel.z)<.8
    if(!g.pilot)Quaternion.RotationYawPitchRollToRef(0,f.vel.z*.028,-f.vel.x*.032,f.q)
    f.axes(); g.heli.root.position.copyFrom(f.pos); g.heli.root.rotationQuaternion!.copyFrom(f.q)
    g.heli.root.computeWorldMatrix(true)
    this.view.draw(this,dt)
    if (!this.finale && (this.saveIn-=dt)<=0) { this.saveIn=6; this.checkpoint() }
  }
  camera(P:Vector3,T:Vector3) {
    const p=this.g.fl.pos, t=this.finale
    if(t && !this.snow && this.g.mode==='result'){
      P.set(this.dock.x-6,3.8,this.dock.z-6.6)
      T.set(this.dock.x+2.4,1.15,this.dock.z+2)
    }else if (t && this.snow) {
      const k=smooth(1.8,10,t),s=this.sites[2]
      P.set(s.x+10+5*k,this.floor+3.6+2.8*k,s.z-20-6*k)
      T.set(s.x+2.5,this.floor+1.7+1.1*k,s.z-12+2*k)
    } else if (t) {
      P.set(this.dock.x-34+2.4*t,12+t,this.dock.z-28)
      T.set(this.dock.x,5,this.dock.z)
    } else {
      const k=smooth(24,2,hdist(p,this.target))
      P.set(p.x+11,p.y+15+6*k,p.z-27)
      T.set(p.x,p.y*.48+this.floor*.52-1,p.z+4)
    }
  }
  preview(phase:'work'|'pickup'|'finale') {
    this.n=this.g.aboard=phase==='finale' ? 3 : 0
    this.phase=phase==='pickup' ? 2 : 0
    this.cleared=phase==='work' ? .55 : 0
    this.lowered=true
    if (this.n===3) { this.g.fl.pos.copyFrom(this.snow ? this.sites[2] : this.dock); this.g.fl.pos.z-=13; this.end() }
    else { this.route(); this.g.fl.pos.copyFrom(this.target) }
    this.g.fl.pos.y=this.floor+(this.snow && this.finale ? 1.96 : phase==='pickup' ? 5 : 10)
    this.g.fl.vel.setAll(0)
  }
}
export function rotorWind(id:'m16'|'m17'): Mission {
  const snow=id==='m17'
  return { id, no:id.slice(1), name:snow ? '旋翼的風・雪崩山屋' : '旋翼的風・火海推筏',
    place:snow ? '青嵐雪谷' : '東南錨地', weather:'gold', mod:snow ? {fog:9,hs:.25} : {hs:.55,wind:.55},
    zones:snow ? ['valley'] : [], need:3,total:3,reward:snow ? 2100 : 1500,par:snow ? 210 : 125,fuel:900,
    *run(g) {
      const w=g.wash=new Wash(g,id)
      w.start(save.wash?.[id])
      yield ()=>w.finale>=(snow ? 11 : 7)
    } }
}
