import * as THREE from 'three'
import type { Game } from '../game/game'
import { I, pic } from './icons'
import { Input } from './input'

const el = (cls: string, html = '', tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e }
/** 視窗大小只在改變時讀一次：每格去問，瀏覽器會被迫重新排版 */
let VW = innerWidth, VH = innerHeight; addEventListener('resize', () => { VW = innerWidth; VH = innerHeight })
// 任務裡的「走到、咬住、送回」有些會合併顯示在同一格。
const phases:Record<string,number[]>={
  m1:[0,0,1,2,2], m2:[0,1,2], m3:[0,1,1,1,2], m4:[0,1,1,2],
  k1:[0,0,0,1], k2:[0,1,2], k3:[0,1,2],
  b1:[0,1,1,2], b2:[0,0,1,2], b3:[0,1], b4:[0,1,2,2], b5:[0,0,0,1,2,2],
  'day-lady':[0,1], 'day-petal':[0,1], 'day-spider':[0,1,2,2], 'day-beetle':[0,1,2,1,2]
}
// y 是圖示中心。保留步驟列 46px、間隔 12px 及圓框半徑 32px。
export class MarkerPosition {
  x=0; y=0; arrow=false
  private lift=0;private width=0;private height=0
  private key:unknown
  reset(){this.key=undefined}
  place(key:unknown,dt:number,still:boolean,x:number,base:number,limit:number,top:number,arrowY:number,edge=false){
    const same=this.key===key&&this.width===VW&&this.height===VH
    this.width=VW;this.height=VH
    const lift=Math.max(0,base-limit)
    // 只平滑避讓量，跟拍時橫座標始終跟著投影。
    const step=VH*dt/.25
    this.lift=same?Math.max(this.lift-step,Math.min(this.lift+step,lift)):lift
    const arrow=edge||Math.min(base,limit)<top+90
    let y=arrow?Math.max(top+68,arrowY):Math.max(top+90,base-this.lift)
    if(same)y=Math.max(this.y-step,Math.min(this.y+step,y))
    // 固定目標時濾掉待機鏡頭晃動，留四分之一像素的顯示取整餘裕。
    const d=Math.hypot(x-this.x,y-this.y)
    const k=same&&still?(d<.5?0:Math.min(1,1.8*dt/d)):1
    this.x+=(x-this.x)*k;this.y+=(y-this.y)*k
    this.arrow=arrow||this.y<top+90||this.y>base+8||Math.abs(this.x-x)>4
    this.key=key
  }
}

