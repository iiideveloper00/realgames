import { Stern } from './stern'
import type { Game } from './game'
import { School, type Target } from './creatures'
import { clamp, DAILY, smooth, SPECIES } from './config'
import { HAND, IC } from './hud'
import { V, VP } from './util'
import type { Vector3 } from 'three'

type Icon = keyof typeof IC
const labels = { suction:'吸附', release:'放開', flare:'強光', snip:'剪網', scan:'拍照', arm:'機械臂', sonar:'聲納', lamp:'回應燈號', vent:'浮袋', jet:'沖沙', drop:'上浮', film:'跟拍' }
type Action = keyof typeof labels
const node = (tag:string, name:string, html='') => {
  const e=document.createElement(tag)
  e.className=name; e.innerHTML=html
  return e
}
const steps:Icon[][]=[
  ['fish','sonar','ship'],['wreck','arm','ship'],['arm','sonar','drop'],['fish','film','ship'],
  ['jet','arm','vent'],['sub','arm','ice'],['wing','buoy','ship'],['cam','ribs','ship'],
  ['wreck','shard','ship'],['sub','dodge','ship'],['buoy','sonar','ship'],['buoy','sonar','lamp'],
  ['arm','vent','drop'],['arm','vent','drop'],['ice','cut','drop'],['beluga','cut','drop'],['hatch','snip','tide'],
  ['fish','ray','summit'],['beluga','flare','tide']
]

// 步驟列底在 64px，圖示（含靠近時的放大）頂端至少留 12px。
type Point={x:number;y:number}
export function pin(x:number,y:number,behind:boolean,left:boolean,sub?:Point,r=31) {
  const {w,h}=VP, dx=x-w/2,dy=y-h/2
  const off=behind || x<48 || y<0 || x>w-48 || y>h
  // 目標已進入頂端保留區，箭頭留在原本的垂線上指回畫外。
  if(!off && y<(x>w-108?110:83))return {x,y:x>w-108?110:89,edge:-Math.PI/2,small:true}
  const k=Math.min((w/2-52)/Math.max(1,Math.abs(dx)),(h/2-52)/Math.max(1,Math.abs(dy)))
  const u=off?w/2+dx*k:x
  const base=off?h/2+dy*k:y-r-37
  let top=Infinity
  if(sub && Math.abs(u-sub.x)<h*.2+29 && base<sub.y+h*.16+28)top=sub.y-h*.16
  if(Math.abs(u-(left?w-108:108))<92)top=Math.min(top,h-140)
  if(Math.abs(u-(left?76:w-76))<86)top=Math.min(top,h-128)
  const small=off || Math.min(base,top-37)<104
  const min=u>w-108?110:off?89:83
  const v=small ? Math.max(min,Math.min(off?base:Math.min(104,base+23),top-36)) : Math.min(base,top-37)
  return {x:u,y:v,edge:off?Math.atan2(dy,dx):null,small}
}

