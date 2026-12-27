import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Machine, type Ctx } from './base';
import { truckFront, wheelGeo } from './truck';
import { Geo, SURF, type V3 } from '../geo/build';
import { clamp, damp, wrapPi } from '../core/util';
import type { Terrain } from '../world/terrain';

/** 混凝土壓送車：三節臂，拖著出料口走 */
export class Pump extends Machine {
  readonly kind = 'pump'; readonly len = 6.4; readonly wid = 2.3; swing: TransformNode; arms: TransformNode[] = []; private a = [1.2, -1.2, -.4]; private sw = 0; private L = [7.2, 6.6, 4.2]; hoseM: Mesh[] = []; nozzle = new Vector3(); private nv = new Vector3(); flow = 0; /** 每秒幾立方 */ rate = 1.45; concrete: Concrete | null = null; onPour?: (v: number) => void;
  constructor(ctx: Ctx) {
    super(ctx, 'pump'); const g = new Geo(), gl = new Geo(), W = SURF.white, F = SURF.frame, R = SURF.red; truckFront(g, gl, W); for (const [x, z, d] of [[1, 2.7, 0], [.88, -1.6, 1], [.88, -2.95, 1]]) for (const s of [-1, 1]) { const w = wheelGeo(.53, d ? .66 : .32, SURF.steel, !!d); const o = g.pos.length / 3; for (let i = 0; i < w.pos.length; i += 3) { g.pos.push(s * w.pos[i] + s * x, w.pos[i + 1] + .53, w.pos[i + 2] + z); g.nor.push(s * w.nor[i], w.nor[i + 1], w.nor[i + 2]); } g.col.push(...w.col); g.mr.push(...w.mr); for (let i = 0; i < w.ind.length; i += 3) s > 0 ? g.ind.push(o + w.ind[i], o + w.ind[i + 1], o + w.ind[i + 2]) : g.ind.push(o + w.ind[i], o + w.ind[i + 2], o + w.ind[i + 1]); }
    g.box(2.2, .5, 1.5, R, .06, { p: [0, 1.4, 1.1] }); g.box(1.9, .7, 2.7, W, .08, { p: [0, 1.55, -1.7] }); g.prism([[-4.3, 1.0], [-4.5, 1.75], [-3.3, 1.75], [-3.5, 1.0]], 1.7, R, .04); g.box(1.5, .04, .95, SURF.concrete2, .01, { p: [0, 1.7, -3.9] }); for (const s of [-1, 1]) for (const z of [1.5, -3.2]) { g.box(1.5, .2, .24, F, .03, { p: [s * 1.7, 1.0, z] }); g.box(.16, 1.0, .16, SURF.steel, .02, { p: [s * 2.4, .55, z] }); g.box(.6, .07, .6, F, .02, { p: [s * 2.4, .06, z] }); } g.lathe([[.45, 1.6], [.42, 2.3], [.3, 2.4]], 20, F, { p: [0, 0, 1.1] }); this.part(g, 'pumpb', this.root); this.glassPart(gl, this.root);
    this.swing = this.node('ps', this.root, [0, 2.4, 1.1]); const h = [.36, .3, .22]; for (let i = 0; i < 3; i++) { const n = this.node('pa' + i, this.swing, [0, 0, 0]), b = new Geo(), l = this.L[i]; b.prism([[-.2, -h[i] * .5], [-.2, h[i] * .5], [l * .5, h[i] * .62], [l + .15, h[i] * .32], [l + .15, -h[i] * .32], [l * .5, -h[i] * .62]], .26 - i * .04, i & 1 ? W : R, .025); b.cylX(.13, .4, SURF.steel, { p: [0, 0, 0] }, 12); const x = .26; b.tube([[x, .05, .1], [x, h[i] * .5, l * .5], [x, .05, l - .1]], .065, SURF.steel, 8); for (const k of [.2, .5, .8]) b.cylZ(.085, .07, F, { p: [x, .05 + h[i] * .45 * (1 - Math.abs(k - .5) * 2), l * k] }, 10); if (i < 2) b.tube([[0, h[i] * .7, l * .55], [0, h[i] * .75, l * .9]], .05, SURF.chrome, 8); this.part(b, 'arm' + i, n); this.arms.push(n); }
    for (let i = 0; i < 6; i++) { const b = new Geo(); b.rod([0, 0, 0], [0, 0, 1.04], .075, SURF.rubber, 8); const m = b.mesh('hs', ctx.scene, this.mat); ctx.cast(m); this.hoseM.push(m); } }
  update2(dt: number, T: { x: number; y: number; z: number } | null, pour: boolean) {
    this.settle(1); const t = T ?? { x: this.nozzle.x || this.x - 6, y: 1, z: this.nozzle.z || this.z }; const inv = this.root.computeWorldMatrix(true).clone().invert(), l = Vector3.TransformCoordinates(new Vector3(t.x, t.y + 3.9, t.z), inv), sw = Math.atan2(l.x, l.z - 1.1), r = clamp(Math.hypot(l.x, l.z - 1.1), 5, 15), y = l.y - 2.4; this.sw += clamp(wrapPi(sw - this.sw) * 2, -.55, .55) * dt;
    const lastA = -1.15, wx = r - Math.cos(lastA) * this.L[2], wy = y - Math.sin(lastA) * this.L[2], D = clamp(Math.hypot(wx, wy), 1, this.L[0] + this.L[1] - .05), a0 = Math.atan2(wy, wx) + Math.acos(clamp((this.L[0] ** 2 + D * D - this.L[1] ** 2) / (2 * this.L[0] * D), -1, 1)), ex = Math.cos(a0) * this.L[0], ey = Math.sin(a0) * this.L[0], a1 = Math.atan2(wy - ey, wx - ex); const q = [a0, a1, lastA]; for (let i = 0; i < 3; i++) this.a[i] += clamp((q[i] - this.a[i]) * 2.6, -.5, .5) * dt;
    this.swing.rotation.y = this.sw; let px = 0, py = 0; for (let i = 0; i < 3; i++) { this.arms[i].position.set(0, py, px); this.arms[i].rotation.x = -this.a[i]; px += Math.cos(this.a[i]) * this.L[i]; py += Math.sin(this.a[i]) * this.L[i]; }
    const tip = this.toWorld([.26 * 0, py, px], this.swing); if (this.nozzle.lengthSquared() < .01) this.nozzle.copyFrom(tip); const nz = this.nozzle, tx = tip.x - nz.x, tz = tip.z - nz.z; this.nv.x += (tx * 9 - this.nv.x * 1.6) * dt; this.nv.z += (tz * 9 - this.nv.z * 1.6) * dt; nz.x += this.nv.x * dt; nz.z += this.nv.z * dt; nz.y = tip.y - 3.4; let A = tip; for (let i = 0; i < 6; i++) { const k = (i + 1) / 6, B = new Vector3(tip.x + (nz.x - tip.x) * k * k, tip.y - 3.4 * k, tip.z + (nz.z - tip.z) * k * k), d = B.subtract(A), m = this.hoseM[i], L = d.length(); m.position.copyFrom(A); m.scaling.z = L; m.rotation.y = Math.atan2(d.x, d.z); m.rotation.x = -Math.asin(clamp(d.y / L, -1, 1)); A = B; }
    this.flow = damp(this.flow, pour ? 1 : 0, pour ? 3 : 6, dt); if (this.flow > .08 && this.concrete) { const v = this.flow * this.rate * dt; const ok = this.concrete.add(nz.x, nz.z, v); this.onPour?.(ok ? v : 0); const gy = this.concrete.top(nz.x, nz.z); for (let i = 0; i < 2; i++) if (Math.random() < .8) this.ctx.fx.puffs.add(nz.x + (Math.random() - .5) * .1, nz.y - .1 - Math.random() * Math.max(.1, nz.y - gy - .2), nz.z + (Math.random() - .5) * .1, 0, -3, 0, .34, .1, .95 * this.flow, .16, [.5, .5, .48], -6); if (Math.random() < .3) this.ctx.fx.puffs.add(nz.x, gy + .08, nz.z, (Math.random() - .5) * 1.6, .9, (Math.random() - .5) * 1.6, .13, .1, .8, .35, [.52, .52, .5], -9); }
    this.hyd = damp(this.hyd, this.flow, 5, dt); this.load = this.flow * .7; this.rpm = damp(this.rpm, .7 + this.flow * .35, 4, dt); this.fuelUse = .2 + this.load;
  }
  setVisible(v: boolean) { this.root.setEnabled(v); for (const h of this.hoseM) h.setEnabled(v); }
  cabView() { return { eye: this.toWorld([0, 3, 0]), look: this.toWorld([0, 0, 9]) }; }
  update() { }
  _v: V3 = [0, 0, 0];
}

