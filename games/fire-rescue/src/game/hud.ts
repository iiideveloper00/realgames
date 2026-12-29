// 遊戲中介面：能用圖示、手勢、光圈、聲音說的就不寫字。畫面上的字只剩動作鈕與兩三個字的警告。
import { buttons, layout, view } from './screen.ts'
import { I } from './icons.ts'
import type { Input } from './input.ts'
import type { PerspectiveCamera, Vector3 } from 'three'
export const $ = (h: string) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild as HTMLElement }
export const ring = (r: number, w: number, c: string) => `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="${w}"/><circle class="v" cx="50" cy="50" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100"/></svg>`
export interface Pin { goalId?:string; x: number; y: number; icon: string; life: number; off: boolean; a: number; /** 標記大小（最急的放大、其他縮小） */ k?: number; /** 世界座標：點標記時走過去用 */ wx: number; wy: number; wz: number; sel?: boolean; /** 現在要去的就是這個：放大、底下有箭頭、上下跳 */ main?: boolean }
/** 世界座標 → 畫面上的標記；看不到就貼在邊緣、箭頭指過去。life<0 是目的地（橘色實心） */
export function pinOf(cam: PerspectiveCamera, v: Vector3, icon: string, life = -1): Pin { const W = view.w, H = view.h, wx = v.x, wy = v.y, wz = v.z; v.applyMatrix4(cam.matrixWorldInverse); const back = v.z > -0.1; v.applyMatrix4(cam.projectionMatrix); let x = back ? -v.x : v.x, y = back ? -v.y : v.y; /* 左邊緣中間是主頁把手，標記不壓上去 */ const off = back || x < -0.78 || x > 0.8 || y < -0.8 || y > 0.72; if (off) { const m = Math.max(Math.abs(x) / (x > 0 ? 0.5 : 0.62), Math.abs(y) / 0.6, 0.001); if (m > 1 || back) { x /= m; y /= m } } const X = (x * 0.5 + 0.5) * W; let Y = (0.5 - y * 0.5) * H; /* 指向背後的標記不蓋在搖桿上 */ if (off && X < Math.max(98, W * 0.17) + 96) Y = Math.min(Y, H - 182); return { x: X, y: Y, icon, life, off, a: Math.atan2(x * W, y * H), wx, wy, wz } }
/** 疊在一起的標記排開，手指按得準：先往右，離本來的位置太遠或超出畫面就換一列。搜尋範圍以可用高度為限 */
export const GAP = 56
const PIN_ORDER = ['ambu', 'out', 'truck', 'fan', 'hook', 'winch', 'valve', 'pumpT', 'wave', 'siphon', 'cord', 'foam', 'lid', 'heat', 'cutter', 'door', 'child', 'person', 'paw', 'hose']
export type Box = readonly [number, number, number, number]
const HAND_SCALES = [1, 0.55, 0.36]
const order: Pin[] = [], PAD = GAP / 2
// 放大的標記要連同上下跳動和催促動畫一起避讓、一起命中。
// 主箭頭的尖端距中心約 35px，箭頭另向上跳 8px。
const pad = (p: Pin) => Math.max(PAD, Math.ceil(p.main ? 35 * (p.k ?? 1) + 8 : 30.25 * (p.k ?? 1)))
/** 每列往左右找最近的空位。每次越過一個已排好的標記或按鍵，不重排遊戲的目標優先順序。 */
function freeX(x: number, y: number, dir: number, n: number, boxes: readonly Box[], radius = PAD) {
  for (let j = 0; j <= n + boxes.length; j++) {
    const prev = x
    for (let i = 0; i < n; i++) {
      const p = order[i], gap = radius + pad(p)
      if (Math.abs(y - p.y) < gap && Math.abs(x - p.x) < gap) x = p.x + dir * gap
    }
    for (const b of boxes) if (y > b[1] - radius && y < b[3] + radius && x > b[0] - radius && x < b[2] + radius) x = dir > 0 ? b[2] + radius : b[0] - radius
    if (x === prev) break
  }
  return x
}
export function spread(l: Pin[], W = view.w, H = view.h, B: readonly Box[] = []) {
  order.length = 0
  for (const p of l) {
    let i = order.length
    while (i && order[i-1].x > p.x) { order[i] = order[i-1]; i-- }
    order[i] = p
  }
  let packed = false
  for (let n = 0; n < order.length; n++) {
    const p = order[n], radius = pad(p), left = view.left + radius, right = W - view.right - radius
    const top = view.top + Math.max(30, radius), bottom = H - view.bottom - Math.max(30, radius)
    const x = packed ? left : Math.round(Math.max(left, Math.min(right, p.x))), y = packed ? top : Math.round(Math.max(top, Math.min(bottom, p.y)))
    let best = Infinity
    const rows = 2 * Math.ceil((bottom - top) / GAP) + 2
    // 固定列距可能剛好跨過加大後僅剩的空隙，再沿已排好的外框找一次。
    for (let j = 0; j <= rows + 2 * (n + B.length); j++) {
      const r = Math.ceil(j / 2) * GAP
      let Y = j % 2 ? Math.max(top, y - r) : Math.min(bottom, y + r)
      if (j > rows) {
        const i = (j - rows - 1) >> 1, q = order[i]
        Y = i < n ? q.y + (j % 2 ? -1 : 1) * (radius + pad(q))
          : j % 2 ? B[i-n][1] - radius : B[i-n][3] + radius
        if (Y < top || Y > bottom) continue
      }
      const dy = Math.abs(y - Y)
      if (dy >= best) continue
      for (let dir = 1; dir >= -1; dir -= 2) {
        const X = freeX(x, Y, dir, n, B, radius), cost = Math.abs(X - x) + dy
        if (X >= left && X <= right && cost < best) { best = cost; p.x = X; p.y = Y }
        if (!best) break
      }
      if (!best || (j <= rows && r && best <= r)) break
    }
    // 七個標記擠在窄畫面時，零碎空間放不下最後一個。僅此時從大到小靠邊排一次。
    if (best === Infinity && !packed) {
      packed = true
      order.sort((a,b) => pad(b) - pad(a))
      n = -1
    }
  }
}
/** 標記外圈：剩多少時間 */
export const lifeRing = (l: number) => `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="9"/><circle cx="50" cy="50" r="45" fill="none" stroke="${l < 0.35 ? '#ff5a36' : '#7fd6a0'}" stroke-width="9" pathLength="100" stroke-dasharray="${Math.max(2, Math.min(100, l * 100)).toFixed(0)} 100"/></svg>`
export interface Act { id: string; icon: string; label: string; hold?: boolean }
export interface VicIcon { id: string; icon: string; state: 'unknown' | 'seen' | 'carried' | 'safe' | 'lost'; life: number; bonus: boolean }
let pressed = -1e9
/** 按鈕：放開手指就算，不靠瀏覽器的 click——左手還按著搖桿時，第二根手指不會產生 click */
export function press(b: HTMLElement, f: () => void, allow = () => true) {
  const starts = new Map<number,[number,number]>()
  b.addEventListener('pointerdown', (e) => {
    if (!allow()) return
    starts.set(e.pointerId,[e.clientX,e.clientY]); b.classList.add('on')
    try { b.setPointerCapture(e.pointerId) } catch { /* 合成事件 */ }
  })
  const off = (e:PointerEvent) => {
    const start=starts.get(e.pointerId)
    starts.delete(e.pointerId)
    if (!starts.size) b.classList.remove('on')
    return start
  }
  b.addEventListener('pointerup', (e) => {
    const start=off(e)
    if (!start || !allow() || (b as HTMLButtonElement).disabled || Math.hypot(e.clientX-start[0],e.clientY-start[1])>40) return
    // 捕獲中 e.target 仍是起點，放手座標才知道是否已滑進鄰鈕。
    const hit=b.ownerDocument?.elementFromPoint(e.clientX,e.clientY)?.closest('button')
    if (hit && hit!==b) return
    e.stopPropagation(); pressed=performance.now(); f()
  })
  b.addEventListener('pointercancel',off); b.addEventListener('lostpointercapture',off)
  b.addEventListener('cancelhold',()=>{starts.clear(); b.classList.remove('on')})
  b.addEventListener('touchend', (e) => { if (e.cancelable) e.preventDefault() }, { passive: false }); b.addEventListener('click', (e) => { e.stopPropagation(); if (allow() && e.detail === 0 && performance.now() - pressed > 500 && !(b as HTMLButtonElement).disabled) f() }) }
