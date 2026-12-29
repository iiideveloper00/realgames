import { Vector3 } from 'three'
import { Crossing } from './crossing'
import { Raven } from './raven'
import { Roundup } from './roundup'
import { Descent } from './descent'
import { Beat } from './beat'
import type { Game } from './game'
import { Creature, clamp, damp, dist, rand, wrap, type P2 } from './creature'
import { Mission, Elk, P, mid, orbit } from './missions'
import { Hare } from './hare'
import { Ring, type Musk } from './musk'
import { Rival } from './young'
import type { Wolf } from './pack'
import { isChorus, isRelay, rng, type Trip } from './daily'
import { adopt, member, persona, wantsLone } from './clan'
import { S } from '../core/save'
import { GORGE_LEN, REGIONS, TUNDRA, gorgeAt, gorgePt, height, riverDist } from '../render/field'
import { Avalanche } from '../render/avalanche'
import type { Icon } from '../ui/icons'
import { Chorus, Drift, Outing, Relay, Sows, Stand } from './spring'
import { hyp } from '../core/num'

const HUB: Partial<Record<string, P2>> = { pine: P('start'), home: P('newDen'), east: P('kill'), north: P('north'), meadow: { x: -92, z: 176 }, ford: { x: -58, z: 332 } }
/** 在平坦、離河夠遠的地方找一個點 */
function spot(c: P2, r: () => number, r0: number, r1: number, taken: P2[] = [], gap = 18): P2 { for (let i = 0; i < 60; i++) { const a = r() * 6.28, d = r0 + r() * (r1 - r0), q = { x: c.x + Math.sin(a) * d, z: c.z + Math.cos(a) * d }; if (riverDist(q.x, q.z) < 9 || hyp(q.x, q.z) > 362 || Math.abs(height(q.x, q.z) - height(c.x, c.z)) > d * .24 + 2 || taken.some((t) => dist(t, q) < gap)) continue; return q } return { x: c.x + 24, z: c.z + 12 * taken.length } }

/** 雪兔追獵：循著很淡的氣味找，嚇出來之後看牠轉彎的節奏撲 */
class HareHunt extends Mission {
  title = '雪兔追獵'; hares: Hare[] = []; got = 0; private held: Hare | null = null; private heldT = 0; private idle = 0; need = 3; private since = 0; private lured = false
  constructor(g: Game, T: Trip) { super(g); this.T = T }
  start(cp: number) {
    const g = this.g, T = this.T!, c = HUB[T.region]!, r = rng(T.seed + 5); this.dress(T); this.got = cp; g.team(g.crew(), c.x, c.z, r() * 6.28); const n = this.need + 2 - cp; for (let i = 0; i < n; i++) { const q = spot(c, r, 20, 58, this.hares.map((h) => h.pos)); const h = new Hare(g.env, q.x, q.z); h.onFlush = () => { g.sound.mood('hunt'); g.note('hare') }; this.hares.push(h); g.extra.push(h); this.lay(h) } this.go(cp >= this.need ? 'end' : 'track') }
  private lay(h: Hare) { const g = this.g, p = g.player.pos, a = rand(6.28), q = { x: h.pos.x + Math.sin(a) * 16, z: h.pos.z + Math.cos(a) * 16 }; g.stage.scent.lay(h.trail!, [[p.x + (h.pos.x - p.x) * .2, p.z + (h.pos.z - p.z) * .2], [(p.x + h.pos.x) / 2 + rand(-8, 8), (p.z + h.pos.z) / 2 + rand(-8, 8)], [q.x, q.z], [h.pos.x, h.pos.z]], 95, 8) }
  private nearest(running = false) {
    const p = this.g.player.pos
    let best: Hare | undefined, near = Infinity
    for (const h of this.hares) if (!h.gone && h.state !== 'caught' && (!running || h.state === 'run')) {
      const d = dist(h.pos, p)
      if (d < near) { best = h; near = d }
    }
    return best
  }
  private watchers: { w: Creature; stealth: number }[] = []
  lead() { return this.step === 'chase' ? this.g.goal : this.nearest()?.pos || null }
  get guide() { return this.step === 'track' && this.idle > 6 }
  get feat() { return this.got }
  skill() { return this.step === 'chase' ? 'hare' : super.skill() }
  get escort() { return this.step === 'chase' ? !this.g.coach.owes('hare') : this.step === 'track' && dist(this.lead() || this.g.player.pos, this.g.player.pos) > 20 }
  get pace() { return this.step === 'chase' ? 9 : 4.6 }
  cozy() { return this.step === 'track' && !this.hares.some((h) => !h.gone && h.state !== 'caught' && dist(h.pos, this.g.player.pos) < 22) }
  private preyList: Hare[] = []
  prey() {
    const list = this.preyList
    list.length = 0
    for (const h of this.hares) if (h.state !== 'caught' && !h.gone && (h.state === 'run' || dist(h.pos, this.g.player.pos) < 6)) list.push(h)
    return list
  }
  marks() { const g = this.g; for (const h of this.hares) if (h.state === 'run') { const d = dist(h.pos, g.player.pos); if (d < 14) g.mark(h.pos, .75, h.open && d < 6.5 ? '@pounce' : '@aim', h.open ? 'go' : 'weak') } }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, wolves = this.watchers, deep = 1 - p.slow;
    for (let i = 0; i <= g.mates.length; i++) {
      const w = i ? g.mates[i - 1] : p, slot = wolves[i] ||= { w, stealth: 0 }
      slot.w = w; slot.stealth = i ? g.mates[i - 1].hidden : p.rig.want.crouch
    }
    wolves.length = g.mates.length + 1
    this.since+=dt; const slack = g.guide?.easy ? clamp((this.since-3)/7,0,1) : clamp((this.since-75)/110,0,1); for (const q of this.hares) if (!q.gone) { q.slack = slack; q.think(dt, wolves, deep) }
    if (this.held) { this.heldT -= dt; this.held.hold(p.rig.mouth, p.yaw, height(p.rig.mouth.x, p.rig.mouth.z)); if (this.heldT < 0) { this.held.gone = true; this.held.a.visible = false; this.held = null } }
    const run = this.nearest(true), live = this.nearest()
    // 轉彎的空檔原本比慢一秒的手勢短。被追上時伏低，留給玩家親自撲的時間。
    if (run && g.guide?.easy && this.step === 'chase') {
      if (dist(run.pos,p.pos)<5 || this.st>8) run.wantSpeed=0
      else if (this.st>3) run.wantSpeed=Math.min(run.wantSpeed,4)
    }
    if (g.coax >= 2 && !this.lured && this.step === 'track' && live && dist(live.pos, p.pos) > 30) { this.lured = true; const q = live, a = Math.atan2(q.pos.x - p.pos.x, q.pos.z - p.pos.z); q.place(p.pos.x + Math.sin(a) * 22, p.pos.z + Math.cos(a) * 22, a); q.home = { x: q.pos.x, z: q.pos.z }; this.lay(q) }   // 太久沒找到：最近的那隻其實就在附近
    switch (this.step) {
      case 'track': { const n = live, d = n ? dist(n.pos, p.pos) : 99; this.idle += dt; g.goal = this.idle > 3.5 && n && d > 14 ? n.pos : null; h.objective(d < 15 ? 'stalk' : 'scent', '找雪兔', this.got, this.need); h.hand(d < 15 && !g.stalk ? 'stalk' : this.idle > 5 && d > 22 && !g.scentT && (!g.guide || g.coach.owes('scent')) ? 'scent' : ''); if (run) { this.go('chase'); this.idle = 0 } break }
      case 'chase': { g.goal = run ? run.pos : null; if (!run) { this.go(this.got >= this.need ? 'end' : 'track'); g.sound.mood('calm'); break } h.objective('hare', '', this.got, this.need); const d = dist(run.pos, p.pos)
        if (g.coach.key !== 'hare' && !g.inCine) g.coach.wait(dt, 'hare')
        h.hand(g.stalk ? 'dash' : d < 5.4 && run.open && g.facing(run.pos, 1.15) ? 'pounce' : d > 20 && this.st > 3 && this.st < 7 && g.lastOrder !== 'flank' ? 'flank' : 'move'); if (g.guide || g.lastOrder === 'flank' || g.lastOrder === 'ambush') this.cut(run); break }
      case 'end': if (this.st > .6) { this.go('over'); g.sound.mood('calm'); const a = p.yaw + 2.4; g.cine(4.2, orbit(() => p.pos, a, a + .8, 3.6, 4.6, .8, 40), () => void g.finish()) } break
    }
  }
  /** 同伴繞到兔子前面 */
  private cut(h: Hare) { for (const [i, m] of this.g.mates.entries()) if (!m.tired) { const a = h.yaw + (i - (this.g.mates.length - 1) / 2) * .9; m.go({ x: h.pos.x + Math.sin(a) * 11, z: h.pos.z + Math.cos(a) * 11 }, 11.5, .5); m.state = '攔截' } }
  struck(c: Creature, _rel: number, good: boolean) {
    const g = this.g, h = c as Hare; const near = dist(h.pos, g.player.pos); const ok = g.guide?.easy && near<4.5 || near < 2.1 && (good || h.sta < .3 || h.state !== 'run' || Math.random() < .34 + h.slack * .4); if (!ok) { g.coach.wait(5, 'hare'); h.dodge(g.player); this.stat.miss++; return }
    g.coach.did('hare'); g.coach.did('pounce'); this.got++; this.since = 0; this.held = h; this.heldT = 3.2; h.state = 'caught'; g.food = Math.min(1, g.food + .14); g.impact(h.pos, good ? 1.15 : .8, good); if (good) this.stat.nice++; g.sound.play('chime', .4, 1.2); g.track(this.got); this.go(this.got >= this.need ? 'end' : 'track'); this.idle = 0; if (this.got < this.need) g.sound.mood('calm')
  }
}

