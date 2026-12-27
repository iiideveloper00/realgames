import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Machine, type Ctx } from './base';
import { Geo, SURF, type V2, type V3 } from '../geo/build';
import { HULL, hull } from '../world/vessel';
import { clamp, damp, smooth, wrapPi } from '../core/util';
import { swell } from '../world/sea';

const LB = 16.5, FOOT: V3 = [0, 3.05, 1.35];
/** 桁架吊臂：四根主桿加斜撐，沿 +z */
export function lattice(g: Geo, L: number, w0: number, w1: number, s = SURF.yellow, bay = 1.35) {
  const n = Math.round(L / bay), W = (t: number) => (t < .12 ? w0 + (w1 - w0) * t / .12 : t > .86 ? w1 + (.16 - w1) * (t - .86) / .14 : w1), P = (i: number, a: number, b: number): V3 => { const t = i / n, w = W(t) / 2; return [a * w, b * w, t * L]; };
  for (let i = 0; i < n; i++) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as V2[]) { g.rod(P(i, a, b), P(i + 1, a, b), .055, s, 6); const [c, d] = a * b > 0 ? [-a, b] : [a, -b]; g.rod(P(i, a, b), P(i + 1, c, d), .026, s, 4); if (i) g.rod(P(i, a, b), P(i, c, d), .026, s, 4); }
}
type Phase = 'hover' | 'drop' | 'bite' | 'lift' | 'swing' | 'dump' | 'back';
/** 抓斗式挖泥船：吊臂、鋼索、蚌殼抓斗。手指指哪裡就往哪裡抓一斗，倒進旁邊的泥駁 */
export class Dredger extends Machine {
  readonly kind = 'dredger'; readonly len = 13; readonly wid = 7; house: TransformNode; boom: TransformNode; grab: TransformNode; private jaws: TransformNode[] = []; private lines: Mesh[] = []; hook: TransformNode; sling: Mesh;
  yawB = 1.2; private yv = 0; rad = 9; gy = 4; open = 1; phase: Phase = 'hover'; private t = 0; aim: { x: number; z: number } | null = null; private at_ = { x: 0, z: 0 }; load_ = 0; fill = 0; drip = 0; /** 泥駁在哪 */ dumpAt = { x: -2, z: 4.6 }; /** 吊沉船時改用吊鉤 */ hooked = false; private wasUp = true; private spin = 0;
  onBite?: (x: number, z: number) => number; onDump?: (v: number) => void; mud!: Mesh; barge: TransformNode; readonly tip = new Vector3(); readonly g = new Vector3();
  constructor(ctx: Ctx) {
    super(ctx, 'dredger'); const Y = SURF.yellow, F = SURF.frame, K = SURF.charcoal;
    { // 船體：方頭平底、甲板絞機、定位樁、輪胎防碰墊
      const g = new Geo(); g.prism([[-6.5, .9], [-6.5, -.2], [-5.6, -.9], [5.6, -.9], [6.5, -.2], [6.5, .9]], 7, HULL.black, .06, {}, HULL.red, .3); g.box(7.06, .1, 13.06, HULL.grey, .02, { p: [0, .93, 0] }); g.box(6.7, .02, 12.7, SURF.rust, 0, { p: [0, .985, 0] }); for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) g.lathe([[.2, -.12], [.45, -.14], [.5, 0], [.45, .14], [.2, .12]], 10, SURF.rubber, { p: [s * 3.62, .45, -4.8 + i * 2.4], r: [0, 0, Math.PI / 2] }, false); for (const z of [-5.6, 5.6]) { g.lathe([[.3, -5], [.3, 5.4]], 12, SURF.steel, { p: [s * 2.95, 1, z] }); g.box(1, .9, 1, Y, .05, { p: [s * 2.95, 1.4, z] }); g.cylX(.14, .5, F, { p: [s * 2.3, 1.15, z] }, 8); } for (let i = 0; i < 7; i++) { const z = -4.6 + i * 1.5; g.rod([s * 3.35, 1, z], [s * 3.35, 1.95, z], .024, SURF.white, 4); if (i < 6) for (const y of [1.5, 1.95]) g.rod([s * 3.35, y, z], [s * 3.35, y, z + 1.5], .02, SURF.white, 4); } }
      g.lathe([[1.55, .95], [1.55, 1.5], [1.35, 1.62]], 22, F); g.box(2.1, 2, 2.3, HULL.white, .06, { p: [-1.5, 1.98, -4.7] }); for (let i = 0; i < 3; i++) g.box(.5, .55, .04, SURF.black, .02, { p: [-2.1 + i * .62, 2.35, -3.54] }); g.box(2.3, .1, 2.5, HULL.orange, .03, { p: [-1.5, 3.03, -4.7] }); g.cylX(.42, 1.3, K, { p: [1.6, 1.5, -5] }, 14); g.cylX(.3, 1.35, SURF.cable, { p: [1.6, 1.5, -5] }, 14); g.box(.4, .4, .4, SURF.lampr, .05, { p: [-.5, 3.3, -4.7] }); this.part(g, 'dredgeb', this.root); }
    this.house = this.node('dh', this.root, [0, 1.62, 0]); { const g = new Geo(), gl = new Geo(); g.prism([[-2.7, .1], [-2.9, .5], [-2.9, 1.95], [-2.4, 2.3], [.9, 2.3], [1.25, 2], [1.25, .1]], 2.7, Y, .07); g.box(2.74, .5, 1.1, K, .06, { p: [0, .5, -2.55] }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) g.box(.03, .05, 1.2, K, 0, { p: [s * 1.36, .8 + i * .17, -1.5] }); g.box(1.1, 1.9, 1.7, Y, .06, { p: [-1.55, 1.15, 1.35] }); g.box(1.02, 1, .06, SURF.black, .03, { p: [-1.55, 1.5, 2.21] }); g.box(.05, .95, 1.3, SURF.black, .03, { p: [-2.11, 1.5, 1.35] }); gl.box(.98, .96, .02, SURF.glassf, 0, { p: [-1.55, 1.5, 2.25] }); for (const s of [-1, 1]) { g.rod([s * .7, 2.2, -.5], [s * .22, 4.6, -1.9], .08, Y, 6); g.rod([s * .7, 2.2, -2.6], [s * .22, 4.6, -1.9], .06, Y, 6); } g.cylX(.2, .7, K, { p: [0, 4.6, -1.9] }, 10); g.lathe([[.11, 2.3], [.11, 3.1], [.09, 3.12]], 8, F, { p: [.9, 0, -1.9] }); this.part(g, 'dredgeh', this.house); this.glassPart(gl, this.house); }
    this.boom = this.node('dbm', this.house, [0, FOOT[1] - 1.62, FOOT[2]]); { const g = new Geo(); lattice(g, LB, .5, .95); g.cylX(.34, .5, K, { p: [0, 0, LB] }, 14); this.part(g, 'lattice', this.boom); }
    this.grab = this.node('grab', this.root, [0, 0, 0]); this.grab.parent = null; { const g = new Geo(); g.box(1.5, .3, .5, Y, .05, { p: [0, 1.55, 0] }); g.cylX(.28, 1.1, K, { p: [0, 1.85, 0] }, 14); g.box(1.9, .24, .36, K, .04, { p: [0, .72, 0] }); for (const s of [-1, 1]) for (const e of [-1, 1]) g.rod([s * .6, 1.5, 0], [s * .78, .55, e * .82], .06, Y, 6); this.part(g, 'grabh', this.grab);
      for (const e of [-1, 1]) { const n = this.node('jaw', this.grab, [0, .72, 0]), b = new Geo(); const pr: V2[] = [[0, .1], [e * .95, -.05], [e * 1.25, -.45], [e * .95, -1.05], [e * .1, -1.32], [0, -1.25]]; b.prism(pr, 2.1, SURF.steel, .04); b.prism([[0, .12], [e * 1.0, -.02], [e * .9, -.16], [0, -.06]], 2.2, Y, .03); for (let i = 0; i < 5; i++) b.box(.16, .34, .1, SURF.worn, .03, { p: [-.84 + i * .42, -1.34, e * .1], r: [e * .3, 0, 0] }); this.part(b, 'jaw', n); this.jaws.push(n); } }
    this.hook = this.node('dhook', this.grab, [0, 0, 0]); { const g = new Geo(); g.box(.6, .7, .4, Y, .06, { p: [0, 1.6, 0] }); g.cylX(.3, .3, K, { p: [0, 1.75, 0] }, 14); g.tube([[0, 1.3, 0], [0, 1.05, 0], [.16, .88, 0], [.12, .7, 0], [-.08, .72, 0]], .07, SURF.steel, 7); const m = this.part(g, 'dhook', this.hook); void m; this.hook.setEnabled(false); }
    { const g = new Geo(); for (const [x, z] of [[-.8, -2.6], [.8, -2.6], [-.8, 2.2], [.8, 2.2]] as V2[]) g.rod([0, 0, 0], [x, -3.4, z], .03, SURF.cable, 5); this.sling = this.part(g, 'dsling', this.root); this.sling.parent = null; this.sling.setEnabled(false); }
    for (let i = 0; i < 4; i++) { const g = new Geo(); g.rod([0, 0, 0], [0, 0, 1], i < 2 ? .028 : .022, SURF.cable, 5); this.lines.push(this.part(g, 'dline', this.root, i < 2)); this.lines[i].parent = null; }
    // 泥駁：開口的駁船，泥面會越堆越高
    this.barge = this.node('hopper', this.root, [0, 0, 0]); this.barge.parent = null; { const g = new Geo(), st = [-7, -6, 0, 6, 7].map((z, i) => ({ z, w: [i % 4 ? 2.1 : 1.6, i % 4 ? 2.4 : 2, 2.45], y: [i % 4 ? -.7 : -.1, 0, 1.25] })); hull(g, st, l => (l ? HULL.teal : HULL.red), SURF.rust); for (const s of [-1, 1]) { g.box(.18, .75, 9.6, HULL.teal, .03, { p: [s * 1.85, 1.35, 0] }); g.box(3.6, .75, .18, HULL.teal, .03, { p: [0, 1.35, s * 4.8] }); } g.box(3.5, .05, 9.4, SURF.rust, 0, { p: [0, .99, 0] }); g.box(1.3, 1.3, 1.1, HULL.white, .06, { p: [0, 1.7, -6] }); g.box(1, .5, .04, SURF.black, .02, { p: [0, 1.95, -5.44] }); this.part(g, 'hopperb', this.barge); const m = new Geo(), n = 10, k = 5, H = (i: number, j: number) => .75 * (1 - ((i / k - .5) * 1.7) ** 2) * (1 - ((j / n - .5) * 1.75) ** 2) + .07 * Math.sin(i * 2.7 + j * 4.1); for (let j = 0; j < n; j++) for (let i = 0; i < k; i++) { const v = (a: number, b: number) => m.vert([(a / k - .5) * 3.44, H(a, b), (b / n - .5) * 9.3], [(H(a - 1, b) - H(a + 1, b)) * .7, 1, (H(a, b - 1) - H(a, b + 1)) * .5], { c: [.062, .047, .033], m: 0, r: .42, w: 0 }); m.quad(v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)); } this.mud = this.part(m, 'hopperm', this.barge, false); this.mud.setEnabled(false); }
    this.pose(); this.setVisible(false);
  }
  setVisible(v: boolean) { this.root.setEnabled(v); this.grab.setEnabled(v); this.barge.setEnabled(v); for (const l of this.lines) l.setEnabled(v); if (!v) this.sling.setEnabled(false); }
  override place(x: number, z: number, yaw: number) { this.x = x; this.z = z; this.yaw = yaw; this.root.position.set(x, 0, z); this.root.rotationQuaternion = null; this.root.rotation.set(0, yaw, 0); this.phase = 'hover'; this.load_ = 0; this.aim = null; this.t = 0; }
  rig(hook: boolean) { this.hooked = hook; this.hook.setEnabled(hook); for (const j of this.jaws) j.setEnabled(!hook); this.grab.getChildMeshes(true).forEach(m => m.setEnabled(!hook)); this.hook.setEnabled(hook); }
  setFill(v: number) { this.fill = clamp(v); this.mud.setEnabled(v > .01); this.mud.position.y = .72 + this.fill * .62; }
  get busy() { return this.phase !== 'hover' && this.phase !== 'back'; }
  /** 把吊臂轉到能構到 (x,z) */
  private reach(x: number, z: number, dt: number, sp = 1) {
    const dx = x - this.x, dz = z - this.z, want = wrapPi(Math.atan2(dx, dz) - this.yaw), d = wrapPi(want - this.yawB), r = clamp(Math.hypot(dx, dz), 5, 15.6), tv = clamp(d * 2.6, -1.15 * sp, 1.15 * sp); this.yv = damp(this.yv, tv, 6, dt); this.yawB = wrapPi(this.yawB + this.yv * dt); this.rad += clamp((r - this.rad) * 2.4, -5.5 * sp, 5.5 * sp) * dt; return Math.abs(d) < .05 && Math.abs(r - this.rad) < .3;
  }
  private bed(x: number, z: number) { return this.ctx.ter.groundAt(x, z); }
  update(dt: number) {
    const D = this, p = this.phase; this.t += dt; let hy = 0; const tgt = this.aim, A = this.at_;
    if (!this.hooked) {
      if (p === 'hover' || p === 'back') { if (tgt) { const ok = this.reach(tgt.x, tgt.z, dt, 1.25); this.gy = damp(this.gy, 3.4, 4, dt); this.open = damp(this.open, 1, 6, dt); hy = .5; if (ok && this.open > .9) { A.x = tgt.x; A.z = tgt.z; this.aim = null; this.go('drop'); } } else { this.gy = damp(this.gy, 4 + .1 * Math.sin(this.t * 1.3), 3, dt); this.yv = damp(this.yv, 0, 4, dt); if (p === 'back') this.phase = 'hover'; } }
      else if (p === 'drop') { this.reach(A.x, A.z, dt, .3); const b = this.bed(A.x, A.z) + 1.0; this.vy = Math.min(9, this.vy + dt * 16) * (this.gy < .4 ? .93 : 1); this.gy -= Math.max(2.4, this.vy) * dt; if (this.gy < .6 && this.wasUp) { this.wasUp = false; this.splash(1); this.ctx.sfx('splash', .8); } if (this.gy <= b) { this.gy = b; this.ctx.sfx('thud', .6, .8); this.go('bite'); } }
      else if (p === 'bite') { hy = 1; this.open = clamp(1 - smooth(0, .55, this.t)); this.gy = damp(this.gy, this.bed(A.x, A.z) + .75, 3, dt); if (this.t > .6) { this.load_ = this.onBite?.(A.x, A.z) ?? 0; this.go('lift'); } }
      else if (p === 'lift') { hy = .8; this.gy += Math.min(5.5, 1.5 + this.t * 5) * dt; if (this.gy > .9 && !this.wasUp) { this.wasUp = true; this.splash(1.3); this.drip = 2.2; this.ctx.sfx('splash', .6, 1.3); } if (this.gy > 3.1) this.go('swing'); }
      else if (p === 'swing') { hy = .6; this.gy = damp(this.gy, 4.1, 3, dt); if (this.reach(this.dumpAt.x, this.dumpAt.z, dt, 1.2)) this.go('dump'); }
      else if (p === 'dump') { hy = .7; this.open = smooth(0, .4, this.t); if (this.t < .7 && this.load_ > .05) { this.ctx.fx.pour(this.g.x, this.g.y - .5, this.g.z, .35, .9, 0, -1.6, 0); if (Math.random() < .5) this.ctx.fx.puffs.add(this.g.x + Math.random() - .5, this.g.y - .8, this.g.z + Math.random() - .5, 0, -2, 0, .3, .4, .6, .5, [.12, .09, .06], -8); } if (this.t > .32 && this.load_) { this.onDump?.(this.load_); this.load_ = 0; this.ctx.sfx('dump', .7, .8); } if (this.t > .75) this.go('back'); }
    }
    this.drip = Math.max(0, this.drip - dt); if (this.drip > 0 && this.gy > .3) for (let i = 0; i < 3; i++) this.ctx.fx.puffs.splash(this.g.x + (Math.random() - .5) * 1.7, this.g.y - .5 - Math.random() * .8, this.g.z + (Math.random() - .5) * 1.7, 0, -1, 0, .3 * Math.min(1, this.drip), .5);
    this.hyd = damp(this.hyd, hy, 6, dt); this.load = damp(this.load, p === 'bite' || p === 'lift' ? .85 : hy * .5, 5, dt); this.rpm = damp(this.rpm, .55 + this.load * .4, 4, dt); this.fuelUse = .2 + this.load; this.pose(); void D;
  }
  private vy = 0; go(p: Phase) { this.phase = p; this.t = 0; this.vy = 0; }
  private splash(k: number) { const { x, z } = this.g; for (let i = 0; i < 16; i++) { const a = i * .39, s = 1.2 + Math.random() * 1.6; this.ctx.fx.puffs.splash(x + Math.cos(a) * .8, .1, z + Math.sin(a) * .8, Math.cos(a) * s, (2 + Math.random() * 2.6) * k, Math.sin(a) * s, .55 * k, .8); } }
  private a = new Vector3(); private b = new Vector3();
  /** 吊臂、鋼索、抓斗、泥駁都照現在的角度擺好 */
  pose() {
    const T = this.ctx ? performance.now() / 1000 : 0, y0 = swell(this.x, this.z, T) - this.load * .05; this.root.position.y = y0; this.root.rotation.z = .006 * Math.sin(T * .8); this.house.rotation.y = this.yawB; const L = this.rad - FOOT[2], th = Math.acos(clamp(L / LB, -.2, .98)); this.boom.rotation.x = -th; const s = Math.sin(this.yaw + this.yawB), c = Math.cos(this.yaw + this.yawB), ty = y0 + FOOT[1] + Math.sin(th) * LB; this.tip.set(this.x + s * this.rad, ty, this.z + c * this.rad); this.g.set(this.tip.x, this.gy, this.tip.z);
    this.grab.position.copyFrom(this.g); this.grab.rotation.y = this.yaw + this.yawB * .4 + 1.2; const o = this.open * .78; this.jaws[0].rotation.x = o; this.jaws[1].rotation.x = -o;
    const cx = Math.cos(this.grab.rotation.y) * .4, cz = -Math.sin(this.grab.rotation.y) * .4; for (let i = 0; i < 4; i++) { const m = this.lines[i]; if (i < 2) { const k = i ? 1 : -1; this.a.set(this.tip.x + cx * k * .5, ty, this.tip.z + cz * k * .5); this.b.set(this.g.x + cx * k, this.g.y + 1.9, this.g.z + cz * k); } else { const k = i === 2 ? .22 : -.22, h = y0 + 1.62 + 4.6, bx = this.x - s * 1.9, bz = this.z - c * 1.9; this.a.set(bx + c * k, h, bz - s * k); this.b.set(this.tip.x + c * k * .6, ty + .1, this.tip.z - s * k * .6); } const dx = this.b.x - this.a.x, dy = this.b.y - this.a.y, dz = this.b.z - this.a.z, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; m.position.copyFrom(this.a); m.scaling.z = l; m.rotation.y = Math.atan2(dx, dz); m.rotation.x = -Math.asin(clamp(dy / l, -1, 1)); }
    this.barge.position.set(this.dumpAt.x, swell(this.dumpAt.x, this.dumpAt.z, T + 1) - this.fill * .35, this.dumpAt.z); this.barge.rotation.y = Math.PI / 2; void this.spin;
  }
  cabView() { return { eye: this.toWorld([-1.55, 1.7, 1.6], this.house), look: this.toWorld([-1.2, -.6, 9], this.house) }; }
}
