import * as THREE from 'three'
import { I } from './icons'
import { Input } from './input'

const el = (cls: string, html = '', tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e }
/** 視窗大小只在改變時讀一次：每格去問，瀏覽器會被迫重新排版 */
let VW = innerWidth, VH = innerHeight; addEventListener('resize', () => { VW = innerWidth; VH = innerHeight })
export class Hud {
  root = document.getElementById('ui')!; input: Input; b: Record<string, HTMLElement> = {}; private toastT = 0; private noteT = 0; private subT = 0; private notes: [string, string][] = []; private beatEl: HTMLElement; private comboEl: HTMLElement; private comboT = 0; private v = new THREE.Vector3(); private hintKey = ''; private loadEl: HTMLElement; private markEl: HTMLElement; private hp: SVGCircleElement; private last = ''; private value = ''; private hot = false
  constructor() {
    this.root.innerHTML = `
    <div class="stick"><i></i><b></b></div>
    <div class="hud">
      <div class="goal"><b></b><em></em></div>
      <div class="colony"><span data-s="food">${I.food}<em>0</em></span><span data-s="worker">${I.ant}<em>0</em></span><span data-s="soldier">${I.soldier}<em>0</em></span></div>
      <button class="btn small pause" aria-label="暫停">${I.pause}</button>
      <button class="btn assist" aria-label="幫我一次">${I.hand}</button>
      <div class="acts">
        <button class="btn drop" aria-label="鬆手">${I.drop}</button>
        <button class="btn rally" aria-label="召集"><em class="n"></em>${I.rally}</button>
        <button class="btn phero" aria-label="費洛蒙">${I.phero}</button>
        <button class="btn bite" aria-label="咬"><i class="beat"></i><b class="combo"></b><svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><circle class="v" cx="50" cy="50" r="47" pathLength="100"/></svg>${I.jaw}</button>
        <div class="gest gr"><i class="gp"></i><div class="gh">${I.hand}</div><i class="gok">${I.ok}</i></div>
      </div>
      <button class="btn enter" aria-label="進巢">${I.nest}</button>
      <div class="mark"><i></i><span></span></div>
      <div class="load"><div class="pips"></div><span></span></div>
      <div class="gest gk"><i class="gt"></i><div class="gh">${I.hand}</div><i class="gok">${I.ok}</i></div>
      <div class="gest gl"><i class="gs"><u></u></i><i class="ga"></i><div class="gh">${I.hand}</div><i class="gok">${I.ok}</i></div>
      <div class="tipc"></div>
      <div class="struggle"><i><u></u></i></div>
    </div>
    <div class="toast"><b></b><em></em></div><div class="note"><b></b><span></span></div><div class="sub"><b></b><span></span></div><div class="banner"><b></b><h2></h2></div><div class="gest uih"><i class="gp"></i><div class="gh">${I.hand}</div></div>`
    const q = (s: string) => this.root.querySelector(s) as HTMLElement
    this.input = new Input(document.body, { base: q('.stick'), knob: q('.stick i') }); for (const k of ['drop', 'rally', 'phero', 'bite', 'assist']) { this.b[k] = q('.' + k); this.input.bind(this.b[k], k) } this.input.bind(q('.pause'), 'pause'); this.b.enter = q('.enter'); this.b.hud = q('.hud'); this.b.goal = q('.goal'); this.b.toast = q('.toast'); this.b.banner = q('.banner'); this.gl = q('.gl'); this.gr = q('.gr'); this.gk = q('.gk'); this.uih = q('.uih'); this.cardEl = q('.tipc'); this.b.struggle = q('.struggle'); this.markEl = this.b.mark = q('.mark'); this.loadEl = q('.load'); this.hp = this.root.querySelector('.ring .v')!
    this.b.pause = q('.pause'); this.b.note = q('.note'); this.b.sub = q('.sub'); this.beatEl = q('.beat'); this.comboEl = q('.combo'); this.nEl = q('.n'); this.num = { food: q('[data-s=food] em'), worker: q('[data-s=worker] em'), soldier: q('[data-s=soldier] em') }; this.pull = q('.struggle u'); this.prepareIcons()
  }
  /** 換按鈕上的圖：放下、鬆口、搭橋、拔河、進巢 */
  private icons: Record<string, Record<string, HTMLElement>> = {}
  private current: Record<string, string> = {}
  private prepareIcons() {
    const m: Record<string, string> = { put: I.drop, leap: I.down, open: I.open, bridge: I.bridge, unbridge: I.bridge + I.no, jaw: I.jaw, heave: I.heave, rally: I.rally, nest: I.nest, done: I.nest + I.ok, wing: I.wing, stroke: I.stroke, dig: I.dig }
    for (const [key, names] of Object.entries({ bite: ['jaw', 'put', 'leap', 'open', 'bridge', 'heave', 'rally', 'nest', 'wing', 'stroke', 'dig'], rally: ['rally', 'heave', 'unbridge'], enter: ['nest', 'done'] })) {
      const e = this.b[key], nodes: Record<string, HTMLElement> = {}
      e.querySelectorAll('svg:not(.ring)').forEach(x => x.remove())
      for (const name of names) { const box = document.createElement('span'); box.style.display = 'none'; box.innerHTML = m[name]; e.append(box); nodes[name] = box }
      this.icons[key] = nodes
      this.icon(key, names[0])
    }
  }
  icon(k: string, n: string) {
    const old = this.current[k]
    if (old === n) return
    const nodes = this.icons[k], e = this.b[k]
    if (old) nodes[old].style.display = 'none'
    nodes[n].style.display = 'contents'; this.current[k] = n; e.dataset.i = n
    e.classList.toggle('duo', n === 'unbridge' || n === 'done')
  }
  /** 召集按鈕上的小數字：跟著你的同伴 */
  count(n: number) { if (n === this.cn) return; this.cn = n; this.nEl.textContent = n ? String(n) : '' } private cn = 0; private nEl!: HTMLElement
  /** 左側小通知：標本、聚落升級；一次一則 */
  note(icon: string, d: string) { this.notes.push([icon, d]) }
  /** 換關：上一關等著出現的、正在出現的通知全部收掉 */
  clearNotes() { this.calm = true; this.b.note.querySelector('span')!.textContent = ''; this.notes = []; this.shown = null; this.noteT = 0; this.card(false); this.b.toast.className = 'toast'; this.toastT = 0 }
  /** 有危險的時候：小通知先收起來，等安全了再給 */
  quiet = false; private calm = true; private shown: [string, string] | null = null
  /** 台詞字幕 */
  say(who: string, text: string) { const e = this.b.sub; e.classList.toggle('on', !!text); if (text) { e.querySelector('b')!.textContent = who; e.querySelector('span')!.textContent = text; this.subT = 2.2 + text.length * 0.16 } else this.subT = 0 }
  beatOn(v: boolean) { this.b.bite.classList.toggle('beating', v); this.comboEl.classList.remove('on') }
  /** 1＝正在拍點上 */
  beatAt(v: number) { if (this.onBeat) { const d = v > 0.68 /* 手指碰到按鈕的那一刻剛好在拍點上 */; if (d !== this.gd) { this.gd = d; this.gr.classList.toggle('dn', d) } } this.beatEl.style.transform = `scale(${(1 + (!this.flags.phero || !this.flags.rally || this.flags.drop ? .16 : .9) * (1 - v)).toFixed(3)})`; this.beatEl.style.opacity = (0.2 + 0.8 * v).toFixed(2); const h = v > 0.62; if (h !== this.bh) { this.bh = h; this.beatEl.classList.toggle('hot', h) } } private bh = false; private gd = false; private onBeat = false
  beat(n: number, ok: boolean) { const e = this.comboEl; e.textContent = ok ? `×${n}` : '×0'; e.className = 'combo'; void e.offsetWidth; e.className = 'combo on' + (ok ? '' : ' miss'); this.comboT = 0.9 }
  /** 載入時先把所有會跳出來的介面淡到看不見地畫一次。不然第一次出現的那一格，瀏覽器要停下來準備 0.1～0.5 秒 */
  warm(v: boolean) {
    if (!v) { this.root.classList.add('cold'); requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.remove('cold'))) } /* 收掉時不要滑出去給人看到 */ this.root.classList.toggle('warm', v); const p = (s: string) => `<img class="pic" src="pic/${s}.webp" alt="">`
    if (v) { this.goal(p('seed') + I.to + I.nest, '12'); this.toast(p('crumb') + '<img class="pic" style="filter:brightness(0)" src="pic/dew.webp" alt="">' + I.ant, '+2', 'good', 9); this.banner(I.star.repeat(3), '螞蟻', 9); this.b.note.querySelector('b')!.innerHTML = p('crumb'); this.b.note.querySelector('span')!.textContent = '螞蟻'; this.count(12); this.icon('bite', 'nest'); this.gesture('phero'); this.gk.classList.add('on'); this.uih.classList.add('on'); this.markEl.querySelector('span')!.innerHTML = p('seed'); this.loadEl.querySelector('.pips')!.innerHTML = '<i class="f"></i><i></i><b>+1</b>'; this.comboEl.textContent = '×2' }
    else { this.goal('', ''); this.clearNotes(); this.bt = 0; this.b.banner.classList.remove('on'); this.count(0); this.icon('bite', 'jaw'); this.gesture(''); this.gk.classList.remove('on'); this.uih.classList.remove('on'); this.markI = '?'; this.put(this.markEl, '0'); this.put(this.loadEl, '0'); this.ln = -1; this.comboEl.textContent = '' }
  }
  show(v: boolean) { this.b.hud.classList.toggle('on', v); this.end(false); this.input.idle(v) }
  /** 過關那一刻：收起所有按鈕，只留星星 */
  end(v: boolean) { this.b.hud.classList.toggle('fin', v); if (v) this.input.idle(false); this.glow(''); this.point(null) }
  /** 左上目標：圖＋數字。圖換了才跳一下，數字換了只改數字 */
  goal(icon: string, val = '', hot = false) { const e = this.b.goal
    if (this.hot !== hot) { this.hot = hot; e.classList.toggle('hot', hot) }
    if (val !== this.value) { this.value = val; e.querySelector('em')!.innerHTML = val }
    if (icon === this.last) return
    this.last = icon; e.querySelector('b')!.innerHTML = icon; e.classList.toggle('none', !icon); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') }
  toast(icon: string, val = '', kind = '', sec = 1.8) { const e = this.b.toast; e.querySelector('b')!.innerHTML = icon; e.querySelector('em')!.textContent = val; e.className = 'toast ' + kind; void e.offsetWidth; e.className = 'toast on ' + kind; this.toastT = sec }
  banner(icon: string, big = '', sec = 2) { const e = this.b.banner; e.querySelector('b')!.innerHTML = icon; e.querySelector('h2')!.textContent = big; e.classList.toggle('on', sec > 0); this.bt = sec }
  private bt = 0
  hurt() { this.b.hud.classList.remove('hit'); void this.b.hud.offsetWidth; this.b.hud.classList.add('hit') }
  replay() {
    this.hintKey = '~'
    for (const e of [this.gl, this.gr, this.gk]) for (const a of e.getAnimations({ subtree: true })) a.currentTime = 0
  }
  /** 手勢示範分三個位置：左邊的搖桿（gl）、右下的按鈕（gr，對準按鈕中心）、右半邊的畫面（gk）。k 是手指怎麼動，x、y 是往哪推 */
  gesture(k: string, x = 0, y = -1, auto = false) {
    if (this.yayT > 0 && k !== 'tap' && k !== 'dodge') return; const L = k === 'stick' || k === 'dodge' || k === 'phero', R = !!k && !L && k !== 'look' || k === 'phero', h = this.input.thumb, sx = h ? this.input.stickX(h.x) : this.input.hx, sy = h ? this.input.stickY(h.y) : this.input.hy, key = `${k}|${L || k === 'look' ? x + ',' + y : ''}|${L ? Math.round(sx) + ',' + Math.round(sy) : ''}|${auto}`; if (key === this.hintKey) return; this.hintKey = key
    if (L) { this.gl.className = `gest gl on g-${k === 'phero' ? 'stick' : k}${auto ? ' auto' : ''}`; this.gl.style.transform = `translate(${sx}px,${sy}px)`; this.gl.style.setProperty('--x', String(x)); this.gl.style.setProperty('--y', String(y)); this.gl.style.setProperty('--a', `${Math.round((Math.atan2(x, -y) * 180) / Math.PI)}deg`) } else this.gl.classList.remove('on')
    if (R) { const at = k === 'phero' || k === 'rally' || k === 'drop' ? k : 'bite', how = k === 'phero' ? 'hold' : k === 'rally' || k === 'drop' ? 'bite' : k; this.gr.className = `gest gr on r-${at} g-${how}` } else this.gr.classList.remove('on'); this.onBeat = k === 'beat'
    if (k === 'look') { this.gk.style.setProperty('--x', String(x || 1)); this.gk.className = 'gest gk on' } else this.gk.classList.remove('on')
  }
  /** 搖桿圈邊的小箭頭：一直指著現在該往哪推（正在示範手指的時候讓開） */
  way(v: boolean, x = 0, y = 0) { const a = v && (x || y) ? Math.round((Math.atan2(x, -y) * 180) / Math.PI) : 999; if (a === this.wayA) return; this.wayA = a; const e = this.wayEl ??= document.querySelector<HTMLElement>('.stick b')!; e.classList.toggle('on', a !== 999); if (a !== 999) e.style.transform = `rotate(${a}deg)` } private wayA = 999; private wayEl?: HTMLElement
  /** 該按的按鈕發亮 */
  glow(k: string) { if (k === this.lit) return; this.lit = k; for (const n of ['bite', 'phero', 'rally', 'drop']) this.b[n].classList.toggle('glow', n === k) } private lit = ''
  /** 現在按了沒用的按鈕：暗下來 */
  private flags: Record<string, boolean> = {}
  get entering() { return this.flags.enter }
  flag(k: 'mark' | 'assist' | 'rally' | 'phero' | 'enter' | 'drop' | 'hud', cls: 'big' | 'gone' | 'on' | 'lean', v: boolean) {
    if (this.flags[k] === v) return
    this.flags[k] = v
    this.b[k].classList.toggle(cls, v)
  }
  dim(k: string, v: boolean) { if (this.dims[k] === v) return; this.dims[k] = v; this.b[k].classList.toggle('dim', v) } private dims: Record<string, boolean> = {}
  /** 自己做對了：在示範的位置打個勾 */
  praise(k: string) { const e = k === 'stick' || k === 'dodge' || !k ? this.gl : k === 'look' ? this.gk : this.gr; if (e === this.gl) { const h = this.input.thumb; e.style.transform = `translate(${h ? h.x : this.input.hx}px,${h ? h.y : this.input.hy}px)` } else if (e === this.gr) e.className = `gest gr r-${k === 'phero' || k === 'rally' || k === 'drop' ? k : 'bite'}`; for (const o of [this.gl, this.gr, this.gk]) o.classList.remove('yay', 'on'); void e.offsetWidth; e.classList.add('yay'); this.yayT = 0.85; this.hintKey = '~' }
  private yayT = 0; private gl!: HTMLElement; private gr!: HTMLElement; private gk!: HTMLElement; private uih!: HTMLElement; private cardEl!: HTMLElement; private uiKey = ''
  /** 手指指著介面上的某個東西：tap 按一下、hold 按住、swipe 往左滑 */
  private doorW = -1; private doorH = -1
  point(e: Element | null, how = 'tap') {
    if (e === this.b.enter && this.doorW === VW && this.doorH === VH) return
    this.doorW = e === this.b.enter ? VW : -1; this.doorH = VH
    let k = ''; if (e) { const r = e.getBoundingClientRect(); if (r.width) k = `${Math.round(r.x + r.width / 2)},${Math.round(r.y + r.height / 2)},${how}` } if (k === this.uiKey) return; this.uiKey = k; if (!k) { this.uih.classList.remove('on'); return } const [x, y] = k.split(','); this.uih.className = `gest uih on g-${how === 'tap' ? 'bite' : how}`; this.uih.style.transform = `translate(${x}px,${y}px)` }
  /** 重看一次：把真正的搖桿和按鈕留在畫面上，一個一個示範 */
  demo(on: boolean, card = '', icon = '') { this.way(false); const H = this.b.hud; H.classList.toggle('demo', on); this.input.idle(on || H.classList.contains('on')); if (on) { if (icon) this.icon('bite', icon); if (this.cardEl.innerHTML !== card) this.cardEl.innerHTML = card } this.yayT = 0; this.hintKey = '~' }
  struggle(v: number) { if (v === this.sv) return; this.sv = v; this.b.struggle.classList.toggle('on', v >= 0); if (v >= 0) this.pull.style.transform = `scaleX(${(1 - v).toFixed(3)})` } private sv = -1; private pull!: HTMLElement
  private num!: Record<'food' | 'worker' | 'soldier', HTMLElement>; private had = { food: -1, worker: -1, soldier: -1, hp: -1 }
  private set(k: 'food' | 'worker' | 'soldier', key: number, t: string) { if (this.had[k] === key) return; this.had[k] = key; const e = this.num[k], p = e.parentElement!; if (k === 'soldier') p.style.display = key ? '' : 'none'; if (e.textContent === t) return; e.textContent = t; p.classList.remove('pop'); if (this.calm) return /* 剛進關卡的數字不是「變多了」，不用彈 */; void p.offsetWidth; p.classList.add('pop') }
  /** 數字沒變就完全不碰畫面 */
  stats(food: number, worker: number, cap: number, soldier: number, hp: number) {
    if (food !== this.had.food) this.set('food', food, String(food))
    if (worker * 1000 + cap !== this.had.worker) this.set('worker', worker * 1000 + cap, cap ? `${worker}/${cap}` : String(worker))
    if (soldier !== this.had.soldier) this.set('soldier', soldier, String(soldier))
    const h = Math.round(hp); if (h !== this.had.hp) { this.had.hp = h; this.hp.style.strokeDashoffset = String(100 - h); this.hp.style.stroke = h < 35 ? '#ff6a45' : '#ffcf7a' } this.calm = false }
  /** 沒變就不要寫：寫一次，瀏覽器就要重算一次樣式 */
  private card(v: boolean) { if (v !== this.cardOn) { this.cardOn = v; this.b.note.classList.toggle('on', v) } } private cardOn = false
  update(dt: number) { if (this.bt > 0 && (this.bt -= dt) <= 0) this.b.banner.classList.remove('on'); if (this.yayT > 0 && (this.yayT -= dt) <= 0) for (const o of [this.gl, this.gr, this.gk]) o.classList.remove('yay'); if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) this.b.toast.className = 'toast' } if (this.subT > 0 && (this.subT -= dt) <= 0) this.b.sub.classList.remove('on'); if (this.comboT > 0 && (this.comboT -= dt) <= 0) this.comboEl.classList.remove('on')
    const hush = this.quiet || this.hot; if (hush) { if (this.shown && this.noteT > 1.4) this.notes.unshift(this.shown); this.shown = null; this.card(false); this.noteT = 0.4 } // 安全之後約一秒才出現
    this.noteT -= dt; if (this.noteT < 0 && this.noteT > -1e8) { this.card(false); if (this.noteT < -0.5 && this.notes.length && !hush) { const [t, d] = (this.shown = this.notes.shift()!); this.b.note.querySelector('b')!.innerHTML = t; this.b.note.querySelector('span')!.textContent = d; this.card(true); this.noteT = 3.6 } } }
  private at = { x: 0, y: 0, back: false }
  private project(p: THREE.Vector3, up: number, cam: THREE.Camera) { const v = this.v.set(p.x, p.y + up, p.z).project(cam), o = this.at; o.back = v.z > 1; o.x = (v.x * 0.5 + 0.5) * VW; o.y = (-v.y * 0.5 + 0.5) * VH; if (o.back) { o.x = VW - o.x; o.y = VH - 70 } return o }
  /** 左下角留給拇指：畫面上的標記碰到搖桿就往上移，上面沒位置就移到右邊。M 是目前讓開多少（會慢慢過去） */
  private clear(x: number, y: number, half: number, top: number, M: number[]) { const h = this.input.thumb, sx = h ? this.input.stickX(h.x) : this.input.hx, sy = h ? this.input.stickY(h.y) : this.input.hy; let a = 0, b = 0; if (Math.abs(x - sx) <= 74 + half && y >= sy - 116) { if (sy - 118 >= top || !h) b = Math.max(top, sy - 118) - y; else a = sx + 78 + half - x } M[0] += (a - M[0]) * 0.25; M[1] += (b - M[1]) * 0.25 }
  private mv = [0, 0]; private lv = [0, 0]; private seen = new WeakMap<HTMLElement, { o: string; x: number; y: number; a: number }>()
  /** 只在真的有動的時候寫：透明度、位置（四分之一像素）、轉角 */
  private put(e: HTMLElement, o: string, x = 1e9, y = 0, a = 1e9) { let s = this.seen.get(e); if (!s) this.seen.set(e, (s = { o: '', x: 1e9, y: 0, a: 1e9 })); if (s.o !== o) e.style.opacity = s.o = o; if (x < 1e9) { x = Math.round(x * 4) / 4; y = Math.round(y * 4) / 4; if (s.x !== x || s.y !== y) { s.x = x; s.y = y; e.style.transform = `translate(${x}px,${y}px)` } } if (a < 1e9 && s.a !== a) { s.a = a; (e.firstElementChild as HTMLElement).style.transform = `rotate(${a}deg)` } }
  private smallMark = false
  private markI = '?'; private mp: THREE.Vector3 | null = null; private md = 0; private mo = false; private lp: THREE.Vector3 | null = null; private ln = -1
  /** 目標標記指著誰；位置由 track 每格跟 */
  marker(p: THREE.Vector3 | null, d = 0, icon = '') { if (p !== this.mp) this.trackT = 0; this.mp = p; this.md = d; if (p && icon !== this.markI) { this.markI = icon; this.markEl.querySelector('span')!.innerHTML = icon || I.mark } }
  load(p: THREE.Vector3 | null, n = 0, need = 0, icon = '') { if (p !== this.lp) this.trackT = 0; this.lp = p; if (!p) return; const k = n * 100 + need; if (k !== this.ln) { this.ln = k; let h = ''; for (let i = 0; i < need; i++) h += `<i class="${i < n ? 'f' : ''}"></i>`; this.loadEl.querySelector('.pips')!.innerHTML = h + (n > need ? `<b>+${n - need}</b>` : '') } if (this.loadI !== icon) { this.loadI = icon; this.loadEl.querySelector('span')!.innerHTML = icon } }
  private loadI = ''
  /** 搖桿該往哪一側推：目標在背後時，標記放同一側 */ side = 0
  private arrowOnly = false
  private trackT = 0
  track(cam: THREE.Camera, dt = 1) {
    if ((this.trackT -= dt) > .0001) return
    this.trackT = 1 / 30
    const s0 = this.mp && this.project(this.mp, 7, cam); if (!s0 || (this.md < 9 && !s0.back && s0.x > 0 && s0.x < VW && s0.y > 0 && s0.y < VH)) this.put(this.markEl, '0') /* 就在眼前才收掉 */; else { const s = s0, mx = Math.max(this.input.left, this.input.right) + 90, W = VW, H = VH, x0 = s.back ? ((this.side ? this.side < 0 : s.x < W / 2) ? mx : W - mx) : Math.min(W - mx, Math.max(mx, s.x)), low = x0 > W - 250 ? H * 0.29 : x0 > W - 390 ? H * 0.4 : H - 96, top = x0 < 250 ? Math.min(190, H * 0.5) : 92, y0 = Math.min(low, Math.max(top, s.back ? H * 0.4 : s.y)), M = this.mv; this.clear(x0, y0, 36, top, M); let y = y0 + M[1]
      // 包含放大後箭頭的半徑。依按鈕錨點留空，不在每格讀 DOM。
      const edge = W - this.input.right, base = H - this.input.bottom, radius = this.flags.mark ? 54 : 38
      let x = x0 + M[0]
      if (y - radius <= this.input.top + 56) x = Math.min(x, edge - 56 - radius)
      if (this.entering && y + radius >= base - 240 && y - 44 - radius <= base - 172) x = Math.min(x, edge - 152 - radius)
      if (y + radius >= base - (this.flags.drop ? 180 : 166)) x = Math.min(x, edge - 174 - radius)
      // 上緣保留整列目標與資源。避讓時比較四角，選離拇指和協助鍵都夠遠的位置。
      const t = this.input, thumb = t.thumb, sx = thumb ? t.stickX(thumb.x) : t.hx, sy = thumb ? t.stickY(thumb.y) : t.hy
      let r = this.flags.mark ? 38 : 27
      const high = t.top + 46 + r, lowY = base - r
      const blocked = (u: number, v: number) => (thumb && Math.hypot(u-sx,v-sy) < 62+r) ||
        (this.flags.assist && Math.abs(v-t.assistY) < 30+r && Math.abs(u-t.assistX) < 30+r)
      y = Math.min(lowY, Math.max(high, y))
      if (blocked(x,y) || x < t.left+r || (y+r >= base-180 && x+r > edge-174)) {
        let best = Infinity
        // 四角都撞到拇指時，縮小標記再找一次，不退回被擋住的原位。
        for (let pass = 0; pass < 2 && best === Infinity; pass++) {
          if (pass) r = 22
          const l = t.left+r, right = edge-174-r, upper = t.top+46+r
          for (let k = 0; k < 6; k++) {
            const u = k%2 ? right : l, v = k<2 ? upper : k<4 ? base-r : t.assistY-30-r
            if (v < upper || blocked(u,v)) continue
            const d = Math.hypot(u-x0,v-y0)
            if (d < best) { best = d; x = u; y = v }
          }
        }
        if (best === Infinity) {
          // 最窄的橫框可能容不下圖章，沿搖桿外緣留下方向箭頭。
          r = 12
          const l = t.left+r, right = edge-174-r, upper = t.top+46+r
          let far = -1
          for (const u of [l,right]) for (const v of [upper,base-r]) {
            const d = (u-sx)**2+(v-sy)**2
            if (d>far && !(this.flags.assist && Math.abs(v-t.assistY)<30+r && Math.abs(u-t.assistX)<30+r)) {
              x=u; y=v; far=d
            }
          }
        }
      }
      if ((r===12)!==this.arrowOnly) { this.arrowOnly=r===12; this.markEl.classList.toggle('arrowOnly',this.arrowOnly) }
      const small = r <= 22
      if (small !== this.smallMark) { this.smallMark = small; this.markEl.classList.toggle('compact',small) }
      const lm = this.mo ? 0.55 : 1, off = small || s.back || y < high + 44 || Math.abs(x - s.x) > 34 * lm || s.y - y > 34 * lm || y - s.y > 90 * lm /* 只是為了讓開別的東西挪一點，箭頭照樣往下指；進出門檻不同，不會來回跳 */; this.put(this.markEl, '1', x, y, Math.round(!off || !s.back && Math.hypot(s.x-x,s.y-y) < 1 ? 90 : s.back ? (x0 < W / 2 ? 180 : 0) : (Math.atan2(s.y - y, s.x - x) * 180) / Math.PI)); if (off !== this.mo) { this.mo = off; this.markEl.classList.toggle('off', off) } }
    if (!this.lp) { this.put(this.loadEl, '0'); return } const s = this.project(this.lp, 0, cam); if (s.back) { this.put(this.loadEl, '0'); return } const H = VH, x = Math.min(VW - this.input.right - 242, Math.max(this.input.left + 70, s.x)), y = Math.min(H - 110, Math.max(H * 0.3 + 14, s.y)), M = this.lv; this.clear(x, y + 46, 60, H * 0.3 + 60, M); this.put(this.loadEl, '1', x + M[0], y + M[1])
  }
}
export { el }
