import { clamp, damp, smooth } from './config'

export const isSalvage = (m: number) => m === 12 || m === 13

/** 繫纜後潛艇隨重物上升。只記安全的位置，不把按住狀態或碰撞瞬間帶到下一次。 */
export class Hoist {
  readonly n: number
  readonly depth: number
  readonly gas = [0, 0, 0]
  readonly held = [false, false, false]
  private duration = [0, 0, 0]
  attached = 0
  tested = 0
  locks = 0
  time = 0
  y: number
  speed = 0
  x = 0
  tilt = 0
  current = 0
  hits = 0
  flips = 0
  tumble = 0
  warning = 0
  private nextRock = 0
  private since = 0
  private best = 0
  private bad = 0
  assisted = false
  finale = 0
  constructor(readonly section: boolean, ck = '') {
    this.n = section ? 3 : 2
    this.depth = section ? 426 : 168
    this.y = -this.depth
    if (ck.startsWith('lift:')) {
      const [,n,a,t,y,time,h,f,aid,...gas] = ck.split(':').map(Number)
      if (n === this.n && a <= n && t <= a && gas.length === n && gas.every(v => v >= 0 && v <= 100)) {
        this.attached = a; this.tested = t
        this.time = time / 10; this.hits = h; this.flips = f; this.assisted = !!aid
        if (t === n) {
          this.y = -clamp(y / 10, 6, this.depth)
          if (!y) this.finale = .001
        }
        for (let i = 0; i < n; i++) this.gas[i] = gas[i] / 100
      }
    }
    this.best = this.y
  }
  checkpoint() {
    // 水深 0 表示已破浪。重播動畫時從破浪那一刻計時，避免重複扣秒、再受撞擊。
    return ['lift', this.n, this.attached, this.tested, this.finale ? 0 : Math.round(-this.y*10),
      Math.round((this.time-this.finale)*10), this.hits, this.flips, +this.assisted,
      ...this.gas.slice(0,this.n).map(v => Math.round(v*100))].join(':')
  }
  get rigging() { return this.attached < this.n }
  get running() { return this.tested === this.n }
  get help() { return !this.assisted && !this.finale && (this.since >= 35 || this.bad >= 5) }
  get wall() { return (this.section ? 3 : 2.5) + .55 * Math.sin(this.y * .16) }
  get cue() {
    if (this.rigging) return this.attached
    if (!this.running) return this.tested
    // 流向右時多充右袋，讓船首抬高，往左修正。
    const bias = clamp(this.x * .066 + this.current * .089, -.14, .14)
    let low = 2, id = 0
    for (let i = 0; i < this.n; i++) {
      const v = this.gas[i] - (i === 0 ? -bias : i === this.n-1 ? bias : 0)
      if (v < low) { id = i; low = v }
    }
    return id
  }
  get brake() { return this.warning > 0 && this.warning < 4.1 }
  get target() {
    if (!this.running) return .57
    // 落石後可能只剩殘氣。分兩次補，避免照手勢先把單邊灌滿反而翻船。
    return Math.min(.71, Math.min(this.gas[0],this.gas[this.n-1])+.38)
  }
  get release() {
    if (this.rigging) return -1
    for (let i = 0; i < this.n; i++) if (this.held[i] && (this.brake || this.gas[i] >= this.target)) return i
    return -1
  }
  hook() {
    if (!this.rigging || this.locks || this.assisted) return
    this.locks = .86
  }
  press(i: number) {
    if (this.rigging || this.assisted || this.finale || this.held[i] || i < 0 || i >= this.n) return
    if (!this.running && i !== this.tested) { this.bad++; return }
    // 校準被打斷後，留足重新長按 .48 秒的充氣空間，才會亮起放手示範。
    if (!this.running) this.gas[i] = Math.min(this.gas[i], .3)
    this.held[i] = true; this.duration[i] = 0
  }
  up(i: number) {
    if (!this.held[i]) return false
    this.held[i] = false
    if (!this.running && i === this.tested) {
      if (this.duration[i] >= .48 && this.gas[i] >= .52 && this.gas[i] <= .82) {
        this.tested++; this.progress()
        return true
      }
      this.bad++
      if (this.gas[i] > .82) this.gas[i] = .21 // 過壓安全閥跳開，下一次能重新長按
    }
    return false
  }
  cancel() { this.held.fill(false); this.duration.fill(0) }
  assist() {
    if (!this.help) return
    this.assisted = true; this.cancel()
  }
  private progress() { this.since = this.bad = 0; this.best = this.y }
  private impact(flip: boolean) {
    if (flip) this.flips++
    else this.hits++
    this.tumble = flip ? 1.6 : .85
    this.speed = -1.4
    this.cancel()
    for (let i = 0; i < this.n; i++) this.gas[i] *= .56
  }
  advance(dt: number) {
    this.time += dt
    if (this.finale) {
      this.finale += dt
      const t = this.finale
      this.y = -6 + smooth(0, 1.35, t) * 7 + Math.sin(Math.max(0,t-1.35)*4) * Math.exp(-Math.max(0,t-1.35)*1.35) * (this.section ? 4 : 1.8)
      this.tilt = .08 * Math.sin(t*4)
      return
    }
    this.since += dt
    if (this.rigging) {
      if (this.assisted && !this.locks) this.locks = .86
      if (this.locks && (this.locks = Math.max(0,this.locks-dt)) === 0) { this.attached++; this.progress() }
      return
    }
    if (this.assisted) this.tested = this.n
    let total = 0, peak = 0
    for (let i = 0; i < this.n; i++) {
      if (this.held[i]) this.duration[i] += dt
      const v = this.gas[i]
      // 初次校準時已驗過的袋子關閥保壓，起浮後每個閥都要自己控制。
      // 袋內外壓差變小時流量降低，放手煞車後仍有時間輪流補足三袋。
      const fill = v > .71 ? .22 : .43
      const vent = this.running ? (v < .415 ? .023 : .077) : i < this.tested ? .001 : .21
      this.gas[i] = this.assisted ? damp(v,.65,3,dt) : clamp(v + dt * (this.held[i] ? fill : -vent))
      total += this.gas[i]; peak = Math.max(peak,this.gas[i])
    }
    if (!this.running) return
    if (!this.nextRock) this.nextRock = this.time + 12
    const lift = total / this.n, diff = this.gas[this.n-1] - this.gas[0]
    this.current = this.section && this.y < -20 ? Math.sin(this.time * .47) * .94 : 0
    this.tilt = damp(this.tilt, diff * .87 + this.current * .055, 3, dt)
    this.x += dt * (this.current - this.tilt * 4.4 - this.x * .39)
    if (this.section && this.time >= this.nextRock && this.y < -24 && !this.warning) this.warning = 4.6
    if (this.warning && (this.warning = Math.max(0,this.warning-dt)) === 0) {
      this.nextRock = this.time + 15
      if (this.speed > 1.85 && !this.tumble && !this.assisted) this.impact(false)
    }
    if (this.tumble) {
      this.tumble = Math.max(0,this.tumble-dt); this.x = damp(this.x,0,4,dt)
    } else if (!this.assisted) {
      if (peak > .96 || Math.abs(this.tilt) > .57) this.impact(true)
      else if (Math.abs(this.x) > this.wall) this.impact(false)
    }
    const rate = this.section ? 3.55 : 2.66
    const drive = clamp((lift-.34)/.23, -.12, 1) * (1 - Math.abs(this.tilt))
    this.speed = damp(this.speed, this.tumble ? -.55 : rate * drive, 2.6,dt)
    this.y = clamp(this.y + dt*this.speed, -this.depth, -6)
    if (this.y > this.best + 1) this.progress()
    if (this.y >= -6) { this.finale = .001; this.cancel() }
  }
  stars(): [boolean,boolean] {
    return [!this.assisted && !this.flips, !this.assisted && !this.hits && this.time <= (this.section ? 210 : 105)]
  }
}
