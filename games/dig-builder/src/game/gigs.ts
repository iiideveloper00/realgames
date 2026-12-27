import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Geo, SURF, type V2 } from '../geo/build';
import { clamp, smooth, wrapPi } from '../core/util';
import { store } from '../core/save';
import type { Ctl } from '../machines/base';
import type { Person } from '../world/crowd';
import type { Game, Tag } from './game';

/** 0 樹 1 路燈 2 長椅 */
type Slot = [x: number, z: number, kind: number];
/** 一趟貨：車從 at 出發，招手的人在 who，貨送到 slots 裡下一個空位；way 是中間要經過的點，stop 是停車的地方 */
interface Run { at: [number, number, number]; who: V2; load: V2; way: V2[]; stop: V2; slots: Slot[] }
const RUNS: Record<number, Run[]> = {
  5: [
    { at: [1.5, -29, 0], who: [5, -18.6], load: [1.5, -19], way: [[1.5, -11], [1.5, 2], [1.5, 21]], stop: [1.5, 25.6], slots: [[5.3, 25.8, 0], [-5.4, 26.4, 1], [5.6, 30.4, 2], [-5.6, 31, 0]] },
    { at: [-1.5, 41, Math.PI], who: [-5, 31], load: [-1.5, 31.4], way: [[-1.5, 21], [-1.5, 2], [-1.5, -10]], stop: [-1.6, -18], slots: [[-6, -18.4, 0], [5.8, -21.4, 1], [-6.2, -22.6, 2], [6.2, -15.6, 0]] },
  ],
  10: [
    { at: [25.5, -8.4, -Math.PI / 2], who: [16, -5], load: [16.4, -8.4], way: [[8, -8.4], [0, -8.4]], stop: [-6, -8.4], slots: [[-6.4, -11.5, 0], [-12, -6, 1], [-2.4, -11.6, 2], [-12.4, -10.8, 0]] },
    { at: [-14.5, -8.2, Math.PI / 2], who: [-5.4, -5], load: [-5.6, -8.2], way: [[2, -8.2], [9, -8.2]], stop: [15.4, -8.2], slots: [[14.6, -11.6, 0], [18.6, -5, 1], [10.6, -11.7, 2], [19.6, -11.4, 0]] },
  ],
};
/** 挖樹坑：招手的人站在旁邊，挖兩斗就種一棵樹 */
const DIGS: Record<number, V2[]> = { 5: [[-7.2, -13.6], [-11.6, -16.6], [-15.6, -10.4]], 10: [[-14.4, -3.4], [-15.2, .8]] };
const ICON = ['tree', 'lamp', 'bench'];

