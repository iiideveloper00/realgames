import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { F32, I16, I8, indices, pack, U8 } from '../core/vb';
import type { Scene } from '@babylonjs/core/scene';
import type { Material } from '@babylonjs/core/Materials/material';

export type V3 = [number, number, number]; export type V2 = [number, number];
/** 表面：顏色(線性)、金屬度、粗糙度、是否會掉漆 */
export interface Surf { c: V3; m: number; r: number; w: number }
const hex = (h: number): V3 => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255].map(v => v ** 2.2) as V3;
const S = (h: number, m: number, r: number, w: number): Surf => ({ c: hex(h), m, r, w });
export const SURF = {
  yellow: S(0xe39207, 0, .42, 1), charcoal: S(0x33373a, 0, .55, 1), frame: S(0x25282a, .1, .6, .8), steel: S(0x8b8d8c, .9, .42, .2), worn: S(0xa8a39a, .95, .34, 0), chrome: S(0xdadcde, 1, .09, 0),
  rubber: S(0x1b1b1c, 0, .86, 0), track: S(0x55504a, .75, .55, 0), black: S(0x151617, 0, .5, 0), glassf: S(0x22282b, .2, .3, 0), orange: S(0xe06a1c, 0, .42, 1), white: S(0xe4e2da, 0, .45, 1), red: S(0xb3261c, 0, .42, 1),
  blue: S(0x1f5a86, 0, .42, 1), green: S(0x2e6b4f, 0, .45, 1), rust: S(0x7a4026, .35, .8, 0), girder: S(0x8f3324, .15, .58, 1), concrete: S(0xa9a69d, 0, .88, 0), concrete2: S(0x8d8b84, 0, .9, 0), wood: S(0x9a7546, 0, .8, 0), cable: S(0x3c3d3f, .8, .5, 0), seat: S(0x2a2c30, 0, .8, 0), skin: S(0xc08a66, 0, .6, 0), vest: S(0xe8f03a, 0, .7, 0), denim: S(0x2f3e58, 0, .85, 0), asphalt: S(0x3b3c3e, 0, .92, 0), line: S(0xe6e3d8, 0, .7, 0), pipe: S(0x2f6f9a, 0, .4, 1), lampw: S(0xfff4dc, 0, .2, 0), lampr: S(0xd8281a, 0, .25, 0), lampa: S(0xff9a1a, 0, .25, 0), tarp: S(0x2c5f8e, 0, .6, 0), bark: S(0x5a4a3a, 0, .95, 0),
};

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** 目前的擺放：位置＋尤拉角（x→y→z） */
export interface At { p?: V3; r?: V3; s?: V3 }

