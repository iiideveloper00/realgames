import { S } from '../core/save'
import { Print } from '../render/trail'
import type { ScentTrail } from '../render/scentfx'
import { Beat } from './beat'
import * as THREE from 'three'
import type { Game } from './game'
import { Creature, clamp, damp, dist, rand, wrap, type P2 } from './creature'
import { Mission, P, mid, orbit } from './missions'
import { Pup, Rival } from './young'
import { Bear } from './bear'
import type { Wolf } from './pack'
import { SEASON, elapsed, goalText, rng, type Trip } from './daily'
import { brood, perk } from './clan'
import { PLACES, REGIONS, height, riverDist, riverW, riverX } from '../render/field'
import { U } from '../render/shared'
import { Floes, type Floe } from './floes'
import type { Icon } from '../ui/icons'
import { hyp } from '../core/num'

/** 這一塊地空不空：沒有樹、石頭，離河夠遠、不太陡 */
function clear(g: Game, q: P2, r: number, river = 5) { const F = g.stage.forest, h = height(q.x, q.z); if (riverDist(q.x, q.z) < r + river || hyp(q.x, q.z) > 366) return false; for (const t of F.trees) if (Math.abs(t.x - q.x) < r + 2 && hyp(t.x - q.x, t.z - q.z) < r + (t.kind < 2 ? 1 : .5)) return false; for (const t of F.rocks) if (hyp(t.x - q.x, t.z - q.z) < r + t.r + .4) return false; for (let i = 0; i < 6; i++) if (Math.abs(height(q.x + Math.sin(i * 1.047) * r, q.z + Math.cos(i * 1.047) * r) - h) > r * .34) return false; return true }
/** 從 a 往某個方向走 d 公尺左右，找一塊空地 */
function field(g: Game, a: P2, yaw: number, d: number, r: number, rnd: () => number): P2 { for (let k = 0; k < 3; k++) for (let i = 0; i < 40; i++) { const y = yaw + (rnd() - .5) * (.5 + i * .06), s = d * (.8 + rnd() * .5), q = { x: a.x + Math.sin(y) * s, z: a.z + Math.cos(y) * s }; if (clear(g, q, r * (1 - k * .3))) return q } for (let i = 0; i < 60; i++) { const y = rnd() * 6.28, s = d * (.5 + rnd()), q = { x: a.x + Math.sin(y) * s, z: a.z + Math.cos(y) * s }; if (clear(g, q, r * .5, 3)) return q } return { x: a.x + Math.sin(yaw) * d, z: a.z + Math.cos(yaw) * d } }

/** 老鷹：在天上繞，影子先掃過來。看到沒躲好的小狼就俯衝 */
export class Hawk {
  p = new THREE.Vector3(0, 40, 0); private v = new THREE.Vector3(); st: 'off' | 'enter' | 'circle' | 'pass' | 'dive' | 'flare' = 'off'; t = 0; prey: Pup | null = null; c: P2 = { x: 0, z: 0 }; private a = 0; private ph = 0; onHit: ((p: Pup) => void) | null = null; private yaw = 0; private bank = 0; /** 這一趟飛過頭頂了沒 */ over = false
  constructor(private g: Game) {}
  circle(c: P2) { this.c = c; if (this.st === 'off') { this.a = rand(6.28); this.p.set(c.x + Math.sin(this.a) * 60, height(c.x, c.z) + 30, c.z + Math.cos(this.a) * 60); this.v.set(0, 0, 0) } this.st = 'circle' }
  /** 第一次出現：從空曠的那一邊飛過來，看得清楚 */
  enter(c: P2) { const F = this.g.stage.forest; let b = 0, bs = 1e9; for (let i = 0; i < 24; i++) { const a = i * .262, n = F.between(c.x, c.z, c.x + Math.sin(a) * 44, c.z + Math.cos(a) * 44); if (n < bs) { bs = n; b = a } } this.c = c; this.a = b; this.st = 'enter'; this.p.set(c.x + Math.sin(b) * 48, height(c.x, c.z) + 15, c.z + Math.cos(b) * 48); this.v.set(-Math.sin(b) * 11, 0, -Math.cos(b) * 11); return b }
  /** 低空掠過這群小狼 */
  pass(c: P2) { this.c = c; this.st = 'pass'; this.t = 0; this.over = false; this.a = Math.atan2(c.x - this.p.x, c.z - this.p.z); this.g.sound.at('caw', this.p, 1, .62, 80) }
  dive(p: Pup) { if (this.st === 'dive') return; this.prey = p; this.st = 'dive'; this.t = 0; this.g.sound.at('caw', p.pos, 1, .7, 60) }
  /** 被趕走了 */
  scare() { if (this.st !== 'dive') return; const g = this.g; this.st = 'flare'; this.t = 0; this.prey = null; this.v.y = 7; g.sound.at('flap', this.p, 1, .7, 40); g.sound.at('caw', this.p, .9, .8, 60); g.stage.puffs.burst(this.p, 10, 2, .4, .5) }
  off() { this.st = 'off'; U.uHawk.value.w = 0; this.g.stage.spring.hawk.flush(0) }
  update(dt: number) {
    if (this.st === 'off') return; const g = this.g, p = this.p, gy = height(p.x, p.z); this.t += dt; let tx = 0, ty = 0, tz = 0, sp = 11
    if (this.st === 'enter') { tx = this.c.x; tz = this.c.z; ty = height(tx, tz) + 10; if (hyp(tx - p.x, tz - p.z) < 5) this.st = 'circle' }
    else if (this.st === 'circle') { this.a += dt * .34; tx = this.c.x + Math.sin(this.a) * 24; tz = this.c.z + Math.cos(this.a) * 24; ty = height(this.c.x, this.c.z) + 17 }
    else if (this.st === 'pass') { const e = Math.sin(this.a), f = Math.cos(this.a), s = (p.x - this.c.x) * e + (p.z - this.c.z) * f; if (s > 0) this.over = true; tx = this.c.x + e * 40; tz = this.c.z + f * 40; ty = height(this.c.x, this.c.z) + 9; sp = 13; if (s > 26) this.st = 'circle' }
    else if (this.st === 'dive') { const q = this.prey!; tx = q.pos.x; tz = q.pos.z; ty = q.pos.y + .5; const d = hyp(tx - p.x, tz - p.z); if (d > 12) ty += 5; sp = 12 + this.t * 1.5; if (hyp(d, ty - p.y) < 1.1) { this.onHit?.(q); this.st = 'flare'; this.t = 0; this.prey = null; this.v.y = 6 } }
    else { tx = p.x + this.v.x * 3; tz = p.z + this.v.z * 3; ty = gy + 22; if (this.t > 2.4) this.st = 'circle' }
    const dx = tx - p.x, dz = tz - p.z, L = hyp(dx, dz) || 1, k = 1 - Math.exp(-dt * (this.st === 'dive' ? 4 : 1.8)), w0 = Math.atan2(this.v.x, this.v.z); this.v.x += (dx / L * sp - this.v.x) * k; this.v.z += (dz / L * sp - this.v.z) * k; this.v.y += (clamp((ty - p.y) * 1.2, -11, 6) - this.v.y) * (1 - Math.exp(-dt * 3.2)); p.addScaledVector(this.v, dt); p.y = Math.max(p.y, gy + .6); this.yaw = Math.atan2(this.v.x, this.v.z); this.bank = damp(this.bank, clamp(-wrap(this.yaw - w0) / Math.max(dt, .001) * .5, -.8, .8), 3, dt)
    const flap = this.st === 'flare' ? 1.1 : this.st === 'dive' ? .06 : this.v.y > .8 ? .7 : .10; this.ph += dt * (this.st === 'flare' ? 17 : 5 + flap * 6); g.stage.spring.hawk.put(0, p, this.yaw, clamp(-this.v.y * .07, -.5, .8), this.bank, 1.35, this.st === 'dive' ? .62 : 1, this.ph, flap); g.stage.spring.hawk.flush(1)
    const h = p.y - gy; U.uHawk.value.set(p.x + 2, p.z + 1, this.yaw, clamp(1.15 - h / 26, 0, 1))
  }
}

type Kid = { p: Pup; slot: number; /** 看著你嗎（0–1） */ eye: number; bore: number; fly: number; st: 'follow' | 'watch' | 'try' | 'ok' | 'stray' | 'hide'; t: number; at: P2; n: number; mark: P2 }
/** 帶著小狼的場次共用：牠們跟著你、看著你、學你剛剛做的事 */
abstract class Family extends Mission {
  kids: Kid[] = []; hawk = new Hawk(this.g); protected all = 0
  protected bring(n: number, x: number, z: number, yaw: number, slots?: string[]) { const g = this.g; brood(n, g.mates.map(m => m.p.id), slots).forEach((m, i) => { const u = new Pup(g.env, m.name, m.coat === 'sand' ? 'pup' : m.coat, .56 + clamp(m.grow / 24, 0, 1) * .12); u.place(x - Math.sin(yaw) * (1.5 + i * .8) + Math.cos(yaw) * (i - 1) * .9, z - Math.cos(yaw) * (1.5 + i * .8) - Math.sin(yaw) * (i - 1) * .9, yaw); g.pups.push(u); const k: Kid = { p: u, slot: i, eye: 0, bore: rand(5, 9), fly: 0, st: 'follow', t: 0, at: { x, z }, n: 0, mark: { x, z } }; u.mind = (dt) => this.kid(k, dt); this.kids.push(k) }); this.all = this.kids.length }
  end() { this.hawk.off(); this.g.stage.spring.bugs.flush('fly', 0); this.g.stage.spring.bugs.flush('vole', 0) }
  /** 沿著你走過的路跟上來 */
  protected follow(k: Kid) { const g = this.g, L = g.player, C = g.crumbs, n = C.length, q = n ? C[Math.max(0, n - 1 - Math.round((1.2 + k.slot * 1.0) / .7))] : L.pos, m = dist(k.p.pos, q); if (m > .7 || L.speed > .5) k.p.go(q, clamp((L.speed || .6) + (m - .5) * 1.3, .6, 7), .3); else { k.p.wantSpeed = 0; k.p.rig.want.sit = 1; k.p.look(L.rig.headPos) } }
  /** 坐在位子上看你；看久了會分心去追蝴蝶 */
  protected watch(k: Kid, dt: number, bored = true) {
    const g = this.g, P = g.player, p = k.p, d = dist(P.pos, p.pos); if (k.fly > 0) { k.fly -= dt; k.eye = Math.max(0, k.eye - dt * 3); const a = g.env.t * 1.7 + k.slot * 2, q = { x: k.at.x + Math.sin(a) * 1.3, z: k.at.z + Math.cos(a) * 1.3 }; p.go(q, 2.4, .2); if (Math.random() < dt * 1.3) p.leap(p.yaw + rand(-.5, .5), 1); return }
    if (p.go(k.at, 3.4, .35) < .7) { p.wantSpeed = 0; p.rig.want.sit = 1; p.face(P.pos) } p.look(P.rig.headPos); k.eye = clamp(k.eye + dt * (d < 11 ? P.speed < 4 ? .85 + perk('slope') * .5 : .2 : -.5), 0, 1); if (bored && k.eye > .9 && (k.bore -= dt) < 0) { k.bore = rand(8, 13); if (!this.kids.some((q) => q.fly > 0)) k.fly = rand(2.4, 3.4) }
  }
  protected abstract kid(k: Kid, dt: number): void
  /** 嚎一聲：全部抬頭看你 */
  onHowl(_near: number) { for (const k of this.kids) if (dist(k.p.pos, this.g.player.pos) < 30) { k.fly = 0; k.eye = 1; k.bore = rand(8, 12) } }
  /** 追蝴蝶的那隻旁邊真的有一隻蝴蝶 */
  protected bugs() { const g = this.g, B = g.stage.spring.bugs, t = g.env.t; let n = 0; for (const k of this.kids) { if (k.fly <= 0 && k.st !== 'stray') continue; const p = k.p, a = t * 2.1 + k.slot * 2, x = p.pos.x + Math.sin(p.yaw) * .7 + Math.sin(a) * .3, z = p.pos.z + Math.cos(p.yaw) * .7 + Math.cos(a * 1.3) * .3; B.put('fly', n++, x, p.pos.y + .55 + Math.sin(t * 5.3 + k.slot) * .16, z, a, .3, .075, t * 26 + k.slot) } for (let i = n; i < 5; i++) { const s = i * 17.3, c = g.player.pos, x = c.x + Math.sin(t * .13 + s) * (5 + i * 1.7), z = c.z + Math.cos(t * .11 + s * 1.7) * (5 + i * 1.3); B.put('fly', i, x, height(x, z) + .7 + Math.sin(t * 1.9 + s) * .3, z, t * .5 + s, .2, .06, t * 21 + s) } B.flush('fly', 5) }
  protected lick(k: Kid) { const g = this.g; g.sound.play('chime', .45, 1.25); g.sound.at('pant', k.p.pos, .5, 1.3); k.p.rig.wag = 1; g.after(1.5, () => (k.p.rig.wag = 0)) }
}