/** 自由工地的小差事：路邊有人招手，頭上是要送的東西；開過去就上車，送到對面就裝起來，之後一直留在那裡 */
export class Gigs {
  private i = -1; private st: 0 | 1 | 2 = 0; private w = 0; /** 這一趟送了幾件 */ n = 0; private who: Person | null = null; private to: Person | null = null; private slot: Slot | null = null; private crate: Mesh | null = null; private kinds: (Mesh | null)[] = [null, null, null]; private f = { t: -1, a: new Vector3(), h: 0 }; private wait = 0; private lt = 0; private stuck = 0; private rev = 0; private fresh_: { t: number; s: Slot } | null = null; private hole: { p: V2; n: number; who: Person; i: number } | null = null; private busy = false;
  constructor(readonly g: Game) { }
  get here() { return RUNS[this.g.mission]; }
  private get yard(): Slot[] { const y = this.g.save.yard, m = this.g.mission; return y[m] ??= []; }
  /** 進到自由工地：把以前送來的東西擺回去，派第一件 */
  enter() {
    this.leave(); const g = this.g; if (!this.here) return; const r = this.here; let i = r.findIndex(q => q.slots.some(s => !this.has(s))); if (i < 0) i = 0; this.i = i; this.n = 0; this.show(); this.offer(); const T = g.m.truck, a = r[i].at; T.place(a[0], a[1], a[2]); g.crowd.shoo(a[0], a[1]); g.active = 'truck'; this.wait = 0;
  }
  leave() { this.g.scn.own([]); for (const m of this.kinds) m?.setEnabled(false); this.crate?.setEnabled(false); this.who = this.to = null; this.slot = null; this.hole = null; this.fresh_ = null; this.f.t = -1; this.st = 0; this.i = -1; this.busy = false; this.stuck = this.rev = 0; }
  private has(s: Slot) { return this.yard.some(q => Math.hypot(q[0] - s[0], q[1] - s[1]) < 1); }
  private offer() {
    const r = this.here[this.i], c = this.g.crowd; this.st = 0; c.people = c.people.filter(p => p !== this.who && p !== this.to); this.slot = r.slots.find(s => !this.has(s)) ?? null; const e = this.slot ?? r.slots[this.n % r.slots.length], sx = r.stop[0] - e[0], sz = r.stop[1] - e[1], d = Math.hypot(sx, sz) || 1; this.slot ??= [e[0], e[1], -1];
    this.who = c.person([r.who], true, { yaw: Math.atan2(r.load[0] - r.who[0], r.load[1] - r.who[1]) }); this.to = c.person([[e[0] + sx / d * 1.1 - sz / d * 1.5, e[1] + sz / d * 1.1 + sx / d * 1.5]], true, { yaw: Math.atan2(sx, sz) });
    if (!this.crate) { const g = new Geo(), W = SURF.wood; g.box(1.5, .1, 1.2, W, .01, { p: [0, .14, 0] }); for (const x of [-.6, 0, .6]) g.box(.12, .1, 1.2, W, .01, { p: [x, .05, 0] }); g.box(1.3, .9, 1.02, SURF.bark, .02, { p: [0, .64, 0] }); for (const z of [-1, 1]) for (let i = 0; i < 5; i++) g.box(1.34, .14, .03, W, .008, { p: [0, .28 + i * .18, z * .525] }); for (const x of [-1, 1]) { for (const z of [-1, 1]) g.box(.1, .94, .05, W, .008, { p: [x * .62, .64, z * .55] }); for (let i = 0; i < 5; i++) g.box(.03, .14, 1.06, W, .008, { p: [x * .665, .28 + i * .18, 0] }); g.box(.03, .98, 1.14, SURF.steel, .004, { p: [x * .3, .645, 0] }); } g.box(1.36, .04, 1.1, W, .01, { p: [0, 1.11, 0] }); const m = this.crate = g.mesh('crate', this.g.scene, this.g.scn.paint); m.receiveShadows = true; this.g.ctx.cast(m); }
    const m = this.crate; m.setEnabled(true); const a = Math.atan2(r.load[0] - r.who[0], r.load[1] - r.who[1]), x = r.who[0] + Math.cos(a) * 1.5, z = r.who[1] - Math.sin(a) * 1.5; m.position.set(x, this.g.ter.groundAt(x, z), z); m.rotation.set(0, a, 0);
  }
  /** 樹用場景裡同一種樹；路燈、長椅各一個網格 */
  private show(k = 1) {
    const g = this.g, L = this.yard, f = this.fresh_?.s, at = (s: Slot) => ({ x: s[0], y: g.ter.groundAt(s[0], s[1]) - .06, z: s[1], u: f && f[0] === s[0] && f[1] === s[1] ? k : 1 });
    g.scn.own(L.filter(s => s[2] === 0).map((s, i) => { const p = at(s); return { x: p.x, y: p.y, z: p.z, r: s[0] * 3 + s[1], s: (.42 + (i % 3) * .06) * Math.max(.02, p.u), k: i % 3 }; }));
    for (const k of [1, 2]) { const l = L.filter(s => s[2] === k); if (!l.length) { this.kinds[k]?.setEnabled(false); continue; } let m = this.kinds[k]; if (!m) { m = this.kinds[k] = (k === 1 ? lampGeo() : benchGeo()).mesh(ICON[k], g.scene, g.scn.paint); m.receiveShadows = true; m.alwaysSelectAsActiveMesh = true; g.ctx.cast(m); } const b = new Float32Array(16 * l.length); l.forEach((s, i) => { const p = at(s), r = RUNS[g.mission].find(q => q.slots.some(t => t[0] === s[0] && t[1] === s[1]))!, a = Math.atan2(r.stop[0] - s[0], r.stop[1] - s[1]), c = Math.cos(a) * p.u, n = Math.sin(a) * p.u; b.set([c, 0, -n, 0, 0, p.u, 0, 0, n, 0, c, 0, p.x, p.y, p.z, 1], i * 16); }); m.thinInstanceSetBuffer('matrix', b, 16, false); m.thinInstanceCount = l.length; m.setEnabled(true); }
  }
  private fly(to: Vector3, dt: number) { const f = this.f, m = this.crate!; f.t += dt / .75; const u = clamp(f.t), k = smooth(0, 1, u); m.position.set(f.a.x + (to.x - f.a.x) * k, f.a.y + (to.y - f.a.y) * k + Math.sin(u * Math.PI) * 1.9, f.a.z + (to.z - f.a.z) * k); return f.t >= 1; }
  private bed() { const b = this.g.m.truck.bedCenter(); b.y += .12; return b; }
  update(dt: number) {
    const g = this.g, r = this.here?.[this.i]; if (!r || !this.crate) return; const T = g.m.truck, m = this.crate; if (g.crowd.avoid.length !== 3 || g.crowd.avoid[0] !== T) g.crowd.avoid = [T, g.m.excavator, g.m.dozer]; if (g.mission === 5 && T.z > 1.6 && T.z < 22.6 && Math.abs(T.x) < 4) T.x = clamp(T.x, -1.6, 1.6);   // 橋上靠護欄擋著
    if (this.fresh_) { const F = this.fresh_; F.t += dt / .7; if (F.t >= 1) { this.fresh_ = null; this.show(); } else if ((this.lt += dt) > .05) { this.lt = 0; const u = F.t; this.show(1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2); } }
    if (g.active === 'excavator') this.dig(dt); else if (this.hole) this.hole.who.wave = 0;
    if (this.st === 0) { this.who!.wave = g.active === 'excavator' ? 0 : 1; if (g.active === 'truck' && this.f.t < 0 && Math.hypot(T.x - r.load[0], T.z - r.load[1]) < 5.2) { this.f.t = 0; this.f.a.copyFrom(m.position); g.snd.play('step'); g.buzz(20); } if (this.f.t >= 0 && this.fly(this.bed(), dt)) { this.f.t = -1; this.st = 1; T.thump(1.4); g.snd.play('heavy', .8); g.hud.bump(); this.who!.act = 1; this.who!.at = 2; } }
    else if (this.st === 1) { this.to!.wave = 1; if (this.f.t < 0) { const b = this.bed(); m.position.copyFrom(b); m.rotation.set(T.pitch ?? 0, T.yaw + Math.PI / 2, 0); if (Math.hypot(T.x - r.stop[0], T.z - r.stop[1]) < 4.6) { this.f.t = 0; this.f.a.copyFrom(b); g.snd.play('step'); } } else { const s = this.slot!, p = new Vector3(s[0], g.ter.groundAt(s[0], s[1]), s[1]); if (this.fly(p, dt)) this.done(s, p); } }
    else if (!this.busy && (this.wait -= dt) <= 0) { this.i = (this.i + 1) % this.here.length; for (let k = 0; k < this.here.length && !this.here[this.i].slots.some(s => !this.has(s)); k++) this.i = (this.i + 1) % this.here.length; void this.turn(); }
  }
  private done(s: Slot, p: Vector3) {
    const g = this.g; this.f.t = -1; this.st = 2; this.wait = 2.3; this.n++; g.save.gigs++; const pay = 1000 + 250 * Math.min(8, this.n - 1); g.save.money += pay; if (s[2] >= 0) { this.crate!.setEnabled(false); this.yard.push([s[0], s[1], s[2]]); this.fresh_ = { t: 0, s }; this.lt = 9; } store(g.save);
    for (let i = 0; i < 14; i++) { const a = i * .45; g.fx.puffs.dust(p.x + Math.cos(a) * .9, p.y + .3, p.z + Math.sin(a) * .9, 1.4, .34); } g.snd.play('heavy', 1); g.snd.play('coin'); g.cheer(2.4); g.shake = Math.max(g.shake, .2); g.buzz([18, 40, 24]); for (const w of g.crowd.people) if (!w.worker && Math.hypot(w.x - p.x, w.z - p.z) < 24) w.wave = 2.4; g.hud.toast('star', `+$${pay.toLocaleString('en-US')}`, false, 1900);
  }
  /** 下一件在後面就黑一下，車已經掉好頭 */
  private async turn() { const g = this.g, T = g.m.truck; this.busy = true; if (g.active === 'truck') { const a = this.here[this.i].at; g.snd.play('horn', .5); await g.hud.fade(true); await g.thawed(); if (this.i < 0 || g.state !== 'free') { g.hud.fade(false); this.busy = false; return; } T.place(a[0], a[1], a[2]); g.crowd.shoo(a[0], a[1]); T.v = 0; g.camY = 0; g.userOrbit = 0; g.camSnap(); } this.offer(); this.busy = false; g.hud.fade(false); }
  /** 往前推就會順著路線走；頂到東西自己退一點 */
  steer(c: Ctl, dt: number) {
    const g = this.g, r = this.here?.[this.i], T = g.m.truck; if (!r || this.st === 2) return; const p = this.aim(T.x, T.z), e = wrapPi(Math.atan2(p[0] - T.x, p[1] - T.z) - T.yaw); if (this.rev > 0) { this.rev -= dt; c.drive = -.7; c.steer = -Math.sign(e || 1) * .8; return; }
    this.stuck = c.drive > .3 && Math.abs(T.v) < .2 ? this.stuck + dt : 0; if (this.stuck > 1.6) { this.stuck = 0; this.rev = 1.6; } if (c.drive < .12) return; if (Math.abs(e) < 1.9) c.steer = clamp(c.steer * .4 + e * 2, -1, 1); c.drive = Math.max(c.drive, .8) * (1 - Math.abs(c.steer) * .4); if (this.st === 1 && Math.hypot(T.x - r.stop[0], T.z - r.stop[1]) < 9) c.drive = Math.min(c.drive, .5);
  }
  /** 現在該往哪個點開：依序經過還沒過的路點 */
  private path(x: number, z: number): V2[] { const r = this.here[this.i]; if (this.st === 0) return [r.load]; const L: V2[] = [...r.way, r.stop], dx = r.stop[0] - r.load[0], dz = r.stop[1] - r.load[1], d = Math.hypot(dx, dz), u = (q: V2) => ((q[0] - r.load[0]) * dx + (q[1] - r.load[1]) * dz) / d, me = u([x, z]) + 5; return L.filter((q, i) => i === L.length - 1 || u(q) > me); }
  private aim(x: number, z: number): V2 { return this.path(x, z)[0]; }
  private rt = 0;
  /** 地上的箭頭、頭上的圖案、進度 */
  hint(dt: number): { tag: Tag; idle: boolean; hole?: V2 } {
    const g = this.g, r = this.here?.[this.i], T = g.m.truck, h = this.hole; if (g.active === 'excavator' && h) { g.route.ring(h.p[0], h.p[1], 1.7); g.hud.objective(['excavator'], h.n / 2); return { tag: { p: new Vector3(h.p[0], g.ter.groundAt(...h.p) + .4, h.p[1]), t: 'tree' }, idle: false, hole: h.p }; }
    if (!r || this.st === 2 || this.busy || !this.who || !this.to) { g.route.off(); g.hud.objective(null, 0); return { tag: null, idle: false }; }
    const on = g.active === 'truck', q = this.st ? this.to : this.who, y = g.ter.groundAt(q.x, q.z) + 2.15; if (on && (this.rt -= dt) <= 0) { this.rt = .12; const s = Math.sin(T.yaw), k = Math.cos(T.yaw), F: V2 = [T.x + s * 4.4, T.z + k * 4.4], P = this.path(F[0], F[1]); g.route.line([F, ...P], 2.3); } if (!on) g.route.off();
    const D = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]), all = D(r.load, r.stop); g.hud.objective(['truck'], this.st ? clamp(.15 + .85 * (1 - D([T.x, T.z], r.stop) / all), .15, 1) : .04); return { tag: { p: new Vector3(q.x, y, q.z), t: !on ? 'truck' : this.st && this.slot![2] >= 0 ? ICON[this.slot![2]] : 'box' }, idle: on };
  }

  // ───────── 挖樹坑 ─────────
  private dig(dt: number) {
    const g = this.g, L = DIGS[g.mission], c = g.crowd; if (!this.hole) { const i = L.findIndex(p => !this.has([p[0], p[1], 0])); if (i < 0) return; const E = g.m.excavator, p = L[i], d = Math.hypot(p[0] - E.x, p[1] - E.z) || 1, a = Math.atan2(p[0] - E.x, p[1] - E.z) + .9; void d; this.hole = { p, n: 0, i, who: c.person([[p[0] + Math.sin(a) * 3.4, p[1] + Math.cos(a) * 3.4]], true, { yaw: a + Math.PI }) }; }
    this.hole.who.wave = 1; void dt;
  }
  /** 點在圈圈附近就挖圈圈裡 */
  snap(T: { x: number; z: number; dump: boolean } | null) { const h = this.hole; if (h && T && !T.dump && this.g.active === 'excavator' && Math.hypot(T.x - h.p[0], T.z - h.p[1]) < 4.5) { T.x = h.p[0]; T.z = h.p[1]; } }
  /** 挖到一斗了 */
  dug(x: number, z: number) { const h = this.hole, g = this.g; if (!h || g.state !== 'free' || Math.hypot(x - h.p[0], z - h.p[1]) > 3.2) return; g.teach.did('hole'); if (++h.n < 2) return; const s: Slot = [h.p[0], h.p[1], 0]; g.crowd.people = g.crowd.people.filter(p => p !== h.who); this.hole = null; const st = this.st, w = this.wait; this.done(s, new Vector3(s[0], g.ter.groundAt(s[0], s[1]), s[1])); this.crate!.setEnabled(true); this.st = st; this.wait = w; }
}

