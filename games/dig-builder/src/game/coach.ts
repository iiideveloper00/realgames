import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { clamp, wrapPi } from '../core/util';
import { BREACH, LOAD, PIT } from '../world/layout';
import { DESIGN_DITCH } from '../world/hill';
import type { Ctl } from '../machines/base';
import type { V2 } from '../geo/build';
import type { DigTarget } from '../machines/excavator';
import type { Game, Pad } from './game';

export interface Aid { ctl: Ctl; T: DigTarget | null; ct: { x: number; z: number; hy: number } | null; pour?: boolean; hold?: boolean }
const MAX: Record<string, number> = { excavator: 17, crane: 16, truck: 9, dozer: 7, pump: 4, piler: 10, port: 12 };

/** 卡住多久才幫忙做一步 */
const HELP = 14;
const mash_ = (s: { dx: number; dy: number } | null) => !!s && Math.hypot(s.dx, s.dy) > .3;
/** 卡住時的教練：5 秒沒進展先比手勢，9 秒把標記放大。
 * 還沒親手做對過的動作只示範、不代做；這一關已經做對過的，卡 14 秒才幫忙做一步（畫面上亮「幫忙中」），玩家一碰就還給他。
 * 出口：玩家真的動手試了很久還是不行（Teach.tired），就帶他做完這一步，做完才還給他，而且不記成學會 */
