import type { Skel } from '../ele/asset'
import { LM, ground, depthAt, wear, type Well } from '../world/land'
import { pushOut, FLORA } from '../world/trees'
import { Trails, type Save, sandbox } from '../core/save'
import { Input } from '../core/input'
import type { Actor, Beast, Cam, FxEvent, FxKind, Guide, Icon, Kind, Mood, Prop, View } from './types'
import { sat, DT, dist, sizes, type Level } from './level'
import { Family, turn, walk } from './herd'
import { Chase } from './camera'
import { birth } from './levels/birth'
import { pond } from './levels/pond'
import { ring } from './levels/ring'
import { memory } from './levels/memory'
import { ford } from './levels/ford'
import { rain, roam } from './levels/rain'

const levels=[birth,pond,ring,memory,ford,rain,roam]
const none=new Input()
export class Game implements View {
  time=0;elapsed=0;level=1;index=0;mode:View['mode']='home'
  pause=false; auto=false; intro=0; growth=0; sceneTime=0; age=0
  excavated=0; stars=0; bonus=0; assists=0; progress=0; idle=0; away=0
  /** Camera angle from the hero's heading while the trunk is busy (0 = stay behind). */ view=1.3
  /** Something to face other than the target. */ face:{x:number;z:number}|null=null
  helping=false; replay=false; under=false; action=0; acting=false
  private accum=0; frame=0; private best=Infinity;private prev=Infinity
  private tapMove=false;private tx=0;private tz=0;private follow=false
  private aidWalk=false; private returning=false; private moved=0
  private standHeld=false;private bonusTime=0;private bonusType:Icon='sand'
  private pool:FxEvent[]=Array.from({length:80},()=>({k:'dust',x:0,y:0,z:0,p:0,dx:0,dy:0,dz:0}))
  private bounds:[number,number,number,number]=[0,0,0,0]
  private trails=new Trails()
  private target:NonNullable<Guide['target']>={x:0,y:0,z:0,r:1,icon:'stand'}
  private btn={icon:'stand' as Icon,ready:true}
  button:View['button']=null
  guide:Guide={target:null,path:new Float32Array(1024),n:0,step:0,steps:['stand','mom','twig'],part:0,parts:1}
  cam:Cam={x:0,y:0,z:0,tx:0,ty:0,tz:0,shake:0,fov:52}
  mood:Mood={sky:'dawn',green:.3,rain:0,bloom:[0,0,-1],hush:0}
  dirty:View['dirty']=null
  beasts:Beast[]=[];props:Prop[]=[];fx:FxEvent[]=[];wells:Well[]
  herd:Family;actors:Actor[];me!:Actor;camera=new Chase()
  script:Level=birth
  tmp=[0,0,0]; state=new Float64Array(16)
  sound?:(name:string,gain?:number)=>void
  changed?:()=>void
  constructor(assets:Record<Kind,Skel>,public save:Save){
    this.trails.restore(save)
    this.wells=save.wells.map(w=>({...w}))
    this.herd=new Family(this,assets);this.actors=this.herd.actors
    this.home()
  }
  get cue(){return this.script.cues[this.index]}
  get p(){return this.me.el}
  get distance(){return dist(this.p,this.target)}
  get near(){return this.distance<=this.target.r+.001}
  get op():Icon{return this.cue.icon==='stand'?'stand':this.near&&this.cue.press?this.cue.icon:'walk'}
  get hint(){return !this.acting && (this.replay || this.idle>=3 || !this.save.learned.includes(this.op) || this.age<1.6 || this.helping)}
  get hero(){return this.save.checkpoint?.level??this.save.progress}
  get mainReady(){return this.cue.press&&this.near&&!this.acting}
  el(id:number){return this.actors[id].el}
  place(id:number,x:number,z:number,yaw=0){this.el(id).place(x,z,yaw)}
  add(name:Actor['name']){if(!this.save.family.includes(name))this.save.family.push(name)}
  animal(kind:Beast['kind'],x:number,z:number,S=1){
    const b:Beast={kind,x,y:ground(x,z),z,S,yaw:0,act:'stand',speed:0,t:0,on:true}
    this.beasts.push(b);return b
  }
  prop(kind:Prop['kind'],x:number,z:number){
    const p:Prop={kind,x,z,y:ground(x,z),yaw:0,lean:0,held:-1,S:1,on:true}
    this.props.push(p);return p
  }
  emit(k:FxKind,x:number,y:number,z:number,p=1,dx=0,dy=0,dz=0){
    const f=this.pool[this.fx.length];if(!f)return
    f.footprint=0;f.k=k;f.x=x;f.y=y;f.z=z;f.p=p;f.dx=dx;f.dy=dy;f.dz=dz
    this.fx.push(f)
  }
  dirt(x:number,z:number,r:number){
    const a=this.bounds
    if(!this.dirty){a[0]=a[2]=x;a[1]=a[3]=z;this.dirty=a}
    a[0]=Math.min(a[0],Math.floor(x-r));a[1]=Math.min(a[1],Math.floor(z-r))
    a[2]=Math.max(a[2],Math.ceil(x+r));a[3]=Math.max(a[3],Math.ceil(z+r))
  }
  foot(a:Actor,x:number,y:number,z:number,f:number,front=true){
    if(this.mode==='home'||this.mode==='result')return
    const d=(this.p.x-x)**2+(this.p.z-z)**2
    if(wear(x,z,.9+a.S,.45*a.S)){
      this.trails.mark(x,z);this.dirt(x,z,2)
    }
    if(d>225)return
    const wet=depthAt(x,z,this.wells)>.03
    const index=this.fx.length
    this.emit(wet?'splash':'dust',x,y,z,f*a.S)
    // Rear feet follow the forefeet. Leave one impression per side, only on land.
    const step=this.fx[index]
    if(step&&front&&!wet){step.footprint=a.S;step.heading=a.el.yaw}
    this.sound?.(wet?'splash':'foot',a.S*f/(1+d*.1))
  }
  private season(){
    const month=new Date().getMonth()
    this.mood.green=Math.max(this.save.progress===7?.72:.1,.5+.45*Math.sin((month-2)*Math.PI/6))
    this.mood.sky=this.mood.green>.65?'clear':'dry'
  }
  home(){
    if(this.mode==='play')this.checkpoint()
    if(this.mode==='scene')this.win()
    this.pause=false;this.mode='home';this.level=this.hero;this.button=null;this.under=false
    this.guide.target=null;this.guide.n=0;this.beasts.length=this.props.length=0
    this.growth=this.intro=this.mood.hush=this.mood.rain=0;this.mood.bloom[2]=-1
    this.season()
    const at=this.level===7?LM.tree:LM.birth
    this.herd.reset(this.level,at[0]+4,at[1],2.3,true);this.me=this.actors[0]
    this.herd.prepare();this.herd.update(0,true);this.camera.update(this,true)
  }
  play(level=this.hero,resume=true){
    this.level=Math.min(7,Math.max(1,level|0));this.script=levels[this.level-1]
    const s=this.script,at=s.start,t=s.cues[0].at
    this.mode='play';this.pause=this.under=false;this.accum=0;this.state.fill(0)
    this.elapsed=this.bonus=this.bonusTime=this.assists=this.sceneTime=this.growth=this.progress=0
    this.standHeld=false;this.frame=0;this.intro=1.8;this.index=0
    this.mood.sky=s.sky;this.mood.green=this.level===2?.53:.18
    this.mood.rain=this.mood.hush=0;this.mood.bloom[2]=-1
    if(this.level===7)this.season()
    this.herd.reset(this.level,at[0],at[1],Math.atan2(t[0]-at[0],t[1]-at[1]))
    this.me=this.actors[0];this.beasts.length=this.props.length=this.fx.length=0
    this.guide.steps=[...s.steps]
    if(this.level>=3)this.add('aunt')
    s.setup(this)
    const cp=resume?this.save.checkpoint:null
    if(cp && cp.level===this.level && s.cues[cp.index] && Number.isFinite(cp.x+cp.z+cp.yaw)){
      this.index=cp.index;this.bonus=cp.bonus;this.assists=cp.assists;this.elapsed=cp.elapsed;this.intro=0
      for(let i=0;i<cp.positions.length && i<this.actors.length*3;i+=3)
        this.place(i/3,cp.positions[i],cp.positions[i+1],cp.positions[i+2])
      this.place(0,cp.x,cp.z,cp.yaw)
    }
    this.enter();this.herd.prepare();s.frame?.(this);this.herd.update(0,true)
    this.route();this.camera.update(this,true)
  }
  next(){
    if(this.level>=6){this.home();return}
    this.play(this.level+1,false);this.growth=1.5;this.intro=0
    this.p.S=this.me.S=sizes[this.level-1]
    this.camera.update(this,true)
  }
  checkpoint(){
    if(this.mode==='play'){
      const positions:number[]=[]
      for(const a of this.actors)positions.push(a.el.x,a.el.z,a.el.yaw)
      this.save.checkpoint={level:this.level,index:this.index,x:this.p.x,z:this.p.z,yaw:this.p.yaw,positions,
        bonus:this.bonus,assists:this.assists,elapsed:this.elapsed}
    }
    this.save.road=this.trails.encode();this.changed?.()
  }
  jump(step:number,big=false){
    sandbox(this.save)
    this.play(this.level,false)
    const i=big?this.script.big:this.script.cues.findIndex(c=>c.step===Math.max(0,Math.min(2,step-1)))
    this.index=Math.max(0,i);this.intro=0
    const t=this.cue.at
    this.place(0,t[0],t[1]+this.cue.r*.9,Math.PI)
    // A measurement jump omits the walk. Bring the travelling family along too.
    if(this.index>0 && this.level!==3){
      for(let id=1;id<8;id++){
        if(!this.actors[id].on)continue
        if(this.level===4&&this.index<=4&&id>=6)continue
        this.place(id,t[0]+(id%2?1:-1)*(2.8+id%3),t[1]+3+id*1.35,Math.PI)
      }
      if(this.level===2){this.place(3,-78,66,2);this.place(2,-72,74,-2)}
      if(this.level===5){
        this.place(4,49,-106.4,Math.PI);this.place(6,55,-106.4,Math.PI)
        this.place(5,44,-106.4,Math.PI);this.place(1,60,-106.4,Math.PI)
      }
    }
    this.herd.prepare();this.enter();this.script.frame?.(this);this.route()
    this.herd.update(this.frame,true);this.camera.update(this,true)
    if(big){
      this.begin(false)
      // Big shots start at the payoff, including the eight-second rain tableau.
      if(this.level!==3){this.script.act?.(this,1);this.advance()}
    }
  }
  aim(x:number,z:number,h=0){
    const t=this.target;t.x=x;t.z=z;t.y=ground(x,z)+h
  }
  private enter(){
    const c=this.cue,a=this.guide
    this.acting=this.helping=this.aidWalk=this.returning=this.tapMove=this.follow=this.replay=false
    this.view=1.3;this.face=null
    this.action=this.age=this.idle=this.away=this.moved=0;this.best=this.prev=Infinity;this.button=null
    a.target=this.target;a.step=c.step;a.steps[c.step]=this.target.icon=c.icon;this.target.r=c.r
    this.aim(c.at[0],c.at[1])
    let count=0,done=0
    for(let i=0;i<this.script.cues.length;i++)if(this.script.cues[i].step===c.step){
      count++;if(i<this.index)done++
    }
    a.parts=count;a.part=done/count
    this.script.enter?.(this)
    this.route()
  }
  private learn(op:Icon){
    if(!this.save.learned.includes(op))this.save.learned.push(op)
  }
  private begin(manual:boolean){
    this.acting=true;this.action=0;this.tapMove=false;this.button=null;this.progress++
    this.helping=!manual
    if(manual && this.cue.icon==='stand' && this.index===1)this.learn('stand')
    if(manual && this.cue.press && !(this.level===1 && this.index<5) && !(this.level===2&&this.index===4))this.learn(this.cue.icon)
    if(!manual)this.assists++
    this.script.begin?.(this)
  }
  private advance(){
    this.script.finish?.(this)
    this.emit('joy',this.p.x,this.p.y+2*this.p.S,this.p.z)
    this.sound?.('ok');this.progress++
    if(this.index+1<this.script.cues.length||this.level===7){
      this.index=(this.index+1)%this.script.cues.length
      this.enter();this.checkpoint()
    }else{
      this.acting=false;this.mode='scene';this.sceneTime=0;this.guide.target=null;this.guide.n=0
      this.script.end?.(this,0)
    }
  }
  private win(){
    this.mode='result';this.stars=1+Number(this.assists===0)+Number(this.bonus>0)
    const s=this.save
    s.leaves[this.level-1]=Math.max(this.stars,s.leaves[this.level-1])
    s.progress=Math.max(s.progress,this.level+1);s.checkpoint=null
    if(this.level===2)this.add('bro')
    if(this.level===3)this.add('aunt')
    if(this.level===4){this.add('friend');this.add('cousin')}
    if(this.level===6)this.add('newborn')
    this.sound?.('win');this.checkpoint()
  }
  private route(){
    const a=this.guide,p=this.p,b=this.target
    if(!a.target)return
    // Keep the route out of the deep centre of the pond, including on the way back.
    const cx=LM.pond[0],cz=LM.pond[1],dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)
    const u=sat(((cx-p.x)*dx+(cz-p.z)*dz)/(d*d||1))
    const detour=Math.hypot(p.x+dx*u-cx,p.z+dz*u-cz)<11.8 && u>.01 && u<.99 && this.level<4
    const n=a.n=Math.min(64,Math.max(2,Math.ceil(d*1.1)+1))
    const dir=dx*(cz-p.z)>dz*(cx-p.x)?1:-1
    for(let i=0;i<n;i++){
      const f=i/(n-1)
      let x=p.x+f*dx,z=p.z+f*dz
      if(detour&&i>0&&i<n-1){
        const off=Math.max(0,14-Math.abs((f-u)*d)) * dir
        x+=dz/d*off;z-=dx/d*off
      }
      a.path[2*i]=x;a.path[2*i+1]=z
    }
    // Bend nearby path samples around trunks and rocks. Pick one side for the whole obstacle.
    if(d>1)for(let j=0;j<FLORA.length;j++){
      const tree=FLORA[j]
      if(!tree.r)continue
      const along=((tree.x-p.x)*dx+(tree.z-p.z)*dz)/d
      if(along<0||along>d)continue
      const side=((tree.x-p.x)*dz-(tree.z-p.z)*dx)/d
      const radius=tree.r+p.S*.8+.35
      if(Math.abs(side)>=radius)continue
      const stride=d/(n-1),span=Math.max(3*radius,stride*2)
      for(let i=Math.max(1,Math.floor((along-span)/stride));i<n-1&&i*stride<along+span;i++){
        const q=(radius-Math.abs(side)+.3)*(side>0?-1:1)*sat(1-((i*stride-along)/span)**2)
        a.path[2*i]+=dz/d*q;a.path[2*i+1]-=dx/d*q
      }
    }
    if(this.growth>0){a.n=0;return}
    if(!this.acting){
      const side=this.extra()
      this.button=this.mainReady||side?this.btn:null
      this.btn.icon=this.mainReady?this.cue.icon:side||this.cue.icon
    }
  }
  private extra():Icon|null{
    if(this.level===1 || this.age<2 || this.bonusTime>0 || this.near || this.cue.icon==='stand')return null
    const p=this.p
    if(depthAt(p.x,p.z,this.wells)>.01 || Math.hypot(p.x+76,p.z-72)<3)return 'mud'
    for(let i=1;i<9;i++)if(this.actors[i].on && dist(this.el(i),p)<2.5)return 'family'
    for(let i=0;i<this.beasts.length;i++){
      const b=this.beasts[i]
      if(b.kind==='egret'&&b.on&&dist(b,p)<3)return 'walk'
    }
    if(Math.sin(p.x*.86+p.z*.45)>.86)return 'sand'
    return null
  }
  private playExtra(k:Icon){
    this.bonus++;this.bonusTime=1.4;this.bonusType=k
    const p=this.p
    if(k==='walk')for(const b of this.beasts)if(b.kind==='egret'&&dist(p,b)<3)b.act='fly'
    this.emit(k==='mud'?'mud':k==='sand'?'sand':'joy',p.x,p.y+p.S*2,p.z,1,0,2,0)
    this.sound?.(k==='mud'?'splash':k==='sand'?'sand':'trumpet')
  }
  private controls(input:Input){
    const p=this.p,c=this.cue,t=this.target,d=this.distance,stick=input.stick
    const mag=Math.min(1,Math.hypot(stick.x,stick.y)),moving=mag>.02
    const tap=input.tapped&&Math.hypot(input.x-t.x,input.z-t.z)<t.r+2.8
    this.idle+=DT
    if(input.touched){this.returning=this.aidWalk=this.tapMove=false;this.away=0}
    if(d<this.best-.22){
      if(this.best<Infinity)this.progress++
      this.idle=0;this.best=d;this.away=0
    }
    if(d>this.prev+.0005)this.away+=DT
    else if(d<this.prev-.0005)this.away=0
    this.prev=d
    // Walking into reach starts a fresh wait for the first press, even after a rescue.
    if(this.near&&c.press&&this.best>t.r+.001){this.idle=0;this.best=d}
    const learned=this.save.learned.includes(this.op)
    const help=this.save.settings.assist!==false
    const exit=this.idle>=22, assisted=help&&learned&&this.idle>=10 && !(this.level===1&&c.icon==='twig')
    if(c.icon==='stand'){
      if((mag>=.24&&!this.standHeld)||tap||this.auto||exit||assisted){
        this.standHeld=mag>=.24
        this.begin(!this.auto&&!exit&&!assisted)
      }
      return
    }
    if(this.near){
      this.tapMove=false
      const f=this.face??t
      if(this.face||d>.1)turn(p,Math.atan2(f.x-p.x,f.z-p.z))
      if(!c.press){this.begin(!this.aidWalk&&!this.auto);return}
      if(input.pressed||tap){this.begin(true);return}
      if(this.auto||exit||assisted){this.begin(false);return}
      if(!moving || stick.y<-.25)return
    }
    if(input.pressed && this.button&&!this.mainReady)this.playExtra(this.button.icon)
    if(input.tapped){
      this.tapMove=true;this.follow=tap
      this.tx=input.x;this.tz=input.z
    }
    if(moving)this.tapMove=false
    if(help&&this.away>=6 && this.save.learned.includes('walk'))this.returning=true
    if(exit || (help&&learned&&this.idle>=6 && !moving) || this.returning)this.aidWalk=true
    if(moving&&!this.returning&&!exit)this.aidWalk=false
    const tether=this.level===2&&(this.index===1||this.index===3)
    const pull=tether&&!moving&&this.age>2&&this.save.learned.includes('walk')
    this.helping=this.aidWalk||this.auto
    let x=0,z=0,force=mag
    const gx=this.guide.path[2]-p.x,gz=this.guide.path[3]-p.z,gd=Math.hypot(gx,gz)||1
    if(this.helping||this.tapMove||pull){
      if(this.tapMove&&!this.follow&&!this.helping){
        const dx=this.tx-p.x,dz=this.tz-p.z,dd=Math.hypot(dx,dz)
        if(dd<.12){this.tapMove=false;return}
        x=dx/dd;z=dz/dd
      }else{x=gx/gd;z=gz/gd}
      force=this.aidWalk?.68:1
    }else if(moving){
      const s=Math.sin(this.camera.yaw),co=Math.cos(this.camera.yaw)
      x=(-stick.x*co-stick.y*s)/mag;z=(stick.x*s-stick.y*co)/mag
      if(help&&((x*gx+z*gz)/gd>.78 || (x*(t.x-p.x)+z*(t.z-p.z))/(d||1)>.94)){x=gx/gd;z=gz/gd}
    }else return
    const forward=(x*gx+z*gz)/gd
    if(this.near&&forward>0)return
    const depth=depthAt(p.x,p.z,this.wells)
    let speed=(p.S<.5?1.9:3)*force
    if(this.level===1)speed*=this.index===2?.285:.355
    if(this.level===3)speed*=.62
    if(depth>.1)speed*=.56
    if(tether)speed=Math.min(speed,1.52)
    if(this.level===5&&this.index===2)speed=Math.min(1.15,speed)
    if(this.level===4&&this.index===0)speed=Math.min(1.65,speed)
    const px=p.x,pz=p.z
    if(this.away>3 && forward<0 && help && !this.aidWalk){
      // Look back first. Until the player has walked correctly, never move for them.
      turn(p,Math.atan2(gx,gz))
      this.away+=DT
      return
    }
    walk(p,p.x+x*3,p.z+z*3,speed)
    pushOut(p,p.S*.72)
    p.x=Math.max(-239,Math.min(239,p.x));p.z=Math.max(-239,Math.min(239,p.z))
    if(depthAt(p.x,p.z)>Math.max(depth,2.4*p.S)){p.x=px;p.z=pz}
    if(forward>.48&&!this.helping&&!pull){
      this.moved+=Math.hypot(p.x-px,p.z-pz)
      if(this.moved>.45){
        if(!this.save.learned.includes('walk')){this.progress++;this.best=d;this.idle=0}
        this.learn('walk');this.replay=false
      }
    }
  }
  tick(dt:number,input:Input=none){
    this.fx.length=0;this.dirty=null
    if(this.pause||this.mode==='result'){input.consume();return}
    this.accum+=Math.min(.25,Math.max(0,dt))
    while(this.accum>=DT-1e-9){
      this.accum-=DT;this.time+=DT;this.frame++
      this.herd.prepare()
      if(Math.hypot(input.stick.x,input.stick.y)<.02)this.standHeld=false
      if(input.touched||input.stick.x||input.stick.y){
        if(this.growth>0){this.p.S=this.me.S=sizes[this.level];this.camera.yaw=this.p.yaw}
        this.intro=this.growth=0
      }
      if(this.mode==='play'){
        this.elapsed+=DT;this.age+=DT;this.intro=Math.max(0,this.intro-DT)
        this.script.frame?.(this)
        if(this.growth>0){
          this.growth=Math.max(0,this.growth-DT)
          if(!this.growth)this.camera.yaw=this.p.yaw
          const k=sat(1-this.growth/1.5)
          this.p.S=this.me.S=sizes[this.level-1]+(sizes[this.level]-sizes[this.level-1])*k*k*(3-2*k)
          this.p.x+=Math.sin(this.p.yaw)*DT;this.p.z+=Math.cos(this.p.yaw)*DT
        }else if(!this.acting)this.controls(input)
        if(this.acting){
          this.action+=DT
          const u=sat(this.action/this.cue.duration)
          const f=this.face??this.target
          if(this.cue.press && (this.face||this.distance>.2))turn(this.p,Math.atan2(f.x-this.p.x,f.z-this.p.z))
          this.script.act?.(this,u)
          if(u>=1)this.advance()
        }else if(this.bonusTime>0){
          this.bonusTime-=DT
          if(this.bonusType==='mud')this.p.roll=.35*Math.sin(this.bonusTime*5)
          if(this.p.trunk.act==='idle')this.p.trunk.act=this.bonusType==='sand'?'back':'up'
        }
      }else if(this.mode==='scene'){
        this.sceneTime+=DT;this.script.end?.(this,this.sceneTime)
        if(this.sceneTime>=this.script.ending || this.sceneTime>3.5&&(input.pressed||input.tapped))this.win()
      }
      for(let i=0;i<this.beasts.length;i++){
        const b=this.beasts[i];b.t+=DT
        if(b.act==='fly'){
          b.yaw=Math.atan2(3,-2);b.x+=DT*3;b.z-=DT*2
          b.y=Math.max(ground(b.x,b.z),b.y+DT*1.6)
          if(b.y>25)b.on=false
        }
      }
      this.herd.update(this.frame)
      for(let i=0;i<this.props.length;i++){
        const o=this.props[i]
        if(o.held>=0){this.el(o.held).tip(this.tmp);o.x=this.tmp[0];o.y=this.tmp[1];o.z=this.tmp[2]}
      }
      this.route();this.camera.update(this);input.consume()
      if(this.mode as string==='result')break
    }
  }
}
