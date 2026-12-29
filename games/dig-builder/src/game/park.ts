import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Game } from './game';
import type { ParkRun } from '../core/save';
import type { Ic } from '../ui/hud';
import { actionCenter, hitsMarker, waypoint } from '../ui/waypoint';
import { clamp, lerp, smooth, view } from '../core/util';
import { Fair } from '../world/fair';
import { Track, tau, thrill, type Rail } from './track';

const duration=4;
const names={flat:'直線',bend:'彎道',rise:'上坡',dive:'俯衝'};
export class Park {
  readonly run:ParkRun;
  readonly track:Track;
  readonly site:Fair;
  readonly steps:Ic[];
  readonly goal:number;
  private aim=new Vector3();
  private actor=new Vector3();
  private focus=new Vector3();
  private next=new Vector3();
  private idle=0;
  private demo=0;
  private wrong=0;
  private waiting=false;
  private aided=false;
  private elapsed=0;
  private steer=0;
  private ox=0;
  private oy=0;
  private pad=false;
  private tap=false;
  private choice:Rail[]=[];
  private pick=0;
  private pending?:Rail;
  private shown=false;
  private segment=-1;
  private rideAt=0;
  rideView=0;
  private gate=false;
  private label='';
  end=0;
  constructor(readonly g:Game,readonly sea:boolean,day:number,cp?:ParkRun){
    this.steps=['go','coaster',sea?'wheel':'train'];
    this.goal=sea?45+day%7:23;
    const t=new Track(sea,day);
    const valid=cp && cp.day===day && Array.isArray(cp.rails) && cp.rails.length<=t.n &&
      Number.isInteger(cp.wheel) && cp.wheel>=0 && cp.wheel<6 && (cp.wheel===0 || cp.rails.length===t.n) &&
      (sea || cp.rails.length<t.n) && typeof cp.moved==='boolean' && (cp.moved || !cp.rails.length) &&
      Number.isFinite(cp.seconds) && cp.seconds>=0 && Number.isInteger(cp.aids) && cp.aids>=0 &&
      cp.rails.every(k=>t.add(k as Rail));
    this.track=valid?t:new Track(sea,day);
    this.run=valid?cp:{day,rails:[],wheel:0,moved:false,seconds:0,aids:0};
    this.site=new Fair(g,this.track);
  }
  get travel(){return !this.run.moved;}
  get busy(){return !!(this.end || this.elapsed);}
  get canHelp(){return !this.busy && this.idle>=10;}
  get stars(){return 1+Number(this.track.score>=this.goal*.52)+Number(this.track.score>=this.goal && !this.run.aids);}
  private get wheel(){return this.run.rails.length===this.track.n;}
  private get key(){return this.travel?'parkMove':this.wheel?'parkWheel':'parkRail';}
  private get ready(){return !this.busy && !this.g.frozen && !this.g.loading && this.g.state==='play';}
  async build(){
    await this.site.build();
    this.g.m.crane.place(0,this.travel?-9:-2,0);
    this.site.wheelPose(this.run.wheel);
    this.setup();
  }
  private setup(){
    const {g,run:r,track:t}=this,i=r.rails.length;
    this.elapsed=this.idle=this.wrong=this.demo=0;
    this.shown=this.aided=false;
    this.cancel(); g.hud.aid(false);
    g.stage=this.travel?0:this.wheel?2:1;
    g.prog=(i+r.wheel)/(t.n+(this.sea?6:0));
    this.label=this.travel?'':this.wheel?r.wheel+'/6':i+'/'+t.n;
    this.choice=g.stage===1?t.options():[];
    const k=(i+r.day)%7, preferred=k<2?'rise':k===3 || k===5?'dive':k===4?'flat':'bend';
    this.pick=Math.max(0,this.choice.indexOf(preferred));
    if(this.travel)this.aim.set(0,g.ter.groundAt(0,-2)+.19,-2);
    else if(this.wheel)this.site.wheelPoint(r.wheel,this.aim);
    else t.sample(i+.5,this.aim);
    g.target=this.aim;
    this.focus.copyFrom(this.aim);
    this.parkHook();
  }
  private parkHook(){
    const c=this.g.m.crane,p=this.aim;
    if(this.travel)c.railPose(0,6.5,c.z+8);
    else c.railPose(p.x,p.y+4.42,p.z);
  }
  replay(){this.demo=0;}
  cancel(){this.tap=this.pad=false;this.steer=0;}
  down(x:number,y:number){
    if(!this.ready)return false;
    const b=actionCenter(this.g.inp.mirror);
    this.ox=x; this.oy=y;
    this.tap=hitsMarker(this.g.marker,x,y) || Math.hypot(x-b.x,y-b.y)<48;
    this.pad=!this.tap && this.travel && (this.g.inp.mirror?x>view.w/2:x<view.w/2);
    if(!this.pad && !this.tap && this.demo>1)this.replay();
    return this.tap || this.pad;
  }
  move(x:number,y:number){
    const dx=x-this.ox,dy=y-this.oy, a=this.g.camYaw();
    if(Math.hypot(dx,dy)>25)this.tap=false;
    if(this.pad)this.steer=clamp((-dx*Math.sin(a)-dy*Math.cos(a))/46,-1,1);
  }
  up(x:number,y:number){
    this.move(x,y);
    const tap=this.tap; this.cancel();
    if(tap)this.command();
  }
  command(assist=false,index?:number){
    if(!this.ready || index!==undefined && !this.choice[index])return;
    const {g,run:r,track:t}=this,i=r.rails.length;
    if(!this.travel && !this.wheel){
      this.pending=this.choice[index??this.pick];
      if(!t.add(this.pending))return;
      this.site.fit(i); t.sample(i+.5,this.aim);
    }
    this.aided=this.waiting=assist;
    if(assist){r.aids++;g.teach.assisted();g.hud.aid(true);}
    this.elapsed=.001;
    this.cancel(); g.snd.play('creak',.48,1.04);g.buzz(13);
    if(!this.travel){
      this.hide();
      if(this.wheel)this.site.wheelPoint((r.wheel+1)%6,this.next);
      else if(i===t.n-1 && this.sea)this.site.wheelPoint(0,this.next);
      else t.sample(i+1.5,this.next);
      this.site.pose(this.wheel?r.wheel:i,this.wheel,0,this.aim);
    }
  }
  private hide(){
    const {g}=this,h=g.hud;
    g.marker=g.target=undefined;
    h.tag(null); h.hand(null); h.stick('sl',null);h.actions([]);h.flag('lead',false);
    h.rails([],0,0,0);
  }
  private lock(){
    const {g,run:r}=this;
    if(!this.aided){g.teach.input();g.teach.did(this.key);this.waiting=false;}
    if(this.travel)r.moved=true;
    else if(this.wheel)r.wheel++;
    else r.rails.push(this.pending!);
    this.pending=undefined;
    g.hud.bump();
    if(this.wheel && (!this.sea || r.wheel===6))this.finish();
    else this.setup();
    void g.flush();
  }
  private finish(){
    const {g,run:r}=this,p=g.save.park;
    if(r.day){
      delete p.daily;
      if(r.day>p.last){p.last=r.day;p.stars=this.stars;}
      else if(p.last===r.day)p.stars=Math.max(p.stars,this.stars);
    }else{
      if(this.sea){delete p.beach;p.pier=Math.max(p.pier,this.stars);}
      else {delete p.small;p.junior=Math.max(p.junior,this.stars);}
      p.record=Math.max(p.record,this.track.score);
    }
    this.end=.001;this.elapsed=0;this.hide();this.cancel();g.stage=2;g.prog=1;
    g.hud.aid(false);g.hud.objective(this.steps,1,'',2);g.hud.cine('');
    g.m.crane.setVisible(false);g.m.crane.load=g.m.crane.hyd=0;
    this.site.wheelPose(r.wheel); this.site.opening(0,0,0);
    g.snd.play('whistle');g.crowd.cheer(2);
  }
  update(dt:number){
    const {g,run:r}=this,c=g.m.crane;
    if(this.end){this.film(dt);return;}
    r.seconds+=dt;this.demo+=dt;
    if(!this.elapsed){
      this.idle+=dt;
      if(this.canHelp && !this.waiting && !g.save.precise && !g.teach.need(this.key) && !g.teach.touching)this.command(true);
    }
    if(this.travel){
      if(this.steer<-.15)this.wrong+=dt;
      else if(this.steer>.15)this.wrong=0;
      const back=this.wrong>=6 && this.steer<=0 && !this.elapsed;
      const power=this.elapsed?1:back?.6:this.steer;
      const z=clamp(c.z+power*dt*3.6,-11,back?Math.max(-9,c.z):-2);
      if(z!==c.z){
        if(this.steer>.15)this.idle=0;
        c.track.off[0]+=z-c.z;c.track.off[1]+=z-c.z;c.track.roll();
        c.place(0,z,0);this.parkHook();
      }
      if(z>=-2.001)this.lock();
      return;
    }
    if(!this.elapsed)return;
    const u=clamp((this.elapsed+=dt)/duration),i=this.wheel?r.wheel:r.rails.length;
    c.hyd=.65;c.load=.46;c.rpm=1.06;
    this.site.pose(i,this.wheel,u,this.aim);
    Vector3.LerpToRef(this.aim,this.next,smooth(.82,1,u),this.focus);
    if(u>=.75 && u-dt/duration<.75){
      const p=this.aim;
      g.snd.play('clank',.75,.91+.05*(i%3));g.snd.play('bolt',.72);
      g.buzz([18,34,26]);g.fx.puffs.dust(p.x,p.y+.12,p.z,.57,.17);
    }
    if(u>=1){c.hyd=c.load=0;c.rpm=.72;this.lock();}
  }
  private film(dt:number){
    const {g,track:t}=this;
    this.end+=dt;
    const u=clamp(this.end/t.n), after=this.end-t.n;
    // 一圈從月台慢慢出發，煞車時也沒有瞬間速度變化。
    this.rideAt=t.n*(u-.84*Math.sin(tau*u)/tau);
    const i=Math.min(t.n-1,Math.floor(this.rideAt));
    if(i!==this.segment){
      this.segment=i;
      const v=thrill[t.route[i]];
      g.snd.play('clank',.1+.045*v,1.36);
      if(v===3 && after<0)g.buzz([18,45,24]);
      if(v && (v===3 || i%4===2)){
        g.snd.play('scream',.18+.23*v,.8+.13*v);
        g.snd.play('cheer',.12+.16*v);
      }
    }
    if(after>2 && !this.gate){
      this.gate=true; this.site.admit();g.snd.play('cheer',.92);
    }
    this.site.opening(dt,smooth(-.5,5,after),this.rideAt,after);
    if(after>(this.sea?14:7))g.parkDone();
  }
  overview(dt=0){
    this.end=Math.max(this.end,this.track.n+(this.sea?14:7))+dt;
    this.rideAt=this.track.n;
    if(!this.gate){this.gate=true;this.site.admit();}
    this.site.opening(dt,this.sea?1:0,this.rideAt,this.end-this.track.n);
  }
  skip(){
    if(this.end<this.track.n && this.sea){this.end=this.track.n;this.film(0);}
    else this.g.parkDone();
  }
  camera(eye:Vector3,look:Vector3){
    const {track:t,run:r}=this;
    if(this.end){
      this.site.ride(this.rideAt,eye,look);
      const after=this.end-t.n, pull=smooth(0,this.sea?6:4,after);
      this.rideView=1-pull;
      const radius=t.radius,pan=smooth(2,14,after);
      // 先升過月台欄杆與入口拱門，再往外拉。
      eye.set(lerp(eye.x,-14+22*pan,pull),lerp(eye.y,this.sea?18:12,pull)+3.5*Math.sin(Math.PI*Math.sqrt(pull)),lerp(eye.z,-radius*2.28-5,pull));
      look.set(lerp(look.x,0,pull),lerp(look.y,this.sea?8:4,pull),lerp(look.z,-3,pull));
      return;
    }
    if(this.travel){
      eye.set(12,11,-16);look.set(0,2.7,-4.8);return;
    }
    const a=(r.rails.length+.5+smooth(.82,1,this.elapsed/duration))*tau/t.n;
    const p=this.focus,zoom=1.8*Math.sin(Math.PI*clamp(this.elapsed/duration));
    const wheel=this.wheel?1:this.sea && r.rails.length===t.n-1?smooth(.82,1,this.elapsed/duration):0;
    const x=Math.sin(a),z=-Math.cos(a),d=13-zoom;
    look.set(lerp(p.x*.73,p.x*.56,wheel),p.y*.76+2.3,lerp((p.z+2)*.73-2,5,wheel));
    eye.set(lerp(p.x+x*d+z*14,15,wheel),lerp(look.y+10,look.y+6,wheel),lerp(p.z+z*d-x*14,-20,wheel));
  }
  hint(dt:number){
    if(this.end || this.elapsed && !this.travel)return;
    const {g}=this,h=g.hud,c=g.m.crane;
    const icon=this.travel?'go':this.wheel?'wheel':this.choice[this.pick];
    if(!this.shown){
      this.shown=true;
      h.objective(this.steps,g.prog,this.label,g.stage);
      h.rails(this.choice,this.pick,this.track.score,this.goal);
      h.actions([{id:'work',icon,label:this.travel?'就位':this.wheel?'吊裝':names[this.choice[this.pick]],hot:true}]);
    }
    g.scene.updateTransformMatrix();
    const p=g.screen(this.aim),a=g.screen(this.actor.set(c.x,c.y+1.3,c.z)),side=g.inp.mirror?-1:1;
    const m=g.marker=waypoint(p,icon,Vector3.Distance(this.actor,this.aim),0,this.travel?-side:0,side,a,g.marker,dt);
    h.guide(m,[a,p],this.idle>=5);h.flag('lead',this.idle>=6);
    const base=g.inp.base, yaw=g.camYaw(),x=-Math.sin(yaw),y=-Math.cos(yaw);
    h.stick('sl',this.travel?{...base,dx:x*this.steer,dy:y*this.steer}:null);
    if(this.elapsed || this.steer>.15){h.hand(null);return;}
    const u=this.demo%1.65;
    if(this.travel){
      const d=52*smooth(.16,.91,u);
      h.hand(base.x+x*d,base.y+y*d,u>.14 && u<1.24,.97,-1,[base.x,base.y,base.x+x*52,base.y+y*52]);
    }else{
      const b=actionCenter(g.inp.mirror);
      if(!this.wheel && this.demo%4<2){
        b.x=view.w/2+(this.pick-(this.choice.length-1)/2)*69;b.y=view.h-view.sb-14;
      }else b.y+=29;
      h.hand(b.x,b.y,u>.3 && u<.78,.97,-1,undefined,'edge');
    }
  }
  preview(stage:string){
    const {track:t,run:r,g}=this;
    r.moved=true;g.m.crane.place(0,-2,0);
    const full=['ride','night','wheel','result'].includes(stage);
    const count=full?t.n:stage==='last'?t.n-1:stage==='high'?Math.floor(t.n*.43):0;
    while(r.rails.length<count){
      const i=r.rails.length,choices=t.options(),k=choices.includes('rise') && i%8<4?'rise':choices.includes('dive') && i%8>4?'dive':'bend';
      const rail=choices.includes(k)?k:choices[0];
      t.add(rail);r.rails.push(rail);this.site.fit(i);
    }
    if(this.sea && full){r.wheel=stage==='wheel'?3:6;this.site.wheelPose(r.wheel);}
    this.setup();
    if(full && (!this.sea || stage!=='wheel')){
      this.finish();this.end=stage==='ride'?t.n*.32:t.n+6;this.film(0);
      if(stage==='result')g.parkDone();
    }
    g.camSnap();
  }
  dispose(){this.hide();this.site.dispose();}
}
