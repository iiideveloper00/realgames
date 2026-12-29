import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import '@babylonjs/core/Meshes/thinInstanceMesh';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Act, Ic } from '../ui/hud';
import type { Game, Pad, Tag } from './game';
import { unbody } from '../machines/crane';
import { Hoist } from './hoist';
import { bounds, noCtl, type Machine } from '../machines/base';
import { Dredger } from '../machines/dredger';
import { Mixer } from '../machines/mixer';
import { DRUM, Roller } from '../machines/roller';
import { Concrete } from '../machines/pump';
import { Beam } from '../world/beam';
import { LANES, Pave } from '../world/pave';
import { LAMP_Y, PortSet, pierGeo, spanGeo, TOWER } from '../world/portset';
import { bedAt, BERTH, BR, CAPB, DEEP, DESIGN_DREDGE, FIRST, LIGHT, makeStrait, PAVE, PORT, portHeight, QUAY, setStrait, strait, WRECK } from '../world/portland';
import { Sea, swell } from '../world/sea';
import { Ship } from '../world/ship';
import { buoy, fisher, HULL } from '../world/vessel';
import { world } from '../world/terrainMat';
import { clamp, damp, lerp, smooth, view, wrapPi } from '../core/util';
import type { V2 } from '../geo/build';
import { today } from './jobs';

export const SHIPS = 25, STRAIT = 26;
export interface Hint { tag: Tag; A: Vector3 | null; B: Vector3 | null; pad: Pad; /** 手勢沿著這些點走 */ via?: Vector3[]; /** 這是哪個動作（教過就記住） */ k?: string }
type Cone = { k: 'cone' | 'drum'; x: number; z: number };
interface Span { m: Mesh; x: number; L: number; y: number; v: number; a: number; w: number; broke: boolean }
const BUOY_Z = [30, 11, 45];
const SALVAGE: Ic[] = ['hook', 'dredger'], PAVING: Ic[] = ['pump', 'roller'], CROSSING: Ic[] = ['pier', 'truck'];
const LIGHTHOUSE: Ic[] = ['light', 'ship'], TRAFFIC: Ic[] = ['ship'];
const V = (x: number, y: number, z: number) => new Vector3(x, y, z), D = DESIGN_DREDGE;
/** 船該走的路：外海、防波堤口、橋下的航道、泊位 */
const fairway = (): V2[] => { const s = strait().ch, c = (s[0] + s[1]) / 2; return [[1, 73], [c * .6, 48], [c, 30], [c, 12], [c * .5, 2], [BERTH.x + 1, BERTH.z + 3]]; };

/** 第三個工程「港口區」：21 挖泊位、22 蓋碼頭、23 跨海橋、24 燈塔與第一艘船、25 進港引水、26 今天的海峽 */
export class Harbor {
  set!: PortSet; sea!: Sea; ship!: Ship; hoist: Hoist; high = 17.6; /** 引擎聲用哪一台的 */ sk: 'excavator' | 'truck' | 'dozer' | 'crane' = 'crane'; private D_?: Dredger; private R_?: Roller; private M_?: Mixer; private wreck!: Mesh; private bu: Mesh[] = []; private floats!: Mesh; private boats: Mesh[] = []; private beam!: Beam; pave!: Pave; private t = 0;
  private dummy = { x: 0, y: 0, z: 0, yaw: 0, v: 0, load: 0, rpm: .4, hyd: 0, fuelUse: 0, phase: '', cabView: () => ({ eye: V(0, 6, -20), look: V(0, 2, 0) }) };
  constructor(readonly g: Game, readonly paint: PBRMaterial, readonly ghostMat: PBRMaterial) { const h = this.hoist = new Hoist(g, ghostMat); h.wind = i => (i > 2 ? .7 : .35); h.onAll = () => this.toShip(); }
  private get dr() { return this.D_ ??= (() => { const d = new Dredger(this.g.ctx); d.onBite = (x, z) => this.bite(x, z); d.onDump = v => this.dumped(v); d.setVisible(false); return d; })(); }
  private get ro() { return this.R_ ??= hid(new Roller(this.g.ctx)); } private get mx() { return this.M_ ??= hid(new Mixer(this.g.ctx)); }
  /** 現在操作的是哪一台：聲音、鏡頭、油料都看它 */
  get cur(): Machine | Harbor['dummy'] { const m = this.g.mission, s = this.g.stage; if (this.g.state !== 'title') { if (m === 21) return this.dr; if (m === 22) return s ? this.ro : this.mx; } return this.dummy; }
  build() {
    if (this.set) return; const g = this.g, s = g.scene, c = g.ctx.cast; this.set = new PortSet(s, this.paint, c); this.sea = new Sea(s, g.ter, g.scn.wn); this.ship = new Ship(s, this.paint, c); this.ship.onDock = () => this.docked(); this.beam = new Beam(s, LIGHT.x, LAMP_Y, LIGHT.z); this.pave = new Pave(s, s.textures.find(t => t.name.includes('noise'))!);
    this.wreck = fisher(HULL.teal, true).mesh('wreck', s, this.paint); c(this.wreck); this.wreck.receiveShadows = true; this.wreck.setEnabled(false); for (const red of [true, false]) { const m = buoy(red).mesh('buoy' + +red, s, this.paint); m.thinInstanceSetBuffer('matrix', new Float32Array(16 * 6), 16, false); m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.setEnabled(false); this.bu.push(m); }
    { const m = this.floats = floatGeo().mesh('floats', s, this.paint); m.thinInstanceSetBuffer('matrix', new Float32Array(16 * 64), 16, false); m.thinInstanceCount = 0; m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.setEnabled(false); } this.boats = this.set.boats(); this.boats.forEach(m => { c(m); m.setEnabled(false); m.isPickable = false; });
  }
  /** 首頁背後先一台一台做好，進關卡就不用等 */
  *brew() { this.build(); yield; this.set.prepareYard(); yield; void this.dr; yield; void this.mx; yield; void this.ro; }
  enter() { this.build(); Object.assign(bounds, { x0: -24, x1: 16, z0: -31, z1: -12.6, low: -9 }); const g = this.g; g.str.hide(); g.water.site(3); this.sea.mesh.setEnabled(true); const T = g.ter; g.crowd.floor = (x, z) => (Math.abs(z - BR.z) < 3.3 && Math.abs(x) < 35.6 ? BR.y : z > -14.1 && z < -12 && x > QUAY.x0 && x < QUAY.x1 ? QUAY.y + .08 : T.groundAt(x, z)); }
  leave() { form(this,true); if(this.M_) this.M_.concrete=null; this.convoy = this.lighting = false; this.charge = 0; this.g.route.cut(); if (!this.set) return; this.set.show(false); this.sea.mesh.setEnabled(false); this.ship.off(); this.sea.plugin.wake[1] = 0; this.beam.off(); this.pave.hide(); this.wreck.setEnabled(false); for (const m of [...this.bu, ...this.boats, this.floats]) m.setEnabled(false); this.D_?.setVisible(false); for (const m of [this.R_, this.M_]) m?.root.setEnabled(false); this.hoist.clear(); this.clearBridge(); this.g.crowd.floor = null; this.mx_ = null; }
  /** 地形要用哪一道海峽，得在鋪地之前先決定 */
  pre(mi: number) { this.engaged=false; this.convoy = this.lighting = false; this.charge = 0; this.day = today(); setStrait(mi === STRAIT ? makeStrait(this.day) : FIRST); this.lane = fairway(); this.crossing = this.built; } /** 開工那天。跨過午夜還是同一題 */ day = 0;
  get P() { return this.g.save.port; }
  extra() { const m = this.g.mission; return m === 23 || m === 26 ? this.sure : m === 24 ? [this.g.placed] : m === 21 ? [this.scoops] : m === 22 ? this.g.stage ? this.pave.save() : this.g.concrete?.save() ?? [] : [this.g.placed]; }
  /** 已經放好的橋墩：正拖著的那根算原來的位置 */
  private get sure() { const w = this.draw; return this.piers.map((x, i) => (w?.i === i ? w.d : x)); }
  /** 只留合法的墩位（舊存檔可能有拖到一半就開工的） */
  private legal(p: number[]) { const o: number[] = []; for (const x of [...p].sort((a, b) => a - b)) if (this.can(x) && (!o.length || x - o[o.length - 1] >= 2.2)) o.push(x); return o; }
  /** 真的蓋在海上的那座橋。存檔裡的墩位擋到航道就換回標準的四根，不然船永遠過不去 */
  private lane = fairway(); private crossing: number[] = [];
  private get built() { const p = this.P.piers; return p && this.legal(p).length === p.length ? p : [-23.5, -8, 10.5, 23]; }
  /** 暫停、停格：拖到一半的橋墩放回原位，畫到一半的航線收筆 */
  hush() { this.engaged=false; this.charge = 0; const w = this.draw; this.stroke = null; this.dig = null; if (!w) return; this.piers = this.sure; this.draw = null; this.ghosts(); }
  /** 港口的鏡頭從固定的角度開始，不接著上一關俯視或駕駛座的角度 */
  private aim0() { const g = this.g, i = g.inp; g.camMode = 0; g.camY = 0; g.camP = .42; g.userOrbit = 0; i.clear(); i.orbit.x = i.orbit.y = 0; i.zoom = 0; }
  hit() { /* 打樁機用的，港口沒有 */ } pileDone() { /* 同上 */ }
  /** 航道浮標跟著海浪晃 */
  private buoys(init = false) { const c = strait().ch, L = this.bu; for (let k = 0; k < 2; k++) { const m = L[k], b = (m as any)._thinInstanceDataStorage.matrixData as Float32Array, x0 = k ? c[1] - .2 : c[0] + .2; let n = 0; for (const z of BUOY_Z) { const x = z === 45 ? lerp(x0, k ? 7 : -5, .6) : x0, y = swell(x, z, this.t) + .05, a = .1 * Math.sin(this.t * 1.1 + z + k), o = n++ * 16, ca = Math.cos(a), sa = Math.sin(a); if (init) { b.fill(0, o, o + 16); b[o + 10] = b[o + 15] = 1; b[o + 12] = x; b[o + 14] = z; } b[o] = ca; b[o + 1] = sa; b[o + 4] = -sa; b[o + 5] = ca; b[o + 13] = y; } if (init) m.thinInstanceCount = n; m.thinInstanceBufferUpdated('matrix'); } }
  /** 圍著要挖的地方的一圈浮球 */
  private ring(init = false) {
    const b = (this.floats as any)._thinInstanceDataStorage.matrixData as Float32Array;
    if (!init) {
      for (let o = 0; o < this.floats.thinInstanceCount * 16; o += 16) b[o + 13] = swell(b[o + 12], b[o + 14], this.t);
      this.floats.thinInstanceBufferUpdated('matrix');
      return;
    }
    const P: V2[] = []; const x0 = D.cx - D.hx - .5, x1 = D.cx + D.hx + .5, z0 = D.cz - D.hz, z1 = D.cz + D.hz + .5; for (let x = x0; x <= x1; x += .92) P.push([x, z1]); for (let z = z0; z < z1; z += .92) P.push([x0, z], [x1, z]); P.length = Math.min(64, P.length); P.forEach(([x, z], i) => { const o = i * 16, corner = Math.abs(Math.abs(x - D.cx) - D.hx - .5) < .1 && Math.abs(z - z1) < .1, s = corner ? 1.7 : 1; b.fill(0, o, o + 16); b[o] = b[o + 5] = b[o + 10] = s; b[o + 12] = x; b[o + 13] = swell(x, z, this.t); b[o + 14] = z; b[o + 15] = 1; }); this.floats.thinInstanceCount = P.length; this.floats.thinInstanceBufferUpdated('matrix'); }

