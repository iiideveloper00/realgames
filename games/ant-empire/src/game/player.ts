// 主角工蟻：重力貼著表面、爬上任何東西、鏡頭跟著身體的「上方」
import * as THREE from 'three'
import { V, clamp, damp, lerp, tangent, smooth, hyp } from '../core/math'
import { AntBody, BODY_H } from '../ants/rig'
import { settle, sdf, SOLID, nearestThin, primDist, grad, swayX, groundH, water, wet, afloat } from '../world/sdf'
import { splash } from '../world/roommats'
import { NEST, PLAY_R, PITS, honeyStem } from '../world/layout'
import type { Game } from './game'
/** 自己走的時候把巢口也當成坑，繞過去 */
const HOLE = { x: 0, z: 0, r: 3 }
import type { Item } from './food'

const CAM_TESTS: [number, number][] = [[0, 0.4], [0, 0.8], [0.55, 0.3], [-0.55, 0.3], [0, 1.15], [1.1, 0.3], [-1.1, 0.3]]
const STRAIGHT: [number, number] = [0, 0]
const _normal = V(), _q = new THREE.Quaternion(), _a = V(), _b = V(), _c = V(), Y = V(0, 1, 0)
export class Player {
  /** 叼著蚜蟲：走慢一點、顎張著 */ load = false;   b = new AntBody(); hp = 100; camF = V(0, 0, 1); pitch = 0.3; mode = SOLID; carry: Item | null = null; grip: Item | null = null
  air = V(); push = V(); inv = 0; held = 0; struggle = 0; pull = V(); running = false; private climbT = 0; private lookT = 0; private gaze = 0; private offT = 0; private nT = V(0, 1, 0); private camUp = V(0, 1, 0); private camP = V(); private dist = 13; private sway = 0; step = 0; bite = 0; dead = false; alt = 0; look = V(); wantDist = 13; swim = false;  /** 按了咬但還差幾步：自己走過去。at 給位置，act 回傳有沒有咬到 */ seek: { home?: boolean; /** 只是幫忙往目標走，玩家往別處推就讓他 */ far?: boolean; /** 很久沒進展了：這一小段先不讓搖桿取消 */ hold?: boolean; /** 目標在莖上：只准爬這一叢 */ up?: number; goal?: THREE.Vector3; at: () => THREE.Vector3 | null; act: () => boolean } | null = null; seekT = 0; private seekNo = 0; private side = 0; private pitS = 0; private kick = 0; private ripT = 0
  constructor(private g: Game) { this.b.sdfMode = SOLID; this.b.hero = 1 }
  spawn(x: number, z: number, fx = 0, fz = 1) { this.seek = null
    const b = this.b; b.c.set(x, groundH(x, z) + 4, z); b.n.set(0, 1, 0); this.mode = b.sdfMode = SOLID; settle(b.c, BODY_H * b.s, SOLID, b.n, 8); this.nT.copy(b.n); b.f.set(fx, 0, fz); tangent(b.f, b.n); this.camF.copy(b.f); b.fly = false; b.curl = 0; b.vel.set(0, 0, 0); b.snap(); this.air.set(0, 0, 0); this.hp = 100; this.dead = false; this.held = 0; this.pitch = 0.3; this.push.set(0, 0, 0); this.grip = null; this.carry = null; this.swim = false; this.camP.set(0, 0, 0)
  }
  /** 沿著莖往上時被葉子卡住：貼著莖轉過去，直到又有前進 */
  private slide(c: THREE.Vector3, dt: number) {
    const b = this.b, D = c.distanceTo(b.c); if (D < this.near - 1.5) { this.near = D; this.jam = 0 } else this.jam += dt; if (this.jam > 0.8) { this.jam = 0; this.near = D; this.slipT = 0.55 } if (this.slipT <= 0) return false; this.slipT -= dt
    const P = honeyStem.pts, y = b.c.y + clamp(c.y - b.c.y, -26 * dt, 26 * dt); let i = 0; while (i < P.length - 2 && P[i + 1].y < y) i++; const u = clamp((y - P[i].y) / (P[i + 1].y - P[i].y), 0, 1), x = lerp(P[i].x, P[i + 1].x, u) + swayX(b.c.x, y, b.c.z), z = lerp(P[i].z, P[i + 1].z, u)
    const a0 = Math.atan2(b.c.z - z, b.c.x - x), q = Math.atan2(c.z - z, c.x - x), a = a0 + (Math.abs(c.y - y) < 12 ? clamp(Math.atan2(Math.sin(q - a0), Math.cos(q - a0)), -4 * dt, 4 * dt) : 2.4 * dt), R = lerp(hyp(b.c.x - x, b.c.z - z), honeyStem.rs[i] + BODY_H, damp(12, dt)), o = _normal.copy(this.nT)
    b.c.set(x + Math.cos(a) * R, y, z + Math.sin(a) * R); this.nT.lerp(_a.set(Math.cos(a), 0, Math.sin(a)), damp(14, dt)).normalize(); this.transport(o, this.nT); b.f.lerp(Y, damp(10, dt)); tangent(b.f, this.nT); b.n.copy(this.nT); b.vel.set(0, 26, 0); b.basis(); b.gait(dt); this.alt = b.c.y - groundH(b.c.x, b.c.z); return true
  }
  private under = 0; private near = 1e9; private jam = 0; private slipT = 0
  /** 站在哪一叢上 */ get on() { return this.mode }
  get climbing() { return this.mode !== SOLID || this.b.n.y < 0.5 }
  fling(v: THREE.Vector3) { this.air.copy(v); this.b.fly = true; this.b.paddle = false; this.mode = this.b.sdfMode = SOLID; if (this.grip) this.g.food.release(this.grip, this) }
  hurt(n: number, from?: THREE.Vector3) {
    if (this.inv > 0 || this.dead || this.g.mode !== 'play') return; this.hp -= n; this.g.hurts++; this.g.buzz(40); this.inv = 0.7; this.g.hud.hurt(); this.g.audio.play('hurt'); this.g.engine.post.hurt = 1; this.g.shake(0.5)
    if (from) { _a.copy(this.b.c).sub(from).setY(0).normalize().multiplyScalar(26).setY(24); this.fling(_a) }
    if (this.hp <= 0) { this.dead = true; this.g.playerDown() }
  }
  update(dt: number) {
    const b = this.b, g = this.g, inp = g.input; this.inv = Math.max(0, this.inv - dt); this.bite = Math.max(0, this.bite - dt * 3.4)
    b.jaw = lerp(b.jaw, this.carry || this.grip || this.load ? 0.35 : this.bite > 0 ? (this.bite > 0.5 ? 0.95 : 0.02) : 0.18 + 0.08 * Math.sin(b.t * 2), damp(26, dt)); b.headP = lerp(b.headP, this.carry || this.load ? -0.16 : this.grip ? 0.24 : 0, damp(8, dt))
    b.reach = lerp(b.reach, this.bite > 0.45 ? 1.15 : this.bite > 0 ? -0.25 : 0, damp(28, dt)); this.kick *= 1 - damp(9, dt)
    if (!this.dead && this.hp < 100) this.hp = Math.min(100, this.hp + dt * (hyp(b.c.x, b.c.z) < 45 ? 14 : 2.2))
    const [ldx, ldy] = inp.lookDelta(); let [mx, my] = this.dead || this.held > 0 ? [0, 0] : inp.move()
    this.camF.applyAxisAngle(this.nT, -ldx - mx * dt * 1.55 * (0.4 + 0.6 * Math.abs(mx))); this.pitch = clamp(this.pitch + ldy, -0.12, 1.25)
    if (g.bridge.st === 'build' && this.lookT <= 0) { this.pitch = lerp(this.pitch, 0.62, damp(2.5, dt)); const d = _a.copy(g.bridge.b).sub(b.c); tangent(d, this.nT); const an = Math.atan2(_dot3(this.camF, d, this.nT), this.camF.dot(d)); this.camF.applyAxisAngle(this.nT, clamp(an, -1, 1) * dt * 2.4) } // 搭橋時抬高一點，看得到整條
    // 打鬥時鏡頭自己慢慢轉向天敵；玩家一拖曳就讓開
    this.lookT = ldx || ldy ? 1.6 : this.lookT - dt; const en = g.boss; if (en.active && en.st !== 'hide' && this.lookT <= 0 && !this.climbing) { const d = _a.copy(en.c).sub(b.c), l = d.length(); if (l < 95) { tangent(d, this.nT); const an = Math.atan2(_dot3(this.camF, d, this.nT), this.camF.dot(d)); if (Math.abs(an) > 0.22) this.camF.applyAxisAngle(this.nT, clamp(an, -1, 1) * dt * 1.9) } }
    // 前兩關，或一直沒進展時：鏡頭慢慢轉向目標；玩家自己轉過就先不動
    if (g.camAt && !en.active && this.lookT < -1 && !this.climbing) { const d = _a.copy(g.camAt).sub(b.c); if (d.length() > 14) { tangent(d, this.nT); const an = Math.atan2(_dot3(this.camF, d, this.nT), this.camF.dot(d)); if (Math.abs(an) > 0.5) this.camF.applyAxisAngle(this.nT, clamp(an, -1, 1) * dt * 1.5) } }
    if (this.held > 0) { b.curl = lerp(b.curl, 0.5 + 0.3 * Math.sin(b.t * 20), 0.2); this.moveCam(dt); return }
    b.curl = lerp(b.curl, this.dead ? 1 : 0, damp(6, dt))
    if (b.fly) {
      this.air.y -= 190 * dt; b.c.addScaledVector(this.air, dt); b.vel.copy(this.air); b.f.applyAxisAngle(_a.set(this.air.z, 0, -this.air.x).normalize(), dt * 7); b.n.applyAxisAngle(_a, dt * 7)
      const d = sdf(b.c.x, b.c.y, b.c.z, SOLID); if (d < BODY_H * 0.9 * b.s && this.air.y < 30) { b.fly = false; settle(b.c, BODY_H * b.s, SOLID, b.n, 6); this.nT.copy(b.n); tangent(b.f, b.n); tangent(this.camF, b.n); b.snap(); g.audio.play('land'); g.fx.dust(b.c, 5) }
      b.basis(); b.gait(dt) /* 腳要跟著身體飛 */; this.moveCam(dt); return
    }
    // 風讓高處的東西晃，站在上面就跟著晃
    if (this.mode !== SOLID && b.c.y > 8) { const s = swayX(b.c.x, b.c.y, b.c.z); if (this.sway) b.c.x += s - this.sway; this.sway = s } else this.sway = 0
    const mag = Math.min(1, hyp(mx, my)); this.running = mag > 0.86; let sp = mag < 0.08 ? 0 : (this.running ? 43 : 14 + 16 * mag)
    sp *= g.speedMul; this.swim = water.on && b.c.y < 6 && wet(b.c.x, b.c.z) < 0; if (this.swim) { sp = Math.min(sp, 30) * 0.42; this.ripT -= dt * (1 + mag); if (this.ripT < 0) { this.ripT = 0.75; splash(b.c.x, b.c.z, 0.5 + mag * 0.5); g.audio.play('splash', 0.3 + mag * 0.3) } g.onSwim() }
    if (this.carry || this.load) sp *= 0.78; if (this.climbing) sp *= 0.8
    const right = _a.crossVectors(this.camF, this.nT).normalize(), dir = _b.copy(this.camF).multiplyScalar(my).addScaledVector(right, mx); if (dir.lengthSq() > 1e-4) dir.normalize()
    if (this.seek) {
      const at = (this.seekT -= dt) > 0 && (!this.carry || this.seek.home) && !this.grip && !this.dead ? this.seek.at() : null, d = at ? _c.copy(at).sub(b.c) : null, up = d ? (this.mode !== SOLID ? d.dot(this.nT) : hyp(d.x, d.z) > 4 ? 0 : d.y) : 0 /* 斜坡上不能用身體的「上」來量高度 */
      if (!d || this.seek.act()) { if (this.carry || this.grip) this.bite = 1; this.seek = null } else {
        let pit = false; if (this.mode === SOLID) for (let i = 0, n = PITS.length + (hyp(at!.x, at!.z) < 12 ? 0 : 1); i < n; i++) { const q = PITS[i] ?? HOLE, x = b.c.x - q.x, z = b.c.z - q.z, r = hyp(x, z); if (r < q.r + 13) { pit = true; const l = d.length() || 1, s = this.pitS || (this.pitS = Math.sign(x * d.z - z * d.x) || 1); d.x += ((x - z * s) / r) * l * 1.3; d.z += ((z + x * s) / r) * l * 1.3 } } // 自己走的時候繞開流沙
        if (this.mode === SOLID && this.nT.y < 0.5) d.y += (d.x * this.nT.x + d.z * this.nT.z < 0 ? 1.4 : -0.7) * hyp(d.x, d.z) // 枯枝石頭擋在前面：翻過去；在背後：下來
        if (this.mode === this.seek.up && this.slide(this.seek.goal!, dt)) { this.moveCam(dt); return }
        if (!pit) this.pitS = 0; tangent(d, this.nT); this.seekNo = !this.seek.hold && mag > 0.6 && dir.dot(d) < (this.seek.far ? 0.4 : -0.3) ? this.seekNo + dt : 0; if (this.seekNo > (this.seek.far ? 0.15 : 0.5)) { this.seek = null; this.seekNo = 0 } /* 一直往反方向推＝不想要 */ else if (Math.abs(up) < 12 || this.mode === this.seek.up) { dir.copy(d); sp = Math.max(sp, 34) * (this.climbing ? 0.8 : 1) } }
    }
    if (!this.seek || this.mode !== this.seek.up) { this.near = 1e9; this.jam = this.slipT = 0 }
    this.pull.copy(dir).multiplyScalar(mag)
    if (this.grip) { g.food.holdPlayer(this.grip, this, dt); this.moveCam(dt); return }
    const target = _c.copy(dir).multiplyScalar(sp); b.vel.lerp(target, damp(11, dt))
    if (sp > 0) { const cur = b.f, ang = Math.atan2(_dot3(cur, dir, this.nT), cur.dot(dir)), t = clamp(ang, -dt * 9, dt * 9); b.f.applyAxisAngle(this.nT, t); b.turn = t / Math.max(dt, 1e-3) } else b.turn *= 0.8
    b.c.addScaledVector(b.vel, dt).addScaledVector(this.push, dt); this.push.multiplyScalar(1 - damp(3, dt))
    // 巢口的洞緣：沒叼東西就走不進去；放下食物後在洞裡，自己跳出來
    if (this.mode === SOLID && !this.carry && !this.grip) { const r = hyp(b.c.x, b.c.z); if (r < 7.8) { if (b.c.y < 6) { const a = r > 0.5 ? Math.atan2(b.c.z, b.c.x) : Math.atan2(b.f.z, b.f.x); this.fling(_a.set(Math.cos(a) * 26, 78, Math.sin(a) * 26)); this.moveCam(dt); return } const k = 7.8 / Math.max(r, 0.5); b.c.x *= k; b.c.z *= k } }
    // 場外：越走越濃的草，慢慢推回來
    const rr = hyp(b.c.x, b.c.z); if (rr > PLAY_R) { const k = (rr - PLAY_R) * 0.12; b.c.x -= (b.c.x / rr) * k; b.c.z -= (b.c.z / rr) * k }
    // 細長的東西：輕碰會滑過，正面頂住就爬上去
    const hit = nearestThin(b.c, BODY_H + 1.1, this.mode)
    if (hit) {
      const p = hit.prim, e = 0.3, x = b.c.x - (b.c.y > 8 ? swayX(b.c.x, b.c.y, b.c.z) : 0), d0 = hit.d; _a.set(primDist(p, x + e, b.c.y, b.c.z) - d0, primDist(p, x, b.c.y + e, b.c.z) - d0, primDist(p, x, b.c.y, b.c.z + e) - d0).normalize(); tangent(_a, this.nT); const into = -_a.dot(dir) * (sp > 0 ? 1 : 0)
      const auto = !!this.seek && this.seek.up !== p.group && !this.climbing; if (auto && into > 0.2) { const t = _c.crossVectors(this.nT, _a), s = this.side || (this.side = t.dot(dir) < 0 ? -1 : 1); b.c.addScaledVector(t, s * sp * 0.8 * dt) } else if (!auto) this.side = 0 // 自己走的時候繞過草，不爬
      this.climbT = into > 0.72 && !auto ? this.climbT + dt : Math.max(0, this.climbT - dt * 2)
      if (this.climbT > (en.active && en.st !== 'hide' && en.c.distanceTo(b.c) < 110 && !this.seek ? 0.7 : 0.2)) { /* 打鬥時不要一碰就爬上去 */ this.mode = b.sdfMode = p.group; this.climbT = 0; this.offT = 0; g.audio.play('grab', 0.4) } else if (d0 < BODY_H * 0.85) { b.c.addScaledVector(_a, (BODY_H * 0.85 - d0) * 0.6); const vn = b.vel.dot(_a); if (vn < 0) b.vel.addScaledVector(_a, -vn) }
    } else { this.climbT = 0; if (!this.seek) this.side = 0 }
    const n0 = _c.copy(this.nT), wx = b.c.x, wz = b.c.z; settle(b.c, BODY_H * b.s, this.mode, _b, 3); b.paddle = false; if (this.mode === SOLID) { const k = afloat(b.c, wx, wz); b.paddle = k > 0.6; if (k > 0) { b.c.y += k * 0.14 * Math.sin(g.engine.time * 2.3); _b.lerp(Y, k) } } this.nT.lerp(_b, damp(16, dt)).normalize(); this.transport(n0, this.nT)
    if (this.mode !== SOLID) { const solid = sdf(b.c.x, b.c.y, b.c.z, SOLID); if (solid < BODY_H * b.s + 0.5 && this.nT.y > 0.55) this.offT += dt; else this.offT = 0; if (this.offT > 0.35) { this.mode = b.sdfMode = SOLID } }
    this.under = this.mode === SOLID && this.nT.y < -0.25 && this.alt < 7 && sp > 0 ? this.under + dt : 0; if (this.under > 0.3) { this.under = 0; this.letGo(); this.moveCam(dt); return } /* 倒掛在葉子底下、離地很近：直接落地，不要繞著葉子轉 */
    b.n.lerp(this.nT, damp(18, dt)).normalize(); tangent(b.f, b.n); b.basis(); b.gait(dt)
    this.alt = b.c.y - groundH(b.c.x, b.c.z); this.step += b.vel.length() * dt; if (this.step > 5) { this.step = 0; g.audio.play('step', this.running ? 0.5 : 0.3) }
    this.moveCam(dt)
  }
  /** 慶祝：放下東西、站好 */
  settle() { const g = this.g; this.held = 0; this.seek = null; if (this.carry || this.grip) g.food.drop(this); this.push.set(0, 0, 0); this.b.vel.set(0, 0, 0); this.dead = false }
  /** 慶祝時鏡頭往下看一點，主角才不會躲在大按鈕後面 */ low = 0
  /** 慶祝的站姿：轉過來面向鏡頭，鏡頭左右慢慢晃，留空的那一側一直對著鏡頭 */
  pose(dt: number) {
    const b = this.b, g = this.g, q = g.engine.cam.position; if (b.fly) { this.update(dt); return } b.vel.multiplyScalar(1 - damp(9, dt)); _a.set(q.x - b.c.x, 0, q.z - b.c.z); tangent(_a, b.n); _a.applyAxisAngle(b.n, 0.62); const an = Math.atan2(_dot3(b.f, _a, b.n), b.f.dot(_a)), t = clamp(an, -dt * 2.6, dt * 2.6); b.f.applyAxisAngle(b.n, t); b.turn = t / Math.max(dt, 1e-3); tangent(b.f, b.n); b.headP = 0.1 * Math.sin(b.t * 5); b.basis(); b.gait(dt)
    this.wantDist = 17; this.pitch = lerp(this.pitch, 0.42, damp(1.6, dt)); this.camF.applyAxisAngle(this.nT, dt * 0.15 * Math.cos(g.party * 0.36)); this.low = lerp(this.low, 3.4, damp(1.8, dt)); this.moveCam(dt)
  }
  /** 飛起來之後：身體的「上」回到正上方 */
  level(dt: number) { this.nT.lerp(Y, damp(5, dt)).normalize() }
  /** 咬中的鏡頭頓挫 */
  punch(k = 1) { this.kick = k }
  letGo() { if (this.mode === SOLID && this.b.n.y > 0.5) return; _a.copy(this.b.n).multiplyScalar(16); this.fling(_a) }
  /** 法線改變時，把朝向與鏡頭方向一起轉過去 */
  private transport(a: THREE.Vector3, b: THREE.Vector3) { _q.setFromUnitVectors(a, b); this.b.f.applyQuaternion(_q); tangent(this.b.f, b); this.camF.applyQuaternion(_q); tangent(this.camF, b) }
  private avoid: [number, number] = [0, 0]; private av: [number, number] = [0, 0]; private avT = 0
  /** 鏡頭被木頭、石頭擋住時：先往上抬，再往旁邊繞，找看得到全身的角度，不貼到主角臉上 */
  private clear(head: THREE.Vector3, D: number, aim: (yaw: number, pit: number) => THREE.Vector3, dt: number) {
    if ((this.avT -= dt) < 0) { this.avT = 0.1; const need = D * 0.72; let best = ray(head, aim(0, 0), D), to = STRAIGHT; if (best < need) for (const c of CAM_TESTS) { const t = ray(head, aim(c[0], c[1]), D); if (t > best + 0.6) { best = t; to = c } if (best >= need) break } this.avoid = to }
    const k = damp(this.avoid[0] || this.avoid[1] ? 7 : 2.2, dt); this.av[0] = lerp(this.av[0], this.avoid[0], k); this.av[1] = lerp(this.av[1], this.avoid[1], k); return aim(this.av[0], this.av[1])
  }
  private aim = (yaw: number, pit: number) => { const q = Math.min(1.45, this.pitch + pit); return _c.copy(_b).applyAxisAngle(this.camUp, yaw).multiplyScalar(-Math.cos(q)).addScaledVector(this.camUp, Math.sin(q)).normalize() }
  moveCam(dt: number) {
    const b = this.b, cam = this.g.engine.cam; const up = _a.copy(this.nT).lerp(Y, b.fly ? 1 : this.mode === SOLID ? 0.3 + 0.7 * smooth(0.4, 0.68, this.nT.y) : 0.3) /* 走在地上：地平線盡量放平；爬牆才跟著身體歪 */; if (up.lengthSq() < 0.05) up.copy(this.nT); up.normalize(); this.camUp.lerp(up, damp(5, dt)).normalize()
    this.dist = lerp(this.dist, this.wantDist, damp(2.5, dt)); const u = this.camUp, F = _b.copy(this.camF); tangent(F, u); const D = this.dist
    const head = this.look.copy(b.c).addScaledVector(u, 1.6 + D * 0.05), dir = this.clear(head, D, this.aim, dt), t = Math.max(3.6, ray(head, dir, D)); const p = _a.copy(head).addScaledVector(dir, t)
    const gy = groundH(p.x, p.z) + 1.1; if (p.y < gy) p.y = gy
    if (this.camP.lengthSq() === 0 || this.camP.distanceTo(p) > 80) this.camP.copy(p); else this.camP.lerp(p, damp(12, dt))
    cam.position.copy(this.camP); const sh = this.g.shakeV; if (sh > 0.01) cam.position.add(_a.set((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh))
    cam.up.copy(u); const gi = this.g.fx?.giant, up2 = gi && gi.step >= 0 && this.g.clock > 4.5 && !b.fly && !this.g.boss.active && _a.copy(gi.group.position).sub(b.c).setY(0).normalize().dot(F) > 0.6; this.gaze = lerp(this.gaze, up2 ? 3 : 0, damp(1.1, dt)); cam.lookAt(head.addScaledVector(F, 2.5 + D * 0.12).addScaledVector(u, this.gaze - this.low)); const e = this.g.engine; const want = this.camP.distanceTo(b.c); e.post.focus = lerp(e.post.focus, want, damp(8, dt)); const fov = 52 + (this.running && !this.grip ? 5 : 0) - this.kick * 7; if (Math.abs(cam.fov - fov) > 0.05) { cam.fov = lerp(cam.fov, fov, damp(4, dt)); cam.updateProjectionMatrix() }
  }
  nearNest(r = 14) { return hyp(this.b.c.x - NEST.x, this.b.c.z - NEST.z) < r }
}
const _t = V()
/** 從主角往鏡頭探路：貼著木頭站的時候，一開始用細的探針，離遠了才留寬度 */
const ray = (o: THREE.Vector3, d: THREE.Vector3, max: number) => { let t = 0; for (let i = 0; i < 28 && t < max; i++) { const r = Math.min(0.9, 0.1 + t * 0.2), k = sdf(o.x + d.x * t, o.y + d.y * t, o.z + d.z * t, SOLID) - r; if (k < 0.04) return Math.max(t - 0.2, 0); t += Math.max(k * 0.8, 0.12) } return Math.min(t, max) }
const _dot3 = (a: THREE.Vector3, b: THREE.Vector3, n: THREE.Vector3) => _t.crossVectors(a, b).dot(n)
export { grad, smooth }
