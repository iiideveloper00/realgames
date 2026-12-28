import { Stern } from './stern'
import type { Game } from './game'
import type { Target } from './creatures'
import { clamp, DAILY, smooth, SPECIES } from './config'
import { HAND, IC } from './hud'
import { V, VP } from './util'
import type { Vector3 } from 'three'

type Icon = keyof typeof IC
const labels = { scan:'拍照', arm:'機械臂', sonar:'聲納', lamp:'回應燈號', vent:'浮袋', jet:'沖沙', drop:'上浮', film:'跟拍' }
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
  ['arm','vent','drop'],['arm','vent','drop'],['ice','cut','drop'],['beluga','cut','drop']
]

// 座標是圖示中心。預留圖示下方的距離、尾尖與光圈，頂端放不下就往兩側找。
type Point={x:number;y:number}
export function pin(x:number,y:number,behind:boolean,left:boolean,sub?:Point,photo=false,r=39) {
  const {w,h}=VP, dx=x-w/2,dy=y-h/2
  const off=behind || x<38 || y<38 || x>w-38 || y>h-38
  const k=Math.min((w/2-60)/Math.max(1,Math.abs(dx)),(h/2-62)/Math.max(1,Math.abs(dy)))
  const ax=off?w/2+dx*k:x, ay=off?h/2+dy*k:y-r-64
  let bx=0,by=0,cost=Infinity
  function tryAt(u:number,v:number){
    u=Math.round(clamp(u,60,w-60));v=Math.round(clamp(v,54,h-60))
    if(Math.abs(u-w/2)<112)v=Math.max(v,104)
    if(u<238 || u>w-112)v=Math.max(v,112)
    if(Math.hypot(u-(left?w-108:108),v-h+86)<98 ||
       Math.hypot(u-(left?76:w-76),v-h+74)<96)return
    if(photo && Math.abs(u-w/2)<211)return
    const target=!off && Math.abs(u-x)<r+43 && v>y-r-56 && v<y+r+34
    const hull=sub && Math.abs(u-sub.x)<h*.205+42 && v>sub.y-h*.16-56 && v<sub.y+h*.16+32
    const far=!off && (u-x)**2+(v-y)**2>154**2
    const score=(u-ax)**2+(v-ay)**2+(off?0:1.5*(v-y)**2)+(far?1e5:0)+(target?1e7:0)+(hull?1e7:0)
    if(score<cost){cost=score;bx=u;by=v}
  }
  tryAt(ax,ay)
  if(bx!==Math.round(ax) || by!==Math.round(ay) || cost>=1e7){
    for(const side of [-1,1]){
      for(const u of [ax,ax+side*(r+46),w/2+side*114,(sub?.x??ax)+side*(h*.205+43),w/2+side*214,side<0?61:w-61]){
        tryAt(u,ay);tryAt(u,y-18);tryAt(u,106);tryAt(u,h-64)
        if(y<106)tryAt(u,y+r+36)
      }
    }
  }
  const small=Math.hypot(bx-x,by-y)<80 || !!sub && Math.hypot(bx-sub.x,by-sub.y)<80 ||
    !off && !!sub && Math.hypot(x-sub.x,y-sub.y)<80
  return {x:bx,y:by,edge:off?Math.atan2(dy,dx):null,small}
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
  private trail=node('div','current','<svg><path/></svg>')
  private stars=node('div','reward','✦ ✓ ✦')
  private lastUI=''
  private photo=false
  private frame=0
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
  private waypoint=V()
  private recal=0
  private busy=false
  private learnedMove=false
  private lastDist=0
  private extra=0
  private ready=false
  private launch=false
  private touchId=-1
  private waiting=false
  private survey:Target[]=[]
  get canHelp(){return this.easy && !this.waiting && !this.g.inp.touching && this.touchId<0 && !this.g.floe?.drawing}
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
  get opening(){return this.time<3}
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
    this.g.hud.so=null;this.frame=0
  }
  reset(){
    this.nextTone=this.lastDist=this.recal=0
    this.oldAction=this.oldStep='';this.demo=null
    this.time=this.glance=this.flash=this.stop=this.wrong=this.idle=this.away=this.extra=0
    this.waiting=false
    // 從礁頭、淺層魚群到礁坡。每一站用真正的生物位置，原有快門距離不變。
    const {life,mission}=this.g
    this.survey=[]
    life.reefStop=null
    if(mission===0){
      const reef=life.schools.find(s=>s.target.id==='angelfish')!, shoal=life.schools[0]
      reef.move(reef.come=V(-3,-9,-29))
      shoal.move(shoal.come=V(25,-4,-53))
      life.reefStop=V(-16,-21,-69)
      life.turtle0.o.position.copy(life.reefStop)
      this.survey=[reef.target,shoal.target,life.targets.find(t=>t.pos===life.turtle0.o.position)!]
    }
    this.best=this.last=Infinity
    this.key=this.action=this.using=''
    this.fish=this.extraFish=this.framed=null;this.ready=this.auto=this.assisted=this.learnedMove=this.launch=false
    this.route=[];this.at.copy(this.g.sub.pos);this.layout();this.cancel()
    this.button.hidden=this.hand.hidden=this.halo.hidden=this.stars.hidden=true
    for(const dot of this.options)dot.hidden=true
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
    const target=Math.hypot(x-this.marker.x,y-this.marker.y)<48 ||
      (this.marker.edge===null && Math.hypot(x-this.raw.x,y-this.raw.y)<52)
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
       !g.dv.c2?.tow && !g.floe && !g.salvage && !this.using && !g.requestPing && !g.dv.bag.on){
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
    const g=this.g, k=this.action, d=g.dv, h=g.salvage?.h
    if(!k || this.opening || g.mode!=='dive'||g.paused||g.held||!g.inp.enabled||g.dv.pz.on)return
    if(!manual && !this.canHelp)return
    this.waiting=!manual
    this.action='';this.button.hidden=true;this.frame=0;this.oldAction=''
    if(manual){navigator.vibrate?.(15);g.snd.play('tap',.7)}
    else this.helped()
    this.idle=this.wrong=0
    if(h){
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
    if(g.hud.fly)this.paint(0)
  }
  get lifting(){return this.launch}
  // 使用關卡本來的可互動對象。同一個位置同時供瞄準、航線與點按判定使用。
  private select(){
    const g=this.g,d=g.dv,c=d.c2,s=g.sub,m=g.mission,h=g.salvage?.h,f=g.floe?.h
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
    if(!home&&!g.way&&!g.pick && (m===4||m===DAILY&&d.day?.zone==='relic') && !d.bag.on && o?.p){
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
    if((this.recal-=dt)>0 && this.route.length && this.waypoint.distanceTo(this.at)<1)return
    this.recal=.35;this.waypoint.copy(this.at)
    const path=this.route=[this.at] as Vector3[]
    if(g.floe||g.salvage||g.dv.c2?.cine||g.dv.c2?.tow||this.busy)return
    const zone=g.dv.c2?.cur
    if(zone instanceof Stern)zone.passage(p,this.at,path)
    const reach=this.fish?SPECIES[this.fish.id].range*(this.goal==='film'&&g.mission===3 ? .8:this.easy?1.28:.98):
      g.mission===8 && g.step===1 ? 5.2 : g.mission===7 && g.step===0 ? 5.3 : g.mission===2 && !g.cl && g.step===1 ? (this.easy?7:4.8) : 3
    const probe=this.temp
    let from=p
    for(let i=0;i<path.length && path.length<22;i++){
      const b=path[i],len=b.distanceTo(from)
      let hit=false
      for(let j=1;j<len-(b===this.at?reach-.75:0);j+=1){
        probe.lerpVectors(from,b,j/len)
        if(g.clearance(probe)>=1.85)continue
        const center=probe.clone(),side=V(from.z-b.z,0,b.x-from.x).normalize()
        if(!side.lengthSq())side.x=1
        let best=Infinity, pick:Vector3|undefined
        for(const r of [5,9,15,24,35]){
          for(const dir of [V(0,1,0),side,side.clone().negate(),V(0,-1,0)]){
            const a=center.clone().addScaledVector(dir,r)
            if(a.y>-.8||a.distanceTo(from)<2||g.clearance(a)<2.3 || path.some(q=>q!==b && q.distanceToSquared(a)<4))continue
            const cost=a.distanceTo(from)+a.distanceTo(b)
            if(cost>=best)continue
            let ok=true
            for(let k=1;k<=4;k++)if(g.clearance(probe.lerpVectors(from,a,k/5))<1.65){ok=false;break}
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
    if(f)f.precise=!this.easy
    this.time+=dt;this.glance-=dt;this.flash-=dt
    if(I.touching || this.touchId>=0 || g.floe?.drawing){
      if(this.waiting)this.idle=this.away=0
      this.waiting=false;this.auto=false
    }
    this.select()
    const d=this.distance
    const key=[g.step,g.cl,g.got.size,D.picked,D.shards,D.found.length,f?.index,f?.cutting,!!f?.opening,h?.attached,h?.tested,!!h?.finale,g.requestPing,!!g.way,g.s.lab.dodge].join('/')
    if(key!==this.key){
      if(this.key && this.auto)this.waiting=true
      if(this.key && !this.opening && this.flash<=0 && !this.waiting && (!f || !f.cutting || f.opening))this.celebrate()
      this.key=key;this.best=this.last=Infinity;this.idle=this.wrong=this.away=this.recal=0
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
    if(this.canHelp && this.idle>=(this.helpedBefore?20:10)-1e-6){
      if(this.action)this.fire(false)
      else if(f?.cutting&&!f.opening){f.assist(true);this.waiting=true;this.helped();this.idle=0}
    }
    if(this.ready){
      this.directed=this.clickPoint=false;this.auto=false
    }
    if(!this.canHelp)this.auto=false
    this.plan(dt)
    const finger=I.point, drag=finger?.stick&&finger.drag, input=!!(c.surge||c.sway)
    const dx=this.marker.x-VP.w/2,dy=VP.h*.68-this.marker.y
    const dot=(dx*c.sway+dy*c.surge)/(Math.hypot(dx,dy)*Math.hypot(c.sway,c.surge)||1)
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
        v.set(c.sway,c.surge,0).applyQuaternion(g.cam.quaternion).multiplyScalar(9)
      }else if(finger||this.clickPoint){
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
      const q=this.temp.copy(v).normalize().multiplyScalar(2.2).add(p)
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
    if(g.dv.c2?.cine||g.dv.c2?.tow||g.salvage?.h.finale)return false
    if(g.floe?.h.cutting){
      // 保持圓心不動，拉回原焦距後手指正好落在冰縫上。
      if(this.opening && !g.floe.h.opening)p.y+=this.zoomIce
      return false
    }
    const k=this.opening ? 1-smooth(.8,3,this.time) : .35*Math.max(0,Math.sin(Math.PI*Math.max(0,this.glance)))
    if(!g.salvage&&!g.floe){
      const front=this.temp.subVectors(this.at,s.pos).normalize()
      const q=this.special.set(0,0,-1).applyQuaternion(s.o.quaternion)
      p.copy(s.pos).addScaledVector(q,-7.6);p.y+=g.view?4.7:2.1
      look.copy(s.pos).addScaledVector(q,5);look.y+=1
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
  paint(dt:number){
    const g=this.g,h=g.salvage?.h,f=g.floe?.h, {w,h:H}=VP
    this.nextTone-=dt
    if(this.frame++%3 && !f?.opening && !g.dv.c2?.cine && this.oldAction===(this.opening?'':this.action) && this.photo===!!g.hud.fly)return
    this.photo=!!g.hud.fly
    g.hud.putStick()
    const project=(v:Vector3)=>{
      const q=this.ndc.copy(v).project(g.cam),behind=q.z>1||q.z< -1
      const x=w*.5+clamp(q.x,-30,30)*w*(behind?-.5:.5), y=H*.5+clamp(q.y,-30,30)*H*(behind ? .5:-.5)
      return {x,y,behind}
    }
    const q=project(this.at),sub=project(g.sub.pos),photo=this.photo
    const radius=this.fish&&this.ready?50:39
    const m=this.marker=pin(q.x,q.y,q.behind,!!g.s.leftHand,sub.behind?undefined:sub,photo,radius)
    this.raw=q
    const active=!this.opening
    g.hud.hud.classList.toggle('intro',!active)
    const trace=!!f?.cutting&&!f.opening
    const near=this.ready||this.distance<7
    const daily=g.mission===DAILY?g.dv.day:null
    // 每日可能同時有幾個採集點，只有目前要去的那一個接上光路。
    let shown=0
    if(daily && !photo && active && !this.busy && this.goal!=='ship'){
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
    const icons:Icon[]=f?steps[f.pod?15:14]:daily?[
      daily.goals[0].id==='relic'?'jet':daily.goals[0].id==='shard'?'shard':'buoy',
      daily.goals[1].id==='film'?'film':'fish','ship'
    ]:n===4 && this.goal==='ship'?['jet','arm','ship']:steps[n]
    const phase=f?(f.opening?2:f.cutting?1:0):h?(h.rigging?0:h.running && this.action!=='vent'?2:1):
      n===11?(this.action==='lamp'?2:this.action==='sonar'?1:0):this.goal==='ship'||this.goal==='drop'?2:
      n===0?Number(g.requestPing):n===2?Number(!!g.cl):
      n===10?Number(this.goal==='sonar'):daily?Number(g.dv.scanNow||!!this.fish):
      n===4?Number(this.goal==='arm')+2*Number(this.goal==='vent'):
      n===6&&g.step!==2?Number(this.goal==='buoy'):
      n===1||n===7?Number(g.step>0):n===9&&g.step!==2?Number(!!g.dv.c2?.tow):Math.min(2,g.step)
    const st=icons.join()+phase
    if(st!==this.oldStep){
      this.oldStep=st
      this.strip.innerHTML=icons.map((v,i)=>'<i class="'+(i<phase?'checked':i===phase?'next':'')+'">'+IC[v]+'</i>').join('')
    }
    if(this.oldIcon!==this.goal){this.oldIcon=this.goal;this.icon.innerHTML=IC[this.goal]}
    const range=Math.round(this.distance)+' m'
    if(range!==this.oldRange){this.range.textContent=range;this.oldRange=range}
    this.mark.style.transform='translate('+m.x+'px,'+m.y+'px)'
    this.mark.classList.toggle('compact',m.small)
    const above=Math.abs(m.x-q.x)<12 && m.y<q.y
    this.mark.classList.toggle('tail',!photo && m.edge===null && above)
    this.trail.style.visibility=photo?'hidden':''
    this.arrow.hidden=m.edge===null
    if(m.edge!==null)this.arrow.style.transform='rotate('+(m.edge+Math.PI)+'rad)'
    this.mark.classList.toggle('close',near)
    this.mark.classList.toggle('prompt',this.idle>=3 || this.wrong>=2)
    this.halo.classList.toggle('framing',!!this.fish&&near)
    this.halo.classList.toggle('tip',!above)
    this.halo.hidden=trace||photo||m.edge!==null
    this.halo.style.transform='translate('+Math.round(q.x)+'px,'+Math.round(q.y)+'px) scale('+(near?1:.65)+')'
    let line='M'+Math.round(clamp(sub.x,25,w-25))+' '+Math.round(clamp(sub.y,50,H-18))
    for(const b of this.route){
      const t=project(b)
      if(b!==this.at&&!t.behind && t.x>0&&t.x<w&&t.y>0&&t.y<H)line+=' L'+Math.round(t.x)+' '+Math.round(t.y)
    }
    if(m.edge===null && !photo){
      // 光路在目標上緣收尾，留空給魚和距離數字。
      const top=Math.max(6,Math.round(q.y-radius-5))
      const side=Math.round(q.x+(sub.x<q.x?-1:1)*(radius+10))
      line+=' L'+side+' '+top+' L'+Math.round(q.x)+' '+top
      // 正上方的尾尖與圖示之間是距離，側面的圖示則沿光圈外圍接回。
      line+=above?' M'+m.x+' '+(m.y+23):' L'+m.x+' '+top
    }
    line+=' L'+m.x+' '+m.y
    if(this.lastUI!==line){this.lastUI=line;this.trail.firstElementChild!.firstElementChild!.setAttribute('d',line)}
    this.trail.classList.toggle('bright',this.auto||this.away>=3||this.idle>=3)
    // 切冰時以冰縫末端的亮點和環形軌跡取代直線，避免兩個落點互相遮住。
    this.trail.hidden=this.mark.hidden=trace
    this.stars.hidden=this.flash<=0
    const a=active?this.action:''
    if(a!==this.oldAction){
      this.oldAction=a;this.button.hidden=!a
      if(a){
        this.button.innerHTML=IC[a];this.button.dataset.action=a;this.button.setAttribute('aria-label',labels[a])
        this.button.animate?.([{scale:'.7'},{scale:'1.1'},{scale:'1'}],{duration:280})
      }
    }
    this.demo=active&&!trace&&!g.dv.c2?.cine&&!f?.opening&&!h?.finale&&(this.idle>=3||this.wrong>=2||this.auto)&&(!this.busy||a)
      ?a?{x:this.actionX,y:this.actionY}:m:null
    this.hand.hidden=!this.demo
    if(this.demo)this.hand.style.transform='translate('+this.demo.x+'px,'+this.demo.y+'px)'
    this.hand.classList.toggle('slow',this.slow)
    if(this.nextTone<=0 && active&&!this.busy&&this.distance<45){
      this.nextTone=.35+this.distance*.045;g.snd.play('tick',.18,1.5-this.distance*.012)
    }
  }
}
