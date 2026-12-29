import { Vector3, Quaternion } from '@babylonjs/core/Maths/math.vector';
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { Machine, TrackSet, crawl, type Ctl, type Ctx } from './base';
import { Geo, SURF, arc, type V2, type V3 } from '../geo/build';
import { clamp, damp, hash2, lerp, wrapPi } from '../core/util';
import type { Design } from '../world/layout';
import { designAt, designY } from '../world/layout';

const L1 = 5.9, L2 = 2.95, L3 = 1.5, PY = 1.78, PZ = .55, D2R = Math.PI / 180;
const dir = (a: number): V2 => [Math.cos(a), Math.sin(a)];
/** 局部 (沿桿, 法向) → 平面 (r,h) */
const loc = (o: V2, a: number, u: number, v: number): V2 => [o[0] + Math.cos(a) * u - Math.sin(a) * v, o[1] + Math.sin(a) * u + Math.cos(a) * v];

export type DigPhase = 'idle' | 'move' | 'bite' | 'drag' | 'lift' | 'carry' | 'dump';
export interface DigTarget { x: number; y: number; z: number; dump: boolean; dumpY: number; release?: boolean }

export class Excavator extends Machine {
  readonly kind = 'excavator'; readonly len = 4.6; readonly wid = 2.9;
  swing: TransformNode; boomN: TransformNode; stickN: TransformNode; buckN: TransformNode; track: TrackSet; private ph = { p: 0 };
  /** 迴轉、大臂、小臂、鏟斗（都是絕對俯仰角） */
  q = [0, 42 * D2R, -72 * D2R, -150 * D2R]; qv = [0, 0, 0, 0]; private cylB: Mesh[] = []; private cylR: Mesh[] = []; private rocker: Mesh; private hlink: Mesh;
  fill = 0; cap = 1.5; level = 0; hw = .72; soilMesh: Mesh; phase: DigPhase = 'idle'; private pt = 0; private dig0 = { x: 0, y: 0, z: 0 }; private dragged = 0; private carryY = 2.6;
  private lastTip: Vector3 | null = null; resist = 0; design: Design | null = null; guard = true; onPipe?: (p: Vector3) => void; onScoop?: (v: number) => void; onDump?: (v: number) => void; dumping = false; tip = new Vector3(); private clankT = 0; private bucketScale = 1; speed = 1; operator!: Mesh;

