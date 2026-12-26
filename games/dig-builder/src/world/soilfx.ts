import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import '@babylonjs/core/Meshes/thinInstanceMesh';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { Camera } from '@babylonjs/core/Cameras/camera';
import type { Scene } from '@babylonjs/core/scene';
import type { Terrain } from './terrain';
import { rng } from '../core/util';
import { pixels } from './terrainMat';

/** 能接住土塊的容器（卡車斗） */
export interface Catcher { catchClod(x: number, y: number, z: number, vol: number): boolean }

export async function makeDirtMat(scene: Scene) {
  const [s, c, nn] = await Promise.all([pixels('tex/ground_a.webp', 1, 1, 512, 512), pixels('tex/ground_a.webp', 2, 1, 512, 512), pixels('tex/ground_n.webp', 2, 1, 512, 512)]); const A = new Uint8Array(512 * 512 * 4), B = new Uint8Array(512 * 512 * 4);
  const lut = Uint8Array.from({ length: 511 }, (_, i) => Math.min(255, (i / 510) ** 1.12 * 335)); for (let i = 0; i < 512 * 512; i++) { for (let k = 0; k < 3; k++) A[i * 4 + k] = lut[s[i * 4 + k] + c[i * 4 + k]]; A[i * 4 + 3] = 255; B[i * 4] = nn[i * 4]; B[i * 4 + 1] = nn[i * 4 + 1]; const x = nn[i * 4] / 127.5 - 1, y = nn[i * 4 + 1] / 127.5 - 1; B[i * 4 + 2] = 127.5 + 127.5 * Math.sqrt(Math.max(0, 1 - x * x - y * y)); B[i * 4 + 3] = 255; }
  const m = new PBRMaterial('dirt', scene); m.metallic = 0; m.roughness = .95; m.specularIntensity = .4; const mk = (d: Uint8Array, g: boolean) => { const t = RawTexture.CreateRGBATexture(d, 512, 512, scene, true, false, Texture.TRILINEAR_SAMPLINGMODE); t.wrapU = t.wrapV = Texture.WRAP_ADDRESSMODE; t.gammaSpace = g; return t; }; m.albedoTexture = mk(A, true); m.bumpTexture = mk(B, false); m.maxSimultaneousLights = 1; return m;
}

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
  clear() { this.st.fill(0); this.n = 0; this.head = 0; }
  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, vol: number) {
    const i = this.head; this.head = (this.head + 1) % this.limit; if (this.st[i] === 1 && this.vol[i] > 0) this.ter.soil.deposit(this.p[i * 3], this.p[i * 3 + 2], this.vol[i]);
    this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.sz[i] = size; this.vol[i] = vol; this.st[i] = 1; this.age[i] = 0; const r = this.r; this.w.set([(r() - .5) * 9, (r() - .5) * 9, (r() - .5) * 9], i * 3); const a = r() * 6.28, b = r() * 2 - 1, c = Math.sqrt(1 - b * b); this.q.set([c * Math.cos(a) * .7, b * .7, c * Math.sin(a) * .7, .714], i * 4);
  }
  /** 從一點倒出一批土 */
  pour(x: number, y: number, z: number, vol: number, spread: number, vx = 0, vy = -.5, vz = 0) {
    const n = Math.max(1, Math.min(14, Math.ceil(vol / .014))), r = this.r; for (let i = 0; i < n; i++) { const s = .07 + .2 * r() ** 2.4; this.spawn(x + (r() - .5) * spread, y + (r() - .5) * .3, z + (r() - .5) * spread, vx + (r() - .5) * .9, vy + (r() - .5) * .8, vz + (r() - .5) * .9, s, vol / n); }
  }
  update(dt: number, cam: Camera) {
    let c = 0; const g = 9.8 * dt, P = this.p, V = this.v, M = this.mat, dry = 1 - this.ter.soil.wet; this.landed = 0;
    for (let i = 0; i < this.limit; i++) {
      const s = this.st[i]; if (!s) continue; const k = i * 3; this.age[i] += dt;
      if (s === 1) {
        V[k + 1] -= g; P[k] += V[k] * dt; P[k + 1] += V[k + 1] * dt; P[k + 2] += V[k + 2] * dt; const x = P[k], y = P[k + 1], z = P[k + 2]; let got = false;
        for (const t of this.catchers) if (t.catchClod(x, y, z, this.vol[i])) { got = true; break; }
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
    this.n = c; this.mesh.setEnabled(c > 0); if (c) { this.mesh.thinInstanceCount = c; this.mesh.thinInstanceBufferUpdated('matrix'); }
    this.puffs.update(dt, cam);
  }
  get count() { return this.n; }
}

const PM = 260;
interface Puff { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; g: number; a: number; t: number; T: number; r: number; w: number; c: [number, number, number]; gr: number }
/** 煙塵、水花、排氣：一個網格、CPU 面向鏡頭 */
export class Puffs {
  mesh: Mesh; list: Puff[] = []; private pos = new Float32Array(PM * 12); private col = new Float32Array(PM * 16); light = 1; wind = [.5, .2]; scale = 1;
  constructor(scene: Scene) {
    this.mesh = new Mesh('puffs', scene); const vd = new VertexData(), ind: number[] = [], uv: number[] = [], nor: number[] = []; for (let i = 0; i < PM; i++) { ind.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); uv.push(0, 0, 1, 0, 1, 1, 0, 1); for (let k = 0; k < 4; k++) nor.push(0, 1, 0); }
    vd.positions = this.pos; vd.colors = this.col; vd.indices = ind; vd.uvs = uv; vd.normals = nor; vd.applyToMesh(this.mesh, true); const m = new StandardMaterial('puff', scene); m.disableLighting = true; m.emissiveColor = Color3.White(); const t = new Texture('tex/puff.webp', scene, false, false); t.hasAlpha = true; m.diffuseTexture = t; m.useAlphaFromDiffuseTexture = true; m.backFaceCulling = false; m.disableDepthWrite = true; this.mesh.material = m; this.mesh.hasVertexAlpha = true; this.mesh.useVertexColors = true; this.mesh.alwaysSelectAsActiveMesh = true; this.mesh.isPickable = false; this.mesh.alphaIndex = 50;
  }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, s: number, g: number, a: number, T: number, c: [number, number, number], gr = 0) { if (this.list.length >= PM * this.scale) this.list.shift(); this.list.push({ x, y, z, vx, vy, vz, s, g, a, t: 0, T, r: Math.random() * 6.28, w: (Math.random() - .5) * .6, c, gr }); }
  dust(x: number, y: number, z: number, s = 1, a = .3) { const r = Math.random; this.add(x + (r() - .5) * .5, y, z + (r() - .5) * .5, (r() - .5) * .8, .3 + r() * .5, (r() - .5) * .8, s, 1.1 + r() * .8, a, 1.6 + r() * 1.4, [.62, .5, .36]); }
  smoke(x: number, y: number, z: number, k: number) { const r = Math.random; this.add(x, y, z, (r() - .5) * .2, 1.7 + r() * .7, (r() - .5) * .2, .16 + .1 * k, .7, .09 + .26 * k, 1 + r() * .5, k > .6 ? [.16, .16, .17] : [.4, .41, .43]); }
  splash(x: number, y: number, z: number, vx: number, vy: number, vz: number, s = .3, a = .4) { this.add(x, y, z, vx, vy, vz, s, .5, a, .7 + Math.random() * .5, [.8, .86, .9], -9.8); }
  update(dt: number, cam: Camera) {
    const m = cam.getViewMatrix().m, rx = m[0], ry = m[4], rz = m[8], ux = m[1], uy = m[5], uz = m[9]; let n = 0; const P = this.pos, C = this.col;
    for (let i = this.list.length - 1; i >= 0; i--) { const p = this.list[i]; p.t += dt; if (p.t > p.T) { this.list.splice(i, 1); continue; } p.vy += p.gr * dt; const d = p.gr ? 1 : Math.exp(-1.6 * dt); p.vx = p.vx * d + (p.gr ? 0 : this.wind[0] * dt * 1.6); p.vz = p.vz * d + (p.gr ? 0 : this.wind[1] * dt * 1.6); p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.w * dt; }
    for (const p of this.list) { const k = p.t / p.T, s = (p.s + p.g * Math.sqrt(k) * p.s) * .5, a = p.a * Math.min(1, k * 8) * (1 - k) ** 1.3, c = Math.cos(p.r) * s, q = Math.sin(p.r) * s; for (let v = 0; v < 4; v++) { const X = v === 0 || v === 3 ? -1 : 1, Y = v < 2 ? -1 : 1, a1 = X * c - Y * q, b1 = X * q + Y * c, o = (n * 4 + v) * 3; P[o] = p.x + rx * a1 + ux * b1; P[o + 1] = p.y + ry * a1 + uy * b1; P[o + 2] = p.z + rz * a1 + uz * b1; const e = (n * 4 + v) * 4; C[e] = p.c[0] * this.light; C[e + 1] = p.c[1] * this.light; C[e + 2] = p.c[2] * this.light; C[e + 3] = a; } n++; }
    this.mesh.setEnabled(n > 0); if (n) { P.fill(0, n * 12); this.mesh.updateVerticesData('position', P); this.mesh.updateVerticesData('color', C); this.mesh.subMeshes[0].indexCount = n * 6; }
  }
}
