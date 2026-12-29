import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { clamp, damp, hdist, smooth, V, wrapPi } from '../core/math'
import { save } from '../core/save'
import { isleH, LIGHT } from '../ships/island'
import { inValley, RIGAT } from './places'
import type { Game, Pad } from './game'
import type { Victim } from './victim'

export type Task = 'refuel'|'brake'|'ship'|'lower'|'water'|'raft'|'lamp'|'sling'|'snow'|'wind'|'man'|'pad'|'takeoff'|'search'|'heli'|'heart'|'wall'
/** 一次只追一個任務點。移動、點選、鏡頭和指示燈共用同一個世界座標。 */
export class Pilot {
  target=V()
  task:Task='heli'
  distance=Infinity
  bearing=0
  yaw=0
  intro=0
  glance=0
  idle=0
  away=0
  errors=0
  ready=false
  flying=false
  returning=false
  used=false
  flash=0
  work=0
  manual=false
  progress=0
  overhead=false
  private source: unknown
  private last=Infinity
  private bad=0
  private best=Infinity
  private approach=false
  private byHand=false
  private ping=0
  private lift:Victim|null=null
  private pad?:Pad
  private end=V()
  private saved=0
  private returnTime=0
  private waitInput=false
  private readyTime=0
  private side=0
  private roof=V()
  // 光路指向停機等候點。掃雪時圈出屋簷，距離仍量到屋前的懸停點。
  get marker(){
    const w=this.g.wash
    if(this.task!=='snow' || !w?.sites[w.n])return this.target
    const side=w.phase?0:w.n===1?1:-1
    return this.roof.copyFrom(w.sites[w.n]).addInPlaceFromFloats(side*(5+w.n*.5),side?5.2:7.7,-5.5)
  }
  get hideRoute(){return !!(this.intro || this.glance || this.work || this.g.sit || this.g.cine_)}
  get onDeck(){return !!this.lift?.ship}
  private delay(id:string){return this.g.eye || this.g.offshore ? 10 : save.tips['op_'+id] ? 20 : this.attempted ? 10 : 24}
  private showDemo=false
  private attempted=false
  private going=false
  private freeze=0
  constructor(private g:Game) {
    // 首格已是追尾視角，推桿或點目標立刻有效。
    this.showDemo=true
  }
  get demo(){
    if(this.task==='heart')return Math.hypot(this.g.hand.fwd,this.g.hand.right)>=.05
    return !this.intro && !this.work && !this.g.cine_ && (!this.approach || this.ready) && !this.flying && (this.showDemo || this.idle>=3 || this.away>=3 || this.errors>=2)
  }
  get active(){return !this.g.cine_ && !((this.g.eye || this.g.offshore) && this.glance) && !this.g.sit && !this.work && this.g.mode==='play'}
  replay(){this.grip();this.readyTime=0;this.idle=3;this.showDemo=true}
  grip(){
    this.waitInput=this.flying=false
    if(this.returning){this.returning=false; this.returnTime=this.idle=this.away=0}
  }
  wrong(){
    this.attempted=true
    this.waitInput=false
    if(++this.errors===2)this.g.slowT=1.1
  }
  private success(){
    this.progress++
    this.flash=.8
    this.freeze=.17
    this.g.snd.good()
    this.g.buzz(24)
  }
  pauseFrame(dt:number){if(this.freeze<=0)return false;this.freeze-=dt;return true}
  tap(mine=true){
    const g=this.g
    if(this.task==='heart' || !this.active || g.held || g.blind || g.hud.mapOn || g.hud.turned)return
    if(mine)this.attempted=true
    this.waitInput=!mine
    if(!this.ready){
      if(!this.approach){this.flying=true; this.byHand=mine; g.snd.click()}
      return
    }
    this.showDemo=false
    this.glance=0
    this.manual=mine
    this.ready=false
    this.idle=this.readyTime=0
    if(!mine)this.used=true
    g.buzz(18)
    if(g.wash){
      this.work=.001; g.wash.begin(mine); this.progress++
    }else if(g.action){
      if(g.act(mine)) this.success()
    }else if(this.lift){
      this.work=.001; this.progress++
      g.snd.clip()
    }
  }
  /** 由原任務的條件決定下一步，包括等待上機、回航與結尾鏡頭。 */
  focus(){
    const g=this.g, p=g.fl.pos, w=g.wash, s=g.sling, name=g.goalText
    let q=g.goalNow, source:unknown=g.goalAt??name, task:Task='heli'
    let v:Victim|null=null
    this.pad=undefined
    if(g.eye && !g.eye.full){
      task='refuel'
    }else if(g.offshore && !g.offshore.locked){
      task='brake'
    }else if(g.offshore?.returning){
      task='ship'
    }else if(w){
      q=w.finale ? w.snow ? w.sites[2] : w.dock : w.target
      task=w.boarding?'man':w.snow?'snow':'wind'
    }else if(s){
      q=s.target
      if(s.finale){
        q=this.end.copyFrom(s.base)
        if(s.bridge)q.x+=s.busX
        else {q.x-=12+39*smooth(3.7,8,s.finale);q.z-=23+32*smooth(3.7,8,s.finale)}
      }
      task='sling'
    }else if(g.wall){
      q=g.wall.tgt;task='wall';source=g.wall
    }else if(g.action?.icon==='lamp')task='lamp'
    else if(g.action?.icon==='raft')task='raft'
    else if(g.pail)task='water'
    else if(g.sit || /降落|醫院|回家|回來加油|加油中/.test(name) || g.homing){
      const pad=g.sit || name==='加油中' ? g.padAt : g.pads.find(a=>q && hdist(a.p,q)<4) ?? g.pads[0]
      if(pad){this.pad=pad;q=pad.p;source=pad}
      task='pad'
    }else if(/起飛|拉高/.test(name)){
      task='takeoff'
    }else if(this.work && this.lift){
      v=this.lift
    }else if(/找|搜/.test(name)){
      task='search'
      for(const a of g.victims)if(!a.found && a.state==='wait' && (!v || hdist(a.pos,p)<hdist(v.pos,p)))v=a
      if(v){q=v.center();source=v;v=null}
    }else if(/救|接|吊|撈/.test(name) && g.goalR<=25){
      for(const a of g.victims)if(a.state==='wait' && !a.goTo && a.found && (!v || hdist(a.pos,q??p)<hdist(v.pos,q??p)))v=a
    }
    if(v){q=v.center();task='lower';source=v}
    if(g.cinematicTarget){q=g.cinematicTarget;source=q;task='heli';v=null}
    else if(!q && !name && !w && !s && !g.wall){
      // 上機到返航之間的無線電空檔直接接上基地。
      const next=g.pads[0]
      if(next){q=next.p;task='pad';source=next}
    }
    if(g.patient?.vf){source=g.patient;task='heart';v=null}
    if(source!==this.source || task!==this.task){
      if(this.source!==undefined){
        this.glance=g.eye?.linked?0:1
        if(this.saved!==g.aboard || this.work)this.success()
      }
      if(this.returning)this.waitInput=true
      this.flying=false
      this.showDemo=true
      this.readyTime=0
      this.byHand=false
      this.attempted=false
      this.saved=g.aboard
      this.source=source;this.task=task
      this.work=this.returnTime=this.idle=this.away=this.errors=this.bad=0
      this.ready=this.approach=this.returning=false
      this.last=this.best=Infinity
      if(!q)this.target.set(p.x,p.y+15,p.z)
      if(!this.glance && q)this.yaw=Math.atan2(q.x-p.x,q.z-p.z)
    }
    this.lift=v
    if(q)this.target.copyFrom(q)
    // 搜索區的第一個鏡頭先拍實際落海者，標記和光路跟隨同一點。
    if(this.intro && w && !w.finale){
      Vector3.LerpToRef(this.target,w.snow?w.sites[w.n]:w.raft,smooth(0,1.95,this.intro),this.target)
    }
    if(this.intro && (g.chart || /^去救/.test(name))){
      const subject=g.victims.find(a=>a.state==='wait')
      if(subject)Vector3.LerpToRef(this.target,subject.center(),smooth(0,1.95,this.intro),this.target)
    }
    this.distance=hdist(p,this.target)
    this.bearing=wrapPi(Math.atan2(this.target.x-p.x,this.target.z-p.z)-this.yaw-Math.atan2(-2,(this.overhead?9:18-smooth(58,2,this.distance)*4)+6))
  }
  /** 飛行高度採樣機身前方的地面、船、桅杆及風機。光路使用同一高度函式。 */
  clearance(x:number,z:number){
    const g=this.g
    let y=(g.offshore?.returning?9:12)+g.waves.level
    if(Math.abs(x)<250 && Math.abs(z)<250)y=Math.max(y,isleH(x,z)+12)
    if(Math.hypot(x-LIGHT.x,z-LIGHT.z)<19)y=51
    if(g.valley && inValley({x,z}))y=Math.max(y,g.valley.land.h(x,z)+11)
    if(g.mission?.zones?.includes("rig") && Math.hypot(x-RIGAT.x,z-RIGAT.z)<80)y=Math.max(y,55)
    for(const ship of g.ships){
      if(ship===g.valley || !ship.float || Math.hypot(ship.pos.x-x,ship.pos.z-z)>ship.spec.L*.6+14)continue
      y=Math.max(y,ship.pos.y+ship.deckY(0)+14)
      for(const m of ship.masts){
        const a=ship.toWorld(m.p,this.end)
        if(Math.hypot(a.x-x,a.z-z)<16+m.r)y=Math.max(y,a.y+7)
      }
    }
    if(g.farm)for(const a of g.farm.at){
      if(g.offshore?.locked && a===g.offshore.hub)continue
      if(Math.hypot(x-a.x,z-a.z)<(g.offshore?65:46))y=Math.max(y,g.offshore?.returning?11:g.offshore?145:131)
    }
    return y
  }
  step(dt:number){
    const g=this.g,f=g.fl,p=f.pos,v=f.vel,h=g.hand
    this.focus()
    this.intro=Math.max(0,this.intro-dt); this.glance=Math.max(0,this.glance-dt); this.flash=Math.max(0,this.flash-dt)
    if(g.eye?.cut || g.offshore?.cut || g.wash?.finale || g.sling?.finale){
      this.ready=g.aid=false
      v.setAll(0)
      return
    }
    const q=this.target,d=this.distance,dx=q.x-p.x,dz=q.z-p.z
    const radius=g.eye && !g.eye.full?6:save.precise?2.5: g.wash?4: g.sling?5:11
    const mag=Math.hypot(h.fwd,h.right), toward=h.fwd*Math.cos(this.bearing)+h.right*Math.sin(this.bearing)
    if(!this.going){v.setAll(0);this.going=true}
    const held=g.input.touching || mag>.055
    if(mag>.12 && !this.approach)this.attempted=true
    const guided=g.eye || g.offshore
    if(held && !(guided && this.approach))this.grip()
    const steerBack=this.task!=='heart' && held && !save.precise && toward<.12 && this.idle>=6 && !this.approach
    const firstMove=!!guided && this.best===Infinity && !this.glance
    if(!this.intro && this.active && d<this.best-.8 && !this.approach){
      if(this.best<Infinity && toward>.12)this.byHand=true
      // 漂流屋、落海者自己靠近，不代表玩家推對了。
      if(this.best<Infinity && toward>.12 && !this.returning && !steerBack)this.idle=0
      if(this.best<Infinity && toward>.12 && save.tips.op_navigate)this.showDemo=false
      this.best=d
    }
    if(firstMove)this.showDemo=true
    if(this.active && !this.flying)this.idle+=dt
    if(d>this.last+.005 && !this.approach)this.away+=dt
    else if(d<this.last-.01)this.away=0
    this.last=d
    this.bad=toward<-.2 ? this.bad+dt : 0
    if(this.bad>1){this.wrong();this.bad=0}
    // 六秒開始帶路，先停在進圈線外。代做一次後必須有新的操作才再幫忙。
    const help=this.task!=='heart' && this.active && !this.intro && !held && !save.precise && !this.waitInput
    const delay=this.delay('navigate')
    if(help && this.idle>=(g.eye?.linked?10:g.eye || this.attempted || save.tips.op_navigate?6:24) && !this.approach && !this.flying)this.returning=true
    const automatic=this.returning && help || steerBack && this.idle>=delay
    if(automatic)this.returnTime+=dt
    if(automatic || steerBack){this.used=true;this.byHand=false}
    if(this.task==='takeoff' && (mag>.12 || this.flying))this.byHand=true
    if(d<radius && this.task!=='takeoff' && !this.approach && !this.intro && !(guided && this.glance)){
      if(automatic || steerBack)this.waitInput=true
      this.showDemo=true
      this.attempted=false // 抵達前推過桿，不等於試過新出現的按鈕
      this.approach=true; this.returning=this.flying=false
      if(this.byHand && !g.cine_)g.hud.les.got('navigate')
      this.byHand=false
      this.success()
      this.idle=this.errors=0
    }
    const hold=this.approach || !!this.work || !!g.sit
    const lock=automatic || this.flying || hold
    const stop=g.cine_ || this.task==='heart' || this.intro>0 || (!g.goalAt && !g.wall && !this.work && !this.pad)
    const a=this.yaw+Math.atan2(-2,(this.overhead?9:18-smooth(58,2,d)*4)+6),sn=Math.sin(a),cs=Math.cos(a)
    const speed=g.eye ? (this.lift && d<110?11:19) : g.offshore?.story ? (this.lift?7:11.6) : g.sling?15:g.wash?23:Math.min(62,13+d*.52)
    // 接手時先慢飛，剩下的時間依距離漸進加速。新的一指按下立即交回。
    const remaining=Math.max(0,d-radius-5)
    const rescueSpeed=this.idle>=delay ? Math.max(22,d*2) :
      Math.min(remaining*2,12+smooth(0,1,this.returnTime)*remaining/Math.max(.6,delay-this.idle))
    const rate=Math.min(hold?13:automatic?Math.min(170,rescueSpeed):speed,d*3.6)/(d||1)
    let vx=stop?0:lock?dx*rate:(h.right*cs+h.fwd*sn)*speed
    let vz=stop?0:lock?dz*rate:(h.fwd*cs-h.right*sn)*speed
    // 岩棚比機身低很多時，畫面上的箭頭會落在下半部。對著它推仍是朝岩棚飛。
    if(g.wall && d<80 && !lock && !stop && mag>.12 && !save.precise && d>0){
      const b=g.hud.beacon
      const angle=Math.atan2(b.x-innerWidth/2,innerHeight*.66-b.y)
      if(h.right*Math.sin(angle)+h.fwd*Math.cos(angle)>.7*mag){
        vx=dx*speed*mag/d; vz=dz*speed*mag/d
        this.byHand=true
      }
    }
    // 逆推時逐漸消掉反向速度，鬆手再交給教練。
    if(held && toward<.12 && !save.precise && !lock && !stop && this.idle>5 && d>0){
      const k=smooth(5,7,this.idle)
      vx+=(dx*speed/d-vx)*k; vz+=(dz*speed/d-vz)*k
      if(k>.5)this.byHand=false
    }
    const brake=stop || !lock && !mag ? 17:hold?11:6
    v.x=damp(v.x,vx,brake,dt); v.z=damp(v.z,vz,brake,dt)
    if(!lock && !mag && Math.hypot(v.x,v.z)<.12)v.x=v.z=0
    // 急救停機時仍要讀到玩家推桿。持續推錯才協助放手，不能記成自己完成。
    const release=this.task==='heart' && mag>=.05 && !save.precise && this.idle>=10
    if(release)this.used=true
    if(d>5 && !this.work)this.yaw+=clamp(wrapPi(Math.atan2(dx,dz)-this.yaw),-1.5,1.5)*Math.min(1,dt*(this.away>3?2.8:this.glance?4:1.6+smooth(65,12,d)*4))
    let height=Math.max(q.y+16,27)
    if(g.eye && !g.eye.full)height=q.y
    else if(g.offshore?.returning){
      // 先退出塔頂再下降，到船尾再拉高。
      const sea=9+g.waves.height(p.x,p.z)*.45
      height=Math.max(sea+91*smooth(77,17,hdist(p,g.offshore.roof)),sea+11*smooth(90,30,d))
    }else if(g.wash)height=g.wash.floor+(g.wash.boarding && this.work ? 1.96:10)
    else if(g.sling)height=30
    else if(this.pad && d<3)height=this.pad.p.y+1.96
    else if(g.wall && d<4)height=q.y
    else if(this.task==='takeoff')height=q.y
    else {
      const ahead=Math.max(this.clearance(p.x,p.z),this.clearance(p.x+v.x*.65,p.z+v.z*.65))
      height=Math.max(ahead,height)
      if(d<12 && (this.lift || g.pail || this.task==='raft'))height=Math.max(q.y+15,16+g.waves.level)
    }
    // 前方有陡坡先爬升，再讓機身向前。靠近停機坪及岩棚才交給降落程序。
    if(d>15 && !g.wash && !g.sling && !stop && !g.offshore?.returning){
      const speed=Math.hypot(v.x,v.z)
      if(speed>1){
        const r=10/speed
        const near=this.clearance(p.x+v.x*r,p.z+v.z*r)
        height=Math.max(height,near)
        const k=clamp((p.y-near+9)/8,.04,1)
        v.x*=k; v.z*=k
      }
    }
    // 從機坪起飛也必須先推桿或點標記。
    v.y=this.task==='takeoff' && !held && !this.byHand && !this.flying && !automatic && !g.cine_ ? 0 : clamp((height-p.y)*3.8,-23,48)
    if(g.eye?.linked)g.eye.formation(v,automatic || steerBack)
    p.addInPlaceFromFloats(v.x*dt,v.y*dt,v.z*dt)
    g.offshore?.protect(p)
    const heading=g.eye && !g.eye.full && d<35?0:g.wall && d<8 ? g.wall.yaw : this.pad?.halfWidth && d<10 ? Math.PI/2 : this.yaw
    Quaternion.RotationYawPitchRollToRef(f.heading+wrapPi(heading-f.heading)*Math.min(1,dt*6),
      clamp((v.x*sn+v.z*cs)*.005,-.2,.2),clamp((v.z*sn-v.x*cs)*.006,-.22,.22),f.q)
    f.axes()
    g.heli.root.position.copyFrom(p);g.heli.root.rotationQuaternion!.copyFrom(f.q);g.heli.root.computeWorldMatrix(true)
    if(g.wall && !g.wall.done && d<.6 && Math.abs(height-p.y)<.5)g.wall.dock(dt)
    if(this.task==='search' && d<75)for(const a of g.victims)if(a.state==='wait' && hdist(a.pos,p)<85)a.found=true
    if(!g.light && (g.dark>.38 || this.task==='search'))g.spotOn(true)
    if(g.ir!==g.irNeed)g.toggleIR()
    if(this.work)this.work+=dt
    g.aid=release || automatic || steerBack || !!this.work && !this.manual
    const at=hold && d<3 && Math.abs(height-p.y)<3
    this.ready=!!(this.active && at && (g.wash || (g.action ? g.action.ready() && (!g.pail || /澆/.test(g.goalText)) : this.lift)))
    this.side=damp(this.side,this.lift && this.approach ? 1 : 0,5,dt)
    if(!held && (this.ready || this.active && at && this.task==='lamp'))this.readyTime+=dt
    else this.readyTime=0
    // 代飛抵達後不連按下一步。點錯、重新推桿或主動重播示範都可再取得單步援助。
    if(this.ready && help && this.readyTime>=this.delay(this.task==='lower'?'rescue':this.task==='wind'?'wash':this.task))this.tap(false)
    if(!this.intro && !this.work && d<110 && d>3 && (this.ping-=dt)<=0){this.ping=.28+.009*d;g.snd.heart(.32)}
  }
  cable(h:Vector3,dt:number){
    const g=this.g,w=g.winch
    if(this.lift && this.work){
      if(!w.out)w.setOut(true,h)
      const t=this.work
      w.guide(h,this.target,smooth(0,1.35,t)*smooth(3.15,1.8,t),dt)
      if(t>=1.5 && !w.riders.length){
        const a=this.lift
        a.state='hook';a.light(false);a.human.root.setEnabled(true);w.addRider(a.human);g.snd.hook()
      }
      if(t>=3.15){
        if(this.manual)g.hud.les.got('rescue')
        this.work=0;return true
      }
    }else if(g.pail){
      if(!g.action){if(w.out)w.setOut(false,h);return false}
      if(!w.out)w.setOut(true,h)
      const dip=/舀/.test(g.goalText) && this.distance<4
      this.end.set(h.x,dip ? g.waves.height(h.x,h.z) : h.y-9,h.z)
      w.guide(h,this.end,1,dt)
      if(w.dumping){w.water=Math.max(0,w.water-dt/1.15);if(!w.water)w.dumping=false}
      else if(dip)w.water=Math.min(1,w.water+dt)
    }
    return false
  }
  camera(P:Vector3,T:Vector3){
    const p=this.g.fl.pos,q=this.target,a=this.yaw,s=Math.sin(a),c=Math.cos(a)
    const close=smooth(58,2,this.distance), from=smooth(0,1.95,this.intro)
    const cut=this.g.eye?0:from || Math.sin(this.glance*Math.PI)**2
    const x=p.x+(q.x-p.x)*cut,z=p.z+(q.z-p.z)*cut,y=p.y+(q.y-p.y)*cut
    const back=this.overhead?9:18-close*4
    // 推鏡路過直升機時繞開機身。
    const arc=13*smooth(0,14,cut*this.distance)*smooth(0,.18,1-cut)
    P.set(x-s*back+c*(5+arc),y+9+close*6+(this.overhead?9:0),z-c*back-s*(5+arc))
    T.set(x+s*6+c*3,y-(1-cut)*close*Math.min(8,(p.y-q.y)*.46)+1,z+c*6-s*3)
    // 從絞車側看人和機腹，收放時跟拍實際吊鉤，兩端平滑接回懸停鏡頭。
    if(this.side>.001){
      const mix=(this.work?1:this.side)*(1-cut),w=this.g.winch
      const zoom=this.lift && w.out ? smooth(0,.8,this.work)*smooth(3.15,2.55,this.work) : 0
      const y0=p.y+(q.y-p.y)*.48
      const aim=this.end.set(p.x,y0,p.z)
      // 畫面要同時容納絞車端與人的腳，不能只追吊鉤而切掉繩子。
      if(zoom){
        const top=w.anchor, centre=this.roof
        Vector3.LerpToRef(top,w.pos,.53,centre)
        Vector3.LerpToRef(aim,centre,zoom,aim)
      }
      const range=Math.max(24-14*zoom, w.out ? 1.36*(w.L+3) : 0)
      Vector3.LerpToRef(T,aim,mix,T)
      aim.addInPlaceFromFloats((c*.88-s*.48)*range,9-5*zoom,(-s*.88-c*.48)*range)
      Vector3.LerpToRef(P,aim,mix,P)
    }
    // 夜搜切換到另一名落海者時，方位可能突然反轉，補足飛越旋翼的淨空。
    if(cut>0)P.y+=smooth(18,10,hdist(P,p))*Math.max(0,p.y+13-P.y)
    if(this.g.offshore && !cut && !this.overhead && this.side<.001 && !this.lift){
      // 讓出地平線，進入待命圈時轉向冒煙的機艙。
      const k=this.task==='brake'?smooth(135,18,this.distance):0
      const r=this.marker, b=Math.atan2(r.x-p.x,r.z-p.z)
      const yaw=a+k*wrapPi(b-a), sn=Math.sin(yaw),cs=Math.cos(yaw)
      P.set(p.x-20*sn+8*cs,p.y+5+3*k,p.z-20*cs-8*sn)
      T.set(p.x+6*sn+3*cs,p.y+2-close*(this.task==='ship'?10:3),p.z+6*cs-3*sn)
    }
    if(this.g.eye && !cut && !this.overhead && this.side<.001){
      const k=this.g.eye.full?smooth(80,200,this.distance):1
      if(k){
        this.g.eye.camera(this.end,this.roof)
        Vector3.LerpToRef(P,this.end,k,P);Vector3.LerpToRef(T,this.roof,k,T)
      }
    }
    const land=this.g.valley?.land
    if(land && inValley(P))P.y=Math.max(P.y,land.h(P.x,P.z)+4)
  }
}
