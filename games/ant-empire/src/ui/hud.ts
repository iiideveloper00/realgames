import * as THREE from 'three'
import { I } from './icons'
import { Input } from './input'

const el = (cls: string, html = '', tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e }
export class Hud {
  root = document.getElementById('ui')!; input: Input; b: Record<string, HTMLElement> = {}; private toastT = 0; private noteT = 0; private subT = 0; private notes: [string, string][] = []; private beatEl: HTMLElement; private comboEl: HTMLElement; private comboT = 0; private v = new THREE.Vector3(); private hintKey = ''; private loadEl: HTMLElement; private markEl: HTMLElement; private hp: SVGCircleElement; private last = ''
  constructor() {
    this.root.innerHTML = `
    <div class="stick"><i></i></div>
    <div class="hud">
      <div class="goal"><b></b><em></em></div>
      <div class="colony"><span data-s="food">${I.food}<em>0</em></span><span data-s="worker">${I.ant}<em>0</em></span><span data-s="soldier">${I.soldier}<em>0</em></span></div>
      <button class="btn small pause" aria-label="暫停">${I.pause}</button>
      <div class="acts">
        <button class="btn drop" aria-label="鬆手">${I.drop}</button>
        <button class="btn rally" aria-label="召集"><em class="n"></em>${I.rally}</button>
        <button class="btn phero" aria-label="費洛蒙">${I.phero}</button>
        <button class="btn bite" aria-label="咬"><i class="beat"></i><b class="combo"></b><svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><circle class="v" cx="50" cy="50" r="47" pathLength="100"/></svg>${I.jaw}</button>
      </div>
      <button class="btn enter" aria-label="進巢">${I.nest}</button>
      <div class="mark"><i></i><span></span></div>
      <div class="load"><div class="pips"></div><span></span></div>
      <div class="gest"><i class="gs"><u></u></i><div class="gh">${I.hand}</div></div>
      <div class="struggle"><i><u></u></i></div>
    </div>
    <div class="toast"><b></b><em></em></div><div class="note"><b></b><span></span></div><div class="sub"><b></b><span></span></div><div class="banner"><b></b><h2></h2></div>`
    const q = (s: string) => this.root.querySelector(s) as HTMLElement
    this.input = new Input(document.body, { base: q('.stick'), knob: q('.stick i') }); for (const k of ['drop', 'rally', 'phero', 'bite']) { this.b[k] = q('.' + k); this.input.bind(this.b[k], k) } this.input.bind(q('.pause'), 'pause'); this.b.enter = q('.enter'); this.b.hud = q('.hud'); this.b.goal = q('.goal'); this.b.toast = q('.toast'); this.b.banner = q('.banner'); this.b.gest = q('.gest'); this.b.struggle = q('.struggle'); this.markEl = this.b.mark = q('.mark'); this.loadEl = q('.load'); this.hp = this.root.querySelector('.ring .v')!
    this.b.pause = q('.pause'); this.b.note = q('.note'); this.b.sub = q('.sub'); this.beatEl = q('.beat'); this.comboEl = q('.combo')
  }
  /** 換按鈕上的圖：放下、鬆口、搭橋、拔河、進巢 */
  icon(k: string, n: string) { const e = this.b[k]; if (e.dataset.i === n) return; e.dataset.i = n; const m: Record<string, string> = { put: I.drop, leap: I.down, open: I.open, bridge: I.bridge, unbridge: I.bridge + I.no, jaw: I.jaw, heave: I.heave, rally: I.rally, nest: I.nest, done: I.nest + I.ok }; e.querySelectorAll('svg:not(.ring)').forEach((x) => x.remove()); e.insertAdjacentHTML('beforeend', m[n]); e.classList.toggle('duo', n === 'unbridge' || n === 'done') }
  /** 召集按鈕上的小數字：跟著你的同伴 */
  count(n: number) { const e = this.b.rally.querySelector('.n')!, t = n ? String(n) : ''; if (e.textContent !== t) e.textContent = t }
  /** 左側小通知：標本、聚落升級；一次一則 */
  note(icon: string, d: string) { this.notes.push([icon, d]) }
  /** 換關：上一關等著出現的、正在出現的通知全部收掉 */
  clearNotes() { this.calm = true; this.b.note.querySelector('span')!.textContent = ''; this.notes = []; this.shown = null; this.noteT = 0; this.b.note.classList.remove('on'); this.b.toast.className = 'toast'; this.toastT = 0 }
  /** 有危險的時候：小通知先收起來，等安全了再給 */
  quiet = false; private calm = true; private shown: [string, string] | null = null
  /** 台詞字幕 */
  say(who: string, text: string) { const e = this.b.sub; e.classList.toggle('on', !!text); if (text) { e.querySelector('b')!.textContent = who; e.querySelector('span')!.textContent = text; this.subT = 2.2 + text.length * 0.16 } else this.subT = 0 }
  beatOn(v: boolean) { this.b.bite.classList.toggle('beating', v); this.comboEl.classList.remove('on') }
  /** 1＝正在拍點上 */
  beatAt(v: number) { this.beatEl.style.transform = `scale(${(1.9 - 0.9 * v).toFixed(3)})`; this.beatEl.style.opacity = (0.2 + 0.8 * v).toFixed(2); this.beatEl.classList.toggle('hot', v > 0.62) }
  beat(n: number, ok: boolean) { const e = this.comboEl; e.textContent = ok ? `×${n}` : '×0'; e.className = 'combo'; void e.offsetWidth; e.className = 'combo on' + (ok ? '' : ' miss'); this.comboT = 0.9 }
  /** 載入時先把所有會跳出來的介面淡到看不見地畫一次。不然第一次出現的那一格，瀏覽器要停下來準備 0.1～0.5 秒 */
  warm(v: boolean) {
    if (!v) { this.root.classList.add('cold'); requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.remove('cold'))) } /* 收掉時不要滑出去給人看到 */ this.root.classList.toggle('warm', v); const p = (s: string) => `<img class="pic" src="pic/${s}.webp" alt="">`
    if (v) { this.goal(p('seed') + I.to + I.nest, '12'); this.toast(p('crumb') + '<img class="pic" style="filter:brightness(0)" src="pic/dew.webp" alt="">' + I.ant, '+2', 'good', 9); this.banner(I.star.repeat(3), '螞蟻', 9); this.b.note.querySelector('b')!.innerHTML = p('crumb'); this.b.note.querySelector('span')!.textContent = '螞蟻'; this.count(12); this.icon('bite', 'nest'); this.gesture('bite'); this.markEl.querySelector('span')!.innerHTML = p('seed'); this.loadEl.querySelector('.pips')!.innerHTML = '<i class="f"></i><i></i><b>+1</b>'; this.comboEl.textContent = '×2' }
    else { this.goal('', ''); this.clearNotes(); clearTimeout(this.bt); this.b.banner.classList.remove('on'); this.count(0); this.icon('bite', 'jaw'); this.gesture(''); this.markI = '?'; this.markEl.style.opacity = this.loadEl.style.opacity = '0'; this.comboEl.textContent = '' }
  }
  show(v: boolean) { this.b.hud.classList.toggle('on', v); this.end(false) }
  /** 過關那一刻：收起所有按鈕，只留星星 */
  end(v: boolean) { this.b.hud.classList.toggle('fin', v) }
  /** 左上目標：圖＋數字。圖換了才跳一下，數字換了只改數字 */
  goal(icon: string, val = '', hot = false) { const e = this.b.goal, k = icon + '|' + val; e.classList.toggle('hot', hot); if (k === this.last) return; const same = this.last.startsWith(icon + '|'); this.last = k; e.querySelector('em')!.innerHTML = val; if (same) return; e.querySelector('b')!.innerHTML = icon; e.classList.toggle('none', !icon); e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') }
  toast(icon: string, val = '', kind = '', sec = 1.8) { const e = this.b.toast; e.querySelector('b')!.innerHTML = icon; e.querySelector('em')!.textContent = val; e.className = 'toast ' + kind; void e.offsetWidth; e.className = 'toast on ' + kind; this.toastT = sec }
  banner(icon: string, big = '', sec = 2) { const e = this.b.banner; e.querySelector('b')!.innerHTML = icon; e.querySelector('h2')!.textContent = big; e.classList.add('on'); clearTimeout(this.bt); this.bt = window.setTimeout(() => e.classList.remove('on'), sec * 1000) }
  private bt = 0
  hurt() { this.b.hud.classList.remove('hit'); void this.b.hud.offsetWidth; this.b.hud.classList.add('hit') }
  /** 手勢示範：stick／look／bite／phero／rally／drop／dodge，該按的按鈕會發亮 */
  gesture(k: string) { if (k === this.hintKey) return; if (k || this.hintKey) this.b.gest.className = `gest${k ? ' on' : ''} g-${k || this.hintKey}` /* 淡出時留在原地 */; this.hintKey = k; for (const n of ['bite', 'phero', 'rally', 'drop']) this.b[n].classList.toggle('glow', n === k) }
  struggle(v: number) { this.b.struggle.classList.toggle('on', v >= 0); if (v >= 0) (this.b.struggle.querySelector('u') as HTMLElement).style.width = (1 - v) * 100 + '%' }
  stats(o: { food: number; worker: string; soldier: number; hp: number }) { const s = (k: string, v: string | number) => { const e = this.root.querySelector(`[data-s=${k}] em`)!; if (e.textContent !== String(v)) { e.textContent = String(v); const p = e.parentElement!; p.classList.remove('pop'); if (this.calm) return; /* 剛進關卡的數字不是「變多了」，不用彈 */ void p.offsetWidth; p.classList.add('pop') } }; s('food', o.food); s('worker', o.worker); s('soldier', o.soldier); (this.root.querySelector('[data-s=soldier]') as HTMLElement).style.display = o.soldier ? '' : 'none'; this.hp.style.strokeDashoffset = String(100 - o.hp); this.hp.style.stroke = o.hp < 35 ? '#ff6a45' : '#ffcf7a'; this.calm = false }
  update(dt: number) { if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) this.b.toast.className = 'toast' } if (this.subT > 0 && (this.subT -= dt) <= 0) this.b.sub.classList.remove('on'); if (this.comboT > 0 && (this.comboT -= dt) <= 0) this.comboEl.classList.remove('on')
    const hush = this.quiet || this.b.goal.classList.contains('hot'); if (hush) { if (this.shown && this.noteT > 1.4) this.notes.unshift(this.shown); this.shown = null; this.b.note.classList.remove('on'); this.noteT = 0.4 } // 安全之後約一秒才出現
    this.noteT -= dt; if (this.noteT < 0 && this.noteT > -1e8) { this.b.note.classList.remove('on'); if (this.noteT < -0.5 && this.notes.length && !hush) { const [t, d] = (this.shown = this.notes.shift()!); this.b.note.querySelector('b')!.innerHTML = t; this.b.note.querySelector('span')!.textContent = d; this.b.note.classList.add('on'); this.noteT = 3.6 } } }
  private project(p: THREE.Vector3, cam: THREE.Camera) { this.v.copy(p).project(cam); const back = this.v.z > 1; let x = (this.v.x * 0.5 + 0.5) * innerWidth, y = (-this.v.y * 0.5 + 0.5) * innerHeight; if (back) { x = innerWidth - x; y = innerHeight - 70 } return { x, y, back } }
  /** 左下角留給拇指：畫面上的標記碰到搖桿就往上移，上面沒位置就移到右邊 */
  private clear(x: number, y: number, half: number, top: number) { const s = this.input.hold ?? { x: Math.max(innerWidth * 0.17, 104), y: innerHeight - 126 }, live = !!this.input.hold; if (Math.abs(x - s.x) > 74 + half || y < s.y - 116) return [0, 0]; return s.y - 118 >= top || !live ? [0, Math.max(top, s.y - 118) - y] : [s.x + 78 + half - x, 0] }
  private mv = [0, 0]; private lv = [0, 0]
  private markI = '?'
  marker(p: THREE.Vector3 | null | undefined, cam: THREE.Camera, d: number, icon = '') {
    if (p === undefined) return; const e = this.markEl; if (!p || d < 9) { e.style.opacity = '0'; return } const s = this.project(p, cam), mx = 86, x0 = s.back ? (s.x < innerWidth / 2 ? mx : innerWidth - mx) : Math.min(innerWidth - mx, Math.max(mx, s.x)), low = x0 > innerWidth - 250 ? innerHeight * 0.29 : x0 > innerWidth - 390 ? innerHeight * 0.4 : innerHeight - 96, top = x0 < 250 ? Math.min(190, innerHeight * 0.5) : 92, y0 = Math.min(low, Math.max(top, s.back ? innerHeight * 0.4 : s.y)), c = this.clear(x0, y0, 36, top), M = this.mv; M[0] += (c[0] - M[0]) * 0.25; M[1] += (c[1] - M[1]) * 0.25; const x = x0 + M[0], y = y0 + M[1], off = s.back || x !== s.x || y !== s.y; e.style.opacity = '1'; e.style.transform = `translate(${x}px,${y}px)`; e.classList.toggle('off', off); const a = !off ? 90 : s.back ? (x < innerWidth / 2 ? 180 : 0) : (Math.atan2(s.y - y, s.x - x) * 180) / Math.PI; (e.firstElementChild as HTMLElement).style.transform = `rotate(${a.toFixed(0)}deg)`; if (icon !== this.markI) { this.markI = icon; e.querySelector('span')!.innerHTML = icon || I.mark }
  }
  load(p: THREE.Vector3 | null, cam: THREE.Camera, n = 0, need = 0, icon = '') { const e = this.loadEl; if (!p) { e.style.opacity = '0'; return } const s = this.project(p, cam); if (s.back) { e.style.opacity = '0'; return } e.style.opacity = '1'; const x = Math.min(innerWidth - 110, Math.max(110, s.x)), y = Math.min(innerHeight - 110, Math.max(innerHeight * 0.3 + 14, s.y)), c = this.clear(x, y + 46, 60, innerHeight * 0.3 + 60), M = this.lv; M[0] += (c[0] - M[0]) * 0.25; M[1] += (c[1] - M[1]) * 0.25; e.style.transform = `translate(${x + M[0]}px,${y + M[1]}px)`; const h = Array.from({ length: need }, (_, i) => `<i class="${i < n ? 'f' : ''}"></i>`).join('') + (n > need ? `<b>+${n - need}</b>` : ''); const P = e.querySelector('.pips')!; if (P.innerHTML !== h) P.innerHTML = h; const I2 = e.querySelector('span')!; if (I2.innerHTML !== icon && this.loadI !== icon) { this.loadI = icon; I2.innerHTML = icon } }
  private loadI = ''
}
export { el }