export class Geo {
  /** 省倒角：1＝細的零件不倒角、2＝全部不倒角（遠景用） */ plain = 0; pos: number[] = []; nor: number[] = []; col: number[] = []; mr: number[] = []; ind: number[] = [];
  private m = [1, 0, 0, 0, 1, 0, 0, 0, 1]; private t: V3 = [0, 0, 0]; private sc: V3 = [1, 1, 1];
  at(a: At = {}) {
    const [x, y, z] = a.r ?? [0, 0, 0], cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(z), sz = Math.sin(z);
    // R = Ry * Rx * Rz（與 Babylon 的 yaw-pitch-roll 相同，左手系）
    this.m = [cy * cz + sy * sx * sz, -cy * sz + sy * sx * cz, sy * cx, cx * sz, cx * cz, -sx, -sy * cz + cy * sx * sz, sy * sz + cy * sx * cz, cy * cx];
    this.t = a.p ?? [0, 0, 0]; this.sc = a.s ?? [1, 1, 1]; return this;
  }
  private P(v: V3): V3 { const [a, b, c] = [v[0] * this.sc[0], v[1] * this.sc[1], v[2] * this.sc[2]], m = this.m; return [m[0] * a + m[1] * b + m[2] * c + this.t[0], m[3] * a + m[4] * b + m[5] * c + this.t[1], m[6] * a + m[7] * b + m[8] * c + this.t[2]]; }
  private D(v: V3): V3 { const [a, b, c] = [v[0] / this.sc[0], v[1] / this.sc[1], v[2] / this.sc[2]], m = this.m; return norm([m[0] * a + m[1] * b + m[2] * c, m[3] * a + m[4] * b + m[5] * c, m[6] * a + m[7] * b + m[8] * c]); }
  vert(p: V3, n: V3, s: Surf, wear = 0, ao = 1) { this.pos.push(...this.P(p)); this.nor.push(...this.D(n)); this.col.push(s.c[0] * ao, s.c[1] * ao, s.c[2] * ao, 1); this.mr.push(s.m, s.r, s.w, wear); return this.pos.length / 3 - 1; }
  /** 依法線自動修正繞向（Babylon 左手系：正面為順時針） */
  tri(a: number, b: number, c: number) {
    const g = (i: number, A: number[]): V3 => [A[i * 3], A[i * 3 + 1], A[i * 3 + 2]], n = cross(sub(g(b, this.pos), g(a, this.pos)), sub(g(c, this.pos), g(a, this.pos))), m = g(a, this.nor), k = g(b, this.nor), l = g(c, this.nor);
    if (dot(n, [m[0] + k[0] + l[0], m[1] + k[1] + l[1], m[2] + k[2] + l[2]]) < 0) this.ind.push(a, b, c); else this.ind.push(a, c, b);
  }
  /** 把另一個零件原樣接進來，只搬位置 */
  join(g: Geo, p: V3) { const o = this.pos.length / 3; for (let i = 0; i < g.pos.length; i++) this.pos.push(g.pos[i] + p[i % 3]); for (const v of g.nor) this.nor.push(v); for (const v of g.col) this.col.push(v); for (const v of g.mr) this.mr.push(v); for (const v of g.ind) this.ind.push(v + o); return this; }
  quad(a: number, b: number, c: number, d: number) { this.tri(a, b, c); this.tri(a, c, d); }
  face(ps: V3[], n: V3, s: Surf, wear = 0, ao = 1) { const i = ps.map(p => this.vert(p, n, s, wear, ao)); for (let k = 1; k < i.length - 1; k++) this.tri(i[0], i[k], i[k + 1]); }

