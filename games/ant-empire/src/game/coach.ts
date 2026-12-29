// 操作教學：現在輪到哪個動作、玩家自己做對過沒有、手指要不要拿出來。
// 三秒重播，二十秒再示範，第一次至少再等五秒才救援。沒人接手時最多協助一步，協助不寫入學習。
import type * as THREE from 'three'
import { V, clamp, hyp } from '../core/math'
import { NEST, MAP, PITS } from '../world/layout'
import { I, pic } from '../ui/icons'
import type { Game } from './game'
import type { Hint } from './missions'

export type Op = 'weave' | 'stick' | 'look' | 'bite' | 'home' | 'leap' | 'grip' | 'call' | 'beat' | 'side' | 'rally' | 'phero' | 'fight' | 'dodge' | 'tap' | 'milk' | 'move' | 'bridge' | 'fly' | 'turn' | 'shed' | 'dig' | 'drop' | 'room'
export type Gest = '' | 'stick' | 'bite'
import { Path } from './path'
import type { Item } from './food'
import { honeyStem } from '../world/layout'
import { bank, water } from '../world/sdf'
import { K } from '../world/kitchen'
import { board } from '../world/pot'

const tmp=V()
const icons: Partial<Record<Op,string>>={bite:'jaw',fight:'jaw',grip:'rally',rally:'rally',home:'put',beat:'heave',tap:'jaw',bridge:'bridge',milk:'stroke',move:'jaw',fly:'wing',shed:'wing',dig:'dig',weave:'bridge'}
export class Coach {
  constructor(private g:Game){}
  op: Op|''=''
  gest:Gest=''
  lit=''
  idle=0; wrong=0; dx=0; dy=-1; rest=false; close=false
  auto=false; private aided=false
  private helped=new Set<Op>()
  private key=''; private best=Infinity; private last=Infinity; private gain=0
  private ping=0; private clicked=false; private catchFood:Item|null=null
  private shore=V()
  private rim=V()
  private timer=0
  private press=false
  private held:Op|''=''
  private autoHold=false
  private prompted=false
  private away=0
  private pauseAid=false
  private assisted=false
  get canHelp(){return this.enabled&&!this.g.input.busy&&!this.pauseAid}
  // 特殊關卡共用同一個等待規則，只有新的遊戲操作能解除等待。
  helpedStep(){this.pauseAid=true}
  engage(){this.pauseAid=false;this.assisted=false}
  due(idle:number,skill:string){return this.canHelp&&idle>=(this.g.save.tips.includes(skill)?20:25)}
  private get enabled(){return this.g.save.assist}
  get helping(){return this.aided||this.auto||this.autoHold}
  get replayed(){return this.idle>=3 || this.wrong>=2}
  get ready(){return !!this.lit}
  path=new Path()
  target:THREE.Vector3|null=null
  item:Item|null=null
  action:Op|'room'|''=''
  icon=''
  distance=0
  get tracing(){return !!(this.g.player.carry||this.g.player.grip||this.g.herd.carrying||this.g.mission?.id==='b4'&&this.g.step===3)}
  resumeHelp(op:'beat'|'milk'|'move'){this.helped.add(op)}
  passed(k:Op){return this.knows(k)||this.helped.has(k)}
  knows(k:Op){return this.g.save.tips.includes('k:'+k)}
  learn(k:Op){
    if(k==='phero'||k==='look')return
    if(this.helping && k!=='room'){this.helped.add(k);return}
    if(!this.knows(k)){this.g.save.tips.push('k:'+k);this.g.praise(k==='stick'?'stick':'bite')}
  }
  miss(n=1){this.wrong+=n;if(this.wrong===2)this.g.hud.replay()}
  stopMilk(){
    if(this.held==='milk'){
      this.held=''
      this.autoHold=false
      this.g.input.helpHold=false
    }
  }
  stopHelp(){
    this.auto=this.aided=this.autoHold=this.clicked=this.press=false
    this.held='';this.catchFood=null
    this.g.input.clearHelp()
    if(this.g.player)this.g.player.seek=null
  }
  reset(){
    this.engage();this.stopHelp();this.helped.clear();this.key=this.lit=this.op=this.gest=this.action=''
    this.prompted=false;this.gain=this.timer=this.idle=this.away=this.wrong=this.ping=0
    this.last=this.best=Infinity;this.target=this.item=null;this.path.reset();this.rest=this.close=false
  }
  touch(){
    this.engage()
    this.clicked=false;this.catchFood=null
    if(this.auto){this.auto=false;this.idle=this.away=0}
    this.g.player.seek=null
  }
  tap(x:number,y:number){
    const g=this.g
    if(g.mode!=='play'||!this.target||g.party>=0)return
    const onMark=g.hud.hit(x,y)
    const near=(v:THREE.Vector3)=>{
      tmp.copy(v).project(g.engine.cam)
      return tmp.z<1?hyp((tmp.x+1)*innerWidth*.5-x,(1-tmp.y)*innerHeight*.5-y):Infinity
    }
    let it=onMark?this.item:null
    if(!onMark && !g.player.grip && !g.player.carry && !g.herd.carrying && !g.pot.flight.busy){
      let best=48
      for(const f of g.food.items){
        if(f.holder||f.done||f.locked||f.eat>0||f.dry)continue
        const d=near(f.c)
        if(d<best){best=d;it=f}
      }
    }
    if(!it&&!onMark&&near(this.target)>56){this.miss();return}
    if(this.ready&&(!it||it===this.item)){this.press=true;return}
    this.clicked=true;this.catchFood=it
  }
  // 控制、路標、手指只取同一個目標。換一個動作才重設等待時間。
  guide(h:Hint|null,a:THREE.Vector3|null,show:string,dt:number){
    const g=this.g,p=g.player,c=p.b.c,H=g.hud,f=g.pot.flight,m=g.mission,id=m?.id
    // 舊續局可能咬著尚未通橋的遠岸食物。先鬆口，否則不能移動或搭橋。
    const noBridge=MAP.id==='kitchen'&&!water.bridges.length&&g.bridge.st==='none'
    if(noBridge&&p.grip&&!p.grip.goal&&bank(p.grip.c.x,p.grip.c.z)>0)g.food.release(p.grip,p)
    const grab=this.catchFood
    if(grab&&(grab.done||grab.holder||grab.eat>0||p.grip||p.carry))this.catchFood=null
    let goal=this.catchFood??null
    let t=goal?.c??g.herd.cur?.p??a??NEST
    if(p.carry)t=NEST
    if(p.grip)t=p.grip.goal??NEST
    const foe=g.colony.foeNear(14)
    const boss=g.boss, battle=boss.active&&!['hide','dying'].includes(boss.st)
    if(!p.grip&&!p.carry&&foe)t=foe.b.c
    if(p.held||battle&&boss.c.distanceTo(c)<14&&!(boss===g.beetle&&boss.st!=='flip'))t=boss.c
    if(g.encore>=0&&!p.carry&&!p.grip&&!g.herd.carrying)t=NEST
    if(id==='b4'&&g.step===3)t=g.trails.returnTarget
    // 敵蟻會被打進流沙。路標留在坑緣，到了咬擊範圍仍瞄準原本的敵蟻。
    if((id==='m3'&&g.step===2||id==='day-defend')&&t!==NEST){
      for(const pit of PITS){
        const x=t.x-pit.x,z=t.z-pit.z,r=hyp(x,z)
        if(r<pit.r+3){
          const k=(pit.r+4)/(r||1)
          t=this.rim.set(pit.x+(r?x*k:pit.r+4),t.y,pit.z+z*k)
        }
      }
    }
    if(id==='k2'&&a&&!p.grip&&!p.carry&&g.robot.danger(c.x,c.z,6))t=a
    const farFood=noBridge&&bank(t.x,t.z)>0&&g.food.atPoint(t)?.def.big
    const across=MAP.id==='kitchen'&&(bank(c.x,c.z)!==bank(t.x,t.z)||farFood)
    if(across&&noBridge){
      const s=K.narrow.reduce((x,y)=>Math.abs(x.z-c.z)<Math.abs(y.z-c.z)?x:y)
      t=this.shore.set(water.cx(s.z)+bank(c.x,c.z)*(water.hw(s.z)+5),1,s.z)
    }
    const it=this.item=g.food.atPoint(t),d=this.distance=c.distanceTo(t)
    const reach=(this.enabled?11:5)+(it?.def.r??0)
    const heavy=!!it?.def.big
    let action:Op|''='',icon='',ready=false
    if(id==='b6'){action='weave';ready=g.wave===g.step;icon=h==='rally'?'rally':'bridge'}
    else if(p.held){action='tap';ready=true}
    else if(f.st!=='off'){
      action=f.st==='dig'?'dig':f.st==='shed'?'shed':'fly'
      ready=f.top||f.st==='shed'||f.st==='dig'
    }else if(p.carry){action='home';ready=p.nearNest(this.enabled?20:13)&&!p.b.fly&&p.alt<10}
    else if(p.grip||g.pot.dance){action='beat';ready=g.rhythm.on}
    else if(g.encore>=0&&t===NEST){action='room';ready=p.nearNest(20);icon='nest'}
    else if(foe||battle&&t===boss.c){action='fight';ready=!!foe||d<(this.enabled&&boss===g.spider?20:13)}
    else if((across||!it&&h==='bite')&&g.bridge.ready){action='bridge';ready=true}
    else if(t===NEST&&h==='rally'||across&&g.bridge.site()&&!g.bridge.ready){action='rally';ready=d<42||!!g.bridge.site()}
    else if(g.herd.carrying){action='move';ready=g.herd.dropPad()>=0;icon='put'}
    else if(it&&!it.locked&&!it.holder&&it.eat<=0){
      action=heavy?'grip':'bite';ready=d<=reach && (!heavy||g.food.freeSlot(it,c)>=0)
    }else if(g.herd.cur||g.herd.ripe()){action='milk';ready=!g.herd.cur}
    else if(g.herd.move()){action='move';ready=true}

    if(action==='fight'&&!ready&&boss===g.spider&&battle&&d<36&&this.idle>3&&this.enabled&&!g.colony.followers){
      // 被障礙隔開時，按下召集讓同伴從兩側繞過去。
      action='rally';ready=true
    }
    // 搶救蟻繭時群蟻輪流撞飛玩家。仍在可咬距離內就保留反擊提示，傷害仍由 playerBite 判斷。
    const counter=id==='day-rescue'&&this.enabled&&foe&&action==='fight'
    if(p.dead||p.b.fly&&!f.busy&&!counter)ready=false
    const key=[g.step,g.wave,g.herd.honey,g.pot.raft,g.pot.ladies.out,f.st,f.next,p.carry?.id,p.grip?.id,g.herd.carrying,id==='b6'?0:g.got,g.bridges].join('/')
    if(key!==this.key){
      // 走近同一顆種子仍是同一次帶路，換到回巢才重算。
      this.gain=0
      const leading=this.auto&&!this.assisted&&this.target===t&&this.action===action
      if(this.assisted){this.helpedStep();this.assisted=false}
      this.key=key;this.wrong=this.away=0;this.best=this.last=Infinity
      if(!leading)this.idle=0
      this.auto=leading;this.ping=0;this.prompted=false
      if(!this.catchFood)this.clicked=false
    }
    const stem=it?.perched&&MAP.id==='yard'
    const way=stem?this.path.stem(c,t,p.on===honeyStem.group):this.path.update(c,t,f.st==='walk'&&t===board.b||f.busy||id==='b6',p.grip?2:0)
    const next=stem&&p.on===honeyStem.group?g.route(t):way
    const v=tmp.copy(next).sub(c),front=p.camF
    this.dx=v.x*(-front.z)+v.z*front.x;this.dy=-v.dot(front)
    if(stem&&p.climbing){this.dx=0;this.dy=-1}
    const len=hyp(this.dx,this.dy)||1;this.dx/=len;this.dy/=len
    const {mx,my}=g.input,mag=hyp(mx,my),dot=mx*this.dx-my*this.dy
    const dist=this.path.length
    if(dist<this.best-3){
      if(this.best<Infinity&&!this.auto&&!this.clicked&&dot>.2&&!p.grip&&!p.dead){
        this.gain+=Math.min(5,this.best-dist)
        if(this.gain>=12)this.learn('stick')
      }
      this.best=dist
      if(!this.auto)this.idle=0
      if(this.ping<=0&&d>10){g.audio.play('ui',.19,1.3);this.ping=clamp(d/210,.19,1.1)}
    }
    this.ping-=dt;this.idle+=dt
    if(this.idle>=20&&this.idle-dt<20)this.replay()
    this.away=mag>.25&&(d>this.last+.1||dot<-.25)?this.away+dt:Math.max(0,this.away-dt*2)
    this.last=d
    if(this.away>3)this.wrong=Math.max(this.wrong,2)
    this.target=t;this.action=action;this.icon=icon||(action?icons[action]??'jaw':'')
    this.lit=ready?'bite':''
    const waiting=this.rest||p.dead||g.herd.cur||f.busy&&!ready||!!p.grip&&!ready||it?.eat||g.bridge.st==='build'
    this.op=ready?action:waiting?'':'stick'
    if(this.op&&(battle||foe||g.pot.rain.on||this.replayed||!this.knows(this.op)||this.auto))this.prompted=true
    this.gest=this.op&&this.prompted?ready?'bite':'stick':''
    if(ready&&this.clicked){if(this.catchFood===it&&it)this.press=true;this.clicked=false;this.catchFood=null}
    g.camAt=t
    const mark=id==='k2'&&t===a&&g.robot.danger(c.x,c.z,6)?I.wall:t===NEST?(action==='rally'?I.rally:I.nest):it?pic(it.kind):id==='b6'?pic('petal'):action==='fight'?pic(foe?'rival':boss===g.spider?'spider':'beetle'):action==='milk'?pic('aphid'):action==='bridge'?I.bridge:show.match(/<img[^>]*>|<svg[\s\S]*?<\/svg>/)?.[0]||I.mark
    g.fx.scent=t
    H.marker(t,d,mark)
    H.action(this.icon,ready,this.replayed,this.auto,this.wrong>=2)
    H.gesture(this.gest,Math.round(this.dx*20)/20,Math.round(this.dy*20)/20,this.auto)
    H.way(this.op==='stick'&&!this.gest,this.dx,this.dy)
    H.steps(g)
  }
  // 系統只送出當下能做的動作，仍由實際碰撞、採蜜、戰鬥等規則判斷結果。
  input(dt:number,button:boolean){
    const g=this.g,i=g.input,p=g.player,fl=g.pot.flight
    this.timer-=dt;this.aided=false
    const manual=button||this.press
    this.press=false
    if(manual){this.engage();this.autoHold=false;if(this.ready)this.idle=0;else this.miss()}
    if(i.busy&&this.autoHold){this.held='';i.helpHold=false}
    this.auto=this.canHelp&&!manual&&!this.clicked&&this.idle>=(this.knows('stick')?6:25)&&!this.rest
    const [x,y]=i.move(),mag=hyp(x,y)
    const forward=x*this.dx-y*this.dy
    const active=this.clicked||this.auto
    const aligned=this.enabled&&mag>.05&&forward>mag*.28
    if(this.enabled&&this.away>=6&&this.knows('stick')&&!this.ready&&!this.rest&&!fl.busy){
      this.auto=true;i.helpMove=true;i.helpX=this.dx;i.helpY=-this.dy
    }else if(this.enabled&&this.away>=.8&&!active&&forward<0){
      i.helpMove=true;i.helpX=x*.06;i.helpY=y*.06
    }else if(this.ready&&this.action!=='beat'&&this.action!=='fight'&&(forward>0||this.auto)&&this.enabled){
      i.helpMove=true;i.helpX=i.helpY=0
    }else if(this.target&&!this.ready&&!this.rest&&!fl.busy&&!p.dead&&(active||aligned)){
      const speed=active?(this.auto?(this.away>0?2.7:this.idle>7?1:.68):1):mag
      i.helpMove=true;i.helpX=this.dx*speed;i.helpY=-this.dy*speed
      // 持續朝路標推卻困在新巢洞沿，沿現有路線跳出洞口。
      if(!p.grip&&!p.b.fly&&g.pot.founded&&this.idle>2&&p.climbing&&this.path.points[0]){
        p.fling(tmp.copy(this.path.points[0]).sub(p.b.c).setY(0).normalize().multiplyScalar(38).setY(62))
        return false
      }
      if(p.climbing&&!this.item?.perched&&this.target.y<p.b.c.y-5&&!p.b.fly)p.letGo()
      if(!p.grip&&!p.b.fly){
        p.seekT=.15
        p.seek={home:true,hold:true,up:this.item?.perched?honeyStem.group:undefined,goal:this.target,
          at:()=>this.item?.perched&&p.on===honeyStem.group?g.route(this.target!):this.path.points[0],act:()=>this.ready}
      }
    }else if(p.seek?.hold)p.seek=null
    const aid=this.auto&&this.due(this.idle,'k:'+this.action)&&this.timer<=0
    if((manual||aid)&&this.ready){
      if(aid)this.assisted=true
      this.aided=aid;this.timer=.32
      if(this.action==='milk'||this.action==='dig'||this.action==='fly'){
        this.held=this.action;this.autoHold=aid
      }
    }
    if(this.held){
      if(this.held==='milk'&&(g.herd.cur?g.herd.fill>=.75:this.timer<=0)||this.held==='fly'&&fl.st!=='walk'||this.held==='dig'&&fl.st!=='dig')this.held=''
      i.helpHold=!!this.held
      if(!this.held&&!g.herd.cur)this.autoHold=false
    }else if(!g.herd.cur)this.autoHold=false
    return (manual||aid)&&this.ready
  }
  replay(){this.prompted=true;this.g.hud.replay()}
  /** 自由活動、加碼時間、搶收：最近的一件事 */
  forage(): THREE.Vector3 | null {
    const g = this.g, c = g.player.b.c, F = g.food; if (g.player.carry) return NEST; if (g.player.grip) return g.player.grip.goal ?? NEST; let b: THREE.Vector3 | null = null, bd = 1e9
    for (const x of F.items) { if (x.done || x.holder || x.eat > 0 || x.locked || x.dry || (x.perched && MAP.id === 'pot') || (x.def.big && F.count(x) >= F.need(x))) continue; const d = x.c.distanceTo(c) + (hyp(x.c.x, x.c.z) < 24 ? 400 : 0); if (d < bd) { bd = d; b = x.c } }
    if (g.pot.on) { const h = g.herd, q = h.carrying ? null : (h.near(c, 500, (x) => x.pad < 0 || h.wilt[x.pad] > 0.62) ?? h.near(c, 500, (x) => x.milk >= 1 && x.pad >= 0)); if (h.carrying) { const k = h.fresh(); return h.at(k) } if (q && q.p.distanceTo(c) < bd) return q.p } return b
  }
}
/** 以前玩過的存檔：照進度算學會了哪些，不用重教 */
export function seed(s: { mission: number; ch2: number; ch3: number; delivered: number; stars?: number[] }): string[] {
  const l: Op[] = []
  if (s.mission >= 1) l.push('stick', 'bite')
  if (s.stars?.[1] === 3) l.push('beat')
  if (s.ch2 >= 1) l.push('bridge')
  return l.map((k) => 'k:' + k)
}
export { clamp }
