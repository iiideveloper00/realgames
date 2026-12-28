import { save, store } from '../core/save'
import type { Game } from '../game/game'
import type { Input } from './input'
/** 現在該做的操作。rfwd、rdir：右拇指推向目標；rwall、rout：貼壁與離開；release：放手；l 開頭：左拇指；look：上半部左右拖，轉頭看；其餘是按鈕 */
export type Op = 'rfwd' | 'rdir' | 'rwall' | 'rout' | 'release' | 'lup' | 'ldown' | 'lyaw' | 'look' | 'lower' | 'raise' | 'act' | 'ir' | 'light' | 'map'
const BTN: Partial<Record<Op, string>> = { lower: 'b-lower', raise: 'b-raise', act: 'b-act', ir: 'b-ir', light: 'b-light', map: 'b-map' }, KEY: Partial<Record<Op, string>> = { lup: 'W', ldown: 'S', lyaw: 'A / D', rfwd: '↑', rdir: '↑ ↓ ← →', rwall: '→', rout: '←', lower: 'Q', raise: 'E', act: '空白鍵', ir: 'T', light: 'F', map: 'M' }
/** 手指：指尖在 (45,8) */
export const HAND = '<svg class="hand" viewBox="0 0 90 120"><path d="M34 112V74c-9-5-20-16-23-24-2-6 6-10 11-5l13 13V14c0-11 17-11 17 0v32c13 2 27 6 27 18 0 18-6 30-10 48z" fill="#fff" stroke="#0d1c24" stroke-width="4" stroke-linejoin="round"/></svg>'
/** 這根搖桿管什麼：小直升機跟著示範動 */
const TOP = '<svg class="tv" viewBox="0 0 48 48"><circle cx="24" cy="21" r="19" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="9 6"/><path d="M24 8c5 0 6 5 6 11s-2 9-4.500 10L25 40h4.500v3.500h-11V40H23l-.500-11C20 28 18 25 18 19s1-11 6-11z" fill="currentColor"/></svg>'
const SIDE = '<svg class="sv" viewBox="0 0 48 48"><path d="M7 11h34M24 11v6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M10 27c0-7 6-10 14-10 9 0 13 5 14 11 0 4-3 6-6 6H19c-6 0-9-3-9-7zM11 25L2 22v-5" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 39h19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
const CLIFF = '<svg class="cv" viewBox="0 0 48 48"><path d="M46 2v44H38l-4-9 5-7-6-9 5-9-3-10z" fill="currentColor" opacity=".6"/><path d="M4 12h24M15 12v5M5 25c0-5 4-8 11-8s10 4 10 8-3 6-6 6h-9c-4 0-6-2-6-6z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>'
export const PADS = { l: '<svg class="pg" viewBox="-64 -64 128 128"><path d="M-9-44L0-53 9-44M-9 44L0 53 9 44M-32 7A10 10 0 0 0-52 7M-58 1l6 8 7-7M32 7A10 10 0 0 1 52 7M58 1l-6 8-7-7"/></svg>', r: '<svg class="pg" viewBox="-64 -64 128 128"><path d="M-9-44L0-53 9-44M-9 44L0 53 9 44M-44-9L-53 0-44 9M44-9L53 0 44 9"/></svg>' }
export const TEACH = `<div class="tm" id="tm"><svg class="ch" viewBox="-64 -64 128 128"><path d="M-15-26L0-41 15-26"/><path d="M-15-46L0-61 15-46"/><path d="M-15-66L0-81 15-66"/></svg><b class="fx">${TOP}${SIDE}${CLIFF}</b><i></i>${HAND}</div><p id="tkey"></p>`
/** 操作教學：每一格問遊戲「現在該做哪一個操作」，用手指在真正的搖桿或按鈕上示範。
 *  沒學會的一直示範到做對；學會了只要停住五秒、連續做錯、或卡住了，就再示範一次。一次只教一個。
 *  「學會」＝玩家自己的手推到位、按夠久；遊戲代做的不算，本趟逾時可由 game.ts 的 can 放行 */
