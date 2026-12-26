import { I } from './icons'
import { clamp } from '../core/math'

const H = (s: string) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild as HTMLElement }
type Ic = keyof typeof I
/** 挑戰條件：一顆圖示加一個數字，達成就變金色；點一下才看到文字 */
export interface GoalV { icon: string; v: string; t: string; on: boolean; fresh?: boolean }
const goal = (g: GoalV) => `<li class="${g.on ? 'on' : ''}${g.fresh ? ' fresh' : ''}" data-t="${g.t}" aria-label="${g.t}">${I[g.icon as Ic]}${g.v ? `<b>${g.v}</b>` : ''}</li>`
const marks = (b: number) => [1, 2, 4].map(k => `<q class="${b & k ? 'on' : ''}"></q>`).join('')
/** 一年的圓環：四段是四季，亮的部分是走到哪裡 */
const ring = (k: number, inner: string, _s = 0) => `<div class="ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" pathLength="100" class="t"/><circle cx="20" cy="20" r="17" pathLength="100" class="v" style="stroke-dasharray:100;stroke-dashoffset:${(1 - k) * 100}"/><circle cx="20" cy="20" r="17" pathLength="100" class="g"/></svg><div>${inner}</div></div>`
export interface Btn { t: string; go: () => void; main?: boolean; icon?: Ic; /** 只畫圖示，字留給輔助朗讀 */ bare?: boolean; done?: boolean }

