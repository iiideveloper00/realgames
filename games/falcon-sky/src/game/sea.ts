import { Vector3 } from 'three'
import { clamp, smooth } from '../core/math'
import type { Sim } from './sim'
import type { Mission } from './missions'

// 航道沿西海外礁向北。時間表與幾何共用同一條中心線，長短交錯的洞段可連撥。
export function seaMission(cave: boolean): Mission {
  const count = cave ? 18 : 10, perfect = cave ? 11 : 5
  return {
    name: cave ? '海蝕門・落日' : '海蝕門・霧崖', sub: '側翻穿縫', sea: cave ? 2 : 1,
    mood: cave ? 'storm' : 'mist', season: 'summer', par: cave ? 165 : 90,
    reward: cave ? '衝出暮色' : '與海鷗並翼', easy: 1, reach: 3800,
    goals: [
      { id: 'clean', icon: 'wing', text: '全程無擦撞或略過', v: '0', ok: s => !s.st.miss },
      { id: 'edge', icon: 'quill', text: '準時穿縫', v: '×' + perfect, ok: s => s.st.hits >= perfect },
    ],
    steps: Array.from({ length: count + 1 }, (_, i) => ({
      id: i === count ? 'openSea' : 'slit', text: i === count ? '飛向海面' : '側翻穿縫', cp: true,
      marker: s => s.mark(s.sea!.target, i === count ? 'light' : 'quill'),
      bar: s => s.sea!.progress, run: () => false,
    })),
  }
}

export class SeaRun {
  readonly gates: number[] = []
  readonly target = new Vector3()
  readonly gull = new Vector3()
  readonly speed: number
  distance = 0
  index = 0
  roll = 0
  age = 10
  idle = 5
  elapsed = 0
  errors = 0
  skip = false
  helped = false
  reviewing = false
  rebound = 0
  private side = 1
  branch = 0
  private stamp = 0
  private slicing = false
  private get timed() { return !this.helped && this.stamp >= .37 && this.stamp <= .64 }
  private readonly ahead = new Vector3()