/** 打破方陣：麝牛不逃。引牠們衝出來，從缺口進攻，散開之後追落後的那一頭 */
class MuskHunt extends Mission {
  title = '打破方陣'; ring!: Ring; private solid = 0; private rushed = false; private side: 'left' | 'right' = 'left'; private warned = false; private told = 0; private far = 0
  private wolves: Creature[] = []
  constructor(g: Game, T: Trip) { super(g); this.T = T; if (T.story) this.title = '第五章　凍原的老牆' }
  get old() { return this.ring.old as Musk }
  pounceHint() {
    const g = this.g, p = g.player, R = this.ring
    if (R.state !== 'ring') return null
    const gap = R.gapAt(), bull = R.gap
    // 起跳至落地約半秒，回位速度 3 m/s，圓陣本身每秒最多轉動約 0.4 m。
    if (gap && bull?.act === 'back' && bull.t < .52 &&
        dist(bull.pos, gap) <= 1.4 + .4 * .52 + Math.max(3, bull.speed) * (.52 - Math.max(0, bull.t))) return false
    return !!gap && R.gap?.act !== 'warn' && dist(p.pos, gap) < 5 && (g.guide?.easy || g.facing(gap, 1.15)) && !p.airborne && p.stun <= 0 && g.sta >= .08
  }
  // 缺口是空位，不能靠一般撲擊搜尋到牛才算命中。
  private landing: (P2 & { bull: Musk }) | null = null
  act() { return this.pounceHint() ? 'pounce' as const : null }
  onAct() {
    const g = this.g, p = g.player, gap = this.ring.gapAt()
    if (!gap || !this.pounceHint()) return
    this.landing = { ...gap, bull: this.ring.gap! }
    g.pounced++; g.stalk = false; g.sta = Math.max(0, g.sta - .13)
    g.sound.play('whoosh', .45, rand(.95, 1.1))
    p.leap(Math.atan2(gap.x - p.pos.x, gap.z - p.pos.z), dist(p.pos, gap))
  }
  onLand() {
    const g = this.g, R = this.ring, p = g.player, gap = this.landing
    this.landing = null
    if (!gap || R.state !== 'ring') return
    if (R.gap !== gap.bull || !R.gapAt() || dist(p.pos, gap) > 1.8) { this.stat.miss++; g.coach.wait(6, 'gap'); return }
    g.coach.did('gap'); g.coach.did('pounce')
    R.integrity = clamp(R.integrity - .23, 0, 1); this.stat.nice++; g.impact(gap, 1.2, true)
    p.shoveX = Math.sin(p.yaw + 2.7) * 7; p.shoveZ = Math.cos(p.yaw + 2.7) * 7
    for (const q of R.walls) if (q !== R.gap) {
      q.stun = .5; q.rig.want.shake = .4; g.after(.5, () => (q.rig.want.shake = 0))
    }
  }
  lead() { return this.step === 'near' ? this.ring.c : this.step === 'ring' ? this.g.goal || this.ring.gap?.pos || this.ring.c : this.step === 'chase' ? this.old.pos : null }
  get escort() { return this.step !== 'ring' || !this.g.coach.owes('gap') } get shove() { return true }
  get feat() { return Math.round((1 - this.ring.integrity) * 8) + this.solid }
  skill() { return this.step === 'ring' ? 'gap' : super.skill() }
  start(cp: number) {
    const g = this.g, T = this.T!; this.dress(T); const c = { x: TUNDRA.x, z: TUNDRA.z }; g.team(g.crew(), c.x - 18, c.z + 18, 2.36); this.ring = new Ring(g.env, c, T.hard ? 6 : 5, T.hard ? 1.25 : T.story ? .85 : 1); g.extra.push(...this.ring.all); g.stage.scent.lay(this.ring.all[0].trail!, [[c.x - 60, c.z + 66], [c.x - 30, c.z + 24], [c.x - 6, c.z + 5]], 190, 20)
    const R = this.ring; R.onForm = () => { g.sound.mood('tundra'); g.sound.at('snort', c, 1, .75); g.note('musk') }; R.onCharge = (m, at) => { g.sound.at('growl', m.pos, .8, .6); if (at === g.player) this.side = g.evade(m.pos) }
    R.onHit = (w, m) => { const a = m.yaw; w.shoveX = Math.sin(a) * 10; w.shoveZ = Math.cos(a) * 10; w.stun = w === g.player ? 1 : 2; g.sound.at('thump', w.pos, 1, .8); g.stage.puffs.burst(w.pos, 14, 2.6, .8, .7); if (w === g.player) g.hit(.26, 'dodge'); else { this.stat.mate++; g.sound.at('yelp', w.pos, .7) } }; R.onBay = () => g.hud.cue('round')
    if (cp) { this.told = cp; R.integrity = [1, .66, .33][cp] ?? 1 } this.go('near'); if (T.story && !cp) { const a = 2.36; /* 一開場就看到牠們：鏡頭推過去，牠們聞到狼、圍成一圈 */ g.after(.7, () => R.alarm()); g.cine(5.4, (t, _k, C) => { const p = g.player.pos, u = clamp((t - .4) / 1.5, 0, 1), v = clamp((t - 3.9) / 1.4, 0, 1), z = u * u * (3 - 2 * u) * (1 - v * v * (3 - 2 * v)), D = 4.6; C.pos.set(p.x - Math.sin(a + .34) * D, p.y + 1.5 + z * 1.1, p.z - Math.cos(a + .34) * D); C.look.set(c.x, height(c.x, c.z) + 1 + (1 - z) * .6, c.z); C.fov = 50 - z * 33.5 }); g.say('沒有樹，只有風。', 3.4) }
  }
  cozy() { return this.step === 'near' && dist(this.ring.c, this.g.player.pos) > 44 }
  private preyList: Musk[] = []
  prey() {
    const R = this.ring, list = this.preyList
    list.length = 0
    if (R.state === 'flee' && this.old.alive) list.push(this.old)
    else if (R.state === 'ring') for (const m of R.all) if (m.alive) list.push(m)
    return list
  }
  marks() { const g = this.g, R = this.ring; const gp = R.gapAt(); if (R.state === 'ring' && R.focus === g.player && R.gap?.act === 'warn') g.mark(R.gap.pos, 2.1, '@warn', 'hot'); if (gp) { const hit = this.pounceHint(); g.mark(gp, 1.7, hit ? '@pounce' : '@aim', hit ? 'go' : 'weak') } if (R.state === 'flee' && this.old.alive) { const by = dist(this.old.pos, g.player.pos) < 6; g.mark(this.old.pos, 2, by ? '@pounce' : this.old.atBay ? '@round' : '@aim', by ? 'go' : 'weak') } }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, R = this.ring, D = dist(R.c, p.pos), wolves = this.wolves; wolves.length = 0; wolves.push(p); for (const m of g.mates) if (m.here) wolves.push(m); if (this.step === 'down' || this.step === 'over') { for (const m of R.all) if (m.alive) m.think(dt, wolves); return } // 首次破陣要撲進缺口，不能光靠同伴或嚎叫。
    if (this.step === 'ring' && g.coach.owes('gap')) {
      R.integrity = Math.max(.01, R.integrity)
      if (R.gap && R.gap.act !== 'warn' && g.coach.key !== 'gap') g.coach.wait(dt, 'gap')
    }
    // 讓看完手勢才按的玩家也有時間起跳與落地。
    if (g.guide?.easy && R.gap?.act==='back' && R.gap.away<2.8) R.gap.t=Math.max(.7,R.gap.t)
    R.think(dt, wolves, p)
    const gp = R.gapAt(), open = !!gp && R.gap!.act !== 'warn'; if (R.state === 'ring') for (const [i, m] of g.mates.entries()) this.circle(m, i, open ? gp! : null)
    const seg = R.integrity <= .34 ? 2 : R.integrity <= .67 ? 1 : 0
    if (this.step === 'ring' && seg > this.told) { this.told = seg; g.track(seg) }
    switch (this.step) {
      case 'near': g.goal = R.c; h.objective('musk', '靠近麝牛'); if (R.state === 'ring') this.go('ring'); break
      case 'ring': { const warn = R.gap?.act === 'warn' && R.focus === p; if (warn && !this.warned) this.side = g.evade(R.gap!.pos); this.warned = warn; g.goal = warn ? null : open ? gp : D > 13 ? R.c : null; h.bear('musk', R.integrity, -1); if (open) h.objective(this.pounceHint() ? 'pounce' : 'aim'); else if (R.gap?.act === 'warn' && R.focus === p) h.objective('dodge'); else h.objective('musk'); h.hand(warn ? this.side : open ? this.pounceHint() ? 'pounce' : 'move' : D > 13 ? 'move' : R.press > 2 && g.howlCd < 0 ? 'howl' : '', open); if (R.state === 'flee') { h.bear(null); this.go('chase'); g.sound.mood('hunt'); g.note('ring'); g.impact(p.pos, 1, false); g.shake = .6 } break }
      case 'chase': { const o = this.old, d = dist(o.pos, p.pos)
        if (g.guide?.easy && !o.atBay) {
          if (d<5 || this.st>9) o.wantSpeed=0
          else if (this.st>3) o.wantSpeed=Math.min(o.wantSpeed,4)
        }
        g.goal = d > 9 ? o.pos : null; h.objective(o.atBay ? 'round' : 'aim'); g.target = null; h.hand(d < 5.4 && g.sweet(o) ? 'pounce' : d > 9 ? 'dash' : ''); if (g.lastOrder !== 'drive') g.mates.forEach((m) => m.command('drive')); for (const [i, m] of g.mates.entries()) this.press(m, i, o); this.far = d > 70 ? this.far + dt : 0; if (this.far > 5) { this.far = 0; o.sta = Math.min(o.sta, .15) } break }
    }
  }
  /** 同伴圍著方陣繞；有缺口又下令驅趕就衝 */
  private circle(m: Wolf, i: number, gap: P2 | null) { const g = this.g, R = this.ring; if (m.stun > 0) return; const f = R.focus === m && (R.gap?.act === 'warn' || R.gap?.act === 'charge'); if (f) { const a = Math.atan2(m.pos.x - R.gap!.pos.x, m.pos.z - R.gap!.pos.z) + (i % 2 ? 1.1 : -1.1); m.go({ x: m.pos.x + Math.sin(a) * 7, z: m.pos.z + Math.cos(a) * 7 }, 11, .2); m.state = '閃開'; return }
    if (gap && g.lastOrder === 'drive' && !this.rushed) { m.go(gap, 11, .4); m.state = '衝進去'; if (dist(m.pos, gap) < 2.6) { this.rushed = true; R.integrity = clamp(R.integrity - .12, 0, 1); g.impact(gap, .7, false); g.sound.at('bark', m.pos, .8); m.leap(m.yaw + 2.6, 2.6); g.after(5, () => (this.rushed = false)) } return }
    if (g.lastOrder === 'follow' && g.mates.length) return; const pl = Math.atan2(g.player.pos.x - R.c.x, g.player.pos.z - R.c.z), n = g.mates.length, a = pl + Math.PI + (i - (n - 1) / 2) * 1.2, at = Math.atan2(m.pos.x - R.c.x, m.pos.z - R.c.z), b = at + clamp(wrap(a - at), -.6, .6), rr = 9.5 + Math.sin(g.env.t * .8 + i * 2) * 1.4; if (m.go({ x: R.c.x + Math.sin(b) * rr, z: R.c.z + Math.cos(b) * rr }, 6, .8) < 1.6) m.face(R.c); m.rig.headLow = .6; m.state = '繞圈' }
  private press(m: Wolf, i: number, o: Musk) { if (m.stun > 0) return; const s = i % 2 ? 1 : -1, a = o.atBay ? this.g.env.t * .4 + i * 2.1 : o.yaw + Math.PI + s * (.7 + i * .2), R = o.atBay ? 3.6 : 3; m.go({ x: o.pos.x + Math.sin(a) * R, z: o.pos.z + Math.cos(a) * R }, 11, .5); if (o.atBay) m.face(o.pos); m.state = m.tired ? '喘息' : '追趕' }
  onHowl(near: number) { const g = this.g, R = this.ring; if (this.step !== 'ring') return; R.integrity = clamp(R.integrity - .015 - near * .014, 0, 1); g.shake = .2; for (const m of R.walls) if (Math.random() < .5) m.rig.want.shake = .5; g.after(.6, () => R.walls.forEach((m) => (m.rig.want.shake = 0))) }
  struck(c: Creature, rel: number, _good: boolean) {
    const g = this.g, m = c as Musk, R = this.ring, p = g.player; if (R.state === 'ring') {
      g.coach.wait(6, 'gap'); this.stat.miss++; p.stun = .7; p.shoveX = Math.sin(p.yaw + 3.1) * 9; p.shoveZ = Math.cos(p.yaw + 3.1) * 9; g.hit(.14, 'round'); return
    }
    if (rel < .8) { p.stun = .8; p.shoveX = Math.sin(m.yaw) * 8; p.shoveZ = Math.cos(m.yaw) * 8; g.hit(.2, 'round') ; return } g.coach.did('pounce'); m.hits++; m.sta = Math.max(0, m.sta - .24); g.impact(m.pos, 1.1, rel > 1.9); if (rel > 1.9) this.stat.nice++; if (m.atBay) { if (++this.solid >= 2) this.down(m) } else if (m.hits >= 4) m.sta = 0
  }
  private down(m: Musk) {
    const g = this.g; this.go('down'); m.alive = false; m.atBay = false; m.rig.want.brace = 0; m.rig.want.side = 1; g.target = null; g.goal = null; g.hud.objective(''); g.ts = .45; g.sound.play('thump', .9, .6); g.stage.puffs.burst(m.pos, 40, 3.2, 1.7, .9); g.sound.mood('calm'); S.hunts++; g.food = Math.min(1, g.food + .7); g.warmth = 1; g.clinch()
    const a = g.camYaw + Math.PI; g.cine(3.4, orbit(() => m.pos, a, a + .5, 6, 8.5, 1.6, 42), () => { g.ts = 1; void g.hud.fade(1, .6).then(() => { const ring = [g.player, ...g.mates]; g.stage.sky.set('dusk'); for (const q of this.ring.all) if (q !== m) { q.gone = true; q.a.visible = false } g.mates.forEach((w) => (w.here = false)); ring.forEach((w, i) => { const b = m.yaw + 1.4 + i * 1.05; w.place(m.pos.x + Math.sin(b) * 2.3, m.pos.z + Math.cos(b) * 2.3, b + Math.PI); w.pose({ feed: i === 2 ? 0 : .9, sit: i === 2 ? 1 : 0 }) }); void g.hud.fade(0, 1.2); if (this.T!.story) g.say('老牆，倒了。', 3.5); const b = m.yaw - .9; g.cine(6, orbit(() => m.pos, b, b + .6, 6, 7.6, 1.5, 38, .7), () => { ring.forEach((w) => w.pose({})); g.mates.forEach((w) => (w.here = true)); this.go('over'); void g.finish() }) }) })
  }
}

