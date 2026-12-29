import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector';
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody';
import { PhysicsShapeBox } from '@babylonjs/core/Physics/v2/physicsShape';
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin';
import { Machine, TrackSet, crawl, type Ctl, type Ctx } from './base';
import { Geo, SURF, type V2, type V3 } from '../geo/build';
import { clamp, damp, lerp, wrapPi } from '../core/util';

const LB = 29, FY = 1.75, FZ = 1.35, SL = 3.9;   // 吊臂長、臂根、吊索高
export interface Girder { mesh: Mesh; body: PhysicsBody | null; placed: boolean; mass: number; tx: number; tz: number; ty: number; /** 房屋構件：吊點高、掛點、外框尺寸 */ sl?: number; at?: V3[]; d?: V3 }
export const GIR = { len: 19, h: .95 };

export function makeGirder(ctx: Ctx, mat: any): Mesh {
  const g = new Geo(), G = SURF.girder, L = GIR.len, H = GIR.h; g.box(.46, .05, L, G, .008, { p: [0, H / 2 - .025, 0] }).box(.5, .05, L, G, .008, { p: [0, -H / 2 + .025, 0] }).box(.03, H - .08, L, G, 0, { p: [0, 0, 0] }); for (let i = 0; i <= 12; i++) for (const s of [-1, 1]) g.box(.2, H - .1, .022, G, .004, { p: [s * .11, 0, -L / 2 + .12 + i * (L - .24) / 12] });
  for (const e of [-1, 1]) { g.bolts(Array.from({ length: 8 }, (_, i) => [.03, -.3 + (i % 4) * .2, e * (L / 2 - .3 - (i >> 2) * .14)] as V3), .022, 'x'); g.tube([[0, H / 2, e * 5], [0, H / 2 + .16, e * 5], [0, H / 2 + .16, e * 5.1], [0, H / 2, e * 5.1]], .025, SURF.steel, 5); } const m = g.mesh('girder', ctx.scene, mat); m.rotationQuaternion = Quaternion.Identity(); ctx.cast(m); m.receiveShadows = true; return m;
}