/** 太陽能路燈 */
function lampGeo() { const g = new Geo(), S = SURF.steel, K = SURF.charcoal; g.box(.5, .16, .5, SURF.concrete, .02, { p: [0, .06, 0] }).lathe([[.085, .1], [.06, 4.3]], 12, S).rod([0, 4.1, 0], [0, 4.5, 1.15], .035, S, 7).box(.24, .07, .56, K, .02, { p: [0, 4.5, 1.3], r: [-.12, 0, 0] }).box(.18, .015, .44, SURF.lampw, 0, { p: [0, 4.455, 1.3], r: [-.12, 0, 0] }).box(.95, .04, .62, SURF.black, .01, { p: [0, 4.72, -.1], r: [-.5, 0, 0] }).box(1, .03, .67, S, .01, { p: [0, 4.69, -.1], r: [-.5, 0, 0] }).rod([0, 4.3, 0], [0, 4.7, -.08], .04, S, 7).box(.16, .3, .1, K, .02, { p: [0, 1.3, .1] }); return g; }
/** 長椅，兩邊各一個花台 */
function benchGeo() { const g = new Geo(), W = SURF.wood, K = SURF.charcoal; for (const x of [-.75, .75]) { g.box(.07, .44, .46, K, .01, { p: [x, .22, 0] }); g.box(.07, .5, .06, K, .01, { p: [x, .66, -.24], r: [-.16, 0, 0] }); } for (let i = 0; i < 4; i++) g.box(1.8, .04, .1, W, .01, { p: [0, .46, -.17 + i * .125] }); for (let i = 0; i < 3; i++) g.box(1.8, .1, .035, W, .01, { p: [0, .62 + i * .13, -.245 - i * .02], r: [-.16, 0, 0] }); for (const s of [-1, 1]) { g.box(.72, .5, .72, SURF.concrete, .03, { p: [s * 1.5, .25, 0] }); g.box(.6, .04, .6, SURF.bark, .01, { p: [s * 1.5, .5, 0] }); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .06 + (i % 7) * .035, x = s * 1.5 + Math.cos(a) * r, z = Math.sin(a) * r, h = .16 + (i % 4) * .05; g.rod([x, .5, z], [x + Math.cos(a) * .08, .5 + h, z + Math.sin(a) * .08], .012, SURF.green, 4); g.lathe([[0, 0], [.035, .015], [.045, .04], [0, .05]], 6, i % 3 ? SURF.lampa : SURF.white, { p: [x + Math.cos(a) * .08, .5 + h, z + Math.sin(a) * .08] }, false); } } return g; }
