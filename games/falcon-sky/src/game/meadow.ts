import * as THREE from 'three'
import { clamp, damp, lerp, rng, smooth, wrapPi } from '../core/math'
import { forestAt, heightAt, surfaceAt } from '../world/terrain'
import type { Falcon } from './flight'

const V3 = THREE.Vector3
/** 草地上的一隻：x、z 是位置，y 是地面高度，a 是面向，v 是速度，h 是跳起來的高度 */
export interface Beast { x: number; y: number; z: number; a: number; v: number; h: number; ph: number; ox: number; oz: number; size: number; tone: number }
export interface Wing { p: THREE.Vector3; v: THREE.Vector3; o: THREE.Vector3; ph: number; bank: number }
/** 能站羊和兔子的草地：不在樹林、不太陡、不在海邊 */
export function grassy(x: number, z: number) { const y = heightAt(x, z); if (y < 6 || y > 330 || forestAt(x, z) > .1) return false; return Math.abs(heightAt(x + 7, z) - heightAt(x - 7, z)) < 6.5 && Math.abs(heightAt(x, z + 7) - heightAt(x, z - 7)) < 6.5 }

/** 前方草原上的動靜：羊群吃草、野兔奔跑、田裡的野鴿成群飛起。只跟著玩家出現，不影響任務 */
export class Meadow {
  sheep: Beast[] = []; hares: Beast[] = []; doves: Wing[] = []; /** 野鴿群的中心與狀態 */ c = new V3(); cv = new V3(1, 0, 0); on = false; burst = 0
  private S = { x: 0, z: 0, on: false, run: 0, a: 0 }; private H = { x: 0, z: 0, on: false, a: 0, run: 0, w: 0 }; private r = rng(2027); private t = 0; private look = 0; private give = 0; private side = 1; private fa = 0
  constructor() {
    const r = this.r, B = (s: number, k: number): Beast => { const a = r() * 6.283, d = Math.sqrt(r()) * s; return { x: 0, y: -99, z: 0, a: r() * 6.283, v: 0, h: 0, ph: r() * 6.283, ox: Math.cos(a) * d * 1.5, oz: Math.sin(a) * d, size: .88 + r() * .26, tone: k > .5 && r() < .12 ? .34 : .86 + r() * .14 } }
    for (let i = 0; i < 36; i++) this.sheep.push(B(26, 1)); for (let i = 0; i < 9; i++) this.hares.push(B(17, 0))
    for (let i = 0; i < 22; i++) { const a = i * 2.4, d = Math.sqrt(i / 22) * 13; this.doves.push({ p: new V3(), v: new V3(1, 0, 0), o: new V3(Math.cos(a) * d * 1.3, (r() - .5) * 7, Math.sin(a) * d), ph: r(), bank: 0 }) }
  }
  get herdOn() { return this.S.on } get hareOn() { return this.H.on } get beat() { return this.t }
  reset() { this.S.on = this.H.on = this.on = false; this.look = this.give = this.burst = 0 }
  /** 前方 lo..hi 公尺、左右不超過 w 弧度的一塊草地 */
  private site(f: Falcon, lo: number, hi: number, w: number, need: number) {
    const h = Math.atan2(f.vel.x, f.vel.z), r = this.r
    for (let k = 0; k < 16; k++) { const a = h + (r() - .5) * 2 * w, d = lerp(lo, hi, r()), x = f.pos.x + Math.sin(a) * d, z = f.pos.z + Math.cos(a) * d; let n = 0; for (let q = 0; q < 5; q++) if (grassy(x + [0, 16, -16, 0, 0][q], z + [0, 0, 0, 16, -16][q])) n++; if (n >= need) return [x, z] }
    return null
  }
  private away(f: Falcon, x: number, z: number, far: number) { const dx = x - f.pos.x, dz = z - f.pos.z, d = Math.hypot(dx, dz), V = Math.hypot(f.vel.x, f.vel.z) || 1; return d > far || d > 90 && (dx * f.vel.x + dz * f.vel.z) / (d * V) < -.25 }
  /** quiet：場上另有主角（鴿群、椋鳥、追逐）時，野鴿先不出來 */
  step(dt: number, f: Falcon, quiet: boolean, emit: (e: string, d?: any) => void) {
    this.t += dt; const S = this.S, H = this.H, r = this.r, low = f.pos.y - surfaceAt(f.pos.x, f.pos.z)
    if ((this.look -= dt) < 0) {
      this.look = .5
      if (S.on && this.away(f, S.x, S.z, 760)) S.on = false; if (H.on && this.away(f, H.x, H.z, 620)) H.on = false
      if (!S.on) { const q = this.site(f, 190, 520, .5, 3); if (q) { S.on = true; S.x = q[0]; S.z = q[1]; S.run = 0; S.a = r() * 6.283; for (const b of this.sheep) { b.x = S.x + b.ox; b.z = S.z + b.oz; b.y = grassy(b.x, b.z) ? surfaceAt(b.x, b.z) : -99; b.v = b.h = 0 } } }
      if (!H.on) { const q = this.site(f, 120, 330, .42, 3); if (q) { H.on = true; H.x = q[0]; H.z = q[1]; H.run = 0; H.a = Math.atan2(f.vel.x, f.vel.z) + (r() - .5); for (const b of this.hares) { b.x = H.x + b.ox; b.z = H.z + b.oz; b.y = surfaceAt(b.x, b.z); b.v = b.h = 0; b.a = H.a } } }
      const land = heightAt(f.pos.x + f.vel.x * 6, f.pos.z + f.vel.z * 6) > 8; if (this.on && (quiet || this.away(f, this.c.x, this.c.z, 620))) this.on = false
      if (!this.on && !quiet && land) this.launch(f)
    }
    // 羊：平常低頭慢慢走，獵隼低空掠過才整群跑開
    if (S.on) {
      const dx = S.x - f.pos.x, dz = S.z - f.pos.z, d = Math.hypot(dx, dz, low); if (d < 95 && S.run <= 0) { S.run = 3.2; S.a = Math.atan2(dx, dz) + (r() - .5) * .5; emit('herd', { x: S.x, z: S.z }) } S.run = Math.max(0, S.run - dt)
      const go = smooth(0, .8, S.run); for (const b of this.sheep) { if (b.y < -90) continue; const want = go > .05 ? S.a + Math.sin(b.ph * 3) * .35 : b.a + Math.sin(this.t * .13 + b.ph * 5) * .3 * dt, v = go > .05 ? 6.4 * go * (.8 + .2 * Math.sin(b.ph)) : Math.sin(this.t * .21 + b.ph * 4) > .55 ? .32 : 0; b.v = damp(b.v, v, 3, dt); b.a += clamp(wrapPi(want - b.a), -3.4 * dt, 3.4 * dt); this.walk(b, dt); b.h = b.v > 1.5 ? Math.abs(Math.sin(this.t * 11 + b.ph)) * .16 : 0 }
      S.x += Math.sin(S.a) * 6 * go * dt; S.z += Math.cos(S.a) * 6 * go * dt
    }
    // 野兔：獵隼一靠近就順著你的方向狂奔、左右急轉，貼地飛就能一路追
    if (H.on) {
      const dx = H.x - f.pos.x, dz = H.z - f.pos.z, d = Math.hypot(dx, dz), V = Math.hypot(f.vel.x, f.vel.z); if (d < 230) H.run = 2.5; H.run = Math.max(0, H.run - dt); const go = smooth(0, 1, H.run)
      H.w -= dt; if (H.w < 0) { H.w = 1 + r() * 1.3; this.side = -this.side; H.a = Math.atan2(f.vel.x, f.vel.z) + this.side * (.25 + r() * .5); for (let k = 1; k < 7 && !grassy(H.x + Math.sin(H.a) * 45, H.z + Math.cos(H.a) * 45); k++) H.a += (k & 1 ? 1 : -1) * k * .5 }
      const sp = clamp(V * .92 - (d - 70) * .05, 11, 21); for (const b of this.hares) { b.v = damp(b.v, sp * go * (.93 + .07 * Math.sin(b.ph * 7)), 2.4, dt); b.a += clamp(wrapPi(H.a + Math.sin(this.t * 1.7 + b.ph) * .16 - b.a), -5 * dt, 5 * dt); this.walk(b, dt); const s = Math.sin(this.t * 13 + b.ph); b.h = b.v > 2 ? Math.max(0, s) * .34 : 0 }
      let x = 0, z = 0; for (const b of this.hares) { x += b.x; z += b.z } H.x = x / this.hares.length; H.z = z / this.hares.length
    }
    // 野鴿：從草地成群飛起，在你前下方兜圈；衝進去就炸開，過一會兒又在前面聚起來
    if (this.on) {
      const c = this.c, d = c.distanceTo(f.pos), a0 = Math.atan2(f.vel.x, f.vel.z); this.burst = Math.max(0, this.burst - dt); this.give = d > 34 && ((c.x - f.pos.x) * f.vel.x + (c.z - f.pos.z) * f.vel.z) / (Math.hypot(c.x - f.pos.x, c.z - f.pos.z) * Math.hypot(f.vel.x, f.vel.z) + 1) < .5 ? this.give + dt : 0; if (this.give > 1.8 && this.burst <= 0) { this.on = false; this.look = Math.min(this.look, .1) }   // 你轉走了，換前方另一群飛起來
      this.fa += dt * .42; const w = Math.sin(this.fa) * 1.1, D = 72, tx = f.pos.x + Math.sin(a0 + w * .42) * D, tz = f.pos.z + Math.cos(a0 + w * .42) * D, g = Math.max(surfaceAt(c.x + this.cv.x * 3, c.z + this.cv.z * 3), 0), ty = clamp(f.pos.y - 17, g + 14, g + 190)
      const sp = 12 + clamp(Math.hypot(tx - c.x, tz - c.z) * .13, 0, 11), l = Math.hypot(tx - c.x, ty - c.y, tz - c.z) || 1; tv.set((tx - c.x) / l, clamp((ty - c.y) / l, -.45, .34), (tz - c.z) / l).multiplyScalar(sp); this.cv.lerp(tv, 1 - Math.exp(-1.3 * dt)); c.addScaledVector(this.cv, dt); if (c.y < g + 5) c.y = damp(c.y, g + 9, 3, dt)
      if (d < 26 && this.burst <= 0) { this.burst = 4.5; emit('doves', { p: c.clone(), v: f.speed, dive: f.speed > 26 || f.tuck > .4, near: true }) }
      const yaw = Math.atan2(this.cv.x, this.cv.z), cs = Math.cos(yaw), sn = Math.sin(yaw), open = 1 + 2.6 * smooth(0, 1.2, this.burst) * smooth(4.5, 3.6, this.burst) + 1.3 * smooth(0, 2.5, this.burst)
      for (const q of this.doves) {
        const ox = q.o.x * open, oz = q.o.z * open; tv.set(c.x + ox * cs + oz * sn, c.y + q.o.y * open + Math.sin(this.t * 1.1 + q.ph * 9) * 1.1, c.z - ox * sn + oz * cs).sub(q.p); const e = tv.length(); tv.multiplyScalar(1.5); if (this.burst > 3.2) { u.copy(q.p).sub(f.pos); const n = u.length() || 1; tv.addScaledVector(u, 26 / n * smooth(34, 8, n)) } tv.addScaledVector(this.cv, 1)
        const m = tv.length(), M = 25; if (m > M) tv.multiplyScalar(M / m); const h0 = Math.atan2(q.v.x, q.v.z); q.v.lerp(tv, 1 - Math.exp(-(e > 40 ? 1.2 : 2.6) * dt)); if (q.v.lengthSq() < 36) q.v.setLength(6); q.p.addScaledVector(q.v, dt); q.bank = damp(q.bank, clamp(wrapPi(Math.atan2(q.v.x, q.v.z) - h0) / Math.max(dt, 1e-3) * -.6, -1, 1), 5, dt); q.ph += dt * (this.burst > 0 ? 2.1 : 1.45); const y = surfaceAt(q.p.x, q.p.z) + .5; if (q.p.y < y) q.p.y = y
      }
    }
  }
  /** 從前方的草地或樹梢起飛；太高時改從下方不遠處出現，免得要等很久 */
  private launch(f: Falcon) {
    const h = Math.atan2(f.vel.x, f.vel.z); let x = 0, z = 0, g = 0; for (let k = 0; k < 8 && g < 6; k++) { const a = h + (this.r() - .5) * .8, d = 150 + this.r() * 120; x = f.pos.x + Math.sin(a) * d; z = f.pos.z + Math.cos(a) * d; g = heightAt(x, z) } if (g < 6) return; this.on = true; this.burst = 0; this.fa = this.r() * 6.28; this.c.set(x, Math.max(g + 1, f.pos.y - 46), z); const a = Math.atan2(f.vel.x, f.vel.z); this.cv.set(Math.sin(a) * 9, 5, Math.cos(a) * 9)
    for (const b of this.doves) { b.p.set(x + b.o.x * .8, this.c.y + b.o.y * .3, z + b.o.z * .8); const y = surfaceAt(b.p.x, b.p.z) + .4; if (b.p.y < y) b.p.y = y; b.v.copy(this.cv) }
  }
  private walk(b: Beast, dt: number) { if (b.v < .02) return; const x = b.x + Math.sin(b.a) * b.v * dt, z = b.z + Math.cos(b.a) * b.v * dt, y = surfaceAt(x, z); if (y < 2 || y - b.y > 1.6 * b.v * dt + .4) { b.a += 2.5 * dt; return } b.x = x; b.z = z; b.y = y }
}
const tv = new V3(), u = new V3()
