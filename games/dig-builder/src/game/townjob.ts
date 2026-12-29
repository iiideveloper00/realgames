import type { Hint } from './harbor';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Game, Pad, Tag } from './game';
import { Hoist } from './hoist';
import { mmss, nameOf, STEP, stepsOf, today, type Job, FINDS, rankOf } from './jobs';
import type { Ic } from '../ui/hud';
import { Concrete } from '../machines/pump';
import type { Pile } from '../machines/piler';
import { bounds } from '../machines/base';
import { Geo, SURF, type V2 } from '../geo/build';
import { recenter } from '../world/house';
import { bldOf, popOf, townTrees, TownMesh, type Bld, type Built, type Step } from '../world/shops';
import { addBumps, DESIGN_LOT, LOT, makePlan, planDesign, planOf, plotAt, PITCH, STREET, GN, GM, GC, GZ, type Plan } from '../world/town';
import { designAt, type Design } from '../world/layout';
import { findGeo } from '../world/finds';
import { world } from '../world/terrainMat';
import { clamp, lerp, rng, smooth } from '../core/util';

type Cone = { k: 'cone' | 'drum'; x: number; z: number };
const RC = { cx: 0, cz: 1.9 };
/** 溪口小鎮：任務 11 每日／追加工程，12 逛小鎮。每個工程由一到兩個步驟組成 */
export class Town {
  mesh: TownMesh; hoist: Hoist; job: Job | null = null; steps: Step[] = []; private b: Bld | null = null; plan: Plan = []; design: Design | null = null; p0 = -1; private form: Mesh | null = null; private slab = { cx: 0, cz: 0, hx: 4, hz: 3, top: .1, bed: -.26 }; private find: { m: Mesh; x: number; y: number; z: number; t: number } | null = null; private combo = 0; private hN = 0; private hF = false; private hQ: V2 | null = null; busy = false; private sod = 0; cut = 0; fill = 0; private bldNow: Built = { k: 'pond', s: 1 };
  constructor(readonly g: Game, readonly paint: PBRMaterial, readonly ghostMat: PBRMaterial) { this.mesh = new TownMesh(g.scene, paint, g.ctx.cast); const h = this.hoist = new Hoist(g, ghostMat); h.onSet = () => g.buzz([22, 40, 30]); h.steps = () => this.icons(); h.onAll = () => { if (!g.won) this.next(); }; h.wind = () => (this.job?.wx === 'fog' ? .15 : this.job?.wx === 'rain' ? .7 : .35); }
  /** 料場放在還沒蓋東西的那一側 */ get side() { return this.cur & 1 ? -1 : 1; }
  get step(): Step | undefined { return this.steps[this.g.stage]; }
  /** 目前施工的是街上第幾塊地 */ get cur() { return this.g.save.town.length; }
  enter() { Object.assign(bounds, { x0: this.side > 0 ? -12 : -24, x1: this.side > 0 ? 24 : 12, z0: -26, z1: 14, low: -1.6 }); const g = this.g; g.str.hide(); g.water.site(3); }
  leave() { this.mesh.hide(); this.hoist.clear(); this.drop(); this.g.crowd.floor = null; }
  private drop() { this.waitSwap = false; this.frame?.dispose(); this.frame = null; this.trip = null; this.form?.dispose(); this.form = null; this.find?.m.dispose(); this.find = null; }
  /** 已經蓋了東西的地塊中心 */ lots(): [number, number][] { return this.g.save.town.map((_, i) => { const [x, z, a] = plotAt(i, this.cur); return [x, z + (Math.cos(a) < 0 ? 0 : 0)] as [number, number]; }); }
  trees() { return townTrees(this.g.save.town, this.cur); }
  slot() { return this.step?.t === 'lift' ? this.hoist.slot() : null; } get high() { return this.hoist.high; }
  extra() { return this.step?.t === 'pile' ? [(this.g.m.piler.piles as Pile[]).filter(p => p.done).length] : [this.step?.t === 'lift' ? this.g.placed : 0, this.find ? 0 : 1]; }

