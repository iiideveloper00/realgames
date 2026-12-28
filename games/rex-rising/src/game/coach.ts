import * as THREE from 'three'
import { wrap } from '../core/g'
import { ground } from '../world/terrain'
import { Hand, type How } from '../ui/hand'
import type { Game } from './game'
import { putSave, save } from './save'
/** 遊戲裡每一種操作。沒做過的：輪到它就示範，玩家自己做對了才收、才算學會（遊戲不代做）；做過的：停住、一直推錯方向、按錯鍵或剛失手過才再提醒 */
export type Op = 'echoBite' | 'echoRoar' | 'start' | 'hatch' | 'move' | 'hide' | 'stay' | 'look' | 'bite' | 'eat' | 'dodge' | 'pounce' | 'lift' | 'dash' | 'shake' | 'push' | 'sniff' | 'roar' | 'counter' | 'taunt' | 'call' | 'pile' | 'rally' | 'sneak' | 'drive' | 'fish' | 'solo' | 'map' | 'skip'
type At = 'stick' | 'act' | 'skill' | 'look' | 'map' | 'skip' | 'ask'
const DO: Record<Op, [How, At]> = { echoBite: ['tap', 'act'], echoRoar: ['tap', 'skill'], rally: ['tap', 'skill'], sneak: ['drag', 'stick'], drive: ['tap', 'skill'], fish: ['tap', 'act'], start: ['tap', 'ask'], hatch: ['tap', 'ask'], move: ['drag', 'stick'], hide: ['drag', 'stick'], stay: ['rest', 'stick'], look: ['swipe', 'look'], bite: ['tap', 'act'], eat: ['tap', 'act'], dodge: ['tap', 'act'], pounce: ['tap', 'act'], lift: ['tap', 'act'], dash: ['tap', 'act'], shake: ['mash', 'act'], push: ['mash', 'act'], sniff: ['tap', 'skill'], roar: ['tap', 'skill'], counter: ['tap', 'skill'], taunt: ['tap', 'skill'], solo: ['hold', 'look'], call: ['tap', 'skill'], pile: ['tap', 'skill'], map: ['tap', 'map'], skip: ['tap', 'skip'] }
/** 慢一拍就來不及的，馬上示範 */ const NOW = new Set<Op>(['hatch', 'dodge', 'pounce', 'shake', 'push', 'counter', 'pile', 'dash', 'drive', 'fish', 'roar', 'rally'])
/** 第一次遇到時放慢，讓人來得及看手指、自己按下去：[速度, 最多幾秒] */ const SLOW: Partial<Record<Op, [number, number]>> = { dodge: [0.1, 5], pounce: [0.3, 1.6], shake: [0.35, 2.6], counter: [0.35, 3] }
/** 不做也玩得下去的：學會就不再提 */ const EXTRA = new Set<Op>(['look', 'map', 'skip'])
const WAIT: Partial<Record<Op, number>> = { start: 0.5, skip: 1.2, look: 0.7, map: 0.7, dash: 0.7 }
const LAB: Partial<Record<Op, string>> = { echoBite: '咬', echoRoar: '吼', rally: '歸隊', sneak: '輕推', drive: '趕', fish: '捕魚', move: '走', hide: '躲', stay: '放開', look: '看四周', bite: '咬', eat: '吃', pounce: '撲', dodge: '閃開', shake: '甩', push: '推', lift: '叼', dash: '衝', sniff: '聞', roar: '吼', counter: '吼', taunt: '引過來', call: '呼喚', pile: '一起上', solo: '按住', map: '地圖' }
/** 停住多久再示範一次：剛學會的很快就再提醒，熟了才等到五秒 */ const STILL = [0, 1.1, 2.4, 5], REACH = 50
export class Coach {
  hand = new Hand(); /** 現在該做的操作 */ op: Op | null = null; /** 手指多久沒動了 */ still = 0; /** 關卡指定的：點蛋殼、技能鈕在這一段代表什麼 */ ask: { op: Op; v: THREE.Vector3 } | null = null; skillAs: Op | null = null; /** 首頁最該按的那顆 */ home?: () => HTMLElement | null
  /** 拖曳示範推多遠：潛行時只推一小段 */ reach = REACH
  private cand: Op | null = null; private ct = 0; private t = 0; private push = 0; private looked = 0; private went = 0; private el: HTMLElement | null = null; private box = [0, 0, 0, 0]; private v = new THREE.Vector3()
  constructor(private g: Game) { g.hud.hand = this.hand; addEventListener('resize', () => { this.el = null }); addEventListener('pointerdown', () => { if (this.op && DO[this.op][1] === 'stick') this.tried(this.op) }, { passive: true }) }
  /** 做過幾次（數到三就算熟了） */
  private times(op: Op) { return save.tut?.[op] ?? 0 } private lt = -9
  known(op: Op) { return this.times(op) > 0 }
  /** 出口：一直試、試了很久還是做不到（放著不動不算），這一趟就由遊戲帶過去。不算學會，下次遇到照樣教 */ private stuck = new Map<Op, { t: number; n: number; q: number }>(); private helped = new Set<Op>(); private aid = -9
  /** 可以往下走了：學會了，或已經決定帶過去 */ done(op: Op) { return this.known(op) || this.helped.has(op) } /** 要由遊戲代勞 */ carry(op: Op) { return this.helped.has(op) && !this.known(op) }
  clearHelp(op: Op) { this.helped.delete(op); this.stuck.delete(op) }
  private canTry() { const g = this.g; return g.playing && !g.paused && ((!g.lock && !g.cine) || this.ask?.op === 'hatch') && !g.player.dead }
  private tried(op: Op | null, n = 1) { const s = op && this.canTry() && this.stuck.get(op); if (s) { s.n += n; s.q = 0 } }
  dragged(x: number, y: number) {
    if (this.ask?.op === 'hatch' && this.hand.on && Math.hypot(x - this.hand.x, y - this.hand.y) <= 64) this.tried('hatch')
  }
  private rescue(op: Op | null, dt: number) {
    if (!op || !this.canTry() || op === 'start' || EXTRA.has(op) || this.known(op)) return; let s = this.stuck.get(op); if (!s) this.stuck.set(op, s = { t: 0, n: 0, q: 9 }); if ((s.q += dt) < 6) s.t += dt; /* 只算有在試的時間 */ if (s.t > 40 && s.n >= 12 && !this.helped.has(op)) {
      this.helped.add(op)
      if (op === 'hide') this.g.input.requireRelease()
      this.g.hud?.pop('foot', 'good')
    }
    if (!this.helped.has(op) || this.clk < this.aid + (op === 'shake' || op === 'push' ? 0.22 : 3)) return
    if (op === 'hatch') { this.g.tapped = true; this.aid = this.clk; return }
    const at = DO[op][1]; if (at === 'act' || at === 'skill') { this.aid = this.clk; this.g.input[at] = true }
  }
  // 只保留確實能按的首次短窗口。等候時教學時鐘照走，危險圈、角色與倒數停在同一格。
  waiting(dt: number) {
    const op = this.op, g = this.g, p = g.player
    if (!op || this.done(op) || !this.canTry() || this.ask || !this.hand.on) return false
    if (op !== 'dodge' && op !== 'pounce' && op !== 'dash' && op !== 'drive' && op !== 'rally' && op !== 'counter' && op !== 'roar' && op !== 'fish') return false
    if (p.leap || op !== 'dodge' && (p.strikeT >= 0 || g.acting) || this.want() !== op) return false
    const I = g.input
    I.poll()
    const skill = DO[op][1] === 'skill'
    if (skill ? I.skill : I.act) { if (!skill) { I.skill = false; g.unqueue() } return false }
    this.touch(I.take())
    this.update(dt)
    return true
  }
  /** 做對一次。數到三就算熟了 */
  learn(op: Op) { if (this.helped.has(op)) return; /* 遊戲代勞的不算 */ this.still = 0; this.stuck.delete(op); this.missed.delete(op); const n = this.times(op); if (n < 3 && (!n || this.g.time - this.lt > 2.5 || this.g.time < this.lt)) { this.lt = this.g.time; (save.tut ??= {})[op] = n + 1; putSave() } if (this.op === op) { this.hand.hide(true); this.t = this.urged = this.slips = 0 } }
  /** 剛失手的那一招：下一次機會馬上再示範 */ private missed = new Set<Op>(); slip(op: Op) { if (this.known(op)) this.missed.add(op) }
  /** 卡住了：不等，馬上示範。force：正推著搖桿也示範（方向錯了、推太大力） */ private urged = 0; private forced = false; urge(s = 2.5, force = false) { this.urged = Math.max(this.urged, s); this.forced = force }
  private slips = 0; private rest = 99; private astray = 0
  /** 每一次按下：按對了重新計時；連兩次按錯鍵就再示範一次該按的 */
  touch(T: { act: boolean; skill: boolean; down: boolean }) {
    const op = this.op, at = op ? DO[op][1] : null; if (T.act || T.skill) { this.tried(op); this.rest = 0; if (op && this.g.playing && !this.g.lock && at !== 'ask' && at !== 'skip' && (T.act ? at !== 'act' : at !== 'skill')) { if (++this.slips > 1) { this.slips = 0; this.urge() } return } this.slips = 0; if (op === 'pounce' && this.slowed) { /* 按下去就恢復正常速度 */ this.slowed = null; this.g.slow(1, 0.01) } }
    if (T.down || T.act || T.skill) this.still = 0
  }
  /** 只點一下、其實要按住的按鈕：在它上面示範按住 */ private fl = 0; private ft = 0
  flash(e: HTMLElement | null) { clearTimeout(this.ft); this.fl = 0; this.hand.hide(); if (!e) return; const r = e.getBoundingClientRect(); this.fl = performance.now() + 2600; this.hand.show('hold', r.left + r.width * 0.56, r.top + r.height * 0.6); this.ft = window.setTimeout(() => this.flash(null), 2600) }
  /** all：換關時連關卡指定的也清掉 */
  reset(all = true) { if (all) { this.stuck.clear(); this.helped.clear(); this.went = this.looked = 0; this.ask = null; this.skillAs = null; this.reach = REACH; this.urged = this.sneaking = 0; this.g.hud.soft(false) } this.el = null; this.op = this.cand = this.slowed = null; this.push = this.still = this.astray = this.slips = 0; this.rest = 99; this.hand.hide(); this.g.hud.keep(false); this.g.hud.skippable(false) }
  /** 推著搖桿往該去的方向走了多遠：走錯方向不算 */
  walked(dt: number) { const o = this.aim(), p = this.g.player, dx = p.x - this.wx, dz = p.z - this.wz, d = Math.min(Math.hypot(dx, dz), p.run * dt * 1.5); /* 算真的移動了多少，推著樹原地跑不算 */ this.wx = p.x; this.wz = p.z; if (this.went < 0 || d < 1e-5) return; const k = o ? Math.cos(Math.atan2(o.x - p.x, o.z - p.z) - Math.atan2(dx, dz)) : 1; if (k > 0.3) this.went += d * k; if (this.went > 2.2 * p.S / 0.15) { this.went = -1e9; this.learn('move') } }
  private sneaking = 0
  sneak(dt: number, advancing: boolean) {
    if (this.done('sneak')) return
    this.sneaking = advancing ? this.sneaking + dt : 0
    if (this.sneaking >= 0.55) this.learn('sneak')
  }
  private wx = 0; private wz = 0
  turned(px: number) { this.looked += px; if (this.looked > 70 && !this.known('look')) this.learn('look') }
  private want(): Op | null {
    const g = this.g, p = g.player; if (this.ask) return this.ask.op; if (!g.playing) return this.home?.() ? 'start' : null; if (p.dead) return null
    if (g.echo) return g.echo.cue
    if (g.lock || g.cine) return g.skippable ? 'skip' : null; if (g.grap) return 'push'; if (g.latch) return 'shake'
    const c = g.ctx, ready = g.skillCd <= 0 && !g.held; if (c === 'dodge') return !p.leap && (this.done('dodge') || g.perfectWindow()) ? c : null
    if (this.reach < REACH && !this.done('sneak')) return 'sneak'
    if (g.eatLab && c === 'bite' && g.hot && g.eatable) return 'fish'
    if (ready && p.data.skillGlow && (this.skillAs === 'rally' || this.skillAs === 'drive' || !this.skillAs && g.stage === 'adult' && !this.done('roar')) && g.focus?.state !== 'roaroff') return this.skillOp; if (g.nook) return !g.nook.in ? 'hide' : this.push > 0.15 || !this.done('stay') ? 'stay' : null
    /* 吼才有用的時機：對手在吼（吼回去）、巨龍跪下（全家一起上），這時咬是白咬 */ if (ready && g.focus?.state === 'roaroff') return g.focus.dist(p) < 31 ? 'counter' : 'move'; if (ready && this.skillAs === 'pile') return (g.objective?.a?.dist(p) ?? 0) > 31 ? 'move' : 'pile'
    if (this.skillAs === 'taunt' && ready && p.data.skillGlow && !this.known('taunt')) return 'taunt'; if (c === 'lift' || c === 'eat' || c === 'pounce' && g.hot) return c; /* 撲得到（按鈕亮）才教撲，還太遠就先教追 */ if (c === 'bite' && g.hot) return 'bite'
    if (p.data.skillGlow && ready) { const o = this.skillOp; if (o !== 'taunt' || !this.known(o) || !this.aim()) return o } const run = this.push > 0.9
    if (c === 'dash' && !g.acting && !p.leap && p.strikeT < 0 && !this.done('dash')) return 'dash'
    if (run && this.known('move') && !g.focus && !g.objective?.a && !g.bug.on) { if (!this.known('look') && (g.stage !== 'baby' || this.known('hide'))) return 'look'; if (this.known('look') && !this.known('map') && g.stage === 'adult') return 'map' }
    return this.aim() ? 'move' : null
  }
  /** 技能鈕現在代表哪一招 */ get skillOp(): Op { return this.g.focus?.state === 'roaroff' ? 'counter' : this.skillAs ?? (this.g.stage === 'adult' ? 'roar' : 'sniff') }
  /** 現在該往哪走。要對付的東西：一直指到咬得到（或撲得到）為止 */
  private aim(): { x: number; z: number } | null { const g = this.g, p = g.player, N = g.nook; if (this.reach < REACH && !this.done('sneak') && g.objective?.a) return g.objective.a; if (g.focus?.state === 'roaroff' && g.focus.dist(p) >= 31) return g.focus; if (N) return Math.hypot(N.x - p.x, N.z - p.z) > 0.3 ? N : null; const w = g.weak(); if (w) return w; const o = g.objective, a = o ? o.a : g.focus; if (a?.onBite && !a.dead) return g.ctxT && (g.ctx !== 'pounce' || g.hot) || a.danger ? null : a; const q = o ?? g.focus; if (!q) return null; return Math.hypot(q.x - p.x, q.z - p.z) > (o?.near ?? 3) * 0.9 ? q : null }
  private lookEdge = Infinity
  private xy: [number, number] = [0, 0]
  private point(x: number, y: number) { this.xy[0] = x; this.xy[1] = y; return this.xy }
  private spot(at: At, op: Op): [number, number] | null {
    const g = this.g; if (at === 'stick') { /* 手指正按著：在它按的地方示範 */ const k = g.input.stick; return k ? this.point(Math.round(k.x / 8) * 8, Math.round(k.y / 8) * 8) : g.hud.base } if (at === 'look') {
      if (!this.el) {
        this.el = document.getElementById('mini')
        this.lookEdge = this.el?.getBoundingClientRect().left ?? Infinity
      }
      return this.point(Math.min(g.hud.width * 0.66, this.lookEdge - 98), g.hud.height * 0.34)
    }
    if (at === 'ask' && op !== 'start') { if (!this.ask) return null; const v = this.v.copy(this.ask.v).project(g.cam); return this.point((v.x * 0.5 + 0.5) * innerWidth, (-v.y * 0.5 + 0.5) * innerHeight) }
    const e = at === 'ask' ? this.home?.() ?? null : this.el ?? document.getElementById(at === 'map' ? 'mini' : at === 'skip' ? 'ffw' : at); if (!e) return null
    /* 位置只在換目標時量一次，不逐格重排 */ if (e !== this.el) { this.el = e; const r = e.getBoundingClientRect(); this.box = [r.left, r.top, r.width, r.height] } const b = this.box
    return this.point(b[0] + b[2] * (at === 'ask' ? 0.8 : at === 'map' ? 0.5 : at === 'skill' ? 0.55 : 0.58),
      b[1] + b[3] * (at === 'ask' ? 0.62 : at === 'map' ? 0.55 : at === 'skill' ? 0.45 : 0.6))
  }
  /** 放慢中的那一招 */ private slowed: Op | null = null; private clk = 0; private slowAt = -9
  update(dt: number) {
    if (this.g.crown) return this.g.crown.teach()
    if (this.fl > performance.now()) return; const g = this.g, I = g.input, p = g.player, st = this.canTry() && (Math.abs(I.mx) > 0.1 || Math.abs(I.my) > 0.1); this.clk += dt; this.rest += dt; this.push = st ? this.push + dt : 0; if (!st && this.went < 0) this.went = 0; /* 分好幾次短短地推，累積起來也算 */ this.still = st ? 0 : this.still + dt; if (!st && p) { this.wx = p.x; this.wz = p.z } g.hud.skippable(g.skippable, g.ff)
    const o = g.playing && !g.echo && !g.lock && !g.cine && !g.latch && !g.grap && !g.nook?.in ? this.aim() : null, dir = o ? wrap(Math.atan2(o.x - p.x, o.z - p.z) - g.cy) : 0; g.hud.point(o ? Math.round(dir * 24) / 24 : null)
    /* 一直往別的方向推 */ this.astray = st && o && Math.abs(wrap(dir - Math.atan2(-I.mx, I.my))) > 1.25 ? this.astray + dt : 0
    if (g.nook?.in && this.canTry() && I.free && this.still > 0.8 && !this.known('stay')) this.learn('stay')
    const w = this.want()
    if (w && w === this.op && this.t < 20 && this.t + dt >= 20) { this.hand.hide(); this.urge(4, true) }
    if (w === this.op && (w === 'move' || w === 'hide' || w === 'sneak') && st && Math.floor(this.push / 2) !== Math.floor((this.push - dt) / 2)) this.tried(this.op); if (w === this.op) this.rescue(w, dt)
    if (w !== this.cand) { this.cand = w; this.ct = 0 } else this.ct += dt
    if (this.slowed && (w !== this.slowed || this.known(this.slowed))) { if (this.clk - this.slowAt < 1) this.slowAt = -9; /* 閃一下就過的不算 */ this.slowed = null; g.slow(1, 0.01) }
    if (w !== this.op && (this.ct > 0.16 || w && NOW.has(w))) { this.op = w; this.t = this.slips = 0; this.el = null; const s = w && !this.known(w) ? SLOW[w] : undefined; if (s && this.clk - this.slowAt > 3) { this.slowAt = this.clk; this.slowed = w; g.slow(s[0], s[1]) } } this.t += dt; this.urged = Math.max(0, this.urged - dt)
    const op = this.op, n = op ? this.times(op) : 0, drag = !!op && DO[op][0] === 'drag', lost = this.astray > (n ? 2.5 : 0.8), by = st && drag && (lost || this.urged > 0 && this.forced)
    if (!op || w !== op || st && drag && !by || this.quiet(op, n, by)) { this.hand.hide(); g.hud.teaching = false; g.hud.keep(false); return }
    g.hud.keep(op === 'pounce' || op === 'look'); this.draw(op, this.carry(op) ? '幫忙' : '')
  }
  /** 這一刻先不出手指 */
  private quiet(op: Op, n: number, by: boolean) {
    if (op === 'stay' || !n) return this.t < (NOW.has(op) ? 0.02 : WAIT[op] ?? 0.3); if (EXTRA.has(op)) return true; if (by || this.urged > 0) return false
    /* 慢一拍就來不及的：還沒熟、剛失手過、或窗口開了一會兒還沒按，都馬上示範 */ if (NOW.has(op)) return n > 2 && !this.missed.has(op) && Math.min(this.t, this.rest) < 1.2; return this.still < STILL[n]
  }
  private draw(op: Op, label = '') {
    const g = this.g, [how, at] = DO[op], s = this.spot(at, op); if (op === 'stay' && g.input.confirmRelease) g.input.requireRelease(); if (!s) { this.hand.hide(); return } let dx = 0, dy = 0
    if (how === 'drag') { /* 往目標在畫面上的方向拖，分十六個方向 */ const o = this.aim(), p = g.player, a = !o ? 0 : Math.round(wrap(Math.atan2(o.x - p.x, o.z - p.z) - g.cy) / (Math.PI / 8)) * Math.PI / 8; const R = this.reach; dx = Math.round(-Math.sin(a) * R); dy = Math.round(-Math.cos(a) * R) }
    if (!this.hand.on && !EXTRA.has(op) && g.playing) g.hud.hush(); g.hud.teaching = !EXTRA.has(op) && g.playing; this.hand.show(op === 'stay' && g.input.confirmRelease ? 'tap' : how, s[0], s[1], dx, dy, label)
  }
  /** 暫停頁「？」：現在卡住的那一招排第一，再來是這個年紀用得到、已經遇過的，一個一個在真正的位置上示範 */
  lessons(): Op[] {
    if (this.g.crown) return this.g.crown.scene === 'herd' ? ['move'] : this.g.crown.phase === 'break' ? ['push', 'move'] : ['move', 'push']
    if (this.g.echo) return this.g.echo.cue === 'echoRoar' ? ['echoRoar', 'echoBite'] : ['echoBite', 'echoRoar']
    const g = this.g, s = g.stage, L: Op[] = [], met = (...o: Op[]) => { for (const q of o) if (this.known(q)) L.push(q) }; const w = this.op ?? this.want(); if (w && LAB[w]) L.push(w); if (this.skillAs) L.push(this.skillAs); if (g.held || g.liftable.length) L.push('lift', 'dash')
    L.push('move'); if (s === 'baby') { met('hide', 'stay'); L.push('bite'); met('eat', 'dodge'); L.push('sniff') } else if (s === 'juv') { L.push('pounce', 'bite', 'dodge'); met('shake', 'eat'); L.push('sniff') } else { L.push('bite', 'dodge'); met('shake', 'push'); L.push('roar'); met('counter', 'taunt') } L.push('solo', 'look'); if (s === 'adult') L.push('map'); return [...new Set(L)]
  }
  demo(op: Op) { if (this.g.crown) return this.g.crown.teach(true, op === 'push'); const g = this.g, at = DO[op][1], big = g.stage === 'adult'; if (at === 'act') g.hud.ctx(op === 'echoBite' ? 'bite' : op, LAB[op]!, true, true); else g.hud.ctx('bite', '咬', false, true); g.hud.skill(op === 'pile' ? 'duo' : big ? 'roar' : 'sniff', LAB[op] ?? '', 1, at === 'skill' || op === 'solo'); this.hand.hide(); this.el = null; g.hud.keep(op === 'look' || op === 'pounce'); this.draw(op, LAB[op]) }
}
export const above = (a: { x: number; z: number; S: number; rig: { y: number } }, v: THREE.Vector3) => v.set(a.x, Math.max(ground(a.x, a.z), a.rig.y) + a.S * 6, a.z)
