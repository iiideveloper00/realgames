
import { ICON, art, type Icon } from './icons'
import { holds, taps } from './tap'
export { ICON }
const claw = (id: string, y: number, ic: string) => `<g class="v-${id}"><g transform="translate(0 ${y})"><path d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" fill="#0b131d" fill-opacity=".55" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/><clipPath id="c-${id}"><rect class="cl-${id}" x="0" y="-4" width="146" height="24"/></clipPath><path class="f-${id}" d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" clip-path="url(#c-${id})"/><svg x="-9" y="3" width="15" height="15" viewBox="0 0 48 48" class="ci">${ic}</svg></g></g>`

const TURN = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="trn"><rect x="16" y="6" width="16" height="30" rx="3"/><path d="M8 40c8 4 24 4 32 0m0 0l-5-1m5 1l-1 5"/></svg>'
export type Hand = '' | 'move' | 'soft' | 'look' | 'dash' | 'scent' | 'howl' | 'stalk' | 'pounce' | 'flank' | 'drive' | 'follow' | 'left' | 'right'
export type Mate = { name: string; color: string; sta: number; here: boolean; hurt: boolean }
export class HUD {
  root: HTMLElement; private q = <T extends HTMLElement>(s: string) => this.root.querySelector<T>(s)!; private subT = 0; private cache: Record<string, string> = {}; private windA = 0; private mk: HTMLElement; private labels: HTMLElement[] = []
  constructor(root: HTMLElement) {
    this.root = root; root.innerHTML = `
    <div class="sniff"></div><div class="frost"></div><div class="hurt"></div><div class="bars"><i></i><i></i></div>
    <div class="hud">
      <div class="tl"><svg class="claws" viewBox="-14 -2 166 62">${claw('warm', 0, ICON.flame)}${claw('food', 19, ICON.meat)}${claw('sta', 38, ICON.bolt)}</svg><div class="pack"></div></div>
      <div class="top"><div class="obj"><i></i><b></b><u></u></div><div class="alert"><svg viewBox="0 0 120 34"><path d="M10 26C34 4 86 4 110 26" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/><path class="al" d="M10 26C34 4 86 4 110 26" stroke-width="3.4" fill="none" pathLength="100" stroke-dasharray="0 100"/><path d="M52 27c2-6 14-6 16 0-2 5-14 5-16 0z" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="60" cy="27" r="2.2" fill="#fff"/></svg></div><div class="bear"><b></b><i><u></u></i><em>${ICON.meat}</em><i class="k"><u></u></i></div></div>
      <div class="tr"><button data-act="pause" class="pz" aria-label="暫停">${ICON.pause}</button><button data-act="map" class="mm" aria-label="地圖"><canvas width="184" height="184"></canvas><i class="wind">${ICON.wind}</i><b data-n=""></b></button></div>
      <div class="mk"><div><i></i><b></b><u></u></div></div>
      <div class="stick"><div class="knob"></div></div>
      <div class="btns"><button data-act="pounce" class="b1" aria-label="撲">${ICON.pounce}</button><button data-act="scent" class="b2" aria-label="嗅">${ICON.scent}</button><button data-act="stalk" class="b3" aria-label="潛">${ICON.stalk}</button><button data-act="howl" class="b4" aria-label="嚎">${ICON.howl}</button><i class="ring"><u></u></i><button data-act="cmd" class="b5" aria-label="群">${ICON.cmd}</button>
        <div class="wheel"><div data-ord="drive" style="--x:0;--y:-1">${ICON.drive}<b>驅趕</b></div><div data-ord="flank" style="--x:-1;--y:0">${ICON.flank}<b>包抄</b></div><div data-ord="ambush" style="--x:1;--y:0">${ICON.ambush}<b>伏擊</b></div><div data-ord="follow" style="--x:0;--y:1">${ICON.follow}<b>跟隨</b></div></div></div>
      <div class="hand"><i></i></div>
    </div>
    <div class="sub"></div><div class="cue"></div><div class="fam"></div><div class="pop"></div><div class="fade"></div><div class="tags"></div><div class="panel"></div><div class="toast"></div><div class="rot"><div>${TURN}</div></div>`
    this.mk = this.q('.mk'); this.cold = [...this.q('.hud').children, ...this.q('.wheel').children, ...root.children].filter((e) => !e.matches('.hud,.fade')) as HTMLElement[]; for (const e of this.cold) e.style.display = 'none'; taps(root); holds(root)
  }
  /** 還沒排版的零件：prime() 一格放出一樣，全部一起排版在慢手機上要 120 毫秒 */ private cold: HTMLElement[]
  private set(k: string, v: string, f: () => void) { if (this.cache[k] !== v) { this.cache[k] = v; f() } }
  /** 黑幕後先把每種介面元件真的畫一次：瀏覽器第一次畫陰影、漸層、描邊文字時要在顯示卡程序編著色器，遊戲中才遇到會卡 60–75 ms */
  async prime() {
    const t = ['.obj b', '.sub', '.pop', '.toast'].map((q) => this.q(q)), W = ['家人！呼喚找黑杉鐵尾', '風雪走了，狼群散了。把家人找回來。', '細雪黑杉鐵尾漂亮！', '+2'], frame = () => new Promise((r) => { requestAnimationFrame(r); setTimeout(r, 90) }); for (const e of this.cold) { e.style.display = ''; await frame() } this.root.classList.add('prime'); await frame(); for (const [i, e] of t.entries()) { e.textContent = W[i]; await frame() }   // 用第一章真的會出現的字：每個字第一次畫都要找字型；一次排一句，全部一起排要 130 ms
    this.q('.obj i').innerHTML = this.q('.cue').innerHTML = this.q('.bear b').innerHTML = ICON.scent; ['@pounce', '@warn', '@dig'].forEach((c, i) => this.label(i, 300 + i * 60, 160, c, ['', 'weak', 'go'][i]))
    for (let i = 0, t0 = performance.now(); i < 12 && performance.now() - t0 < 600; i++) await frame()   // 背景分頁不會有新的一幀，不能一直等
    this.root.classList.remove('prime'); for (const e of t) e.textContent = ''; this.q('.obj i').innerHTML = this.q('.cue').innerHTML = this.q('.bear b').innerHTML = ''; this.cache = {}; for (const l of this.labels) { l.remove() } this.labels = []
  }
  show(on: boolean) { this.root.classList.toggle('play', on) }
  /** 換場：狀態列與頭像從頭來 */ calm() { this.low = {}; this.was = {}; this.till = {}; this.sos = {} }
  /** 狀態條平常收著：低了才出現，補回來就收掉；剛吃到東西、正在取暖時也亮給你看 */ private low: Record<string, boolean> = {}; private was: Record<string, number> = {}; private till: Record<string, number> = {}; private sos: Record<string, number> = {}
  vitals(w: number, f: number, s: number, cold: number, hurt: number, warming = false) {
    let any = false; const t = performance.now(); for (const [n, v] of [['warm', w], ['food', f], ['sta', s]] as [string, number][]) { if (n !== 'sta' && v > (this.was[n] ?? v) + .03) this.till[n] = t + 2600; this.was[n] = v; const on = (this.low[n] = v < (this.low[n] ? .7 : .42)) || t < (this.till[n] || 0) || (n === 'warm' && warming); any ||= on; this.set('v' + n, String(on), () => this.q('.v-' + n).classList.toggle('hid', !on)) } this.set('bare', String(!any), () => this.q('.tl').classList.toggle('bare', !any))
    for (const [n, v] of [['warm', w], ['food', f], ['sta', s]] as [string, number][]) { const r = Math.round(v * 60) / 60; this.set(n, String(r), () => { const R = this.root.querySelector(`.cl-${n}`)!; R.setAttribute('width', String(8 + 138 * r)); this.root.querySelector(`.f-${n}`)!.classList.toggle('low', r < .25) }) }
    this.set('cold', cold.toFixed(2), () => (this.q('.frost').style.opacity = cold.toFixed(2))); this.set('hurt', hurt.toFixed(2), () => (this.q('.hurt').style.opacity = hurt.toFixed(2)))
  }
  /** 家人遇險時才亮出牠的頭像（毛色＋力氣圈），沒事了三秒後收起來 */
  pack(m: Mate[]) { const t = performance.now(); for (const q of m) if (q.hurt) this.sos[q.name] = t + 3000; m = m.filter((q) => t < (this.sos[q.name] || 0)); const k = m.map((q) => `${q.name}${Math.round(q.sta * 12)}${q.here}${q.hurt}`).join('|'); this.set('pack', k, () => (this.q('.pack').innerHTML = m.map((q) => `<div class="m ${q.here ? '' : 'away'} ${q.hurt ? 'hurtm' : ''}"><svg viewBox="0 0 44 44" class="r"><circle cx="22" cy="22" r="20" pathLength="100" stroke-dasharray="${Math.round(q.sta * 100)} 100"/></svg><span style="color:${q.color}">${ICON.head}</span></div>`).join(''))) }
  /** 有急事時先鎖住目標，任務每幀的更新就不會蓋掉它 */ lock: [Icon, string] | null = null
  /** 現在要做什麼：一個圖示加一個短詞；短詞三秒後收起來，只留圖示。n／of 畫成圓點 */
  objective(icon: Icon | '', word = '', n = 0, of = 0) {
    if (this.lock) { [icon, word] = this.lock; n = of = 0 } this.set('obj', icon + word, () => { const o = this.q('.obj'); o.querySelector('i')!.innerHTML = icon ? ICON[icon] : ''; this.mk.querySelector('b')!.innerHTML = ICON[icon || 'follow']; const b = o.querySelector('b')!; if (b.textContent !== word) { b.textContent = word; if (word) this.again(o, 'in') } o.classList.toggle('off', !icon) }); this.set('dots', of ? `${n}/${of}` : '', () => (this.q('.obj u').innerHTML = Array.from({ length: of }, (_, i) => `<s class="${i < n ? 'on' : ''}"></s>`).join('')))
  }
  /** 主角腳邊閃一下的圖：剛剛怎麼了、該怎麼做。放在畫面最下面，牠和對手的動作才看得到 */
  /** 圖示還在時，目標標記不要疊上來 */ private cueT = 0
  cue(icon: Icon, good = false) { this.cueT = performance.now() + 1500; const e = this.q('.cue'); e.innerHTML = ICON[icon]; e.className = 'cue' + (good ? ' good' : '') + (icon === 'left' || icon === 'right' ? ' go ' + icon : ''); this.q('.pop').classList.remove('on'); this.again(e, 'on') }
  /** 找回一個家人：牠的頭像從牠身上飛到左上角，排進隊伍；還沒找回的是空圈。過一會收起來 */
  join(all: (string | null)[], n: number, x: number, y: number) { const e = this.q('.fam'); e.innerHTML = all.map((c, i) => `<i class="${i === n ? 'new' : ''}" ${c ? `style="color:${c}"` : ''}>${c ? ICON.head : ''}</i>`).join(''); const k = e.children[n] as HTMLElement, r = k.getBoundingClientRect(); k.style.setProperty('--x', `${(x - r.x - r.width / 2).toFixed(0)}px`); k.style.setProperty('--y', `${(y - r.y - r.height / 2).toFixed(0)}px`); this.again(e, 'on') }
  /** 紀錄片旁白字幕 */
  say(t: string, sec = 4.5) { const s = this.q('.sub'); s.textContent = t; const on = (v: boolean) => { s.classList.toggle('on', v); this.root.classList.toggle('saying', v) }; on(!!t && sec > 0); if (t) { this.busy = performance.now() + sec * 1000 + 500; this.q('.toast').classList.remove('on') } clearTimeout(this.subT); this.subT = window.setTimeout(() => on(false), sec * 1000) }
  /** 到這個時間之前有旁白或大字，小通知先等著：畫面上一次只有一則 */ private busy = 0
  /** 風正把氣味吹向獵物：風向箭頭變紅 */ upwind(v: boolean) { this.set('upw', String(v), () => this.q('.wind').classList.toggle('bad', v)) }
  wind(rad: number) { const d = rad - this.windA; this.windA += Math.atan2(Math.sin(d), Math.cos(d)); this.set('wind', this.windA.toFixed(2), () => (this.root.querySelector<HTMLElement>('.wind')!.style.transform = `rotate(${this.windA}rad)`)) }
  place(n: string) { this.set('pl', n, () => { const e = this.q('.mm b'); e.dataset.n = n; this.again(e, 'in') }) }
  get mini() { return this.root.querySelector<HTMLCanvasElement>('.mm canvas')! }
  alert(v: number | null) { this.set('al', v === null ? '-' : v.toFixed(2), () => { this.q('.alert').classList.toggle('on', v !== null); if (v !== null) { const p = this.root.querySelector<SVGPathElement>('.al')!; p.setAttribute('stroke-dasharray', `${Math.round(v * 100)} 100`); p.setAttribute('stroke', v > .75 ? '#ff7b4a' : v > .4 ? '#ffd27a' : '#dfe9f3') } }) }
  /** 對手的氣勢條：圖示＋長度，food ≥ 0 時多一條剩下的獵物 */
  bear(n: Icon | null, v = 0, food = 1) { this.set('bear', `${n}${v.toFixed(2)}${food.toFixed(2)}`, () => { const b = this.q('.bear'); b.classList.toggle('on', !!n); if (n) { this.set('beari', n, () => (b.querySelector('b')!.innerHTML = ICON[n])); b.querySelector<HTMLElement>('i u')!.style.width = v * 100 + '%'; b.classList.toggle('solo', food < 0); b.querySelector<HTMLElement>('i.k u')!.style.width = Math.max(0, food) * 100 + '%' } }) }
  /** 對手的氣勢被削掉：氣勢條閃一下 */ sting() { this.again(this.q('.bear'), 'hit') }
  /** 目標標記：現在要做的事的圖示，外圈越靠近越滿；在畫面外時尖角指向那邊；big＝卡住了，放大閃動 */
  marker(x: number, y: number, on: boolean, turn: number | null = null, near = 0, big = false) { const m = this.mk; if (performance.now() < this.cueT && y > innerHeight * .6) on = false; m.style.opacity = on ? '1' : '0'; if (!on) return; m.style.transform = `translate(${x}px,${y}px)`; this.set('mkc', `${turn === null ? '' : 'edge'} ${big ? 'big' : ''}`, () => (m.className = 'mk ' + this.cache.mkc)); this.set('mkk', near.toFixed(2), () => m.style.setProperty('--k', near.toFixed(2))); this.set('mka', turn === null ? '' : turn.toFixed(2), () => m.style.setProperty('--a', (turn ?? Math.PI) + 'rad')) }
  /** 掛在世界裡的記號：'@圖示'（可加「 5」顯示倒數）或短字 */
  label(i: number, x: number, y: number, t: string, cls = '') { let l = this.labels[i]; if (!l) { l = document.createElement('div'); this.q('.hud').append(l); this.labels[i] = l } const c = 'lb ' + cls + (t[0] === '@' ? ' ic' : ''); if (l.className !== c) l.className = c; if (l.dataset.t !== t) { l.dataset.t = t; const [a, n] = t.split(' '); if (t[0] === '@') l.innerHTML = art(a) + (n ? `<b>${n}</b>` : ''); else l.textContent = t } const top = this.cache.foe === 'true' ? 130 : 88; if (y < top && t[0] === '@') { x += Math.min(1, (top - y) / 16) * 62; y = top }   // 對手的頭頂已經到畫面上緣：記號改放在牠頭旁邊
    l.style.transform = `translate(${x}px,${Math.max(y, 88)}px) translate(-50%,-100%)`; l.style.display = t ? '' : 'none' }
  labelsOff(from: number) { for (let i = from; i < this.labels.length; i++) if (this.labels[i]) this.labels[i].style.display = 'none' }
  /** 卡住時由遊戲本體補的手勢；任務自己有指示時讓任務先 */ private hk: Hand = ''; private nudge: Hand = ''
  hand(k: Hand) { this.hk = k; this.showHand(this.hk || this.nudge) }
  /** 任務現在要玩家做的手勢 */ get asks() { return this.hk }
  coax(k: Hand) { this.nudge = k; this.showHand(this.hk || this.nudge) }
  private showHand(kind: Hand) { this.set('hand', kind, () => { const h = this.q('.hand'); h.className = 'hand ' + (kind ? 'on h-' + kind : ''); this.root.querySelectorAll('.btns button').forEach((b) => b.classList.remove('guide')); const b = ({ scent: 'b2', howl: 'b4', stalk: 'b3', pounce: 'b1', flank: 'b5', drive: 'b5', follow: 'b5' } as Record<string, string>)[kind]; if (b) this.q('.' + b).classList.add('guide') }) }
  /** 這一章學會了哪些按鈕；need 每幀決定當下亮哪幾顆，用不到四秒後才收 */ private can: string[] = []; private seen: Record<string, number> = {}
  unlock(n: string[]) { this.can = n; this.seen = {}; this.need(['pause', 'pounce']) }
  need(n: string[]) {
    const t = performance.now(); for (const k of n) this.seen[k] = t; const on = this.can.filter((k) => n.includes(k) || t - (this.seen[k] ?? -1e9) < 4000)
    this.set('ul', on.join(), () => this.root.querySelectorAll<HTMLElement>('.btns button').forEach((b) => { const l = !on.includes(b.dataset.act!); if (l && b.classList.contains('hit')) { this.cache.ul = ''; return } if (l !== b.classList.contains('lock')) { b.classList.toggle('lock', l); if (!l) this.again(b, 'in') } }))
  }
  /** 剛開始聞的那一下，四周暗下來，一兩秒就退掉；畫面中間的顏色不變 */ sniff(v: boolean) { this.set('sn', String(v), () => this.q('.sniff').classList.toggle('on', v)) }
  /** 大按鈕現在是什麼動作 */
  act(kind: Icon) { this.set('act', kind, () => { const b = this.q('.b1'); b.innerHTML = ICON[kind]; b.classList.toggle('alt', kind !== 'pounce') }) }
  /** 用熟的群令把字收起來 */ known(a: string[]) { this.set('kn', a.join(), () => this.root.querySelectorAll<HTMLElement>('.wheel [data-ord]').forEach((b) => b.classList.toggle('kn', a.includes(b.dataset.ord!)))) }
  stalkOn(v: boolean) { this.set('st', String(v), () => this.q('.b3').classList.toggle('active', v)) }
  /** 並肩奔跑時，力氣條會亮起來 */ side(v: boolean) { this.set('side', String(v), () => this.q('.claws').classList.toggle('duo', v)) }
  /** 嚎叫對決：圈縮到按鈕邊緣（k=1）就是按下的時刻 */
  duel(k: number | null, res = '') { const r = this.q('.ring'); if (res) { r.className = 'ring ' + res + ' flash'; this.cache.du = res; return } this.set('du', k === null ? '-' : k.toFixed(2), () => { if (k === null) { if (!r.classList.contains('flash')) r.className = 'ring'; return } r.className = 'ring on' + (Math.abs(k - 1) < .09 ? ' hot' : ''); r.querySelector<HTMLElement>('u')!.style.transform = `scale(${Math.max(.6, 1 + (1 - k) * 2.1).toFixed(3)})` }) }
  private popT = 0
  /** 重播一個 CSS 動畫：下一幀再加回去，不用強迫重排 */
  private again(e: HTMLElement, c: string) { e.classList.remove(c); requestAnimationFrame(() => e.classList.add(c)) }
  pop(t: string) { this.busy = Math.max(this.busy, performance.now() + 1300); const e = this.q('.pop'); e.textContent = t; this.q('.cue').classList.remove('on'); this.again(e, 'on') }
  private toasts: string[] = []
  /** 小通知，一次一則：'@圖示|短字' */
  /** 灰熊正衝過來：右下角不急著用的鈕先淡掉，不擋牠 */ duck(v: boolean) { this.set('duck', String(v), () => this.root.classList.toggle('duck', v)) }
  toast(t: string) { if (t === '@book' && this.toasts.includes(t)) return; this.toasts.push(t); if (this.popT) return; const next = () => { if (this.toasts.length && performance.now() < this.busy) { this.popT = window.setTimeout(next, 300); return } const m = this.toasts.shift(), e = this.q('.toast'); if (!m) { this.popT = 0; return } const [a, w] = m.split('|'); e.innerHTML = art(a) + (w ? `<b>${w}</b>` : ''); e.classList.toggle('solo', !w); e.classList.add('on'); this.popT = window.setTimeout(() => { e.classList.remove('on'); this.popT = window.setTimeout(next, 450) }, w ? 2600 : 1100) }; next() }
  tags(html: string) { const e = this.q('.tags'); e.innerHTML = html; return e }
  /** 正在對峙：大字也讓到下面 */ foe(v: boolean) { this.set('foe', String(v), () => this.root.classList.toggle('foe', v)) }
  cine(on: boolean) { this.root.classList.toggle('cinema', on) }
  fade(to: number, sec = .8, col = '#05080d') { const f = this.q('.fade'); f.style.background = col; f.style.transition = `opacity ${sec}s`; f.style.opacity = String(to); f.style.pointerEvents = 'none'; return new Promise<void>((r) => setTimeout(r, sec * 1000)) }
  panel(html: string, cls = ''): HTMLElement { for (const k of ['.cue', '.pop']) this.q(k).classList.remove('on'); const p = this.q('.panel'); p.className = 'panel on ' + cls; p.innerHTML = html; this.root.classList.toggle('covered', /^dim/.test(cls)); return p }
  closePanel() { this.root.classList.remove('covered'); const p = this.q('.panel'); p.className = 'panel'; p.innerHTML = '' }
}