export class Helm {
  readonly button=node('button','context')
  readonly mark=node('div','destination')
  private icon=node('i','')
  private arrow=node('b','',IC.back)
  private range=node('span','')
  private hand=node('div','coach',HAND)
  private strip=node('div','itinerary')
  private halo=node('div','arrival')
  private options=[node('i','seaDot'),node('i','seaDot')]
  private trail=node('div','current')
  private segments:{outer:HTMLElement;inner:HTMLElement}[]=[]
  private lastPos=V()
  private pinTime=0
  private lastYaw=0
  private lastPitch=0
  private lastCamera=V()
  private lastDirection=V()
  private pinKey=''
  private lift=0
  private liftFrom=0
  private liftStart=0
  private liftTo=0
  private stars=node('div','reward','✦ ✓ ✦')
  private covered=false
  private frame=0 // 下一次更新介面前還有幾秒
  private oldIcon=''
  private oldAction=''
  private oldStep=''
  private oldRange=''
  private key=''
  private best=Infinity
  private last=Infinity
  private away=0
  private nextTone=0
  private idle=0
  private wrong=0
  private directed=false
  private heldTarget=false
  private clickPoint=false
  private point=V()
  private pressX=0
  private pressY=0
  private extraFish:Target|null=null
  private framed:Target|null=null
  private shutterUntil=0
  private velocity=V()
  private temp=V()
  private look=V()
  private special=V()
  private ndc=V()
  private time=0
  private glance=0
  private flash=0
  private stop=0
  private planStart=V()
  private waypoint=V()
  private recal=0
  private busy=false
  private learnedMove=false
  private lastDist=0
  private extra=0
  private ready=false
  private launch=false
  private stage=0
  private reverse=0
  private offered=false
  private touchId=-1
  private waiting=false
  private survey:Target[]=[]
  private guides:School[]=[]
  get canHelp(){return this.easy && !this.waiting && (!this.g.inp.touching || !!(this.g.voyage && this.action && this.g.inp.point?.drag)) && this.touchId<0 && !this.g.floe?.drawing}
  private get helpedBefore(){
    const g=this.g,lab=g.s.lab
    if(g.floe?.h.cutting)return lab.melt
    if(g.salvage)return g.salvage.h.rigging?lab.clasp:lab.inflate
    if(g.dv.c2?.cipher)return lab.pulse
    return this.action && lab[this.action]
  }
  auto=false
  assisted=false
  manualUse=false
  using: 'jet'|'vent'|''=''
  action: Action|''=''
  goal:Icon='sub'
  fish:Target|null=null
  route:Vector3[]=[]
  at=V()
  distance=0
  marker={small:false,x:0,y:0,edge:null as number|null}
  raw={x:0,y:0}
  demo: {x:number;y:number}|null=null
  get opening(){return this.g.ride ? false : this.g.moon ? this.g.moon.intro : this.time<(this.g.mission===0?.95:2.9)}
  get zoomIce(){return 4*(1-smooth(.8,3,this.time))}
  get easy(){return !this.g.s.precise}
  get slow(){return this.wrong>=2 && this.idle<6}
  thaw(dt:number){this.stop-=dt}
  get freeze(){return this.stop>0}
  get actionX(){return this.g.s.leftHand?76:VP.w-76}
  get actionY(){return VP.h-74}
  constructor(private g:Game){
    const {hud,inp}=g
    hud.hud.classList.add('guided')
    this.mark.append(this.icon,this.arrow,this.range)
    hud.hud.append(this.trail,this.halo,...this.options,this.strip,this.mark,this.button,this.hand,this.stars)
    inp.aimAt=(x,y,tap)=>this.pointAt(x,y,tap)
    this.button.onpointerdown=e=>{
      e.preventDefault()
      if(this.touchId>=0)return
      this.touchId=e.pointerId;this.button.setPointerCapture(e.pointerId)
      this.fire(true)
    }
    this.button.onlostpointercapture=this.button.onpointercancel=this.button.onpointerup=e=>{
      if(this.touchId===e.pointerId)this.touchId=-1
    }
  }
  layout(){
    this.g.inp.leftHand=!!this.g.s.leftHand
    this.g.hud.hud.classList.toggle('reverse',this.g.inp.leftHand)
    this.g.hud.so=null;this.frame=0;this.pinKey=''
  }
  reset(){
    this.nextTone=this.lastDist=this.recal=0
    this.oldAction=this.oldStep='';this.demo=null
    this.offered=false
    this.reverse=this.stage=this.time=this.glance=this.flash=this.stop=this.wrong=this.idle=this.away=this.extra=0
    this.waiting=false
    // 從礁頭、淺層魚群到礁坡。每一站用真正的生物位置，原有快門距離不變。
    const {life,mission}=this.g
    this.survey=[];this.guides=[]
    life.reefStop=null
    if(mission===0){
      const reef=life.schools.find(s=>s.target.id==='angelfish')!, shoal=life.schools[0]
      reef.move(reef.come=V(-3,-8,-29))
      shoal.move(shoal.come=V(25,-4,-53))
      life.reefStop=V(-16,-21,-69)
      life.turtle0.o.position.copy(life.reefStop)
      this.guides=[reef,shoal]
      this.survey=[reef.target,shoal.target,life.targets.find(t=>t.pos===life.turtle0.o.position)!]
    }
    this.best=this.last=Infinity
    this.key=this.action=this.using=''
    this.fish=this.extraFish=this.framed=null;this.ready=this.auto=this.assisted=this.learnedMove=this.launch=false
    this.route=[];this.at.copy(this.g.sub.pos);this.layout();this.cancel()
    this.hideRoute()
    this.button.hidden=this.stars.hidden=true
    this.g.hud.hint('');this.g.hud.reticle(0,0,0,'',0,false)
  }
  cancel(){
    this.touchId=-1;this.directed=this.clickPoint=this.heldTarget=false
    this.using='';this.g.sub.drive=null
  }
  replay(){this.idle=Math.max(3,this.idle);this.frame=0;this.g.floe?.replay()}
  private ray(x:number,y:number){
    const g=this.g
    this.point.set(x/VP.w*2-1,1-y/VP.h*2,.5).unproject(g.cam).sub(g.cam.position)
      .normalize().multiplyScalar(22).add(g.sub.pos)
  }
  private pointAt(x:number,y:number,tap:boolean){
    const g=this.g
    if(!g.inp.enabled || g.held || g.paused || g.dv.c2?.cine)return
    if(!tap && (this.opening||g.descending)){
      this.time=Math.max(this.time,3)
      g.skipOpening()
      this.frame=0
    }
    const target=Math.hypot(x-this.marker.x,y-this.marker.y)<48 ||
      (this.marker.edge===null && Math.hypot(x-this.raw.x,y-this.raw.y)<52)
    // 搖桿底圈內的輕觸不設航點，重疊時以任務標記為先。
    const stick=Math.hypot(x-(g.s.leftHand?VP.w-108:108),y-VP.h+86)<68
    if(tap && stick && !target)return
    if(!tap){
      if(this.waiting)this.idle=this.away=0
      this.waiting=false
      if(this.auto && g.inp.point?.age===0){this.idle=0;this.away=0}
      this.directed=this.clickPoint=false
      this.heldTarget=target;this.auto=false
      this.pressX=x;this.pressY=y
      if(!target)this.ray(x,y)
      return
    }
    if(target && this.action)return this.fire(true)
    // 圖鑑、額外星星：玩家可點附近的其他魚，拍好就接回任務。
    if(!target&&!this.opening && !g.shooting && !g.cl && !g.pick && !g.dv.c2?.cipher &&
       !g.dv.c2?.tow && !g.voyage && !g.floe && !g.salvage && !this.using && !g.requestPing && !g.dv.bag.on){
      let best=42
      this.extraFish=null
      for(const t of g.life.targets){
        if(!t.on||g.got.has(t.id)||t.pos.distanceTo(g.sub.pos)>SPECIES[t.id].range*1.25)continue
        const q=this.ndc.copy(t.pos).project(g.cam)
        if(Math.abs(q.z)>1)continue
        const error=Math.hypot(x-(1+q.x)*VP.w/2,y-(1-q.y)*VP.h/2)
        if(error<best){this.extraFish=t;best=error}
      }
      if(this.extraFish){this.frame=this.idle=0;return}
    }
    this.directed=target;this.clickPoint=!target
    if(target)this.wrong=this.away=0
    else this.wrong++
  }
  private celebrate(){
    this.stop=.14;this.flash=.76;this.glance=1
    this.stars.hidden=false
    this.stars.animate?.([{opacity:1,scale:'.6'},{opacity:1,scale:'1.25',offset:.4},{opacity:0,scale:'1.5'}],{duration:760,fill:'forwards'})
    this.g.snd.play('scanok',.55,1.2)
    this.frame=0
  }
  private helped(){
    this.assisted=true
    this.g.hud.toast('協助中',false,1200)
  }
  fire(manual:boolean){
    const g=this.g, k=this.action||(manual&&g.ride?.optional?'release':''), d=g.dv, h=g.salvage?.h
    if(!k || this.opening || g.mode!=='dive'||g.paused||g.held||!g.inp.enabled||g.dv.pz.on)return
    if(!manual && !this.canHelp)return
    this.waiting=!manual
    this.action='';this.button.hidden=true;this.frame=0;this.oldAction=''
    if(manual){navigator.vibrate?.(15);g.snd.play('tap',.7)}
    else this.helped()
    this.idle=this.wrong=0
    if(g.voyage){g.voyage.use(manual)}else if(h){
      if(h.rigging){if(!manual)g.salvage!.autoHook=true;h.hook();g.snd.play('servo')}
      else {g.salvage!.fill(manual);g.snd.play('blow',.55)}
    }else if(d.c2?.cipher){
      d.c2.cipher.reply(k,manual)
    }else if(k==='scan'||k==='film'){
      if(!this.fish)return
      g.capture(this.fish,manual,k==='film')
      this.extraFish=this.framed=null
    }else if(k==='arm' && g.pick){
      g.grasp(g.pick.id,manual)
    }else if(k==='sonar'){
      g.transmit(manual)
    }else if(k==='drop'){
      this.launch=true
      if(manual)g.learn('drop')
    }else if(k==='jet'||k==='vent'){
      this.using=k;this.manualUse=manual;this.extra=0
    }
    this.directed=false;this.best=Infinity;this.demo=null;this.hand.hidden=true
    if(manual && !h && !this.using)this.celebrate()
    if(g.hud.fly||g.cl||g.voyage)this.paint(0)
  }
  get lifting(){return this.launch}
  // 使用關卡本來的可互動對象。同一個位置同時供瞄準、航線與點按判定使用。
  private select(){
    const g=this.g,d=g.dv,c=d.c2,s=g.sub,m=g.mission,h=g.salvage?.h,f=g.floe?.h
    if(g.voyage){
      const b=g.voyage
      if(!g.ride && !this.at.equals(b.target))this.frame=0
      this.goal=b.icon;this.at.copy(b.target);this.waypoint.copy(this.at);this.action=b.action
      this.busy=b.busy||!!b.action;this.ready=!!b.action
      this.distance=b.distance
      if(this.route[0]!==this.at)this.route=[this.at]
      return
    }
    let o=g.destination(), icon:Icon='sub', action:Action|''='', wait=false
    const home=o?.k==='s'
    this.fish=null
    if(m===0 && !home && !g.way && !g.requestPing){
      const next=this.survey.find(t=>t.on&&!g.got.has(t.id))
      if(next)o={p:next.pos,k:'o',txt:SPECIES[next.id].zh}
    }
    if(g.pick && !home && !g.way)o={p:g.pick.p,k:'o',txt:g.pick.zh}
    if(o)this.at.copy(o.p)
    if(c?.cine){this.at.copy(c.cine.look);wait=true}
    else if(f){
      icon=f.opening?'drop':f.cutting?'cut':f.pod?'beluga':'ice';wait=f.cutting
      if(f.cutting && !f.opening)this.at.copy(g.floe!.tip)
    }else if(h){
      icon=h.finale?'drop':h.rigging?'arm':'vent';wait=true
      if(!h.locks&&!h.finale&&!h.assisted&&!h.brake&&!h.held.includes(true) && (!h.running || h.gas[h.cue]<.54))action=h.rigging?'arm':'vent'
      if(h.running&&!action)icon='drop'
    }else if(c?.cipher){
      action=c.cipher.cue??'';icon=action||'buoy';wait=true
      this.at.copy(c.cipher.at)
    }else if(c?.tow){
      const a=c.dodge
      this.at.set(Math.sin(a)*6,Math.cos(a)*6,-10).applyQuaternion(g.cam.quaternion).add(s.pos)
      icon='dodge'
    }else if(g.cl){
      icon='drop'
      if(g.cl==='grab'||g.cl==='charge'){
        this.at.copy(g.life.squid.o.position);wait=true;icon='sonar'
        if(g.cl==='grab' && g.clT>1.2)action='sonar'
      }else if(g.cl==='fight'&&!g.dropped){
        wait=true;this.at.copy(g.life.whale.o.position)
        if(!g.pw&&!this.launch)action='drop'
      }else this.at.set(s.pos.x,-.7,s.pos.z-1)
    }else if(g.way && !home){icon='chart'}
    else if(m===0 && g.requestPing){
      if(!o)this.at.copy(g.ship.position)
      icon='sonar';wait=true
      if(g.sonarT>=2.2)action='sonar'
    }else if(d.bag.on && d.ventLesson){
      wait=true;icon='vent';this.at.copy(d.bag.p)
      if(!this.using)action='vent'
    }else if(home){icon=m===5?'ice':o?.txt==='上升流'?'wing':'ship'}
    else if(m===1&&g.step===0||m===8&&g.step===0)icon='wreck'
    else if(m===5&&g.step===2)icon='ice'
    else if(m===6)icon=o?.txt==='浮標'?'buoy':'wing'
    else if(m===7&&g.step>0)icon='ribs'
    else if(m===10){
      icon=c?.cur?.readyPing?'sonar':'buoy'
      if(c?.cur?.readyPing)action='sonar'
      wait=this.at.distanceTo(s.pos)<12
    }else if(g.pick){icon=action='arm';wait=true}
    else if(m===0||m===3||m===DAILY){
      const fish=g.life.targets.find(t=>t.on && t.pos===o?.p)
      if(fish && (!g.got.has(fish.id)||m===DAILY&&!d.scanNow||m===3&&g.step===1&&!d.shots.whaleshark) && (m!==DAILY||d.scanNow||d.fnow||!!d.day?.goals.some(q=>q.id==='film'&&q.sp===fish.id))){
        this.fish=fish
        const film=(m===3 && g.step===1)||(m===DAILY&&!d.scanNow)
        icon=film?'film':'scan'
        const range=SPECIES[fish.id].range*(film && m===3 ? .82:this.easy?1.3:1)
        const dist=s.pos.distanceTo(fish.pos)
        if(dist<range){
          this.framed=fish
          this.shutterUntil=this.time+(this.easy?2:0)
        }
        // 魚在範圍邊緣擺尾時，保留已對好的框，讓慢一拍的手也拍得到。
        if(dist<range || this.framed===fish && this.time<this.shutterUntil && dist<range+6){
          wait=true
          if(!g.shooting)action=film?'film':'scan'
        }
      }
    }
    if(m===DAILY&&!home&&!g.pick&&!g.way&&!this.fish){
      if(d.day?.goals[0].id==='shard' && d.shards<3)icon='shard'
      else icon='buoy'
    }
    if(!home&&!g.way&&!g.pick && (m===4||m===DAILY&&d.day?.goals[0].id==='relic'&&!this.fish) && !d.bag.on && o?.p){
      icon=o.txt==='文物'?'arm':'jet'
      if(d.jet.m?.p===o.p && s.pos.distanceTo(o.p)<6.2){
        wait=true;if(!this.using)action='jet'
      }
    }
    if(!action && !home && (m===1&&g.step>0||m===2&&!g.cl||m===5&&g.step===1||m===7&&g.step===0||m===8&&g.step===1))icon='arm'
    if(!o && !f && !h && !g.requestPing && !g.cl && !c?.tow && !c?.cine){
      wait=true
      if(m===9 && c?.cur && c.cur.settle>=0)this.at.copy(c.cur.at)
      else if(!this.key)this.at.copy(g.ship.position)
      icon='cam'
    }
    if(c?.cur instanceof Stern && o?.txt==='' && s.pos.distanceTo(c.cur.at)<6.3)wait=true
    const bonus=this.extraFish
    if(bonus){
      if(!bonus.on || g.pick || g.cl || g.way || this.idle>=6 ||
        s.pos.distanceTo(bonus.pos)>SPECIES[bonus.id].range*1.5)this.extraFish=null
      else{
        this.fish=bonus;this.at.copy(bonus.pos)
        icon=action=m===3?'film':'scan';wait=true
      }
    }
    if(this.busy!==wait)this.recal=0
    this.goal=icon;this.action=action;this.busy=wait
    this.distance=f&&!f.cutting?f.distance:this.at.distanceTo(s.pos)
    this.ready=!!action
  }
  // 採樣碰撞場，夾在目標附近的實體只需到達可操作距離。保留已選的繞行側，避免船頭反覆換邊。
  private plan(dt:number){
    const g=this.g,p=g.sub.pos
    while(this.route.length>1 && p.distanceTo(this.route[0])<1.5)this.route.shift()
    if((this.recal-=dt)>0 && this.route.length && this.waypoint.distanceTo(this.at)<1){
      // 側推或被洋流帶偏時立刻重算。
      if(this.busy||g.floe||g.salvage||g.dv.c2?.tow||g.dv.c2?.cine)return
      const v=this.temp.subVectors(this.route[0],this.planStart)
      const delta=this.look.subVectors(p,this.planStart)
      if(delta.addScaledVector(v,-delta.dot(v)/(v.lengthSq()||1)).lengthSq()<.04 &&
         this.waypoint.distanceToSquared(this.at)<.04 && g.mission!==5)return
    }
    this.planStart.copy(p)
    // 每日海拱跟拍的魚群會在礁壁前轉向，縮短沿用舊直線的時間。
    this.recal=g.mission===DAILY && g.dv.day?.zone==='arch' && this.fish ? .14 : .35
    this.waypoint.copy(this.at)
    const path=this.route=[this.at] as Vector3[]
    if(g.floe||g.salvage||g.dv.c2?.cine||g.dv.c2?.tow||this.busy)return
    const zone=g.dv.c2?.cur
    // 先從冰棚下穿到開口中心，才向水面升起。
    if(g.mission===5 && g.step===2 && p.y<-7 && this.at.y>-6 && Math.hypot(p.x-this.at.x,p.z-this.at.z)>5)
      path.unshift(V(this.at.x,Math.min(p.y,-13),this.at.z))
    if(zone instanceof Stern)zone.passage(p,this.at,path)
    const reach=this.fish?SPECIES[this.fish.id].range*(this.goal==='film'&&g.mission===3 ? .8:this.easy?1.28:.98):
      (g.mission===8 && g.step===1 || this.goal==='shard') ? 5.2 : g.mission===7 && g.step===0 ? 5.3 : g.mission===2 && !g.cl && g.step===1 ? (this.easy?7:4.8) : 3
    const probe=this.temp
    let from=p
    for(let i=0;i<path.length && path.length<22;i++){
      const b=path[i],len=b.distanceTo(from)
      let hit=false
      for(let j=1;j<len-(b===this.at?reach-.75:0);j+=1){
        probe.lerpVectors(from,b,j/len)
        if(g.clearance(probe)>=(this.goal==='ribs'?1.62:1.85))continue
        const center=probe.clone(),side=V(from.z-b.z,0,b.x-from.x).normalize()
        if(!side.lengthSq())side.x=1
        let best=Infinity, pick:Vector3|undefined
        for(const r of [5,9,15,24,35]){
          for(const dir of [V(0,1,0),side,side.clone().negate(),V(0,-1,0),V(1,1,0),V(-1,1,0),V(0,1,1),V(0,1,-1)]){
            const a=center.clone().addScaledVector(dir,r)
            if(a.y>-.8||a.distanceTo(from)<2||g.clearance(a)<2.3 || path.some(q=>q!==b && q.distanceToSquared(a)<4))continue
            const cost=a.distanceTo(from)+a.distanceTo(b)
            if(cost>=best)continue
            let ok=true
            for(let k=1,l=a.distanceTo(from);k<l;k++)if(g.clearance(probe.lerpVectors(from,a,k/l))<1.7){ok=false;break}
            if(ok){best=cost;pick=a}
          }
          if(pick)break
        }
        if(pick){path.splice(i,0,pick);hit=true}
        break
      }
      if(hit)i--;else from=b
    }
  }
  update(dt:number,c:{surge:number;sway:number;dx:number;dy:number}){
    const g=this.g,s=g.sub,p=s.pos,I=g.inp,D=g.dv,C=D.c2,h=g.salvage?.h,f=g.floe?.h
    if(g.voyage){
      this.time+=dt;this.flash-=dt
      this.select()
      const b=g.voyage,k=b.index+'/'+b.action+'/'+b.busy
      if(k!==this.key){
        if(this.auto)this.waiting=true
        this.auto=this.directed=this.clickPoint=false
        this.key=k;this.best=b.distance;this.idle=this.away=this.wrong=this.frame=0
      }
      if(g.ride && this.waiting && (I.touching||this.directed||this.clickPoint)){
        this.waiting=false;this.idle=0
      }
      const dx=this.marker.x-VP.w/2,dy=VP.h*.68-this.marker.y
      const dot=(dx*c.sway+dy*c.surge)/(Math.hypot(dx,dy)*Math.hypot(c.sway,c.surge)||1)
      const tap=this.directed||!!I.point&&!I.point.drag&&this.heldTarget
      const forward=tap||dot>(this.easy?.32:.73)
      const finger=I.point
      if(finger?.stick && !forward && !c.surge && !c.sway && !this.action &&
          (finger.drag || Math.hypot(finger.x-(g.s.leftHand?VP.w-108:108),finger.y-VP.h+86)<68)){
        this.idle=0;this.auto=this.clickPoint=false;return
      }
      if(!this.opening&&!b.busy)this.idle+=dt
      if(b.distance<this.best-.35 && forward && !this.auto){this.best=b.distance;this.idle=0}
      // 新動作先重播。第一次仍不會時只帶過這一步，等待下一次真實輸入。
      const delay=(this.action ? !this.helpedBefore : g.ride && !g.s.lab.pilot) ? 24 : 10
      if(this.action && this.canHelp && this.idle>=delay)this.fire(false)
      if(this.busy||this.opening){c.surge=c.sway=0;return}
      if(this.easy && !this.waiting && !this.auto && !forward && this.idle>=delay){
        this.auto=true;this.helped()
      }
      if(this.auto||forward||this.easy && !this.waiting && this.idle>=6 && (I.touching||this.clickPoint)){
        const v=this.temp.subVectors(b.target,b.light)
        const pace=this.auto||forward?1:.35
        // 先柔和修正航向，不把逆推當成玩家已學會引路。
        if(!this.auto&&!forward)b.correcting=true
        const r=Math.hypot(v.x,v.z)||1
        c.surge=-v.z/r*pace;c.sway=v.x/r*pace
      }else if(!I.point?.drag && (I.point||this.clickPoint)){
        c.surge=clamp((VP.h*.7-(I.point?.y??this.pressY))/100,-1,1)
        c.sway=clamp(((I.point?.x??this.pressX)-VP.w/2)/140,-1,1)
      }
      if(!this.auto&&!forward&&this.idle<6){c.surge*=.21;c.sway*=.21}
      return
    }
    if(f)f.precise=!this.easy
    const entering=this.opening
    this.time+=dt;this.glance-=dt;this.flash-=dt
    if(entering&&!this.opening)g.snapCam=true
    if(I.touching || this.touchId>=0 || g.floe?.drawing){
      if(this.waiting)this.idle=this.away=0
      this.waiting=false;this.auto=false
    }
    this.select()
    const d=this.distance
    // 到了操作點才開始算等待時間，不能把長途移動算成已看過示範。
    if(this.action && !this.offered && !C?.cipher)this.idle=0
    this.offered=!!this.action
    const key=[g.step,g.cl,g.got.size,D.picked,D.shards,D.found.length,f?.index,f?.cutting,!!f?.opening,h?.attached,h?.tested,!!h?.finale,g.requestPing,!!g.way,g.s.lab.dodge].join('/')
    if(key!==this.key){
      if(this.key && this.auto)this.waiting=true
      if(this.key && !this.opening && this.flash<=0 && !this.waiting && (!f || !f.cutting || f.opening))this.celebrate()
      this.reverse=0;this.key=key;this.best=this.last=Infinity;this.idle=this.wrong=this.away=this.recal=0
      this.auto=this.clickPoint=this.directed=false;this.frame=0
    }
    if(!C?.cine && !f?.opening && !h?.finale){
      this.idle+=dt
      const progress=f?.cutting?-Math.abs(f.arc):h?.running?-h.y:d
      if(progress<this.best-(f?.cutting ? .1:.45) && (!this.busy||!!f||!!h||!Number.isFinite(this.best))){
        this.best=progress
        if(!this.auto && !g.descending && (f || h || s.vel.lengthSq()>.15))this.idle=0
      }
      if(d>this.last+.01&&!this.busy)this.away+=dt
      else if(d<this.last-.01)this.away=0
      if(this.away>=3 || f && f.errors>=2)this.wrong=2
    }
    // 逆推時仍由玩家掌舵，持續遠離則減速，鬆手後不會越漂越遠。
    this.last=d
    if(this.using){
      this.extra+=dt
      if(this.using==='jet' ? !D.jet.m||D.jet.m.dig>=1 : this.extra>.55){
        this.using='';if(this.manualUse)this.celebrate()
      }
    }
    if(!C?.cipher && !f && !h){
      s.lamp=!(C?.cur?.dark||C?.cur?.night||g.mission===10||g.mission===1&&g.life.sharkMood>.4||!g.pw)
      if(C?.can)C.wings.on=C.inS && !C.cur?.fold
    }
    if(this.canHelp && !this.auto && !this.busy && (this.idle>=6||this.away>=6)){
      this.auto=true;this.helped()
    }
    if(this.canHelp && this.idle>=(this.helpedBefore?20:24)-1e-6){
      if(this.action)this.fire(false)
      else if(f?.cutting&&!f.opening){f.assist(true);this.waiting=true;this.helped();this.idle=0}
    }
    if(this.ready){
      this.directed=this.clickPoint=false;this.auto=false
    }
    if(!this.canHelp)this.auto=false
    this.plan(dt)
    const finger=I.point, drag=finger?.stick && (finger.drag || !this.heldTarget && Math.hypot(finger.x-(g.s.leftHand?VP.w-108:108),finger.y-VP.h+86)<68)
    const input=!!(c.surge||c.sway)
    const dx=this.marker.x-VP.w/2,dy=VP.h*.68-this.marker.y
    const dot=(dx*c.sway+dy*c.surge)/(Math.hypot(dx,dy)*Math.hypot(c.sway,c.surge)||1)
    this.reverse=input && dot<-.4 && !this.busy ? this.reverse+dt : 0
    const correcting=this.easy && this.reverse>=6
    if(correcting){this.auto=true;if(this.reverse-dt<6)this.helped()}
    const follow=this.auto||this.directed||!!finger&&!drag&&this.heldTarget||input&&dot>(this.easy ? .38:.83)
    if(C?.tow){
      if(this.auto||this.directed||follow){c.surge=Math.cos(C.dodge);c.sway=Math.sin(C.dodge)}
      return
    }
    if(f){
      if(follow){const speed=this.auto&&this.idle<8 ? .65:1
        c.surge=f.dz/Math.max(1,d)*speed;c.sway=f.dx/Math.max(1,d)*speed}
      else if(finger&&!drag || this.clickPoint){
        c.surge=clamp((VP.h*.7-(finger?.y??this.pressY))/80,-1,1)
        c.sway=clamp(((finger?.x??this.pressX)-VP.w/2)/120,-1,1)
      }
      if(this.auto)f.assisted=true
      return
    }
    if(h||C?.cine||C?.cipher)return
    const v=this.velocity.setScalar(0), toward=this.route[0]??this.at
    if(!this.busy && !g.shooting && !g.descending){
      const speed=clamp(9+d*.18,10,46)
      if(follow || this.launch){
        const pace=this.auto ? clamp((this.idle-5)*.46,.32,2.1) : input?Math.min(1,Math.hypot(c.surge,c.sway)):1
        v.subVectors(toward,p).setLength(Math.min(speed*pace,p.distanceTo(toward)*4))
      }else if(input){
        v.set(c.sway,c.surge,0).applyQuaternion(g.cam.quaternion).multiplyScalar(this.easy && dot<-.4 ? (this.away>1 ? .8:4):9)
      }else if(finger&&!drag||this.clickPoint){
        // 長按繼續朝指尖游，輕點則只游到當時選定的位置。
        if(finger)this.ray(finger.x,finger.y)
        v.subVectors(this.point,p).clampLength(0,10)
        if(v.length()<1)this.clickPoint=false
      }
      if(!this.auto && follow && !this.learnedMove && d<this.lastDist-.01 && s.vel.dot(v)>1){
        this.learnedMove=true;this.celebrate()
      }
    }
    this.lastDist=d
    if(g.way&&p.distanceTo(g.way)<6)g.way=null
    if(v.lengthSq() && this.easy){
      const q=this.temp.copy(v).normalize().multiplyScalar(Math.min(2.2,p.distanceTo(toward))).add(p)
      const gap=g.clearance(q)
      if(gap<2){
        const normal=this.look.setScalar(0)
        for(const a of ['x','y','z'] as const){
          q[a]+=.6;const hi=g.clearance(q);q[a]-=1.2;normal[a]=hi-g.clearance(q);q[a]+=.6
        }
        normal.normalize();v.addScaledVector(normal,Math.max(0,-v.dot(normal))+(2-gap)*1.2)
      }
    }
    v.y=Math.min(v.y,Math.max(0,-.65-p.y)*5)
    s.drive=v
    const facing=this.temp.subVectors(this.at,p)
    if(facing.lengthSq()>.1){
      const angle=Math.atan2(-facing.x,-facing.z)-s.yaw
      const k=this.opening?1:1-Math.exp(-dt*(this.away>3?5:3))
      s.ty=s.yaw+=Math.atan2(Math.sin(angle),Math.cos(angle))*k
      s.tp=s.pitch+=(clamp(Math.asin(clamp(facing.y/facing.length(),-1,1)),-1.12,1.12)-s.pitch)*k
      s.yv=s.pv=0
    }
    c.surge=clamp(v.length()/10);c.sway=c.dx=c.dy=0
  }
  get moved(){return this.learnedMove}
  camera(p:Vector3,look:Vector3){
    const g=this.g,s=g.sub
    if(g.voyage||g.dv.c2?.cine||g.dv.c2?.tow||g.salvage?.h.finale)return false
    if(g.floe?.h.cutting){
      // 保持圓心不動，拉回原焦距後手指正好落在冰縫上。
      if(this.opening && !g.floe.h.opening)p.y+=this.zoomIce
      return false
    }
    const k=this.opening ? 1-(g.mission===0?smooth(0,.36,this.time):smooth(.8,2.9,this.time)) : .35*Math.max(0,Math.sin(Math.PI*Math.max(0,this.glance)))
    if(!g.salvage&&!g.floe){
      const front=this.temp.subVectors(this.at,s.pos).normalize()
      const q=this.special.set(0,0,-1).applyQuaternion(s.o.quaternion)
      p.copy(s.pos).addScaledVector(q,-7.6);p.y+=g.view?4.7:2.1
      look.copy(s.pos).addScaledVector(q,5);look.y+=1
      if(g.mission===7||g.mission===8||g.mission===9){
        const side=this.look.set(-q.z,0,q.x).normalize()
        p.addScaledVector(side,3.3).addScaledVector(q,1.4)
        look.addScaledVector(side,.8)
      }
      if(this.fish){
        // 偏肩構圖，艇身在左，魚群在右。取景方向跟隨魚，不改動航向或碰撞。
        const side=this.look.set(-front.z,0,front.x).normalize()
        p.addScaledVector(side,5.6)
        look.lerpVectors(s.pos,this.at,.52);look.y+=.55
      }
      if(k>0){
        const eye=this.look.copy(this.at).addScaledVector(front,-Math.min(10,Math.max(5,this.distance*.45)))
        eye.y+=1.5
        p.lerp(eye,this.opening?k:Math.min(k,2/Math.max(1,this.distance)));look.lerp(this.at,k)
      }
      if(s.roof)p.y=Math.min(p.y,s.roof(p.x,p.z)-.7)
    }else if(k>0){
      const eye=this.special.copy(p).sub(this.at).setLength(g.salvage?5:8).add(this.at)
      p.lerp(eye,k);look.lerp(this.at,k)
    }
    return true
  }
  // 特殊場景在物理更新後才換孔位或浮袋，當格重取目標再投影。
  refreshRig(){
    const last=this.goal
    this.select()
    if(last!==this.goal || this.waypoint.distanceToSquared(this.at)>4)this.frame=0
  }
  hideRoute(){
    this.mark.hidden=this.trail.hidden=this.halo.hidden=this.hand.hidden=true
    for(const dot of this.options)dot.hidden=true
    this.demo=null
  }
  // 固定長度的兩層裁切，移動內層決定可見長度，不改 SVG 路徑或元素尺寸。
  private segment(i:number,a:Point,b:Point){
    let line=this.segments[i]
    if(!line){
      const outer=node('i',''),inner=node('b','')
      outer.append(inner);this.trail.append(outer)
      line=this.segments[i]={outer,inner}
    }
    const dx=b.x-a.x,dy=b.y-a.y
    line.outer.style.opacity='1'
    line.outer.style.transform='translate('+a.x+'px,'+a.y+'px) rotate('+Math.atan2(dy,dx)+'rad)'
    line.inner.style.transform='translateX(calc(-100% + '+Math.hypot(dx,dy)+'px))'
  }
  private place(q:Point & {behind:boolean}, sub:Point & {behind:boolean}, radius:number){
    const g=this.g,p=g.sub.pos
    const m=pin(q.x,q.y,q.behind,!!g.s.leftHand,sub.behind?undefined:sub,radius)
    const id=this.key+this.goal+(this.fish?.id??'')
    const dt=this.time-this.pinTime
    const same=id===this.pinKey && dt<.31 && (m.edge===null)===(this.marker.edge===null)
    if(m.edge===null){
      // 只平滑避讓量，正常投影不延遲。切成箭頭時仍以同一條垂線為準。
      const base=q.y-radius-37, lift=Math.max(0,base-m.y)
      if(!same)this.lift=this.liftFrom=this.liftTo=lift
      if(Math.abs(this.liftTo-lift)>1){
        if(this.time-this.liftStart>=.22 || !same || lift===0 || !this.liftTo){
          this.liftFrom=this.lift;this.liftStart=this.time
        }
        this.liftTo=lift
      }
      this.lift=this.liftFrom+(this.liftTo-this.liftFrom)*smooth(0,.22,this.time-this.liftStart)
      if(!m.small)m.y=Math.max(104,base-this.lift)
      else if(lift>0)m.y=Math.max(m.y,base-this.lift)
    }
    // 換站時鏡頭會先轉向新目標，等鏡頭和航向都停穩才抑制浮動。
    const dir=g.cam.getWorldDirection(this.temp)
    const still=g.cam.position.distanceToSquared(this.lastCamera)<(.1*dt)**2 &&
      dir.distanceToSquared(this.lastDirection)<(.01*dt)**2 && p.distanceToSquared(this.lastPos)<(.08*dt)**2 &&
      Math.abs(g.sub.yaw-this.lastYaw)+Math.abs(g.sub.pitch-this.lastPitch)<.01*dt
    if(same && !this.covered && still && (g.mission===0 || Math.abs(this.marker.x-q.x)<1.8 && this.marker.y<q.y)){
      const dx=m.x-this.marker.x,dy=m.y-this.marker.y
      const k=Math.min(1,3.95*dt/(Math.hypot(dx,dy)||1))
      m.x=this.marker.x+dx*k;m.y=this.marker.y+dy*k
      if(m.y<104)m.small=true
    }
    if(!sub.behind && Math.abs(m.x-sub.x)<VP.h*.2+32 && Math.abs(m.y-sub.y)<VP.h*.16+47)m.small=true
    if(Math.abs(m.x-(g.s.leftHand?VP.w-108:108))<92)m.y=Math.min(m.y,VP.h-173)
    if(Math.abs(m.x-this.actionX)<87)m.y=Math.min(m.y,this.actionY-87)
    this.lastDirection.copy(dir);this.lastCamera.copy(g.cam.position)
    this.lastYaw=g.sub.yaw;this.lastPitch=g.sub.pitch
    this.lastPos.copy(p);this.pinTime=this.time;this.pinKey=id
    return this.marker=m
  }
  paint(dt:number){
    const g=this.g,h=g.salvage?.h,f=g.floe?.h, {w,h:H}=VP
    for(const school of this.guides){
      if(school.target===(School.photo??this.fish))school.showGuide(g.cam,H)
    }
    this.nextTone-=dt
    const scene=g.cl==='charge'||g.cl==='escape'||((g.cl==='grab'||g.cl==='fight')&&!this.action)
    const covered=this.opening||!!g.voyage?.busy||g.descending||g.shooting||!!g.hud.fly||!!g.dv.c2?.cine||!!f?.cutting||!!h?.finale||scene
    if((this.frame-=dt)>1e-6 && this.oldIcon===this.goal && covered===this.covered && this.oldAction===(this.opening?'':g.ride?.optional?'release':this.action))return
    this.frame=.05
    if(covered!==this.covered)this.pinKey=''
    this.covered=covered
    if(g.voyage)g.hud.hud.classList.toggle('moonShow',covered)
    g.hud.putStick()
    const project=(v:Vector3)=>{
      const q=this.ndc.copy(v).project(g.cam),behind=q.z>1||q.z< -1
      const x=w*.5+clamp(q.x,-30,30)*w*(behind?-.5:.5), y=H*.5+clamp(q.y,-30,30)*H*(behind ? .5:-.5)
      return {x,y,behind}
    }
    const q=project(this.at),sub=project(g.sub.pos)
    const near=this.ready||this.distance<7
    const radius=this.fish?38:31
    const m=this.place(q,sub,radius)
    this.raw=q
    const active=!this.opening
    g.hud.hud.classList.toggle('intro',!active)
    const daily=g.mission===DAILY?g.dv.day:null
    // 每日可能同時有幾個採集點，只有目前要去的那一個接上光路。
    let shown=0
    if(daily && !covered && active && !this.busy && this.goal!=='ship'){
      for(const o of g.objs){
        if(o.p.equals(this.at) || o.k==='s')continue
        const t=project(o.p)
        if(t.behind || t.x<180 || t.x>w-180 || t.y<105 || t.y>H-70 ||
           Math.hypot(t.x-m.x,t.y-m.y)<80)continue
        const dot=this.options[shown++]
        dot.hidden=false
        dot.style.transform='translate('+Math.round(t.x)+'px,'+Math.round(t.y)+'px)'
        if(shown===this.options.length)break
      }
    }
    for(;shown<this.options.length;shown++)this.options[shown].hidden=true
    const n=g.mission
    const icons:Icon[]=g.ride?steps[g.ride.deep?18:17]:g.moon?steps[16]:f?steps[f.pod?15:14]:daily?[
      daily.goals[0].id==='relic'?'jet':daily.goals[0].id==='shard'?'shard':'buoy',
      daily.goals[1].id==='film'?'film':'fish','ship'
    ]:n===4 && this.goal==='ship'?['jet','arm','ship']:steps[n]
    const phase=g.voyage?g.voyage.stage:f?(f.opening?2:f.cutting?1:0):h?(h.rigging?0:h.running && this.action!=='vent'?2:1):
      n===11?(this.action==='lamp'?2:this.action==='sonar'?1:0):this.goal==='ship'||this.goal==='drop'?2:
      n===0?Number(g.requestPing):n===2?Number(!!g.cl):
      n===10?Number(this.goal==='sonar'):daily?Number(g.dv.scanNow||!!this.fish):
      n===4?Number(this.goal==='arm')+2*Number(this.goal==='vent'):
      n===6&&g.step!==2?Number(this.goal==='buoy'):
      n===1||n===7?Number(g.step>0):n===9&&g.step!==2?Number(!!g.dv.c2?.tow):Math.min(2,g.step)
    // 同一格依目前動作更新。
    const current=this.action||this.goal
    // 只在跨階段時打勾，重複的操作仍顯示在當前格。
    const next=g.voyage?phase:f?(f.opening?2:f.cutting?1:0):h?(h.rigging?0:h.running?2:1):
      n===11?Math.floor(g.step/2):n===10?Math.floor(g.step/2):n===4?(g.dv.bag.on?2:Number(g.dv.found.length>0)):
      n===6?Number(g.step>0)+Number(g.step>1):phase
    const activeStep=this.stage=Math.min(2,Math.max(this.stage,next))
    const count=n===10?g.step+'/5':n===11?g.step+'/6':n===6?g.dv.picked+'/4':
      n===0||n===3?Math.min(n===0?4:3,n===0?g.need.filter(id=>g.got.has(id)).length:Object.keys(g.dv.shots).length)+'/'+(n===0?4:3):''
    if(this.strip.dataset.count!==count)this.strip.dataset.count=count
    const st=icons.join()+activeStep+current
    if(st!==this.oldStep){
      this.oldStep=st
      this.strip.innerHTML=icons.map((v,i)=>'<i class="'+(i<activeStep?'checked':i===activeStep?'next':'')+'">'+IC[i===activeStep?current:v]+'</i>').join('')
    }
    if(this.oldIcon!==this.goal){this.oldIcon=this.goal;this.icon.innerHTML=IC[this.goal]}
    const range=Math.round(this.distance)+' m'
    if(!covered && range!==this.oldRange){this.range.textContent=range;this.oldRange=range}
    this.mark.style.transform='translate('+m.x+'px,'+m.y+'px)'
    this.mark.classList.toggle('compact',m.small)
    const settle=g.dv.c2?.cur?.settle??-1
    this.mark.classList.toggle('listening',settle>=0&&n!==11)
    if(settle>=0&&n!==11)this.mark.style.setProperty('--wait',Math.round(settle*360)+'deg')
    this.mark.classList.toggle('tail',m.edge===null)
    if(this.arrow.hidden!==(m.edge===null))this.arrow.hidden=m.edge===null
    if(m.edge!==null)this.arrow.style.transform='rotate('+(m.edge+Math.PI)+'rad)'
    this.mark.classList.toggle('close',near)
    this.mark.classList.toggle('prompt',this.idle>=3 || this.wrong>=2)
    this.halo.classList.toggle('framing',!!this.fish&&near)
    const hideHalo=covered||m.edge!==null
    if(this.halo.hidden!==hideHalo)this.halo.hidden=hideHalo
    if(this.mark.hidden!==covered)this.trail.hidden=this.mark.hidden=covered
    if(!covered){
      this.halo.style.transform='translate('+q.x+'px,'+q.y+'px) scale('+(near||this.fish?1:.65)+')'
      let start:Point={x:clamp(sub.x,25,w-25),y:clamp(sub.y,50,H-18)},n=0
      for(const b of this.route){
        if(b===this.at)break
        const t=project(b)
        if(!t.behind && t.x>0&&t.x<w&&t.y>0&&t.y<H){this.segment(n++,start,t);start=t}
      }
      // 光路從艇身到目標外緣，標記只用朝下的尾尖，不另拉指示線。
      const end=m.edge===null?q:m,dx=end.x-start.x,dy=end.y-start.y
      const stop=m.edge===null?radius*1.32:15
      const k=Math.max(0,1-stop/(Math.hypot(dx,dy)||1))
      this.segment(n++,start,{x:start.x+dx*k,y:start.y+dy*k})
      for(;n<this.segments.length;n++)this.segments[n].outer.style.opacity='0'
      this.trail.classList.toggle('bright',this.auto||this.away>=3||this.idle>=3)
    }
    this.stars.hidden=this.flash<=0
    const a=active&&!g.voyage?.busy?this.action:''
    const optional=!!g.ride?.optional
    const display=optional?'release':a
    if(display!==this.oldAction || this.button.classList.contains('optional')!==optional){
      this.oldAction=display;this.button.hidden=!display
      this.button.classList.toggle('optional',optional)
      if(display){
        this.button.innerHTML=IC[display];this.button.dataset.action=display;this.button.setAttribute('aria-label',labels[display])
        this.button.animate?.([{scale:'.7'},{scale:'1.1'},{scale:'1'}],{duration:280})
      }
    }
    this.demo=!covered&&(this.idle>=3||this.wrong>=2||this.auto||a&&!this.helpedBefore||!a&&!this.learnedMove&&!this.directed&&!g.inp.touching)&&(!this.busy||a)
      ?a?{x:this.actionX,y:this.actionY}:m:null
    this.hand.hidden=!this.demo
    if(this.demo){
      const side=m.x>w-80?54:-54
      this.hand.style.transform='translate('+this.demo.x+'px,'+this.demo.y+'px)'+(this.demo===m?' rotate('+side+'deg)':'')
    }
    this.hand.classList.toggle('slow',this.slow)
    if(this.nextTone<=0 && !covered && active&&!this.busy&&this.distance<45){
      this.nextTone=.35+this.distance*.045;g.snd.play('tick',.18,1.5-this.distance*.012)
    }
  }
}
