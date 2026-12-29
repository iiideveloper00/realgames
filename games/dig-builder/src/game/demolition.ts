import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { waypoint, hitsMarker } from '../ui/waypoint';
import type { Game } from './game';
import { clamp, lerp, smooth, view } from '../core/util';
import type { BreakRun } from '../core/save';
import { IC, type Ic } from '../ui/hud';
import type { Yard } from '../world/breakyard';

export const WALL = 28, STACK = 29;
export const breaking = (m: number) => m === WALL || m === STACK;
const steps: Ic[] = ['ball'];
export interface Brick { x: number; y: number; z: number; gone: boolean }
const Z = -11, BX = -3.55, BY = 4.15, BZ = Z - 2.5;

/** 拉距決定行程，垂直偏移調整撞點高度。示範、預覽、碰撞共用同一組座標。 */
export class Demolition {
  readonly bricks: Brick[] = [];
  readonly tower: boolean;
  readonly run: BreakRun;
  private target!: Brick;
  private center = new Vector3(BX, BY, BZ);
  private temp = new Vector3();
  private path: number[] = [];
  private power = { x: 0, y: 0, v: 0 };
  private tag = { x: 0, y: 0, t: '' };
  private idle = 0;
  private demo = 0;
  private lastProgress = -1;
  private misses = 0;
  private show = true;
  private pull = 0;
  private lift = 0;
  private contact = Z;
  private x = 0;
  private y = 0;
  private drag: { x: number; y: number; scale: number } | null = null;
  private flight = 0;
  private aided = false;
  private help = false;
  private end = 0;
  private changed = true;
  private revision = -1;
  private sx = 0; private sy = 0; private unit = 1;
  yard!: Yard;
  constructor(readonly g: Game, m: number, day: number, cp?: BreakRun) {
    const tower = this.tower = m === STACK;
    this.run = cp && cp.day === day ? cp : { day, gone: [], swings: 0, clean: 0, faults: 0, aids: 0 };
    this.run.gone=Array.isArray(this.run.gone)?[...new Set(this.run.gone.filter(i=>Number.isInteger(i)&&i>=0&&i<(tower?72:120)))]:[];
    const removed = new Set(this.run.gone);
    // 煙囪只拆空地側的三排承重磚。後排要等前排打穿。
    for (let layer = 0; layer < (tower ? 3 : 1); layer++)
      for (let row = tower ? 5 : 9; row >= 0; row--)
        for (let col = 0; col < (tower ? 4 : 12); col++) {
          const x = (tower ? 1.68 : -1.25) + col * .77 + (row % 2 ? .15 : -.15);
          this.bricks.push({ x, y: .55 + row * .55, z: Z + layer * .55, gone: removed.has(this.bricks.length) });
        }
    this.choose();
  }
  private choose() {
    const next = this.bricks.find(b => !b.gone);
    if (!next) { this.end = .001; return; }
    this.target = next;
    if (this.run.day) {
      const available = this.bricks.filter(b => !b.gone);
      this.target = available[(this.run.day * 13 + this.run.gone.length * 7) % available.length];
    }
    this.changed = true;
  }
  private aim(x: number, y: number) {
    // 每日工地的滑輪位置改變，拉距也跟著改變。
    this.pull = x; this.lift = y;
    this.x = this.left + (x - .37) * this.range;
    this.y = (this.tower ? 1.94 : 3.02) + y * (this.tower ? 5 : 6.4);
    this.changed = true;
  }
  private get left() { return this.tower ? .45 : -1.6 - (this.run.day % 5) * .24; }
  private get range() { return this.tower ? 7.8 : 16.4; }
  private suggestion = { pull: 0, lift: 0 };
  private get suggested() {
    const b = this.target;
    this.suggestion.pull = .37 + (b.x - this.left) / this.range;
    this.suggestion.lift = (b.y - (this.tower ? 1.94 : 3.02)) / (this.tower ? 5 : 6.4);
    return this.suggestion;
  }
  private get safe() { return !this.tower || this.x > -.48 || this.y > 3.55; }
  private get ready() { return !this.flight && !this.end && this.g.state === 'play' && !this.g.frozen; }
  private layout() {
    if (this.revision === view.revision && !this.g.intro) return;
    this.g.scene.updateTransformMatrix(true);
    const p = this.g.screen(this.center);
    this.sx = p.x; this.sy = p.y;
    this.unit = Math.min(view.h * .32, (p.x - view.sl - 24) / 1.05);
    this.revision=this.g.intro?-1:view.revision; this.changed=true;
  }
  down(x: number, y: number) {
    if (!this.ready) return false;
    this.layout();
    if (Math.hypot(x-this.sx,y-this.sy)>46 && hitsMarker(this.g.marker,x,y,38)) { this.assistShot(false); return false; }
    if (Math.hypot(x - this.sx, y - this.sy) > Math.max(46, view.h * .085)) {
      this.wrong(x, y); return false;
    }
    this.drag = { x, y, scale: this.unit }; this.aim(0, 0);
    this.g.snd.play('clank', .45); this.g.buzz(9); return true;
  }
  move(x: number, y: number) {
    const d = this.drag;
    if (d) this.aim(clamp((d.x - x) / d.scale, 0, 1.04), clamp((y - d.y) / d.scale, -.49, .49));
  }
  cancel() { this.drag = null; this.changed = true; }
  up(x: number, y: number) {
    if (!this.drag || !this.ready) return;
    this.move(x, y); this.cancel();
    if (this.pull < .18) { this.wrong(x, y); return; }
    this.launch(false);
  }
  private wrong(x: number, y: number) {
    this.misses++; this.show = true;
    this.g.hud.ripple(x, y, true); this.g.snd.play('creak', .55);
  }
  replay() { this.show = true; this.idle = 0; }
  assist() {
    if (!this.ready || !this.help || this.drag) return;
    this.assistShot(true);
  }
  private tapped=false;
  private assistShot(aid:boolean) {
    if(aid) this.g.teach.assisted();
    this.tapped=!aid;
    const q = this.suggested;
    this.aim(q.pull,q.lift); this.launch(aid);
  }
  private launch(aid: boolean) {
    const i = this.nearest();
    this.contact = !this.safe ? Z - 1.45 : i < 0 ? Z : this.bricks[i].z;
    this.idle=0; this.flight = .001; this.aided = aid;
    this.g.hud.aid(aid); this.g.snd.play('creak', .7, .7 + this.pull);
    this.g.hud.hand(null); this.g.hud.gauge(null); this.setHelp(false);
  }
  private nearest() {
    let best = -1, d = this.tower ? .74 : .92;
    for (let i = 0; i < this.bricks.length; i++) {
      const b = this.bricks[i];
      if (b.gone || this.tower && i >= 24 && !this.bricks[i - 24].gone) continue;
      const dist = Math.hypot(this.x - b.x, this.y - b.y);
      if (dist < d) { d = dist; best = i; }
    }
    return best;
  }
  private hit() {
    const r = this.run, g = this.g, k = this.nearest();
    r.swings++;
    if (!this.safe) {
      // 小屋前的防撞架攔下鐵球。本次施工不合格，只回退這一擊。
      r.faults++; g.shake = .65; g.snd.play('alarm'); g.buzz([60, 50, 60]);
      this.yard.dust(this.x, this.y, this.contact, 8); this.misses++; this.show=true;
      g.hud.toast('shield', '護住小屋', true);
    } else if (k < 0) {
      const p = g.screen(this.temp.set(this.x, this.y, Z));
      this.wrong(p.x, p.y);
    } else {
      const b = this.bricks[k], precise = Math.hypot(this.x - b.x, this.y - b.y) < .38;
      const n = this.tower ? precise ? 2 : 1 : precise ? 4 : 2;
      if (this.aided) r.aids++;
      else {
        g.teach.did(this.tapped?'tapBall':'wreckingBall'); this.tapped=false;
        if (precise) r.clean++;
      }
      this.show = this.aided; this.idle = this.misses = 0;
      // 從撞點向外破裂，不讓隔著空洞的磚憑空掉下來。
      for (let j = 0; j < n; j++) {
        let index = -1, min = 1.38;
        for (let i = 0; i < this.bricks.length; i++) {
          const q = this.bricks[i];
          if (q.gone || q.z !== b.z || this.tower && i >= 24 && !this.bricks[i - 24].gone) continue;
          const d = Math.hypot(q.x - b.x, q.y - b.y);
          if (d < min) { min = d; index = i; }
        }
        if (index < 0) break;
        const q = this.bricks[index]; q.gone = true; r.gone.push(index);
        for(let k=0;k<3;k++) this.yard.drop(q, this.pull, j*3+k);
      }
      this.yard.rebuild(); this.yard.dust(b.x, b.y, b.z, 9);
      g.success();
      g.snd.play('masonry', precise ? 1 : .82, .88 + this.pull * .17);
      g.buzz(precise ? [30, 25, 24] : 20); g.shake = precise ? .55 : .32; g.hud.bump();
      if (precise && !this.aided) {
        const p = g.screen(this.temp.set(b.x, b.y, b.z));
        g.hud.pop(p.x, p.y, IC.star); g.snd.play('combo', .65, 1 + r.gone.length / this.bricks.length);
      }
      this.choose();
    }
    this.changed = true;
    if (!this.end) void g.flush();
  }
  private setHelp(v: boolean) {
    if (v === this.help) return;
    this.help = v;
    this.g.hud.actions(v ? [{ id: 'breakHelp', icon: 'ball', label: '幫忙拆一步', hot: true }] : []);
  }
  private guidePath: {x:number;y:number}[]=[];
  private hint() {
    const h = this.g.hud;
    this.setHelp(!this.drag && (this.idle >= 6 || this.misses >= 2 || this.aided));
    if (this.changed) {
      const b = this.target, drag = !!this.drag;
      const x = drag ? this.x : b.x, y = drag ? this.y : b.y;
      const i = drag ? this.nearest() : -1, z = i < 0 ? b.z : this.bricks[i].z;
      const p = this.g.screen(this.temp.set(x, y, z));
      this.tag.x = clamp(p.x, view.sl + 20, view.w - view.sr - 20);
      this.tag.y = clamp(p.y, 95, view.h - view.sb - 10);
      this.g.marker=waypoint(p,drag && !this.safe?'warn':'ball',Math.hypot(z-BZ,x-BX,y-BY),0,0,this.g.save.leftHand?-1:1,{x:this.sx,y:this.sy});
      this.guidePath=[{x:this.sx,y:this.sy},p];
      this.yard.aim(x, y, z, !drag || i >= 0, !drag || this.safe);
      if (drag) {
        const k = (this.sx - view.w / 2) / BX;
        this.power.x = Math.round(this.sx + 42); this.power.y = Math.round(this.sy - 38);
        this.power.v = this.pull / 1.04; h.gauge(this.power);
        this.yard.ball(BX - this.pull * this.unit / k, BY - this.lift * this.unit / k, BZ);
      } else { h.gauge(null); this.yard.ball(BX, BY, BZ); }
      this.changed = false;
    }
    // 即使準星靜止，光點仍要前進，逾時也要能亮起提示。
    if (this.g.marker && this.guidePath.length) h.guide(this.g.marker,this.guidePath,this.idle>=3);
    if ((this.drag || !this.show) && this.idle < 3) { h.hand(null); return; }
    const u = this.demo*(this.misses>=2?.5:1) % 2.25, t = smooth(.38, 1.46, u), q = this.suggested;
    const x0 = this.drag?.x ?? this.sx, y0 = this.drag?.y ?? this.sy;
    const dx = -q.pull * this.unit, dy = q.lift * this.unit;
    for (let i = 0; i <= 5; i++) {
      this.path[2 * i] = x0 + dx * i / 5; this.path[2 * i + 1] = y0 + dy * i / 5;
    }
    h.hand(x0 + dx * t, y0 + dy * t, u > .25 && u < 1.55, u > 1.85 ? .4 : .94, -1, this.path);
  }
  get finished() {return !!this.end && !this.flight && this.lastProgress===this.run.gone.length;}
  update(dt: number) {
    const g = this.g, h = g.hud, r = this.run;
    this.yard.update(dt);
    if (this.finished) {
      if(this.end<.01) h.cine('');
      this.end += dt;
      h.hand(null); h.aid(false); this.yard.finish(this.end, dt);
      if (this.end >= (this.tower ? 7.3 : 3.6)) g.breakDone();
      return;
    }
    this.layout();
    if (this.flight) {
      const prev = this.flight; this.flight += dt;
      const reach = .83 - .24 * this.pull, t = this.flight, k = (this.sx - view.w / 2) / BX;
      const impact = t < reach, a = impact ? (1 - Math.cos(t / reach * Math.PI * .78)) / 1.77051324 : 1 - smooth(reach, 1.87, t);
      const x = lerp(BX - (impact ? this.pull * this.unit / k : 0), this.x, a);
      const y = lerp(BY - (impact ? this.lift * this.unit / k : 0), Math.max(.82, this.y), a);
      this.yard.ball(x, Math.max(.8, y - 1.22 * Math.sin(Math.PI * a)), lerp(BZ, this.contact - .64, a));
      if (prev < reach && t >= reach) this.hit();
      if (t > 1.87) { this.flight = 0; this.changed = true; h.aid(false); this.revision = -1; }
    } else if (!this.end) {
      this.demo=this.idle ? this.demo+dt : 0;
      this.idle = g.teach.blocked ? Math.min(6,this.idle+dt) : this.idle+dt;
      h.flag('lead',this.idle>=6);
      this.hint();
      if(!g.save.precise && !this.drag && !g.teach.blocked && this.idle>=g.teach.delay('wreckingBall','tapBall')) { this.cancel(); this.assistShot(true); }
    }
    if (this.lastProgress !== r.gone.length) {
      this.lastProgress = r.gone.length;
      h.objective(steps, g.prog = r.gone.length / this.bricks.length, r.gone.length + '/' + this.bricks.length);
      // 最後一磚當下就入帳。舊版在完工動畫中離開的存檔也會走到這裡。
      if (this.end) g.breakScore(1 + +(!r.faults && !r.aids) + +(r.clean >= r.swings * .7));
    }
  }
  /** 只由切換到測試存檔後的量測入口呼叫。 */
  preview(keep: number) {
    if (this.end || this.flight) return;
    for (let i=0; i<this.bricks.length-keep; i++) {
      if (!this.bricks[i].gone) { this.bricks[i].gone=true; this.run.gone.push(i); }
    }
    this.choose(); this.yard.rebuild(); this.replay();
  }
  camera(eye: Vector3, look: Vector3) {
    const f = smooth(0, 1.52, this.end), park = smooth(2, 5.8, this.end);
    const y = this.tower ? 5.4 : 4.05, x = this.tower ? 4.75 * f : 3 * f;
    const dist = Math.max(this.tower ? (view.h < 360 ? 21.6 : 18.6) : 13.6, 18 * view.h / (view.w - view.sl - view.sr));
    look.set(x, lerp(y, this.tower ? 2.1 : 3.1, this.tower ? park : f), Z);
    const close = Math.min(5.8, dist - 20 * view.h / (view.w - view.sl - view.sr));
    eye.set(x + park * 2.6, y + (this.tower ? 3.4 * park : f), Z - dist + (this.tower ? close * park : 3.2 * f));
    // 一起偏移視線與機位，撞擊中心才會動。回球前衰減至零，瞄準時保持穩定。
    const kick = this.g.shake ** 2;
    if (kick > 0) {
      const dx = Math.sin(37*this.g.clock)*kick*.23, dy = Math.sin(53*this.g.clock)*kick*.39;
      eye.x+=dx; look.x+=dx; eye.y+=dy; look.y+=dy;
    }
  }
}
