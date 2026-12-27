// 遊戲中介面：能用圖示、手勢、光圈、聲音說的就不寫字。畫面上的字只剩動作鈕與兩三個字的警告。
import { view } from './screen.ts'
import { I } from './icons.ts'
import type { Input } from './input.ts'
import type { PerspectiveCamera, Vector3 } from 'three'
export const $ = (h: string) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild as HTMLElement }
export const ring = (r: number, w: number, c: string) => `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="${w}"/><circle class="v" cx="50" cy="50" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100"/></svg>`
export interface Pin { x: number; y: number; icon: string; life: number; off: boolean; a: number; /** 標記大小（最急的放大、其他縮小） */ k?: number; /** 世界座標：點標記時走過去用 */ wx: number; wy: number; wz: number; sel?: boolean; /** 現在要去的就是這個：放大、底下有箭頭、上下跳 */ main?: boolean }
/** 世界座標 → 畫面上的標記；看不到就貼在邊緣、箭頭指過去。life<0 是目的地（橘色實心） */
export function pinOf(cam: PerspectiveCamera, v: Vector3, icon: string, life = -1): Pin { const W = view.w, H = view.h, wx = v.x, wy = v.y, wz = v.z; v.applyMatrix4(cam.matrixWorldInverse); const back = v.z > -0.1; v.applyMatrix4(cam.projectionMatrix); let x = back ? -v.x : v.x, y = back ? -v.y : v.y; /* 左邊緣中間是主頁把手，標記不壓上去 */ const off = back || x < -0.78 || x > 0.8 || y < -0.8 || y > 0.72; if (off) { const m = Math.max(Math.abs(x) / (x > 0 ? 0.5 : 0.62), Math.abs(y) / 0.6, 0.001); if (m > 1 || back) { x /= m; y /= m } } const X = (x * 0.5 + 0.5) * W; let Y = (0.5 - y * 0.5) * H; /* 指向背後的標記不蓋在搖桿上 */ if (off && X < Math.max(98, W * 0.17) + 96) Y = Math.min(Y, H - 182); return { x: X, y: Y, icon, life, off, a: Math.atan2(x * W, y * H), wx, wy, wz } }
/** 疊在一起的標記排開，手指按得準：先往右，離本來的位置太遠或超出畫面就換一列。每顆只試五列、各掃一次，一定會結束 */
export const GAP = 52
const ROW = [0, -46, 46, -92, 92, -138, -184], byX = (a: Pin, b: Pin) => a.x - b.x
/** 一塊按鈕佔的地方：左、上、右、下 */ export type Box = readonly [number, number, number, number]
/** 標記的圓半徑 17，再留一點縫 */ const PAD = 21
/** 標記壓在按鈕底下就點不到：B 裡的按鈕連邊緣都要讓開 */
export function spread(l: Pin[], W = view.w, H = view.h, B: readonly Box[] = []) {
  [...l].sort(byX).forEach((p, n, o) => { const x0 = p.x, y0 = p.y, D = o.slice(0, n).sort(byX), R = W - 28; let bx = x0, by = y0, bd = 1e9
    for (const r of ROW) { const y = y0 + r; if (r && (y < 30 || y > H - 30)) continue; const K = B.filter((b) => y > b[1] - PAD && y < b[3] + PAD), /* 往一個方向挪到沒東西擋；每挪一次至少跨過一樣，一定會停 */ run = (x: number, s: 1 | -1) => { for (let k = 0; k < 24; k++) { let t = x; for (const q of D) if (Math.abs(q.y - y) < 44 && Math.abs(t - q.x) < GAP) t = q.x + s * GAP; for (const b of K) if (t > b[0] - PAD && t < b[2] + PAD) t = s > 0 ? b[2] + PAD : b[0] - PAD; if (t === x) break; x = t } return x }
      let x = run(Math.min(x0, R), 1); if (x > R) x = run(R, -1); if (x < 28) continue
      const d = Math.abs(x - x0) + (K.length && r ? Math.abs(r) * 0.3 : 0); if (d < bd - 20) { bd = d; bx = x; by = y } if (bd <= GAP) break } p.x = bx; p.y = by }) }