/** 所有畫面上的介面。平時沒有文字：目標是圖示，教學是手勢；玩家卡住很久才出現一句話 */
export class Hud {
  root = document.getElementById('ui')!; pad: HTMLElement; stick: HTMLElement; knob: HTMLElement; tuck: HTMLElement; brake: HTMLElement
  private e: Record<string, HTMLElement> = {}; private last: Record<string, string> = {}; private toastT = 0; private cap = 0
  click: () => void = () => { }
  constructor() {
    this.root.innerHTML = `
<div id="turn">${I.phone}</div>
<div id="hud" class="hide">
  <div id="pad"></div>
  <div id="stick"><i></i></div>
  <div id="obj" role="status"></div>
  <div id="gauge"><div><b></b></div><span></span></div>
  <div id="stam"><i></i><u></u></div>
  <button id="pause" class="ib" aria-label="暫停">${I.pause}</button>
  <button id="mini" aria-label="打開地圖"><canvas></canvas><b></b></button>
  <button id="brake" class="act" aria-label="煞車">${I.brake}</button>
  <button id="tuck" class="act" aria-label="收翅">${I.tuck}</button>
  <div id="mark" class="mk"><div class="ic"></div><span></span><svg class="ar" viewBox="0 0 24 24"><path d="M12 3l6 9H6z" fill="currentColor"/></svg></div>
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
    this.e.load = document.getElementById('load')!; for (const k of ['hud', 'obj', 'gauge', 'stam', 'mark', 'lead', 'food', 'danger', 'teach', 'cap', 'toast', 'sty', 'panel', 'flash', 'pause']) this.e[k] = this.root.querySelector('#' + k)!
    const q = (s: string) => this.root.querySelector(s) as HTMLElement; this.pad = q('#pad'); this.stick = q('#stick'); this.knob = q('#stick i'); this.tuck = q('#tuck'); this.brake = q('#brake')
    // 一手按著搖桿時，另一手點選單，瀏覽器不會送 click：自己補一個，並擋掉可能重複的
    const T = new Map<number, HTMLElement | null>(), M = new Set<number>(); let lb: HTMLElement | null = null, lt = 0; const btn = (e: Event | Element | null) => (((e instanceof Event ? e.target : e) as Element | null)?.closest?.('button:not(.act):not(.hold), [data-t]') ?? null) as HTMLElement | null
    document.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; T.set(e.pointerId, btn(e)); if (T.size > 1) for (const k of T.keys()) M.add(k) }, true)
    document.addEventListener('pointerup', e => { const b = T.get(e.pointerId); T.delete(e.pointerId); if (M.delete(e.pointerId) && b && btn(document.elementFromPoint(e.clientX, e.clientY)) === b) { lb = b; lt = performance.now(); b.click() } }, true)
    document.addEventListener('pointercancel', e => { T.delete(e.pointerId); M.delete(e.pointerId) }, true)
    document.addEventListener('click', e => { if (e.isTrusted && lb && btn(e) === lb && performance.now() - lt < 400) { e.stopImmediatePropagation(); e.preventDefault() } }, true)
    addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault())
  }
  private set(k: string, v: string, f: () => void) { if (this.last[k] !== v) { this.last[k] = v; f() } }
  /** 按鈕換用途：貼樹冠時收翅鍵變衝刺；教孩子時煞車鍵變放手 */
  /** one：第一次玩的開頭只留一顆按鈕 */
  mode(chase: boolean, drop: boolean, one = false) {
    this.set('m3', '' + one, () => this.brake.classList.toggle('gone', one))
    this.set('m1', '' + chase, () => { this.tuck.innerHTML = chase ? I.sprint : I.tuck; this.tuck.setAttribute('aria-label', chase ? '衝刺' : '收翅') })
    this.set('m2', '' + drop, () => { this.brake.innerHTML = drop ? I.drop : I.brake; this.brake.setAttribute('aria-label', drop ? '放手' : '煞車'); this.brake.classList.toggle('big', drop) })
  }
  style(name: string, p: number, chain: number) { const e = this.e.sty; e.setAttribute('aria-label', name); e.innerHTML = `<i>+${p}</i>${chain > 1 ? `<em>× ${chain}</em>` : ''}`; e.className = ''; void e.offsetWidth; e.className = 'on' }
  get miniBox() { return this.root.querySelector('#mini') as HTMLElement }
  /** 整張地圖：只有地圖，沒有說明 */
  mapPanel(go: () => void) {
    const p = this.open('map', `<canvas></canvas><button class="ib x" aria-label="關閉地圖">${I.close}</button>`)
    p.querySelector('.x')!.addEventListener('click', () => { this.click(); go() }); return p
  }
  onPause(f: () => void) { this.e.pause.addEventListener('click', f) }
  progress(k: number, err = '') { (this.e.load.querySelector('.lb i') as HTMLElement).style.transform = `scaleX(${k})`; if (err) { this.e.load.querySelector('.tt .bs')!.remove(); this.e.load.querySelector('.tt')!.append(H(`<p>${err}</p>`)) } }
  /** 介面先暖機：遊玩中會出現的每一種樣子各拍一份分身，疊在載入圖底下用看不見的濃度畫過，之後第一次出現就不會頓 */
  private warmEl: HTMLElement | null = null
  prime(on: boolean) {
    if (!on) { this.warmEl?.remove(); this.warmEl = null; return }
    const W = this.warmEl = H('<div id="warm"></div>'), e = this.e, snap = () => { const c = this.root.cloneNode(true) as HTMLElement; c.removeAttribute('id'); c.className = ''; c.querySelector('#hud')!.classList.remove('hide', 'l1', 'l2'); W.append(c) }, G1: GoalV[] = [{ icon: 'aim', v: '0', t: '', on: false }, { icon: 'tuck', v: '220', t: '', on: true }], none = () => { }
    const at = (k: HTMLElement, x: number, y: number) => k.style.transform = `translate(${x}px,${y}px)`, w = innerWidth, h = innerHeight, step = ['steer', 'tuck', 'nest', 'thermal', 'up', 'nest']
    this.say('第一次俯衝', 9e4, G1); this.marker({ x: w * .6, y: h * .4, off: true, ang: 0, kind: 'thermal', dist: 140 }); this.teach('steer'); this.objective(step, 1, ''); this.gauge(88, 120, .8, 1, 2, false); at(this.stick, w * .2, h * .7); this.lead({ x: w * .5, y: h * .6, k: 1.4, good: false }); this.note('prey'); this.style('', 100, 1); this.side('food', .6); snap()
    this.marker({ x: w * .6, y: h * .4, off: false, ang: 0, kind: 'nest', dist: 340 }); this.nudge(true); this.teach('steer', true); this.objective(step, 2, ''); this.gauge(168, 90, .2, 1, -6, true); this.lead({ x: w * .5, y: h * .6, k: 2.3, good: true }); this.note('eagle', true); this.style('', 140, 3); this.side('food', null); this.side('danger', .8); this.tuck.classList.add('on'); this.brake.classList.add('big'); this.miniBox.classList.add('hintm'); snap()
    this.tuck.classList.remove('on'); this.brake.classList.remove('big'); this.miniBox.classList.remove('hintm'); this.teach('tuck', true); this.press(true); this.gauge(246, 60, .8, 1, 0, true); this.toast('按住收翅', true); snap()
    this.press(false); this.teach('pull', true); snap(); this.teach('brake'); snap()
    this.pause({ vol: .8, set: none, go: none, map: none, retry: none, home: none }); snap(); this.result({ ok: true, title: '長羽', score: { n: 640, rec: true }, goals: G1, life: { a: 0, b: .2 }, feathers: [], btns: [{ t: '下一章', main: true, icon: 'wSharp', go: none }, { t: '回標題', icon: 'home', go: none }] }); snap(); this.hidePanel(); document.body.append(W)
    this.teach(null); this.marker(null); this.lead(null); this.nudge(false); this.side('danger', null); this.clearCaption(); e.toast.className = e.sty.className = ''; clearTimeout(this.toastT); this.fastT = 0; e.gauge.className = ''; this.last = {}
  }
  /** 首頁圖還蓋著 */ cover = true; private later: [string, number, GoalV[]] | null = null
  /** 3D 接手。載入中就按了起飛：字和鈕先淡掉，圖再淡進飛行，開場大字等圖退了才出來 */
  loaded(flying = false) {
    const e = this.e.load; e.classList.toggle('go', flying); setTimeout(() => { e.classList.add('out'); setTimeout(() => { e.remove(); this.cover = false; const L = this.later; this.later = null; if (L) this.say(...L) }, 620) }, flying ? 210 : 0)
  }
  show(on: boolean) { this.e.hud.classList.toggle('hide', !on) }
  /** 任務進度：走過的是實心點，現在這一步是大圖示，外圈是進度 */
  objective(icons: string[], cur: number, label: string) {
    this.set('ob', icons.length + ':' + cur + icons[cur], () => { const o = this.e.obj; o.setAttribute('aria-label', label); o.innerHTML = icons.map((k, i) => i === cur ? `<div class="now">${ring(0, I[k as Ic])}</div>` : `<q class="${i < cur ? 'on' : ''}"></q>`).join(''); this.last.bar = '' })
  }
  bar(k: number | null) { this.set('bar', k === null ? '-' : k.toFixed(2), () => { const c = this.e.obj.querySelector('.ring .v') as SVGElement | null; if (c) c.style.strokeDashoffset = `${(1 - clamp(k ?? 0)) * 100}` }) }
  /** 第一次玩：先只有體力條；進度和小地圖等要找路了才出來，高度第二章才有 */
  lite(k: 0 | 1 | 2) { this.set('li', '' + k, () => { this.e.hud.classList.toggle('l1', k > 0); this.e.hud.classList.toggle('l2', k > 1) }) }
  private fastT = 0
  gauge(kmh: number, alt: number, st: number, max: number, rising: number, tired: boolean, dive = false) {
    // 時速只在俯衝時跳出來；衝完再留一下讓人看到最後的數字
    const now = performance.now(); if (dive) this.fastT = now + 900; this.set('dv', '' + (now < this.fastT), () => this.e.gauge.classList.toggle('dv', now < this.fastT))
    const s = Math.round(kmh); this.set('sp', '' + s, () => { this.e.gauge.querySelector('b')!.textContent = '' + s; this.e.gauge.classList.toggle('fast', s > 150); this.e.gauge.classList.toggle('hot', s > 220) })
    const a = Math.round(alt), r = rising > 1.2 ? '▲' : rising < -4 ? '▼' : ''; this.set('al', a + r, () => { this.e.gauge.querySelector('span')!.innerHTML = `${I.alt}${a}${r ? `<em class="${r === '▲' ? 'up' : 'dn'}"></em>` : ''}` })
    this.set('st', st.toFixed(2) + max + tired, () => { const i = this.e.stam.firstElementChild as HTMLElement; i.style.transform = `scaleX(${clamp(st / max)})`; this.e.stam.style.setProperty('--w', 150 * max + 'px'); this.e.stam.classList.toggle('low', st < .25 || tired) })
  }
  /** 世界標記；off = 在畫面外，用箭頭指方向 */
  marker(m: null | { x: number; y: number; off: boolean; ang: number; kind: keyof typeof I; dist: number }) {
    const e = this.e.mark; this.set('mv', m ? '1' : '0', () => e.classList.toggle('on', !!m)); if (!m) return
    this.set('mk', m.kind, () => { e.querySelector('.ic')!.innerHTML = I[m.kind]; e.dataset.k = m.kind }); this.set('md', '' + Math.round(m.dist / 10), () => { e.querySelector('span')!.textContent = m.dist > 25 ? `${Math.round(m.dist / 10) * 10}` : '' })
    this.set('mo', '' + m.off, () => e.classList.toggle('off', m.off)); const dn = m.off && Math.cos(m.ang) < -.2; this.set('mn', '' + dn, () => e.classList.toggle('dn', dn)); e.style.transform = `translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px)`; if (m.off) (e.querySelector('.ar') as HTMLElement).style.transform = `rotate(${m.ang.toFixed(2)}rad) translateY(-31px)`
  }
  lead(m: null | { x: number; y: number; k: number; good: boolean }) { const e = this.e.lead; this.set('le', m ? '1' : '0', () => e.classList.toggle('on', !!m)); if (!m) return; e.style.transform = `translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px)`; (e.firstElementChild as HTMLElement).style.transform = `scale(${m.k.toFixed(3)})`; this.set('lg', '' + m.good, () => e.classList.toggle('good', m.good)) }
  side(k: 'food' | 'danger', v: number | null) { const e = this.e[k]; this.set(k, v === null ? '-' : v.toFixed(2), () => { e.classList.toggle('on', v !== null); if (v !== null) { (e.querySelector('u i') as HTMLElement).style.transform = `scaleX(${clamp(v)})`; e.classList.toggle('warn', k === 'food' ? v < .3 : v > .6) } }) }
  /** more：示範了幾秒還沒照做，換成更大的手勢。收起時位置要留著，不然淡出那一下會跳到左上角 */
  teach(k: string | null, more = false) { this.set('te', k ? k + more : '-', () => { const c = this.e.teach; if (k) c.className = 'on ' + k + (more ? ' more' : ''); else c.classList.remove('on'); for (const [b, n] of [[this.tuck, 'tuck'], [this.brake, 'brake']] as const) { b.classList.toggle('glow', k === n); b.classList.toggle('more', k === n && more) } }) }
  press(on: boolean) { this.set('pr', '' + on, () => this.tuck.classList.toggle('demo', on)) }
  /** 一陣子沒有靠近目標：標記放大 */
  nudge(on: boolean) { this.set('nu', '' + on, () => this.e.mark.classList.toggle('more', on)) }
  /** 完成一步 */
  pop() { const o = this.e.obj; o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop'); this.flash('radial-gradient(transparent 55%, #ffd9a066)', 620) }
  caption(t: string, ms = 3200, goals: GoalV[] = []) { if (this.cover) this.later = [t, ms, goals]; else this.say(t, ms, goals) }
  private say(t: string, ms: number, goals: GoalV[]) { const c = this.e.cap; c.querySelector('h2')!.textContent = t; c.querySelector('p')!.innerHTML = goals.length ? `<ul class="gl">${goals.map(goal).join('')}</ul>` : ''; c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); clearTimeout(this.cap); this.root.classList.add('cp'); this.cap = window.setTimeout(() => { c.classList.remove('on'); this.cap = window.setTimeout(() => this.root.classList.remove('cp'), 450) }, ms) }
  clearCaption() { this.later = null; this.e.cap.classList.remove('on'); this.root.classList.remove('cp') }
  toast(t: string, warn = false, ms = 1900) { const e = this.e.toast; e.textContent = t; e.className = warn ? 'warn' : ''; void e.offsetWidth; e.classList.add('on'); clearTimeout(this.toastT); this.toastT = window.setTimeout(() => e.classList.remove('on'), ms) }
  /** 閃一下圖示（和一個數字），不用讀字 */
  note(icon: Ic | null, warn = false, v = '') { this.toast('', warn, icon || !v ? 1300 : 1500); this.e.toast.innerHTML = (icon ? I[icon] : '') + (v ? `<b>${v}</b>` : ''); this.e.toast.classList.add('ic') }
  hintMap() { const m = this.miniBox; m.classList.add('hintm'); setTimeout(() => m.classList.remove('hintm'), 6000) }
  flash(c: string, ms = 260) { const f = this.e.flash; f.style.transition = 'none'; f.style.background = c; f.style.opacity = '1'; void f.offsetWidth; f.style.transition = `opacity ${ms}ms`; f.style.opacity = '0' }
  // ---------- 面板 ----------
  /** 換場前先讓面板淡掉；這段時間按不到，不會連點兩次 */
  bye() { this.e.panel.classList.add('bye') }
  hidePanel() { this.e.panel.className = 'hide'; this.e.panel.innerHTML = '' }
  private open(cls: string, html: string) { const p = this.e.panel; p.style.animation = this.cover ? 'none' : ''; p.className = cls; p.innerHTML = html; return p }
  private btns(box: HTMLElement, L: Btn[]) { for (const b of L) { const e = H(`<button class="bt${b.main ? ' main' : ''}${b.bare ? ' bare' : ''}${b.done ? ' done' : ''}" aria-label="${b.t}">${b.icon ? I[b.icon] : ''}${b.bare ? '' : `<span>${b.t}</span>`}</button>`); e.addEventListener('click', () => { this.click(); b.go() }); box.append(e) } }
  /** 圖示點一下才顯示那幾個字 */
  private peek(p: HTMLElement) { p.querySelectorAll('[data-t]').forEach(e => e.addEventListener('click', () => { this.click(); this.toast((e as HTMLElement).dataset.t!, false, 2200) })) }
  /** 首頁那顆主要的鈕 */ go = () => { }
  title(o: { main: Btn; more: Btn[]; missions: { n: string; icon: string; open: boolean; cur: boolean; bits: number; /** 做到第幾步／共幾步 */ at?: [number, number]; go: () => void }[]; page: number; life: { name: string; k: number; go: () => void } | null; settings: () => void; map: () => void }) {
    const p = this.open('title', `<div class="tt"><h1>獵隼天際</h1><div class="bs"></div></div><div class="ms"></div>${o.life ? `<button class="life" aria-label="家族與羽毛：${o.life.name}">${ring(o.life.k, I.family)}</button>` : ''}<button class="ib gear" aria-label="設定">${I.gear}</button><button class="ib tmap" aria-label="地圖">${I.map}</button>`); p.querySelector('.tmap')!.addEventListener('click', () => { this.click(); o.map() })
    this.go = o.main.go; this.btns(p.querySelector('.bs')!, [{ ...o.main, main: true }, ...o.more.map(m => ({ ...m, bare: true }))])
    p.querySelector('.gear')!.addEventListener('click', () => { this.click(); o.settings() }); p.querySelector('.life')?.addEventListener('click', () => { this.click(); o.life!.go() })
    const ms = p.querySelector('.ms') as HTMLElement, draw = (pg: number) => {
      ms.innerHTML = ''; const L = o.missions.slice(pg * 4, pg * 4 + 4)
      let t: HTMLElement | null = null; if (o.missions.length > 4) { t = H(`<button class="pg" aria-label="${pg ? '看第一季' : '看第二季'}"><svg viewBox="0 0 24 24"><path d="${pg ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`); t.addEventListener('click', () => { this.click(); draw(1 - pg) }); if (pg) ms.append(t) }
      L.forEach(m => { const b = H(`<button class="mi${m.cur ? ' cur' : ''}" aria-label="${m.n}" ${m.open ? '' : 'disabled'}><i>${I[m.icon as Ic]}</i><u>${m.open ? m.at ? Array.from({ length: m.at[1] }, (_, k) => `<q class="s${k < m.at![0] ? ' on' : ''}"></q>`).join('') : m.bits ? marks(m.bits) : '' : I.lock}</u></button>`); if (m.open) b.addEventListener('click', () => { this.click(); m.go() }); ms.append(b) }); if (t && !pg) ms.append(t)
    }; draw(o.page)
  }
  result(o: { ok: boolean; title: string; tip?: string; btns: Btn[]; score?: { n: number; rec: boolean }; goals?: GoalV[]; life?: { a: number; b: number }; feathers?: { c: HTMLCanvasElement; n: string }[]; next?: string[] }) {
    const L = o.life, p = this.open(o.ok ? 'res ok' : 'res bad', `<div class="cd"><h2>${o.title}</h2>${o.tip ? `<p>${o.tip}</p>` : ''}${o.score ? `<div class="sc"><b>${o.score.n}</b>${o.score.rec ? I.quill : ''}</div>` : ''}${o.goals || L ? `<div class="rw3">${L ? ring(L.a, I.family) : ''}<ul class="gl">${(o.goals ?? []).map(goal).join('')}</ul></div>` : ''}<div class="nf"></div><div class="bs"></div>${o.next ? `<div class="tom"><span>明天</span>${o.next.map(k => I[k as Ic]).join('')}</div>` : ''}</div>`)
    this.btns(p.querySelector('.bs')!, o.btns.map(b => b.main ? b : { ...b, bare: true })); this.peek(p)
    if (L) { const c = p.querySelector('.rw3 .ring .v') as SVGElement; setTimeout(() => c.style.strokeDashoffset = `${(1 - L.b) * 100}`, 500) }
    for (const f of o.feathers ?? []) { const e = H(`<div class="fe new"><i></i><span>${f.n}</span></div>`); e.querySelector('i')!.append(f.c); p.querySelector('.nf')!.append(e) }
  }
  /** 家族與羽毛收藏：圖為主，點一根羽毛才看到名字或怎麼得到 */
  family(o: { year: number; k: number; names: string[]; feathers: { c: HTMLCanvasElement; n: string; how: string; icon: string; h: [number, number]; have: boolean }[]; stats: [string, string, string][]; next: number; traits: { n: string; s: string; icon: string; up: string; dn: string }[] | null; trait: number; pick: (i: number) => void; back: () => void }) {
    const p = this.open('res fam', `<div class="cd"><button class="ib x" aria-label="返回">${I.close}</button><div class="top">${ring(o.k, `<b>${o.year}</b>`)}<div class="st4">${o.stats.map(s => `<span data-t="${s[2]}">${I[s[0] as Ic]}<b>${s[1]}</b></span>`).join('')}</div>${o.traits ? `<div class="tr3">${o.traits.map((t, i) => `<button class="${i === o.trait ? 'on' : ''}" aria-label="${t.n}：${t.s}">${I[t.icon as Ic]}<small>${I[t.up as Ic]}<em class="up"></em>${I[t.dn as Ic]}<em class="dn"></em></small></button>`).join('')}</div>` : ''}</div><div class="col"><div class="nx"></div><div class="fg12"></div></div>${o.names.length ? `<p class="kin">${o.names.join('　')}</p>` : ''}</div>`)
    p.querySelector('.x')!.addEventListener('click', () => { this.click(); o.back() }); const T = p.querySelectorAll('.tr3 button'); T.forEach((b, i) => b.addEventListener('click', () => { this.click(); T.forEach(x => x.classList.toggle('on', x === b)); o.pick(i) }))
    // 下一根最接近的：放大、彩色，數字就是還差多少
    const N = o.feathers[o.next], pic = (i: number) => `background-image:url(./tex/cards.webp);background-position:${i % 4 / 3 * 100}% ${(i / 4 | 0) * 50}%`, nx = p.querySelector('.nx') as HTMLElement
    if (N) { nx.innerHTML = `<b style="${pic(o.next)}"></b><i></i><span>${I[N.icon as Ic]}<em><strong>${N.h[0]}</strong> / ${N.h[1]}</em><u><s style="transform:scaleX(${N.h[0] / N.h[1]})"></s></u></span>`; nx.dataset.t = N.how; nx.setAttribute('role', 'button'); nx.setAttribute('aria-label', N.how); nx.querySelector('i')!.append(N.c) } else nx.remove()
    const g = p.querySelector('.fg12')!; o.feathers.forEach((f, i) => { const e = H(`<button class="fe${f.have ? '' : ' no'}" data-t="${f.have ? f.n : f.how}" aria-label="${f.have ? f.n : f.how}"><b style="background-image:url(./tex/cards.webp);background-position:${i % 4 / 3 * 100}% ${(i / 4 | 0) * 50}%"></b><i></i>${f.have ? '' : `<span>${I[f.icon as Ic]}${f.h[0] ? `<u><s style="transform:scaleX(${f.h[0] / f.h[1]})"></s></u>` : ''}</span>`}</button>`); if (i !== o.next || f.have) e.querySelector('i')!.append(f.c); else e.classList.add('nxt'); g.append(e) })
    this.peek(p)
  }
  /** 按住 0.6 秒才算：外圈繞滿就執行，提早放開就退回去。用鍵盤或輔助工具點的直接算 */
  private hold(b: HTMLElement, go: () => void) {
    let t = 0, id = -1; const off = () => { clearTimeout(t); t = 0; id = -1; b.classList.remove('dn') }
    b.addEventListener('pointerdown', e => { if (t) return; id = e.pointerId; b.classList.add('dn'); this.click(); t = window.setTimeout(() => { off(); go() }, 600); e.preventDefault() })
    for (const n of ['pointerup', 'pointercancel', 'pointerleave'] as const) b.addEventListener(n, e => { if (e.pointerId === id) off() })
    b.addEventListener('click', e => { if (e.isTrusted && e.detail === 0) go() })
  }
  /** 暫停：右半邊只有「繼續」；左上角回首頁和重來要按住，左下是地圖和音量 */
  pause(o: { vol: number; set: (v: number) => void; go: () => void; map: (() => void) | null; retry: () => void; home: () => void }) {
    const p = this.open('res set pz', `<div class="hl"><button class="hold" aria-label="回標題（按住）">${ring(0, I.home)}</button><button class="hold" aria-label="重新開始（按住）">${ring(0, I.retry)}</button></div><div class="lo">${o.map ? `<button class="ib mp" aria-label="地圖">${I.map}</button>` : ''}<label aria-label="音量"><span>${I.sound}</span><input type="range" min="0" max="1" step=".05" value="${o.vol}"></label></div><button class="bt main bare" aria-label="繼續">${I.play}</button>`)
    const [h, r] = p.querySelectorAll<HTMLElement>('.hold'); this.hold(h, o.home); this.hold(r, o.retry); p.querySelector('.bt.main')!.addEventListener('click', () => { this.click(); o.go() }); p.querySelector('.mp')?.addEventListener('click', () => { this.click(); o.map!() }); p.querySelector('input')!.addEventListener('input', e => o.set(+(e.target as HTMLInputElement).value))
  }
  settings(o: { v: { invert: boolean; music: number; sfx: number; quality: number }; set: (k: string, v: any) => void; btns: Btn[] }) {
    const p = this.open('res set', `<div class="cd"><div class="bs"></div><div class="rows">
<label aria-label="配樂音量"><span>${I.music}</span><input type="range" min="0" max="1" step=".05" value="${o.v.music}" data-k="music"></label>
<label aria-label="音效音量"><span>${I.sound}</span><input type="range" min="0" max="1" step=".05" value="${o.v.sfx}" data-k="sfx"></label>
<div class="rw"><span>${I.sun}</span><div class="sg" data-k="quality">${['自動', '省電', '標準', '精緻'].map((t, i) => `<button data-v="${i - 1}" class="${i - 1 === o.v.quality ? 'on' : ''}">${t}</button>`).join('')}</div></div>
<div class="rw"><span>${I.finger}</span><div class="sg" data-k="invert"><button data-v="0" class="${o.v.invert ? '' : 'on'}">上推爬升</button><button data-v="1" class="${o.v.invert ? 'on' : ''}">下拉爬升</button></div></div></div></div>`)
    this.btns(p.querySelector('.bs')!, o.btns.map(b => ({ ...b, bare: b.icon !== undefined && !b.t.startsWith('重新載入') })))
    p.querySelectorAll('input').forEach(i => i.addEventListener('input', () => o.set(i.dataset.k!, +i.value)))
    p.querySelectorAll('.sg').forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { this.click(); g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const k = (g as HTMLElement).dataset.k!, v = +b.dataset.v!; o.set(k, k === 'invert' ? !!v : v) })))
  }
}
