import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import '@babylonjs/core/Meshes/thinInstanceMesh';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { Camera } from '@babylonjs/core/Cameras/camera';
import type { Scene } from '@babylonjs/core/scene';
import type { Terrain } from './terrain';
import { rng } from '../core/util';
import { F32, indices, pack, U8 } from '../core/vb';
import type { Buffer } from '@babylonjs/core/Buffers/buffer';
import { ktx } from '../core/ktx';

/** 能接住土塊的容器（卡車斗） */
export interface Catcher { catchClod(x: number, y: number, z: number, vol: number): boolean }

/** 鬆土的顏色和法線在電腦上先算好（tools/make_ktx2.mjs） */
export async function makeDirtMat(scene: Scene) { const m = new PBRMaterial('dirt', scene); m.metallic = 0; m.roughness = .95; m.specularIntensity = .4; const a = ktx(scene, 'dirt_a'), n = ktx(scene, 'dirt_n', { linear: true }); m.albedoTexture = a; m.bumpTexture = n; m.maxSimultaneousLights = 1; await Promise.all([a.done, n.done]); return m; }

const MAX = 420;
export class SoilFX {
  mesh: Mesh; private n = 0; limit = MAX;
  private p = new Float32Array(MAX * 3); private v = new Float32Array(MAX * 3); private q = new Float32Array(MAX * 4); private w = new Float32Array(MAX * 3); private sz = new Float32Array(MAX); private vol = new Float32Array(MAX); private st = new Uint8Array(MAX); private age = new Float32Array(MAX); private head = 0;
  private mat = new Float32Array(MAX * 16); catchers: Catcher[] = []; landed = 0; private r = rng(5);
  puffs: Puffs; onLand?: (x: number, y: number, z: number, vol: number) => void;
  constructor(readonly scene: Scene, readonly ter: Terrain, dirt: PBRMaterial) {
    const pos: number[] = [], ind: number[] = [], nor: number[] = [], uv: number[] = [], r = rng(3), L = 5, K = 7; const ring: number[][] = [];
    for (let j = 0; j <= L; j++) { ring.push([]); for (let i = 0; i <= K; i++) { const a = i % K / K * 6.283, b = j / L * Math.PI, q = (.72 + .5 * r()) * (j === 0 || j === L ? .8 : 1); if (i === K) { const o = ring[j][0]; pos.push(pos[o * 3], pos[o * 3 + 1], pos[o * 3 + 2]); } else pos.push(Math.sin(b) * Math.cos(a) * q * .5, Math.cos(b) * q * .42, Math.sin(b) * Math.sin(a) * q * .5); uv.push(i / K * .35, j / L * .2); ring[j].push(pos.length / 3 - 1); } }
    for (let j = 0; j < L; j++) for (let i = 0; i < K; i++) { const a = ring[j][i], b = ring[j][i + 1], c = ring[j + 1][i], d = ring[j + 1][i + 1]; ind.push(a, b, c, b, d, c); }
    VertexData.ComputeNormals(pos, ind, nor); const vd = new VertexData(); vd.positions = pos; vd.indices = ind; vd.normals = nor; vd.uvs = uv;
    this.mesh = new Mesh('clods', scene); vd.applyToMesh(this.mesh); const m = dirt.clone('clodmat'); m.backFaceCulling = false; this.mesh.material = m; this.mesh.alwaysSelectAsActiveMesh = true; this.mesh.isPickable = false; this.mesh.receiveShadows = true;
    this.mesh.thinInstanceSetBuffer('matrix', this.mat, 16, false); this.mesh.thinInstanceCount = 0; this.puffs = new Puffs(scene);
  }
  private sleeping = false;
  clear() { this.sleeping = false; this.st.fill(0); this.n = 0; this.head = 0; }
  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, vol: number) {
    this.sleeping = false; const i = this.head; this.head = (this.head + 1) % this.limit; if (this.st[i] === 1 && this.vol[i] > 0) this.ter.soil.deposit(this.p[i * 3], this.p[i * 3 + 2], this.vol[i]);
    const k = i * 3, P = this.p, V = this.v, W = this.w, Q = this.q, o = i * 4; P[k] = x; P[k + 1] = y; P[k + 2] = z; V[k] = vx; V[k + 1] = vy; V[k + 2] = vz; this.sz[i] = size; this.vol[i] = vol; this.st[i] = 1; this.age[i] = 0; const r = this.r; W[k] = (r() - .5) * 9; W[k + 1] = (r() - .5) * 9; W[k + 2] = (r() - .5) * 9; const a = r() * 6.28, b = r() * 2 - 1, c = Math.sqrt(1 - b * b); Q[o] = c * Math.cos(a) * .7; Q[o + 1] = b * .7; Q[o + 2] = c * Math.sin(a) * .7; Q[o + 3] = .714;
  }
  /** 從一點倒出一批土 */
  pour(x: number, y: number, z: number, vol: number, spread: number, vx = 0, vy = -.5, vz = 0) {
    const n = Math.max(1, Math.min(14, Math.ceil(vol / .014))), r = this.r; for (let i = 0; i < n; i++) { const s = .07 + .2 * r() ** 2.4; this.spawn(x + (r() - .5) * spread, y + (r() - .5) * .3, z + (r() - .5) * spread, vx + (r() - .5) * .9, vy + (r() - .5) * .8, vz + (r() - .5) * .9, s, vol / n); }
  }
  update(dt: number, cam: Camera) {
    if (this.sleeping) { this.landed = 0; this.puffs.update(dt, cam); return; }
    let c = 0; const g = 9.8 * dt, P = this.p, V = this.v, M = this.mat, dry = 1 - this.ter.soil.wet; this.landed = 0;
    for (let i = 0; i < this.limit; i++) {
      const s = this.st[i]; if (!s) continue; const k = i * 3; this.age[i] += dt;
      if (s === 1) {
        V[k + 1] -= g; P[k] += V[k] * dt; P[k + 1] += V[k + 1] * dt; P[k + 2] += V[k + 2] * dt; const x = P[k], y = P[k + 1], z = P[k + 2]; let got = false;
        for (let e = 0; e < this.catchers.length; e++) if (this.catchers[e].catchClod(x, y, z, this.vol[i])) { got = true; break; }
        if (got) { this.st[i] = 0; this.landed += this.vol[i]; continue; }
        const h = this.ter.groundAt(x, z);
        if (y < h + this.sz[i] * .15) { const vol = this.vol[i]; this.landed += vol; if (vol > 0) { this.ter.soil.deposit(x, z, vol, .3); this.onLand?.(x, h, z, vol); } this.vol[i] = 0; if (dry > .4 && this.r() < .16) this.puffs.dust(x, h + .15, z, .5 + this.r() * .5, .22 * dry); const n = this.ter.soil.normal(x, z), sp = Math.hypot(V[k], V[k + 2]);
          if (V[k + 1] < -2.5 && this.r() < .5) { V[k + 1] *= -.16; V[k] = V[k] * .4 + n.x * 1.2; V[k + 2] = V[k + 2] * .4 + n.z * 1.2; P[k + 1] = h + .06; } else if (n.y < .86 && this.age[i] < 5) { V[k] = V[k] * .9 + n.x * 1.6 * dt * 12; V[k + 2] = V[k + 2] * .9 + n.z * 1.6 * dt * 12; V[k + 1] = 0; P[k + 1] = h + .04; } else if (sp < .5 || this.age[i] > 5) { this.st[i] = 2; this.age[i] = this.r() * 4; P[k + 1] = h + this.sz[i] * .1; } else { V[k] *= .7; V[k + 2] *= .7; V[k + 1] = 0; P[k + 1] = h + .04; } }
        if (y < -8) { this.st[i] = 0; continue; }
        const q = this.q, o = i * 4, a = this.w[k] * dt * .5, b = this.w[k + 1] * dt * .5, d = this.w[k + 2] * dt * .5, q0 = q[o], q1 = q[o + 1], q2 = q[o + 2], q3 = q[o + 3]; q[o] += a * q3 + b * q2 - d * q1; q[o + 1] += b * q3 + d * q0 - a * q2; q[o + 2] += d * q3 + a * q1 - b * q0; q[o + 3] -= a * q0 + b * q1 + d * q2; const l = Math.hypot(q[o], q[o + 1], q[o + 2], q[o + 3]); for (let e = 0; e < 4; e++) q[o + e] /= l;
      } else { const h = this.ter.groundAt(P[k], P[k + 2]); if (Math.abs(h - P[k + 1]) > .16) { if (h < P[k + 1]) { this.st[i] = 1; V[k] = V[k + 1] = V[k + 2] = 0; this.age[i] = 0; } else { this.st[i] = 0; continue; } } if (this.age[i] > 15) { this.st[i] = 0; continue; } }
      const o = i * 4, x = this.q[o], y = this.q[o + 1], z = this.q[o + 2], w = this.q[o + 3], sink = s === 2 ? Math.max(0, Math.min(1, (this.age[i] - 9) / 6)) : 0, S = this.sz[i] * (1 - sink * .98), m = c * 16;
      M[m] = (1 - 2 * (y * y + z * z)) * S; M[m + 1] = 2 * (x * y + w * z) * S; M[m + 2] = 2 * (x * z - w * y) * S; M[m + 3] = 0; M[m + 4] = 2 * (x * y - w * z) * S; M[m + 5] = (1 - 2 * (x * x + z * z)) * S; M[m + 6] = 2 * (y * z + w * x) * S; M[m + 7] = 0; M[m + 8] = 2 * (x * z + w * y) * S; M[m + 9] = 2 * (y * z - w * x) * S; M[m + 10] = (1 - 2 * (x * x + y * y)) * S; M[m + 11] = 0; M[m + 12] = P[k]; M[m + 13] = P[k + 1]; M[m + 14] = P[k + 2]; M[m + 15] = 1; c++;
    }
    this.sleeping = !c; this.n = c; if (this.mesh.isEnabled() !== !!c) this.mesh.setEnabled(c > 0); if (c) { this.mesh.thinInstanceCount = c; this.mesh.thinInstanceBufferUpdated('matrix'); }
    this.puffs.update(dt, cam);
  }
  get count() { return this.n; }
}

