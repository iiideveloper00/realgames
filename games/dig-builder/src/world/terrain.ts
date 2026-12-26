import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { Constants } from '@babylonjs/core/Engines/constants';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { BoundingInfo } from '@babylonjs/core/Culling/boundingInfo';
import type { Scene } from '@babylonjs/core/scene';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { Soil } from './soil';
import { baseHeight, CELL, CREST, HALF, N, surface } from './layout';
import { clamp, hash2, noise2 } from '../core/util';

interface Chunk { hi: Mesh; lo: Mesh; pos: Float32Array; nor: Float32Array; soil: Float32Array; ci: number; cj: number; cx: number; cz: number; y0: number; y1: number }
export const TEX = 1024, TPM = TEX / (HALF * 2);

export class Terrain {
  soil = new Soil(N, CELL, -HALF, -HALF);
  chunks: Chunk[] = [];
  /** R 壓痕高度(128 平) G 草 B 碎石 A 壓實光滑 */
  state = new Uint8Array(TEX * TEX * 4);
  stateTex: RawTexture; heightTex: RawTexture;
  private half = new Uint16Array(257 * 257); private hDirty = true; private hR = [0, 0, 256, 256]; private hT = 0; private buf = new Uint8Array(TEX * TEX * 4);
  /** 開工時的地面；比它低的就是這一關挖出來的 */ ref: Float32Array | null = null;
  outer!: Mesh; mission = 1; onRebuild?: (chunk: number) => void; meshMs = 0;
  texRects: number[][] = [];
  constructor(readonly scene: Scene, readonly mat: PBRMaterial) {
    this.stateTex = new RawTexture(this.state, TEX, TEX, Constants.TEXTUREFORMAT_RGBA, scene, false, false, Texture.BILINEAR_SAMPLINGMODE); this.stateTex.wrapU = this.stateTex.wrapV = Texture.CLAMP_ADDRESSMODE;
    this.heightTex = new RawTexture(this.half, 257, 257, Constants.TEXTUREFORMAT_R, scene, false, false, Texture.BILINEAR_SAMPLINGMODE, Constants.TEXTURETYPE_HALF_FLOAT); this.heightTex.wrapU = this.heightTex.wrapV = Texture.CLAMP_ADDRESSMODE;
    const c = this.soil.chunk, V = c + 1;
    const ring: number[] = []; for (let i = 0; i < c; i++) ring.push(i); for (let j = 0; j < c; j++) ring.push(j * V + c); for (let i = c; i > 0; i--) ring.push(c * V + i); for (let j = c; j > 0; j--) ring.push(j * V);
    const idx = (st: number) => {
      const a: number[] = []; for (let j = 0; j < c; j += st) for (let i = 0; i < c; i += st) { const p = j * V + i, q = p + st, r = p + st * V, s = r + st; ((i / st + j / st) & 1) ? a.push(p, q, r, q, s, r) : a.push(p, q, s, p, s, r); }
      for (let k = 0; k < ring.length; k += st) { const n = (k + st) % ring.length, p = ring[k], q = ring[n], P = V * V + k, Q = V * V + n; a.push(p, P, q, q, P, Q); }   // 裙邊遮縫
      return new Uint32Array(a);
    };
    const hiI = idx(1), loI = idx(2);
    for (let cj = 0; cj < this.soil.C; cj++) for (let ci = 0; ci < this.soil.C; ci++) {
      const n = V * V + ring.length, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), soil = new Float32Array(n * 3);
      const hi = new Mesh(`t${ci}_${cj}`, scene), lo = new Mesh(`tl${ci}_${cj}`, scene), engine = scene.getEngine();
      const bufs = [new VertexBuffer(engine, pos, VertexBuffer.PositionKind, true, false, 3), new VertexBuffer(engine, nor, VertexBuffer.NormalKind, true, false, 3), new VertexBuffer(engine, soil, 'soil', true, false, 3)];
      for (const [m, I] of [[hi, hiI], [lo, loI]] as [Mesh, Uint32Array][]) { for (const b of bufs) m.setVerticesBuffer(b, false); m.setIndices(I, n); m.material = mat; m.receiveShadows = true; m.isPickable = false; m.alwaysSelectAsActiveMesh = false; m.freezeWorldMatrix(); }
      lo.setEnabled(false);
      this.chunks.push({ hi, lo, pos, nor, soil, ci, cj, cx: -HALF + (ci + .5) * c * CELL, cz: -HALF + (cj + .5) * c * CELL, y0: 0, y1: 0 });
    }
    this.ring = ring;
  }
  private ring: number[];
  /** all＝整塊重算；否則只算 chunkRect 那一小塊，上傳也只傳那幾列 */
  private buildChunk(ch: Chunk, n: number, all: boolean) {
    const s = this.soil, c = s.chunk, V = c + 1, S = s.S, h = s.h, i0 = ch.ci * c, j0 = ch.cj * c; const { pos, nor, soil } = ch, ref = this.ref; let y0 = all ? 1e9 : ch.y0, y1 = all ? -1e9 : ch.y1; const inv = 1 / (2 * s.cell), R = s.chunkRect, q = n * 4; const a0 = all ? 0 : clamp(R[q] - i0, 0, c), b0 = all ? 0 : clamp(R[q + 1] - j0, 0, c), a1 = all ? c : clamp(R[q + 2] - i0, 0, c), b1 = all ? c : clamp(R[q + 3] - j0, 0, c), edge = a0 === 0 || b0 === 0 || a1 === c || b1 === c;
    for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) {
      const gi = i0 + i, gj = j0 + j, g = gj * S + gi, k = (j * V + i) * 3, y = h[g];
      const dx = (h[gi > 0 ? g - 1 : g] - h[gi < S - 1 ? g + 1 : g]) * inv, dz = (h[gj > 0 ? g - S : g] - h[gj < S - 1 ? g + S : g]) * inv, q = 1 / Math.sqrt(dx * dx + 1 + dz * dz);
      pos[k] = s.ox + gi * s.cell; pos[k + 1] = y; pos[k + 2] = s.oz + gj * s.cell; nor[k] = dx * q; nor[k + 1] = q; nor[k + 2] = dz * q;
      soil[k] = s.o[g] - (y - s.l[g]); soil[k + 1] = s.l[g]; soil[k + 2] = ref ? clamp((ref[g] - y) * .4, 0, .4) : 0; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (edge) for (let r = 0; r < this.ring.length; r++) { const a = this.ring[r] * 3, b = (V * V + r) * 3; for (let e = 0; e < 3; e++) { pos[b + e] = pos[a + e]; nor[b + e] = nor[a + e]; soil[b + e] = soil[a + e]; } pos[b + 1] -= .9; }
    const eng = this.scene.getEngine(), f = b0 * V * 3, l = (b1 + 1) * V * 3, sk = V * V * 3; for (const [k, a] of [[VertexBuffer.PositionKind, pos], [VertexBuffer.NormalKind, nor], ['soil', soil]] as [string, Float32Array][]) { if (all) { ch.hi.updateVerticesData(k, a); continue; } const b = ch.hi.getVertexBuffer(k)!.getBuffer()!; eng.updateDynamicVertexBuffer(b, a.subarray(f, l), f * 4); if (edge) eng.updateDynamicVertexBuffer(b, a.subarray(sk), sk * 4); }
    if (!all && y0 === ch.y0 && y1 === ch.y1) return; ch.y0 = y0; ch.y1 = y1;
    const x0 = s.ox + i0 * s.cell, z0 = s.oz + j0 * s.cell, w = c * s.cell; for (const m of [ch.hi, ch.lo]) m.setBoundingInfo(new BoundingInfo(new Vector3(x0, y0 - .5, z0), new Vector3(x0 + w, y1 + .2, z0 + w)));
  }
  /** 依任務重設地形與表面 */
  /** 上一次鋪好的工地。首頁→開工、重來都是同一塊地，直接抄回來，不用重算 */
  private memo: { m: number; a: Record<'h' | 'l' | 'o' | 'pipe', Float32Array>; hard: Uint8Array; st: Uint8Array } | null = null; private outerM = 0;
  /** 只還原土，不動地表貼圖（首頁示範挖完一輪時用） */
  refill() { const q = this.memo, s = this.soil; if (!q || q.m !== this.mission) return false; for (const k of ['h', 'l', 'o', 'pipe'] as const) s[k].set(q.a[k]); s.hard.set(q.hard); s.active.fill(0); s.touchAll(); return true; }
  reset(m: number, fill: (s: Soil) => void) {
    this.mission = m; if (this.refill()) { this.state.set(this.memo!.st); this.done(m); return; }
    fill(this.soil); const d = this.state;
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const [g, r] = surface(-HALF + (x + .5) / 4, -HALF + (y + .5) / 4, m);
      for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) { const k = ((y * 4 + b) * TEX + x * 4 + a) * 4; d[k] = 128; d[k + 1] = g * 255; d[k + 2] = r * 255; d[k + 3] = 0; }
    }
    if (m < 11) { const s = this.soil; this.memo = { m, a: { h: s.h.slice(), l: s.l.slice(), o: s.o.slice(), pipe: s.pipe.slice() }, hard: s.hard.slice(), st: d.slice() }; } this.outerM = 0; this.done(m);
  }
  private done(m: number) { this.stateTex.update(this.state); this.texRects.length = 0; this.soil.stateRects.length = 0; this.soil.chunkDirty.fill(1); if (this.outerM !== m) this.buildOuter(); this.outerM = m; this.hDirty = true; this.hR = [0, 0, this.soil.S - 1, this.soil.S - 1]; }
  /** 挖動或堆土後：草皮剝落、壓痕清掉 */
  private refresh(r: number[]) {
    const s = this.soil, d = this.state, k0 = TPM * s.cell; const x0 = clamp(Math.floor((r[0] - 1) * k0), 0, TEX - 1), x1 = clamp(Math.ceil((r[2] + 1) * k0), 0, TEX - 1), y0 = clamp(Math.floor((r[1] - 1) * k0), 0, TEX - 1), y1 = clamp(Math.ceil((r[3] + 1) * k0), 0, TEX - 1);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const fx = (x + .5) / k0, fy = (y + .5) / k0, i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, g = j * s.S + i; if (i >= s.S - 1 || j >= s.S - 1) continue;
      const w0 = (1 - u) * (1 - v), w1 = u * (1 - v), w2 = (1 - u) * v, w3 = u * v; const L = s.l[g] * w0 + s.l[g + 1] * w1 + s.l[g + s.S] * w2 + s.l[g + s.S + 1] * w3; const D = s.o[g] * w0 + s.o[g + 1] * w1 + s.o[g + s.S] * w2 + s.o[g + s.S + 1] * w3 - (s.h[g] * w0 + s.h[g + 1] * w1 + s.h[g + s.S] * w2 + s.h[g + s.S + 1] * w3) + L;
      const t = .02 + .07 * hash2(x >> 1, y >> 1), k = (y * TEX + x) * 4; if (D > t || L > t) { d[k + 1] = 0; d[k + 2] = d[k + 2] > 8 ? d[k + 2] - 8 : 0; d[k] += (128 - d[k]) * .35; const want = D > t && L < .03 ? 190 : 0; d[k + 3] += (want - d[k + 3]) * .4; }
    }
    this.addRect(x0, y0, x1, y1);
  }
  /** 完工後鋪草皮：k 0..1，照雜訊一塊一塊長出來 */
  sod(x0: number, z0: number, x1: number, z1: number, k: number) { const d = this.state, a = Math.floor((x0 + HALF) * TPM), b = Math.floor((x1 + HALF) * TPM), c = Math.floor((z0 + HALF) * TPM), e = Math.floor((z1 + HALF) * TPM); for (let y = c; y <= e; y++) for (let x = a; x <= b; x++) { const q = (y * TEX + x) * 4; if (noise2(x * .09, y * .09) * .7 + hash2(x >> 1, y >> 1) * .3 < k * 1.05) { d[q] = 128; d[q + 1] = Math.max(d[q + 1], 190 + 60 * hash2(x, y)); d[q + 2] = 0; d[q + 3] = 0; } } this.addRect(a, c, b, e); }
  addRect(x0: number, y0: number, x1: number, y1: number) {
    for (const r of this.texRects) if (x0 <= r[2] + 8 && x1 >= r[0] - 8 && y0 <= r[3] + 8 && y1 >= r[1] - 8) { r[0] = Math.min(r[0], x0); r[1] = Math.min(r[1], y0); r[2] = Math.max(r[2], x1); r[3] = Math.max(r[3], y1); return; }
    this.texRects.push([x0, y0, x1, y1]);
  }
  /** 履帶／輪胎壓痕。phase 決定齒紋，depth 0..1 */
  stamp(x: number, z: number, yaw: number, hw: number, len: number, phase: number, depth: number, tyre = false) {
    if (Math.abs(x) > HALF - 1 || Math.abs(z) > HALF - 1) return;
    const s = Math.sin(yaw), c = Math.cos(yaw), R = Math.hypot(hw + .12, len), d = this.state; const x0 = Math.max(0, Math.floor((x - R + HALF) * TPM)), x1 = Math.min(TEX - 1, Math.ceil((x + R + HALF) * TPM)), y0 = Math.max(0, Math.floor((z - R + HALF) * TPM)), y1 = Math.min(TEX - 1, Math.ceil((z + R + HALF) * TPM));
    for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
      const dx = (px + .5) / TPM - HALF - x, dz = (py + .5) / TPM - HALF - z, f = dx * s + dz * c, a = Math.abs(dx * c - dz * s); if (Math.abs(f) > len) continue; const k = (py * TEX + px) * 4;
      if (a < hw) { const w = (phase + f) * (tyre ? 14 : 5.2), cl = tyre ? Math.sin(w + a * 30) > .1 : (w - Math.floor(w)) < .3; const v = 128 - depth * (cl ? 100 : 52); d[k] += (v - d[k]) * .75; d[k + 1] *= 1 - depth * .12; d[k + 3] = Math.max(d[k + 3], 120 * depth); }
      else if (a < hw + .12) { d[k] = Math.max(d[k], 128 + 46 * depth); }
    }
    this.addRect(x0, y0, x1, y1);
  }
  update(dt: number, cam: Vector3, lodDist: number) {
    const s = this.soil, t0 = performance.now();
    for (const r of s.stateRects.splice(0)) this.refresh(r);
    let n = 0; for (let k = 0; k < this.chunks.length; k++) if (s.chunkDirty[k]) { const all = s.chunkDirty[k] === 1, q = k * 4, H = this.hR; s.chunkDirty[k] = 0; this.buildChunk(this.chunks[k], k, all); this.hDirty = true; if (all) { H[0] = H[1] = 0; H[2] = H[3] = s.S - 1; } else { const R = s.chunkRect; H[0] = Math.min(H[0], R[q]); H[1] = Math.min(H[1], R[q + 1]); H[2] = Math.max(H[2], R[q + 2]); H[3] = Math.max(H[3], R[q + 3]); } this.onRebuild?.(k); n++; }
    if (this.texRects.length) {
      const it = this.stateTex.getInternalTexture()!, eng: any = this.scene.getEngine();
      for (const r of this.texRects.splice(0)) { const w = r[2] - r[0] + 1, h = r[3] - r[1] + 1, b = this.buf.subarray(0, w * h * 4); for (let y = 0; y < h; y++) { const o = ((r[1] + y) * TEX + r[0]) * 4; b.set(this.state.subarray(o, o + w * 4), y * w * 4); } eng.updateTextureData(it, b, r[0], r[1], w, h); }
    }
    this.hT -= dt; if (this.hDirty && this.hT <= 0) { this.hT = .12; this.hDirty = false; const H = this.hR; for (let j = H[1]; j <= H[3]; j++) for (let i = j * s.S + H[0], e = j * s.S + H[2]; i <= e; i++) this.half[i] = toHalf(s.h[i]); this.hR = [1e4, 1e4, -1, -1]; this.heightTex.update(this.half); }
    for (const c of this.chunks) { const far = Math.hypot(cam.x - c.cx, cam.y, cam.z - c.cz) > lodDist; if (c.hi.isEnabled() === far) { c.hi.setEnabled(!far); c.lo.setEnabled(far); } }
    if (n) this.meshMs = performance.now() - t0;
  }
  /** 外圍粗網格（到 420 m） */
  private buildOuter() {
    const xs: number[] = []; for (let v = 0; v <= 32; v += 2) xs.push(v); let st = 3; while (xs[xs.length - 1] < 430) { xs.push(xs[xs.length - 1] + st); st *= 1.17; } const ax = [...xs.slice(1).reverse().map(v => -v), ...xs]; const az = this.mission >= 6 && this.mission < 11 ? [...ax.filter(z => z < -134 || z > -90), -132, -129, -126, -123, -112, -101, -98, -95, -92].sort((a, b) => a - b) : ax; const V = ax.length, W = az.length, pos: number[] = [], nor: number[] = [], soil: number[] = [], ind: number[] = [];
    for (let j = 0; j < W; j++) for (let i = 0; i < V; i++) { const x = ax[i], z = az[j], y = baseHeight(x, z, this.mission), e = Math.max(.5, Math.hypot(x, z) * .02); const a = baseHeight(x - e, z, this.mission) - baseHeight(x + e, z, this.mission), b = baseHeight(x, z - e, this.mission) - baseHeight(x, z + e, this.mission), l = Math.hypot(a, b, 2 * e); pos.push(x, y - .015, z); nor.push(a / l, 2 * e / l, b / l); const [g, r] = surface(x, z, this.mission); soil.push(0, 0, 1 + clamp(g) * .5 + (r > .5 ? 10 : 0)); }
    for (let j = 0; j < W - 1; j++) for (let i = 0; i < V - 1; i++) { const mx = (ax[i] + ax[i + 1]) / 2, mz = (az[j] + az[j + 1]) / 2; if (Math.abs(mx) < 32 && Math.abs(mz) < 32) continue; const p = j * V + i; ind.push(p, p + 1, p + V + 1, p, p + V + 1, p + V); }
    this.outer?.dispose(); const m = this.outer = new Mesh('outer', this.scene), vd = new VertexData(); vd.positions = pos; vd.normals = nor; vd.indices = ind; vd.applyToMesh(m); m.setVerticesData('soil', soil, false, 3); m.material = this.mat; m.receiveShadows = false; m.isPickable = false; m.freezeWorldMatrix();
  }
  /** 射線與地形求交 */
  ray(o: Vector3, d: Vector3, max = 160): Vector3 | null {
    let t = 0, pt = 0; const s = this.soil, hAt = (x: number, z: number) => (s.inside(x, z) ? s.height(x, z) : baseHeight(x, z, this.mission));
    while (t < max) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t, g = y - hAt(x, z); if (g < .01) { let a = pt, b = t; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (o.y + d.y * m < hAt(o.x + d.x * m, o.z + d.z * m)) b = m; else a = m; } return new Vector3(o.x + d.x * b, o.y + d.y * b, o.z + d.z * b); } pt = t; t += Math.max(.12, g * .45); }
    return null;
  }
  /** 橋通車了：機具可以開上橋面 */ deck = false;
  groundAt(x: number, z: number) { if (this.deck && x > -3.5 && x < 3.5 && z > 2.2 && z < 22) return CREST + .07; return this.soil.inside(x, z) ? this.soil.height(x, z) : baseHeight(x, z, this.mission); }
  mud(x: number, z: number) { return clamp(this.soil.wet * (.6 + .8 * noise2(x * .3, z * .3))); }
}
const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
function toHalf(v: number) { f32[0] = v; const x = u32[0], s = (x >> 16) & 0x8000, e = ((x >> 23) & 255) - 112; if (e <= 0) return s; if (e >= 31) return s | 0x7bff; return s | (e << 10) | ((x >> 13) & 0x3ff); }