/** 按住 0.6 秒才算（重來、離開）：外圈跑滿就生效，提早放開什麼都不會發生，只讓字閃一下 */
export const HOLD = 600
export function holdPress(b: HTMLElement, f: () => void, tick?: () => void, allow = () => true) {
  let id = -1, t = 0, x = 0, y = 0; const off = (hint = false) => { if (id < 0) return; id = -1; clearTimeout(t); b.classList.remove('hold'); if (hint) { b.classList.remove('hint'); void b.offsetWidth; b.classList.add('hint') } }
  b.addEventListener('pointerdown', (e) => { if (!allow() || id >= 0) return; e.stopPropagation(); id = e.pointerId; x = e.clientX; y = e.clientY; b.classList.remove('hint'); b.classList.add('hold'); tick?.(); t = window.setTimeout(() => { if (!b.isConnected || !allow() || id !== e.pointerId) { off(); return } off(); buzz(20); f() }, HOLD) })
  b.addEventListener('pointermove', (e) => { if (e.pointerId === id && Math.hypot(e.clientX - x, e.clientY - y) > 44) off() }); b.addEventListener('pointerup', (e) => { if (e.pointerId === id) off(true) }); for (const k of ['pointercancel', 'lostpointercapture'] as const) b.addEventListener(k, (e) => { if (e.pointerId === id) off() })
  b.addEventListener('touchend', (e) => { if (e.cancelable) e.preventDefault() }, { passive: false }); /* 按到一半，外面叫停：這一次不算 */ b.addEventListener('cancelhold', () => { kt = 0; off() }); /* 鍵盤操作：一直按著才會連續觸發 */ let kt = 0; b.addEventListener('keydown', (e) => { if (!b.isConnected || !allow() || e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if (!e.repeat) kt = performance.now(); else if (kt && performance.now() - kt > HOLD) { kt = 0; f() } }) }
/** 手機輕震一下（沒有震動功能就略過） */
export const buzz = (ms: number | number[]) => { try { navigator.vibrate?.(ms) } catch { /* 桌面 */ } }
/** 固定按鈕與 CSS 共用尺寸。動作鍵依當下文字寬度從右往左排。 */
export function controlBoxes(widths: number[], stick?: [number, number], tower = false, clock = false) {
  const l = layout(), x = view.w - l.right, y = view.h - l.bottom
  const result: Box[] = [[x - 56, l.top, x, l.top + 56]]
  for (const [key,[r,b,d]] of Object.entries(buttons)) {
    if (tower && (key === 'cr' || key === 'tic')) continue
    result.push([x-r-d,y-b-d,x-r,y-b])
  }
  if (stick) result.push([Math.floor(stick[0]-62),Math.floor(stick[1]-62),Math.ceil(stick[0]+62),Math.ceil(stick[1]+62)])
  let right = view.w - l.actionRight
  const bottom = view.h - l.actionBottom
  for (const w of widths) { result.push([right-w,bottom-56,right,bottom]); right -= w + 9 }
  if (clock) result.push(l.short ? [x-56,l.top+60,x,l.top+96] : [x-140,l.top-2,x-64,l.top+52])
  return result
}

export class Hud {
  el: HTMLElement; private q: Record<string, HTMLElement> = {}; private last: Record<string, string> = {}; private radioT = 0; private bigT = 0; private cryT = 0; private queue: [string, number][] = []; onRadio: () => void = () => {}
  private stickAt?: () => [number, number]
  constructor(root: HTMLElement, input: Input, pause: () => void) {
    input.pickPin = (x,y) => this.pick(x,y)
    input.onStick = () => this.invalidate()
    if (input.homeAt) this.stickAt = () => input.homeAt()
    const ic = (n: string) => `<span class="ic">${I[n]}</span>`
    this.el = $(`<div class="hud"><div class="cross"></div><div class="cry"><i></i><i></i></div><div class="obj"><div class="goal"></div><div class="vics"></div></div><div class="radio"><span></span></div><div class="big"></div><div class="count"></div>
    <div class="gauges"><div class="gz air">${ic('air')}<div class="bar"><i></i></div><span></span></div><div class="gz heat">${ic('heat')}<div class="bar"><i></i></div></div></div>
    <div class="ctx"><button class="a1"><u></u>${ic('hand')}<span class="t"></span></button><button class="a2 sec">${ic('hand')}<span class="t"></span></button></div>
    <div class="btns"><button class="rb spray" aria-label="噴水">${ring(47, 4, '#a9d8ea')}${ic('straight')}</button><button class="rb fogb" aria-label="切換水霧">${ic('fog')}</button><button class="rb crb" aria-label="蹲低">${ic('crouch')}</button><button class="rb ticb" aria-label="熱像儀">${ic('tic')}</button></div>
    <button class="pausebtn" aria-label="暫停">${I.pause}</button></div>`)
    root.append(this.el); for (const [k, s] of Object.entries({ goal: '.goal', vics: '.vics', radio: '.radio', txt: '.radio span', big: '.big', count: '.count', air: '.air', airb: '.air .bar i', airt: '.air>span:last-child', heat: '.heat', heatb: '.heat .bar i', a1: '.a1', a2: '.a2', prog: '.a1 u', spray: '.spray', press: '.spray .v', sic: '.spray .ic', fog: '.fogb', fogi: '.fogb .ic', cr: '.crb', cri: '.crb .ic', tic: '.ticb', cry: '.cry', cross: '.cross', btns: '.btns' })) this.q[k] = this.el.querySelector(s) as HTMLElement
    const Q = this.q
    for (const [key, [right, bottom, size]] of Object.entries(buttons)) {
      Object.assign(Q[key].style, { right: right + 'px', bottom: bottom + 'px', width: size + 'px', height: size + 'px' })
    }
    input.button(Q.spray, 'sprayd', { aim: true, hold: 'spray' }); input.button(Q.fog, 'fog'); input.button(Q.cr, 'crouch'); input.button(Q.tic, 'tic'); input.button(Q.a1, 'act', { hold: 'act', aim: true }); input.button(Q.a2, 'act2'); const p = this.el.querySelector('.pausebtn') as HTMLElement; press(p, pause, () => !input.frozen); Q.a1.style.display = Q.a2.style.display = 'none'
  }
  /** 轉頭與拉繩要從右側空白處開始。拖曳開始後由該手指持續接收位移。 */
  placeDrag(at: [number, number], v: [number, number]) {
    const boxes = this.boxes(), dx = v[0], dy = v[1]
    // 把按鈕沿反方向延伸一整段手勢。窄畫面放不下時只縮手掌，指尖、光圈和實際拖曳長度不變。
    for (const scale of HAND_SCALES) {
      const full = scale === 1
      const left = 29 - Math.min(0, dx), right = (full ? 55 : 29) + Math.max(0, dx)
      const up = 26 - Math.min(0, dy), down = (full ? 103 : Math.ceil(85 * scale)) + Math.max(0, dy)
      const minX = Math.max(view.w * 0.42 + 2, view.left + left), maxX = view.w - view.right - right
      const minY = view.top + up, maxY = view.h - view.bottom - down
      if (minX > maxX || minY > maxY) continue
      let cost = Infinity, X = at[0], Y = at[1]
      for (let j = -1; j < boxes.length * 2; j++) {
        const b = boxes[j >> 1]
        const y = j < 0 ? Math.max(minY, Math.min(maxY, at[1])) : j % 2 ? b[3] + up : b[1] - down
        if (y < minY || y > maxY || Math.abs(y - at[1]) >= cost) continue
        for (let dir = -1; dir <= 1; dir += 2) {
          let x = Math.max(minX, Math.min(maxX, at[0]))
          for (let k = 0; k <= boxes.length; k++) {
            const prev = x
            for (const q of boxes) if (y > q[1]-down && y < q[3]+up && x > q[0]-right && x < q[2]+left)
              x = dir > 0 ? q[2]+left : q[0]-right
            if (prev === x) break
          }
          const d = Math.abs(x - at[0]) + Math.abs(y - at[1])
          if (x >= minX && x <= maxX && d < cost) { X = x; Y = y; cost = d }
        }
      }
      if (cost < Infinity) { at[0] = X; at[1] = Y; return scale }
    }
  }
  invalidate() { this.box = null }
  private set(k: string, v: string, f: (v: string) => void) { if (this.last[k] === v) return; this.last[k] = v; f(v) }
  show(v: boolean) { this.el.classList.toggle('show', v) }
  /** 畫面上按得到的鈕佔哪裡：標記要讓開。只有換鈕、換視窗大小時才重量，每格去量會逼瀏覽器重排版 */ private box: Box[] | null = null; private boxW = 0; private boxH = 0
  boxes(): Box[] {
    if (this.box && this.boxW === view.w && this.boxH === view.h) return this.box
    this.boxW = view.w; this.boxH = view.h
    const widths = [this.q.a1.offsetWidth, this.q.a2.offsetWidth].filter(w => w > 0)
    return this.box = controlBoxes(widths, this.stickAt?.(), this.el.classList.contains('tw'),!!this.last.count)
  }
  /** 教學要指的鈕還藏著：先叫它出來 */ reveal(k: 'cr' | 'fog' | 'tic') { this.have(k, true) }
  reset() { this.box = null; this.prior = ''; this.pins([]); this.shownB = {}; for (const k of ['cr', 'fog', 'tic']) { this.q[k].style.visibility = ''; this.q[k].classList.remove('pop'); delete this.last['hv' + k] } this.queue = []; this.radioT = this.bigT = 0; this.q.radio.classList.remove('show'); this.q.big.classList.remove('show'); this.count(-1); this.goal(''); for (const k of ['cr', 'fog', 'tic', 'spray', 'a1'] as const) this.glow(k, false); this.acts([]) }
  /** 現在該做什麼：一個圖示；k 是剩餘比例（例如還沒滅的火） */
  goal(icon: string, k = 1) { this.set('goal', icon + Math.round(k * 30), () => { this.q.goal.style.display = icon ? '' : 'none'; if (icon) this.q.goal.innerHTML = I[icon] + (k < 1 ? `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#ff8a2b" stroke-width="8" pathLength="100" stroke-dasharray="${Math.max(2, k * 100)} 100"/></svg>` : '') }) }
  private shownB: Record<string, number> = {}
  /** 用得到才出現的按鈕；出現過就留著 */
  have(k: 'cr' | 'fog' | 'tic', on: boolean) { if (on) this.shownB[k] = 1; if (this.last['hv' + k] === (this.shownB[k] ? '1' : '')) return; this.set('hv' + k, this.shownB[k] ? '1' : '', (v) => { this.q[k].style.visibility = v ? '' : 'hidden'; this.q[k].classList.toggle('pop', !!v) }) }
  /** 該按哪顆就讓哪顆發光，不用文字講 */
  private glowing: Record<string, boolean> = {}
  glow(k: 'cr' | 'fog' | 'tic' | 'spray' | 'a1', on: boolean) {
    if (this.glowing[k] === on) return
    this.glowing[k] = on; this.q[k].classList.toggle('glow', on)
  }
  private vk = 0
  /** 受困者圖示一秒更新十次就夠：這一格要不要更新（先問，才不用每格排名單） */ get due() { return !(this.vk++ % 6) }
  vics(l: VicIcon[]) { this.set('vics', JSON.stringify(l.map((v) => [v.id, v.state, Math.round(v.life * 20)])), () => { this.q.vics.innerHTML = l.map((v) => { const c = v.life > 0.5 ? '#7fd6a0' : v.life > 0.25 ? '#ffc24a' : '#ff4a2e'; return `<div class="vic ${v.state} ${v.bonus ? 'bonus' : ''}">${v.state === 'safe' ? I.check : I[v.icon]}${v.state === 'seen' || v.state === 'carried' ? `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="${c}" stroke-width="8" pathLength="100" stroke-dasharray="${Math.max(2, v.life * 100)} 100"/></svg>` : ''}</div>` }).join('') }) }
  /** 對白字幕：一次一句、最多八個字 */
  radio(txt: string, s = Math.max(1.8, txt.length * 0.17), now = false) { if (now) { this.queue = []; this.radioT = 0 } this.queue.push([txt, s]); if (this.queue.length > 3) this.queue.shift() }
  big(a: string, warn = false, s = 1.4) { this.q.big.className = 'big show' + (warn ? ' warn' : ''); this.q.big.textContent = a; this.bigT = s }
  private airN = -1; private secN = -2; private heatN = -1; private pressN = -1
  gauges(air: number, sec: number, heat: number, press: number) { const a = Math.round(air * 100), t = air < 0.25 && sec > 0 ? sec | 0 : -1, h = Math.round(heat * 60), p = Math.round(press * 100)
    if (a !== this.airN) { this.airN = a; this.q.airb.style.transform = `scaleX(${air})`; this.q.air.classList.toggle('low', air < 0.2) }
    if (t !== this.secN) { this.secN = t; this.q.airt.textContent = t < 0 ? '' : `${(t / 60) | 0}:${String(t % 60).padStart(2, '0')}` }
    if (h !== this.heatN) { this.heatN = h; this.q.heatb.style.transform = `scaleX(${Math.min(1, heat)})`; this.q.heat.classList.toggle('low', heat > 0.7) }
    if (p !== this.pressN) { this.pressN = p; this.q.press.setAttribute('stroke-dasharray', `${p} 100`) }
  }
  acts(l: Act[]) { for (let i = 0; i < 2; i++) { const k = i ? 'a2' : 'a1', a = l[i]; this.set(k, a ? a.id + a.label : '', () => { const b = this.q[k]; b.style.display = a ? '' : 'none'; if (a) { (b.querySelector('.ic') as HTMLElement).innerHTML = I[a.icon]; (b.querySelector('.t') as HTMLElement).textContent = a.label } this.box = null }) } }
  /** 噴中火：準心亮一下、撐開一圈 */
  private hitting = false
  hit(on: boolean) { if (on) this.good++; if (this.hitting !== on) { this.hitting = on; this.q.cross.classList.toggle('hit', on) } }
  /** 先去哪裡：臨時插到最前面（例如火在眼前、水帶卻在地上） */ prior = ''
  private shown: Pin[] = []; private selX = 1e9; private selY = 0; private selZ = 0
  good = 0
  /** 沒進展時幫玩家挑一個目標：先處理手上的事，再挑最近的人 */
  suggest(): Pin | null {
    let best: Pin | null = null, rank = Infinity
    for (const q of this.shown) {
      const r = q.icon === this.prior ? -1 : PIN_ORDER.indexOf(q.icon)
      if (r < 0 && q.icon !== this.prior) continue
      if (r < rank || (r === rank && best && q.life < best.life)) { best = q; rank = r }
    }
    return best
  }
  /** 畫面上有沒有這種標記；有好幾個就挑最急的（油罐那個有倒數） */ find(icon: string): Pin | null { let b: Pin | null = null; for (const q of this.shown) if (q.icon === icon && (!b || (q.life >= 0 ? q.life - 9 : 0) < (b.life >= 0 ? b.life - 9 : 0))) b = q; return b }
  private nudging = false
  nudge(on: boolean) { if (on !== this.nudging) { this.nudging = on; this.el.classList.toggle('nudge', on) } }
  /** 點到哪個標記（與排版相同的半開方框，至少 56×56） */
  pick(x: number, y: number): Pin | null { for (const q of this.shown) { const r = pad(q); if (x >= q.x - r && x < q.x + r && y >= q.y - r && y < q.y + r) return q } return null }
  select(p: Pin | null) { this.selX = p ? p.wx : 1e9; this.selY = p?.wy ?? 0; this.selZ = p?.wz ?? 0 }
  private pinE: { e: HTMLElement; k: string; x?: number; y?: number; state?: number; scale?: number; angle?: number }[] = []
  warmPins(n = 8) {
    while (this.pinE.length < n) {
      const e = $('<div class="pin"><b></b><i></i></div>')
      e.style.display = 'none'; this.el.prepend(e); this.pinE.push({ e, k: '' })
    }
  }
  /** 窗口求救標記：在畫面上的位置（像素）；off = 在畫面外，箭頭指過去的角度 a */
  pins(l: Pin[]) {
    this.shown = l; for (const q of l) q.sel = Math.hypot(q.wx - this.selX, q.wy - this.selY, q.wz - this.selZ) < 0.9
    const M = this.suggest(); for (const q of l) q.main = q === M
    if (l.length) spread(l, view.w, view.h, this.boxes()) // 標記不疊在一起，也不躲在按鈕底下
    if (l.length > this.pinE.length) this.warmPins(l.length)
    for (let i = 0; i < this.pinE.length; i++) {
      const p = this.pinE[i], q = l[i], e = p.e
      if (!q) { if (p.k) { p.k = ''; e.style.display = 'none' } continue }
      const state = Math.round(q.life * 12) * 16 + (q.off ? 1 : 0) + (q.sel ? 2 : 0) + (q.main ? 4 : 0) + (q.life < 0.35 ? 8 : 0)
      if (q.icon !== p.k || state !== p.state || q.k !== p.scale) {
        p.k = q.icon; p.state = state; p.scale = q.k; e.style.display = ''
        e.className = 'pin' + (q.off ? ' off' : '') + (q.life < 0 ? ' go' : q.life < 0.35 ? ' hot' : '') + (q.sel ? ' sel' : '') + (q.main ? ' main' : '') + (q.icon === 'dot' ? ' dot' : '')
        if (!q.off) { p.angle = undefined; (e.lastChild as HTMLElement).style.transform = q.main ? 'rotate(3.1416rad)' : '' }
        ;(e.firstChild as HTMLElement).innerHTML = I[q.icon] + (q.life < 0 || q.icon === 'dot' ? '' : lifeRing(q.life))
        e.style.setProperty('--k', String(q.k ?? 1)); e.style.zIndex = (q.k ?? 1) > 1 ? '1' : ''
      }
      if (q.x !== p.x || q.y !== p.y) { p.x = q.x; p.y = q.y; e.style.transform = `translate(${q.x}px,${q.y}px)` }
      if (q.off) { const a = Math.round(q.a * 100); if (a !== p.angle) { p.angle = a; (e.lastChild as HTMLElement).style.transform = `rotate(${a / 100}rad)` } }
    }
  }
  /** hot＝鋼索太緊：鈕上的底色轉紅 */
  private progN = -1; private hot = false; private modeN = -1; private alt = ''
  progress(v: number, hot = false) {
    const n = Math.round(v * 50)
    if (n !== this.progN) { this.progN = n; this.q.prog.style.transform = `scaleX(${v.toFixed(2)})` }
    if (hot !== this.hot) { this.hot = hot; this.q.a1.classList.toggle('hot', hot) }
  }
  mode(fog: boolean, crouch: boolean, tic: boolean, hands: boolean, alt = 'fog') {
    const n = +fog | (+crouch << 1) | (+tic << 2) | (+hands << 3)
    if (n === this.modeN && alt === this.alt) return
    this.modeN = n; this.alt = alt
    this.set('fog', fog + alt, () => { this.q.sic.innerHTML = fog ? I[alt] : I.straight; this.q.fogi.innerHTML = fog ? I.straight : I[alt] }); this.set('cr', String(crouch), () => { this.q.cri.innerHTML = crouch ? I.stand : I.crouch; this.q.cr.classList.toggle('tg', crouch) }); this.set('tic', String(tic), () => this.q.tic.classList.toggle('tg', tic)); this.set('hands', String(hands), () => { this.q.spray.style.opacity = this.q.fog.style.opacity = hands ? '1' : '.25'; this.q.cross.style.display = hands ? '' : 'none' }) }
  cry(a: number, s = 1.3) { this.q.cry.style.transform = `rotate(${a}rad)`; this.q.cry.style.opacity = '1'; this.cryT = s }
  count(s: number) { this.set('count', s < 0 ? '' : String(Math.ceil(s)), (v) => { if (!!v !== (this.q.count.style.display==='block')) this.invalidate(); this.q.count.style.display = v ? 'block' : 'none'; this.q.count.textContent = v }) }
  update(dt: number) { if ((this.radioT > 0 || this.queue.length) && (this.radioT -= dt) <= 0) { const n = this.queue.shift(); if (n) { this.q.txt.textContent = n[0]; this.q.radio.classList.add('show'); this.radioT = n[1]; this.onRadio() } else this.q.radio.classList.remove('show') } if (this.bigT > 0 && (this.bigT -= dt) <= 0) this.q.big.classList.remove('show'); if (this.cryT > 0 && (this.cryT -= dt) <= 0) this.q.cry.style.opacity = '0' }
}