  setup(mi: number, stage: number, cp: boolean): Cone[] {
    const g = this.g, done = g.save.done, P = this.P, cones: Cone[] = [], n = cp ? g.ck(mi)?.extra ?? [] : []; g.level = -9; g.flood = -9; g.water.pitY = -9; this.t = g.clock; this.sea.chart(mi); this.sea.plugin.chop = mi === 24 ? .6 : .8; this.sea.plugin.murk[3] = 0; this.lift = 0; this.tens = 0; this.slip = 0; this.scoops = 0; this.p0 = -1; this.dyk = 0; this.gone = false; this.wet = 0; this.runT = -1; this.lastPier = this.movedFrom = undefined; this.draw = null; this.night = 0; this.fw = 0; this.shipN = 0; this.arrive = -1; this.endT = 0; this.held = 0; this.mine = this.assisted = false; this.stroke = null; this.aim0();
    form(this,true); this.hoist.clear(); this.clearBridge(); this.wreck.setEnabled(false); this.floats.setEnabled(false); this.pave.hide(); this.beam.off(); this.sea.plugin.wake[1] = 0; this.sea.plugin.ship[1] = -400; this.D_?.setVisible(false); for (const m of [this.R_, this.M_]) m?.root.setEnabled(false);
    this.set.set(mi > 22, mi > 24 || mi === STRAIT && done >= 24, mi === 23 || mi === 26 ? -16.5 : 0); this.set.island(mi===24); this.set.bridge(mi === 24 || mi === 25 ? this.built : null, x => bedAt(strait(), x)); this.set.stack(mi > 22 ? 4 + P.ships * 3 : 0); this.set.grow(mi === SHIPS || mi === 24 ? this.rank(P.ships)[0] : 1, P.bridges, mi === SHIPS ? P.piers ? this.built : [0] : null); for (const m of this.bu) m.setEnabled(true); this.buoys(true); this.ship.off(); g.active = 'port';
    this.boats[0].setEnabled(done >= 21 && mi !== 21); this.boats[1].setEnabled(done >= 23); this.boats[2].setEnabled(false); this.boats[0].position.set(-20, 0, -9.6); this.boats[0].rotation.y = 1.5; this.boats[1].position.set(35.2, 0, 5); this.boats[1].rotation.y = .4;
    if (mi === 21) { const d = this.dr; d.place(-2, 4.6, Math.PI / 2); d.dumpAt = { x: 10.6, z: -3.4 }; d.setFill(0); d.setVisible(true); d.yawB = wrapPi(Math.atan2(WRECK.x + 2, WRECK.z - 4.6) - Math.PI / 2); d.rad = Math.hypot(WRECK.x + 2, WRECK.z - 4.6); this.scoops = stage ? n[0] ?? 0 : 0; d.rig(!stage); d.gy = stage ? 4 : 1.7; if (!stage) { this.wreck.setEnabled(true); this.poseWreck(0); } this.floats.setEnabled(!!stage); this.ring(true); this.sk = 'crane'; g.setDesign(stage ? { ...D } : null); g.soilP.design = null; }
    if (mi === 22) { if (stage) { this.toRoll(true); this.pave.load(n); } else { this.toPour(); g.concrete!.load(n); } for (const x of [-15, 7]) for (let i = 0; i < 3; i++) cones.push({ k: 'cone', x, z: -14 - i * 2.4 }); this.sk = 'truck'; }
    if (mi === 23 || mi === 26) { this.piers = this.legal(mi === STRAIT ? P.daily?.d === this.day ? P.daily.p : [] : n); /* 試車到一半離開的，回來從藍圖再開一次：橋跨沒有存，不能空橋過關。今天的海峽排到一半也留著，隔天換題就不算 */ g.stage = 0; this.ghosts();
      // 尚未放第一根橋墩時也預熱實體材質的非等比縮放。
      if(!this.pl.length) { const post=this.post(); post.material=this.paint; post.scaling.y=8; post.computeWorldMatrix(true); post.setEnabled(false); this.pl.push(post); }
      this.sk = 'truck'; }
    if (mi === 24) { const C = g.m.crane; g.show('crane', true); C.place(50.5, 12.2, 0); C.resetArm(-1.2); g.active = 'crane'; this.hoist.begin(TOWER, Math.min(n[0] ?? 0, 5), (i, m, gh) => this.part(i, m, gh), this.paint, this.high); if (stage) this.toShip(true); this.sk = 'crane'; }
    if (mi === SHIPS) { this.set.prepareYard(); this.away = -1; this.ship.moor(); this.sea.plugin.ship = [BERTH.x, BERTH.z, -1, 0]; this.beam.on(g.state === 'title' ? .5 : .35); }
    this.workers(mi); return cones;
  }
  private part(i: number, m: PBRMaterial, gh: boolean) { const G = new (PartGeo as any)(); TOWER[i].make(G); const q = G.mesh('ring' + i, this.g.scene, m); if (gh) q.receiveShadows = false; return q as Mesh; }
  private workers(mi: number) {
    const w = (p: V2[], o = {}) => this.g.crowd.person(p, true, o); if (mi === 21) { w([[-10.6, -13]], { yaw: .5, guide: true }); w([[5.4, -13.2]], { yaw: -.6 }); w([[-14, -17], [-20, -22]]); } if (mi === 22) { w([[-14.6, -13.4]], { yaw: 1.4, guide: true }); w([[6.6, -13.3]], { yaw: -1.5 }); w([[8, -18], [10, -25]]); } if (mi === 23 || mi === 26) { w([[-34.6, 16]], { yaw: 1.6, guide: true }); w([[35.4, 24.6]], { yaw: -1.6 }); }
    if (mi === 24) { w([[45, 6.4]], { yaw: -.4, guide: true }); w([[38.4, 6.6]], { yaw: .4 }); w([[-8, -13.2]], { yaw: 0 }); w([[4, -13.3]], { yaw: 0 }); } if (mi === SHIPS) { w([[-9, -13.1]], { yaw: 0, guide: true }); w([[4.6, -13.2]], { yaw: .1 }); w([[-11, -16], [8, -16.4]]); w([[12, -21], [2, -23]]); this.cars(); this.folk(); }
  }
  /** 通車之後：車子過橋、釣魚和散步的人 */
  private cars() { for (let i = 0; i < 8; i++) this.g.crowd.cars.push({ x: 0, z: 0, dir: i & 1 ? 1 : -1, v: 7.5, k: i % 4, t: i * 2.3, on: true, lane: BR.z, far: 65, h: x => Math.abs(x) < 35.5 ? BR.y + .02 : portHeight(x, BR.z, 25) + .12 }); }
  private folk() { const p = (a: V2[], o = {}) => this.g.crowd.person(a, false, o); p([[-20.4, -13]], { yaw: .2 }); p([[13.6, -13.1]], { yaw: 0 }); p([[37, 9], [37.6, 15.4]], {}); p([[46, 8], [38, 7.4]], { s: .62 }); }

