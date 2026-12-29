import type { Game } from './game';
import type { BoreRun } from '../core/save';
import type { Ic } from '../ui/hud';
import { clamp, smooth, view, wrapPi } from '../core/util';
import { Bore } from '../world/bore';
import { actionCenter, waypoint, hitsMarker } from '../ui/waypoint';

export const RIDGE = 30, CHANNEL = 31;
export const tunneling = (m: number) => m === RIDGE || m === CHANNEL;
const START = -2.9, TURN = 2.35;
const icons = { spin: ['disc'], drive: ['go'], trim: ['sticks'], rock: ['hammer'], grout: ['drop','pump'], lock: ['segment'] } satisfies Record<string,Ic[]>;
type Step = keyof typeof icons;
type Drag = { step: Step; x: number; y: number; a: number; turn: number; ox: number; oy: number; dx: number; dy: number };

export class Tunnel {
  readonly run: BoreRun;
  readonly count: number;
  readonly site: Bore;
  private idle = 0;
  private misses = 0;
  private help = false;
  private guided = true;
  private aid = 0;
  private hold = 0;
  private lever = 0;
  private pressure = 0;
  private alarm = 0;
  private drag?: Drag;
  private demo = 0;
  private points: number[] = [];
  private report = 0;
  private angle = 0;
  private wrongSpeed = 0;
  private revision = view.revision;
  end = 0;
  constructor(readonly g: Game, readonly sea: boolean, day: number, cp?: BoreRun) {
    this.count = day ? 5 : sea ? 8 : 4;
    this.run = cp && cp.day === day && Number.isInteger(cp.section) && cp.section >= 0 && cp.section < this.count &&
      Number.isInteger(cp.pieces) && cp.pieces >= 0 && cp.pieces < 4 && cp.cut >= 0 && cp.cut <= 1 &&
      [cp.x,cp.y,cp.faults,cp.perfect,cp.seconds,cp.aids,cp.spin].every(Number.isFinite)
      ? cp : { day, section:0, cut:0, spin:0, sealed:false, pieces:0, x:0, y:0, faults:0, perfect:0, aids:0, seconds:0 };
    this.site = new Bore(this);
  }
  get safe() { return !this.run.faults && !this.run.aids; }
  get accurate() { return !this.run.aids && this.run.perfect>=this.count*3; }
  get wet() { return this.sea && (this.run.section + this.run.day) % 3 !== 1; }
  get hard() { return this.sea && (this.run.section + this.run.day) % 3 !== 0; }
  get target() {
    const r = this.run, u = smooth(.12,.78,r.cut), a = (r.section + r.day) * 2.17 + (this.sea ? .63 : 0);
    const scale = !this.sea && !r.section ? 0 : this.sea ? .86 : .62;
    return [scale*u*Math.cos(a), scale*u*Math.sin(a)];
  }
  get step(): Step {
    const r = this.run;
    if (r.cut >= 1) return 'lock';
    if (r.spin < 1) return 'spin';
    if (this.wet && r.cut >= .30 && !r.sealed) return 'grout';
    const [x,y] = this.target;
    if (Math.hypot(r.x-x,r.y-y) > .39) return 'trim';
    return this.hard && r.cut >= .55 && r.cut < .86 ? 'rock' : 'drive';
  }
  get socket() { return Math.PI * (.25 + ((this.run.pieces + this.run.section) % 4) * .5); }
  get offset() { const r = this.run; return ((r.section+r.pieces+r.day)%2 ? -1 : 1) * (1.12 + .22*((r.section+r.day)%3)); }
  get piece() { return this.socket + this.offset + (this.drag?.turn ?? 0); }
  get center() { return [view.w/2, view.h*.55]; }
  get radius() { return view.h * (this.step === 'lock' ? .304 : .252); }
  get handle() { const p=actionCenter(this.g.save.leftHand); return [p.x,p.y]; }
  get stick() { return [this.center[0]+this.run.x*60,this.center[1]+this.run.y*60]; }
  private engaged=false;
  private tap=false;
  command() {
    if(!this.ready) return;
    const k=this.step;
    // 已由玩家啟動的長行程可以快轉，只到下一個操作點。
    if (this.engaged && this.hold >= 1.25 && (k==='drive'||k==='rock')) {
      for (let i=0; i<250 && this.step===k; i++) this.advance(.05,1);
      return;
    }
    if(k==='spin'||k==='lock'||k==='trim') this.finish(k,false,0,true);
    else { this.engaged=true; this.lever=k==='rock'?.48:k==='drive'?1:0; this.g.buzz(10); }
  }
  private get ready() { return !this.end && !this.aid && this.g.state === 'play' && !this.g.frozen && !this.g.loading; }
  private wrong() {
    this.misses++; this.guided = true; this.demo = 0;
    this.g.snd.play('creak',.4); this.g.buzz(18);
  }
  down(x: number,y: number) {
    if(this.aid) { this.aid=this.idle=0; this.g.hud.aid(false); }
    if (!this.ready) return false;
    const [cx,cy] = this.center, [sx,sy] = this.stick, [hx,hy] = this.handle, k = this.step;
    const a = Math.atan2(y-cy,x-cx), dist = Math.hypot(x-cx,y-cy);
    this.tap=hitsMarker(this.g.marker,x,y,36);
    const hit=this.tap || (k==='spin'?dist<this.radius+44:
      k==='lock'?Math.abs(dist-this.radius)<46 && Math.abs(wrapPi(a-this.piece))<.95:
      k==='trim'?Math.hypot(x-sx,y-sy)<60:Math.hypot(x-hx,y-hy)<56);
    if (!hit) { this.wrong(); return false; }
    this.drag = { step:k,x,y,a,turn:0,ox:this.run.x,oy:this.run.y,dx:0,dy:0 };
    this.g.buzz(9); this.g.snd.play('ui',.45);
    return true;
  }
  move(x: number,y: number) {
    const d = this.drag; if (!d || !this.ready) return;
    if (Math.hypot(x-d.x,y-d.y)<6) return;
    if (d.step === 'spin' || d.step === 'lock') {
      const [cx,cy] = this.center, a = Math.atan2(y-cy,x-cx);
      if (Math.hypot(x-cx,y-cy) < this.radius*.36) { this.cancel(); this.wrong(); return; }
      const delta = wrapPi(a-d.a); d.a = a;
      if (Math.abs(delta) > 1.85) { this.cancel(); this.wrong(); return; }
      d.turn = clamp(d.turn+delta,-3,3);
    } else if (d.step === 'trim') {
      // 以按下時的位置為基準，放手前可來回細調。
      d.dx = (x-d.x)/60;
      d.dy = (y-d.y)/60;
    } else if (d.step === 'grout') {
      const [hx,hy]=this.handle;
      if (Math.hypot(x-hx,y-hy)>48) this.cancel();
    } else this.lever = clamp((d.y-y)/90);
  }
  up(x: number,y: number) {
    this.move(x,y);
    const d = this.drag; if (!d) return;
    const r = this.run, [tx,ty] = this.target;
    const error = Math.abs(wrapPi(this.piece-this.socket));
    const tap=Math.hypot(x-d.x,y-d.y)<14;
    if(tap && (this.tap || d.step!=='trim')) {
      if(!this.engaged) this.cancel(); this.command(); return;
    }
    const wide=!this.g.save.precise;
    const ok = d.step === 'spin' ? d.turn >= TURN*(wide?.56:.85) : d.step === 'lock' ? error < (wide?.48:.26) :
      d.step === 'trim' ? Math.hypot(r.x+d.dx-tx,r.y+d.dy-ty)<(wide?.38:.28) : false;
    if (ok && d.step==='spin') this.angle+=d.turn;
    this.cancel();
    if (ok) this.finish(d.step,false,error);
    else if (d.step==='drive'||d.step==='rock'||d.step==='grout') this.command();
    else this.wrong();
  }
  cancel() {
    // 未放手的轉向不能因暫停、雙指或鎖屏而算成功。
    this.engaged=false; this.drag = undefined; this.hold = this.lever = this.wrongSpeed = 0;
  }
  replay() { this.guided = true; this.demo = 0; }
  private offer(on: boolean) {
    if (this.help === on) return;
    this.help = on;
    this.g.hud.actions(on ? [{ id:'boreHelp',icon:'help',hot:true,label:'幫忙一步' }] : []);
  }
  assist() {
    if (!this.ready || !this.help) return;
    this.g.teach.assisted(); this.cancel(); this.offer(false); this.aid = 1.35; this.g.hud.aid(true);
  }
  private finish(k: Step, assisted: boolean, error = 1, tapped=false) {
    const r=this.run, g=this.g;
    if (!assisted) g.teach.did((tapped?'tbm-tap-':'tbm-')+k);
    if (k === 'spin') r.spin=1;
    if (k === 'grout') { r.sealed=true; this.pressure=0; }
    if (k === 'trim') [r.x,r.y]=this.target;
    if (k === 'lock') {
      if (!assisted && error<.13) r.perfect++;
      if (++r.pieces===4) {
        r.pieces=r.cut=r.spin=r.x=r.y=0; r.sealed=false;
        this.site.seatRing();
        if (++r.section===this.count) { this.end=.001; g.tunnelScore(); g.shake=.82; g.snd.play('heavy'); }
        g.hud.bump();
      }
    }
    g.teach.newStep();
    this.idle=this.misses=this.demo=0; this.guided=k!=='lock';
    this.offer(false); g.snd.play(k==='lock'?'clank':'step',.8,error<.13?1.25:.94); g.buzz(k==='lock'?[16,28,28]:15);
    void g.flush();
  }
  private advance(dt: number, speed: number, assisted=false) {
    const r=this.run, k=this.step;
    r.cut = Math.min(1,r.cut+dt*speed/(this.sea?10:8));
    this.angle+=dt*(2+speed*2.8);
    if (this.step !== k) {
      this.cancel(); this.finish(k,assisted);
    }
  }
  private aidTick(dt:number) {
    const k=this.step;
    this.aid = Math.max(0,this.aid-dt);
    if (this.aid) return;
    this.g.hud.aid(false); this.run.aids++;
    if (k==='drive' || k==='rock') {
      for (let i=0;i<250 && this.step===k;i++) this.advance(.05,1,true);
    } else this.finish(k,true);
  }
  private fail() {
    this.run.faults++; this.alarm=1; this.g.shake=.32;
    this.g.snd.play('heavy',.65); this.g.buzz([30,40,25]); this.wrong();
  }
  private controls(dt:number) {
    const d=this.drag, k=d?.step ?? this.step;
    if (k==='grout') {
      this.pressure=clamp(this.pressure+dt/12);
      if (this.pressure===1) { this.pressure=0; this.fail(); }
      if ((d||this.engaged) && (this.hold+=dt)>=1.35) { this.cancel(); this.finish(k,false); }
    } else if ((d||this.engaged) && (k==='drive'||k==='rock')) {
      const fast=this.g.save.precise && k==='rock' && this.lever>.62;
      if (fast) {
        if ((this.wrongSpeed+=dt)>.52) { this.cancel(); this.fail(); }
      } else if (this.lever >= (k==='rock'?.21:.55)) {
        this.wrongSpeed=0; this.hold+=dt; this.idle=0;
        this.advance(dt,this.lever);
      }
    }
  }
  private hint() {
    const g=this.g,h=g.hud,r=this.run,k=this.drag?.step ?? this.step;
    const [cx,cy]=this.center,[hx,hy]=this.handle,[sx,sy]=this.stick,[tx,ty]=this.target;
    const dial=k==='spin'||k==='lock', trim=k==='trim', lock=k==='lock', slow=k==='rock', water=k==='grout';
    const from=lock?this.socket+this.offset:START, turn=lock?-this.offset:TURN;
    const ox=this.drag?.ox??r.x, oy=this.drag?.oy??r.y;
    const dx=trim?(tx-ox)*60:0, dy=trim?(ty-oy)*60:0;
    const rad=this.radius, path=this.points;
    const duration=water?2.6:dial||trim?2.1:3.2, t=this.demo%duration;
    const u=smooth(.24,dial?1.5:.78,t);
    for (let i=0;i<=8;i++) {
      const v=i/8;
      path[2*i]=dial?cx+rad*Math.cos(from+turn*v):(trim?sx:hx)+v*dx;
      path[2*i+1]=dial?cy+rad*Math.sin(from+turn*v):(trim?sy:hy)+v*dy;
    }
    if(!this.aid) h.actions(this.engaged && this.hold>=1.25 && !water ?
      [{id:'work',icon:'skip',label:'快轉',hot:true}]:dial||trim?[{id:'work',icon:icons[k][0],label:lock?'安裝':trim?'對準':'轉刀盤',hot:true}]:[]);
    const progress=(r.section+r.cut*.76+.06*r.pieces)/this.count;
    h.objective(['disc',water?'pump':slow?'hammer':trim?'sticks':'go','segment'],g.prog=progress,(r.section+1)+'/'+this.count,lock?2:k==='spin'?0:1);
    h.stick('sl',null);
    h.bore(k,this.sea,progress,this.lever,this.pressure,this.alarm>0||this.wrongSpeed>0,
      r.x+clamp(this.drag?.dx??0,-1,1),r.y+clamp(this.drag?.dy??0,-1,1),tx,ty,lock?this.socket:undefined,lock && Math.abs(wrapPi(this.piece-this.socket))<.26);
    h.gauge(null);
    const at={x:path[0],y:path[1]}, mark=g.marker=waypoint(at,icons[k][0],(this.count-r.section-r.cut)*4,0,0,g.save.leftHand?-1:1,{x:cx,y:cy});
    const route=[{x:cx,y:cy}];
    for(let j=0;j<path.length;j+=2) route.push({x:path[j],y:path[j+1]});
    h.guide(mark,route,this.idle>=3);
    h.flag('lead',this.idle>=6);
    if(this.engaged || !this.aid && !this.guided && this.idle<3 && !g.teach.need('tbm-'+k)) {h.hand(null);return;}
    const a=from+u*turn;
    h.hand(dial?cx+rad*Math.cos(a):(trim?sx:hx)+dx*u,dial?cy+rad*Math.sin(a):(trim?sy:hy)+dy*u,
      t>.19 && t<(water||!dial&&!trim?.6:duration-.35),this.drag?.48:.96,-1,dial||trim?path:undefined);
  }
  update(dt:number) {
    const g=this.g,r=this.run;
    if (this.revision!==view.revision) { this.revision=view.revision; this.cancel(); this.replay(); }
    if (this.end) {
      if (this.end<.01) { g.hud.hand(null); g.hud.actions([]); g.hud.stick('sl',null); g.hud.bore(); g.hud.objective(null,0); g.hud.gauge(null); }
      const step=dt*(this.sea?4.5:2.4); this.end+=step; this.site.finale(this.end,step);
      if (this.end>(this.sea?11:5.6)) g.tunnelDone();
      return;
    }
    r.seconds+=dt; this.idle+=dt; this.demo+=dt*(this.misses>=2?.5:1); this.alarm=Math.max(0,this.alarm-dt);
    if(g.teach.blocked && !this.aid) this.idle=Math.min(this.idle,6);
    if(!g.save.precise && !this.drag && !this.engaged && !this.aid && !g.teach.blocked &&
        this.idle>=g.teach.delay('tbm-'+this.step,'tbm-tap-'+this.step)) {
      this.help=true; this.assist();
    }
    if (this.aid) { g.hud.aid(true); this.aidTick(dt); } else this.controls(dt);
    if (this.end) return;
    if (r.cut<1) this.angle += dt*r.spin*.68;
    const pushing=this.lever>.2 && !this.wrongSpeed;
    this.site.move(this.angle+(this.drag?.step==='spin'?this.drag.turn:0),pushing,dt,this.hold);
    if ((this.report-=dt)<=0) {
      this.report=.32;
      if (pushing) g.snd.play('scrape',.28,this.step==='rock'?.62:1.04);
      else if (this.step==='grout') g.snd.play(this.hold?'pour':'splash',.34);
    }
    this.hint();
  }
  preview(stage:string) {
    const r=this.run;
    if (stage==='exit') { r.section=this.count; r.cut=0; this.end=.001; this.g.tunnelScore(); void this.g.flush(); }
    else if (stage==='ring') { r.spin=r.cut=1; r.pieces=2; }
    else if (stage==='water' || stage==='rock') {
      r.section=2; r.spin=1; r.cut=stage==='rock'?.66:.31; r.sealed=stage==='rock'; [r.x,r.y]=this.target;
    }
  }
}
