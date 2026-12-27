import { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import '@babylonjs/core/Meshes/thinInstanceMesh';
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Terrain } from '../world/terrain';
import type { SoilFX } from '../world/soilfx';
import type { PaintPlugin } from '../geo/machineMat';
import { Geo, SURF, type V2 } from '../geo/build';
import { clamp, damp } from '../core/util';

export interface Ctx { scene: Scene; ter: Terrain; fx: SoilFX; paint: () => { mat: PBRMaterial; plugin: PaintPlugin }; glass: PBRMaterial; dirt: PBRMaterial; cast: (m: Mesh) => void; sfx: (name: string, v?: number, pitch?: number) => void }
/** 操作輸入：-1..1 */
export interface Ctl { drive: number; steer: number; a: number; b: number; c: number; d: number; act: boolean }
export const noCtl = (): Ctl => ({ drive: 0, steer: 0, a: 0, b: 0, c: 0, d: 0, act: false });

/** 目前工地可以開到的範圍；low＝低於這個高度不下去 */
const SP = new Float64Array(30), AT = new Float64Array(3);
export const bounds = { x0: -30.5, x1: 30.5, z0: -38, z1: 30, low: -1.7 };

export abstract class Machine {
  root: TransformNode; x = 0; z = 0; yaw = 0; v = 0; yawV = 0; pitch = 0; roll = 0; y = 0; private pv = 0; private rv = 0;
  mat: PBRMaterial; plugin: PaintPlugin; load = 0; rpm = 0; hyd = 0; fuelUse = 0; engineOn = true; travelled = 0;
  abstract readonly kind: string; abstract readonly len: number; abstract readonly wid: number;
  constructor(readonly ctx: Ctx, name: string) { this.root = new TransformNode(name, ctx.scene); this.root.rotationQuaternion = Quaternion.Identity(); const p = ctx.paint(); this.mat = p.mat; this.plugin = p.plugin; }
  part(g: Geo, name: string, parent: TransformNode, cast = true) { const m = g.mesh(name, this.ctx.scene, this.mat); m.parent = parent; if (cast) this.ctx.cast(m); m.receiveShadows = true; return m; }
  glassPart(g: Geo, parent: TransformNode) { const m = g.mesh('glass', this.ctx.scene, this.ctx.glass); m.parent = parent; m.alphaIndex = 5; return m; }
  node(name: string, parent: TransformNode, p: [number, number, number]) { const n = new TransformNode(name, this.ctx.scene); n.parent = parent; n.position.set(...p); return n; }
  place(x: number, z: number, yaw: number) { this.x = x; this.z = z; this.yaw = yaw; this.v = 0; this.yawV = 0; this.settle(1); }
  /** 依接地點擬合姿態，帶彈簧 */
  settle(dt: number, kickP = 0, kickR = 0, soft = 9) {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), L = this.len / 2, W = this.wid / 2; let sum = 0, f = 0, r = 0, ff = 0, rr = 0, top = -1e9, n = 0; const P = SP;
    for (let i = -2; i <= 2; i++) for (let j = -1; j < 2; j += 2) { const a = i / 2 * L, b = j * W, h = this.ctx.ter.groundAt(this.x + s * a + c * b, this.z + c * a - s * b); P[n++] = a; P[n++] = b; P[n++] = h; sum += h; f += a * h; r += b * h; ff += a * a; rr += b * b; }
    let y = sum / 10; const kp = f / ff, kr = r / rr; for (let i = 0; i < 30; i += 3) top = Math.max(top, P[i + 2] - (y + kp * P[i] + kr * P[i + 1])); y += Math.max(0, top - .12) * .6;   // 硬點撐住，不讓車體陷進地裡
    const tp = Math.atan(kp), tr = Math.atan(kr);
    if (dt >= 1) { this.y = y; this.pitch = tp; this.roll = tr; this.pv = this.rv = 0; }
    else { this.y = damp(this.y, y, soft * 1.4, dt); this.pv += ((tp - this.pitch) * 90 - this.pv * 11 + kickP) * dt; this.rv += ((tr - this.roll) * 90 - this.rv * 11 + kickR) * dt; this.pitch += this.pv * dt; this.roll += this.rv * dt; }
    this.root.position.set(this.x, this.y, this.z); Quaternion.RotationYawPitchRollToRef(this.yaw, -this.pitch, this.roll, this.root.rotationQuaternion!); this.plugin.mudY = this.y;
  }
  forwardSlope() { return this.pitch; }
  /** 前方是否太陡 */
  blocked(dir: number) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), L = this.len / 2; const h0 = this.ctx.ter.groundAt(this.x, this.z), a = this.x + s * dir * (L + .5), b = this.z + c * dir * (L + .5), h1 = this.ctx.ter.groundAt(a, b); return Math.abs(h1 - h0) / (L + .5) > .62 || !(this as any).path && (a > bounds.x1 || a < bounds.x0 || b > bounds.z1 || b < bounds.z0) || (h1 < bounds.low && h1 < h0); }
  toWorld(v: [number, number, number], n: TransformNode = this.root) { return Vector3.TransformCoordinatesFromFloatsToRef(v[0], v[1], v[2], n.computeWorldMatrix(true), new Vector3()); }
  dispose() { this.root.dispose(false, false); this.mat.dispose(); }
}

