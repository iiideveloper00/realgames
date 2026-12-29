import { S } from '../core/save'
import { isRelay } from './daily'
import { wrap } from './creature'
import type { Hand } from '../ui/hud'
import type { Game } from './game'

/** 操作示範：現在該教哪個手勢。沒做過的一直留著，玩家做了才收；做過的，停住五秒才再出現。一次只教一個 */
export class Coach {
  idle = 0; private t: Record<string, number> = {}; private look0 = 0; private step = ''; /** 這一步最後要求過的手勢 */ last: Hand = ''; private grabs = 0
  /** 連續按錯幾次、往反方向走了多久 */ private miss = 0; private off = 0
  /** 現在在等哪一種操作（跳木頭、抓田鼠、跳浮冰共用一顆鈕，但各學各的） */ key = ''; /** 這一刻畫面上示範的手勢 */ shown: Hand = ''
  /** 每種操作已經示範了幾秒還沒做對 */ private due: Record<string, number> = {}; /** 等太久、由系統帶過的：這一場不再擋著，但不算學會 */ private passed = new Set<string>(); /** 系統正在代做，這段時間做成的不算玩家的 */ private lent = 0; private aided = new Set<string>()
  constructor(private g: Game) {}
  pass(k:string){this.passed.add(k)}
  takeOver(){this.lent=0}
  /** 玩家按了一顆鈕：不是現在該做的就記一次，按對就清掉 */
  tap(k: string) { if (this.lent > 0) return; const a = this.g.hud.asks || this.last, no = a !== k; this.miss = no ? Math.min(4, this.miss + 1) : 0; if (no && a) { this.wait(3); if (this.miss > 2.5) { this.g.hud.rehand(); this.miss = 0; this.idle = 6 } } }
  /** 還沒自己做對過 */ fresh(k: string) { return !S.hands[k] }
  /** 還在等玩家自己做對：沒學會，也還沒由系統帶過 */ owes(k: string) {
    if(this.g.guide && /^(look|soft|dash|stop)$/.test(k))return false
    if(this.g.guide && /^(stalk|flank|drive)$/.test(k) && !this.g.herd)return false
    return !S.hands[k] && !this.passed.has(k) }
  did(k: string, manual = false) { if (!manual && (this.lent > 0 || this.g.guiding && /^(move|shield|dash|soft)$/.test(k))) return; if(this.fresh(k))this.g.guide?.celebrate(); S.hands[k] = (S.hands[k] || 0) + 1; this.due[k] = 0; if (k !== 'stop') this.idle = 0 }   // 停住不動本來就是站著，不要因此晚五秒才教下一步
  /** 同一關重來：等過多久、哪些已經帶過，都接著算，不然會一直在同一個地方倒下 */ keep(o: Coach) { this.due = o.due; this.passed = o.passed }
  /** 接下來這一下是系統做的 */ lend(sec = 1.2) { this.lent = sec } get lending() { return this.lent > 0 }
  /** 又等了幾秒（連續做錯算得快）：20、45 秒各重新示範一次，75 秒還是不會才放行 */
  wait(sec: number, k = this.key) {
    if(this.g.guide){
      if(!k||!this.owes(k))return
      if(this.g.guide.canHelp(k,this.g.guide.idle))this.pass(k)
      return
    }
    if (!k || !this.owes(k)) return; const v = this.due[k] || 0, n = (this.due[k] = v + sec); if ((v < 20 && n >= 20) || (v < 45 && n >= 45)) { this.idle = Math.max(this.idle, 6); this.g.hud.rehand(); this.g.sound.play('chime', .16, 1.5) } if (n >= 75) this.passed.add(k) }
  /** 做滿 need 秒就算會。中間斷掉只慢慢退，不歸零：小朋友一下一下地推，走過去了就是會走 */
  private hold(k: Hand, on: boolean, dt: number, need: number) { if (on && this.lent > 0) this.aided.add(k); if (this.aided.has(k)) { if (!on) this.aided.delete(k); this.t[k] = 0; return }   /* 系統幫忙開始的這一次整段都不算 */ const o = this.t[k] || 0, v = on ? o + dt : Math.max(0, Math.min(o, need) - dt * .5); if (on && v >= need && o < need) this.did(k); this.t[k] = v }
  /** 每幀一次，回傳現在要示範的手勢 */
  tick(dt: number, q = this.g.mission!.lead()): Hand {
    const g = this.g, I = g.input, M = g.mission!, h = g.hud, P = g.player, live = !g.inCine && P.stun <= 0 && !P.airborne; this.lent = Math.max(0, this.lent - dt)
    const far = !!q && Math.hypot(q.x - P.pos.x, q.z - P.pos.z) > (M.approach ? 1 : 3), a = q ? wrap(Math.atan2(q.x - P.pos.x, q.z - P.pos.z) - g.camYaw) : 0, right = !far || I.my * Math.cos(a) - I.mx * Math.sin(a) > .5   // 往對的方向推才算會走
    if(g.guide){
      this.hold('move',live && !g.guiding && P.speed>.25 && (g.guide.walk || I.mag>.15&&right),dt,.3)
      this.hold('scent',live && I.manualScent && g.scentT>0 && !(M.T&&isRelay(M.T)),dt,.35)
      this.hold('soft',live && I.mag>.1 && I.mag<.55 && right && !g.guiding,dt,.6)
      this.hold('dash',live && I.mag>1.18 && right && P.speed>6 && !g.guiding,dt,.4)
      return this.shown
    }
    this.hold('move', live && I.mag > .3 && right, dt, .5); this.hold('dash', live && I.mag > 1.18 && right && P.speed > 6, dt, .4); this.hold('soft', live && I.mag > .1 && I.mag < .55 && right, dt, 1); this.hold('stalk', live && g.stalk && P.rig.want.crouch > .5, dt, .3); this.hold('scent', live && g.scentT > 0 && !(M.T && isRelay(M.T)), dt, .4); if (g.looked - this.look0 >= (h.lookDistance ?? 90)) { this.look0 = g.looked; this.did('look') }
    this.idle = I.mag > .1 || I.scent || g.looking ? 0 : I.cmding ? this.idle : this.idle + dt; this.miss = Math.max(0, this.miss - dt * .2); if (M.step !== this.step) { this.miss = this.off = 0; this.step = M.step; this.last = ''; this.idle = Math.min(this.idle, 3) } if (g.inCine) return h.live ? 'move' : ''
    const back = I.mag > .3 && !right && !g.bear && !g.rivals.length; this.off = back ? this.off + dt : I.mag > .1 && right ? 0 : Math.max(0, this.off - dt); if (this.off >= 5 && this.off - dt < 5) h.rehand(); const astray = this.off > 4 && g.coax >= 1, stuck = this.idle > 5 || this.miss > 2.5 || g.coax >= 2   // 停住、連續按錯、走反了、十秒沒進展，都算卡住
    const ask = h.asks, green = this.fresh('move'); if (ask) this.last = ask; if (g.duel) return ask   // 對嚎的時候只教對準那一下
    let k: Hand = ask || (far && green ? 'move' : '')   // 任務要的先教：冰上要慢走、熊抬頭要停，不能被「先學走路」蓋掉
    if (k === 'move' && !green && !stuck && !h.now) k = ''   // 會走了：放開手指不要馬上又跳出來
    if (!k && astray && !M.rest) k = 'move'
    if (!k && stuck && !h.hushed && !M.rest && M.pounceHint() !== false) k = M.ready() || M.prey().some((c) => Math.hypot(c.pos.x - P.pos.x, c.pos.z - P.pos.z) < 5.4 && g.facing(c.pos, 1.15)) ? 'pounce' : far ? (this.last === 'soft' || this.last === 'dash' ? this.last : 'move') : (this.last === 'stalk' && g.stalk ? '' : this.last) || (M.keys()[0] as Hand) || ''   // 該安靜不動、或只是在看的時候不催
    // 正在做，就不用再示範
    if (!this.owes(k) && (k === 'move' ? I.mag > .1 && (right || !green && !h.now && !astray) : k === 'dash' ? I.mag > 1.18 && right : k === 'soft' ? I.mag > .1 && I.mag < .55 && right : k === 'look' ? g.looking : k === 'scent' ? g.scentT > 0 && !h.now : k === 'howl' && P.howlT > 0)) return (this.shown = '')   // 群令：按住了手還在，一直到往對的方向滑開放手
    if (k === 'move' || k === 'soft' || k === 'dash') h.aim(a)
    if (I.grabs !== this.grabs && /^(move|soft|dash|stop|left|right)$/.test(k)) { this.grabs = I.grabs; h.rehand() }
    return (this.shown = k)
  }
}
/** 暫停頁的「？」：把這一章用得到的操作照順序再示範一次 */
export const REEL = (can: string[], foe = false): Hand[] => ['move', ...(can.includes('stalk') ? ['soft'] : []), 'dash', 'look', 'pounce', ...(can.includes('scent') ? ['scent'] : []), ...(can.includes('stalk') ? ['stalk'] : []), ...(can.includes('howl') ? ['howl'] : []), ...(can.includes('cmd') ? ['flank', 'drive', 'ambush', 'follow'] : []), ...(foe ? ['left'] : [])] as Hand[]
