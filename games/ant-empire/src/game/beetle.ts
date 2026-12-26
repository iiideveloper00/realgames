// 步行蟲：背甲咬不動。牠刨地就是要衝，引牠撞上石頭或椅腳會翻過去，那幾秒全力咬肚子。
import * as THREE from 'three'
import { V, clamp, damp, lerp, smooth, tangent, rng } from '../core/math'
import { groundH, obst } from '../world/sdf'
import { AntBody, BODY_H } from '../ants/rig'
import { loft, blob, ball, pipe, hairs, join, mirror, chitin, type Col } from '../ants/parts'
import { bone } from '../ants/render'
import { Batch } from '../render/batch'
import type { Game } from './game'
import type { Ant } from './colony'
import type { Item } from './food'

type St = 'enter' | 'roam' | 'hunt' | 'wind' | 'charge' | 'flip' | 'rise' | 'rest' | 'dying' | 'dead'
const S = 3.7, _a = V(), _b = V(), _n = V(), _g = new THREE.Matrix4(), _l = new THREE.Matrix4(), _e = new THREE.Euler(), _q = new THREE.Quaternion(), _s = V(), R = rng(515)
/** 背甲上的裂痕：受傷越重，裂得越多、越寬，露出底下淺色的肉。代替百分比 */
const CRACK = {
  fPars: `uniform float uCrack; float gCr=0.; vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
  float shell(vec3 p){ vec3 i=floor(p), f=fract(p); float a=9., b=9.; for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z), r=g+h33(i+g+17.)-f; float d=dot(r,r); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return sqrt(b)-sqrt(a); }`,
  fMap: 'if(uCrack>.01 && vO.z<-.5 && vO.y>-.3){ vec3 q=vO*vec3(1.5,1.2,1.25)+.22*vec3(vn(vO*4.),vn(vO*4.+9.),vn(vO*4.+21.)); float e=shell(q), on=smoothstep(0.,.1,uCrack*1.15-.92*vn(vO*1.7+3.)), w=(.035+.1*uCrack)*(.55+.9*vn(vO*6.)); gCr=on*(1.-smoothstep(w*.45,w,e)); float ed=on*(1.-smoothstep(w,w*2.6,e)); diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.75*ed),vec3(.86,.5,.22),gCr); }',
  fEmis: 'totalEmissiveRadiance+=vec3(.55,.26,.08)*gCr;',
}
export class Beetle {
  body = new AntBody(); st: St = 'roam'; t = 0; hp = 100; active = false; item: Item | null = null; home = V(); private bt: Batch; private goal = V(); private roll = 0; private dir = V(); private run = 0; private target: Ant | 'player' | null = null; private snapT = 0; private open = 0.2; flips = 0; private pts = [V(), V(), V(), V()]; private wander = 0; private close = 0; private jam = 0; private side = 0; scale = 1; private uCrack = { value: 0 }; /** 登場之後會慢慢往你這邊找來 */ private coming = false
  get c() { return this.body.c }
  get canLatch() { return this.st === 'flip' }
  constructor(private g: Game) {
    this.body.s = S; const ely: Col = (x, y, z) => { const k = 0.7 + 0.6 * smooth(-0.3, 0.8, y), i = 0.5 + 0.5 * Math.sin(x * 2.4 + z * 0.7), m = Math.abs(x) < 0.03 ? 0.3 : 1; return y < -0.12 ? [0.09, 0.045, 0.03] : [lerp(0.03, 0.12, i) * k * m, lerp(0.075, 0.035, i) * k * m, lerp(0.09, 0.075, i) * k * m] }, blk: Col = (_x, y) => { const k = 0.8 + 0.4 * smooth(-0.4, 0.5, y); return [0.035 * k, 0.03 * k, 0.035 * k] }, br: Col = () => [0.13, 0.055, 0.03]
    // 鞘翅：縱溝與刻點用半徑起伏做出來，邊緣外翻
    const ab = loft([[-0.35, -0.05, 0.3, 0.25], [-0.5, 0, 0.86, 0.52], [-1.0, 0.06, 1.12, 0.72], [-1.9, 0.08, 1.24, 0.82], [-2.8, 0.03, 1.12, 0.74], [-3.5, -0.08, 0.72, 0.5], [-3.95, -0.2, 0.2, 0.18], [-4.0, -0.2, 0.02, 0.02]], 56, 9, ely, 0.14, (_t, a, z) => { const up = Math.sin(a); return up > -0.1 ? 1 + 0.022 * Math.sin(a * 22) + 0.01 * Math.sin(z * 26 + a * 7) : 0.86 + 0.05 * Math.abs(Math.sin(z * 5.4)) }), rim = mirror((m) => pipe([V(m * 0.7, -0.1, -0.55), V(m * 1.2, -0.1, -1.2), V(m * 1.32, -0.08, -2), V(m * 1.16, -0.1, -2.9), V(m * 0.6, -0.2, -3.65)], [0.05, 0.075, 0.08, 0.07, 0.03], 7, () => [0.1, 0.045, 0.13], 0.12))
    const pro = blob((d) => { const w = 0.92 - 0.2 * smooth(0, -1, d.z); return V(d.x * w * (1 + 0.1 * Math.cos(d.z * 2)), d.y * 0.46 + (d.y > 0 ? -0.05 * Math.exp(-((d.x / 0.08) ** 2)) : 0), d.z * 0.62 + 0.12) }, 34, 22, (x, y) => (Math.abs(x) > 0.75 ? [0.1, 0.035, 0.12] : blk(x, y, 0, 0)), 0.16)
    const hd = blob((d) => V(d.x * (0.5 - 0.1 * smooth(0, 1, d.z)), d.y * 0.32, d.z * 0.55 + 1.12), 26, 18, blk, 0.2), eyes = mirror((m) => ball(m * 0.47, 0.1, 1.06, 0.15, 0.16, 0.17, 14, 10, () => [0.01, 0.01, 0.012], 0.05)), palp = mirror((m) => pipe([V(m * 0.2, -0.22, 1.5), V(m * 0.32, -0.4, 1.8), V(m * 0.26, -0.5, 2.05)], [0.05, 0.04, 0.05], 6, br, 0.3)), ant = mirror((m) => pipe(Array.from({ length: 10 }, (_, i) => { const u = i / 9; return V(m * (0.4 + u * 1.7), 0.12 + Math.sin(u * 3) * 0.5, 1.45 + u * 1.5 - u * u * 0.9) }), Array.from({ length: 10 }, (_, i) => (i % 2 ? 0.04 : 0.058) * (1 - i * 0.05)), 7, br, 0.35))
    const mand = pipe([V(0, 0, 0), V(0.1, 0.01, 0.3), V(0.05, 0.02, 0.62), V(-0.18, 0.03, 0.86)], [0.14, 0.13, 0.09, 0.012], 9, (_x, _y, z) => (z > 0.5 ? [0.03, 0.015, 0.01] : [0.16, 0.06, 0.03]), 0.12)
    const seg = (r: [number, number][], n: number, h = 0) => { const g = loft(r.map(([z, q]) => [z, 0, q, q] as [number, number, number, number]), n, 2, (_x, _y, _z, t) => (t > 0.94 || t < 0.05 ? [0.14, 0.06, 0.03] : [0.045, 0.032, 0.03]), 0.2); return { solid: g, hair: h ? hairs(g, h, 0.16, 0.012, V(0, 0, 0.7), br, 6) : null, n: 6 } }
    this.bt = new Batch(g.engine.scene, [{ solid: join(ab, ...rim), n: 1 }, { solid: join(pro, hd, ...eyes, ...palp, ...ant), hair: hairs(hd, 60, 0.22, 0.008, V(0, 0, 0.6), br, 3), n: 1 }, { solid: mand, n: 2 }, seg([[0, 0.05], [0.1, 0.14], [0.45, 0.17], [0.92, 0.1], [1, 0.04]], 12), seg([[0, 0.04], [0.08, 0.075], [0.7, 0.085], [0.95, 0.11], [1, 0.03]], 10, 44), seg([[0, 0.03], [0.16, 0.055], [0.2, 0.035], [0.38, 0.055], [0.42, 0.034], [0.6, 0.05], [0.64, 0.03], [0.96, 0.045], [1, 0.01]], 8, 30)], (u) => chitin(1, 9, 0.05, Object.assign(u, { uCrack: this.uCrack }), false, CRACK), 1); this.bt.mesh.name = 'beetle'; this.show(false)
  }
  private show(v: boolean) { this.bt.n = v ? 1 : 0; this.bt.flush() }
  spawn(x: number, z: number, scale = 1) { this.scale = scale; this.body.s = S * scale; this.active = true; this.item = null; this.st = 'roam'; this.t = 0; this.hp = 100; this.uCrack.value = 0; this.coming = false; this.flips = 0; this.close = 0; this.roll = 0; this.home.set(x, 0, z); this.goal.copy(this.home); const b = this.body; b.c.set(x, groundH(x, z) + BODY_H * b.s, z); b.n.set(0, 1, 0); b.f.set(-x, 0, -z).normalize(); b.snap(); this.show(true) }
  /** 開場：先躲在櫃子下的黑縫裡，爬出來露個面；露完面就在外頭找你 */
  enter(on: boolean) { const b = this.body; if (!on) { this.set('roam'); this.coming = true; this.home.set(this.c.x, 0, this.c.z + 30); this.goal.copy(this.home); this.wander = 2; return } this.set('enter'); b.c.set(this.home.x - 8, 0, -352); b.c.y = groundH(b.c.x, b.c.z) + BODY_H * b.s; b.f.set(0.12, 0, 1).normalize(); b.vel.set(0, 0, 0); b.snap() }
  gone() { this.active = false; this.item = null; this.show(false) }
  private set(s: St) { this.st = s; this.t = 0 }
  private get onBelly() { return this.g.colony.ants.filter((a) => a.st === 'latch') }
  pickLeg(_p: THREE.Vector3) { return Math.floor(R() * 6) }
  /** 圍攻站位：平時圍著保持距離，翻倒時貼上肚子 */
  legFoot(i: number, out: THREE.Vector3) { const a = (i / 6) * 6.283 + this.g.engine.time * 0.25, r = this.st === 'flip' ? 5.5 : this.st === 'wind' || this.st === 'charge' ? 40 : 25; return out.set(this.c.x + Math.cos(a) * r, 0, this.c.z + Math.sin(a) * r) }
  latch(a: Ant) { a.bob = R() * 6.28; a.slot = Math.floor(R() * 3); this.g.audio.play('bite', 0.3) }
  holdAt(a: Ant, dt: number) {
    if (this.st !== 'flip') { a.st = 'attack'; a.t = 0; if (this.st === 'rise' || this.st === 'dying') this.g.colony.toss(a, V(Math.cos(a.bob) * 34, 34, Math.sin(a.bob) * 34)); return }
    const b = a.b, s = this.body.s, u = a.slot - 1; _a.set(Math.cos(a.bob) * 1.0 * s, 0, 0).add(_b.set(0, 0, (-1.9 + Math.sin(a.bob) * 1.5 + u * 0.2) * s)); _a.applyQuaternion(_q.setFromUnitVectors(_n.set(0, 0, 1), _b.copy(this.body.f).setY(0).normalize())); const x = this.c.x + _a.x, z = this.c.z + _a.z, h = 0.82 * s * Math.sqrt(Math.max(0.05, 1 - Math.min(1, Math.cos(a.bob) ** 2 * 0.72))); _b.set(x, groundH(x, z) + h * 1.5 + 0.9, z); b.c.lerp(_b, damp(10, dt)); b.n.lerp(_n.set(Math.cos(a.bob) * 0.5, 1, 0).normalize(), 0.2).normalize(); b.f.lerp(_b.copy(this.c).sub(b.c).setY(0).normalize(), 0.2); tangent(b.f, b.n); b.vel.set(0, 0, 0); b.basis(); b.t += dt; b.legs.forEach((l, i) => { b.home(i, _a); l.foot.lerp(_a, 0.4); l.swing = -1 }); this.hp -= (a.soldier ? 0.6 : 0.24) * dt; if (R() < dt * 0.7) this.g.fx.crumbs(b.c, 1)
  }
  bitten(p: THREE.Vector3): boolean { if (!this.active || this.st === 'dying' || p.distanceTo(this.c) > 11 + this.body.s * 2.2) return false; if (this.st === 'flip') { this.hp -= 2.6; this.g.fx.crumbs(p, 6); return true } this.g.audio.play('tink'); this.g.fx.crumbs(p, 1); this.g.onWarn('armor'); return true }
  struggle() {}
  /** 被掃地機器人推開 */
  swept(s: THREE.Vector3) { const l = 34; this.c.x += s.x * l * 0.12; this.c.z += s.z * l * 0.12; if (this.st !== 'flip' && this.st !== 'dying') this.tip() }
  /** 連續衝空幾次：第三次會自己絆倒翻肚，不會引牠撞牆的人也打得過 */ private miss = 0
  private tip() { this.miss = 0; this.set('flip'); this.flips++; this.hp -= 5; this.g.audio.play('flip'); this.g.shake(0.8); this.g.fx.dust(this.c, 22); this.g.onWarn('flip'); this.g.seen('flip') }
  update(dt: number) {
    if (!this.active) { if (this.item) this.corpse(); return } const g = this.g, b = this.body, pl = g.player, P = pl.b.c; this.t += dt; this.snapT -= dt; let sp = 0, want: THREE.Vector3 | null = null, jaw = 0.25
    const T = (): THREE.Vector3 | null => (this.target === 'player' ? (pl.dead ? null : P) : this.target && this.target.alive && this.target.st !== 'nest' ? this.target.b.c : null), pick = () => { let best: Ant | 'player' | null = null, bd = 150; if (!pl.dead) { const d = P.distanceTo(this.c) * 0.6; if (d < bd) { bd = d; best = 'player' } } for (const a of g.colony.ants) if (a.side === 0 && a.alive && a.st !== 'nest' && a.st !== 'latch' && Math.hypot(a.b.c.x, a.b.c.z) > 34) { const d = a.b.c.distanceTo(this.c) * (0.8 + R() * 0.6); if (d < bd) { bd = d; best = a } } this.target = best }
    if (this.hp <= 0 && this.st !== 'dying') { this.set('dying'); g.audio.play('spiderdie'); g.shake(0.8) }
    this.uCrack.value = lerp(this.uCrack.value, clamp(1 - this.hp / 100, 0, 1), damp(5, dt))
    switch (this.st) {
      case 'enter': { want = _s.set(this.home.x + 3, 0, -262); sp = this.t < 1.75 ? 34 : 0; jaw = this.t > 1.8 ? 0.95 + 0.1 * Math.sin(this.t * 22) : 0.25; if (this.t > 1.8 && this.t - dt <= 1.8) { g.audio.play('spider'); g.shake(0.5); g.seen('beetle') } if (R() < dt * 14) g.fx.dust(_a.copy(this.c).addScaledVector(b.f, -8), 1); break }
      case 'roam': { if (this.coming) { const d = Math.hypot(P.x - this.home.x, P.z - this.home.z), k = Math.min(26 * dt, Math.max(0, d - 96)), x = this.home.x + ((P.x - this.home.x) / (d || 1)) * k, z = this.home.z + ((P.z - this.home.z) / (d || 1)) * k; if (Math.hypot(x, z) > 96) { this.home.x = x; this.home.z = z } } this.wander -= dt; if (this.wander < 0) { this.wander = 3 + R() * 3; const a = R() * 6.28; this.goal.set(this.home.x + Math.cos(a) * 46, 0, this.home.z + Math.sin(a) * 46) } want = this.goal; if (this.coming && P.distanceTo(this.c) > 130) this.goal.copy(this.home); sp = this.c.distanceTo(this.goal) > 12 + b.s * 1.6 ? (this.coming && P.distanceTo(this.c) > 130 ? 38 : 15) : 0; pick(); const q = T(); if (q && q.distanceTo(this.c) < 86) { this.set('hunt'); g.onBeetle(); g.audio.play('spider') } break }
      case 'hunt': { if (this.t < dt * 2 || this.t % 1.8 < dt) pick(); const q = T(); if (!q) { this.set('roam'); break } want = q; const d = Math.hypot(q.x - this.c.x, q.z - this.c.z); sp = d > 64 ? 30 : d < 26 ? -24 : d < 34 ? 6 : 17; this.close = d < 22 ? this.close + dt : Math.max(0, this.close - dt * 2); if (this.close > 1.4) { this.close = -1.6; this.buck() } jaw = 0.45 + 0.2 * Math.sin(this.t * 9); this.bite(dt); if (this.t > 1.7 && d < 92 && d > 18) { _a.set(q.x - this.c.x, 0, q.z - this.c.z).normalize(); if (_a.dot(b.f) > 0.86) { this.set('wind'); g.audio.play('scrape'); if (this.target === 'player') g.onWarn('charge') } } break }
      case 'wind': { const q = T(); if (q && this.t < 0.75) { want = q; this.dir.set(q.x - this.c.x, 0, q.z - this.c.z).normalize() } else want = _b.copy(this.c).addScaledVector(this.dir, 50); jaw = 0.75; if (R() < dt * 22) g.fx.dust(_a.copy(this.c).addScaledVector(b.f, -6 * this.scale), 2); if (this.t > 1.1) { this.set('charge'); this.run = 0; g.audio.play('charge') } break }
      case 'charge': {
        const v = 132; this.run += v * dt; b.f.lerp(this.dir, 0.4).normalize(); b.vel.copy(this.dir).multiplyScalar(v); this.c.addScaledVector(b.vel, dt); jaw = 0.8; if (R() < dt * 30) g.fx.dust(this.c, 1); const hx = this.c.x + this.dir.x * 1.8 * b.s, hz = this.c.z + this.dir.z * 1.8 * b.s, wall = obst(hx, groundH(hx, hz) + 5, hz); g.shake(clamp(0.5 - P.distanceTo(this.c) / 150, 0, 0.4))
        for (const a of g.colony.ants) if (a.side === 0 && a.alive && a.st !== 'nest' && a.st !== 'fly' && a.st !== 'bridge' && Math.hypot(a.b.c.x - this.c.x, a.b.c.z - this.c.z) < 1.5 * b.s) { const v2 = a.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(48).setY(42); g.colony.toss(a, v2); g.colony.damage(a, a.soldier ? 26 : 17) }
        if (!pl.dead && pl.inv <= 0 && Math.hypot(P.x - this.c.x, P.z - this.c.z) < 1.6 * b.s && P.y < this.c.y + 6) pl.hurt(30, this.c)
        if (wall < 1.6 && this.run > 10) { this.c.addScaledVector(this.dir, -5); this.tip(); break } if (this.run > 150 || Math.hypot(this.c.x, this.c.z) > 380) { if (++this.miss >= 3) this.tip(); else this.set('rest') } break
      }
      case 'flip': { this.roll = lerp(this.roll, Math.PI, damp(9, dt)); jaw = 0.5 + 0.4 * Math.sin(this.t * 13); b.vel.set(0, 0, 0); if (this.t > 6.2) { this.set('rise'); g.audio.play('escape') } break }
      case 'rise': { this.roll = lerp(this.roll, 0, damp(8, dt)); if (this.t > 0.9) { this.roll = 0; b.snap(); this.set('hunt') } break }
      case 'rest': { b.vel.multiplyScalar(1 - damp(6, dt)); if (this.t > 1.3) this.set('hunt'); break }
      case 'dying': { this.roll = lerp(this.roll, Math.PI, damp(5, dt)); if (this.t > 1.7) { for (const a of this.onBelly) { a.st = 'follow'; a.leg = -1 } for (const a of g.colony.ants) if (a.leg >= 0) { a.leg = -1; if (a.st === 'attack') a.st = 'follow' } this.active = false; this.st = 'dead'; this.item = g.food.add('beetle', this.c.x, this.c.z, 'beetle', undefined, new THREE.Object3D()); this.item.yaw = Math.atan2(b.f.x, b.f.z); g.onBeetleDead() } break }
    }
    const ground = this.st !== 'charge' && this.st !== 'flip' && this.st !== 'dying' && this.st !== 'rise'
    if (ground) {
      if (want) { _a.copy(want).sub(this.c).setY(0).normalize(); if (this.side) { _a.applyAxisAngle(_b.set(0, 1, 0), 1.35 * Math.sign(this.side)); this.side -= Math.sign(this.side) * Math.min(dt, Math.abs(this.side)) } tangent(_a, b.n); const an = Math.atan2(_b.crossVectors(b.f, _a).dot(b.n), b.f.dot(_a)); b.f.applyAxisAngle(b.n, clamp(an, -dt * 2.7, dt * 2.7)); b.turn = clamp(an, -1, 1) * 1.6; if (Math.abs(an) > 1) sp *= 0.3 } else b.turn = 0
      b.vel.lerp(_b.copy(b.f).multiplyScalar(sp), damp(7, dt)); const x0 = this.c.x, z0 = this.c.z; this.c.addScaledVector(b.vel, dt); const o = obst(this.c.x, groundH(this.c.x, this.c.z) + 4, this.c.z), m = 1.35 * b.s; if (o < m) { const e = 1.2; _a.set(obst(this.c.x + e, this.c.y, this.c.z) - o, 0, obst(this.c.x, this.c.y, this.c.z + e) - o); if (_a.lengthSq() > 1e-6) this.c.addScaledVector(_a.normalize(), (m - o) * 0.2) }
      // 頂著石頭走不動：往旁邊繞一小段
      if (sp > 10 && !this.side) { this.jam = Math.hypot(this.c.x - x0, this.c.z - z0) < sp * dt * 0.3 ? this.jam + dt : Math.max(0, this.jam - dt * 0.6); if (this.jam > 0.9) { this.jam = 0; this.side = (R() < 0.5 ? -1 : 1) * (1.2 + R()) } }
      const r = Math.hypot(this.c.x, this.c.z); if (r < 58) { this.c.x *= 1 + (58 - r) * 0.004; this.c.z *= 1 + (58 - r) * 0.004 }
    }
    const h = BODY_H * b.s * (this.st === 'wind' ? 0.8 : 1) * lerp(1, 0.52, smooth(0, Math.PI, this.roll)) + Math.sin(Math.min(1, this.t / 0.35) * 3.14) * (this.st === 'flip' ? 14 : 0); this.c.y = lerp(this.c.y, groundH(this.c.x, this.c.z) + h, damp(this.st === 'flip' ? 20 : 12, dt)); _n.set(groundH(this.c.x - 7, this.c.z) - groundH(this.c.x + 7, this.c.z), 14, groundH(this.c.x, this.c.z - 7) - groundH(this.c.x, this.c.z + 7)).normalize(); b.n.lerp(_n, damp(7, dt)).normalize(); tangent(b.f, b.n); b.basis(); this.open = lerp(this.open, jaw, damp(14, dt)); if (this.roll < 0.4) b.gait(dt); else b.t += dt; this.pose()
  }
  private bite(dt: number) { if (this.snapT > 0) return; const b = this.body, g = this.g; _a.copy(this.c).addScaledVector(b.f, 2 * b.s); let hit = false; const pl = g.player; if (!pl.dead && Math.hypot(pl.b.c.x - _a.x, pl.b.c.z - _a.z) < 5.5) { pl.hurt(18, this.c); hit = true } else for (const a of g.colony.ants) if (a.side === 0 && a.alive && a.st !== 'nest' && Math.hypot(a.b.c.x - _a.x, a.b.c.z - _a.z) < 5) { g.colony.damage(a, a.soldier ? 22 : 24); hit = true; break } if (hit) { this.snapT = 1.1; g.audio.play('snap', 0.7) } void dt }
  /** 身體一沉再彈起，把貼著的全部甩開 */
  private buck() { const g = this.g, b = this.body, pl = g.player; g.audio.play('shake', 0.8); g.shake(0.4); g.fx.dust(this.c, 12); for (const a of g.colony.ants) if (a.side === 0 && a.alive && a.st !== 'nest' && a.st !== 'fly' && a.st !== 'bridge' && Math.hypot(a.b.c.x - this.c.x, a.b.c.z - this.c.z) < 3.6 * b.s) { g.colony.toss(a, a.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(46).setY(38)); g.colony.damage(a, 6) } if (!pl.dead && Math.hypot(pl.b.c.x - this.c.x, pl.b.c.z - this.c.z) < 3.4 * b.s) { const s = pl.b.c.clone().sub(this.c).setY(0); if (s.lengthSq() < 0.5) s.copy(b.f); pl.hurt(10, this.c); if (!pl.dead) pl.fling(s.normalize().multiplyScalar(62).setY(40)) } }
  private pose() {
    const b = this.body, s = b.s, T = b.t; _q.setFromAxisAngle(_n.set(0, 0, 1), this.roll); _g.compose(b.c, b.q, _s.setScalar(s)); _l.makeRotationFromQuaternion(_q); _g.multiply(_l); const wind = this.st === 'wind' || (this.st === 'enter' && this.t > 1.8) ? 1 : 0
    this.bt.set(0, 0, _l.makeRotationX(0.03 * Math.sin(T * 2) - wind * 0.1).premultiply(_g)); this.bt.set(0, 1, _l.makeRotationFromEuler(_e.set(wind * 0.16 + 0.04 * Math.sin(T * 3.1), 0.06 * Math.sin(T * 1.7), 0)).premultiply(_g)); const H = _l.clone()
    for (const k of [0, 1]) this.bt.set(0, 2 + k, _l.makeRotationFromEuler(_e.set(0, k ? -this.open * 0.8 : this.open * 0.8, k ? Math.PI : 0)).setPosition((k ? -1 : 1) * 0.22, -0.05, 1.52).premultiply(H))
    for (let i = 0; i < 6; i++) { b.leg(i, this.pts); if (this.roll > 0.4) { const kf = i % 3, sd = i < 3 ? 1 : -1, w = Math.sin(T * 9 + i * 1.9) * (this.st === 'dying' ? 0.2 : 1), loc = (x: number, y: number, z: number, o: THREE.Vector3) => o.set(x * sd, y, z).applyMatrix4(_g); const z = [0.45, -0.2, -0.75][kf]; loc(0.5, -0.35, z, this.pts[0]); loc(1.5, -0.9 + w * 0.1, z * 1.5, this.pts[1]); loc(1.9 + w * 0.2, -2.1, z * 2.1 + w * 0.25, this.pts[2]); loc(1.5 + w * 0.4, -2.9, z * 2.4 + w * 0.5, this.pts[3]) } for (let j = 0; j < 3; j++) this.bt.set(0, 4 + j * 6 + i, bone(this.pts[j], this.pts[j + 1], b.n, s * 0.9)) } this.bt.flush(1)
  }
  private corpse() { const it = this.item!; if (it.done) { this.show(false); this.item = null; return } const b = this.body; b.s = S * this.scale * it.o.scale.x; b.c.copy(it.o.position).y += b.s * 0.2; b.q.copy(it.o.quaternion); b.n.set(0, 1, 0).applyQuaternion(b.q); b.f.set(0, 0, 1).applyQuaternion(b.q); this.st = 'dying'; this.roll = Math.PI; b.t = 3; this.pose(); this.st = 'dead' }
  clear() { this.gone() }
}