/** 雪崩谷：先輕手輕腳上去找狼，再一路跑下來 */
class GorgeRun extends Mission {
  title = '雪崩谷'; ava!: Avalanche; noise = 0; private lost!: Wolf; private dug = 0; private zones: [number, number][] = []; private slabs: { s: number; side: number; done: boolean }[] = []; private caught = 0; gap = 40; private lastJump = 0; private fell = 0; private gone = false; private bar = false; private lv = 0; private helped = false
  constructor(g: Game, T: Trip) { super(g); this.T = T; if (T.story) this.title = '第六章　雪崩谷' }
  start(cp: number) {
    const g = this.g, T = this.T!, r = rng(T.seed + 9); this.dress(T); g.snowAmt = .2; const ids: string[] = g.crew(2), miss = ids[ids.length - 1]; const run = cp === 1, dig = cp === 2 || (!cp && !S.run?.climbing && this.stat.t > 0 && !this.stat.extra); /* 2＝已經找到牠；舊存檔記成 0，但時間已經在走 */ this.ava = new Avalanche(g.stage); const p0 = run || dig ? gorgePt(52) : gorgePt(GORGE_LEN - 4); g.team(ids.filter((i) => i !== miss), p0.x, p0.z, run ? p0.yaw : p0.yaw + Math.PI); this.lost = g.join(miss); const q = gorgePt(44, 1.5)
    for (const s of [118, 176, 236, 292, 344]) { const a = s + r() * 22 - 11, side = (r() - .5) * 5; this.ava.addLog(a, side, 11 + r() * 5) } for (let s = 92; s < GORGE_LEN - 60; s += 30 + r() * 22) this.slabs.push({ s, side: r() < .5 ? -1 : 1, done: false }); for (let s = GORGE_LEN - 95; s > 90; s -= 62 + r() * 26) this.zones.push([s - 20, s])
    if (run) { this.lost.place(p0.x + 1.5, p0.z + 1, p0.yaw); this.go('ready'); this.noise = 0; g.after(1.2, () => this.crack()) } else { this.lost.here = false; this.lost.place(q.x, q.z, 1); this.lost.rig.want.lie = 1; this.lost.a.fur.u.uSnow.value = .85; const pts: [number, number][] = []; for (let s = GORGE_LEN; s > 44; s -= 24) { const k = gorgePt(s, Math.sin(s * .05) * 3); pts.push([k.x, k.z]) } pts.push([q.x, q.z]); g.stage.scent.lay(this.lost.trail!, pts, 280, 40); this.ava.cracks(56, GORGE_LEN - 6); if (dig) { this.go('dig'); return } this.go('climb'); if (T.story) g.say(`${this.lost.p.name}昨晚沒回來。`, 3.6); g.after(T.story ? 4 : 1.2, () => g.hud.cue('hush')) }
  }
  end() { this.ava?.remove() }
  private waypoint=new Vector3()
  get pace() { return this.step === 'climb' ? 2.2 : this.step === 'run' ? 9 : 4.6 }
  /** 跳過木頭：真的從這一側到了那一側才算 */ private sides = new Map<object, number>(); skill() { return this.step === 'run' && this.ava.logs.some((l) => !l.jumped && Math.abs(l.s - this.at().s) < 6) ? 'hop' : super.skill() }
  ready() { return this.step === 'run' ? this.skill() === 'hop' : super.ready() }
  lead() {
    if(this.step==='dig')return this.lost.pos
    const q=this.g.goal || (this.step==='climb'?gorgePt(this.at().s-24):null)
    if(q && this.g.guide && q!==this.lost.pos && (this.step==='climb'||this.step==='run')){
      this.waypoint.set(q.x,0,q.z)
      this.g.stage.forest.collide(this.waypoint,1.4)
      return this.waypoint
    }
    return q
  }
  get feat(){
    return this.step==='climb'||this.step==='run'?Math.floor(this.at().s/6):Math.floor(this.dug*5)
  }
  private at() { return gorgeAt(this.g.player.pos.x, this.g.player.pos.z) }
  act(): Icon | null { return this.step === 'dig' && dist(this.g.player.pos, this.lost.pos) < 2.6 ? 'dig' : null }
  onAct() { this.dug += .22; const g = this.g, q = this.lost.pos; g.player.face(q); g.player.rig.want.feed = 1; g.player.rig.want.shake = .5; g.after(.35, () => { g.player.rig.want.shake = 0; g.player.rig.want.feed = 0 }); g.stage.puffs.burst(q, 9, 2.4, .6, .75); g.sound.at('deep' + (Math.random() < .5 ? 1 : 2), q, .8); g.buzz(12) }
  marks() { const g = this.g; if (this.step === 'dig') g.mark(this.lost.pos, .9, '@dig', 'go'); else if (this.step === 'run') { const s = this.at().s; for (const l of this.ava.logs) if (l.s > s && l.s - s < 15) { g.mark(l, 1.2, '@pounce', 'go'); break } } }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, A = this.at(); this.ava.update(dt)
    switch (this.step) {
      case 'climb': {
        const soft = this.zones.some(([a, b]) => A.s > a && A.s < b); const v = p.speed; this.noise = clamp(this.noise + dt * (v > 7.4 ? .20 : v > 4.6 ? .075 : v > 2.3 ? .012 : -.07) * (soft ? 2.1 : 1) * (this.T!.hard ? 1.3 : 1) - (v < 4.6 ? dt * .018 : 0), 0, 1); this.bar = this.noise > (this.bar ? .015 : .07); h.bear(this.bar ? 'gorge' : null, this.noise, -1); this.ava.strain(this.noise, dt); const n = gorgePt(A.s - 24); g.goal = A.s > 60 ? n : this.lost.pos
        { const loud = soft || this.noise > .55; h.objective(loud ? 'hush' : 'follow', loud ? '' : `找${this.lost.p.name}`); h.hand(loud || this.st < 6 || g.coach.owes('soft') ? 'soft' : '') } if (soft && Math.random() < dt * 5) this.dust(A.s - rand(2, 16)); if (this.noise > .5) g.once('n5', () => { g.sound.play('icecrack', .4, .5); g.hud.cue('hush'); g.after(12, () => g.free('n5')) })
        // 雪跟著量表裂開：小雪塊先滾下來，裂一次響一聲；太吵就真的崩一塊下來，在前面看得到的地方
        if (this.noise > .14 && Math.random() < dt * (1.5 + this.noise * this.noise * 16)) this.ava.crumb(A.s - rand(4, 20), Math.random() < .5 ? -1 : 1, .13 + this.noise * .13)
        { const v = this.noise > .74 ? 3 : this.noise > .48 ? 2 : this.noise > .22 ? 1 : 0; if (v > this.lv) { g.sound.at('icecrack', gorgePt(A.s - 9, (Math.random() < .5 ? -1 : 1) * 9), .45 + v * .15, 1 - v * .14, 40); g.shake = Math.max(g.shake, v * .12); g.buzz(8 + v * 8) } this.lv = v }
        if (this.noise >= 1) { this.noise = .45; this.fell++; const s = A.s - 9, side = A.d > 0 ? 1 : -1; const q = this.ava.slab(s, side, 2.2); for (let i = 0; i < 16; i++) g.after(i * .06, () => this.ava.crumb(s + rand(-5, 5), side, .3)); for (let i = 0; i < 5; i++) this.dust(s + rand(-4, 4), side); g.sound.play('icebreak', .7, .6); g.hud.cue('hush'); g.shake = .8; g.buzz([30, 40, 60]); g.after(.95, () => { if (dist(q, p.pos) < 3.6) { p.stun = .8; g.hit(.18, 'hush') } this.ava.settle(q.x, q.z, q.r) }) }
        if (dist(p.pos, this.lost.pos) < 9 && !g.coach.owes('soft')) { this.go('dig'); g.track(2); h.bear(null) } break }
      case 'dig': g.goal = this.lost.pos; h.objective('dig', '', Math.min(5, Math.round(this.dug / .22)), 5); this.lost.a.fur.u.uSnow.value = .85 * (1 - this.dug); h.hand(dist(p.pos, this.lost.pos) < 2.6 ? 'pounce' : 'move', true); if (this.dug >= 1) { g.coach.did('dig'); this.free() } break
      case 'ready': h.objective(''); break
      case 'run': {
        if (g.coach.owes('dash')) this.ava.s = Math.min(this.ava.s, A.s - 16); else if (g.coach.owes('hop') && this.ava.logs.some((l) => !l.jumped && Math.abs(l.s - A.s) < 3)) this.ava.s = Math.min(this.ava.s, A.s - 9); this.gap = A.s - this.ava.s; const hard = this.T!.hard ? .7 : 0; this.ava.speed = damp(this.ava.speed, clamp(8.6 + hard + (this.gap - 20) * .24, 6.2, 14.5), 2.2, dt); h.bear('gorge', clamp(1 - (this.gap - 3) / 38, 0, 1), -1); const n = g.guide ? gorgePt(Math.min(GORGE_LEN-12,A.s+22)) : gorgePt(Math.min(GORGE_LEN - 20, A.s + 26), A.s > GORGE_LEN - 62 ? -12 : 0); g.goal = n; h.objective(A.s > GORGE_LEN - 90 ? 'shelter' : 'dash'); { const log = !p.airborne && this.ava.logs.some((l) => !l.jumped && l.s > A.s && l.s - A.s < 5.5); h.hand(log ? 'pounce' : this.st < 5 || this.gap < 14 || g.coach.owes('dash') ? 'dash' : '') } const near = clamp(1 - (this.gap - 4) / 24, 0, 1); g.shake = Math.max(g.shake, .22 + near * .42); if (Math.random() < dt * (3 + near * 26)) this.spray(near); g.adrenaline = 1
        for (const s of this.slabs) if (!s.done && s.s - A.s < 30 && s.s > A.s + 6) { s.done = true; for (let i = 0; i < 5; i++) this.dust(s.s + rand(-2, 2), s.side); g.sound.at('icecrack', gorgePt(s.s), 1, .5, 40); g.after(.55, () => { const q = this.ava.slab(s.s, s.side); g.after(.85, () => { this.ava.settle(q.x, q.z, q.r); g.sound.at('icebreak', q, 1, .7, 30); if (dist(q, p.pos) < 3.2) { p.stun = .5; g.hit(.14, 'dodge') } }) }) }
        for (const l of this.ava.logs) for (let i = -1; i < g.mates.length; i++) { const w = i < 0 ? p : g.mates[i]; const dx = w.pos.x - l.x, dz = w.pos.z - l.z, along = dx * Math.sin(l.yaw) + dz * Math.cos(l.yaw), off = dx * Math.cos(l.yaw) - dz * Math.sin(l.yaw); if (Math.abs(along) > l.half) continue; if (w !== p) { if (Math.abs(off) < 3 && !w.airborne && w.speed > 5) w.leap(w.yaw, 5.2); continue } const sd = off > 0 ? 1 : -1, was = this.sides.get(l) || sd; this.sides.set(l, sd); if (was !== sd && w.airborne && !l.jumped) { l.jumped = true; if (!this.helped) g.coach.did('hop'); this.helped = false; g.sta = Math.min(1, g.sta + .24); this.stat.nice += .34; g.kick(5); g.sound.play('whoosh', .5, 1.3) } if (Math.abs(off) < .55 && !w.airborne) { const side = off > 0 ? 1 : -1; w.pos.x += Math.cos(l.yaw) * side * (.6 - Math.abs(off)); w.pos.z -= Math.sin(l.yaw) * side * (.6 - Math.abs(off)); if (w.speed > 5 && g.env.t - this.lastJump > 1) { this.lastJump = g.env.t; w.rig.speed = 2; w.stun = .3; g.shake = .6; g.buzz(30); if (g.coach.owes('hop')) g.sta = Math.max(g.sta, .3); /* 第一次要自己按：留力氣給牠，雪崩也等一下 */ else g.after(.42, () => { if (this.step === 'run' && !w.airborne) { this.helped = true; g.hud.press('pounce'); w.leap(gorgePt(this.at().s).yaw, 3.6) } }); g.sound.play('thump', .6); g.hud.cue('pounce') } } }
        for (const [i, m] of g.mates.entries()) { const q = gorgePt(Math.min(GORGE_LEN - 8, A.s + 5 - i * 1.5 + Math.sin(g.env.t * .7 + i) * 2), (i - (g.mates.length - 1) / 2) * 2.6); m.go(q, 12.5, .3); m.state = '快跑' }
        if (this.gap < 1.5) { this.caught++; this.ava.s = A.s - 16; this.ava.speed = 6; p.shoveX = Math.sin(gorgePt(A.s).yaw) * 9; p.shoveZ = Math.cos(gorgePt(A.s).yaw) * 9; g.hit(.34, 'dash'); g.stage.puffs.burst(p.pos, 26, 5, 1.8, .9); }
        if (A.s > GORGE_LEN - 18 || (A.s > GORGE_LEN - 40 && A.d < -9)) this.safe(); break }
    }
  }
  private dust(s: number, side = Math.random() < .5 ? -1 : 1) { const w = gorgePt(s, side * rand(9, 13)); for (let i = 0; i < 3; i++) this.g.stage.puffs.emit(w.x, height(w.x, w.z) + rand(4, 9), w.z, rand(-.5, .5), -1, rand(-.5, .5), rand(1.2, 2), .2, rand(.7, 1.2), .5, 5) }
  /** 後面湧上來的雪霧從鏡頭兩側超過去 */
  private spray(k: number) { const g = this.g, c = g.stage.cam.position, y = gorgePt(this.at().s).yaw, d = (Math.random() < .5 ? -1 : 1) * rand(2.4, 6.5); g.stage.puffs.emit(c.x + Math.cos(y) * d - Math.sin(y) * 2, c.y - rand(.2, 1.3), c.z - Math.sin(y) * d - Math.cos(y) * 2, Math.sin(y) * rand(13, 20), rand(.4, 2.4), Math.cos(y) * rand(13, 20), rand(.7, 1.3), .5, rand(1.2, 2.6), .22 + k * .42, 2) }
  private free() { const g = this.g, m = this.lost; this.go('meet'); m.rig.want.lie = 0; m.rig.want.shake = 1; g.sound.at('bark', m.pos, .5, 1.1); g.after(1, () => { m.rig.want.shake = 0; m.a.fur.u.uSnow.value = 0 }); m.face(g.player.pos); g.player.face(m.pos); const a = Math.atan2(m.pos.x - g.player.pos.x, m.pos.z - g.player.pos.z) + 1.5; g.after(.8, () => g.hud.pop(m.p.name)); g.track(1); g.cine(4.4, orbit(mid(m, g.player), a, a + .5, 3.6, 3, .75, 40), () => { m.here = true; this.crack() }) }
  /** 雪簷斷裂：鏡頭先看上面，再交還操作 */
  private crack() {
    const g = this.g; this.go('ready'); g.sound.mood('gorge'); g.sound.play('icebreak', 1, .5); g.shake = 1; g.note('r-gorge'); this.ava.start(2); this.ava.speed = 8.6; const c = gorgePt(16), y = c.yaw; const free = (s: number, d: number) => { const q = gorgePt(s, d); return Math.min(9, ...g.stage.forest.rocks.map((k) => hyp(k.x - q.x, k.z - q.z) - k.r)) }; let S0 = 58, D0 = 0, bf = -1; for (let s = 52; s <= 64; s += 2) for (const d of [-3, 0, 3]) { const f = Math.min(free(s, d), free(s + 4, d + 1.5), free(s + 7, d + 2.4)); if (f > bf + .2) { bf = f; S0 = s; D0 = d } } const st = gorgePt(S0, D0); g.player.place(st.x, st.z, st.yaw); g.mates.forEach((m, i) => { const q = gorgePt(S0 + 1.6 - i * 1.5, D0 + (i - 1) * 2.3 + (i === 1 ? -1.4 : 0)); m.place(q.x, q.z, q.yaw) }); g.after(2, () => g.hud.pop('跑！'))
    g.cine(3.6, (_t, k, C) => { const e = k * k * (3 - 2 * k); C.pos.set(st.x + Math.sin(st.yaw) * (4 + e * 3) + Math.cos(st.yaw) * 2.4, st.y + 1.1 + e * .5, st.z + Math.cos(st.yaw) * (4 + e * 3) - Math.sin(st.yaw) * 2.4); C.look.set(c.x + Math.sin(y) * 10 * e, c.y + 5 - e * 2, c.z + Math.cos(y) * 10 * e); C.fov = 40 + e * 6; g.shake = .4 + e * .5 }, () => { this.ava.s = 34; this.ava.speed = 8; this.go('run'); g.camYaw = g.player.yaw; g.shake = .6 })
  }
  private safe() {
    const g = this.g; if (this.gone) return; this.gone = true; g.clinch(); this.go('safe'); g.adrenaline = 0; g.goal = null; g.hud.bear(null); g.hud.objective(''); g.note('ava'); const e = gorgePt(GORGE_LEN - 25, -16.6), y = e.yaw; this.ava.s = GORGE_LEN - 62; this.ava.speed = 21; g.player.place(e.x + Math.sin(y) * 4.4, e.z + Math.cos(y) * 4.4, y + 2.5); g.player.rig.want.crouch = 1; g.mates.forEach((m, i) => { m.here = false; m.place(e.x + Math.sin(y) * (5.4 + i * .5) + Math.cos(y) * (i - 1) * 1.15, e.z + Math.cos(y) * (5.4 + i * .5) - Math.sin(y) * (i - 1) * 1.15, y + 2.3 + i * .3); m.rig.want.crouch = 1 }); g.sound.play('icebreak', 1, .4)
    // 鏡頭在谷口外往回看：雪浪迎面撲來 → 整個畫面被雪吞掉 → 散開後，狼群還在石頭後面
    const at = (s: number, d: number) => gorgePt(GORGE_LEN - s, d), c0 = at(9, -11.5), c1 = at(13, -13.5), l0 = at(48, -5), hy = height(c0.x, c0.z), wy = height(e.x + Math.sin(y) * 5, e.z + Math.cos(y) * 5)
    g.cine(6.6, (t, k, C) => { const q = k * k * (3 - 2 * k), w = clamp((t - 1.5) / .8, 0, 1) * clamp((4.6 - t) / 1.5, 0, 1), m = clamp((t - 2) / 1.6, 0, 1); C.pos.set(c0.x + (c1.x - c0.x) * q, hy + 1.9 - q * .4, c0.z + (c1.z - c0.z) * q); C.look.set(l0.x + (e.x + Math.sin(y) * 5 - l0.x) * m, l0.y + 3.5 + (wy + .5 - l0.y - 3.5) * m, l0.z + (e.z + Math.cos(y) * 5 - l0.z) * m); C.fov = 52 - q * 12; g.shake = t < 3.4 ? .8 : 0; g.white = w * w * .55; if (w > .1 && Math.random() < .8) this.spray(1) }, () => { g.white = 0; this.go('calm'); [g.player, ...g.mates].forEach((w, i) => { w.rig.want.crouch = 0; g.after(i * .2, () => { w.rig.want.shake = 1; g.after(1.1, () => (w.rig.want.shake = 0)) }) }); g.mates.forEach((m) => (m.here = true)); g.sound.mood('calm'); if (this.T!.story) g.say('全都出來了。', 3.4); const p = g.player, a = p.yaw + 2.5; g.cine(4.6, orbit(() => p.pos, a, a + .7, 4.4, 5.6, 1, 40), () => { this.go('over'); void g.finish() }) })
  }
}