/** 標記外圈：剩多少時間 */
export const lifeRing = (l: number) => `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="9"/><circle cx="50" cy="50" r="45" fill="none" stroke="${l < 0.35 ? '#ff5a36' : '#7fd6a0'}" stroke-width="9" pathLength="100" stroke-dasharray="${Math.max(2, Math.min(100, l * 100)).toFixed(0)} 100"/></svg>`
export interface Act { id: string; icon: string; label: string; hold?: boolean }
export interface VicIcon { id: string; icon: string; state: 'unknown' | 'seen' | 'carried' | 'safe' | 'lost'; life: number; bonus: boolean }
let pressed = -1e9
/** 按鈕：放開手指就算，不靠瀏覽器的 click——左手還按著搖桿時，第二根手指不會產生 click */
export function press(b: HTMLElement, f: () => void) {
  let id = -1, x = 0, y = 0; b.addEventListener('pointerdown', (e) => { id = e.pointerId; x = e.clientX; y = e.clientY; b.classList.add('on') }); const off = () => { id = -1; b.classList.remove('on') }
  b.addEventListener('pointerup', (e) => { if (e.pointerId !== id) return; off(); if ((b as HTMLButtonElement).disabled || Math.hypot(e.clientX - x, e.clientY - y) > 40) return; e.stopPropagation(); pressed = performance.now(); f() }); b.addEventListener('pointercancel', off)
  b.addEventListener('touchend', (e) => { if (e.cancelable) e.preventDefault() }, { passive: false }); b.addEventListener('click', (e) => { e.stopPropagation(); if (performance.now() - pressed > 500 && !(b as HTMLButtonElement).disabled) f() }) }
/** 按住 0.6 秒才算（重來、離開）：外圈跑滿就生效，提早放開什麼都不會發生，只讓字閃一下 */
export const HOLD = 600
export function holdPress(b: HTMLElement, f: () => void, tick?: () => void) {
  let id = -1, t = 0, x = 0, y = 0; const off = (hint = false) => { if (id < 0) return; id = -1; clearTimeout(t); b.classList.remove('hold'); if (hint) { b.classList.remove('hint'); void b.offsetWidth; b.classList.add('hint') } }
  b.addEventListener('pointerdown', (e) => { if (id >= 0) return; e.stopPropagation(); id = e.pointerId; x = e.clientX; y = e.clientY; b.classList.remove('hint'); b.classList.add('hold'); tick?.(); t = window.setTimeout(() => { if (!b.isConnected) return; off(); buzz(20); f() }, HOLD) })
  b.addEventListener('pointermove', (e) => { if (e.pointerId === id && Math.hypot(e.clientX - x, e.clientY - y) > 44) off() }); b.addEventListener('pointerup', (e) => { if (e.pointerId === id) off(true) }); for (const k of ['pointercancel', 'lostpointercapture'] as const) b.addEventListener(k, (e) => { if (e.pointerId === id) off() })
  b.addEventListener('touchend', (e) => { if (e.cancelable) e.preventDefault() }, { passive: false }); /* 按到一半，外面叫停：這一次不算 */ b.addEventListener('cancelhold', () => { kt = 0; off() }); /* 鍵盤操作：一直按著才會連續觸發 */ let kt = 0; b.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if (!e.repeat) kt = performance.now(); else if (kt && performance.now() - kt > HOLD) { kt = 0; f() } }) }
