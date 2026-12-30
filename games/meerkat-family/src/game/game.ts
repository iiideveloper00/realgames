import lessons from './levels/l3.ts'
import escort from './levels/l4.ts'
import sunset from './levels/l5.ts'
import {settle,inside,excavate} from './den.ts'
import {ROOMS} from './home.ts'
import {Actor,arrange,family,roster,population,grow} from './family.ts'
import {Journal,Pause,rooms} from './save.ts'
import {angle,avoid,bearing,clamp,distance,ground,holes,nearest,point,post,waypoint,type Point} from './world.ts'
import {dawn} from './levels/l1.ts'
import {morning} from './levels/l2.ts'

export type Level={sky:string,onEnter?:(g:Game)=>void,onTick?:(g:Game,dt:number)=>boolean,guide?:(g:Game)=>void,press?:(g:Game,auto:boolean)=>boolean,actors?:(g:Game,dt:number)=>void,steps:Step[]}
export type Step={kind:string,from:Point,to?:Point,duration?:number,az?:number,instant?:boolean,arrive?:boolean,round?:number,radius?:number}
export const levels:Level[]=[dawn,morning,lessons,escort,sunset]

export class Game {
  journal:Journal
  pause=new Pause()
  actors=roster.map(()=>new Actor());hero=this.actors[0]
  mode:'title'|'play'|'win'='title'
  level=1;step=0;clock=0;time=0;yaw=0;rise=0;intro=0;epoch=0
  target=point();via=point();dest=point();goal=point();height=0;dist=0;delta=0
  digs=0;openTime=0;recoil=0;pulse=0;hold=0;rescue=false;carried=-1
  foe=point();origin=point();missed=false;speedLimit=8
  get round(){return this.def.round??0}
  get freeLook(){return this.kind==='horizon'||this.kind==='dust'||this.kind==='survey'||this.kind==='gust'}
  get day(){return this.mode==='title'?this.data.rooms.length:this.den?this.level:this.level-1}
  rooms=0   // 家裡開到第幾間
  steps=['walk','dig','hole'];slot=0;action='';mark='';skill=''
  mx=0;my=0;follow=false;go=false;idle=0;away=0;miss=0;helping=false;assisted=false
  startle=0;flash=0;penalty=0;retry=false;late=false;locked=false;turned=false
  retries=0;recover=0;correct=0;show=false;best=Infinity;last=Infinity;stars=0;progress=0;success=0;beat=0
  sound=(name:string)=>{}
  constructor(journal=new Journal()){this.journal=journal;this.home()}
  get data(){return this.journal.data}
  get stage(){return levels[this.level-1]}
  get def(){return this.stage.steps[this.step]}
  get kind(){return this.mode==='title'?'title':this.def.kind}
  get spawn(){return this.def.from}
  get watch(){return this.freeLook||this.kind==='sky'||this.kind==='snake'||this.kind==='birds'}
  get snake(){return this.kind==='snake'||this.kind==='flight'&&this.step===8}
  get alarm(){return this.recover>0||this.kind==='flight'||this.kind==='hole'||this.kind==='dive'}
  get den(){return this.kind==='den'}
  get reunion(){return this.kind==='kits'}
  get count(){return this.reunion?10:this.mode==='title'?this.data.members.length:this.den?population[this.level]:this.level===5?18:population[this.level-1]}
  get live(){return this.recover<=0&&this.mode==='play'&&(this.den?this.digs<3:this.watch||!!this.def.to&&this.kind!=='dive')}
  get stuck(){return this.live&&!this.den&&(this.idle>=23||this.miss>=4||this.retries>=2)}
  requestHelp(){
    if(!this.stuck||this.pause.stopped)return
    this.clear();this.helping=this.assisted=true
    if(this.action&&this.kind!=='rescue'){this.press(true);return}
    if(this.watch)this.follow=true
  }
  get demo(){
    if(!this.live)return false
    if(this.watch)return this.freeLook?!this.turned||Math.abs(this.delta)>=.3:!this.locked||!!this.action
    return this.den||!!this.action||this.show||!this.knows(this.skill)||this.idle>=5||this.miss>=2||this.helping
  }
  knows(key:string){return this.data.members[0].skills.includes(key)}
  learn(key:string){
    if(!key||this.assisted||this.helping)return
    this.success++
    if(!this.knows(key)){this.data.members[0].skills.push(key);this.journal.write()}
  }
  clear(){this.mx=this.my=0;this.follow=this.go=false}
  home(){
    this.mode='title';this.carried=-1;this.clear();this.pause.manual=false;this.time=this.rise=this.intro=0;this.epoch++
    arrange(this)
  }
  play(level=this.data.level,step=this.data.step){
    this.level=clamp(Math.trunc(level)||1,1,levels.length)
    this.mode='play';this.pause.manual=false;this.penalty=this.level===this.data.level&&step===this.data.step?this.data.penalty:0;this.stars=0
    this.retry=false;this.recover=0;this.startle=0;this.rise=0;this.yaw=0;this.intro=1;this.success=0
    this.retries=0;this.rescue=false;this.carried=-1;this.missed=false;this.recoil=this.pulse=0
    this.enter(this.stage.steps[step]?step:0,true)
  }
  enter(step:number,reset=false){
    this.step=step;this.time=0;this.progress++;this.clear();this.resetCoach()
    this.locked=this.turned=false;this.correct=this.hold=0;this.speedLimit=8
    this.hero.pose='';this.hero.speed=this.hero.lift=this.hero.roll=this.hero.sink=0
    const k=this.kind,p=this.hero
    // 換了目的地，會走路的玩家也要先看見往哪推。
    if(k==='dig'||k==='trail'||k==='give'||k==='hole'||this.level===4)this.show=true
    const arrangeActors=reset||this.den||this.reunion
    if(arrangeActors){this.epoch++;arrange(this)}
    // 起跑時選一次，光路、鑽洞判定與下潛動畫都用同一個洞。
    if(k==='hole'||k==='dive'&&reset)p.hole=nearest(p)
    this.goal=k==='hole'||k==='dive'?p.hole:this.def.to??this.def.from
    if(arrangeActors){
      if(this.watch||k==='flight'){this.yaw=step>=4?-1:0;this.rise=1}
      else if(this.def.to)this.yaw=bearing(p,this.goal)
      p.yaw=this.yaw
      if(this.reunion){p.yaw=0;this.yaw=0;for(let i=1;i<7;i++)this.actors[i].sink=1.15}
    }
    if(this.den)settle(this)
    if(this.level===1&&step===0)this.speedLimit=2.55
    this.origin.x=p.x;this.origin.z=p.z
    if(k==='hole'||k==='flight'){
      for(let i=1;i<7;i++)this.actors[i].hole=this.snake?holes[7]:holes[0]
      if(this.level===1){this.late=false;this.sound('sky')}
    }
    if(k==='birds'||k==='hole'||k==='flock')this.sound('wing')
    if(k==='snake')this.sound('hiss')
    if(k==='sky'&&!this.recover)this.sound('eagle')
    if(k==='den')this.sound('soil')
    if(k==='kits'||k==='share')this.sound('kit')
    if(!this.den)this.stage.onEnter?.(this)
    this.guide()
    if(this.data.level<=this.level||this.data.stars[4]){
      this.data.level=this.level;this.data.step=this.retry&&k==="flight"?step-1:step;this.data.penalty=this.penalty
      this.journal.write()
    }
  }
  resetCoach(){this.show=false;this.idle=this.away=this.miss=0;this.best=this.last=Infinity;this.helping=this.assisted=false}
  finish(){
    this.mode='win';this.stars=Math.max(1,3-this.penalty);this.sound('win');this.clear()
    const d=this.data,i=this.level-1
    d.stars[i]=Math.max(this.stars,d.stars[i]||0)
    d.rooms=rooms.slice(0,Math.max(this.level,d.rooms.length));grow(d.members,d.rooms.length)
    if(d.level>this.level&&!d.stars[4]){this.journal.write();return}
    d.level=this.level===levels.length?1:Math.max(d.level,this.level+1);d.step=0;d.penalty=0
    this.journal.write()
  }
  next(){if(this.level<levels.length)this.play(this.level+1,0);else this.home()}
  guide(){
    const k=this.kind,p=this.hero,t=this.target,s=this.def,f=this.goal
    t.x=f.x;t.z=f.z;this.height=0
    if(this.den){
      const r=ROOMS[this.level]
      t.x=r.x;t.z=0;this.height=r.y-.93;this.dist=distance(p,t);this.delta=0
      this.via.x=t.x;this.via.z=0;this.action=this.live?'dig':'';this.skill=this.mark='dig'
      this.steps[0]='dig';this.steps[1]='hole';this.steps[2]='head';this.slot=0;return
    }
    if(k==='pounce'){
      const q=Math.min(1,this.time/10)*Math.PI*4
      t.x+=3*Math.cos(q);t.z+=3*Math.sin(q)
    }
    if(this.freeLook){
      if(k==='horizon'){t.x=-32;t.z=54;this.height=ground(t.x,t.z)+6}
      else{
        t.x=p.x+21*Math.sin(s.az!);t.z=p.z+21*Math.cos(s.az!)
        this.height=ground(t.x,t.z)+(k==='survey'?1.3:3.6)
      }
    }else if(this.watch){
      const q=clamp(this.time/s.duration!),a=(s.az??.72)+.17*Math.sin(q*5)
      const d=this.snake?27-23*q:k==='birds'?14+q*13:78-71*q
      const center=this.level===4?s.from:post
      t.x=center.x+d*Math.sin(a);t.z=center.z+d*Math.cos(a)
      if(this.snake){t.x=-3+(1-q)*24;t.z=12-(1-q)*15+Math.sin(q*13)}
      else this.height=ground(post.x,post.z)+2.3+(k==='birds'?q*9:this.step===12?d*(.53-.35*q):d*.245)
    }
    if(!this.height)this.height=ground(t.x,t.z)+.35
    this.dist=distance(p,t);this.delta=angle(bearing(p,t)-this.yaw)
    waypoint(p,t,this.via)
    const ready=s.instant||this.dist<=(s.radius??(k==='hole'?2.1:k==='stand'?1.1:k==='pounce'?1.85:1.35))
    this.action=this.live?(this.watch?(this.locked&&k!=='birds'?k:''):ready?k:''):''
    if(this.freeLook||s.arrive||k==='pounce'&&this.time<10)this.action=''
    this.mark=this.watch?(this.snake?'snake':'sky'):k
    this.slot=k==='hole'||this.watch?2:this.action||k==='pounce'?1:0
    this.steps[0]=this.level===1?'walk':'hill'
    this.steps[1]=this.level===1?(k==='pounce'?'pounce':k==='stand'?'stand':'dig'):'stand'
    this.steps[2]=this.level===1||k==='hole'?'hole':this.snake?'snake':'sky'
    if(this.level===1&&k==='stand')this.slot=1
    if(this.level===1&&k==='trail')this.mark='walk'
    if(this.level>=3)this.stage.guide?.(this)
    if(this.watch&&!this.action)this.mark=this.steps[this.slot]='look'
    this.skill=this.action||(this.watch?'look':'walk')
    if(this.action)this.follow=this.go=false
  }
  grab(){this.clear();this.intro=0;this.helping=this.assisted=false;this.away=0}
  stick(x:number,y:number){if(this.pause.stopped)return;this.mx=x;this.my=y;if(x||y){this.follow=this.go=false;this.intro=0}}
  tap(x?:number,z?:number){
    if(!this.live||this.pause.stopped)return
    this.grab()
    if(this.action||this.kind==='birds'&&this.locked){this.press();return}
    if(this.watch||x===undefined||z===undefined||Math.hypot(x-this.target.x,z-this.target.z)<2.8)this.follow=true
    else{this.go=true;this.dest.x=x;this.dest.z=z}
  }
  press(auto=false){
    if(!this.live||this.pause.stopped)return
    this.intro=0
    if(!auto)this.helping=this.assisted=false
    if(this.den){excavate(this);if(!auto&&this.digs===3)this.learn('excavate');return}
    if(this.stage.press?.(this,auto))return
    const k=this.kind
    if(k==='birds'&&this.locked){if(this.startle<=0){this.startle=1;this.sound('sky')}return}
    if(!this.action){this.miss++;return}
    if(!auto)this.learn(this.action)
    this.flash=.38;this.sound(k==='call'?'sky':k==='carry'||k==='give'||k==='rescue'?'kit':k==='stand'?'peep':k==='hole'?'soil':k==='pounce'?'bite':k)
    if(this.watch){
      this.retries=0;this.late=this.time>this.def.duration!*.68;this.retry=false
      if(this.late)this.penalty=Math.max(1,this.penalty)
    }
    this.enter(this.step+1)
  }
  steer(dt:number){
    const p=this.hero,k=this.kind,oldX=p.x,oldZ=p.z,oldYaw=p.yaw
    const mag=Math.min(1,Math.hypot(this.mx,this.my)),manual=mag>.08||this.follow||this.go
    const err=this.watch?Math.abs(this.delta)*6:this.dist
    if(err<this.best-.18&&(!this.watch||manual)){this.best=err;if(!this.helping)this.idle=0;this.progress++}
    this.idle+=dt;if(this.idle>=3)this.show=true
    if(!this.watch&&!this.action&&manual&&this.dist<9&&this.clock>this.beat){
      this.beat=this.clock+.48+this.dist*.16;this.sound('peep')
    }
    this.away=mag&&err>this.last+.001?this.away+dt:Math.max(0,this.away-dt*.5);this.last=err
    const help=this.data.settings.help
    if(this.idle>=20&&this.idle-dt<20){this.show=true;this.sound('peep')}
    if(this.watch){
      const turn=this.follow?clamp(this.delta*3,-1,1):-this.mx
      if(this.follow||Math.abs(turn)>.05)this.turned=true
      if(!this.locked)this.yaw+=dt*turn*2.45
      if(!this.freeLook&&this.turned&&Math.abs(angle(bearing(p,this.target)-this.yaw))<(help?.38:.23)&&!this.locked){
        this.locked=true;this.learn('look');this.resetCoach();this.follow=false;this.sound('peep')
      }
      if(this.freeLook&&this.turned&&Math.abs(this.delta)<.3&&this.correct===0){this.progress++;this.correct=1;this.learn('look')}
      if(this.locked)this.yaw+=this.delta*Math.min(1,dt*9)
      const twist=angle(this.yaw-p.yaw)
      if(Math.abs(twist)>.7)p.yaw+=clamp(twist,-3*dt,3*dt)
      p.pose='stand'
    }else{
      const guided=this.helping||this.follow
      let a=bearing(p,this.via),v=guided?(k==='hole'?15:k==='pounce'?8:this.helping?6.8:5.2):mag*(k==='hole'?16:8)
      if(!guided&&this.go){a=bearing(p,waypoint(p,this.dest,p.via));v=5.5;if(distance(p,this.dest)<.3)this.go=false}
      else if(!guided){a=this.yaw+Math.atan2(-this.mx,this.my);if(help&&Math.abs(angle(a-bearing(p,this.via)))<.45)a=bearing(p,this.via)}
      v=Math.min(v,this.speedLimit)
      if(guided&&this.dist<.25)v=0
      if(!guided&&this.away>1.05&&help&&Math.abs(angle(a-bearing(p,this.via)))>1.57)v=Math.min(v,.52)
      if(this.action||k==='pounce'&&this.dist<.8)v=0
      if(manual&&!this.helping&&v>0&&Math.abs(angle(a-bearing(p,this.via)))<.45&&!this.knows("walk")){this.correct+=v*dt;if(this.correct>1.5)this.learn("walk")}else this.correct=0; if(v>0){p.x+=Math.sin(a)*v*dt;p.z+=Math.cos(a)*v*dt;avoid(p)}
      const aim=v>0?a:bearing(p,this.target)
      p.yaw+=clamp(angle(aim-p.yaw),-dt*10,dt*10)
      if(this.dist>.2&&k!=='flank')this.yaw+=clamp(this.delta,-dt*3.8,dt*3.8)
      p.pose=this.alarm&&this.time<.45?'stand':''
      const ready=!!this.action
      this.guide()
      if(!ready&&this.action){
        if(manual&&!this.helping)this.learn('walk')
        this.follow=this.go=false;this.resetCoach();this.flash=.26;this.sound('peep')
      }
      if(this.def.arrive&&this.dist<=(this.def.radius??1.25)&&v>0){
        if(!this.helping)this.learn('walk')
        this.flash=.3;this.sound('peep');this.enter(this.step+1);return
      }
    }
    p.rate=angle(p.yaw-oldYaw)/dt;p.speed=Math.hypot(p.x-oldX,p.z-oldZ)/dt
    this.guide()
  }
  tick(dt:number){
    if(this.pause.stopped||dt<=0)return
    this.clock+=dt;this.time+=dt
    if(this.mode!=='play')return
    this.recoil=Math.max(0,this.recoil-dt);this.pulse=Math.max(0,this.pulse-dt)
    this.startle=Math.max(0,this.startle-dt);this.flash=Math.max(0,this.flash-dt);this.intro=Math.max(0,this.intro-dt)
    if(this.den){inside(this,dt);return}
    if(this.stage.onTick?.(this,dt))return
    if(this.recover>0){
      if(this.stage.actors)this.stage.actors(this,dt);else family(this,dt);this.recover=Math.max(0,this.recover-dt)
      if(!this.recover){this.time=0;this.guide();this.sound('eagle')}
      return
    }
    const k=this.kind,p=this.hero,t=this.time,d=this.def.duration
    this.rise=clamp(this.rise+(this.watch||k==='flight'||k==='brother'||k==='gift'||k==='flock'?1:-1)*dt/.7)
    if(this.live){this.guide();this.steer(dt);if(k!==this.kind)return}
    else {
      p.speed=p.rate=0
      if(k==='flight'){
        p.pose='stand'
        this.yaw+=clamp(angle(bearing(p,this.snake?holes[7]:holes[0])-this.yaw),-dt*3.2,dt*3.2)
      }
      if(k==='eat'||k==='unearth'||k==='share'||k==='bite'){
        const u=k==='bite'?t+1.2:t
        p.pose=u<1.2?'dig':u<2.35?'feed':'shake'
        if(u>=1.75&&u-dt<1.75)this.sound('bite')
      }
      if(k==='dive'){
        p.pose='dive';p.sink=clamp((t-.12)*2.6)*1.5
        const f=this.goal;p.x+=(f.x-p.x)*dt*8;p.z+=(f.z-p.z)*dt*8
      }
      if(k==='sniff')p.pose=t<2?'feed':'shake'
      if(k==='empty')p.pose=t<2.6?'dig':t<4.4?'shake':'sit'
      if(k==='brother'||k==='flock'||k==='gift')p.pose=k==='gift'&&t>6?'feed':'stand'
      if(k==='kits')p.pose='sit'
      if(k==='bite'&&t<.32){
        p.x+=Math.sin(p.yaw)*dt*2.1;p.z+=Math.cos(p.yaw)*dt*2.1
      }
    }
    if(this.stage.actors)this.stage.actors(this,dt)
    else family(this,dt)
    if(k!==this.kind||!d||t<d)return

    // Keep the first viewing lesson available even when the flock has flown past.
    if((k==='birds'&&!this.locked||this.freeLook&&!this.correct)&&!this.knows('look')){
      this.time=0;this.show=true;this.miss++;return
    }
    if(this.watch&&!this.freeLook&&k!=='birds'){
      this.retries++;this.sound(k);this.penalty=Math.max(1,this.penalty);this.retry=this.late=true
      if(this.step===12||this.level===4){this.startle=1;this.recover=3.45;this.enter(this.step);return}
    }
    if(k==='flight'&&this.retry){this.retry=false;this.enter(this.step-1)}
    else this.enter(this.step+1)
  }
}
