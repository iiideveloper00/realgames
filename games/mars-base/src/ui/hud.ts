// 介面：HUD、觸控輸入、教學手勢、面板。只負責顯示與回傳操作，不含遊戲規則。
import './style.css'
import { icon } from './icons'
/** 圖示加短數字，用在目標、儀表和提示裡 */
export const ic = (n: string, t: string | number = '', c = '') => `<u class="ic ${c}">${icon(n, 17)}${t}</u>`
export const $ = (s: string, r: ParentNode = document) => r.querySelector(s) as HTMLElement
const pct = (x: number) => Math.round(Math.max(0, Math.min(1, x)) * 100)
export class Input {
  mx = 0; my = 0; lx = 0; ly = 0; jump = false; jumpHeld = false; act = false; actHeld = false; brake = false; jet = false; run = false; touch = matchMedia('(pointer:coarse)').matches; moved = 0; looked = 0; zoom = 0; dragX = 0; dragY = 0; px = 0; py = 0; pdown = false
  private keys = new Set<string>(); private joy: number | null = null; private look = new Map<number, [number, number]>(); private ox = 0; private oy = 0; jx = 0; jy = 0; onKey: (k: string) => void = () => {}; enabled = true
  constructor(private c: HTMLCanvasElement, private el: HTMLElement) {
    c.addEventListener('pointerdown', e => {
      if (!this.enabled) return; c.setPointerCapture(e.pointerId); this.px = e.clientX; this.py = e.clientY; this.pdown = true
      if (e.pointerType !== 'mouse') this.touch = true
      if (e.pointerType !== 'mouse' && e.clientX < innerWidth * .42 && this.joy === null) { this.joy = e.pointerId; this.ox = Math.max(74, e.clientX); this.oy = Math.min(innerHeight - 74, Math.max(74, e.clientY)); this.hx = this.ox; this.hy = this.oy; this.place(this.ox, this.oy, true) } else this.look.set(e.pointerId, [e.clientX, e.clientY])
    })
    c.addEventListener('pointermove', e => {
      // 開面板時手指沒離開搖桿：關掉後不必重按，接著推就會動
      if (this.enabled && e.pointerType !== 'mouse' && e.pointerId !== this.joy && !this.look.has(e.pointerId)) { if (this.joy === null && e.clientX < innerWidth * .42) { this.joy = e.pointerId; this.ox = this.hx; this.oy = this.hy; this.place(this.ox, this.oy, true) } else this.look.set(e.pointerId, [e.clientX, e.clientY]) }
      if (e.pointerId === this.joy) this.stick(e.clientX, e.clientY)
      const p = this.look.get(e.pointerId); if (p) { const dx = e.clientX - p[0], dy = e.clientY - p[1]; this.lx += dx; this.ly += dy; this.dragX += dx; this.dragY += dy; this.looked += Math.abs(dx) + Math.abs(dy); p[0] = e.clientX; p[1] = e.clientY; this.px = e.clientX; this.py = e.clientY }
    })
    const up = (e: PointerEvent) => { if (e.pointerId === this.joy) { this.joy = null; this.jx = this.jy = 0; this.run = false; this.home() } this.look.delete(e.pointerId); if (!this.look.size) this.pdown = false }
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('contextmenu', e => e.preventDefault()); c.addEventListener('wheel', e => { this.zoom += Math.sign(e.deltaY) }, { passive: true })
    addEventListener('keydown', e => { if (e.repeat) return; this.keys.add(e.code); this.onKey(e.code); if (e.code === 'Space') { e.preventDefault(); this.jump = true } if (e.code === 'KeyE') this.act = true }); addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => this.keys.clear())
    this.home(); this.watch(); addEventListener('resize', () => this.home())
  }
  private hx = 112; private hy = 0
  /** 現在壓在螢幕上的手指（按鈕和滑桿上的不算）；面板一關，左手那根馬上接回搖桿，不用放開重按 */
  private downs = new Map<number, [number, number]>()
  private watch() {
    addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !(e.target as HTMLElement).closest?.('button,input')) this.downs.set(e.pointerId, [e.clientX, e.clientY]) }, true)
    addEventListener('pointermove', e => { const d = this.downs.get(e.pointerId); if (d) { d[0] = e.clientX; d[1] = e.clientY } }, true); for (const k of ['pointerup', 'pointercancel'] as const) addEventListener(k, e => { this.downs.delete(e.pointerId) }, true)
  }
  regrab() { if (this.joy !== null) return; for (const [id, [x, y]] of this.downs) if (x < innerWidth * .42) { this.joy = id; const far = Math.hypot(x - this.hx, y - this.hy) > 110; this.ox = far ? x : this.hx; this.oy = far ? y : this.hy; this.hx = this.ox; this.hy = this.oy; this.place(this.ox, this.oy, true); this.stick(x, y); return } }
  private stick(X: number, Y: number) { let x = (X - this.ox) / 52, y = (Y - this.oy) / 52; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l } this.jx = x; this.jy = -y; this.run = l > .6; (this.el.firstElementChild as HTMLElement).style.transform = `translate(${x * 40}px,${y * 40}px)` }
  /** 遊戲自己示範：推桿自己動給你看，人也真的會走；手一碰就停 */
  private demo: [number, number] | null = null; demoAct = false
  show(v: [number, number] | null, run = false) { if (!v && !this.demo) return; this.demo = v; this.demoRun = run; if (!v) { this.home(); return } this.el.classList.add('on'); (this.el.firstElementChild as HTMLElement).style.transform = `translate(${v[0] * 40}px,${-v[1] * 40}px)` }
  private demoRun = false
  private place(x: number, y: number, on: boolean) { this.el.style.left = x + 'px'; this.el.style.top = y + 'px'; this.el.classList.toggle('on', on) }
  private home() { if (this.joy !== null) return; this.place(112, innerHeight - 104, false); (this.el.firstElementChild as HTMLElement).style.transform = ''; this.el.classList.toggle('hide', !this.touch) }
  read() {
    const k = this.keys, kx = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0), ky = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0)
    if (kx || ky) { const l = Math.hypot(kx, ky); this.mx = kx / l; this.my = ky / l } else if (this.demo && !this.jx && !this.jy) { this.mx = this.demo[0]; this.my = this.demo[1] } else { this.mx = this.jx; this.my = this.jy }
    if (!this.enabled) this.mx = this.my = 0; const r = this.run || (!!this.demo && this.demoRun) || k.has('ShiftLeft') || k.has('ShiftRight'); this.moved += Math.hypot(this.mx, this.my); return { run: r, jumpHeld: this.jumpHeld || k.has('Space'), actHeld: this.actHeld || this.demoAct || k.has('KeyE'), brake: this.brake || k.has('Space'), jet: this.jet || k.has('ShiftLeft') || k.has('ShiftRight') }
  }
  /** 玩家的手有沒有在動任何東西 */
  get busy() { return this.pdown || this.joy !== null || !!this.jx || !!this.jy || this.actHeld || this.jumpHeld || this.keys.size > 0 }
  get keyJump() { return this.keys.has('Space') }
  flush() { this.lx = this.ly = this.dragX = this.dragY = 0; this.jump = this.act = false; this.zoom = 0 }
  drop() { this.keys.clear(); this.look.clear(); this.joy = null; this.jx = this.jy = 0; this.actHeld = this.jumpHeld = this.brake = this.jet = this.pdown = false; this.home() }
}
const FACE: Record<string, string> = { 阿塔: 'home', 地球: 'dish', 若海: 'eye' }, CLS: Record<string, string> = { move: 'mv', look: 'lk', jump: 'jp', turn: 'tn', hold: 'hd', jet: 'jt', pwr: 'pw' }
export interface Act { icon: string; label: string; hold?: number }
export class Hud {
  root = $('#ui'); input: Input; private act: string | null = null; private sayT = 0; private queue: [string, string, number][] = []; veil: HTMLElement | null = null; onPause: () => void = () => {}; onMap: () => void = () => {}; onLamp: () => void = () => {}; onEye: () => void = () => {}; click: () => void = () => {}
  constructor(canvas: HTMLCanvasElement) {
    this.root.innerHTML = `<div id="helm"><canvas></canvas></div><div id="warn"></div><div id="bars"></div><div id="cap"></div><button id="skip" aria-label="略過">${icon('skip', 28)}</button>
<div id="hud" class="hud off"><div id="vit"><div class="v" id="vo">${icon('o2')}<i><u></u></i><em></em></div><div class="v s" id="vp">${icon('bolt')}<i><u></u></i><em></em></div><div class="v s" id="vt">${icon('temp')}<i><u></u></i><em></em></div></div>
<div id="base" class="hide"><span id="b1">${icon('bolt', 24)}<em></em></span><span id="b2">${icon('o2', 24)}<em></em></span><span id="b3">${icon('drop', 24)}<em></em></span><span id="b4">${icon('home', 24)}<em></em></span></div>
<div id="obj"><button aria-label="目標"></button><b></b><span></span></div><div id="mk" class="hide"><i></i><span></span></div>
<div id="rad" class="hide"><canvas width="352" height="140"></canvas><i><u></u></i></div><div id="spd" class="hide"></div>
<div id="joy"><i></i></div><div id="btns"><button class="b" id="bj" aria-label="跳">${icon('jump', 34)}</button><button class="b hide" id="ba"><svg class="rg" viewBox="0 0 96 96"><circle cx="48" cy="48" r="45"/><circle class="z" cx="48" cy="48" r="45"/></svg><i></i><span></span></button><button class="b" id="bn" aria-label="按住噴射"><svg class="rg" viewBox="0 0 96 96"><circle cx="48" cy="48" r="45"/></svg>${icon('boost', 34)}</button></div></div>
<div id="tr" class="hud off"><button class="ib" id="bm" aria-label="地圖">${icon('map')}</button><button class="ib" id="bp" aria-label="暫停">${icon('pause')}</button></div>
<div id="say" role="status" aria-live="polite"></div><div id="gest"></div><div id="toast" role="status"></div><div id="gauge" class="hide"></div><div id="over"></div><div id="flash"></div><div id="rot" aria-label="請把手機轉成橫向"><div>${icon('phone', 84)}</div></div>`
    this.input = new Input(canvas, $('#joy')); this.second()
    const hold = (id: string, dn: () => void, up: () => void) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('dn'); dn() }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(k, () => { b.classList.remove('dn'); up() }) }
    hold('#bj', () => { this.input.jump = true; this.input.jumpHeld = true; this.input.brake = true }, () => { this.input.jumpHeld = false; this.input.brake = false }); hold('#ba', () => { this.input.act = true; this.input.actHeld = true }, () => { this.input.actHeld = false })
    hold('#bn', () => { this.input.jet = true }, () => { this.input.jet = false })
    $('#obj button').onclick = () => this.recall()
    $('#bp').onclick = () => { this.click(); this.onPause() }; $('#bm').onclick = () => { this.click(); this.onMap() }
  }
  /** 一隻手指按著搖桿時，瀏覽器不會替第二根手指產生 click，滑桿也拖不動；這裡自己補上 */
  private second() {
    const dn = new Map<number, HTMLElement>(); let last: HTMLElement | null = null, at = 0
    const slide = (e: PointerEvent, b: HTMLInputElement) => { const r = b.getBoundingClientRect(), lo = Number(b.min), hi = Number(b.max), v = String(Math.round(lo + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (hi - lo))); if (v !== b.value) { b.value = v; b.dispatchEvent(new Event('input')) } }
    addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.isPrimary) return; const b = (e.target as HTMLElement).closest?.<HTMLElement>('button,input,#base'); if (!b) return; dn.set(e.pointerId, b); if (b instanceof HTMLInputElement) slide(e, b) }, true)
    addEventListener('pointermove', e => { const b = dn.get(e.pointerId); if (b instanceof HTMLInputElement) slide(e, b) }, true)
    addEventListener('pointercancel', e => dn.delete(e.pointerId), true)
    addEventListener('pointerup', e => { const b = dn.get(e.pointerId); dn.delete(e.pointerId); if (!b) return; if (b instanceof HTMLInputElement) { b.dispatchEvent(new Event('change')); return } if (document.elementFromPoint(e.clientX, e.clientY)?.closest('button,#base') !== b) return; last = b; at = performance.now(); b.click() }, true)
    addEventListener('click', e => { if (e.isTrusted && last && performance.now() - at < 500 && last.contains(e.target as Node)) { e.stopImmediatePropagation(); e.preventDefault() } }, true)   // 有些瀏覽器還是會送 click，不要算兩次
  }
  show(v: boolean) { for (const s of ['#hud', '#tr']) { $(s).classList.toggle('off', !v); $(s).style.pointerEvents = v ? '' : 'none'; $(s).style.visibility = v ? '' : 'hidden' } }
  private bar(id: string, k: number, t: string, bad: boolean, calm: boolean) { const e = $(id); e.classList.toggle('calm', calm); ($('u', e)).style.width = pct(k) + '%'; const m = $('em', e); if (m.textContent !== t) m.textContent = t; e.classList.toggle('bad', bad) }
  vitals(o2: number, max: number, p: number, temp: number, mins: string) { this.bar('#vo', o2 / max, mins, o2 < .18, o2 > .45); this.bar('#vp', p, pct(p) + '%', p < .15, p > .4); this.bar('#vt', (temp - 30) / 8, temp.toFixed(1) + '°', temp < 34.5, temp > 35.8) }
  /** 平常只看得到最缺的那一樣，字大一點；點下去才看全部 */
  private low = 0
  base(on: boolean, bat = 0, cap = 1, net = 0, o2 = 0, w = 0, t = 0, power = false) {
    const e = $('#base'), bad = [net < 0 && bat < cap * .25, o2 < .3, w < 3, t < 5]; on &&= power || bad.some(Boolean); e.classList.toggle('hide', !on); if (!on) return; const K = [bat / cap / .5, o2 / 1.5, w / 12, (t + 2) / 14]; let b = 0; for (let i = 1; i < 4; i++) if (K[i] < K[b]) b = i; if (K[b] > 1) b = 0; if (b !== this.low && (K[b] < K[this.low] - .1 || K[this.low] > 1.1)) this.low = b; if (power) this.low = 0
    const T = [`${pct(bat / cap)}%`, o2.toFixed(1), String(Math.round(w)), Math.round(t) + '°']
    for (let i = 0; i < 4; i++) { const x = $('#b' + (i + 1)), m = $('em', x); if (m.textContent !== T[i]) m.textContent = T[i]; x.className = i !== this.low ? 'hide' : bad[i] ? 'dn' : !i && net >= 0 ? 'up' : '' }
  }
  /** 目標：圖示一直在，名稱只在剛換目標時出現幾秒，點圖示可以再看一次 */
  private objK = ''; private objS = ''; private objT = 0
  objective(i: string, t: string, sub: string) { const o = $('#obj'), k = i + t; if (k !== this.objK) { this.objK = k; $('button', o).innerHTML = t ? icon(i, 28) : ''; $('button', o).setAttribute('aria-label', '目標：' + t); $('b', o).textContent = t; o.classList.remove('new'); this.pulse() } if (sub !== this.objS) { this.objS = sub; $('span', o).innerHTML = sub } }
  /** 換目標、太久沒進展：圖示跳一下就好，不寫字；想看名稱自己點 */
  pulse() { const o = $('#obj'); o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop') }
  recall() { $('#obj').classList.add('new'); clearTimeout(this.objT); this.objT = window.setTimeout(() => $('#obj').classList.remove('new'), 5000) }
  private mkI = ''
  marker(x: number, y: number, on: boolean, txt = '', i = 'flag', hot = false) { const m = $('#mk'); m.classList.toggle('hot', hot); if (i !== this.mkI) { this.mkI = i; $('i', m).innerHTML = icon(i, 32) } m.classList.toggle('hide', !on); if (on) { m.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; const s = $('span', m); if (s.textContent !== txt) s.textContent = txt } }
  /** 只畫圖示，不寫字（×5 這種數量除外）。zone：放手就能提早完成的甜蜜點（0–1）；big：1 換到大拇指的位置、跳縮到旁邊，2 手上拿著東西，跳先收起來 */
  action(a: Act | null, prog = 0, zone: number[] | null = null, big = 0) {
    if (!this.input.actHeld && !this.input.jumpHeld) { const B = $('#btns').classList; B.toggle('big', !!a && big > 0); B.toggle('carry', !!a && big > 1) }   // 手指還壓著時不換位置
    const b = $('#ba'), key = a ? a.icon + a.label : null; if (key !== this.act) { this.act = key; b.classList.toggle('hide', !a); if (!a) { b.classList.remove('dn'); this.input.actHeld = false } if (a) { $('i', b).innerHTML = icon(a.icon, 36); $('span', b).textContent = /[\u4e00-\u9fff]/.test(a.label) ? '' : a.label; b.setAttribute('aria-label', a.label || a.icon); b.classList.add('new') } }
    if (a) { ($('circle', b) as unknown as SVGElement).style.strokeDasharray = `${prog * 283} 300`; const z = $('.z', b) as unknown as SVGElement; z.style.strokeDasharray = zone ? `0 ${zone[0] * 283} ${(zone[1] - zone[0]) * 283} 300` : '0 300'; z.classList.toggle('in', !!zone && prog >= zone[0] && prog <= zone[1]) }
  }
  say(who: string, t: string, dur = 0) { this.queue.push([who, t, dur || 2.6 + t.length * .11]) }
  /** 換步驟時丟掉還沒說的話，正在說的那句很快收掉 */
  trimSay() { this.queue = []; this.sayT = Math.min(this.sayT, 1.1) }
  clearSay() { this.queue = []; this.sayT = 0; $('#say').classList.remove('on') }
  tick(dt: number) { if (this.banT > 0) { this.banT -= dt; if (this.banT <= 0) this.root.classList.remove('ban'); return } if (this.pops.length) { this.pop(); return } if (this.sayT > 0) { this.sayT -= dt * (this.queue.length > 1 ? 1.5 : 1); if (this.sayT <= 0) $('#say').classList.remove('on') } else if (this.queue.length && (this.sayT -= dt) < -.35) { const [w, t, d] = this.queue.shift()!; const e = $('#say'); e.innerHTML = ''; const s = document.createElement('small'); s.innerHTML = icon(FACE[w] ?? 'talk', 20); s.setAttribute('aria-label', w); e.append(s, t); e.classList.add('on'); this.sayT = d; this.onSay(w, t) } }
  /** 短短一閃的成績：連跳、過門、星星 */
  private toT = 0
  toast(html: string) { const e = $('#toast'); e.innerHTML = html; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); clearTimeout(this.toT); this.toT = window.setTimeout(() => e.classList.remove('on'), 1500) }
  onSay: (who: string, t: string) => void = () => {}
  /** 大標題和成果一個接一個出現，不會疊在一起，也不用按任何鍵 */
  banT = 0; private pops: [string, string, number][] = []
  private pop() { const [c, h, d] = this.pops.shift()!; this.banT = d; this.root.classList.toggle('ban', c === 'award'); const e = document.createElement('div'); e.className = c; e.innerHTML = h; e.style.setProperty('--d', d + .4 + 's'); this.root.append(e); setTimeout(() => e.remove(), d * 1000 + 400) }
  banner(a: string, b: string) { this.pops.push(['banner', `${a ? `<small>${a}</small>` : ''}<b>${b}</b>`, 2.6]) }
  /** 用一串圖示說「什麼變成什麼」 */
  award(list: (string | [string, string])[], join = 'next') { this.pops.push(['award', list.map((x, i) => { const [n, t] = typeof x === 'string' ? [x, ''] : x; return `${i && join ? `<s style="animation-delay:${i * .42 - .16}s">${icon(join, 24)}</s>` : ''}<div style="animation-delay:${i * .42}s">${icon(n, 62)}${t ? `<b>${t}</b>` : ''}</div>` }).join(''), 1.9 + list.length * .42]) }
  get popping() { return this.pops.length > 0 || this.banT > 0 }
  clearPops() { this.pops = []; this.banT = 0; this.root.classList.remove('ban'); this.root.querySelectorAll('.banner,.award').forEach(e => e.remove()) }