/** 星夜合唱：看幼狼示範，金圈合攏時在兩個動作中選對一個。 */
export class Chorus extends Family {
  title = '第十二章　星夜合唱'
  private beats = ['howl', 'pounce', 'howl', 'howl', 'pounce', 'pounce'] as const
  private n = 0
  private phase = 0
  private waiting = 0
  private misses = 0
  private shownSecond = -1
  private shownMiss = -1
  get action() { return this.beats[this.n] }
  progress() {
    if (S.run?.T === this.T) S.run.beat = { waiting: this.waiting, misses: this.misses }
  }
  constructor(g: Game, T: Trip) { super(g); this.T = T }
  get feat() { return this.n }
  lead(){return this.singer.pos}
  private get singer() { return this.kids[this.n % 3].p }
  protected kid(k: Kid) { k.p.wantSpeed = 0; k.p.face(this.g.player.pos) }
  start(cp: number) {
    const g = this.g, b = P('newDen')
    this.dress(this.T!)
    g.hud.unlock(['pause', 'howl', 'pounce'])
    g.hud.root.classList.add('chorus')
    this.n = Math.min(cp, this.beats.length - 1)
    this.waiting = S.run?.beat?.waiting ?? 0
    this.misses = S.run?.beat?.misses ?? 0
    g.team(g.crew(), b.x, b.z, Math.PI)
    if (S.run) S.run.pups ??= brood(3, S.run.party).map(p => p.id)
    this.bring(3, b.x, b.z, Math.PI, S.run?.pups)
    for (const k of this.kids) k.p.place(b.x + (k.slot - 1) * 2.4, b.z - (k.slot === 1 ? 6 : 4.5), 0)
    this.go('chorus')
  }
  end() {
    const h = this.g.hud
    h.relay(); h.root.classList.remove('chorus', 'jump')
    for (const b of h.root.querySelectorAll('.btns button')) b.classList.remove('good', 'miss')
    super.end()
  }
  marks() {
    if (this.step === 'chorus') this.g.mark(this.singer.pos, 1.25, '@' + this.beats[this.n], this.g.hud.asks ? 'go' : 'weak')
  }
  private echo(w: Creature, jump: boolean) {
    if (jump) { w.leap(w.yaw, 1.6); w.steer(w.pos.x, w.pos.z) }
    else { w.howl(1.1); this.g.sound.howl(w, .55) }
  }
  protected tick(dt: number) {
    if (this.step !== 'chorus') return
    const g = this.g, h = g.hud, k = this.beats[this.n], jump = k === 'pounce'
    const skill = jump ? 'echoJump' : 'echoHowl', delay = 1.6 - (this.n % 3) * .2
    const howl = g.input.take('howl'), paw = g.input.take('pounce')
    // 只驗收上一格已亮的鍵。錯按不重置等待，搶拍不會讓圈永遠縮不完。
    const ready = this.phase >= delay
    this.waiting += dt
    if (!this.phase) {
      h.root.classList.toggle('jump', jump)
      this.echo(this.singer, jump)
      g.goal = this.singer.pos
    }
    const correct = jump ? paw && !howl : howl && !paw
    const help = ready && !correct && (g.guide ? g.guide.canHelp(skill,this.waiting) : this.waiting>=75)
    if (ready && (help || correct)) {
      if (help) { h.press(k); this.stat.miss++ }
      else { g.coach.did(skill); if (this.phase - delay < .8) this.stat.nice++ }
      this.echo(g.player, jump); this.lick(this.kids[this.n % 3])
      h.duel(null, 'good'); h.hand(''); this.waiting = this.phase = this.misses = 0
      if (++this.n < this.beats.length) { g.track(this.n); return }
      this.go('over'); g.goal = null; h.objective(''); g.clinch()
      g.cine(2.8, orbit(() => this.kids[1].p.pos, .1, .8, 8, 10, 2.6), () => void g.finish())
      return
    }
    const timeout = ready && !g.coach.fresh(skill) && this.misses < 3 && this.phase > delay + (this.T!.hard ? 1.8 : 2.5)
    if (howl || paw || timeout) {
      this.stat.miss++; this.misses++; g.sound.play('thump', .4); h.rehand()
      h.duel(null, 'miss')
      if (ready) { this.phase = 0; h.hand(''); g.track(this.n); return }
    }
    const late = this.stat.t > this.T!.par, sec = late ? Math.ceil(this.stat.t) : Math.floor(this.stat.t)
    if (sec !== this.shownSecond || this.shownMiss !== this.stat.miss) {
      this.shownSecond = sec; this.shownMiss = this.stat.miss
      h.chorus(elapsed(sec) + ' / ' + elapsed(this.T!.par), late, this.stat.miss)
    }
    this.phase += dt
    const due = this.phase >= delay
    if (due && !ready) g.sound.play('chime', .45)
    if (this.waiting >= 3 && this.waiting - dt < 3 || this.waiting >= 6 && this.waiting - dt < 6) h.rehand()
    h.duel(due ? 1 : Math.min(.9, this.phase / delay))
    h.objective(due ? k : 'clock', '', this.n, this.beats.length)
    h.hand(due ? k : '', true)
  }
}

/** 春日尋蹤：循回聲找腳印，聞出幼狼的位置。每送回一隻就存一次。 */
export class Relay extends Family {
  title = '第十一章　春日尋蹤'
  private home = P('newDen')
  private routeFrom: P2 = this.home
  private trailSniff = 0
  private release = 0
  private shownSecond = -1
  private manual = false
  end() { this.clearTrail(); this.g.hud.relay(); super.end() }
  private trail: ScentTrail | null = null
  private n = 0
  constructor(g: Game, T: Trip) { super(g); this.T = T }
  get feat() { return this.n }
  get guide() { return true }
  get nosy() { return this.step === 'trail' }
  protected kid(k: Kid) {
    k.p.wantSpeed = 0
    k.p.rig.want.sit = k.p.carried ? 0 : 1
    if (!k.p.carried) k.p.face(this.g.player.pos)
  }
  start(cp: number) {
    const g = this.g, b = this.home
    this.dress(this.T!)
    this.n = Math.min(2, cp)
    g.team(g.crew(), b.x, b.z, Math.PI)
    this.bring(3, b.x, b.z, Math.PI, S.run?.pups)
    // 三條路都在同一河岸。只在各自終點附近微調，避開樹石。
    const ends = [[136, 160], [279, 198], [211, 147]]
    for (const k of this.kids) {
      g.stage.scent.remove(k.p.trail); k.p.trail = null
      if (k.slot < this.n) { k.p.saved = true; continue }
      const [x, z] = ends[k.slot]
      for (let i = 0; i < 64; i++) {
        const q = { x: x + Math.sin(i * 2.4) * i * .22, z: z + Math.cos(i * 2.4) * i * .22 }
        if (clear(g, q, 1.4, 12)) { k.p.place(q.x, q.z, 0); break }
        if (i === 63) k.p.place(x, z, 0)
      }
      k.at.x = (b.x + k.p.pos.x) / 2
      k.at.z = (b.z + k.p.pos.z) / 2
    }
    this.go('call')
  }
  lead(){const k=this.kids[this.n];return (this.step==='return'||!k)?this.home:this.step==='find'?k.p.pos:k.at}
  private clearTrail() {
    this.g.stage.scent.remove(this.trail)
    this.g.stage.trail.clearRoute()
    this.trail = null
    this.trailSniff = 0
  }
  private route(from: P2, to: P2) {
    this.routeFrom = from
    const { scent, trail } = this.g.stage
    const t = this.trail = scent.add('pup')
    t.fixed = true
    // 只鋪當下要走的那一段。短路線也要有足夠的點畫出氣味帶。
    const n = Math.max(8, Math.ceil(dist(from, to) / 2.4))
    const yaw = Math.atan2(to.x - from.x, to.z - from.z)
    for (let i = 0; i <= n; i++) {
      const x = from.x + (to.x - from.x) * (i / n), z = from.z + (to.z - from.z) * (i / n)
      scent.drop(t, x, z, 0)
      if (!i) continue
      trail.stamp(x, z, yaw, .14, Print.Paw, .65, 1, true)
      trail.stamp(x - .7 * Math.sin(yaw) + .15 * Math.cos(yaw), z - .7 * Math.cos(yaw) - .15 * Math.sin(yaw), yaw, .14, Print.Paw, .65, 1, true)
    }
  }
  onHowl() {
    if (this.step !== 'call' && this.step !== 'trail' && this.step !== 'find') return
    const k = this.kids[this.n], p = k.p.pos
    const from = this.trail ? this.routeFrom : this.home
    if (this.trail && this.g.stage.trail.routeExpired) this.clearTrail()
    if (!this.trail) this.route(from, this.step === 'find' ? p : k.at)
    this.g.sound.at('pupcry', p, 1, 1, 250)
    if (this.step === 'call') this.go('trail')
  }
  act(): Icon | null {
    const g = this.g
    if (g.player.airborne || g.player.stun > 0) return null
    if (this.step === 'find' && !g.carrying && dist(g.player.pos, this.kids[this.n].p.pos) < 2) return 'carry'
    return this.step === 'return' && g.carrying && dist(g.player.pos, this.home) < 4 ? 'drop' : null
  }
  skill() { return this.act() === 'drop' ? 'deliver' : super.skill() }
  onAct() {
    const g = this.g, k = this.kids[this.n], a = this.act()
    if (a === 'carry') {
      this.clearTrail()
      g.grab(k.p); this.go('return')
    } else if (a === 'drop') {
      g.drop(); g.coach.did('deliver'); k.p.saved = true; this.lick(k); g.hud.cue('safe', true)
      g.goal = null
      if (++this.n < this.all) { this.go('call'); g.track(this.n); return }
      this.go('over'); g.clinch(); g.hud.objective('')
      g.cine(3.5, orbit(() => g.player.pos, .3, 1.7, 4, 6, 2), () => void g.finish())
    }
  }
  marks() {
    const q = this.g.goal
    if (q && dist(q, this.g.player.pos) < 14) this.g.mark(q, 1, this.step === 'trail' ? '@scent' : this.step === 'return' ? '@home' : '@carry', 'go')
  }
  protected tick(dt: number) {
    if (this.step === 'over') return
    const g = this.g, h = g.hud, k = this.kids[this.n]
    if (this.step === 'return' && !g.carrying) {
      this.stat.miss++
      if (S.run) { S.run.stat.miss = this.stat.miss; g.save() }
      this.shownSecond = -1
      this.go('find') // 接著直接在叼取鍵上示範，避免畫面底部的圖示蓋住嗅聞。
    }
    const late = this.stat.t > this.T!.par, home = this.act() === 'drop'
    const sec = late ? Math.ceil(this.stat.t) : Math.floor(this.stat.t)
    const key = sec * 4 + +home + +late * 2
    if (this.shownSecond !== key) {
      this.shownSecond = key
      h.relay(elapsed(sec) + ' / ' + goalText(this.T!, 'fast'), !!this.stat.miss, home, late)
    }
    if (this.step === 'call') { g.goal = null; h.objective('howl', '', this.n, 3); h.hand('howl'); return }
    if (this.step === 'trail') {
      const near = dist(g.player.pos, k.at) < 8
      g.goal = k.at; h.objective('scent', '', this.n, 3); h.hand(near ? 'scent' : 'move', true)
      const I = g.input
      if (this.release !== I.scentRelease || this.manual !== I.manualScent) {
        this.release = I.scentRelease; this.manual = I.manualScent; this.trailSniff = 0
      }
      this.trailSniff = near && this.trail && I.scent && g.scentT > 0 && !g.player.airborne && g.player.stun <= 0 ? this.trailSniff + dt : 0
      if (this.trailSniff >= .4 - 1e-8) {
        if (this.manual) g.coach.did('trailSniff', true)
        this.clearTrail(); this.route(k.at, k.p.pos); this.go('find')
      }
      return
    }
    const back = this.step === 'return'
    g.goal = back ? this.home : k.p.pos
    h.objective(back ? 'home' : 'carry', '', this.n, 3)
    h.hand(this.act() ? 'pounce' : dist(g.player.pos, g.goal) < 10 ? 'soft' : 'move', true)
  }
  // 靠近幼狼或家門時收步，慢一秒才按也不會衝過頭。方向仍由玩家控制。
  get approach() {
    const g = this.g
    return (this.step === 'find' || this.step === 'return') && !!g.goal && dist(g.player.pos, g.goal) < 8
  }
}

