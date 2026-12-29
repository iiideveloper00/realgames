import { I } from './icons'
import { dayFan } from '../game/daily'
import { clamp } from '../core/math'
import { VIEW } from '../core/view'
import { after, clock } from '../core/clock'
import type { Job } from '../core/slice'

const H = (s: string) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild as HTMLElement }
type Ic = keyof typeof I
/** 挑戰條件：一顆圖示加一個數字，達成就變金色；點一下才看到文字 */
export interface GoalV { icon: string; v: string; t: string; on: boolean; fresh?: boolean }
const goal = (g: GoalV) => `<li class="${g.on ? 'on' : ''}${g.fresh ? ' fresh' : ''}" data-t="${g.t}" aria-label="${g.t}">${I[g.icon as Ic]}${g.v ? `<b>${g.v}</b>` : ''}</li>`
const marks = (b: number) => [1, 2, 4].map(k => `<q class="${b & k ? 'on' : ''}"></q>`).join('')
/** 一年的圓環：四段是四季，亮的部分是走到哪裡 */
const ring = (k: number, inner: string, _s = 0) => `<div class="ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" pathLength="100" class="t"/><circle cx="20" cy="20" r="17" pathLength="100" class="v" style="stroke-dasharray:100;stroke-dashoffset:${(1 - k) * 100}"/><circle cx="20" cy="20" r="17" pathLength="100" class="g"/></svg><div>${inner}</div></div>`
export interface Btn { days?: number; t: string; go: () => void; main?: boolean; icon?: Ic; /** 只畫圖示，字留給輔助朗讀 */ bare?: boolean; done?: boolean }
function crown(days: number) {
  const { feathers, season, awards } = dayFan(days)
  const color = ['#98dabe','#79c7f1','#f1b16d','#f2eddc'][season]
  const fan = Array.from({length:7},(_,i) =>
    `<path transform="rotate(${(i-3)*23} 32 37)" fill="${i < feathers ? color : 'currentColor'}" opacity="${i < feathers ? 1 : .23}" d="M32 17Q26 10 32 3Q38 10 32 17"/>`).join('')
  const gems = Array.from({length:awards},(_,i) => `<circle cx="${32+(i-(awards-1)/2)*7}" cy="55" r="2.4" fill="#e7b658"/>`).join('')
  return `<svg class="crown" aria-hidden="true" viewBox="0 0 64 64">${fan+gems}</svg>`
}

