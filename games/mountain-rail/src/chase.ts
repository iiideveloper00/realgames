import type { Ghost } from './ui.ts'
import { clamp } from './util.ts'

export type ChaseSave = {
  rear: number, speed: number, linked: boolean, impact: number, horn: boolean,
  penalty: number, reg: number, brake: number, aided: boolean
}
type Input = { reg: number, brake: number }
export type Outcome = '' | 'hit' | 'escaped' | 'edge' | 'contact' | 'coupled' | 'safe' | 'crossed' | 'help'

// 位置一律沿下山方向遞增。rear 是失控車的後車鉤，edge 是不能越過的界線。
export class Chase {
  rear: number
  speed: number
  linked = false
  touching = false
  impact = 0
  hold = 0
  horn = false
  hornTime = 0
  waited = 0
  penalty = 0
  aided = false
  still = 0
  cross: number
  night: boolean
  edge: number
  length: number
  constructor(night: boolean, edge: number, front: number, length: number, saved?: ChaseSave) {
    this.night = night; this.edge = edge; this.length = length
    this.rear = front + (night ? 104 : 64)
    this.speed = night ? 4.8 : 3.2
    this.cross = edge - 575
    if (saved) {
      this.rear = saved.rear; this.speed = saved.speed; this.linked = saved.linked
      this.horn = saved.horn; this.impact = saved.impact; this.penalty = saved.penalty; this.aided = saved.aided
    }
  }
  save({ reg, brake }: Input): ChaseSave {
    const { rear, speed, linked, impact, horn, penalty, aided } = this
    return { rear, speed, linked, impact, horn, penalty, aided, reg, brake }
  }
  get left() { return this.edge - this.rear - this.length }
  get limit() { return this.night ? .95 : 1.15 }
  get curve() { return this.night && this.rear > this.cross + 48 && this.rear < this.cross + 245 }
  get crossing() { return this.night && !this.horn && this.cross - this.rear < 76 }
  get waiting() { return this.touching || this.crossing && this.rear >= this.cross - 24 }
  get score() { return Math.max(0, 100 - Math.max(0, this.impact - .36) * 65 - this.penalty) }
  get precision() { return Math.max(0, 100 - Math.abs(this.left - 5) * 10) }
  hint(front: number, v: number, I: Input): Ghost {
    if (this.touching) return 'couple'
    if (this.crossing) return 'cord'
    const gap = this.rear - front, dv = v - this.speed
    if (this.linked) {
      if (!v && this.left <= 10) return I.brake > .1 ? 'keepB' : 'brkUp'
      if (I.brake >= .55 && this.left < 9 + v * v / (2 * (I.brake * (this.night ? 1.25 : 1.54) + .2))) return 'keepB'
      const stop = v * v / 2.1
      if (this.left < 9 && v < .6 || this.left <= 5 + stop + v * .35) return I.reg > .05 ? 'regDown' : I.brake < .66 ? 'brkUp' : 'keepB'
      if (I.brake > .04) return 'brkDown'
      if (this.left < 8 + stop + v * 1.5 && v > 1) return I.reg > .05 ? 'regDown' : 'keep'
      return I.reg < .4 ? 'regUp' : 'keep'
    }
    if (this.curve && gap > 22) {
      if (I.brake > .04) return 'brkDown'
      if (v > 6.1 && I.reg > .04) return 'regDown'
      return v < 5.55 && I.reg < .4 ? 'regUp' : 'keep'
    }
    // 鬆汽門後的滑行距離。太晚收才需要補煞車。
    const hot = dv > .75 && dv * dv > .4 * gap + .42
    if (hot && I.reg > .04) return 'regDown'
    if (dv > .8 && dv * dv > .44 * gap + .62) return I.brake < .24 ? 'brkUp' : 'keepB'
    if (I.brake > .04) return 'brkDown'
    if (I.reg > .04 && dv > .57 && dv * dv + .25 * dv > .4 * gap + .32) return 'regDown'
    return I.reg < .4 && dv < Math.min(1.2, .24 + gap * .1) ? 'regUp' : 'keep'
  }
  // 回傳速度、位移，接觸前兩車各自滑行。緩衝器壓住時停住場景，等玩家插銷。
  v = 0
  ds = 0
  step(dt: number, front: number, v: number, I: Input, whistle: boolean, held: boolean, slope: number, assist = true): Outcome {
    this.v = v; this.ds = 0
    if (!dt) return ''
    if (this.crossing) {
      this.hornTime = whistle ? this.hornTime + dt : 0
      if (this.hornTime >= .45) { this.horn = true; this.waited = 0; return 'crossed' }
    }
    if (this.waiting) {
      this.waited += dt
      if (this.touching) {
        this.hold = held ? this.hold + dt : 0
        if (this.hold >= .9) {
          this.touching = false; this.linked = true; this.waited = 0
          return 'coupled'
        }
      }
      if (assist && this.waited >= 10) {
        this.waited = 0; this.aided = true; this.penalty += 55
        if (this.touching) { this.touching = false; this.linked = true }
        else this.horn = true
        return 'help'
      }
      return ''
    }
    const gap = this.rear - front
    const h = dt * (this.linked ? this.left < 42 ? .55 : 1 : gap < 8 ? .38 : gap < 26 ? .65 : 1)
    const mass = this.linked ? this.night ? .65 : .8 : 1
    const drag = .20 + (this.linked ? slope * 5 : 0)
    const acc = (I.brake > .04 ? -1.92 * I.brake : 1.55 * I.reg) * mass - drag
    this.v = clamp(v + h * acc, 0, this.night ? 6.75 : 6)
    this.ds = (v + this.v) * .5 * h
    if (this.linked) {
      this.speed = this.v; this.rear = front + this.ds
      if (this.left <= 0) return 'edge'
      this.still = this.left <= 10 && this.v === 0 && I.brake > .1 ? this.still + dt : 0
      if (this.still >= .55) return 'safe'
    } else {
      this.speed = clamp(this.speed - slope * 2.5 * h, 3.2, this.night ? 5.05 : 3.5)
      this.rear += this.speed * h
      if (this.left < 18 || this.rear - front > (this.night ? 195 : 145)) return 'escaped'
      if (this.curve && this.v > 6.35) this.penalty += dt * 1.2
      if (front + this.ds >= this.rear) {
        this.impact = Math.max(0, this.v - this.speed)
        if (this.impact > this.limit) return 'hit'
        this.ds = this.rear - front; this.v = this.speed; this.touching = true
        return 'contact'
      }
    }
    return ''
  }
}
