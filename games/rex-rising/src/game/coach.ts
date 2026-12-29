import * as THREE from 'three'
import { wrap } from '../core/g'
import { ground } from '../world/terrain'
import { Hand, type How } from '../ui/hand'
import type { Game } from './game'
import { putSave, save } from './save'
/** 按鈕、手指和救援以同一個操作為準。只有遊戲判定成功才寫學習紀錄。 */
export type Op = 'whip' | 'ram' | 'dive' | 'echoBite' | 'echoRoar' | 'start' | 'hatch' | 'move' | 'hide' | 'stay' | 'look' | 'bite' | 'eat' | 'dodge' | 'pounce' | 'lift' | 'dash' | 'shake' | 'push' | 'sniff' | 'roar' | 'counter' | 'taunt' | 'call' | 'pile' | 'rally' | 'sneak' | 'drive' | 'fish' | 'solo' | 'map' | 'skip'
type At = 'stick' | 'act' | 'skill' | 'look' | 'map' | 'skip' | 'ask'
const DO: Record<Op, [How, At]> = { whip: ['tap','act'], ram: ['tap','act'], dive: ['tap', 'act'], echoBite: ['tap', 'act'], echoRoar: ['tap', 'skill'], rally: ['tap', 'skill'], sneak: ['drag', 'stick'], drive: ['tap', 'skill'], fish: ['tap', 'act'], start: ['tap', 'ask'], hatch: ['tap', 'ask'], move: ['drag', 'stick'], hide: ['drag', 'stick'], stay: ['rest', 'stick'], look: ['swipe', 'look'], bite: ['tap', 'act'], eat: ['tap', 'act'], dodge: ['tap', 'act'], pounce: ['tap', 'act'], lift: ['tap', 'act'], dash: ['tap', 'act'], shake: ['tap', 'act'], push: ['tap', 'act'], sniff: ['tap', 'skill'], roar: ['tap', 'skill'], counter: ['tap', 'skill'], taunt: ['tap', 'skill'], solo: ['hold', 'look'], call: ['tap', 'skill'], pile: ['tap', 'skill'], map: ['tap', 'map'], skip: ['tap', 'skip'] }
/** 慢一拍就來不及的，馬上示範 */ const NOW = new Set<Op>(['hatch', 'bite', 'eat', 'lift', 'dodge', 'pounce', 'shake', 'push', 'counter', 'pile', 'dash', 'drive', 'fish', 'roar', 'rally'])
/** 第一次遇到時放慢，讓人來得及看手指、自己按下去：[速度, 最多幾秒] */ const SLOW: Partial<Record<Op, [number, number]>> = { dodge: [0.1, 5], pounce: [0.3, 1.6], shake: [0.35, 2.6], counter: [0.35, 3] }
const LAB: Partial<Record<Op,string>> = { whip:'甩尾', ram:'開路', hatch:'破殼', dive:'潛伏', bite:'咬', eat:'吃', pounce:'撲', lift:'叼', push:'頂', shake:'甩', dodge:'閃', fish:'抓魚', dash:'衝', sniff:'聞' }
const REACH = 50
const walking = (op: Op | null) => op === 'move' || op === 'sneak' || op === 'hide'
export function symbol(op: Op) {
  if (op === 'hatch') return 'crack'
  if (op === 'echoBite') return 'bite'
  if (op === 'rally' || op === 'pile') return 'duo'
  return DO[op][1] === 'skill' && op !== 'sniff' ? 'roar' : op
}
export class Coach {
  hand = new Hand(); /** 現在該做的操作 */ op: Op | null = null; /** 手指多久沒動了 */ still = 0; /** 關卡指定的：點蛋殼、技能鈕在這一段代表什麼 */ ask: { op: Op; v: THREE.Vector3 } | null = null; skillAs: Op | null = null; /** 首頁最該按的那顆 */ home?: () => HTMLElement | null
  /** 拖曳示範推多遠：潛行時只推一小段 */ reach = REACH
  private cand: Op | null = null; private ct = 0; private t = 0; private push = 0; private looked = 0; private went = 0; private el: HTMLElement | null = null; private box = [0, 0, 0, 0]; private v = new THREE.Vector3()
  constructor(private g: Game) { g.hud.hand = this.hand; addEventListener('resize', () => { this.el = null }); addEventListener('pointerdown', () => this.resumeHelp(), true); addEventListener('keydown', () => this.resumeHelp()); addEventListener('pointerdown', () => { if (this.op && DO[this.op][1] === 'stick') this.tried(this.op) }, { passive: true }) }
  /** 做過幾次（數到三就算熟了） */
  private times(op: Op) {
    const key = this.g.bay && op === 'dive' && this.g.chapter === 19 ? 'turnDive' :
      this.g.crown && op === 'push' ? 'brace' : this.g.crown && op === 'dodge' ? 'sidestep' : op
    return save.tut?.[key] ?? 0
  } private lt = -9
  known(op: Op) { return this.times(op) > 0 }
  private stuck = new Map<Op, { t: number; n: number; q: number }>(); private helped = new Set<Op>(); private aid = -9
  /** 可以往下走了：學會了，或已經決定帶過去 */ done(op: Op) { return this.known(op) || this.helped.has(op) } /** 要由遊戲代勞 */ carry(op: Op) { return this.helped.has(op) && !this.known(op) }
  clearHelp(op: Op) { this.helped.delete(op); this.stuck.delete(op) }
  private canTry() { const g = this.g; return g.playing && !g.paused && !g.hud?.carded && ((!g.lock && !g.cine) || !!g.crown || !!g.bay || this.ask?.op === 'hatch') && !g.player.dead }
  private tried(op: Op | null, n = 1) { const s = op && this.canTry() && this.stuck.get(op); if (s) { s.n += n; s.q = 0 } }
  dragged(x: number, y: number) {
    if (this.ask?.op === 'hatch' && this.hand.on && Math.hypot(x - this.hand.x, y - this.hand.y) <= 64) this.tried('hatch')
  }
  get action() { return this.op && !walking(this.op) && this.op !== 'start' && this.op !== 'stay' ? this.op : null }
  press() {
    const o = this.action
    if (!o || !this.canTry()) return
    this.resumeHelp()
    if (this.helped.has(o) && !this.g.input.act && !this.g.input.skill) this.clearHelp(o)
    this.g.input[DO[o][1] === 'skill' ? 'skill' : 'act'] = true
    this.g.input.any = true
  }
  // 在移動、危險預警、動作鈕之間來回切換也不能把救援一直往後延。
  private noProgress = 0
  // 停住二十秒重播，再給兩秒反應。一次只救一步，下一步等新的玩家輸入。
  private spent = false
  private repeat: Op | null = null
  private resumeHelp() {
    if (this.g.paused || !this.spent) return
    this.spent = false; this.repeat = null; this.stuck.clear(); this.noProgress = 0
    this.g.stalled = 0
    if (this.g.returning) this.g.returning = false
    // 若玩家在兩幀之間接手，取消尚未被 control 取走的代按。
    if (this.action && this.helped.has(this.action)) this.g.input[DO[this.action][1] === 'skill' ? 'skill' : 'act'] = false
  }
  get canGuide() { return !this.spent && !this.g.input.touching && walking(this.op) }
  get leading() { return this.repeat !== null && walking(this.repeat) }
  guided() { this.spent = true; this.repeat = this.op }
  private rescue(op: Op | null, dt: number) {
    if (!op || !this.canTry() || op === 'start' || save.precise || (this.g.march || this.g.watch) && walking(op)) return
    if (this.g.input.touching || this.spent && op !== this.repeat) return
    let s = this.stuck.get(op)
    if (!s) this.stuck.set(op, s = { t: 0, n: 0, q: 9 })
    s.t += dt
    this.noProgress = (this.noProgress || 0) + dt
    if (Math.max(s.t, this.noProgress) < 22 - 1e-6 || this.clk < this.aid + .32) return
    this.spent = true
    this.repeat = !this.g.crown && (op === 'shake' || op === 'push') ? op : null
    if (!this.helped.has(op)) { this.helped.add(op); this.g.hud?.pop('foot', 'good') }
    this.aid = this.clk
    if (!walking(op)) this.noProgress = 0
    const g = this.g
    if (op === 'hatch') g.tapped = true
    else if (g.watch && op === 'whip') g.watch.swing(true)
    else if (g.march && op === 'ram') g.march.ram(true)
    else if (g.bay) g.bay.dive(true)
    else if (g.crown) g.crown.input(true, true)
    else if (!walking(op)) g.input[DO[op][1] === 'skill' ? 'skill' : 'act'] = true
  }
  // 只保留確實能按的首次短窗口。等候時教學時鐘照走，危險圈、角色與倒數停在同一格。
  waiting(dt: number) {
    const op = this.op, g = this.g, p = g.player
    // 普通模式保留一秒反應時間，獵物不會在手指剛出現時就離開範圍。
    const grace = !save.precise && this.t < 1.16 && (op === 'bite' || op === 'pounce' || op === 'dodge' || op === 'fish' || op === 'drive' || op === 'taunt' || op === 'pile')
    if (!op || g.bay || g.crown || !grace && this.done(op) || !this.canTry() || this.ask || !this.hand.on) return false
    if (!grace && op !== 'dodge' && op !== 'pounce' && op !== 'dash' && op !== 'drive' && op !== 'rally' && op !== 'counter' && op !== 'roar' && op !== 'fish') return false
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
  learn(op: Op) { this.noProgress = 0; this.stuck.delete(op); if (this.helped.has(op) || walking(op) && this.g.returning) return; /* 遊戲代勞的不算 */ this.still = 0; this.g.success?.(op); this.missed.delete(op); const n = this.times(op); if (n < 3 && (!n || this.g.time - this.lt > 2.5 || this.g.time < this.lt)) { this.lt = this.g.time; (save.tut ??= {})[op] = n + 1; putSave() } if (this.op === op) { this.hand.hide(true); this.t = this.urged = this.slips = 0 } }
  /** 剛失手的那一招：下一次機會馬上再示範 */ private missed = new Set<Op>(); slip(op: Op) { if (this.known(op)) this.missed.add(op) }
  /** 卡住了：不等，馬上示範。force：正推著搖桿也示範（方向錯了、推太大力） */ private urged = 0; private forced = false; urge(s = 2.5, force = false) { this.urged = Math.max(this.urged, s); this.forced = force }
  private slips = 0; private rest = 99; private astray = 0
  /** 每一次按下：按對了重新計時；連兩次按錯鍵就再示範一次該按的 */
  touch(T: { act: boolean; skill: boolean; down: boolean }) {
    const op = this.op, at = op ? DO[op][1] : null; if (T.act || T.skill) { this.tried(op); this.rest = 0; if (op && this.g.playing && !this.g.lock && at !== 'ask' && at !== 'skip' && (T.act ? at !== 'act' : at !== 'skill')) { if (++this.slips > 1) { this.slips = 0; this.urge() } return } this.slips = 0; if (op === 'pounce' && this.slowed) { /* 按下去就恢復正常速度 */ this.slowed = null; this.g.slow(1, 0.01) } }
    if (T.down || T.act || T.skill) this.still = 0
  }
  flash(_e: HTMLElement | null) { this.hand.hide() }
  /** all：換關時連關卡指定的也清掉 */
  reset(all = true) { if (all) { this.spent = false; this.repeat = null; this.g.clearGuide?.(); this.noProgress = 0; this.stuck.clear(); this.helped.clear(); this.went = this.looked = 0; this.ask = null; this.skillAs = null; this.reach = REACH; this.urged = this.sneaking = 0; this.g.hud.soft(false) } this.el = null; this.op = this.cand = this.slowed = null; this.push = this.still = this.astray = this.slips = 0; this.rest = 99; this.hand.hide(); this.g.hud.keep(false); this.g.hud.skippable(false) }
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
    if (g.bay) return g.bay.phase === 'surface' ? 'dive' : null
    if (g.crown) return g.crown.active ? g.crown.phase === 'dodge' ? 'dodge' : 'push' : null
    if (g.echo) return g.echo.cue
    if (g.lock || g.cine) return null
    if (g.watch) return g.watch.ready ? 'whip' : 'move'
    if (g.march) return g.march.ready ? 'ram' : 'move'
    if (g.grap) return 'push'
    if (g.latch) return 'shake'
    const c = g.ctx, ready = g.skillCd <= 0 && !g.held
    if (c === 'dodge') return !p.leap && (this.done('dodge') ? g.hot : g.perfectWindow()) ? c : null
    if (g.nook) return g.nook.in ? null : 'hide'
    if (p.leap || p.strikeT >= 0 || g.acting) return null
    if (this.reach < REACH && !this.done('sneak')) return 'sneak'
    if (g.eatLab && c === 'bite' && g.hot && g.eatable) return 'fish'
    if (ready && p.data.skillGlow && g.focus?.state !== 'roaroff' && this.skillAs !== 'pile') return this.skillOp
    /* 吼才有用的時機：對手在吼（吼回去）、巨龍跪下（全家一起上），這時咬是白咬 */ if (ready && g.focus?.state === 'roaroff') return g.focus.dist(p) < 31 ? 'counter' : 'move'; if (ready && this.skillAs === 'pile') return (g.objective?.a?.dist(p) ?? 0) > 31 ? 'move' : 'pile'
    if (this.skillAs === 'taunt' && ready && p.data.skillGlow && !this.known('taunt')) return 'taunt'; if (c === 'lift' || c === 'eat' || c === 'pounce' && g.hot) return c; /* 撲得到（按鈕亮）才教撲，還太遠就先教追 */ if (c === 'bite' && g.hot) return 'bite'
    if (c === 'dash' && !this.done('dash')) return 'dash'
    return this.aim() || g.target && !g.arrived ? 'move' : null
  }
  /** 技能鈕現在代表哪一招 */ get skillOp(): Op { return this.g.focus?.state === 'roaroff' ? 'counter' : this.skillAs ?? (this.g.stage === 'adult' ? 'roar' : 'sniff') }
  /** 現在該往哪走。要對付的東西：一直指到咬得到（或撲得到）為止 */
  private aim(): { x: number; z: number } | null { const g = this.g; if (g.target) return g.arrived ? null : g.route.points[0] ?? g.target; const p = g.player, N = g.nook; if (this.reach < REACH && !this.done('sneak') && g.objective?.a) return g.objective.a; if (g.focus?.state === 'roaroff' && g.focus.dist(p) >= 31) return g.focus; if (N) return Math.hypot(N.x - p.x, N.z - p.z) > 0.3 ? N : null; const w = g.weak(); if (w) return w; const o = g.objective, a = o ? o.a : g.focus; if (a?.onBite && !a.dead) return g.ctxT && (g.ctx !== 'pounce' || g.hot) || a.danger ? null : a; const q = o ?? g.focus; if (!q) return null; return Math.hypot(q.x - p.x, q.z - p.z) > (o?.near ?? 3) * 0.9 ? q : null }
  private xy: [number, number] = [0, 0]
  private point(x: number, y: number) { this.xy[0] = x; this.xy[1] = y; return this.xy }
  private spot(at: At, op: Op): [number, number] | null {
    const g = this.g
    if (at === 'stick') {
      const k = g.input.stick
      return k ? this.point(k.x,k.y) : g.hud.base
    }
    if (at === 'ask' && op !== 'start') { if (!this.ask) return null; const v = this.v.copy(this.ask.v).project(g.cam); return this.point((v.x * 0.5 + 0.5) * innerWidth, (-v.y * 0.5 + 0.5) * innerHeight) }
    const e = at === 'ask' ? this.home?.() : document.getElementById('act')
    if (!e) return null
    if (e !== this.el) {
      this.el = e
      const r = e.getBoundingClientRect()
      this.box = [r.left, r.top, r.width, r.height]
    }
    const b = this.box
    return this.point(b[0]+b[2]*.5,b[1]+b[3]*.5)
  }
  /** 放慢中的那一招 */ private slowed: Op | null = null; private clk = 0; private slowAt = -9
  update(dt: number) {
    const g = this.g, I = g.input, p = g.player
    this.clk += dt
    this.urged = Math.max(0,this.urged-dt)
    const st = this.canTry() && Math.hypot(I.mx,I.my) > .05
    if (!st && p) { this.wx = p.x; this.wz = p.z }
    this.still = st ? 0 : this.still + dt
    const w = g.hud.carded ? null : this.want()
    if (w !== this.op) {
      if (this.leading) g.returning = false
      this.repeat = null
      if (g.watch || g.march || g.bay || g.crown || this.spent) this.noProgress = 0
      else if (w && !walking(w) && !this.done(w) && !this.stuck.has(w)) this.noProgress = Math.min(7,this.noProgress)
      // 短暫閃避不重算叼起或進食的等待時間。
      if (this.op && this.op !== 'eat' && this.op !== 'lift') this.stuck.delete(this.op)
      this.op = w; this.t = this.slips = 0; this.el = null
      if (w && !this.done(w) && SLOW[w] && !g.crown) g.slow(...SLOW[w]!)
    }
    this.t += dt
    const o = walking(w) ? this.aim() : null
    let dir = o ? wrap(Math.atan2(o.x-p.x,o.z-p.z)-g.cy) : 0
    if (w === 'dodge' && g.crown) dir = -g.crown.side * Math.PI / 2
    const wrong = st && !!o && Math.abs(wrap(dir - Math.atan2(-I.mx,I.my))) > 1.25
    this.astray = wrong ? this.astray + dt : 0
    if (walking(w) && g.progress && !g.returning) { this.noProgress = this.t = 0; this.stuck.clear() }
    const replayAt = g.watch ? 5 : 3
    if (this.t >= replayAt && this.t - dt < replayAt) { this.hand.hide(); g.hud.nudge?.() }
    if (this.astray > .8 && this.astray-dt <= .8) this.wrong()
    if (this.t >= 20 && this.t - dt < 20) { this.hand.hide(); this.urge() }
    this.rescue(w,dt)
    if (g.watch && g.lock) { this.hand.hide(); this.button(null); return }
    g.hud.point(o || w === 'push' || g.crown && w === 'dodge' ? Math.round(dir*24)/24 : null)
    this.button(this.action)
    const moving = st && o && !wrong && !g.returning
    const familiar = w && this.t < (walking(w) ? .65 : 3) && this.urged <= 0 && this.known(w) && !NOW.has(w) && !g.echo && !g.bay && !g.crown && !g.march && !g.watch
    if (!w || w !== 'move' && (moving || familiar)) {
      this.hand.hide(); g.hud.teaching = false; return
    }
    this.draw(w,((g.watch && w === 'whip') || (g.march && w === 'ram')) && !this.spent && !save.precise && this.noProgress >= 20 || this.spent && this.helped.has(w) || g.returning ? '幫忙' : '')
  }
  wrong() {
    if (++this.slips >= 2) {
      this.slips = 0; this.urge(3,true)
      if (!save.precise) this.g.slow(.45,1.2)
    }
  }
  private button(op: Op | null) {
    const k = op && symbol(op)
    this.g.hud.ctx?.(k || 'bite', op && LAB[op] || (k === 'duo' ? '召集' : '吼'), !!op, !!op)
  }
  private draw(op: Op, label = '') {
    const g = this.g, [how, at] = DO[op], s = this.spot(at, op)
    if (!s) return this.hand.hide()
    let dx = 0, dy = 0
    if (how === 'drag') {
      const o = this.aim(), p = g.player
      const a = !o ? 0 : Math.round(wrap(Math.atan2(o.x-p.x,o.z-p.z)-g.cy)/(Math.PI/8))*Math.PI/8
      dx = Math.round(-Math.sin(a)*this.reach); dy = Math.round(-Math.cos(a)*this.reach)
    }
    g.hud.teaching = g.playing
    this.hand.show(how,s[0],s[1],dx,dy,label)
  }
  lessons(): Op[] {
    const w = this.op ?? this.want()
    if (this.g.watch) return w === 'whip' ? ['whip','move'] : ['move','whip']
    if (this.g.march) return w === 'ram' ? ['ram','move'] : ['move','ram']
    if (this.g.bay) return ['dive']
    if (this.g.crown) return [this.g.crown.phase === 'dodge' ? 'dodge' : 'push']
    if (this.g.echo) return ['echoBite','echoRoar']
    return [...new Set<Op>([w ?? 'move','move','bite','dodge',this.g.held ? 'dash' : 'roar'])]
  }
  demo(op: Op) {
    this.hand.hide(); this.el = null
    this.button(walking(op) ? null : op)
    this.draw(op, LAB[op] ?? '')
  }
}
export const above = (a: { x: number; z: number; S: number; rig: { y: number } }, v: THREE.Vector3) => v.set(a.x, Math.max(ground(a.x, a.z), a.rig.y) + a.S * 6, a.z)
