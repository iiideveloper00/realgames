// 介面：HUD、觸控輸入、教學手勢、面板。只負責顯示與回傳操作，不含遊戲規則。
import './style.css'
import { icon } from './icons'
import { VP, at, cls, sty, txt } from './view'
/** 圖示加短數字，用在目標、儀表和提示裡 */
export const ic = (n: string, t: string | number = '', c = '') => `<u class="ic ${c}">${icon(n, 17)}${t}</u>`
export const $ = (s: string, r: ParentNode = document) => r.querySelector(s) as HTMLElement
const pct = (x: number) => Math.round(Math.max(0, Math.min(1, x)) * 100)
/** 每顆鈕只接受最先按下的手指。正常放手後的 lostpointercapture 不重複觸發。 */
export function bindHold(b: HTMLElement, dn: () => void, up: (cancel: boolean) => void) {
  let owner: number | null = null
  b.addEventListener('pointerdown', e => {
    e.preventDefault()
    if (owner !== null) return
    b.setPointerCapture(e.pointerId); owner = e.pointerId; b.classList.add('dn'); dn()
  })
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(k, e => {
    if (owner !== e.pointerId) return
    owner = null; b.classList.remove('dn'); up(k !== 'pointerup')
  })
  return () => { owner = null; b.classList.remove('dn') }
}
const narrow = () => VP.w - VP.l - VP.r < (VP.h - VP.t - VP.b < 290 ? 600 : 520)
export function bindAction(b: HTMLElement, input: Input) {
  return bindHold(b, () => { input.act = input.actHeld = true }, cancel => {
    input.actHeld = false; input.releases++
    if (cancel) { input.act = false; input.onActCancel() } else if (!input.keyAct) input.validReleases++
  })
}
export class Input {
  swapped=false
  touches=0
  rescued=false
  private pointers=new Set<number>()
  get touching(){return this.pointers.size>0 || this.keys.size>0}
  private taps=new Map<number,[number,number]>()
  onTap=(x:number,y:number)=>{}
  swap(on:boolean){this.swapped=on;this.home()}
  releases = 0; validReleases = 0
  onCanvasCancel = () => {}
  onActCancel = () => {}
  releaseButtons = () => {}
  mx = 0; my = 0; lx = 0; ly = 0; jump = false; jumpHeld = false; act = false; actHeld = false; brake = false; jet = false; run = false; touch = matchMedia('(pointer:coarse)').matches; moved = 0; looked = 0; zoom = 0; dragX = 0; dragY = 0; px = 0; py = 0; pdown = false
  private keys = new Set<string>(); private joy: number | null = null; private look = new Map<number, [number, number]>(); private ox = 0; private oy = 0; jx = 0; jy = 0; onKey: (k: string) => void = () => {}; enabled = true
  constructor(private c: HTMLCanvasElement, private el: HTMLElement) {
    c.addEventListener('pointerdown', e => {
      if (!this.enabled) return; this.taps.set(e.pointerId,[e.clientX,e.clientY]); c.setPointerCapture(e.pointerId); this.px = e.clientX; this.py = e.clientY; this.pdown = true
      if (e.pointerType !== 'mouse') this.touch = true
      if (e.pointerType !== 'mouse' && (e.clientX < VP.w / 2) !== this.swapped && this.joy === null) { this.grab(e.pointerId, e.clientX, e.clientY) } else this.look.set(e.pointerId, [e.clientX, e.clientY])
    })
    c.addEventListener('pointermove', e => {
      // 開面板時手指沒離開搖桿：關掉後不必重按，接著推就會動
      if (this.enabled && this.downs.has(e.pointerId) && e.buttons && e.pointerType !== 'mouse' && e.pointerId !== this.joy && !this.look.has(e.pointerId)) { if (this.joy === null && (e.clientX < VP.w / 2) !== this.swapped) { this.grab(e.pointerId, e.clientX, e.clientY) } else this.look.set(e.pointerId, [e.clientX, e.clientY]) }
      const start=this.taps.get(e.pointerId)
      if(start && Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>10)this.taps.delete(e.pointerId)
      if (e.pointerId === this.joy) this.stick(e.clientX, e.clientY)
      const p = this.look.get(e.pointerId); if (p) { const dx = e.clientX - p[0], dy = e.clientY - p[1]; this.lx += dx; this.ly += dy; this.dragX += dx; this.dragY += dy; this.looked += Math.abs(dx) + Math.abs(dy); p[0] = e.clientX; p[1] = e.clientY; this.px = e.clientX; this.py = e.clientY }
    })
    const up = (e: PointerEvent) => {
      if(this.enabled && e.type==='pointerup' && this.taps.has(e.pointerId))this.onTap(e.clientX,e.clientY)
      this.taps.delete(e.pointerId)
      if (e.pointerId === this.origin) this.origin = null
      if (e.pointerId !== this.joy && !this.look.has(e.pointerId)) return
      if (e.pointerId === this.joy) { this.joy = null; this.jx = this.jy = 0; this.run = false; this.home() } this.look.delete(e.pointerId); if (this.joy === null && !this.look.size) {
        this.pdown = false
        if (e.type !== 'pointerup' && !this.actHeld && !this.keyAct) this.onCanvasCancel()
      }
    }
    c.addEventListener('lostpointercapture', up)
    addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true) /* 掛在視窗上：手指從地圖或面板上放開也要收到，搖桿才不會卡住 */; c.addEventListener('contextmenu', e => e.preventDefault()); c.addEventListener('wheel', e => { this.zoom += Math.sign(e.deltaY) }, { passive: true })
    addEventListener('keydown', e => { if (e.repeat) return; this.rescued=false; this.touches++; this.keys.add(e.code); this.onKey(e.code); if (e.code === 'Space') { e.preventDefault(); this.jump = true } if (e.code === 'KeyE') this.act = true }); addEventListener('keyup', e => { if (this.keys.delete(e.code) && e.code === 'KeyE') { this.releases++; if (!this.actHeld) this.validReleases++ } }); addEventListener('blur', () => this.keys.clear())
    this.home(); this.watch(); addEventListener('resize', () => this.home())
  }
  private hx = 112; private hy = 0
  /** 現在壓在螢幕上的手指（按鈕和滑桿上的不算）；面板一關，左手那根馬上接回搖桿，不用放開重按 */
  private downs = new Map<number, [number, number]>()
  private watch() {
    addEventListener('blur',()=>this.cancel())
    addEventListener('pointerdown', e => {
      if (this.pointers.size >= 2 && !this.pointers.has(e.pointerId)) {
        e.preventDefault(); e.stopImmediatePropagation(); return
      }
      this.pointers.add(e.pointerId); this.touches++; this.rescued=false; if (e.pointerType !== 'mouse' && !(e.target as HTMLElement).closest?.('button,input')) this.downs.set(e.pointerId, [e.clientX, e.clientY]) }, true)
    addEventListener('pointermove', e => { const d = this.downs.get(e.pointerId); if (d) { d[0] = e.clientX; d[1] = e.clientY } }, true); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) addEventListener(k, e => { this.pointers.delete(e.pointerId); this.downs.delete(e.pointerId) }, true)
  }
  /** 整顆搖桿都要在安全範圍裡 */
  private origin: number | null = null
  private grab(id: number, x: number, y: number) {
    if (this.origin !== id) { this.origin = id; this.ox = x; this.oy = y }
    this.joy = id
    this.place(this.fitX(this.ox), this.fitY(this.oy), true)
  }
  private fitX(x: number) {
    return Math.max(VP.l+92,Math.min(VP.w-VP.r-82,x))
  }
  private fitY(y:number){return Math.min(VP.h-VP.b-82,Math.max(VP.t+82,y))}
  regrab() {
    if (this.joy !== null) return
    const old = this.origin
    this.origin = null // 面板內滑過的距離不能算作推桿
    for (const [id, [x, y]] of this.downs) if ((id === old || old === null) && (x < VP.w / 2) !== this.swapped) {
      this.grab(id, x, y); this.stick(x, y); return
    }
  }
  private stick(X: number, Y: number) { let x = (X - this.ox) / 52, y = (Y - this.oy) / 52; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l } this.jx = l<.055?0:x; this.jy = l<.055?0:-y; this.run = l > .6; sty(this.el.firstElementChild as HTMLElement, 'transform', `translate(${Math.round(x * 40)}px,${Math.round(y * 40)}px)`) }
  get centerX() { return this.hx }
  get centerY() { return this.hy }
  private place(x: number, y: number, on: boolean) {
    this.hx = x; this.hy = y
    const reach = Math.max(0, Math.min(92, x-VP.l, VP.w-VP.r-x, y-VP.t, VP.h-VP.b-y) - 16)
    sty(this.el, '--reach', reach + 'px')
    sty(this.el, 'transform', `translate(${x}px,${y}px)`); cls(this.el, 'on', on)
  }
  private home() { if (this.joy !== null) return; this.place(this.fitX(this.swapped?VP.w-VP.r-112:112+VP.l), this.fitY(VP.h - VP.b - (VP.h<350 ? 84 : 104)), false); sty(this.el.firstElementChild as HTMLElement, 'transform', ''); this.el.classList.toggle('hide', !this.touch) }
  private sample = { run: false, jumpHeld: false, actHeld: false, brake: false, jet: false }
  read() {
    const k = this.keys, kx = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0), ky = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0)
    if (kx || ky) { const l = Math.hypot(kx, ky); this.mx = kx / l; this.my = ky / l } else { this.mx = this.jx; this.my = this.jy }
    if (!this.enabled) this.mx = this.my = 0; const r = this.run || k.has('ShiftLeft') || k.has('ShiftRight'); this.moved += Math.hypot(this.mx, this.my); const o = this.sample; o.run = r; o.jumpHeld = this.jumpHeld || k.has('Space'); o.actHeld = this.actHeld || k.has('KeyE'); o.brake = this.brake || k.has('Space'); o.jet = this.jet || k.has('ShiftLeft') || k.has('ShiftRight'); return o
  }
  /** 手指正按著搖桿 */
  get steer() { return this.joy !== null || this.mx !== 0 || this.my !== 0 }
  /** 玩家的手有沒有在動任何東西 */
  get busy() { return this.pdown || this.joy !== null || !!this.jx || !!this.jy || this.actHeld || this.jumpHeld || this.keys.size > 0 }
  get keyAct() { return this.keys.has('KeyE') }
  get keyJump() { return this.keys.has('Space') }
  flush() { this.lx = this.ly = this.dragX = this.dragY = 0; this.jump = this.act = false; this.zoom = 0 }
  clearSecondary = () => {}
  cancel() {
    this.downs.clear(); this.pointers.clear(); this.origin = null
    this.mx = this.my = 0; this.clearSecondary(); this.drop()
  }
  drop() { this.releaseButtons(); this.releases++; this.flush(); this.run = false; this.keys.clear(); this.taps.clear(); this.look.clear(); this.joy = null; this.jx = this.jy = 0; this.actHeld = this.jumpHeld = this.brake = this.jet = this.pdown = false; this.home() }
}
/** 面罩上的太陽反光：[沿著太陽到中心那條線的位置, 半徑（畫面寬的倍數）, 濃度] */
const FLARE = [[1, .5, 1], [-.5, .05, .8], [-.9, .1, .5], [.4, .03, .9], [-1.35, .16, .4]]
const FACE: Record<string, string> = { 阿塔: 'home', 地球: 'dish', 若海: 'eye' }, CLS: Record<string, string> = { move: 'mv', look: 'lk', jump: 'jp', turn: 'tn', hold: 'hd', jet: 'jt', pwr: 'pw' }
/** 手勢：按哪裡、怎麼按（點一下／按住／放開／往哪拖；down、up 是跟著示範同步的按下與抬起） */
export type Pose = 'tap' | 'press' | 'release' | 'drag' | 'down' | 'up'
export type Tip = ['' | 'move' | 'look' | 'jump' | 'turn' | 'hold' | 'jet' | 'pwr', Pose, number, number]
/** 念的是整句，畫面上只留重點 */
export const BRIEF: Record<string, string> = { '拖車改好了！我們要出遠門囉！': '出發囉！', '岩壁一層一層的，好像蛋糕。': '好像蛋糕。', '火星上指南針沒用，看星星吧。': '看星星吧。', '風沙來了！只看得到幾顆星星。': '起風了！', '新鄰居快到了，幫他們降落！': '新鄰居來了！',
  '天亮了。我們回家！': '天亮了，回家！',
  '天黑了，找地方過夜吧。': '天黑了，紮營吧',
  '它睡了二十年，醒了！': '睡了廿年，醒了',
  '沙子裡……有眼睛！': '沙裡有眼睛！',
  '火箭加滿水，就能飛回來。': '加滿水再起飛',
  '第二批居民，平安降落！': '第二批平安降落',
  '老探測器在正北邊。': '往北找探測器',
  '謝謝你們，火星小鎮！': '謝謝，火星小鎮',
  '你回來了！番茄熟了！': '番茄熟了！',
  '番茄紅了要叫我喔。': '番茄紅了叫我',
  '那顆亮星，是地球。': '那顆是地球',
  '「你不是一個人。」': '你不是一個人',
  '天快黑了，回家吧。': '天黑前回家',
  '我是若海。看到你的燈了！': '我看見你的燈了',
  '收到了！你種活了植物！': '發芽了！',
  '有人要下去陪你了。': '有人來陪你了',
  '沙塵暴往你那裡去了！': '沙塵暴來了！',
  '西邊有個好深的洞。': '西邊有深洞',
  '通訊斷了！跟著電線走。': '斷訊！跟著電線',
  '電不夠了，你決定。': '電不夠，關哪間',
  '從沒照過太陽的冰。': '不見天日的冰',
  '還沒滴下就凝固了。': '還沒滴就凍住了',
  '地下水養大的鐵珠。': '地下水養的鐵珠',
  '水走了，石膏留下。': '水退，石膏留下',
  '湖底一層層沉下來的。': '湖底的沉積物',
}
const NONE: Tip = ['', 'tap', 0, 0]
export interface Act { icon: string; label: string; hold?: number }
export const brief = (t: string) => BRIEF[t] ?? t
export class Hud {
  background = false
  root = $('#ui'); input: Input; private act: string | null = null; private actText = ''; private layout = 0; private sayT = 0; private queue: [string, string, number][] = []; veil: HTMLElement | null = null; onPause: () => void = () => {}; onMap: () => void = () => {}; onLamp: () => void = () => {}; onEye: () => void = () => {}; click: () => void = () => {}
  baseRect?: DOMRect
  buttonRects: DOMRect[] = []
  constructor(canvas: HTMLCanvasElement) {
    this.root.innerHTML = `<div id="helm"><canvas></canvas>${FLARE.map(([, r], i) => `<i class="fl${i ? 1 : 0}" style="width:${r * 200}vw;height:${r * 200}vw;margin:${-r * 100}vw"></i>`).join('')}<i class="fg"></i></div><div id="warn"></div><div id="bars"></div><div id="cap"></div><button id="skip" aria-label="略過">${icon('skip', 28)}</button>
<div id="hud" class="hud off"><div id="vit"><div class="v" id="vo">${icon('o2')}<i><u></u></i><em></em></div><div class="v s" id="vp">${icon('bolt')}<i><u></u></i><em></em></div><div class="v s" id="vt">${icon('temp')}<i><u></u></i><em></em></div></div>
<div id="base" class="hide"><span id="b1">${icon('bolt', 24)}<em></em></span><span id="b2">${icon('o2', 24)}<em></em></span><span id="b3">${icon('drop', 24)}<em></em></span><span id="b4">${icon('home', 24)}<em></em></span></div>
<div id="aid" hidden>${icon('hand',22)}</div><div id="stages" class="stages"></div><div id="obj"><button aria-label="目標"></button><b></b><span></span></div><div id="mk" class="hide"><i></i><span></span></div>
<div id="rad" class="hide"><canvas width="352" height="140"></canvas><i><u></u></i></div><div id="spd" class="hide"></div>
<div id="joy"><i></i><s></s></div><div id="btns"><button class="b" id="bj" hidden aria-label="跳">${icon('jump', 34)}</button><button class="b hide" id="ba"><svg class="rg" viewBox="0 0 96 96"><circle cx="48" cy="48" r="45"/><circle class="z" cx="48" cy="48" r="45"/></svg><i></i><span></span></button></div></div>
<div id="tr" class="hud off"><button class="ib" id="bp" aria-label="暫停">${icon('pause')}</button></div>
<div id="say" role="status" aria-live="polite"></div><div id="gest"></div><div id="toast" role="status"></div><div id="gauge" class="hide"></div><div id="over"></div><div id="flash"></div><div id="rot" aria-label="請把手機轉成橫向"><div>${icon('phone', 84)}</div></div>`
    const base = $('#base'), buttons = [$('#bj'), $('#ba'), $('#gauge'), $('#spd')]
    const measureBase = () => {
      this.root.classList.toggle('narrow', narrow())
      this.root.classList.toggle('short', VP.h - VP.t - VP.b < 290)
      this.baseRect = base.getBoundingClientRect()
      this.buttonRects = buttons.map(b => b.getBoundingClientRect())
    }
    const observer = new ResizeObserver(measureBase)
    for (const b of [base, ...buttons]) observer.observe(b)
    addEventListener('resize', measureBase)
    this.input = new Input(canvas, $('#joy')); this.second(); $('#btns').addEventListener('transitionend', () => { this.handT = 0 }); addEventListener('resize', () => { this.handT = 0 })
    const I = this.input, release = [
      bindHold($('#bj'), () => { I.jump = I.jumpHeld = I.brake = true }, cancel => { I.jumpHeld = I.brake = false; if (cancel) I.jump = false }),
      bindAction($('#ba'), I),
    ]
    for(const button of ['#bj','#ba']) $(button).addEventListener('pointerdown',()=>{this.click();navigator.vibrate?.(16)})
    I.releaseButtons = () => { for (const reset of release) reset() }
    $('#obj button').onclick = () => this.recall()
    $('#bp').onclick = () => { this.click(); this.onPause() }
  }
  /** 一隻手指按著搖桿時，瀏覽器不會替第二根手指產生 click，滑桿也拖不動；這裡自己補上 */
  private second() {
    const dn = new Map<number, HTMLElement>(); let last: HTMLElement | null = null, at = 0
    this.input.clearSecondary = () => dn.clear()
    const slide = (e: PointerEvent, b: HTMLInputElement) => { const r = b.getBoundingClientRect(), lo = Number(b.min), hi = Number(b.max), v = String(Math.round(lo + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (hi - lo))); if (v !== b.value) { b.value = v; b.dispatchEvent(new Event('input')) } }
    addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.isPrimary) return; const b = (e.target as HTMLElement).closest?.<HTMLElement>('button,input,#base'); if (!b) return; dn.set(e.pointerId, b); if (b instanceof HTMLInputElement) slide(e, b) }, true)
    addEventListener('pointermove', e => { const b = dn.get(e.pointerId); if (b instanceof HTMLInputElement) slide(e, b) }, true)
    addEventListener('pointercancel', e => dn.delete(e.pointerId), true)
    addEventListener('pointerup', e => { const b = dn.get(e.pointerId); dn.delete(e.pointerId); if (!b) return; if (b instanceof HTMLInputElement) { b.dispatchEvent(new Event('change')); return } if (document.elementFromPoint(e.clientX, e.clientY)?.closest('button,#base') !== b) return; last = b; at = performance.now(); b.click() }, true)
    addEventListener('click', e => { if (e.isTrusted && last && performance.now() - at < 500 && last.contains(e.target as Node)) { e.stopImmediatePropagation(); e.preventDefault() } }, true)   // 有些瀏覽器還是會送 click，不要算兩次
  }
  show(v: boolean) { for (const s of ['#hud', '#tr']) { $(s).classList.toggle('off', !v); $(s).style.pointerEvents = v ? '' : 'none'; $(s).style.visibility = v ? '' : 'hidden' } }
  private bar(id: string, k: number, t: string, bad: boolean, calm: boolean) { const e = at(id); cls(e, 'calm', calm); cls(e, 'bad', bad); if (calm) return; sty(at(id + ' u'), 'transform', `scaleX(${pct(k) / 100})`); txt(at(id + ' em'), t) }
  vitals(o2: number, max: number, p: number, temp: number, mins: string) { this.bar('#vo', o2 / max, mins, o2 < .18, o2 >= .18); this.bar('#vp', p, pct(p) + '%', p < .15, p >= .15); this.bar('#vt', (temp - 30) / 8, temp.toFixed(1) + '°', temp < 34.5, temp > 35.8) }
  /** 平常只看得到最缺的那一樣，字大一點；點下去才看全部 */
  private low = 0
  base(on: boolean, bat = 0, cap = 1, net = 0, o2 = 0, w = 0, t = 0, power = false) {
    const e = at('#base'), bad = [net < 0 && bat < cap * .25, o2 < .3, w < 3, t < 5]; cls(e, 'hide', !on); if (!on) return; const K = [bat / cap / .5, o2 / 1.5, w / 12, (t + 2) / 14]; let b = 0; for (let i = 1; i < 4; i++) if (K[i] < K[b]) b = i; if (K[b] > 1) b = 0; if (b !== this.low && (K[b] < K[this.low] - .1 || K[this.low] > 1.1)) this.low = b; if (power) this.low = 0
    const T = [`${pct(bat / cap)}%`, o2.toFixed(1), String(Math.round(w)), Math.round(t) + '°']
    for (let i = 0; i < 4; i++) { const x = at('#b' + (i + 1)), c = i !== this.low ? 'hide' : bad[i] ? 'dn' : !i && net >= 0 ? 'up' : ''; if (x.className !== c) x.className = c; if (i === this.low) txt(at('#b' + (i + 1) + ' em'), T[i]) }
  }
  /** 保留任務的無障礙名稱及量測入口。 */
  private objK = ''; private objS = ''; private objT = 0
  objective(i: string, t: string, sub: string) { const o = at('#obj'), k = i + t; if (k !== this.objK) { this.objK = k; $('button', o).innerHTML = t ? icon(i, 28) : ''; $('button', o).setAttribute('aria-label', '目標：' + t); $('b', o).textContent = t; o.classList.remove('new'); this.pulse() } if (sub !== this.objS) { this.objS = sub; $('span', o).innerHTML = sub } }
  /** 換目標、太久沒進展：圖示跳一下就好，不寫字；想看名稱自己點 */
  pulse() { const o = $('#obj'); o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop') }
  recall() { $('#obj').classList.add('new'); this.objT = 5 }
  private mkI = ''
  marker(x: number, y: number, on: boolean, t = '', i = 'flag', hot = false, size=1) { const m = at('#mk'); cls(m, 'hot', hot); if (i !== this.mkI) { this.mkI = i; at('#mk i').innerHTML = icon(i, 32) } cls(m, 'hide', !on); if (on) { sty(m, 'transform', `translate(${Math.round(x)}px,${Math.round(y)}px) scale(${size})`); txt(at('#mk span'), t) } }
  /** 只畫圖示，不寫字（×5 這種數量除外）。zone：放手就能提早完成的甜蜜點（0–1）；big：1 換到大拇指的位置、跳縮到旁邊，2 手上拿著東西，跳先收起來 */
  private progress = -1; private zone: number[] | null = null
  action(a: Act | null, prog = 0, zone: number[] | null = null, big = 0) {
    const layout = a ? big : 0
    if (layout !== this.layout && !this.input.actHeld && !this.input.jumpHeld) {
      this.layout = layout; this.handT = 0
      const B = at('#btns'); cls(B, 'big', layout > 0); cls(B, 'carry', layout > 1)
    }   // 手指還壓著時不換位置
    const key = a?.icon ?? null, label = a?.label ?? ''
    if (key !== this.act || label !== this.actText) { const b = at('#ba'); this.handT = 0; this.act = key; this.actText = label; b.classList.toggle('hide', !a); if (!a) { b.classList.remove('dn'); this.input.actHeld = false } if (a) { $('i', b).innerHTML = icon(a.icon, 36); $('span', b).textContent = /[\u4e00-\u9fff]/.test(a.label) ? '' : a.label; b.setAttribute('aria-label', a.label || a.icon); b.dataset.icon=a.icon; b.animate?.([{scale:'.82'},{scale:'1.12'},{scale:'1'}],230); b.classList.add('new') } }
    if (a && (this.progress !== prog || this.zone !== zone)) { this.progress = prog; this.zone = zone; sty(at('#ba circle'), 'strokeDasharray', `${(prog * 283).toFixed(0)} 300`); const z = at('#ba .z'); sty(z, 'strokeDasharray', zone ? `0 ${(zone[0] * 283).toFixed(0)} ${((zone[1] - zone[0]) * 283).toFixed(0)} 300` : '0 300'); cls(z, 'in', !!zone && prog >= zone[0] && prog <= zone[1]) }
  }
  say(who: string, t: string, dur = 0) { this.queue.push([who, t, dur || 2.6 + t.length * .11]) }
  /** 換步驟時丟掉還沒說的話，正在說的那句很快收掉 */
  trimSay() { this.queue = []; this.sayT = Math.min(this.sayT, 1.1) }
  clearSay() { this.queue = []; this.sayT = 0; $('#say').classList.remove('on') }
  private fading: { el: HTMLElement; left: number }[] = []
  private frozenAnimations = new Set<Animation>()
  freezeFeedback(on: boolean) {
    this.root.classList.toggle('feedbackPaused', on)
    // CSS transition 和地圖手勢不受 animation-play-state 控制。
    if (on) {
      for (const a of this.root.getAnimations?.({ subtree: true }) ?? []) {
        if (a.playState !== 'running' || (typeof CSSAnimation !== 'undefined' && a instanceof CSSAnimation)) continue
        a.pause(); this.frozenAnimations.add(a)
      }
    } else {
      for (const a of this.frozenAnimations) if (a.playState === 'paused') a.play()
      this.frozenAnimations.clear()
    }
  }
  tick(dt: number) {
    if (this.background || this.shell) return
    if (this.objT > 0 && (this.objT -= dt) <= 0) $('#obj').classList.remove('new')
    if(this.aidTime>0 && (this.aidTime-=dt)<=0)at('#aid').hidden=true
    if (this.toT > 0 && (this.toT -= dt) <= 0) $('#toast').classList.remove('on')
    for (let i = this.fading.length - 1; i >= 0; i--) {
      const f = this.fading[i]
      if ((f.left -= dt) <= 0) { f.el.remove(); this.fading.splice(i, 1) }
    }
    if (this.banT > 0) { this.banT -= dt; if (this.banT <= 0) this.root.classList.remove('ban', 'bn'); return } if (this.pops.length) { this.pop(); return } if (this.sayT > 0) { this.sayT -= dt * (this.queue.length > 1 ? 1.5 : 1); if (this.sayT <= 0) $('#say').classList.remove('on') } else if (this.queue.length && (this.sayT -= dt) < -.35) { const [w, t, d] = this.queue.shift()!; const e = $('#say'); e.innerHTML = ''; const s = document.createElement('small'); s.innerHTML = icon(FACE[w] ?? 'talk', 20); s.setAttribute('aria-label', w); e.append(s, brief(t)); e.classList.add('on'); this.sayT = d; this.onSay(w, t) } }
  /** 短短一閃的成績：連跳、過門、星星 */
  private toT = 0
  private aidTime=0
  assisting() { at('#aid').hidden=false; this.aidTime=2 }
  toast(html: string) { const e = $('#toast'); e.innerHTML = html; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); this.toT = 1.5 }
  onSay: (who: string, t: string) => void = () => {}
  /** 大標題和成果一個接一個出現，不會疊在一起，也不用按任何鍵 */
  banT = 0; private pops: [string, string, number][] = []
  private pop() { const [c, h, d] = this.pops.shift()!; this.banT = d; this.root.classList.toggle('ban', c === 'award'); this.root.classList.toggle('bn', c === 'banner'); const e = document.createElement('div'); e.className = c; e.innerHTML = h; e.style.setProperty('--d', d + .4 + 's'); this.root.append(e); this.fading.push({ el: e, left: d + .4 }) }
  banner(_a:string,_b:string) { this.pops.push(['banner','',.15]) }
  /** 只顯示實際獎勵，步驟圖留在頂端。 */
  award(list: (string | [string, string])[], _join = 'next') {
    const rewards=list.flatMap(x=>typeof x==='string'?[]:[icon(x[0],24)+'<b>'+x[1]+'</b>'])
    if(rewards.length)this.pops.push(['award',rewards.join(''),1.2])
  }
  get popping() { return this.pops.length > 0 || this.banT > 0 }
  clearPops() { this.pops = []; this.banT = 0; this.root.classList.remove('ban', 'bn'); this.root.querySelectorAll('.banner,.award').forEach(e => e.remove()) }
  /** 使用上次量好的控制區，只有碰到才搜尋旁邊的空位，不在每格讀 DOM。 */
  placeMarker(p: { x: number; y: number; size?: number }, x: number, y: number) {
    const tiny = narrow() || VP.h - VP.t - VP.b < 290
    let r = tiny ? 38 : 60
    let l = VP.l + r, right = VP.w - VP.r - r, top = VP.t + (tiny ? 102 : 90), bottom = VP.h - VP.b - r - 6
    const free = (u: number, v: number) => {
      if (u < l || u > right || v < top || v > bottom) return false
      if (this.input.touch && (u-this.input.centerX)**2 + (v-this.input.centerY)**2 < (62+r)**2) return false
      const b = this.baseRect
      if (b?.width && u > b.left-r && u < b.right+r && v > b.top-r && v < b.bottom+r) return false
      for (const a of this.buttonRects) if (a.width && u > a.left-r && u < a.right+r && v > a.top-r-4 && v < a.bottom+r) return false
      return true
    }
    x = Math.min(right, Math.max(l,x)); y = Math.min(bottom, Math.max(top,y))
    p.x = x; p.y = y
    if (free(x,y)) return
    let best = Infinity
    // 先測障礙物邊緣。取得候選後只查更近的區域，避免逐格掃過整張畫面。
    const test = (u: number, v: number) => {
      const d = (x-u)**2 + (y-v)**2
      if (d < best && free(u,v)) { best = d; p.x = u; p.y = v }
    }
    for (const a of this.buttonRects) if (a.width) {
      test(a.left-r, y); test(a.right+r, y); test(x, a.top-r-4); test(x, a.bottom+r)
    }
    if (this.input.touch) {
      const jx = this.input.centerX, jy = this.input.centerY
      test(jx + 62+r, y); test(x, jy - 62-r)
    }
    if (best < Infinity) return
    for (let v = top; v <= bottom; v += 12) {
      if ((v-y)**2 >= best) continue
      const dx = Math.sqrt(best - (v-y)**2)
      for (let u = Math.max(l, x-dx); u <= Math.min(right, x+dx); u += 12) test(u,v)
    }
    if (best === Infinity) {
      // 高度不足時縮小圖釘，在控制區之間再找一次。
      r = 27; p.size=Math.min(.68,p.size??1)
      l = VP.l + r; right = VP.w - VP.r - r; top = VP.t + 94; bottom = VP.h - VP.b - 34
      for (let v = top; v <= bottom; v += 6)
        for (let u = l; u <= right; u += 6) test(u,v)
    }
  }
  /** 教學只用動畫：手指畫在真正要按的東西上。一次只有一隻手，步驟自己指定的（want）優先，其次才是共用的提示（hint） */
  private wantK: Tip = NONE; private hintK: Tip = NONE
  gesture(k: Tip[0], pose: Pose = k === 'move' || k === 'look' ? 'drag' : 'tap', dx = k === 'look' ? -110 : 0, dy = k === 'look' ? 0 : -48) { const w = this.wantK; if (!k && !w[0]) return; if (w[0] === k && w[1] === pose && Math.abs(w[2] - dx) + Math.abs(w[3] - dy) < 5) { this.point(); return } this.wantK = k ? [k, pose, dx, dy] : NONE; this.point() }
  hint(t: Tip | null) { this.hintK = t ?? NONE; this.point() }
  get want() { return this.wantK[0] }
  private lastTip: Tip | null = null
  get currentTip() { return this.wantK[0] ? this.wantK : this.hintK }
  private point() {
    const tip = this.currentTip, prev = this.lastTip
    if (prev && prev[0] === tip[0] && prev[1] === tip[1] && prev[2] === tip[2] && prev[3] === tip[3]) {
      if (tip[0]) this.aimHand(tip[0])
      return
    }
    this.lastTip = tip
    const [k, pose, dx, dy] = tip, g = at('#gest'), joy = at('#joy'); cls(joy, 'way', k === 'move'); if (k === 'move') sty(at('#joy s'), 'transform', `rotate(${Math.atan2(dy, dx).toFixed(2)}rad) translateX(var(--reach))`)
    if (g.dataset.k !== k) { g.dataset.k = k; const K: Record<string, string[]> = { move: ['W', 'A', 'S', 'D'], jump: ['␣'], hold: ['E'], jet: ['⇧'] }; g.innerHTML = k ? `<div class="g ${CLS[k]}">${icon('tap')}</div>${!this.input.touch && K[k] ? `<div class="kc ${CLS[k]}">${K[k].map(x => `<kbd>${x}</kbd>`).join('')}</div>` : ''}` : ''; this.handT = 0 } if (!k) return
    const e = $('.g', g); if (e.dataset.pose !== pose) e.dataset.pose = pose; if (pose === 'drag') { const x = dx.toFixed(0) + 'px', y = dy.toFixed(0) + 'px'; if (e.dataset.d !== x + y) { e.dataset.d = x + y; e.style.setProperty('--dx', x); e.style.setProperty('--dy', y) } } this.aimHand(k)
  }
  /** 手指的指尖要正好壓在能按的東西上：直接量按鈕現在的位置；按鈕還沒出現就先不畫 */
  private handT = 0
  private aimHand(k: string) { const now = performance.now(); if (now < this.handT) return; this.handT = now + 900; const q = ({ move: '#joy', jump: '#bj', hold: '#ba', jet: '#ba', pwr: '#ba' } as Record<string, string>)[k], e = document.querySelector<HTMLElement>('#gest .g'); if (!q || !e || (k === 'move' && !this.input.touch)) return; const r = $(q).getBoundingClientRect(); sty(e, 'visibility', r.width ? '' : 'hidden'); if (!r.width) { this.handT = now + 120; return } sty(e, 'right', 'auto'); sty(e, 'bottom', 'auto'); sty(e, 'left', r.left + r.width / 2 - 28 + 'px'); sty(e, 'top', (k === 'pwr' ? r.bottom - 8 : r.top + r.height / 2) - 8 + 'px') }
  praise() {
    const o=document.createElement('div')
    o.className='yes'; o.textContent='✦ ★ ✦'
    this.root.append(o); this.fading.push({el:o,left:.9})
  }
  /** ghost：示範中，指針是演給你看的 */
  gauge(o: { html: string; v: number; lo: number; hi: number; p: number; eligible?: boolean; ghost?: boolean } | null) { const g = at('#gauge'), good = !!o && !o.ghost && (o.eligible ?? (o.v > o.lo && o.v < o.hi)); cls(g, 'hide', !o); cls(g, 'ghost', !!o?.ghost); cls(g, 'good', good); if (!o) { if (g.firstChild) g.innerHTML = ''; return } if (!g.firstChild) g.innerHTML = '<b></b><div class="tr"><u></u><i></i></div><div class="p"><u></u></div>'; const b = $('b', g); if (b.dataset.h !== o.html) { b.dataset.h = o.html; b.innerHTML = o.html } sty(at('#gauge .tr u'), 'transform', `translateX(${(o.lo * 100).toFixed(1)}%) scaleX(${(o.hi - o.lo).toFixed(3)})`); const i = at('#gauge .tr i'); sty(i, 'transform', `translateX(${(Math.max(0, Math.min(1, o.v)) * 100).toFixed(1)}%)`); sty(i, 'color', good ? '#93e6b0' : o.v > o.hi ? '#ff7a5c' : '#fff'); sty(at('#gauge .p u'), 'transform', `scaleX(${pct(o.p) / 100})`) }
  /** 蓋在畫面上的面板；回傳關閉函式 */
  sheet(html: string, bind: (el: HTMLElement, close: () => void) => void, cls = 'sheet') { this.closeSheet(); if (!this.background && !this.shell) this.clearPops(); const v = document.createElement('div'); v.className = 'veil'; v.innerHTML = `<div class="${cls}" role="dialog">${html}</div>`; $('#over').append(v); this.veil = v; this.input.drop(); this.input.enabled = false; const close = () => { if (this.veil === v) this.closeSheet() }; bind(v, close); this.expire(v); return close }
  /** 東西抓不下來：黑幕讓開，只留一顆「重試」 */