export class Coach {
  still = 0; on = false; helped = 0; /** 正在帶一個還沒學會的動作 */ forced = false; private fk = ''; private t = 0; private key = -1; private progress = -1; private near = 1e9; private s0 = -1; private had = false; private at = 0; private d: V2 | null = null; private to: DigTarget | null = null; private n = 0; private pq: { A: Vector3; B: Vector3; pad: Pad } | null = null; private pt = 0; private lane = 0; private back = false; private cd = 1e9; private cdT = 0;
  constructor(readonly g: Game) { }
  reset() { this.still = 0; this.key = -1; this.near = 1e9; this.cdT = 0; this.stop(); }
  stop(s = 0) { this.on = this.forced = false; this.still = s; this.t = 0; this.had = false; this.d = this.to = this.pq = null; }
  get lv() { return this.on ? 3 : this.still > 9 ? 2 : this.still > 5 ? 1 : 0; }
  /** 做錯了：馬上重新示範，一直錯就放大 */
  nag() { if (!this.on) this.still = Math.min(11, Math.max(5.2, this.still + 2)); }
  /** 做完一步的記號：換階段、吊起、放好、打一錘、倒一車 */
  private serial = 0;
  private last: (number | string | boolean | undefined)[] = [];
  private step() {
    const g = this.g, m = g.m, p = g.has('piler') ? m.piler : null, h = g.mission >= 21 ? g.harbor : null;
    const l = this.last, load = !!m.crane.load_, path = !!h?.ship?.path.length;
    if (l[0] !== g.mission || l[1] !== g.stage || l[2] !== g.active || l[3] !== g.placed ||
        l[4] !== g.loads || l[5] !== load || l[6] !== p?.stage || l[7] !== p?.hits ||
        l[8] !== h?.scoops || l[9] !== h?.piers.length || l[10] !== path || l[11] !== h?.shipN) {
      l[0] = g.mission; l[1] = g.stage; l[2] = g.active; l[3] = g.placed; l[4] = g.loads; l[5] = load;
      l[6] = p?.stage; l[7] = p?.hits; l[8] = h?.scoops; l[9] = h?.piers.length; l[10] = path; l[11] = h?.shipN;
      this.serial++;
    }
    return this.serial;
  }
  private wait() { const g = this.g, T = g.m.truck, E = g.m.excavator; return g.prog >= 1 && !(g.mission === 1 && !g.stage && E.fill > .03) || (g.mission === 1 && !g.stage || g.mission === 6) && (!!T.path || T.auto) && E.fill > E.cap * .5 || g.active === 'truck' && T.auto || (g.mission >= 21 ? g.harbor.busy : g.mission >= 11 && g.town.busy); }
  /** hk＝現在要做的動作；can＝可以幫忙（這一關自己做對過，或試了很久還是不行） */
  update(dt: number, goal: Vector3 | null, can: boolean, hk: string) {
    const g = this.g, m = g.m, E = m.excavator, T = m.truck, k = this.step(), progress = Math.round(g.prog * 40) * 128 + +(E.fill > E.cap * .3) * 64 + Math.floor(T.vol / T.cap * 4) * 2 + +g.nearHole; if (k !== this.key || progress !== this.progress) { this.key = k; this.progress = progress; this.near = 1e9; this.cdT = 0; if (!this.on) this.still = 0; }
    if (goal) { const a = m[g.active], d = Math.hypot(goal.x - a.x, goal.z - a.z); if (d < this.near - 1.5) { if (this.near < 1e8 && !this.on) this.still = 0; this.near = d; } }
    if (this.wait()) { this.still = Math.min(this.still, 4); if (this.on && !this.had) this.stop(); return; } const mash = g.guided && Math.hypot(g.inp.left?.dx ?? 0, g.inp.left?.dy ?? 0) > .3; if (g.active === 'crane' && !this.on) { const q = this.lift(), e = q ? Math.hypot(q.x - m.crane.hook.x, q.z - m.crane.hook.z) : 0, w = this.cd - e; this.cd = e; if (w > dt * .9 && e > .5 && (this.cdT += dt) < 3) return; } /* 吊鉤正往目標去，不插手 */ this.still += dt * (g.active === 'excavator' && E.loaded || mash ? 1.7 : 1);   // 斗滿了還不倒、挖土關一直亂推搖桿，多半是不知道要做什麼，早點教
    if (!this.on) { const T5 = g.teach.tired(hk), pd = g.active === 'piler' && m.piler.stage === 'drive'; /* 打樁每打一錘就重算，等不到五秒：錘子一落地就接手，不要舉到一半才接 */ if (can && (this.still > HELP || T5 && (pd ? m.piler.lift < .05 : this.still > 5))) { this.on = true; this.forced = T5; this.fk = hk; if (T5) g.teach.lead(hk); this.t = 0; this.at = performance.now(); this.s0 = k; this.helped++; } return; } if (this.forced ? !!hk && hk !== this.fk : !can) { this.stop(3); return; }
    this.t += dt; if (E.fill > E.cap * .3) this.had = true; const done = k !== this.s0 || g.active === 'excavator' && this.had && E.fill < .04 && this.t > 1; if (done || this.t > MAX[g.active] * (this.forced ? 2 : 1)) this.stop(3); else if (!this.forced && (g.inp.point?.t ?? 0) > this.at || !this.forced && (g.inp.left?.t ?? 0) > this.at && mash_(g.inp.left)) this.stop();   // 玩家伸手了＝他要自己來
  }
  /** 手勢示範的起點和終點 */
  aim(dt: number) {
    this.pt -= dt; if (this.pt > 0 && this.pq) return this.pq; this.pt = .6; const g = this.g, m = g.m, G = (x: number, z: number, h = .1) => new Vector3(x, g.ter.groundAt(x, z) + h, z); let A: Vector3 | null = null, B: Vector3 | null = null, pad: Pad = '';
    switch (g.active) {
      case 'excavator': { const E = m.excavator; if (E.loaded) { const t = this.dump(); if (t) { A = B = new Vector3(t.x, t.dumpY ?? 0, t.z); } } else { const d = this.dig(); if (d) A = B = G(d[0], d[1]); } break; }
      case 'crane': { const S = this.lift(); if (S) { A = B = new Vector3(S.x, m.crane.load_ ? S.hy - 7 : S.hy - 4, S.z); } break; }
      case 'pump': { const q = g.pour, y = -.2; A = new Vector3(q.cx - q.hx * .7, y, q.cz); B = new Vector3(q.cx + q.hx * .7, y, q.cz); break; }
      case 'piler': { const P = m.piler; if (P.stage === 'walk') { const q = P.tgt ?? P.next(); if (q) A = B = G(q.x, q.z); } else if (P.stage === 'drive') pad = 'hold'; break; }
      case 'port': pad = g.harbor.sticks && g.stage ? 'drive' : ''; break;
      default: pad = g.active === 'truck' && g.nearHole && m.truck.vol > 1 ? 'hold' : 'drive';
    }
    return this.pq = A && B || pad ? { A: A!, B: B!, pad } : null;
  }
  /** 幫手的輸入：和玩家用一樣的操作 */
  drive(o: Aid) {
    const g = this.g, m = g.m, c = o.ctl;
    if (this.fk === 'valve') { g.closeValve(); this.stop(3); return; }
    if (this.fk === 'send') { g.mission === 6 ? g.hill.send() : g.sendTruck(); this.stop(3); return; }
    switch (g.active) {
      case 'excavator': { const E = m.excavator, full = E.loaded || E.phase === 'dump' && E.fill > .01; if (full) { this.to ??= this.dump(); o.T = this.to; this.d = null; } else { this.to = null; if (!this.d || E.phase === 'idle' || ++this.n > 220) { this.n = 0; this.d = this.dig(); } if (this.d) o.T = { x: this.d[0], y: 0, z: this.d[1], dump: false, dumpY: 0 }; } break; }
      case 'crane': o.ct = this.lift(); break;
      case 'pump': { const q = g.pour, t = g.time; g.autoP = { x: q.cx + Math.sin(t * .8) * (q.hx - .3), z: q.cz + Math.sin(t * .33) * (q.hz - .3), t: 1 }; o.pour = true; break; }
      case 'piler': { const P = m.piler; if (P.stage === 'walk') { if (!P.tgt) P.tgt = P.next(); } else if (P.stage === 'drive') o.hold = P.lift < P.sweet * .98; break; }
      case 'port': o.hold = g.harbor.steady; break;
      case 'truck': this.haul(o); break;
      case 'dozer': { const D = m.dozer, W = g.mission === 2, z0 = W ? -26 : -6.4, z1 = W ? -1.8 : 5.2, xs = W ? [0, -2.3, 2.3] : [0, -2.8, 2.8]; if (D.z > z1) this.back = true; if (D.z < z0) { if (this.back) this.lane++; this.back = false; } this.go(D, c, xs[this.lane % 3], D.z + (this.back ? -6 : 6), 1, this.back); }
    }
  }
  private go(m: { x: number; z: number; yaw: number }, c: Ctl, x: number, z: number, v: number, rev = false, flip = false) { let a = Math.atan2(x - m.x, z - m.z) - m.yaw; if (rev) a += Math.PI; a = wrapPi(a); c.steer = clamp(a * 2.4, -1, 1) * (rev && flip ? -1 : 1); c.drive = rev ? -v : v; }
  private haul(o: Aid) {
    const g = this.g, T = g.m.truck, c = o.ctl; if (g.mission !== 2) { c.drive = .6; return; } const h: V2 = g.holeDone[0] ? [.7, -13.6] : [-.6, -6.4], b = T.bedCenter();
    if (T.vol < T.cap * .88 && !g.nearHole) { const L = b.x - LOAD.x; if (Math.abs(b.z - LOAD.z) < 1.6 && Math.abs(L) < .7) return; if (L > .3 || Math.abs(b.z - LOAD.z) > 3) this.go(T, c, L > 4 ? 5 : LOAD.x - 6, LOAD.z, Math.min(.7, .18 + Math.abs(L) * .08)); else this.go(T, c, 26, LOAD.z, .4, true, true); return; }
    const R = T.rearWorld(); if (g.nearHole && Math.abs(R.z - h[1]) < 1.6) { T.dumpWanted = T.vol > .02; return; } if (T.x > 7) this.go(T, c, 6, -25, .6); else if (T.z < -19) this.go(T, c, .2, -17, .55); else if (R.z > h[1] + 1.2) this.go(T, c, h[0], T.z - 7, .4, true, true); else this.go(T, c, h[0] * .6, T.z + 7, Math.min(.6, .2 + (h[1] - R.z) * .08));
  }
  lift() { const g = this.g, C = g.m.crane, k = g.craneT, at = (x: number, z: number, hi: number) => ({ x, z, hy: k && Math.hypot(k.x - x, k.z - z) < .6 ? k.hy : hi }); if (g.mission === 3) { const q = g.girders.find(q => !q.placed); if (!q) return null; const p = q.mesh.position; return C.load_ ? at(q.tx, q.tz, 10.4) : { x: p.x, z: p.z, hy: p.y + 4.35 }; } const S = g.site.slot(); if (!S) return null; const p = S.q.mesh.position; return C.load_ ? at(S.x, S.z, g.site.high) : { x: p.x, z: p.z, hy: p.y + S.q.sl! + .45 }; }
  /** 現在最該挖哪裡，半秒重找一次 */
  private sp: V2 | null = null; private spT = -9; spot() { const t = this.g.clock; if (Math.abs(t - this.spT) > .5) { this.spT = t; this.sp = this.dig(); } return this.sp; }
  private dig(): V2 | null {
    const g = this.g, s = g.ter.soil, E = g.m.excavator, mi = g.mission; if (mi >= 21) return null; if (mi >= 11) return g.town.spot(false); let b = .1, o: V2 | null = null; const scan = (x0: number, x1: number, z0: number, z1: number, f: (x: number, z: number, h: number) => number) => { for (let z = z0; z <= z1; z += .35) for (let x = x0; x <= x1; x += .35) { const v = f(x, z, s.height(x, z)); if (v > b) { b = v; o = [x, z]; } } };
    if (mi === 1) scan(PIT.cx - PIT.hx + .2, PIT.cx + PIT.hx - .2, .6, 3.2, (x, z, h) => h - PIT.depth - Math.hypot((x - PIT.cx) * .5, z - PIT.cz - .7) * .08); else if (mi === 4) { b = -9; scan(-13, -8, -12, -7.6, (x, z, h) => { const r = Math.hypot(x - E.x, z - E.z); return r > 9.3 || r < 4.6 ? -9 : h; }); if (!o) o = [-10.5, -9.6]; }
    else if (mi === 6) scan(-3.4, 3.4, 5.2, 9.1, (_, z, h) => { const e = h - (z < 5.9 ? 0 : Math.max(0, z - 6.2)); return e < .12 ? -1 : Math.min(e, .7) + z * .22; }); else if (mi === 9) scan(DESIGN_DITCH.cx - .7, DESIGN_DITCH.cx + .7, -6.8, 4.4, (_, z, h) => h + .62 - .025 * (z + 1.2)); return o;
  }
  dump(): DigTarget | null {
    const g = this.g, s = g.ter.soil, T = g.m.truck, mi = g.mission, at = (x: number, z: number): DigTarget => ({ x, y: 0, z, dump: true, dumpY: s.height(x, z) + .5 }); if (mi === 1 || mi === 6) { if (T.path || T.auto) return null; const c = T.bedCenter(); return { x: c.x, y: c.y + .9, z: c.z + (Math.random() - .5) * 1.6, dump: true, dumpY: T.bedTop() - .1 }; }
    // 往中間倒；倒在邊上會順著堤坡流掉
    if (mi === 4) { const x = clamp(g.lowest().x, BREACH.x0, BREACH.x1); let z = 2.4, b = 9; for (const q of [2, 2.4, 2.8]) { const h = s.height(x, q); if (h < b) { b = h; z = q; } } return at(x, z); } if (mi === 9) return at(-10.9, clamp(g.m.excavator.tip.z, -5, 3)); const q = mi >= 11 ? g.town.spot(true) : null; return q && at(...q);
  }
}