type Vole = { x: number; z: number; t: number; up: number; got: boolean; who: Kid | null }
type Lesson = 'leap' | 'hide' | 'stray' | 'vole'
/** 第一次出門：小狼看著你、學你做。等牠們都看著你的時候做一次給牠們看，看到的就學會 */
export class Outing extends Family {
  title = '帶幼狼出門'; private plan: { k: Lesson; p: P2; yaw: number }[] = []; private i = 0; private voles: Vole[] = []; private side0 = 0; private leapSide = 0; private passes = 0; private lone: Kid | null = null; private danger = 0; private base: P2 = { x: 0, z: 0 }; private hinted = 0
  constructor(g: Game, T: Trip) { super(g); this.T = T; if (T.story) this.title = '第七章　第一次出門' }
  get feat() { return this.i * 10 + this.kids.filter((k) => k.n > 0).length + this.passes }
  get L() { return this.plan[this.i] }
  start(cp: number) {
    const g = this.g, T = this.T!, r = rng(T.seed + 21), c = T.story ? P('newDen') : { x: REGIONS[T.region].x, z: REGIONS[T.region].z }; this.dress(T); g.snowAmt = 0; const at = T.story ? { x: c.x - 4, z: c.z - 12 } : field(g, c, r() * 6.28, 12, 4, r), kinds: Lesson[] = T.story ? ['leap', 'hide', 'stray', 'vole'] : r() < .5 ? ['leap', 'stray', 'vole'] : ['vole', 'hide', 'leap']; let q = at, y = T.story ? 3.5 : r() * 6.28
    for (const k of kinds) { const n = field(g, q, y, T.story ? 34 : 30, k === 'leap' ? 4.4 : 6, r); this.plan.push({ k, p: n, yaw: Math.atan2(n.x - q.x, n.z - q.z) }); y = Math.atan2(n.x - q.x, n.z - q.z) + (r() - .5) * 1.4; q = n } this.i = Math.min(cp, kinds.length - 1); const s = this.i ? this.plan[this.i - 1].p : at, f = Math.atan2(this.L.p.x - s.x, this.L.p.z - s.z)
    g.team(g.crew(1).slice(0, 1), s.x, s.z, f); this.bring(3, s.x, s.z, f); this.hawk.onHit = (p) => { this.stat.mate++; p.stun = 1; p.shoveX = Math.sin(this.g.env.t) * 5; g.sound.at('pupcry', p.pos, 1); g.sound.at('thump', p.pos, .6, 1.3); g.shake = .4; g.stage.puffs.burst(p.pos, 12, 2, .4, .5) }; g.stage.spring.logs.lay(this.plan.filter((l) => l.k === 'leap').map((l) => ({ ...l.p, yaw: l.yaw }))); this.go('walk')
    if (T.story && !cp) { const p = g.player, a = f + 2.6; g.cine(6.4, (_t, k, C) => { const e = k * k * (3 - 2 * k), b = a - e * 1.5, d = 2.5 + e * 1.6; C.pos.set(p.pos.x + Math.sin(b) * d, p.pos.y + .42 + e * .9, p.pos.z + Math.cos(b) * d); C.look.set(p.pos.x - Math.sin(f) * (1.4 - e), p.pos.y + .45 + e * .4, p.pos.z - Math.cos(f) * (1.4 - e)); C.fov = 42 + e * 8 }); g.say('雪開始化了。', 2.8); g.after(3.1, () => g.say('帶牠們出門看看。', 2.8)) }
  }
  end() { super.end(); this.g.stage.spring.logs.lay([]) }
  lead() { if (this.step === 'hide') return this.g.goal ?? this.L.p; if (this.step === 'vole') return this.near() ?? this.nigh() ?? this.L.p; return this.step === 'walk' ? this.L.p : this.step === 'stray' ? this.g.carrying ? this.base : this.lone?.p.pos || null : this.step === 'leap' ? this.L.p : null }
  skill() { return this.step === 'leap' ? 'leap' : this.step === 'vole' ? 'vole' : super.skill() }
  get pace() { return this.step === 'vole' ? 2.4 : 4.6 }
  /** 最近的一隻田鼠（不管牠有沒有冒頭） */ private nigh() { const p = this.g.player.pos; let b: Vole | null = null, m = 1e9; for (const v of this.voles) if (!v.got && !v.who) { const d = dist(v, p); if (d < m) { m = d; b = v } } return b }
  get guide() { return this.step === 'walk' || this.step === 'stray' }
  get nosy() { return false } cozy() { return false }
  /** 離木頭多遠（沿著走的方向）、左右偏多少 */
  private rel(p: P2) { const l = this.L, x = p.x - l.p.x, z = p.z - l.p.z; return { f: x * Math.sin(l.yaw) + z * Math.cos(l.yaw), s: x * Math.cos(l.yaw) - z * Math.sin(l.yaw) } }
  private seat(i: number, f: number) { const l = this.L, s = (i - (this.all - 1) / 2) * 1.15; return { x: l.p.x + Math.sin(l.yaw) * f + Math.cos(l.yaw) * s, z: l.p.z + Math.cos(l.yaw) * f - Math.sin(l.yaw) * s } }
  private open() { const g = this.g, l = this.L; g.track(this.i); this.hinted = 0; for (const k of this.kids) { k.n = 0; k.eye = 0; k.fly = 0; k.bore = rand(9, 14); k.st = 'watch' } this.go(l.k)
    if (l.k === 'leap') { this.side0 = -1; this.kids.forEach((k, i) => (k.at = this.seat(i, -2.7))) }
    else if (l.k === 'vole') { this.kids.forEach((k, i) => (k.at = this.seat(i, -1.2))); this.voles = []; for (let i = 0; i < 5; i++) this.pop(i < 2) }
    else if (l.k === 'hide') { this.passes = S.run?.hidePasses || 0; this.kids.forEach((k, i) => (k.at = this.seat(i, .8))); const a = this.T!.story ? this.hawk.enter(l.p) : (this.hawk.circle(l.p), 0); this.danger = 3.4; g.sound.at('caw', this.hawk.p, 1, .62, 80); g.note('eagle')
      if (this.T!.story) { const H = this.hawk, s = Math.sin(a), c = Math.cos(a), x = l.p.x - s * 6.5, z = l.p.z - c * 6.5, y = Math.max(height(x, z), height(l.p.x, l.p.z)) + .75; this.danger = 5.2; g.cine(3.5, (_t, k, C) => { const d = hyp(H.p.x - x, H.p.z - z), e = Math.min((H.p.y - y) / Math.max(d, 1), .62) * .62; C.pos.set(x - s * k * .5, y, z - c * k * .5); C.look.set(x + s * 10, y + e * 10, z + c * 10); C.fov = 44 }) } }
    else { this.base = { x: l.p.x, z: l.p.z }; this.kids.forEach((k, i) => (k.at = this.seat(i, 0))); this.lone = this.kids[Math.floor(rand(this.all - .01))]; const k = this.lone, r = Math.random; k.mark = field(g, l.p, l.yaw + 1.5, 34, 3, r); g.after(1.4, () => { k.st = 'stray'; k.t = 0; g.sound.at('pupcry', k.p.pos, .6, 1.25) }) } }
  /** near：就在位子旁邊，站著就抓得到 */ private pop(near = false) { const l = this.L, a = rand(6.28), d = near ? rand(3, 4.8) : rand(4.2, 8.5); this.voles.push({ x: l.p.x + Math.sin(a) * d, z: l.p.z + Math.cos(a) * d, t: rand(.2, 2), up: 0, got: false, who: null }) }
  /** 沒看會的還有幾隻、現在有幾隻正看著 */
  private nl = 0; private ne = 0
  private count() { this.nl = this.ne = 0; for (const k of this.kids) if (k.n < 1) { this.nl++; if (k.eye > .7 && k.st === 'watch') this.ne++ } return this.nl }
  /** 全部學會、也都站好了 */ private get taught() { for (const k of this.kids) if (k.n < 1 || k.st !== 'ok') return false; return true }
  private get eyes() { return this.kids.filter((k) => k.n < 1 && k.eye > .7 && k.st === 'watch') }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player; this.hawk.update(dt); this.bugs(); if (this.step !== 'walk' && this.step !== 'over' && this.step !== 'rest') g.goal = null
    switch (this.step) {
      case 'walk': g.goal = this.L.p; h.objective('follow', '帶路'); for (const k of this.kids) if (k.st !== 'follow') k.st = 'follow'; if (dist(p.pos, this.L.p) < (this.L.k === 'leap' ? 5.5 : 6)) this.open(); break
      case 'leap': { const q = this.rel(p.pos), was = this.side0, now = q.f > .1 ? 1 : q.f < -.1 ? -1 : was; if (Math.abs(q.s) < 2.7 && Math.abs(q.f) < .5 && !p.airborne) { const s = q.f > 0 ? 1 : -1, l = this.L; p.pos.x += Math.sin(l.yaw) * s * (.5 - Math.abs(q.f)); p.pos.z += Math.cos(l.yaw) * s * (.5 - Math.abs(q.f)) } if (now !== was) { this.side0 = now; if (this.leapSide === -now && Math.abs(q.s) < 3.2) { this.leapSide = 0; this.shown() } } if (!p.airborne) this.leapSide = 0; this.teach('撲過木頭', this.facing ? 'pounce' : 'move'); if (Math.abs(q.s) > 2.6 || Math.abs(q.f) > 4.6) g.goal = this.L.p; if (this.taught) this.done(); break }
      case 'vole': { for (const v of this.voles) if (!v.got) { v.t -= dt; if (v.t < 0) { v.up = v.up > 0 ? 0 : 1; v.t = v.up ? rand(1.8, 2.8) : rand(.5, 1.1); if (v.up && dist(v, p.pos) < 16) g.sound.at('pupcry', v, .12, 2.4) } } this.drawVoles(); { const v = this.near(), w = v ? null : this.nigh(), far = !!w && dist(w, p.pos) > 5; if (far) g.goal = w; this.teach('抓田鼠', v ? 'pounce' : far ? 'move' : '') } if (this.taught) this.done(); break }
      case 'hide': this.watchSky(dt); break
      case 'stray': { const k = this.lone!; if (k.st !== 'stray' && !k.p.carried && !g.carrying && k.n < 1) { h.objective('eye', ''); break } if (k.n >= 1) { if (this.st > 1.2) this.done(); break } if (g.carrying) { const d = dist(p.pos, this.base); h.objective('home'); g.goal = this.base; h.hand('move'); if (d < 1.5) { g.drop(); this.home(k) } } else { h.objective('carry', `叼回${k.p.name}`); g.goal = k.p.pos; const d = dist(p.pos, k.p.pos); h.hand(d < 2 ? 'pounce' : ''); this.danger -= dt; if (this.danger < 0 && this.hawk.st === 'circle') { this.danger = 12; this.hawk.dive(k.p) } } if (this.hawk.st === 'dive' && (dist(p.pos, this.hawk.p) < 3.4 || g.carrying === k.p)) { this.hawk.scare(); this.stat.nice += .5; g.hud.cue('safe', true) } break }
      case 'rest': break
    }
  }
  /** 示範：眼睛亮著的都看到了 */
  private shown() { const g = this.g, E = this.eyes; if (!E.length) { g.hud.cue('eye'); return } if (E.length === this.count()) { this.stat.nice++; g.hud.cue('eye', true) } g.sound.play('chime', .4, 1 + E.length * .1); E.forEach((k, i) => { k.n = 1; k.st = 'try'; k.t = .5 + i * .75; k.mark = { x: 0, z: 0 } }); g.buzz(14 * E.length)
    g.coach.did(this.step)   // 小狼真的看到了才算會
    // 跳過去以後鏡頭在落地這一側、斜對著木頭（避開你站的那邊），看牠們一隻一隻朝你跳過來
    if (this.step === 'leap' && E.length === this.all) { const l = this.L, s = this.side0, y = height(l.p.x, l.p.z); g.after(.55, () => { if (this.step === 'leap') { const w = this.rel(g.player.pos).s > 0 ? -1 : 1, fx = Math.sin(l.yaw) * s, fz = Math.cos(l.yaw) * s, rx = Math.cos(l.yaw) * w, rz = -Math.sin(l.yaw) * w; g.cine(5, (_t, k, C) => { const d = 3.5 - k * .3, f = 2.9 + k * .5; C.pos.set(l.p.x + rx * d + fx * f, 0, l.p.z + rz * d + fz * f); C.pos.y = Math.max(y, height(C.pos.x, C.pos.z)) + .95; C.look.set(l.p.x + fx * .5 - rx * .3, y + .62, l.p.z + fz * .5 - rz * .3); C.fov = 46 }) } }) } }
  private teach(word: string, hand: 'pounce' | 'move' | '') { const g = this.g, L = this.count(), E = this.ne; g.hud.objective('eye', word, this.all - L, this.all); const ready = L > 0 && E === L; g.hud.hand(ready ? hand : L && this.kids.some((k) => k.fly > 0 && k.n < 1) && this.st > 7 && g.howlCd < 0 ? 'howl' : ''); if (ready && !this.hinted) { this.hinted = 1; g.sound.play('chime', .22, 1.5) } }
  private done() { const g = this.g; g.sound.play('chime', .6); if (this.i + 1 >= this.plan.length) { this.finale(); return } this.i++; g.track(this.i); for (const k of this.kids) { k.st = 'follow'; k.n = 0 } this.voles = []; g.stage.spring.bugs.flush('vole', 0); this.go('walk') }
  // —— 田鼠
  private near() { const p = this.g.player.pos; let b: Vole | null = null, m = 5.4; for (const v of this.voles) if (!v.got && v.up && !v.who) { const d = dist(v, p); if (d < m) { m = d; b = v } } return b }
  private drawVoles() { const B = this.g.stage.spring.bugs, t = this.g.env.t; let n = 0; for (const v of this.voles) { if (v.got) continue; B.put('vole', n++, v.x, height(v.x, v.z) + (v.up ? .02 : -.05), v.z, v.x * 7 + Math.sin(t * 1.5 + v.z) * .5, v.up ? -.75 : 0, v.up ? 1.5 : .01) } B.flush('vole', n) }
  private snatch(v: Vole, by: Creature) { const g = this.g; v.got = true; g.stage.puffs.burst(by.rig.mouth, 8, 1.6, .35, .5); g.sound.at('thump', v, .4, 1.6); by.rig.want.feed = .8; g.after(.6, () => (by.rig.want.feed = 0)); if (this.voles.filter((q) => !q.got).length < 4) this.pop() }
  /** 站在木頭前面按下去一定跨得過去：示範說可以跳的距離，就真的跳得過 */ private get facing() { const q = this.rel(this.g.player.pos), I = this.g.input; return this.step === 'leap' && Math.abs(q.f) < 4.3 && Math.abs(q.s) < 3 && (I.mag < .15 || Math.abs(wrap(this.g.player.wantYaw - this.L.yaw - (q.f > 0 ? Math.PI : 0))) < 1.3) }
  act(): Icon | null { return (this.facing || (this.step === 'vole' && this.g.sta >= .06 && this.near())) && this.count() > 0 && this.ne === this.nl ? 'pounce' : this.step === 'stray' && !this.g.carrying && this.lone?.st === 'stray' && dist(this.lone.p.pos, this.g.player.pos) < 2.4 ? 'carry' : null }
  onAct() { const g = this.g, p = g.player; if (this.step === 'leap') { if (p.airborne || p.stun > 0) return; const f = this.rel(p.pos).f, y = this.L.yaw + (f > 0 ? Math.PI : 0); this.side0 = this.leapSide = f > 0 ? 1 : -1; p.rig.yaw = p.wantYaw = y; p.leap(y, clamp(Math.abs(f) + 1.7, 3.2, 6)); g.sound.play('whoosh', .45); return } if (this.step === 'stray') { this.danger = 14; if (this.hawk.st === 'dive') this.hawk.scare(); g.grab(this.lone!.p); g.note('mouth'); return } const v = this.near(); if (!v || p.airborne || g.sta < .06) return; v.who = this.kids[0]; const d = dist(v, p.pos), y = Math.atan2(v.x - p.pos.x, v.z - p.pos.z); p.wantYaw = y; p.leap(y, clamp(d - .3, 1, 5.2)); g.sound.play('whoosh', .45); g.sta = Math.max(0, g.sta - .08); g.after(.46, () => { this.snatch(v, p); g.food = Math.min(1, g.food + .05); this.shown() }) }
  // —— 老鷹
  private autoHide = false
  private watchSky(dt: number) {
    const g = this.g, h = g.hud, p = g.player, H = this.hawk, low = p.rig.want.crouch > .5 || p.rig.want.lie > .5, need = this.T!.story ? 2 : 3; this.danger -= dt; if (g.stalk && (g.guide ? g.guide.hide !== 'manual' : g.coach.lending)) this.autoHide = true; else if (!g.stalk) this.autoHide = false; h.objective('stalk', '', this.passes, need); h.hand(!g.stalk && (H.st === 'pass' || this.danger < 2.2) ? 'stalk' : '')
    if (H.st === 'circle' && this.danger < 0) { if (this.passes >= need) { H.off(); this.done(); return } this.danger = 9; H.pass(this.L.p) }
    if (H.st === 'pass' && !H.over) { const d = dist(H.p, this.L.p); if (d < 15) { const bad = this.kids.find((k) => k.p.rig.want.crouch < .5); if (bad || !low) { H.dive((bad || this.kids[0]).p); g.hud.cue('warn') } } } else if (H.st === 'pass' && H.over && this.danger > 4) { if (low && g.stalk && !this.autoHide) g.coach.did('hide'); this.passes++; if (S.run) S.run.hidePasses = this.passes; this.danger = 3.6; g.track(this.i); g.sound.play('chime', .4, 1.1); h.cue('safe', true); if (this.passes === need) this.stat.nice++ }
    if (H.st === 'dive') { const d = dist(p.pos, H.prey!.pos); g.goal = H.prey!.pos; h.hand(d < 2.6 ? 'pounce' : 'move', true); if (d < 2.6 && dist(p.pos, H.p) < 5 && (p.airborne || p.howlT > 0 || d < 1.6)) { H.scare(); this.danger = 5; h.cue('safe', true); g.shake = .3 } }
    else if (dist(p.pos, this.L.p) > 7) { g.goal = this.L.p; h.hand('move', true) }   // 離小狼太遠，牠們看不到你趴下：先走回來
  }
  get rest() { return this.step === 'hide' && this.g.stalk && this.hawk.st !== 'dive' && dist(this.g.player.pos, this.L.p) < 7 }
  keys() { return this.step === 'hide' ? ['stalk'] : this.kids.some((k) => k.fly > 0) ? ['howl'] : [] }
  private home(k: Kid) { k.n = 1; k.st = 'watch'; k.eye = 1; this.lick(k); this.st = 0; this.hawk.off() }
  protected kid(k: Kid, dt: number) {
    const g = this.g, P = g.player, p = k.p, w = p.rig.want; w.crouch = w.sit = w.lie = w.feed = 0; p.look(null); if (p.carried || p.stun > 0) { p.wantSpeed = 0; return } k.t -= dt
    if (this.step === 'rest') { p.wantSpeed = 0; w.lie = 1; return }
    switch (k.st) {
      case 'follow': this.follow(k); break
      case 'watch': { const hide = this.step === 'hide' && P.rig.want.crouch > .5 && k.eye > .35 && dist(P.pos, p.pos) < 11; if (hide) { p.wantSpeed = 0; w.crouch = 1; w.lie = .5; k.eye = Math.max(k.eye, .5); k.fly = 0 } else this.watch(k, dt, this.step !== 'stray'); break }
      case 'try': if (k.t > 0) { p.wantSpeed = 0; p.look(P.rig.headPos); break } this.step === 'vole' ? this.catch(k) : this.over(k); break
      case 'ok': if (this.step === 'leap') { p.go(k.at, 3, .3) } else p.wantSpeed = 0; w.sit = p.speed < .3 ? 1 : 0; p.look(P.rig.headPos); break
      case 'stray': { const d = p.go(k.mark, g.guide?.easy && dist(P.pos,p.pos)<8 ? 1.5 : 3.4, .6); if (d < 1.2) { p.wantSpeed = 0; if (Math.random() < dt * 1.2) p.leap(p.yaw + rand(-1, 1), .8) } if (Math.random() < dt * .3) g.sound.at('pupcry', p.pos, .5, 1.2); break }
    }
  }
  /** 輪到牠跳：第一次常常會撞到，再來一次就過了 */
  private over(k: Kid) {
    const g = this.g, p = k.p, l = this.L, q = this.rel(p.pos), s = this.side0, dir = l.yaw + (s > 0 ? 0 : Math.PI); if (q.f * s > .9 && !p.airborne) { k.st = 'ok'; k.at = this.seat(k.slot, 2.6 * s); this.lick(k); return } if (p.airborne) return
    const at = { x: l.p.x - Math.sin(l.yaw) * s * 1.5 + Math.cos(l.yaw) * clamp(q.s, -2, 2), z: l.p.z - Math.cos(l.yaw) * s * 1.5 - Math.sin(l.yaw) * clamp(q.s, -2, 2) }; if (p.go(at, 5, .25) < .6) { const flop = !k.mark.x && k.slot === this.i % this.all; k.mark.x = 1; p.wantYaw = dir; if (Math.abs(wrap(p.yaw - dir)) > .5) { p.wantSpeed = .4; return } if (flop) { p.leap(dir, .9); k.t = 1.9; g.after(.4, () => { p.stun = .8; p.shoveX = -Math.sin(dir) * 2.4; p.shoveZ = -Math.cos(dir) * 2.4; g.sound.at('thump', p.pos, .35, 1.7); g.sound.at('pupcry', p.pos, .6, 1.2); p.rig.want.shake = 1; g.after(.9, () => (p.rig.want.shake = 0)) }) } else { p.leap(dir, 3.1); g.sound.at('whoosh', p.pos, .25, 1.6) } }
  }
  private catch(k: Kid) { const g = this.g, p = k.p; let v = this.voles.find((q) => q.who === k && !q.got); if (!v) { v = this.voles.filter((q) => !q.got && !q.who).sort((a, b) => dist(a, p.pos) - dist(b, p.pos))[0]; if (!v) { this.pop(); return } v.who = k } if (p.airborne) return; if (p.go(v, 4.6, .3) < 1.9) { v.up = 1; v.t = 2; const y = Math.atan2(v.x - p.pos.x, v.z - p.pos.z), q = v; p.leap(y, clamp(dist(v, p.pos), .8, 2)); k.t = .7; g.after(.5, () => { this.snatch(q, p); k.st = 'ok'; this.lick(k); g.food = Math.min(1, g.food + .02) }) } }
  marks() { const g = this.g; if (this.step === 'leap' || this.step === 'vole' || this.step === 'hide') for (const k of this.kids) if (k.st === 'watch' && k.n < 1) g.mark(k.p.pos, .85, '@eye', k.eye > .7 ? 'go' : 'dim'); if (this.step === 'vole') { const v = this.near(); if (v) g.mark(v, .5, '@pounce', 'go') } if (this.step === 'leap') { this.count(); if (this.nl && this.ne === this.nl) g.mark(this.L.p, 1, '@pounce', 'go') } if (this.hawk.st === 'pass' && !this.hawk.over) g.mark(this.hawk.p, this.hawk.p.y - height(this.hawk.p.x, this.hawk.p.z) + .8, '@eye', 'hot'); if (this.hawk.st === 'dive' && this.hawk.prey) g.mark(this.hawk.prey.pos, 1.1, '@warn', 'hot') }
  /** 玩累了，全部擠在你身邊睡 */
  private finale() {
    const g = this.g, p = g.player; g.clinch(); this.go('rest'); g.goal = null; g.hud.objective(''); g.note('outing'); g.sound.mood('den'); void g.hud.fade(1, .5).then(() => { g.stage.sky.set('dusk'); const c = this.L.p, y = this.L.yaw; p.place(c.x, c.z, y); this.lying = true; p.pose({ lie: 1 }); this.kids.forEach((k, i) => { k.p.place(c.x + Math.cos(y) * (.62 + i * .05) + Math.sin(y) * (.55 - i * .5), c.z - Math.sin(y) * (.62 + i * .05) + Math.cos(y) * (.55 - i * .5), y - .5 + i * .5); k.p.pose({ lie: 1 }) }); for (const m of g.mates) { m.here = false; m.place(c.x - Math.cos(y) * 1.6, c.z + Math.sin(y) * 1.6, y + .4); m.pose({ sit: 1 }) } void g.hud.fade(0, .9); if (this.T!.story) g.after(1, () => g.say('都學會了。', 3)); const a = y + 1.2; g.cine(7, orbit(() => p.pos, a, a + .7, 2.6, 3.9, .75, 40, .35), () => { this.go('over'); this.lying = false; void g.finish() }) })
  }
}