/** 抓不到資料：再試一次，或先回首頁。回傳 true 是再試 */
  retry() { return new Promise<boolean>(ok => { let go = false; this.sheet(`<div class="row"><button class="go sub rb" id="rh" aria-label="回首頁">${icon('home', 28)}</button><button class="go" id="rt" aria-label="重試">${icon('map', 26)}重試</button></div>`, (el, close) => { (el.querySelector('#rt') as HTMLElement).onclick = () => { this.click(); go = true; close() }; (el.querySelector('#rh') as HTMLElement).onclick = () => { this.click(); close() } }, 'retry'); this.flash(0, .3); const v = this.veil, t = setInterval(() => { if (this.veil === v) return; clearInterval(t); ok(go) }, 60) }) }
  closeSheet() { clearInterval(this.idleT); const had = !!this.veil; this.veil?.remove(); this.veil = null; this.input.enabled = true; if (had) this.input.regrab() }
  /** 遊戲中打開的子頁（地圖、選單）放著沒動，就自己收掉回到遊戲；關閉鈕外面的圈會慢慢退掉 */
  private idleT = 0; /** 外層網頁蓋著 */ shell = false
  private expire(v: HTMLElement) {
    const x = v.querySelector<HTMLElement>('.cx'), sec = 20; if (!x || $('#title') || v.dataset.stay) return; let t = 0, held = 0; x.insertAdjacentHTML('afterbegin', '<svg class="rg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29"/></svg>'); const c = $('.rg circle', x) as unknown as SVGElement
    v.addEventListener('pointerdown', () => { t = 0; held++ }); v.addEventListener('pointermove', () => { t = 0 }); for (const k of ['pointerup', 'pointercancel'] as const) v.addEventListener(k, () => { t = 0; held = Math.max(0, held - 1) })
    this.idleT = window.setInterval(() => { if (this.veil !== v || !v.isConnected) return clearInterval(this.idleT); if (document.hidden || this.background || this.shell || held) return; t += .1; c.style.strokeDasharray = `${Math.max(0, 1 - t / sec) * 183} 200`; if (t >= sec) { clearInterval(this.idleT); x.click() } }, 100)
  }
  card(html: string, bind: (el: HTMLElement, close: () => void) => void) { $('#over .card')?.remove(); const v = document.createElement('div'); v.className = 'card'; v.innerHTML = html; $('#over').append(v); bind(v, () => v.remove()); return v }
  cinema(on: boolean, cap = '', skip = false, teach = false) { const K = $('#skip'); if (teach && on) { if (!K.querySelector('.sk')) K.insertAdjacentHTML('beforeend', `<b class="sk">${icon('tap', 50)}</b>`) } else K.querySelector('.sk')?.remove(); cls(at('#bars'), 'on', on); $('#skip').classList.toggle('on', on && skip); const c = $('#cap'); if (cap) c.textContent = brief(cap); c.classList.toggle('on', on && !!cap) }
  flash(k: number, t = .5) { const f = $('#flash'); f.style.transitionDuration = t + 's'; f.style.opacity = String(k) }
  warn(k: number) { sty(at('#warn'), 'opacity', k.toFixed(2)) }
  speed(v: number | null, bat = 0) { const e = at('#spd'); cls(e, 'hide', v === null); if (v === null) return; if (!e.firstChild) e.innerHTML = '<b></b><i><u></u></i>'; txt(at('#spd b'), Math.abs(v * 3.6).toFixed(0)); cls(at('#spd i'), 'lo', bat < .2); sty(at('#spd u'), 'transform', `scaleX(${bat.toFixed(2)})`) }
  /** 氣瓶存量 */
  private jetIcon=false
  jumpIcon(jet:boolean,needed:boolean) {
    const jump=at('#bj')
    if(jump.hidden===(jet||needed)){jump.hidden=!(jet||needed);this.handT=0}
    if(this.jetIcon===jet)return
    this.jetIcon=jet
    const b=$('#bj')
    b.innerHTML=icon(jet?'jet':'jump',36)
    b.setAttribute('aria-label',jet?'噴射':'跳')
  }
  mode(drive: boolean) { this.jetIcon=false;this.handT = 0; $('#hud').classList.toggle('drive', drive); $('#bj').innerHTML = icon(drive ? 'brake' : 'jump', 34); $('#bj').setAttribute('aria-label', drive ? '煞車' : '跳') }
  /** 頭盔視角：面罩邊框只在大小或夜色改變時重畫；太陽反光、呼氣霧氣是幾張小圖，每格只移動位置和濃淡 */
  private helmK = ''
  helmet(on: boolean, fog: number, sunX: number, sunY: number, sunK: number, dust: number, night: number) {
    const h = at('#helm'); cls(h, 'on', on); if (!on) return; const W = Math.round(VP.w / 2.4), H = Math.round(VP.h / 2.4), nq = Math.round(night * 8) / 8, dq = Math.round(dust * 8) / 8, k = `${W},${H},${nq},${dq}`
    if (k !== this.helmK) { this.helmK = k; this.visor(h.firstElementChild as HTMLCanvasElement, W, H, nq, dq) }
    const F = h.children; for (let i = 0; i < 5; i++) { const e = F[i + 1] as HTMLElement, [q, , a] = FLARE[i], x = (.5 + (sunX - .5) * q) * VP.w, y = (.47 + (sunY - .47) * q) * VP.h, o = sunK > .01 ? a * sunK : 0; sty(e, 'opacity', o.toFixed(2)); if (o) sty(e, 'transform', `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`) } sty(F[6] as HTMLElement, 'opacity', fog > .01 ? fog.toFixed(2) : '0')
  }
  private visor(c: HTMLCanvasElement, W: number, H: number, night: number, dust: number) {
    c.width = W; c.height = H; const g = c.getContext('2d')!, cx = W / 2, cy = H * .47, rx = W * .56, ry = H * .60; g.fillStyle = '#0b0a0a'; g.beginPath(); g.rect(0, 0, W, H); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill('evenodd')
    for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(6,5,5,${.10 + i * .012})`; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, rx - i * 2.6, ry - i * 2.6, 0, 0, 7); g.stroke() }
    g.strokeStyle = 'rgba(190,175,160,.34)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(cx, cy, rx + 1, ry + 1, 0, 3.5, 5.6); g.stroke(); g.strokeStyle = 'rgba(255,215,170,.10)'; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, rx - 9, ry - 8, 0, 3.7, 4.5); g.stroke()
    // 面罩內側的反光：頭盔裡的指示燈與淡淡的臉部輪廓
    const f = .05 + night * .05; const fg = g.createRadialGradient(cx + W * .02, cy + H * .18, 4, cx, cy + H * .16, W * .16); fg.addColorStop(0, `rgba(255,205,170,${f})`); fg.addColorStop(1, 'rgba(255,205,170,0)'); g.fillStyle = fg; g.beginPath(); g.ellipse(cx, cy + H * .17, W * .10, H * .24, 0, 0, 7); g.fill(); g.fillStyle = `rgba(120,255,190,${.12 + night * .2})`; g.fillRect(cx + W * .33, cy + H * .34, 9, 2); g.fillStyle = `rgba(255,180,110,${.12 + night * .2})`; g.fillRect(cx + W * .33 + 13, cy + H * .34, 5, 2)
    if (dust > .02) { g.fillStyle = `rgba(150,78,42,${dust * .30})`; for (let i = 0; i < 90; i++) { const a = i * 2.399, r = Math.sqrt(i / 90); g.beginPath(); g.arc(cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, .5 + (i * 7 % 5) * .32, 0, 7); g.fill() } }
  }
}