/** 所有畫面上的介面。平時沒有文字：目標是圖示，教學是手勢；玩家卡住很久才出現一句話 */
export class Hud {
  root = document.getElementById('ui')!; pad: HTMLElement; stick: HTMLElement; knob: HTMLElement; tuck: HTMLElement; brake: HTMLElement
  private e: Record<string, HTMLElement> = {}; private last: Record<string, string | number | boolean | null> = {}; private toastT = () => { }; private cap = () => { }; /** 正在按住的那顆長按鈕：外層選單蓋上來、切走時要取消 */ dropHold = () => { }
  click: () => void = () => { }
  private spd!: Text; private altN!: Text; private arr!: HTMLElement; private stamI!: HTMLElement; private mkN!: Text; private mkA!: HTMLElement
  constructor() {
    this.root.innerHTML = `

<div id="hud" class="hide">
  <div id="pad"></div>
  <div id="rollPad"><div class="rail"><i></i><div class="finger">${I.finger}</div></div></div>
  <button id="bypass" aria-label="略過這道縫">略過</button>
  <div id="stick"><i></i><b>${I.finger}</b></div>
  <div id="obj" role="status"></div>
  <div id="gauge"><div><b>0</b></div><span>${I.alt}${I.low}<s>0</s><em></em></span></div>
  <div id="stam"><i></i><u></u></div>
  <button id="pause" class="ib" aria-label="暫停">${I.pause}</button>
  <button id="mini" aria-label="打開地圖"><div class="mm"></div><b></b></button>
  <button id="brake" class="act" aria-label="煞車">${I.brake}</button>
  <button id="tuck" data-action="" class="act" aria-label="收翅">${I.tuck}</button>
  <div id="mark" class="mk"><div class="ic"></div><span>0</span><svg class="ar" viewBox="0 0 24 24"><path d="M12 3l6 9H6z" fill="currentColor"/></svg></div>
  <div id="lead"><i></i></div>
  <div id="food"><div class="ic">${I.nest}</div><u><i></i></u></div>
  <div id="danger"><div class="ic">${I.eagle}</div><u><i></i></u></div>
  <div id="teach"><div class="tr"></div><div class="fg">${I.finger}</div></div>
</div>
<div id="cap"><h2></h2><p></p></div>
<div id="toast"></div>
<div id="sty"></div>
<div id="flash"></div>
<div id="panel" class="hide"></div>`
    this.e.load = document.getElementById('load')!; for (const k of ['hud', 'rollPad', 'bypass', 'obj', 'gauge', 'stam', 'mark', 'lead', 'food', 'danger', 'teach', 'cap', 'toast', 'sty', 'panel', 'flash', 'pause']) this.e[k] = this.root.querySelector('#' + k)!
    const q = (s: string) => this.root.querySelector(s) as HTMLElement; this.pad = q('#pad'); this.stick = q('#stick'); this.knob = q('#stick i'); this.tuck = q('#tuck'); this.brake = q('#brake')
    const txt = (s: string) => q(s).firstChild as Text; this.spd = txt('#gauge b'); this.altN = txt('#gauge s'); this.arr = q('#gauge em'); this.stamI = q('#stam i'); this.mkN = txt('#mark span'); this.mkA = q('#mark .ar')
    // 一手按著搖桿時，另一手點選單，瀏覽器不會送 click：自己補一個，並擋掉可能重複的
    const T = new Map<number, HTMLElement | null>(), M = new Set<number>(); let lb: HTMLElement | null = null, lt = 0; const btn = (e: Event | Element | null) => (((e instanceof Event ? e.target : e) as Element | null)?.closest?.('button:not(.act):not(.hold), [data-t]') ?? null) as HTMLElement | null
    document.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; T.set(e.pointerId, btn(e)); if (T.size > 1) for (const k of T.keys()) M.add(k) }, true)
    document.addEventListener('pointerup', e => { const b = T.get(e.pointerId); T.delete(e.pointerId); if (M.delete(e.pointerId) && b && btn(document.elementFromPoint(e.clientX, e.clientY)) === b) { lb = b; lt = performance.now(); b.click() } }, true)
    document.addEventListener('pointercancel', e => { T.delete(e.pointerId); M.delete(e.pointerId) }, true)
    document.addEventListener('click', e => { if (e.isTrusted && lb && btn(e) === lb && performance.now() - lt < 400) { e.stopImmediatePropagation(); e.preventDefault() } }, true)
    addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault())
  }
  /** 值變了才回 true：沒變就完全不碰畫面 */
  private ch(k: string, v: string | number | boolean | null) { if (this.last[k] === v) return false; this.last[k] = v; return true }
  /** 按鈕換用途：貼樹冠時收翅鍵變衝刺；教孩子時煞車鍵變放手 */
  mode(chase: boolean, drop: boolean) {
    if (this.ch('m1', chase)) { this.tuck.innerHTML = chase ? I.sprint : I.tuck; this.tuck.setAttribute('aria-label', chase ? '衝刺' : '收翅') }
    if (this.ch('m2', drop)) { this.brake.innerHTML = drop ? I.drop : I.brake; this.brake.setAttribute('aria-label', drop ? '放手' : '煞車'); this.brake.classList.toggle('big', drop) }
  }
  style(name: string, p: number, chain: number) { const e = this.e.sty; e.setAttribute('aria-label', name); e.innerHTML = `<i>+${p}</i>${chain > 1 ? `<em>× ${chain}</em>` : ''}`; if (e.classList.contains('on')) { e.className = ''; void e.offsetWidth } e.className = 'on' }
  get miniBox() { return this.e.mini ??= this.root.querySelector('#mini') as HTMLElement }
  /** 整張地圖：只有地圖，沒有說明；第一次打開時用手指示範拖動，再示範縮放 */
  mapPanel(go: () => void, show = false) {
    const p = this.open('map', `<canvas></canvas><b class="yp"></b>${show ? `<div class="mapDemo pan"><i>${I.finger}</i><i>${I.finger}</i></div>` : ''}<button class="ib x" aria-label="關閉地圖">${I.close}</button>`)
    p.querySelector('.x')!.addEventListener('click', () => { this.click(); go() }); return p
  }
  onPause(f: () => void) { this.e.pause.addEventListener('click', f) }
  progress(k: number, err = '') { (this.e.load.querySelector('.lb i') as HTMLElement).style.transform = `scaleX(${k})`; if (err) (window as any).__err(err) }
  /** 介面先暖機：遊玩中會出現的每一種樣子各拍一份分身，疊在載入圖底下用看不見的濃度畫過，之後第一次出現就不會頓 */
  private warmEl: HTMLElement | null = null
  unprime() { this.warmEl?.remove(); this.warmEl = null }
  *primer(): Job<void> {
    const W = this.warmEl = H('<div id="warm"></div>'); document.body.append(W); const e = this.e, snap = () => { const c = this.root.cloneNode(true) as HTMLElement; c.removeAttribute('id'); c.className = ''; c.querySelector('#hud')!.classList.remove('hide', 'l1', 'l2'); W.append(c) }, G1: GoalV[] = [{ icon: 'aim', v: '0', t: '', on: false }, { icon: 'tuck', v: '220', t: '', on: true }], none = () => { }
    const at = (k: HTMLElement, x: number, y: number) => k.style.transform = `translate(${x}px,${y}px)`, w = innerWidth, h = innerHeight, step = ['steer', 'tuck', 'nest', 'thermal', 'up', 'nest']
    this.say('第一次俯衝', 9e4, G1); this.marker({ x: w * .6, y: h * .4, off: true, ang: 0 }, 'thermal', 140); this.teach('steer'); this.objective(step, 1, ''); this.gauge(88, 120, .8, 1, 2, false); at(this.stick, w * .2, h * .7); this.lead({ x: w * .5, y: h * .6 }, 1.4); this.note('prey'); this.style('', 100, 1); this.side('food', .6); snap(); yield
    this.marker({ x: w * .6, y: h * .4, off: false, ang: 0 }, 'nest', 340); this.nudge(true); this.teach('steer', true); this.objective(step, 2, ''); this.gauge(168, 90, .2, 1, -6, true); this.lead({ x: w * .5, y: h * .6 }, 2.3, true); this.note('eagle', true); this.style('', 140, 3); this.side('food', null); this.side('danger', .8); this.tuck.classList.add('on'); this.brake.classList.add('big'); this.miniBox.classList.add('hintm'); snap(); yield
    this.tuck.dataset.action = 'tuck'; this.tuck.classList.remove('on'); this.brake.classList.remove('big'); this.miniBox.classList.remove('hintm'); this.marker({ x: w * .55, y: h * .4, off: false, ang: 0 }, 'prey', 10); this.teach('tuck', true); this.press(true); this.gauge(246, 60, .8, 1, 0, true, true); this.toast('按住收翅', true); snap(); yield
    this.tuck.dataset.action = ''; this.press(false); this.teach('push', true, 6); this.able(false, false); snap(); yield; this.teach('brake'); this.able(true, true); snap(); yield; this.teach('release', false, 0, false); snap(); yield; this.teach('push', true, 0, true, 'translate(22vw,70vh)'); snap(); yield
    this.marker({ x: w * .7, y: h * .5, off: false, ang: 0 }, 'quill', 0, 7); this.objective(['clock', 'clock', 'clock', 'clock', 'clock', 'clock', 'nest'], 0, ''); this.teach('push', false, 4); snap(); yield
    this.pause({ vol: .8, set: none, go: none, map: none, ask: none, retry: none, home: none }); snap(); yield; this.result({ ok: true, title: '長羽', score: { n: 640, rec: true }, goals: G1, life: { a: 0, b: .2 }, feathers: [], btns: [{ t: '下一章', main: true, icon: 'wSharp', go: none }, { t: '回標題', icon: 'home', go: none }] }); snap(); this.hidePanel()
    this.teach(null); this.marker(null); this.lead(null); this.nudge(false); this.side('danger', null); this.clearCaption(); e.toast.className = e.sty.className = ''; this.toastT(); this.fastT = 0; e.gauge.className = ''; this.last = {}
  }
  /** 首頁圖還蓋著 */ cover = true; private later: [string, number, GoalV[]] | null = null
  /** 3D 接手。載入中就按了起飛：字和鈕先淡掉，圖再淡進飛行，開場大字等圖退了才出來 */
  loaded(flying = false) {
    const e = this.e.load; e.classList.toggle('go', flying); after(flying ? 60 : 0, () => { e.classList.add('out'); this.fading = e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: flying ? 320 : 600, easing: 'ease', fill: 'forwards' }); after(flying ? 320 : 620, () => { e.remove(); this.cover = false; const L = this.later; this.later = null; if (L) this.say(...L) }) })
  }
  private flightToast = false
  private reward = false
  pauseReward(on: boolean) { if (this.reward) this.e.toast.style.visibility = on ? 'hidden' : '' }
  catchPad(dir: number | null) {
    if (!this.ch('catchDir', dir)) return
    const p = this.e.rollPad
    p.classList.toggle('talon', dir !== null)
    p.style.setProperty('--tilt', (dir ?? 0) * 34 + 'deg')
    this.e.bypass.setAttribute('aria-label', dir === null ? '略過這道縫' : '略過這一棒')
  }
  sea(on: boolean, ready = false, demo = false, skip = false, rolling = false, out = false, hits = 0, precise = false) {
    if (this.ch('sea', on)) this.e.hud.classList.toggle('sea', on)
    if (!on) return
    if (this.ch('hits', hits)) this.e.obj.dataset.hits = String(hits)
    const p = this.e.rollPad
    if (this.ch('litSlit', ready)) p.classList.toggle('lit', ready)
    if (this.ch('edgeTime', precise)) p.classList.toggle('precise', precise)
    if (this.ch('edgeDemo', demo)) p.classList.toggle('demo', demo)
    if (this.ch('edgeRoll', rolling)) p.classList.toggle('rolling', rolling)
    if (this.ch('edgeOut', out)) p.classList.toggle('out', out)
    if (this.ch('edgeSkip', skip)) this.e.bypass.classList.toggle('on', skip)
  }
  clearFlight() {
    this.sea(false)
    this.catchPad(null)
    this.pauseReward(false); this.reward = false
    clock.clearPlay(); this.clearCaption(); this.toastT(); this.e.toast.className = ''
    this.e.sty.className = ''
    this.miniBox.querySelector('.tap')?.remove(); this.miniBox.classList.remove('hintm')
    this.fastT = this.numT = 0; this.flash('transparent')
  }
  show(on: boolean) { if (!on && this.flightToast) { this.toastT(); this.e.toast.className = '' } this.e.hud.classList.toggle('hide', !on) }
  /** 任務進度：走過的是實心點，現在這一步是大圖示，外圈是進度 */
  objective(icons: string[], cur: number, label: string) {
    const a = this.ch('ob', icons.length), b = this.ch('oc', cur), c = this.ch('oi', icons[cur]); if (!a && !b && !c) return
    const o = this.e.obj; o.setAttribute('aria-label', label); o.innerHTML = icons.map((k, i) => i === cur ? `<div class="now">${ring(0, I[k as Ic])}</div>` : `<q class="${i < cur ? 'on' : ''}"></q>`).join(''); this.last.bar = -9; this.ringV = o.querySelector('.ring .v')
  }
  race(on: boolean, elapsed: number, misses: number) {
    const left = Math.max(0, Math.ceil(60 - elapsed))
    if (!this.ch('race', on ? left + misses * 61 : -1)) return
    if (on) this.e.obj.dataset.race = `${Math.floor(left / 60)}:${String(left % 60).padStart(2,'0')}  ×${misses}`
    else delete this.e.obj.dataset.race
  }
  private ringV: SVGElement | null = null
  bar(k: number | null) { const v = k === null ? 0 : Math.round(clamp(k) * 60) / 60; if (this.ch('bar', v) && this.ringV) this.ringV.style.strokeDashoffset = '' + (1 - v) * 100 }
  /** 第一次玩：先只有體力條；進度等要找路了才出來，高度第二章才有 */
  lite(k: 0 | 1 | 2) { if (this.ch('li', k)) { this.e.hud.classList.toggle('l1', k > 0); this.e.hud.classList.toggle('l2', k > 1) } }
  private fastT = 0; private numT = 0
  overlay = { gauge: 42, status: false, caption: 0, liftX: 0, liftY: 0 }
  needsAltitude(dt: number) { return this.numT <= dt }
  gauge(kmh: number, alt: number, st: number, max: number, rising: number, tired: boolean, dive = false, lowGoal = false, dt = 0, progress = 0) {
    // 時速只在俯衝時跳出來；衝完再留一下讓人看到最後的數字
    const G = this.e.gauge; if (this.ch('lowGoal', lowGoal)) G.classList.toggle('lowGoal', lowGoal); this.fastT = dive ? .9 : Math.max(0, this.fastT - dt); const dv = this.fastT > 0; if (this.ch('dv', dv)) G.classList.toggle('dv', dv)
    this.overlay.gauge = dv ? lowGoal ? 105 : 84 : 42
    if (this.ch('lowStage', progress)) G.dataset.low = String(progress)
    if (this.warmEl || (this.numT -= dt) <= 0) {   // 數字一秒換十次就夠看，也只換看得到的那一個
      this.numT = .09; const s = Math.round(kmh); if ((dv || this.warmEl) && this.ch('sp', s)) this.spd.nodeValue = '' + s; if (this.ch('fa', s > 150)) G.classList.toggle('fast', s > 150); if (this.ch('ho', s > 220)) G.classList.toggle('hot', s > 220)
      const a = alt < 40 ? Math.round(alt) : Math.round(alt / 5) * 5, r = rising > 1.2 ? 1 : rising < -4 ? -1 : 0; if ((!dv || lowGoal) && this.ch('al', a)) this.altN.nodeValue = '' + a; if (this.ch('ar', r)) this.arr.className = r > 0 ? 'up' : r < 0 ? 'dn' : ''
    }
    const q = Math.round(clamp(st / max) * 150) / 150; if (this.ch('st', q)) this.stamI.style.transform = `scaleX(${q})`; if (this.ch('sm', max)) this.e.stam.style.setProperty('--w', 150 * max + 'px'); const low = st < .25 || tired; if (this.ch('sl', low)) this.e.stam.classList.toggle('low', low)
  }
  /** 世界標記；off = 在畫面外，用箭頭指方向 */
  marker(m: null | { x: number; y: number; off: boolean; ang: number }, kind: Ic = 'flock', dist = 0, seconds = 0) {
    const e = this.e.mark; if (this.ch('mv', !!m)) e.classList.toggle('on', !!m); if (!m) return
    if (this.ch('mk', kind)) { e.querySelector('.ic')!.innerHTML = I[kind]; e.dataset.k = kind } const d = seconds || (dist > 25 ? Math.round(dist / 10) * 10 : 0); if (this.ch('md', d)) this.mkN.nodeValue = d ? '' + d : ''
    if (this.ch('mo', m.off)) e.classList.toggle('off', m.off); const dn = m.off && Math.cos(m.ang) < -.2; if (this.ch('mn', dn)) e.classList.toggle('dn', dn)
    const x = Math.round(m.x * 2) / 2, y = Math.round(m.y * 2) / 2, a = this.ch('mx', x), b = this.ch('my', y); if (a || b) e.style.transform = `translate(${x}px,${y}px)`; if (m.off) { const r = Math.round(m.ang * 50) / 50; if (this.ch('mr', r)) this.mkA.style.transform = `rotate(${r}rad) translateY(-31px)` }
  }
  lead(m: null | { x: number; y: number }, k = 1, good = false) {
    const e = this.e.lead; if (this.ch('le', !!m)) e.classList.toggle('on', !!m); if (!m) return
    const x = Math.round(m.x * 2) / 2, y = Math.round(m.y * 2) / 2, a = this.ch('lx', x), b = this.ch('ly', y); if (a || b) e.style.transform = `translate(${x}px,${y}px)`; const s = Math.round(k * 50) / 50; if (this.ch('lk', s)) (e.firstElementChild as HTMLElement).style.transform = `scale(${s})`; if (this.ch('lg', good)) e.classList.toggle('good', good)
  }
  side(k: 'food' | 'danger', v: number | null, ic: Ic = k === 'food' ? 'nest' : 'eagle') { if (this.ch(k === 'food' ? 'sdFood' : 'sdDanger', ic)) this.e[k].querySelector('.ic')!.innerHTML = I[ic]; const q = v === null ? -1 : Math.round(clamp(v) * 60) / 60; if (!this.ch(k, q)) return; const e = this.e[k]; e.classList.toggle('on', q >= 0); e.classList.toggle('warn', q >= 0 && (k === 'food' ? q < .3 : q > .6)); if (q >= 0) (e.querySelector('u i') as HTMLElement).style.transform = `scaleX(${q})` }
  /** 示範的手指。steer 左右都推、push 往 way 那一邊推（0 右、2 下、4 左、6 上）、tuck 和 brake 按在鈕上、release 把按著收翅的手放開。
   *  more：示範了幾秒還沒照做，畫得更醒目。ok：正在做對，手指變淡、但還沒做滿不會收。held：手指已經握著搖桿，示範就跟著搬到那裡。
   *  收起時位置要留著，不然淡出那一下會跳到左上角 */
  teach(k: 'steer' | 'push' | 'tuck' | 'brake' | 'release' | 'releaseBrake' | null, more = false, way = 0, ok = false, anchor = '', regrip = false, repress = false) {
    const c = this.e.teach, held = !!anchor, pad = k === 'steer' || k === 'push'
    if (k === 'push' && this.ch('ta', way)) { const t = way * Math.PI / 4; c.style.setProperty('--turn', way * 45 + 'deg'); c.style.setProperty('--x', Math.round(Math.cos(t) * 60) + 'px'); c.style.setProperty('--y', Math.round(Math.sin(t) * 60) + 'px') }
    if (k) { const at = pad ? anchor : ''; if (this.ch('tt', at)) c.style.transform = at }
    const flags = k ? +more + 2 * +ok + 4 * +(pad && held) + 8 * +(pad && regrip) + 16 * +(pad && repress) : 0, changed = this.ch('te', k)
    if (!this.ch('tf', flags) && !changed) return
    if (k) c.className = `on ${k}${more ? ' more' : ''}${ok ? ' ok' : ''}${pad && held ? ' held' : ''}${pad && regrip ? ' lift' : pad && repress ? ' again' : ''}`; else c.classList.remove('on')
    this.miniBox.classList.toggle('mute', !!k); this.stick.classList.toggle('show', pad); this.stick.classList.toggle('good', pad && ok); this.tuck.classList.toggle('let', k === 'release'); this.brake.classList.toggle('let', k === 'releaseBrake')
    this.tuck.classList.toggle('glow', k === 'tuck'); this.tuck.classList.toggle('more', k === 'tuck' && more)
    this.brake.classList.toggle('glow', k === 'brake'); this.brake.classList.toggle('more', k === 'brake' && more)
  }
  replayPush() {
    for (const a of this.e.teach.querySelector('.fg')!.getAnimations()) a.currentTime = 0
  }
  /** 現在按了有沒有用：有用的亮、沒用的暗 */
  able(tuck: boolean, brake: boolean) { if (this.ch('at', tuck)) this.tuck.classList.toggle('dim', !tuck); if (this.ch('ab', brake)) this.brake.classList.toggle('dim', !brake) }
  /** 遊戲在幫忙轉彎：搖桿頭自己動（金色），不是玩家推的 */
  drift(x: number) { const on = x !== 0; if (this.ch('dr', on)) this.stick.classList.toggle('auto', on); if (on && this.ch('dx', Math.round(x * 20))) this.stick.style.setProperty('--ax', Math.round(x * 20) / 20 + '') }
  press(on: boolean) { if (this.ch('pr', on)) this.tuck.classList.toggle('demo', on) }
  /** 一陣子沒有靠近目標：標記放大 */
  nudge(on: boolean) { if (this.ch('nu', on)) this.e.mark.classList.toggle('more', on) }
  /** 完成一步 */
  pop() { this.e.obj.classList.add('pop'); this.flash('radial-gradient(transparent 55%, #ffd9a066)', 620) }
  caption(t: string, ms = 3200, goals: GoalV[] = []) { if (this.cover) this.later = [t, ms, goals]; else this.say(t, ms, goals) }
  private say(t: string, ms: number, goals: GoalV[]) { const c = this.e.cap; c.querySelector('h2')!.textContent = t; c.querySelector('p')!.innerHTML = goals.length ? `<ul class="gl">${goals.map(goal).join('')}</ul>` : ''; if (c.classList.contains('on')) { c.classList.remove('on'); void c.offsetWidth } c.classList.add('on'); this.cap(); this.overlay.caption = VIEW.h * .07 + clamp(VIEW.h * .08, 24, 42) * 1.3 + (goals.length ? 50 : 0); this.root.classList.add('cp'); this.cap = after(ms, () => { c.classList.remove('on'); this.cap = after(850, () => { this.overlay.caption = 0; this.root.classList.remove('cp') }, true) }, true) }
  clearCaption() { this.overlay.caption = 0; this.cap(); this.later = null; this.e.cap.classList.remove('on'); this.root.classList.remove('cp') }
  toast(t: string, warn = false, ms = 1900, reward = false) { this.pauseReward(false); this.reward = reward; const e = this.e.toast; e.textContent = t; e.className = warn ? 'warn on' : 'on'; this.toastT(); this.flightToast = !reward && !this.e.hud.classList.contains('hide'); this.toastT = after(ms, () => e.classList.remove('on'), reward || this.flightToast) }
  /** 閃一下圖示（和一個數字），不用讀字 */
  note(icon: Ic | null, warn = false, v = '', reward = false) { this.toast('', warn, icon || !v ? 1300 : 1500, reward); this.e.toast.innerHTML = (icon ? I[icon] : '') + (v ? `<b>${v}</b>` : ''); this.e.toast.classList.add('ic') }
  hintMap() { const m = this.miniBox, t = H(`<div class="tap">${I.finger}</div>`); m.append(t); m.classList.add('hintm'); after(6000, () => { m.classList.remove('hintm'); t.remove() }, true) }
  private flashing?: Animation
  private fading?: Animation
  private transitions: Animation[] = []
  freeze(on: boolean) {
    if (on) this.transitions = (document.getAnimations?.() ?? []).filter(a => 'transitionProperty' in a && a.playState === 'running')
    for (const a of [this.flashing, this.fading, ...this.transitions]) {
      if (on && a?.playState === 'running') a.pause()
      if (!on && a?.playState === 'paused') a.play()
    }
    if (!on) this.transitions = []
  }
  flash(c: string, ms = 260) {
    const f = this.e.flash
    this.flashing?.cancel(); f.style.background = c
    if (c !== 'transparent') this.flashing = f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease' })
  }
  // ---------- 面板 ----------
  /** 換場前先讓面板淡掉；這段時間按不到，不會連點兩次 */
  bye() { this.e.panel.classList.add('bye') }
  hidePanel() { this.e.panel.className = 'hide'; this.e.panel.innerHTML = '' }
  private open(cls: string, html: string) { const p = this.e.panel; p.style.animation = this.cover ? 'none' : ''; p.className = cls; p.innerHTML = html; return p }
  private btns(box: HTMLElement, L: Btn[]) { for (const b of L) { const e = H(`<button class="bt${b.main ? ' main' : ''}${b.bare ? ' bare' : ''}${b.done ? ' done' : ''}" aria-label="${b.t}">${b.days !== undefined ? crown(b.days) : ''}${b.icon ? I[b.icon] : ''}${b.bare ? '' : `<span>${b.t}</span>`}</button>`); e.addEventListener('click', () => { this.click(); b.go() }); box.append(e) } }
  /** 圖示點一下才顯示那幾個字 */
  private peek(p: HTMLElement) { p.querySelectorAll('[data-t]').forEach(e => e.addEventListener('click', () => { this.click(); this.toast((e as HTMLElement).dataset.t!, false, 2200) })) }
  /** 首頁那顆主要的鈕 */ go = () => { }
  title(o: { /** 第一次玩：只有一顆大大的起飛，手指點在上面 */ fresh: boolean; main: Btn; more: Btn[]; missions: { n: string; icon: string; open: boolean; cur: boolean; bits: number; /** 做到第幾步／共幾步 */ at?: [number, number]; go: () => void }[]; page: number; life: { name: string; k: number; go: () => void } | null; settings: () => void; map: () => void }) {
    const next = o.missions.find(m => m.cur)
    const p = this.open('title', `<div class="tt"><h1>獵隼天際</h1><div class="bs"></div><small>${next?.n ?? '今日飛行'}</small></div><button class="ib chapters" aria-label="選關">${I.map}</button>`)
    this.go = o.main.go
    this.btns(p.querySelector('.bs')!, [{ ...o.main, main: true }])
    if (o.fresh) p.querySelector('.bs .bt')!.append(H(`<div class="tap">${I.finger}</div>`))
    this.portal(p)
    p.querySelector('.chapters')!.addEventListener('click', () => {
      this.click()
      this.open('title atlas', `<div class="ms"></div><div class="extras"></div><button class="ib close" aria-label="返回">${I.close}</button>`)
      p.querySelector('.close')!.addEventListener('click', () => this.title(o))
      const extras: Btn[] = [...o.more]
      if (o.life) extras.push({ t: '家族與羽毛', icon: 'family', go: o.life.go })
      extras.push({ t: '設定', icon: 'gear', go: o.settings })
      this.btns(p.querySelector('.extras')!, extras.map(b => ({...b, bare:true})))
      const ms = p.querySelector('.ms') as HTMLElement, draw = (pg: number) => {
        ms.innerHTML = ''; const L = o.missions.slice(pg * 4, pg * 4 + 4)
        const turn = (to: number) => { if (to < 0 || to * 4 >= o.missions.length) return; const t = H(`<button class="pg" aria-label="看第${'一二三四五'[to]}季"><svg viewBox="0 0 24 24"><path d="${to < pg ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`); t.addEventListener('click', () => { this.click(); draw(to) }); ms.append(t) }; turn(pg - 1)
        L.forEach(m => { const b = H(`<button class="mi${m.cur ? ' cur' : ''}" aria-label="${m.n}" ${m.cur ? 'aria-current="step"' : ''} ${m.open ? '' : 'disabled'}><i class="scene" style="--cell:${m.icon === 'beacon' ? 8 : o.missions.indexOf(m)}">${m.icon === 'beacon' ? I.beacon : ''}</i><strong>${m.n}</strong><u>${m.open ? m.at ? Array.from({ length: Math.min(m.at[1], 7) }, (_, k) => `<q class="s${k < Math.floor(m.at![0] * Math.min(7, m.at![1]) / m.at![1]) ? ' on' : ''}"></q>`).join('') : m.bits ? marks(m.bits) : '' : I.lock}</u></button>`); if (m.open) b.addEventListener('click', () => { this.click(); m.go() }); ms.append(b) }); turn(pg + 1)
      }; draw(o.page)
    })
  }
  result(o: { days?: number; ok: boolean; title: string; tip?: string; btns: Btn[]; score?: { n: number; rec: boolean }; goals?: GoalV[]; life?: { a: number; b: number }; feathers?: { c: HTMLCanvasElement; n: string }[]; next?: string[] }) {
    const L = o.life, p = this.open(o.ok ? 'res ok' : 'res bad', `<div class="cd"><h2>${o.title}</h2>${o.tip ? `<p>${o.tip}</p>` : ''}${o.score ? `<div class="sc"><b>${o.score.n}</b>${o.days !== undefined ? crown(o.days) : ''}${o.score.rec ? I.quill : ''}</div>` : ''}${o.goals || L ? `<div class="rw3">${L ? ring(L.a, I.family) : ''}<ul class="gl">${(o.goals ?? []).map(goal).join('')}</ul></div>` : ''}<div class="nf"></div><div class="bs"></div>${o.next ? `<div class="tom"><span>明天</span>${o.next.map(k => I[k as Ic]).join('')}</div>` : ''}</div>`)
    this.btns(p.querySelector('.bs')!, o.btns.map(b => b.main ? b : { ...b, bare: true })); this.peek(p)
    if (L) { const c = p.querySelector('.rw3 .ring .v') as SVGElement; after(500, () => c.style.strokeDashoffset = `${(1 - L.b) * 100}`) }
    for (const f of o.feathers ?? []) { const e = H(`<div class="fe new"><i></i><span>${f.n}</span></div>`); e.querySelector('i')!.append(f.c); p.querySelector('.nf')!.append(e) }
  }
  /** 家族與羽毛收藏：圖為主，點一根羽毛才看到名字或怎麼得到 */
  family(o: { year: number; k: number; names: string[]; feathers: { c: HTMLCanvasElement; n: string; how: string; icon: string; h: [number, number]; have: boolean }[]; stats: [string, string, string][]; next: number; traits: { n: string; s: string; icon: string; up: string; dn: string }[] | null; trait: number; pick: (i: number) => void; back: () => void }) {
    const p = this.open('res fam', `<div class="cd"><button class="ib x" aria-label="返回">${I.close}</button><div class="top">${ring(o.k, `<b>${o.year}</b>`)}<div class="st4">${o.stats.map(s => `<span data-t="${s[2]}">${I[s[0] as Ic]}<b>${s[1]}</b></span>`).join('')}</div>${o.traits ? `<div class="tr3">${o.traits.map((t, i) => `<button class="${i === o.trait ? 'on' : ''}" aria-label="${t.n}：${t.s}">${I[t.icon as Ic]}<small>${I[t.up as Ic]}<em class="up"></em>${I[t.dn as Ic]}<em class="dn"></em></small></button>`).join('')}</div>` : ''}</div><div class="col"><div class="nx"></div><div class="fg12"></div></div>${o.names.length ? `<p class="kin">${o.names.join('　')}</p>` : ''}</div>`)
    p.querySelector('.x')!.addEventListener('click', () => { this.click(); o.back() }); const T = p.querySelectorAll('.tr3 button'); T.forEach((b, i) => b.addEventListener('click', () => { this.click(); T.forEach(x => x.classList.toggle('on', x === b)); o.pick(i) }))
    // 下一根最接近的：放大、彩色，數字就是還差多少
    const N = o.feathers[o.next], pic = (i: number) => i > 15 ? `background:linear-gradient(145deg,#25495d,${['#94d1cf','#db8755','#967954','#567e9c'][i-16]})` : `background-image:url(./tex/cards.webp);background-position:${i % 4 / 3 * 100}% ${(i / 4 | 0) / 3 * 100}%`, nx = p.querySelector('.nx') as HTMLElement
    if (N) { nx.innerHTML = `<b style="${pic(o.next)}"></b><i></i><span>${I[N.icon as Ic]}<em><strong>${N.h[0]}</strong> / ${N.h[1]}</em><u><s style="transform:scaleX(${N.h[0] / N.h[1]})"></s></u></span>`; nx.dataset.t = N.how; nx.setAttribute('role', 'button'); nx.setAttribute('aria-label', N.how); nx.querySelector('i')!.append(N.c) } else { nx.remove(); p.querySelector('.fg12')!.classList.add('all') }
    const g = p.querySelector('.fg12')!; o.feathers.forEach((f, i) => { const e = H(`<button class="fe${f.have ? '' : ' no'}" data-t="${f.have ? f.n : f.how}" aria-label="${f.have ? f.n : f.how}"><b style="${pic(i)}"></b><i></i>${f.have ? '' : `<span>${I[f.icon as Ic]}${f.h[0] ? `<u><s style="transform:scaleX(${f.h[0] / f.h[1]})"></s></u>` : ''}</span>`}</button>`); if (i !== o.next || f.have) e.querySelector('i')!.append(f.c); else e.classList.add('nxt'); g.append(e) })
    this.peek(p)
  }
  private portal(p: HTMLElement) {
    if (window.parent === window) return
    const b = H(`<button class="ib portal" aria-label="主頁">${I.home}</button>`)
    b.onclick = () => window.parent.postMessage({type:'portal-home'}, location.origin)
    p.append(b)
  }
  pause(o: { vol: number; set: (v: number) => void; go: () => void; map: (() => void) | null; ask: (() => void) | null; retry: () => void; home: () => void; swap?: boolean; help?: boolean; toggle?: (key: 'swap' | 'manualAim') => void; settings?: () => void }) {
    const p = this.open('res set pz', `<div class="hl"></div><input class="vol" type="range" aria-label="總音量" min="0" max="1" step=".05" value="${o.vol}"><div class="lo"></div><button class="bt main bare" aria-label="繼續">${I.play}</button>`)
    const volume = p.querySelector<HTMLInputElement>('.vol')!
    volume.addEventListener('input', () => o.set(+volume.value))
    const confirm = (icon: Ic, go: () => void) => {
      const box = this.open('res pz confirm', `<div class="choice">${I[icon]}</div>`)
      this.btns(box.querySelector('.choice')!, [
        { t:'否', bare:true, icon:'close', go:() => this.pause(o) },
        { t:'是', bare:true, icon:'check', go:() => { if (clock.run()) go() } },
      ])
    }
    this.btns(p.querySelector('.hl')!, [
      {t:'回標題', icon:'home', bare:true, go:() => confirm('home', o.home)},
      {t:'重新開始', icon:'retry', bare:true, go:() => confirm('retry', o.retry)},
      {t:'設定', icon:'gear', bare:true, go:() => o.settings?.()},
    ])
    const low: Btn[] = []
    if (o.map) low.push({t:'地圖', icon:'map', bare:true, go:o.map})
    if (o.ask) low.push({t:'再看一次操作', icon:'ask', bare:true, go:o.ask})
    low.push({t:o.swap ? '右手按' : '左手按', go:() => o.toggle?.('swap')},
      {t:o.help ? '幫忙 ✓' : '幫忙 ×', go:() => o.toggle?.('manualAim')})
    this.btns(p.querySelector('.lo')!, low)
    this.portal(p)
    p.querySelector('.main')!.addEventListener('click', () => { this.click(); o.go() })
  }
  settings(o: { v: { invert: boolean; music: number; sfx: number; quality: number; eco: boolean }; set: (k: string, v: any) => void; btns: Btn[] }) {
    const p = this.open('res set', `<div class="cd"><div class="bs"></div><div class="rows">
<label aria-label="配樂音量"><span>${I.music}</span><input type="range" min="0" max="1" step=".05" value="${o.v.music}" data-k="music"></label>
<label aria-label="音效音量"><span>${I.sound}</span><input type="range" min="0" max="1" step=".05" value="${o.v.sfx}" data-k="sfx"></label>
<div class="rw"><span>${I.sun}</span><div class="sg" data-k="quality">${['自動', '輕巧', '標準', '精緻'].map((t, i) => `<button data-v="${i - 1}" class="${i - 1 === o.v.quality ? 'on' : ''}">${t}</button>`).join('')}</div></div>
<div class="rw"><span>${I.leaf}</span><button class="sw${o.v.eco ? ' on' : ''}" role="switch" aria-checked="${o.v.eco}" aria-label="省電"><i></i></button></div>
</div></div>`)
    this.btns(p.querySelector('.bs')!, o.btns.map(b => ({ ...b, bare: b.icon !== undefined && !b.t.startsWith('重新載入') })))
    p.querySelectorAll('input').forEach(i => i.addEventListener('input', () => o.set(i.dataset.k!, +i.value)))
    { const b = p.querySelector('.sw')!; b.addEventListener('click', () => { this.click(); const on = b.classList.toggle('on'); b.setAttribute('aria-checked', '' + on); o.set('eco', on) }) }
    p.querySelectorAll('.sg').forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { this.click(); g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const k = (g as HTMLElement).dataset.k!, v = +b.dataset.v!; o.set(k, k === 'invert' ? !!v : v) })))
  }
}