/** 手機輕震一下（沒有震動功能就略過） */
export const buzz = (ms: number | number[]) => { try { navigator.vibrate?.(ms) } catch { /* 桌面 */ } }
export class Hud {
  el: HTMLElement; private q: Record<string, HTMLElement> = {}; private last: Record<string, string> = {}; private radioT = 0; private bigT = 0; private cryT = 0; private queue: [string, number][] = []; onRadio: () => void = () => {}
  constructor(root: HTMLElement, input: Input, pause: () => void) {
    const ic = (n: string) => `<span class="ic">${I[n]}</span>`
    this.el = $(`<div class="hud"><div class="cross"></div><div class="cry"><i></i><i></i></div><div class="obj"><div class="goal"></div><div class="vics"></div></div><div class="radio"><span></span></div><div class="big"></div><div class="count"></div>
    <div class="gauges"><div class="gz air">${ic('air')}<div class="bar"><i></i></div><span></span></div><div class="gz heat">${ic('heat')}<div class="bar"><i></i></div></div></div>
    <div class="ctx"><button class="a1"><u></u>${ic('hand')}<span class="t"></span></button><button class="a2 sec">${ic('hand')}<span class="t"></span></button></div>
    <div class="btns"><button class="rb spray" aria-label="噴水">${ring(47, 4, '#a9d8ea')}${ic('straight')}</button><button class="rb fogb" aria-label="切換水霧">${ic('fog')}</button><button class="rb crb" aria-label="蹲低">${ic('crouch')}</button><button class="rb ticb" aria-label="熱像儀">${ic('tic')}</button></div>
    <button class="pausebtn" aria-label="暫停">${I.pause}</button></div>`)
    root.append(this.el); for (const [k, s] of Object.entries({ goal: '.goal', vics: '.vics', radio: '.radio', txt: '.radio span', big: '.big', count: '.count', air: '.air', airb: '.air .bar i', airt: '.air>span:last-child', heat: '.heat', heatb: '.heat .bar i', a1: '.a1', a2: '.a2', prog: '.a1 u', spray: '.spray', press: '.spray .v', sic: '.spray .ic', fog: '.fogb', fogi: '.fogb .ic', cr: '.crb', cri: '.crb .ic', tic: '.ticb', cry: '.cry', cross: '.cross', btns: '.btns' })) this.q[k] = this.el.querySelector(s) as HTMLElement
    const Q = this.q; input.button(Q.spray, 'sprayd', { aim: true, hold: 'spray' }); input.button(Q.fog, 'fog'); input.button(Q.cr, 'crouch'); input.button(Q.tic, 'tic'); input.button(Q.a1, 'act', { hold: 'act', aim: true }); input.button(Q.a2, 'act2'); const p = this.el.querySelector('.pausebtn') as HTMLElement; press(p, pause); Q.a1.style.display = Q.a2.style.display = 'none'
  }
  private set(k: string, v: string, f: (v: string) => void) { if (this.last[k] === v) return; this.last[k] = v; f(v) }
  show(v: boolean) { this.el.classList.toggle('show', v) }
  /** 畫面上按得到的鈕佔哪裡：標記要讓開。只有換鈕、換視窗大小時才重量，每格去量會逼瀏覽器重排版 */ private box: Box[] | null = null; private boxW = 0; private boxH = 0
  boxes(): Box[] { if (this.box && this.boxW === view.w && this.boxH === view.h) return this.box; this.boxW = view.w; this.boxH = view.h; /* 用排版的位置，不受跳出來那一下的縮放動畫影響 */ return (this.box = [...this.el.querySelectorAll('button')].filter((b) => b.offsetWidth > 0).map((b) => { let x = 0, y = 0; for (let e: HTMLElement | null = b; e && e !== this.el; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop } return [x, y, x + b.offsetWidth, y + b.offsetHeight] as const })) }
  /** 教學要指的鈕還藏著：先叫它出來 */ reveal(k: 'cr' | 'fog' | 'tic') { this.have(k, true) }
  reset() { this.box = null; this.prior = ''; this.pins([]); this.shownB = {}; for (const k of ['cr', 'fog', 'tic']) { this.q[k].style.visibility = ''; this.q[k].classList.remove('pop'); delete this.last['hv' + k] } this.queue = []; this.radioT = this.bigT = 0; this.q.radio.classList.remove('show'); this.q.big.classList.remove('show'); this.count(-1); this.goal(''); for (const k of ['cr', 'fog', 'tic', 'spray', 'a1'] as const) this.glow(k, false); this.acts([]) }
  /** 現在該做什麼：一個圖示；k 是剩餘比例（例如還沒滅的火） */
  goal(icon: string, k = 1) { this.set('goal', icon + Math.round(k * 30), () => { this.q.goal.style.display = icon ? '' : 'none'; if (icon) this.q.goal.innerHTML = I[icon] + (k < 1 ? `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#ff8a2b" stroke-width="8" pathLength="100" stroke-dasharray="${Math.max(2, k * 100)} 100"/></svg>` : '') }) }
  private shownB: Record<string, number> = {}
  /** 用得到才出現的按鈕；出現過就留著 */
  have(k: 'cr' | 'fog' | 'tic', on: boolean) { if (on) this.shownB[k] = 1; this.set('hv' + k, this.shownB[k] ? '1' : '', (v) => { this.q[k].style.visibility = v ? '' : 'hidden'; this.q[k].classList.toggle('pop', !!v) }) }
  /** 該按哪顆就讓哪顆發光，不用文字講 */
  glow(k: 'cr' | 'fog' | 'tic' | 'spray' | 'a1', on: boolean) { this.set('gl' + k, on ? '1' : '', (v) => this.q[k].classList.toggle('glow', !!v)) }
  private vk = 0
  /** 受困者圖示一秒更新十次就夠：這一格要不要更新（先問，才不用每格排名單） */ get due() { return !(this.vk++ % 6) }
  vics(l: VicIcon[]) { this.set('vics', JSON.stringify(l.map((v) => [v.id, v.state, Math.round(v.life * 20)])), () => { this.q.vics.innerHTML = l.map((v) => { const c = v.life > 0.5 ? '#7fd6a0' : v.life > 0.25 ? '#ffc24a' : '#ff4a2e'; return `<div class="vic ${v.state} ${v.bonus ? 'bonus' : ''}">${v.state === 'safe' ? I.check : I[v.icon]}${v.state === 'seen' || v.state === 'carried' ? `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="${c}" stroke-width="8" pathLength="100" stroke-dasharray="${Math.max(2, v.life * 100)} 100"/></svg>` : ''}</div>` }).join('') }) }
  /** 對白字幕：一次一句、十個字左右 */
  radio(txt: string, s = Math.max(1.8, txt.length * 0.17), now = false) { if (now) { this.queue = []; this.radioT = 0 } this.queue.push([txt, s]); if (this.queue.length > 3) this.queue.shift() }
  big(a: string, warn = false, s = 1.4) { this.q.big.className = 'big show' + (warn ? ' warn' : ''); this.q.big.textContent = a; this.bigT = s }
  gauges(air: number, sec: number, heat: number, press: number) { this.set('air', String(Math.round(air * 100)), () => { this.q.airb.style.transform = `scaleX(${air})`; this.q.air.classList.toggle('low', air < 0.2) }); this.set('airt', air < 0.25 && sec > 0 ? `${(sec / 60) | 0}:${String((sec | 0) % 60).padStart(2, '0')}` : '', (v) => (this.q.airt.textContent = v)); this.set('heat', String(Math.round(heat * 60)), () => { this.q.heatb.style.transform = `scaleX(${Math.min(1, heat)})`; this.q.heat.classList.toggle('low', heat > 0.7) }); this.set('press', String(Math.round(press * 100)), (v) => (this.q.press as unknown as SVGElement).setAttribute('stroke-dasharray', `${v} 100`)) }
  acts(l: Act[]) { for (const [i, k] of [[0, 'a1'], [1, 'a2']] as const) { const a = l[i]; this.set(k, a ? a.id + a.label : '', () => { const b = this.q[k]; b.style.display = a ? '' : 'none'; if (a) { (b.querySelector('.ic') as HTMLElement).innerHTML = I[a.icon]; (b.querySelector('.t') as HTMLElement).textContent = a.label } this.box = null }) } }
  /** 噴中火：準心亮一下、撐開一圈 */
  hit(on: boolean) { if (on) this.good++; this.set('hit', on ? '1' : '', (v) => this.q.cross.classList.toggle('hit', !!v)) }
  /** 先去哪裡：臨時插到最前面（例如火在眼前、水帶卻在地上） */ prior = ''
  private shown: Pin[] = []; private selX = 1e9; private selY = 0; private selZ = 0
  good = 0
  /** 沒進展時幫玩家挑一個目標：先處理手上的事，再挑最近的人 */
  suggest(): Pin | null { for (const k of [this.prior, 'ambu', 'out', 'truck', 'fan', 'hook', 'winch', 'valve', 'pumpT', 'wave', 'siphon', 'cord', 'foam', 'lid', 'heat', 'cutter', 'door', 'child', 'person', 'paw', 'hose']) { const L = this.shown.filter((q) => q.icon === k); if (L.length) return L.sort((a, b) => a.life - b.life)[0] } return null }
  /** 畫面上有沒有這種標記；有好幾個就挑最急的（油罐那個有倒數） */ find(icon: string): Pin | null { let b: Pin | null = null; for (const q of this.shown) if (q.icon === icon && (!b || (q.life >= 0 ? q.life - 9 : 0) < (b.life >= 0 ? b.life - 9 : 0))) b = q; return b }
  nudge(on: boolean) { this.set('nudge', on ? '1' : '', (v) => this.el.classList.toggle('nudge', !!v)) }
  /** 點到哪個標記（手指粗，半徑放寬到 42 像素） */
  pick(x: number, y: number): Pin | null { let b: Pin | null = null, bd = 42; for (const q of this.shown) { const d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; b = q } } return b }
  select(p: Pin | null) { this.selX = p ? p.wx : 1e9; this.selY = p?.wy ?? 0; this.selZ = p?.wz ?? 0 }
  private pinE: { e: HTMLElement; k: string }[] = []
  /** 窗口求救標記：在畫面上的位置（像素）；off = 在畫面外，箭頭指過去的角度 a */
  pins(l: Pin[]) {
    this.shown = l; for (const q of l) q.sel = Math.hypot(q.wx - this.selX, q.wy - this.selY, q.wz - this.selZ) < 0.9
    spread(l, view.w, view.h, this.boxes()) // 標記不疊在一起，也不躲在按鈕底下
    const M = this.suggest(); for (const q of l) q.main = q === M
    while (this.pinE.length < l.length) { const e = $('<div class="pin"><b></b><i></i></div>'); this.el.prepend(e); this.pinE.push({ e, k: '' }) }
    this.pinE.forEach((p, i) => { const q = l[i]; if (!q) { if (p.k) { p.k = ''; p.e.style.display = 'none' } return } const k = `${q.icon}${Math.round(q.life * 12)}${q.off}${q.sel}${q.main}${q.k ?? 1}`; if (k !== p.k) { p.k = k; p.e.style.display = ''; p.e.className = 'pin' + (q.off ? ' off' : '') + (q.life < 0 ? ' go' : q.life < 0.35 ? ' hot' : '') + (q.sel ? ' sel' : '') + (q.main ? ' main' : '') + (q.icon === 'dot' ? ' dot' : ''); if (!q.off) (p.e.lastChild as HTMLElement).style.transform = q.main ? 'rotate(3.1416rad)' : ''; (p.e.firstChild as HTMLElement).innerHTML = I[q.icon] + (q.life < 0 || q.icon === 'dot' ? '' : lifeRing(q.life)); p.e.style.setProperty('--k', String(q.k ?? 1)); p.e.style.zIndex = (q.k ?? 1) > 1 ? '1' : '' } p.e.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`; if (q.off) (p.e.lastChild as HTMLElement).style.transform = `rotate(${q.a.toFixed(2)}rad)` }) }
  /** hot＝鋼索太緊：鈕上的底色轉紅 */
  progress(v: number, hot = false) { this.set('prog', String(Math.round(v * 50)), () => (this.q.prog.style.transform = `scaleX(${v.toFixed(2)})`)); this.set('proh', hot ? '1' : '', (q) => this.q.a1.classList.toggle('hot', !!q)) }
  mode(fog: boolean, crouch: boolean, tic: boolean, hands: boolean, alt = 'fog') { this.set('fog', fog + alt, () => { this.q.sic.innerHTML = fog ? I[alt] : I.straight; this.q.fogi.innerHTML = fog ? I.straight : I[alt] }); this.set('cr', String(crouch), () => { this.q.cri.innerHTML = crouch ? I.stand : I.crouch; this.q.cr.classList.toggle('tg', crouch) }); this.set('tic', String(tic), () => this.q.tic.classList.toggle('tg', tic)); this.set('hands', String(hands), () => { this.q.spray.style.opacity = this.q.fog.style.opacity = hands ? '1' : '.25'; this.q.cross.style.display = hands ? '' : 'none' }) }
  cry(a: number, s = 1.3) { this.q.cry.style.transform = `rotate(${a}rad)`; this.q.cry.style.opacity = '1'; this.cryT = s }
  count(s: number) { this.set('count', s < 0 ? '' : s.toFixed(0), (v) => { this.q.count.style.display = v ? 'block' : 'none'; this.q.count.textContent = v }) }
  update(dt: number) { if ((this.radioT -= dt) <= 0) { const n = this.queue.shift(); if (n) { this.q.txt.textContent = n[0]; this.q.radio.classList.add('show'); this.radioT = n[1]; this.onRadio() } else this.q.radio.classList.remove('show') } if (this.bigT > 0 && (this.bigT -= dt) <= 0) this.q.big.classList.remove('show'); if (this.cryT > 0 && (this.cryT -= dt) <= 0) this.q.cry.style.opacity = '0' }
}
