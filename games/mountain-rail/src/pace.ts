/** 高刷新率螢幕也只畫 60 格：把該畫的時刻一格一格累加上去，瀏覽器每秒叫幾次都一樣。
    容許早 4 毫秒：60 赫茲螢幕的回呼會提早一點點，不留餘地就會隔一格漏一格 */
export class Pace {
  private due = 0
  hit(now: number, beat: number) { if (now < this.due - 4) return false; this.due = now - this.due > beat ? now + beat : this.due + beat; return true }
}
