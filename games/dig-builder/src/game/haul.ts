import { clamp, wrapPi } from '../core/util';
import { LOAD, roadY } from '../world/layout';
import type { Ctl } from '../machines/base';
import type { V2 } from '../geo/build';
import type { Game } from './game';

/** 第 2 關開車的導引：路線畫在地上，往前推就順著走，到點自己停；走偏了鏡頭會轉過去找路 */
export class Haul {
  /** 往反方向走了多久 */ lost = 0; /** 鏡頭要往哪邊轉 */ turn = 0; /** 現在要倒車 */ rev = false; loading = false; pts: V2[] = [];
  private t = 0; private far = 0; private d = 1e9; private lane = 0; private back = false; private laneT = 0; private hold = 0;
  constructor(readonly g: Game) { }
  reset() { this.lost = this.turn = this.t = this.far = this.laneT = this.hold = 0; this.guide = null; this.rev = this.loading = this.back = false; this.pts = []; this.d = 1e9; }
  hole(): V2 { return this.g.holeDone[0] ? [.7, -13.6] : [-.6, -6.4]; }
  /** 折線切成密點 */
  private dense(p: V2[]) { const o: V2[] = []; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < 14; k++) { const u = k / 14; o.push([p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u]); } o.push(p[p.length - 1]); return o; }
  /** 路線從車頭開始畫，前面走過的丟掉 */
  private from(F: V2, g: V2[]) { let j = 0, b = 1e9; g.forEach((q, i) => { const d = Math.hypot(q[0] - F[0], q[1] - F[1]); if (d < b) { b = d; j = i; } }); this.guide = g; return [F, ...g.slice(Math.min(g.length - 1, j + 4))]; }
  private guide: V2[] | null = null;
  private truck() {
    const T = this.g.m.truck, b = T.bedCenter(), s = Math.sin(T.yaw), q = Math.cos(T.yaw), F: V2 = [T.x + s * 4.4, T.z + q * 4.4], r = T.rearWorld(), R: V2 = [r.x, r.z]; this.loading = T.vol < T.cap * .885 && Math.hypot(b.x - LOAD.x, b.z - LOAD.z) < 2.6; this.rev = false; this.d = 1e9; this.guide = null;
    if (this.loading || T.pouring || T.dumpWanted || T.auto) { this.pts = []; return; }
    if (T.vol < T.cap * .5) { if (b.x > LOAD.x - .6) { this.d = b.x - LOAD.x; this.pts = this.from(F, this.dense([[LOAD.x + 14, LOAD.z], [LOAD.x - 12, LOAD.z]])).filter((q, i) => !i || q[0] > LOAD.x - 5); if (this.pts.length < 2) this.pts = [F, [F[0] - 1, LOAD.z]]; } else { this.rev = true; this.d = LOAD.x - b.x; this.pts = [R, [LOAD.x + 1, LOAD.z]]; } return; }
    const h = this.hole(); if (R[1] > h[1] + 1.1 && Math.abs(T.x) < 6) { this.rev = true; this.d = R[1] - h[1]; this.pts = [R, h]; return; }
    this.d = T.x < 4.5 && Math.abs(wrapPi(T.yaw)) < 1.2 ? h[1] - R[1] : 1e9; this.pts = this.from(F, this.dense([[LOAD.x - 2, LOAD.z], [9.6, LOAD.z], [5.9, -24.1], [3, -21.7], [1.5, -18.4], [h[0] * .8 + .25, h[1]], [h[0] * .7, h[1] + 13]])).filter((p, i) => !i || p[1] < h[1] + 8.6);
  }
  /** 推土機：挑最不平的那一道，推到底再退回來 */
  private dozer(dt: number) {
    const g = this.g, D = g.m.dozer, s = Math.sin(D.yaw), q = Math.cos(D.yaw); if (D.z > -3.2) this.back = true; else if (D.z < -20) this.back = false;
    if ((this.laneT -= dt) <= 0 || D.z < -21 && Math.abs(D.v) < .2) { this.laneT = 1e9; let b = -1; for (const [i, x] of [0, -2, 2].entries()) { let e = 0; for (let z = -18.5; z <= -2.5; z += .8) for (const o of [-.8, 0, .8]) e += Math.abs(g.ter.groundAt(x + o, z) - roadY(z)); if (e > b) { b = e; this.lane = [0, -2, 2][i]; } } } if (this.back) this.laneT = Math.min(this.laneT, .3);
    this.rev = this.back; this.pts = this.back ? [[D.x - s * 2.6, D.z - q * 2.6], [this.lane, Math.min(-15, D.z - 6)], [this.lane, -22]] : [[D.x + s * 3.4, D.z + q * 3.4], [this.lane, Math.min(-6, D.z + 9)], [this.lane, -1.8]]; if (!this.back && D.z + q * 3.4 > -3) this.pts = [];
  }
  update(dt: number, c: Ctl | null) {
    const g = this.g, dz = g.stage === 1, T = dz ? g.m.dozer : g.m.truck; this.t -= dt; if (this.t <= 0) { this.t = .15; dz ? this.dozer(.15) : this.truck(); g.route.line(this.pts.length ? this.pts : null, 2.9); }
    const n = this.pts.length; if (!n) { this.lost = Math.max(0, this.lost - dt * 2); this.turn = 0; if (this.loading && !dz) { /* 斜著開進來：慢慢擺正，不然土會倒在車斗外面，越堆越高把路擋住 */ const T = g.m.truck, w = Math.sin(T.yaw) < 0 ? -Math.PI / 2 : Math.PI / 2, k = Math.min(1, dt * 2); T.yaw = wrapPi(T.yaw + wrapPi(w - T.yaw) * k); T.z += clamp(LOAD.z - T.bedCenter().z, -1, 1) * k; } if (c && !dz && (this.loading || g.m.truck.pouring || g.m.truck.dumpWanted)) { c.drive = c.steer = 0; if (this.loading) { const e = g.m.truck.bedCenter().x - LOAD.x; if (Math.abs(e) > .3) c.drive = clamp(e * .4, -.3, .3) * (Math.sin(g.m.truck.yaw) < 0 ? 1 : -1); } } return; }   // 進了綠燈區就自己慢慢停到正中間
    let p = this.pts[n - 1]; const G = !dz && this.guide; if (G) { let j = 0, b = 1e9; G.forEach((q, i) => { const e = Math.hypot(q[0] - T.x, q[1] - T.z); if (e < b) { b = e; j = i; } }); while (j < G.length - 1 && Math.hypot(G[j][0] - T.x, G[j][1] - T.z) < 5.5) j++; p = G[j]; } else for (const q of this.pts.slice(1)) if (Math.hypot(q[0] - T.x, q[1] - T.z) > 6) { p = q; break; } const dir = Math.atan2(p[0] - T.x, p[1] - T.z), a = wrapPi(dir - T.yaw + (this.rev ? Math.PI : 0));
    let go = c ? (this.rev ? -c.drive : c.drive) : 0;
    if (c && this.rev && c.drive > .12) { this.hold += dt; const k = dz ? 'pull' : 'back'; if (g.teach.gate(k)) { c.drive = go = 0; if (this.hold > 1.1) { this.hold = 0; g.teach.wrong(k); } } else if (this.hold > .5) { c.drive = -c.drive; go = -c.drive; } } else this.hold = 0;   // 推到底、開過頭了還往前推：沒倒過車的先停住看示範，學會的自己退回來
    if (c && go > .12) { const k = 1 - Math.min(1, Math.abs(c.steer) * 1.2); c.steer = clamp(c.steer + (this.rev && !dz ? -a : a) * 1.9 * k, -1, 1); if (!dz) { let m = 1 - Math.abs(c.steer) * .55; if (this.d < 60) m = Math.min(m, this.d < .25 ? 0 : (Math.sqrt(5 * this.d) + .3) / (this.rev ? 4 : 7.5)); c.drive = Math.sign(c.drive) * Math.min(Math.abs(c.drive), m); } }
    const off = Math.abs(a) > .9 && Math.abs(T.v) > .4 || go < -.2 && Math.abs(T.v) > .4; this.lost = clamp(this.lost + (off ? dt : -dt * 1.5), 0, 3); this.turn = this.lost > .8 ? clamp(wrapPi(dir - T.yaw), -1.2, 1.2) : 0;
    if (!dz && c) { const D = Math.hypot(p[0] - T.x, p[1] - T.z), stuck = Math.abs(T.v) < .25 && Math.abs(go) > .3 && !g.nearHole;   /* 頂到東西，或停在裝料架旁邊沒對準 */ this.far = D > 22 || this.lost > 2.4 || stuck ? this.far + dt : Math.max(0, this.far - dt); if (this.far > 2.2) { this.far = 0; g.reload(true); } }
  }
}