  setup(mi: number, stage: number, cp: boolean): Cone[] {
    const g = this.g, s = g.save; this.drop(); this.busy = false; this.combo = 0; g.level = -9; g.flood = -9; g.crowd.floor = (x, z) => { const o = Math.abs(z - STREET); return o < 5.62 ? Math.max(g.ter.groundAt(x, z), o < 3.6 ? .005 : .06) : g.ter.groundAt(x, z); }; this.mesh.build(s.town, this.cur); this.people(mi === 12);
    if (mi === 12) { this.tripT=0; this.job = null; this.steps = []; bounds.x0 = -100; bounds.x1 = 100; const E = g.m.excavator, T = g.m.truck, D = g.m.dozer; for (const k of ['truck', 'excavator', 'dozer'] as const) g.show(k, true); T.place(-9, STREET - 1.75, Math.PI / 2); T.setFill(T.cap * .6); E.place(-4, -3, .5); E.resetArm(); E.walk = 1; D.place(6, -3, 0); g.active = 'truck'; g.setDesign(null); return [{ k: 'cone', x: -7, z: -9 }, { k: 'cone', x: 7, z: -9 }]; }
    const j = this.job = s.job!, k = j.k; this.b = bldOf(k) ?? null; this.steps = stepsOf(j); this.bldNow = { k, s: j.seed % 1000, ...(j.p ? { p: j.p } : {}) }; const dg = this.steps.find(q => q.t === 'dig') as { plan: string } | undefined; this.plan = j.p ? planOf(j.p) : dg ? makePlan(dg.plan, this.bldNow.s) : []; this.design = this.plan.length ? planDesign(this.plan) : null; if (j.wx === 'rain') { g.ter.soil.wet = .5; world.wet = .7; world.rain = .5; }
    if (!cp && this.steps[0].t === 'level') { addBumps(g.ter.soil, j.seed); } if (this.design && this.steps[0].t === 'dig' && stage === 0 && j.find >= 0 && !s.finds.includes(j.find) && !(cp && s.tc?.extra[1])) this.bury(j.find); this.begin(stage, cp ? s.tc?.extra[0] ?? 0 : 0); if (cp && (s.tc?.p0 ?? -1) >= 0) this.p0 = s.tc!.p0!; if (cp && s.tc?.piles && this.step?.t === 'pile') g.m.piler.setPiles(this.step.ps, s.tc.piles); const cones: Cone[] = []; for (const x of [-7.6, 7.6]) for (const z of [-3.4, 1, 5.4]) if (!(this.step?.t === 'lift' && x * this.side > 0)) cones.push({ k: 'cone', x, z }); return cones;
  }
  private bury(i: number) { const g = this.g, h = this.design!.map!.h, r = rng(this.job!.seed * 3 + 1), lo = Math.min(...h.filter(v => !Number.isNaN(v))), c: number[] = []; h.forEach((v, q) => { if (Math.abs(v - lo) < .01) c.push(q); }); const q = c[(r() * c.length) | 0], x = -GN * GC / 2 + (q % GN + .5) * GC, z = GZ - GM * GC / 2 + (((q / GN) | 0) + .5) * GC, y = lo + .22, m = findGeo(i).mesh('find', g.scene, this.paint); m.position.set(x, y, z); m.rotation.set(.25, r() * 6, .2); m.receiveShadows = true; this.find = { m, x, y, z, t: -1 }; }
  /** 開始第 k 個步驟，n＝這一步已做好的數量 */
  private begin(k: number, n = 0) {
    const g = this.g, S = this.steps[k], { excavator: E, dozer: D, crane: C, piler: P } = g.m, B = this.b; g.stage = k; g.prog = 0; this.p0 = -1; this.cut = this.fill = 0; for (const q of ['excavator', 'dozer', 'crane', 'pump', 'piler', 'truck'] as const) g.show(q, false); g.setDesign(null); g.userOrbit = 0; g.camY = 0; g.tut = ''; g.hud.meter(null); g.craneT = null; if (S.t !== 'lift' && S.t !== 'pour') P.clear();
    if (S.t === 'dig') { g.show('excavator', true); E.place(0, -4.4, 0); E.resetArm(); E.walk = 1; g.active = 'excavator'; g.setDesign(this.design); }
    if (S.t === 'level') { g.show('dozer', true); this.lane=0; this.reverse=false; D.place(0, -7.2, 0); D.reset(); g.active = 'dozer'; g.setDesign(DESIGN_LOT); }
    if (S.t === 'pile') { g.show('piler', true); P.bottom = .05; P.setPiles(S.ps, n); P.place(0, -6.4, 0); g.active = 'piler'; }
    if (S.t === 'pour') { const L = this.slab = { ...RC, hx: S.hx, hz: S.hz, top: .1, bed: -.26 }, s = g.ter.soil, i0 = Math.round((L.cx - L.hx - s.ox) / s.cell), i1 = Math.round((L.cx + L.hx - s.ox) / s.cell), j0 = Math.round((L.cz - L.hz - s.oz) / s.cell), j1 = Math.round((L.cz + L.hz - s.oz) / s.cell); for (let j = j0 - 6; j <= j1 + 6; j++) for (let i = i0 - 6; i <= i1 + 6; i++) { const q = j * s.S + i, inn = i >= i0 && i <= i1 && j >= j0 && j <= j1; if (inn) { s.h[q] = L.bed; s.l[q] = 0; s.hard[q] = 1; } else s.h[q] = clamp(s.h[q], -.05, .04); } s.touch(i0 - 6, j0 - 6, i1 + 6, j1 + 6, false); this.form?.dispose(); this.form = this.forms(L); const U = g.m.pump; g.show('pump', true); U.place(2.2, -9.4, 0); U.nozzle.set(0, 3, L.cz); g.pour = L; g.concrete?.dispose(); g.concrete = new Concrete(g.ter, L.cx - L.hx, L.cz - L.hz, L.hx * 2, L.hz * 2, L.top, L.top - L.bed); U.concrete = g.concrete; U.rate = 1.9; g.active = 'pump'; g.scn.clearProps(); }
    if (S.t === 'lift') { this.form?.dispose(); this.form = null; if (this.steps[k - 1]?.t === 'pile' && n >= 0) { const ps = (this.steps[k - 1] as { ps: V2[] }).ps; if ((P.piles as Pile[]).length !== ps.length) P.setPiles(ps, ps.length); } const sd = this.side, parts = B!.parts!.map(p => ({ ...p, store: [p.store[0] * sd, p.store[1]] as [number, number] })); this.flat(); g.show('crane', true); C.place(9.5 * this.side, -9, 0); C.resetArm(1.1 * this.side); C.load_ = null; g.active = 'crane'; this.hoist.begin(parts, n, (i, m) => { const q = new Geo(); parts[i].make(q); return recenter(q, parts[i].c).mesh('part', g.scene, m); }, this.paint, B!.high ?? 10.5); }
    g.camD = { dig: 15, level: 12.5, pile: 17, pour: 17, lift: 34 }[S.t]; this.crew(S);
  }
  /** 吊裝前把地回填整平，構件才不會埋進坑裡 */
  private flat() { const s = this.g.ter.soil; for (let j = 0; j < s.S; j++) for (let i = 0; i < s.S; i++) { const x = s.ox + i * s.cell, z = s.oz + j * s.cell, q = j * s.S + i; if (Math.abs(x) < 7.5 && z > -5 && z < 7.4) { s.h[q] = clamp(s.h[q], -.06, .03); s.l[q] = Math.min(s.l[q], .03); } } s.touchAll(); s.active.fill(0); }
  private forms(L: { cx: number; cz: number; hx: number; hz: number }) { const f = new Geo(), W = SURF.wood; for (const s of [-1, 1]) { f.box(L.hx * 2 + .3, .4, .04, W, .006, { p: [L.cx, -.04, L.cz + s * (L.hz + .06)] }); f.box(.04, .4, L.hz * 2 + .2, W, .006, { p: [L.cx + s * (L.hx + .06), -.04, L.cz] }); for (let i = 0; i <= Math.round(L.hx * 1.6); i++) f.box(.06, .46, .06, W, .006, { p: [L.cx - L.hx + i * L.hx * 2 / Math.round(L.hx * 1.6), -.06, L.cz + s * (L.hz + .11)] }); } for (let i = 0; i * .4 < L.hx * 2; i++) f.rod([L.cx - L.hx + .2 + i * .4, -.1, L.cz - L.hz + .08], [L.cx - L.hx + .2 + i * .4, -.1, L.cz + L.hz - .08], .012, SURF.rust, 4); for (let i = 0; i * .4 < L.hz * 2; i++) f.rod([L.cx - L.hx + .08, -.075, L.cz - L.hz + .2 + i * .4], [L.cx + L.hx - .08, -.075, L.cz - L.hz + .2 + i * .4], .012, SURF.rust, 4); const m = f.mesh('tform', this.g.scene, this.paint); this.g.ctx.cast(m); m.receiveShadows = true; return m; }
  /** 做完一步：還有下一步就換機具，沒有就完工 */
  next() {
    const g = this.g; if (this.busy || g.won) return; if (g.stage + 1 >= this.steps.length) { g.complete(); return; } this.busy = true; const N = this.steps[g.stage + 1].t; g.snd.play('step'); g.hud.toast(STEP[N]); g.stepOn(1.1, async () => { this.busy = false; this.begin(g.stage + 1); g.checkpoint(); g.later(.4, () => g.say(this.step?.t ?? '')); });
  }

