import * as THREE from 'three'
import type { Game } from './game'
import { Hare } from './hare'
import { Creature, clamp, damp, dist, rand, wrap, type P2 } from './creature'
import { BARE, height, normalAt, riverDist } from '../render/field'
import { PuddleMesh, RavenMesh } from '../render/wildfx'
import { loadSpecies } from '../animal/species'
import { hyp } from '../core/num'

const near = (l: Creature[], p: { x: number; z: number; r: number }) => { for (let i = 0; i < l.length; i++) if (!l[i].gone && dist(l[i].pos, p) < p.r * .8) return true; return false }
const BIRDS = 8, ICE = 10, UP = new THREE.Vector3(0, 1, 0)
type Bird = { p: THREE.Vector3; v: THREE.Vector3; yaw: number; bank: number; open: number; ph: number; o: P2; s: number; up: boolean; wait: number; hop: number; peck: number; a: number }
type Puddle = { x: number; z: number; r: number; k: number; t: number; tick: number }
/** 路上放什麼：每一項是「離起點幾公尺」 */
export type Road = { ice?: number[]; birds?: number[]; hares?: number[]; /** 烏鴉最後飛去哪裡的上空盤旋 */ over?: P2 | null }

/** 路上的小事：一群會驚飛的烏鴉（飛到前面等你，最後在家人上空盤旋）、踩得碎的薄冰、會竄逃的雪兔 */
export class Wild {
  private rm: RavenMesh; private pm: PuddleMesh; private birds: Bird[] = []; private perch: P2[] = []; private at = 0; private over: P2 | null = null; private gone = 0; puddles: Puddle[] = []; hares: Hare[] = []; private held: Hare | null = null; private heldT = 0; private leg = 0; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(0, 0, 0, 'YXZ'); private N = new THREE.Vector3(); private S = new THREE.Vector3(); private V = new THREE.Vector3(); /** 這一段路上發生過幾件事 */ count = 0
  constructor(private g: Game) { const s = g.stage.scene; this.rm = new RavenMesh(s, BIRDS); this.pm = new PuddleMesh(s, ICE); }
  /** 先各畫一個看不見的，著色器在載入時就備好 */
  prime() { this.M.makeScale(0, 0, 0); if (!this.birds.length) { this.rm.mesh.setMatrixAt(0, this.M); this.rm.flush(1) } if (!this.puddles.length) { this.pm.mesh.setMatrixAt(0, this.M); this.pm.flush(1) } }
  sleep() { if (!this.birds.length) this.rm.flush(0); if (!this.puddles.length) this.pm.flush(0) }
  clear() { this.leg++; this.birds = []; this.puddles = []; this.hares = []; this.held = null; this.over = null; this.count = 0; BARE.length = 0; this.perch = []; this.at = 0; this.rm.flush(0); this.pm.flush(0) }
  /** 沿著 a→b 鋪一段路；烏鴉已經在天上的話，就飛去新的落腳處 */
  road(a: P2, b: P2, R: Road) {
    const id = ++this.leg, g = this.g, L = dist(a, b) || 1, dx = (b.x - a.x) / L, dz = (b.z - a.z) / L; const pt = (s: number, o: number) => ({ x: a.x + dx * s + dz * o, z: a.z + dz * s - dx * o })
    const find = (s: number, o: number, r: number, flat = 9) => { for (let i = 0; i < 40; i++) { const q = pt(s + (i ? rand(-3, 3) : 0), o + (i ? rand(-1, 1) * Math.min(6, .8 + i * .2) : 0)); if (this.free(q, r, flat)) return q } return null }
    this.puddles = this.puddles.filter((p) => dist(p, g.player.pos) < 14).slice(-1); for (const s of R.ice || []) for (const [o, r, e] of [[rand(-.5, .5), rand(1.7, 2.1), 0], [rand(3.6, 4.1), rand(1.2, 1.7), rand(-1.5, 2)], [rand(-4.1, -3.6), rand(1.1, 1.6), rand(-1.5, 2)]]) { if (this.puddles.length >= ICE) break; const q = find(s + e, o, r, .24); if (q && !this.puddles.some((p) => dist(p, q) < p.r + r + .3)) this.puddles.push({ ...q, r, k: 0, t: 0, tick: 0 }) }
    BARE.length = 0; for (const p of this.puddles) BARE.push({ x: p.x, z: p.z, r: p.r * .92 }); this.ground()
    this.over = R.over || null; this.gone = 0; const P = (R.birds || []).map((s) => find(s, rand(-1.4, 1.4), 1.6)).filter((q): q is P2 => !!q); if (P.length || this.birds.length) { this.perch = P; this.at = 0; if (!this.birds.length) for (let i = 0; i < BIRDS; i++) { const t = i / BIRDS * 6.28 + rand(.5), d = rand(.5, 2.3), o = { x: Math.sin(t) * d, z: Math.cos(t) * d }, x = P[0].x + o.x, z = P[0].z + o.z; this.birds.push({ p: new THREE.Vector3(x, height(x, z), z), v: new THREE.Vector3(), yaw: rand(6.28), bank: 0, open: 0, ph: rand(6), o, s: rand(1.15, 1.4), up: false, wait: 0, hop: rand(.3, 2.5), peck: 0, a: t }) } else if (P.length) for (const b of this.birds) if (!b.up) { b.up = true; b.wait = rand(.3) } }
    // 模型若已快取，Promise 仍在選空地的同一格執行。讓主迴圈先畫完，再逐隻加入。
    if (R.hares?.length) void loadSpecies('hare').then(() => {
      if (this.leg !== id) return
      for (const h of this.hares) if (h !== this.held && dist(h.pos, g.player.pos) > 26) {
        h.remove(); g.extra = g.extra.filter((q) => q !== h)
      }
      this.hares = this.hares.filter((h) => !h.gone)
      R.hares!.forEach((s, i) => g.after(.12 * (i + 1), () => {
        if (this.leg !== id || this.hares.length > 3) return
        g.timed('hare', () => {
          const q = find(s, rand(1.6, 3.4) * (Math.random() < .5 ? 1 : -1), .8)
          if (!q) return
          const h = new Hare(g.env, q.x, q.z)
          h.slack = .45; h.onFlush = () => { this.count++; g.note('hare') }
          this.hares.push(h); g.extra.push(h)
        })
      }))
    }).catch(() => 0)
  }
  private free(q: P2, r: number, flat: number) { const F = this.g.stage.forest, h = height(q.x, q.z); if (riverDist(q.x, q.z) < r + 4 || hyp(q.x, q.z) > 372) return false; if (F.treeAt(q.x, q.z, r)) return false; const K = F.rocks; for (let i = 0; i < K.length; i++) { const t = K[i], a = t.x - q.x, b = t.z - q.z, m = r + t.r + .3; if (a * a + b * b < m * m) return false } for (let i = 0; i < 6; i++) { const a = i * 1.047; if (Math.abs(height(q.x + Math.sin(a) * r, q.z + Math.cos(a) * r) - h) > r * flat) return false } return true }
  /** 水窪貼著地面的坡度放平 */
  private ground() { const m = this.pm.mesh; this.puddles.forEach((p, i) => { normalAt(p.x, p.z, this.N); let y = -1e9; for (let k = 0; k < 9; k++) { const a = k * .785, d = k < 8 ? p.r * .8 : 0, ox = Math.sin(a) * d, oz = Math.cos(a) * d; y = Math.max(y, height(p.x + ox, p.z + oz) + (this.N.x * ox + this.N.z * oz) / this.N.y) } this.Q.setFromUnitVectors(UP, this.N); this.M.compose(this.S.set(p.x, y + .012, p.z), this.Q, this.V.setScalar(p.r)); m.setMatrixAt(i, this.M) }); this.paint() }
  private paint() { this.puddles.forEach((p, i) => this.pm.st.setXY(i, p.k, p.t)); this.pm.flush(this.puddles.length) }