  // ───────── 21：把沉船吊起來，再挖深 ─────────
  private lift = 0; private tens = 0; private slip = 0; scoops = 0; private p0 = -1; private dyk = 0; gone = false; private wet = 0;
  /** 教練怎麼按：吊沉船要看鋼索，快斷就鬆手 */
  get steady() { if (this.lighting) return this.charge < this.target; return !(this.g.mission === 21 && !this.g.stage) || this.tens < .74; }
  get pull() { return this.tens; } /** 航線正畫著 */ get drawing() { return !!this.stroke?.on; }
  engaged=false;
  startAction() {
    const g=this.g;
    if(this.ship?.state==='sail' && !this.lighting && (g.mission===SHIPS || g.mission===24 && g.stage)) {
      const s=this.ship;
      if(!this.aimed) {
        const leg=this.thread(s.path[s.path.length-1]);
        if(leg.length && s.path.length+leg.length<=384) { s.path.push(...leg); this.assisted=true; this.mine=false; }
      }
    } else if(g.mission===21 && g.stage) {
      const p=this.spot();
      if(p && !this.dr.busy && !this.dr.aim) {this.dr.aim={x:p[0],z:p[1]}; this.byMe=true;}
    } else if((g.mission===23 || g.mission===STRAIT) && !g.stage) {
      if(this.allOk && this.goBuild()) g.teach.did('open');
    } else this.engaged=true;
  }
  private get holding() {
    const g=this.g;
    if(g.bot) return !!g.bot.hold;
    if(this.engaged) return this.steady;
    return g.inp.keys.has('Space');
  }
  private poseWreck(dt: number) { const w = this.wreck, u = this.lift, y = lerp(-2.35, 1.5, u), k = 1 - smooth(.1, .75, u), d = this.dr; w.position.set(d.g.x || WRECK.x, y, d.g.z || WRECK.z); if (u < .02) w.position.set(WRECK.x, y, WRECK.z); w.rotation.set(-.12 * k + .03 * Math.sin(this.t * 1.3) * (1 - k), WRECK.yaw + .3 * u * u, .5 * k + .04 * Math.sin(this.t * .9) * (1 - k)); d.gy = y + 4.35; void dt; d.sling.setEnabled(true); d.sling.position.set(w.position.x, y + 5.0, w.position.z); d.sling.rotation.y = w.rotation.y; }
  private salvage(dt: number) {
    const g = this.g, d = this.dr; if (this.gone) { this.dyk += dt; const u = smooth(0, 1, this.dyk / 2.6); d.yawB = lerp(this.y0, this.y1, u); d.rad = lerp(this.r0, 12.5, u); d.pose(); this.poseWreck(dt); this.drops(dt, 1 - u); if (this.dyk > 2.9) this.turn(() => this.toDredge()); return; }
    const on = this.holding && this.slip <= 0, heavy = 1 - .45 * smooth(.12, .3, this.lift); this.slip -= dt; this.tens = clamp(this.tens + (on ? dt * .62 * heavy : -dt * .8), 0, 1.05); const good = this.tens > .42 && this.tens < .84;
    if (this.tens > .3) { this.lift = Math.min(1, this.lift + dt * (good ? .5 : .2)); if (Math.random() < dt * 12) { const a = Math.random() * 6.28, r = 1 + Math.random() * 3; g.fx.puffs.splash(WRECK.x + Math.cos(a) * r, .08, WRECK.z + Math.sin(a) * r, 0, .7 + this.tens, 0, .5, .5); } } else this.lift = Math.max(0, this.lift - dt * .02);
    if (this.tens > 1) { if (!g.bot) g.teach.wrong('lift'); this.slip = 1.1; this.tens = .1; this.lift = Math.max(0, this.lift - .16); g.acc++; g.shake = .5; g.snd.play('creak', 1); g.snd.play('splash', 1); g.buzz([40, 40, 60]); g.hud.toast('warn', '', true, 1200); for (let i = 0; i < 26; i++) { const a = i * .5; g.fx.puffs.splash(WRECK.x + Math.cos(a) * 2.6, .1, WRECK.z + Math.sin(a) * 2.6, Math.cos(a) * 2, 3 + Math.random() * 3, Math.sin(a) * 2, .8, .9); } }
    d.load = this.tens; d.hyd = on ? .8 : .2; d.rpm = .6 + this.tens * .4; d.fuelUse = .3; const m = this.sea.plugin.murk; m[0] = WRECK.x; m[1] = WRECK.z; m[2] = 6.5; m[3] = damp(m[3], this.lift > .02 ? .75 : 0, 1.5, dt); if (this.lift > .55) this.drops(dt, 1); d.aim = null; d.pose(); this.poseWreck(dt); if (Math.random() < dt * this.tens * 1.6) g.snd.play('creak', .35 * this.tens, .7 + Math.random() * .4);
    g.prog = this.lift * .2; g.hud.objective(SALVAGE, this.lift, '', 0); g.hud.meter({ v: this.tens, line: .84, dry: true, i: 'hook', bad: this.tens > .86, good });
    if (this.lift >= 1) { this.gone = true; this.dyk = 0; this.y0 = d.yawB; this.y1 = d.yawB + wrapPi(Math.atan2(d.dumpAt.x - d.x, d.dumpAt.z - d.z) - d.yaw - d.yawB); this.r0 = d.rad; g.hud.meter(null); if (!g.bot) g.teach.did('lift'); g.snd.play('horn', .8); g.snd.play('win', .5); g.cheer(3); g.buzz([20, 40, 30]); g.hud.toast('star', '', false, 1400); const p = g.screen(V(WRECK.x, 2, WRECK.z)); g.pop(p.x, p.y - 20, 'coin', 3000); }
  }
  private y0 = 0; private y1 = 0; private r0 = 9;
  /** 船身一路滴水 */
  private drops(dt: number, k: number) { const w = this.wreck.position, s = Math.sin(this.wreck.rotation.y), c = Math.cos(this.wreck.rotation.y); this.wet += dt * 60 * k; while (this.wet > 1) { this.wet--; const f = (Math.random() - .5) * 7.4, a = (Math.random() - .5) * 2.4; this.g.fx.puffs.splash(w.x + s * f + c * a, w.y + .1, w.z + c * f - s * a, 0, -1, 0, .28, .6); } }
  private money(n: number, x: number, y: number, z: number, i: Ic = 'coin') { const g = this.g; g.save.money += n; const p = g.screen(V(x, y, z)); g.pop(p.x, p.y - 20, i, n); }
  private toDredge() { const g = this.g; return g.swap(async () => { g.stage = 1; this.gone = false; const d = this.dr; d.rig(false); d.sling.setEnabled(false); this.wreck.setEnabled(false); d.go('hover'); d.gy = 4; d.open = 1; this.floats.setEnabled(true); this.sea.plugin.murk[3] = 0; g.setDesign({ ...D }); g.soilP.design = null; g.tut = ''; g.save.money += 3000; /* 獎金和續玩點一起存，中途離開不會領兩次 */ g.checkpoint(); }); }
  /** 一斗：挖出一個圓盆，最深不超過設計深度太多 */
  private bite(x: number, z: number) {
    const s = this.g.ter.soil, R = 2.05, i0 = Math.max(1, Math.ceil((x - R - s.ox) / s.cell)), i1 = Math.floor((x + R - s.ox) / s.cell), j0 = Math.max(1, Math.ceil((z - R - s.oz) / s.cell)), j1 = Math.floor((z + R - s.oz) / s.cell); let v = 0; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const q = Math.hypot(s.ox + i * s.cell - x, s.oz + j * s.cell - z) / R; if (q >= 1) continue; const k = j * s.S + i; if (s.hard[k]) continue; const y = Math.max(D.y0 - .3, s.h[k] - 2.9 * (1 - q ** 4)); if (y < s.h[k]) { v += (s.h[k] - y) * s.cell ** 2; s.h[k] = y; s.o[k] = y; } } s.touch(i0 - 1, j0 - 1, i1 + 1, j1 + 1);
    const g = this.g, m = this.sea.plugin.murk; m[0] = x; m[1] = z; m[2] = 4.2; m[3] = .9; this.scoops++; g.shake = Math.max(g.shake, .22); g.buzz([18, 24, 12]); g.snd.play('heavy', .9, .8); g.hud.bump(); g.snd.play('prog', 1, 1 + .6 * g.prog); this.val = v; return Math.min(6, v);
  }
  private val = 0; private chain = 0; private chT = 0;
  private dumped(v: number) { const g = this.g; void v; this.chain = this.chT > 0 ? this.chain + 1 : 1; this.chT = 13; const full = this.val > 9, n = full ? Math.min(this.chain, 8) * 100 : 50; this.money(n, this.dr.g.x, 3, this.dr.g.z, full ? 'star' : 'coin'); g.snd.play('combo', .7, full ? 2 ** (Math.min(this.chain, 8) / 8) : .8); if (this.scoops % 4 === 0) g.cheer(2, .7); }
  /** 哪裡最該挖 */
  spot(): V2 | null { const s = this.g.ter.soil; let b = .5, o: V2 | null = null; for (let x = D.cx - D.hx + 1.4; x <= D.cx + D.hx - 1.3; x += 1.2) for (let z = D.cz - D.hz + 1.4; z <= D.cz + D.hz - 1.3; z += 1.2) { let v = 0; for (const [a, c] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) v += Math.max(0, s.height(x + a, z + c) - D.y0 - .3); v = v / 5 - Math.hypot(x - this.dr.g.x, z - this.dr.g.z) * .01; if (v > b) { b = v; o = [x, z]; } } return o; }
  private useful(x: number, z: number) { return this.g.ter.soil.height(x, z) - D.y0 > .75; }
  /** 這一斗是玩家自己指的（不是教練） */ byMe = false;
  private dredge(dt: number, tick: boolean) {
    const g = this.g, d = this.dr, p = g.inp.point; this.chT -= dt; if (p && (!this.dig || p.t !== this.dig.t || Math.hypot(p.x - this.dig.x, p.y - this.dig.y) > 14)) { const q = this.onSea(p.x, p.y); const first = this.dig?.t !== p.t; this.dig = { t: p.t, x: p.x, y: p.y }; const inn = !!q && Math.abs(q.x - D.cx) < D.hx + 1 && Math.abs(q.z - D.cz) < D.hz + 1.2; if (first && !inn && !d.busy && !d.aim) { g.teach.wrong('scoop'); g.hud.ripple(p.x, p.y, true); } if (q && (inn || !g.teach.need('scoop'))) { let x = clamp(q.x, D.cx - D.hx + 1, D.cx + D.hx - 1), z = clamp(q.z, D.cz - D.hz + 1.2, D.cz + D.hz - 1); if (!this.useful(x, z)) { const b = this.spot(); if (b) [x, z] = b; } d.aim = { x, z }; this.byMe = true; } } else if (p && !d.busy && !d.aim && !g.teach.need('scoop')) { const b = this.spot(); if (b) d.aim = { x: b[0], z: b[1] }; } if (!p) this.dig = null; if (g.bot?.hold && !d.busy && !d.aim) { const b = this.spot(); if (b) d.aim = { x: b[0], z: b[1] }; this.byMe = false; }
    d.update(dt * 2.5); this.sea.plugin.murk[3] = damp(this.sea.plugin.murk[3], 0, .5, dt); if (tick) { const r = g.measure(D, 'cut', undefined, 2.5); if (this.p0 < 0) this.p0 = g.measure(D, 'cut', g.base, 2.5).p; g.prog = clamp((r.p - this.p0) / (.9 - this.p0)); g.quality = clamp(1.25 - Math.max(0, this.scoops - 11) * .045); d.setFill(clamp(this.scoops / 13)); if (g.prog >= 1 && !d.busy) g.complete(); } g.hud.meter(null); g.hud.objective(SALVAGE, g.bar(g.prog), '', 1);
  }
  private dig: { t: number; x: number; y: number } | null = null;
  onSea(px: number, py: number, y = 0) { const r = this.g.ray(px, py), t = (y - r.origin.y) / r.direction.y; // 引水鏡頭會隨航線拉遠，射線長度不能固定。限制可畫的海域，避免沿地平線無限外推。
    if (this.g.mission === SHIPS || this.g.mission === 24 && this.g.stage) {
      if (!(t > 0 && t < this.g.cam.maxZ)) return null;
      const x = r.origin.x + r.direction.x * t, z = r.origin.z + r.direction.z * t;
      // 允許投影再還原的微小誤差，實際航點仍在界內。
      return Math.abs(x) <= 240.1 && Math.abs(z) <= 240.1 ? V(clamp(x, -240, 240), y, clamp(z, -240, 240)) : null;
    }
    return t > 0 && t < 260 ? V(r.origin.x + r.direction.x * t, y, r.origin.z + r.direction.z * t) : null; }

  // ───────── 22：岸壁灌漿、壓路 ─────────
  private mx_: { x: number } | null = null;
  private toPour() { const g = this.g, m = this.mx, c = CAPB; g.stage = 0; m.root.setEnabled(true); m.place(c.cx - c.hx + 2.6, -15.62, Math.PI / 2); m.side = 0; m.to = null; g.concrete?.dispose(); g.concrete = new Concrete(g.ter, c.cx - c.hx, c.cz - c.hz, c.hx * 2, c.hz * 2, c.top, c.top - c.bed) /* 格子剛好等於模板裡面，漿不會流到岸壁外 */; m.concrete = g.concrete; m.rate = 2.4; form(this); }
  private pouring(dt: number, tick: boolean) {
    const g = this.g, m = this.mx, c = CAPB, p = g.inp.point, i = g.inp, ax = clamp(i.axis('KeyA', 'KeyD') + (i.left?.dx ?? 0) + (g.bot?.ctl?.steer ?? 0), -1, 1), auto = g.bot?.hold || this.engaged; let pour = i.keys.has('Space'); m.to = null; if (p) { const q = this.onSea(p.x, p.y, c.top); if (q) { m.to = clamp(q.x, c.cx - c.hx + .4, c.cx + c.hx - .4); pour = Math.abs(m.to - m.mouth.x) < 1.6 || Math.abs(m.v) > .3; } } else if (auto) { const x = this.low(); m.to = x; pour = Math.abs(x - m.mouth.x) < 1; } m.update(dt, -ax * Math.sign(Math.cos(g.camYaw())) * -1, pour, c.cx - c.hx + 2.2, c.cx + c.hx + 4);
    if (tick && g.concrete) { const v = g.concrete.progress(c.cx, c.cz, c.hx, c.hz); g.prog = clamp(v / .9); const waste = g.concrete.poured / (c.hx * c.hz * 4 * (c.top - c.bed)); g.quality = clamp(2 - waste * .85); if (g.prog >= 1) this.next(); } g.hud.objective(PAVING, g.prog, '', 0);
  }
  /** 哪一段最低 */
  private low() { const c = CAPB, k = this.g.concrete!; let b = 9, o = c.cx; for (let x = c.cx - c.hx + .6; x <= c.cx + c.hx - .5; x += .6) { const y = Math.min(k.top(x, c.cz - .4), k.top(x, c.cz + .4)) + Math.abs(x - this.mx.mouth.x) * .012; if (y < b) { b = y; o = x; } } return o; }
  private next() { const g = this.g; if (this.gone) return; this.gone = true; g.snd.play('step'); g.hud.toast('star', '', false, 1300); g.cheer(3); g.buzz([20, 40, 30]); g.stepOn(1.1, async () => { g.stage = 1; this.gone = false; this.toRoll(); g.checkpoint(); }); }
  private toRoll(_ = false) { const g = this.g; this.engaged=false; if (this.M_) this.M_.root.setEnabled(false); g.concrete?.dispose(); g.concrete = null; form(this, true); this.set.play(2, .22); const r = this.ro; r.root.setEnabled(true); r.place(PAVE.cx - PAVE.hx - 1.5, this.pave.lane(0), Math.PI / 2); r.steerA = 0; this.ln.n = 0; this.ln.d = 1; this.pave.begin(); g.p0 = -1; this.sk = 'dozer'; }
  private o1 = { x: 0, z: 0, yaw: 0 };
  private rolling(dt: number, tick: boolean) {
    const g = this.g, r = this.ro, i = g.inp, c = noCtl(), ax = i.axis('KeyA', 'KeyD') + (i.left?.dx ?? 0), ay = i.axis('KeyS', 'KeyW') - (i.left?.dy ?? 0); let tx = 0, tz = 0, k = 0;
    const mark = g.marker, pos = mark && i.left ? g.screen(this.oRoll.set(r.x, r.y, r.z)) : null;
    const along = Math.hypot(ax, ay) > .07 && !g.save.precise && mark && pos && Math.abs(wrapPi(Math.atan2(ax,ay)-Math.atan2(mark.x-pos.x,pos.y-mark.y))) < .55;
    if (Math.hypot(ax, ay) > .07 && !g.assisting && !along) { const a = g.camYaw() + Math.atan2(ax, ay); tx = Math.sin(a); tz = Math.cos(a); k = Math.min(1, Math.hypot(ax, ay)); } else { const p = i.point, q = g.bot?.hold || g.toMarker || along ? this.rough() : p ? this.onSea(p.x, p.y, PAVE.y) : null; if (q) { const dx = (Array.isArray(q) ? q[0] : q.x) - r.x, dz = (Array.isArray(q) ? q[1] : q.z) - r.z, l = Math.hypot(dx, dz); if (l > 1) { tx = dx / l; tz = dz / l; k = clamp(l / 2, .3, 1); } } }
    if (k) { let q = wrapPi(Math.atan2(tx, tz) - r.yaw), s = 1; if (Math.abs(q) > 1.75) { q = wrapPi(q + Math.PI); s = -1; } c.drive = s * k * clamp(1.25 - Math.abs(q) * .5, .4, 1); c.steer = clamp(q * 2.1, -1, 1) * s; } r.update(dt, c); r.x = clamp(r.x, PAVE.cx - PAVE.hx - 1.6, PAVE.cx + PAVE.hx + 1.6); r.z = clamp(r.z, PAVE.cz - PAVE.hz - 3.4, PAVE.cz + PAVE.hz + .6);
    if (Math.abs(r.v) > .15) for (const e of [1, -1] as const) { const o = r.drumAt(e, this.o1), n = this.pave.roll(o.x, o.z, o.yaw, DRUM.w / 2, .34); if (n && Math.random() < dt * 9) g.fx.puffs.add(o.x + (Math.random() - .5) * 1.8, PAVE.y + .2, o.z + (Math.random() - .5) * .6, 0, .9, 0, .5, 1.5, .2, 1.3, [.72, .74, .76], .15); } this.pave.update();
    if (tick) { const v = this.pave.done; g.prog = clamp(v / .9); if (g.prog >= 1) { this.pave.finish(); g.complete(); } } g.hud.objective(PAVING, g.prog, '', 1);
  }
  /** 示範：一條一條來回壓，壓路機前後都能走，不用掉頭 */
  private oRoll = new Vector3();
  private ln = { n: 0, d: 1 }; private rough(): V2 | null {
    const r = this.ro, o = this.ln; while (o.n < LANES) { if (this.pave.left(o.n) > .06 && (PAVE.cx + o.d * (PAVE.hx - .8) - r.x) * o.d > .4) return [r.x + o.d * 4, this.pave.lane(o.n)]; if (this.pave.left(o.n) > .06 && Math.abs(r.z - this.pave.lane(o.n)) > .7) { o.d *= -1; return [r.x + o.d * 4, this.pave.lane(o.n)]; } o.n++; o.d *= -1; } let most=-1;
    for(let n=0;n<LANES;n++){const left=this.pave.left(n);if(left>most){most=left;o.n=n;}}
    o.d=r.x>PAVE.cx?-1:1;
    return [r.x+o.d*4,this.pave.lane(o.n)];
  }

  // ───────── 23：選墩位、造橋、試車 ─────────
  piers: number[] = []; private gh: Mesh[] = []; private pl: Mesh[] = []; private spans: Span[] = []; private pm: Mesh[] = []; private draw: { target: number; i: number; t: number; x: number; ok: boolean; d: number } | null = null; private runT = -1; private tx = 0; private tv = 0; private fall = 0; private truckY = 0; private fallV = 0; private wasOk = false; /** 橋全部落定的時間 */ private t1 = 0; /** 船靠岸到完工還要看多久 */ private endT = 0;
  /** 這個位置能不能立墩：不能擋航道、不能太深 */
  can(x: number) { const s = strait(); return x > BR.x0 + 2.4 && x < BR.x1 - 2.4 && !(x > s.ch[0] && x < s.ch[1]) && bedAt(s, x) <= DEEP; }
  private intervals?: V2[];
  private gaps() {
    const G = this.intervals ??= [], P = this.piers;
    for (let i = 0; i <= P.length; i++) {
      const gap = G[i] ??= [0, 0];
      gap[0] = i ? P[i - 1] : BR.x0;
      gap[1] = i < P.length ? P[i] : BR.x1;
    }
    G.length = P.length + 1;
    return G;
  }
  private badPier() { return this.piers.find((x, i, p) => !this.can(x) || i > 0 && x - p[i - 1] < 2.2); }
  get allOk() { if (this.badPier() !== undefined) return false; const lim = strait().lim + .01; for (const gap of this.gaps()) if (!(gap[1] - gap[0] <= lim)) return false; return true; }
  private line_: Mesh[] = [];
  /** 每一跨的藍圖：綠＝撐得住、紅＝太長 */
  private ghosts() {
    this.clearBridge(true); const G = this.gaps(), g = this.g; G.forEach(([a, b], i) => { const m = this.line_[i] ??= this.bar(); const L = b - a, bad = L > strait().lim + .01; m.setEnabled(true); m.position.set((a + b) / 2, BR.y - .1, BR.z); m.scaling.set(L - .5, 1, 1); m.material = bad ? this.mats[2] : this.mats[0]; m.computeWorldMatrix(true); }); for (let i = G.length; i < this.line_.length; i++) this.line_[i].setEnabled(false);
    const D_ = this.draw, L = D_ && D_.i < 0 ? [...this.piers, D_.x] : this.piers; L.forEach((x, i) => { const m = this.pl[i] ??= this.post(); const bad = !this.can(x); m.setEnabled(true); const h = BR.y - .6 + bedAt(strait(), x); m.position.set(x, BR.y - .6 - h / 2, BR.z); m.scaling.set(1, h, 1); m.material = bad ? this.mats[1] : this.draw && (this.draw.i===i || i===this.piers.length) ? this.mats[3] : this.paint;
      m.computeWorldMatrix(true); }); for (let i = L.length; i < this.pl.length; i++) this.pl[i].setEnabled(false); const ok = this.allOk && !this.draw; if (ok && !this.wasOk && g.state === 'play' && this.runT < 0) { g.snd.play('step'); g.buzz(20); } this.wasOk = ok;
  }
  private mats: PBRMaterial[] = [];
  private bar() { if (!this.mats.length) for (const [r, q, b, a] of [[.03, .88, .46, .93], [1, .08, .02, .85], [1, .63, .08, .83], [.12, .6, 1, .86]]) { const m = this.ghostMat.clone('gh' + this.mats.length) as PBRMaterial; m.emissiveColor.set(r, q, b); m.alpha = a; this.mats.push(m); } const m = blueprint(this.g.scene, false); m.material = this.mats[0]; return m; }
  private post() { if (!this.mats.length) this.bar().dispose(); const m = blueprint(this.g.scene, true); m.material = this.mats[3]; return m; }
  private clearBridge(keep = false) { for (const s of this.spans) s.m.dispose(); for (const m of this.pm) m.dispose(); this.spans = []; this.pm = []; if (!keep) { for (const m of [...this.line_, ...this.pl]) m.setEnabled(false); } }
  private lastPier?: number;
  private movedFrom?: number;
  undoPier() {
    const g = this.g;
    if ((g.mission !== 23 && g.mission !== STRAIT) || g.stage || this.draw || !this.piers.length) return;
    // 舊檔只有排序後的座標，不能猜測放置順序。只允許撤銷剛剛那一根。
    if (this.lastPier === undefined) return;
    const i = this.piers.indexOf(this.lastPier);
    if (i < 0) return;
    this.piers.splice(i, 1);
    if (this.movedFrom !== undefined) { this.piers.push(this.movedFrom); this.piers.sort((a,b)=>a-b); }
    this.lastPier = this.movedFrom = undefined;
    this.ghosts(); this.savePiers();
  }
  private savePiers() {
    if (this.g.mission === STRAIT) this.P.daily = { d: this.day, p: this.piers.slice() };
    this.g.checkpoint();
  }
  private planning(dt: number) {
    const g = this.g, p = g.inp.point; if (p && this.draw && p.t !== this.draw.t) this.hush();
    if (p) { const q = this.onBridge(p.x, p.y); if (q !== null) { if (!this.draw || this.draw.t !== p.t) { let i = -1, b = 2.6; this.piers.forEach((x, k) => { const d = Math.abs(x - q); if (d < b) { b = d; i = k; } }); if (i < 0 && this.piers.length >= 7) { if (this.noT !== p.t) { this.noT = p.t; g.teach.wrong('movePier'); g.hud.ripple(p.x, p.y, true); } return; } this.draw = { target: this.next1()?.to ?? q, i, t: p.t, x: q, ok: false, d: i < 0 ? 0 : this.piers[i] }; g.snd.play('clank', .5, 1.4); } const w = this.draw, x = this.ease(this.snapX(q), w.i), was = w.x; w.x = x; if (w.i >= 0) this.piers[w.i] = x; if (was !== x || !w.ok) { w.ok = true; this.ghosts(); if (was !== x) g.snd.play('ui', .25, 1 + (x + 32) / 80); } } }
    else if (this.draw) { const w = this.draw; this.draw = null; if (w.i >= 0 && w.x === w.d) { this.ghosts(); return; } if (w.i >= 0) this.piers.splice(w.i, 1); const near = this.piers.some(x => Math.abs(x - w.x) < 2.2); if (this.can(w.x) && !near) { this.lastPier = w.x; this.movedFrom = w.i < 0 ? undefined : w.d; if (w.i < 0) g.teach.did('pier'); else if (Math.abs(w.x - w.d) > 1.5) g.teach.did('movePier'); this.piers.push(w.x); this.piers.sort((a, b) => a - b); g.snd.play('thud', .8); g.buzz(18); for (let i = 0; i < 9; i++) g.fx.puffs.splash(w.x + (Math.random() - .5) * 2, .1, BR.z - 2 + Math.random() * 4, (Math.random() - .5) * 2, 3, (Math.random() - .5) * 2, .6, .7); } else if (w.ok) { if (w.i >= 0) this.piers.splice(w.i, 0, w.d); g.teach.wrong(w.i < 0 ? 'pier' : 'movePier'); g.snd.play('splash', 1); for (let i = 0; i < 14; i++) g.fx.puffs.splash(w.x + (Math.random() - .5) * 2, .1, BR.z + (Math.random() - .5) * 5, 0, 1 + Math.random() * 2, 0, .8, 1); } this.ghosts(); this.savePiers(); }
    if (g.bot?.hold && !p) { this.botT -= dt; if (this.botT <= 0) { this.botT = 1; if (this.allOk) { if (g.auto || !g.teach.gate('open')) this.goBuild(); } else { const q = this.next1(); if (q) { if (q.from !== null) this.piers.splice(this.piers.indexOf(q.from), 1); this.piers.push(q.to); this.piers.sort((a, b) => a - b); this.ghosts(); g.snd.play('thud', .8); } } } }
    const limit = strait().lim + .01;
    let covered = 0;
    for (const gap of this.gaps()) { const length = gap[1] - gap[0]; if (length <= limit) covered += length; }
    const need = covered / (BR.x1 - BR.x0); g.prog = need * .8; g.hud.meter(null); g.hud.objective(CROSSING, need, '', 0);
  }
  private botT = 0; private noT = -1;
  /** 下一步怎麼擺：加一根，或把用不到的那根搬過去（最多七根） */
  private next1(): { from: number | null; to: number } | null {
    const bad = this.badPier();
    if (bad !== undefined) {
      const free = (x: number) => this.can(x) && this.piers.every(p => p === bad || Math.abs(x - p) >= 2.2);
      for (let d = .5; d < 64; d += .5) for (const x of [bad - d, bad + d]) if (free(x)) return { from: bad, to: x };
    }
    const L = strait().lim, P = this.piers, G = this.gaps().find(([a, b]) => b - a > L + .01); if (!G) return null; let x = G[0] + L; while (x > G[0] + 2.4 && (!this.can(x) || G[1] - x < 2.4)) x -= .5; const ok = x > G[0] + 2.4; if (ok && P.length < 7) return { from: null, to: x };
    const A = this.answer(); if (ok) { /* 先找多出來的：拿掉它旁邊也不會變紅，直接搬到紅色那一段 */ const S = [BR.x0, ...P, BR.x1], q = P.filter((p, i) => S[i + 2] - S[i] < L && !A.some(a => Math.abs(p - a) < .6)).sort((p, r) => Math.abs(p - x) - Math.abs(r - x))[0]; if (q !== undefined) return { from: q, to: x }; }
    const to = A.find(a => !P.some(p => Math.abs(p - a) < .6)); if (to === undefined) return null; const from = P.filter(p => !A.some(a => Math.abs(p - a) < .6)).sort((p, q) => Math.abs(p - to) - Math.abs(q - to))[0]; return { from: from ?? null, to };
  }
  /** 一組一定會成功的墩位（教練示範用） */
  answer() { const s = strait(), P: number[] = []; let x = BR.x0; while (BR.x1 - x > s.lim) { let b = x + s.lim; while (b > x + 2 && !this.can(b)) b -= .5; if (b <= x + 2) break; b = Math.floor(b * 2) / 2; P.push(b); x = b; } return P; }
  /** 手指 → 橋線上的 x。上下偏多少都算，手指不會剛好按在線上 */
  private onBridge(px: number, py: number) { const r = this.g.ray(px, py), t = (BR.z - r.origin.z) / r.direction.z; if (t < 0 || t > 300) return null; const y = r.origin.y + r.direction.y * t; if (y < -13 || y > 16) return null; return clamp(r.origin.x + r.direction.x * t, BR.x0 + 2.5, BR.x1 - 2.5); }
  /** 靠近淺灘邊就吸過去，靠近不能立的地方不吸 */
  private snapX(x: number) { x = Math.round(x * 2) / 2; if (this.can(x)) return x; for (const d of [.5, -.5, 1, -1, 1.5, -1.5]) if (this.can(x + d)) return x + d; return x; }
  /** 只差一點點就撐得住：吸到剛好的地方。手指在小螢幕上放不了那麼準 */
  private ease(x: number, skip: number) { const L = strait().lim, O = [BR.x0, BR.x1, ...this.piers.filter((_, i) => i !== skip)], a = Math.max(...O.filter(v => v < x)), b = Math.min(...O.filter(v => v > x)); if (x - a > L && x - a <= L + 1.3 && this.can(a + L)) return a + L; if (b - x > L && b - x <= L + 1.3 && this.can(b - L)) return b - L; return x; }
  /** 橋墩還拖在手上、或有一根立在不能立的地方：先不開工。跨距太長可以，那是試橋會斷的玩法 */
  goBuild() {
    const g = this.g; if (this.runT >= 0 || g.stage || this.draw || this.legal(this.piers).length !== this.piers.length) return false; g.stage = 1; this.runT = 0; this.draw = null; this.tv = 0; this.tx = BR.x0 - 9; this.fall = 0; g.hud.toast('hammer', '', false, 900); g.snd.play('horn', .8); for (const m of [...this.line_, ...this.pl]) m.setEnabled(false); this.clearBridge(true);
    for (const x of this.piers) { const m = pierGeo(x, -bedAt(strait(), x)).mesh('pier', g.scene, this.paint); g.ctx.cast(m); m.receiveShadows = true; m.position.y = -BR.y - 6; this.pm.push(m); } for (const [a, b] of this.gaps()) { const m = spanGeo(b - a).mesh('span', g.scene, this.paint); g.ctx.cast(m); m.receiveShadows = true; m.position.set((a + b) / 2, BR.y + 12, BR.z); m.setEnabled(false); this.spans.push({ m, x: (a + b) / 2, L: b - a, y: 0, v: 0, a: 0, w: 0, broke: false }); }
    const T = g.m.truck; g.show('truck', true); T.path = null; T.auto = true; T.setFill(T.cap); this.poseTruck(0); return true;
  }
  private poseTruck(dt: number) { const T = this.g.m.truck; T.x = this.tx; T.z = BR.z - .9; T.yaw = Math.PI / 2; T.v = this.tv; const f = this.fall > 0; T.root.position.set(this.tx, (Math.abs(this.tx) < 32.2 ? this.truckY : Math.abs(this.tx) < 35.6 ? BR.y : portHeight(this.tx, BR.z, 25) + .1), T.z); if (f) T.root.position.y = this.truckY; T.root.rotationQuaternion!.set(0, Math.SQRT1_2, 0, Math.SQRT1_2); if (f) T.root.rotate(Vector3.RightReadOnly, .55 * smooth(0, 1, this.fall)); T.turnBy(this.tv * dt); }
  /** 造橋 → 卡車開過去；哪一跨太長，開到那裡就斷 */
  get remaining() { return Math.max(0,BR.x1+6-this.tx); }
  private get canDrive() { return this.runT > this.t1 && this.fall <= 0; }
  private testing(dt: number) {
    const g = this.g; this.runT += dt * (this.canDrive ? 1 : 3.5); const t = this.runT, n = this.spans.length, T0 = .4 + this.pm.length * .45, lim = strait().lim; this.t1 = T0 + .5 + n * .42 + .8;
    this.pm.forEach((m, i) => { const u = clamp((t - .2 - i * .45) / 1.1), y = (1 - (1 - u) ** 3 - 1) * (BR.y + 6); if (m.position.y !== y) { m.position.y = y; if (u > 0 && u < 1 && Math.random() < dt * 40) g.fx.puffs.splash(this.piers[i] + (Math.random() - .5) * 3, .1, BR.z + (Math.random() - .5) * 6, 0, 2.5, 0, .7, .7); if (u >= 1) { g.snd.play('thud', 1); g.shake = .2; } } });
    this.spans.forEach((s, i) => { const u = clamp((t - T0 - i * .42) / .8); if (u > 0 && !s.m.isEnabled()) s.m.setEnabled(true); if (u < 1) { s.m.position.y = BR.y + (1 - u) ** 2 * 12; s.a = u; } else if (s.a < 1) { s.a = 1; s.m.position.y = BR.y; g.snd.play('clank', 1); g.snd.play('bolt', .8); g.shake = .18; g.buzz(16); } });
    if (this.canDrive) { const go = this.holding || g.inp.keys.has('KeyW'); if (this.holding && !g.bot && this.tv > 2) g.teach.did('go'); /* 不會自己開走：第一下要玩家踩 */ const boost = this.holding ? 8.5 : 5.2; this.tv = damp(this.tv, go || this.tv > 1 ? boost : 0, 1.6, dt); this.tx += this.tv * dt * 4; }
    let sag = 0; for (const s of this.spans) { if (s.a < 1) continue; const u = (this.tx - s.x) / (s.L / 2), on = Math.abs(u) < 1 ? 1 - u * u : 0, k = Math.max(0, s.L - 8) / Math.max(1, lim - 8), want = -.24 * k * k * on * (s.L > lim ? 3 : 1); if (s.broke) { s.v -= 14 * dt; s.y += s.v * dt; s.w += dt * .7; s.m.position.y = BR.y + s.y; s.m.rotation.z = Math.min(.5, s.w) * -1; if (s.y < -BR.y - 3) s.m.setEnabled(false); continue; } s.v += ((want - s.y) * 60 - s.v * 7) * dt; s.y += s.v * dt; s.m.position.y = BR.y + s.y * .5; s.m.scaling.y = 1; if (on > 0) { sag = s.y; if (k > .85 && Math.random() < dt * 2.5) g.snd.play('creak', .5 * k); if (s.L > lim + .01 && u > -.15) { s.broke = true; s.v = 0; this.fall = .001; this.fallV = 0; g.snd.play('crash', 1); g.shake = .8; g.buzz([60, 40, 90]); g.acc++; } } }
    if (this.fall > 0) { this.fall += dt; this.fallV -= 13 * dt; const y0 = this.truckY; this.truckY += this.fallV * dt; if (y0 > 0 && this.truckY <= 0) { g.snd.play('splash', 1, .7); for (let i = 0; i < 60; i++) { const a = i * .7; g.fx.puffs.splash(this.tx + Math.cos(a) * 2.6, .2, BR.z + Math.sin(a) * 2, Math.cos(a) * 3, 5 + Math.random() * 6, Math.sin(a) * 3, 1.3, 1.3); } } if (this.truckY < -1.1) { this.truckY = -1.1 + .1 * Math.sin(g.clock * 2); this.fallV *= .5; } if (this.fall > 2.4) this.turn(() => this.again()); } else this.truckY = BR.y + sag * .5;
    this.poseTruck(dt); g.prog = .8 + .2 * clamp((this.tx - BR.x0) / 64); g.hud.objective(CROSSING, clamp((this.tx - BR.x0) / 64), '', 1); if (this.tx > BR.x1 + 6 && !g.won) { const b = strait().best; g.quality = this.piers.length <= b ? 1 : .6; g.snd.play('horn', 1); if (g.mission === 23) { this.P.piers = this.piers.slice(); } g.complete(); }
  }
  /** 換階段要等黑幕：剛好切到背景會換不成，所以條件一直成立就一直試，換成了條件自然消失 */
  private turning = false; private turn(f: () => Promise<unknown>) { if (this.turning) return; this.turning = true; void f().finally(() => { this.turning = false; }); }
  /** 橋斷了：倒帶回藍圖，原本的墩還在，哪一跨紅的看得出來 */
  private again() { const g = this.g; return g.swap(async () => { g.stage = 0; this.runT = -1; this.fall = 0; this.tv = 0; g.show('truck', false); this.clearBridge(); this.ghosts(); g.hud.toast('retry', '', true, 900); }); }

  // ───────── 24、25：畫一條線，帶船進港 ─────────
  private night = 0; private fw = 0; shipN = 0; private arrive = -1; private stroke: { t: number; on: boolean } | null = null; private lineT = 0;
  private toShip(now = false) { const g = this.g; if (g.stage && !now || this.gone) return; const f = async () => { g.stage = 1; for (const q of g.girders) { unbody(q); q.mesh.dispose(); } g.girders = []; this.hoist.clear(); g.show('crane', false); g.active = 'port'; this.aim0(); g.camD = 20; this.set.set(true, true); this.ship.skin(0); this.ship.spawn(3, 74, Math.PI); this.gone = false; this.sk = 'crane'; await g.sky.set('gold', g.fx.puffs); this.beam.on(1); this.night = 1; if (!now) g.checkpoint(); }; if (now) { void f(); return; } this.gone = true; g.snd.play('win', .8); g.cheer(5); g.stepOn(1.7, f); }
  /** 船能不能過：水夠深、不撞橋墩和防波堤 */
  private wet_(x: number, z: number) { if (Math.abs(x) > 240 || Math.abs(z) > 240 || portHeight(x, z, 25) > -2.6) return false; if (Math.abs(z - BR.z) < 4) for (const p of this.crossing) if (Math.abs(x - p) < 3.9) return false; return !((x < -9 || x > 10.4) && z > 57 && z < 70 && x > -36 && x < 47); }
  /** 這條航線是玩家自己畫的 */ private mine = false; private assisted = false;
  addedPoint = false;
  private sail(dt: number) {
    this.addedPoint = false;
    const g = this.g, s = this.ship, p = g.bot ? null : g.inp.point; if (s.state === 'sail' && p) { const q = this.onSea(p.x, p.y); if (q) { if (!this.stroke || this.stroke.t !== p.t) { this.stroke = { t: p.t, on: true }; const L = s.path[s.path.length - 1], a = Math.hypot(q.x - s.x, q.z - s.z), b = L ? Math.hypot(q.x - L[0], q.z - L[1]) : 1e9; if ((this.convoy || this.aimed || g.teach.need('sail')) && a > 14 && b > 7 && Math.hypot(q.x - s.x - Math.sin(s.yaw) * s.half, q.z - s.z - Math.cos(s.yaw) * s.half) > 6) { this.stroke.on = false; if (!this.aimed) g.teach.wrong('sail'); } /* 線已經畫到碼頭了：隨手亂點不會把它擦掉，要改就從船頭或線尾重畫 */ else if (b > 7 || a < b) {
      s.path = []; s.inbound=false; this.mine = false;
    } } if (this.stroke.on) { const L = s.path[s.path.length - 1] ?? this.anchor(), d = Math.hypot(q.x - L[0], q.z - L[1]); if (d > 1.4 || d > 0 && Math.hypot(q.x - BERTH.x, q.z - BERTH.z) < NEAR) { const n = Math.min(60, Math.ceil(d / 1.4)); for (let i = 1; i <= n; i++) { const x = lerp(L[0], q.x, i / n), z = lerp(L[1], q.z, i / n); if (!this.wet_(x, z)) { if (s.path.length > 2) { this.stroke.on = false; g.teach.wrong('sail'); g.snd.play('ui', .5, .6); g.buzz(30); } break; } if(s.path.length>=256){ this.stroke.on=false; break; } s.path.push([x, z]); this.addedPoint = true; this.mine = true; if (Math.hypot(x - BERTH.x, z - BERTH.z) < NEAR) { this.stroke.on = false; g.snd.play('step'); g.buzz(20); break; } } } } } } else if (!p) this.stroke = null;
    if (g.bot?.hold && s.state === 'sail' && !this.aimed) {
      let extra = this.thread(s.path[s.path.length - 1]);
      if (!extra.length && s.path.length) {
        extra = this.thread();
        if (extra.length) s.path = [];
      }
      if (extra.length && s.path.length+extra.length<=384) { this.assisted = true; this.mine = false; s.path.push(...extra); }
    }
    this.updateShip(dt);
    this.lineT -= dt; if (s.path.length > 1 && s.state === 'sail') { if (this.lineT <= 0) { this.lineT = .08; g.route.y = .25; g.route.line([s.bow(7), ...this.thin(s.path)], 2.6); } } else g.route.off(); if (s.v > 1 && Math.random() < dt * .12) g.snd.play('horn', .3, .5);
  }
  private updateShip(dt: number) {
    const s = this.ship, w = this.sea.plugin;
    // 航線確定後快轉航行，仍用小步長檢查每個航點與靠岸事件。
    const arrived=this.aimed;
    const speed=s.state==='dock'?3:s.state==='sail' && arrived?7:1;
    for(let i=0;i<speed;i++) {
      s.update(dt,this.g.clock,arrived);
      if(s.state==='moored') break;
    }
    w.ship[0] = s.x; w.ship[1] = s.z; w.ship[2] = Math.sin(s.yaw); w.ship[3] = Math.cos(s.yaw);
    w.wake[0] = s.half; w.wake[1] = damp(w.wake[1], clamp(s.v / 4), 2, dt);
  }
  private thin(p: V2[]) { const n = Math.ceil(p.length / 26); return n < 2 ? p : p.filter((_, i) => i % n === 0 || i === p.length - 1); }
  /** 線有沒有畫到碼頭 */
  private get aimed() { const p = this.ship.path, q = p[p.length - 1]; return q ? Math.hypot(q[0] - BERTH.x, q[1] - BERTH.z) < NEAR : !!this.ship.inbound; }
  /** 從線尾直接接過去會不會撞到 */
  private clear(a: V2, b: V2) { if (!this.wet_(...a) || !this.wet_(...b)) return false; const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.4); for (let i = 1; i <= n; i++) if (!this.wet_(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n))) return false; return true; }
  /** 短線停在堤邊，船頭可能已伸上防波堤。從船身仍在水中的位置重新起筆。 */
  private anchor() {
    const s = this.ship, bow = s.bow(6);
    if (this.wet_(...bow)) return bow;
    for (const d of [3, 0, -3, -6, -10]) { const q = s.bow(d); if (this.wet_(...q)) return q; }
    return [clamp(s.x, -240, 240), clamp(s.z, -240, 240)] as V2;
  }
  /** 教練與手指共用的航道轉折 */
  private turns(a: V2) {
    const W = this.lane.filter(q => q[1] < a[1] - 1);
    if (!W.length) W.push(this.lane[this.lane.length - 1]);
    if (!this.clear(a, W[0])) {
      // 線尾在防波堤外側，先回到外海的入口再進航道。
      const entry = this.lane.slice().reverse().find(q => q[1] >= W[0][1] && this.clear(a, q) && this.clear(q, W[0]));
      if (!entry) return [];
      W.unshift(entry);
    }
    return W;
  }
  private thread(from?: V2) {
    let a = from ?? this.anchor();
    const P: V2[] = [];
    for (const b of this.turns(a)) {
      if (!this.clear(a, b)) return [];
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.4); for (let i = 1; i <= n; i++) P.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]); a = b; } return P; }
  private docked() {
    const g = this.g; g.snd.play('horn', 1, .6); g.snd.play('step'); g.shake = .15; this.arrive = 0; this.ship0 = this.P.ships; /* 自己畫的線把船帶進港了，就是會了 */ if (this.mine && !this.assisted) g.teach.did('sail'); this.mine = this.assisted = false; if (g.mission === SHIPS) this.log(); if (g.mission === 24) { g.prog = 1; g.cheer(9); this.fw = 7; this.endT = 4.2; } else { const n = 2000 + 500 * Math.min(6, this.shipN); this.shipN++; this.money(n, BERTH.x, 6, BERTH.z, 'star'); g.cheer(3); g.flush(); }
  }
  /** 這艘船算進紀錄。第 24 關等到完工那一刻才算，中途離開再來一次不會多算一艘 */
  private log() { this.P.ships++; this.P.cargo += 3; } private ship0 = 0;
  /** 岸邊吊機一箱一箱卸貨，貨櫃場跟著變高 */
  private unload(dt: number) {
    if (this.arrive < 0) return; const g = this.g, t = this.arrive += dt * 6, u = (t % 2.6) / 2.6, k = Math.floor(t / 2.6), T = this.set.trolley; T.position.z = -15.7 + 7.6 * Math.sin(u * Math.PI) ** 2; if (k > Math.floor((t - dt * 6) / 2.6)) { if (k <= 3) { this.set.stack(4 + this.ship0 * 3 + k); g.snd.play('clank', .8); g.snd.play('thud', .6); } if (k >= 3 && g.mission === SHIPS) { this.arrive = -1; if (this.convoy && this.shipN === 5) { g.convoyDone(); return; } const s = this.ship; s.state = 'leave'; s.path = [[-14, -3], [-15, 6], [-13, 40], [-60, 48], [-150, 60]]; g.snd.play('horn', .8, .6); this.away = 0; } }
  }
  // 燈塔值班沿用引水站，五艘各自結算，不佔用主線或每日續玩點。
  convoy = false; lighting = false; charge = 0;
  get target() { return .5 + (this.shipN * 3 % 5) * .085; }
  private light(dt: number) {
    const g = this.g;
    if (g.bot ? g.bot.hold : (this.engaged || g.inp.keys.has('Space')) && this.charge<this.target) {
      this.charge=Math.min(this.target,this.charge+dt*.65);
    } else if (this.charge > 0) {
      if (Math.abs(this.charge - this.target) <= .12) {
        if (!g.bot) g.teach.did('beacon');
        this.engaged=false; this.lighting = false; this.beam.on(1); g.snd.play('step'); g.buzz(20);
        g.inp.clear(); g.hud.meter(null);
      } else { g.teach.wrong('beacon'); g.hud.toast('warn', '', true, 750); }
      this.charge = 0;
    }
    if (this.lighting) g.hud.meter({v:this.charge, line:this.target, i:'light', dry:true,
      good:Math.abs(this.charge - this.target) <= .12, bad:this.charge > this.target + .12});
  }
  private away = -1;
  /** 進港引水：一艘接一艘 */
  free(dt: number) { const g = this.g, s = this.ship; if (s.state === 'moored' && this.arrive < 0 && this.away < 0) this.away = 9; if (this.away >= 0) { this.away += dt * 7; if (this.away > 9) { this.away = -1; this.sea.plugin.wake[1] = 0; s.skin(this.shipN + 1); if (this.convoy) { this.lighting = true; this.beam.on(.05); } const side = this.shipN % 3; s.spawn([3, -29, 34][side], [74, 82, 82][side], [Math.PI, 2.2, -2.2][side]); g.snd.play('horn', .8, .55);  } }
    if (this.lighting) { this.updateShip(dt); this.light(dt); } else { this.sail(dt); this.unload(dt); }
    if (this.convoy) g.hud.objective(LIGHTHOUSE, this.shipN / 5, this.shipN + '/5', this.lighting ? 0 : 1);
    else g.hud.objective(TRAFFIC, clamp(this.shipN / 5), String(this.shipN)); }
  private fireworks(dt: number) { if (this.fw <= 0) return; this.fw -= dt; if (Math.random() < dt * 2.6) { const g = this.g, x = -18 + Math.random() * 40, z = 26 + Math.random() * 26, y = 17 + Math.random() * 11, c = [[1, .62, .2], [1, .3, .25], [.4, .85, 1], [.55, 1, .5], [1, .5, .95]][(Math.random() * 5) | 0] as [number, number, number]; g.snd.play('burst', .35, 1.6); for (let i = 0; i < 34; i++) { const a = Math.random() * 6.283, b = Math.acos(Math.random() * 2 - 1), v = 7 + Math.random() * 2; g.fx.puffs.add(x, y, z, Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v, Math.sin(b) * Math.sin(a) * v, .55, .1, 1, 1.5, c.map(q => q * 1.6) as [number, number, number], -3); } } }

  // ───────── 每格 ─────────
  update(dt: number) {
    this.t = this.g.clock; this.buoys(); this.fireworks(dt); this.beam.update(dt, this.g.clock); const B = this.boats; for (let i = 0; i < 2; i++) if (B[i].isEnabled()) { const m = B[i]; m.position.y = swell(m.position.x, m.position.z, this.t); m.rotation.z = .04 * Math.sin(this.t * 1.1 + i * 2); } if (this.floats.isEnabled()) this.ring(); const g = this.g, w = this.sea.plugin; if (g.state === 'title') { this.ship.update(dt, this.t); w.wake[1] = damp(w.wake[1], 0, 1, dt); if (g.mission === 21) { this.dr.pose(); if (this.wreck.isEnabled()) this.poseWreck(dt); } } if (this.night) { this.night = damp(this.night, 1, .4, dt); }
  }
  mission(dt: number, tick: boolean) { const g = this.g, m = g.mission; if (g.won && m !== 24) { if (m === 23 || m === 26) this.poseTruck(dt); return; } if (m === 21) { if (g.stage) this.dredge(dt, tick); else this.salvage(dt); } else if (m === 22) { if (g.stage) this.rolling(dt, tick); else this.pouring(dt, tick); } else if (m === 23 || m === 26) { if (g.stage) this.testing(dt); else this.planning(dt); } else if (m === 24) { if (g.stage) { this.sail(dt); this.unload(dt); if (this.endT > 0 && !g.won && (this.endT -= dt) <= 0) { this.log(); g.complete(); return; } if (!g.won) { g.prog = .5 + .5 * clamp(1 - Math.hypot(this.ship.x - BERTH.x, this.ship.z - BERTH.z) / 88); g.hud.objective(LIGHTHOUSE, g.prog * 2 - 1, '', 1); } } else this.hoist.update(dt); } }
  /** 這一關要不要用手指指東西 */
  get points() { const m = this.g.mission; return !(m === 24 && !this.g.stage); }
  get sticks() { const m = this.g.mission; return m === 22 || m === 24 && !this.g.stage; }
  acts(): Act[] { if (this.engaged) return []; if (this.lighting) return [{id:'pour', icon:'light', label:'點燈', hot:true}]; const g = this.g, m = g.mission; if (m === 21 && !g.stage && !this.gone) return [{ id: 'pour', icon: 'hook', label: '拉起沉船', hot: true }]; if (m === 22 && !g.stage) return [{ id: 'pour', icon: 'pump', label: '灌漿', hot: false }]; if ((m === 23 || m === 26) && !g.stage) return [{ id: 'gobuild', disabled: !this.piers.length || !!this.draw || this.badPier() !== undefined, icon: 'hammer', label: '開始造橋', hot: this.allOk && !this.draw }, { id: 'undoPier', icon: 'retry', label: '撤銷最後一次架墩', disabled: this.lastPier === undefined || !this.piers.includes(this.lastPier) || !!this.draw }]; if ((m === 23 || m === 26) && this.canDrive) return [{ id: 'pour', icon: 'go', label: '試車', hot: true }]; return []; }
  slot() { return this.g.mission === 24 && !this.g.stage ? this.hoist.slot() : null; }
  private lastQ: V2 | null = null;
  private guidePoints?: Vector3[];
  hint(): Hint {
    const g = this.g, m = g.mission, o: Hint = { tag: null, A: null, B: null, pad: '' }; if (this.lighting) return { ...o, pad:'hold', k:'beacon', tag:{p:V(LIGHT.x, LAMP_Y, LIGHT.z), t:'light'} }; if (m === 21 && !g.stage) { if (!this.gone) { o.pad = 'hold'; o.k = 'lift'; o.tag = { p: V(this.wreck.position.x, Math.max(1.2, this.wreck.position.y + 3.4), this.wreck.position.z), t: '' }; } } else if (m === 21) { const w = this.dr.busy || !!this.dr.aim, q = w ? null : this.spot(); if (q) { const p = V(q[0], .3, q[1]); o.A = o.B = p; o.k = 'scoop'; this.lastQ = q; o.tag = { p, t: '' }; } else if (w && this.lastQ) o.tag = { p: V(this.lastQ[0], .3, this.lastQ[1]), t: 'clock' }; }
    else if (m === 22 && !g.stage) { const c = CAPB, L = this.low(); /* 從最空的地方往旁邊拖一小段，手指不會跑出畫面 */ o.A = V(L, c.top, c.cz); o.B = V(L + (L + 5 < c.cx + c.hx - .6 ? 5 : -5), c.top, c.cz); o.k = 'pour'; o.tag = { p: V(L, c_top, c.cz), t: '' }; } else if (m === 22) { const r = this.ro, q = this.rough(); if (q) { o.tag = { p: V(q[0], PAVE.y + .6, q[1]), t: '' }; o.A = o.B = o.tag.p; o.k = 'roll'; } }
    else if ((m === 23 || m === 26) && !g.stage) { if (this.draw) { o.tag = { p: V(this.draw.target, BR.y + 1, BR.z), t: '' }; o.k = this.draw.i < 0 ? 'pier' : 'movePier'; return o; } if (this.allOk) { o.pad = 'b:gobuild'; o.k = 'open'; o.tag = { p: V((BR.x0 + BR.x1) / 2, BR.y + 1, BR.z), t: '' }; } else { const q = this.next1(); if (q) { const x = q.to, far = (a: number) => a > BR.x0 + 2.5 && a < BR.x1 - 2.5 && this.piers.every(p => Math.abs(p - a) > 3); /* 高度不改變 onBridge 在橋面垂直平面的落點。矮螢幕從按鈕上方拖。 */
      const y = view.h - view.sb < 265 ? 6.4 : 1.5;
      o.A = V(q.from ?? [x - 7, x + 7, x - 4.5, x + 4.5].find(far) ?? x, y, BR.z); o.B = V(x, y, BR.z); o.k = q.from === null ? 'pier' : 'movePier'; o.tag = { p: V(x, BR.y + 1, BR.z), t: '' }; } } } else if ((m === 23 || m === 26) && this.canDrive) { o.tag = { p: V(clamp(this.tx, BR.x0, BR.x1), 9.5, BR.z), t: 'truck' }; if (this.fall <= 0) { o.pad = 'hold'; o.k = 'go'; } }
    else if (m === 24 && !g.stage) return this.hoist.hint(); else if ((m === 24 || m === SHIPS) && this.ship.state === 'sail') { const e = this.lane, z = e[e.length - 1]; if (this.aimed) { o.tag = { p: V(z[0], 1.5, Math.max(-2.4, z[1])), t: '' }; return o; } o.k = 'sail'; /* 畫到一半：從線尾接著畫；那裡過不去就從船頭重來 */
      const s = this.ship, tail = s.path[s.path.length - 1], points = this.guidePoints ??= [];
      // 從線尾續畫，否則從可操作的船頭起筆。手指和教練走相同的入口，投影回海面不偏移。
      let start = tail, turns = tail ? this.turns(tail) : [];
      if (!turns.length) {
        const bow = this.anchor(), tip = s.bow();
        start = this.clear(bow, tip) ? tip : bow;
        turns = this.turns(start);
        if (!turns.length) { start = bow; turns = this.turns(bow); }
      }
      if (!turns.length) { o.tag = { p: V(start[0], 0, start[1]), t: '' }; return o; }
      (points[0] ??= new Vector3()).set(start[0], 0, start[1]);
      let count = 1;
      for (const q of turns) (points[count++] ??= new Vector3()).set(q[0], 0, Math.max(-2.4, q[1]));
      points.length = count; o.via = points; /* 最後一點停在畫面裡 */ o.A = o.via[0]; o.B = o.via[o.via.length - 1]; o.tag = { p: o.B, t: '' }; } else if ((m===24 || m===SHIPS) && this.ship.state==='dock') {
      o.tag={p:V(BERTH.x,2,BERTH.z),t:'ship'};
    }
    return o;
  }
  /** 正在指海面上的位置：鏡頭放手一會兒就轉回來，船和碼頭才不會留在畫面外 */
  get aiming() { const m = this.g.mission; return (m === 23 || m === 26) && !this.g.stage || (m === 24 && !!this.g.stage || m === SHIPS) && this.ship.state === 'sail' && !this.aimed; }
  get inCutscene() {
    const {mission:m,stage}=this.g;
    return this.gone || (m===23 || m===STRAIT) && stage>0 && !this.canDrive ||
      (m===24 && stage>0 || m===SHIPS) && !this.lighting && this.ship.state!=='sail' && this.ship.state!=='dock';
  }
  /** 卡住多久就自己做一步給玩家看時，要按著什麼 */
  get busy() { const m = this.g.mission; return m === 21 && (this.gone || !!this.g.stage && (this.dr.busy || !!this.dr.aim)) || (m === 23 || m === 26) && this.g.stage > 0 && (!this.canDrive || this.tv > 1) || (m === 24 || m === SHIPS) && this.g.stage > 0 && (this.aimed || this.ship.state !== 'sail'); }

  // ───────── 鏡頭 ─────────
  /** 每一關固定的角度：看哪裡、方位、俯角、距離。寬螢幕自動站近一點 */
  private o4 = { look: null as unknown as Vector3, a: 0, p: 0, D: 0 };
  shot(dt: number, look: Vector3) {
    const o = this.o4; o.look = look; const g = this.g, m = g.mission, w = clamp(view.w / view.h, 1.3, 2.4), fit = (half: number) => half / (Math.tan(.41) * w); if (m === 21) { o.look.set(1.4, 0, -2.6); o.a = -.1; o.p = .5; o.D = fit(18.5); if (!g.stage) { o.look.set(-1, 1.2, -2.8); o.D = fit(15); o.p = .36; o.a = -.34; } }
    else if (m === 22 && !g.stage) { const x = this.mx.mouth.x; o.look.set(lerp(x, CAPB.cx, .35), 1.2, -14); o.a = Math.PI + .32; o.p = .42; o.D = fit(10.5); } else if (m === 22) { const r = this.ro; o.look.set(lerp(r.x, PAVE.cx, .55), 1.4, lerp(r.z, PAVE.cz, .5) - .6); o.a = -.22; o.p = .72; o.D = fit(12.5); }
    else if (m === 23 || m === 26) { o.look.set(0, 4.6, BR.z); o.a = 0; o.p = .43; o.D = fit(32.5); /* 先看整座橋一段段落好，再跟著卡車過橋；兩頭有樹，鏡頭留在水面上 */ if (g.stage && this.runT > this.t1 - .8) { const k = smooth(this.t1 - .8, this.t1 + .8, this.runT); o.look.x = lerp(0, clamp(this.tx, -27, 27), k); o.look.y = lerp(4.6, 6, k); o.D = lerp(o.D, fit(13.5), k); o.a = lerp(0, lerp(-.42, .32, smooth(-32, 4, this.tx)), k); o.p = lerp(.43, .24, k); } }
    else if (m === 24 && !g.stage) { const C = g.m.crane, H = C.hook, L = C.load_; const q = this.held = damp(this.held, L ? 1 : 0, 1.6, dt); /* 沒吊東西：塔身和底座都要看得到；吊起來：跟著往上 */ o.look.set(lerp(48.5, lerp(H.x, LIGHT.x, .55), q), lerp(6.4, L ? clamp(L.mesh.position.y * .5 + 4.6, 8, 13) : 8.2, q), lerp(7, lerp(H.z, LIGHT.z, .5), q)); o.a = lerp(.24, .12, q); o.p = lerp(.5, .3, q); o.D = lerp(fit(19), fit(18.5), q); }
    else { const s = this.ship, u = this.follow = damp(this.follow, m === 24 && (s.state === 'dock' || s.state === 'moored') ? 1 : 0, 1.2, dt); /* 船頭和碼頭要同時看得到，手指才知道從哪裡畫到哪裡 */ o.look.set(1.5, 0, 20); o.a = 0; o.p = .55; // 依垂直視角容納遠端船頭及近端泊位，上留進度牌與圈、下留手掌。
      const H = view.h, focal = H / (2 * Math.tan(.41));
      // 解投影邊界。手還沒離開時固定取景，否則線尾會跟著手指往外跑。
      if (!this.drawing) {
        const tail = s.state === 'sail' ? s.path[s.path.length - 1] : undefined;
        const x = s.state === 'sail' ? s.x + Math.sin(s.yaw) * s.half : 0;
        const z = s.state === 'sail' ? s.z + Math.cos(s.yaw) * s.half : 0;
        const far = Math.max(83, z, tail?.[1] ?? 0), near = Math.min(-3, z, tail?.[1] ?? 0);
        const left = Math.min(-24, x, tail?.[0] ?? 0), right = Math.max(27, x, tail?.[0] ?? 0);
        this.cx = (left + right) / 2; this.cz = 20 + (far - 83) * .4;
        const c = Math.cos(o.p), f = Math.sin(o.p) * focal;
        this.distance = Math.max(fit(48), (far - this.cz) * (f / Math.max(32, H / 2 - 92) - c),
          (this.cz - near) * (f / Math.max(32, H / 2 - 62) + c),
          (right - left) * focal / Math.max(80, view.w - 96) + (this.cz - near) * c);
      }
      o.look.set(this.cx, 0, this.cz); o.D = this.distance;
      if (u > .01) { o.look.set(lerp(this.cx, s.x + 3, u), lerp(0, 4, u), lerp(this.cz, s.z + 9, u)); o.p = lerp(.55, .2, u); o.a = lerp(0, .45, u); o.D = lerp(o.D, fit(26), u); } } return o;
  }
  private follow = 0; private held = 0; private cx = 1.5; private cz = 20; private distance = 125;
  titleCam(t: number, eye: Vector3, look: Vector3) { const a = .30 + Math.sin(t * .07) * .05, k = clamp(view.w / view.h * .5, .5, 1.1), r = 47, p = .23; look.set(12 - Math.cos(a) * 9 * k, 3.4, 10 + Math.sin(a) * 9 * k); eye.set(look.x - Math.sin(a) * Math.cos(p) * r, look.y + Math.sin(p) * r, look.z - Math.cos(a) * Math.cos(p) * r); }
  resultCam(t: number, eye: Vector3, look: Vector3) { const m = this.g.mission, a = (m === 24 ? .5 : .2) + t * .015, r = m === 21 ? 30 : m === 22 ? 33 : 46; look.set(m === 21 ? 5 : m === 22 ? 7 : 12, m === 22 ? 5.5 : 3, m === 21 ? -8 : m === 22 ? -5 : 14); eye.set(look.x - Math.sin(a) * r, m === 22 ? 13 : 11, look.z - Math.cos(a) * r); }

  // ───────── 完工 ─────────
  film(mi: number) { const g = this.g; if (mi === 21) { this.dr.setVisible(false); this.floats.setEnabled(false); this.boats[0].setEnabled(true); this.boats[1].setEnabled(true); this.boatIn(0); } if (mi === 22) { this.R_?.root.setEnabled(false); } if (mi === 23 || mi === 26) { for (const s of this.spans) { s.m.position.y = BR.y; s.m.rotation.z = 0; } this.cars(); g.show('truck', false); } }
  filmT(mi: number) { return mi === 24 ? .1 : mi === 22 ? 7 : 6; }
  filmStep(k: number, t: number) { const g = this.g, dt = 1 / 60; if (k === 22) { this.set.play(2, t * 1.4); this.set.play(5, t * .8); if (t > .35 && t < .37) { g.snd.play('clank', 1); g.shake = .25; } if (t > .5) this.set.stack(Math.min(4, Math.floor((t - .5) * 12))); } void dt; if (k === 21) this.boatIn(t); }
  /** 泊位挖深了：第一艘漁船開進來靠岸（大船留到最後一關） */
  private boatIn(t: number) { const u = 1 - (1 - clamp(t / .9)) ** 2, x = lerp(27, -2, u), z = lerp(-1, -9.7, smooth(0, 1, u)), b = this.boats[1], a = Math.atan2(-29, -8.7 * 6 * u * (1 - u)), w = this.sea.plugin; b.position.set(x, .04 * Math.sin(this.g.clock * 1.7), z); b.rotation.y = a; w.ship[0] = x; w.ship[1] = z; w.ship[2] = Math.sin(a); w.ship[3] = Math.cos(a); w.wake[0] = 3.6; w.wake[1] = clamp(1.1 - u * 1.1); }
  filmCam(k: number, t: number, eye: Vector3, look: Vector3) { if (k === 22) { const a = .5 - t * .5, r = 27; look.set(-1, 4, -15); eye.set(look.x - Math.sin(a) * r, 11, look.z - Math.cos(a) * r); } else if (k === 21) { const a = .55 - t * .4, r = 25; look.set(2, 2, -5); eye.set(look.x - Math.sin(a) * r, 9, look.z - Math.cos(a) * r); } else { const x = lerp(-26, 14, t); look.set(x + 12, 5, BR.z); eye.set(x - 10, 11 - 2 * t, BR.z - 19); } }
  /** 首頁看到的是哪一段工程：全做完就是熱鬧的港口 */
  sel(m: number) { return this.g.save.done >= 24 ? SHIPS : m; }
  /** 港口等級：來過的船越多越大。[等級, 這級從幾艘開始, 下一級要幾艘（0＝到頂）] */
  rank(n: number): [number, number, number] { const L = [0, 4, 12, 25]; let i = L.length - 1; while (i && n < L[i]) i--; return [i + 1, L[i], L[i + 1] ?? 0]; }
  today() { return makeStrait(today()); }
  /** 教練看這個知道玩家有沒有做完一步 */
  get mark() { return [this.scoops, this.piers.length, this.ship?.path.length ? 1 : 0, this.shipN].join(); }
}
const c_top = CAPB.top;
/** 航線畫到離泊位幾公尺內算到了 */ const NEAR = 10;
/** 機具一做好先藏著，輪到它的關卡才出現 */
const hid = <T extends Machine>(m: T) => { m.root.setEnabled(false); return m; };
import { Geo as PartGeo, SURF } from '../geo/build';
import type { Scene } from '@babylonjs/core/scene';
const floatGeo = () => new PartGeo().lathe([[0, -.16], [.13, -.1], [.17, .02], [.12, .13], [0, .17]], 8, SURF.orange);
/** 半透明預覽用的方塊 */
// 保留原藍圖的邊界和紅黃綠判讀，鏤空處看得到浮標和海床。
function blueprint(s: Scene, post: boolean) {
  const g = new PartGeo(), c = SURF.white;
  if (post) {
    g.box(1.84,.074,5.9,SURF.concrete,.016,{p:[0,.461,0]});
    for(const side of [-1,1]){
      const z=side*1.77;
      g.box(1.08,.94,1.26,SURF.concrete2,.022,{p:[0,-.04,z]});
      g.box(1.34,.027,1.49,SURF.yellow,0,{p:[0,.37,z]});
      g.box(1.46,.025,1.54,SURF.track,0,{p:[0,.402,z]});
    }
  } else {
    // 兩道護欄、橋面橫梁及下弦桁架。沿 X 伸縮，開口保留浮標和墩位。
    for(const z of [-2.76,2.76]){
      for(const y of [-1,0,.92]) g.box(1,.108,.115,c,0,{p:[0,y,z]});
      for(let i=0;i<=12;i++){
        const x=i/12-.5;
        g.box(.003,1.91,.1,c,0,{p:[x,-.04,z]});
        if(i<12) g.box(.002,1.004,.085,c,0,{p:[x+1/24,-.5,z],r:[0,0,(i%2?1:-1)*.08314]});
      }
    }
    for(let i=0;i<=6;i++) g.box(.003,.12,5.55,c,0,{p:[i/6-.5,0,0]});
  }
  const m = g.mesh('ghostb',s,null); m.isPickable=false; return m;
}
/** 岸壁頂的木模板 */
let FORM: Mesh | null = null; function form(H: Harbor, off = false) { if (off) { FORM?.setEnabled(false); return; } if (!FORM) { const g = new PartGeo(), c = CAPB, W = SURF.wood; for (const s of [-1, 1]) { g.box(c.hx * 2 + .3, .78, .07, W, .01, { p: [c.cx, c.top - .3, c.cz + s * (c.hz + .02)] }); for (let i = 0; i <= 9; i++) { const x = c.cx - c.hx + i * 2; g.box(.09, .9, .09, W, .01, { p: [x, c.top - .3, c.cz + s * (c.hz + .1)] }); if (s < 0) g.rod([x, c.top, c.cz - c.hz - .1], [x, c.top - .55, c.cz - c.hz - .75], .035, W, 4); } } for (const s of [-1, 1]) g.box(.07, .78, c.hz * 2, W, .01, { p: [c.cx + s * c.hx, c.top - .3, c.cz] }); for (let i = 0; i < 22; i++) g.rod([c.cx - c.hx + .4 + i * .82, c.bed + .3, c.cz - c.hz + .1], [c.cx - c.hx + .4 + i * .82, c.bed + .3, c.cz + c.hz - .1], .016, SURF.rust, 4); for (const z of [-.45, 0, .45]) g.rod([c.cx - c.hx + .1, c.bed + .32, c.cz + z], [c.cx + c.hx - .1, c.bed + .32, c.cz + z], .016, SURF.rust, 4); for(let j=0;j<=9;j++) {
    const x=c.cx-c.hx+j*2;
    g.box(.15,.13,.19,j%2?SURF.yellow:SURF.girder,.015,{p:[x,c.top+.064,c.cz+c.hz+.08]});
    g.rod([x,c.top-.15,c.cz+c.hz+.13],[x+.28,c.bed-.04,c.cz+c.hz+.4],.044,SURF.steel,6);
  }
  FORM = g.mesh('form', H.g.scene, H.paint); H.g.ctx.cast(FORM); FORM.receiveShadows = true; FORM.freezeWorldMatrix(); } FORM.setEnabled(true); }
void QUAY;