  mission(dt: number, tick: boolean) {
    const g = this.g, S = this.step; if (!S || this.busy) return; const n = this.icons(), c = g.stage;
    if (S.t === 'dig') { if (tick) { const r = g.measureMap(this.design!); this.cut = r.cut; this.fill = r.fill; if (this.p0 < 0) this.p0 = Math.min(.6, r.p); g.prog = clamp((r.p - this.p0) / (.84 - this.p0)); g.quality = clamp(1 - r.over * 1.5); if (g.prog >= 1) { this.next(); return; } } g.hud.objective(n, g.bar(g.prog), '', c); this.treasure(dt); }
    if (S.t === 'level') { if (tick) { const r = g.measure(DESIGN_LOT, 'level'); if (this.p0 < 0) this.p0 = Math.min(.8, r.p); g.prog = clamp((r.p - this.p0) / (.87 - this.p0)); g.quality = clamp(r.p * 1.08); if (g.prog >= 1) { this.next(); return; } } g.hud.objective(n, g.prog, '', c); }
    if (S.t === 'pile') { const P = g.m.piler, L = P.piles as Pile[], d = L.filter(p => p.done).length; g.prog = (d + (P.stage === 'drive' ? P.prog : 0)) / L.length; g.hud.objective(n, g.prog, `${d}/${L.length}`, c); if (d && d === L.length) this.next(); /* 打完時剛好鎖屏，回來再接 */ if (P.stage === 'drive') g.hud.meter({ v: clamp(P.lift / 1.5), line: clamp(P.sweet / 1.5), dry: true, bad: P.lift > P.sweet * 1.3, good: P.lift > P.sweet * .82 && P.lift <= P.sweet * 1.3 }); else g.hud.meter(null); }
    if (S.t === 'pour' && tick && g.concrete) { const L = this.slab; g.prog = clamp(g.concrete.progress(L.cx, L.cz, L.hx, L.hz) / .965); if (g.prog >= 1) { this.next(); return; } } if (S.t === 'pour') g.hud.objective(n, g.prog, '', c); if (S.t === 'lift') this.hoist.update(dt);
  }
  /** 埋在土裡的東西露出來 */
  private treasure(dt: number) {
    const f = this.find, g = this.g; if (!f) return; if (f.t < 0) { const s = g.ter.soil; let h = -9; for (const [a, b] of [[0, 0], [.22, 0], [-.22, 0], [0, .22], [0, -.22]]) h = Math.max(h, s.height(f.x + a, f.z + b)); if (h > f.y + .16) return; f.t = 0; const i = this.job!.find, sv = g.save; g.snd.play('win', .7, 1.3); g.hud.toast('find', FINDS[i].n, false, 3200); g.say('find', true); if (!sv.finds.includes(i)) { sv.finds.push(i); sv.money += 5000; } for (const w of g.crowd.people) w.wave = 3; this.g.ctx.cast(f.m); g.checkpoint(); }
    f.t += dt; const u = smooth(0, 1, clamp(f.t / 1.4)); f.m.position.set(f.x, f.y + u * 2.1, f.z); f.m.rotation.y += dt * 1.7; f.m.rotation.x = lerp(.25, 0, u); f.m.scaling.setAll(1 + u * .7 - smooth(3.4, 4.2, f.t) * 1.69); if (Math.random() < dt * 12 && f.t < 3) g.fx.puffs.dust(f.x, f.y + u * 2, f.z, .4, .2); if (f.t > 4.3) { f.m.dispose(); this.find = null; }
  }
  hit(r: number, crack: boolean) { const g = this.g, learn = g.teach.gate('hammer') || g.coach.on; g.teach.hit(r, crack); g.buzz(Math.round(18 + 22 * Math.min(1.4, r))); g.shake = Math.max(g.shake, .2 + .26 * Math.min(1.4, r)); g.hud.bump(); if (g.state !== 'play') return; if (crack) { this.combo = 0; if (!learn) { g.quality -= .08; g.cost += 3000; g.acc += g.quality < .8 ? 1 : 0; } g.hud.toast('crack', '', true, 1100); g.say('crack'); g.snd.play('creak', .7, 1.6); } else if (r >= .8) { this.combo++; g.hud.toast('star', this.combo > 1 ? `×${this.combo}` : '', false, 700); } else { this.combo = 0; if (r < (learn ? .8 : .5)) g.hud.toast('up', '', false, 700); } }
  pileDone() { const g = this.g, L = g.m.piler.piles as Pile[]; g.snd.play('step'); g.snd.play('bolt', .7); if (g.state !== 'play') return; g.cheer(2.2); if (L.every(p => p.done)) this.next(); else { g.checkpoint(); g.hud.toast('check'); g.toPile(); } }

