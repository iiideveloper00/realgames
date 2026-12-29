import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Game } from './game';
import type { RescueRun } from '../core/save';
import { clamp, lerp, smooth, view } from '../core/util';
import { Pass } from '../world/pass';
import { world } from '../world/terrainMat';
import { actionCenter, hitsMarker, waypoint } from '../ui/waypoint';
import type { Ic } from '../ui/hud';

export const ROAD=32;
const steps:Ic[]=['grapple','excavator','bridge'];
const keys=['clamp','release','scoop','spread','lift','seat'];
const icons:Ic[]=['grapple','unload','excavator','dump','hook','bridge'];
const labels=['夾石','放上車','鏟土','鋪平','吊橋節','架橋'];
const stations=[-10,-1,2.1];
const END=46; // 8 顆石、8 斗土、6 節橋各兩次操作，另有兩段移車

export class Rescue {
  readonly site:Pass;
  readonly run:RescueRun;
  private idle=0;
  private waiting=false;
  private aid=false;
  private elapsed=0;
  private steer=0;
  private wrong=0;
  private tapped=false;
  private pad=false;
  private origin=[0,0];
  private demo=0;
  private aim=new Vector3();
  private actor=new Vector3();
  private focus=new Vector3();
  end=0;
  constructor(readonly g:Game,day:number,cp?:RescueRun) {
    this.run=cp && cp.day===day && Number.isInteger(cp.step) && cp.step>=0 && cp.step<END &&
      Number.isFinite(cp.seconds) && cp.seconds>=0 && Number.isInteger(cp.aids) && cp.aids>=0
      ?cp:{day,step:0,seconds:0,aids:0};
    this.site=new Pass(g);
  }
  async build() {
    await this.site.build(this.run.day);
    this.setup();
    this.focus.copyFrom(this.aim);
  }
  get fast(){return this.run.seconds<=240 && !this.run.aids;}
  get travel(){return this.run.step===16 || this.run.step===33;}
  get busy(){return !!(this.end || this.elapsed);}
  private get index(){const s=this.run.step; return Math.floor((s-(s>16?1:0)-(s>33?1:0))/2);}
  private get stage(){return this.index<8?0:this.index<16?1:2;}
  private get drop(){return !this.travel && !!((this.run.step-this.stage)%2);}
  private get action(){return 2*this.stage+Number(this.drop);}
  private get key(){return 'road-'+(this.travel?'walk':keys[this.action]);}
  private setup() {
    const i=this.index,g=this.g;
    g.stage=this.stage; g.prog=this.run.step/END;
    this.site.position(stations[this.stage-Number(this.travel)]);
    this.site.arrange(i,this.drop,this.travel);
    if(this.travel) this.aim.set(-5.55,.33,stations[this.stage]);
    else this.aim.copyFrom(this.site.at(i,this.drop));
    if(this.stage===1 && this.drop) this.aim.y=.09;
    if(this.stage===0 && this.drop) this.aim.y=3;
    g.target=this.aim;
    this.idle=this.demo=this.wrong=this.elapsed=0;
    this.cancel(); this.aid=false; g.hud.aid(false);
  }
  replay(){this.demo=0;}
  cancel(){this.pad=this.tapped=false; this.steer=0;}
  private get ready(){return !this.busy && !this.g.frozen && !this.g.loading && this.g.state==='play';}
  down(x:number,y:number){
    if(!this.ready) return false;
    const g=this.g, b=actionCenter(g.inp.mirror);
    this.origin=[x,y];
    this.tapped=hitsMarker(g.marker,x,y) || Math.hypot(x-b.x,y-b.y)<50;
    this.pad=!this.tapped && this.travel && (g.inp.mirror?x>view.w/2:x<view.w/2);
    if(!this.pad && !this.tapped && this.demo>1) this.replay();
    return this.tapped || this.pad;
  }
  move(x:number,y:number){
    const dx=x-this.origin[0],dy=y-this.origin[1];
    if(Math.hypot(dx,dy)>26) this.tapped=false;
    if(this.pad) this.steer=clamp((dx*Math.sin(-this.g.camYaw())-dy*Math.cos(this.g.camYaw()))/46,-1,1);
  }
  up(x:number,y:number){
    this.move(x,y);
    const tap=this.tapped; this.cancel();
    if(tap) this.command();
  }
  command(assist=false){
    if(!this.ready) return;
    this.waiting=this.aid=assist;
    if(assist) {this.run.aids++; this.g.hud.aid(true); this.g.teach.assisted();}
    this.elapsed=.001;
    this.g.snd.play('creak',.38,1.26); this.g.buzz(12);
    if(!this.travel) this.hide();
  }
  get canHelp(){return this.idle>=10 && !this.busy;}
  private hide(){
    const g=this.g,h=g.hud; g.marker=undefined; h.tag(null); h.hand(null);
    h.stick('sl',null); h.actions([]); h.flag('lead',false);
  }
  private complete(){
    const g=this.g;
    if(!this.aid) {g.teach.input(); g.teach.did(this.key); this.waiting=false;}
    g.hud.bump();
    if(++this.run.step===END) this.finish();
    else this.setup();
    void g.flush();
  }
  private finish(){
    const g=this.g,p=g.save.rescue,r=this.run;
    const stars=1+Number(!r.aids)+Number(this.fast);
    if(r.day){
      delete p.daily;
      if(r.day>p.last){p.last=r.day;p.stars=stars;}
      else if(r.day===p.last) p.stars=Math.max(p.stars,stars);
    }else {delete p.route; p.best=Math.max(p.best,stars);}
    world.rain=0; g.scene.fogDensity=.003;
    g.hud.cine(''); this.end=.001; g.prog=1; g.target=undefined;
    this.cancel(); this.hide(); g.hud.aid(false); g.hud.objective(null,0);
    g.snd.play('horn'); g.crowd.cheer(4);
  }
  update(dt:number){
    const g=this.g,e=g.m.excavator,r=this.run;
    if(this.end){
      const t=this.end+=dt;
      if(t>=2 && t-dt<2) g.snd.play('siren',.74);
      if(t>=6.5 && t-dt<6.5){g.crowd.cheer(8); g.snd.play('whistle');}
      this.site.convoy(t);
      if(t>14.2) g.rescueDone();
      return;
    }
    r.seconds+=dt; this.demo+=dt;
    world.rain=.62*(1-smooth(7,31,r.step)); world.wet=.75-.38*g.prog;
    g.scene.fogDensity=.008-.005*smooth(8,42,r.step);
    if(!this.elapsed){
      this.idle+=dt;
      // 尚未親手做過只開放暫停頁的一步協助，不讓計時器帶過第一次。
      if(this.canHelp && !this.waiting && !g.save.precise && !g.teach.need(this.key) && !g.teach.touching) this.command(true);
    }
    if(this.travel){
      const goal=this.aim.z;
      if(this.steer<-.15) this.wrong+=dt;
      else if(this.steer>.15) this.wrong=0;
      const power=this.elapsed?1:this.wrong>=6?Math.max(.5,this.steer):this.steer;
      // 推錯時退回起點，不算到站，需玩家向前或點一下目的地。
      const limit=this.wrong>=6 && !this.elapsed && this.steer<=0?Math.max(e.z,stations[this.stage-1]):goal;
      const z=clamp(e.z+4.2*dt*power,stations[this.stage-1]-2.3,limit);
      if(e.z!==z){
        if(z>e.z && this.steer>0) this.idle=0;
        this.site.position(z); this.site.pose(this.index,false,0,true);
      }
      if(z>=goal-.01) this.complete();
    }else if(this.elapsed){
      const duration=this.drop?2.1:2.35, u=clamp((this.elapsed+=dt)/duration);
      this.site.pose(this.index,this.drop,u);
      const hit=this.drop?.57:.34;
      if(u>=hit && (this.elapsed-dt)/duration<hit) this.site.impact(this.index,this.drop);
      if(u>=1) this.complete();
    }
    if(this.end) return;
    if(!this.elapsed || this.travel) Vector3.LerpToRef(this.focus,this.aim,1-Math.exp(-dt*5),this.focus);
    else {
      // 趁夾臂迴轉時跟拍，新的可點目標出現時鏡頭已就位。
      const i=this.index;
      const next=this.drop?i===7 || i===15 || i===21?this.aim:this.site.at(i+1,false):this.site.at(i,true);
      Vector3.LerpToRef(this.aim,next,smooth(1.86,3.64,this.elapsed),this.focus);
    }
  }
  camera(eye:Vector3,look:Vector3) {
    const e=this.g.m.excavator,f=this.focus;
    const pulse=this.elapsed && !this.travel?Math.sin(Math.PI*clamp(this.elapsed/3.85)):0;
    const near=this.stage<2 && !this.travel;
    look.set(lerp(e.x,f.x,near?.54:.69),(near?2.52:view.h<350?4.15:3.15)+.47*f.y,lerp(e.z,f.z,near?.56:.71));
    const side=smooth(-2.5,-6.5,f.z-e.z);
    eye.set(look.x+5+10*side-pulse,look.y+9.8-.7*pulse,look.z-14+10*side);
    if(near) eye.set(look.x+4.3+8.6*side-pulse,look.y+7.45-.7*pulse,look.z-11.8+8.6*side);
    if(!this.end) return;
    const t=this.end,enter=smooth(0,2.4,t),pan=smooth(2,10,t),wide=smooth(7,14,t);
    look.set(lerp(look.x,0,enter),lerp(look.y,1.2,enter),lerp(look.z,3+13*pan,enter));
    eye.set(lerp(eye.x,10+wide*7,enter),lerp(eye.y,3.1+wide*7,enter),lerp(eye.z,13-12*pan,enter));
  }
  hint(dt:number){
    if(this.end) return;
    const g=this.g,h=g.hud,e=g.m.excavator,i=this.index;
    const n=this.stage===2?6:8;
    h.objective(steps,g.prog,(i%8)+'/'+n,this.stage);
    if(this.elapsed && !this.travel) return;
    const side=g.inp.mirror?-1:1, icon=this.travel?'go':icons[this.action];
    g.scene.updateTransformMatrix();
    const p=g.screen(this.aim), a=g.screen(this.actor.set(e.x,e.y+1.3,e.z));
    const m=g.marker=waypoint(p,icon,Vector3.Distance(this.actor,this.aim),0,this.travel?-side:0,side,a,g.marker,dt);
    h.guide(m,[a,p],this.idle>=5); h.flag('lead',this.idle>=6);
    const base=g.inp.base,yaw=g.camYaw();
    h.stick('sl',this.travel?{...base,dx:-Math.sin(yaw)*this.steer,dy:-Math.cos(yaw)*this.steer}:null);
    h.actions([{id:'work',icon,label:this.travel?'就位':labels[this.action],hot:!this.elapsed}]);
    if(this.elapsed || this.steer>.1){h.hand(null);return;}
    const t=this.demo%1.6;
    if(this.travel){
      const x=-Math.sin(yaw)*52,y=-Math.cos(yaw)*52,u=smooth(.18,.93,t);
      h.hand(base.x+x*u,base.y+y*u,t>.16 && t<1.25,.95,-1,[base.x,base.y,base.x+x,base.y+y]);
    }else{
      const b=actionCenter(g.inp.mirror);
      h.hand(b.x,b.y,t>.3 && t<.73,.96);
    }
  }
  preview(stage:string){
    this.run.step=stage==='soil'?17:stage==='bridge'?42:stage==='exit'?45:1;
    this.setup(); this.focus.copyFrom(this.aim);
    if(stage==='exit'){this.site.pose(21,true,1);this.complete();}
    this.g.camSnap();
  }
}