  constructor(readonly cave: boolean, count: number, start: number, st?: Record<string, number>) {
    this.speed = cave ? 18 : 16
    const intervals = cave ? [8, 10, 4, 9, 9, 3.8] : [8, 7, 9, 5]
    let t = 3.1
    for (let i = 0; i < count; i++) {
      this.gates.push(t * this.speed)
      t += intervals[i % intervals.length]
    }
    this.index = start
    this.branch = start % 2 ? 1 : -1
    this.distance = start ? this.gates[start - 1] + .1 : 0
    if (st && st.distance >= this.distance) {
      // 不在立翼或撞退的半途重生，至少留一次亮鍵橫撥的時間。
      this.distance = Math.min(st.distance, this.out ? this.last + 6 * this.speed : this.gates[start] - 1.04 * this.speed)
      this.branch = Math.sign(st.branch) || this.branch
      this.errors = st.errors || 0; this.elapsed = st.elapsed || 0; this.helped = !!st.helped
    }
    this.aim()
  }
  get last() { return this.gates[this.gates.length - 1] }
  get out() { return this.index === this.gates.length }
  get exitTime() { return Math.max(0, (this.distance - this.last) / this.speed) }
  get eta() { return this.out ? Infinity : (this.gates[this.index] - this.distance) / this.speed }
  get progress() { return this.out ? clamp(this.exitTime / 6) : clamp(1 - this.eta / 3) }
  get ready() { return !this.rebound && this.eta <= 1.04 && this.age > 1.1 }
  get precise() { return this.ready && this.eta >= .37 && this.eta <= .64 }
  get canSkip() { return !this.out && !this.helped && (this.elapsed >= 20 || this.errors >= 3) }
  get demo() { return !this.out && !this.helped && (this.reviewing || this.idle >= 5 || this.errors > 0) }
  // 撥向哪側，就從下一段中央的石柱哪側繞過。兩條路在窄縫前匯合。
  point(d: number, out: Vector3, fork = false) {
    const u = Math.min(d, this.last)
    const bend = this.cave ? 19 * Math.sin(u / 61) + 8 * Math.sin(u / 29) : 24 * Math.sin(u / 88)
    const a = this.gates[this.index - 1], b = this.gates[this.index]
    const offset = fork && this.cave && b - a > 130 ? this.branch * 5 * Math.sin(Math.PI * clamp((d - a) / (b - a))) ** 2 : 0
    return out.set(-2700 + bend + offset, 5.6 + 1.25 * Math.sin(u / 39) + 12 * smooth(0, 104, d - this.last), 1400 - d)
  }
  private aim() { this.point(this.gates[this.index] ?? this.last + 165, this.target) }
  pose(s: Sim, dt: number) {
    const f = s.falcon
    this.point(this.distance, f.pos, true)
    f.air.copy(this.point(this.distance + .2, this.ahead, true)).sub(f.pos).multiplyScalar(this.speed * 5)
    f.vel.copy(f.air); f.agl = f.pos.y; f.phase += dt * 22
    this.roll = this.side * smooth(0, .15, this.age) * (1 - smooth(1.06, 1.39, this.age))
    f.bank = this.roll * 1.56 + (1 - Math.abs(this.roll)) * .22 * Math.sin(this.distance / 33)
    f.load = 1 + 3 * Math.abs(this.roll); f.flapping = .34 * (1 - Math.abs(this.roll))
    const gap = 18 - 14 * clamp(this.distance / this.last) - 3.6 * smooth(0, 3, this.exitTime)
    this.point(this.distance + gap, this.gull)
    this.gull.y += (1.8 + .45 * Math.sin(s.t * 2)) * (1 - smooth(0, 3, this.exitTime))
    this.gull.x += 1.48 * smooth(0, 3, this.exitTime)
  }
  tick(s: Sim, dt: number, real: number) {
    const swipe = s.input.swipe
    s.input.swipe = 0
    this.age += dt; this.elapsed += real; this.idle += real
    if (this.canSkip && this.skip) { this.helped = true; s.st.miss++; s.emit('assist') }
    this.skip = false
    if (!this.out && !this.helped && swipe && this.age > 1.1 && !this.rebound) {
      this.side = Math.sign(swipe); this.stamp = this.eta; this.age = 0
      s.emit('roll')
      if (this.stamp > 1.04) { this.errors++; this.reviewing = true }
    }
    const old = this.distance
    if (this.rebound > 0) {
      this.rebound = Math.max(0, this.rebound - dt)
      this.distance = this.gates[this.index] - this.speed * (.18 + 2.25 * smooth(.72, 0, this.rebound))
    } else {
      if (this.helped && this.eta <= .55 && this.age > 1.1) { this.age = 0; s.emit('roll') }
      const wait = !this.out && !this.helped && (s.cruise || !s.save.cnt.m_edge || this.errors >= 2) && (this.age > 1.06 || this.stamp > 1.04)
      this.distance += this.speed * dt
      if (wait) this.distance = Math.min(this.distance, this.gates[this.index] - this.speed * .52)
    }
    this.pose(s, dt)
    s.falcon.dist += Math.max(0, this.distance - old)
    if (this.out) return this.exitTime >= 6 ? 'end' : undefined
    // 最窄處只有 0.76 m。以實際傾角投影翼展，太早攤平或沒立起來都會撞回來。
    const span = .18 + 1.12 * Math.abs(Math.cos(s.falcon.bank))
    if (this.timed && !this.slicing && !this.rebound && this.eta <= .19 && span <= .76) {
      this.slicing = true; s.slow = .85; s.emit('windCut')
    }
    if (this.rebound || this.eta > 0) return
    if (span > .76 && !this.helped) {
      this.errors++; this.rebound = .72; this.age = 10; s.st.miss++; s.emit('bump', 1)
      return
    }
    const perfect = this.timed
    if (!this.helped) {
      if (!s.save.cnt.m_edge) { s.save.cnt.m_edge = 1; s.emit('learned', 'edge') }
      if (perfect) { s.st.hits++; s.style('掠縫', 65) }
      this.idle = 0
    }
    s.emit('cleft', perfect)
    this.index++; this.branch = this.side; this.aim()
    if (this.out) s.emit('horizon', this.cave)
    this.elapsed = this.errors = 0; this.helped = this.reviewing = this.slicing = false
    return 'gate'
  }
}