  // ───────── 送貨 ─────────
  private trip: { n: string; x: number; z: number; t: number; lim: number; hold: number; from: number } | null = null; private frame: Mesh | null = null; private run = 0; private tripT = 0;
  /** 開車逛街時的小差事：把東西送到某一戶門口的藍框。準時連續加成；超時照樣給錢，不處罰 */
  waitSwap = false;
  continueTrips() { this.waitSwap = false; }
  courier(dt: number) {
    const g = this.g, T = g.m.truck, s = g.save; if (g.active !== 'truck') return;
    if (!this.trip) {
      if (this.waitSwap && g.teach.need('swap')) return;
      this.waitSwap = false;
      if ((this.tripT -= dt) > 0) return; const L = [...s.town.map((b, i) => ({ n: nameOf(b), x: plotAt(i, this.cur)[0] })), { n: '東邊路口', x: 78 }, { n: '西邊路口', x: -78 }].filter(q => Math.abs(q.x) < 84 && Math.abs(q.x - T.x) > 16 && Math.abs(q.x - T.x) < 95), near = L.filter(q => Math.abs(q.x) < 72), C = near.length > 1 ? near : L, fw = C.filter(q => (q.x - T.x) * Math.sin(T.yaw) > 0), P = fw.length && (s.trips < 5 || Math.random() < .7) ? fw : C; if (!P.length) P.push({n:"中央路口",x:0}); /* 先派前方的，不用一開始就迴轉 */
      const q = P[(Math.random() * P.length) | 0], d = Math.abs(q.x - T.x), z = STREET - Math.sign(q.x - T.x) * 1.75; this.trip = { n: q.n, x: q.x, z, t: 0, lim: Math.round(9 + d / 3.6), hold: 0, from: T.x }; const f = new Geo(); for (const a of [-1, 1]) f.box(9.4, .05, .22, SURF.white, 0, { p: [0, 0, a * 1.72] }).box(.22, .05, 3.4, SURF.white, 0, { p: [a * 4.6, 0, 0] }); const m = this.frame = f.mesh('stop', g.scene, this.ghostMat); m.position.set(q.x, .06, z); g.snd.play('step'); return;
    }
    const q = this.trip, e = Math.hypot(T.x - q.x, T.z - q.z); q.t += dt; if (this.frame) this.frame.scaling.y = 1 + 5 * (.5 + .5 * Math.sin(q.t * 4)); g.hud.objective(['truck'], clamp(1 - e / Math.max(20, Math.abs(q.x - q.from))), q.t < q.lim ? mmss(Math.ceil(q.lim - q.t)) : '');
    q.hold = Math.abs(T.x - q.x) < 3.4 && Math.abs(T.z - q.z) < 4.6 && Math.abs(T.v) < .5 ? q.hold + dt : 0; if (q.hold < .45) return;
    g.teach.did('park'); const on = q.t < q.lim, sharp = e < 1.1; this.run = on ? this.run + 1 : 0; const pay = 800 + (on ? 200 * Math.min(this.run, 8) : 0) + (sharp ? 500 : 0); s.trips++; s.run = Math.max(s.run, this.run); s.money += pay; g.flush(); g.snd.play('coin'); if (this.run > 1) g.snd.play('combo', .8, 2 ** ([0, 2, 4, 5, 7, 9, 11, 12][Math.min(7, this.run - 1)] / 12)); g.buzz([18, 40, 24]);
    for (const w of g.crowd.people) if (Math.hypot(w.x - q.x, w.z - q.z) < 16) w.wave = 2.4; g.hud.toast(sharp ? 'star' : 'coin', `+$${pay.toLocaleString('en-US')}${this.run > 1 ? `　×${this.run}` : ''}`, false, 2000); this.trip = null; this.frame?.dispose(); this.frame = null; this.waitSwap = false; this.tripT = .9;
  }
  get busyTrip() { return !!this.trip; }
  /** 車已經在藍框裡：放手停穩就送到 */
  get parking() { const q = this.trip, T = this.g.m.truck; return !!q && Math.abs(T.x - q.x) < 3.4 && Math.abs(T.z - q.z) < 4.6; } get parkP() { return clamp((this.trip?.hold ?? 0) / .45); }
  courierTag(): Tag { const q = this.trip; return q && this.g.active === 'truck' ? { p: new Vector3(q.x, 2.6, q.z), t: '' } : null; }
  /** 這件工程的每一步，用機具圖示表示 */
  icons(): Ic[] { return this.steps.map(q => STEP[q.t]); }

