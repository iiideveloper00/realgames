import { save } from './save'
import * as THREE from 'three'
import { DinoMesh, type DinoAsset, type Skin } from '../dino/model'
import { Rig, BIPED, QUAD } from '../dino/rig'
import { Swim } from '../dino/swim'
import { clamp, damp, wrap, smooth } from '../core/g'
import { ground, HALF } from '../world/terrain'
import { flow } from '../world/south'
import type { Danger } from './fx'
import type { Game } from './game'
export type Kind = 'rex' | 'juv' | 'baby' | 'raptor' | 'trike' | 'edmonto' | 'anky' | 'ornitho' | 'mosa' | 'croc' | 'titan'
/** 體型無關的數值；速度以公尺/秒計（成體尺寸 S=1），實際會乘上 √S 與倍率 */
export const K: Record<Kind, { asset: string; quad: boolean; r: number; front: number; back: number; walk: number; run: number; turn: number; acc: number; step: string }> = {
  rex: { asset: 'rex_adult', quad: false, r: 0.95, front: 3.6, back: 3.4, walk: 2.5, run: 7.4, turn: 1.55, acc: 2.3, step: 'step_big' },
  juv: { asset: 'rex_juv', quad: false, r: 0.7, front: 3.4, back: 3.2, walk: 3.0, run: 13.2, turn: 2.9, acc: 5.5, step: 'step_mid' },
  baby: { asset: 'rex_baby', quad: false, r: 0.7, front: 3.0, back: 2.8, walk: 3.2, run: 8.6, turn: 3.9, acc: 14, step: 'step_small' },
  raptor: { asset: 'raptor', quad: false, r: 0.6, front: 3.2, back: 3.0, walk: 3.0, run: 7.6, turn: 3.6, acc: 6, step: 'step_small' },
  trike: { asset: 'trike', quad: true, r: 1.15, front: 3.9, back: 2.2, walk: 1.3, run: 10.5, turn: 0.95, acc: 5, step: 'step_big2' },
  edmonto: { asset: 'edmonto', quad: true, r: 0.8, front: 3.9, back: 3.0, walk: 1.5, run: 9.0, turn: 1.7, acc: 4, step: 'step_mid' },
  ornitho: { asset: 'ornitho', quad: false, r: 0.55, front: 2.9, back: 2.8, walk: 2.6, run: 13.4, turn: 3.0, acc: 8, step: 'step_small' },
  mosa: { asset: 'mosa', quad: true, r: 1.0, front: 5.2, back: 5.2, walk: 3, run: 11, turn: 1.4, acc: 6, step: 'step_big2' },
  croc: { asset: 'croc', quad: true, r: 0.8, front: 4.6, back: 5.0, walk: 3, run: 9, turn: 1.9, acc: 6, step: 'step_mid' },
  titan: { asset: 'titan', quad: true, r: 1.35, front: 2.6, back: 2.6, walk: 1.0, run: 2.6, turn: 0.42, acc: 1.2, step: 'step_big2' },
  anky: { asset: 'anky', quad: true, r: 1.2, front: 3.0, back: 2.4, walk: 1.0, run: 4.0, turn: 1.0, acc: 3, step: 'step_big2' },
}
const SOFT = ['lower', 'crouch', 'eat', 'fall', 'tailSwing', 'tailLift', 'sweep'] as const, SOFTK = [6, 8, 5, 3.2, 13, 6, 17]
export class Actor {
  d: DinoMesh; rig: Rig; S: number; k; x = 0; z = 0; yaw = 0; sp = 0; private yv = 0; wantYaw = 0; wantSp = 0; hp = 1; max = 1; state = 'idle'; t = 0; data: Record<string, any> = {}; dead = false; hidden = false; solid = true; ghost = false
  brain: ((a: Actor, dt: number) => void) | null = null; onBite?: (zone: 'front' | 'side' | 'rear', from: Actor) => 'hit' | 'crit' | 'block' | 'armor' | 'lock' | null; danger: Danger | null = null
  strikeT = -1; roarT = -1; roarDur = 2.4; kx = 0; kz = 0; hurtT = 0; target: Partial<Rig['pose']> = {}; leap: { t: number; dur: number; x0: number; z0: number; x1: number; z1: number; h: number; spin: number } | null = null; stun = 0; swim: Swim | null = null; private sw = 0; name = ''
  constructor(public g: Game, public kind: Kind, S: number, x: number, z: number, yaw = 0, skin: Skin = {}, asset?: DinoAsset) { this.k = K[kind]; this.S = S; this.d = DinoMesh.take(asset ?? g.assets[this.k.asset], skin); if (kind === 'mosa' || kind === 'croc') { this.swim = new Swim(this.d, S); this.rig = { x, z, yaw, S, y: 0, lookYaw: 0, lookPitch: 0, roll: { v: 0 }, pose: { air: 0 }, update() {}, place() {}, setScale() {}, mouth: (o: THREE.Vector3) => this.swim!.mouth(o) } as unknown as Rig; this.solid = false } else this.rig = new Rig(this.d, this.k.quad ? QUAD : BIPED, S, (px, pz) => this.floor(px, pz)); g.scene.add(this.d); this.place(x, z, yaw); this.rig.onStep = (px, py, pz, _s, f) => g.onStep(this, px, py, pz, f) }
  /** 會游泳：水深到腰就浮著划水，不會被深水擋住 */ swims = false
  /** 腳踩得到的高度；游泳時踩在水面下一個半沉的深度 */
  floor(x: number, z: number) { const h = ground(x, z); return this.swims ? Math.max(h, -this.S * (this.d.asset.meta.hip as number) * 0.80) : h }
  /** 正在游 */ get afloat() { return this.swims && !this.leap && ground(this.x, this.z) < -this.S * (this.d.asset.meta.hip as number) * 0.62 }
  place(x: number, z: number, yaw: number) { this.x = x; this.z = z; this.yaw = this.wantYaw = yaw; this.sp = this.wantSp = this.yv = 0; this.kx = this.kz = 0; this.leap = null; this.rig.place(x, z, yaw); this.rig.update(1 / 60) }
  setScale(S: number) { this.S = S; this.rig.setScale(S) }
  get r() { return this.k.r * this.S } get front() { return this.k.front * this.S }
  get vk() { return Math.sqrt(this.S) } get walk() { return this.k.walk * this.vk } get run() { return this.k.run * this.vk }
  dist(o: { x: number; z: number }) { return Math.hypot(o.x - this.x, o.z - this.z) }
  to(o: { x: number; z: number }) { return Math.atan2(o.x - this.x, o.z - this.z) }
  /** 身體膠囊到點的最近距離（負值＝碰到） */
  gap(x: number, z: number) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), f = clamp((x - this.x) * s + (z - this.z) * c, -this.k.back * this.S * 0.8, this.front * 0.85); return Math.hypot(x - this.x - s * f, z - this.z - c * f) - this.r }
  /** 從哪個方向靠近我 */
  zone(o: { x: number; z: number }): 'front' | 'side' | 'rear' { const a = Math.abs(wrap(this.to(o) - this.yaw)); return a < 0.72 ? 'front' : a > 2.35 ? 'rear' : 'side' }
  go(x: number, z: number, sp: number) { this.wantYaw = this.avoid(Math.atan2(x - this.x, z - this.z)); this.wantSp = sp } stop() { this.wantSp = 0 } face(o: { x: number; z: number }) { this.wantYaw = this.to(o) }
  private avoid(y: number) { let best = y, bs = 0; const L = 4 + this.sp * 0.9; this.g.plants.near(this.x, this.z, L, (t) => { if (!t.big && this.S * (this.kind === 'raptor' ? 0.3 : 1) > 0.8) return; const dx = t.x - this.x, dz = t.z - this.z, d = Math.hypot(dx, dz), a = wrap(Math.atan2(dx, dz) - y), w = Math.asin(clamp((t.r + this.r * 1.3) / Math.max(d, 0.01))); if (Math.abs(a) < w && d < L) { const s = (w - Math.abs(a)) * (a > 0 ? -1 : 1); if (Math.abs(s) > Math.abs(bs)) { bs = s; best = y + s } } }); return best }
  knock(from: { x: number; z: number }, v: number) { const a = Math.atan2(this.x - from.x, this.z - from.z); this.kx += Math.sin(a) * v; this.kz += Math.cos(a) * v }
  /** 吼到一半收掉 */ hush() { this.roarT = this.roarDur }
  roar(dur = 2.4, snd = 'roar', vol = 1) { this.roarT = 0; this.roarDur = dur; this.g.audio.play(snd, { x: this.x, z: this.z, vol, ref: 30 }) }
  strike(side = 0) { this.strikeT = 0; this.sw = side }
  jumpTo(x: number, z: number, dur: number, h: number, spin = 0) { this.leap = { t: 0, dur, x0: this.x, z0: this.z, x1: x, z1: z, h, spin } }
  threat(d: Danger | null) { this.danger?.end(); this.danger = d }
  update(dt: number, lite = false) {
    this.t += dt; if (this.stun > 0) this.stun -= dt; else this.brain?.(this, dt)
    if (this.danger) this.danger.update(dt)
    if (this.swim) { this.swimming(dt); return }
    const k = this.k, p = this.rig.pose, T = this.target
    if (this.leap) { const l = this.leap; l.t += dt; const u = clamp(l.t / l.dur); this.x = l.x0 + (l.x1 - l.x0) * u; this.z = l.z0 + (l.z1 - l.z0) * u; p.air = Math.sin(Math.PI * u) * l.h + Math.max(0, (ground(l.x0, l.z0) * (1 - u) + ground(l.x1, l.z1) * u) - ground(this.x, this.z)) * Math.sin(Math.PI * u); p.pitch = (u - 0.45) * 0.75 * Math.sin(Math.PI * u) - 0.1 * (1 - u); this.yaw = this.wantYaw; if (l.spin) { p.spin = l.spin * smooth(0, 1, u); p.pitch *= 0.3 } if (u >= 1) { this.leap = null; p.air = 0; p.spin = 0; this.g.onLand(this) } }
    else {
      const depth = this.swims ? ground(this.x, this.z) : 0, wet = depth < -this.S * this.d.asset.meta.hip * 0.62; if (wet) this.x += flow(this.x, this.z, depth) * dt * (this === this.g.player && !save.precise ? this.wantSp > 0 ? .22 : 0 : 1)
      const direct = this === this.g.player && !this.g.lock && !this.g.cine
      const slow = this.stun > 0 ? 0 : wet ? direct && !save.precise ? .95 : .62 : 1, dy = wrap(this.wantYaw - this.yaw)
      const tr = direct ? 13 : k.turn / Math.pow(this.S, 0.35) * (1 - 0.35 * smooth(0.3, 1, this.sp / (this.run + 0.01)))
      this.yv = damp(this.yv, clamp(dy * (direct ? 20 : 7), -tr, tr) * (slow ? 1 : 0), direct ? 42 : 26 / Math.pow(this.S + 0.1, 0.3), dt)
      this.yaw += clamp(this.yv * dt, -tr * dt, tr * dt)
      const w = this.wantSp * slow * (Math.abs(dy) > 1.9 ? k.quad || this.S > 0.7 ? 0.25 : 0.42 : Math.abs(dy) > 1.1 ? 0.6 : 1), a = k.acc * this.vk
      if (direct && (!w || Math.abs(dy) > 1.35)) this.sp = 0
      else this.sp += clamp(w - this.sp, -a * (direct ? 5 : 1.7) * dt, a * dt * (direct ? 9 : 1))
      this.x += Math.sin(this.yaw) * this.sp * dt + this.kx * dt; this.z += Math.cos(this.yaw) * this.sp * dt + this.kz * dt; const q = Math.exp(-dt * 5); this.kx *= q; this.kz *= q
      p.pitch = damp(p.pitch, T.pitch ?? 0, 8, dt)
    }
    if (!this.ghost) this.collide(dt)
    const L = HALF - 26; this.x = clamp(this.x, -L, L); this.z = clamp(this.z, -L, Math.abs(this.x) < 124 ? 291 : L)
    // ---- 姿勢
    for (let i = 0; i < SOFT.length; i++) { const n = SOFT[i]; p[n] = damp(p[n], T[n] ?? 0, SOFTK[i], dt) }
    let st = T.strike ?? 0, jaw = T.jaw ?? 0, ro = 0, sh = T.shake ?? 0
    if (this.strikeT >= 0) { this.strikeT += dt; const u = this.strikeT / (0.5 * Math.pow(this.S, 0.28) + 0.12); st = u < 0.3 ? -0.55 * smooth(0, 0.28, u) : u < 0.62 ? -0.55 + 1.55 * smooth(0.3, 0.46, u) : 1 - smooth(0.62, 1, u); jaw = u < 0.46 ? 1.5 * smooth(0.1, 0.4, u) : 1.5 * (1 - smooth(0.47, 0.54, u)); sh = u > 0.5 && u < 0.85 ? 0.8 : 0; if (u >= 1) this.strikeT = -1; p.strike = st; p.jaw = jaw; if (this.sw) p.sweep = this.sw * (u < 0.3 ? -0.62 * smooth(0, 0.26, u) : u < 0.62 ? -0.62 + 1.1 * smooth(0.3, 0.5, u) : 0.48 * (1 - smooth(0.62, 1, u))) } else { p.strike = damp(p.strike, st, 9, dt) }
    if (this.roarT >= 0) { this.roarT += dt; const u = this.roarT / this.roarDur; ro = smooth(0, 0.14, u) * (1 - smooth(0.8, 1, u)); jaw = Math.max(jaw, 1.65 * ro); sh = Math.max(sh, ro * 0.35); p.tailLift = Math.max(p.tailLift, ro); if (u >= 1) this.roarT = -1 }
    if (this.strikeT < 0) p.jaw = damp(p.jaw, jaw, 14, dt); p.roar = damp(p.roar, ro, 12, dt); p.shake = damp(p.shake, sh + (this.stun > 0 ? 0.25 : 0), 12, dt)
    if (this.hurtT > 0) this.hurtT -= dt; (this.d.mat.userData.uHit as { value: number }).value = Math.max(0, this.hurtT) * 1.6
    this.rig.x = this.x; this.rig.z = this.z; this.rig.yaw = this.yaw; this.rig.update(dt, lite)
  }
  /** 滄龍：在水裡游，brain 直接改 sp／wantYaw／data.y（深度）；跳出水面時用 data.pitch */
  private swimming(dt: number) {
    const s = this.swim!, T = this.data; if (this.leap) { const l = this.leap; l.t += dt; const u = clamp(l.t / l.dur); this.x = l.x0 + (l.x1 - l.x0) * u; this.z = l.z0 + (l.z1 - l.z0) * u; s.y = (T.y0 ?? -3) * (1 - u) + (T.y1 ?? 0) * u + Math.sin(Math.PI * u) * l.h; s.pitch = -Math.cos(Math.PI * u) * 0.55 * (l.h > 0 ? 1 : 0); this.yaw = this.wantYaw; if (u >= 1) { this.leap = null; T.y = T.y1 ?? 0; this.g.onLand(this) } }
    else { const dy = wrap(this.wantYaw - this.yaw), m = this.k.turn * dt; this.yaw += clamp(dy * Math.min(1, dt * 4), -m, m); this.sp += clamp(this.wantSp - this.sp, -9 * dt, 6 * dt); this.x += Math.sin(this.yaw) * this.sp * dt + this.kx * dt; this.z += Math.cos(this.yaw) * this.sp * dt + this.kz * dt; const q = Math.exp(-dt * 4); this.kx *= q; this.kz *= q; s.y = damp(s.y, T.y ?? -3, 3, dt); s.pitch = damp(s.pitch, T.pitch ?? 0, 4, dt) }
    s.roll = damp(s.roll, T.roll ?? 0, 4, dt); s.jaw = damp(s.jaw, this.target.jaw ?? 0, 12, dt); s.x = this.x; s.z = this.z; s.yaw = this.yaw; s.speed = Math.max(this.sp, T.thrash ?? 0); s.update(dt); this.rig.y = s.y; if (this.hurtT > 0) this.hurtT -= dt; (this.d.mat.userData.uHit as { value: number }).value = Math.max(0, this.hurtT) * 1.6
  }
  // 樹只會倒下。上次確定沒有接觸，原地不動時可略過樹格查詢，仍要檢查移動中的其他恐龍。
  private clearX = NaN; private clearZ = 0; private clearYaw = 0; private clearSize = 0
  private collide(dt: number) {
    if (this.x !== this.clearX || this.z !== this.clearZ || this.yaw !== this.clearYaw || this.S !== this.clearSize) {
      this.clearX = this.x; this.clearZ = this.z; this.clearYaw = this.yaw; this.clearSize = this.S
    const r = this.r * 0.8, S = this.S, s = Math.sin(this.yaw), c = Math.cos(this.yaw); this.g.plants.near(this.x, this.z, r + 2 + this.front, (t) => {
      const f = clamp((t.x - this.x) * s + (t.z - this.z) * c, -this.k.back * S * 0.35, this.front * 0.5), px = this.x + s * f, pz = this.z + c * f, dx = px - t.x, dz = pz - t.z, d = Math.hypot(dx, dz), m = r + t.r; if (d >= m || this.S < 0.2 && d >= t.r + this.r * 0.4) return
      this.clearX = NaN
      if (!t.big && S > 0.75 && this.sp > 1.6) { this.g.onBreak(this, t); this.sp *= 0.82; return }
      if (!t.big && S > 0.35 && S < 0.75 && t.s < 4.6 && this.sp > 6) { this.g.onBreak(this, t); this.sp *= 0.6; return }
      const o = (m - d) / Math.max(d, 1e-3); this.x += dx * o * Math.min(1, dt * 14); this.z += dz * o * Math.min(1, dt * 14); if (t.big && S > 0.75 && this.sp > 4 && f > 0) { this.sp *= 0.5; this.g.onBump(this, t) } })
    }
    // 深水擋住，沿等高線滑開
    const lim = -0.32 - this.S * 1.1, h = this.swims ? 0 : ground(this.x, this.z); if (h < lim) { const e = 1.2, gx = ground(this.x + e, this.z) - ground(this.x - e, this.z), gz = ground(this.x, this.z + e) - ground(this.x, this.z - e), l = Math.hypot(gx, gz) || 1; const k = Math.min(3, (lim - h) * 6 + 1) * (2 + this.sp) * dt; this.x += (gx / l) * k; this.z += (gz / l) * k }
    if (this.solid && this.kind !== 'titan' /* 巨龍不會被推開 */) for (const o of this.g.actors) { if (o === this || !o.solid || o.dead || o.S > this.S * 2.2 && this.S < 0.2) continue; const dx = this.x - o.x, dz = this.z - o.z, reach = this.front + o.front + 2; if (dx * dx + dz * dz > reach * reach) continue; const gp = o.gap(this.x, this.z) - this.r * 0.75; if (gp < 0 && o.S >= this.S * 0.4) { const a = Math.atan2(this.x - o.x, this.z - o.z), k = Math.min(-gp, 3 * dt * (1 + this.sp)); this.x += Math.sin(a) * k; this.z += Math.cos(a) * k } }
  }
  dispose() { this.threat(null); this.d.retire() }
}
