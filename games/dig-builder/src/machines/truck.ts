import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { Matrix, Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Machine, type Ctl, type Ctx } from './base';
import { Geo, SURF, type Surf, type V2, type V3 } from '../geo/build';
import { clamp, damp, hash2, wrapPi } from '../core/util';
import type { Catcher } from '../world/soilfx';

const BX = 9, BZ = 21, BW = 2.2, BL = 5.1, HINGE: V3 = [0, 1.32, -3.75], FLOOR = .2;
export function wheelGeo(r: number, w: number, hub: Surf, dual = false, lite = false) {
  const g = new Geo(), t = SURF.rubber; const tyre = (x: number, ww: number) => { const h = ww / 2; g.lathe([[r * .58, -h * .8], [r * .8, -h], [r * .95, -h * .92], [r, -h * .7], [r, h * .7], [r * .95, h * .92], [r * .8, h], [r * .58, h * .8]], lite ? 16 : 24, t, { p: [x, 0, 0], r: [0, 0, Math.PI / 2] }, false); for (let i = 0; i < (lite ? 0 : 26); i++) { const a = i / 26 * 6.283; for (const s of [-1, 1]) g.box(ww * .42, .03, r * .13, t, 0, { p: [x + s * ww * .24, Math.cos(a + s * .06) * (r + .004), Math.sin(a + s * .06) * (r + .004)], r: [a + s * .06, s * .25, 0] }); } };
  if (dual) { tyre(-w * .27, w * .48); tyre(w * .27, w * .48); } else tyre(0, w);
  g.lathe([[r * .6, w * .32], [r * .56, w * .1], [r * .3, w * (dual ? -.05 : .18)], [r * .28, w * .34], [r * .16, w * .4], [0, w * .4]], lite ? 12 : 20, hub, { r: [0, 0, -Math.PI / 2] }, false); g.lathe([[r * .6, -w * .3], [r * .5, 0], [0, 0]], 16, SURF.frame, { r: [0, 0, -Math.PI / 2] }, false); if (!lite) g.bolts(Array.from({ length: 10 }, (_, i) => [w * (dual ? .02 : .2), Math.cos(i * .628) * r * .42, Math.sin(i * .628) * r * .42] as V3), .024, 'x'); return g;
}

export function truckFront(g: Geo, gl: Geo, C: Surf) {
  const F = SURF.frame, K = SURF.black;
    for (const s of [-1, 1]) { g.box(.12, .3, 7.6, F, .02, { p: [s * .45, .95, -.1] }); g.box(.5, .42, 1.1, s > 0 ? SURF.steel : F, .08, { p: [s * .92, .82, .75] }); g.box(.05, .62, .5, K, .01, { p: [s * 1.0, .62, -3.95] }); g.box(.62, .05, 2.75, K, .02, { p: [s * .95, 1.22, -2.27] }); for (let i = 0; i < 2; i++) g.box(.28, .1, .06, i ? SURF.lampa : SURF.lampr, .015, { p: [s * (.62 + i * .3), 1.02, -4.06] }); }
    g.box(2.3, .16, .1, F, .02, { p: [0, .72, -4.0] }); for (const z of [2.7, -1.6, -2.95]) { g.cylX(.09, 1.9, F, { p: [0, .53, z] }, 10); g.lathe([[.05, -.24], [.22, -.1], [.22, .1], [.05, .24]], 12, F, { p: [0, .53, z], r: [0, 0, Math.PI / 2] }); } g.cylZ(.05, 3.6, SURF.steel, { p: [0, .72, .4] }, 8);
    // 車頭（平頭式，圓角輪廓）
    g.prism([[2.05, 1.02], [2.05, 2.95], [2.2, 3.08], [3.55, 3.08], [3.74, 2.96], [3.94, 1.95], [3.98, 1.1], [3.9, .98], [3.32, .98], [3.2, 1.28], [2.95, 1.45], [2.5, 1.45], [2.2, 1.28], [2.12, 1.02]], 2.36, C, .09, {}, C, .4);
    g.box(2.38, .34, .28, F, .06, { p: [0, .78, 3.9] }); g.box(1.6, .52, .06, K, .03, { p: [0, 1.42, 3.965], r: [-.04, 0, 0] }); for (let i = 0; i < 4; i++) g.box(1.5, .03, .05, SURF.steel, .008, { p: [0, 1.25 + i * .115, 3.995] }); for (const s of [-1, 1]) { g.box(.34, .2, .08, SURF.lampw, .04, { p: [s * .93, .84, 4.03] }); g.box(.12, .16, .07, SURF.lampa, .03, { p: [s * 1.12, 1.2, 3.93] }); g.tube([[s * 1.15, 2.75, 3.72], [s * 1.42, 2.7, 3.85], [s * 1.42, 2.1, 3.85]], .018, K, 5); g.box(.06, .52, .22, K, .03, { p: [s * 1.44, 2.35, 3.84] }); g.box(.1, .06, .35, K, .02, { p: [s * 1.12, .66, 2.75] }); }
    // 車窗嵌黑
    g.at().face([[-1.05, 2.05, 3.945], [1.05, 2.05, 3.945], [1.0, 2.9, 3.775], [-1.0, 2.9, 3.775]], [0, .2, .98], K); for (const s of [-1, 1]) { g.at().face([[s * 1.187, 2.05, 2.5], [s * 1.187, 2.05, 3.72], [s * 1.187, 2.85, 3.58], [s * 1.187, 2.85, 2.5]], [s, 0, 0], K); g.box(.02, .04, .2, K, .006, { p: [s * 1.19, 1.85, 2.55] }); g.box(.012, 1.7, .015, K, .002, { p: [s * 1.182, 1.95, 2.42] }); } g.box(2.1, .12, .3, C, .04, { p: [0, 3.14, 3.3] }); for (const x of [-.8, 0, .8]) g.box(.16, .06, .03, SURF.lampa, .01, { p: [x, 3.16, 3.46] }); g.box(.03, .5, .03, K, .005, { p: [-.3, 2.3, 3.93], r: [.2, 0, -.9] }); g.box(.03, .5, .03, K, .005, { p: [.5, 2.3, 3.93], r: [.2, 0, -.9] });
    g.lathe([[.08, 0], [.08, 1.9], [.07, 1.92], [.07, 1.6]], 12, SURF.steel, { p: [.95, 1.2, 1.78] }, false); gl.at().face([[-1.03, 2.07, 3.955], [1.03, 2.07, 3.955], [.98, 2.88, 3.785], [-.98, 2.88, 3.785]], [0, .2, .98], SURF.glassf);
}

