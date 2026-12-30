import { B,BN,type MoodId } from '../contract'
import { ground,trailX,edgeZ } from '../field'
import { camera } from './camera'
import { clamp,dt,Events,land,length,makeFrame,place,pose,turn } from './body'
import { Guide,idle,type Input } from './guide'
import { Huddle } from './huddle'
import { initLand,landGoal,landPlay,crowd,landFilm } from './land'
import { Ocean } from './ocean'
import { fresh,type Save,size } from './save'
export { idle, steps } from './guide'
export { project } from './camera'
export { Layout } from '../ui/layout'
export { Saves, fresh, upgrade, size } from './save'
export { B,BN,STRIDE } from '../contract'
export { ground,crackZ,ceiling,edgeZ,trailX,BERGS,HOLES } from '../field'

function state(){
  return { stage:0,time:0,round:0,day:0,seed:1,duration:0,cool:0,weather:0,extra:0,
    skill:true,bonus:true,film:'',filmT:0,filmEnd:0,speed:0,boost:0,spin:0,crossed:false,
    fish:0,caught:0,target:0,light:0,lead:0,stars:0, startX:0,startZ:0, startY:0, next:0,
    jump:0,drift:0, swimPhase:0, tick:0, hit:false, ally:0, direction:0, dodgeTime:0 }
}
const moods:MoodId[]=['summer','dusk','twilight','storm','dawn','spring','summer']
export interface Options {seed?:number;day?:number;resume?:boolean;count?:number;month?:number}
export class Game extends Events {
  frame=makeFrame();b=this.frame.birds.data;s=state();guide=new Guide();huddle=new Huddle();ocean=new Ocean()
  mode:'home'|'play'|'win'='home';level=0;paused=false;heading=0;w=915;h=412;older=-1;shot=0;shotT=0;wet=false
  private acc=0
  constructor(public save:Save=fresh()){super()}
  get tick(){return this.s.tick}
  get film(){return this.s.film}
  get n(){return this.frame.birds.n}
  get x(){return this.b[0]}
  get y(){return this.b[1]}
  get z(){return this.b[2]}
  get goal(){return this.guide}
  rand(){return (this.s.seed=(Math.imul(this.s.seed,1664525)+1013904223)>>>0)/4294967296}
  view(w:number,h:number){this.w=w;this.h=h}
  home(month=new Date().getMonth()+1){this.start(0,{month})}
  daily(date:number|string|Date) {
    const n=date instanceof Date?date.getFullYear()*10000+(date.getMonth()+1)*100+date.getDate():Number(String(date).replaceAll('-',''))
    const d=n>10000000?Math.floor(Date.UTC(Math.floor(n/10000),Math.floor(n/100)%100-1,n%100)/86400000):n
    this.start([3,1,5][d%3],{seed:n,day:n||-1})
  }
  start(level:number,opts:Options={}){
    this.level=level;this.mode=level?'play':'home';this.s=state();this.acc=0;this.paused=false;this.evs.length=0
    this.guide=new Guide();this.heading=0;this.shot=0;this.wet=false
    const f=this.frame,s=this.s,b=this.b,month=opts.month||1
    s.seed=opts.seed??(9217+level*701+this.save.year*4349);s.day=opts.day||0
    s.weather=this.rand()*.059;f.windX=-1;f.windZ=0;f.wind=.14+s.weather+(level===3?.26:0)
    f.t=0;f.rippleR=-1;f.under=false;f.fish.n=f.path.n=f.ring.r=0;f.egg=f.seal=null
    f.place=level===1?'march':level>=5?'edge':'colony'
    f.mood=f.mood2=level?moods[level]:month===4?'dusk':month===5?'twilight':month===6||month===7?'aurora':month>=8&&month<=11?'dawn':'summer'
    f.moodK=0
    f.birds.n=Math.min(420,opts.count??Math.max(size(this.save),[0,180,180,260,260,180,200][level]))
    this.older=this.save.kids>0&&[1,3,6].includes(level)?this.n-1:-1
    b.fill(0)
    for(let j=0;j<this.n;j++){
      const i=j*BN
      b[i+B.SCALE]=j?.93+this.rand()*.13:1;b[i+B.SEED]=this.rand()
      b[i+B.WARM]=.85;b[i+B.PITCH]=.05
    }
    b[B.MARK]=1
    if(level===3)this.huddle.init(this)
    else if(level===5)this.ocean.init(this)
    else initLand(this)
    if(this.older>0){
      const i=this.older*BN
      b[i+B.MARK]=2
      if(level!==3)place(this,i,this.x+.8,this.z+.6)
    }
    if(opts.resume&&this.save.checkpoint?.level===level)this.restore(this.save.checkpoint)
    this.refresh(true)
  }
  pause(){this.paused=true}
  resume(){this.paused=false}
  restart(){this.start(this.level,{day:this.s.day,seed:this.s.day||undefined})}
  checkpoint(){
    if(this.mode!=='play')return
    const f=this.frame
    this.save.checkpoint={level:this.level,n:this.n,s:{...this.s},birds:Array.from(this.b.subarray(0,this.n*BN)),
      fish:Array.from(f.fish.data.subarray(0,f.fish.n*6)),heading:this.heading,under:f.under,wind:f.wind,
      egg:f.egg&&{...f.egg},seal:f.seal&&{...f.seal},t:f.t,r:f.rippleR,rx:f.rippleX,rz:f.rippleZ,
      huddle:this.level===3?this.pack(this.huddle):null,ocean:this.level===5?this.pack(this.ocean):null}
  }
  private pack(obj:object){
    const values:Record<string,unknown>={}
    for(const [k,v] of Object.entries(obj)){
      if(ArrayBuffer.isView(v))values[k]=Array.from(v as unknown as ArrayLike<number>)
      else if(typeof v==='number')values[k]=v
    }
    return values
  }
  private restore(p:Record<string,any>){
    if(p.n!==this.n||p.birds?.length!==this.n*BN||!p.s||!Array.isArray(p.fish))return
    const f=this.frame
    Object.assign(this.s,p.s);this.b.set(p.birds);f.fish.data.set(p.fish);f.fish.n=p.fish.length/6
    f.t=p.t;f.under=p.under;f.egg=p.egg&&{...p.egg};f.seal=p.seal&&{...p.seal};this.heading=p.heading
    f.rippleR=p.r;f.rippleX=p.rx;f.rippleZ=p.rz;f.wind=p.wind
    for(const key of ['huddle','ocean'] as const){
      const obj:any=this[key]
      if(p[key])for(const k of Object.keys(obj)){
        if(Array.isArray(p[key][k]))obj[k].set(p[key][k])
        else if(typeof p[key][k]==='number') obj[k]=p[key][k]
      }
    }
  }
  go(stage:number){
    this.s.stage=stage;this.s.time=0;this.guide.reset();this.guide.far=0
    this.emit('good',this.x,this.y+.9,this.z)
  }
  did(act:string){
    if(this.guide.manual)this.save.learned[act]=true
    else this.s.skill=false
    this.guide.replay=false
  }
  call(i=0,who:'hero'|'other'|'mate'|'chick'='hero'){
    const b=this.b,e=this.emit('call',b[i],b[i+1]+b[i+B.SCALE],b[i+2])
    e.yaw=b[i+3];e.who=who
  }
  scene(name:string,seconds:number){
    const s=this.s
    s.film=name;s.filmT=0;s.filmEnd=seconds;s.startX=this.x;s.startZ=this.z;s.startY=this.y
    this.guide.walking=false
  }
  end(){
    if(this.mode!=='play')return
    const s=this.s,v=this.save
    this.mode='win';s.film='';s.stars=1+Number(s.bonus)+Number(s.skill)
    this.emit('win',this.x,this.y,this.z).stars=s.stars
    if(s.day)v.daily[s.day]=Math.max(v.daily[s.day]||0,s.stars)
    else {
      v.stars[this.level-1]=Math.max(v.stars[this.level-1],s.stars)
      v.level=this.level%6+1
      if(this.level===6){v.kids++;v.year++}
    }
    if(!s.day||v.checkpoint?.s?.day===s.day)v.checkpoint=null
  }
  walk(speed:number,belly=0){
    const a=this.guide,dx=a.dx,dz=a.dz,d=length(dx,dz)
    const wait=a.near&&!!a.act
    const yaw=wait||d<.01?(a.dist>.1?Math.atan2(a.x-this.x,a.z-this.z):this.b[3]):Math.atan2(dx,dz)
    const v=wait?0:speed*dt/Math.max(1,d)
    land(this,this.x+dx*v,this.z+dz*v,yaw,belly)
    this.b[B.HEADY]=clamp(Math.sin(Math.atan2(a.x-this.x,a.z-this.z)-this.b[3]),-.55,.55)
  }
  private refresh(snap=false){
    const a=this.guide,f=this.frame
    if(this.mode==='play'&&!this.film){
      if(this.level===3)this.huddle.objective(this)
      else if(this.level===5)this.ocean.goal(this)
      else landGoal(this)
      if(snap||this.s.jump>0||this.tick%5===0||!f.path.n||!this.s.time)a.path(this)
      else {f.path.data[0]=this.x;f.path.data[1]=this.y+.06;f.path.data[2]=this.z}
    } else {f.ring.r=f.path.n=0;a.act=''}
    camera(this,snap)
  }
  step(seconds:number,input:Input=idle){
    if(this.paused||this.mode==='win'||!Number.isFinite(seconds)||seconds<=0)return
    this.acc+=seconds
    let edge=true
    while(this.acc>=dt-1e-9 && (this.mode as string)!=='win'){
      this.acc-=dt;this.fixed(input,edge);edge=false
    }
  }
  private fixed(input:Input,edge:boolean){
    const f=this.frame,s=this.s
    s.time+=dt;f.t=++s.tick*dt
    if(this.mode==='play'){
      if(this.film){
        s.filmT+=dt
        if(this.level===5)this.ocean.film(this)
        else landFilm(this)
      } else {
        this.guide.input(this,input,edge)
        if(this.level===3)this.huddle.play(this)
        else if(this.level===5)this.ocean.play(this)
        else landPlay(this)
      }
      if(this.tick%137===0&&!f.under)this.emit('breath',this.x,this.y+.92,this.z).yaw=this.b[3]
    }
    if(this.level===3)this.huddle.tick(this)
    else if(this.level!==5)crowd(this)
    this.refresh()
  }
  skip(){
    if(!this.film||this.paused)return
    const film=this.film
    for(let j=0;j<550&&this.film===film;j++){this.evs.length=0;this.step(dt)}
  }
  tp(x:number,z:number){place(this,0,x,z,this.b[3]);this.refresh(true)}
  // 量測從正常流程前進，避免直接改階段漏掉魚群或波浪。
  seek(slot:number,big=false,round=0){
    const a=this.guide,v={mx:0,my:0,btn:false,tapWorld:{x:0,z:0,marker:true}}
    for(let j=0;j<18000&&this.mode==='play';j++){
      if(big?this.film&&this.film!=='hatch'&&this.film!=='meal'&&this.film!=='plunge'&&this.film!=='catch':!this.film&&a.slot===slot&&this.s.round>=round)break
      v.btn=!!a.act;v.tapWorld.x=a.x;v.tapWorld.z=a.z
      this.step(dt,v);this.evs.length=0
    }
    this.refresh(true)
  }
}
