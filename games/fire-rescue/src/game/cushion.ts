import type { MissionDef } from '../missions.ts'
import { CushionView } from '../render/cushion.ts'
import { CushionSim, impact, type CushionStage } from '../sim/cushion.ts'
import { actionAt } from './guidance.ts'
import { buzz } from './hud.ts'
import type { Host, Result } from './run.ts'

export type { CushionStage }
export class Cushion extends CushionView {
  h:Host
  m:MissionDef
  res:Result|null=null
  private attempted=false
  private helpMove=false
  private assistedLeg=false
  private releaseStick=false
  private rolling=0
  private lit=false
  private lastRoute=''
  constructor(m:MissionDef,pl:ConstructorParameters<typeof CushionView>[1],tier:ConstructorParameters<typeof CushionView>[2],
    fx:ConstructorParameters<typeof CushionView>[3],h:Host){
    super(new CushionSim(m.cushion==='mall',m.variant),pl,tier,fx)
    this.m=m;this.h=h
    const g=h.guide!
    g.deck=true;g.trail=this.trail
    h.hud.el.classList.add('cushion')
  }
  get p(){return this.sim.p}
  get done(){return this.sim.acting}
  map(){return this.sim.grid}
  preview(stage:CushionStage){this.sim.preview(stage);this.pose();this.h.coach?.again()}
  showControls(){
    const h=this.h
    if(this.done){h.guide!.hide(!!this.sim.finale);h.coach?.none();h.input.enabled=false;h.input.reset()}
    h.hud.show(true)
  }
  // 先保存這一局。演出結束只顯示同一份成績。
  private earned?:Result
  private finish(){
    if(this.earned)return
    const s=this.sim,h=this.h,manual=!h.guide!.assisted,pets=+!s.mall
    this.earned={ok:true,why:'',m:this.m,time:s.t,people:s.people.length-pets,pets,who:[...s.people],saved:[...s.people],
      stars:manual?2+Number(s.t<=this.m.par && !s.misses):1,all:manual,water:s.water,heat:s.misses,bd:0,air:1,left:0}
    h.settle?.(this.earned)
  }
  update(dt:number){
    if(this.res)return
    const s=this.sim,h=this.h,g=h.guide!,i=h.input,a=h.audio,acting=this.done
    const before=s.jump,final=s.finale
    s.step(dt)
    if(acting){
      this.pose()
      if(before<impact && s.jump>=impact){
        a.burst(160,.75,.45,.66,'lowpass',0,65);a.tone(103,.41,.19,'sine',0,253);buzz([44,58,20])
        a.cheer()
        for(const p of this.npc)p.hop=.8
        if(s.people[s.n]==='cat')a.meow(0,.55)
      }
      if(s.finale){
        const cheer=s.mall?6:1
        if(!final){g.hide();a.meow(.1,.57)}
        if(final<cheer && s.finale>=cheer){a.cheer();a.win()}
        this.finish()
        if(s.finale>=(s.mall?12:8))h.end(this.res=this.earned!)
        return
      }
      if(this.done)return
      i.reset();i.enabled=true;this.showControls();g.made();g.freeze=0
    }
    if(g.freeze>0){g.freeze-=dt;return}
    const push=Math.hypot(i.mx,i.my)>.06,was=s.parked
    if(!this.attempted && (push||i.touching)){this.attempted=true;g.idle=0}
    g.tick(dt,s.target.id,s.distance)
    // 帶回時仍按著的舊手勢，放開前不能解除下一步的等待。
    if(this.releaseStick){g.consume();g.helping=false;g.idle=0;this.releaseStick=push}
    if(!was){
      // 左手朝落點或朝螢幕上的箭頭推都可以。一指點箭頭則只走完這段。
      const dx=s.destX-s.p.x,dz=s.destZ-s.p.z,q=g.pin
      const toward=dx*i.mx+dz*i.my>.14*s.distance || q && (q.x-this.centerX)*i.mx+(q.y-this.centerY)*i.my>4
      if(push && toward){g.walking=false;this.helpMove=g.helping=false}
      if(this.attempted && g.auto && !g.waitingForInput && g.idle>=(push?6:10))this.helpMove=true
      if(!g.auto || g.walking)this.helpMove=false
      if(this.helpMove){this.assistedLeg=true;g.assist()}
      const moved=s.move(dt,i.mx,i.my,!!(g.walking||this.helpMove||push&&toward))
      if(moved && (this.rolling-=moved)<=0){a.step(.38);a.click(.047,420);this.rolling=.47}
      if(s.parked){
        if(this.helpMove){g.consume();this.releaseStick=push}
        if(!this.assistedLeg&&!s.nozzle)h.coach?.did('pad_push')
        this.assistedLeg=false
        this.helpMove=g.walking=g.helping=false;g.made()
        a.click(.14,695);buzz(21)
      }
    }
    const dest=s.target,ready=s.parked&&!s.blocked,lesson='pad_'+s.action
    // 廣場沒有障礙。光點一路沿實際車轍鋪到落點，不走格子搜尋的直角彎。
    const first=g.path[0]
    if(!first||this.lastRoute!==dest.id||Math.hypot(first[0]-s.p.x,first[1]-s.p.z)>.35||!was&&s.parked){
      this.lastRoute=dest.id
      const n=Math.max(1,Math.ceil(s.distance/s.grid.cs))
      g.path=Array.from({length:n+1},(_,k)=>[s.p.x+(dest.x-s.p.x)*k/n,s.p.z+(dest.z-s.p.z)*k/n])
      this.trail.set(g.path)
    }
    this.pose()
    g.distance=s.distance;g.standby=s.action
    g.tally(s.n,s.people.length)
    g.world(this.cam,dest,ready?s.action:'',s.nozzle?['inflate','support','straight']:['cart','inflate','support'],0)
    const wrong=g.wrong
    // 這格才亮時丟掉先前的點擊。錯過煙隙可再試，不消耗人命。
    const request=g.request(ready && this.lit && !this.releaseStick,lesson)
    if(s.parked && s.blocked && (g.wrong>wrong || g.walking)){s.misses++;g.walking=false}
    if(!this.attempted && (g.walking||g.wrong)){this.attempted=true;g.idle=0}
    this.lit=ready
    if(request && s.act()){
      g.success(lesson,request==='manual');this.lit=false;this.showControls()
      if(s.jump){a.burst(520,.64,1.22,.52,'bandpass',0,2750);a.tone(71,.92,.12,'triangle',0,153);buzz(31)}
      else if(s.finale){this.finish();a.douse();buzz(55)}
      else a.win()
      return
    }
    const q=g.pin!
    const show=g.slow||g.idle>=5||h.coach?.tour
    if(push&&!s.parked&&show&&!this.helpMove&&!g.walking){
      const k=52/Math.max(.1,s.distance)
      h.coach?.display({kind:'drag',id:'pad_push',at:i.homeAt(),v:[(dest.x-s.p.x)*k,(dest.z-s.p.z)*k]})
    }else h.coach?.display(ready && (show||!h.save.seen['c_'+lesson]||g.idle>.8)
      ?{kind:'tap',id:lesson,at:actionAt(g.left)}
      :!s.parked && !this.helpMove && !push && !g.walking
        ?{kind:'tap',id:'pt',at:[q.x,q.y]}:null)
    a.mix({fire:.34+s.smoke*.31,roar:.11+s.smoke*.35,flow:0,fog:false,steam:0,breath:0,rate:0,mask:false,low:false,amb:1})
  }
  override dispose(){this.h.hud.el.classList.remove('cushion');super.dispose()}
}
