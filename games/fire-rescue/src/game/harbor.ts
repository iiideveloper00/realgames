import { HarborView } from '../render/harbor.ts'
import { Crossing, crew, posts, stops } from '../sim/harbor.ts'
import type { MissionDef } from '../missions.ts'
import type { Host,Result } from './run.ts'
import { actionAt } from './guidance.ts'
import { buzz } from './hud.ts'

export type HarborStage='start'|'mist'|'cross'|'crew'|'gust'|'deck'|'boat'|'rainbow'
export class Harbor extends HarborView {
  m:MissionDef
  h:Host
  res:Result|null=null
  private attempted=false
  private travel=0
  private stepSound=0
  private returning=false
  private waitRelease=false
  private readyTime=0
  private shown=''
  private startedAt=0
  constructor(m:MissionDef,pl:ConstructorParameters<typeof HarborView>[1],tier:ConstructorParameters<typeof HarborView>[2],
    fx:ConstructorParameters<typeof HarborView>[3],h:Host){
    super(new Crossing(),pl,tier,fx,h.vm,m.variant??0)
    this.m=m;this.h=h
    const g=h.guide!
    g.deck=true;g.trail=this.trail
    h.hud.el.classList.add('harbor')
  }
  get p(){return this.sim.p}
  map(){return this.sim.deck}
  get done(){return !!this.sim.finale}
  preview(stage:HarborStage){
    const [n,x,z,yaw,t]={
      start:[0,-18,0,-Math.PI/2,0],mist:[1,0,-6.8,0,22],cross:[2,0,-17,0,38],
      crew:[2,0,-36.3,0,61],gust:[5,6,-61,0,95],deck:[8,13,-78,Math.PI,133],
      boat:[9,14.9,-29.4,-2.52,188],rainbow:[stops.length,14.9,-29.4,-2.52,190],
    }[stage]
    const s=this.sim
    Object.assign(s.p,{x,z,yaw});s.n=n;s.t=t;s.fan=+s.mist
    if(stage==='rainbow')s.finale=.001
    this.pose()
    this.h.coach?.again()
  }
  showControls(){
    if(!this.done)return
    this.h.guide!.hide();this.h.coach?.none()
    this.h.input.enabled=false;this.h.input.reset();this.h.hud.show(true)
  }
  // 先保存這一局。演出結束只顯示同一份成績。
  private earned?:Result
  private finish(){
    if(this.earned)return
    const s=this.sim,h=this.h,manual=!h.guide!.assisted
    this.earned={ok:true,why:'',m:this.m,time:s.t,people:3,pets:0,who:[...crew],saved:[...crew],
      stars:manual?2+Number(s.t<=this.m.par):1,all:manual,water:s.water,heat:0,bd:0,air:1,left:0}
    h.settle?.(this.earned)
  }
  update(dt:number){
    if(this.res)return
    const s=this.sim,h=this.h,g=h.guide!,i=h.input,a=h.audio
    s.step(dt)
    if(this.done){
      if(s.finale>=3 && s.finale-dt<3){a.douse();a.cheer()}
      this.finish()
      if(s.finale>=12)h.end(this.res=this.earned!)
      return
    }
    if(g.freeze>0){g.freeze-=dt;return}
    const dest=s.target,lesson='deck_'+dest.icon,ready=s.ready
    const push=Math.hypot(i.mx,i.my)>.06
    if(this.waitRelease){g.idle=0;if(!push){this.waitRelease=false;g.consume();g.helping=false}}
    if(!this.attempted && (push||i.touching)){this.attempted=true;g.idle=0}
    g.tick(dt,dest.id,s.distance)
    // 剛登場完全沒碰過時只示範。按住反方向也能轉回來，但不會替他按下一顆。
    if(!ready && this.attempted && g.auto && !g.waitingForInput && !this.waitRelease){
      if(push && g.idle>=6)this.returning=true
      if(!i.touching && !push && g.idle>=10 && !g.helping){g.assist();g.returnTime=2}
    }
    if(this.returning){
      if(!push || !g.auto)this.returning=false
      else if(!g.helping)g.assist()
    }
    if(g.route(dt,s.deck,s.p,dest))this.trail.set(g.path)
    const [mx,my]=g.steer(s.p,s.deck,dest,dt,ready,ready)
    const moving=!ready && !this.waitRelease
    const before=s.distance
    if(moving){
      const d=s.walk(dt,mx,my)
      if(d && (this.stepSound-=d)<=0){a.step(.45);this.stepSound=.62}
      if(!g.helping && s.distance<before && (this.travel+=d)>.38){
        g.moved(g.walking?'pt':'mv');this.travel=0
      }
    }
    const now=s.ready
    if(now && !ready){
      if(g.helping){g.consume();this.waitRelease=push}
      this.returning=g.walking=g.helping=false
      g.made()
    }
    this.pose()
    const icon=now?dest.icon:''
    g.distance=s.distance
    g.tally(Number(s.n>posts[0])+Number(s.n>posts[1])+Number(s.n>posts[2]),crew.length)
    g.world(this.cam,dest,icon,['ship','fog','boat'],s.segment)
    const changed=this.shown!==dest.id+icon
    if(changed){this.shown=dest.id+icon;this.startedAt=s.t;this.readyTime=0}
    if(now)this.readyTime+=dt
    // 只接受已經亮起的這一步，走近時的最後一次點路不算操作。
    const request=g.request(now && !changed && !this.waitRelease,lesson)
    if(!this.attempted && (g.walking||g.wrong)){this.attempted=true;g.idle=0}
    if(request && s.advance()){
      g.success(lesson,request==='manual')
      h.coach?.none();this.travel=0
      if(s.mist){a.douse();buzz(48)}
      else if(dest.icon==='support'){a.win();buzz(26)}
      else {a.burst(180,.65,.42,.38,'lowpass',0,65);buzz(32)}
      if(this.done){
        this.finish();this.showControls();this.cam.clearViewOffset()
        a.silence();a.tone(102,1.5,.14,'triangle',0,79)
      }
      return
    }
    const first=!h.save.seen['c_'+lesson]
    const q=g.pin!
    const show=now?this.readyTime>=(first?.35:5):!g.walking && !push && !g.helping &&
      (s.n===0 || s.t-this.startedAt>.52)
    h.coach?.display(show || g.idle>=5 || g.slow || h.coach.tour && !g.walking
      ?{kind:'tap',id:now?lesson:'pt',at:now?actionAt(g.left):[q.x,q.y]}:null)
    a.mix({fire:s.mist?.69:dest.icon==='fog'?.77:.18,roar:s.mist?.25:.08,flow:s.mist?1:0,
      fog:s.mist,steam:s.mist?.42:0,breath:0,rate:0,mask:false,low:false,amb:1})
  }
  override dispose(){this.h.hud.el.classList.remove('harbor');super.dispose()}
}