export class Hud {
  root = document.getElementById('ui')!; input: Input; b: Record<string, HTMLElement> = {}; private toastT = 0; private noteT = 0; private subT = 0; private notes: [string, string][] = []; private beatEl: HTMLElement; private comboEl: HTMLElement; private comboT = 0; private v = new THREE.Vector3(); private hintKey = ''; private loadEl: HTMLElement; private markEl: HTMLElement; private hp: SVGCircleElement; private last = ''; private value = ''; private hot = false
  constructor() {
    this.root.innerHTML = `
    <div class="stick"><i></i><b></b></div>
    <div class="hud">
      <div class="steps"></div><div class="goal"><b></b><em></em></div>
      <div class="colony"><span data-s="food">${I.food}<em>0</em></span><span data-s="worker">${I.ant}<em>0</em></span><span data-s="soldier">${I.soldier}<em>0</em></span></div>
      <button class="btn small pause" aria-label="暫停">${I.pause}</button>

      <div class="acts">
        <button class="btn bite" aria-label="咬"><i class="beat"></i><b class="combo"></b><svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><circle class="v" cx="50" cy="50" r="47" pathLength="100"/></svg>${I.jaw}</button>
        <div class="gest gr"><i class="gp"></i><div class="gh">${I.hand}</div><i class="gok">${I.ok}</i></div>
      </div>

      <div class="mark"><i></i><span></span><small></small></div>
      <div class="load"><div class="pips"></div><span></span></div>
      <div class="gest gk"><i class="gt"></i><div class="gh">${I.hand}</div><i class="gok">${I.ok}</i></div>
      <div class="gest gl"><i class="gs"><u></u></i><i class="ga"></i><div class="gh">${I.hand}</div><i class="gok">${I.ok}</i></div>
      <div class="tipc"></div>
      <div class="struggle"><i><u></u></i></div>
    </div>
    <div class="toast"><b></b><em></em></div><div class="note"><b></b><span></span></div><div class="sub"><b></b><span></span></div><div class="banner"><b></b><h2></h2></div><div class="gest uih"><i class="gp"></i><div class="gh">${I.hand}</div></div>`
    const q = (s: string) => this.root.querySelector(s) as HTMLElement
    this.input = new Input(document.body, { base: q('.stick'), knob: q('.stick i') }); this.b.bite=q('.bite'); this.input.bind(this.b.bite,'bite'); this.input.bind(q('.pause'), 'pause'); this.b.hud = q('.hud'); this.b.goal = q('.goal'); this.b.toast = q('.toast'); this.b.banner = q('.banner'); this.gl = q('.gl'); this.gr = q('.gr'); this.gk = q('.gk'); this.uih = q('.uih'); this.cardEl = q('.tipc'); this.b.struggle = q('.struggle'); this.markEl = this.b.mark = q('.mark'); this.loadEl = q('.load'); this.hp = this.root.querySelector('.ring .v')!
    this.b.steps=q('.steps');this.b.distance=q('.mark small');this.b.pause = q('.pause'); this.b.note = q('.note'); this.b.sub = q('.sub'); this.beatEl = q('.beat'); this.comboEl = q('.combo'); this.num = { food: q('[data-s=food] em'), worker: q('[data-s=worker] em'), soldier: q('[data-s=soldier] em') }; this.pull = q('.struggle u'); this.prepareIcons()
  }
  /** 換按鈕上的圖：放下、鬆口、搭橋、拔河、進巢 */
  private icons: Record<string, Record<string, HTMLElement>> = {}
  private current: Record<string, string> = {}
  private prepareIcons() {
    const m: Record<string, string> = { garden:I.garden, leaf:I.leaf, wind:I.wind, file:I.file, recall:I.recall, put: I.drop, leap: I.down, open: I.open, bridge: I.bridge, unbridge: I.bridge + I.no, jaw: I.jaw, heave: I.heave, rally: I.rally, nest: I.nest, done: I.nest + I.ok, wing: I.wing, stroke: I.stroke, dig: I.dig }
    for (const [key, names] of Object.entries({ bite: ['jaw', 'put', 'leap', 'open', 'bridge', 'heave', 'rally', 'nest', 'wing', 'stroke', 'dig', 'file', 'recall', 'garden', 'leaf', 'wind'] })) {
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
    if(k==='bite'&&old)e.animate?.([{scale:'.82'},{scale:'1.14'},{scale:'1'}],{duration:260})
    nodes[n].style.display = 'contents'; this.current[k] = n; e.dataset.i = n
    e.classList.toggle('duo', n === 'unbridge' || n === 'done')
  }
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
  beatAt(v: number) { if (this.onBeat) { const d = v > 0.68 /* 手指碰到按鈕的那一刻剛好在拍點上 */; if (d !== this.gd) { this.gd = d; this.gr.classList.toggle('dn', d) } } this.beatEl.style.transform = `scale(${(1 + .16 * (1 - v)).toFixed(3)})`; this.beatEl.style.opacity = (0.2 + 0.8 * v).toFixed(2); const h = v > 0.62; if (h !== this.bh) { this.bh = h; this.beatEl.classList.toggle('hot', h) } } private bh = false; private gd = false; private onBeat = false
  beat(n: number, ok: boolean) { const e = this.comboEl; e.textContent = ok ? `×${n}` : '×0'; e.className = 'combo'; void e.offsetWidth; e.className = 'combo on' + (ok ? '' : ' miss'); this.comboT = 0.9 }
  /** 載入時先把所有會跳出來的介面淡到看不見地畫一次。不然第一次出現的那一格，瀏覽器要停下來準備 0.1～0.5 秒 */
  warm(v: boolean) {
    if (!v) { this.root.classList.add('cold'); requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.remove('cold'))) } /* 收掉時不要滑出去給人看到 */ this.root.classList.toggle('warm', v); const p = (s: string) => `<img class="pic" src="pic/${s}.webp" alt="">`
    if (v) { this.goal(p('seed') + I.to + I.nest, '12'); this.toast(p('crumb') + '<img class="pic" style="filter:brightness(0)" src="pic/dew.webp" alt="">' + I.ant, '+2', 'good', 9); this.banner(I.star.repeat(3), '螞蟻', 9); this.b.note.querySelector('b')!.innerHTML = p('crumb'); this.b.note.querySelector('span')!.textContent = '螞蟻'; this.icon('bite', 'nest'); this.gesture('phero'); this.gk.classList.add('on'); this.markEl.querySelector('span')!.innerHTML = p('seed'); this.loadEl.querySelector('.pips')!.innerHTML = '<i class="f"></i><i></i><b>+1</b>'; this.comboEl.textContent = '×2' }
    else { this.goal('', ''); this.clearNotes(); this.bt = 0; this.b.banner.classList.remove('on'); this.icon('bite', 'jaw'); this.gesture(''); this.gk.classList.remove('on'); this.point(null); this.markI = '?'; this.put(this.markEl, '0'); this.put(this.loadEl, '0'); this.ln = -1; this.comboEl.textContent = '' }
  }
  show(v: boolean) { this.actKey=this.stepKey='';this.b.hud.classList.toggle('on', v); this.end(false); this.input.idle(v) }
  /** 過關那一刻：收起所有按鈕，只留星星 */
  end(v: boolean) { this.b.hud.classList.toggle('fin', v); if (v) this.input.idle(false); this.glow(''); this.point(null) }
  /** 左上目標：圖＋數字。圖換了才跳一下，數字換了只改數字 */
  goal(icon: string, val = '', hot = false) { const e = this.b.goal
    if (this.hot !== hot) { this.hot = hot; e.classList.toggle('hot', hot) }
    if (val !== this.value) { this.value = val; e.querySelector('em')!.innerHTML = val }
    if (icon === this.last) return
    this.last = icon; e.querySelector('b')!.innerHTML = icon; e.classList.toggle('none', !icon) }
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
  way(v: boolean, x = 0, y = 0) {
    const a = v && (x || y) ? Math.round((Math.atan2(x, -y) * 180) / Math.PI) : 999; if (a === this.wayA) return; this.wayA = a; const e = this.wayEl ??= document.querySelector<HTMLElement>('.stick b')!; e.classList.toggle('on', a !== 999); if (a !== 999) e.style.transform = `rotate(${a}deg)` } private wayA = 999; private wayEl?: HTMLElement
  /** 該按的按鈕發亮 */
  glow(k: string) { if (k === this.lit) return; this.lit = k; this.b.bite.classList.toggle('glow', k==='bite') } private lit = ''
  stars(root:HTMLElement){
    const e=el('', '✦　★　✦','em')
    root.append(e)
    e.animate?.([{opacity:0,scale:'.4'},{opacity:1,scale:'1.2',offset:.3},{opacity:0,translate:'-50% -130%'}],650)?.addEventListener('finish',()=>e.remove())
  }
  /** 自己做對了：在示範的位置打個勾 */
  praise(k: string) { const e = k === 'stick' || k === 'dodge' || !k ? this.gl : k === 'look' ? this.gk : this.gr; if (e === this.gl) { const h = this.input.thumb; e.style.transform = `translate(${h ? h.x : this.input.hx}px,${h ? h.y : this.input.hy}px)` } else if (e === this.gr) e.className = `gest gr r-${k === 'phero' || k === 'rally' || k === 'drop' ? k : 'bite'}`; for (const o of [this.gl, this.gr, this.gk]) o.classList.remove('yay', 'on'); void e.offsetWidth; e.classList.add('yay'); this.yayT = 0.85; this.hintKey = '~' }
  private yayT = 0; private gl!: HTMLElement; private gr!: HTMLElement; private gk!: HTMLElement; private uih!: HTMLElement; private cardEl!: HTMLElement; private uiKey = ''
  /** 手指指著介面上的某個東西：tap 按一下、hold 按住、swipe 往左滑 */
  point(e: Element | null, how = 'tap') {
    let k = ''; if (e) { const r = e.getBoundingClientRect(); if (r.width) k = `${Math.round(r.x + r.width / 2)},${Math.round(r.y + r.height / 2)},${how}` } if (k === this.uiKey) return; this.uiKey = k; if (!k) { this.uih.classList.remove('on'); return } const [x, y] = k.split(','); this.uih.className = `gest uih on g-${how === 'tap' ? 'bite' : how}`; this.uih.style.transform = `translate(${x}px,${y}px)` }
  /** 重看一次：把真正的搖桿和按鈕留在畫面上，一個一個示範 */
  demo(on: boolean, card = '', icon = '') { this.way(false); const H = this.b.hud; H.classList.toggle('demo', on); this.input.idle(on || H.classList.contains('on')); this.actKey='';if (on) { this.b.bite.hidden=!icon; if (icon) this.icon('bite', icon); if (this.cardEl.innerHTML !== card) this.cardEl.innerHTML = card } this.yayT = 0; this.hintKey = '~' }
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
  private seen = new WeakMap<HTMLElement, { o: string; x: number; y: number; a: number }>()
  /** 只在真的有動的時候寫：透明度、位置（四分之一像素）、轉角 */
  private put(e: HTMLElement, o: string, x = 1e9, y = 0, a = 1e9) { let s = this.seen.get(e); if (!s) this.seen.set(e, (s = { o: '', x: 1e9, y: 0, a: 1e9 })); if (s.o !== o) e.style.opacity = s.o = o; if (x < 1e9) { x = Math.round(x * 100) / 100; y = Math.round(y * 100) / 100; if (s.x !== x || s.y !== y) { s.x = x; s.y = y; e.style.transform = `translate(${x}px,${y}px)` } } if (a < 1e9 && s.a !== a) { s.a = a; (e.firstElementChild as HTMLElement).style.transform = `rotate(${a}deg)` } }
  private pos=new MarkerPosition()
  private lastHero=new THREE.Vector3()
  private elapsed=0
  private markI = '?'; private mp: THREE.Vector3 | null = null; private md = 0; private mo = false; private lp: THREE.Vector3 | null = null; private ln = -1
  /** 目標標記指著誰；位置由 track 每格跟 */
  marker(p: THREE.Vector3 | null, d = 0, icon = '') { if (p !== this.mp) this.trackT = 0; this.mp = p; if(!p)this.hideMarker(); this.md = d; if (p && icon !== this.markI) { this.markI = icon; this.markEl.querySelector('span')!.innerHTML = icon || I.mark } }
  load(p: THREE.Vector3 | null, n = 0, need = 0, icon = '') { if (p !== this.lp) this.trackT = 0; this.lp = p; if (!p) return; const k = n * 100 + need; if (k !== this.ln) { this.ln = k; let h = ''; for (let i = 0; i < need; i++) h += `<i class="${i < n ? 'f' : ''}"></i>`; this.loadEl.querySelector('.pips')!.innerHTML = h + (n > need ? `<b>+${n - need}</b>` : '') } if (this.loadI !== icon) { this.loadI = icon; this.loadEl.querySelector('span')!.innerHTML = icon } }
  private loadI = ''
  /** 搖桿該往哪一側推：目標在背後時，標記放同一側 */ side = 0
  private actKey=''
  action(icon:string,ready:boolean,pulse:boolean,auto:boolean,slow=false){
    const k=icon+ready+pulse+auto+slow
    if(this.actKey===k)return
    this.actKey=k
    if(icon)this.icon('bite',icon)
    const e=this.b.bite
    e.hidden=!ready
    e.setAttribute('aria-label',({garden:'鋪菌圃',leaf:'扛葉',wind:'借風',file:'排成單列',recall:'召回隊尾',jaw:'咬',rally:'召集',stroke:'採蜜',dig:'挖土',wing:'振翅',heave:'一起用力',bridge:'搭橋',put:'放下',nest:'進巢'} as Record<string,string>)[icon]??'動作')
    this.glow(ready?'bite':'')
    this.markEl.classList.toggle('pulse',pulse)
    this.b.hud.classList.toggle('helping',auto)
    this.b.hud.classList.toggle('slow',slow)
  }
  private stepKey=''
  steps(g:Game){
    const m=g.mission,id=m?.id??'',i=g.step
    const haul=!!(g.player.carry||g.player.grip)
    const phase=g.encore>=0?(haul?2:g.coach.ready?1:0)
      :id==='b6'?(i<3?0:i<8?1:2)
      :(id==='b3'||id==='day-lady')&&g.pot.wave>0?2
      :(id==='k1'||id==='day-petal')&&haul?2
      :id==='day-defend'?Math.min(2,Math.floor(g.wave/2))
      :id==='day-honey'?(g.herd.carrying?1:g.herd.honey?2:0)
      :phases[id]?.[i]??(haul?2:g.coach.ready?1:0)
    const k=(g.encore>=0?'free':id)+phase+this.markI
    if(k===this.stepKey)return
    this.stepKey=k
    const food=pic(m?.pic??'seed')
    const steps:Record<string,string[]>={
      m1:[pic('seed'),I.nest,pic('dew')],m2:[food,I.rally,I.nest],m3:[I.rally,pic('rival'),pic('cookie')],
      m4:[I.rally,food,pic('berry')],k1:[pic('bridge'),food,I.nest],k2:[pic('cheese'),food,I.nest],k3:[I.rally,food,I.nest],
      b1:[pic('petal'),pic('dew'),I.nest],b2:[pic('aphid'),I.leaf,pic('dew')],b3:[I.rally,food,I.heave],
      b4:[pic('princess'),I.mote,I.nest],b5:[pic('aphid'),I.leaf,food],b6:[pic('petal'),I.rally,pic('raft')]
    }
    steps['day-lady']=steps.b3
    steps['day-honey']=steps.b2
    steps['day-petal']=steps.b1
    steps['day-defend']=[pic('rival'),I.jaw,I.nest]
    steps['day-spider']=steps['day-beetle']=[I.rally,food,I.nest]
    const row=g.encore>=0?[I.food,I.jaw,I.nest]:steps[id]??[food,I.jaw,I.nest]
    // 路標只更新亮格，不交換已完成的圖示。
    const other=row.indexOf(this.markI)
    if(other>phase)row[other]=row[phase]
    row[phase]=this.markI
    this.b.steps.innerHTML=stepIcons(row,phase)
  }
  x=0;y=0;off=false
  hit(x:number,y:number){return !!this.mp&&this.markEl.style.opacity!=='0'&&Math.hypot(x-this.x,y-this.y)<46}
  private trackT=0
  private meters=-1
  hideMarker(){
    this.pos.reset();this.trackT=this.elapsed=0
    this.put(this.markEl,'0')
  }
  track(cam:THREE.Camera,dt:number,hero:THREE.Vector3,height=2){
    this.elapsed+=dt
    const still=this.lastHero.distanceToSquared(hero)<.0001
    this.lastHero.copy(hero)
    if((this.trackT-=dt)>.0001&&still)return
    this.trackT=1/30
    if(!this.mp){this.hideMarker();return}
    const i=this.input,w=VW,h=VH,edge=w-i.right,base=h-i.bottom
    const {x:tx,y:ty,back}=this.project(this.mp,0,cam)
    const off=back||tx<0||tx>w||ty<0||ty>h
    const top=off?ty:Math.max(ty-55,Math.min(ty-20,this.project(this.mp,height,cam).y-6))
    const p=this.project(hero,0,cam)
    const near=!off&&!p.back&&Math.hypot(p.x-tx,p.y-ty)<80
    const dx=tx-w/2,dy=back?h/2:ty-h/2
    const k=Math.min((w/2-62)/Math.max(.001,Math.abs(dx)),(h/2-68)/Math.max(.001,Math.abs(dy)))
    const x=off?w/2+dx*k:tx
    const y=off?h/2+dy*k:top-70
    let ceiling=y
    if(!p.back&&Math.abs(x-p.x)<80&&y<p.y+75)ceiling=Math.min(ceiling,p.y-108)
    const t=i.thumb,sx=t?i.stickX(t.x):i.hx,sy=t?i.stickY(t.y):i.hy
    if(Math.abs(x-sx)<110)ceiling=Math.min(ceiling,sy-140)
    if(Math.abs(x-(i.swap?i.left+52:edge-52))<94)ceiling=Math.min(ceiling,base-173)
    const margin=x>edge-96?i.top+12:i.top
    const pos=this.pos
    const outside=off||x<i.left+38||x>edge-38
    pos.place(this.mp,this.elapsed,still,Math.max(i.left,Math.min(edge,x)),y,ceiling,margin,
      Math.min(off?y:top-14,ceiling+54,base-14),outside)
    this.elapsed=0
    if(Math.hypot(pos.x-sx,pos.y-sy)<103){
      pos.arrow=true
      if(Math.hypot(pos.x-sx,pos.y-sy)<74)pos.y=sy-76
    }
    // 預留動作鈕的位置，靠近時才亮起也不會把靜止中的圖釘突然推開。
    {
      const bx=i.swap?i.left+52:edge-52,by=base-52
      const d=Math.hypot(pos.x-bx,pos.y-by)
      if(d<98)pos.arrow=true
      if(d<68)pos.y=by-70
    }
    // 快速移動的目標偏離固定圖釘時，用箭頭指向即時投影。
    const aim=off||Math.abs(pos.x-tx)>10||pos.y>ty-69
    if(aim||!p.back&&Math.abs(pos.x-p.x)<80&&Math.abs(pos.y-p.y)<100)pos.arrow=true
    this.x=pos.x;this.y=pos.y
    this.put(this.markEl,near?'.76':'1',pos.x,pos.y,aim?Math.round(Math.atan2(off?dy:ty-pos.y,off?dx:tx-pos.x)*180/Math.PI):90)
    this.markEl.classList.toggle('arrow',pos.arrow)
    this.markEl.classList.toggle('near',near)
    if(aim!==this.off){this.off=aim;this.markEl.classList.toggle('off',aim)}
    const n=Math.ceil(this.md)
    if(n!==this.meters){
      this.meters=n;this.b.distance.textContent=n+' mm'
    }
  }
}
export const stepIcons=(icons:string[],phase:number)=>icons.map((v,j)=>'<b class="'+(j===phase?'current':j<phase?'passed':'')+'">'+v+(j<phase?'<i>✓</i>':'')+'</b>').join('')
export { el }
