// 操作教學：現在輪到哪個動作、玩家自己做對過沒有、手指要不要拿出來。
// 先自己做，重播後仍卡住才可選擇協助。協助成功只算本局進度。
import type * as THREE from 'three'
import { V, clamp, hyp, tangent } from '../core/math'
import { NEST, MAP } from '../world/layout'
import { SOLID } from '../world/sdf'
import { I, pic } from '../ui/icons'
import { GOOD } from './herd'
import type { Game } from './game'
import type { Hint } from './missions'

export type Op = 'weave' | 'stick' | 'look' | 'bite' | 'home' | 'leap' | 'grip' | 'call' | 'beat' | 'side' | 'rally' | 'phero' | 'fight' | 'dodge' | 'tap' | 'milk' | 'move' | 'bridge' | 'fly' | 'turn' | 'shed' | 'dig' | 'drop' | 'room'
/** 手指怎麼動：推搖桿、左右閃、滑畫面、按一下、跟拍按、連按、按住、放開、按住費洛蒙同時推搖桿、叫同伴、鬆手 */
export type Gest = '' | 'stick' | 'dodge' | 'look' | 'bite' | 'beat' | 'tap' | 'hold' | 'release' | 'phero' | 'rally' | 'drop'
/** 重看一次時，每個動作配的圖與大按鈕上的圖 */
const CARD: Partial<Record<Op, [Gest, string, () => string]>> = {
  weave: ['bite', 'bridge', () => I.bridge],
  turn: ['stick', 'wing', () => I.wing + I.sides], shed: ['tap', 'wing', () => I.wing], leap: ['bite', 'leap', () => I.up], call: ['bite', 'rally', () => I.rally + I.ant], side: ['dodge', '', () => I.sides], room: ['bite', 'dig', () => I.dig + I.nest],
  stick: ['stick', '', () => I.ant + I.to], look: ['look', '', () => I.eye + I.sides], bite: ['bite', 'jaw', () => I.jaw + pic('seed')], home: ['bite', 'nest', () => pic('seed') + I.to + I.nest], grip: ['bite', 'jaw', () => I.jaw + pic('leg')], beat: ['beat', 'heave', () => I.heave + I.ant], rally: ['rally', '', () => I.rally + I.ant], phero: ['phero', '', () => I.phero + I.to + I.nest],
  fight: ['bite', 'jaw', () => I.jaw + pic('rival')], dodge: ['dodge', '', () => pic('spider') + I.sides], tap: ['tap', 'jaw', () => pic('spider') + I.jaw], bridge: ['bite', 'bridge', () => I.bridge], milk: ['hold', 'stroke', () => pic('aphid') + I.to + pic('dew')], move: ['bite', 'jaw', () => pic('aphid') + I.to + I.leaf], fly: ['hold', 'wing', () => pic('princess') + I.up], dig: ['hold', 'dig', () => I.dig + I.nest], drop: ['drop', '', () => I.drop],
}
const KEYS = Object.fromEntries(Object.keys(CARD).map(k => [k, 'k:' + k]))
const _d = V(), _r = V(), _t = V(), _h = V()
/** 已經走到旁邊、就差按下去的動作：一直推著搖桿也算卡住 */
/** 這些時候左手不用推 */
const NOPUSH: Op[] = ['weave', 'call', 'tap', 'milk', 'shed', 'dig', 'drop', 'dodge', 'fly', 'turn', 'side']
const NEAR: Op[] = ['call', 'bite', 'grip', 'milk', 'move', 'fight', 'bridge']
export class Coach {
  /** 幾秒沒碰操作了 */ idle = 0; /** 連著做錯幾次 */ wrong = 0; /** 現在輪到的動作 */ op: Op | '' = ''; gest: Gest = ''; /** 搖桿圈邊的小箭頭要不要亮 */ way = false; /** 該亮的按鈕 */ lit = ''; /** 搖桿往哪推／畫面往哪滑（畫面上的右、下） */ dx = 0; dy = -1; /** 系統正在幫忙走一段 */ auto = false; /** 只要等，不用做事 */ rest = false
  private n = 0; private since = 0; private gain = 0; private turned = 0; private turnT = 9; private away = 0; private d0 = -1; private at = V(); private to = V(); has = false; private err = 0; private homed = 0; private dodgeAt: THREE.Vector3 | null = null; private hurts = 0; private wet = false; private rainHits = 0; private rainStart = V(); private rainMoved = false; private dodged = false; private spun = 0; private was = ''; private okT = 0
  constructor(private g: Game) {}
  // 停住或連錯兩次先重播。再等一輪才亮協助鍵，不按就不接手。
  private wait = 0; private replayed = false; private retry = 0; private assistT = 0
  private weaveStep = -1
  private assistedOp: Op | '' = ''; private assistStep = -1; private pressT = 0
  close = false; private assistN = 0
  private helped = new Set<Op>()
  resumeHelp(op:'beat'|'milk'|'move') { this.helped.add(op) }
  passed(k: Op) { return this.knows(k) || this.helped.has(k) }
  get helping() { return this.assistT > 0 }
  get offered() { return this.replayed && this.wait >= 20 && !!this.op && !this.helping }
  private restartWait() { this.wait = this.retry = 0; this.replayed = false }
  stopHelp() {
    if (!this.helping) return
    const g = this.g
    if (this.assistedOp === 'phero') g.trails.cancelStroke()
    if (this.assistedOp === 'milk') g.herd.cancelStroke()
    if (g.player.seek) g.player.seek = null
    g.input.clearHelp(); this.assistT = 0; this.assistedOp = ''; this.restartWait()
  }
  // 只接手眼前一個動作，沿用玩家的按鍵、碰撞與成功判定。
  assist(dt: number) {
    const g = this.g, i = g.input
    if (i.weaving && (i.taps.length || i.weaveHeld)) { i.take('assist'); this.stopHelp(); return }
    if (i.take('assist') && this.offered && !g.player.dead) {
      this.assistedOp = this.op; this.assistStep = g.step; this.assistN = i.n
      this.assistT = this.op === 'phero' ? 32 : this.op === 'fly' || this.op === 'turn' ? 60 : this.op === 'stick' ? 12 : 5; this.pressT = 0
      this.g.hud.toast(I.hand + I.ant, '', 'good', 1.4)
    }
    if (!this.helping) return
    const op = this.assistedOp
    if (op === 'fly' && this.assistStep === 0 && g.step === 1 && g.pot.flight.st === 'fly') this.assistStep = 1
    if (this.assistT <= dt || g.step !== this.assistStep || i.n !== this.assistN || g.player.dead ||
        (this.op !== op && !((op === 'fly' || op === 'turn') && g.pot.flight.st === 'fly') && !g.player.seek)) { this.stopHelp(); return }
    this.assistT -= dt; this.pressT -= dt
    const fl = g.pot.flight
    if (fl.st === 'fly') { i.helpMove = true; return }
    if (op === 'stick' || op === 'phero' || op === 'dodge' || op === 'side') {
      i.helpMove = true
      i.helpX = op === 'side' || this.gest === 'dodge' ? 1 : this.dx
      i.helpY = op === 'side' || this.gest === 'dodge' ? 0 : -this.dy
      i.helpTrail = op === 'phero' && hyp(g.player.b.c.x - NEST.x, g.player.b.c.z - NEST.z) > 16
    } else if (op === 'look') g.camAt = this.to
    else if (op === 'milk') i.helpHold = !g.herd.cur || g.herd.fill < GOOD[0] + 0.03
    else if (op === 'dig' || op === 'fly') i.helpHold = true
    else if (this.pressT <= 0 && (op !== 'beat' || g.rhythm.off < 0.18)) {
      i.helpPress = op === 'weave' ? this.lit : op === 'rally' || op === 'drop' ? op : 'bite'
      this.pressT = op === 'tap' ? 0.16 : op === 'beat' ? 0.6 : 0.45
    }
  }
  knows(k: Op) { return this.g.save.tips.includes(KEYS[k]) }
  /** 自己做對了一次 */
  learn(k: Op) { if (this.helping) { this.helped.add(k); return } if (this.op === k) { this.wrong = 0; this.restartWait() } if (this.knows(k)) return; this.g.save.tips.push(KEYS[k]); this.g.praise(this.op === k ? this.shown : CARD[k]?.[0] ?? '') } private shown: Gest = ''
  private drum = false
  /** 按錯、推錯方向、放手的時機不對：也算卡住 */
  miss(n = 1) { this.wrong += n; this.retry += n }
  reset() { this.stopHelp(); this.weaveStep = -1; this.close = false; this.helped.clear(); this.g.hud.flag('assist', 'on', false); this.restartWait(); this.drum = false; this.shown = ''; this.turnT = 9; this.spun = this.turned = this.okT = 0; this.idle = this.wrong = this.since = this.gain = this.away = this.homed = 0; this.op = this.gest = ''; this.lit = ''; this.d0 = -1; this.has = this.auto = this.wet = this.way = false; this.dodgeAt = null; this.was = '' }
  /** 往目標走而目標在鏡頭後面：鏡頭該轉過去的地方（會轉鏡頭之後才幫忙） */
  get behind() { const [x, y] = this.g.input.move(); return this.has && this.knows('look') && Math.abs(this.err) > 0.9 && hyp(x, y) > 0.35 ? this.to : null }
  /** 目標在搖桿的哪個方向：右、上，與偏了幾度 */
  private aimOut = { x: 0, y: 0 }
  private aim(to: THREE.Vector3, up: boolean) { const p = this.g.player, f = p.camF, n = p.b.n; _r.crossVectors(f, n).normalize(); _d.copy(to).sub(p.b.c); if (p.climbing && !p.b.fly && !up) _d.y += (p.on === SOLID && _d.x * n.x + _d.z * n.z < 0 ? 1.4 : -0.9) * hyp(_d.x, _d.z) /* 枯枝擋在前面就翻過去，翻過了就往下走 */; tangent(_d, n); this.aimOut.x = _d.dot(_r); this.aimOut.y = _d.dot(f); return this.aimOut }
  /** 每一格：看玩家真的做了什麼 */
  tick(dt: number) {
    const g = this.g, i = g.input, p = g.player, c = p.b.c, [mx, my] = i.move(), m = hyp(mx, my), fl = g.pot.flight
    this.idle = m > 0.25 || i.n !== this.n || (i.hold && (this.op === 'milk' || this.op === 'fly' || this.op === 'dig')) ? 0 : this.idle + dt; /* 只是一直按著費洛蒙不走，也算卡住 */ this.n = i.n; this.since += dt; this.turnT += dt
    // 推搖桿：自己推、而且離目標越來越近才算
    if (this.has && !p.b.fly && !p.dead && !this.helping) {
      const d = this.to.distanceTo(c), go = this.d0 < 0 || this.at.distanceTo(this.to) > 6 ? 0 : this.d0 - d; this.d0 = d; this.at.copy(this.to)
      if (m > 0.35 && !p.seek && Math.abs(go) < 4) { if (go > 0) { if (go > dt && this.op === 'stick') this.restartWait(); this.gain += go; this.away = Math.max(0, this.away - dt * 2) } else if (this.op === 'stick' && m > 0.5 && !this.g.boss.active) { this.away += dt; if (this.away > 1.6) { this.away = 0; this.miss(2) } } if (this.gain > 18 && !this.knows('stick')) this.learn('stick') }
      if (p.carry && (p.seek?.home || (m > 0.35 && !p.seek && this.to.distanceToSquared(NEST) < 4))) { this.homed += Math.max(0, go); if (this.homed > 8) this.learn('home') } else if (!p.carry) this.homed = 0
    } else this.d0 = -1
    // 滑畫面：往目標那一側滑，滑到看得見
    if (i.dx && this.has && !this.helping) {
      const delta = i.dx * Math.sign(this.err)
      this.turned = Math.max(0, this.turned + Math.min(delta, Math.abs(this.err)))
      if (delta > 0) this.turnT = 0
      else if (this.op === 'look' && (this.away -= delta) > .32) { this.away = 0; this.miss() }
    }
    // 閃開撲擊與衝撞：看準備動作開始之後有沒有自己走開、有沒有被碰到
    const st = g.boss.active ? (g.boss.st as string) : ''; if (st !== this.was) {
      if (st === 'aim' || st === 'wind') { this.dodged = false; this.dodgeAt = c.clone(); this.hurts = g.hurts } else if (this.dodgeAt && st !== 'leap' && st !== 'charge') { if (p.held > 0 || g.hurts > this.hurts || p.dead) this.miss(); else if (this.dodged && this.dodgeAt.distanceTo(c) > 10 && this.dodgeAt.distanceTo(g.boss.c) < 95) this.learn('dodge'); this.dodgeAt = null } this.was = st }
    if (this.dodgeAt && !this.helping && m > 0.35 && !p.seek && !p.b.fly) this.dodged = true
    if (fl.st === 'fly') { const q = fl.err; if (!fl.assisted && !this.helping && Math.abs(mx) > 0.35 && Math.sign(mx) === -Math.sign(q)) { this.spun += Math.abs(mx) * 2 * dt; if (this.spun > 0.5) this.learn('turn') } } else this.spun = 0
  }
  /** 每秒約 15 次：h 是關卡指定的動作（沒有就看情況），a 是目標，nd 是多久沒進展 */
  guide(h: Hint | null, a: THREE.Vector3 | null, dt: number, nd: number) {
    const g = this.g, p = g.player, c = p.b.c, i = g.input, pot = g.pot, fl = pot.flight, herd = g.herd, [mx, my] = i.move(), m = hyp(mx, my); let op: Op | '' = '', ge: Gest = '', now = false, to: THREE.Vector3 | null = a, dir: [number, number] | null = null
    const it = a ? g.food.atPoint(a) : null, d = a ? a.distanceTo(c) : 0, stand = !p.dead && !p.b.fly
    const rain = pot.on && !fl.busy ? pot.rain.over(c.x, c.z, 0.1) : null
    if (p.held > 0) { op = ge = 'tap'; now = true } else if (p.dead) { /* 倒下了：等一下 */ }
    else if (g.mission?.id === 'b6') {
      if (g.wave === g.step) { op = 'weave'; ge = h === 'rally' ? 'rally' : 'bite'; now = true }
    }
    else if (g.robot.on && g.robot.danger(c.x, c.z, 6)) { op = ge = 'stick'; now = true; to = g.robot.haven(c, _h) }
    else if (rain) {
      if (!this.wet) { this.rainHits = pot.rain.hits; this.rainStart.copy(c); this.rainMoved = false }
      if (!this.helping && m > 0.35 && !p.seek && !p.b.fly) this.rainMoved = true
      op = 'dodge'; ge = 'stick'; now = this.wet = true; to = _h.set(c.x + (c.x - rain.x || 0.1) * 9, c.y, c.z + (c.z - rain.z || 0.1) * 9) }
    else if (h === 'dodge') { op = ge = 'dodge'; now = true }
    else if (fl.st === 'fly') { // 飛行：太低就按住，太高就放開，偏了就轉
      const T = fl.target(_t), dy = T.y - c.y, off = fl.err; now = true; op = 'fly'; if (Math.abs(off) > 0.6 && !this.knows('turn')) { op = 'turn'; ge = 'stick'; dir = [off > 0 ? -1 : 1, 0]; if (Math.abs(mx) > 0.35 && Math.sign(mx) === dir[0]) ge = '' } else if (dy > 6 && !i.hold) ge = 'hold'; else if (dy < -14 && i.hold) ge = 'release'; else if (Math.abs(off) > 0.9) { ge = 'stick'; dir = [off > 0 ? -1 : 1, 0]; if (Math.abs(mx) > 0.35 && Math.sign(mx) === dir[0]) ge = '' } if (this.knows('fly') && this.knows('turn') && this.idle < 3 && fl.lost < 5) ge = '' }
    else if (fl.st === 'walk' && fl.top) { op = 'fly'; ge = 'hold' } else if (fl.st === 'shed') { op = 'shed'; ge = 'tap' } else if (fl.st === 'dig') { op = 'dig'; ge = i.hold ? '' : 'hold'; now = true }
    else if (pot.dance) op = ge = 'beat'
    else if (herd.needsRelease && i.hold) { op = 'milk'; ge = 'release'; now = true }
    else if (herd.cur) { op = 'milk'; ge = herd.fill < GOOD[0] ? (i.hold ? '' : 'hold') : i.hold ? 'release' : ''; now = !this.knows('milk') || (i.hold && herd.fill >= GOOD[0]) || this.shown === 'hold' || (this.shown === 'release' && this.gest === 'release') /* 示範了按住，就要準時示範放開 */ }
    else if (herd.carrying) { if (herd.dropPad() >= 0) { op = 'move'; ge = 'bite' } else op = ge = 'stick' }
    else if (p.grip) { const q = p.grip; if (q.dry || (g.mission?.id === 'm2' && g.step < 2)) { op = ge = 'drop'; now = true } else if (q.stuck > 1.2) { op = 'side'; ge = 'dodge'; now = true } else if (g.rhythm.on) op = ge = 'beat'; else if (g.food.count(q) < g.food.need(q) && this.since > 1.2) { op = 'call'; ge = 'bite' } else if (g.food.count(q) < g.food.need(q)) op = this.op === 'call' ? 'call' : 'side' }
    else if (h === 'phero' || ((i.phero || i.helpTrail) && !fl.busy && g.trails.cur)) op = ge = 'phero'
    else if (p.carry) { op = p.climbing && p.alt > 8 ? 'leap' : 'home'; ge = 'bite' }
    else if (h === 'rally') op = ge = 'rally'
    else if (h === 'hold') { op = 'milk'; ge = i.hold ? '' : 'hold' }
    else if (h === 'bite') { op = g.bridge.ready ? 'bridge' : pot.on && herd.move() ? 'move' : g.colony.foeNear(60) || (g.boss.active && g.boss.st !== 'hide' && g.boss.c.distanceTo(c) < 95) ? 'fight' : it?.def.big ? 'grip' : 'bite'; ge = 'bite' }
    else if (this.rest || !stand) { /* 只要等 */ }
    else if (p.climbing && p.alt > 7 && fl.st !== 'walk' && !it?.perched && (!a || a.y < c.y - 6)) op = ge = 'drop' // 爬錯東西了
    else if (g.boss.active && g.boss.st !== 'hide' && g.boss.c.distanceTo(c) < 34 && (g.boss === g.spider || g.boss.st === 'flip')) { op = 'fight'; ge = 'bite' }
    else if (g.colony.foeNear(24)) { op = 'fight'; ge = 'bite' }
    else if (it && !it.locked && !it.def.big && d < 26) { op = 'bite'; ge = 'bite' }
    else if (it && !it.locked && it.def.big && !it.dry && it.eat <= 0 && d < it.def.r + 15) { if (g.food.count(it) < it.def.slots) { op = 'grip'; ge = 'bite' } }
    else if (pot.on && pot.left && a && d > 12) op = ge = 'stick'
    else if (pot.on && herd.ripe()) { op = 'milk'; ge = i.hold ? 'release' : 'hold' } else if (pot.on && herd.move()) { op = 'move'; ge = 'bite' }
    else if (a && d > (pot.on && herd.list.some((x) => x.p === a) ? 9 : 12)) op = ge = 'stick'
    // 目標在背後、還不會轉鏡頭：先教轉鏡頭
    const way = op === 'weave' ? null : to ? (fl.busy ? to : g.route(to)) : null; this.has = !!way; if (way) this.to.copy(way); const A = way ? this.aim(way, !!it?.perched) : null; this.err = A ? Math.atan2(A.x, A.y) : 0
    if (A && this.op === 'look' && this.turned > .35 && this.turnT < .7 && Math.abs(this.err) < .7 && !this.helping) this.learn('look')
    if (A && !dir) dir = [A.x, -A.y]; if ((op === 'stick' || op === 'home') && !now && this.knows('stick') && !this.knows('look') && (Math.abs(this.err) > 1.2 || (this.op === 'look' && this.turned > 0 && Math.abs(this.err) > .05)) && !p.climbing && !p.seek) { op = ge = 'look'; dir = [Math.sign(this.err), 0] }
    // 系統幫忙走一段：看得出是系統在推
    this.auto = g.autoT > 0 && !!p.seek; if (this.auto) { op = 'stick'; ge = 'stick'; now = true }
    if (fl.assisted || this.helping) this.auto = true
    if (op === 'weave' && this.weaveStep !== g.step) { this.restartWait(); this.wrong = 0; this.weaveStep = g.step }
    if (op !== this.op) { if (!(fl.st === 'fly' && (this.op === 'fly' || this.op === 'turn'))) this.restartWait(); this.op = op; this.since = 0; this.wrong = 0; this.away = 0; if (op !== 'look') this.turned = 0 }
    this.way = !this.rest && op !== 'beat' && !!dir && this.has && !this.auto && this.to.distanceToSquared(c) > 100 && !NOPUSH.includes(op as Op)
    if (dir) { const an = Math.round(Math.atan2(dir[1], dir[0]) / 0.262) * 0.262; this.dx = Math.round(Math.cos(an) * 100) / 100; this.dy = Math.round(Math.sin(an) * 100) / 100 }
    // 正在做對：手指讓開
    const push = !!A && m > 0.35 && (mx * A.x + my * A.y) / m > 0.3, doing = !this.auto && ((ge === 'stick' && op !== 'turn' && fl.st !== 'fly' && push) || (op === 'home' && (push || !!p.seek)) || (ge === 'look' && this.turnT < 0.7) || (ge === 'phero' && i.phero && push) || ((ge === 'bite' || ge === 'stick') && !!p.seek) || (ge === 'hold' && i.hold) || (ge === 'rally' && g.calledT < 1.2) || (op === 'beat' && this.knows('beat') && g.rhythm.combo > 2)); if (op !== 'beat' || doing) this.drum = false; this.okT = doing ? this.okT + dt : 0
    if (ge === 'phero' && i.phero && !doing) ge = 'stick' // 已經按住了：只剩左手要推
    if (doing) { this.since = 0; if (ge === 'stick' || ge === 'phero') this.wrong = 0 }
    if (!this.helping && op) {
      this.wait += dt
      if (!this.replayed && (this.wait >= 20 || this.retry >= 2)) {
        this.replayed = true; this.wait = this.retry = 0; g.hud.replay()
      }
      if (this.replayed && this.retry >= 2) this.wait = 20
    }
    g.hud.flag('assist', 'on', this.offered)
    const stuck = this.replayed || this.idle > 5 || this.wrong > 1 || nd > 0, known = !op || this.knows(op as Op), keep = ge === 'stick' && doing && this.shown === 'stick' && this.gest === 'stick' && this.okT < 0.7 /* 方向推對了再多留一下，看得清楚要往哪邊繞 */, show = keep || !!ge && !doing && (now || (known ? stuck || this.drum /* 拍子要連著按：示範到接上三下為止 */ || (op === 'phero' && i.phero && this.idle > 1) || ((!!h || NEAR.includes(op as Op)) && this.since > (op === 'phero' || op === 'fight' || op === 'call' ? 1 : 3)) : this.since > 0.35))
    if (show && op === 'beat') this.drum = true; this.gest = show || (this.replayed && !!ge && !doing) ? ge : ''; if (show) this.shown = ge; this.lit = !doing && (show || !!h) ? (ge === 'phero' || ge === 'rally' || ge === 'drop' ? ge : ge === '' || ge === 'stick' || ge === 'look' || ge === 'dodge' ? '' : 'bite') : ''
    if (this.wet && !rain) {
      this.wet = false
      if (this.rainMoved && this.rainHits === pot.rain.hits && this.rainStart.distanceTo(c) > 3 && p.inv <= 0 && !p.b.fly && !p.dead) this.learn('dodge')
      else this.miss()
    }
  }
  /** 重看一次：這一局用得到的、學過的，現在輪到的排第一個 */
  list(): { op: Op; gest: Gest; icon: string; card: string }[] {
    const g = this.g
    if (g.mission?.id === 'b6') {
      if (g.wave >= g.mission.steps.length) return [{op:'weave',gest:'',icon:'bridge',card:I.clock}]
      return g.mission.steps.slice(g.step).map(step => {
        const show = typeof step.show === 'function' ? step.show(g) : step.show
        return { op:'weave', gest:step.hint?.(g) === 'rally' ? 'rally' : 'bite', icon:'bridge', card:show[0] }
      })
    }
    const s: Op[] = ['stick', 'look', 'bite', 'home'], K = Object.keys(CARD) as Op[], here = (k: Op) => (MAP.id === 'pot' ? k !== 'bridge' : !['milk', 'move', 'fly', 'dig', 'turn', 'shed'].includes(k)), l = [...(this.op && CARD[this.op] ? [this.op] : []), ...s, ...K.filter((k) => here(k) && (this.knows(k) || (this.g.pot.flight.st !== 'off' && ['turn', 'fly', 'shed', 'dig'].includes(k))))], out: { op: Op; gest: Gest; icon: string; card: string }[] = []
    for (const k of l) { const [gest, icon, card] = CARD[k]!; if (k === 'weave') continue; if (!out.some((o) => o.op === k)) out.push({ op: k, gest, icon, card: card() }) } return out
  }
  /** 自由活動、加碼時間、搶收：最近的一件事 */
  forage(): THREE.Vector3 | null {
    const g = this.g, c = g.player.b.c, F = g.food; if (g.player.carry) return NEST; if (g.player.grip) return g.player.grip.goal ?? NEST; let b: THREE.Vector3 | null = null, bd = 1e9
    for (const x of F.items) { if (x.done || x.holder || x.eat > 0 || x.locked || x.dry || (x.perched && MAP.id === 'pot') || (x.def.big && F.count(x) >= F.need(x))) continue; const d = x.c.distanceTo(c) + (x.def.big ? 0 : 60) + (hyp(x.c.x, x.c.z) < 24 ? 400 : 0); if (d < bd) { bd = d; b = x.c } }
    if (g.pot.on) { const h = g.herd, q = h.carrying ? null : (h.near(c, 500, (x) => x.pad < 0 || h.wilt[x.pad] > 0.62) ?? h.near(c, 500, (x) => x.milk >= 1 && x.pad >= 0)); if (h.carrying) { const k = h.fresh(); return h.at(k) } if (q && q.p.distanceTo(c) < bd + 80) return q.p } return b
  }
}
/** 以前玩過的存檔：照進度算學會了哪些，不用重教 */
export function seed(s: { mission: number; ch2: number; ch3: number; delivered: number; stars?: number[] }): string[] {
  const l: Op[] = []
  if (s.mission >= 1) l.push('stick', 'bite')
  if (s.stars?.[1] === 3) l.push('beat')
  if (s.ch2 >= 1) l.push('bridge')
  return l.map((k) => 'k:' + k)
}
export { clamp }
