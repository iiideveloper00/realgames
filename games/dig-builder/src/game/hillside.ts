import type { Hint } from './harbor';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture';
import type { Game, Pad, Tag } from './game';
import { Hoist } from './hoist';
import { Concrete } from '../machines/pump';
import type { Pile } from '../machines/piler';
import { bounds } from '../machines/base';
import { HouseSite, PANELS } from '../world/house';
import { Runoff } from '../world/runoff';
import { DESIGN_CUT, DESIGN_DITCH, GX, PILES, SLAB, TOE, VY } from '../world/hill';
import { designY } from '../world/layout';
import { world } from '../world/terrainMat';
import { clamp, damp, lerp, smooth } from '../core/util';
import type { V2 } from '../geo/build';

const IN: V2[] = [[40, -10.4], [22, -10.7], [17.4, -10.1], [12.8, -7.6], [9.3, -4], [7.4, .1]], OUT: V2[] = [[7.4, -3.6], [10.4, -7.6], [17, -9.4], [40, -9.4], [66, -9.4]];
type Cone = { k: 'cone' | 'drum'; x: number; z: number };
const PEAK = 190;

/** 第二個工程「山坡上的家」：任務 6 開挖、7 打樁灌漿、8 吊裝、9 豪雨、10 交屋後自由玩 */
export class Hillside {
  house!: HouseSite; run!: Runoff; hoist: Hoist; private crumb: { x: number; t: number } | null = null; slides = 0; private p0 = -1; private nextSlide = 0; flood = 0; private top = -9; private openT = 0; private calm = 0; private combo = 0; private allT = 0; private sw = false; private ditchP = 0; private spill = 0;
  constructor(readonly g: Game, readonly paint: PBRMaterial, readonly ghostMat: PBRMaterial, readonly wn: BaseTexture) { const h = this.hoist = new Hoist(g, ghostMat); h.wind = i => (i >= 4 ? .8 : .3); h.onSet = i => this.panelSet(i); h.onAll = () => { if (!g.won) g.complete(); }; }
  private build() { if (this.house) return; const g = this.g; this.house = new HouseSite(g.scene, this.paint, g.ctx.cast); this.run = new Runoff(g.scene, g.ter, this.wn); }
  /** 進出山坡工地 */
  enter() { this.build(); Object.assign(bounds, { x0: -18.3, x1: 30, z0: -12.2, z1: 12.5, low: -1.4 }); this.g.str.hide(); this.g.water.site(2); }
  leave() { Object.assign(bounds, { x0: -30.5, x1: 30.5, z0: -38, z1: 30, low: -1.7 }); this.g.water.site(1); if (this.house) { this.house.hide(); this.run.reset(false); this.hoist.clear(); } }
  extra() { const m = this.g.mission; return m===9 ? [this.p0,this.flood,this.nextSlide,this.calm] : m === 7 ? [(this.g.m.piler.piles as Pile[]).filter(p => p.done).length] : [this.g.placed]; }

