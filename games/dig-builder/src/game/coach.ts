import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { clamp, wrapPi } from '../core/util';
import { BREACH, LOAD, PIT } from '../world/layout';
import { DESIGN_DITCH } from '../world/hill';
import type { Ctl } from '../machines/base';
import type { V2 } from '../geo/build';
import type { DigTarget } from '../machines/excavator';
import type { Game, Pad } from './game';

export interface Aid { ctl: Ctl; T: DigTarget | null; ct: { x: number; z: number; hy: number } | null; pour?: boolean; hold?: boolean }

/** 停住三秒示範，十秒協助。行車先由路線引導接手。 */
export class Coach {
  still = 0; on = false; helped = 0; /** 正在帶一個還沒學會的動作 */ forced = false; private fk = ''; private t = 0; private key = -1; private progress = -1; private near = 1e9; private s0 = -1; private d: V2 | null = null; private to: DigTarget | null = null; private n = 0; private lane = 0; private back = false; private cd = 1e9; private cdT = 0;
  constructor(readonly g: Game) { }
  reset() { this.still = 0; this.key = -1; this.near = 1e9; this.cdT = 0; this.stop(); }
  stop(s = 0) { this.on = this.forced = false; this.still = s; this.t = 0; this.d = this.to = null; }
  get lv() { return this.on ? 3 : this.still >= 6 ? 2 : this.still >= 3 ? 1 : 0; }
  /** 做錯了：馬上重新示範，一直錯就放大 */
  nag() { if (!this.on) this.still = Math.max(3, this.still); }
  /** 做完一步的記號：換階段、吊起、放好、打一錘、倒一車 */
  private serial = 0;
  private last: (number | string | boolean | undefined)[] = [];
  private step() {
    const g = this.g, m = g.m, p = g.has('piler') ? m.piler : null, h = g.mission >= 21 ? g.harbor : null;
    const l = this.last, load = g.has('crane') && !!m.crane.load_, path = !!h?.ship?.path.length;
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
    if (this.wait() && hk!=='unload') { this.still = Math.min(this.still, 4); if (this.on) this.stop(); return; } this.still += dt;
    if (!this.on) {
      if(g.teach.blocked) { this.still=Math.min(6,this.still); return; }
      if (g.guided && (hk === 'dig' || hk === 'dump') && g.teach.need(hk)) return;
      // 一直按錯也會刷新「最後一次動作」，改看同一個未學會的提示持續多久。
      // 上方 blocked 仍會等玩家放開，做對或換步驟就由 Teach 重置計時。
      const repeated=g.teach.slow(hk) && g.teach.tired(hk);
      if (can && (this.still >= g.teach.delay(hk) || repeated) && !g.save.precise) {
        this.on = this.forced = true; this.fk = hk; g.teach.assisted(); g.teach.lead(hk);
        this.t = 0; this.s0 = k; this.helped++;
      }
      return;
    }
    this.t += dt;
    if (k !== this.s0 || hk && hk !== this.fk || this.t > 12 || g.save.precise) this.stop();
  }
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
