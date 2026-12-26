import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Game, Pad, Tag } from './game';
import type { Ic } from '../ui/hud';
import type { Girder } from '../machines/crane';
import type { PanelDef } from '../world/house';
import { clamp, wrapPi } from '../core/util';

/** 一塊一塊吊裝：構件從料場吊起、平移、對準藍框、放下。房屋與小鎮共用 */
export class Hoist {
  parts: PanelDef[] = []; ghosts: Mesh[] = []; high = 13; private place = 0; steps: () => Ic[] = () => ['crane']; wind: (i: number) => number = () => .3; onSet?: (i: number, err: number) => void; onAll?: () => void;
  constructor(readonly g: Game, readonly ghostMat: PBRMaterial) { }
  clear() { for (const m of this.ghosts) m.dispose(); this.ghosts = []; this.parts = []; }
  /** n＝已經裝好的塊數 */
  begin(parts: PanelDef[], n: number, make: (i: number, mat: PBRMaterial, ghost: boolean) => Mesh, paint: PBRMaterial, high = 13) {
    const g = this.g; this.clear(); this.parts = parts; this.high = high; this.place = 0; for (const q of g.girders) { q.body?.dispose(); q.mesh.dispose(); } g.girders = []; parts.forEach((p, i) => {
      const mesh = make(i, paint, false); g.ctx.cast(mesh); mesh.receiveShadows = true; mesh.rotationQuaternion = Quaternion.Identity(); const q: Girder = { mesh, body: null, placed: i < n, mass: p.mass, tx: p.c[0], ty: p.c[1], tz: p.c[2], sl: p.sl, at: p.at, d: p.d }; if (i < n) mesh.position.set(...p.c); else mesh.position.set(p.store[0], g.ter.groundAt(p.store[0], p.store[1]) + p.sy, p.store[1]); g.girders.push(q);
      const h = make(i, this.ghostMat, true); h.position.set(...p.c); h.scaling.setAll(1.006); h.setEnabled(false); this.ghosts.push(h); }); g.placed = n;
  }
  slot() { const q = this.g.m.crane.load_ ?? this.g.girders.find(q => !q.placed); return q ? { x: q.tx, y: q.ty, z: q.tz, q } : null; }
  update(dt: number) {
    const g = this.g, C = g.m.crane, L = C.load_, S = this.slot(), N = this.parts.length, i = g.girders.findIndex(q => !q.placed); g.hud.objective(this.steps(), (g.placed + (L ? .5 : 0)) / N, `${g.placed}/${N}`, this.steps().length - 1); if (!S) { this.onAll?.(); return; }
    this.ghosts.forEach((m, k) => m.setEnabled(!!L && k === i)); const wk = this.wind(i), gs = Math.sin(g.clock * .5) * Math.sin(g.clock * .17); C.wind.set(gs * .35 * wk, 0, gs * .2 * wk);
    if (!L) { const q = S.q, sl = q.sl!, h = new Vector3(q.mesh.position.x, q.mesh.position.y + sl + .5, q.mesh.position.z); if (Vector3.Distance(h, C.hook) < 1.35) { C.latchT += dt; if (C.latchT > (g.placed ? .65 : .35)) { q.mesh.position.y += .02; C.attach(q); C.q[2] = Vector3.Distance(C.tip, C.pivotOf(q)); g.craneT = { x: q.mesh.position.x, z: q.mesh.position.z, hy: this.high }; } } else C.latchT = 0; return; }
    const p = L.mesh.position, ex = p.x - S.x, ez = p.z - S.z, err = Math.hypot(ex, ez), v = L.body!.getLinearVelocity(), sp = Math.hypot(v.x, v.z), low = p.y - S.y; if (!g.real && g.craneT) { const aim = g.craneT.x === S.x && g.craneT.z === S.z; if (aim && err < .5 && sp < .5) g.craneT = { x: S.x, z: S.z, hy: Math.max(S.y + L.sl! - .12, C.hook.y - .5 - Math.min(2.2, .5 + low * 1.2)) }; else if (aim && low < 2.2 && err > .8) g.craneT.hy = S.y + L.sl! + 3; else if (aim) g.craneT.hy = Math.max(g.craneT.hy, C.hook.y - .5); else g.craneT.hy = this.high; }
    const yw = Math.abs(wrapPi(L.mesh.rotationQuaternion!.toEulerAngles().y)); if (Math.abs(low) < .17 && err < .5 && sp < .5) { this.place += dt; if (this.place > .5 && Math.min(yw, Math.PI - yw) < .12) this.set(C.release()!, i, err); } else this.place = 0;
    if (p.y < -2 || p.y - 1.4 < g.ter.groundAt(p.x, p.z) && sp > 3) g.fail('摔壞了', 'crack'); if (C.ratio > .95) g.snd.play('alarm');
  }
  private set(q: Girder, i: number, err: number) {
    const g = this.g; g.quality -= clamp(err - .25, 0, .6) * .25; q.body!.dispose(); q.body = null; q.placed = true; q.mesh.position.set(q.tx, q.ty, q.tz); q.mesh.rotationQuaternion = Quaternion.Identity(); g.placed++; this.place = 0; g.snd.play('bolt'); g.snd.play('thud', 1); g.shake = .22; const b = Math.max(.3, q.ty - q.d![1] / 2); for (let k = 0; k < 6; k++) g.fx.puffs.dust(q.tx + (Math.random() - .5) * q.d![0], b, q.tz + (Math.random() - .5) * q.d![2], .9, .3); g.hud.toast(err < .2 ? 'star' : 'check'); g.m.crane.q[2] -= .8; g.craneT = null; g.cheer(2.6); this.onSet?.(i, err); g.checkpoint();
  }
  /** 完工縮時：全部擺回定位、先藏起來 */
  film(show = false) { for (const q of this.g.girders) { q.mesh.position.set(q.tx, q.ty, q.tz); q.mesh.rotationQuaternion = Quaternion.Identity(); q.mesh.setEnabled(show); } for (const m of this.ghosts) m.setEnabled(false); }
  hint() {
    const g = this.g, C = g.m.crane, L = C.load_, s = this.slot(); let tag: Tag = null, A: Vector3 | null = null, B: Vector3 | null = null; const pad: Pad = ''; if (s && !L) { const p = s.q.mesh.position.clone(); if (g.placed === 0 && !g.real) A = B = p.clone(); tag = { p: p.add(new Vector3(0, s.q.d![1] / 2 + .6, 0)), t: '' }; } else if (s && L) { const p = new Vector3(s.x, s.y + 1.2, s.z); if (g.placed === 0 && !g.real) A = B = p; tag = { p, t: '' }; } return { tag, A, B, pad };
  }
}