export class Truck extends Machine implements Catcher {
  readonly kind = 'truck'; readonly len = 6.4; readonly wid = 2.3; bed: TransformNode; tilt = 0; tiltV = 0; wheels: Mesh[] = []; private wpos: [number, number, number, boolean][] = []; private spin = 0; steerA = 0; ram: Mesh[] = [];
  cells = new Float32Array(BX * BZ); cap = 10; soilMesh: Mesh; private sp = new Float32Array((BX + 2) * (BZ + 2) * 3); private sn = new Float32Array((BX + 2) * (BZ + 2) * 3); private ind: number[] = []; dirty = true; private inv = new Matrix(); private tail!: Mesh; private lastPitchV = 0; path: V2[] | null = null; reverse = false; dumpWanted = false; auto = false; onOut?: (v: number) => void; braking = false; private ph = 0;
  constructor(ctx: Ctx, color: Surf = SURF.blue) {
    super(ctx, 'truck'); const F = SURF.frame, C = color; const g = new Geo();
    const gl = new Geo(); truckFront(g, gl, C); this.part(g, 'truckb', this.root); this.glassPart(gl, this.root);
    // 車斗
    this.bed = this.node('bed', this.root, HINGE); const b = new Geo(), w = BW / 2 + .06, H = 1.12; b.box(BW + .1, .08, BL + .1, C, .01, { p: [0, FLOOR - .05, BL / 2] }); for (const s of [-1, 1]) { b.box(.07, H, BL + .1, C, .015, { p: [s * w, FLOOR + H / 2 - .05, BL / 2] }); b.box(.16, .1, BL + .16, C, .025, { p: [s * (w + .03), FLOOR + H - .06, BL / 2] }); for (let i = 0; i < 7; i++) b.prism([[-.06, 0], [.06, 0], [.04, H - .1], [-.04, H - .1]], .09, C, .012, { p: [s * (w + .07), FLOOR, .35 + i * .74] }); b.box(.12, .22, BL - .2, F, .02, { p: [s * .45, FLOOR - .18, BL / 2] }); }
    b.box(BW + .2, H + .32, .08, C, .015, { p: [0, FLOOR + H / 2 + .1, BL + .05] }); b.prism([[BL + .05, FLOOR + H + .22], [BL + 1.25, FLOOR + H + .5], [BL + 1.25, FLOOR + H + .58], [BL + .05, FLOOR + H + .34]], BW + .2, C, .015); this.part(b, 'bedm', this.bed);
    const t = new Geo(); t.box(BW + .16, H * .93, .07, C, .015, { p: [0, -H * .47, 0] }); for (const x of [-.7, 0, .7]) t.box(.1, H * .86, .06, C, .015, { p: [x, -H * .47, -.05] }); t.cylX(.05, BW + .3, SURF.steel, { p: [0, 0, 0] }, 10); this.tail = this.part(t, 'tail', this.bed); this.tail.position.set(0, FLOOR + H * .93, -.03);
    for (let i = 0; i < 2; i++) { const r = new Geo(); if (!i) { r.lathe([[.13, 0], [.13, 1.2]], 14, SURF.yellow, { r: [Math.PI / 2, 0, 0] }); } else r.lathe([[.085, 0], [.085, 1.5]], 14, SURF.chrome, { r: [Math.PI / 2, 0, 0] }); this.ram.push(this.part(r, 'ram' + i, this.root)); }
    // 車輪
    const fw = wheelGeo(.53, .32, SURF.steel).mesh('wheel', ctx.scene, this.mat), rw = wheelGeo(.53, .66, SURF.steel, true).mesh('wheeld', ctx.scene, this.mat); this.wpos = [[-1.0, .53, 2.7, true], [1.0, .53, 2.7, true], [-.88, .53, -1.6, false], [.88, .53, -1.6, false], [-.88, .53, -2.95, false], [.88, .53, -2.95, false]];
    for (const [m, n] of [[fw, 2], [rw, 4]] as [Mesh, number][]) { m.parent = this.root; m.receiveShadows = true; if (m === fw) ctx.cast(m); m.thinInstanceSetBuffer('matrix', new Float32Array(16 * n), 16, false); m.alwaysSelectAsActiveMesh = true; this.wheels.push(m); } { /* 後輪用簡單外形投影，畫面上看不到它 */ const m = wheelGeo(.53, .66, SURF.steel, true, true).mesh('wheels', ctx.scene, this.mat); m.layerMask = 0x20000000; m.parent = this.root; ctx.cast(m); m.thinInstanceSetBuffer('matrix', new Float32Array(64), 16, false); m.alwaysSelectAsActiveMesh = true; this.wheels.push(m); }
    this.soilMesh = new Mesh('bedsoil', ctx.scene); const vd = new VertexData(), uv: number[] = []; const X = BX + 2, Z = BZ + 2; for (let j = 0; j < Z; j++) for (let i = 0; i < X; i++) uv.push(i / X * 1.1, j / Z * 2.4); for (let j = 0; j < Z - 1; j++) for (let i = 0; i < X - 1; i++) { const a = j * X + i; this.ind.push(a, a + 1, a + X, a + 1, a + X + 1, a + X); } vd.positions = this.sp; vd.normals = this.sn; vd.indices = this.ind; vd.uvs = uv; vd.applyToMesh(this.soilMesh, true); this.soilMesh.material = ctx.dirt; this.soilMesh.parent = this.bed; this.soilMesh.receiveShadows = true; this.soilMesh.alwaysSelectAsActiveMesh = true; this.soilMesh.isPickable = false; this.soilMesh.setEnabled(false); this.updateWheels();
  }
  private volume = -1;
  private settledTilt = -1;
  get vol() { if (this.volume >= 0) return this.volume; const C = this.cells; let s = 0; for (let i = 0; i < C.length; i++) s += C[i]; return this.volume = s * (BW / BX) * (BL / BZ); }
  setFill(v: number) { this.volume = this.settledTilt = -1; const A = (BW / BX) * (BL / BZ); let w = 0; const k = new Float32Array(BX * BZ); for (let j = 0; j < BZ; j++) for (let i = 0; i < BX; i++) { const a = (i - 4) / 5, b = (j - 10) / 12, q = Math.max(.25, 1.1 - a * a * .8 - b * b) * (.9 + .2 * hash2(i, j)); k[j * BX + i] = q; w += q; } for (let i = 0; i < k.length; i++) this.cells[i] = v / A * k[i] / w; this.dirty = true; }
  catchClod(x: number, y: number, z: number, vol: number) {
    const dx = x - this.x, dz = z - this.z; if (dx * dx + dz * dz > 30 || y < this.y + 1 || y > this.y + 5 || this.tilt > .25) return false; const m = this.inv.m, lx = x * m[0] + y * m[4] + z * m[8] + m[12], ly = x * m[1] + y * m[5] + z * m[9] + m[13], lz = x * m[2] + y * m[6] + z * m[10] + m[14];
    if (Math.abs(lx) > BW / 2 || lz < 0 || lz > BL || ly < 0) return false; const i = clamp((lx / BW + .5) * BX | 0, 0, BX - 1), j = clamp(lz / BL * BZ | 0, 0, BZ - 1), k = j * BX + i; if (ly > FLOOR + this.cells[k] + .08) return false; const A = (BW / BX) * (BL / BZ); this.volume = this.settledTilt = -1; this.cells[k] += vol / A * .4; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const ii = clamp(i + a, 0, BX - 1), jj = clamp(j + b, 0, BZ - 1); this.cells[jj * BX + ii] += vol / A * .15; } this.dirty = true; if (vol > .01) this.rockV += vol * 1.5 * Math.sign(lx || 1); return true;
  }
  private rockV = 0; private hitV = 0;
  /** 一斗土砸進來，車身往下一沉 */ thump(v: number) { this.hitV = v; }
  private relaxBed(dt: number) {
    if (this.tilt <= .5) {
      this.pouring = false;
      if (this.tilt === this.settledTilt || !this.vol) return;
    }
    this.volume = this.settledTilt = -1;
    const c = this.cells, tl = Math.sin(this.tilt) / Math.cos(this.tilt), cz = BL / BZ, cx = BW / BX; let mv = 0; const lim = .62; for (let it = 0; it < 2; it++) for (let j = 0; j < BZ; j++) for (let i = 0; i < BX; i++) { const a = j * BX + i; if (i < BX - 1) { const d = c[a] - c[a + 1], e = Math.abs(d) - lim * cx; if (e > 0) { const m = Math.min(e * .3, d > 0 ? c[a] : c[a + 1]) * Math.sign(d); c[a] -= m; c[a + 1] += m; mv += Math.abs(m); } } if (j < BZ - 1) { const d = c[a + BX] - c[a] + tl * cz, e = Math.abs(d) - lim * cz; if (e > 0) { const m = Math.min(e * (.3 + this.tilt * .5), d > 0 ? c[a + BX] : c[a]) * Math.sign(d); c[a + BX] -= m; c[a] += m; mv += Math.abs(m); } } }
    if (!mv && this.tilt <= .5) this.settledTilt = this.tilt;
    if (mv > .004) this.dirty = true;
    if (this.tilt > .5) { const k = clamp((this.tilt - .5) * 5 * dt * 3); let out = 0; for (let i = 0; i < BX; i++) for (let j = 0; j < 3; j++) { const m = c[j * BX + i] * k * (1 - j * .28); c[j * BX + i] -= m; out += m; } out *= cx * cz; if (out > .001) { this.dirty = true; if (this.vol < .12) { c.fill(0); this.volume = 0; } const p = this.toWorld([0, FLOOR + .1, -.15], this.bed), s = Math.sin(this.yaw), q = Math.cos(this.yaw); this.pend += out; while (this.pend > .03) { const v = Math.min(this.pend, .16); this.pend -= v; const o = (Math.random() - .5) * 1.7; this.ctx.fx.pour(p.x + q * o, p.y, p.z - s * o, v, .5, -s * 1.1, -.8, -q * 1.1); } this.onOut?.(out); if (Math.random() < dt * 12) this.ctx.fx.puffs.dust(p.x, p.y - .6, p.z, 1.3, .3 * (1 - this.ctx.ter.soil.wet)); if (!this.pouring) { this.pouring = true; this.ctx.sfx('dump', 1); } } } else this.pouring = false;
  }
  private pend = 0; pouring = false;
  private rebuild() {
    this.dirty = false; const X = BX + 2, Z = BZ + 2, P = this.sp; let any = 0; for (let j = 0; j < Z; j++) for (let i = 0; i < X; i++) { const ii = clamp(i - 1, 0, BX - 1), jj = clamp(j - 1, 0, BZ - 1), h = this.cells[jj * BX + ii], k = (j * X + i) * 3; any = Math.max(any, h); P[k] = clamp((i - .5) / BX, 0, 1) * BW - BW / 2; P[k + 1] = FLOOR - .02 + h + (h > .05 ? (hash2(i * 3, j * 5) - .5) * .09 : 0); P[k + 2] = clamp((j - .5) / BZ, 0, 1) * BL; }
    VertexData.ComputeNormals(P, this.ind, this.sn); this.soilMesh.updateVerticesData('position', P); this.soilMesh.updateVerticesData('normal', this.sn); this.soilMesh.setEnabled(any > .03);
  }
  /** 不自己開、被人推著走時，輪子照樣轉 */
  turnBy(d: number) { this.spin += d / .5; this.updateWheels(); }
  private wheelMatrix = Matrix.Identity();
  private updateWheels() { for (let g = 0, w = 0; g < 2; g++) { const m = this.wheels[g], n = g ? 4 : 2, b = (m as any)._thinInstanceDataStorage.matrixData as Float32Array; for (let i = 0; i < n; i++, w++) { const [x, y, z, st] = this.wpos[w]; Matrix.RotationYawPitchRollToRef((st ? this.steerA : 0) + (x < 0 ? Math.PI : 0), this.spin * (x < 0 ? -1 : 1), 0, this.wheelMatrix); this.wheelMatrix.setTranslationFromFloats(x, y, z).copyToArray(b, i * 16); } m.thinInstanceBufferUpdated('matrix'); if (g) { const s = this.wheels[2]; ((s as any)._thinInstanceDataStorage.matrixData as Float32Array).set(b); s.thinInstanceBufferUpdated('matrix'); } } }
  private stuck = 0; private ramTilt = -1;
  follow(p: V2[], reverse = false) { this.stuck = 0; this.path = p.slice(); this.reverse = reverse; if (this.auto) while (this.path.length > 1 && (Math.sin(this.yaw) * (this.path[0][0] - this.x) + Math.cos(this.yaw) * (this.path[0][1] - this.z)) * (reverse ? -1 : 1) < 0) this.path.shift(); /* 路點在背後就跳過，不然會一直繞圈 */ }
  private pilot(): Ctl {
    const c: Ctl = { drive: 0, steer: 0, a: 0, b: 0, c: 0, d: 0, act: false }; const p = this.path; if (!p || !p.length) { this.path = null; return c; } let [tx, tz] = p[0]; let d = Math.hypot(tx - this.x, tz - this.z); while (p.length > 1 && d < 3.4) { p.shift(); [tx, tz] = p[0]; d = Math.hypot(tx - this.x, tz - this.z); } const f = Math.sin(this.yaw) * (tx - this.x) + Math.cos(this.yaw) * (tz - this.z); if (p.length === 1 && (d < .5 || (this.reverse ? f > 0 : f < 0) && d < 2.5)) { this.path = null; return c; }
    const a = wrapPi(Math.atan2(tx - this.x, tz - this.z) - this.yaw + (this.reverse ? Math.PI : 0)); c.steer = clamp((this.reverse ? -a : a) * 1.8, -1, 1); const v = Math.min(1, .3 + (p.length > 1 ? 1 : d * .16)) * (1 - Math.abs(c.steer) * .35); c.drive = (this.reverse ? -.75 : 1) * v; return c;
  }
  update(dt: number, ctl: Ctl) {
    if (this.path) { ctl = this.pilot(); this.stuck = Math.abs(this.v) < .06 ? this.stuck + dt : 0; if (this.stuck > 5) { this.path = null; this.stuck = 0; } } const full = clamp(this.vol / this.cap), mud = this.ctx.ter.mud(this.x, this.z) * (Math.abs(this.x) < 3 && this.ctx.ter.mission >= 3 ? 0 : 1); let dr = ctl.drive; if (dr && this.blocked(Math.sign(dr))) dr = 0; if (this.tilt > .12) dr *= .35;
    const go = this.auto && !!this.path, vmax = (dr < 0 ? go ? 7.5 : 4 : go ? 10 : 7.5) * /* 自己去倒土時開快一點，不讓人乾等 */ (1 - .3 * full) * (1 - .55 * mud), tgt = dr * vmax, acc = (dr && Math.sign(dr) === Math.sign(this.v || dr) ? 2.7 * (1 - .4 * full) * (1 - Math.sin(this.pitch) * Math.sign(dr) * 1.4) : 5.5); this.braking = Math.abs(tgt) < Math.abs(this.v) - .1; const ov = this.v; this.v += clamp(tgt - this.v, -acc * dt, acc * dt); const a = (this.v - ov) / Math.max(dt, .001);
    const ms = .58 / (1 + Math.abs(this.v) * .07); this.steerA = damp(this.steerA, ctl.steer * ms, 4.5, dt); this.yawV = this.v * Math.tan(this.steerA) / 5.0; this.yaw += this.yawV * dt; const d = this.v * dt; this.x += Math.sin(this.yaw) * d; this.z += Math.cos(this.yaw) * d; this.spin += d / .53; this.travelled += Math.abs(d); this.ph += Math.abs(d);
    if (this.ph > .14) { this.ph = 0; const s = Math.sin(this.yaw), c = Math.cos(this.yaw); for (const z of [2.7, -2.4]) for (const x of [-.95, .95]) { const wx = this.x + c * x + s * z, wz = this.z - s * x + c * z; this.ctx.ter.stamp(wx, wz, this.yaw, z > 0 ? .15 : .3, .12, this.travelled, (.24 + .3 * full + .5 * mud), true); this.ctx.ter.soil.press(wx, wz, .3, .003 + .03 * mud); if (mud < .25 && Math.abs(this.v) > 1.2 && Math.random() < .5) this.ctx.fx.puffs.dust(wx, this.ctx.ter.groundAt(wx, wz) + .25, wz, 1 + Math.abs(this.v) * .2, .12 + Math.min(.16, Math.abs(this.v) * .03)); if (mud > .4 && Math.random() < .4) this.ctx.fx.puffs.add(wx, this.y + .3, wz, -s * 1.5 + Math.random() - .5, 1.6, -c * 1.5 + Math.random() - .5, .3, .4, .4, .6, [.28, .2, .13], -9.8); } }
    if (Math.abs(d) > 1e-5 || Math.abs(this.steerA) > .001) this.updateWheels();
    const tw = ctl.act || this.dumpWanted ? .88 : 0; this.tiltV = damp(this.tiltV, clamp((tw - this.tilt) * 3, -.34, .3), 3, dt); this.tilt = clamp(this.tilt + this.tiltV * dt, 0, .9); this.bed.rotation.x = -this.tilt; this.tail.rotation.x = this.tilt > .12 ? this.tilt + (this.pouring ? .4 : 0) : 0;
    if (this.ramTilt !== this.tilt) {
      const show = this.tilt > .01;
      if (this.ramTilt < 0 || show !== (this.ramTilt > .01)) for (const m of this.ram) m.setEnabled(show);
      this.ramTilt = this.tilt;
      if (show) {
        const y = HINGE[1] + 4.6 * Math.sin(this.tilt) - .08, z = HINGE[2] + 4.6 * Math.cos(this.tilt);
        const len = Math.hypot(y - .95, z - .9), [a, b] = this.ram;
        a.position.set(0, .95, .9); b.position.set(0, y, z);
        a.rotation.x = -Math.atan2(y - .95, z - .9); b.rotation.x = -Math.atan2(.95 - y, .9 - z);
        a.scaling.z = Math.min(1, len / 1.25); b.scaling.z = len / 1.6;
      }
    }
    this.relaxBed(dt); if (this.dirty) this.rebuild(); this.rockV = damp(this.rockV, 0, 6, dt); if (this.hitV > .01) { this.y -= this.hitV * dt * .9; this.hitV = damp(this.hitV, 0, 7, dt); }
    this.hyd = damp(this.hyd, clamp(Math.abs(this.tiltV) * 3.5), 8, dt); this.load = damp(this.load, clamp((dr && !this.braking ? .3 + .4 * full : .04) + this.hyd * .35 + mud * Math.abs(dr) * .4), 5, dt); this.rpm = damp(this.rpm, .55 + Math.min(.6, Math.abs(this.v) * .09) + this.load * .1, 4, dt); this.fuelUse = .15 + this.load; this.settle(dt, a * .32 - this.hitV * 3.2, this.yawV * this.v * .8 + this.rockV * 2, 11); this.bed.computeWorldMatrix(true).invertToRef(this.inv); void this.lastPitchV;
    if (Math.random() < dt * (3 + this.load * 18)) { const e = this.toWorld([.95, 3.2, 1.78]); this.ctx.fx.puffs.smoke(e.x, e.y, e.z, this.load * .8); } this.ctx.ter.soil.surcharge.push({ x: this.x, z: this.z, r: 3.4 });
  }
  rearWorld() { return this.toWorld([0, 0, -4.6]); }
  bedCenter() { return this.toWorld([0, FLOOR, 2.5], this.bed); }
  bedTop() { return this.y + 2.65; }
  cabView() { return { eye: this.toWorld([-.5, 2.55, 3.2]), look: this.toWorld([-.35, 1.2, 12]) }; }
}