  // ───────── 人車 ─────────
  private crew(S: Step) { const c = this.g.crowd; c.people = c.people.filter(p => !p.worker); const w = (p: V2[], o = {}) => c.person(p, true, o); w([[-8.6, -2.6]], { yaw: 1, guide: true }); w([[8.8, -6.6], [-8.6, -7.4]]); if (S.t === 'lift') { w([[-6.4, -1.6]], { yaw: .8 }); w([[12.6 * this.side, -1.6]], { yaw: 2.2 * this.side }); } else w([[8.8, 1.2]], { yaw: -1.7 }); }
  /** 居民：人口越多，街上越熱鬧 */
  people(visit: boolean) {
    const g = this.g, c = g.crowd, L = g.save.town, pop = popOf(L), r = rng(pop * 7 + 3), n = Math.min(18, 2 + Math.round(pop / 9)); const kid = () => (r() < .35 ? .6 + r() * .12 : .92 + r() * .1);
    L.forEach((b, i) => { const [x, z, a] = plotAt(i, this.cur); if (Math.abs(x) > PITCH * 1.6 || c.people.length > 9) return; const s = Math.cos(a) < 0 ? -1 : 1, P = (u: number, v: number): V2 => [x + u * s, z + v * s]; if (b.k === 'house' || b.k === 'mill') return; c.person([P(-2 + r() * 1.5, -4.6), P(1.4 + r() * 3, -5.4), P(0, -8)], false, { s: kid() }); });
    while (c.people.length < n) { const s = r() < .5 ? 1 : -1, z = STREET + s * (4.3 + r() * .9), a = -46 + r() * 40, b = 6 + r() * 42; c.person(r() < .5 ? [[a, z], [b, z]] : [[b, z], [a, z]], false, { s: kid(), x: a + (b - a) * r() }); }
    const m = Math.min(6, 1 + Math.floor(pop / 45)); for (let i = 0; i < m; i++) c.cars.push({ x: 0, z: 0, dir: i & 1 ? -1 : 1, v: 6.5 + r() * 2, k: (i * 3 + 1) % 4, t: -i * 9 + r() * 5 + 9, on: true, lane: STREET }); L.slice(-4).forEach((b, i) => { const [x, z, a] = plotAt(L.length - Math.min(4, L.length) + i, this.cur); if (Math.abs(x) < 70 && b.k !== 'fire') c.cars.push({ x: 0, z: 0, dir: 1, v: 0, k: i % 4, t: 0, on: true, fix: [x + (Math.cos(a) < 0 ? 8.6 : -8.6), z + (Math.cos(a) < 0 ? 7.4 : -7.4), a] }); }); void visit;
  }

