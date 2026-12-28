import { Vector3 } from 'three'
import { clamp, smooth } from '../core/math'
import type { Mission, Step } from './missions'
import type { Sim } from './sim'
import type { Pigeon } from './ai'

// 動作碼 2 是正上撥，1、3 是左上、右上。橫撥穿縫不共用判定。
export function catchMission(gale: boolean, home: Step): Mission {
  const count = gale ? 13 : 1, gold = gale ? 8 : 1
  return {
    catchRun: gale ? 2 : 1, name: gale ? '飛瀑接力' : '空中接食', sub: '翻身接住',
    mood: gale ? 'falls' : 'warm', season: gale ? 'autumn' : 'summer', wind: gale ? 8 : 4,
    look: gale ? 2 : 1, easy: .8, par: gale ? 195 : 105, reach: 3800, reward: gale ? '穿過金色水霧' : '雛鳥吃飽了',
    goals: [
      { id: 'clean', icon: 'wing', text: '全程無漏接或略過', v: '0', ok: s => !s.st.miss },
      { id: 'talon', icon: 'prey', text: '準時翻身', v: '×' + gold, ok: s => s.st.hits >= gold },
    ],
    steps: [...Array.from({ length: count }, (): Step => ({
      id: 'talon', text: '翻身接住', cp: true, marker: s => s.mark(s.airCatch!.food.p, 'prey'),
      bar: s => clamp(1 - s.airCatch!.eta / 3), run: () => false,
    })), { id: 'soarHome', text: '並翼', cp: true, carry: true, marker: s => s.mark(s.nest, 'nest'), run: () => false }, home],
  }
}
const drift = [1,-1,-1,1,-1,1,1,-1,1,-1,-1,1,-1]
export function cliffPoint(d: number, last: number, p: Vector3) {
  const climb = smooth(0, 65, d - last)
  return p.set(-1830 + 26 * Math.sin(d / 91) + 9 * Math.sin(d / 39),
    22 + 6 * Math.sin(d / 77) + 3 * Math.cos(d / 37) + climb * 16, 660 + last - d)
}
export function dropSites(count: number) {
  const sites: number[] = []
  let t = 3.6
  for (let i = 0; i < count; i++) {
    sites.push(t * 17)
    t += [10, 8, 11, 6, 12, 7, 9, 6, 11, 8, 6, 13][i] ?? 9
  }
  return sites
}

