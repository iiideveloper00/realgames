import { Quaternion, Vector3 } from 'three'
import type { EventType, Flower, GameEvent, GameState, Icon, LevelId, Place, PlayerInput, Target } from './contract'
import { HOME, perches, rng } from './field'
import { type SaveData, levels } from './save'
import { daily, localDate } from './daily'
import { advance,built,grow,landing,makeColony } from './colony'
import { dt, initial, mode } from './state'
import { CameraRig } from './camera'
import { faceWall, path } from './flight'
import { coach, markerTap, move } from './coach'
import { crowd } from './crowd'
import { first } from './levels/first'
import { expedition } from './levels/dance'
import { fan } from './levels/fan'
import { rain } from './levels/rain'
import { hornet,resumeGuard } from './levels/hornet'
import { swarm } from './levels/swarm'

const scripts={first,dance:expedition,fan,rain,hornet,swarm,daily:expedition}
const emptyInput=():PlayerInput=>({mx:0,my:0,press:false,tap:null,aspect:2})
const stationary=new Set(['dance','fanning','ball','wave'])

// 每次重玩重建這一局的暫存，不把上一次的拍點或自動導航帶進來。
class Run {
  rig=new CameraRig()
  input=emptyInput()
  tap={x:0,y:0}
  stick=false
  wasStick=false
  onMarker=false
  auto=false
  guided=false
  tapTime=0
  tapYaw=0
  bodyYaw=0
  landingYaw=0
  leave=0
  manualDistance=0
  wrong=0
  returning=false
  idle=0
  skill=''
  best=Infinity
  previous=Infinity
  helpMove=false
  helpPress=false
  assisted=false
  assistedStep=false
  arrived=false
  action:Icon|null=null
  flower:Flower|null=null
  freeFlower:Flower|null=null
  stage='start'
  timer=0
  base=0
  index=0
  indexDone=false
  progress=0
  collected=0
  hits=0
  team=false
  teamTime=0
  destination=0
  distance=0
  queenHead=0
  axis=new Vector3()
  offset=new Vector3(1.4,0.5,0)
  forward=new Vector3(0,0,-1)
  shell=new Vector3(0,1,-4.3)
  lastCount=0
  beatStart=0
  waveTime=-10
  checkpointIndex=0
  course:Vector3[]=[]
  floret=0
  tower=-1
  assignments=new Uint16Array(32)
  bloom=new Float32Array(32)
  strays=new Uint16Array(4)
  fall=new Float32Array(48)
  target:Target={p:new Vector3(),place:'meadow',icon:'flower',dist:0,r:4}
  crossing:Place|null=null
  next=''
  fade=0
  accumulator=0
  draws=0
  newHome=makeColony()
}