  update(dt: number) { if (this.birds.length) this.fly(dt); if (this.puddles.length) this.tread(dt); if (this.hares.length || this.held) this.run(dt) }
  /** 踩薄冰：先裂、再碎。狼群只會踩出裂紋，碎的那一下留給玩家 */
  private tread(dt: number) {
    const g = this.g, P = g.player; let hot = false; for (const p of this.puddles) {
      if (p.t > 0) { if (p.t < 60) { p.t += dt; hot = true } if (p.t > .9 && dist(p, P.pos) < p.r && P.speed > 2 && (p.tick -= dt) < 0) { p.tick = .32; g.sound.at('ice' + (1 + (Math.random() * 2 | 0)), p, .5, rand(1.1, 1.5)); g.stage.puffs.burst(P.pos, 2, 1.3, .3, .35) } continue }
      const on = !P.airborne && dist(p, P.pos) < p.r * .95, mate = !on && p.k < .45 && (near(g.mates, p) || near(g.pups, p)); if (!on && !mate) continue; const k0 = p.k; p.k = Math.min(on ? 1 : .45, p.k + dt * (on ? 1.5 + P.speed * .55 : 1.2)); hot = true; for (const s of [.02, .3, .6]) if (k0 < s && p.k >= s) { g.sound.at('ice' + (1 + (Math.random() * 2 | 0)), p, on ? .75 : .3, rand(.8, 1.1)); if (on) g.buzz(9) } if (p.k >= 1) this.smash(p)
    } if (hot) this.paint()
  }
  private smash(p: Puddle) { const g = this.g, P = g.player; p.t = .001; this.count++; g.sound.at('icebreak', p, .62, rand(1.5, 1.8)); g.sound.play('chime', .22, rand(1.5, 1.7)); g.shake = Math.max(g.shake, .26); this.V.set(p.x, height(p.x, p.z) + .1, p.z); g.stage.puffs.splash(this.V, 84, 3.4, p.r * .75); g.stage.puffs.splash(P.pos, 34, 4.4, .35); g.sound.at('whoosh', p, .3, 1.7); g.buzz([45, 40, 25, 50, 18])
    // 腳下一滑：煞不住、往旁邊甩一下，後腳站開
    if (P.speed > 1.5 && !P.airborne) { const s = Math.random() < .5 ? -1 : 1; g.kick(-3); P.skid = .75; P.shoveX += Math.cos(P.yaw) * s * 3.2; P.shoveZ -= Math.sin(P.yaw) * s * 3.2; P.rig.yawRate += s * 4.2; P.rig.want.brace = 1; g.after(.6, () => (P.rig.want.brace = 0)) } }
  /** 雪兔怕的那幾隻，每步重填同一份 */ private foes: { w: Creature; stealth: number }[] = []
  private run(dt: number) {
    const g = this.g, P = g.player, W = this.foes; let n = 0; const put = (w: Creature, stealth: number) => { const o = (W[n] ||= { w, stealth }); o.w = w; o.stealth = stealth; n++ }; put(P, P.rig.want.crouch); for (const m of g.mates) if (m.here && dist(m.pos, P.pos) < 14) put(m, .6); W.length = n; for (const h of this.hares) if (!h.gone && h !== this.held) h.think(dt, W, 0)
    if (this.held) { this.heldT -= dt; const m = P.rig.mouth; this.held.hold(m, P.yaw, height(m.x, m.z)); if (this.heldT < 0) { const h = this.held; this.held = null; h.remove(); for (const l of [this.hares, g.extra]) { const i = l.indexOf(h); if (i >= 0) l.splice(i, 1) } } }
  }
  /** 撲得到的：正在跑、或貼近了的雪兔 */
  private targets: Creature[] = []
  prey(): Creature[] {
    const p = this.g.player.pos, list = this.targets
    list.length = 0
    for (const h of this.hares) if (!h.gone && h.state !== 'caught' && dist(h.pos, p) < (h.state === 'run' ? 14 : 6)) list.push(h)
    return list
  }
  marks() { const g = this.g; for (const h of this.hares) if (h.state === 'run' && dist(h.pos, g.player.pos) < 8) g.mark(h.pos, .8, '@pounce', h.open ? 'go' : 'weak') }
  struck(c: Creature, good: boolean) {
    if (!this.hares.includes(c as Hare)) return false; const g = this.g, h = c as Hare; if (!(dist(h.pos, g.player.pos) < 2.2 && (good || h.state !== 'run' || h.sta < .4 || Math.random() < .5))) { h.dodge(g.player); return true }
    g.coach.did('pounce'); this.count++; this.held = h; this.heldT = 2.6; h.state = 'caught'; g.food = Math.min(1, g.food + .1); g.impact(h.pos, .8, good); g.sound.play('chime', .4, 1.2); g.hud.cue('meat', true); return true
  }
  /** 驚飛 → 飛到下一個落腳處；沒有下一個了就在家人頭上盤旋 */
  /** 停在樹上的烏鴉被撞到驚飛：從樹梢炸開，往狼群頭上飛過去 */
  startle(x: number, y: number, z: number) { const P = this.g.player.pos, a0 = Math.atan2(P.x - x, P.z - z); this.perch = []; this.at = 0; this.over = null; this.gone = 0; this.birds = []; for (let i = 0; i < BIRDS; i++) { const a = a0 + rand(-.8, .8), v = rand(3, 6.5); this.birds.push({ p: new THREE.Vector3(x + rand(-1.4, 1.4), y + rand(-2, 1.5), z + rand(-1.4, 1.4)), v: new THREE.Vector3(Math.sin(a) * v, rand(1.4, 3.6), Math.cos(a) * v), yaw: a, bank: 0, open: 1, ph: rand(6), o: { x: rand(-2, 2), z: rand(-2, 2) }, s: rand(1.3, 1.6), up: true, wait: 0, hop: 1, peck: 0, a }) } this.g.sound.at('flap', { x, z }, 1, 1, 50); this.g.sound.at('caw', { x, z }, .9, .95, 60) }
  private fly(dt: number) {
    const g = this.g, P = g.player, B = this.birds, pc = this.perch[this.at]; if (pc && B.some((b) => !b.up)) { let near = false; for (let i = -1; i < g.mates.length; i++) { const w: Creature = i < 0 ? P : g.mates[i]; if ((i < 0 || g.mates[i].here) && dist(w.pos, pc) < (w.speed > 5 ? 8.5 : 5.5) * (i < 0 ? 1 - P.rig.want.crouch * .4 : .7)) near = true } if (near) this.scare() }
    const next = this.perch[this.at], T = this.over; if (!next && !T) this.gone += dt; const m = this.rm.mesh; let n = 0; if (this.gone > 14) { this.birds = []; this.rm.flush(0); return }
    for (const b of B) {
      if (!b.up) { // 在地上：啄、跳
        b.open = damp(b.open, 0, 9, dt); b.bank = 0; b.peck = Math.max(0, b.peck - dt); if ((b.hop -= dt) < 0) { b.hop = rand(.5, 2.6); if (Math.random() < .45) b.peck = .5; else { b.yaw += rand(-1.2, 1.2); b.v.set(Math.sin(b.yaw) * 1.1, 1.5, Math.cos(b.yaw) * 1.1) } } if (b.v.y !== 0) { b.v.y -= 9.8 * dt; b.p.addScaledVector(b.v, dt) } const y = height(b.p.x, b.p.z) + .03; if (b.p.y <= y) { b.p.y = y; b.v.set(0, 0, 0) }
      } else if ((b.wait -= dt) > 0) b.open = damp(b.open, .5, 12, dt)
      else {
        let tx, tz, ty, sp = 8.4; const gy = height(b.p.x, b.p.z); if (next) { tx = next.x + b.o.x; tz = next.z + b.o.z; const d = hyp(tx - b.p.x, tz - b.p.z); ty = height(tx, tz) + clamp(d * .32 - .5, 0, 7); if (d < 6) sp = 3 + d * .8; if (d < .7 && b.p.y - gy < .5) { b.up = false; b.v.set(0, 0, 0); b.hop = rand(.4, 2); continue } }
        else if (T) { const w = b.s > 1.27 ? 1 : 1.3, a = g.env.t * .62 * w + b.a; tx = T.x + Math.sin(a) * (4.5 + b.s * 2.6); tz = T.z + Math.cos(a) * (4.5 + b.s * 2.6); ty = height(T.x, T.z) + 6.5 + (b.a % 1.7) * 2; sp = 7.4 } else { tx = b.p.x + Math.sin(b.a) * 60; tz = b.p.z + Math.cos(b.a) * 60; ty = gy + 26 }
        const dx = tx - b.p.x, dz = tz - b.p.z, L = hyp(dx, dz) || 1, want = Math.atan2(dx, dz), t0 = Math.atan2(b.v.x, b.v.z), turn = clamp(wrap(want - t0), -1, 1); b.bank = damp(b.bank, -turn * .8, 4, dt); const k = 1 - Math.exp(-dt * 2.6); b.v.x += (dx / L * sp - b.v.x) * k; b.v.z += (dz / L * sp - b.v.z) * k; b.v.y += (clamp((ty - b.p.y) * 1.1, -3.4, 4.2) - b.v.y) * (1 - Math.exp(-dt * 3.4)); b.p.addScaledVector(b.v, dt); if (b.p.y < gy + .12) { b.p.y = gy + .12; b.v.y = Math.max(b.v.y, .4) } b.yaw = Math.atan2(b.v.x, b.v.z); b.open = damp(b.open, 1, 14, dt)
      }
      const climb = b.up ? clamp(.35 + b.v.y * .3, .12, 1.1) : 0; b.ph += dt * (b.up ? 15 + climb * 11 : 0); this.E.set(b.up ? clamp(-b.v.y * .09, -.6, .4) : b.peck > 0 ? .75 * Math.abs(Math.sin(b.peck * 12.6)) : -.18, b.yaw, b.bank); this.Q.setFromEuler(this.E); this.V.copy(b.p); this.V.y += .10; this.M.compose(this.V, this.Q, this.S.setScalar(b.s)); m.setMatrixAt(n, this.M); this.rm.st.setXYZ(n, b.open, b.ph, .25 + climb * .75); n++
    } this.rm.flush(n)
  }
  private scare() {
    const g = this.g, P = g.player, c = this.perch[this.at]; this.at++; this.count++; for (const b of this.birds) { b.up = true; b.wait = rand(.28); const a = Math.atan2(b.p.x - P.pos.x, b.p.z - P.pos.z) + rand(-.7, .7); b.v.set(Math.sin(a) * rand(2, 4), rand(3.6, 5.4), Math.cos(a) * rand(2, 4)); b.yaw = a; g.stage.puffs.emit(b.p.x, b.p.y + .05, b.p.z, rand(-.6, .6), rand(.6, 1.4), rand(-.6, .6), rand(.5, .9), .05, .34, .4, 3) }
    g.sound.at('flap', c, .9, rand(.95, 1.08)); g.sound.at('caw', c, .8, rand(.92, 1.08)); g.after(rand(1.1, 1.7), () => g.sound.at('caw', this.birds[0]?.p || c, .55, rand(1.02, 1.15))); g.buzz(12)
  }
}