  setup(mi: number, stage: number, cp: boolean): Cone[] {
    const g = this.g, { excavator: E, truck: T, dozer: D, crane: C, piler: P } = g.m, soil = g.ter.soil, cones: Cone[] = []; this.crumb = null; this.slides = 0; this.p0 = -1; this.flood = 0; this.top = -9; this.nextSlide = 0; this.calm = 0; this.combo = 0; this.allT = 0; this.sw = false; this.ditchP = 0; this.spill = 0; this.hoist.clear(); g.level = VY - .9; g.flood = -9; this.house.set(mi - 1); this.house.props(mi, (x, z) => g.ter.groundAt(x, z)); this.run.reset(mi >= 9); P.clear(); const n = cp ? g.ck(mi)?.extra[0] ?? 0 : 0;
    if (mi === 6) { g.show('excavator', true); g.show('truck', true); E.place(0, .9, 0); E.resetArm(); T.place(7.2, .1, 0); g.active = 'excavator'; g.setDesign(DESIGN_CUT); for (const [x, z] of [[4.6, 4.2], [-4.6, 4.2], [-4.8, .6], [10, .8]]) cones.push({ k: 'cone', x, z }); cones.push({ k: 'drum', x: -8.6, z: 2.4 }, { k: 'drum', x: -8, z: 2.7 }); }
    if (mi === 7) { g.show('piler', true); P.bottom = .05; P.setPiles(PILES, stage ? 6 : cp ? g.ck(mi)?.piles ?? /* 舊存檔只有根數：第一根一定是正中間那根 */ [4, 0, 1, 2, 3, 5].slice(0, n) : 0); if (stage || n || g.real) P.place(0, -6, 0); else { P.place(0, -2.95, 0); P.stand(P.piles[4]); } g.active = 'piler'; if (stage) this.toPour(); for (const x of [-5.6, 5.6]) for (const z of [-2, 1.5, 5]) cones.push({ k: 'cone', x, z }); }
    if (mi === 8) {
      g.show('crane', true); C.place(12.5, -6.5, 0); C.resetArm(2.0); g.active = 'crane'; this.hoist.begin(PANELS, n, (i, m, gh) => this.house.panel(i, m, gh), this.paint); for (let i = 0; i < n; i++) this.house.braces[i]?.setEnabled(true); if (n >= 4) for (const b of this.house.braces) b.setEnabled(false);
      for (let i = 0; i < 4; i++) cones.push({ k: 'cone', x: 8.4, z: -10.5 + i * 2.4 });
    }
    if (mi === 9) {
      if(cp && g.ck(mi)) [this.p0,this.flood,this.nextSlide,this.calm]=g.ck(mi)!.extra;
      g.show('excavator', true); E.place(-6.9, -1.2, 0); E.resetArm(); E.q[0] = -Math.PI / 2; E.walk = 2; g.active = 'excavator'; g.setDesign(DESIGN_DITCH); soil.wet = .55; world.wet = .8; world.rain = 1; this.run.block = SLAB; this.run.plugin.mud = 1; this.run.rain = 5e-5; this.run.src = [{ x: GX + .3, z: 23, q: .1, r: 1 }]; cones.push({ k: 'cone', x: -5.4, z: 5.4 }, { k: 'drum', x: 5.6, z: -1.4 }, { k: 'drum', x: 6.2, z: -1.1 }, { k: 'cone', x: 2.4, z: -4.6 }, { k: 'cone', x: -2.6, z: -4.8 }); }
    if (mi === 10) { this.run.block = SLAB; this.run.plugin.mud = .12; this.run.src = [{ x: GX + .3, z: 23, q: .16, r: 1 }]; for (const k of ['excavator', 'dozer', 'truck', 'crane'] as const) g.show(k, true); E.place(-9, -2.8, -1.7); E.resetArm(); E.walk = 1; D.place(12, -4.2, -1.2); T.place(18, -9.4, -Math.PI / 2); C.place(19, 1.2, 0); C.resetArm(.55); g.active = 'excavator'; g.setDesign(null); this.family(); }
    this.workers(mi); return cones;
  }
  private workers(mi: number) {
    const w = (p: V2[], o = {}) => this.g.crowd.person(p, true, o);
    if (mi === 6) { w([[8.3, 6]], { yaw: -2, guide: true }); w([[-6.8, 1.2]], { yaw: .7 }); w([[13, -6], [20, -5.4], [14.5, -11.2]]); w([[-10, -3], [-9.4, -9.6]]); } if (mi === 7) { w([[-6.6, -1.5]], { yaw: 1.3, guide: true }); w([[9, -2.4], [9.2, -6.4], [16, -7]]); w([[6.6, 3.9]], { yaw: -1.7 }); }
    if (mi === 8) { w([[-5.2, .2]], { yaw: .9 }); w([[5.6, 1.6]], { yaw: -1.2 }); w([[-1.2, -2.6]], { yaw: .2 }); w([[21, -7.6]], { yaw: 2.6, guide: true }); } if (mi === 9) { w([[-1.8, -4.4]], { yaw: -1.2, guide: true }); w([[.4, -3], [3.4, -4.6]]); }
  }
  /** 新屋主：兩個大人、兩個小孩，停好車走進家門 */
  private family(cine = false) {
    const c = this.g.crowd, p = (path: V2[], s: number, o = {}) => c.person(path, false, { s, ...o }); c.cars.push({ x: 0, z: 0, dir: 1, v: 0, k: 1, t: 0, on: true, fix: [7.2, -2.6, 0] });
    if (cine) { p([[5.4, -6.6], [3.2, -4.6], [.7, -3.2]], .98); p([[6, -7.4], [3.9, -5.3], [1.5, -3.6]], .92); p([[4.7, -5.6], [2.2, -3.9], [.1, -3.4]], .66); p([[5.6, -5.4], [3.1, -3.9], [.95, -2.9]], .58); } else { p([[-1.8, -3.5]], .98, { yaw: 2.9 }); p([[.6, -3.7], [-5.6, -4.4]], .92); p([[2.6, -5.6], [9.4, -9.2], [4.4, -8.6], [-3.6, -7.4]], .66); p([[3.4, -6.4], [8.4, -10], [3.6, -9.4], [-4.4, -8]], .58); }
  }