  // ───────── 完工縮時 ─────────
  title() { return nameOf(this.job ?? { k: 'pond' }); }
  film(_k = 0) { const g = this.g; this.drop(); this.hoist.film(false); this.sod = 0; this.mesh.prepare(this.bldNow, false); g.m.piler.clear(); g.concrete?.dispose(); g.concrete = null; }
  filmStep(_k: number, t: number, a: number) { const g = this.g; if (a < 1) return; for (const k of ['excavator', 'dozer', 'crane', 'pump', 'piler'] as const) if (g.isOn(k)) g.show(k, false); if (this.hoist.parts.length) { this.hoist.film(true); } this.mesh.grow(clamp((t - .46) / .4)); const gs = Math.floor(clamp((t - .5) / .4) * 8); if (gs > this.sod) { this.sod = gs; g.ter.sod(-12.5, -11, 12.5, 13.5, gs / 8); } if (world.rain > 0) world.rain = Math.max(0, world.rain - .01); }
  /** 落成後慢慢繞著看，建築放在畫面右半邊 */
  resultCam(t: number, eye: Vector3, look: Vector3) { const h = (this.b?.high ?? 9) - 9, a = -2.72 + t * .05, r = 20 + h, c = Math.cos(a), s = Math.sin(a); eye.set(s * r, 6.5 + h * .7, 1 + c * r); look.set(c * 5.5, 1.4 + h * .4, 1 - s * 5.5); }
  /** 選單背景：沿著街慢慢移動，看剛蓋好的那一座；還沒蓋東西就看空地上的機具 */
  titleCam(t: number, eye: Vector3, look: Vector3) {
    const L = this.g.save.town, n = L.length, w = Math.sin(t * .045); let x = 0, z = -2, h = 0; if (n) { [x, z] = plotAt(n - 1, this.cur); h = (bldOf(L[n - 1].k)?.high ?? 9) - 9; }
    const s = z < STREET ? 1 : -1; eye.set(x + 5 + w * 13, 6.8 + h * .45, STREET + s * (n ? 3 : -6)); const fx = x - eye.x, fz = z - eye.z, l = Math.hypot(fx, fz); look.set(x - fz / l * 5.5, 1.4 + h * .42, z + fx / l * 5.5);
  }
  filmCam(_k = 0) { const h = (this.b?.high ?? 9) - 9; return { x: 0, y: 1.2 + h * .36, z: 1, r: 19 + h * .9, a: -1.4 }; }
  /** 蓋好了：登記到街上 */
  finish() { const s = this.g.save, j = this.job!, first = s.town.length; s.town.push(this.bldNow); s.job = null; const before = rankOf(popOf(s.town.slice(0, first))), after = rankOf(popOf(s.town)); if (j.daily) { if (s.day.last !== j.day) s.day.n++; s.day.last = Math.max(s.day.last, j.day); } else s.ex++; return { up: after.i > before.i ? after.name : '', pop: popOf(s.town), add: this.b?.pop ?? 12 }; }

