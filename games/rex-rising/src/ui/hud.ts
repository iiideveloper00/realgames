import * as THREE from 'three'
import { clamp } from '../core/g'
const I = (d: string, extra = '') => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${d}${extra}</svg>`
/** 圖示全部手繪 */
export const ICON: Record<string, string> = {
  bite: I('<path d="M8 27C14 14 30 9 47 13c6 1.500 9 6 9 11-14 1-30 3-48 3Z"/><path d="M10 40c10 9 26 13 42 5-8-6-22-8-42-5Z"/><path d="M17 27l3 7 4-7.500M29 26l3.500 7.500 3.500-8M41 25l3 6.500 4-7M24 39l3-5 3 5M37 40l3-5 3 6.500"/><circle cx="38" cy="18.500" r="1.600" fill="currentColor"/>'),
  pounce: I('<path d="M6 46c8-20 22-30 40-28"/><path d="M38 9l10 9-9 9"/><path d="M42 54l4-14M50 54l3-12M34 54l3-12"/><path d="M10 54h12"/>'),
  dodge: I('<path d="M8 46C12 20 36 12 50 34"/><path d="M53 17v18H35"/><path d="M4 56h9M42 50h17"/>'),
  eat: I('<path d="M39 25c9-9 17-2 14 5-3 8-13 9-19 14-6 6-15 8-20 2s-1-15 6-19c6-4 11-1 19-2Z"/><path d="m40 24 8-9m0 0c-2-4 4-8 6-4 4 1 2 8-3 6Z"/>'),
  crack: I('<path d="M32 7c11 0 18 17 18 29 0 11-8 20-18 20s-18-9-18-20C14 24 21 7 32 7Z"/><path d="m15 33 8-5 6 8 7-10 6 8 7-5"/>'),
  roar: I('<path d="M7 26c5-10 15-14 25-11l5 5-15 8 14 11-6 6C18 48 8 40 7 26Z"/><path d="M44 22c3 6 3 12 0 18M51 16c5 10 5 20 0 30M58 11c7 14 7 28 0 40"/><circle cx="20" cy="22" r="1.600" fill="currentColor"/>'),
  sniff: I('<path d="M8 40c8-14 18-18 30-16 7 1 10 6 9 11-2 8-16 9-25 9"/><circle cx="40" cy="31" r="2" fill="currentColor"/><path d="M50 22c4-3 1-8 5-11M56 30c4-2 3-6 6-8M53 40c4 0 5-3 8-3"/>'),
  eye: I('<path d="M5 32c8-13 18-19 27-19s19 6 27 19c-8 13-18 19-27 19S13 45 5 32Z"/><ellipse cx="32" cy="32" rx="4.500" ry="11" fill="currentColor"/>'),
  hid: I('<path d="M6 27c8 10 17 14 26 14s18-4 26-14"/><path d="m14 35-5 8M25 40l-2 10M39 40l2 10M50 35l5 8"/>'),
  pause: I('<path d="M22 14v36M42 14v36" stroke-width="6"/>'), hand: I('<path d="M24 34V14a5 5 0 0 1 10 0v16l12 3c5 1 7 5 6 10l-2 9c-1 4-4 6-8 6H31c-4 0-7-2-9-5L12 40c-2-4 3-8 7-5Z" fill="rgba(12,10,8,.55)"/>'),
  shake: I('<path d="M20 32c0-9 6-15 13-15s12 5 12 12-5 11-11 11-9-4-9-8"/><path d="M9 14c-4 6-5 13-4 20M6 28l-1 7 6-4M55 14c4 6 5 13 4 20M58 28l1 7-6-4"/><path d="m24 46 4 8 4-8 4 8 4-8"/>'),
  push: I('<path d="M5 40c2-12 9-18 17-18l7 5-2 9-9 3 3 8"/><path d="M59 40c-2-12-9-18-17-18l-7 5 2 9 9 3-3 8"/><path d="M32 8v8M22 10l3 6M42 10l-3 6"/>'),
  fish: I('<path d="M6 32c8-12 24-14 36-4l14-10c-3 9-3 19 0 28L42 36c-12 10-28 8-36-4Z"/><circle cx="17" cy="30" r="1.800" fill="currentColor"/><path d="M26 25c3 4 3 10 0 14"/>'),
  again: I('<path d="M50 20A22 22 0 1 0 54 34"/><path d="M52 8v13H39"/>'), claw: I('<path d="M20 10c-6 12-7 26-3 42 7-13 9-28 3-42ZM35 8c-6 13-7 29-3 47 7-15 9-32 3-47ZM50 10c-6 12-7 26-3 42 7-13 9-28 3-42Z" fill="currentColor" stroke-width="1"/>'),
  amber: I('<path d="M32 7c11 7 19 17 18 29-1 13-9 21-19 21S13 48 14 35C15 22 22 14 32 7Z"/><path d="M27 30l10 8M37 29l-9 11M32 24v21"/>'), egg: I('<path d="M32 8c11 0 18 16 18 28 0 11-8 20-18 20s-18-9-18-20C14 24 21 8 32 8Z"/><path d="M25 22c2-3 4-5 7-6"/>'),
  fin: I('<path d="M16 40C20 22 32 10 46 9c-5 9-5 20 1 31Z" fill="currentColor"/><path d="M6 50c5-5 9-5 13 0s9 5 13 0 9-5 13 0 9 5 13 0"/>'), block: I('<path d="M32 7 53 15v17c0 12-9 20-21 25C20 52 11 44 11 32V15Z"/><path d="M32 7v50M11 27h42"/>'),
  time: I('<circle cx="32" cy="35" r="21"/><path d="M32 23v13l8 5M26 7h12"/>'), close: I('<path d="M16 16 48 48M48 16 16 48" stroke-width="5"/>'), arrow: I('<path d="M32 56V12M16 27 32 10l16 17" stroke-width="5"/><path d="M14 56c0-6 2-10 5-13M50 56c0-6-2-10-5-13"/>'),
  nest: I('<path d="M6 34c6 16 15 20 26 20s20-4 26-20"/><path d="M6 34c9 5 17 7 26 7s17-2 26-7M14 45l14 7M50 45l-14 7"/><path d="M20 33c0-9 4-16 8-16s8 7 8 16M37 32c1-7 4-12 7-12s6 5 6 11"/>'), book: I('<path d="M54 32A22 22 0 1 1 32 10c9 0 16 6 16 14s-6 13-13 13-11-4-11-9 4-8 8-8 5 3 5 5"/><path d="M12 24l9 4M11 38l10-3M20 51l6-8M36 54l-2-9M50 45l-8-5"/>'),
  story: I('<path d="M20 12 48 32 20 52Z" fill="currentColor"/>'), music: I('<path d="M24 46V14l26-5v31"/><circle cx="17" cy="46" r="7"/><circle cx="43" cy="41" r="7"/>'), sound: I('<path d="M8 25v14h10l14 11V14L18 25Z"/><path d="M42 24c4 5 4 11 0 16M50 17c8 9 8 21 0 30"/>'), voice: I('<path d="M8 14h48v28H30L18 54V42H8Z"/><path d="M20 28h.1M32 28h.1M44 28h.1" stroke-width="6"/>'),
  leaf1: I('<path d="M32 56V16"/><path d="M32 44c-9 0-14-4-16-11 8-1 14 3 16 11ZM32 34c9 0 14-4 16-11-8-1-14 3-16 11Z"/>'), leaf2: I('<path d="M32 58V10"/><path d="M32 52c-10 0-16-4-19-12 9-1 16 4 19 12ZM32 52c10 0 16-4 19-12-9-1-16 4-19 12ZM32 34c-8 0-13-4-15-11 8-1 13 4 15 11ZM32 34c8 0 13-4 15-11-8-1-13 4-15 11Z"/>'), leaf3: I('<path d="M32 60V6"/><path fill="currentColor" fill-opacity=".35" d="M32 56c-11 0-18-4-22-13 10-2 18 4 22 13ZM32 56c11 0 18-4 22-13-10-2-18 4-22 13ZM32 41c-10 0-16-4-19-12 9-1 16 4 19 12ZM32 41c10 0 16-4 19-12-9-1-16 4-19 12ZM32 26c-7 0-12-3-14-10 7-1 12 3 14 10ZM32 26c7 0 12-3 14-10-7-1-12 3-14 10Z"/>'),
  foot: I('<path d="M32 58c-9 0-11-8-7-14 2-4 0-8-1-12M32 58c9 0 11-8 7-14-2-4 0-8 1-12M32 40V8M24 32 13 15M40 32l11-17"/>'),
}
const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T
/** 載入時先把整套遊玩介面疊在底圖上面畫一遍（1% 不透明，看不見）。向量圖示和陰影第一次出現時，瀏覽器的顯示卡行程要現場編譯，會停 60–250 毫秒；先畫過，開玩和暫停時就不會頓。回傳收掉用的函式 */
export function prime() {
  const w = document.createElement('div'); w.inert = true; w.style.cssText = 'position:fixed;inset:0;z-index:99;opacity:.01;will-change:opacity;pointer-events:none;contain:strict'
  const layer = (gest: string, eye: string, icon: string) => { const h = $('#hud').cloneNode(true) as HTMLElement, q = (s: string) => h.querySelector<HTMLElement>(s)!; h.className = 'play'; q('#act .ic').innerHTML = q('#skill .ic').innerHTML = icon; q('#skill .cd').style.setProperty('--p', '.4'); q('#obj').textContent = '暴龍崛起'; q('#obj').className = 'on'; q('#pips').innerHTML = '<i class="on"></i><i></i>'; q('#boss').className = 'on'; q('#boss span').innerHTML = ICON.fish; q('#push').className = 'on'; q('#cap').textContent = q('#toast').textContent = '森林的早晨'; q('#cap').className = q('#toast').className = 'on'; q('#pop').innerHTML = ICON.fin; q('#gest').className = gest; q('#gest').innerHTML = `<div class="tr"><div class="h">${ICON.hand}</div><i></i></div>`; q('#mark .mi').innerHTML = ICON.hid; q('#mark').dataset.i = 'hid'; for (const s of ['#pop', '#mark', '#wind', '#hid', '#stick']) q(s).style.opacity = '1'; q('#eye').style.cssText = 'opacity:1;--v:.6'; q('#eye').className = eye; q('#mark').style.transform = 'translate(300px,150px)'; w.append(h) }
  layer('tap on', '', ICON.bite + ICON.roar + ICON.dodge); layer('move on', 'hot', ICON.pounce + ICON.sniff + ICON.crack + ICON.eat); const m = $('#menu').cloneNode(true) as HTMLElement; m.className = 'on'; w.append(m); document.body.append(w); return () => w.remove()
}
export class Hud {
  root = $('#hud'); private hpv = 1; private mk = $('#mark'); private stick = $('#stick'); private toastT = 0; onAct?: () => void; onSkill?: () => void; onPause?: () => void; onTick?: (dt: number) => void; private lastCtx = ''; private cd = $('#skill .cd'); private v = new THREE.Vector3(); private capT = 0; private bossOn = false; private upK = 0; private eyeX = 0
  constructor() {
    this.root.innerHTML = `<div id="vig"></div><div id="bars"><i></i><i></i></div>
    <div id="life"><div class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42"/><circle class="gr" cx="50" cy="50" r="42" pathLength="100"/><circle class="hb" cx="50" cy="50" r="34" pathLength="100"/><circle class="hp" cx="50" cy="50" r="34" pathLength="100"/></svg><div class="ic">${ICON.foot}</div></div></div>
    <div id="obj"></div><div id="pips"></div><div id="push"><i></i><b></b></div><div id="boss"><span></span><div><i></i></div></div><div id="eye">${ICON.eye}<i></i></div><div id="wind">${ICON.arrow}</div><div id="hid">${ICON.hid}</div><div id="mark"><div class="ar"></div><div class="mi"></div></div><div id="cap"></div><div id="toast"></div><div id="pop"></div>
    <button id="pause" aria-label="暫停">${ICON.pause}</button><button id="skill"><div class="cd"></div><span class="ic"></span></button><button id="act"><span class="ic"></span></button><div id="stick"><i></i></div><div id="gest"></div><div id="fade"></div><div id="card"></div>`
    this.mk = $('#mark'); this.stick = $('#stick'); this.cd = $('#skill .cd')
    const press = (id: string, f: () => void) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); b.classList.add('dn'); f() }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => b.classList.remove('dn')) }
    press('#act', () => this.onAct?.()); press('#skill', () => this.onSkill?.()); $('#pause').addEventListener('click', () => this.onPause?.())
  }
  show(on: boolean) { this.root.classList.toggle('play', on) }
  cine(on: boolean) { this.root.classList.toggle('cine', on) }
  /** 只剩畫面：按鈕先收起來，但不拉黑邊 */
  bare(on: boolean) { this.root.classList.toggle('bare', on) }
  /** 閃避鈕的箭頭往左還是往右 */
  side(left: boolean) { if (left === this.lf) return; this.lf = left; $('#act').classList.toggle('lf', left) } private lf = false
  ctx(k: string, label: string, hot = false) { const b = $('#act'); if (k !== this.lastCtx) { this.lastCtx = k; b.dataset.k = k; b.querySelector('.ic')!.innerHTML = ICON[k] ?? ''; b.setAttribute('aria-label', label); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop') } b.classList.toggle('hot', hot) }
  skill(k: string, label: string, ready: number, glow = false) { const b = $('#skill'); if (b.dataset.k !== k) { b.dataset.k = k; b.querySelector('.ic')!.innerHTML = ICON[k]; b.setAttribute('aria-label', label) } this.cd.style.setProperty('--p', String(1 - clamp(ready))); b.classList.toggle('rdy', ready >= 1); b.classList.toggle('hot', glow) }
  life(hp: number, grow: number) { this.hpv += (hp - this.hpv) * 0.2; const r = $('#life'); (r.querySelector('.hp') as SVGElement).style.strokeDashoffset = String(100 - this.hpv * 100); (r.querySelector('.gr') as SVGElement).style.strokeDashoffset = String(100 - clamp(grow) * 100); r.classList.toggle('low', hp < 0.36) }
  /** 目標名稱只出現幾秒就淡出；暫停回來會再出現一次 */
  objective(t: string) { this.goalT = t; const o = $('#obj'); o.textContent = t; $('#pips').innerHTML = t ? $('#pips').innerHTML : ''; this.peek() }
  private goalT = ''; private objT = 0; private popT = 0; private lastPop = ''
  peek() { this.objT = this.goalT ? 2.6 : 0; $('#obj').classList.toggle('on', !!this.goalT) }
  /** 數量用爪痕或蛋來數 */
  pips(n: number, need: number, k: 'claw' | 'egg' = 'claw') { const e = $('#pips'), key = `${k}${n}/${need}`; if (e.dataset.k === key && e.innerHTML) return; e.dataset.k = key; e.className = k; e.innerHTML = Array.from({ length: need }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('') }
  /** 一眼看懂的圖示：好事橘色、壞事紅色 */
  pop(k: string, cls: 'good' | 'bad' | '' = '') { const e = $('#pop'); if (this.popT > 0.45 && this.lastPop === k + cls) return; this.lastPop = k + cls; e.innerHTML = ICON[k] ?? ''; e.className = cls; void e.offsetWidth; e.classList.add('go'); this.popT = 0.95 }
  /** 風向：箭頭朝著風吹去的方向；紅色代表氣味正飄向獵物 */
  wind(a: number | null, bad = false) { const e = $('#wind'); e.classList.toggle('on', a !== null); if (a !== null) { e.style.setProperty('--a', `${a}rad`); e.classList.toggle('bad', bad) } }
  boss(name: string | null, f = 1) { const b = $('#boss'); b.classList.toggle('on', !!name); this.bossOn = !!name; this.root.classList.toggle('bossing', this.bossOn); if (name) { if (b.dataset.n !== name) { b.dataset.n = name; const k = /鴨嘴龍/.test(name) ? 'edmonto' : /三角龍/.test(name) ? 'trike' : /甲龍/.test(name) ? 'anky' : 'rival'; b.setAttribute('aria-label', name); b.querySelector('span')!.innerHTML = ICON[name] ?? `<img src="ui/h_${k}.webp" alt="">` } (b.querySelector('i') as HTMLElement).style.transform = `scaleX(${clamp(f)})` } }
  /** 角力量條：-1 收起 */
  push(v: number) { const e = $('#push'); e.classList.toggle('on', v >= 0); if (v >= 0) e.style.setProperty('--v', String(v)) }
  eye(v: number) { const e = $('#eye'); e.style.opacity = String(clamp(v * 3)); e.style.setProperty('--v', String(clamp(v))); e.classList.toggle('hot', v >= 1) }
  /** 幼龍躲進蕨叢：畫面邊緣變暗綠、閉眼圖示 */
  hid(on: boolean) { this.root.classList.toggle('hidn', on) }
  get inCine() { return $('#hud').classList.contains('cine') }
  hush() { this.capT = 0; $('#cap').classList.remove('on') }
  /** 手指示範出現時不放字幕：畫面上一次只講一件事 */
  caption(t: string, s = 3.6) { if (this.hand) return; const c = $('#cap'); c.textContent = t; c.classList.add('on'); this.capT = s }
  toast(t: string, s = 1.5, cls = '') { const c = $('#toast'); c.textContent = t; c.className = 'on ' + cls; void c.offsetWidth; c.classList.add('go'); this.toastT = s }
  hurt() { const v = $('#vig'); v.classList.remove('hit'); void v.offsetWidth; v.classList.add('hit') }
  danger(v: number) { $('#vig').style.setProperty('--d', String(clamp(v))) }
  fade(a: number, s = 0.6) { const f = $('#fade'); f.style.transition = `opacity ${s}s`; f.style.opacity = String(a) }
  card(html: string | null) { const c = $('#card'); c.classList.toggle('on', !!html); document.body.classList.toggle('card', !!html); if (html) c.innerHTML = html }
  get hand() { return $('#gest').className.split(' ')[0] }
  /** 卡住時：標記跳動、目標名再出現一次 */
  nudge() { this.peek(); const e = $('#mark'); e.classList.remove('hey'); void e.offsetWidth; e.classList.add('hey') }
  /** 手指示範；at 指定時直接指在那顆按鈕上 */
  gesture(k: 'move' | 'tap' | null, at: '' | 'on-act' | 'on-skill' = '') { const g = $('#gest'); if (!k) { g.className = ''; return } this.hush(); const c = `${k} ${at} on`; if (g.className !== c) { g.className = c; g.innerHTML = `<div class="tr"><div class="h">${ICON.hand}</div><i></i></div>` } }
  joy(s: { x: number; y: number; dx: number; dy: number } | null) { this.stick.classList.toggle('on', !!s); if (s) { this.stick.style.transform = `translate(${s.x}px,${s.y}px)`; (this.stick.firstElementChild as HTMLElement).style.transform = `translate(${s.dx * 40}px,${s.dy * 40}px)` } }
  /** 目標指示：畫面內指在上方，畫面外貼邊 */
  mark(p: THREE.Vector3 | null, cam: THREE.PerspectiveCamera, dist: number, near: number, self?: number[], icon?: string): boolean {
    if (!p || dist < near) { this.mk.style.opacity = '0'; this.upK = 0; if (this.eyeX) { this.eyeX = 0; $('#eye').style.transform = '' } return false } const v = this.v.copy(p).project(cam), W = innerWidth, H = innerHeight; let x = v.x, y = v.y; const beh = v.z > 1; if (beh) { x = -x; y = -1 } const off = beh || Math.abs(x) > 0.86 || Math.abs(y) > 0.74; if (off) { const k = Math.max(Math.abs(x) / 0.86, Math.abs(y) / 0.70, 1e-3); if (k > 1 || beh) { x /= k; y /= k } }
    let px = (x * 0.5 + 0.5) * W, py = (-y * 0.5 + 0.5) * H, a = off ? Math.atan2(x * W, y * H) : Math.PI; if (px > W - 215) { if (py < 138) py = 138; else if (off && py > H - 165) py = H - 165 }
    // 目標剛好在主角背後：標記疊在自己身上會像在指自己，收起來，改由地上的箭頭帶路（fx.ts 的 Trail）
    const m = this.upK ? 34 : 20, hit = !off && !!self && px > self[0] - m && px < self[1] + m && py > self[2] - m - 14 && py < self[3] + m; this.upK = hit ? 1 : 0
    const ic = icon && !off && !hit ? icon : ''; /* 正上方的眼睛往旁邊讓，不和標記疊在一起 */ const dx = px - W / 2, mv = ic && Math.abs(dx) < 78 && py < 215 ? (dx > 0 ? -1 : 1) * (78 - Math.abs(dx)) : 0; if (Math.abs(mv - this.eyeX) > 3 || !mv && this.eyeX) { this.eyeX = mv; $('#eye').style.transform = mv ? `translateX(${Math.round(mv)}px)` : '' } if (this.mk.dataset.i !== ic) { this.mk.dataset.i = ic; this.mk.querySelector('.mi')!.innerHTML = ic ? ICON[ic] : '' }
    this.mk.style.opacity = hit ? '0' : '1'; this.mk.style.transform = `translate(${px}px,${py}px)`; (this.mk.firstElementChild as HTMLElement).style.transform = `rotate(${a}rad)`; return hit }
  update(dt: number) { this.onTick?.(dt); if (this.objT > 0 && (this.objT -= dt) <= 0) $('#obj').classList.remove('on'); if (this.popT > 0 && (this.popT -= dt) <= 0) $('#pop').className = ''; if (this.toastT > 0 && (this.toastT -= dt) <= 0) $('#toast').className = ''; if (this.capT > 0 && (this.capT -= dt) <= 0) $('#cap').classList.remove('on') }
}
