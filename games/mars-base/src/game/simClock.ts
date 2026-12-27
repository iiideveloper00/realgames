/** 基地以遊戲小時計，太空衣以秒計。睡覺或進出過場時保留兩者各自的餘數。 */
export class SimClock {
  private seconds = 0
  private base = 0
  private oxygen = 0
  hours = 0
  suit = 0
  get ready() { return this.seconds >= .04 - 1e-10 }
  reset() { this.seconds = this.base = this.oxygen = 0 }
  add(dt: number, hours: number, suit: number) {
    this.seconds += dt
    this.base += hours
    this.oxygen += suit
  }
  take() {
    if (!this.ready) return false
    const part = Math.min(1, .04 / this.seconds)
    this.hours = this.base * part
    this.suit = this.oxygen * part
    this.base -= this.hours
    this.oxygen -= this.suit
    this.seconds = Math.max(0, this.seconds - .04)
    return true
  }
}
