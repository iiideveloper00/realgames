import { Mesh } from '@babylonjs/core/Meshes/mesh';
import type { Buffer } from '@babylonjs/core/Buffers/buffer';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { Constants } from '@babylonjs/core/Engines/constants';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Matrix } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { Soil } from './soil';
import { baseHeight, CELL, CREST, HALF, N, surface } from './layout';
import { clamp, hash2, inFrames, noise2 } from '../core/util';
import { F32, I16, indices, pack, type Attr } from '../core/vb';

/** 一格最多送多少地形頂點（位元組） */ const ROOM = 52000;
interface Chunk { hi: Mesh; lo: Mesh; /** 28 位元組一個頂點：位置、法線、土況 */ f: Float32Array; h: Int16Array; b: Uint8Array; buf: Buffer; near: boolean; ci: number; cj: number; cx: number; cz: number; y0: number; y1: number; /** 幾格沒動過了 */ still: number }
export const TEX = 1024, TPM = TEX / (HALF * 2);
const VB = 28, ATTR: Attr[] = [['position', 0, 3, F32, false], ['normal', 12, 4, I16, true], ['soil', 20, 4, I16, true]], Q = 32767;
/** 只給陰影看的網格：近處畫細的，影子用粗的那份就夠 */ export const SHADOW_ONLY = 0x20000000;
const i16 = (v: number) => (v > 1 ? Q : v < -1 ? -Q : v * Q), VA = new Vector3(), VC = new Vector3(), I4 = Matrix.Identity();

