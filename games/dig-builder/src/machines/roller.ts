import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { Machine, type Ctl, type Ctx } from './base';
import { Geo, SURF } from '../geo/build';
import { clamp, damp } from '../core/util';

export const DRUM = { r: .66, w: 2.1, z: 1.55 };
/** 雙鋼輪壓路機：前後鋼輪、鉸接轉向、開著就震動 */
export class Roller extends Machine {
  readonly kind = 'roller'; readonly len = 3.9; readonly wid = 1.9; private front: TransformNode; private rear: TransformNode; private drums: TransformNode[] = []; private spin = 0; steerA = 0; vib = 0; private shk = 0; private fz = 0;
  constructor(ctx: Ctx) {
    super(ctx, 'roller'); const Y = SURF.yellow, K = SURF.charcoal, F = SURF.frame, S = SURF.steel; this.front = this.node('rf', this.root, [0, 0, 0]); this.rear = this.node('rr', this.root, [0, 0, 0]);
    for (const e of [1, -1]) {
      const n = e > 0 ? this.front : this.rear, g = new Geo(), z = e * DRUM.z; for (const s of [-1, 1]) { g.prism([[z - .3, .5], [z - .22, 1.02], [z + .22, 1.02], [z + .3, .5], [z + .12, .38], [z - .12, .38]], .12, Y, .03, { p: [s * 1.16, 0, 0] }); g.cylX(.2, .1, K, { p: [s * 1.2, DRUM.r, z] }, 14); } g.box(2.44, .22, .5, Y, .06, { p: [0, 1.4, z] }); for (const s of [-1, 1]) g.box(.12, .5, .44, Y, .03, { p: [s * 1.16, 1.2, z] }); g.box(2.1, .05, .1, K, .01, { p: [0, 1.34, z + e * .3] }); g.box(2.06, .16, .03, SURF.rubber, 0, { p: [0, .8, z + e * .64], r: [e * .5, 0, 0] });
      if (e > 0) { g.prism([[.35, .75], [.35, 1.62], [.6, 1.78], [2.05, 1.62], [2.32, 1.3], [2.32, 1.02], [1.9, 1.35], [1.2, 1.35], [.8, .75]], 1.5, Y, .08); for (let i = 0; i < 5; i++) g.box(1.1, .035, .05, K, .008, { p: [0, 1.12 + i * .1, 2.3] }); for (const s of [-1, 1]) { g.box(.26, .2, .08, SURF.lampw, .04, { p: [s * .85, 1.52, 1.86] }); } g.box(.8, .02, .7, K, 0, { p: [0, 1.735, 1.2], r: [.11, 0, 0] }); }
      else { const gl = new Geo(); g.prism([[.3, .7], [.3, 1.12], [-.9, 1.12], [-1.1, 1.5], [-2.1, 1.5], [-2.3, 1.25], [-2.2, 1.05], [-1.1, .95], [-.7, .7]], 1.5, Y, .07); g.box(1.6, .06, 1.35, K, .02, { p: [0, 1.15, -.35] }); g.box(.56, .14, .52, SURF.seat, .05, { p: [0, 1.52, -.75] }); g.box(.56, .6, .14, SURF.seat, .05, { p: [0, 1.85, -1], r: [-.12, 0, 0] }); g.box(.5, .5, .3, K, .06, { p: [0, 1.42, .12] }); g.lathe([[.19, -.02], [.21, 0], [.19, .02]], 16, K, { p: [0, 1.8, 0], r: [.6, 0, 0] }, false); for (const s of [-1, 1]) for (const q of [.18, -1.15]) g.box(.07, 1.5, .07, F, .02, { p: [s * .78, 1.95, q], r: [q > 0 ? -.05 : .05, 0, 0] }); g.box(1.85, .09, 1.75, Y, .04, { p: [0, 2.74, -.48] }); for (const x of [-.6, .6]) g.box(.2, .12, .06, SURF.lampw, .02, { p: [x, 2.64, .42] }); g.lathe([[.07, 0], [.08, .16], [.05, .2]], 10, SURF.lampa, { p: [0, 2.79, -.9] }); for (const s of [-1, 1]) g.box(.18, .12, .05, SURF.lampr, .02, { p: [s * .85, 1.4, -2.22] }); gl.box(1.5, .72, .02, SURF.glassf, 0, { p: [0, 2.25, .19] }); this.glassPart(gl, n); }
      this.part(g, 'rollb' + e, n); const d = this.node('drum', n, [0, DRUM.r, z]), q = new Geo(); q.lathe([[.1, -DRUM.w / 2 + .1], [DRUM.r - .06, -DRUM.w / 2 + .1], [DRUM.r - .06, -DRUM.w / 2], [DRUM.r - .012, -DRUM.w / 2], [DRUM.r, -DRUM.w / 2 + .02], [DRUM.r, DRUM.w / 2 - .02], [DRUM.r - .012, DRUM.w / 2], [DRUM.r - .06, DRUM.w / 2], [DRUM.r - .06, DRUM.w / 2 - .1], [.1, DRUM.w / 2 - .1]], 32, { ...SURF.worn, r: .26 }, { r: [0, 0, Math.PI / 2] }, false); for (const s of [-1, 1]) { q.cylX(.24, .1, F, { p: [s * (DRUM.w / 2 - .06), 0, 0] }, 14); for (let i = 0; i < 6; i++) { const a = i * 1.047; q.box(.03, .3, .09, S, .01, { p: [s * (DRUM.w / 2 - .085), Math.cos(a) * .38, Math.sin(a) * .38], r: [a, 0, 0] }); } } this.part(q, 'drum', d); this.drums.push(d);
    }
    this.root.setEnabled(false);
  }
  update(dt: number, c: Ctl) {
    let dr = c.drive; if (dr && this.blocked(Math.sign(dr))) dr = 0; const tv = dr * (dr < 0 ? 4 : 4.2); this.v += clamp(tv - this.v, -7 * dt, 5 * dt); this.steerA = damp(this.steerA, c.steer * .62, 5, dt); const k = this.v * Math.tan(this.steerA) / 2.5; this.yawV = k; this.yaw += k * dt; const d = this.v * dt; this.x += Math.sin(this.yaw) * d; this.z += Math.cos(this.yaw) * d; this.spin += d / DRUM.r; this.travelled += Math.abs(d); for (const q of this.drums) q.rotation.x = this.spin; this.front.rotation.y = this.steerA * .5; this.rear.rotation.y = -this.steerA * .5;
    this.vib = damp(this.vib, Math.abs(this.v) > .35 ? 1 : 0, 6, dt); this.shk += dt * 60; this.hyd = damp(this.hyd, this.vib * .5, 5, dt); this.load = damp(this.load, Math.abs(dr) * .5 + this.vib * .3, 5, dt); this.rpm = damp(this.rpm, .6 + Math.abs(this.v) * .08 + this.vib * .15, 4, dt); this.fuelUse = .12 + this.load * .6; this.settle(dt, 0, 0, 12); this.root.position.y += Math.sin(this.shk) * .006 * this.vib;
    if (Math.random() < dt * (3 + this.load * 12)) { const e = this.toWorld([.6, 1.9, 1], this.front); this.ctx.fx.puffs.smoke(e.x, e.y, e.z, this.load * .5); } void this.fz;
  }
  /** 前後鋼輪中心的地面位置 */
  drumAt(e: 1 | -1, o: { x: number; z: number; yaw: number }) { const a = this.yaw + (e > 0 ? 1 : -1) * this.steerA * .5; o.x = this.x + Math.sin(a) * DRUM.z * e; o.z = this.z + Math.cos(a) * DRUM.z * e; o.yaw = a; return o; }
  cabView() { return { eye: this.toWorld([0, 2.3, -.7]), look: this.toWorld([0, .9, 6]) }; }
}