/** 浮冰：小狼被冰帶走了。一塊一塊跳過去、叼起來、跳上對岸 */
export class Drift extends Family {
  title = '浮冰'; private F = new Floes(this.g); private z0 = 0; private raft!: Floe; private lost!: Kid; private n = 0; private need = 1; private wet = 0; private moose: { c: Creature; t: number }[] = []; private side = 1; /** 這一回從哪一岸出發 */ private from = -1; private hop = 0; private inW = false; private peek = 0; private lack = 0; private aimed = 0; /** 大致往目標那邊，跳得到的是哪個方向 */ private way: { yaw: number } | null = null; private spot: ReturnType<Floes['aim']> = null; private wayT = 0; private tgt: Floe | null = null; private tx = 0; private tz = 0
  constructor(g: Game, T: Trip) { super(g); this.T = T; if (T.story) this.title = '第八章　浮冰' }
  get feat() { return this.n * 5 + (this.g.carrying ? 3 : 0) + Math.floor(this.hop / 4) }
  get escort() { const p = this.g.player.pos; return this.step === 'chase' && !this.onRiver && riverDist(p.x, p.z) < 12 }   // 站在岸上不動：帶到水邊；上了冰就要自己跳
  get nosy() { return false } cozy() { return false }
  start(cp: number) {
    const g = this.g, T = this.T!, r = rng(T.seed + 33); this.dress(T); g.snowAmt = .05; g.wind.set(.4, 0, -2); this.need = T.hard ? 3 : 2; this.n = Math.min(cp, this.need - 1); const back = this.n > 0; this.from = back ? 1 : -1; this.z0 = T.story ? -62 : -40 - r() * 60; this.side = 1; const z = this.z0, x = riverX(z) + this.from * (riverW(z) * 1.15 + 7), f = -this.from * Math.PI * .82   // 救過一隻了：從東岸接著來，跟沒離開過一樣
    g.team(g.crew(1).slice(0, 2), x, z + 6, f); for (const [i, m] of g.mates.entries()) if (i === 0) { m.here = false; const q = this.bank(z - 40, 1, 5); m.place(q.x, q.z, -1.6) } this.bring(3, x, z + 6, f); if (back) { for (let i = 0; i < this.n; i++) this.kids[(i + 1) % this.all].n = 1; for (const k of this.kids) if (k.n < 1) { const q = this.bank(z - 2 + k.slot * 1.6, -1, 4 + k.slot * .7); k.p.place(q.x, q.z, 1.6) } } this.F.open(z - 24, T.seed + 9, T.hard ? 1 : T.story ? 0 : .4); g.float(this.F); g.stage.spring.flow(1.9); this.go('shore')
    if (T.story && !cp) { const p = g.player; g.cine(5.6, (_t, k, C) => { const e = k * k * (3 - 2 * k), q = riverX(z - 6); C.pos.set(p.pos.x - 3.4 + e * 1.2, p.pos.y + 3.2 - e * 1.6, p.pos.z + 5.2 - e * 1.4); C.look.set(q - 12 * (1 - e) - 8 * e, .4, z - 26 + e * 17); C.fov = 46 + e * 5 }); g.say('河醒了。', 3) }
  }
  end() { super.end(); this.F.close(); this.g.float(null); for (const m of this.moose) m.c.remove(); this.moose = []; this.g.stage.spring.flow(0) }
  /** 岸邊的一點：s＝-1 西岸、1 東岸，out＝離水多遠 */
  private bank(z: number, s: number, out: number): P2 { const e = 1.5, k = (riverX(z + e) - riverX(z - e)) / (2 * e), L = hyp(1, k); return { x: riverX(z) + s * (riverW(z) + out) * L, z } }
  /** 該往哪裡去。人在河上又沒有直接跳得到的冰，就指跳得到的那個方向 */
  lead() { const g = this.g, p = g.player.pos; if(this.onRiver&&this.spot&&g.guide)return {x:p.x+Math.sin(this.spot.yaw)*this.spot.d,z:p.z+Math.cos(this.spot.yaw)*this.spot.d}; if (this.onRiver && !this.over && this.way) return { x: p.x + Math.sin(this.way.yaw) * 6, z: p.z + Math.cos(this.way.yaw) * 6 }; return this.step === 'chase'||this.step==='calve' ? this.lost.p.pos : this.step === 'back' ? this.shore : this.step === 'shore' ? this.bank(this.z0 - 4, this.from, 1.5) : g.goal }
  private get shore() { const p = this.g.player.pos; return this.bank(p.z - 5, this.side, 3) }
  /** 冰裂開，小狼站的那一塊漂走了 */
  private calve() {
    const g = this.g, z = g.player.pos.z - 9, k = this.kids[(this.n + 1) % this.all]; this.lost = k; this.go('calve'); const f = this.F.make(z, -this.side * .62, 1.8, 1); f.own = true; f.vz = 0; this.raft = f; const L = this.F.list; for (let i = L.length - 1; i >= 0; i--) if (hyp(L[i].x - (riverX(z) - this.side * riverW(z) * .55), L[i].z - z) < 5) L.splice(i, 1); L.unshift(f); this.F.update(0); k.st = 'hide'; k.p.place(f.x, f.z, 1.2); k.p.floe = f; g.sound.play('icebreak', .9, .9); g.shake = .5; const p = g.player; p.face(f)
    g.cine(3.6, (t, _k, C) => { C.pos.set(p.pos.x - 1.5, p.pos.y + 1.7, p.pos.z + 3.4); C.look.set(f.x, f.y + .4, f.z); C.fov = 48 - Math.min(1, t / 1.4) * 12; f.vz = -Math.min(1.15, t * .5); if (t > .9) g.once('cry' + this.n, () => g.sound.at('pupcry', k.p.pos, 1, 1.1)) }, () => { f.z = Math.min(f.z, p.pos.z - 30); f.u = -this.side * .10; f.vz = -1.9; this.go('chase'); g.sound.mood('chase') })
  }
  /** 麋鹿游過河：一頭接一頭，撞到浮冰會推開、弄斜 */
  private herd() { const g = this.g, z = g.player.pos.z - 26, E = Object.create(g.env, { ground: { value: height } }) as typeof g.env; for (let i = 0; i < 5; i++) { const c = new Creature(E, i ? 'deer' : 'stag', 'moose', i === 4 ? .95 : i ? 1.42 : 1.5), q = this.bank(z - i * 1.2, -1, 9 + i * 5.2); c.ghost = true; c.place(q.x, q.z, 1.5); g.extra.push(c); this.moose.push({ c, t: i }) } g.note('moose') }
  private swim(dt: number) {
    const g = this.g, p = g.player; for (const { c } of this.moose) { const wet = c.swim; c.wantYaw = Math.PI / 2 + .12; c.wantSpeed = wet ? 2.5 : 4; if (wet) c.pos.z -= dt * .7; for (const f of this.F.list) { const a = f.x - c.pos.x, b = f.z - c.pos.z, D = hyp(a, b), R = f.r * f.k + .7; if (D < R && !f.own) { f.z += b / (D || 1) * (R - D) * Math.min(1, dt * 7); f.u = clamp(f.u + a / (D || 1) * (R - D) * Math.min(.06, dt * 1.2), -.95, .95); f.tx = damp(f.tx, a / R * .12, 6, dt) } } const D = dist(c.pos, p.pos); if (D < 1.5 && !p.airborne && wet) { g.once('mo' + this.moose.length, () => { g.after(2, () => g.free('mo' + this.moose.length)); p.shoveX = (p.pos.x - c.pos.x) / D * 4; p.shoveZ = (p.pos.z - c.pos.z) / D * 4; g.sound.at('snort', c.pos, 1, .7); g.shake = .3 }) } if (wet && Math.random() < dt * 5) g.stage.puffs.splash(c.pos, 4, 1.5, .8) }
  }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, F = this.F; F.mid = damp(F.mid, p.pos.z - 14, 1.2, dt); F.update(dt); this.bugs(); this.swim(dt); for (const k of this.kids) if (!k.p.carried) { const q = k.p.floe as Floe | null; F.ride(k.p, dt); if (q && k.st === 'hide') { k.p.pos.x = q.x; k.p.pos.z = q.z; k.p.floe = q } }
    this.dry += dt; F.ride(p, dt); if (this.tgt && p.airborne) { const f = this.tgt, T = p.flight; p.steer(f.x + f.vx * T + this.tx, f.z + f.vz * T + this.tz) } else this.tgt = null; this.water(dt); this.scan(dt); g.goal = null; const M = g.mates[0]; if (M && !M.here) { const q = this.bank(p.pos.z - 7, this.side, 3.2); M.go(q, 7, 1); M.look(p.rig.headPos); if (M.speed < .5) M.face(p.pos) }
    switch (this.step) {
      case 'shore': { const q = this.bank(this.z0 - 4, this.from, 1.5); g.goal = q; h.objective('follow', '到河邊'); if (riverDist(p.pos.x, p.pos.z) < 5.5 || (this.st > 14 && riverDist(p.pos.x, p.pos.z) < 14)) this.calve(); break }
      case 'calve': break
      case 'chase': { const k = this.lost, d = dist(k.p.pos, p.pos); g.goal = d > 3 ? k.p.pos : null; h.objective('carry'); this.ask(this.hop < 3 || this.dry > 4); if (Math.random() < dt * .4) g.sound.at('pupcry', k.p.pos, .8, rand(1, 1.2)); { const f = this.raft, dz = p.pos.z - f.z; f.vz = -F.speed(f.u) * clamp(1 - (dz - 2) * .045, .4, 1.4)
        // 同一段久候無冰，讓載著小狼的冰靠近，最後一跳與叼起仍由玩家操作。
        if(g.guide?.easy && this.dry>3 && (p.floe || p.swim) && p.floe!==f){
          f.vz=clamp((p.pos.z-f.z)*.45,-4,2)
          f.u=damp(f.u,clamp((p.pos.x-riverX(f.z))/(riverW(f.z)*.88),-.9,.9),.8,dt)
          break
        }
        f.u = p.floe && d < 15 ? damp(f.u, clamp((p.pos.x - riverX(p.pos.z)) / riverW(p.pos.z) / .88, -.8, .8), .22, dt) : damp(f.u, this.from < 0 ? .22 : -.15, .14, dt) } break }
      case 'back': { if (g.carrying !== this.lost.p) { this.go('chase'); break } g.goal = this.shore; h.objective('home'); this.ask(this.st < 4 || this.dry > 4); if (!this.moose.length && this.st > .6) this.herd(); if (riverDist(p.pos.x, p.pos.z) > 1.2 && (p.pos.x - riverX(p.pos.z)) * this.side > 0 && !p.airborne && p.swim !== true) this.landed(); break }
      case 'safe': break
    } F.draw()
  }
  /** 掉進水裡：游得慢、會冷、被水帶著走；按一下就跳回冰上 */
  private water(dt: number) {
    const g = this.g, p = g.player, near = this.lack > 1.2 && p.floe ? this.F.toward(p.pos, this.aimed, 14) : null; if (near) near.pull = p.pos; else if (this.lack > 1.2 && p.floe) { const f = p.floe as Floe; f.u = clamp(f.u + Math.sin(this.aimed) * 1.3 * dt / riverW(f.z), -.94, .94) } const in0 = this.inW; this.inW = p.swim; if (p.swim) { if (!in0) { this.stat.hurt++; g.stage.puffs.splash(p.pos, 26, 4.5, .8); g.buzz(50); this.wet = 0; g.warmth = Math.max(.12, g.warmth - .1) } this.wet += dt; p.pos.z -= this.F.speed(0) * .8 * dt; if (Math.random() < dt * 5) g.stage.puffs.splash(p.pos, 3, 1.4, .5) }
    else if (in0 && !p.airborne) { p.rig.want.shake = 1; g.after(.8, () => (p.rig.want.shake = 0)) }
    if (!p.floe || p.airborne) return; const f = p.floe as Floe
    // 若回程一直沒有下一塊，腳下的冰會隨水流向東岸靠攏。
    if (g.guide?.easy && this.step==='back' && this.dry>2.5 && !this.over)
      f.u=clamp(f.u+this.side*2.6*dt/riverW(f.z),-.95,.95)
    if ((this.peek -= dt) < 0) { this.peek = .3; const T = this.step === 'chase' ? this.lost.p.pos : this.shore, m = g.carrying ? 5 : 5.4; this.aimed = Math.atan2(T.x - p.pos.x, T.z - p.pos.z); f.hold = !this.F.aim(p.pos, p.yaw, m, 3.2); this.lack = this.F.aim(p.pos, this.aimed, m, .95) ? 0 : this.lack + .3 } const a = p.pos.x - f.x, b = p.pos.z - f.z, d = hyp(a, b), R = f.r * f.k - .28; if (d > R) { p.pos.x = f.x + a / d * R; p.pos.z = f.z + b / d * R }   // 用走的走不出冰面；要過去就得跳
  }
  /** 掉下去的時候：浮冰上隨時可以跳，方向自動對準下一塊 */
  act(): Icon | null { const g = this.g; if (this.step === 'chase' && this.can) return 'carry'; return /^(chase|back)$/.test(this.step) && riverDist(g.player.pos.x, g.player.pos.z) < 1.4 ? 'pounce' : null }
  ready() { return this.over || (this.step === 'chase' && this.can) }
  skill() { return this.step === 'chase' && this.can ? 'carry' : 'floe' }
  private get onRiver() { const p = this.g.player.pos; return /^(chase|back)$/.test(this.step) && riverDist(p.x, p.z) < 1.4 }
  /** 四周真的沒有地方跳：等冰漂過來，這時候什麼都不催 */ get rest() { return this.onRiver && !this.over && !(this.step === 'chase' && this.can) && (this.g.player.airborne || !this.way && (!this.g.guide || !!this.g.player.floe)) }
  /** 每一步看一次：面前跳不跳得到、不行的話該轉向哪邊；剛落地就看是不是真的跳成了 */
  private scan(dt: number) {
    const g = this.g, p = g.player; if (p.airborne) { this.spot = null; this.over = false; return }
    if (!this.onRiver || (this.step === 'chase' && this.can)) { this.spot = null; this.over = false; this.way = null; return } const m = g.carrying ? 5 : 5.4, I = g.input; this.spot = this.reach(I.mag > .15 ? p.wantYaw : p.yaw, m, I.mag > .15 ? .95 : 1.3); this.over = !!this.spot
    if ((this.wayT -= dt) < 0) { this.wayT = .25; const T = this.step === 'chase' ? this.lost.p.pos : this.shore, a = Math.atan2(T.x - p.pos.x, T.z - p.pos.z); this.way = this.F.aim(p.pos, a, m, .95) || this.F.aim(p.pos, a, m, 2.2) }
    if(g.guide?.easy && this.way){
      this.spot=this.reach(this.way.yaw,m,1)
      this.over=!!this.spot
    }
    if (!this.over && this.way && I.mag < .1 && g.coax >= 3 && !g.coach.owes('move')) p.wantYaw = this.way.yaw   // 會跳了卻停很久：幫忙轉過去
  }
  private ask(now: boolean) { const g = this.g; g.hud.hand((this.step === 'chase' && this.can) || (this.over && (now || g.coach.owes('floe'))) ? 'pounce' : this.onRiver && !this.over && this.way && !g.player.airborne ? 'move' : '') }
  /** 眼前有跳得到的地方、多久沒跳了 */ private over = false; private dry = 0
  private manualHop = false
  onLand() {
    const { x, z } = this.g.player.pos
    if (this.manualHop && (this.F.at(x, z) || riverDist(x, z) >= -.35)) this.g.coach.did('floe')
    this.manualHop = false
  }
  private get can() { const p = this.g.player, d = dist(this.lost.p.pos, p.pos); return !p.airborne && (d < (this.g.guide?.easy?3.2:1.7) || (d < 2.5 && p.floe === this.raft)) }
  onAct() {
    const g = this.g, p = g.player; if (p.airborne) return; if (this.step === 'chase' && this.can) { const k = this.lost; k.st = 'follow'; k.p.floe = null; g.grab(k.p); g.note('mouth'); this.raft.own = false; this.raft.u = clamp(this.raft.u, -.8, .8); this.go('back'); return }
    const push = g.input.mag > .15, yaw = g.guide?.easy&&this.spot?this.spot.yaw:push ? p.wantYaw : g.coach.lending && this.way ? this.way.yaw : p.yaw, half = push ? .95 : 1.3, max = g.carrying ? 5 : 5.4, a = this.reach(yaw, max, half); if (!a) { g.hud.cue('eye'); return } this.manualHop = !g.coach.lending; this.hop++; this.dry = 0; const y = a.yaw, d = a.d; p.rig.yaw = y; p.wantYaw = y; p.leap(y, d); this.tgt = a.f; if (a.f) { const f = a.f, R = f.r * f.k * .34; this.tx = -Math.sin(y) * R; this.tz = -Math.cos(y) * R } g.sound.play('whoosh', .5, rand(.95, 1.1)); g.stage.puffs.splash(p.pos, 6, 1.8, .4); g.sta = Math.max(.1, g.sta - .035)
  }
  /** 先看面對的方向，沒有就放寬；掉在水裡哪一塊都行 */
  private reach(yaw: number, max: number, half: number) { const p = this.g.player, F = this.F; return F.aim(p.pos, yaw, max, half) || F.aim(p.pos, yaw, max + .5, 1.7) || (p.swim ? F.aim(p.pos, yaw, max + .5, 3.2) : null) }
  marks() { if (this.step === 'chase' && this.can) this.g.mark(this.lost.p.pos, .95, '@carry', 'hot'); else if (this.spot?.f) this.g.mark(this.spot.f, .35, '@pounce', 'go') }
  private landed() {
    const g = this.g, k = this.lost, p = g.player; g.drop(); this.n++; this.lick(k); k.n = 1; k.eye = 1; if (this.n < this.need) g.track(this.n); else g.clinch(); g.sound.mood('calm'); g.hud.cue('safe', true); if (this.n < this.need) { this.from = this.side; this.z0 = p.pos.z - 10; this.go('shore'); return }
    // 結尾：上游的冰壩垮了，整條河一次放開
    this.go('over'); g.goal = null; g.hud.objective(''); const q = { x: p.pos.x, z: p.pos.z }, M = g.mates[0]; g.after(.9, () => { g.sound.play('icebreak', 1, .5); g.shake = .8; g.stage.spring.burst(q.z + 40) }); g.cine(this.T!.story ? 7.4 : 4.6, (t, _k, C) => { const u = clamp(t / 1.2, 0, 1), rx = riverX(q.z + 6); C.pos.set(q.x + 3.4, p.pos.y + 2.3 + u * 1.3, q.z - 6.4); C.look.set(q.x + (rx - q.x) * u * .6, .4, q.z + 4 + u * 11); C.fov = 46 + u * 8; this.F.flow = 1.9 + clamp((t - 1.1) * 3, 0, 5.4); g.shake = Math.max(g.shake, t > 1 && t < 5 ? .22 : 0); p.face({ x: rx, z: q.z + 14 }); M?.face({ x: rx, z: q.z + 14 }) }, () => void g.finish()); if (this.T!.story) g.after(3.6, () => g.say('冬天漂遠了', 3.2))
  }
  protected kid(k: Kid, dt: number) { const p = k.p, w = p.rig.want; w.crouch = w.sit = w.lie = 0; p.look(null); if (p.carried) { p.wantSpeed = 0; return } if (k.st === 'hide') { p.wantSpeed = 0; w.crouch = Math.sin(this.g.env.t * 2) > .2 ? .8 : .2; p.look(this.g.player.rig.headPos); p.face(this.g.player.pos); return } if (this.step === 'shore') { this.follow(k); if (riverDist(p.pos.x, p.pos.z) < 2.4) { p.wantSpeed = 0; w.sit = 1 } return }
    const P = this.g.player, s = k.n > 0 ? this.side : -1, z = P.pos.z - 2 + k.slot * 1.6, q = this.bank(p.pos.z + clamp(z - p.pos.z, -5, 5), s, 4 + k.slot * .7); p.go(q, 6, .8); if (p.speed < .4) { w.sit = 1; p.look(P.rig.headPos) } void dt }
}