export class Terrain {
  soil = new Soil(N, CELL, -HALF, -HALF);
  chunks: Chunk[] = [];
  /** R 壓痕高度(128 平) G 草 B 碎石 A 壓實光滑 */
  state = new Uint8Array(TEX * TEX * 4);
  stateTex: RawTexture; heightTex: RawTexture;
  private half = new Uint16Array(257 * 257); private hDirty = true; private hR = [0, 0, 256, 256]; private hT = 0; private buf = new Uint8Array(65536); private hb = new Uint16Array(4096); private odd = false; private next = 0;
  /** 開工時的地面；比它低的就是這一關挖出來的 */ ref: Float32Array | null = null;
  outer!: Mesh; mission = 1; /** r＝動到的格子範圍，null＝整塊 */ onRebuild?: (chunk: number, r: Int16Array | null) => void; meshMs = 0;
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
      const n = V * V + ring.length, B = new ArrayBuffer(n * VB), hi = new Mesh(`t${ci}_${cj}`, scene), lo = new Mesh(`tl${ci}_${cj}`, scene), { buf, vbs } = pack(hi, B, VB, ATTR, true);
      for (const [m, I] of [[hi, hiI], [lo, loI]] as [Mesh, Uint32Array][]) { for (const b of vbs) m.setVerticesBuffer(b, false, n); m.setIndices(indices(I, n), n); m.material = mat; m.receiveShadows = true; m.isPickable = false; m.alwaysSelectAsActiveMesh = false; m.freezeWorldMatrix(); }
      lo.layerMask = SHADOW_ONLY;
      this.chunks.push({ hi, lo, f: new Float32Array(B), h: new Int16Array(B), b: new Uint8Array(B), buf, near: true, still: 0, ci, cj, cx: -HALF + (ci + .5) * c * CELL, cz: -HALF + (cj + .5) * c * CELL, y0: 0, y1: 0 });
    }
    this.ring = ring;
  }
  private ring: number[]; /** 每塊還沒送完的範圍、這次送的範圍（格子座標） */ private pend = new Int16Array(64).fill(-1).map((_, i) => (i & 3) === 1 ? 0 : -1); private part = new Int16Array(64); private rush = 0;
  /** all＝整塊重算；否則只算 chunkRect 那一小塊，上傳也只傳那幾列 */
  private buildChunk(ch: Chunk, n: number, R: Int16Array | null) { const all = !R;
    const s = this.soil, c = s.chunk, V = c + 1, S = s.S, h = s.h, i0 = ch.ci * c, j0 = ch.cj * c, { f, h: H } = ch, ref = this.ref; let y0 = all ? 1e9 : ch.y0, y1 = all ? -1e9 : ch.y1; const inv = 1 / (2 * s.cell), q = n * 4; const a0 = R ? clamp(R[q] - i0, 0, c) : 0, b0 = R ? clamp(R[q + 1] - j0, 0, c) : 0, a1 = R ? clamp(R[q + 2] - i0, 0, c) : c, b1 = R ? clamp(R[q + 3] - j0, 0, c) : c, edge = a0 === 0 || b0 === 0 || a1 === c || b1 === c;
    for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) {
      const gi = i0 + i, gj = j0 + j, g = gj * S + gi, v = j * V + i, k = v * 7, e = v * 14, y = h[g];
      const dx = (h[gi > 0 ? g - 1 : g] - h[gi < S - 1 ? g + 1 : g]) * inv, dz = (h[gj > 0 ? g - S : g] - h[gj < S - 1 ? g + S : g]) * inv, q = Q / Math.sqrt(dx * dx + 1 + dz * dz);
      f[k] = s.ox + gi * s.cell; f[k + 1] = y; f[k + 2] = s.oz + gj * s.cell; H[e + 6] = dx * q; H[e + 7] = q; H[e + 8] = dz * q;
      H[e + 10] = i16((s.o[g] - (y - s.l[g])) * .125); H[e + 11] = i16(s.l[g] * .125); H[e + 12] = ref ? clamp((ref[g] - y) * .4, 0, .4) * (Q / 16) : 0; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    if (edge) for (let r = 0; r < this.ring.length; r++) { const a = this.ring[r] * VB, b = (V * V + r) * VB; ch.b.copyWithin(b, a, a + VB); f[b / 4 + 1] -= .9; }
    if (all) ch.buf.updateDirectly(ch.b as any, 0, undefined, true); else { const eng = this.scene.getEngine(), g = ch.buf.getBuffer()!, o = b0 * V * VB, sk = V * V * VB; eng.updateDynamicVertexBuffer(g, ch.b.subarray(o, (b1 + 1) * V * VB), o); if (edge) eng.updateDynamicVertexBuffer(g, ch.b.subarray(sk), sk); }
    ch.still = 0; (ch.lo as any)._lit = false; if (!all && y0 === ch.y0 && y1 === ch.y1) return; ch.y0 = y0; ch.y1 = y1; /* 平的地塊沒有影子可投 */ (ch.lo as any)._flat = y1 - y0 < .4;
    const x0 = s.ox + i0 * s.cell, z0 = s.oz + j0 * s.cell, w = c * s.cell; VA.set(x0, y0 - .5, z0); VC.set(x0 + w, y1 + .2, z0 + w); ch.hi.getBoundingInfo().reConstruct(VA, VC, I4); ch.lo.getBoundingInfo().reConstruct(VA, VC, I4);
  }
  /** 太陽的方向 */ sun: { x: number; y: number; z: number } = { x: 0, y: 1, z: 0 }; private sunK = 0; /** 東西最多的自由工地才省地面的影子：省了坡腳那條細暗線會淡一點 */ thrift = false;
  /** 整塊都朝著太陽的地，投不出影子。土靜下來之後一格算一塊；一動土就先當作有影子 */
  private lit() { if (!this.thrift && this.sunK === 9) return; const S = this.sun, k = this.thrift ? S.x * 7.1 + S.y * 3.3 + S.z : 9; if (Math.abs(k - this.sunK) > 1e-4) { this.sunK = k; for (const c of this.chunks) { c.still = 0; (c.lo as any)._lit = false; } if (!this.thrift) return; } let one = true; for (const c of this.chunks) if (c.still < 99) { c.still++; if (one && c.still > 20) { c.still = 99; one = false; (c.lo as any)._lit = this.thrift && this.faces(c); } } }
  private faces(ch: Chunk) { const s = this.soil, h = s.h, W = s.S, c = s.chunk, k = 1 / s.cell, L = this.sun, a = L.x * k, b = L.z * k, top = L.y - .05; for (let j = ch.cj * c, J = j + c; j <= J; j++) for (let i = ch.ci * c, I = i + c; i <= I; i++) { const g = j * W + i, y = h[g], x0 = i ? (y - h[g - 1]) * a : 0, x1 = i < W - 1 ? (h[g + 1] - y) * a : 0, z0 = j ? (y - h[g - W]) * b : 0, z1 = j < W - 1 ? (h[g + W] - y) * b : 0; if ((x0 > x1 ? x0 : x1) + (z0 > z1 ? z0 : z1) > top) return false; } return true; }
  /** 依任務重設地形與表面 */
  /** 上一次鋪好的工地。首頁→開工、重來都是同一塊地，直接抄回來，不用重算 */
  private memo: { m: number; a: Record<'h' | 'l' | 'o' | 'pipe', Float32Array>; hard: Uint8Array; st: Uint32Array } | null = null; private outerM = 0;
  /** 只還原土，不動地表貼圖。soft＝首頁示範挖完一輪時用，只補有變的地方 */
  refill(soft = false) { const q = this.memo, s = this.soil; if (!q || q.m !== this.mission) return false; for (const k of ['l', 'o', 'pipe'] as const) s[k].set(q.a[k]); s.hard.set(q.hard); s.active.fill(0); if (soft) this.morph(k => q.a.h[k]); else { s.h.set(q.a.h); s.touchAll(); } return true; }
  /** 整片換成新高度（完工縮時）：只標真的變了的範圍，之後幾格在額度內輪流補 */
  morph(at: (k: number) => number, loose = false) {
    const s = this.soil, { S, C, chunk: c, h, l } = s; this.rush = 20; for (let j = 0; j < S; j++) for (let a = 0; a < C; a++) { let u = -1, v = -1; for (let i = a * c, e = a === C - 1 ? S : i + c; i < e; i++) { const k = j * S + i, y = at(k); if (Math.abs(y - h[k]) > .002 || loose && l[k]) { h[k] = y; if (loose) l[k] = 0; if (u < 0) u = i; v = i; } } if (u >= 0) s.mark(u, j, v, j); }
  }
  async reset(m: number, fill: (s: Soil, row?: number, end?: number) => void) {
    this.soil.collapsed = this.soil.moved = 0;
    this.mission = m; if (this.refill()) { await this.paint(this.memo!.st); return this.done(m); }
    if (m < 6 || m >= 21) await inFrames('soil', this.soil.S, y => fill(this.soil, y, y + 1));
    else fill(this.soil);
    const st = new Uint32Array(65536);
    await inFrames('surface', 256, y => { for (let x = 0; x < 256; x++) {
      const [g, r] = surface(-HALF + (x + .5) / 4, -HALF + (y + .5) / 4, m); st[y * 256 + x] = 128 | (g * 255) << 8 | (r * 255) << 16;
    } });
    await this.paint(st);
    if (m < 11 || m > 20 && m < 26) { const s = this.soil; this.memo = { m, a: { h: s.h.slice(), l: s.l.slice(), o: s.o.slice(), pipe: s.pipe.slice() }, hard: s.hard.slice(), st }; } this.outerM = 0; await this.done(m);
  }
  /** 在進場遮幕下先建好整片地形，讓碰撞體一次讀到還原後的高度。 */
  async prepare() {
    const s = this.soil;
    await inFrames('chunk', this.chunks.length, k => {
      if (s.chunkDirty[k] !== 1) return;
      this.buildChunk(this.chunks[k], k, null);
      this.pend[4 * k + 1] = s.chunk + 1; this.pend[4 * k + 3] = -1;
      s.chunkDirty[k] = 0; this.onRebuild?.(k, null);
    });
    if (!this.hDirty) return;
    // 啟動時整張高度圖都髒了，分列轉成半精度並上傳。
    await inFrames('height', Math.ceil(s.S / 8), i => {
      this.hR[0] = 0; this.hR[1] = i * 8; this.hR[2] = s.S - 1; this.hR[3] = Math.min(s.S - 1, i * 8 + 7);
      this.sendHeight();
    });
    this.hDirty = false;
  }
  /** 256² 的底圖放大成 1024² 表面狀態 */
  private paint(st: Uint32Array) { const d = new Uint32Array(this.state.buffer); return inFrames('paint', 256, y => { const o = y * 4 * TEX; for (let x = 0; x < 256; x++) d.fill(st[y * 256 + x], o + x * 4, o + x * 4 + 4); for (let b = 1; b < 4; b++) d.copyWithin(o + b * TEX, o, o + TEX); }); }
  private async done(m: number) { this.stateTex.update(this.state); this.texRects.length = 0; this.soil.stateRects.length = 0; this.soil.chunkDirty.fill(1); if (this.outerM !== m) await this.buildOuter(); this.outerM = m; this.hDirty = true; this.hR = [0, 0, this.soil.S - 1, this.soil.S - 1]; }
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
    // 兩件事輪流做：這一格補網格，下一格補地表貼圖；畫面上看不出來，每格要送的資料少一半
    const s = this.soil, t0 = performance.now(), slow = dt > .025; this.lit(); this.odd = !this.odd; let n = 0;
    // 一次只補一塊（縮時可以多塊）、輪流來，沒輪到的先累積；一格最多送 ROOM，大塊就分幾列幾列補。裙邊蓋住還沒補到的接縫
    const C = this.chunks.length, from = this.next, P = this.pend, Z = this.part, V = s.chunk + 1, rush = this.rush > 0; if (rush) this.rush--; let left = rush ? 99 : slow ? 2 : 1, room = ROOM;
    if (this.odd || slow || rush) for (let o = 0; o < C; o++) {
      const k = (from + o) % C, q = k * 4, d = s.chunkDirty[k], H = this.hR, idle = P[q + 3] < P[q + 1]; if (!d && idle) continue;
      if (d === 1) { s.chunkDirty[k] = 0; P[q + 3] = -1; P[q + 1] = 0; this.next = (k + 1) % C; this.buildChunk(this.chunks[k], k, null); H[0] = H[1] = 0; H[2] = H[3] = s.S - 1; this.hDirty = true; this.onRebuild?.(k, null); n++; continue; }
      if (left < 1 || room < V * VB * 6) continue; if (idle) { const R = s.chunkRect, y = this.chunks[k].cj * s.chunk; P[q] = R[q]; P[q + 1] = Math.max(y, R[q + 1]); P[q + 2] = R[q + 2]; P[q + 3] = Math.min(y + s.chunk, R[q + 3]); s.chunkDirty[k] = 0; if (P[q + 3] < P[q + 1]) continue; }
      Z[q] = P[q]; Z[q + 1] = P[q + 1]; Z[q + 2] = P[q + 2]; Z[q + 3] = Math.min(P[q + 3], P[q + 1] + ((room / (V * VB)) | 0) - 1); P[q + 1] = Z[q + 3] + 1; room -= (Z[q + 3] - Z[q + 1] + 1) * V * VB + this.ring.length * VB; left--; this.next = (k + 1) % C;
      this.buildChunk(this.chunks[k], k, Z); H[0] = Math.min(H[0], Z[q]); H[1] = Math.min(H[1], Z[q + 1]); H[2] = Math.max(H[2], Z[q + 2]); H[3] = Math.max(H[3], Z[q + 3]); this.hDirty = true; this.onRebuild?.(k, Z); n++;
    }
    if (!this.odd || slow) {
      const S = s.stateRects; if (S.length) { for (let i = 0; i < S.length; i++) this.refresh(S[i]); S.length = 0; }
      const T = this.texRects; if (T.length) { const it = this.stateTex.getInternalTexture()!, eng: any = this.scene.getEngine(); for (let i = 0; i < T.length; i++) { const r = T[i], w = r[2] - r[0] + 1, rows = Math.max(1, (this.buf.length / (w * 4)) | 0); for (let y0 = r[1]; y0 <= r[3]; y0 += rows) { const h = Math.min(rows, r[3] - y0 + 1); for (let y = 0; y < h; y++) { const o = ((y0 + y) * TEX + r[0]) * 4; this.buf.set(this.state.subarray(o, o + w * 4), y * w * 4); } eng.updateTextureData(it, this.buf.subarray(0, w * h * 4), r[0], y0, w, h); } } T.length = 0; }
    }
    this.hT -= dt; if (this.hDirty && this.hT <= 0) { this.hT = .12; this.hDirty = false; this.sendHeight(); }
    for (let i = 0; i < this.chunks.length; i++) { const c = this.chunks[i], x = cam.x - c.cx, z = cam.z - c.cz, near = x*x + cam.y*cam.y + z*z <= lodDist*lodDist; if (c.near !== near) { c.near = near; c.hi.setEnabled(near); c.lo.layerMask = near ? SHADOW_ONLY : 0x0fffffff; } }
    if (n) this.meshMs = performance.now() - t0;
  }
  /** 水面要查的高度圖：只送動過的那一塊 */
  private sendHeight() {
    const s = this.soil, H = this.hR, S = s.S; let a = H[0], b = H[2]; const c = H[1], e = H[3], h = e - c + 1; H[0] = H[1] = 1e4; H[2] = H[3] = -1; if (h < 1) return; const put = (x: number, w: number) => { if (this.hb.length < w * h) this.hb = new Uint16Array(w * h * 2); for (let y = 0; y < h; y++) this.hb.set(this.half.subarray((c + y) * S + x, (c + y) * S + x + w), y * w); (this.scene.getEngine() as any).updateTextureData(this.heightTex.getInternalTexture(), this.hb.subarray(0, w * h), x, c, w, h); };
    for (let j = c; j <= e; j++) for (let i = j * S + a, q = j * S + b; i <= q; i++) this.half[i] = toHalf(s.h[i]);
    // 每列要湊成 4 的倍數位元組：奇數欄就多帶一欄，已經整片寬就分兩次
    if ((b - a + 1) & 1) { if (a) a--; else if (b < S - 1) b++; else { put(0, S - 1); put(S - 2, 2); return; } } put(a, b - a + 1);
  }
  /** 外圍粗網格（到 420 m） */
  private async buildOuter() {
    const xs: number[] = []; for (let v = 0; v <= 32; v += 2) xs.push(v); let st = 3; while (xs[xs.length - 1] < 430) { xs.push(xs[xs.length - 1] + st); st *= 1.17; } const ax = [...xs.slice(1).reverse().map(v => -v), ...xs]; const az = this.mission >= 6 && this.mission < 11 ? [...ax.filter(z => z < -134 || z > -90), -132, -129, -126, -123, -112, -101, -98, -95, -92].sort((a, b) => a - b) : ax; const V = ax.length, W = az.length, ind: number[] = [], ring: [number, number][] = [], ix = [ax.indexOf(-32), ax.indexOf(32)], jz = [az.indexOf(-32), az.indexOf(32)]; for (const i of ix) for (let j = jz[0]; j < jz[1]; j++) ring.push([j * V + i, (j + 1) * V + i]); for (const j of jz) for (let i = ix[0]; i < ix[1]; i++) ring.push([j * V + i, j * V + i + 1]); const n = V * W + ring.length * 2, B = new ArrayBuffer(n * VB), F = new Float32Array(B), I = new Int16Array(B);
    await inFrames('outer', W, j => { for (let i = 0; i < V; i++) { const x = ax[i], z = az[j], y = baseHeight(x, z, this.mission), e = Math.max(.5, Math.hypot(x, z) * .02); const a = baseHeight(x - e, z, this.mission) - baseHeight(x + e, z, this.mission), b = baseHeight(x, z - e, this.mission) - baseHeight(x, z + e, this.mission), l = Math.hypot(a, b, 2 * e); const k = (j * V + i) * 7, o = k * 2; F[k] = x; F[k + 1] = y - .015; F[k + 2] = z; I[o + 6] = a / l * Q; I[o + 7] = 2 * e / l * Q; I[o + 8] = b / l * Q; const [g, r] = surface(x, z, this.mission); I[o + 12] = i16((1 + clamp(g) * .5 + (r > .5 ? 10 : 0)) / 16); } });
    for (let j = 0; j < W - 1; j++) for (let i = 0; i < V - 1; i++) { const mx = (ax[i] + ax[i + 1]) / 2, mz = (az[j] + az[j + 1]) / 2; if (Math.abs(mx) < 32 && Math.abs(mz) < 32) continue; const p = j * V + i; ind.push(p, p + 1, p + V + 1, p, p + V + 1, p + V); }
    // 外圈的格子粗，陡坡的地方會跟內圈對不齊：沿著接縫往下垂一片，才不會看穿
    { const U = new Uint8Array(B); ring.forEach(([a, b], q) => { const o = V * W + q * 2; for (const [f, t] of [[a, o], [b, o + 1]]) { U.copyWithin(t * VB, f * VB, (f + 1) * VB); F[t * 7 + 1] -= 2.6; } ind.push(a, b, o + 1, a, o + 1, o, b, a, o, b, o, o + 1); }); }
    this.outer?.dispose(); const m = this.outer = new Mesh('outer', this.scene); for (const v of pack(m, B, VB, ATTR).vbs) m.setVerticesBuffer(v); m.setIndices(indices(ind, n), n); m.material = this.mat; m.receiveShadows = false; m.isPickable = false; m.freezeWorldMatrix();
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
export function toHalf(v: number) { f32[0] = v; const x = u32[0], s = (x >> 16) & 0x8000, e = ((x >> 23) & 255) - 112; if (e <= 0) return s; if (e >= 31) return s | 0x7bff; return s | (e << 10) | ((x >> 13) & 0x3ff); }