const PM = 260, F = 14;   // 每顆：位置3 速度3 大小 長大 透明 年齡 壽命 轉角 轉速 重力
type RGB = [number, number, number];
const DUST: RGB = [.62, .5, .36], SOOT: RGB = [.16, .16, .17], FUME: RGB = [.4, .41, .43], SPRAY: RGB = [.8, .86, .9];
/** 煙塵、水花、排氣：一個網格、CPU 面向鏡頭。固定大小的池子，只上傳活著的那幾顆 */
export class Puffs {
  mesh: Mesh; light = 1; wind = [.5, .2]; scale = 1; n = 0; private d = new Float32Array(PM * F); private c = new Float32Array(PM * 3); private raw = new ArrayBuffer(PM * 64); private fv = new Float32Array(this.raw); private cv = new Uint8Array(this.raw); private buf: Buffer;
  constructor(scene: Scene) {
    this.mesh = new Mesh('puffs', scene); const ind: number[] = [], uv = new Float32Array(PM * 8); for (let i = 0; i < PM; i++) { ind.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); uv.set([0, 0, 1, 0, 1, 1, 0, 1], i * 8); }
    const k = pack(this.mesh, this.raw, 16, [['position', 0, 3, F32, false], ['color', 12, 4, U8, true]], true); this.buf = k.buf; for (const v of k.vbs) this.mesh.setVerticesBuffer(v); this.mesh.setVerticesData('uv', uv); this.mesh.setIndices(indices(ind, PM * 4), PM * 4);
    const m = new StandardMaterial('puff', scene); m.disableLighting = true; m.emissiveColor = Color3.White(); const t = new Texture('tex/puff.webp', scene, false, false); t.hasAlpha = true; m.diffuseTexture = t; m.useAlphaFromDiffuseTexture = true; m.backFaceCulling = false; m.disableDepthWrite = true; this.mesh.material = m; this.mesh.hasVertexAlpha = true; this.mesh.useVertexColors = true; this.mesh.alwaysSelectAsActiveMesh = true; this.mesh.isPickable = false; this.mesh.alphaIndex = 50;
  }
  clear() { this.n = 0; }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, s: number, g: number, a: number, T: number, c: RGB, gr = 0) {
    const D = this.d, C = this.c, L = Math.floor(PM * this.scale); let i = this.n; if (i >= L) { i = 0; let old = -1; for (let k = 0; k < this.n; k++) { const q = D[k * F + 9] / D[k * F + 10]; if (q > old) { old = q; i = k; } } } else this.n++;   // 滿了就換掉最淡的那顆
    const o = i * F; D[o] = x; D[o + 1] = y; D[o + 2] = z; D[o + 3] = vx; D[o + 4] = vy; D[o + 5] = vz; D[o + 6] = s; D[o + 7] = g; D[o + 8] = a; D[o + 9] = 0; D[o + 10] = T; D[o + 11] = Math.random() * 6.28; D[o + 12] = (Math.random() - .5) * .6; D[o + 13] = gr; C[i * 3] = c[0]; C[i * 3 + 1] = c[1]; C[i * 3 + 2] = c[2];
  }
  dust(x: number, y: number, z: number, s = 1, a = .3) { const r = Math.random; this.add(x + (r() - .5) * .5, y, z + (r() - .5) * .5, (r() - .5) * .8, .3 + r() * .5, (r() - .5) * .8, s, 1.1 + r() * .8, a, 1.6 + r() * 1.4, DUST); }
  smoke(x: number, y: number, z: number, k: number) { const r = Math.random; this.add(x, y, z, (r() - .5) * .2, 1.7 + r() * .7, (r() - .5) * .2, .16 + .1 * k, .7, .09 + .26 * k, 1 + r() * .5, k > .6 ? SOOT : FUME); }
  splash(x: number, y: number, z: number, vx: number, vy: number, vz: number, s = .3, a = .4) { this.add(x, y, z, vx, vy, vz, s, .5, a, .7 + Math.random() * .5, SPRAY, -9.8); }
  update(dt: number, cam: Camera) {
    if (!this.n && !this.mesh.isEnabled()) return;
    const m = cam.getViewMatrix().m, rx = m[0], ry = m[4], rz = m[8], ux = m[1], uy = m[5], uz = m[9], D = this.d, C = this.c, P = this.fv, K = this.cv, dr = Math.exp(-1.6 * dt), L = this.light * 255;
    for (let i = this.n - 1; i >= 0; i--) {
      const o = i * F; D[o + 9] += dt; if (D[o + 9] > D[o + 10]) { const e = --this.n; if (e !== i) { D.copyWithin(o, e * F, e * F + F); C.copyWithin(i * 3, e * 3, e * 3 + 3); } continue; }
      const gr = D[o + 13], d = gr ? 1 : dr; D[o + 4] = (D[o + 4] + gr * dt) * d; D[o + 3] = D[o + 3] * d + (gr ? 0 : this.wind[0] * dt * 1.6); D[o + 5] = D[o + 5] * d + (gr ? 0 : this.wind[1] * dt * 1.6); D[o] += D[o + 3] * dt; D[o + 1] += D[o + 4] * dt; D[o + 2] += D[o + 5] * dt; D[o + 11] += D[o + 12] * dt;
    }
    for (let i = 0; i < this.n; i++) {
      const o = i * F, k = D[o + 9] / D[o + 10], s = (D[o + 6] + D[o + 7] * Math.sqrt(k) * D[o + 6]) * .5, a = Math.min(1, D[o + 8] * Math.min(1, k * 8) * (1 - k) ** 1.3) * 255, c = Math.cos(D[o + 11]) * s, q = Math.sin(D[o + 11]) * s, X = D[o], Y = D[o + 1], Z = D[o + 2], R = Math.min(255, C[i * 3] * L), G = Math.min(255, C[i * 3 + 1] * L), B = Math.min(255, C[i * 3 + 2] * L);
      for (let v = 0; v < 4; v++) { const h = v === 0 || v === 3 ? -1 : 1, w = v < 2 ? -1 : 1, a1 = h * c - w * q, b1 = h * q + w * c, e = (i * 4 + v) * 4; P[e] = X + rx * a1 + ux * b1; P[e + 1] = Y + ry * a1 + uy * b1; P[e + 2] = Z + rz * a1 + uz * b1; const f = e * 4 + 12; K[f] = R; K[f + 1] = G; K[f + 2] = B; K[f + 3] = a; }
    }
    const n = this.n, on = n > 0; if (this.mesh.isEnabled() !== on) this.mesh.setEnabled(on); if (n) { this.buf.updateDirectly(this.raw as any, 0, n * 4, true); this.mesh.subMeshes[0].indexCount = n * 6; }
  }
}