  constructor(ctx: Ctx) {
    super(ctx, 'exc'); const Y = SURF.yellow, K = SURF.charcoal, F = SURF.frame; const u = new Geo();
    TrackSet.frame(u, 1.18, 1.72, .47, .53, .62, .5); u.box(1.5, .34, 2.1, F, .06, { p: [0, .82, 0] }); u.lathe([[.72, .98], [.72, 1.14], [.6, 1.16]], 28, SURF.steel, {}); this.part(u, 'under', this.root);
    this.track = new TrackSet(this, 1.18, 1.72, .47, .53, .62, this.root);
    this.swing = this.node('swing', this.root, [0, 0, 0]); this.part(this.body(), 'body', this.swing); this.glassPart(this.windows(), this.swing);
    this.boomN = this.node('boom', this.swing, [0, PY, PZ]); this.stickN = this.node('stick', this.swing, [0, 0, 0]); this.buckN = this.node('buck', this.swing, [0, 0, 0]);
    const b = new Geo(), bp: V2[] = [...arc(0, 0, .3, Math.PI * .55, Math.PI * 1.45, 6), [.35, -.26], [1.7, .5], [2.35, .78], [2.95, .74], [5.5, -.16], ...arc(5.9, 0, .22, -Math.PI * .5, Math.PI * .5, 5), [5.4, .34], [3.3, 1.42], [2.75, 1.62], [2.15, 1.56], [1.5, 1.24]];
    b.prism(bp, .5, Y, .035); b.cylX(.17, .74, SURF.steel, { p: [0, 0, 0] }, 16); b.cylX(.13, .62, SURF.steel, { p: [0, 0, 5.9] }, 16);
    for (const s of [-1, 1]) { b.prism(arc(2.5, 1.02, .24, 0, 6.283, 12).slice(0, 12), .05, K, .01, { p: [s * .265, 0, 0] }); b.prism([[2.35, 1.5], [2.55, 1.98], [2.75, 1.98], [2.95, 1.5]], .05, Y, .012, { p: [s * .16, 0, 0] }); b.tube([[s * .17, 1.36, 1.5], [s * .17, 1.66, 2.1], [s * .17, 1.74, 2.75], [s * .17, 1.54, 3.4], [s * .17, .52, 5.3]], .024, SURF.black, 5); b.tube([[s * .11, 1.36, 1.5], [s * .11, 1.66, 2.1], [s * .11, 1.74, 2.75], [s * .11, 1.54, 3.4], [s * .11, .52, 5.3]], .02, SURF.steel, 5); for (const [z, y] of [[2.1, 1.64], [3.4, 1.47], [4.4, .97]]) b.box(.1, .06, .1, F, .01, { p: [s * .14, y + .03, z] }); }
    b.cylX(.14, .8, SURF.steel, { p: [0, 1.02, 2.5] }, 14); b.cylX(.07, .42, SURF.steel, { p: [0, 1.88, 2.65] }, 12); b.box(.16, .2, .14, K, .03, { p: [.36, 1.36, 3.0] }); b.box(.15, .13, .02, SURF.lampw, .005, { p: [.36, 1.36, 3.08] }); this.part(b, 'boomm', this.boomN);
    const s = new Geo(); s.prism([[-1.02, .34], [-.95, .62], [-.72, .66], [.15, .42], [2.75, .18], ...arc(2.95, 0, .17, Math.PI * .5, -Math.PI * .5, 5), [2.6, -.19], [.4, -.36], ...arc(0, -.05, .3, -Math.PI * .5, -Math.PI, 3), [-.55, .1]], .4, Y, .03);
    s.cylX(.13, .56, SURF.steel, { p: [0, 0, 0] }, 14); s.cylX(.09, .5, SURF.steel, { p: [0, .5, -.86] }, 12); s.cylX(.1, .6, SURF.steel, { p: [0, 0, L2] }, 14); s.cylX(.075, .54, SURF.steel, { p: [0, .06, 2.42] }, 12); for (const e of [-1, 1]) { s.prism([[.1, .4], [.18, .72], [.36, .72], [.5, .36]], .05, Y, .01, { p: [e * .12, 0, 0] }); s.hose([e * .16, .55, .3], [e * .16, .3, 1.9], [0, .12, 0], .02, 5); } s.cylX(.06, .32, SURF.steel, { p: [0, .62, .27] }, 10); this.part(s, 'stickm', this.stickN);
    this.part(this.bucket(), 'bucketm', this.buckN); this.soilMesh = this.heap();
    const cyl = (r: number, rr: number, len: number, xs: number[]) => { const A = new Geo(), B = new Geo(); for (const x of xs) { A.lathe([[r * .8, 0], [r, .02], [r, len - .06], [r * 1.12, len - .05], [r * 1.12, len + .03], [r * .8, len + .05]], 16, Y, { p: [x, 0, 0], r: [Math.PI / 2, 0, 0] }); A.cylX(r * 1.05, .14, K, { p: [x, 0, 0] }, 12); A.tube([[x + r * .9, r * .8, .1], [x + r * .9, r * .9, len * .9]], .018, SURF.steel, 5); B.lathe([[rr, .02], [rr, len + .1]], 14, SURF.chrome, { p: [x, 0, 0], r: [Math.PI / 2, 0, 0] }); B.cylX(rr * 1.9, .13, K, { p: [x, 0, 0] }, 12); } this.cylB.push(this.part(A, 'cb', this.swing)); this.cylR.push(this.part(B, 'cr', this.swing)); };
    cyl(.11, .062, 1.55, [-.4, .4]); cyl(.115, .065, 1.95, [0]); cyl(.1, .055, 1.45, [0]);
    const rk = new Geo(); for (const e of [-1, 1]) rk.box(.05, .13, .62, K, .02, { p: [e * .25, 0, .28] }); rk.cylX(.06, .56, SURF.steel, { p: [0, 0, .56] }, 10); this.rocker = this.part(rk, 'rocker', this.swing); const hl = new Geo(); hl.box(.3, .14, .5, K, .04, { p: [0, 0, .28] }); hl.cylX(.09, .36, K, { p: [0, 0, 0] }, 12); hl.cylX(.09, .36, K, { p: [0, 0, .56] }, 12); this.hlink = this.part(hl, 'hlink', this.swing);
    this.pose();
  }
  private body() {
    const g = new Geo(), Y = SURF.yellow, K = SURF.charcoal, F = SURF.frame, B = SURF.black;
    g.box(2.7, .16, 4.1, F, .04, { p: [0, 1.24, -.62] });                                                        // 迴轉平台
    g.prism([[-2.95, 1.35], [-2.95, 2.05], [-2.8, 2.22], [-2.05, 2.3], [-2.05, 1.32], [-2.8, 1.26]], 2.74, Y, .12, {}, Y, .3);   // 配重
    g.box(2.2, .05, .5, K, .02, { p: [0, 1.62, -2.95] }); for (const s of [-1, 1]) { g.box(.26, .12, .04, SURF.lampr, .02, { p: [s * 1.02, 1.95, -2.96] }); g.lathe([[.05, 0], [.05, .1], [.03, .14]], 10, K, { p: [s * .7, 2.26, -2.4] }); }
    g.prism([[-2.05, 1.32], [-2.05, 2.24], [-1.9, 2.32], [-.62, 2.32], [-.5, 2.2], [-.5, 1.32]], 2.66, Y, .06);       // 引擎室
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) g.box(.02, .035, .95, B, .005, { p: [s * 1.335, 1.55 + i * .085, -1.35], r: [0, 0, s * .5] });
    g.box(1.1, .1, 1.0, K, .04, { p: [.2, 2.36, -1.3] }); for (let i = 0; i < 6; i++) g.box(.9, .02, .05, B, .004, { p: [.2, 2.42, -1.68 + i * .15] });
    g.lathe([[.085, 0], [.085, .5], [.07, .52], [.07, .3]], 14, SURF.rust, { p: [.95, 2.3, -1.55] }, false); g.lathe([[.15, 0], [.15, .3], [.13, .32]], 14, F, { p: [.95, 2.28, -1.55] });
    g.lathe([[.16, 0], [.17, .05], [.17, .26], [.12, .31]], 16, F, { p: [-.8, 2.3, -1.2] });                          // 空濾
    // 右側：工具箱、油箱、階梯、扶手
    g.prism([[-.5, 1.32], [-.5, 2.12], [.35, 2.12], [.42, 2.05], [.42, 1.32]], .82, Y, .05, { p: [.92, 0, 0] }); g.prism([[.42, 1.32], [.42, 1.82], [1.32, 1.72], [1.42, 1.6], [1.42, 1.32]], .82, Y, .05, { p: [.92, 0, 0] });
    for (let i = 0; i < 3; i++) g.box(.5, .025, .2, B, .005, { p: [.95, 1.84 - i * .0 - i * .04 + .01, .55 + i * .28] }); g.cylZ(.07, .05, K, { p: [1.1, 2.14, -.1], r: [Math.PI / 2, 0, 0] }, 12);
    const R = SURF.black; g.tube([[1.28, 1.7, 1.38], [1.28, 2.45, 1.2], [1.28, 2.85, .3], [1.28, 2.85, -1.9], [1.28, 2.32, -1.9]], .022, R, 6); g.tube([[1.28, 2.6, -1.9], [1.28, 2.6, .75]], .016, R, 5); for (const z of [-1.2, -.4, .3]) g.rod([1.28, 2.1, z], [1.28, 2.85, z], .018, R, 5); g.tube([[.55, 2.12, -.4], [.55, 2.85, -.4], [.55, 2.85, .3], [.55, 2.12, .3]], .018, R, 5);
    // 大臂座、迴轉馬達
    for (const s of [-1, 1]) g.prism([[-.15, 1.3], [.1, 1.98], [.55, 2.06], [.95, 1.75], [1.35, 1.32]], .07, F, .015, { p: [s * .34, 0, 0] }); g.box(.6, .3, .5, K, .04, { p: [0, 1.46, -.25] }); g.cylX(.1, .98, SURF.steel, { p: [0, 1.36, 1.1] }, 12);
    for (let i = -2; i <= 2; i++) g.hose([i * .07, 1.55, .1], [i * .08, 2.05, .75], [0, .32, -.18], .026, 8);
    // 駕駛艙骨架
    const c: V2[] = [[-.42, 1.34], [-.42, 3.02], [-.3, 3.12], [1.02, 3.12], [1.2, 3.0], [1.52, 2.1], [1.52, 1.34]]; const X0 = -1.38, X1 = -.42; const path = (x: number): V3[] => [...c, c[0]].map(p => [x, p[1], p[0]] as V3);
    for (const x of [X0, X1]) { g.tube(path(x), .045, K, 7); g.rod([x, 1.34, .42], [x, 3.1, .42], .035, K, 6); } for (const p of c) g.rod([X0, p[1], p[0]], [X1, p[1], p[0]], .045, K, 7);
    g.box(1.04, .06, 1.45, K, .03, { p: [-.9, 3.15, .38] }); g.box(.96, .3, 1.94, K, .05, { p: [-.9, 1.42, .55] }); g.box(.94, .75, .05, K, .02, { p: [-.9, 1.85, -.42] }); g.box(.04, .72, .8, Y, .015, { p: [X0 - .005, 1.72, .0] }); g.box(.02, .035, .16, B, .005, { p: [X0 - .035, 2.02, .3] });
    for (const s of [-1, 1]) { g.box(.17, .12, .1, K, .02, { p: [-.9 + s * .34, 3.24, 1.0] }); g.box(.14, .09, .02, SURF.lampw, .005, { p: [-.9 + s * .34, 3.24, 1.06] }); } g.lathe([[.06, 0], [.07, .02], [.065, .12], [.03, .15]], 12, SURF.lampa, { p: [-.9, 3.18, -.15] });
    g.tube([[X0, 2.5, 1.45], [X0 - .28, 2.6, 1.6]], .014, R, 5); g.box(.04, .34, .2, B, .02, { p: [X0 - .3, 2.58, 1.62] });
    // 座椅、操縱桿、儀表
    g.box(.5, .12, .5, SURF.seat, .05, { p: [-.9, 1.82, .3] }); g.box(.48, .68, .13, SURF.seat, .05, { p: [-.9, 2.2, .04], r: [-.12, 0, 0] }); g.box(.26, .18, .1, SURF.seat, .04, { p: [-.9, 2.62, -.02] }); for (const s of [-1, 1]) { g.box(.13, .3, .5, F, .03, { p: [-.9 + s * .33, 1.9, .45] }); g.rod([-.9 + s * .33, 2.05, .6], [-.9 + s * .33, 2.26, .64], .018, B, 6); g.lathe([[.03, 0], [.04, .05], [.025, .1]], 8, B, { p: [-.9 + s * .33, 2.24, .64] }); g.rod([-.9 + s * .1, 1.55, 1.15], [-.9 + s * .1, 1.95, 1.1], .016, B, 5); } g.box(.22, .16, .05, B, .02, { p: [-.55, 2.12, 1.2], r: [-.3, 0, 0] });
    // 操作員
    const op = [-.9, 1.9, .3]; g.box(.4, .5, .24, SURF.vest, .1, { p: [op[0], op[1] + .28, op[2] - .06] }); g.lathe([[.0, -.12], [.08, -.1], [.1, 0], [.085, .1], [0, .14]], 10, SURF.skin, { p: [op[0], op[1] + .7, op[2]] }, false); g.lathe([[.15, 0], [.13, .03], [.12, .09], [.07, .15], [0, .17]], 12, SURF.white, { p: [op[0], op[1] + .74, op[2]] }); for (const s of [-1, 1]) { g.rod([op[0] + s * .2, op[1] + .46, op[2]], [op[0] + s * .27, op[1] + .22, op[2] + .16], .055, SURF.vest, 7, .045); g.rod([op[0] + s * .27, op[1] + .22, op[2] + .16], [op[0] + s * .32, op[1] + .34, op[2] + .34], .042, SURF.skin, 7, .035); g.rod([op[0] + s * .1, op[1], op[2]], [op[0] + s * .13, op[1] + .02, op[2] + .42], .08, SURF.denim, 7, .065); g.rod([op[0] + s * .13, op[1] + .02, op[2] + .42], [op[0] + s * .12, op[1] - .4, op[2] + .6], .06, SURF.denim, 7, .05); }
    return g;
  }
  private windows() {
    const g = new Geo(), G = SURF.glassf, q = (a: V3, b: V3, c: V3, d: V3, n: V3) => g.at().face([a, b, c, d], n, G); const x0 = -1.38, x1 = -.42;
    q([x0, 2.1, 1.53], [x1, 2.1, 1.53], [x1, 3.0, 1.21], [x0, 3.0, 1.21], [0, .33, .94]); q([x0, 1.6, 1.53], [x1, 1.6, 1.53], [x1, 2.1, 1.53], [x0, 2.1, 1.53], [0, 0, 1]);
    for (const [x, n] of [[x0 - .01, -1], [x1 + .01, 1]]) { q([x, 2.08, -.4], [x, 2.08, .4], [x, 3.05, .4], [x, 3.05, -.4], [n, 0, 0]); g.at().face([[x, 1.6, .44], [x, 1.6, 1.5], [x, 2.1, 1.5], [x, 3.0, 1.18], [x, 3.08, 1.0], [x, 3.08, .44]], [n, 0, 0], G); } q([x0, 2.24, -.44], [x1, 2.24, -.44], [x1, 3.0, -.44], [x0, 3.0, -.44], [0, 0, -1]); return g;
  }
  static back: V2[] = [[1.36, .0], [1.24, .3], [1.04, .56], [.76, .75], [.45, .8], [.16, .64], [.0, .42], [-.06, .1]];
  private bucket() {
    const g = new Geo(), K = SURF.charcoal, W = this.hw * 2, bk = Excavator.back;
    for (const s of [-1, 1]) { g.prism([[.02, -.1], [1.36, -.05], ...bk], .045, K, .01, { p: [s * (W / 2 - .02), 0, 0] }); g.prism([[.75, -.1], [1.4, -.08], [1.38, .1], [.8, .06]], .06, SURF.worn, .012, { p: [s * (W / 2), 0, 0] }); }
    const inn = bk.map(p => [p[0] * .955 + .03, p[1] * .93 - .0] as V2); g.prism([...bk, ...inn.slice().reverse()], W - .05, K, .004, {}, K, .2); for (const x of [-.35, 0, .35]) { const o = bk.slice(1, 6).map(p => [p[0] + (p[0] - .6) * .05, p[1] + .035] as V2); g.prism([...bk.slice(1, 6), ...o.reverse()], .07, SURF.worn, .008, { p: [x, 0, 0] }); }
    g.box(W, .05, .16, SURF.worn, .012, { p: [0, .02, 1.38], r: [.05, 0, 0] }); for (let i = 0; i < 5; i++) { const x = (i - 2) * (W - .14) / 4; g.prism([[1.3, .08], [1.46, .07], [1.66, .0], [1.46, -.04], [1.3, -.05]], .11, SURF.worn, .016, { p: [x, 0, 0] }); }
    for (const s of [-1, 1]) { g.prism([...arc(0, 0, .15, Math.PI * .8, Math.PI * 1.8, 5), [.32, .1], [.4, .7], [.2, .68], ...arc(.02, .42, .13, Math.PI * .3, Math.PI * 1.1, 4)], .07, K, .015, { p: [s * .26, 0, 0] }); } g.cylX(.08, .64, SURF.steel, { p: [0, 0, 0] }, 12); g.cylX(.07, .64, SURF.steel, { p: [0, .42, .02] }, 12); return g;
  }
  /** 斗內土堆：完整堆高的網格，依裝載量縮放 */
  private heap() {
    const NX = 9, NZ = 9, pos: number[] = [], ind: number[] = [], nor: number[] = [], uv: number[] = [], W = this.hw * 2 - .1;
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const u = i / NX * 2 - 1, v = j / NZ * 2 - 1, e = Math.max(0, 1 - Math.max(u * u, v * v) ** 1.6), n = hash2(i * 7, j * 13); pos.push(u * W / 2, -(e * .34 + (e > .05 ? (n - .5) * .13 : 0)) + .02, .66 + v * .62); uv.push(i / NX * .5, j / NZ * .5); }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i; ind.push(a, a + 1, a + NX + 1, a + 1, a + NX + 2, a + NX + 1); } VertexData.ComputeNormals(pos, ind, nor); const vd = new VertexData(); vd.positions = pos; vd.indices = ind; vd.normals = nor; vd.uvs = uv; const m = new Mesh('heap', this.ctx.scene); vd.applyToMesh(m); m.material = this.ctx.dirt; m.parent = this.buckN; m.receiveShadows = true; m.isPickable = false; m.setEnabled(false); return m;
  }
  setLevel(l: number) { this.level = l; this.cap = [2.8, 3.3, 3.8][l]; this.bucketScale = [1.1, 1.2, 1.3][l]; this.hw = .72 * this.bucketScale; this.speed = [1, 1.14, 1.28][l]; this.buckN.scaling.setAll(this.bucketScale); }

  /** 斗齒尖端（世界座標） */
  private plane() { const [, a, b, g] = this.q; const e = loc([0, 0], a, L1, 0), p = loc(e, b, L2, 0), t = loc(p, g, L3 * this.bucketScale, 0); return { e, p, t }; }
  private w(pt: V2, x = 0) { return this.toWorld([x, PY + pt[1], PZ + pt[0]], this.swing); }
  bucketWorld() { const { p } = this.plane(), m = loc(p, this.q[3], .7 * this.bucketScale, .25); return this.w(m); }
  private pose() {
    const [sw, a, b, g] = this.q; this.swing.rotation.y = sw; const { e, p } = this.plane(); this.boomN.rotation.x = -a; this.stickN.position.set(0, PY + e[1], PZ + e[0]); this.stickN.rotation.x = -b; this.buckN.position.set(0, PY + p[1], PZ + p[0]); this.buckN.rotation.x = -g;
    const pin = loc(p, g, .02 * this.bucketScale, .42 * this.bucketScale), rk = loc(e, b, 2.42, .06), R = .56, H = .56, dx = pin[0] - rk[0], dy = pin[1] - rk[1], d = clamp(Math.hypot(dx, dy), .05, R + H - .01), k = (d * d + R * R - H * H) / (2 * d), h = Math.sqrt(Math.max(0, R * R - k * k)), ux = dx / d, uy = dy / d;
    const c1: V2 = [rk[0] + ux * k - uy * h, rk[1] + uy * k + ux * h], c2: V2 = [rk[0] + ux * k + uy * h, rk[1] + uy * k - ux * h]; const nrm: V2 = [-Math.sin(b), Math.cos(b)]; const P = (c1[0] - rk[0]) * nrm[0] + (c1[1] - rk[1]) * nrm[1] > (c2[0] - rk[0]) * nrm[0] + (c2[1] - rk[1]) * nrm[1] ? c1 : c2;
    const ln = (m: Mesh, A: V2, B: V2) => { m.position.set(0, PY + A[1], PZ + A[0]); m.rotation.x = -Math.atan2(B[1] - A[1], B[0] - A[0]); }; ln(this.rocker, rk, P); ln(this.hlink, P, pin);
    const cy = (i: number, A: V2, B: V2) => { ln(this.cylB[i], A, B); ln(this.cylR[i], B, A); }; cy(0, [.55, -.42], loc([0, 0], a, 2.5, 1.02)); cy(1, loc([0, 0], a, 2.65, 1.88), loc(e, b, -.86, .5)); cy(2, loc(e, b, .27, .62), P);
  }
  /** 反解：把斗尖放到世界座標 */
  private ik(t: Vector3, gamma: number): number[] {
    const inv = this.root.computeWorldMatrix(true).clone().invert(), l = Vector3.TransformCoordinates(t, inv), sw = Math.atan2(l.x, l.z), r = Math.max(2.6, Math.hypot(l.x, l.z)) - PZ, h = l.y - PY, k = L3 * this.bucketScale; const g = dir(gamma); let W: V2 = [r - g[0] * k, h - g[1] * k]; let D = Math.hypot(...W); const mx = L1 + L2 - .03, mn = 3.4; if (D > mx || D < mn) { const f = clamp(D, mn, mx) / D; W = [W[0] * f, W[1] * f]; D *= f; }
    const a = Math.atan2(W[1], W[0]) + Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), e = loc([0, 0], a, L1, 0); return [sw, a, Math.atan2(W[1] - e[1], W[0] - e[0]), gamma];
  }
  reach(x: number, z: number) { return Math.hypot(x - this.x, z - this.z); }

  /** 挖深保護：這一點最低能挖到哪；'stop'＝從藍圖內拖出界，要收斗 */
  private limit(x: number, z: number): number | 'stop' | null {
    const d = this.design; if (!this.guard || !d) return null; const q = this.dig0; if (d.map) { const v = designAt(d, x, z); return v !== null ? v - .02 : designAt(d, q.x, q.z) !== null ? 'stop' : null; } const inn = (a: number, b: number) => Math.abs(a - d.cx) < d.hx + .3 && Math.abs(b - d.cz) < d.hz + .3; return inn(x, z) ? designY(d, z) - .02 : inn(q.x, q.z) ? 'stop' : null;
  }
  /** 空斗轉回去的路上最高的地面；不先抬過去會把堤防、剛填的土又刮走 */
  private high = -99;
  private ridge(x: number, z: number) { const a = Math.atan2(this.tip.x - this.x, this.tip.z - this.z), d = wrapPi(Math.atan2(x - this.x, z - this.z) - a), r0 = this.reach(this.tip.x, this.tip.z), r1 = this.reach(x, z); let h = -99; for (let i = 0; i <= 8; i++) { const u = i / 8, b = a + d * u, r = r0 + (r1 - r0) * u; for (const q of [r, r - 1.3]) h = Math.max(h, this.ctx.ter.groundAt(this.x + Math.sin(b) * q, this.z + Math.cos(b) * q)); } return h; }
  /** 直接把斗拖到目標：移動→切入→往回刮→收斗舉起，全部自動 */
  private assist(dt: number, T: DigTarget | null): number[] {
    const base = new Vector3(this.x, this.y, this.z), ph = this.phase; this.pt += dt; const set = (p: DigPhase) => { this.phase = p; this.pt = 0; }; const gH = (x: number, z: number) => this.ctx.ter.groundAt(x, z);
    const full = this.fill > this.cap * .72; if (T && !T.dump && this.guard && this.design && !this.design.map) { const d = this.design, ix = d.hx - this.hw - .02, iz = d.hz - (d.s ? .1 : .22); if (Math.abs(T.x - d.cx) < d.hx + .8 && Math.abs(T.z - d.cz) < d.hz + .8) T = d.ax ? { ...T, x: clamp(T.x, d.cx - d.hx + .1, d.cx - .3), z: clamp(T.z, d.cz - d.hz + this.hw, d.cz + d.hz - this.hw) } : { ...T, x: clamp(T.x, d.cx - ix, d.cx + ix), z: clamp(T.z, d.z0 ?? d.cz - .1, d.cz + iz) }; }
    if (!T) { if (ph === 'move' || ph === 'idle') { set(this.fill > .05 ? 'carry' : 'idle'); } else if (ph === 'bite') set('lift'); }
    else if (T.dump) { const n: DigPhase = this.fill > .02 ? 'carry' : 'idle'; if (ph !== 'dump' && ph !== n) set(n); }
    else if (full && ph !== 'dump' && ph !== 'lift' && ph !== 'bite' && ph !== 'drag') set('carry'); else if (ph === 'idle' || ph === 'carry' && !full) set('move');
    const hv = (x: number, z: number) => { const dx = x - base.x, dz = z - base.z, l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l, l]; };
    let reachR = 9; const over = (x: number, z: number, top: number, off: number, gam: number) => { const [ux, uz, l] = hv(x, z), dy = top - base.y - PY, far = off < 0 ? Math.sqrt(Math.max(20, 8.72 ** 2 - dy * dy)) + PZ - .85 : 9.2, r = clamp(l, 4.2, Math.min(9.2, far)); reachR = r; return this.ik(new Vector3(base.x + ux * (r + off), top, base.z + uz * (r + off)), gam); };
    switch (this.phase) {
      case 'move': { const [ux, uz, l] = hv(T!.x, T!.z), r = clamp(l, 4.0, 9.7); const x = base.x + ux * r, z = base.z + uz * r, y = gH(x, z); this.dig0 = { x, y, z }; const err = Math.hypot(this.tip.x - x, this.tip.z - z); this.high = err > 1.6 ? this.ridge(x, z) : -99; const q = this.ik(new Vector3(x, err > 1.6 ? Math.max(y + 1.1, this.high + .8) : y + (err > .8 ? 1.1 : .25), z), -112 * D2R); if (err < .55 && this.tip.y < y + .8) set('bite'); return q; }
      case 'bite': { if (T && Math.hypot(T.x - this.dig0.x, T.z - this.dig0.z) > .9 && this.fill < .1) { set('move'); } const { x, y, z } = this.dig0; let ty = y - .64; const L = this.limit(x, z); if (L === 'stop') ty = y; else if (L !== null) ty = Math.max(ty, L); this.dragged = 0; if (this.tip.y < ty + .12 || this.pt > .9) set('drag'); return this.ik(new Vector3(x, ty, z), -118 * D2R); }
      case 'drag': {
        const [ux, uz, l] = hv(this.dig0.x, this.dig0.z); this.dragged += dt * 3.25 * this.speed / (1 + this.resist * .5); const k = clamp(this.dragged / 2.7), r = Math.max(3.4, l - this.dragged), x = base.x + ux * r, z = base.z + uz * r; let ty = Math.min(this.dig0.y, gH(x, z)) - .72 * (1 - k * .5); const L = this.limit(x, z); if (L === 'stop') { ty = gH(x, z) + .12; if (this.fill > .15) set('lift'); } else if (L !== null) ty = Math.max(ty, L);
        if (k >= 1 || this.fill >= this.cap * .98 || r <= 3.41) set('lift'); return this.ik(new Vector3(x, ty, z), lerp(-120, -158, k) * D2R); }
      case 'lift': { const [ux, uz, l] = hv(this.tip.x, this.tip.z), r = clamp(l, 4.2, 7.2); if (this.pt > .5 && this.tip.y > gH(this.tip.x, this.tip.z) + .9 || this.pt > 1.6) set(this.fill > .02 ? 'carry' : T ? 'move' : 'idle'); return this.ik(new Vector3(base.x + ux * r, Math.max(this.dig0.y, base.y) + 1.9, base.z + uz * r), -186 * D2R); }
      case 'carry': case 'idle': {
        if (T && this.fill > .02) { const top = T.dumpY + 1.15; const q = over(T.x, T.z, top + .5, -.75, -186 * D2R); const b = this.bucketWorld(); const [ux, uz, l] = hv(T.x, T.z), rr = reachR, ex = base.x + ux * rr, ez = base.z + uz * rr; if (T.dump && Math.hypot(b.x - ex, b.z - ez) < .8 && Math.abs(this.qv[0]) < .22 && this.tip.y > T.dumpY + .5) set('dump'); else if (T.dump && this.pt > .8 && Math.abs(this.qv[0]) + Math.abs(this.qv[1]) + Math.abs(this.qv[2]) < .07 && Math.abs(wrapPi(q[0] - this.q[0])) < .12) set('dump'); return q; }
        const s = Math.sin(this.yaw + this.q[0]), c = Math.cos(this.yaw + this.q[0]), r = 5.6; let top = base.y + this.carryY; for (let q = 3.6; q < Math.max(6.6, this.reach(this.tip.x, this.tip.z) + .4); q += .5) top = Math.max(top, gH(base.x + s * q, base.z + c * q) + 1.3); return this.ik(new Vector3(base.x + s * r, top, base.z + c * r), (this.fill > .02 ? -186 : -165) * D2R); }
      case 'dump': { const top = (T?.dumpY ?? base.y) + 1.5; const tx = T?.x ?? this.dig0.x, tz = T?.z ?? this.dig0.z; if (this.fill <= .01 && this.pt > .45 || this.pt > 2.6 || !T && this.fill > .3 && this.pt < .3) set('idle'); return over(tx, tz, top, .35, -42 * D2R); }
    }
  }
  /** 輔助模式的自動走位：0 不走、1 走向目標、2 只沿溝走（z 向） */
  walk: 0 | 1 | 2 = 0; private going = false;
  private stroll(T: DigTarget, c: Ctl) {
    let dx = T.x - this.x, dz = T.z - this.z; const l = Math.hypot(dx, dz); if (this.walk === 2) { const far = Math.abs(dz) > (this.going ? .8 : 3.6); this.going = far && this.fill < this.cap * .72; if (!far || !this.going) return; dx = 0; } else { this.going = this.going ? l > 7.6 || l < 5 : l > 9.1 || l < 3.6; if (!this.going) return; }
    const away = this.walk === 1 && l < 5; let a = wrapPi(Math.atan2(dx, dz) - this.yaw), s = 1; if (Math.abs(a) > Math.PI / 2 !== away) { a = wrapPi(a + Math.PI); s = -1; } if (away) { a = wrapPi(Math.atan2(dx, dz) - this.yaw); s = -1; if (Math.abs(a) > Math.PI / 2) { a = wrapPi(a + Math.PI); s = 1; } } c.steer = clamp(a * 2.2, -1, 1); c.drive = Math.abs(a) < .55 ? s * .9 : 0;
  }
  /** 直接下令倒土（按鈕） */
  forceDump = false;

  private manual = false;
  update(dt: number, ctl: Ctl, T: DigTarget | null, real: boolean) {
    if (this.waiting && !real && !T && !ctl.drive && !ctl.steer) return;
    this.waiting = false; this.manual = real;
    const ter = this.ctx.ter; if (!real && T && this.walk && Math.abs(ctl.drive) + Math.abs(ctl.steer) < .05) this.stroll(T, ctl); else this.going = false; crawl(this, this.track, ctl.drive, ctl.steer, dt, 1.7 * this.speed, .31, this.ph);
    const vm = [1.12, .74, 1.12, 2.2].map(v => v * this.speed * (real ? 1 : 1.85)), want = [0, 0, 0, 0]; let q: number[] | null = null;
    if (real) { want[0] = ctl.a * vm[0]; want[2] = ctl.b * vm[2]; want[1] = ctl.c * vm[1]; want[3] = ctl.d * vm[3]; this.phase = 'idle'; }
    else { q = this.assist(dt, T); const gain = [6, 7, 7, 8]; for (let i = 0; i < 4; i++) { const e = i === 0 ? wrapPi(q[0] - this.q[0]) : q[i] - this.q[i]; const lim = i === 0 ? Math.sqrt(2 * 5 * Math.abs(e)) : 9; want[i] = clamp(e * gain[i], -Math.min(vm[i], lim), Math.min(vm[i], lim)); } }
    const back = this.phase === 'move' && this.high > -90 && this.pt < 2.5; if (!real && (this.phase === 'lift' || this.phase === 'carry' || this.phase === 'idle' || back)) { const { p } = this.plane(), sc = this.bucketScale, hl = this.w(loc(p, this.q[3], .95 * sc, .6 * sc)), lo = Math.min(hl.y, this.tip.y), g = Math.max(this.ctx.ter.groundAt(hl.x, hl.z), this.ctx.ter.groundAt(this.tip.x, this.tip.z), this.y - .1, back ? this.high - .15 : -99); if (lo < g + .35) want[0] *= .06; }   // 斗還在坑裡先舉高再迴轉
    if (this.forceDump) { if (this.fill > .01) want[3] = 1.6; else this.forceDump = false; }
    // 液壓：總流量有限、挖到硬土變慢、起步有延遲
    let dem = 0; for (let i = 0; i < 4; i++) dem += Math.abs(want[i]) / vm[i]; const share = dem > 2.1 ? 2.1 / dem : 1, slow = 1 / (1 + this.resist * 1.1); const tau = real ? [3.4, 7, 8, 10] : [7, 10, 11, 12];
    this.resist = damp(this.resist, 0, 5, dt); let act = 0;
    for (let i = 0; i < 4; i++) { const t = want[i] * share * (i ? slow : 1); this.qv[i] = damp(this.qv[i], t, tau[i], dt); act += Math.abs(this.qv[i]) / vm[i]; }
    const old = [...this.q]; this.q[0] = wrapPi(this.q[0] + this.qv[0] * dt); for (let i = 1; i < 4; i++) this.q[i] += this.qv[i] * dt; const free = [...this.q];
    this.q[1] = clamp(this.q[1], -48 * D2R, 64 * D2R); this.q[2] = clamp(this.q[2], this.q[1] - 158 * D2R, this.q[1] - 32 * D2R); this.q[3] = clamp(this.q[3], this.q[2] - 128 * D2R, this.q[2] + 48 * D2R); for (let i = 1; i < 4; i++) if (this.q[i] !== free[i]) this.qv[i] = 0;
    this.hyd = damp(this.hyd, clamp(act / 2.2), 9, dt); this.load = damp(this.load, clamp(act * .22 + this.resist * .55 + Math.abs(this.v) * .35 + this.fill * .08), 6, dt); this.rpm = damp(this.rpm, this.engineOn ? 1 - this.load * .16 : 0, 3, dt); this.fuelUse = .25 + this.load;
    // 車身隨動作晃
    const kick = (this.qv[1] - 0) * (.6 + this.fill * .9) * -1.2, cs = Math.cos(this.q[0]), sn = Math.sin(this.q[0]); this.settle(dt, kick * cs - this.resist * 1.6 * cs, kick * sn, 9); this.pose();
    this.dig(dt, old); if (Math.abs(this.v) > .05 || this.fill > 0) { /* 壓邊坡 */ } ter.soil.surcharge.push({ x: this.x, z: this.z, r: 3.6 });
    this.dump(dt);
    const f = clamp(this.fill / this.cap), sh = f > .03; if (this.soilMesh.isEnabled() !== sh) this.soilMesh.setEnabled(sh); if (sh) { this.soilMesh.position.y = lerp(.52, 0, Math.min(1, f * 1.25)); this.soilMesh.scaling.set(lerp(.9, 1, f), clamp(f * 1.3 - .25, .12, 1), lerp(.55, 1, Math.min(1, f * 1.3))); }
    if (this.engineOn && Math.random() < dt * (5 + this.load * 22)) { const e = this.toWorld([.95, 2.85, -1.55], this.swing); this.ctx.fx.puffs.smoke(e.x, e.y, e.z, this.load); }
  }
  private dig(dt: number, old: number[]) {
    const { p, t } = this.plane(), sc = this.bucketScale, matrix = this.swing.computeWorldMatrix(true);
    const worldPoint = (q: V2) => Vector3.TransformCoordinatesFromFloatsToRef(0, PY + q[1], PZ + q[0], matrix, new Vector3());
    const tip = worldPoint(t), heel = worldPoint(loc(p, this.q[3], .95 * sc, .6 * sc));
    this.tip.copyFrom(tip); const soil = this.ctx.ter.soil; const a = this.yaw + this.q[0], nx = Math.cos(a), nz = -Math.sin(a); const mouthUp = -Math.cos(this.q[3]);
    const g = this.ctx.ter.groundAt(tip.x, tip.z); let pen = g - tip.y; const scooping = this.q[3] < -62 * D2R && (this.manual || this.phase === 'bite' || this.phase === 'drag' || this.phase === 'lift');   // 輔助模式只有下斗時才裝土，轉來轉去不會把填好的土又撈走
    if (pen > .01 || this.ctx.ter.groundAt(heel.x, heel.z) > heel.y) {
      const prev = this.lastTip ?? tip; const room = scooping ? Math.max(0, this.cap - this.fill) : 0; let vol = 0, solid = 0, depth = 0, pipe = false;
      const run = (A: Vector3, B: Vector3, mv: number, bite: number) => { const r = soil.cut(A.x, A.y, A.z, B.x, B.y, B.z, nx, nz, this.hw, mv, bite); vol += r.vol; solid += r.solid; depth = Math.max(depth, r.depth); pipe ||= r.pipe; return r.vol; };
      if (scooping) { let left = room + .25; left -= run(prev, tip, left, .8); left -= run(tip, heel, left, .8); const got = Math.min(room, vol); this.fill += got; const ex = vol - got; if (ex > .001) { const s = Math.sin(a), c = Math.cos(a); soil.deposit(tip.x - s * 1.0 + nx * (Math.random() - .5) * this.hw, tip.z - c * 1.0 + nz * (Math.random() - .5) * this.hw, ex, .4); } }
      else if (pen > .02) { const back = worldPoint(loc(p, this.q[3], .4 * sc, .8 * sc)), r = soil.cut(tip.x, tip.y, tip.z, back.x, Math.max(back.y, tip.y), back.z, nx, nz, this.hw, .12, .25); vol = r.vol; solid = r.solid; depth = r.depth; pipe = r.pipe; if (r.vol > 0) soil.deposit(tip.x + Math.sin(a) * .8, tip.z + Math.cos(a) * .8, r.vol, .4); }
      const rate = vol / Math.max(dt, .008); const rs = clamp(solid / Math.max(dt, .008) * .42 + rate * .1 + (depth > .5 ? (depth - .5) * 2 : 0), 0, 2.4); this.resist = Math.max(this.resist, rs);
      if (depth > .75 || (this.fill >= this.cap && depth > .3)) { for (let i = 1; i < 4; i++) { this.q[i] = lerp(this.q[i], old[i], .8); this.qv[i] *= .55; } }   // 吃太深，機具頂不動
      if (vol > .002) { this.onScoop?.(vol); if (Math.random() < dt * 26) this.ctx.fx.spawn(tip.x + (Math.random() - .5) * 1.2, g + .12, tip.z + (Math.random() - .5) * 1.2, (Math.random() - .5) * 1.4, 1 + Math.random(), (Math.random() - .5) * 1.4, .06 + Math.random() * .12, 0); if (soil.wet < .4 && Math.random() < dt * 14) this.ctx.fx.puffs.dust(tip.x, g + .1, tip.z, .9, .2); }
      if (pipe) this.onPipe?.(tip.clone()); this.clankT -= dt; if (solid > .004 && this.clankT <= 0) { this.clankT = .18 + Math.random() * .25; this.ctx.sfx('scrape', clamp(.25 + rs * .3), .8 + Math.random() * .4); }
    }
    this.lastTip = this.lastTip ?? new Vector3(); this.lastTip.copyFrom(tip); void mouthUp;
  }
  private dump(dt: number) {
    const open = this.q[3], was = this.dumping; this.dumping = false; if (this.fill <= 0) return; const thr = -128 * D2R; if (open < thr) return;     // 斗口朝上，土留得住
    const { t, p } = this.plane(), tip = this.w(t), g = this.ctx.ter.groundAt(tip.x, tip.z); if (tip.y < g + .15 && open < -70 * D2R) return;
    const k = clamp((open - thr) / (70 * D2R)), v = Math.min(this.fill, (.12 + k * k * 3.4) * dt * this.cap); this.fill -= v; if (this.fill < .015) this.fill = 0; this.dumping = true; const m = this.w(loc(p, this.q[3], 1.0 * this.bucketScale, .1)); const a = this.yaw + this.q[0];
    this.ctx.fx.pour(m.x, m.y - .15, m.z, v, .95, Math.sin(a) * .5 * k, -.6, Math.cos(a) * .5 * k); this.onDump?.(v); if (!was) this.ctx.sfx('pour', .8); if (this.fill === 0) this.ctx.sfx('clank', .5, .8 + Math.random() * .2);
  }
  /** 這一斗挖完、可以去倒了；還在往回刮時不算，不然半斗就被叫走 */
  get loaded() { return this.fill > this.cap * .5 && this.phase !== 'bite' && this.phase !== 'drag'; }
  bucketAt() { const { t } = this.plane(); return this.w(t); }
  /** 救援機具共用腕軸與油壓連桿，石夾的開合獨立於原鏟斗等級。 */
  rescuePose(pin:Vector3, angle:number) {
    const reach=L3*this.bucketScale, yaw=Math.atan2(pin.x-this.x,pin.z-this.z);
    this.tip.set(pin.x+Math.sin(yaw)*reach*Math.cos(angle),pin.y+reach*Math.sin(angle),pin.z+Math.cos(yaw)*reach*Math.cos(angle));
    this.q=this.ik(this.tip,angle); this.pose();
  }
  /** 首頁只擺動機臂，保留已鋪好、可直接開工的地形。 */
  preview(t: number) {
    this.q[0] = -.38 + .45 * Math.cos(t * .74);
    this.q[1] = (40 + 8 * Math.sin(t * 1.48)) * D2R;
    this.pose();
  }
  private waiting = false;
  readyAt(x: number, z: number) {
    this.tip.set(x, this.ctx.ter.groundAt(x,z) + .18, z);
    this.q = this.ik(this.tip, -112 * D2R); this.pose(); this.waiting = true;
  }
  resetArm() { this.waiting = false; this.q = [0, 42 * D2R, -72 * D2R, -150 * D2R]; this.qv = [0, 0, 0, 0]; this.fill = 0; this.phase = 'idle'; this.lastTip = null;
    this.soilMesh.setEnabled(false); this.hyd = this.load = this.resist = 0; this.rpm = 1;
    this.dumping = this.forceDump = false; this.pose(); }
  cabView() { return { eye: this.toWorld([-.9, 2.62, .35], this.swing), look: this.toWorld([-.2, .9, 6], this.swing) }; }
  _q = Quaternion;
}