  // ───────── 流程 ─────────
  mission(dt: number, tick: boolean) { const m = this.g.mission; if (m === 6) this.dig(dt, tick); else if (m === 7) this.found(dt, tick); else if (m === 8) this.hoist.update(dt); else if (m === 9) this.rain(dt, tick); }

  /** 邊坡：坡腳挖空、上面還懸著就會先掉土屑，不處理就整片滑下來 */
  private dig(dt: number, tick: boolean) {
    const g = this.g, T = g.m.truck, E = g.m.excavator, s = g.ter.soil; if (tick) {
      const r = g.measure(DESIGN_CUT, 'cut', undefined, 3.2); if (this.p0 < 0) this.p0 = Math.min(.9, g.measure(DESIGN_CUT, 'cut', g.base, 3.2).p); g.prog = clamp((r.p - this.p0) / (.96 - this.p0) / .62); g.quality = 1 - r.over * 2; if (g.prog >= 1) { g.complete(); return; }
      let bad = 0, bx = 0; for (let x = -3.4; x <= 3.4; x += .5) for (let z = 5.4; z <= 9; z += .5) { const d = s.height(x, z + 1.5) - s.height(x, z); if (d > bad) { bad = d; bx = x; } } if (bad > 2.05) { if (!this.crumb) { this.crumb = { x: bx, t: 0 }; g.hud.toast('warn', '', true, 1800); g.snd.play('alarm'); } } else if (this.crumb && bad < 1.85) this.crumb = null;
    }
    const c = this.crumb; if (c) { c.t += dt; if (Math.random() < dt * 14) { const x = c.x + (Math.random() - .5) * 2.4, z = 7 + Math.random() * 1.6; g.fx.spawn(x, s.height(x, z) + .1, z, 0, .3, -1.4, .05 + Math.random() * .1, 0); g.fx.puffs.dust(x, s.height(x, z) + .1, z, .8, .3); } if (Math.random() < dt * 2) g.snd.play('pour', .3); if (c.t > 4) { this.slide(c.x - 2.4, c.x + 2.4, TOE - .5, 11.5, .45); this.crumb = null; this.slides++; g.acc++; g.cost += 6000; g.hud.toast('slide', '', true, 2200); } }
    g.hud.objective(['excavator'], g.bar(g.prog)); if (!T.path && !T.auto && T.vol > T.cap && E.phase !== 'dump' && E.fill < .1) this.send();
    if (T.auto && T.path && T.reverse && T.x > 39) T.path = null; if (T.auto && !T.path) { g.npcT += dt; if (T.x > 37) { T.setFill(0); T.place(39, -10.2, -Math.PI / 2); T.follow(IN.slice(1)); } else if (T.x < 11) T.auto = false; else if (g.npcT > 2) { T.follow(T.vol > 1 ? OUT : IN, T.vol > 1); g.npcT = 0; } }
  }
  send() { const T = this.g.m.truck; if (T.path || T.auto) return; T.auto = true; T.follow(OUT, true); this.g.snd.play('horn', .7); this.g.npcT = 0; }
  slide(x0: number, x1: number, z0: number, z1: number, tan: number, max = 1.7) {
    const g = this.g, s = g.ter.soil; s.slide(x0, x1, z0, z1, tan, max); g.shake = .7; g.snd.play('slide', 1); g.say('slide', true); g.snd.play('thunder', .35); for (let i = 0; i < 46; i++) { const x = lerp(x0, x1, Math.random()), z = lerp(z0 + .6, z1, Math.random()), y = s.height(x, z); g.fx.spawn(x, y + .15, z, (Math.random() - .5) * .8, .6 + Math.random(), -1.6 - Math.random() * 2.2, .08 + Math.random() * .3, 0); if (i % 3 === 0 && s.wet < .4) g.fx.puffs.dust(x, y + .3, z, 2.4, .4); }
  }