const NONE = [1e4, 1e4, -1, -1], grow = (r: number[], a: number, b: number, c: number, d: number) => { if (a < r[0]) r[0] = a; if (b < r[1]) r[1] = b; if (c > r[2]) r[2] = c; if (d > r[3]) r[3] = d; };
/** 漿體：在坑裡會流平的第二層高度場 */
export class Concrete {
  nx: number; nz: number; c: Float32Array; mesh: Mesh; private pos: Float32Array; private nor: Float32Array; private ind: number[] = []; private col: Float32Array; mat: PBRMaterial; cell = .25; set = 0; poured = 0;
  constructor(readonly ter: Terrain, readonly x0: number, readonly z0: number, w: number, d: number, readonly target: number, readonly depth = 1.1) {
    this.nx = Math.round(w / this.cell) + 1; this.nz = Math.round(d / this.cell) + 1; const N = this.nx * this.nz; this.c = new Float32Array(N); this.pos = new Float32Array(N * 3); this.nor = new Float32Array(N * 3); this.col = new Float32Array(N * 4); for (let j = 0; j < this.nz - 1; j++) for (let i = 0; i < this.nx - 1; i++) { const a = j * this.nx + i; this.ind.push(a, a + 1, a + this.nx + 1, a, a + this.nx + 1, a + this.nx); } const s = ter.scene; this.mesh = new Mesh('concrete', s); this.fillPos(); const vd = new VertexData(); vd.positions = this.pos; vd.normals = this.nor; vd.indices = this.ind; vd.applyToMesh(this.mesh, true); const m = this.mat = new PBRMaterial('wetc', s); m.metallic = 0; m.roughness = .34; m.albedoColor = new Color3(.23, .23, .22); m.maxSimultaneousLights = 1; this.mesh.material = m; this.mesh.receiveShadows = true; this.mesh.isPickable = false; }
  private g(i: number, j: number) { return this.ter.soil.height(this.x0 + i * this.cell, this.z0 + j * this.cell); }
  /** 重算一塊漿面；沒漿的格子貼著旁邊的漿往下收邊，所以範圍要多一圈，法線再多一圈 */
  private fillPos(a0 = 0, b0 = 0, a1 = this.nx - 1, b1 = this.nz - 1) {
    const { nx, nz, c, pos, nor, cell } = this; for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) { const k = j * nx + i, v = c[k], g = this.g(i, j); let y = g + v; if (v <= .012) { let s = 0, n = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const I = i + a, J = j + b; if (I < 0 || J < 0 || I >= nx || J >= nz) continue; const q = c[J * nx + I]; if (q > .012) { s += this.g(I, J) + q; n++; } } y = n ? Math.min(g - .05, s / n) : g - .35; } pos[k * 3] = this.x0 + i * cell; pos[k * 3 + 1] = y; pos[k * 3 + 2] = this.z0 + j * cell; }
    for (let j = Math.max(0, b0 - 1); j <= Math.min(nz - 1, b1 + 1); j++) for (let i = Math.max(0, a0 - 1); i <= Math.min(nx - 1, a1 + 1); i++) { const k = j * nx + i, l = i ? k - 1 : k, r = i < nx - 1 ? k + 1 : k, d = j ? k - nx : k, u = j < nz - 1 ? k + nx : k, x = (pos[l * 3 + 1] - pos[r * 3 + 1]) / ((r - l) * cell), z = (pos[d * 3 + 1] - pos[u * 3 + 1]) / ((u - d) / nx * cell), q = 1 / Math.sqrt(x * x + 1 + z * z); nor[k * 3] = x * q; nor[k * 3 + 1] = q; nor[k * 3 + 2] = z * q; }
  }
  add(x: number, z: number, v: number) { const i = Math.round((x - this.x0) / this.cell), j = Math.round((z - this.z0) / this.cell); if (i < 1 || j < 1 || i > this.nx - 2 || j > this.nz - 2) return false; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) this.c[(j + b) * this.nx + i + a] += v / 9 / (this.cell ** 2); this.poured += v; grow(this.live, i - 1, j - 1, i + 1, j + 1); grow(this.dirty, i - 1, j - 1, i + 1, j + 1); return true; }
  top(x: number, z: number) { const i = Math.round((x - this.x0) / this.cell), j = Math.round((z - this.z0) / this.cell); return this.ter.groundAt(x, z) + (i < 0 || j < 0 || i >= this.nx || j >= this.nz ? 0 : this.c[j * this.nx + i]); }
  private H = new Float32Array(0); private rest = 0; private last = -1; /** 還在流的範圍、還沒送出去的範圍 [i0, j0, i1, j1] */ private live = [...NONE]; private dirty = [...NONE];
  update(dt: number) { if (this.poured !== this.last) { this.last = this.poured; this.rest = 0; } else if ((this.rest += dt) > 4) return; this.relax(dt); this.send(); }
  /** 流平：只算還在流的那一塊，旁邊每流一輪往外擴一圈 */
  private relax(dt: number) {
    const { nx, nz, c } = this, w = this.live; if (w[2] < 0) return; if (this.H.length !== nx * nz) this.H = new Float32Array(nx * nz); const H = this.H, lim = .022, k = clamp(dt * 60, .5, 2) * .23, m = [...NONE];
    for (let j = Math.max(0, w[1] - 4), e = Math.min(nz - 1, w[3] + 4); j <= e; j++) for (let i = Math.max(0, w[0] - 4), f = Math.min(nx - 1, w[2] + 4); i <= f; i++) H[j * nx + i] = this.g(i, j);
    for (let it = 0; it < 3; it++) {
      const i0 = Math.max(0, w[0] - 1), j0 = Math.max(0, w[1] - 1), i1 = w[2], j1 = w[3];
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const a = j * nx + i; for (let s = 0; s < 2; s++) { if (s ? j >= nz - 1 : i >= nx - 1) continue; const b = s ? a + nx : a + 1, d = H[a] + c[a] - H[b] - c[b], e = Math.abs(d) - lim; if (e <= 0) continue; const q = Math.min(e * k, d > 0 ? c[a] : c[b]); if (q < 1e-5) continue; if (d > 0) { c[a] -= q; c[b] += q; } else { c[a] += q; c[b] -= q; } if (i < m[0]) m[0] = i; if (j < m[1]) m[1] = j; if (i + 1 - s > m[2]) m[2] = i + 1 - s; if (j + s > m[3]) m[3] = j + s; }
      }
      if (m[2] >= 0) grow(w, m[0], m[1], m[2], m[3]);
    }
    this.live = m; if (m[2] >= 0) grow(this.dirty, m[0], m[1], m[2], m[3]);
  }
  /** 只重算、只送有變的那幾列 */
  private send() {
    const { nx, nz } = this, d = this.dirty; if (d[2] < 0) return; const j0 = Math.max(0, d[1] - 1), j1 = Math.min(nz - 1, d[3] + 1); this.fillPos(Math.max(0, d[0] - 1), j0, Math.min(nx - 1, d[2] + 1), j1); this.dirty = [...NONE];
    const a = Math.max(0, j0 - 1) * nx * 3, b = (Math.min(nz - 1, j1 + 1) + 1) * nx * 3, eng = this.ter.scene.getEngine(); for (const [n, v] of [['position', this.pos], ['normal', this.nor]] as const) eng.updateDynamicVertexBuffer(this.mesh.getVertexBuffer(n)!.getBuffer()!, v.subarray(a, b), a * 4);
  }
  /** 目標範圍內達標比例 */
  progress(cx: number, cz: number, hx: number, hz: number) { let n = 0, ok = 0; for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) { const x = this.x0 + i * this.cell, z = this.z0 + j * this.cell; if (Math.abs(x - cx) > hx - .1 || Math.abs(z - cz) > hz - .1) continue; n++; ok += clamp((this.g(i, j) + this.c[j * this.nx + i] - (this.target - this.depth)) / (this.depth * .93)); } return ok / n; }
  /** 存檔：每公尺見方一個平均厚度（公分），最後一個是總共灌了多少 */
  save() { const o: number[] = [], { nx, nz, c } = this; for (let b = 0; b < nz; b += 4) for (let a = 0; a < nx; a += 4) { let s = 0, n = 0; for (let j = b; j < Math.min(nz, b + 4); j++) for (let i = a; i < Math.min(nx, a + 4); i++) { s += c[j * nx + i]; n++; } o.push(Math.round(s / n * 100)); } o.push(+this.poured.toFixed(2)); return o; }
  load(o?: number[]) { const { nx, nz, c } = this, w = Math.ceil(nx / 4); if (o?.length !== w * Math.ceil(nz / 4) + 1) return; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) c[j * nx + i] = o[(j >> 2) * w + (i >> 2)] / 100; this.poured = this.last = o[o.length - 1]; this.rest = 0; grow(this.live, 0, 0, nx - 1, nz - 1); grow(this.dirty, 0, 0, nx - 1, nz - 1); /* 先在記憶體裡流平，最後只送一次 */ for (let i = 0; i < 40; i++) this.relax(1 / 30); this.send(); }
  dispose() { this.mesh.dispose(); this.mat.dispose(); }
}