export class Sim extends Run {
  state:GameState
  learned:SaveData['learned']
  day:ReturnType<typeof daily>
  private randomSource:()=>number
  private pool:GameEvent[]=Array.from({length:256},()=>({type:'step',k:0,p:new Vector3()}))
  constructor(public save:SaveData,public seed?:number) {
    super()
    this.state=initial(save.colony)
    this.learned=save.learned
    this.day=daily(localDate(),seed)
    this.randomSource=rng(seed??7)
    this.rig.update(this,true)
  }
  random() { this.draws++; return this.randomSource() }
  // 只在暫停或離開時做快照，輸入不跨頁保留，避免重播最後一次按鍵。
  checkpoint() {
    if(this.state.phase==='title'||this.state.phase==='won') return
    const run=new Run()
    for(const key of Object.keys(run) as (keyof Run)[]) Reflect.set(run,key,this[key])
    this.save.checkpoint=JSON.stringify({run,state:this.state,day:this.day,seed:this.seed},function(key,value) {
      const raw=this[key]
      if(key==='events') return []
      if(raw instanceof Vector3) return {v3:raw.toArray()}
      if(raw instanceof Quaternion) return {q4:raw.toArray()}
      if(raw instanceof Float32Array) return {f32:Array.from(raw)}
      if(raw instanceof Uint16Array) return {u16:Array.from(raw)}
      if(raw instanceof Uint8Array) return {u8:Array.from(raw)}
      return value
    })
  }
  resume() {
    if(!this.save.checkpoint) return false
    try {
      const {run,state,day,seed}=JSON.parse(this.save.checkpoint,(_,v)=>{
        if(v?.v3) return new Vector3().fromArray(v.v3)
        if(v?.q4) return new Quaternion().fromArray(v.q4)
        if(v?.f32) return new Float32Array(v.f32)
        if(v?.u16) return new Uint16Array(v.u16)
        if(v?.u8) return new Uint8Array(v.u8)
        return v
      })
      if(!Object.hasOwn(scripts,state.level) || !state.bee?.p?.isVector3 || !state.cam?.p?.isVector3 ||
        !Number.isSafeInteger(run.draws) || run.draws<0 || run.draws>1e7 ||
        (state.level==='daily' && day.date!==localDate())) return false
      // 舊關卡沒有新段落的計數與路線，從同一關重入，保留星數與蜂巢。
      if(!state.dew) { this.seed=seed; this.start(state.level); return true }
      run.rig=Object.assign(new CameraRig(),run.rig)
      run.input=emptyInput()
      run.best??=Infinity
      run.previous??=Infinity
      run.flower=state.flowers[run.flower?.id]??null
      run.freeFlower=(run.freeFlower?.id<0?perches[-1-run.freeFlower.id]:state.flowers[run.freeFlower?.id])??null
      if(state.target) run.target=state.target
      for(const key of Object.keys(new Run())) Reflect.set(this,key,run[key])
      // 舊快照把完整遷徙路線存在 swarm.path。
      this.course??=[]
      if(this.stage==='migration' && !this.course.length) {
        this.course=state.swarm.path
        state.swarm.path=[]
      }
      this.day=day
      this.seed=seed
      this.randomSource=rng(seed??7)
      for(let j=0;j<this.draws;j++) this.randomSource()
      Object.assign(this.state,state)
      if(this.stage==='guard' && this.target.p.distanceTo(HOME.hole)>18) {
        resumeGuard(this)
        this.refresh()
        crowd(this,true)
      }
      return true
    } catch { return false }
  }
  title() {
    this.state.phase='title'
    this.state.target=null
    this.state.path.n=0
    this.state.events.length=0
    this.state.colony=this.save.colony
    this.state.veil=0
    this.button(null)
  }
  start(level:LevelId) {
    Object.assign(this,new Run())
    this.day=daily(localDate(),this.seed)
    this.randomSource=rng(this.seed??7)
    const s=this.state
    const c=structuredClone(this.save.colony)
    const stage=levels.indexOf(level)
    if(stage>0 && !this.save.stars.swarm) advance(c,stage)
    if(level==='daily') grow(c,Math.max(540,built(c)))
    Object.assign(s,initial(c))
    s.level=level
    s.phase='play'
    mode(s.bee,'rest')
    s.bee.wing=0
    scripts[level](this)
    this.rig.update(this,true)
    this.refresh()
    if(s.target) coach(this)
    crowd(this,true)
  }
  skipIntro() {
    if(this.state.phase==='intro') this.state.phase='play'
  }
  emit(type:EventType,k=0,p=this.state.bee.p) {
    const events=this.state.events
    const e=this.pool[events.length]
    if(!e) return
    e.type=type
    e.p.copy(p)
    e.k=k
    events.push(e)
  }
  button(icon:Icon|null) {
    this.state.action=icon
    this.state.actionReady=icon!==null
  }
  resetCoach() {
    this.idle=this.wrong=this.manualDistance=0
    this.returning=this.helpMove=this.helpPress=false
    this.best=this.previous=Infinity
    this.skill=''
  }
  goal(stage:string,p:Vector3,icon:Icon,r:number,action:Icon|null,step:number) {
    const s=this.state,t=this.target
    this.stage=stage
    this.timer=0
    this.arrived=this.auto=this.guided=this.assistedStep=false
    this.freeFlower=this.flower=null
    this.tapTime=this.leave=0
    this.action=action
    this.button(null)
    this.resetCoach()
    s.phase='play'
    if(step!==s.step) this.emit('step',step)
    s.step=step
    t.place=s.place
    t.p.copy(p)
    t.icon=icon
    t.r=r
    t.dist=p.distanceTo(s.bee.p)
    s.target=t
    s.coach.show=s.coach.nudge=s.coach.helping=false
  }
  actionSkill() {
    return ['dew','wet','guard','regroup','chain'].includes(this.stage)?this.stage:this.state.action!
  }
  act() {
    const s=this.state
    if(!s.actionReady || !s.action) return false
    if(this.input.press||this.onMarker) this.learned[this.actionSkill()]=true
    else if(this.helpPress) this.assisted=this.assistedStep=true
    else return false
    this.button(null)
    return true
  }
  show(stage:string) {
    this.state.phase='show'
    this.state.coach.show=false
    this.stage=stage
    this.timer=0
    this.button(null)
  }
  inside() {
    const s=this.state,b=s.bee
    s.place='hive'
    mode(b,'walk')
    b.p.set(0,landing(s.colony),0)
    b.v.set(0,0,0)
    b.wing=0
    faceWall(b.q,0,1)
    s.drops.n=0
  }
  cross(place:Place,next:string) {
    this.crossing=place
    this.next=next
    this.show('fade')
  }
  private transition() {
    const s=this.state
    this.fade+=dt
    s.veil=Math.min(1,this.fade/0.35)
    if(this.fade+1e-9<0.35) {
      this.rig.update(this)
      crowd(this)
      return
    }
    this.fade=0
    s.veil=1
    s.target=null
    this.stage=this.next
    this.timer=0
    if(this.crossing==='hive') this.inside()
    else {
      s.place='meadow'
      mode(s.bee,'fly')
      s.bee.wing=1
      s.bee.p.copy(HOME.hole)
    }
    this.crossing=null
    this.emit(s.place==='hive'?'enter':'exit')
    scripts[s.level](this)
    this.rig.update(this,true)
    crowd(this,true)
  }
  win(limit:number,bonus:boolean) {
    const s=this.state,id=s.level,save=this.save
    s.phase='won'
    s.stars=1+Number(s.time<=limit*1.4)+Number(bonus)
    this.button(null)
    s.target=null
    s.coach.show=false
    s.beat.on=false
    const fresh=!save.stars[id]
    save.stars[id]=Math.max(save.stars[id]??0,s.stars)
    save.best[id]=Math.min(save.best[id]??Infinity,s.time)
    if(id==='daily') {
      const d=save.daily,day=this.day
      const old=d?.date===day.date && d.seed===day.seed ? d.stars : 0
      save.daily={date:day.date,seed:day.seed,stars:Math.max(old,s.stars)}
      if(!old) s.colony.bees+=12
    }
    if(id!=='swarm') save.colony=s.colony
    if(fresh && id!=='daily' && (!save.stars.swarm||id==='swarm')) advance(save.colony,levels.indexOf(id)+1)
    delete save.checkpoint
    this.emit('win',s.stars)
    for(let i=0;i<s.stars;i++) this.emit('star',i+1)
  }
  step(seconds:number,i:PlayerInput) {
    const s=this.state
    if(!(seconds>0)||s.phase==='title'||s.phase==='won') return
    const input=this.input
    input.mx=i.mx
    input.my=i.my
    input.aspect=i.aspect
    // 120 Hz 可能一格還不到一個物理步，按下的邊緣必須保留到下一步，30 Hz 則只消耗一次。
    input.press ||= i.press
    if(i.tap) {
      this.tap.x=i.tap.x
      this.tap.y=i.tap.y
      input.tap=this.tap
    }
    this.accumulator+=Math.min(0.1,seconds)
    while(this.accumulator+1e-10>=dt) {
      this.accumulator-=dt
      this.tick()
      input.press=false
      input.tap=null
      if(s.stars) break
    }
  }
  private refresh() {
    const s=this.state
    if(s.target) s.target.dist=s.bee.p.distanceTo(s.target.p)
    path(this)
  }
  private tick() {
    const s=this.state,i=this.input
    s.time+=dt
    s.bee.t+=dt
    this.stick=i.mx*i.mx+i.my*i.my>0.0025
    if(s.phase==='intro' && (s.time+1e-8>=(s.level==='first'?1.5:3)||this.stick||i.tap||i.press)) this.skipIntro()
    if(this.crossing) {
      this.transition()
      this.refresh()
      return
    }
    s.veil=Math.max(0,s.veil-dt/0.45)
    if(s.phase==='play') {
      this.onMarker=markerTap(this)
      coach(this)
      if(!stationary.has(this.stage) && s.bee.mode!=='collect') {
        if(this.helpMove && !this.arrived) this.assisted=this.assistedStep=true
        move(this)
      }
      scripts[s.level](this)
    } else if(s.phase==='show') {
      this.timer+=dt
      scripts[s.level](this)
    }
    this.wasStick=this.stick
    this.rig.update(this)
    this.refresh()
    crowd(this)
  }
}