  view(k: string, look: Vector3, a: number, p: number) {
    const g = this.g; let D = 1; if (g.mission === 12) return { a, p, D }; if (k === 'excavator') { look.set(lerp(look.x, 0, .55), .2, lerp(look.z, 1.6, .7)); a = lerp(a, .72 + g.camY, .85); p = g.camP + .3; D = 1.12; }
    if (k === 'crane') { const L = g.m.crane.load_, h = g.m.crane.hook, S = this.hoist.slot(), top = (S?.y ?? 2) * .55; const sd = this.side; look.set(12 * sd, 2.2, -3); a = -.3 * sd + g.camY; if (L || h.x * sd < 11) { look.set(4.4 * sd, 2.4 + top, -.5); a = .1 * sd + g.camY; } p = g.camP * .72 + .06; D = .84 + (S?.y ?? 0) * .02; }
    if (k === 'pump') { look.set(0, .4, 1.6); a = -.62 + g.camY; p = g.camP + .16; } if (k === 'piler') { const P = g.m.piler, l = P.leader; look.set(lerp(P.x, l.x, .62), P.y + 3, lerp(P.z, l.z, .62)); a = P.yaw - .95 + g.camY; p = g.camP * .42; D = P.stage === 'drive' || P.stage === 'load' ? .86 : 1.08; if (P.stage === 'drive') look.y = P.y + lerp(3.4, 2, P.prog); }
    return { a, p, D };
  }
  hint(_i?: unknown): Hint {
    const g = this.g, S = this.step, E = g.m.excavator, G = g.ter; let tag: Tag = null, A: Vector3 | null = null, B: Vector3 | null = null, pad: Pad = '', k = ''; if (!S || this.busy) return { tag, A, B, pad }; const at = (q: V2) => new Vector3(q[0], G.groundAt(q[0], q[1]) + .5, q[1]);
    if (S.t === 'dig') { const full = E.loaded; if (full !== this.hF || this.hN++ % 10 === 0 && !['bite', 'drag', 'lift'].includes(E.phase)) { this.hF = full; this.hQ = this.spot(full); } const q = this.hQ; if (q) { A = B = at(q); tag = { p: A, t: full ? 'dump' : '' }; k = full ? 'dump' : 'dig'; } if (this.job!.find >= 0 && this.find && this.find.t < 0 && g.time > 30 && g.time < 36 && !full) { A=B=new Vector3(this.find.x,G.groundAt(this.find.x,this.find.z)+.4,this.find.z); tag={p:A,t:'find'}; k='dig'; } }
    if (S.t === 'level') {
      const D=g.m.dozer;
      // 鏟刀在車身前方。推過整條土帶才換道，不能一直追車底的最高點。
      if (!this.reverse && D.z>3.3) { this.reverse=true; this.lane=this.roughLane(); }
      if (this.reverse && D.z < -6.6) this.reverse=false;
      pad=this.reverse?'back':'drive'; k=this.reverse?'pull':'push';
      tag={p:at([this.lane,this.reverse?-7.4:5.2]),t:''};
    }
    if (S.t === 'pile') { const P = g.m.piler; if (P.stage === 'walk') { const q = P.tgt ?? P.next(); if (q) { tag = { p: at([q.x, q.z]), t: '' }; if (!P.tgt) { A = B = at([q.x, q.z]); k = 'pileAim'; } } } else if (P.cur) { tag = { p: new Vector3(P.cur.x, P.y + 2.6, P.cur.z), t: P.stage === 'drive' ? '' : 'clock' }; if (P.stage === 'drive') { pad = 'hold'; k = 'hammer'; } } }
    if (S.t === 'pour') { const q = g.lowPour(); tag = { p: new Vector3(q[0], .3, q[1]), t: '' }; A = new Vector3(-3, .2, 1.9); B = new Vector3(3, .2, 1.9); k = 'pour'; } if (S.t === 'lift') return this.hoist.hint(); return { tag, A, B, pad, k };
  }
  /** 整地：還最高的地方，半秒看一次 */
  private lane=0;
  private reverse=false;
  private roughLane() {
    let best=-1, lane=0;
    for (const x of [-3.3,0,3.3]) {
      let error=0;
      for(let z=-3;z<=5;z+=.5) for(const dx of [-1,0,1])
        error+=Math.abs(this.g.ter.groundAt(x+dx,z));
      if(error>best){best=error;lane=x;}
    }
    return lane;
  }
  /** 下一個最該挖（或堆）的格子 */
  spot(dump: boolean): V2 | null { const s = this.g.ter.soil, E = this.g.m.excavator, { h } = this.design!.map!; let b = dump ? .12 : .16, o: V2 | null = null; for (let j = 0; j < GM; j++) for (let i = 0; i < GN; i++) { const v = h[j * GN + i]; if (Number.isNaN(v) || dump !== v > 0) continue; const x = -GN * GC / 2 + (i + .5) * GC, z = GZ - GM * GC / 2 + (j + .5) * GC, e = (s.height(x, z) - v) * (dump ? -1 : 1), w = e - Math.hypot(x - E.x, z - E.z) * .02; if (e > .1 && w > b) { b = w; o = [x, z]; } } return o ?? (dump ? [this.plan[3 * GN + 10] > 0 ? 6.9 : -6.9, 1] : null); }
  /** 手指點的地方是不是該倒土 */
  dumpAt(x: number, z: number) { const E = this.g.m.excavator, v = this.design && this.step?.t === 'dig' ? designAt(this.design, x, z) : null; if (E.fill < .02) return false; if (v !== null && v < 0 && E.fill < E.cap * .72) return !!this.g.lastPointer?.dump && this.g.ter.soil.height(x, z) < v + .2; return E.fill > E.cap * .35 || !!this.g.lastPointer?.dump; }
  goalMet(j: Job) { const g = this.g; return j.goal === 'time' ? g.time <= j.par * .82 : j.goal === 'fuel' ? g.fuel >= .75 : j.goal === 'neat' ? g.quality >= .95 : g.acc === 0; }
  _ = [LOT, today];
}