/** 領地巡守：聞、做記號、跟外來狼群比嚎叫；偶爾遇見孤狼 */
export class Patrol extends Mission {
  progress() {
    const run = S.run
    if (!run || run.T !== this.T || run.cp !== 2) return
    if (this.step !== 'lone' || !this.lone) { delete run.lone; return }
    const p = this.g.player.pos, w = this.lone.pos
    run.lone = { trust: this.trust, t: this.st, x: w.x, z: w.z, px: p.x, pz: p.z }
    run.stat = { ...this.stat }
  }
  title = '領地巡守'; posts: P2[] = []; n = 0; read = 0; private mark = 0; private manualMark = false; will = 1; round = 0; private beat = new Beat(this.g, .14, .32, (e) => this.judge(e)); get rt() { return this.beat.rt } get T1() { return this.beat.T1 } lone: Wolf | null = null; trust = 0; private loneAt = -1; private rp: P2[] = []; private cool = 0
  constructor(g: Game, T: Trip) { super(g); this.T = T }
  start(cp: number) {
    const g = this.g, T = this.T!, R = REGIONS[T.region], c = HUB[T.region] || R, r = rng(T.seed + 3); this.dress(T); const a0 = r() * 6.28, dir = r() < .5 ? 1 : -1; for (let i = 0; i < 4; i++) { let best: P2 | null = null, bs = 1e9; for (const t of g.stage.forest.trees) { if (t.kind > 1 || t.h < 8.5) continue; const D = dist(t, c); if (D > 78 || D < 24 || riverDist(t.x, t.z) < 7 || hyp(t.x, t.z) > 376) continue;   // 不能選到走不到的世界邊緣
      const a = a0 + dir * i * 1.45, w = { x: c.x + Math.sin(a) * 50, z: c.z + Math.cos(a) * 50 }; const s = dist(t, w) + Math.abs(height(t.x, t.z) - height(c.x, c.z)) * 1.6 + (this.posts.some((q) => dist(q, t) < 30) ? 200 : 0); if (s < bs) { bs = s; best = { x: t.x, z: t.z } } } this.posts.push(best || spot(c, r, 30, 50, this.posts, 30)) }
    this.n = Math.min(cp, 3); const last = cp >= 4, s = last ? this.posts[3] : this.n ? this.posts[this.n - 1] : c; g.team(g.crew(), s.x + 2.4, s.z + 2.4, Math.atan2(this.posts[this.n].x - s.x, this.posts[this.n].z - s.z)); this.trails(); if (wantsLone() && (T.seed % 3 !== 0 || S.pack.length < 6)) this.loneAt = 1
    const saved = S.run?.lone
    if (cp === 2 && saved && S.run?.T === T) {
      g.player.place(saved.px, saved.pz, Math.atan2(saved.x-saved.px, saved.z-saved.pz))
      this.loneAt = -1; this.spawnLone()
      this.lone!.place(saved.x, saved.z, g.player.yaw + Math.PI)
      this.trust = saved.trust; this.st = saved.t
      return
    }
    if (last) { this.go('wait'); g.after(.9, () => this.spawnRivals()); return } this.go('walk')   // 四處都做完記號了：直接從對峙接著來
  }
  private trails() { const g = this.g, sc = g.stage.scent; for (let i = Math.max(1, this.n); i < 4; i++) { const a = this.posts[i - 1], b = this.posts[i]; sc.lay(sc.add('rival'), [[a.x, a.z], [(a.x + b.x) / 2 + rand(-9, 9), (a.z + b.z) / 2 + rand(-9, 9)], [b.x, b.z]], 200 - i * 40, 160 - i * 40) } }
  cozy() { return this.step === 'walk' } get pace() { return this.step === 'lone' ? 1.3 : 4.6 }
  private near() { return dist(this.g.player.pos, this.posts[this.n]) < 2.9 }
  lead() { return this.step === 'walk' ? this.posts[this.n] : this.step === 'lone' ? this.lone?.pos || null : this.step === 'fight' ? this.g.goal : null }
  get rest() { return this.mark > 0 || this.step === 'lone' && this.g.stalk && !!this.lone && dist(this.lone.pos, this.g.player.pos) < 13 }
  get feat() { return this.n * 2 + (this.read >= 1 ? 1 : 0) + this.round }
  act(): Icon | null { return this.step === 'walk' && (this.mark > 0 || this.read >= 1 && this.near()) ? 'claw' : null }
  onAct() { const g = this.g, q = this.posts[this.n], p = g.player; if (this.mark > 0) return; this.manualMark = !g.coach.lending; this.mark = 1.5; p.face(q); p.rig.want.rear = .8; g.sound.at('growl', q, .3, 1.5); for (let i = 0; i < 4; i++) g.after(.35 + i * .25, () => { g.sound.at('ice1', q, .5, .7); g.buzz(10); for (let k = 0; k < 3; k++) g.stage.puffs.emit(q.x + rand(-.4, .4), height(q.x, q.z) + rand(2.4, 4.2), q.z + rand(-.4, .4), rand(-.4, .4), -.4, rand(-.4, .4), 1.3, .15, .55, .6, 5) }) }
  marks() { const g = this.g, q = this.posts[this.n]; if (this.step === 'walk' && dist(q, g.player.pos) < 22) g.mark(q, 2, this.read >= 1 ? '@claw' : '@scent', 'go'); else if (this.step === 'lone' && this.lone && this.trust > .4) g.mark(this.lone.pos, 1.35, '@heart', 'weak') }
  private preyList: Rival[] = []
  prey() {
    const list = this.preyList
    list.length = 0
    if (this.step === 'fight') for (const r of this.g.rivals) if (!r.leave) list.push(r)
    return list
  }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, q = this.posts[this.n]; this.cool -= dt
    switch (this.step) {
      case 'walk': { const d = dist(p.pos, q); g.goal = d > 6 ? q : null; if (this.mark > 0) { h.hand(''); this.mark -= dt; p.wantSpeed = 0; h.objective('claw', '', this.n, 4); if (this.mark <= 0) { p.rig.want.rear = 0; if (!this.near()) break; if (this.manualMark) g.coach.did('claw'); g.sound.play('chime', .45); g.stage.scent.lay(g.stage.scent.add('mate'), [[q.x - 2, q.z - 2], [q.x, q.z + 1.5], [q.x + 2, q.z - 1], [q.x + 1, q.z - 3]], 3, 1); this.next() } break }
        if (this.read < 1 && d < 2.9 && g.scentT > 0) { this.read += dt / 1.1; if (this.read >= 1) g.buzz(14) } h.objective(d > 2.9 ? 'patrol' : this.read < 1 ? 'scent' : 'claw', d > 2.9 ? '巡守' : '', this.n, 4); h.hand(d < 2.9 ? (this.read < 1 ? 'scent' : 'pounce') : 'move', d >= 2.9 && d < 6); break }
      case 'lone': this.meet(dt); break
      case 'duel': this.duel(dt); break
      case 'fight': { h.bear('head', this.will, -1); h.objective('pounce')
        let nearest: Rival | undefined, d = Infinity
        for (const r of g.rivals) if (!r.leave && !r.gone) {
          const m = dist(p.pos, r.pos)
          if (m < d) { d = m; nearest = r }
        }
        g.goal = nearest?.pos || null
        h.hand(nearest ? d < 5.4 && g.facing(nearest.pos, 1.15) ? 'pounce' : 'move' : '', true)
        if (this.will <= 0) this.won(); break }
      case 'won': h.objective(''); if (this.st > 2.4) { this.go('over'); const a = p.yaw + 2.4; p.howl(3.4); g.sound.howl(p, .9); g.pals.forEach((m, i) => g.after(.8 + i * .5, () => { m.howl(2.4); g.sound.howl(m, .6) })); g.cine(5, orbit(() => p.pos, a, a + .8, 4, 6, 1, 42), () => void g.finish()) } break
    }
    for (const r of g.rivals) if (!r.gone) { if (this.step === 'fight' || r.leave) r.think(dt, { center: r.leave ? p.pos : q, player: p, will: this.will, onBite: () => { p.stun = .5; g.hit(.13, 'dodge') } }) }
  }
  private next() { const g = this.g; this.read = 0; this.n++; if (this.n === 1 + 1 && this.loneAt === 1) { this.loneAt = -1; this.spawnLone(); g.track(this.n); return } if (this.n >= 4) { this.n = 3; g.track(4); this.spawnRivals(); return } g.track(this.n) }
  // —— 孤狼：慢慢靠近、停下來、壓低身子
  private spawnLone() { const g = this.g, p = g.player, k = S.pack.filter((m) => m.from === 'lone').length; const a = rand(6.28), q = spot(p.pos, Math.random, 17, 22); void a; const ps = persona({ id: 'l' + k, name: '孤狼', coat: ['ash', 'mist', 'white'][k % 3], stage: 2, grow: 60, gift: null, from: 'lone', trips: 0 }); const w = g.stranger(ps); w.place(q.x, q.z, 0); w.face(p.pos); this.lone = w; g.stage.scent.remove(w.trail); w.scent('lone'); g.note('lone'); this.go('lone'); g.mates.forEach((m) => m.command('follow')) }
  private meet(dt: number) {
    const g = this.g, h = g.hud, p = g.player, w = this.lone!, d = dist(p.pos, w.pos), low = p.rig.want.crouch > .5 || p.rig.want.lie > .5, v = p.speed; let k = 0; if (d < 15 && v < 2.6) k = d < 4 ? (v < .4 ? .05 : -.2) : low && v < .4 ? .16 : v < .4 ? .09 : .035; if (v > 4.4 && d < 22) k = -.32; if (g.player.howlT > 0 && d < 20) k = -.4; const win = low && g.stalk && v < .4 && g.input.mag < .1 && d < 13
    this.trust = clamp(this.trust + k * dt, 0, win || !g.coach.owes('stalk') ? 1 : .95); w.look(p.rig.headPos); w.rig.earBack = k < 0 ? 1 : .3; w.rig.tailUp = k < 0 ? 0 : this.trust * .5
    if (k < -.1) { const a = Math.atan2(w.pos.x - p.pos.x, w.pos.z - p.pos.z); w.go({ x: w.pos.x + Math.sin(a) * 6, z: w.pos.z + Math.cos(a) * 6 }, 5.5, .3) } else if (this.trust > .45 && d > 4.2) w.go(p.pos, .9 + this.trust, 3.6); else { w.wantSpeed = 0; w.face(p.pos) } g.goal = d > 4 ? w.pos : null; h.bear('heart', this.trust, -1); h.objective(k < 0 ? 'hush' : 'heart'); h.hand(d >= 13 ? 'soft' : !g.stalk ? 'stalk' : g.input.mag > .1 ? 'stop' : '')
    if (this.trust >= 1) { h.bear(null); this.go('join'); g.stalk = false; const a = Math.atan2(w.pos.x - p.pos.x, w.pos.z - p.pos.z) + 1.5; w.go(p.pos, 1.2, 1.2); const m = adopt(); w.p = persona(member(m.id)!); w.here = true; g.track(this.n); g.sound.play('chime', .6); g.after(1.4, () => g.hud.pop(m.name)); g.cine(5.4, orbit(mid(w, p), a, a + .5, 3.4, 3, .75, 40), () => { this.go('walk'); g.track(this.n) }) } else if (this.st > 75 || d > 60) { h.bear(null); w.here = false; this.go('walk'); g.track(this.n); const q = { x: w.pos.x * 2 - p.pos.x, z: w.pos.z * 2 - p.pos.z }; w.go(q, 7, .2); g.after(8, () => { w.gone = true }) } }
  // —— 嚎叫對決：圈縮到底的那一刻按「嚎」
  private spawnRivals() { const g = this.g, p = g.player.pos, q = p; let a = 0, best = 1e9; const a0 = Math.atan2(this.posts[3].x - p.x, this.posts[3].z - p.z); for (let i = 0; i < 28; i++) { const b = a0 + (i % 2 ? 1 : -1) * i * .112, x = p.x + Math.sin(b) * 13, z = p.z + Math.cos(b) * 13, n = g.stage.forest.between(p.x, p.z, x, z) + Math.abs(height(x, z) - p.y) * .3 + i * .02 + (riverDist(x, z) < 5 ? 5 : 0); if (n < best) { best = n; a = b } }   // 挑一個看得清楚彼此的方向
    for (let i = 0; i < 3; i++) { const r = new Rival(g.env, 1 + i * .03), sd = [0, -2.4, 2.4][i], at = { x: q.x + Math.sin(a) * (12.5 + Math.abs(sd) * .4) + Math.cos(a) * sd, z: q.z + Math.cos(a) * (12.5 + Math.abs(sd) * .4) - Math.sin(a) * sd }; r.place(at.x, at.z, a + Math.PI); this.rp.push(at); g.rivals.push(r) } g.sound.mood('tense'); g.note('rival'); this.go('duel'); this.round = 0; this.beat.rt = -3.2; const c = g.rivals[0]; const y = Math.atan2(c.pos.x - g.player.pos.x, c.pos.z - g.player.pos.z); g.camYaw = y; g.after(2, () => { c.howl(2); g.sound.howl(c, .9) }) }
  private duel(dt: number) {
    const g = this.g, h = g.hud, p = g.player, lead = g.rivals[0]; g.goal = null; h.bear('head', this.will, -1); h.objective(this.rt < -1.2 ? 'ear' : 'howl'); for (const [i, r] of g.rivals.entries()) { if (r.leave) continue; void i; r.wantSpeed = 0; r.face(p.pos); r.look(p.rig.headPos); r.rig.headLow = .3; r.rig.tailUp = this.will } g.stage.look2 = lead.pos
    this.beat.tick(dt); if (this.step !== 'duel') return   // 第一次：圈縮到剛好就停住，手指按下去的那一刻就是該按的時候
    if (this.will <= 0) { this.won(); return } if (this.round >= 7 && this.rt < 0) { h.duel(null); this.go('fight'); g.mates.forEach((m) => m.command('drive')) }
  }
  takeHowl() { if (this.step !== 'duel') return false; if (this.rt >= 0) this.judge(this.beat.off); return true }
  private judge(e: number) { const g = this.g, r = this.beat.hit(e, 2.9), good = r === 2, ok = r > 0; if (r < 0) return; this.round++; this.beat.T1 = Math.max(1.05, 1.7 - this.round * .1); if (ok) { g.player.howl(2.2); g.sound.howl(g.player, 1); const n = g.pals.length; this.will = clamp(this.will - (good ? .25 : .13) - n * .012, 0, 1); if (good) this.stat.nice += .5; g.buzz(good ? 30 : 14); g.pals.forEach((m, i) => g.after((good ? .15 : .35) + i * (good ? .12 : .4), () => { m.howl(1.8); g.sound.howl(m, .75) })); g.rivals.forEach((r) => { r.rig.earBack = 1; if (good) { r.shoveX = Math.sin(r.yaw + Math.PI) * 3; r.shoveZ = Math.cos(r.yaw + Math.PI) * 3 } }) } else { this.stat.miss += .5; this.will = clamp(this.will + .05, 0, 1); } if (this.will > 0) g.after(1.6, () => { const r = g.rivals[this.round % 3]; if (r && !r.leave && this.step === 'duel') { r.howl(1.4); g.sound.howl(r, .7) } }) }
  private won() { const g = this.g; g.clinch(); g.hud.duel(null); g.hud.bear(null); g.rivals.forEach((r) => (r.leave = true)); g.sound.mood('calm'); g.note('duel'); this.go('won') }
  onHowl(near: number) { if (this.step === 'fight') { this.will = clamp(this.will - .08 - near * .08, 0, 1); this.g.rivals.forEach((r) => (r.stun = .5)) } }
  struck(c: Creature) { const r = c as Rival, g = this.g, p = g.player; g.coach.did('pounce'); r.stun = .7; r.shoveX = Math.sin(p.yaw) * 6; r.shoveZ = Math.cos(p.yaw) * 6; g.sound.at('yelp', r.pos, .6); g.impact(r.pos, .9, false); this.will = clamp(this.will - .2, 0, 1) }
}
export const trip = (g: Game, T: Trip): Mission => (T.type==='ford'||T.type==='haven' ? new Crossing(g,T) : T.type === 'raven' ? new Raven(g, T) : T.type === 'herding' || T.type === 'pass' ? new Roundup(g, T) : T.type === 'ski' || T.type === 'rush' ? new Descent(g, T) : isChorus(T) ? new Chorus(g, T) : isRelay(T) ? new Relay(g, T) : T.type === 'cub' ? new Outing(g, T) : T.type === 'floe' ? new Drift(g, T) : T.type === 'sow' ? new Sows(g, T) : T.type === 'stand' ? new Stand(g, T) : T.type === 'hare' ? new HareHunt(g, T) : T.type === 'elk' ? new Elk(g, T) : T.type === 'musk' ? new MuskHunt(g, T) : T.type === 'gorge' ? new GorgeRun(g, T) : new Patrol(g, T))