  /** 倒角方塊，中心在原點 */
  box(w: number, h: number, d: number, s: Surf, b = .02, at?: At) {
    this.at(at); const X = w / 2, Y = h / 2, Z = d / 2; b = this.plain && (this.plain > 1 || Math.min(w, h, d) < .16) ? 0 : Math.min(b, X * .9, Y * .9, Z * .9); const x = X - b, y = Y - b, z = Z - b, id: Record<string, number> = {};
    const F: [V3, (u: number, v: number) => V3][] = [[[1, 0, 0], (u, v) => [X, u * y, v * z]], [[-1, 0, 0], (u, v) => [-X, u * y, v * z]], [[0, 1, 0], (u, v) => [u * x, Y, v * z]], [[0, -1, 0], (u, v) => [u * x, -Y, v * z]], [[0, 0, 1], (u, v) => [u * x, v * y, Z]], [[0, 0, -1], (u, v) => [u * x, v * y, -Z]]];
    F.forEach(([n, f], k) => { const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const p = f(u, v), i = this.vert(p, n, s, 0); const sg = [k === 0 ? 1 : k === 1 ? -1 : Math.sign(p[0]), k === 2 ? 1 : k === 3 ? -1 : Math.sign(p[1]), k === 4 ? 1 : k === 5 ? -1 : Math.sign(p[2])]; id[(k >> 1) + ':' + sg.join()] = i; return i; }); this.quad(q[0], q[1], q[2], q[3]); });
    if (b < .002) return this;
    const e = (k: number, a: number, c: number, sx: number, sy: number, sz: number) => { const o = this.pos.length / 3, i = id[k + ':' + [sx, sy, sz].join()]; for (const A of [this.pos, this.nor]) A.push(A[i * 3], A[i * 3 + 1], A[i * 3 + 2]); this.col.push(...this.col.slice(i * 4, i * 4 + 4)); this.mr.push(this.mr[i * 4], this.mr[i * 4 + 1], this.mr[i * 4 + 2], 1); return o; };
    for (const p of [-1, 1]) for (const q of [-1, 1]) {
      this.quad(e(1, 0, 0, -1, p, q), e(1, 0, 0, 1, p, q), e(2, 0, 0, 1, p, q), e(2, 0, 0, -1, p, q)); this.quad(e(0, 0, 0, p, -1, q), e(0, 0, 0, p, 1, q), e(2, 0, 0, p, 1, q), e(2, 0, 0, p, -1, q)); this.quad(e(0, 0, 0, p, q, -1), e(0, 0, 0, p, q, 1), e(1, 0, 0, p, q, 1), e(1, 0, 0, p, q, -1));
      for (const r of [-1, 1]) this.tri(e(0, 0, 0, p, q, r), e(1, 0, 0, p, q, r), e(2, 0, 0, p, q, r));
    }
    return this;
  }
  /** 側面輪廓 (z,y) 沿 x 擠出，兩側帶倒角。輪廓任意方向、可凹 */
  prism(pts: V2[], w: number, s: Surf, b = .02, at?: At, side: Surf = s, crease = .5) {
    this.at(at); let A = 0; const n = pts.length; for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; } const P = A < 0 ? [...pts].reverse() : pts;
    const en = P.map((p, i) => { const q = P[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] as V2; });
    const inn = P.map((p, i) => { const a = en[(i + n - 1) % n], c = en[i], k = 1 + a[0] * c[0] + a[1] * c[1]; const f = b / Math.max(.35, k); return [p[0] - (a[0] + c[0]) * f, p[1] - (a[1] + c[1]) * f] as V2; }); const X = w / 2;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, p = P[i], q = P[j], e = en[i], pe = en[(i + n - 1) % n], ne = en[j]; const sm = (u: V2, v: V2): V3 => (u[0] * v[0] + u[1] * v[1] > crease ? norm([0, u[1] + v[1], u[0] + v[0]]) : [0, u[1], u[0]]); const n0 = sm(e, pe), n1 = sm(e, ne);
      this.quad(this.vert([-X + b, p[1], p[0]], n0, side), this.vert([X - b, p[1], p[0]], n0, side), this.vert([X - b, q[1], q[0]], n1, side), this.vert([-X + b, q[1], q[0]], n1, side));
      if (b > .001) for (const d of [-1, 1]) this.quad(this.vert([d * (X - b), p[1], p[0]], n0, s, 1), this.vert([d * (X - b), q[1], q[0]], n1, s, 1), this.vert([d * X, inn[j][1], inn[j][0]], [d, 0, 0], s, 1), this.vert([d * X, inn[i][1], inn[i][0]], [d, 0, 0], s, 1));
    }
    const T = earclip(b > .001 ? inn : P), I = b > .001 ? inn : P; for (const d of [-1, 1]) { const v = I.map(p => this.vert([d * X, p[1], p[0]], [d, 0, 0], s)); for (const t of T) this.tri(v[t[0]], v[t[1]], v[t[2]]); }
    return this;
  }
  /** 旋轉體：輪廓 [半徑, 沿軸位置]，軸為 y */
  lathe(pr: V2[], seg: number, s: Surf, at?: At, cap = true, crease = .6) {
    this.at(at); const n = pr.length, en: V2[] = []; for (let i = 0; i < n - 1; i++) { const d = [pr[i + 1][0] - pr[i][0], pr[i + 1][1] - pr[i][1]], l = Math.hypot(d[0], d[1]) || 1; en.push([d[1] / l, -d[0] / l]); }
    for (let i = 0; i < n - 1; i++) {
      const nn = (a: V2, b?: V2): V2 => { if (!b || a[0] * b[0] + a[1] * b[1] < crease) return a; const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); return [x / l, y / l]; }; const n0 = nn(en[i], en[i - 1]), n1 = nn(en[i], en[i + 1]); let pa = -1, pb = -1;
      for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI * 2, c = Math.cos(a), q = Math.sin(a); const x = this.vert([pr[i][0] * c, pr[i][1], pr[i][0] * q], [n0[0] * c, n0[1], n0[0] * q], s), y = this.vert([pr[i + 1][0] * c, pr[i + 1][1], pr[i + 1][0] * q], [n1[0] * c, n1[1], n1[0] * q], s); if (k) this.quad(pa, pb, y, x); pa = x; pb = y; }
    }
    if (cap) for (const [e, d] of [[pr[0], pr[0][1] < pr[n - 1][1] ? -1 : 1], [pr[n - 1], pr[0][1] < pr[n - 1][1] ? 1 : -1]] as [V2, number][]) if (e[0] > .001) { const c = this.vert([0, e[1], 0], [0, d, 0], s); let p = -1; for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI * 2, x = this.vert([e[0] * Math.cos(a), e[1], e[0] * Math.sin(a)], [0, d, 0], s); if (k) this.tri(c, p, x); p = x; } }
    return this;
  }
  /** 沿 x 軸的圓柱（銷、輪子用），中心在 at.p */
  cylX(r: number, w: number, s: Surf, at: At = {}, seg = 14, b = .012) { const h = w / 2; b = Math.min(b, r * .5, h * .5); return this.lathe([[r - b, -h], [r, -h + b], [r, h - b], [r - b, h]], seg, s, { ...at, r: [at.r?.[0] ?? 0, at.r?.[1] ?? 0, (at.r?.[2] ?? 0) + Math.PI / 2] }); }
  cylZ(r: number, w: number, s: Surf, at: At = {}, seg = 14, b = .012) { const h = w / 2; b = Math.min(b, r * .5, h * .5); return this.lathe([[r - b, -h], [r, -h + b], [r, h - b], [r - b, h]], seg, s, { ...at, r: [(at.r?.[0] ?? 0) + Math.PI / 2, at.r?.[1] ?? 0, 0] }); }
  /** 兩點之間的桿（世界＝目前零件座標） */
  rod(a: V3, b: V3, r: number, s: Surf, seg = 6, r2 = r) {
    this.at(); const d = norm(sub(b, a)), u = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], d)), v = cross(d, u); let pa = -1, pb = -1;
    for (let k = 0; k <= seg; k++) { const t = k / seg * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), n: V3 = [u[0] * c + v[0] * q, u[1] * c + v[1] * q, u[2] * c + v[2] * q]; const x = this.vert([a[0] + n[0] * r, a[1] + n[1] * r, a[2] + n[2] * r], n, s), y = this.vert([b[0] + n[0] * r2, b[1] + n[1] * r2, b[2] + n[2] * r2], n, s); if (k) this.quad(pa, pb, y, x); pa = x; pb = y; }
    return this;
  }
  tube(p: V3[], r: number, s: Surf, seg = 6) { for (let i = 0; i < p.length - 1; i++) this.rod(p[i], p[i + 1], r, s, seg); return this; }
  /** 下垂的油管：二次曲線 */
  hose(a: V3, b: V3, sag: V3, r: number, n = 7, s: Surf = SURF.rubber) { const p: V3[] = []; for (let i = 0; i <= n; i++) { const t = i / n, k = 4 * t * (1 - t); p.push([a[0] + (b[0] - a[0]) * t + sag[0] * k, a[1] + (b[1] - a[1]) * t + sag[1] * k, a[2] + (b[2] - a[2]) * t + sag[2] * k]); } return this.tube(p, r, s, 5); }
  bolts(ps: V3[], r: number, axis: 'x' | 'z' | 'y', s: Surf = SURF.steel) { for (const p of ps) { const rr: V3 = axis === 'x' ? [0, 0, Math.PI / 2] : axis === 'z' ? [Math.PI / 2, 0, 0] : [0, 0, 0]; this.lathe([[r, -r * .5], [r * .92, r * .5]], 6, s, { p, r: rr }); } return this; }
  get tris() { return this.ind.length / 3; }
  mesh(name: string, scene: Scene, mat: Material | null) {
    // 每個頂點 28 位元組：位置 12、法線 4、顏色 8（線性色要 16 位元，暗色才不會斷階）、材質 4
    const n = this.pos.length / 3, B = new ArrayBuffer(n * 28), f = new Float32Array(B), b = new Int8Array(B), h = new Int16Array(B), u = new Uint8Array(B), P = this.pos, N = this.nor, C = this.col, M = this.mr;
    for (let i = 0; i < n; i++) { const a = i * 3, q = i * 4, o = i * 28; for (let k = 0; k < 3; k++) { f[i * 7 + k] = P[a + k]; b[o + 12 + k] = Math.round(N[a + k] * 127); h[i * 14 + 8 + k] = Math.min(1, C[q + k]) * 32767; } h[i * 14 + 11] = 32767; for (let k = 0; k < 4; k++) u[o + 24 + k] = Math.min(1, M[q + k]) * 255 + .5; }
    return packed(name, B, this.ind, scene, mat);
  }
}
/** 把幾個零件的頂點直接接成一個網格（同一種排法），不必另外留一份原始資料 */
export function joined(name: string, L: Mesh[], scene: Scene, mat: Material | null) {
  const D = L.map(m => new Uint8Array(m.getVertexBuffer('position')!.getData() as ArrayBuffer)), n = D.reduce((s, d) => s + d.length, 0), B = new Uint8Array(n), I: number[] = []; let o = 0; L.forEach((m, i) => { B.set(D[i], o); const q = o / 28, a = m.getIndices()!; for (let k = 0; k < a.length; k++) I.push(a[k] + q); o += D[i].length; }); return packed(name, B.buffer, I, scene, mat);
}
const packed = (name: string, B: ArrayBuffer, ind: ArrayLike<number>, scene: Scene, mat: Material | null) => { const n = B.byteLength / 28, m = new Mesh(name, scene); for (const v of pack(m, B, 28, [['position', 0, 3, F32, false], ['normal', 12, 3, I8, true], ['color', 16, 4, I16, true], ['mrw', 24, 4, U8, true]]).vbs) m.setVerticesBuffer(v); m.setIndices(indices(ind, n), n); m.material = mat; m.hasVertexAlpha = false; m.isPickable = false; return m; };
function earclip(p: V2[]) {
  const idx = p.map((_, i) => i), out: number[][] = []; const cr = (a: V2, b: V2, c: V2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); let guard = 0;
  while (idx.length > 3 && guard++ < 500) { let cut = false; for (let i = 0; i < idx.length; i++) { const a = idx[(i + idx.length - 1) % idx.length], b = idx[i], c = idx[(i + 1) % idx.length]; if (cr(p[a], p[b], p[c]) <= 1e-9) continue; if (idx.some(k => k !== a && k !== b && k !== c && cr(p[a], p[b], p[k]) >= 0 && cr(p[b], p[c], p[k]) >= 0 && cr(p[c], p[a], p[k]) >= 0)) continue; out.push([a, b, c]); idx.splice(i, 1); cut = true; break; } if (!cut) { idx.splice(0, 1); } }
  if (idx.length === 3) out.push([...idx]); return out;
}
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n: number): V2[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