/** 履帶：一節節鐵板沿封閉曲線跑，跟著實際移動距離轉，不會打滑 */
export class TrackSet {
  mesh: Mesh; n: number; private buf: Float32Array; private per: number; off = [0, 0];
  constructor(m: Machine, readonly gauge: number, readonly hz: number, readonly r: number, readonly cy: number, w: number, parent: TransformNode) {
    this.per = 4 * hz + 2 * Math.PI * r; this.n = Math.round(this.per / .2); const L = this.per / this.n, g = new Geo(); g.box(w, .035, L * .96, SURF.track, 0).box(w, .055, .028, SURF.worn, 0, { p: [0, .04, L * .33] }).box(w, .04, .024, SURF.worn, 0, { p: [0, .034, -L * .05] }).box(.16, .05, L * .9, SURF.track, 0, { p: [0, -.04, 0] });
    this.mesh = m.part(g, 'shoes', parent, false); this.buf = new Float32Array(this.n * 2 * 16); this.mesh.thinInstanceSetBuffer('matrix', this.buf, 16, false); this.mesh.alwaysSelectAsActiveMesh = true; this.update();
  }
  /** 沿履帶走 s 公尺的位置：寫到 AT（z、y、轉角），不產生新陣列 */
  at(s: number) {
    const { hz, r, cy, per } = this; s = ((s % per) + per) % per; const A = 2 * hz, B = Math.PI * r;
    if (s < A) { AT[0] = -hz + s; AT[1] = cy - r; AT[2] = Math.PI; return; }   // 底部往前
    s -= A; if (s < B) { const a = -Math.PI / 2 + s / r; AT[0] = hz + Math.cos(a) * r; AT[1] = cy + Math.sin(a) * r; AT[2] = Math.PI - s / r; return; }
    s -= B; if (s < A) { AT[0] = hz - s; AT[1] = cy + r - .035 * Math.sin(s / A * Math.PI) - .012 * Math.sin(s / A * Math.PI * 3); AT[2] = 0; return; }
    s -= A; const a = Math.PI / 2 + s / r; AT[0] = -hz + Math.cos(a) * r; AT[1] = cy + Math.sin(a) * r; AT[2] = -s / r;
  }
  /** 走的時候隔一格送一次就夠，看不出差別 */ private skip = false; roll() { this.skip = !this.skip; if (!this.skip) this.update(); }
  update() {
    let o = 0; const M = this.buf; for (let k = 0; k < 2; k++) for (let i = 0; i < this.n; i++) { this.at(i / this.n * this.per - this.off[k]); const z = AT[0], y = AT[1], a = AT[2], c = Math.cos(a), s = Math.sin(a); M[o] = 1; M[o + 1] = M[o + 2] = M[o + 3] = 0; M[o + 4] = 0; M[o + 5] = c; M[o + 6] = s; M[o + 7] = 0; M[o + 8] = 0; M[o + 9] = -s; M[o + 10] = c; M[o + 11] = 0; M[o + 12] = k ? this.gauge : -this.gauge; M[o + 13] = y; M[o + 14] = z; M[o + 15] = 1; o += 16; }
    this.mesh.thinInstanceBufferUpdated('matrix');
  }
  /** 履帶架、驅動輪、支重輪的靜態幾何 */
  static frame(g: Geo, gauge: number, hz: number, r: number, cy: number, w: number, inner: number) {
    for (const s of [-1, 1]) { const x = s * gauge; const pr: V2[] = [[-hz, cy - .16], [-hz + .1, cy + .16], [hz - .1, cy + .16], [hz, cy - .16], [hz - .4, cy - r * .55], [-hz + .4, cy - r * .55]]; g.prism(pr, w * .42, SURF.frame, .03, { p: [x, 0, 0] });
      for (const e of [-1, 1]) { g.cylX(r - .05, w * .34, SURF.track, { p: [x, cy, e * hz] }, 20, .04); g.cylX(r * .55, w * .62, e < 0 ? SURF.charcoal : SURF.frame, { p: [x, cy, e * hz] }, 14, .03); g.bolts(Array.from({ length: 8 }, (_, i) => [x + s * w * .32, cy + Math.cos(i * .785) * r * .38, e * hz + Math.sin(i * .785) * r * .38]), .028, 'x'); }
      const n = Math.round(hz * 2 / .42); for (let i = 0; i < n; i++) g.cylX(.13, w * .6, SURF.frame, { p: [x, cy - r + .17, -hz + .45 + i * (2 * hz - .9) / (n - 1)] }, 10, .03); for (const q of [-.4, .4]) g.cylX(.09, w * .5, SURF.frame, { p: [x, cy + r - .16, q * hz] }, 10);
      if (inner) g.box(gauge - inner, .3, hz * .9, SURF.frame, .05, { p: [s * (inner + gauge) / 2, cy + .1, 0] }); }
  }
}
/** 履帶車的移動：左右履帶差速 */
export function crawl(m: Machine, t: TrackSet, drive: number, steer: number, dt: number, vmax: number, hw: number, phase: { p: number }) {
  const mud = m.ctx.ter.mud(m.x, m.z), gr = 1 - clamp(Math.sin(m.pitch) * Math.sign(drive) * 1.4, -.3, .8); if (drive && m.blocked(Math.sign(drive))) drive = 0;
  const tv = drive * vmax * gr * (1 - mud * .45), ty = steer * .62 * (1 - mud * .3); m.v = damp(m.v, tv, 3.2, dt); m.yawV = damp(m.yawV, ty, 4, dt);
  m.yaw += m.yawV * dt; const d = m.v * dt; m.x += Math.sin(m.yaw) * d; m.z += Math.cos(m.yaw) * d; const a = d + m.yawV * dt * t.gauge, b = d - m.yawV * dt * t.gauge; t.off[0] += a; t.off[1] += b; m.travelled += Math.max(Math.abs(a), Math.abs(b)); phase.p += Math.max(Math.abs(a), Math.abs(b));
  if (phase.p > .11) { phase.p = 0; const s = Math.sin(m.yaw), c = Math.cos(m.yaw); for (const [k, off] of [[-1, t.off[0]], [1, t.off[1]]]) for (const e of [-1, 1]) { const x = m.x + c * k * t.gauge + s * e * t.hz * .92, z = m.z - s * k * t.gauge + c * e * t.hz * .92; m.ctx.ter.stamp(x, z, m.yaw, hw, .16, off + e * t.hz, .42 + .5 * mud); m.ctx.ter.soil.press(x, z, hw, .004 + .03 * mud); if (mud < .3 && Math.random() < .35) m.ctx.fx.puffs.dust(x, m.ctx.ter.groundAt(x, z) + .1, z, .7, .13); } }
  if (Math.abs(a) + Math.abs(b) > 1e-5) t.roll();
}
