
import { VIEW } from '../render/shared'
import { ICON, art, type Icon } from './icons'
import { holds, taps } from './tap'
export { ICON }
const claw = (id: string, y: number, ic: string) => `<g class="v-${id}"><g transform="translate(0 ${y})"><path d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" fill="#0b131d" fill-opacity=".55" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/><clipPath id="c-${id}"><rect class="cl-${id}" x="0" y="-4" width="146" height="24"/></clipPath><path class="f-${id}" d="M8 13C40 2 92 0 146 6 98 8 50 11 8 13z" clip-path="url(#c-${id})"/><svg x="-9" y="3" width="15" height="15" viewBox="0 0 48 48" class="ci">${ic}</svg></g></g>`

const TURN = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="trn"><rect x="16" y="6" width="16" height="30" rx="3"/><path d="M8 40c8 4 24 4 32 0m0 0l-5-1m5 1l-1 5"/></svg>'
export type Hand = '' | 'move' | 'soft' | 'look' | 'dash' | 'scent' | 'howl' | 'stalk' | 'pounce' | 'flank' | 'drive' | 'follow' | 'ambush' | 'left' | 'right' | 'stop' | 'slide' | 'lift' | 'post'
export type Mate = { name: string; color: string; sta: number; here: boolean; hurt: boolean }
/** 示範用的手：指尖在 (24, 11) */
export const HAND = '<svg viewBox="0 0 64 78"><path id="hd" d="M24 4a7 7 0 0 1 7 7v18.6a6 6 0 0 1 10.6 2.4 5.8 5.8 0 0 1 10.2 3 5.4 5.4 0 0 1 9.2 4V52c0 15-9 23-21 23h-3c-8 0-13-3.6-17-10L7.4 50.4a6 6 0 0 1 9.2-7.6l.4.5V11a7 7 0 0 1 7-7z" fill="#fff" stroke="#0b131d" stroke-width="3.6" stroke-linejoin="round"/><path d="M31 34v9M41.6 36v8M51.8 39v7" stroke="#0b131d" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/></svg>', WAY = '<svg viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20 20 8l12 12M8 34l12-12 12 12" stroke="#0b131d" stroke-width="10"/><path d="M8 20 20 8l12 12M8 34l12-12 12 12" stroke="#ffc24e" stroke-width="5.4"/></svg>'
const BTN: Partial<Record<Hand, string>> = { slide: 'b1', lift: 'b1', scent: 'b2', howl: 'b4', stalk: 'b3', pounce: 'b1', flank: 'b5', drive: 'b5', follow: 'b5', ambush: 'b5' }
const around = Array.from({ length: 16 }, (_, i) => ({ x: Math.cos(i * Math.PI / 8), y: Math.sin(i * Math.PI / 8) }))
export class HUD {
  root: HTMLElement; private q = <T extends HTMLElement>(s: string) => this.root.querySelector<T>(s)!; private subT = 0; private cache: Record<string, string> = {}; private windA = 0; private mk: HTMLElement; private labels: HTMLElement[] = []
  constructor(root: HTMLElement) {
    this.root = root; root.innerHTML = `
    <div class="sniff"></div><div class="frost"></div><div class="hurt"></div><div class="bars"><i></i><i></i></div>
    <div class="hud">
      <div class="tl"><svg class="claws" viewBox="-14 -2 166 62">${claw('warm', 0, ICON.flame)}${claw('food', 19, ICON.meat)}${claw('sta', 38, ICON.bolt)}</svg><div class="pack"></div></div>
      <div class="top"><div class="obj"><i></i><b></b><u></u><span class="limits"></span></div><div class="alert"><svg viewBox="0 0 120 34"><path d="M10 26C34 4 86 4 110 26" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/><path class="al" d="M10 26C34 4 86 4 110 26" stroke-width="3.4" fill="none" pathLength="100" stroke-dasharray="0 100"/><path d="M52 27c2-6 14-6 16 0-2 5-14 5-16 0z" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="60" cy="27" r="2.2" fill="#fff"/></svg></div><div class="bear"><b></b><i><u></u></i><em>${ICON.meat}</em><i class="k"><u></u></i></div></div>
      <div class="tr"><button data-act="pause" class="pz" aria-label="暫停">${ICON.pause}</button><button data-act="map" class="mm" aria-label="地圖"><canvas width="184" height="184"></canvas><i class="wind">${ICON.wind}</i><b data-n=""></b></button></div>
      <svg class="snowline"><path fill="none" stroke-linecap="round"/></svg><i class="arrival"></i>
      <div class="steps"></div>
      <div class="mk"><div><i></i><b></b><u></u></div><small class="meters"></small></div>
      <div class="stick"><div class="knob"></div></div>
      <div class="btns"><button data-act="pounce" class="b1" aria-label="撲">${ICON.pounce}</button><button data-act="scent" class="b2" aria-label="嗅">${ICON.scent}</button><button data-act="stalk" class="b3" aria-label="潛">${ICON.stalk}</button><button data-act="howl" class="b4" aria-label="嚎">${ICON.howl}</button><i class="ring"><u></u></i><button data-act="cmd" class="b5" aria-label="群">${ICON.cmd}</button>
        <div class="wheel"><div data-ord="drive">${ICON.drive}<b>驅趕</b></div><div data-ord="flank">${ICON.flank}<b>包抄</b></div><div data-ord="ambush">${ICON.ambush}<b>伏擊</b></div><div data-ord="follow">${ICON.follow}<b>跟隨</b></div></div></div>
      <div class="hand"><u>${WAY}</u><i><s></s>${HAND}</i></div>
    </div>
    <div class="sub"></div><div class="cue"></div><div class="fam"></div><div class="pop"></div><div class="fade"></div><div class="tags"></div><div class="panel"></div><div class="toast"></div><div class="rot"><div>${TURN}</div></div>`
    this.mk = this.q('.mk'); this.cold = [...this.q('.hud').children, ...this.q('.wheel').children, ...root.children].filter((e) => !e.matches('.hud,.fade')) as HTMLElement[]; for (const e of this.cold) e.style.display = 'none'; const a = taps(root), b = holds(root); this.letGo = () => { a(); b() }; const inset = () => {
      const css = getComputedStyle(document.documentElement)
      this.sl = parseFloat(css.getPropertyValue('--sl')) || 0
      this.sr = parseFloat(css.getPropertyValue('--sr')) || 0
      this.sb = parseFloat(css.getPropertyValue('--sb')) || 0
      this.st = parseFloat(css.getPropertyValue('--st')) || 0
      if(!this.root.classList.contains('simple'))this.layoutControls(); this.controls = []
    }; inset(); addEventListener('resize', () => { inset(); this.rehand() })
  }
  // 窄框把四個動作排在輪盤四角。方向選項與手指共用位移，保留左側 45%。
  private layoutControls() {
    const room = innerWidth * .55 - this.sr, small = room < 369 || innerWidth - this.sl - this.sr < 600
    const pad = Math.max(0, Math.min(16, room - 220))
    this.q('.btns').style.right = small ? (this.sr + pad) + 'px' : ''
    // 窄版最上排距底 212px。先收上下留白，再視安全區縮小地圖（最小 56px）。
    const height = innerHeight - this.st - this.sb, map = this.q('.mm').style
    const tight = small && height < (innerHeight <= 330 ? 290 : innerHeight <= 380 ? 322 : 334)
    this.q('.tr').style.top = tight ? this.st + 'px' : ''
    this.q('.btns').style.bottom = tight ? this.sb + 'px' : ''
    map.width = map.height = tight ? Math.max(56, Math.min(innerHeight <= 330 ? 64 : 80, height - 214)) + 'px' : ''
    const place = (key: string, right: number, bottom: number) => {
      const s = this.q(key).style
      s.right = small ? right + 'px' : ''; s.bottom = small ? bottom + 'px' : ''
    }
    const narrow = room < 220, low = height < 270
    const tr = this.q('.tr').style
    tr.gap = narrow ? '4px' : ''
    tr.right = narrow ? this.sr + 'px' : ''
    // 留出地圖下緣，四向選項和中央鍵一起下移，不能擠到最下面的撲擊。
    const drop = low && small ? Math.min(16, Math.max(0, 204 + parseInt(map.height) + 2 - height)) : 0
    const compact = room < 206, axis = compact ? Math.max(88, Math.min(112, Math.floor(room) - 88)) : narrow ? 116 : 119
    const paw = this.q('.b1').style, size = Math.min(88 - drop, axis - 24)
    paw.width = paw.height = size < 88 ? size + 'px' : ''
    this.root.style.setProperty('--paw', paw.width || '88px')
    const nose = this.q('.b2').style
    nose.width = nose.height = narrow || drop > 8 ? '56px' : ''
    const upper = low ? 144 - drop : 152, center = low ? 116 - drop : 120
    place('.b2', compact ? axis + 32 : narrow ? 148 : 150, 9); place('.b3', compact ? axis + 28 : narrow ? 144 : 155, upper)
    const howl = Math.min(14, axis - 88)
    place('.b4', howl, upper); place('.ring', howl, upper)
    const cmd = this.q('.b5').style, radius = compact ? 28 : 31
    cmd.width = cmd.height = compact ? '56px' : ''
    place('.b5', axis - radius, center - radius); place('.wheel', axis, center)
    for (const [k, x, y] of [['flank', compact ? -60 : narrow ? -62 : -66, 0], ['ambush', Math.min(75, axis - 28), 0], ['drive', 0, low ? -60 : -62], ['follow', compact ? -4 : 0, Math.min(76, center - 28)]] as const) {
      const s = this.q('[data-ord=' + k + ']').style
      s.left = (small ? x : Math.sign(x) * 70) + 'px'
      s.top = (small ? y : Math.sign(y) * 64) + 'px'
    }
  }
  /** 按到一半的鈕全部不算 */ private letGo = () => {}
  /** 還沒排版的零件：prime() 一格放出一樣，全部一起排版在慢手機上要 120 毫秒 */ private cold: HTMLElement[]
  private set(k: string, v: string, f: () => void) { if (this.cache[k] !== v) { this.cache[k] = v; f() } }
  /** 黑幕後先把每種介面元件真的畫一次：瀏覽器第一次畫陰影、漸層、描邊文字時要在顯示卡程序編著色器，遊戲中才遇到會卡 60–75 ms */
  async prime() {
    const t = ['.obj b', '.sub', '.pop', '.toast'].map((q) => this.q(q)), W = ['家人！呼喚找黑杉鐵尾', '狼群走散了', '細雪黑杉鐵尾', '+2'], frame = () => new Promise((r) => { requestAnimationFrame(r); setTimeout(r, 90) }); for (const e of this.cold) { e.style.display = ''; await frame() } this.root.classList.add('prime'); await frame(); for (const [i, e] of t.entries()) { e.textContent = W[i]; await frame() }   // 用第一章真的會出現的字：每個字第一次畫都要找字型；一次排一句，全部一起排要 130 ms
    this.q('.obj i').innerHTML = this.q('.cue').innerHTML = this.q('.bear b').innerHTML = ICON.scent; ['@pounce', '@warn', '@dig'].forEach((c, i) => this.label(i, 300 + i * 60, 160, c, ['', 'weak', 'go'][i]))
    // 開場會動的手勢、方向箭頭與放大標記也要在可見範圍內畫過。
    this.duel(1); this.showHand('howl'); await frame()
    this.root.classList.add('chorus', 'jump'); this.showHand('pounce'); await frame()
    this.root.classList.remove('chorus', 'jump'); this.duel(null)
    this.showHand('move')
    this.mk.querySelector('b')!.innerHTML = ICON.follow
    this.marker(VIEW.w / 2, VIEW.h / 2, true, null, .5, true)
    const fam = this.q('.fam')
    fam.innerHTML = `<i class="new">${ICON.head}</i><i></i><i></i>`
    fam.style.opacity = '1'
    for (let i = 0, t0 = performance.now(); i < 12 && performance.now() - t0 < 600; i++) await frame()   // 背景分頁不會有新的一幀，不能一直等
    fam.style.opacity = ''; fam.replaceChildren()
    this.showHand(''); this.marker(0, 0, false); this.mk.className = 'mk'
    this.root.classList.remove('prime'); for (const e of t) e.textContent = ''; this.q('.obj i').innerHTML = this.q('.cue').innerHTML = this.q('.bear b').innerHTML = ''; this.cache = {}; this.nums = {}; for (const l of this.labels) { l.remove() } this.labels = []; this.labelStyle.length = this.labelText.length = this.labelOn.length = this.labelPos.length = 0
  }
  show(on: boolean) { this.root.classList.toggle('play', on); if (on) this.controls = [] }
  /** 換場：狀態列與頭像從頭來 */ calm() { this.low = {}; this.was = {}; this.till = {}; this.sos = {}; this.pack([]) }
  /** 狀態條平常收著：低了才出現，補回來就收掉；剛吃到東西、正在取暖時也亮給你看 */ private low: Record<string, boolean> = {}; private was: Record<string, number> = {}; private till: Record<string, number> = {}; private sos: Record<string, number> = {}
  vitals(w: number, f: number, s: number, cold: number, hurt: number, warming = false) {
    const t = performance.now(), a = this.gauge('warm', w, t, warming), b = this.gauge('food', f, t, false), c = this.gauge('sta', s, t, false), bare = !(a || b || c); if (this.num('bare', +bare)) this.q('.tl').classList.toggle('bare', bare)
    const k = Math.round(cold * 50) / 50, u = Math.round(hurt * 50) / 50; if (this.num('cold', k)) this.veil('.frost', k); if (this.num('hurt', u)) this.veil('.hurt', u)
  }
  /** 數字版的快取：沒變就不碰畫面，也不產生字串 */ private nums: Record<string, number> = {}
  private num(k: string, v: number) { if (this.nums[k] === v) return false; this.nums[k] = v; return true }
  /** 蓋整個畫面的那兩層（霜、傷）：看不到時整層收掉，不用合成 */ private veil(q: string, v: number) { const e = this.q(q); e.style.opacity = String(v); e.style.visibility = v > 0 ? 'visible' : 'hidden' }
  private gauge(n: string, v: number, t: number, warming: boolean) {
    if (n !== 'sta' && v > (this.was[n] ?? v) + .03) this.till[n] = t + 2600; this.was[n] = v; const on = (this.low[n] = v < (this.low[n] ? .7 : .42)) || t < (this.till[n] || 0) || warming; if (this.num('v' + n, +on)) this.q('.v-' + n).classList.toggle('hid', !on)
    const r = Math.round(v * 60) / 60; if (on && this.num(n, r)) { this.root.querySelector(`.cl-${n}`)!.setAttribute('width', String(8 + 138 * r)); this.root.querySelector(`.f-${n}`)!.classList.toggle('low', r < .25) } return on   // 收起來的時候長度不用跟著改
  }
  /** 家人遇險時才亮出牠的頭像（毛色＋力氣圈），沒事了三秒後收起來 */
  private shownMates: Mate[] = []
  pack(m: Mate[]) {
    const t = performance.now(), shown = this.shownMates
    let i = 0, dirty = false
    for (const q of m) {
      if (q.hurt) this.sos[q.name] = t + 3000
      if (t >= (this.sos[q.name] || 0)) continue
      const prev = shown[i]
      if (!prev || prev.name !== q.name || prev.color !== q.color || prev.hurt !== q.hurt || prev.here !== q.here || Math.round(prev.sta * 12) !== Math.round(q.sta * 12)) {
        if (prev) Object.assign(prev, q)
        else shown.push({ ...q })
        dirty = true
      }
      i++
    }
    if (!dirty && shown.length === i) return
    shown.length = i
    this.q('.pack').innerHTML = shown.map((q) => `<div class="m ${q.here ? '' : 'away'} ${q.hurt ? 'hurtm' : ''}"><svg viewBox="0 0 44 44" class="r"><circle cx="22" cy="22" r="20" pathLength="100" stroke-dasharray="${Math.round(q.sta * 100)} 100"/></svg><span style="color:${q.color}">${ICON.head}</span></div>`).join('')
  }
  /** 有急事時先鎖住目標，任務每幀的更新就不會蓋掉它 */ lock: [Icon, string] | null = null
  /** 現在要做什麼：一個圖示加一個短詞；短詞三秒後收起來，只留圖示。n／of 畫成圓點 */
  get symbol(){return this.cache.icon as Icon|''}
  objective(icon: Icon | '', word = '', n = 0, of = 0) {
    if (this.lock) { [icon, word] = this.lock; n = of = 0 } if (this.cache.icon !== icon || this.cache.word !== word) { this.cache.icon = icon; this.cache.word = word; this.cache.obj = icon + word; const o = this.q('.obj'); o.querySelector('i')!.innerHTML = icon ? ICON[icon] : ''; if(!this.root.classList.contains('simple'))this.mk.querySelector('b')!.innerHTML = ICON[icon || 'follow']; const b = o.querySelector('b')!; if (b.textContent !== word) { b.textContent = word; if (word) this.again(o, 'in') } o.classList.toggle('off', !icon) }
    if (this.num('dots', of ? of * 1024 + n : 0)) this.q('.obj u').innerHTML = Array.from({ length: of }, (_, i) => `<s class="${i < n ? 'on' : ''}"></s>`).join('')
  }
  private limits = false
  chorus(time: string, late: boolean, miss: number) {
    this.limits = true
    this.cache.relay = ''
    const el = this.q('.obj .limits')
    el.classList.remove('late')
    el.innerHTML = `${ICON.clock}<span class="${late ? 'lost' : ''}">${time}</span><span class="${miss > 2 ? 'lost' : ''}">✕ ${miss}/2</span>`
  }
  relay(time = '', missed = false, home = false, late = false) {
    this.limits = !!time
    this.set('relay', time + missed + home + late, () => {
      const el = this.q('.obj .limits')
      el.classList.toggle('late', late)
      el.innerHTML = time ? `${ICON.clock}${time}${home ? ICON.safe : `<i class="nodrop${missed ? ' lost' : ''}" aria-label="途中不放下">${ICON.drop}</i>`}` : ''
    })
  }
  /** 主角腳邊閃一下的圖：剛剛怎麼了、該怎麼做。放在畫面最下面，牠和對手的動作才看得到 */
  /** 圖示還在時，目標標記不要疊上來 */ private cueT = 0
  cue(icon: Icon, good = false) { this.cueT = performance.now() + 1500; const e = this.q('.cue'); e.innerHTML = ICON[icon]; e.className = 'cue' + (good ? ' good' : '') + (icon === 'left' || icon === 'right' ? ' go ' + icon : ''); this.q('.pop').classList.remove('on'); this.again(e, 'on') }
  /** 找回一個家人：牠的頭像從牠身上飛到左上角，排進隊伍；還沒找回的是空圈。過一會收起來 */
  join(all: (string | null)[], n: number, x: number, y: number) { const e = this.q('.fam'); e.innerHTML = all.map((c, i) => `<i class="${i === n ? 'new' : ''}" ${c ? `style="color:${c}"` : ''}>${c ? ICON.head : ''}</i>`).join(''); const k = e.children[n] as HTMLElement
    // .fam 左上 14px，頭像 46px、間隔 9px。交給 CSS 扣除安全區，避免插入後同步重排。
    k.style.setProperty('--x', `calc(${Math.round(x - 37 - 55 * n)}px - var(--sl))`)
    k.style.setProperty('--y', `calc(${Math.round(y - 37)}px - var(--st))`)
    this.again(e, 'on')
  }
  /** 紀錄片旁白字幕 */
  say(t: string, sec = 4.5) { const s = this.q('.sub'); s.textContent = t; const on = (v: boolean) => { s.classList.toggle('on', v); this.root.classList.toggle('saying', v) }; on(!!t && sec > 0); if (t) { this.busy = performance.now() + sec * 1000 + 500; this.q('.toast').classList.remove('on') } this.drop(this.subT); this.subT = this.later(() => on(false), sec * 1000) }
  /** 會跟著遊戲一起停的計時（字幕、小卡、示範）：入口選單蓋上來時不能自己跑掉 */ private jobs = new Map<number, { f: () => void; left: number; at: number; id: number }>(); private jobN = 0; private heldAt = 0
  private run(n: number) { const j = this.jobs.get(n)!; j.at = performance.now(); j.id = window.setTimeout(() => { this.jobs.delete(n); j.f() }, j.left) }
  later(f: () => void, ms: number) { const n = ++this.jobN; this.jobs.set(n, { f, left: ms, at: 0, id: 0 }); if (!this.heldAt) this.run(n); return n }
  private drop(n: number) { const j = this.jobs.get(n); if (j) { clearTimeout(j.id); this.jobs.delete(n) } }
  /** 整個介面停住／接著動 */ hold(on: boolean) { const t = performance.now(); if (on === !!this.heldAt) return; document.documentElement.classList.toggle('held', on); for (const a of this.q('.fade').getAnimations()) if (on) a.pause(); else a.play(); if (on) { this.letGo(); this.heldAt = t; for (const j of this.jobs.values()) if (j.at) { clearTimeout(j.id); j.left = Math.max(0, j.left - (t - j.at)); j.at = 0 } } else { const d = t - this.heldAt; this.heldAt = 0; this.busy += d; this.cueT += d; for (const n of [...this.jobs.keys()]) this.run(n) } }
  /** 到這個時間之前有旁白或大字，小通知先等著：畫面上一次只有一則 */ private busy = 0
  /** 風正把氣味吹向獵物：風向箭頭變紅 */ upwind(v: boolean) { if (this.num('upw', +v)) this.q('.wind').classList.toggle('bad', v) }
  wind(rad: number) { const d = rad - this.windA; this.windA += Math.atan2(Math.sin(d), Math.cos(d)); if (this.num('wind', Math.round(this.windA * 25))) (this.windE ||= this.q('.wind')).style.transform = `rotate(${this.windA.toFixed(2)}rad)` }
  private windE: HTMLElement | null = null; sl = 0; sr = 0; st = 0; sb = 0
  place(n: string) { this.set('pl', n, () => { const e = this.q('.mm b'); e.dataset.n = n; this.again(e, 'in') }) }
  private miniCanvas?: HTMLCanvasElement
  get mini() { return this.miniCanvas ||= this.root.querySelector<HTMLCanvasElement>('.mm canvas')! }
  alert(v: number | null) { const k = v === null ? -1 : Math.round(v * 32); if (!this.num('al', k)) return; if (this.num('alo', k < 0 ? 0 : 1)) this.q('.alert').classList.toggle('on', k >= 0); if (k < 0) return; const p = this.root.querySelector<SVGPathElement>('.al')!, w = k / 32; p.setAttribute('stroke-dasharray', `${Math.round(w * 100)} 100`); if (this.num('alc', w > .75 ? 2 : w > .4 ? 1 : 0)) p.setAttribute('stroke', w > .75 ? '#ff7b4a' : w > .4 ? '#ffd27a' : '#dfe9f3') }
  /** 對手的氣勢條：圖示＋長度，food ≥ 0 時多一條剩下的獵物 */
  bear(n: Icon | null, v = 0, food = 1) { const level = Math.round(v * 100), meat = Math.round(food * 100)
    if (this.cache.bear === (n || '') && this.nums.level === level && this.nums.meat === meat) return
    this.cache.bear = n || ''; this.nums.level = level; this.nums.meat = meat
    const b = this.q('.bear'); b.classList.toggle('on', !!n); if (n) { this.set('beari', n, () => (b.querySelector('b')!.innerHTML = ICON[n])); b.querySelector<HTMLElement>('i u')!.style.width = v * 100 + '%'; b.classList.toggle('solo', food < 0); b.querySelector<HTMLElement>('i.k u')!.style.width = Math.max(0, food) * 100 + '%' } }
  /** 對手的氣勢被削掉：氣勢條閃一下 */ sting() { this.again(this.q('.bear'), 'hit') }
  // 只在換場或尺寸改變後量按區。標記依投影往周圍找空位，重用上一格的陣列。
  private stickStyle?: CSSStyleDeclaration
  private controls: Pick<DOMRect, 'left'|'right'|'top'|'bottom'>[] = []
  private spots: {x: number; y: number; r: number}[] = []
  private used = 0
  private measureControls() {
    if (!this.controls.length) {
      for (const el of this.root.querySelectorAll<HTMLElement>('.tr button,.btns button,[data-ord]')) {
        const {left,right,top,bottom} = el.getBoundingClientRect()
        this.controls.push({left,right,top,bottom})
      }
    }
    return this.controls.length - (this.root.classList.contains('demo') || this.root.classList.contains('cmdopen') ? 0 : 4)
  }
  private locate(x: number, y: number, r: number): { x: number; y: number; r: number } {
    const count = this.measureControls()
    const left = this.sl + r, right = VIEW.w - this.sr - r
    const top = this.st + (this.limits ? 78 : 48) + r, bottom = VIEW.h - this.sb - r
    const stick = this.stickStyle ||= this.q('.stick').style
    const sx = parseFloat(stick.left) || this.sl + (VIEW.w <= 620 ? 76 : 104), sy = parseFloat(stick.top) || VIEW.h - this.sb - 100
    const cx = Math.max(left, Math.min(right, x)), cy = Math.max(top, Math.min(bottom, y))
    const spot = this.spots[this.used] ||= { x: 0, y: 0, r: 0 }
    spot.x = cx; spot.y = cy; spot.r = r
    for (let d = 0; d < Math.max(VIEW.w, VIEW.h); d += 12) {
      for (let i = 0; i < (d ? around.length : 1); i++) {
        const px = Math.max(left, Math.min(right, cx + around[i].x * d)), py = Math.max(top, Math.min(bottom, cy + around[i].y * d))
        if ((px - sx) ** 2 + (py - sy) ** 2 < (58 + r) ** 2) continue
        let free = true
        for (let j = 0; j < count; j++) {
          const b = this.controls[j]
          if (px + r > b.left && px - r < b.right && py + r > b.top && py - r < b.bottom) { free = false; break }
        }
        if (!free) continue
        for (let j = 0; j < this.used; j++) {
          const b = this.spots[j]
          if ((px - b.x) ** 2 + (py - b.y) ** 2 < (r + b.r) ** 2) { free = false; break }
        }
        if (free) { spot.x = px; spot.y = py; this.used++; return spot }
      }
    }
    // 上下都被安全區佔去時，放大版可能無處可放，改用原尺寸避開按鍵。
    if (r === 54) return this.locate(x, y, 36)
    this.used++
    return spot
  }
  /** 目標標記：現在要做的事的圖示，外圈越靠近越滿；在畫面外時尖角指向那邊；big＝卡住了，放大閃動 */
  marker(x: number, y: number, on: boolean, turn: number | null = null, near = 0, big = false, targetY = y) { const m = this.mk;
    this.used = 0
    if (performance.now() < this.cueT && y > VIEW.h * .6) on = false; if (this.num('mko', +on)) m.style.opacity = on ? '1' : '0'; if (!on) return
    const spot = this.locate(x, y, big ? 54 : turn === null ? 36 : 41)
    big = spot.r === 54
    const mx = Math.round(spot.x * 2), my = Math.round(spot.y * 2); if (this.num('mkx', mx * 8192 + my)) m.style.transform = `translate(${mx / 2}px,${my / 2}px)`;
    if (this.num('mkc', (turn === null ? 0 : 2) + +big)) m.className = 'mk' + (turn === null ? '' : ' edge') + (big ? ' big' : '')
    if (this.num('mkk', Math.round(near * 100))) m.style.setProperty('--k', near.toFixed(2))
    const angle = turn ?? (spot.x === x && spot.y === targetY ? Math.PI : Math.atan2(x - spot.x, spot.y - targetY))
    if (this.num('mka', Math.round(angle * 100))) m.style.setProperty('--a', angle + 'rad')
  }
  private labelAngle: (number | null)[] = []; private labelOn: boolean[] = []; private labelPos: number[] = []
  private labelStyle: string[] = []; private labelText: string[] = []
  /** 掛在世界裡的記號：'@圖示'（可加「 5」顯示倒數）或短字 */
  label(i: number, x: number, y: number, t: string, cls = '') { let l = this.labels[i]; if (!l) { l = document.createElement('div'); this.q('.hud').append(l); this.labels[i] = l } if (this.labelStyle[i] !== cls || this.labelText[i] !== t) { this.labelStyle[i] = cls; this.labelAngle[i] = null; l.className = 'lb ' + cls + (t[0] === '@' ? ' ic' : '') } if (this.labelText[i] !== t) { this.labelText[i] = t; l.dataset.t = t; const [a, n] = t.split(' '); if (t[0] === '@') l.innerHTML = art(a) + (n ? `<b>${n}</b>` : ''); else l.textContent = t } const ox = x, oy = y, top = this.nums.foe ? 130 : 88; if (y < top && t[0] === '@') { x += Math.min(1, (top - y) / 16) * 62; y = top }   // 對手的頭頂已經到畫面上緣：記號改放在牠頭旁邊
    if (this.labelOn[i] !== !!t) { this.labelOn[i] = !!t; l.style.display = t ? '' : 'none' } if (!t) return
    const spot = this.locate(x, y - 21, t.includes(' ') ? 39 : 24)
    const moved = t[0] === '@' && (Math.abs(spot.x - ox) > 1 || Math.abs(spot.y + 21 - oy) > 1)
    const angle = moved ? Math.round(Math.atan2(ox - spot.x, spot.y - oy) * 100) : null
    if (this.labelAngle[i] !== angle) {
      this.labelAngle[i] = angle
      l.classList.toggle('point', moved)
      if (angle !== null) l.style.setProperty('--a', angle / 100 + 'rad')
    }
    const lx = Math.round(spot.x * 2), ly = Math.round((spot.y + 21) * 2), pos = lx * 8192 + ly; if (this.labelPos[i] === pos) return; this.labelPos[i] = pos; l.style.translate = `calc(${lx / 2}px - 50%) calc(${ly / 2}px - 100%)` }
  labelsOff(from: number) { for (let i = from; i < this.labels.length; i++) if (this.labelOn[i]) { this.labels[i].style.display = 'none'; this.labelOn[i] = false } }
  /** 任務想教的手勢；真正要不要示範由 Coach 決定（coax） */ private hk: Hand = ''; /** 很急，不等五秒 */ now = false
  hand(k: Hand, now = false) { this.hk = k; this.now = now }
  /** 任務現在要玩家做的手勢 */ get asks() { return this.hk }
  coax(k: Hand) { if (!this.reeling) this.showHand(k) }
  /** 系統正在幫忙走 */ auto(v: boolean) { if (this.num('aut', +v)) this.root.classList.toggle('auto', v) }
  /** 系統幫忙按一下：鈕真的凹下去，看得出來 */ press(k: Hand) { const b = BTN[k]; if (!b) return; const e = this.q(this.root.classList.contains('simple')?'.b1':'.'+b); this.root.classList.add('auto'); e.classList.add('hit'); this.later(() => { e.classList.remove('hit'); this.root.classList.toggle('auto', !!this.nums.aut) }, 420) }
  /** 搖桿要往哪一邊推：0 是正前方，正的往左 */ aim(a: number) { const n = Math.round(a / (Math.PI / 8)); if (this.num('aim', n)) { const e = this.q('.hand'), q = -n * Math.PI / 8; e.style.setProperty('--an', q.toFixed(2) + 'rad'); e.style.setProperty('--ux', Math.sin(q).toFixed(2)); e.style.setProperty('--uy', (-Math.cos(q)).toFixed(2)) } }
  /** 搖桿換了位置，手跟著過去 */ rehand() { const k = this.cache.hand as Hand; if (k) { this.cache.hand = '~'; this.showHand(k); for (const a of this.q('.hand').getAnimations({ subtree: true })) a.currentTime = 0 } }
  /** 手放在真正要按的地方：按鈕、搖桿，或右半邊畫面 */
  lookDistance = 90
  private lookPath(h: HTMLElement) {
    // hl 從中心右方滑到左方，整條路徑都要落在能轉鏡頭的畫布上。
    const w = innerWidth, count = this.measureControls()
    // 包含放大到 1.5 倍的按壓圈、手掌縮放和抬指位移。窄框縮短示範，不縮按區。
    for (const scale of [1, .8, .65, .5, .4]) {
      const half = Math.min(80, w * .1) * scale
      for (let y = Math.round(innerHeight * .33); y >= this.st + 36 * scale; y -= 2) {
        for (let x = Math.round(w * .58); x >= w * .45 + half; x -= 2) {
          let free = true
          for (let j = 0; j < count; j++) {
            const b = this.controls[j]
            if (x + half + 55 * scale >= b.left && x - half - 36 * scale <= b.right && y + 88 * scale >= b.top && y - 36 * scale <= b.bottom) { free = false; break }
          }
          if (free) { this.lookDistance = Math.min(90, Math.floor(2 * half)); h.style.setProperty('--look', String(scale)); h.style.left = x + 'px'; h.style.top = y + 'px'; return }
        }
      }
    }
    this.lookDistance = Math.min(80, Math.floor(w * .1))
    h.style.setProperty('--look', '.5'); h.style.left = w * .51 + 'px'; h.style.top = this.st + 20 + 'px'
  }
  private showHand(kind: Hand) {
    if (this.cache.hand === kind) return
    this.set('hand', kind, () => {
      const h = this.q('.hand'), b = BTN[kind] && this.root.classList.contains('simple') ? 'b1' : BTN[kind], ord = b === 'b5'; this.root.querySelectorAll('.guide').forEach((e) => e.classList.remove('guide')); this.root.querySelectorAll('.wheel .want').forEach((e) => e.classList.remove('want')); this.root.classList.toggle('demo', ord); if (!kind) { h.className = 'hand'; return }
      if (kind === 'look') this.lookPath(h); else { const r = this.q(b ? '.' + b : '.stick').getBoundingClientRect(); h.style.left = `${r.x + r.width / 2}px`; h.style.top = `${r.y + r.height / 2}px` } if (b) this.q('.' + b).classList.add('guide'); h.style.removeProperty('--gx'); h.style.removeProperty('--gy')
      if (ord) { const item = this.q('[data-ord=' + kind + ']'); item.classList.add('want'); h.style.setProperty('--gx', item.style.left); h.style.setProperty('--gy', item.style.top) }
      h.className = 'hand on h-' + kind + (/^(move|soft|dash)$/.test(kind) ? ' h-way' : '')
    })
  }
  /** 暫停頁的「？」：一個一個示範，三秒換一個，點一下換下一個；全部看完回到暫停頁 */ private reeling = 0
  private wasJump = false
  reel(list: Hand[], done: () => void) {
    let i = -1; const p = this.panel(`<div class="rd">${list.map(() => '<s></s>').join('')}</div>`, 'reel'); this.aim(0); this.wasJump = this.root.classList.contains('jump'); this.root.classList.add('reeling')
    const next = () => { this.drop(this.reeling); if (++i >= list.length) { this.unreel(); done(); return } this.root.querySelectorAll('.btns button').forEach((b) => b.classList.toggle('lock', !b.matches('.b1,.' + (BTN[list[i]] || 'b1')))); p.querySelectorAll('.rd s').forEach((e, n) => e.classList.toggle('on', n <= i)); if (this.root.classList.contains('chorus')) this.root.classList.toggle('jump', list[i] === 'pounce')
      if (this.root.classList.contains('descent')) {
        this.act(list[i] === 'lift' ? 'pounce' : list[i] === 'pounce' ? 'carry' : 'ski')
        this.aim(-Math.PI / 2)
      }
      this.cache.hand = '~'; this.showHand(list[i] === 'post' ? '' : list[i]); this.reeling = this.later(next, 3300) }; p.onpointerdown = (e) => { e.preventDefault(); next() }; next()
  }
  private unreel() { if (!this.reeling) return; this.drop(this.reeling); this.reeling = 0; this.root.classList.remove('reeling'); this.root.classList.toggle('jump', this.wasJump); this.showHand(''); this.cache.ul = ''; this.need(['pause', 'pounce']); this.q('.panel').onpointerdown = null }
  get allowed() { return this.can }
  /** 現在就是要別動，或只是在看，沒有事要做 */ get hushed() { const o = this.cache.obj || ''; return !o || o.startsWith('hush') || o.startsWith('still') }
  /** 已解鎖的按鍵常駐，四秒後只淡化，仍能操作。 */ private can: string[] = []; private seen: Record<string, number> = {}
  unlock(n: string[]) { this.can = n; this.seen = {}; this.cache.ul = ''; this.need(['pause', 'pounce']) }
  need(n: string[]) {
    if (this.reeling) return
    const t = performance.now()
    for (const k of n) this.seen[k] = t
    let mask = 0
    for (let i = 0; i < this.can.length; i++) if (t - (this.seen[this.can[i]] ?? -1e9) < 4000) mask |= 1 << i
    if (this.cache.ul && !this.num('need', mask)) return
    this.nums.need = mask; this.cache.ul = 'on'
    for (const b of this.root.querySelectorAll<HTMLElement>('.btns button')) {
      const index = this.can.indexOf(b.dataset.act!)
      b.classList.toggle('lock', index < 0)
      b.classList.toggle('quiet', index >= 0 && !(mask & (1 << index)))
    }
  }
  /** 剛開始聞的那一下，四周暗下來，一兩秒就退掉；畫面中間的顏色不變 */ sniff(v: boolean) { if (this.num('sn', +v)) this.q('.sniff').classList.toggle('on', v) }
  /** 大按鈕現在是什麼動作 */
  act(kind: Icon, highlight = true) {
    if (kind !== this.cache.act) { this.cache.act = kind; this.q('.b1').innerHTML = ICON[kind] }
    const alt = highlight && kind !== 'pounce'
    if (this.num('alt', +alt)) this.q('.b1').classList.toggle('alt', alt)
  }
  /** 大按鈕：現在按不出來就暗，對手就在嘴邊就亮 */ ready(n: number) { if (this.num('rdy', n)) { const c = this.q('.b1').classList; c.toggle('dull', n === 0); c.toggle('hot', n === 2) } }
  /** 嚎叫鍵：剛嚎過要等一下，先暗著 */ voice(on: boolean) { if (this.num('vc', +on)) this.q('.b4')?.classList.toggle('dull', !on) }
  /** 用熟的群令把字收起來 */ known(a: string[]) { this.set('kn', a.join(), () => this.root.querySelectorAll<HTMLElement>('.wheel [data-ord]').forEach((b) => b.classList.toggle('kn', a.includes(b.dataset.ord!)))) }
  stalkOn(v: boolean) { if (this.num('st', +v)) this.q('.b3')?.classList.toggle('active', v) }
  /** 並肩奔跑時，力氣條會亮起來 */ side(v: boolean) { if (this.num('side', +v)) this.q('.claws').classList.toggle('duo', v) }
  /** 嚎叫對決：圈縮到按鈕邊緣（k=1）就是按下的時刻 */
  duel(k: number | null, res = '') {
    if (res && this.root.classList.contains('chorus')) {
      // 回饋留在剛按的按鈕，不隨下一拍換位或被縮圈蓋掉。
      const b = this.q(this.root.classList.contains('simple')||this.root.classList.contains('jump') ? '.b1' : '.b4')
      b.classList.remove('good', 'miss')
      requestAnimationFrame(() => { if (this.root.classList.contains('chorus')) b.classList.add(res) })
      this.duel(null)
      return
    }
    const r = this.q('.ring'); if (res) { r.className = 'ring ' + res + ' flash'; this.cache.du = res; return } this.set('du', k === null ? '-' : k.toFixed(2), () => { if (k === null) { if (!r.classList.contains('flash')) r.className = 'ring'; return } r.className = 'ring on' + (Math.abs(k - 1) < .09 ? ' hot' : ''); r.querySelector<HTMLElement>('u')!.style.transform = `scale(${(this.root.classList.contains('chorus') ? 1 - .36 * k : Math.max(.6, 1 + (1 - k) * 2.1)).toFixed(3)})` }) }
  private popT = 0
  /** 重播一個 CSS 動畫：下一幀再加回去，不用強迫重排 */
  private again(e: HTMLElement, c: string) { e.classList.remove(c); requestAnimationFrame(() => e.classList.add(c)) }
  pop(t: string) { this.busy = Math.max(this.busy, performance.now() + 1300); const e = this.q('.pop'); e.textContent = t; this.q('.cue').classList.remove('on'); this.again(e, 'on') }
  private toasts: string[] = []
  /** 小通知，一次一則：'@圖示|短字' */
  /** 灰熊正衝過來：右下角不急著用的鈕先淡掉，不擋牠 */ duck(v: boolean) { if (this.num('duck', +v)) this.root.classList.toggle('duck', v) }
  toast(t: string) { if (t === '@book' && this.toasts.includes(t)) return; this.toasts.push(t); if (this.popT) return; const next = () => { if (this.toasts.length && performance.now() < this.busy) { this.popT = this.later(next, 300); return } const m = this.toasts.shift(), e = this.q('.toast'); if (!m) { this.popT = 0; return } const [a, w] = m.split('|'); e.innerHTML = art(a) + (w ? `<b>${w}</b>` : ''); e.classList.toggle('solo', !w); e.classList.add('on'); this.popT = this.later(() => { e.classList.remove('on'); this.popT = this.later(next, 450) }, w ? 2600 : 1100) }; next() }
  tags(html: string) { const e = this.q('.tags'); e.innerHTML = html; return e }
  /** 正在對峙：大字也讓到下面 */ foe(v: boolean) { if (this.num('foe', +v)) this.root.classList.toggle('foe', v) }
  cine(on: boolean) { this.root.classList.toggle('cinema', on); if (!on && this.live) this.tease(false) }
  /** 開場過場時就先把搖桿和手擺出來 */ live = false
  tease(on: boolean) { this.live = on; this.root.classList.toggle('live', on); if (on) this.aim(0) }
  fade(to: number, sec = .8, col = '#05080d') { const f = this.q('.fade'); f.style.background = col; f.style.transition = `opacity ${sec}s`; f.style.opacity = String(to); f.style.pointerEvents = 'none'; return new Promise<void>((r) => this.later(r, sec * 1000)) }
  panel(html: string, cls = ''): HTMLElement { this.letGo(); this.unreel(); for (const k of ['.cue', '.pop']) this.q(k).classList.remove('on'); const p = this.q('.panel'); p.className = 'panel on ' + cls; p.innerHTML = html; this.root.classList.toggle('covered', /^dim/.test(cls)); return p }
  closePanel() { this.letGo(); this.unreel(); this.root.classList.remove('covered'); const p = this.q('.panel'); p.className = 'panel'; p.innerHTML = '' }
}