  private found(dt: number, tick: boolean) {
    const g = this.g, P = g.m.piler;
    if (this.g.stage === 0) { const n = (P.piles as Pile[]).filter(p => p.done).length; g.prog = (n + P.prog * (P.stage === 'drive' ? 1 : 0)) / P.piles.length; g.hud.objective(['piler', 'hammer', 'pump'], g.prog, `${n}/${P.piles.length}`, P.stage==='drive'?1:0); /* 六根都好了就換灌漿：看完成數、用遊戲時間算，中途鎖屏或重開都接得下去 */ if (n && n === P.piles.length && (this.allT += dt) > 1.1 && !this.sw) { this.sw = true; void Promise.resolve(g.swap(async () => { this.toPour(); g.checkpoint(); })).finally(() => { this.sw = false; }); } if (P.stage === 'drive') g.hud.meter({ v: clamp(P.lift / 1.5), line: clamp(P.sweet / 1.5), dry: true, bad: P.lift > P.sweet * 1.3, good: P.lift > P.sweet * .82 && P.lift <= P.sweet * 1.3 }); else g.hud.meter(null); }
    else if (tick && g.concrete) { const p = g.concrete.progress(SLAB.cx, SLAB.cz, SLAB.hx, SLAB.hz); g.prog = clamp(p / .965); g.hud.objective(['piler', 'hammer', 'pump'], g.prog, '', 2); if (g.prog >= 1) g.complete(); }
  }
  hit(r: number, crack: boolean) {
    const g = this.g, learn = g.teach.gate('hammer') || g.coach.on; /* 帶過一次之後照一般規則算 */ g.teach.hit(r, crack); g.shake = Math.max(g.shake, .2 + .26 * Math.min(1.4, r)); g.hud.bump(); for (const w of g.crowd.people) if (Math.random() < .1) w.wave = .8; if (g.state !== 'play') return;
    if (crack) { this.combo = 0; if (!learn) { g.quality -= .08; g.cost += 3000; g.acc += g.quality < .8 ? 1 : 0; } /* 還在學的時候打裂不扣錢 */ g.hud.toast('crack', '', true, 1100); g.snd.play('creak', .7, 1.6); } else if (r >= .8) { this.combo++; g.hud.toast('star', this.combo > 1 ? `×${this.combo}` : '', false, 700); } else { this.combo = 0; if (r < (learn ? .8 : .5)) g.hud.toast('up', '', false, 700); }
  }
  pileDone() { const g = this.g, P = g.m.piler; g.snd.play('step'); g.snd.play('bolt', .7); if (g.state !== 'play') return; g.cheer(2.2); g.checkpoint(); if ((P.piles as Pile[]).every(p => p.done)) { g.hud.toast('pump'); } else { g.hud.toast('check'); g.toPile(); } }
  private toPour() {
    const g = this.g, s = g.ter.soil, P = g.m.pump, d = g.m.piler; g.stage = 1; g.prog = 0; g.hud.objective(['piler', 'hammer', 'pump'], 0, '', 2); const i0 = Math.round((SLAB.cx - SLAB.hx - s.ox) / s.cell), i1 = Math.round((SLAB.cx + SLAB.hx - s.ox) / s.cell), j0 = Math.round((SLAB.cz - SLAB.hz - s.oz) / s.cell), j1 = Math.round((SLAB.cz + SLAB.hz - s.oz) / s.cell); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * s.S + i; s.h[k] = SLAB.bed; s.l[k] = 0; s.hard[k] = 1; } s.touch(i0, j0, i1, j1, false); for (const p of d.piles) p.top = .03; d.setPiles(PILES, 6);
    d.place(-9.4, -5.4, .5); this.house.form.setEnabled(true); this.house.mat7.setEnabled(true); g.show('pump', true); P.place(1.6, -9.6, 0); P.nozzle.set(0, 3, SLAB.cz); g.pour = SLAB; g.concrete = new Concrete(g.ter, SLAB.cx - SLAB.hx, SLAB.cz - SLAB.hz, SLAB.hx * 2, SLAB.hz * 2, SLAB.top, SLAB.top - SLAB.bed); P.concrete = g.concrete; P.rate = 2.1; g.active = 'pump'; g.camD = 17; g.userOrbit = 0; g.hud.meter(null); g.tut = ''; g.scn.clearProps();
  }

  /** 吊裝：與吊鋼梁同一套手感，只是每片的落點不同 */
  slot() { return this.hoist.slot(); } get high() { return this.hoist.high; }
  private panelSet(i: number) { this.house.braces[i]?.setEnabled(true); if (this.g.placed === 4) { this.g.later(2.5, () => { for (const b of this.house.braces) b.setEnabled(false); }); this.g.hud.toast('star'); } }

  /** 豪雨：溪水漫進院子，挖溝接到排水道才會退 */
  private rain(dt: number, tick: boolean) {
    const g = this.g, R = this.run, t = g.time, s = g.ter.soil; R.src[0].q = lerp(.12, 1.15, smooth(0, 135, t));
    if (tick) { const r = g.measure(DESIGN_DITCH, 'cut'); if (this.p0 < 0) this.p0 = r.p - .001; this.ditchP = r.p; g.prog = clamp((r.p - this.p0) / (.9 - this.p0)); const q = R.pool(SLAB.cx, SLAB.cz, SLAB.hx + 1.2, SLAB.hz + 1.2); this.top = q.top; }
    const over = this.top - SLAB.top; this.spill = damp(this.spill, over, 2, dt); g.quality = this.flood < .05 ? 1 : .5; if (over > .005) { this.flood = Math.min(1, this.flood + dt * clamp(.02 + over * .35, .02, .09)); if (!g.overW) { g.overW = true; g.hud.toast('drop', '', true, 2200); g.snd.play('siren'); } } else { g.overW = false; this.flood = Math.max(0, this.flood - dt * .01); } if (this.flood > .6) { g.acc++; if(g.save.precise) g.fail('淹水了','drop'); else this.flood=0; return; }
    // 上邊坡帶著泥滑下來，堵住溝口
    if (this.nextSlide < 2 && t > [55, 115][this.nextSlide] && g.prog < .97) { this.nextSlide++; this.slide(GX - 2.6, GX + 3, 5.6, 11.5, .16, .9); for (let i = 0; i < 7; i++) s.deposit(GX + (Math.random() - .5) * 2.4, 5 + (Math.random() - .3) * 1.6, .42, .7); g.hud.toast('slide', '', true, 2000); }
    const z0 = 5, sp = R.speed(GX, z0); if (sp > .5 && Math.random() < dt * 9 * Math.min(1, sp)) { const x = GX + (Math.random() - .5) * 2; g.fx.puffs.splash(x, s.height(x, z0) + R.at(x, z0) + .05, z0, (Math.random() - .5) * .6, .9, -sp * .6, .4, .3); }
    g.hud.objective(['excavator'], g.prog); g.hud.meter({ v: clamp((this.top + .25) / .75), line: (SLAB.top + .25) / .75, bad: over > 0 });
    if (g.prog >= 1) { this.calm += dt; if (this.calm > 1.8 && over < 0) g.complete(); } else { this.calm = 0; if (t > PEAK + 60 && over < 0) g.complete(); }
    g.thunderT -= dt; if (g.thunderT < 0) { g.thunderT = 8 + Math.random() * 13; g.sky.flash = 1; g.later(.5 + Math.random() * 1.6, () => g.snd.play('thunder', .5 + Math.random() * .5)); }
  }

  // ───────── 完工縮時、交屋 ─────────
  film(k: number) { const g = this.g; if (k === 8) this.hoist.film(); this.house.form.setEnabled(false); if (k === 9) { this.run.rain = 0; this.run.src = [{ x: GX + .3, z: 23, q: .2, r: 1 }]; this.run.loss = .02; } }
  filmStep(k: number, t: number, a: number) { const g = this.g; if (a >= 1) { if (k === 7) { g.show('piler', false); g.show('pump', false); this.house.mat7.setEnabled(false); } if (k === 9 && world.rain > 0) world.rain = Math.max(0, world.rain - .02); this.house.play(k, clamp((t - (k === 8 ? .3 : .42)) / (k === 8 ? .64 : .52))); } if (k === 9) this.run.update(1 / 30); }
  filmCam(k: number): { x: number; y: number; z: number; r: number; a?: number } { return k === 6 ? { x: 0, y: 1.2, z: 5.5, r: 17 } : k === 7 ? { x: 0, y: .3, z: 2, r: 15 } : k === 8 ? { x: 0, y: 2.1, z: 1.8, r: 17, a: 4.6 } : { x: -5, y: .8, z: -.5, r: 19, a: 4.9 }; }
  /** 交屋鏡頭：從車道走到門口，再升起來看整片河谷 */
  startOpening() { this.g.crowd.clear(); this.family(true); }
  opening(t: number) { const g = this.g, u = smooth(0, 1, clamp(t / .62)), w = smooth(.62, 1, t); g.cEye.set(lerp(lerp(13.5, 3.6, u), -13, w), lerp(lerp(2.9, 1.9, u), 6.6, w), lerp(lerp(-12.6, -8.9, u), 12, w)); g.cLook.set(lerp(lerp(3, .4, u), 2, w), lerp(1.7, .4, w), lerp(lerp(1, .5, u), -14, w)); if (t > .42) for (const p of g.crowd.people) if (Math.random() < .02) p.wave = 1.6; }

  /** 鏡頭：回傳看的點、方位、俯角、距離倍率 */
  view(k: string, look: Vector3, a: number, p: number) {
    const g = this.g, m = g.mission; let D = 1; if (k === 'crane') { const L = g.m.crane.load_, h = g.m.crane.hook; if (m === 8) { const G = g.coach.lift(), gx = G?.x ?? h.x, gz = G?.z ?? h.z, sep = Math.hypot(gx - h.x, gz - h.z), nr = smooth(15, 2, sep), u = L ? lerp(.25, .5, nr) : .62; look.set(lerp(h.x, gx, u), L ? lerp(4.6, 3, nr) : 2.4, lerp(h.z, gz, u)); a = lerp(-.42, .12, smooth(18, 6, look.x)) + g.camY; p = g.camP * .85 - .03 * nr; D = (13.5 + Math.min(30, sep) * .4) / 34; } else look.set(g.m.crane.x - 4, 3, g.m.crane.z); }
    if (k === 'pump') { look.set(0, .4, 1.6); a = -.62 + g.camY; p = g.camP + .16; } if (k === 'piler') { const P = g.m.piler; const l = P.leader; look.set(lerp(P.x, l.x, .62), P.y + 3, lerp(P.z, l.z, .62)); a = P.yaw - .95 + g.camY; p = g.camP * .42; D = P.stage === 'drive' || P.stage === 'load' ? .86 : 1.08; if (P.stage === 'drive') look.y = P.y + lerp(3.4, 2, P.prog); } if (m === 9 && k === 'excavator') { look.set(-10.4, .3, -.6); a = -.98 + g.camY; p = g.camP + .22; D = 1.3; } if (m === 6 && k === 'excavator') { look.x += 1.6; look.y += .5; }
    return { a, p, D };
  }

  // ───────── 提示 ─────────
  hint(_i?: unknown): Hint {
    const g = this.g, m = g.mission, E = g.m.excavator, T = g.m.truck; let tag: Tag = null, A: Vector3 | null = null, B: Vector3 | null = null, pad: Pad = '', k = ''; const S = g.ter;
    if (m === 6) { const full = E.loaded, c = T.bedCenter(); c.y += 1.2; const park = !T.path && !T.auto; if (this.crumb) tag = { p: new Vector3(this.crumb.x, S.groundAt(this.crumb.x, 8.4) + .4, 8.4), t: 'warn' }; else if (full && park) { tag = { p: c, t: 'dump' }; A = B = c; k = 'dump'; } else if (full) tag = { p: new Vector3(7.4, 2.4, .1), t: 'clock' }; else { const q = g.digAt() ?? [0, 8.6]; A = B = new Vector3(q[0], S.groundAt(q[0], q[1]) + .1, q[1]); tag = { p: A, t: '' }; k = 'dig'; } }
    if (m === 7 && g.stage === 0) { const P = g.m.piler; if (P.stage === 'walk') { const q = P.tgt ?? P.next(); if (q) { tag = { p: new Vector3(q.x, S.groundAt(q.x, q.z) + .5, q.z), t: '' }; if (!P.tgt) { A = B = new Vector3(q.x, S.groundAt(q.x, q.z) + .1, q.z); k = 'pileAim'; } } } else if (P.cur) { tag = { p: new Vector3(P.cur.x, P.y + 2.6, P.cur.z), t: P.stage === 'drive' ? '' : 'clock' }; if (P.stage === 'drive') { pad = 'hold'; k = 'hammer'; } } }
    if (m === 7 && g.stage === 1) { const q = g.lowPour(); tag = { p: new Vector3(q[0], .3, q[1]), t: '' }; A = new Vector3(-3, .2, 2.4); B = new Vector3(3, .2, 2.4); k = 'pour'; }
    if (m === 8) return this.hoist.hint();
    if (m === 9) { const full = E.loaded, d = DESIGN_DITCH; if (full) { const z = clamp(E.tip.z, -5, 3); A = B = new Vector3(-10.9, S.groundAt(-10.9, z) + .5, z); tag = { p: A, t: 'dump' }; k = 'dump'; } else if (g.prog < 1) { const q = g.digAt(this.dig9); if (q) { A = B = new Vector3(q[0], S.groundAt(q[0], q[1]) + .3, q[1]); tag = { p: A, t: '' }; k = 'dig'; } } void d; }
    return { tag, A, B, pad, k };
  }
  private dig9 = (): V2 | null => { const p = this.high1(); return p ? [p.x, p.z] : null; };
  /** 水溝裡還最高的地方 */
  private high1() { const s = this.g.ter.soil, d = DESIGN_DITCH; let b = .25, p: Vector3 | null = null; for (let z = d.cz - d.hz + .4; z <= d.cz + d.hz - .3; z += .5) { const h = s.height(d.cx, z), e = h - designY(d, z); if (e > b) { b = e; p = new Vector3(d.cx, h + .4, z); } } return p; }
}