/** 兩家人：小狼跟小熊玩起來了，熊媽媽就在旁邊。牠低頭才走、抬頭就停 */
export class Sows extends Family {
  title = '兩家人'; private sow!: Creature; private cub!: Creature; private c: P2 = { x: 0, z: 0 }; private q!: Kid; private mood: 'feed' | 'rise' | 'look' | 'rush' | 'calm' = 'feed'; private mt = 3; private from: P2 = { x: 0, z: 0 }; private sus = 0; private B: Bear | null = null; private swat = 0
  constructor(g: Game, T: Trip) { super(g); this.T = T; if (T.story) this.title = '第九章　兩家人' }
  get feat() { return (this.g.carrying ? 4 : 0) + Math.round(40 - dist(this.g.player.pos, this.c)) / 8 + (this.B ? Math.round((1 - this.B.resolve) * 10) + 10 : 0) } get escort() { return !this.red && /^(sneak|back)$/.test(this.step) } get halt() { return this.red && (this.step === 'sneak' || this.step === 'back') } /** 牠抬頭時站著不動就對了，不催 */ get rest() { return this.halt && this.g.input.mag <= .1 } get pace() { return 1.3 } get nosy() { return false } cozy() { return false }
  keys() { return ['stalk'] }
  /** 母熊抬頭了 */ private get red() { return this.mood === 'rise' || this.mood === 'look' } /** 牠抬頭前你正在走：這時候停下來才算會停 */ private went = false; private cancel = 0; /** 你有沒有真的出力：下令驅趕，或撲中公熊 */ private helped = false
  private get canStop() { return this.went && this.g.input.stickCancel === this.cancel }
  onOrder(o: string, assisted = false) { if (!assisted && this.step === 'fight' && o === 'drive') this.helped = true }
  onHit(c: Creature, good: boolean) { if (this.step === 'fight' && c === this.B && good && !this.g.coach.lending) this.helped = true }
  get wary() { return this.step === 'sneak' || this.step === 'back' ? this.sus : null }
  lead() { return this.step === 'sneak' ? this.q.p.pos : this.step === 'back' ? this.from : this.step === 'fight' && this.B && !this.B.away ? this.B.pos : null }
  start(cp: number) {
    const g = this.g, T = this.T!, r = rng(T.seed + 41); this.dress(T); g.snowAmt = 0; const R = REGIONS[T.region]; const a = r() * 6.28; this.c = field(g, { x: R.x, z: R.z }, a, 14, 7, r); const y = Math.atan2(this.c.x - R.x, this.c.z - R.z) + Math.PI + (r() - .5); this.from = field(g, this.c, y, 34, 4, r); const f = Math.atan2(this.c.x - this.from.x, this.c.z - this.from.z); g.team(g.crew(), this.from.x, this.from.z, f); this.bring(3, this.from.x, this.from.z, f)
    g.stage.sky.set('morning')
    g.stage.understory?.place('thaw',this.from,f)
    this.sow = new Creature(g.env, 'bear', 'sow', 1.12); this.sow.ghost = true; this.sow.place(this.c.x + Math.sin(f) * 5, this.c.z + Math.cos(f) * 5, f + 1.4); this.cub = new Creature(g.env, 'bear', 'cub', .40); this.cub.ghost = true; this.cub.place(this.c.x + 1, this.c.z, 0); g.extra.push(this.sow, this.cub); this.q = this.kids[this.all - 1]; this.q.st = 'stray'; this.q.p.place(this.c.x - 1, this.c.z, 1.5); g.note('sow'); if (cp) { this.home(true); return } this.go('sneak'); this.mt = 4
    if (T.story) { const F = g.stage.forest, P0 = { x: g.player.pos.x, z: g.player.pos.z }, bx = this.c.x + Math.sin(f) * 3, bz = this.c.z + Math.cos(f) * 3; let o = .3, bs = 1e9; for (let i = 0; i < 25; i++) { const q = (i & 1 ? -1 : 1) * (i + 2 >> 1) * .1, x0 = P0.x - Math.sin(f + q) * 4, z0 = P0.z - Math.cos(f + q) * 4, dx = bx - x0, dz = bz - z0, L = hyp(dx, dz); let n = Math.abs(q); for (const t of F.trees) { const ex = t.x - x0, ez = t.z - z0, s = (ex * dx + ez * dz) / L; if (s > 0 && s < L + 1 && Math.abs(ex * dz - ez * dx) / L < (t.kind < 2 ? .8 + t.h * .16 : 2.3)) n += 5 } if (n < bs) { bs = n; o = q } }   // 熊前面沒有樹擋著的那一邊
      g.cine(6, (_t, k, C) => { const e = clamp(k * 1.5, 0, 1), z = e * e * (3 - 2 * e), p = g.player.pos; C.pos.set(P0.x - Math.sin(f + o) * 4, p.y + 1.5, P0.z - Math.cos(f + o) * 4); C.look.set(this.c.x + Math.sin(f) * 3 * z, height(this.c.x, this.c.z) + .8, this.c.z + Math.cos(f) * 3 * z); C.fov = 48 - z * 30 }); g.say('牠交了新朋友。', 2.6); g.after(3.1, () => g.say('熊媽媽好大', 2.8)) }
  }
  private play(a: Creature, b: Creature, s: number, dt: number) { const t = this.g.env.t * 1.1, x = this.c.x + Math.sin(t + s) * 1.5, z = this.c.z + Math.cos(t * 1.13 + s) * 1.5; a.go({ x, z }, 3, .2); if (Math.random() < dt * .8 && !a.airborne) a.leap(Math.atan2(b.pos.x - a.pos.x, b.pos.z - a.pos.z), .9) }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, S = this.sow, w = S.rig.want; this.bugs(); if (this.step !== 'over') { if (this.step !== 'fight') this.play(this.cub, this.q.p, 0, dt); else { this.cub.go({ x: S.pos.x - Math.sin(S.yaw) * 2, z: S.pos.z - Math.cos(S.yaw) * 2 }, 4, .8) } }
    if (this.step === 'sneak' || this.step === 'back') this.watchMe(dt)
    switch (this.step) {
      case 'sneak': { const d = dist(p.pos, this.q.p.pos); g.goal = this.q.p.pos; const red = this.red; h.objective(red ? 'still' : 'stalk'); h.hand(red ? (g.input.mag > .1 ? 'stop' : '') : this.act() ? 'pounce' : !g.stalk && this.st > 1 ? 'stalk' : g.stalk && (this.st < 16 || d < 6) ? 'soft' : 'move'); break }
      case 'back': { if (g.carrying !== this.q.p) { this.q.st = 'stray'; this.go('sneak'); break } const d = dist(p.pos, this.from); g.goal = this.from; const red = this.red; h.objective(red ? 'still' : 'home'); const wait = g.coach.owes('stop')
        if (d < 6 && wait && this.mood === 'feed' && g.input.mag <= .1) g.coach.wait(dt, 'stop')
        if (d < 6 && wait && this.mood === 'feed' && g.input.mag > .1) { this.mt = Math.min(this.mt, .45) }
        h.hand(red ? (g.input.mag > .1 ? 'stop' : '') : 'move', wait)
        if (d < 6 && !wait) this.home(false); break }
      case 'fight': { const B = this.B!; w.feed = 0; if (!B.away) { const d = dist(S.pos, B.pos); S.look(B.rig.headPos); this.swat -= dt; if (d > 3.4) { S.go(B.pos, 6, 2.6); w.rear = 0 } else { S.wantSpeed = 0; S.face(B.pos); w.rear = this.swat < .7 ? .9 : 0; if (this.swat < 0) { this.swat = 2.6; B.nip(S, .035); B.shoveX = Math.sin(S.yaw) * 4; B.shoveZ = Math.cos(S.yaw) * 4; g.sound.at('thump', B.pos, 1, .7); g.sound.at('roar', S.pos, .8, 1.15); g.shake = .4 } } } const did = this.helped; B.floor = !did && this.T!.story && (this.st < 25 || (g.coach.owes('drive') && g.coach.owes('pounce'))) ? .7 : 0; /* 一起趕：你也要出一次力 */ g.goal = dist(B.pos, p.pos) > 9 ? B.pos : null; h.bear('bear', B.resolve, -1); h.objective('claw', '一起趕走牠'); h.hand(g.sweet(B) ? 'pounce' : !did && this.st > 1.5 ? 'drive' : ''); if (B.away) this.peace(); break }
    }
  }
  /** 母熊：低頭吃 → 站起來 → 看一圈。看的時候動就會被發現 */
  private watchMe(dt: number) {
    const g = this.g, S = this.sow, w = S.rig.want, p = g.player, d = dist(p.pos, S.pos); this.mt -= dt; w.feed = this.mood === 'feed' ? 1 : 0; w.rear = this.mood === 'rush' ? 0 : this.mood === 'rise' || this.mood === 'look' ? .55 : 0; S.look(this.mood === 'look' ? p.rig.headPos : null)
    if (this.mood !== 'rush') { S.wantSpeed = 0; const moving = p.speed > .7 && !p.airborne, seen = this.mood === 'look' && moving && d < 40, loud = this.mood === 'feed' && p.speed > 4.4 && d < 22; this.sus = clamp(this.sus + dt * (seen ? 1.5 : loud ? .8 : -.35), 0, 1); if (this.sus >= 1) { this.went = false; this.mood = 'rush'; this.mt = 2.4; g.sound.at('roar', S.pos, 1); g.shake = .4; g.hud.cue('warn') } }
    if (this.mood === 'feed') { if (this.mt < 0) { this.cancel = g.input.stickCancel; this.went = !g.guiding && g.input.mag > .1 && p.speed > .1 && !p.airborne && p.stun <= 0; this.mood = 'rise'; this.mt = .75; g.sound.at('snort', S.pos, .9, .7); S.wantYaw = Math.atan2(p.pos.x - S.pos.x, p.pos.z - S.pos.z) } }
    else if (this.mood === 'rise') { if (this.mt < 0) { this.mood = 'look'; this.mt = rand(1.7, 2.6) } }
    else if (this.mood === 'look') { if (this.mt < 0) { if (this.sus < .3 && this.canStop && g.input.mag < .1 && p.speed < .7 && !p.airborne && p.stun <= 0) g.coach.did('stop'); this.went = false; this.mood = 'feed'; this.mt = rand(3, 4.6) } }
    else if (this.mood === 'rush') { S.go(p.pos, 10, 2.2); if (d < 3) { const a = Math.atan2(p.pos.x - this.c.x, p.pos.z - this.c.z); this.stat.hurt++; if (g.carrying) { const k = this.q; g.drop(); k.st = 'stray'; this.go('sneak') } p.shoveX = Math.sin(a) * 14; p.shoveZ = Math.cos(a) * 14; p.stun = .8; g.shake = .7; g.sound.at('thump', p.pos, .8); g.buzz(50) } if (d < 3 || this.mt < 0) { this.mood = 'calm'; this.mt = 2.4; this.sus = 0 } }
    else { S.go({ x: this.c.x + Math.sin(S.yaw) * .1 + 4, z: this.c.z }, 3.4, 1); if (this.mt < 0) { this.mood = 'feed'; this.mt = 3.4 } }
  }
  act(): Icon | null { return this.step === 'sneak' && !this.red && !this.g.carrying && dist(this.q.p.pos, this.g.player.pos) < 2.3 ? 'carry' : null }
  onAct() { const g = this.g; this.q.st = 'follow'; g.grab(this.q.p); g.note('mouth'); this.go('back') }
  private home(skip: boolean) { const g = this.g; if (!skip) { g.drop(); this.q.n = 1; this.lick(this.q); g.track(1) } else { this.q.st = 'follow'; this.q.n = 1; this.q.p.place(this.from.x + 1, this.from.z, 0) } this.go('gap'); g.goal = null; g.after(1.6, () => this.male()) }
  /** 公熊來了：牠不分熊和狼 */
  private male() {
    const g = this.g, S = this.sow, f = Math.atan2(this.c.x - this.from.x, this.c.z - this.from.z), B = (g.bear = new Bear(g.env, { x: this.cub.pos.x, z: this.cub.pos.z })); this.B = B; S.rig.want.feed = 0; B.enter(this.c.x + Math.sin(f + .7) * 26, this.c.z + Math.cos(f + .7) * 26); B.hero = null; B.resolve = this.T!.hard ? 1 : .85; B.onRoar = () => g.sound.at('roar', B.pos, 1, .85); B.onHit = (w) => { w.shoveX = Math.sin(B.yaw) * 9; w.shoveZ = Math.cos(B.yaw) * 9; w.stun = w === g.player ? .9 : 1.8; if (w === g.player) g.hit(.18, 'dodge'); else this.stat.mate++ }; B.onNip = () => g.hud.sting(); g.sound.mood('bear'); this.go('fight'); this.helped = false; g.lastOrder = null
    g.cine(3.6, (t, _k, C) => { const u = clamp(t / 1.1, 0, 1), p = g.player.pos; C.pos.set(p.x - Math.sin(f) * 3.4 + 1, p.y + 1.7, p.z - Math.cos(f) * 3.4); C.look.set(this.c.x + (B.pos.x - this.c.x) * u, height(this.c.x, this.c.z) + 1.2, this.c.z + (B.pos.z - this.c.z) * u); C.fov = 48 - u * 16; if (t > .8) g.once('mroar', () => { B.rise(1.6); g.sound.at('roar', B.pos, 1, .8); g.shake = .5 }) })
  }
  private peace() {
    const g = this.g, S = this.sow, p = g.player; g.clinch(); this.go('over'); g.hud.bear(null); g.sound.mood('calm'); g.goal = null; S.rig.want.rear = 0; const f = Math.atan2(S.pos.x - p.pos.x, S.pos.z - p.pos.z), q = { x: p.pos.x + Math.sin(f) * 5.4, z: p.pos.z + Math.cos(f) * 5.4 }; S.place(q.x, q.z, f + Math.PI); this.cub.place(q.x + Math.cos(f) * 1.2, q.z - Math.sin(f) * 1.2, f + Math.PI); S.look(p.rig.headPos); p.look(S.rig.headPos)
    g.cine(6.4, (t, _k, C) => { const a = f + 1.35, m = { x: (p.pos.x + S.pos.x) / 2, z: (p.pos.z + S.pos.z) / 2 }; C.pos.set(m.x + Math.sin(a) * (4.4 + t * .35), p.pos.y + .95, m.z + Math.cos(a) * (4.4 + t * .35)); C.look.set(m.x, p.pos.y + .8, m.z); C.fov = 48; if (t > 2.6) { S.look(null); S.wantYaw = f; S.wantSpeed = 1.7; this.cub.wantYaw = f; this.cub.wantSpeed = 2 } }, () => { p.look(null); void g.finish() }); if (this.T!.story) g.after(1.2, () => g.say('各有各的孩子。', 3))
  }
  protected kid(k: Kid, dt: number) { const p = k.p, w = p.rig.want; w.crouch = w.sit = w.lie = 0; p.look(null); if (p.carried || p.stun > 0) { p.wantSpeed = 0; return } if (k.st === 'stray') { this.play(p, this.cub, 3, dt); return } if (this.step === 'fight') { const q = { x: this.from.x + k.slot, z: this.from.z }; p.go(q, 5, .8); w.crouch = p.speed < .3 ? .8 : 0; return } const q = { x: this.from.x + k.slot * .9 - .9, z: this.from.z }; if (p.go(q, 4, .5) < 1) { p.wantSpeed = 0; w.sit = 1; p.face(this.c) } }
}

