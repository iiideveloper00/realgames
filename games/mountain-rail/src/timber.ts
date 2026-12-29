import * as THREE from 'three'
import { LogCar, logMesh, rings } from './cars.ts'
import { Kit } from './kit.ts'
import { DA } from './route.ts'
import { frame } from './track.ts'
import { ICON, type UI } from './ui.ts'
import { clamp, lerp, rng, ss, VW, VH } from './util.ts'
import type { Sound } from './audio.ts'
import type { Sim } from './physics.ts'
import type { World } from './world.ts'

export type TimberSave = { offsets:number[], misses:number, assists:number, damage:number,
  lean?:number, speed?:number, grip?:number, sand?:number, heat?:number }
const vec = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z)
const slot = [-.34,.34,0], height = [1.385,1.385,1.91]

/** 偏心、彎道橫向加速度和車鉤衝擊一起驅動綁索的阻尼振盪。 */
export class Cargo {
  offsets:number[] = []
  assists = 0; misses = 0; damage = 0
  lean = 0; speed = 0; risk = 0; grip = 0; sandTime = 0
  limit = 0; warning = false
  constructor(readonly long:boolean, saved?:TimberSave) {
    if(saved) {
      this.offsets=[...saved.offsets]; this.assists=saved.assists; this.misses=saved.misses
      this.damage=saved.damage; this.lean=saved.lean??0; this.speed=saved.speed??0; this.grip=saved.grip??0
    }
  }
  get loaded() { return this.offsets.length === 3 }
  get balance() {
    const q = this.offsets
    return ((q[0] ?? 0) + (q[1] ?? 0) + (q[2] ?? 0)*1.3)/3.3
  }
  get precision() {
    return Math.round(clamp(100-this.misses*6-this.assists*28-
      this.offsets.reduce((a,b)=>a+Math.abs(b)*12,0)-Math.abs(this.balance)*20,0,100))
  }
  save(s:Sim):TimberSave {
    return {offsets:[...this.offsets],misses:this.misses,assists:this.assists,damage:this.damage,
      lean:this.lean,speed:this.speed,grip:this.grip,sand:s.sandLeft,heat:s.brakeHeat}
  }
  update(s:Sim,dt:number) {
    const v=Math.abs(s.v), mid=(s.q[1]+s.q[s.n-1])*.5*s.facing, p=s.path
    const k=p.at(p.k,mid)*s.facing, sand=s.sand && s.sandLeft>0
    this.grip=clamp(this.grip+dt*(sand?1.6:-.36))
    const load=(this.long?1.21:1)*(1+.22*s.wet)*(1-.29*this.grip)
    const force=k*v*v*load/1.75, bias=this.balance*.34
    const target=force-bias+Math.sign(force)*Math.min(.16,s.impact*.14)
    this.speed+=((target-this.lean)*17-this.speed*(4.3+2*this.grip))*dt
    this.lean+=this.speed*dt
    this.risk=Math.abs(this.lean)+Math.abs(this.speed)*.09
    this.damage=Math.min(100,this.damage+Math.max(0,this.risk-1)*dt*17)
    this.sandTime=sand && Math.abs(force)>.27 && this.risk<1 ? this.sandTime+dt : 0
    let curve=Math.abs(k)
    for(let i=0;i<=24+v*v*.9;i+=8) curve=Math.max(curve,Math.abs(p.at(p.k,s.s+i)))
    this.limit=Math.min(this.long?12.5:13,Math.sqrt((1.52-Math.abs(bias))/Math.max(.001,curve*load)))
    this.warning=v>this.limit+.2
  }
}

