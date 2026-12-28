import type { Hand } from './hand'
import * as THREE from 'three'
import { SOFT_LIMIT, SOFT_RING } from '../game/input'
import { clamp } from '../core/g'
const I = (d: string, extra = '') => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${d}${extra}</svg>`
/** 圖示全部手繪 */
export const ICON: Record<string, string> = {
  bite: I('<path d="M8 27C14 14 30 9 47 13c6 1.500 9 6 9 11-14 1-30 3-48 3Z"/><path d="M10 40c10 9 26 13 42 5-8-6-22-8-42-5Z"/><path d="M17 27l3 7 4-7.500M29 26l3.500 7.500 3.500-8M41 25l3 6.500 4-7M24 39l3-5 3 5M37 40l3-5 3 6.500"/><circle cx="38" cy="18.500" r="1.600" fill="currentColor"/>'),
  pounce: I('<path d="M6 46c8-20 22-30 40-28"/><path d="M38 9l10 9-9 9"/><path d="M42 54l4-14M50 54l3-12M34 54l3-12"/><path d="M10 54h12"/>'),
  dodge: I('<path d="M8 46C12 20 36 12 50 34"/><path d="M53 17v18H35"/><path d="M4 56h9M42 50h17"/>'),
  eat: I('<path d="M39 25c9-9 17-2 14 5-3 8-13 9-19 14-6 6-15 8-20 2s-1-15 6-19c6-4 11-1 19-2Z"/><path d="m40 24 8-9m0 0c-2-4 4-8 6-4 4 1 2 8-3 6Z"/>'),
  crack: I('<path d="M32 7c11 0 18 17 18 29 0 11-8 20-18 20s-18-9-18-20C14 24 21 7 32 7Z"/><path d="m15 33 8-5 6 8 7-10 6 8 7-5"/>'),
  lift: I('<path d="M6 20C14 9 32 6 50 10c6 2 9 6 9 11-10 1-20 1-28 4"/><path d="M8 24c4 4 9 6 14 6"/><path d="M33 27c1-4 3-6 6-6M31 34c6-5 15-4 18 2 3 5 1 11-4 13l6 6M39 49l-3 8M31 34c-5-1-8 1-9 4 2 3 6 3 9 1"/><circle cx="27" cy="36" r="1.300" fill="currentColor"/>'),
  dash: I('<path d="M12 14l16 18-16 18M30 14l16 18-16 18" stroke-width="5"/><path d="M50 22l6 10-6 10"/>'),
  duo: I('<path d="M5 24c4-9 13-12 21-9l3 5-12 6 10 7-5 5C13 40 6 35 5 24Z"/><path d="M59 24c-4-9-13-12-21-9l-3 5 12 6-10 7 5 5c9 2 16-3 17-14Z"/><path d="M24 52h16M32 45v14"/>'),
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
  eco: I('<rect x="7" y="19" width="44" height="27" rx="6"/><path d="M56 28v9" stroke-width="5"/><path d="M19 40c0-10 7-15 20-15 0 11-6 16-15 15-2 0-3-1-5 0Zm0 0c4-5 8-8 13-10" class="lf"/>'),
  leaf1: I('<path d="M32 56V16"/><path d="M32 44c-9 0-14-4-16-11 8-1 14 3 16 11ZM32 34c9 0 14-4 16-11-8-1-14 3-16 11Z"/>'), leaf2: I('<path d="M32 58V10"/><path d="M32 52c-10 0-16-4-19-12 9-1 16 4 19 12ZM32 52c10 0 16-4 19-12-9-1-16 4-19 12ZM32 34c-8 0-13-4-15-11 8-1 13 4 15 11ZM32 34c8 0 13-4 15-11-8-1-13 4-15 11Z"/>'), leaf3: I('<path d="M32 60V6"/><path fill="currentColor" fill-opacity=".35" d="M32 56c-11 0-18-4-22-13 10-2 18 4 22 13ZM32 56c11 0 18-4 22-13-10-2-18 4-22 13ZM32 41c-10 0-16-4-19-12 9-1 16 4 19 12ZM32 41c10 0 16-4 19-12-9-1-16 4-19 12ZM32 26c-7 0-12-3-14-10 7-1 12 3 14 10ZM32 26c7 0 12-3 14-10-7-1-12 3-14 10Z"/>'),
  ffw: I('<path d="M14 16 30 32 14 48M34 16l16 16-16 16" stroke-width="6"/>'),
  help: I('<path d="M22 24c0-7 5-11 11-11s11 4 11 10c0 8-11 8-11 17M33 50v1" stroke-width="6"/>'),
  foot: I('<path d="M32 58c-9 0-11-8-7-14 2-4 0-8-1-12M32 58c9 0 11-8 7-14-2-4 0-8 1-12M32 40V8M24 32 13 15M40 32l11-17"/>'),
}
const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T
/** 載入時先把整套遊玩介面疊在底圖上面畫一遍（1% 不透明，看不見）。向量圖示和陰影第一次出現時，瀏覽器的顯示卡行程要現場編譯，會停 60–250 毫秒；先畫過，開玩和暫停時就不會頓。回傳收掉用的函式 */
export function prime() {
  const w = document.createElement('div'); w.inert = true; w.style.cssText = 'position:fixed;inset:0;z-index:99;opacity:.01;will-change:opacity;pointer-events:none;contain:strict'
  const layer = (hand: string, eye: string, icon: string) => { const h = $('#hud').cloneNode(true) as HTMLElement, q = (s: string) => h.querySelector<HTMLElement>(s)!; h.className = 'play'; q('#act .ic').innerHTML = q('#skill .ic').innerHTML = icon; q('#skill .cd').style.setProperty('--p', '.4'); q('#obj').textContent = '暴龍崛起'; q('#obj').className = 'on'; q('#pips').className = 'eat echo'; q('#pips').innerHTML = '<i class="now">' + ICON.bite + '</i><i>' + ICON.roar + '</i>'; q('#boss').className = 'on'; q('#boss span').innerHTML = ICON.fish; q('#push').className = 'on'; q('#cap').textContent = q('#toast').textContent = '森林的早晨'; q('#cap').className = q('#toast').className = 'on'; q('#pop').innerHTML = ICON.fin; const hd = $('#hand').cloneNode(true) as HTMLElement; hd.className = hand; hd.style.transform = 'translate(200px,200px)'; h.append(hd); q('#mark .mi').innerHTML = ICON.hid; q('#mark').dataset.mk = 'hid'; for (const s of ['#pop', '#mark', '#wind', '#hid', '#stick', '#ffw']) q(s).style.opacity = '1'; q('#eye').style.cssText = 'opacity:1;--v:.6'; q('#eye').className = eye; q('#mark').style.transform = 'translate(300px,150px)'; w.append(h) }
  layer('tap on', '', ICON.bite + ICON.roar + ICON.dodge); layer('drag on', 'hot', ICON.pounce + ICON.sniff + ICON.crack + ICON.eat); const m = $('#menu').cloneNode(true) as HTMLElement; m.className = 'on'; w.append(m); document.body.append(w); return () => w.remove()
}
export class Hud {
  root = $('#hud'); private hpv = 1; private mk: HTMLElement; private stick: HTMLElement; private toastT = 0; onAct?: () => void; onSkill?: () => void; onPause?: () => void; onTick?: (dt: number) => void; private lastCtx = ''; private lastHot = false; private lastUse = true; private sk = { k: '', r: -1, g: false }; private lf_ = { hp: -1, gr: -1, low: false }; private dg = -1; private pv = -1; private ev = -1; private wd = { on: false, a: 0, bad: false }; private jo = false; private jp = [0, 0, 0, 0]; private mo = ''; private ar = 1e9; private bf = -1; private cd: HTMLElement; private v = new THREE.Vector3(); private capT = 0; private bossOn = false; private upK = 0; private eyeX = 0
  // 預先記下視窗大小，避免更新搖桿之後又為了投影、避讓去讀版面。
  width = 0; height = 0
  constructor() { this.inset(); addEventListener('resize', () => { this.inset(); this.rest() });
    this.root.innerHTML = `<div id="vig"></div><div id="bars"><i></i><i></i></div>
    <div id="life"><div class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42"/><circle class="gr" cx="50" cy="50" r="42" pathLength="100"/><circle class="hb" cx="50" cy="50" r="34" pathLength="100"/><circle class="hp" cx="50" cy="50" r="34" pathLength="100"/></svg><div class="ic">${ICON.foot}</div></div></div>
    <div id="obj"></div><div id="pips"></div><div id="push"><i></i><b></b></div><div id="boss"><span></span><div><i></i></div></div><div id="eye">${ICON.eye}<i></i></div><div id="wind">${ICON.arrow}</div><div id="hid">${ICON.hid}</div><div id="mark" data-mk=""><div class="ar"></div><div class="mi"></div></div><div id="cap"></div><div id="toast"></div><div id="pop"></div>
    <button id="pause" aria-label="暫停">${ICON.pause}</button><button id="skill"><div class="cd"></div><span class="ic"></span></button><button id="act"><span class="ic"></span></button><div id="stick"><i></i><u></u><svg viewBox="0 0 128 128" fill="currentColor"><path d="m64 9 8 10H56ZM64 119l8-10H56ZM9 64l10 8V56ZM119 64l-10 8V56Z"/></svg></div><div id="ffw">${ICON.ffw}</div><div id="fade"></div><div id="card"></div>`
    this.mk = $('#mark'); this.stick = $('#stick'); this.cd = $('#skill .cd'); this.rest()
    const press = (id: string, f: () => void) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); b.classList.add('dn'); f() }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => b.classList.remove('dn')) }
    $('#act').addEventListener('animationend', e => { if (e.animationName === 'pop') $('#act').classList.remove('pop') })
    this.mk.addEventListener('animationend', e => { if (e.animationName === 'hey') this.mk.classList.remove('hey') })
    press('#act', () => this.onAct?.()); press('#skill', () => this.onSkill?.()); $('#pause').addEventListener('click', () => this.onPause?.())
  }
  private clashMode = false
  clash(on: boolean) {
    this.clashMode = on; this.controls = undefined
    this.root.classList.toggle('clash', on)
    if (!on) { this.root.classList.remove('opening', 'contest'); this.point(null) }
  }
  show(on: boolean) { this.root.classList.toggle('play', on) }
  private cinematic = false; private stripped = false
  cine(on: boolean) { this.cinematic = on; this.root.classList.toggle('cine', on) }
  /** 只剩畫面：按鈕先收起來，但不拉黑邊 */
  get mapHidden() { return this.stripped || this.cinematic || this.carded }
  bare(on: boolean) { this.stripped = on; this.root.classList.toggle('bare', on) }
  /** 閃避鈕的箭頭往左還是往右 */
  side(left: boolean) { if (left === this.lf) return; this.lf = left; $('#act').classList.toggle('lf', left) } private lf = false
  /** use：現在按下去有用；沒有東西可咬時圖示變暗 */
  ctx(k: string, label: string, hot = false, use = true) { if (k === this.lastCtx && hot === this.lastHot && use === this.lastUse) return; this.lastHot = hot; const b = $('#act'); if (use !== this.lastUse) { this.lastUse = use; b.classList.toggle('dim', !use) } if (k !== this.lastCtx) { this.lastCtx = k; b.dataset.k = k; b.querySelector('.ic')!.innerHTML = ICON[k] ?? ''; b.setAttribute('aria-label', label); b.classList.add('pop') } b.classList.toggle('hot', hot) }
  skill(k: string, label: string, ready: number, glow = false) { const L = this.sk; ready = Math.round(clamp(ready) * 60) / 60; if (L.k === k && L.r === ready && L.g === glow) return; L.k = k; const b = $('#skill'); if (b.dataset.k !== k) { b.dataset.k = k; b.querySelector('.ic')!.innerHTML = ICON[k]; b.setAttribute('aria-label', label) } if (L.r !== ready) { L.r = ready; this.cd.style.setProperty('--p', String(1 - ready)); b.classList.toggle('rdy', ready >= 1) } if (L.g !== glow) { L.g = glow; b.classList.toggle('hot', glow) } }
  life(hp: number, grow: number) {
    this.hpv += (hp - this.hpv) * 0.2
    const L = this.lf_, h = Math.round(this.hpv * 400), g = Math.round(clamp(grow) * 400), low = hp < 0.36
    if (L.hp !== h) { L.hp = h; $('#life .hp').style.strokeDashoffset = String(100 - h / 4) }
    if (L.gr !== g) { L.gr = g; $('#life .gr').style.strokeDashoffset = String(100 - g / 4) }
    if (L.low !== low) { L.low = low; $('#life').classList.toggle('low', low) }
  }
  /** 目標名稱只出現幾秒就淡出；暫停回來會再出現一次 */
  objective(t: string, keep = !!t) { this.goalT = t; $('#obj').textContent = t; /* 沒有名字、但還有下一站的：數到一半的格子留著 */ if (!keep) { this.pn = -1; $('#pips').innerHTML = '' } this.peek() }
  private goalT = ''; private objT = 0; private popT = 0; private lastPop = ''
  peek() { this.objT = this.goalT ? 2.6 : 0; $('#obj').classList.toggle('on', !!this.goalT) }
  /** 數量用爪痕、蛋或肉來數 */
  private pn = -1; private need = -1; private pk = ''
  pips(n: number, need: number, k: 'claw' | 'egg' | 'eat' = 'claw') { if (n === this.pn && need === this.need && k === this.pk) return; this.pn = n; this.need = need; this.pk = k; const e = $('#pips'); e.className = k; e.innerHTML = Array.from({ length: need }, (_, i) => `<i class="${i < n ? 'on' : ''}">${k === 'eat' ? ICON.eat : ''}</i>`).join('') }
  /** 一眼看懂的圖示：好事橘色、壞事紅色 */
  pop(k: string, cls: 'good' | 'bad' | '' = '') { const e = $('#pop'); if (this.popT > 0.45 && this.lastPop === k + cls) return; this.lastPop = k + cls; e.innerHTML = ICON[k] ?? ''; e.className = cls; void e.offsetWidth; e.classList.add('go'); this.popT = 0.95 }
  echo(row: string, done: number, current: number) {
    this.pn = done; this.need = row.length; this.pk = 'eat'
    const e = $('#pips')
    e.className = 'eat echo'
    e.innerHTML = [...row].map((k, i) => '<i class="' + (i < done ? 'on' : i === current ? 'now' : '') + '">' + ICON[k === 'B' ? 'bite' : 'roar'] + '</i>').join('')
  }
  /** 風向：箭頭朝著風吹去的方向；紅色代表氣味正飄向獵物 */
  wind(a: number | null, bad = false) { const W = this.wd; if (a === null ? !W.on : W.on && W.bad === bad && Math.abs(a - W.a) < 0.02) return; W.on = a !== null; W.a = a ?? 0; W.bad = bad; const e = $('#wind'); e.classList.toggle('on', a !== null); if (a !== null) { e.style.setProperty('--a', `${a}rad`); e.classList.toggle('bad', bad) } }
  boss(name: string | null, f = 1) { f = Math.round(clamp(f) * 200) / 200; if (!!name === this.bossOn && f === this.bf && (!name || $('#boss').dataset.n === name)) return; this.bf = f; const b = $('#boss'); b.classList.toggle('on', !!name); this.bossOn = !!name; this.root.classList.toggle('bossing', this.bossOn); if (name) { if (b.dataset.n !== name) { b.dataset.n = name; const k = /鴨嘴龍/.test(name) ? 'edmonto' : /三角龍/.test(name) ? 'trike' : /甲龍/.test(name) ? 'anky' : /阿拉摩龍/.test(name) ? 'titan' : 'rival'; b.setAttribute('aria-label', name); b.querySelector('span')!.innerHTML = ICON[name] ?? `<img src="ui/h_${k}.webp" alt="">` } (b.querySelector('i') as HTMLElement).style.transform = `scaleX(${clamp(f)})` } }
  /** 角力量條：-1 收起 */
  push(v: number) { v = Math.round(v * 100) / 100; if (v === this.pv) return; this.pv = v; const e = $('#push'); e.classList.toggle('on', v >= 0); if (v >= 0) e.style.setProperty('--v', String(v)) }
  eye(v: number) { v = Math.round(v * 60) / 60; if (v === this.ev) return; this.ev = v; const e = $('#eye'); e.style.opacity = String(clamp(v * 3)); e.style.setProperty('--v', String(clamp(v))); e.classList.toggle('hot', v >= 1) }
  /** 幼龍躲進蕨叢：畫面邊緣變暗綠、閉眼圖示 */
  private hidden = false
  hid(on: boolean) { if (this.hidden === on) return; this.hidden = on; this.root.classList.toggle('hidn', on) }
  get inCine() { return this.cinematic }
  hush() { this.capT = 0; $('#cap').classList.remove('on') }
  /** 示範必要的操作時不放字幕：畫面上一次只講一件事 */
  caption(t: string, s = 3.6) { if (this.teaching) return; const c = $('#cap'); c.textContent = t; c.classList.add('on'); this.capT = s }
  toast(t: string, s = 1.5, cls = '') { const c = $('#toast'); c.textContent = t; c.className = 'on ' + cls; void c.offsetWidth; c.classList.add('go'); this.toastT = s }
  hurt() { const v = $('#vig'); v.classList.remove('hit'); void v.offsetWidth; v.classList.add('hit') }
  danger(v: number) { v = Math.round(clamp(v) * 40) / 40; if (v === this.dg) return; this.dg = v; $('#vig').style.setProperty('--d', String(v)) }
  /** 換地方不經過黑畫面：剛畫好的這一格先蓋在上面，再化開露出下一個地方 */
  private xf?: HTMLCanvasElement; private xt = 0
  /** 上次化開是什麼時候 */ mt = -1e9
  melt(src: HTMLCanvasElement, s = 0.5) { this.mt = performance.now(); const x = this.xf ??= (() => { const c = document.createElement('canvas'); c.id = 'xf'; src.after(c); return c })(); x.width = src.width >> 1; x.height = src.height >> 1; x.getContext('2d')!.drawImage(src, 0, 0, x.width, x.height); x.style.transition = 'none'; x.style.opacity = '1'; clearTimeout(this.xt); requestAnimationFrame(() => requestAnimationFrame(() => { x.style.transition = `opacity ${s}s`; x.style.opacity = '0' })); this.xt = window.setTimeout(() => { x.width = x.height = 1 }, s * 1000 + 400) }
  fade(a: number, s = 0.6) { const f = $('#fade'); f.style.transition = `opacity ${s}s`; f.style.opacity = String(a) }
  /** 左手要繼續按著：搖桿鈕外面亮一圈 */ keep(on: boolean) { if (on !== this.kp) { this.kp = on; this.stick.classList.toggle('keep', on) } } private kp = false
  /** 潛行：搖桿裡畫一個小圈，推在圈裡就是慢慢走 */ soft(on: boolean) { if (on !== this.sf) { this.sf = on; this.jp[2] = this.jp[3] = NaN; this.stick.style.setProperty('--soft', SOFT_RING + 'px'); this.stick.classList.toggle('soft', on) } } private sf = false
  /** 結算卡片開著 */ carded = false; card(html: string | null) { if (this.carded !== !!html) this.controls = undefined; this.carded = !!html; const c = $('#card'); c.classList.toggle('on', !!html); document.body.classList.toggle('card', !!html); if (html) c.innerHTML = html }
  /** 正在示範必要的操作 */ teaching = false; private sk_ = ''; /** 過場可以點一下快轉 */ skippable(on: boolean, go = false) { const v = on ? go ? 'on go' : 'on' : ''; if (v !== this.sk_) { this.sk_ = v; $('#ffw').className = v } }
  /** 搖桿圈上的橘色指向：現在該往哪推。a 是相對鏡頭的角度，null 收起 */ point(a: number | null) { if (a === this.pa) return; const e = this.stick.querySelector<HTMLElement>('u')!; if (a === null) e.style.opacity = '0'; else { if (this.pa === null) e.style.opacity = '1'; e.style.transform = `rotate(${-a}rad)` } this.pa = a } private pa: number | null = null
  /** 搖桿沒碰之前待著的位置 */ base: [number, number] = [0, 0]; private rest() { this.base = [this.safe[0] + 112, this.height - this.safe[3] - (this.height < 381 ? 92 : 102)]; if (!this.jo) { this.jp.fill(0); this.stick.style.transform = `translate(${this.base[0]}px,${this.base[1]}px)`; (this.stick.firstElementChild as HTMLElement).style.transform = '' } }
  /** 卡住時：標記跳動、目標名再出現一次 */
  nudge() { this.peek(); this.mk.classList.add('hey') }
  joy(s: { x: number; y: number; dx: number; dy: number } | null) {
    const changed = !!s !== this.jo || !!s && (s.x !== this.jp[0] || s.y !== this.jp[1])
    if (!!s !== this.jo) { this.jo = !!s; this.stick.classList.toggle('on', !!s); if (!s) this.rest() }
    if (s && changed) {
      this.jp[0] = s.x; this.jp[1] = s.y
      this.stick.style.transform = `translate(${s.x}px,${s.y}px)`
    }
    if (s && (s.dx !== this.jp[2] || s.dy !== this.jp[3])) {
      this.jp[2] = s.dx; this.jp[3] = s.dy
      const scale = this.sf ? Math.min(SOFT_RING / SOFT_LIMIT, 44 / Math.max(0.01, Math.hypot(s.dx, s.dy))) : 40
      ;(this.stick.firstElementChild as HTMLElement).style.transform = `translate(${s.dx * scale}px,${s.dy * scale}px)`
    }
    return changed
  }
  hand?: Hand
  private controls?: DOMRect[]
  private stickBox = new DOMRect()
  private handBox = new DOMRect()
  private goalBox = new DOMRect()
  private bx = 0; private by = 0; private best = Infinity
  private fit(x: number, y: number, px: number, py: number, up: number) {
    const Z = this.safe
    if (x < Z[0] + 26 || x > this.width - Z[1] - 24 || y < Z[2] + up || y > this.height - Z[3] - 24) return
    const d = (x - px) ** 2 + (y - py) ** 2
    if (d >= this.best) return
    for (const a of this.controls!) if (x + 26 > a.left && x - 26 < a.right && y + 22 > a.top && y - up < a.bottom) return
    this.best = d; this.bx = x; this.by = y
  }
  /** 目標指示：畫面內指在上方，畫面外貼邊 */
  mark(p: THREE.Vector3 | null, cam: THREE.PerspectiveCamera, dist: number, near: number, self?: number[], icon?: string): boolean {
    if (this.carded) return false
    if (!p || dist < near) { if (this.markIcon) this.mk.dataset.mk = this.markIcon = ''; this.op('0'); this.upK = 0; if (this.eyeX) { this.eyeX = 0; $('#eye').style.transform = '' } return false } const v = this.v.copy(p).project(cam), W = this.width, H = this.height; let x = v.x, y = v.y; const beh = v.z > 1; if (beh) { x = -x; y = -1 } const off = beh || Math.abs(x) > 0.86 || Math.abs(y) > 0.74; if (off) { const k = Math.max(Math.abs(x) / 0.86, Math.abs(y) / 0.70, 1e-3); if (k > 1 || beh) { x /= k; y /= k } }
    const Z = this.safe, tx = (x * 0.5 + 0.5) * W, ty = (0.5 - y * 0.5) * H
    let px = clamp(tx, Z[0] + 58, W - Z[1] - 24), py = clamp(ty, Z[2] + (icon && !off ? 66 : 22), H - Z[3] - 24)
    let a = off ? Math.atan2(x * W, y * H) : Math.PI
    const m = this.upK ? 34 : 20, hit = !off && !!self && px > self[0] - m && px < self[1] + m && py > self[2] - m - 14 && py < self[3] + m; this.upK = hit ? 1 : 0
    /* 目標在主角正後方：標記移到頭頂上、箭頭朝上，意思是往前走 */ if (hit) { px = clamp((self![0] + self![1]) / 2, Z[0] + 58, W - Z[1] - 24); py = Math.max(Z[2] + (this.ev > 0 ? H * 0.18 + 72 : 96), self![2] - 30); a = 0 }
    // 按鈕的定位不含按下、彈跳的縮放。只在首次顯示或尺寸改變後量一次。
    const rects = this.controls ??= ['pause', 'mini', 'act', 'skill'].map(id => {
      const e = document.getElementById(id)!
      return new DOMRect(e.offsetLeft, e.offsetTop, e.offsetWidth, e.offsetHeight)
    })
    // 按鈕不動，搖桿和手指則依這一格的示範更新。只在相交時才找最近的空位。
    const stick = this.jo ? this.jp : this.base, h = this.hand
    const j = this.stickBox, b = this.handBox
    j.x = stick[0] - 64; j.y = stick[1] - 64; j.width = j.height = 128
    rects[4] = j
    if (h?.on) {
      const swipe = h.how === 'swipe', dx = h.dx * 1.32, dy = h.dy * 1.32
      b.x = h.x - (swipe ? 104 : 34) + Math.min(0, dx); b.y = h.y - 28 + Math.min(0, dy)
      b.width = (swipe ? 214 : 74) + Math.abs(dx); b.height = 90 + Math.abs(dy)
      rects[5] = b
    } else rects.length = 5
    // 連同標題淡出、爪痕上移的整段路徑一起保留，不逐格讀 layout。
    if (this.pn >= 0 || this.goalT) {
      const t = this.goalBox
      t.width = Math.max(this.goalT.length * 26, this.pn < 0 ? 0 : this.need * (this.pk === 'eat' ? 35 : this.pk === 'egg' ? 24 : 16)) + 10
      t.x = (W - t.width) / 2; t.y = Z[2] + 12; t.height = this.pn >= 0 && this.goalT ? 74 : 40
      if (this.clashMode) {
        t.width = Math.min(W * 0.38, 260); t.height = 56
        t.x = (W + Z[0] - Z[1] - 150 - t.width) / 2
      }
      rects[h?.on ? 6 : 5] = t
    } else rects.length = h?.on ? 6 : 5
    const up = icon && !off && !hit ? 66 : 22
    for (const r of rects) {
      if (px + 26 <= r.left || px - 26 >= r.right || py + 22 <= r.top || py - up >= r.bottom) continue
      this.best = Infinity; this.bx = px; this.by = py
      if (Math.abs(this.mx - px) + Math.abs(this.my - py) < 120) this.fit(this.mx, this.my, px, py, up)
      if (this.best === Infinity) for (const a of rects) {
        this.fit(a.left - 26, py, px, py, up); this.fit(a.right + 26, py, px, py, up)
        this.fit(px, a.top - 22, px, py, up); this.fit(px, a.bottom + up, px, py, up)
      }
      if (this.best === Infinity) for (const a of rects) for (const c of rects) {
        this.fit(a.left - 26, c.top - 22, px, py, up); this.fit(a.left - 26, c.bottom + up, px, py, up)
        this.fit(a.right + 26, c.top - 22, px, py, up); this.fit(a.right + 26, c.bottom + up, px, py, up)
      }
      px = this.bx; py = this.by; break
    }
    if (!hit && (px !== tx || py !== ty)) {
      const dx = (beh ? tx : (v.x * 0.5 + 0.5) * W) - px, dy = (beh ? H : (0.5 - v.y * 0.5) * H) - py
      if (Math.abs(dx) + Math.abs(dy) > 1) a = Math.atan2(dx, -dy)
    }
    const ic = icon && !off && !hit ? icon : ''; /* 正上方的眼睛往旁邊讓，不和標記疊在一起 */ const dx = px - W / 2, mv = ic && Math.abs(dx) < 78 && py < 215 ? (dx > 0 ? -1 : 1) * (78 - Math.abs(dx)) : 0; if (Math.abs(mv - this.eyeX) > 3 || !mv && this.eyeX) { this.eyeX = mv; $('#eye').style.transform = mv ? `translateX(${Math.round(mv)}px)` : '' } if (this.markIcon !== ic) {
      this.markIcon = this.mk.dataset.mk = ic
      // 目標暫時移到畫面外只隱藏圖案，回來不用重建同一張 SVG。
      if (ic && this.drawnIcon !== ic) { this.drawnIcon = ic; this.mk.querySelector('.mi')!.innerHTML = ICON[ic] ?? '' }
    }
    this.op('1'); px = Math.round(px * 2) / 2; py = Math.round(py * 2) / 2; a = Math.round(a * 50) / 50; if (px !== this.mx || py !== this.my) { this.mx = px; this.my = py; this.mk.style.transform = `translate(${px}px,${py}px)` } if (a !== this.ar) { this.ar = a; (this.mk.firstElementChild as HTMLElement).style.transform = `rotate(${a}rad)` } return hit }
  /** 瀏海、圓角佔掉的寬度：左右上下 */ private safe = [0, 0, 0, 0]; private inset() { this.width = innerWidth; this.height = innerHeight; this.controls = undefined; const c = getComputedStyle(document.documentElement); this.safe = ['--sl', '--sr', '--st', '--sb'].map((k) => parseFloat(c.getPropertyValue(k)) || 0) }
  private markIcon = ''; private drawnIcon = ''; private mx = -1; private my = -1; private op(v: string) { if (v !== this.mo) { this.mo = v; this.mk.style.opacity = v } }
  update(dt: number) { this.onTick?.(dt); if (this.objT > 0 && (this.objT -= dt) <= 0) $('#obj').classList.remove('on'); if (this.popT > 0 && (this.popT -= dt) <= 0) $('#pop').className = ''; if (this.toastT > 0 && (this.toastT -= dt) <= 0) $('#toast').className = ''; if (this.capT > 0 && (this.capT -= dt) <= 0) $('#cap').classList.remove('on') }
}