const NONE = () => {}
/** 結尾：守住新領地。趕走三路外來狼、把被叼走的小狼搶回來，最後全家一起嚎，嚎到雪退、花開 */
export class Stand extends Family {
  title = '第十章　守住新領地'; private home: P2 = P('newDen'); private wave = 0; private out = 0; private thief: Rival | null = null; private q!: Kid; private will = 1; private round = 0; private beat = new Beat(this.g, .16, .36, (e) => this.judge(e)); get rt() { return this.beat.rt } get T1() { return this.beat.T1 } private grow = 0; private t0 = SEASON[10][0]; private b0 = SEASON[10][2]; private chief: Rival | null = null; private hits = new Map<Rival, number>(); private bitT = 0
  constructor(g: Game, T: Trip) { super(g); this.T = T }
  get feat() { return this.wave * 10 + this.out + this.round + (this.g.carrying ? 4 : 0) } get escort() { return this.step === 'thief' || this.step === 'waves' } get pace() { return 9 } get nosy() { return false } cozy() { return false }
  skill() { return this.step === 'thief' && this.thief ? 'snatch' : super.skill() }
  private entry={x:0,z:0}
  lead() { return this.step==='wait'?this.entry:this.step==='snatch'?this.thief?.pos||null:this.step === 'waves' ? this.near()?.pos || null : this.step === 'thief' ? this.g.carrying ? this.home : this.thief?.pos || this.q.p.pos : null }
  private preyList: Rival[] = []
  prey() {
    const list = this.preyList
    list.length = 0
    if (this.step === 'waves' || (this.step === 'thief' && !this.g.carrying)) for (const r of this.g.rivals) if (!r.leave && !r.gone) list.push(r)
    return list
  }
  private near() { const p = this.g.player.pos; let b: Rival | null = null, m = 1e9; for (const r of this.g.rivals) if (!r.leave && !r.gone) { const d = dist(r.pos, p); if (d < m) { m = d; b = r } } return b }
  start(cp: number) {
    const g = this.g, T = this.T!, H = this.home; this.dress(T); const f = Math.atan2(PLACES.gate[0] - H.x, PLACES.gate[1] - H.z); this.entry={x:H.x+Math.sin(f-.25)*32,z:H.z+Math.cos(f-.25)*32}; g.team(g.crew(2), H.x + Math.sin(f) * 5, H.z + Math.cos(f) * 5, f); this.bring(3, H.x + Math.sin(f) * 1.5, H.z + Math.cos(f) * 1.5, f); this.q = this.kids[1] || this.kids[0]; g.sound.mood('tense'); this.wave = cp
    g.stage.sky.set('morning')
    g.stage.understory?.place('thaw',g.player.pos,f)
    if (cp >= 2) { this.call(); return } this.go('wait'); if (cp === 1) { g.after(1, () => this.steal()); return }
    g.cine(6, (t, k, C) => { const e = k * k * (3 - 2 * k), p = g.player.pos; C.pos.set(p.x - Math.sin(f - .5) * (3 + e), p.y + 1 + e * .8, p.z - Math.cos(f - .5) * (3 + e)); C.look.set(p.x + Math.sin(f) * 10, p.y + 1, p.z + Math.cos(f) * 10); C.fov = 44 + e * 6; if (t > 1.6) g.once('far', () => { g.sound.play('howl3', .5, .8, .4, 1200); for (const c of g.pals) c.look(null) }) }, () => this.spawn(2, f)); g.say('外來狼來了', 3)
  }
  private spawn(n: number, f: number) { const g = this.g; for (let i = 0; i < n; i++) { const r = new Rival(g.env, 1 + i * .03), a = f + (i - (n - 1) / 2) * .5, q = { x: this.home.x + Math.sin(a) * 32, z: this.home.z + Math.cos(a) * 32 }; r.place(q.x, q.z, a + Math.PI); r.ghost = false; this.hits.set(r, 0); g.rivals.push(r) } g.note('rival'); g.sound.mood('hunt'); this.go('waves'); this.will = 1 }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, H = this.home; this.bitT -= dt; for (let i = g.rivals.length - 1; i >= 0; i--) { const r = g.rivals[i]; if (r.leave && dist(r.pos, H) > 58) { r.remove(); g.rivals.splice(i, 1); continue } if (r === this.thief || this.step === 'duel' || this.step === 'bloom') continue; const c = r.lungeCd; r.think(dt, { center: H, player: p, will: this.will, onBite: () => { if (this.bitT > 0) return; this.bitT = 1.2; p.stun = .4; g.hit(.1, 'dodge') } }); if (c < r.lungeCd) g.evade(r.pos) }
    const foes = this.prey()
    for (const [i, m] of g.mates.entries()) { const r = this.step === 'waves' && m.stun <= 0 ? foes[i] : null; m.mind = r || /^(duel|bloom|call)$/.test(this.step) ? NONE : null; if (r) { const a = Math.atan2(m.pos.x - r.pos.x, m.pos.z - r.pos.z) + .5; m.go({ x: r.pos.x + Math.sin(a) * 2.6, z: r.pos.z + Math.cos(a) * 2.6 }, 9, .6); m.look(r.rig.headPos) } }
    switch (this.step) {
      case 'waves': { const n = this.near(), left = foes.length; g.goal = n?.pos || null; h.objective('claw', '', this.out, this.out + left); h.hand(n && this.out < 1 ? dist(n.pos, p.pos) < 5 && g.facing(n.pos, 1.15) ? 'pounce' : 'move' : ''); if (!left && this.st > 1) { this.wave++; g.track(this.wave); g.sound.play('chime', .5); this.steal() } break }
      case 'thief': this.chase(dt); break
      case 'duel': this.duel(dt); break
      case 'bloom': { this.grow += dt; const k = clamp(this.grow / 5.5, 0, 1); g.stage.spring.season(this.t0 + (1 - this.t0) * k, 1, this.b0 + (1 - this.b0) * k); break }
    }
  }
  struck(c: Creature) { const r = c as Rival, g = this.g, p = g.player; g.coach.did('pounce'); r.stun = .8; r.shoveX = Math.sin(p.yaw) * 6; r.shoveZ = Math.cos(p.yaw) * 6; g.sound.at('yelp', r.pos, .6); g.impact(r.pos, .9, true); this.onHit(r) }
  onHit(c: Creature) { const r = c as Rival, n = (this.hits.get(r) || 0) + 1; this.hits.set(r, n); if (r === this.thief) { this.g.coach.did('snatch'); this.spill(); return } if (n >= 2 && !r.leave) { r.leave = true; this.out++; this.g.sound.at('yelp', r.pos, .8); this.stat.nice += .3 } }
  onHowl(near: number) { if (this.step === 'waves') for (const r of this.g.rivals) if (dist(r.pos, this.g.player.pos) < 16 && near >= 1) { r.stun = .6; r.rig.earBack = 1 } }
  // —— 被叼走的小狼
  private steal() {
    const g = this.g, f = Math.atan2(PLACES.gate[0] - this.home.x, PLACES.gate[1] - this.home.z) + 1.2, k = this.q, r = new Rival(g.env, 1.1); this.wave = Math.max(1, this.wave); r.place(this.home.x + Math.sin(f) * 9, this.home.z + Math.cos(f) * 9, f); g.rivals.push(r); this.hits.set(r, 0); this.thief = r; k.p.carried = true; this.go('snatch'); g.goal = null; g.sound.at('pupcry', r.pos, 1); g.sound.mood('chase'); g.shake = .4
    g.cine(2.4, (t, _k, C) => { const p = g.player.pos, y = Math.atan2(r.pos.x - p.x, r.pos.z - p.z); C.pos.set(p.x - Math.sin(y) * 3.6, p.y + 1.6, p.z - Math.cos(y) * 3.6); C.look.set(r.pos.x, r.pos.y + .7, r.pos.z); C.fov = 50 - Math.min(1, t / .8) * 18; this.bear(r, k.p); r.wantYaw = f; r.wantSpeed = t > .9 ? 7 : 0 }, () => { this.go('thief'); g.player.face(r.pos); g.camYaw = Math.atan2(r.pos.x - g.player.pos.x, r.pos.z - g.player.pos.z) }); if (this.T!.story) g.say('把孩子搶回來！', 2)
  }
  /** 小狼叼在別人嘴裡 */
  private bear(r: Rival, p: Pup) { const m = r.rig.mouth, y = r.yaw; if (hyp(m.x - r.pos.x, m.z - r.pos.z) > 3) return; p.rig.yaw = y + 1.35; p.pos.x = m.x; p.pos.z = m.z; p.rig.airY = Math.max(.02, m.y - .72 * p.rig.scale + .16 - height(m.x, m.z)); p.rig.want.air = .55; p.rig.speed = 0 }
  private chase(dt: number) {
    const g = this.g, h = g.hud, p = g.player, k = this.q, r = this.thief; if (r) { const d = dist(r.pos, p.pos), H = dist(r.pos, this.home), t = clamp(this.st / 16, 0, 1); this.bear(r, k.p); const a = Math.atan2(r.pos.x - p.pos.x, r.pos.z - p.pos.z), h0 = Math.atan2(this.home.x - r.pos.x, this.home.z - r.pos.z); r.wantYaw = a + Math.sin(g.env.t * .8) * .5 + (H > 60 ? wrap(h0 - a) * clamp((H - 60) / 30, 0, 1) : 0); r.wantSpeed = (d < 16 ? 10.2 : d < 28 ? 7.6 : 4.5) * (1 - t * .32)
      if(g.guide?.easy)r.wantSpeed=Math.min(r.wantSpeed,Math.max(0,8.4-this.st*.62)); r.look(null); g.goal = r.pos; h.objective('aim'); h.hand(d < 5 && g.facing(r.pos, 1.15) ? 'pounce' : d > 6 ? 'dash' : 'move'); if (Math.random() < dt * .5) g.sound.at('pupcry', r.pos, .8, 1.1); return }
    const d = dist(p.pos, this.home); if (g.carrying) { g.goal = this.home; h.objective('home'); h.hand(''); if (d < 5.5) { g.drop(); k.st = 'watch'; this.lick(k); this.wave = 2; g.track(2); this.call() } } else { g.goal = k.p.pos; h.objective('carry', `叼起${k.p.name}`); h.hand(dist(k.p.pos, p.pos) < 2.4 ? 'pounce' : '') }
  }
  private spill() { const g = this.g, r = this.thief!, k = this.q; this.thief = null; r.leave = true; r.stun = .8; k.p.carried = false; k.p.place(r.pos.x + Math.sin(r.yaw) * 1.2, r.pos.z + Math.cos(r.yaw) * 1.2, r.yaw + 2); k.p.rig.want.air = 0; k.p.rig.airY = 0; k.p.rig.want.shake = 1; g.after(.8, () => (k.p.rig.want.shake = 0)); k.st = 'hide'; g.impact(r.pos, 1, true); this.stat.nice++; g.sound.at('pupcry', k.p.pos, .7, 1.2) }
  act(): Icon | null { return this.step === 'thief' && !this.thief && !this.g.carrying && dist(this.q.p.pos, this.g.player.pos) < 2.4 ? 'carry' : null }
  onAct() { const g = this.g; this.q.st = 'follow'; g.grab(this.q.p) }
  marks() { const g = this.g, p = g.player.pos; if (this.step === 'waves') { const n = this.near(), d = n ? dist(n.pos, p) : 99; if (n && d < 14) g.mark(n.pos, 1.25, d < 5.2 ? '@pounce' : '@aim', d < 5.2 ? 'go' : 'weak') } if (this.step === 'thief') { if (this.thief) { if (dist(this.thief.pos, p) < 5.6) g.mark(this.thief.pos, 1.35, '@pounce', 'go') } else if (!g.carrying) g.mark(this.q.p.pos, .9, '@carry', 'hot') } }
  // —— 全家一起嚎
  private call() {
    const g = this.g, H = this.home, p = g.player, f = Math.atan2(PLACES.gate[0] - H.x, PLACES.gate[1] - H.z); this.go('call'); g.goal = null; g.hud.objective(''); g.sound.mood(''); void g.hud.fade(1, .4).then(() => {
      for (const r of g.rivals) r.remove(); g.rivals = []; g.stalk = false; p.place(H.x + Math.sin(f) * 6, H.z + Math.cos(f) * 6, f); g.mates.forEach((m, i) => m.place(p.pos.x + Math.cos(f) * (i % 2 ? 1 : -1) * (1.8 + (i >> 1) * 1.7) - Math.sin(f) * .8, p.pos.z - Math.sin(f) * (i % 2 ? 1 : -1) * (1.8 + (i >> 1) * 1.7) - Math.cos(f) * .8, f)); this.kids.forEach((k, i) => { k.st = 'ok'; k.p.carried = false; k.p.rig.airY = 0; k.p.place(p.pos.x + Math.cos(f) * (i - 1) * 1.1 - Math.sin(f) * 1.7, p.pos.z - Math.sin(f) * (i - 1) * 1.1 - Math.cos(f) * 1.7, f) })
      for (let i = 0; i < 5; i++) { const sd = [0, -2.6, 2.6, -5.2, 5.2][i], D = 13 + Math.abs(sd) * .35, r = new Rival(g.env, i ? .98 + i * .02 : 1.2); r.place(p.pos.x + Math.sin(f) * D + Math.cos(f) * sd, p.pos.z + Math.cos(f) * D - Math.sin(f) * sd, f + Math.PI); g.rivals.push(r); if (!i) this.chief = r } this.will = 1; this.round = 0; this.beat.rt = -3; if (this.wave >= 3) { this.will = 0; g.camYaw = f; void g.hud.fade(0, .6); this.bloom(); return } /* 上次已經嚎贏了：接著看春天來 */ this.go('duel'); g.camYaw = f; g.sound.mood('tense'); void g.hud.fade(0, .6); g.after(1.6, () => { const c = this.chief; if (c) { c.howl(2); g.sound.howl(c, .9) } }) })
  }
  private duel(dt: number) { const g = this.g, h = g.hud; for (const r of g.rivals) { r.wantSpeed = 0; r.face(g.player.pos); r.look(g.player.rig.headPos); r.rig.headLow = .6; r.rig.tailUp = .5 } h.bear('head', this.will, -1); h.objective(this.rt < -1.2 ? 'ear' : 'howl'); this.beat.tick(dt) }
  takeHowl() { if (this.step !== 'duel') return false; if (this.rt >= 0) this.judge(this.beat.off); return true }
  /** 對準就全家跟著嚎；每一聲，雪就往後退一圈 */
  private judge(e: number) {
    const g = this.g, r = this.beat.hit(e, 2.6), good = r === 2, ok = r > 0; if (r < 0) return; this.round++; this.beat.T1 = Math.max(1.1, 1.7 - this.round * .08); if (!ok) { this.stat.miss += .5; return } this.will = clamp(this.will - (good ? .30 : .20), 0, 1); if (good) this.stat.nice += .5; g.player.howl(2.2); g.sound.howl(g.player, 1); g.buzz(good ? 30 : 14); { const W = SEASON[10], u = 1 - this.will; g.stage.spring.season(this.t0 = W[0] + u * .07, 1, this.b0 = W[2] + u * .10) }
    g.pals.forEach((m, i) => g.after(.15 + i * .14, () => { m.howl(1.8); g.sound.howl(m, .75) })); this.kids.forEach((k, i) => g.after(.5 + i * .16, () => { k.p.howl(1.4); g.sound.howl(k.p, .4) })); for (const r of g.rivals) { r.rig.earBack = 1; const a = r.yaw + Math.PI; r.shoveX = Math.sin(a) * 4; r.shoveZ = Math.cos(a) * 4 } if (this.will <= 0) this.bloom()
  }
  /** 牠們走了；太陽出來，雪一路退到山腳，河開、草綠、花開 */
  private bloom() {
    const g = this.g, p = g.player; if (this.wave < 3) { this.wave = 3; g.track(3) } this.go('bloom'); this.grow = 0; g.hud.duel(null); g.hud.bear(null); g.hud.objective(''); g.note('spring'); for (const r of g.rivals) r.leave = true; g.after(1.2, () => { g.sound.mood('spring'); g.stage.sky.set('spring', 5) }); const f = p.yaw
    g.cine(12.5, (t, k, C) => { const e = k * k * (3 - 2 * k), a = f + Math.PI * .5 + e * 1.15, d = 4.6 + e * 4.6, x = p.pos.x + Math.sin(a) * d, z = p.pos.z + Math.cos(a) * d; C.pos.set(x, Math.max(height(x, z) + .7, p.pos.y + .9 + e * 1.5), z); C.look.set(p.pos.x + Math.sin(f) * e * 9, p.pos.y + .9 + e * 1.7, p.pos.z + Math.cos(f) * e * 9); C.fov = 44 + e * 12; if (t > 5.4) for (const [i, q] of this.kids.entries()) { const s = g.env.t * 1.3 + i * 2.1; q.p.go({ x: p.pos.x + Math.sin(f) * 5 + Math.sin(s) * 3, z: p.pos.z + Math.cos(f) * 5 + Math.cos(s) * 3 }, 4.4, .2); if (Math.random() < .02) q.p.leap(q.p.yaw, 1.1) } if (t > 4) g.once('sp1', () => g.say('冬天過完了。', 2.8)); if (t > 7.6) g.once('sp2', () => g.say('我們還在。', 3)) }, () => { this.go('over'); void g.finish() })
  }
  protected kid(k: Kid, dt: number) { const g = this.g, p = k.p, w = p.rig.want; w.crouch = w.sit = w.lie = 0; p.look(null); if (p.carried || p.stun > 0 || this.step === 'bloom') { if (this.step !== 'bloom') p.wantSpeed = 0; return } if (k.st === 'hide') { p.wantSpeed = 0; w.crouch = 1; return } if (this.step === 'duel' || this.step === 'call') { p.wantSpeed = 0; if (p.howlT <= 0) w.sit = 1; return } const H = this.home, a = k.slot * 2.1, q = { x: H.x + Math.sin(a) * 1.2, z: H.z + Math.cos(a) * 1.2 }; p.go(q, 4, .5); if (p.speed < .4) { w.crouch = g.rivals.some((r) => !r.leave && dist(r.pos, p.pos) < 12) ? 1 : 0; w.sit = w.crouch ? 0 : 1 } void dt }
}
