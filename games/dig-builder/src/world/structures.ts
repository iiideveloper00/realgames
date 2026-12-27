import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Scene } from '@babylonjs/core/scene';
import { PhysicsAggregate } from '@babylonjs/core/Physics/v2/physicsAggregate';
import { PhysicsShapeType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin';
import { Geo, joined, SURF, type V2, type V3 } from '../geo/build';
import { baseHeight, CREST, PIPE, roadY } from './layout';
import { clamp, smooth } from '../core/util';

export const SEAT = 1.12, GIRX = [-2.1, 0, 2.1], GTZ = 11.825, GTY = SEAT + .06 + .475;
export type Part = { m: Mesh; t0: number; t1: number; mode: 'grow' | 'pop' | 'drop'; y: number };
export const deckY = (x: number, z: number) => (z > 2.4 && z < 21.8 ? CREST + .07 : z <= 2.4 && z > -21 ? roadY(z) + .06 : baseHeight(x > 0 ? 1 : -1, z, 5) + .06);

/** 分階段長出來的構造物：每組零件可以播放縮時，完工後合併成一個網格 */
export class Stages {
  protected groups: Record<number, Part[]> = {}; whole: Record<number, Mesh> = {}; /** 全部完工之後不會再變，接成一塊，少畫幾次 */ private sum: Mesh | null = null;
  constructor(readonly scene: Scene, readonly paint: PBRMaterial, readonly cast: (m: Mesh) => void) { }
  protected add(k: number, g: Geo, name: string, t0: number, t1: number, mode: Part['mode'], y = 0) { const m = g.mesh(name, this.scene, this.paint); this.cast(m); m.receiveShadows = true; const p = { m, t0, t1, mode, y }; (this.groups[k] ??= []).push(p); m.setEnabled(false); return m; }
  protected finish(ks: number[], done: number) { for (const k of ks) { for (const p of this.groups[k] ?? []) p.m.setEnabled(false); const L = (this.groups[k] ?? []).filter(p => p.m.name !== 'rebar').map(p => p.m); if (!this.whole[k] && L.length) { const m = this.whole[k] = joined('done' + k, L, this.scene, this.paint); this.cast(m); m.receiveShadows = true; m.freezeWorldMatrix(); } this.whole[k]?.setEnabled(done >= k); } if (ks.length < 2) return; const full = done >= Math.max(...ks) && ks.every(k => this.whole[k]); if (full && !this.sum) { const m = this.sum = joined('doneall', ks.map(k => this.whole[k]), this.scene, this.paint); this.cast(m); m.receiveShadows = true; m.freezeWorldMatrix(); } this.sum?.setEnabled(full); if (full) for (const k of ks) this.whole[k].setEnabled(false); }
  private pose(p: Part, t: number) { p.m.setEnabled(t > .001); if (p.mode === 'grow') { const s = Math.max(.001, t); p.m.scaling.y = s; p.m.position.y = p.y * (1 - s); } else if (p.mode === 'drop') p.m.position.y = (1 - t) ** 2 * 5; }
  play(k: number, t: number) { for (const p of this.groups[k] ?? []) { this.pose(p, smooth(p.t0, p.t1, clamp(t))); if (p.m.name === 'rebar' && t > p.t1 + .4) p.m.setEnabled(false); } }
}

/** 橋梁與道路。done＝已完工的任務數；play(k) 播放第 k 個任務的完工縮時 */
export class Structures extends Stages {
  private fixed: Mesh[] = []; aggs: PhysicsAggregate[] = []; pipe!: Mesh;
  constructor(scene: Scene, paint: PBRMaterial, cast: (m: Mesh) => void) { super(scene, paint, cast); this.build(); }
  private abut(g: Geo, z: number, s: number) {
    const C = SURF.concrete; const f = (a: number) => z + a * s; const pr: V2[] = [[f(-1.5), -1.5], [f(-1.5), -.95], [f(-.4), -.95], [f(-.4), CREST - .02], [f(0), CREST - .02], [f(0), SEAT], [f(1.6), SEAT], [f(1.6), SEAT - .5], [f(1.0), SEAT - .9], [f(1.0), -.95], [f(1.6), -.95], [f(1.6), -1.5]]; g.prism(pr, 7.4, C, .03, {}, C, .3);
    for (const x of [-1, 1]) { g.prism([[f(0), CREST - .02], [f(-3.4), CREST - .02], [f(-3.4), CREST - .9], [f(-1.2), -.9], [f(0), -.9]], .3, C, .025, { p: [x * 3.55, 0, 0] }); } for (const x of GIRX) g.box(.7, .06, .55, SURF.rubber, .01, { p: [x, SEAT + .03, f(.85)] }); for (let i = 0; i < 5; i++) g.box(7.42, .02, .02, SURF.concrete2, .004, { p: [0, -.6 + i * .42, f(1.005)] });
  }
  private build() {
    const n = new Geo(); this.abut(n, 21.9, -1); this.fixed.push(n.mesh('abN', this.scene, this.paint)); this.cast(this.fixed[0]); this.fixed[0].receiveShadows = true; this.aggs.push(this.box(.0, SEAT / 2, 21.1, 7.4, SEAT, 1.6), this.box(0, CREST / 2, 22.3, 7.4, CREST, .8));
    const p = new Geo(); p.rod([PIPE.x, PIPE.y - .16, -31], [PIPE.x, PIPE.y - .16, 4.3], .16, SURF.pipe, 14); for (let z = -28; z < 4; z += 4) p.cylZ(.21, .16, SURF.pipe, { p: [PIPE.x, PIPE.y - .16, z] }, 14); this.pipe = p.mesh('pipe', this.scene, this.paint); this.cast(this.pipe);
    // 1：南橋台——鋼筋籠、澆置
    const r = new Geo(); for (let i = 0; i < 17; i++) for (const z of [1.35, 2.75]) r.rod([-3.4 + i * .425, -.6, z], [-3.4 + i * .425, CREST - (z > 2 ? 1.1 : -.35), z], .018, SURF.rust, 4); for (let j = 0; j < 8; j++) for (const z of [1.35, 2.75]) if (z < 2 || j < 5) r.rod([-3.5, -.4 + j * .38, z], [3.5, -.4 + j * .38, z], .015, SURF.rust, 4); this.add(1, r, 'rebar', .08, .34, 'grow', -.8); const a = new Geo(); this.abut(a, 1.75, 1); this.add(1, a, 'abS', .34, .74, 'grow', -1.6);
    // 2：柏油、標線、護欄
    const seg = (k: number, z0: number, z1: number, t0: number, t1: number) => { const g = new Geo(), N = Math.max(1, Math.round((z1 - z0) / (z1 - z0 > 40 ? 9 : 1.6))); for (let i = 0; i < N; i++) { const a = z0 + (z1 - z0) * i / N, b = z0 + (z1 - z0) * (i + 1) / N; const Y = (x: number, z: number) => (z > -21 && z < 3 ? roadY(z) : baseHeight(x, z, 5)) + .055; const q = (xa: number, xb: number, s: any, e = 0) => { const nrm: V3 = [0, 1, -(Y(0, b) - Y(0, a)) / (b - a)]; const l = Math.hypot(...nrm); g.at().face([[xa, Y(xa, a) + e, a], [xb, Y(xb, a) + e, a], [xb, Y(xb, b) + e, b], [xa, Y(xa, b) + e, b]], nrm.map(v => v / l) as V3, s); }; q(-3.05, 3.05, SURF.asphalt); q(-2.85, -2.73, SURF.line, .006); q(2.73, 2.85, SURF.line, .006); if (N < 9 ? i % 2 === 0 : true) { const m = a + (b - a) * .45; g.at().face([[-.06, Y(0, a) + .006, a], [.06, Y(0, a) + .006, a], [.06, Y(0, m) + .006, m], [-.06, Y(0, m) + .006, m]], [0, 1, 0], SURF.line); } for (const s of [-1, 1]) g.at().face([[s * 3.05, Y(3, a), a], [s * 3.05, Y(3, b), b], [s * 3.12, Y(3, b) - .2, b], [s * 3.12, Y(3, a) - .2, a]], [s, .1, 0], SURF.asphalt); } return this.add(k, g, 'asph', t0, t1, 'pop'); };
    for (let i = 0; i < 12; i++) seg(2, -36 + i * 3.145, -36 + (i + 1) * 3.145, .3 + i * .045, .32 + i * .045); seg(2, -260, -36, .2, .25);
    const rail = new Geo(); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = -17.5 + i * 2; rail.rod([s * 3.45, roadY(z) - .3, z], [s * 3.45, roadY(z) + .75, z], .055, SURF.steel, 7); if (i < 8) { const z2 = z + 2; for (const y of [.42, .56, .7]) rail.rod([s * 3.4, roadY(z) + y, z], [s * 3.4, roadY(z2) + y, z2], .05, SURF.steel, 6); } } this.add(2, rail, 'rail', .84, .95, 'grow', .6);
    // 3：橋面板一節節鋪、欄杆、北岸道路
    for (let i = 0; i < 7; i++) { const g = new Geo(), L = 20.1 / 7, z = 1.78 + (i + .5) * L; g.box(7.2, .24, L - .015, SURF.concrete, .012, { p: [0, CREST - .1, z] }); g.box(6.1, .045, L, SURF.asphalt, .002, { p: [0, CREST + .042, z] }); for (const s of [-1, 1]) { g.box(.6, .16, L - .01, SURF.concrete2, .015, { p: [s * 3.3, CREST + .1, z] }); g.box(.1, .005, L * .98, SURF.line, 0, { p: [s * 2.78, CREST + .067, z] }); } g.box(.11, .005, L * .5, SURF.line, 0, { p: [0, CREST + .067, z] }); this.add(3, g, 'deck' + i, .12 + i * .075, .2 + i * .075, 'drop'); }
    const br = new Geo(); for (const s of [-1, 1]) { for (let i = 0; i <= 12; i++) { const z = 2.5 + i * 19.2 / 12; br.box(.1, 1.1, .1, SURF.steel, .02, { p: [s * 3.5, CREST + .7, z] }); } for (const y of [.55, .85, 1.22]) br.rod([s * 3.5, CREST + y, 2.4], [s * 3.5, CREST + y, 21.8], y > 1 ? .05 : .03, y > 1 ? SURF.blue : SURF.steel, 7); for (const z of [2.6, 21.6]) { br.box(.5, 1.5, .5, SURF.concrete, .04, { p: [s * 3.5, CREST + .75, z] }); br.lathe([[.05, 0], [.05, 2.4], [.03, 2.5]], 8, SURF.charcoal, { p: [s * 3.5, CREST + 1.5, z] }); br.lathe([[0, -.02], [.17, .02], [.2, .2], [.12, .32], [0, .36]], 12, SURF.lampw, { p: [s * 3.5, CREST + 4, z] }); } } this.add(3, br, 'brail', .68, .84, 'grow', CREST); seg(3, 21.7, 40, .6, .66); seg(3, 40, 260, .62, .68);
  }
  private box(x: number, y: number, z: number, w: number, h: number, d: number) { const g = new Geo(); g.box(w, h, d, SURF.concrete, 0); const m = g.mesh('col', this.scene, null); m.position.set(x, y, z); m.isVisible = false; return new PhysicsAggregate(m, PhysicsShapeType.BOX, { mass: 0, friction: .9 }, this.scene); }
  private southCol: PhysicsAggregate[] = [];
  /** 直接設成完成狀態 */
  set(done: number) { this.finish([1, 2, 3], done); for (const m of this.fixed) m.setEnabled(true); this.pipe.setEnabled(done < 1); if (done >= 1 && !this.southCol.length) this.southCol.push(this.box(0, SEAT / 2, 2.55, 7.4, SEAT, 1.6), this.box(0, CREST / 2, 1.5, 7.4, CREST, .7)); if (done < 1) { for (const a of this.southCol) { a.transformNode.dispose(); a.dispose(); } this.southCol = []; } }
  /** 換到別的工地時整組收起來 */
  hide() { this.set(0); this.finish([1, 2, 3], -1); this.pipe.setEnabled(false); for (const m of this.fixed) m.setEnabled(false); }
}