export class Timber {
  load:Cargo
  private rig=new THREE.Group()
  private rack=new THREE.Group()
  private boom=new THREE.Group()
  private mill=new THREE.Group()
  private bundle=new THREE.Group()
  private logs:THREE.Mesh[]=[]
  private ropes:THREE.Group[]=[]
  private restore?:()=>void
  private restoreMill?:()=>void
  private pose={p:vec(),t:vec(),fov:42}
  private projected=vec()
  private pin=vec()
  private forward=vec()
  private up=vec(0,1,0)
  private hook=document.createElement('button')
  private target=document.createElement('div')
  private meter=document.createElement('div')
  private needle=document.createElement('i')
  private finger=-1; private x=0; private y=0
  private settle=0
  private alarm=0; private gust=0
  private lastW=0; private lastH=0; private lastN=-1
  private end:number
  private half:number
  private cars:LogCar[]
  private danger=false; private grip=false
  private excursion=false
  private arrived=false
  get loading() { return !this.load.loaded || this.settle>0 }
  constructor(private w:World, private u:UI, private au:Sound, long:boolean, end:number,
    saved:TimberSave|undefined, private active:()=>boolean, private placed:(manual:boolean)=>void, millDetail=false) {
    this.load=new Cargo(long,saved)
    this.end=end
    this.half=long?6.66:3.13
    this.cars=w.train.cars.filter((c):c is LogCar=>c instanceof LogCar)
    for(const c of this.cars) c.set(0)
    this.rig.add(this.bundle); w.sc.add(this.rig)
    for(let i=0;i<3;i++) {
      const log=logMesh(.305,this.half*2-.09*i,9+i*7,millDetail)
      log.rotation.z=i*2.17
      this.bundle.add(log); this.logs.push(log)
    }
    this.align()
    if (!this.load.loaded) this.yard(millDetail)
    this.destination()
    this.controls()
    this.paint()
    if(this.load.loaded) this.depart()
  }
  private align() {
    const first=this.w.train.cars[1], last=this.w.train.cars.at(-1)!
    const p=this.rig.position.setFromMatrixPosition(first.m)
    this.rig.quaternion.setFromRotationMatrix(first.m)
    if(first!==last) {
      const back=this.forward.setFromMatrixPosition(last.m)
      if(p.distanceToSquared(back)>1) {
        this.rig.quaternion.setFromRotationMatrix(this.rig.matrix.lookAt(back,p,this.up))
        p.lerp(back,.5)
      }
    }
    this.rig.updateMatrix()
  }
  private yard(detail:boolean) {
    const w=this.w, k=new Kit(), bus=new Kit(), line=new Kit()
    this.rack.applyMatrix4(this.rig.matrix)
    const bank=this.rig.matrix.clone().multiply(new THREE.Matrix4().makeTranslation(-7,0,-4))
    this.restore=w.veg.clearBank(bank)
    // 一對鉚接懸臂，同步移動的滑車與雙索吊帶。
    for(const z of [-1,1].map(e=>e*this.half*.58)) {
      k.tint(.53,.38,.24)
      for(const x of [-4.9,-4.1]) {
        k.box('timber',x,1.1,z,.34,8.1,.4,.025)
        k.tint(.24); for(const y of [.1,1,3.9,4.75]) k.box('iron',x,y,z,.39,.13,.45,.01)
        k.tint(.62,.47,.3)
      }
      k.beam('timber',vec(-4.45,2.6,z),vec(-2.74,4.77,z),.27,.22)
      for(const y of [4.8,5.36]) k.box('iron',-1.76,y,z,6.9,.15,.22,.02)
      for(let i=0;i<10;i++){
        k.tint(.88,.46,.11)
        k.beam('paint',vec(-5.1+i*.66,4.8+(i%2)*.56,z),vec(-4.44+i*.66,5.36-(i%2)*.56,z),.11,.12)
      }
      k.tint(.22); k.cylZ('iron',-4.47,1.6,z,.4,.65,16)
      for(let i=-3;i<=3;i++) k.cylZ('iron',-4.47,1.6,z+i*.075,.43,.032,14)
    }
    k.tint(.56,.39,.25)
    for(let i=0;i<6;i++) k.box('wood',-3.1+i*.29,.22,0,.28,.15,this.half*2+.5,.008)
    for(const z of [-1,1]) k.box('timber',-2.42,-.27,z*this.half*.68,2.36,.92,.4,.02)
    for(let i=0;i<4;i++) {
      k.tint(.64+i*.06,.45,.31)
      k.cylZ('bark',-3.18+i*.52,.56,i*.12,.258,this.half*2-.25*i,14,.24)
      if(detail) rings(k,-3.18+i*.52,.56,this.half-.005*i+.004,.219,i+37)
      else k.cylZ('wood',-3.18+i*.52,.56,this.half-.005*i,.233,.025,15)
    }
    // 木片落在承木台前緣，雨天同樣吃場內光照與濕度。
    const chip=rng(91)
    for(let i=0;detail && i<74;i++){
      const x=-3.22+chip()*1.68, z=this.half+.04+chip()*.18
      k.tint(1.1+chip(),.77+chip()*.54,.35)
      k.box('wood',x,.303+chip()*.018,z,.028+chip()*.06,.015,.034+chip()*.13,0,1,[chip()*.4,chip()*6,0])
    }
    this.rack.add(k.build(w.tr.M)); w.sc.add(this.rack)
    bus.tint(.9,.48,.08); bus.box('paint',0,0,0,.44,.36,.4,.04)
    bus.tint(.28); for(const dz of [-.22,.22]) bus.cylZ('iron',0,0,dz,.17,.06,14)
    line.tint(.32); for(const x of [-.1,.1]) line.cylY('iron',x,-.5,0,.024,1,6)
    const belt=new Kit()
    belt.tint(.58,.32,.12)
    belt.pipe('timber',[[-.1,.64,0],[-.33,.1,0],[-.28,-.21,0],[0,-.34,0],[.28,-.21,0],[.33,.1,0],[.1,.64,0]],.038,7)
    belt.tint(.98,.58,.12); belt.cylZ('paint',0,.62,0,.115,.15,12)
    for(const sign of [-1,1]) {
      const z=sign*this.half*.58, h=bus.build(w.tr.M), r=line.build(w.tr.M)
      h.position.set(0,4.73,z); r.position.set(0,4.73,z)
      this.ropes.push(r); this.boom.add(h,r)
      const b=belt.build(w.tr.M); b.position.z=z; this.boom.add(b)
    }
    this.rig.add(this.boom)
    this.pose.p.set(-1.18,5.48,this.half+7.4).applyMatrix4(this.rig.matrix)
    this.pose.t.set(-1.18,1.95,this.half-2.1).applyMatrix4(this.rig.matrix)
    w.override=this.pose; w.fov=this.pose.fov; w.cut()
  }
  private destination() {
    const w=this.w, k=new Kit()
    // 場邊鋸棚、出料滾輪、三角屋架和高低錯落的材堆。
    const foundation=frame(DA,this.end-9,this.load.long?-5.6:8.8)
    this.mill.applyMatrix4(foundation)
    this.restoreMill=w.veg.clearBank(foundation.multiply(new THREE.Matrix4().makeTranslation(-3.6,0,-4)))
    for(const z of [-6,0,6]) {
      k.tint(.67,.49,.32)
      for(const e of [-1,1]) {
        k.box('timber',2.45*e,2.16,z,.26,4.34,.26,.016)
        k.beam('wood',vec(e*2.46,2.68,z),vec(e*1.32,4.15,z),.2,.16)
        k.beam('timber',vec(e*3.2,4.08,z),vec(0,5.42,z),.23,.2)
      }
      k.box('timber',0,4.21,z,5.55,.22,.22,.012)
    }
    k.tint(.45,.42,.4)
    for(const e of [-1,1]) k.at(e*1.6,4.84,0,()=>k.box('roof',0,0,0,3.52,.16,13.5,.018),0,0,-e*.394)
    k.tint(.45); k.box('stone',0,-1.35,0,5.2,3.04,13,.02)
    for(let i=0;i<14;i++) k.cylX('iron',-1.15,.95,-4.55+i*.67,.14,1.9,9)
    for(let i=0;i<10;i++){
      const row=i<4?0:i<7?1:i<9?2:3, x=.28+((i-[0,4,7,9][row])+.5*row)*.55
      k.tint(.56+i*.026,.43,.26); k.cylZ('bark',x,.45+row*.47,0,.27,9+i*.16,12)
      k.tint(.9,.7,.45); k.cylZ('wood',x,.45+row*.47,4.51+i*.08,.25,.03,12)
    }
    this.mill.add(k.build(w.tr.M)); w.sc.add(this.mill)
  }
  private controls() {
    const {u,hook,target,meter}=this
    hook.id='hoist'; hook.className='hit'; hook.setAttribute('aria-label','拖吊原木')
    target.id='cradle'; meter.id='balance'
    meter.innerHTML=ICON.log; meter.appendChild(this.needle)
    for(const el of [target,hook,meter]) u.el.hud.appendChild(el)
    u.el.hoist=hook
    u.root.classList.add('freight')
    if(this.loading) u.root.classList.add('loading-log')
    u.cancelHoist=()=>this.cancel()
    hook.addEventListener('pointerdown',e=>{
      if(!this.active() || this.finger!==-1 || this.settle || !this.loading) return
      e.preventDefault()
      this.finger=e.pointerId; this.x=e.clientX; this.y=e.clientY
      try { hook.setPointerCapture?.(e.pointerId) } catch { /* 合成觸控 */ }
      u.onAny(); this.au.ratchet(); u.buzz(12)
    })
    hook.addEventListener('pointermove',e=>{
      if(this.finger!==e.pointerId || !this.active()) return
      this.x=e.clientX; this.y=e.clientY
      this.move()
    })
    hook.addEventListener('pointerup',e=>{
      if(this.finger!==e.pointerId || !this.active()) return
      this.finger=-1
      const dx=e.clientX-u.hoist.tx,dy=e.clientY-u.hoist.ty
      if(dx*dx+dy*dy<=(this.radius+20)**2) this.drop(Math.abs(dx)<this.radius*.28?0:dx/this.radius,true)
      else {
        this.load.misses++; this.au.clank(.24); u.buzz([18,45,18]); this.cancel()
        this.placed(false)
      }
    })
    for(const k of ['pointercancel','lostpointercapture'] as const)
      hook.addEventListener(k,e=>{if(this.finger===e.pointerId) this.cancel()})
  }
  private cancel() {
    this.finger=-1
    if (this.loading) this.paint()
  }
  private get radius() { return this.load.long?28:34 }
  // 最上層可以反向修正底層偏差。金圈移向能讓重心回中的一側。
  private get trim() {
    const q=this.load.offsets
    return q.length===2 ? clamp(-(q[0]+q[1])/1.3,-.7,.7) : 0
  }
  private move() {
    const h=this.u.hoist,n=this.load.offsets.length
    const x=clamp((this.x-h.x)/(h.tx-h.x),0,1.16)
    const y=clamp((this.y-h.y)/(h.ty-h.y))
    const error=clamp(this.trim+(this.x-h.tx)/this.radius,-1,1)
    const bias=error*(n===2?.12:.045)
    this.lift(n,lerp(-2.82,slot[n]+bias,x),lerp(3.1,height[n],Math.min(y,ss(.74,1,x))))
    const balance=this.load.balance+(n===0?-.42:0)+error*(n===2?1.3:1)/3.3
    this.needle.style.transform='translateX('+Math.round(balance*48)+'px)'
    this.target.classList.toggle('ok',(this.x-h.tx)**2+(this.y-h.ty)**2<=this.radius**2)
    this.hook.style.transform='translate('+this.x+'px,'+this.y+'px)'
  }
  private lift(n:number,x:number,y:number) {
    this.logs[n].position.set(x,y,0)
    this.boom.position.x=x
    for(const r of this.ropes) r.scale.y=4.73-y-.62
    for(let i=2;i<this.boom.children.length;i+=3) this.boom.children[i].position.y=y
  }
  private paint() {
    const {load}=this, n=load.offsets.length
    this.boom.visible=n<3
    for(let i=0;i<3;i++){
      const log=this.logs[i]; log.visible=i<=n
      if(i<n) log.position.set(slot[i]+load.offsets[i]*(i===2?.12:.045),height[i],0)
    }
    if(n<3) this.lift(n,-2.82,3.1)
    this.target.classList.remove('ok')
    this.lastN=-1
    this.hook.hidden=this.target.hidden=!!this.settle || n===3
    this.needle.style.transform='translateX('+Math.round((n===1?load.balance-.42:load.balance)*48)+'px)'
  }
  get ready() { return !this.settle && !this.load.loaded && this.finger===-1 }
  placeLog(manual:boolean) {
    if(this.ready && this.active()) this.drop(0,manual)
  }
  private drop(error:number, manual:boolean) {
    const n=this.load.offsets.length
    if(n>=3) return
    this.load.offsets.push(clamp(this.trim+error,-1,1))
    if(!manual) this.load.assists++
    this.settle=.55
    this.au.clank(.63); this.au.burst(.02,.2,.16,0); this.w.shake=.85
    this.u.buzz(32); this.paint()
    this.dust(this.logs[n].position,.65)
    if(Math.abs(error)<.28 && manual) { this.au.bell(1040+n*130,.1); this.u.pop(ICON.star) }
    this.placed(manual)
  }
  private dust(center:THREE.Vector3,scale:number) {
    const p=this.pin.copy(center).applyMatrix4(this.rig.matrix)
    for(let i=0;i<12;i++) {
      const r=Math.random
      this.w.puffs.add(p.x,p.y,p.z,(r()-.5)*3,r()*1.6,(r()-.5)*3,
        {life:.42+r()*.5,s0:.05,s1:scale*(.5+r()),a:.38,buoy:-1.8,col:[.72,.52,.31]})
    }
  }
  private locate() {
    if(this.lastN===this.load.offsets.length && this.lastW===VW && this.lastH===VH) return
    const n=this.lastN=this.load.offsets.length,h=this.u.hoist,cam=this.w.cam
    this.lastW=VW; this.lastH=VH
    cam.updateMatrixWorld()
    const q=this.projected.set(-2.82,3.1,this.half).applyMatrix4(this.rig.matrix).project(cam)
    h.x=Math.round(VW*(1+q.x)*.5); h.y=Math.round(VH*(1-q.y)*.5)
    q.set(slot[n],height[n],this.half).applyMatrix4(this.rig.matrix).project(cam)
    h.tx=Math.round(VW*(1+q.x)*.5+this.trim*this.radius); h.ty=Math.round(VH*(1-q.y)*.5)
    this.hook.style.transform='translate('+h.x+'px,'+h.y+'px)'
    this.target.style.transform='translate('+h.tx+'px,'+h.ty+'px)'
    this.target.style.width=this.target.style.height=this.radius*2+'px'
  }
  loadingTick(dt:number,auto:boolean) {
    if(this.settle>0) {
      this.settle=Math.max(0,this.settle-dt)
      const n=this.load.offsets.length-1
      this.logs[n].position.y=height[n]+Math.abs(Math.sin(this.settle*16))*.14*this.settle
      // 新落點亮起的這一格就更新座標，避免停車標記鎖在上一根的位置。
      if(!this.settle) { if(this.load.loaded) this.depart(); else { this.paint(); this.locate() } }
      return
    }
    this.locate()
    if (auto) { this.finger=-1; this.drop(0,false) }
  }
  private depart() {
    this.u.root.classList.remove('loading-log')
    this.w.override=null; this.w.timberBack=this.load.long?13:6
    this.w.cut(); this.u.sync(); this.gust=999
    this.boom.visible=false
  }
  jump() {
    this.load.offsets=[0,0,0]; this.settle=0; this.paint(); this.depart()
  }
  drive(s:Sim,dt:number) {
    this.align()
    const c=this.load, w=this.w, u=this.u
    c.update(s,dt)
    if(this.rack.visible && this.rack.position.distanceToSquared(this.rig.position)>10000) this.rack.visible=false
    const a=clamp(c.lean,-1.5,1.5)
    this.bundle.rotation.z=.106*a; this.bundle.position.x=.076*a
    this.alarm=Math.max(0,this.alarm-dt)
    if(c.risk>.85 && !this.alarm) {
      this.alarm=1.8; this.au.ratchet(); u.buzz(c.risk>1?50:16)
    }
    if(c.risk>1) w.shake=Math.max(w.shake,c.risk-.65)
    const px=Math.round(clamp(-a*42,-54,54))
    if(px!==this.gust) { this.needle.style.transform='translateX('+px+'px)'; this.gust=px }
    if(this.danger!==(c.risk>.86)) this.meter.classList.toggle('danger',this.danger=!this.danger)
    if(this.grip!==(c.grip>.5)) this.meter.classList.toggle('grip',this.grip=!this.grip)
    if(s.path===DA && c.long) {
      const t=s.s
      if(t>1140 && !this.excursion) {
        this.excursion=true; w.env.flash=.95; this.au.thunder(.8)
      }
      // 橋尾前越過車頂，左彎沿外側跟拍，留在林木淨空帶內。
      if(t>1140 && t<1630 && w.mode===2 && Math.abs(w.oy)+Math.abs(w.op)<.08) {
        const f=ss(1140,1210,t)*(1-ss(1540,1630,t)), p=this.pose.p
        const bend=ss(1210,1290,t)
        w.beside(DA,t-23+f*(5-2*bend),-4+f*(-10+18.5*bend),p)
        p.y=Math.max(p.y+9+f*(5-3*bend),w.hf.height(p.x,p.z)+2)
        w.beside(DA,t-4+5*bend,0,this.pose.t); this.pose.t.y+=1.25
        this.pose.fov=56-f*9; w.override=this.pose
        if(Math.random()<dt*14 && t<1290) {
          const q=w.beside(DA,t-8,Math.random()<.5?-1.8:1.8,this.pin)
          w.puffs.add(q.x,q.y-.45,q.z,2,1,.5,{life:1.6,s0:.4,s1:4.2,a:.33,col:[.76,.86,.93]})
        }
      } else if(w.override===this.pose) w.override=null
    }
    this.mill.visible=s.path===DA && s.s>this.end-360
  }
  deliver(s:Sim,time:number) {
    const w=this.w, x=this.load.long?-1:1
    const offset=ss(0,3,time)
    w.beside(DA,s.s-(this.load.long?25:20)+offset*3,x*1.6,this.pose.p)
    this.pose.p.y+=8+offset
    w.beside(DA,s.s-7,x*2.4,this.pose.t); this.pose.t.y+=1
    this.pose.fov=54-offset*6
    w.override=this.pose
    if(!this.arrived) {
      this.dust(this.logs[2].position,.9)
      this.arrived=true
    }
  }
  dispose() {
    const {u,w}=this
    for(const o of [this.mill,this.rig,this.rack]){
      o.removeFromParent(); o.traverse(q=>(q as THREE.Mesh).geometry?.dispose())
    }
    for(const c of this.cars) c.set(5)
    for(const el of [this.hook,this.target,this.meter]) el.remove()
    u.root.classList.remove('freight','loading-log')
    delete u.el.hoist; u.cancelHoist=undefined; w.timberBack=0
    w.ter?.yard.set(0,0,0,0)
    this.restoreMill?.(); this.restore?.()
  }
}
