import { clamp } from './creature'
import type { Game } from './game'

/** 對嚎的拍子。第一次（或連錯三次）圈會停在該按的地方等你；等太久就重來一次給你看，還是沒按才由系統幫忙嚎一聲，那不算學會 */
export class Beat {
  rt = -3; T1 = 1.7; private misses = 0; private hang = 0; private shows = 0
  constructor(private g: Game, private good: number, private ok: number, private judge: (e: number) => void) {}
  get learn() { return !!this.g.guide || this.g.coach.fresh('duel') || this.misses >= 3 }
  tick(dt: number) {
    const g = this.g, h = g.hud, L = this.learn; this.rt = L ? Math.min(this.T1, this.rt + dt) : this.rt + dt; const due = L && this.rt >= this.T1 - .06; h.hand(due ? 'howl' : ''); if (this.rt < 0) { h.duel(null); return }
    const k = this.rt / this.T1; h.duel(clamp(k, 0, 1.25)); if (k > 1.25) { this.judge(9); return } if (!due) return
    this.hang += dt
    if(g.guide){
      if(g.guide.canHelp('duel',this.hang)){this.hang=0;g.coach.lend();h.press('pounce');this.judge(this.good+.01)}
      return
    }
    if (this.hang < (this.shows < 3 ? 20 : 6)) return; this.hang = 0; if (this.shows < 3) { this.shows++; this.rt = -1; return }
    g.coach.lend(); h.press('howl'); this.judge(this.good + .01)
  }
  /** 離剛好差多少秒 */ get off() { return Math.abs(this.rt - this.T1) }
  /** 按下去的結果：2 完美、1 有對到、0 沒對到、-1 還在學，不算這一回合、馬上再來一次 */
  hit(e: number, rest: number): 2 | 1 | 0 | -1 {
    const n = e < this.good ? 2 : e < this.ok ? 1 : this.learn ? -1 : 0; if (n >= 0) this.hang = 0; this.g.hud.duel(null, n === 2 ? 'good' : n === 1 ? 'ok' : 'miss'); if (n > 0) { this.g.coach.did('duel'); this.misses = 0 } else this.misses++
    // 一直搶拍也能等到完整示範，不讓連點永遠把圓圈重設到起點。
    if (n >= 0) this.rt = -rest
    else if (this.misses <= 3) this.rt = -1
    return n
  }
}