// 沿北岸向北，最後一棒之後切回原本的自由飛行與餵食。距離只在本段內回退。
export class AirCatch {
  readonly drops: number[]
  readonly food: Pigeon
  readonly speed = 17
  private aim = new Vector3()
  private base = new Vector3()
  private hand = 0
  private gold = false
  private heldTime = 0
  private idle = 5
  private errors = 0
  private wait = 0
  private retry = 0
  reviewing = false
  skip = false
  age = 10
  distance = 0
  roll = 0
  reach = 0
  index: number
  constructor(s: Sim, readonly gale: boolean, st?: Record<string, number>) {
    this.drops = dropSites(s.mission.steps.length - 2)
    this.index = s.step
    const start = this.drops[this.index - 1] ?? 0
    this.distance = clamp(st?.course ?? start, start, this.out ? this.last + 45 : this.drops[this.index] - 2.4 * this.speed)
    this.errors = st?.errors ?? 0; this.wait = st?.wait ?? 0
    this.food = s.held ?? s.spare()
    s.mate.spawn(s.falcon.pos, 'escort')
    this.pose(s, 0)
  }
  snapshot(st: Record<string, number>) {
    st.course = this.distance; st.errors = this.errors; st.wait = this.wait
  }
  get out() { return this.index >= this.drops.length }
  get last() { return this.drops[this.drops.length - 1] }
  get eta() { return this.out ? Infinity : (this.drops[this.index] - this.distance) / this.speed }
  get drift() { return this.gale && !this.out ? drift[this.index] : 0 }
  get ready() { return !this.retry && this.age > 1.32 && this.eta <= 1.02 && this.eta >= .22 }
  get precise() { return this.ready && this.heldTime < .35 && this.eta >= .44 && this.eta <= .66 }
  get demo() { return !this.out && (this.reviewing || this.idle >= 5 || this.errors > 0) }
  get canSkip() { return !this.out && !this.retry && (this.wait >= 20 || this.errors >= 3) }
  point(d: number, p: Vector3) {
    if (!this.gale) return p.set(-1660 + 20 * Math.sin(d / 95), 186 + 5 * Math.sin(d / 65), 1790 - d)
    return cliffPoint(d, this.last, p)
  }
  private pose(s: Sim, dt: number) {
    const f = s.falcon, m = s.mate, q = this.food, p = this.point(this.distance, this.base)
    const u = clamp(1 - this.eta / 1.1), since = (this.distance - (this.drops[this.index - 1] ?? -1e4)) / this.speed
    this.reach = smooth(0, .21, this.age) * (1 - smooth(1.03, 1.33, this.age))
    this.roll = (this.hand || 1) * this.reach
    f.pos.copy(p); f.pos.x += this.hand * 1.32 * this.reach
    f.air.copy(this.point(this.distance + .25, this.aim)).sub(p).multiplyScalar(this.speed * 4)
    f.vel.copy(f.air); f.agl = p.y; f.phase += dt * 21
    f.bank = this.roll * Math.PI + (1 - this.reach) * .29 * Math.sin(this.distance / 43)
    f.load = 1 + this.reach * 2.8; f.flapping = .3 * (1 - this.reach)
    // 接力時伴侶從側下方掠過，帶走同一隻獵物，再拉高到前上方放爪。
    const take = this.out ? 0 : smooth(.9, 2.1, since) * (1 - smooth(2.35, 4.7, since))
    const ease = this.out ? smooth(0, 3, since) : 0
    const side = this.index % 2 ? -1 : 1
    const sway = smooth(1.1, 1.8, this.eta) * smooth(0, .8, since) * (1 - take)
    m.p.copy(p); m.p.x += side * (.84 * take + 2.1 * ease + .8 * Math.sin(s.t) * sway)
    m.p.z -= 7 * (1 - take) - 4 * ease
    m.p.y += 3.38 - 4.12 * take - 2.36 * ease + .32 * sway * Math.sin(s.t * 2)
    m.v.copy(f.vel); m.phase += dt * 23; m.flap = .36; m.bank = side * take * .63; m.tuck = .45 * take
    const relay = this.index > 0 && since < 2.35 && !this.out
    m.talons = this.out ? 0 : relay ? take : 1 - smooth(0, .42, u)
    if (this.out) return
    q.v.copy(f.vel); q.spin = u * 2; q.st = u ? 'fall' : 'held'
    q.p.copy(m.p); q.p.y -= .23
    if (relay) q.p.lerp(this.aim.copy(f.pos).setY(f.pos.y - .24 + .48 * this.reach), 1 - smooth(1.92, 2.35, since))
    if (u) {
      q.p.z = p.z - 7 * (1 - u)
      q.p.x = p.x + this.drift * 1.32 * u * u
      q.p.y = p.y + .25 + 2.9 * (1 - u * u)
    }
  }
  tick(s: Sim, dt: number) {
    const swipe = s.input.swipe
    s.input.swipe = 0
    this.age += dt; this.idle += dt / s.scale; this.wait += dt / s.scale
    const skip = this.skip && this.canSkip
    this.skip = false
    if (this.retry > 0) {
      this.retry = Math.max(0, this.retry - dt)
      this.distance = this.drops[this.index] - 2.55 * this.speed * smooth(.85, 0, this.retry)
      this.pose(s, dt)
      return
    }
    if (swipe && !this.out && this.age > 1.32) {
      if (this.ready && swipe === this.drift + 2) {
        this.gold = this.precise; this.age = 0; this.hand = swipe - 2
        s.emit('roll')
      } else { this.errors++; s.st.miss++; this.reviewing = true; s.emit('fumble') }
    }
    const prev = this.distance
    this.distance += this.speed * dt
    // 初學者可停在落點前觀察。只有有效手勢或明確點選略過才能離開。
    if (!this.out && !skip && (s.cruise || !s.save.cnt.m_talon || this.errors >= 2) && this.age > 1.32)
      this.distance = Math.min(this.distance, this.drops[this.index] - this.speed * .55)
    if (this.distance === prev) this.heldTime += dt / s.scale
    s.falcon.dist += Math.max(0, this.distance - prev)
    this.pose(s, dt)
    if (this.out) return this.distance - this.last > 65 ? 'home' : undefined
    if (!skip && this.eta > 0) return
    const f = s.falcon, foot = this.aim.copy(f.pos).setY(f.pos.y + .25)
    if (!skip && (this.reach < .96 || foot.distanceTo(this.food.p) > .36)) {
      this.errors++; s.st.miss++; this.retry = .85; this.age = 10; s.emit('fumble')
      return
    }
    if (skip) {
      this.distance = this.drops[this.index]; s.st.miss++; s.emit('assist')
    } else {
      if (s.cruise?.automatic) s.emit('talon', false)
      else if (!s.save.cnt.m_talon) { s.save.cnt.m_talon = 1; s.emit('learned', 'talon') }
      const gold = this.gold && !s.cruise?.automatic
      if (gold) s.st.hits++
      if (!s.cruise?.automatic) s.style('接食', gold ? 120 : 45)
      s.slow = gold ? .93 : .47; s.freeze = .054
      if (!s.cruise?.automatic) s.emit('talon', gold)
      this.idle = 0
    }
    this.index++; this.heldTime = 0; this.errors = this.wait = 0; this.reviewing = false
    this.food.st = 'held'
    if (this.out) { s.held = this.food; f.carry = 1 }
    return 'caught'
  }
}