/** 吊物的剛體和碰撞形狀要一起放掉；形狀得先拿出來，剛體一放就找不到了 */
export function unbody(g: Girder) { const s = g.body?.shape; g.body?.dispose(); s?.dispose(); g.body = null; }
interface Rope { i: number; k: number; m: Float32Array; setEnabled(v: boolean): void }
export class Crane extends Machine {
  readonly kind = 'crane'; readonly len = 6; readonly wid = 4.4; track: TrackSet; swing: TransformNode; boom: TransformNode; private ph = { p: 0 }; q = [0, 66 * Math.PI / 180, 18]; qv = [0, 0, 0]; hook = new Vector3(); private hv = new Vector3(); hookM: Mesh; private rope!: Mesh; private rb = new Float32Array(96); private rd = true; ropes: Rope[] = []; pend: Rope[] = []; slings: Rope[] = []; load_: Girder | null = null; tension = 0; ratio = 0; rated = 158; tipping = 0; private tipA = 0; private tipV = 0; fallen = false; wind = new Vector3(); near: Girder | null = null; latchT = 0; onLatch?: (g: Girder) => void; onFall?: () => void; private snd = 0; level = 0; tip = new Vector3(); auto = true; travelY = 9; private lastTip = new Vector3();
  constructor(ctx: Ctx) {
    super(ctx, 'crane'); const O = SURF.orange, K = SURF.charcoal, F = SURF.frame, B = SURF.black, g = new Geo(); TrackSet.frame(g, 1.95, 2.35, .52, .6, .8, .8); g.box(2.6, .45, 2.2, F, .08, { p: [0, .95, 0] }); g.lathe([[.95, 1.1], [.95, 1.32], [.8, 1.34]], 30, SURF.steel, {}); this.part(g, 'cu', this.root); this.track = new TrackSet(this, 1.95, 2.35, .52, .6, .8, this.root); this.swing = this.node('cs', this.root, [0, 0, 0]);
    const b = new Geo(); b.box(3.0, .2, 6.0, F, .05, { p: [0, 1.46, -.9] }); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) b.box(1.42, .4, .85, K, .06, { p: [s * .76, 1.8 + i * .42, -3.45] }); b.prism([[-2.9, 1.56], [-2.9, 3.0], [-2.75, 3.12], [-.2, 3.12], [-.05, 3.0], [-.05, 1.56]], 1.9, O, .07, { p: [.5, 0, 0] }); for (let i = 0; i < 8; i++) b.box(.02, .04, 1.6, B, .005, { p: [1.455, 1.9 + i * .1, -1.5], r: [0, 0, .5] }); b.lathe([[.09, 0], [.09, .55], [.08, .57], [.08, .4]], 12, SURF.rust, { p: [1.0, 3.1, -2.1] }, false);
    for (const z of [.35, 1.0]) { b.cylX(.3, 1.0, SURF.cable, { p: [.35, 1.9, z] }, 20); for (const s of [-1, 1]) b.cylX(.42, .05, O, { p: [.35 + s * .52, 1.9, z] }, 20); }
    for (const s of [-1, 1]) { b.tube([[s * .75, 1.56, .2], [s * .55, 4.6, -2.2], [s * .75, 1.56, -2.9]], .075, O, 8); } b.cylX(.12, 1.3, SURF.steel, { p: [0, 4.6, -2.2] }, 12); for (const s of [-1, 1]) b.box(.12, .5, .5, F, .03, { p: [s * .62, 1.72, FZ] });
    const X0 = -1.62, X1 = -.62, c: V2[] = [[.4, 1.6], [.4, 3.2], [1.75, 3.2], [2.1, 2.4], [2.1, 1.6]]; for (const x of [X0, X1]) b.tube([...c, c[0]].map(p => [x, p[1], p[0]] as V3), .05, K, 7); for (const p of c) b.rod([X0, p[1], p[0]], [X1, p[1], p[0]], .05, K, 7); b.box(1.08, .07, 1.5, O, .03, { p: [-1.12, 3.24, 1.08] }); b.box(1.0, .5, 1.72, O, .05, { p: [-1.12, 1.78, 1.25] }); b.box(1.0, 1.55, .06, O, .03, { p: [-1.12, 2.4, .4] }); b.box(.5, .12, .5, SURF.seat, .05, { p: [-1.12, 2.1, 1.0] }); b.box(.48, .66, .13, SURF.seat, .05, { p: [-1.12, 2.45, .74] }); b.box(.4, .48, .24, SURF.vest, .1, { p: [-1.12, 2.42, .92] }); b.lathe([[0, -.12], [.08, -.1], [.1, 0], [.085, .1], [0, .14]], 10, SURF.skin, { p: [-1.12, 2.82, .98] }, false); b.lathe([[.15, 0], [.13, .03], [.12, .09], [.07, .15], [0, .17]], 12, SURF.white, { p: [-1.12, 2.86, .98] }); this.part(b, 'cb', this.swing);
    const gl = new Geo(), G = SURF.glassf; gl.face([[X0, 2.4, 2.12], [X1, 2.4, 2.12], [X1, 3.17, 1.78], [X0, 3.17, 1.78]], [0, .4, .92], G); gl.face([[X0, 1.95, 2.12], [X1, 1.95, 2.12], [X1, 2.4, 2.12], [X0, 2.4, 2.12]], [0, 0, 1], G); for (const [x, n] of [[X0 - .02, -1], [X1 + .02, 1]]) gl.face([[x, 2.05, .46], [x, 2.05, 2.06], [x, 2.4, 2.06], [x, 3.15, 1.72], [x, 3.15, .46]], [n, 0, 0], G); this.glassPart(gl, this.swing);
    // 桁架吊臂
    this.boom = this.node('cboom', this.swing, [0, FY, FZ]); const l = new Geo(), wd = (z: number) => (z < 3.5 ? lerp(.62, .72, z / 3.5) : z > LB - 3 ? lerp(.72, .25, (z - LB + 3) / 3) : .72), ht = (z: number) => (z < 3.5 ? lerp(.1, .62, z / 3.5) : z > LB - 3 ? lerp(.62, .22, (z - LB + 3) / 3) : .62), st = [0, 3.5]; for (let z = 5; z < LB - 3.2; z += 1.52) st.push(z); st.push(LB - 3, LB - 1.5, LB); const P = (z: number, sx: number, sy: number): V3 => [sx * wd(z), sy * ht(z), z];
    for (let i = 0; i < st.length - 1; i++) { const a = st[i], e = st[i + 1]; for (const sx of [-1, 1]) for (const sy of [-1, 1]) l.rod(P(a, sx, sy), P(e, sx, sy), .055, O, 6); const f = i & 1 ? 1 : -1; for (const s of [-1, 1]) { l.rod(P(a, s, -f), P(e, s, f), .028, O, 4); l.rod(P(a, -f, s), P(e, f, s), .028, O, 4); } if (i % 4 === 1) { for (const s of [-1, 1]) { l.rod(P(a, -1, s), P(a, 1, s), .034, O, 5); l.rod(P(a, s, -1), P(a, s, 1), .034, O, 5); } } }
    for (const x of [-.12, .12]) l.cylX(.34, .07, K, { p: [x, -.12, LB] }, 20, .02); l.cylX(.08, .8, SURF.steel, { p: [0, -.12, LB] }, 10); for (const s of [-1, 1]) l.box(.05, .6, .7, O, .015, { p: [s * .26, -.02, LB - .1] }); l.lathe([[.07, 0], [.07, .14], [.03, .17]], 10, SURF.lampr, { p: [0, .3, LB + .1] }); this.part(l, 'lattice', this.boom);
    const h = new Geo(); for (const x of [-.13, .13]) h.cylX(.26, .08, SURF.yellow, { p: [x, .35, 0] }, 18, .02); h.box(.46, .62, .34, SURF.yellow, .05, { p: [0, .3, 0] }); for (let i = 0; i < 3; i++) h.box(.47, .07, .35, B, .01, { p: [0, .12 + i * .18, 0], r: [0, 0, .5] }); h.lathe([[.07, -.22], [.07, 0]], 10, SURF.steel, {}); const hk: V3[] = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * .5 - i / 10 * Math.PI * 1.45; hk.push([0, -.42 + Math.sin(a) * .16, Math.cos(a) * .16]); } h.tube(hk, .05, SURF.steel, 7); this.hookM = this.part(h, 'hook', this.root); this.hookM.parent = null; this.hookM.rotationQuaternion = Quaternion.Identity();
    { /* 六條鋼索一次畫完 */ const a = new Geo(); a.rod([0, 0, 0], [0, 0, 1], .03, SURF.cable, 5); const m = this.rope = a.mesh('line', ctx.scene, this.mat); m.alwaysSelectAsActiveMesh = true; m.thinInstanceSetBuffer('matrix', this.rb, 16, false); m.setEnabled(false); ctx.cast(m); ctx.scene.onBeforeRenderObservable.add(() => { if (!this.rd) return; this.rd = false; m.setEnabled(this.rb.some(v => v !== 0)); m.thinInstanceBufferUpdated('matrix'); }); } let n = 0; const line = (r: number): Rope => { const i = n++, M = new Float32Array(16); M[15] = 1; return { i, k: r / .03, m: M, setEnabled: v => { if (v) this.rb.set(M, i * 16); else this.rb.fill(0, i * 16, i * 16 + 16); this.rd = true; } }; }; for (let i = 0; i < 2; i++) { this.ropes.push(line(.028)); this.pend.push(line(.032)); this.slings.push(line(.03)); } this.place(0, 0, 0); this.resetArm();
  }
  setLevel(l: number) { this.level = l; this.rated = [158, 205, 260][l]; }
  resetArm(sw = 0) { this.tag = null; this.q = [sw, 66 * Math.PI / 180, 18]; this.qv = [0, 0, 0]; this.load_ = null; this.tipping = this.tipA = this.tipV = 0; this.fallen = false; this.ratio = 0; this.tension = 0; this.settle(1); this.poseArm(); this.hook.copyFrom(this.tip); this.hook.y -= this.q[2]; this.hv.setAll(0); this.lastTip.copyFrom(this.tip); }
  private poseArm() { this.swing.rotation.y = this.q[0]; this.boom.rotation.x = -this.q[1]; this.tip.copyFrom(this.toWorld([0, -.12, LB], this.boom)); this.tip.y -= .1; }
  /** 拆除用短臂。共用履帶、駕駛室、捲揚機和臂頭，拉索仍接在真實滑輪。 */
  wreckPose(angle: number, slew: number) {
    this.swing.rotation.y = slew;
    this.boom.rotation.x = -angle;
    Vector3.TransformCoordinatesFromFloatsToRef(0, -.12, LB, this.boom.computeWorldMatrix(true), this.tip);
    const a = this.swing.computeWorldMatrix(), b = this.boom.getWorldMatrix();
    for (let i = 0; i < 2; i++) {
      const s = i * 2 - 1;
      Vector3.TransformCoordinatesFromFloatsToRef(s * .45, 4.6, -2.2, a, this.hook);
      Vector3.TransformCoordinatesFromFloatsToRef(s * .18, .4, LB - .6, b, this.lastTip);
      this.line(this.pend[i], this.hook, this.lastTip);
    }
    return this.tip;
  }
  /** 樂園使用導引索吊裝，共用臂架與滑輪。 */
  railPose(x:number,y:number,z:number) {
    const dx=x-this.x,dz=z-this.z,a=Math.atan2(dx,dz);
    this.wreckPose(Math.acos(clamp((Math.hypot(dx,dz)-FZ)/LB,0,1)),a-this.yaw);
    this.hookM.position.set(x,y,z);
    Quaternion.RotationYawPitchRollToRef(a,0,0,this.hookM.rotationQuaternion!);
    for(let i=0;i<2;i++){
      const d=(i*2-1)*.12, u=d*Math.cos(a), v=-d*Math.sin(a);
      this.lastTip.set(this.tip.x+u,this.tip.y,this.tip.z+v);
      this.line(this.ropes[i],this.lastTip,this.hook.set(x+u,y+.5,z+v));
    }
    this.hook.set(x,y,z);
  }
  get radius() { return Math.hypot(this.hook.x - this.x, this.hook.z - this.z); }
  attach(g: Girder) { this.load_ = g; if (!g.body) { g.body = new PhysicsBody(g.mesh, PhysicsMotionType.DYNAMIC, false, this.ctx.scene); const s = new PhysicsShapeBox(Vector3.Zero(), Quaternion.Identity(), g.d ? new Vector3(...g.d) : new Vector3(.5, GIR.h, GIR.len), this.ctx.scene); s.material = { friction: .8, restitution: .02 }; g.body.shape = s; const q = g.d, k = g.mass / 7; g.body.setMassProperties({ mass: g.mass, inertia: q ? new Vector3(k * (q[1] ** 2 + q[2] ** 2), k * (q[0] ** 2 + q[2] ** 2), k * (q[0] ** 2 + q[1] ** 2)) : new Vector3(g.mass * 26, g.mass * 26, g.mass * .4) }); g.body.setAngularDamping(.5); g.body.setLinearDamping(.04); } this.latchT = 0; this.ctx.sfx('clank', 1, .7); this.onLatch?.(g); }
  release() { const g = this.load_; this.load_ = null; return g; }
  pivotOf(g: Girder) { return g.mesh.position.add(new Vector3(0, g.sl ?? SL, 0).applyRotationQuaternion(g.mesh.rotationQuaternion!)); }
  static hang(g: Girder) { return new Vector3(g.mesh.position.x, g.mesh.position.y + (g.sl ?? SL), g.mesh.position.z); }
  /** T：吊鉤水平目標；ty：吊鉤高度目標 */
  update(dt: number, ctl: Ctl, T: { x: number; z: number; hy: number } | null, real: boolean, stabilize=false) {
    if (this.tipping > 0) return this.fall(dt);
    crawl(this, this.track, ctl.drive * .5, ctl.steer * .6, dt, 1, .4, this.ph); const want = [0, 0, 0], ld = !!this.load_, quick = !ld && !real, vm = [ld ? real ? Math.min(.24, 3.4 / Math.max(6, this.radius)) : Math.min(.36, 5.6 / Math.max(6, this.radius)) : quick ? .48 : .34, ld ? real ? .07 : .095 : quick ? .17 : .115, quick ? 4.4 : 3.4]; const D = Math.PI / 180;
    if (real) { want[0] = ctl.a * vm[0]; want[1] = -ctl.b * vm[1]; want[2] = -ctl.c * vm[2]; }
    else if (T) { const a = this.yaw + this.q[0], R = FZ + LB * Math.cos(this.q[1]), dx = T.x - this.tip.x + Math.sin(a) * R, dz = T.z - this.tip.z + Math.cos(a) * R, /* 車身受力會前傾，臂尖偏多少就補多少 */ r = clamp(Math.hypot(dx, dz), 6, 27.5), sw = wrapPi(Math.atan2(dx, dz) - this.yaw), lf = Math.acos(clamp((r - FZ) / LB, 0, 1)); const e0 = wrapPi(sw - this.q[0]), e1 = lf - this.q[1]; want[0] = Math.sign(e0) * Math.min(vm[0], Math.sqrt(2 * (quick ? .14 : .06) * Math.abs(e0)), Math.abs(e0) * 1.3); want[1] = Math.sign(e1) * Math.min(vm[1], Math.sqrt(2 * (quick ? .08 : .03) * Math.abs(e1)), Math.abs(e1) * 1.3); const e2 = (this.tip.y - T.hy) - this.q[2]; want[2] = clamp(e2 * 1.1, -vm[2], vm[2]); }
    const tau = ld ? real ? [.8, 1, 2.4] : [1.1, 1.2, 2.6] : quick ? [2.8, 3, 3.6] : [1.5, 1.8, 3]; for (let i = 0; i < 3; i++) { this.qv[i] = damp(this.qv[i], want[i], tau[i], dt); this.q[i] += this.qv[i] * dt; } this.q[0] = wrapPi(this.q[0]); this.q[1] = clamp(this.q[1], 18 * D, 80 * D); this.q[2] = clamp(this.q[2], 2.2, 40);
    const lean = this.ratio * .012; const k = Math.cos(this.q[0]), s0 = Math.sin(this.q[0]); this.settle(dt, -lean * 90 * k, -lean * 90 * s0, 8); this.poseArm(); this.pend2(dt, real);
    const hn = this.toWorld([0, 4.6, -2.2], this.swing), bt = this.toWorld([0, .4, LB - .6], this.boom), ax = this.swing.getDirection(new Vector3(1, 0, 0)); for (let i = 0; i < 2; i++) { const o = ax.scale((i * 2 - 1) * .3); this.line(this.pend[i], hn.add(o.scale(1.5)), bt.add(o.scale(.6))); this.line(this.ropes[i], this.tip.add(o.scale(.4)), this.hook.add(o.scale(.4)).add(new Vector3(0, .5, 0))); }
    this.ratio = damp(this.ratio, (this.tension / 9810) * this.radius / this.rated, 5, dt); this.snd -= dt; if (this.ratio > 1.0) { this.tipA += dt * (this.ratio - .97) * 3; if (stabilize) this.tipA=0; else if (this.tipA > 1) { this.tipping = .001; this.tipV = .03; this.ctx.sfx('creak', 1); } if (this.snd < 0) { this.snd = .7; this.ctx.sfx('creak', .6); } } else this.tipA = Math.max(0, this.tipA - dt * .6);
    this.hyd = damp(this.hyd, clamp(Math.abs(this.qv[0]) / vm[0] * .4 + Math.abs(this.qv[2]) / vm[2] * .8 + Math.abs(this.qv[1]) / vm[1] * .5), 6, dt); this.load = damp(this.load, clamp(this.hyd * .5 + (this.load_ ? .15 : 0)), 5, dt); this.rpm = damp(this.rpm, .8 + this.hyd * .15 - this.load * .1, 4, dt); this.fuelUse = .3 + this.load; if (Math.random() < dt * (4 + this.load * 20)) { const e = this.toWorld([1, 3.75, -2.1], this.swing); this.ctx.fx.puffs.smoke(e.x, e.y, e.z, this.load); }
  }
  /** 快到位時，地上的人用繩子把吊著的東西穩住、拉正：[x, z, 力道] */ tag: [number, number, number] | null = null;
  /** 地上的人伸手把吊鉤牽過來 */
  pull(x: number, z: number, k: number) { const H = this.hook, dx = x - H.x, dz = z - H.z, d = Math.hypot(dx, dz), u = Math.min(k, .09 / Math.max(d, .01)); H.x += dx * u; H.z += dz * u; this.hv.x *= 1 - k; this.hv.z *= 1 - k; }
  private line(r: Rope, a: Vector3, b: Vector3) { const B = r.m, k = r.k, dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, h = Math.hypot(dx, dz), l = Math.hypot(h, dy) || .01, sy = h > 1e-6 ? dx / h : 0, cy = h > 1e-6 ? dz / h : 1, sp = dy / l, cp = h / l; B[0] = cy * k; B[2] = -sy * k; B[4] = -sp * sy * k; B[5] = cp * k; B[6] = -sp * cy * k; B[8] = dx; B[9] = dy; B[10] = dz; B[12] = a.x; B[13] = a.y; B[14] = a.z; r.setEnabled(true); }
  private pend2(dt: number, real: boolean) {
    const g = this.load_, R = this.q[2], tv = this.tip.subtract(this.lastTip).scale(1 / Math.max(dt, .001)); this.lastTip.copyFrom(this.tip);
    if (!g || !g.body) {
      const H = this.hook; this.hv.y -= 9.81 * dt; const vh = this.hv; const dm = Math.exp(-(real ? .25 : 3.4) * dt); vh.x = tv.x + (vh.x - tv.x) * dm; vh.z = tv.z + (vh.z - tv.z) * dm; H.addInPlace(vh.scale(dt)); const d = H.subtract(this.tip), l = d.length(); if (l > R) { const n = d.scale(1 / l); H.copyFrom(this.tip.add(n.scale(R))); const vr = Vector3.Dot(vh, n) + this.qv[2] * -1; if (vr > 0) vh.subtractInPlace(n.scale(vr)); } const gy = this.ctx.ter.groundAt(H.x, H.z) + .75; if (H.y < gy) { H.y = gy; vh.scaleInPlace(.5); } this.tension = 400 * 9.8; for (const s of this.slings) s.setEnabled(false);
    } else {
      const P = this.pivotOf(g), d = P.subtract(this.tip), l = d.length(), n = d.scale(1 / l), v = g.body.getLinearVelocity(), w = g.body.getAngularVelocity(), arm = P.subtract(g.mesh.position), pv = v.add(Vector3.Cross(w, arm)); const st = l - R, K = g.mass * 260, C = g.mass * 11, vr = Vector3.Dot(pv.subtract(tv), n) - this.qv[2]; let F = st > 0 ? Math.max(0, K * st + C * vr) : 0; F = Math.min(F, g.mass * 40); this.tension = damp(this.tension, F + 4000, 12, dt); g.body.applyImpulse(n.scale(-F * dt), P);
      const dv = real ? .10 : .8; g.body.applyImpulse(new Vector3((tv.x - v.x) * g.mass * dv + this.wind.x * 1500, 0, (tv.z - v.z) * g.mass * dv + this.wind.z * 1500).scale(dt), g.mesh.position);
      if (this.tag && !real) { const [x, z, k] = this.tag, m = g.mass * dt * k; g.body.applyImpulse(new Vector3((clamp(x - g.mesh.position.x, -1.5, 1.5) * 1.3 - v.x * 1.7) * m, 0, (clamp(z - g.mesh.position.z, -1.5, 1.5) * 1.3 - v.z * 1.7) * m), g.mesh.position); }
      const e = g.mesh.rotationQuaternion!.toEulerAngles(), yw = Math.abs(wrapPi(e.y)) > Math.PI / 2 ? wrapPi(e.y - Math.PI) : wrapPi(e.y); const I = g.d ? g.mass / 7 * (g.d[0] ** 2 + g.d[2] ** 2) : g.mass * 26; g.body.applyAngularImpulse(new Vector3(0, (-yw * .5 - w.y * 1.0) * I * dt * (real ? .7 : 1.4), 0));   // 地面人員拉導引繩，讓梁保持順向
      this.hook.copyFrom(P); this.hook.y += .5; this.hv.copyFrom(pv); for (let i = 0; i < 2; i++) this.line(this.slings[i], this.hook.add(new Vector3(0, -.55, 0)), Vector3.TransformCoordinates(g.at ? new Vector3(...g.at[i]) : new Vector3(0, GIR.h / 2 + .16, (i * 2 - 1) * 5.05), g.mesh.computeWorldMatrix(true)));
    }
    this.hookM.position.copyFrom(this.hook); const dir = this.tip.subtract(this.hook), y = Math.atan2(dir.x, dir.z); void y; Quaternion.RotationYawPitchRollToRef(this.yaw + this.q[0], 0, 0, this.hookM.rotationQuaternion!);
  }
  /** 過載：整台往吊臂方向翻倒 */
  private fall(dt: number) {
    if (this.fallen) return; this.tipV += (.25 + 1.1 * Math.sin(this.tipping + .15)) * dt; this.tipping += this.tipV * dt; const a = this.yaw + this.q[0], d = new Vector3(Math.sin(a), 0, Math.cos(a)), ax = new Vector3(d.z, 0, -d.x), r = 2.5, piv = new Vector3(this.x + d.x * r, this.y, this.z + d.z * r), q = Quaternion.RotationAxis(ax, this.tipping); const o = new Vector3(this.x, this.y, this.z).subtract(piv).applyRotationQuaternion(q); this.root.position.copyFrom(piv.add(o)); this.root.rotationQuaternion = q.multiply(Quaternion.RotationYawPitchRoll(this.yaw, 0, 0)); this.poseArm();
    if (this.load_) { this.load_ = null; } this.hook.y = Math.max(this.ctx.ter.groundAt(this.hook.x, this.hook.z) + .6, this.hook.y - 6 * dt); this.hookM.position.copyFrom(this.hook); for (const m of [...this.slings, ...this.ropes, ...this.pend]) m.setEnabled(false);
    if (this.tip.y < this.ctx.ter.groundAt(this.tip.x, this.tip.z) + .4 || this.tipping > 1.25) { this.fallen = true; this.ctx.sfx('crash', 1); for (let i = 0; i < 18; i++) { const k = i / 18, p = Vector3.Lerp(this.root.position, this.tip, k); this.ctx.fx.puffs.dust(p.x, this.ctx.ter.groundAt(p.x, p.z) + .4, p.z, 2.4, .5); } this.onFall?.(); }
  }
  setVisible(v: boolean) { this.root.setEnabled(v); for (const m of [this.hookM, ...this.ropes, ...this.pend, ...this.slings]) m.setEnabled(v); if (v) for (const s of this.slings) s.setEnabled(!!this.load_); }
  cabView() { return { eye: this.toWorld([-1.12, 2.95, 1.2], this.swing), look: this.toWorld([-.4, 6, 14], this.swing) }; }
}