/** 教學只用動畫：手指示範動作，有鍵盤時旁邊畫出按鍵 */
  want = ''; private hintK = ''
  /** 卡住時補上的手勢；步驟自己有手勢時讓它先 */
  hint(k: string) { if (k === this.hintK) return; this.hintK = k; this.gesture(this.want as '') }
  gesture(k: '' | 'move' | 'look' | 'jump' | 'turn' | 'hold' | 'jet' | 'pwr') { this.want = k; k = (k || this.hintK) as ''; const g = $('#gest'); this.aimHand(k); if (g.dataset.k === k) return; g.dataset.k = k; const K: Record<string, string[]> = { move: ['W', 'A', 'S', 'D'], jump: ['␣'], hold: ['E'], jet: ['⇧'] }; g.innerHTML = k ? `<div class="g ${CLS[k]}">${icon('tap')}</div>${!this.input.touch && K[k] ? `<div class="kc ${CLS[k]}">${K[k].map(x => `<kbd>${x}</kbd>`).join('')}</div>` : ''}` : ''; this.handT = 0; this.aimHand(k) }
  /** 手指的指尖要正好壓在能按的東西上：直接量按鈕現在的位置 */
  private handT = 0
  private aimHand(k: string) { const now = performance.now(); if (now < this.handT) return; this.handT = now + 250; const q = ({ move: '#joy', jump: '#bj', hold: '#ba', jet: '#bn', pwr: '#base' } as Record<string, string>)[k], e = document.querySelector<HTMLElement>('#gest .g'); if (!q || !e) return; const r = $(q).getBoundingClientRect(); if (!r.width) return; e.style.right = e.style.bottom = 'auto'; e.style.left = r.left + r.width / 2 - 26 + 'px'; e.style.top = (k === 'pwr' ? r.bottom - 8 : r.top + r.height / 2) - 7 + 'px' }
  gauge(o: { html: string; v: number; lo: number; hi: number; p: number } | null) { const g = $('#gauge'); g.classList.toggle('hide', !o); if (!o) { g.innerHTML = ''; return } if (!g.firstChild) g.innerHTML = '<b></b><div class="tr"><u></u><i></i></div><div class="p"><u></u></div>'; const b = $('b', g); if (b.dataset.h !== o.html) { b.dataset.h = o.html; b.innerHTML = o.html } const u = $('.tr u', g); u.style.left = o.lo * 100 + '%'; u.style.width = (o.hi - o.lo) * 100 + '%'; $('.tr i', g).style.left = Math.max(0, Math.min(1, o.v)) * 100 + '%'; $('.tr i', g).style.background = o.v > o.lo && o.v < o.hi ? '#93e6b0' : o.v > o.hi ? '#ff7a5c' : '#fff'; $('.p u', g).style.width = pct(o.p) + '%' }
  /** 蓋在畫面上的面板；回傳關閉函式 */
  sheet(html: string, bind: (el: HTMLElement, close: () => void) => void, cls = 'sheet') { this.closeSheet(); this.clearPops(); const v = document.createElement('div'); v.className = 'veil'; v.innerHTML = `<div class="${cls}" role="dialog">${html}</div>`; $('#over').append(v); this.veil = v; this.input.drop(); this.input.enabled = false; const close = () => { if (this.veil === v) this.closeSheet() }; bind(v, close); this.expire(v); return close }
  closeSheet() { clearInterval(this.idleT); const had = !!this.veil; this.veil?.remove(); this.veil = null; this.input.enabled = true; if (had) this.input.regrab() }
  /** 遊戲中打開的子頁（地圖、選單）放著沒動，就自己收掉回到遊戲；關閉鈕外面的圈會慢慢退掉 */
  private idleT = 0
  private expire(v: HTMLElement) {
    const x = v.querySelector<HTMLElement>('.cx'), sec = v.querySelector('.mapw') ? 5 : 12; if (!x || $('#title')) return; let t = 0, held = 0; x.insertAdjacentHTML('afterbegin', '<svg class="rg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29"/></svg>'); const c = $('.rg circle', x) as unknown as SVGElement
    v.addEventListener('pointerdown', () => { t = 0; held++ }); v.addEventListener('pointermove', () => { t = 0 }); for (const k of ['pointerup', 'pointercancel'] as const) v.addEventListener(k, () => { t = 0; held = Math.max(0, held - 1) })
    this.idleT = window.setInterval(() => { if (this.veil !== v || !v.isConnected) return clearInterval(this.idleT); if (document.hidden || held) return; t += .1; c.style.strokeDasharray = `${Math.max(0, 1 - t / sec) * 183} 200`; if (t >= sec) { clearInterval(this.idleT); x.click() } }, 100)
  }
  card(html: string, bind: (el: HTMLElement, close: () => void) => void) { $('#over .card')?.remove(); const v = document.createElement('div'); v.className = 'card'; v.innerHTML = html; $('#over').append(v); bind(v, () => v.remove()); return v }
  cinema(on: boolean, cap = '', skip = false) { $('#bars').classList.toggle('on', on); $('#skip').classList.toggle('on', on && skip); const c = $('#cap'); if (cap) c.textContent = cap; c.classList.toggle('on', on && !!cap) }
  flash(k: number, t = .5) { const f = $('#flash'); f.style.transitionDuration = t + 's'; f.style.opacity = String(k) }
  warn(k: number) { $('#warn').style.opacity = String(k) }
  speed(t: string | null) { const e = $('#spd'); e.classList.toggle('hide', t === null); if (t !== null && e.innerHTML !== t) e.innerHTML = t }
  /** 氣瓶存量 */
  tank(k: number) { const c = $('#bn circle') as unknown as SVGElement, v = `${(k * 283).toFixed(0)} 300`; if (c.style.strokeDasharray !== v) c.style.strokeDasharray = v; $('#bn').classList.toggle('low', k < .04) }
  mode(drive: boolean) { $('#hud').classList.toggle('drive', drive); $('#bj').innerHTML = icon(drive ? 'brake' : 'jump', 34); $('#bj').setAttribute('aria-label', drive ? '煞車' : '跳') }
  /** 頭盔視角：面罩邊框、玻璃反光、呼氣霧氣 */
  helmet(on: boolean, fog: number, sunX: number, sunY: number, sunK: number, dust: number, night: number, t: number) {
    const h = $('#helm'); h.classList.toggle('on', on); if (!on) return; const c = h.firstElementChild as HTMLCanvasElement, W = c.width = Math.round(innerWidth / 2.4), H = c.height = Math.round(innerHeight / 2.4), g = c.getContext('2d')!
    const cx = W / 2, cy = H * .47, rx = W * .56, ry = H * .60; g.fillStyle = '#0b0a0a'; g.beginPath(); g.rect(0, 0, W, H); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill('evenodd')
    for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(6,5,5,${.10 + i * .012})`; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, rx - i * 2.6, ry - i * 2.6, 0, 0, 7); g.stroke() }
    g.strokeStyle = 'rgba(190,175,160,.34)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(cx, cy, rx + 1, ry + 1, 0, 3.5, 5.6); g.stroke(); g.strokeStyle = 'rgba(255,215,170,.10)'; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, rx - 9, ry - 8, 0, 3.7, 4.5); g.stroke()
    // 面罩內側的反光：頭盔裡的指示燈與淡淡的臉部輪廓
    const f = .05 + night * .05; const fg = g.createRadialGradient(cx + W * .02, cy + H * .18, 4, cx, cy + H * .16, W * .16); fg.addColorStop(0, `rgba(255,205,170,${f})`); fg.addColorStop(1, 'rgba(255,205,170,0)'); g.fillStyle = fg; g.beginPath(); g.ellipse(cx, cy + H * .17, W * .10, H * .24, 0, 0, 7); g.fill(); g.fillStyle = `rgba(120,255,190,${.12 + night * .2})`; g.fillRect(cx + W * .33, cy + H * .34, 9, 2); g.fillStyle = `rgba(255,180,110,${.12 + night * .2})`; g.fillRect(cx + W * .33 + 13, cy + H * .34, 5, 2)
    if (sunK > .01) { const gl = g.createRadialGradient(sunX * W, sunY * H, 0, sunX * W, sunY * H, W * .5); gl.addColorStop(0, `rgba(255,240,220,${.38 * sunK})`); gl.addColorStop(.16, `rgba(255,226,196,${.12 * sunK})`); gl.addColorStop(1, 'rgba(255,220,190,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H); for (const [k, r, a] of [[-.5, .05, .09], [-.9, .1, .05], [.4, .03, .10], [-1.35, .16, .04]]) { const x = cx + (sunX * W - cx) * k, y = cy + (sunY * H - cy) * k, q = g.createRadialGradient(x, y, 0, x, y, W * r); q.addColorStop(0, `rgba(170,215,255,${a * sunK})`); q.addColorStop(.8, `rgba(255,200,150,${a * sunK * .6})`); q.addColorStop(1, 'rgba(255,200,150,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H) } }
    if (fog > .01) { const q = g.createRadialGradient(cx, H * .86, 0, cx, H * .86, W * .34); q.addColorStop(0, `rgba(225,228,232,${fog * .42})`); q.addColorStop(1, 'rgba(225,228,232,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H) }
    if (dust > .02) { g.fillStyle = `rgba(150,78,42,${dust * .30})`; for (let i = 0; i < 90; i++) { const a = i * 2.399, r = Math.sqrt(i / 90); g.beginPath(); g.arc(cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, .5 + (i * 7 % 5) * .32, 0, 7); g.fill() } } void t
  }
}