export class Lesson {
  /** 正在示範的 */ k: Op | null = null; /** 現在該做的 */ want: Op | '' = ''
  private latch = false; private okT = 0; private idle = 0; /** 連續做錯多久 */ private bad = 0; /** 上次有推搖桿到現在 */ private off = 9; /** 這一趟每個操作都再示範一次（按過「？」、失敗重來） */ private fresh = false; private redone = new Set<string>(); /** 情境鈕現在是放水還是投筏：分開記 */ kind = 'water'; /** 小地圖按太短沒打開：示範「按住」還要多久 */ private tapT = 0; /** 還沒學會的操作，玩家動著手試了多久 */ private tryT: Record<string, number> = {}; private misses: Record<string, number> = {}; private retry = 0; private releaseSide = false; /** 示範很久還是做不到：這一趟由遊戲帶過，但不記成學會，下一趟照樣教 */ private gave = new Set<string>(); private rest = 0; private sw = 0; private yes = 0; private yk: Op | null = null; private css = -1; private tx = NaN; private ty = NaN; private ox = -1; private oy = -1; assisted = 0; private lit: HTMLElement | null = null; private tm: HTMLElement; private box: HTMLElement; private kb: HTMLElement
  constructor(private q: Record<string, HTMLElement>, private input: Input) { this.box = q.teach; this.tm = q.tm; this.kb = q.tkey; for (const id of new Set(Object.values(BTN))) this.arm(q[id!]) }
  /** 按鈕身上先放好手指，要教的時候才亮出來 */
  arm(b: HTMLElement) { b.insertAdjacentHTML('beforeend', HAND) }
  private keys: Partial<Record<Op, string>> = {}
  private key(k: Op) { return k === 'act' ? ('op_' + this.kind) : (this.keys[k] ??= 'op_' + (k === 'rdir' ? 'rfwd' : k)) }
  /** 玩家自己做對過了 */
  knows(k: Op) { return !!save.tips[this.key(k)] }
  /** 遊戲可以幫忙做這個操作嗎 */
  may(k: Op) { return this.knows(k) || this.gave.has(this.key(k)) }
  /** 自己放的水、筏沒打中：三次就由遊戲帶過 */
  miss(kind: string) {
    this.retry = 1.5
    if ((this.misses[kind] = (this.misses[kind] ?? 0) + 1) >= 3) { this.gave.add('op_' + kind); this.pending = 'act'; this.assisted = 2 }
  }
  // 逾時只發一次指令。may 保留本趟的任務放行資格，不能每格續接控制。
  private pending: Op | null = null
  takeHelp(k: Op) { if (this.pending !== k) return false; this.pending = null; return this.skipped(k) }
  skipped(k: Op) { return !this.knows(k) && this.gave.has(this.key(k)) }
  /** 小地圖點一下就放開了 */
  short() { this.tapT = 1.8 }
  /** 每個操作再示範一次，學過的紀錄留著 */
  again() { this.fresh = true; this.redone.clear() }
  prompt(k: Op) { this.want = k; this.latch = true; this.rest = this.yes = this.okT = 0; this.show(k) }
  private need(k: Op) { return !this.knows(k) || (this.fresh && !this.redone.has(this.key(k))) }
  learn(k: Op) { this.got(this.key(k).slice(3)) }
  /** 真的做到了：水淋到火、筏接到人 */
  got(id: string, persist = true) { const k = 'op_' + id; this.redone.add(k); if (!save.tips[k]) { save.tips[k] = 1; if (persist) store() } }
  /** 做完馬上打勾 */
  win(k: Op) { if (!this.need(k)) return; this.learn(k); this.yes = 0.7; this.yk = k }
  reset() { this.pending = null; this.tryT = {}; this.assisted = 0; this.off = 9; this.gave.clear(); this.misses = {}; this.dismiss() }
  /** 重看示範只收起畫面，保留這趟已嘗試的時間及逾時出口。 */
  interrupt() { this.off = 9; this.okT = 0; this.input.looked = 0 }
  dismiss() { this.interrupt(); this.retry = this.tapT = 0; this.want = ''; this.latch = false; this.okT = this.idle = this.rest = this.sw = this.yes = this.bad = 0; this.show(null) }
  /** 玩家自己的手做對了嗎（代飛和幫忙的不算）：方向對、推得夠多 */
  private right(k: Op, g: Game, b: number): boolean {
    const s = g.hand, i = this.input, W = g.wall, m = Math.hypot(s.fwd, s.right)
    switch (k) {
      case 'lup': return s.up > 0.35; case 'ldown': return s.up < -0.35; case 'lyaw': return Math.abs(s.yaw) > 0.35 && Math.sign(s.yaw) === Math.sign(b || s.yaw)
      case 'rfwd': return s.fwd > 0.35; case 'rdir': return m > 0.35 && s.fwd * Math.cos(b) + s.right * Math.sin(b) > 0.5 * m
      case 'rwall': return !!W?.on && s.right >= W.lo * 0.95 && s.right <= W.hi; case 'rout': return s.right < -0.55 || s.up > 0.6
      case 'lower': case 'raise': {
        const v = k === 'lower' ? 1 : -1
        return !!(i.winch === v || (i.auto === v && i.mine) || i.keys.has(v > 0 ? 'q' : 'e')) && g.reel * v > 0 && g.winch.out && g.winch.speed * v > 0
      }
      case 'release': return this.off < 4 && Math.max(m, Math.abs(s.up), Math.abs(s.yaw)) < 0.05
      case 'look': return g.view === 'chase' && i.looked >= 0.32; case 'ir': return g.ir && this.knows('ir'); default: return false
    }
  }
  /** 做反了：推錯方向、按到另一顆 */
  private wrong(k: Op, g: Game, b: number): boolean {
    const s = g.hand, i = this.input, m = Math.hypot(s.fwd, s.right), w = i.winch || (i.mine ? i.auto : 0)
    return k === 'rfwd' ? (m > 0.35 && s.fwd < 0.12) || Math.abs(s.up) > 0.5 : k === 'rdir' ? m > 0.35 && s.fwd * Math.cos(b) + s.right * Math.sin(b) < 0 : k === 'lyaw' ? s.yaw * Math.sign(b) < -0.3 : k === 'lup' ? s.up < -0.3 || (g.landed && m > 0.35) : k === 'ldown' ? s.up > 0.3 : k === 'release' ? Math.max(m, Math.abs(s.up), Math.abs(s.yaw)) > 0.25 : k === 'lower' ? w < 0 : k === 'raise' ? w > 0 : k === 'rwall' ? s.right < -0.2 : k === 'rout' ? s.right > 0.2 : false
  }
  update(dt: number, g: Game) {
    const i = this.input, s = g.hand, op = g.mode !== 'play' || g.cine_ ? '' : g.op, at = g.goalNow, b = op === 'lyaw' && g.bridgeTurn ? g.bridgeTurn : at ? g.fl.bearingTo(at) : 0, mag = Math.max(Math.abs(s.up), Math.abs(s.yaw), Math.abs(s.fwd), Math.abs(s.right))
    if (g.wash) {
      this.want=op
      if (mag>.1) this.releaseSide=Math.abs(s.up)>Math.max(Math.abs(s.right),Math.abs(s.fwd))
      this.show(op || null,g.wash.bearing,false,!!op && this.wrong(op,g,g.wash.bearing),g.wash.blowing)
      return
    }
    if (g.sling) {
      // 放下只在實際對準時亮，窗口很短，不等一般提示的防閃計時。
      this.want = op
      this.show(op || null, g.sling.bearing, false, false, g.sling.ready)
      return
    }
    if (mag > 0.1) this.releaseSide = Math.max(Math.abs(s.up), Math.abs(s.yaw)) > Math.max(Math.abs(s.right), Math.abs(s.fwd))
    this.idle = mag > 0.1 || i.winch ? 0 : this.idle + dt; this.off = mag > 0.1 ? 0 : this.off + dt
    if (op === this.want) this.sw = 0; else if ((this.sw += dt) > (op && this.want ? 0.3 : 0.08)) { this.want = op; this.sw = this.okT = this.bad = 0; this.latch = false; this.rest = 0; i.looked = 0 } // 一閃而過的不理
    const k = this.want === op ? op : ''; this.retry -= dt; this.assisted -= dt
    // 只計真正輪到它的遊玩時間。短推又放開也算一次嘗試，換場、重試清空。
    if (this.pending && this.pending !== op) this.pending = null
    if (k && !(k === 'act' && this.kind === 'lamp') && !this.knows(k)) {
      const q = this.key(k), prev = this.tryT[q] ?? 0, t = this.tryT[q] = prev + dt
      if (prev < 20 && t >= 20) { this.retry = 1.5; this.latch = true; this.rest = 0 }
      if (t > (this.idle > 20 ? 65 : 45)) { this.gave.add(q); this.pending = k; this.tryT[q] = 0; this.assisted = 2 }
    }
    this.rest -= dt; this.yes -= dt; this.tapT -= dt
    let good = false; if (!k) { this.okT = 0; this.latch = false } else if (this.right(k, g, b)) {
      this.bad = 0; this.okT += dt
      // 搖桿要推住一陣子才算；放手要「本來有推、現在放開」才算
      const need = this.need(k), done = k !== 'rout' /* 離開岩壁：真的離開了才算，由 wall.ts 告訴這裡 */ && this.okT > (k === 'lower' || k === 'raise' ? 0.35 : BTN[k] ? 0.1 : k === 'rwall' ? 0.8 : k === 'look' ? 0 : k === 'release' ? 0.5 : 0.6)
      if (done && need && (k !== 'release' || this.off < 4)) { if (BTN[k]) this.learn(k); else this.win(k) }
      // 做對了但還不夠久：手指不能不見，圈圈變綠，看得出「就是這樣，繼續」；夠久了才收起來。學會之後卡住、再示範的那一次也一樣
      // 從紅橋回營地還很遠時，綠色手指繼續指路，免得玩家剛推對就鬆手。
      const guiding = this.latch && k === 'rdir' && g.soft && g.mission?.id === 'm12' && g.goalText === '回家' && at && Math.hypot(at.x - g.fl.pos.x, at.z - g.fl.pos.z) > 35
      this.latch = good = k !== 'release' && (!done || !!guiding) && (need || this.latch); this.rest = good ? 0 : 0.8
    } else { if (this.wrong(k, g, b)) { this.bad += dt; this.okT = 0 } else { this.bad = Math.max(0, this.bad - dt * 0.5); this.okT = 0 /* 推一下、停很久、再推一下，不能湊成一次 */ }
      if ((k === 'act' && this.kind === 'lamp') || g.bridgeTurn || this.retry > 0 || this.need(k) || this.idle > 5 || this.bad > 1.5 || g.coachLv > 0) { if (!this.latch && !this.need(k)) this.okT = 0 /* 再示範：重新推夠久才收 */; this.latch = true }
      const W = g.wall; good = k === 'rwall' && !!W?.cap && g.hand.right >= W.lo * 0.95 && g.hand.right <= W.hi /* 力道對了，機身還在靠過去：先變綠；真的貼住才算學會 */ }
    this.show(this.yes > 0 ? this.yk : this.tapT > 0 && !this.shut() ? 'map' : k && this.latch && this.rest <= 0 ? k : null, b, this.yes > 0, this.retry > 0 || this.bad > 0.6, good)
  }
  private no = false
  private shut() { return !!this.q.chart?.classList.contains('show') }
  /** 把手指擺到位：b＝目標在哪個方向 */
  show(k: Op | null, b = 0, yes = false, no = false, good = false) {
    if (k !== this.k) {
      this.css = -1
      this.lit?.classList.remove('retry'); this.no = false; this.k = k; const id = k ? BTN[k] : undefined, e = id ? this.q[id] : null; if (this.lit !== e) { this.lit?.classList.remove('tch'); e?.classList.add('tch'); this.lit = e }
      const key = k && matchMedia('(pointer:fine)').matches && !this.input.usedTouch ? KEY[k] ?? '' : ''; this.kb.innerHTML = key && `<kbd>${key}</kbd>`
    }
    if (this.lit && this.no !== no) this.lit.classList.toggle('retry', no)
    this.no = no
    const st = !!k && !BTN[k], look = k === 'look', L = st && !look && (k![0] === 'l' || (k === 'release' && this.releaseSide)), pad = st && !look ? this.input.at(L ? 'L' : 'R') : null
    const state = (L ? 1 : 0) + (pad ? 2 : 0) + (yes ? 4 : no ? 8 : good ? 12 : 0)
    if (state !== this.css) {
      this.css = state
      this.tm.className = st ? `tm show ${k} ${look ? 'mid' : L ? 'left' : 'right'}${pad ? ' at' : ''}${yes ? ' yes' : no ? ' no' : good ? ' good' : ''}` : 'tm'
    }
    if (!st) return; const q = Math.round(b / 0.18) * 0.18, x = k === 'rwall' || look ? 1 : k === 'rout' ? -1 : k === 'lyaw' ? (b < 0 ? -1 : 1) : k === 'rdir' ? Math.sin(q) : 0, y = k === 'lup' || k === 'rfwd' ? -1 : k === 'ldown' ? 1 : k === 'rdir' ? -Math.cos(q) : 0
    const ox = pad ? Math.round(pad.x0) : -1, oy = pad ? Math.round(pad.y0) : -1
    if (x === this.tx && y === this.ty && ox === this.ox && oy === this.oy) return
    this.tx = x; this.ty = y; this.ox = ox; this.oy = oy
    const S = this.tm.style; S.setProperty('--tx', (x * 46).toFixed(0) + 'px'); S.setProperty('--ty', (y * 46).toFixed(0) + 'px'); S.setProperty('--ta', Math.atan2(x, -y).toFixed(2) + 'rad'); S.setProperty('--ts', x < 0 ? '-1' : '1'); S.transform = pad ? `translate(${pad.x0.toFixed(0)}px,${pad.y0.toFixed(0)}px)` : ''
  }
}
