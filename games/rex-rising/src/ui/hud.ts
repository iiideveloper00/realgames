import type { Hand } from './hand'
import * as THREE from 'three'
import { SOFT_LIMIT, SOFT_RING } from '../game/input'
import { clamp } from '../core/g'
const I = (d: string, extra = '') => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${d}${extra}</svg>`
/** 圖示全部手繪 */
export const ICON: Record<string, string> = {
  bug: I('<path d="M32 15v41M32 26Q2 0 5 20q1 7 27 6Q6 29 8 40q4 9 24-14Q61 0 59 20q-1 7-27 6 27 3 24 14-4 9-24-14"/><circle cx="32" cy="12" r="5"/>'),
  croc: I('<path d="M4 33l23-7 5-8 7 5 6-5 14 6-6 16-34 4L4 40Z M6 36l46-4M18 36l4 5 3-6m9-1 3 5 4-6"/><circle cx="34" cy="25" r="2"/>'),
  whip: I('<path d="M8 12q31 0 25 23Q31 45 12 46q13-6 9-13Q18 28 6 29Z" fill="currentColor"/><path d="M8 53Q58 53 51 17m-9 11 9-13 9 12M35 49l8 6M49 42l9 3"/>'),
  snag: I('<path d="m17 55 9-8 4-36 7-4 1 20 13-11-2 8-11 12 1 11 10 8ZM28 33 14 22l-2-9 7 7 9 3"/>'),
  ram: I('<path d="M5 44Q6 25 26 24l12 5 5 11-22 2-6 10M22 33h3M41 17l6-9m1 16 10-3m-8 12 9 5M35 17l-5-8"/><path d="m22 47 14-1"/>'),
  bridge: I('<path d="M4 27Q31 10 60 27v15h-9q-3-25-19-23Q15 19 13 42H4ZM6 52q7-6 14 0t14 0 14 0 11 0"/>'),
  dive: I('<path d="M5 40q7-5 14 0t14 0 14 0 12 0M7 51q6-4 13 0t13 0 13 0 11 0M12 27Q32 6 52 27Q32 43 12 27Z"/><circle cx="32" cy="26" r="6" fill="currentColor"/>'),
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
const hunt = ['foot','bite','nest']
const stages = [
  'crack bug hid','nest egg eat','foot sniff duo','foot pounce bite','foot bite eat',
  'nest foot roar','foot dodge bite','foot dodge bite','foot roar push','foot dodge bite',
  'foot lift nest','roar lift nest','duo bite crack','foot bite duo','duo lift nest',
  'bite roar duo','foot push claw','dodge push claw','dive fish bite','dive croc bite','duo ram bridge', 'egg whip nest','snag block duo'
].map(s=>s.split(' '))
const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T
/** 載入時先把整套遊玩介面疊在底圖上面畫一遍（1% 不透明，看不見）。向量圖示和陰影第一次出現時，瀏覽器的顯示卡行程要現場編譯，會停 60–250 毫秒；先畫過，開玩和暫停時就不會頓。回傳收掉用的函式 */
export function prime() {
  const w = document.createElement('div'); w.inert = true; w.style.cssText = 'position:fixed;inset:0;z-index:99;opacity:.01;will-change:opacity;pointer-events:none;contain:strict'
  const layer = (hand: string, eye: string, icon: string) => { const h = $('#hud').cloneNode(true) as HTMLElement, q = (s: string) => h.querySelector<HTMLElement>(s)!; h.className = 'play'; q('#act .ic').innerHTML = icon; q('#act').hidden = false; q('#obj').textContent = '暴龍崛起'; q('#obj').className = 'on'; q('#pips').className = 'eat echo'; q('#pips').innerHTML = '<i class="now">' + ICON.bite + '</i><i>' + ICON.roar + '</i>'; q('#boss').className = 'on'; q('#boss span').innerHTML = ICON.fish; q('#push').className = 'on'; q('#cap').textContent = q('#toast').textContent = '森林的早晨'; q('#cap').className = q('#toast').className = 'on'; q('#pop').innerHTML = ICON.fin; const hd = $('#hand').cloneNode(true) as HTMLElement; hd.className = hand; hd.style.transform = 'translate(200px,200px)'; h.append(hd); q('#mark .mi').innerHTML = ICON.hid; q('#mark').dataset.mk = 'hid'; for (const s of ['#pop', '#mark', '#wind', '#hid', '#stick', '#ffw']) q(s).style.opacity = '1'; q('#eye').style.cssText = 'opacity:1;--v:.6'; q('#eye').className = eye; q('#mark').style.transform = 'translate(300px,150px)'; w.append(h) }
  layer('tap on', '', ICON.bite + ICON.roar + ICON.dodge + ICON.ram + ICON.bridge + ICON.whip + ICON.snag); layer('drag on', 'hot', ICON.pounce + ICON.sniff + ICON.crack + ICON.eat); const m = $('#menu').cloneNode(true) as HTMLElement; m.className = 'on'; w.append(m); document.body.append(w); return () => w.remove()
}
export class Hud {
  leftHand = false
  root = $('#hud'); private hpv = 1; private mk: HTMLElement; private stick: HTMLElement; private toastT = 0; onAct?: () => void; onPause?: () => void; onTick?: (dt: number) => void; private lastCtx = ''; private lastHot = false; private lastUse = true; private lf_ = { hp: -1, gr: -1, low: false }; private dg = -1; private pv = -1; private ev = -1; private wd = { on: false, a: 0, bad: false }; private jo = false; private jp = [0, 0, 0, 0]; private mo = ''; private ar = 1e9; private bf = -1; private v = new THREE.Vector3(); private capT = 0; private bossOn = false; private upK = 0; private eyeX = 0
  // 預先記下視窗大小，避免更新搖桿之後又為了投影、避讓去讀版面。
  width = 0; height = 0
  constructor() { this.inset(); addEventListener('resize', () => { this.inset(); this.rest() });
    this.root.innerHTML = `<div id="vig"></div><div id="bars"><i></i><i></i></div>
    <div id="life"><div class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42"/><circle class="gr" cx="50" cy="50" r="42" pathLength="100"/><circle class="hb" cx="50" cy="50" r="34" pathLength="100"/><circle class="hp" cx="50" cy="50" r="34" pathLength="100"/></svg><div class="ic">${ICON.foot}</div></div></div>
    <div id="steps"></div><div id="obj"></div><div id="pips"></div><div id="push"><i></i><b></b></div><div id="boss"><span></span><div><i></i></div></div><div id="eye">${ICON.eye}<i></i></div><div id="wind">${ICON.arrow}</div><div id="hid">${ICON.hid}</div><div id="mark" data-mk=""><div class="ar"></div><div class="mi"></div><span></span></div><div id="cap"></div><div id="toast"></div><div id="pop"></div>
    <button id="pause" aria-label="暫停">${ICON.pause}</button><button id="act"><span class="ic"></span></button><div id="stick"><i></i><u></u><svg viewBox="0 0 128 128" fill="currentColor"><path d="m64 9 8 10H56ZM64 119l8-10H56ZM9 64l10 8V56ZM119 64l-10 8V56Z"/></svg></div><div id="ffw">${ICON.ffw}</div><div id="fade"></div><div id="card"></div>`
    this.mk = $('#mark'); this.stick = $('#stick'); this.rest()
    const press = (id: string, f: () => void) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); b.classList.add('dn'); f() }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => b.classList.remove('dn')) }
    $('#act').addEventListener('animationend', e => { if (e.animationName === 'pop') $('#act').classList.remove('pop') })
    this.mk.addEventListener('animationend', e => { if (e.animationName === 'markerGlow') this.mk.classList.remove('hey') })

    press('#act', () => this.onAct?.()); $('#pause').addEventListener('click', () => this.onPause?.())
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
  /** 用得到才顯示。 */
  ctx(k: string, label: string, hot = false, use = true) { if (k === this.lastCtx && hot === this.lastHot && use === this.lastUse) return; this.lastHot = hot; const b = $('#act'); if (use !== this.lastUse) { this.lastUse = use; b.classList.toggle('dim', !use); b.hidden = !use; this.controls = undefined } if (!use) b.classList.remove('pop','dn'); if (use && (k !== this.lastCtx || !b.classList.contains('hot'))) { this.lastCtx = k; b.dataset.k = k; b.querySelector('.ic')!.innerHTML = ICON[k] ?? ''; b.setAttribute('aria-label', label); b.classList.add('pop') } b.classList.toggle('hot', hot) }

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
  /** 結算卡片開著 */ carded = false; card(html: string | null, result = false) { if (this.carded !== !!html) this.controls = undefined; this.carded = !!html; const c = $('#card'); if (html) c.classList.toggle('result', result); c.classList.toggle('on', !!html); document.body.classList.toggle('card', !!html); if (html) c.innerHTML = html }
  result(stars:number, next:string, replay:string, home='fin') {
    const main = next ? `<button id="${next}">下一關</button>` : `<button id="${home}">回巢</button>`
    const back = next ? `<button class="b2" id="${home}" aria-label="主頁">${ICON.nest}</button>` : ''
    this.card(`<div class="un">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div><div><button class="b2" id="${replay}" aria-label="重玩">${ICON.again}</button>${main}${back}</div>`,true)
  }
  /** 正在示範必要的操作 */ teaching = false; private sk_ = ''; /** 過場可以點一下快轉 */ skippable(on: boolean, go = false) { const v = on ? go ? 'on go' : 'on' : ''; if (v !== this.sk_) { this.sk_ = v; $('#ffw').className = v } }
  /** 搖桿圈上的橘色指向：現在該往哪推。a 是相對鏡頭的角度，null 收起 */ point(a: number | null) { if (a === this.pa) return; const e = this.stick.querySelector<HTMLElement>('u')!; if (a === null) e.style.opacity = '0'; else { if (this.pa === null) e.style.opacity = '1'; e.style.transform = `rotate(${-a}rad)` } this.pa = a } private pa: number | null = null
  /** 搖桿沒碰之前待著的位置 */ base: [number, number] = [0, 0]; private rest() { this.base = [this.leftHand ? this.width - this.safe[1] - 112 : this.safe[0] + 112, this.height - this.safe[3] - (this.height < 381 ? 92 : 102)]; if (!this.jo) { this.jp.fill(0); this.stick.style.transform = `translate(${this.base[0]}px,${this.base[1]}px)`; (this.stick.firstElementChild as HTMLElement).style.transform = '' } }
  /** 卡住時：箭頭亮起、目標名再出現一次 */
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
  private bossBox = new DOMRect()
  private helpBox = new DOMRect()
  private lastGoal: unknown
  private heroX = 0
  private heroZ = 0
  private lift = 0
  private compact = false
  private arrowScale = 1
  private meter = -1
  edge = false
  hitMark(x:number,y:number) { return this.mo === '1' && Math.hypot(x-this.mx,y-this.my) <= 52 }
  swap(left: boolean) {
    this.leftHand = left; this.root.classList.toggle('swap',left)
    this.controls = undefined; this.rest()
  }
  private daily = hunt
  private segment = 0
  huntSteps(first:string, second:string | undefined, segment:number) {
    this.lastSteps = ''
    this.daily = [second ? first : 'foot',second ?? first,'nest']
    this.segment = segment === 3 ? 2 : second ? Math.max(0,segment-1) : segment
  }
  private step = 0
  private lastSteps = ''
  private lastPart = -1
  private flashFor = 0
  resetSteps() { this.pn = -1; this.step = this.flashFor = 0; this.lastSteps = ''; this.lastPart = -1; this.op('0') }
  check() { this.flashFor = .45 }
  steps(cp:number,icon:string,n?:number) {
    const row = stages[cp] ?? this.daily
    const total = [12,25,7,10,0,9,12][cp-16]
    let part = row.indexOf(icon)
    if (cp < 0) part = this.segment
    else if (cp === 0) part = icon === 'crack' ? 0 : icon === 'hid' ? 2 : 1
    else if (cp === 2) part = this.meter < 9 ? 2 : this.meter < 55 ? 1 : 0
    else if (cp === 1 || cp === 3) part = Math.max(0,this.pn)
    else if (n !== undefined) part = Math.floor(n*3/total)
    else if (cp === 15) part = this.need - 2
    else if (cp === 14) part = this.pn < 3 ? 0 : icon === 'nest' ? 2 : 1
    if (n !== undefined && n > this.lastPart && this.lastPart >= 0) this.check()
    this.lastPart = n ?? -1
    this.step = Math.max(this.step,Math.min(row.length-1,part))
    const count = n !== undefined ? n+'/'+total :
      this.pn >= 0 && this.need > 1 && cp !== 15 ? this.pn+'/'+this.need : ''
    const key = cp+'-'+this.step+'-'+icon+'-'+(this.flashFor>0)+count
    if (this.lastSteps === key) return
    this.lastSteps = key
    $('#steps').dataset.count = count
    const used = new Set([icon])
    $('#steps').innerHTML = row.map((k,i)=>{
      if (i === this.step) k = icon
      else if (used.has(k)) k = [...row,'foot','bite','nest'].find(x=>!used.has(x))!
      used.add(k)
      const cls = i === this.step ? 'now' + (this.flashFor>0 ? ' lit' : '') : i < this.step ? 'done' : ''
      return '<i class="'+cls+'">'+(ICON[k] ?? ICON.foot)+'</i>'
    }).join('')
  }
  /** 固定在投影正上方。圓標含尾巴佔 y−30 到 y+44，步驟列最下緣為 56。 */
  mark(p: THREE.Vector3 | null, cam: THREE.PerspectiveCamera, dist: number, dt: number, self?: DOMRect, icon = 'foot', head?: DOMRect, key?: unknown, hero?: {x:number;z:number}) {
    if (!p || this.carded) { this.op('0'); return false }
    const v = this.v.copy(p).project(cam), W=this.width,H=this.height,Z=this.safe
    const behind = v.z>1, x=behind ? -v.x : v.x, y=behind ? -1 : v.y
    const off = behind || Math.abs(x)>1 || Math.abs(y)>1
    const scale = off ? Math.max(Math.abs(x),Math.abs(y)) : 1
    const tx = (1+x/scale)*W/2, ty = (1-y/scale)*H/2
    const same = this.mo==='1' && key===this.lastGoal && dt>0
    const idle = same && hero && hero.x===this.heroX && hero.z===this.heroZ
    this.lastGoal=key
    if (hero) { this.heroX=hero.x;this.heroZ=hero.z }
    let px=clamp(tx,Z[0]+51,W-Z[1]-51)
    let top=Z[2]+(this.pv>=0 ? 88 : 68), bottom=H-Z[3]-20
    const rects = this.controls ??= ['pause','act','life'].map(id=>{
      const e=document.getElementById(id)!
      return new DOMRect(e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight)
    })
    const j=this.stickBox, k=this.jo?this.jp:this.base
    j.x=k[0]-64;j.y=k[1]-64;j.width=j.height=128
    rects[3]=j;rects.length=4
    if (this.bossOn) {
      const b=this.bossBox
      b.x=Z[0]+99;b.y=Z[2]+15;b.width=Math.min(W*.16,150)+6;b.height=56;rects.push(b)
    }
    const h=this.hand
    if (h?.helping) {
      const b=this.helpBox, drag=h.how==='drag'
      b.x=h.x+(drag ? this.leftHand ? -90 : 82 : -36)
      b.y=h.y+(drag ? -18 : h.y<90 ? 50 : -74)
      b.width=72;b.height=38;rects.push(b)
    }
    for (const b of rects) if (b.width && px+31>b.left && px-31<b.right) {
      if (b.top<top) top=Math.max(top,b.bottom+3)
      else bottom=Math.min(bottom,b.top-3)
    }
    const base=Math.min(bottom,off ? ty : ty-6)
    let limit=base
    for (const b of [self,head]) if (b?.width && px+31>b.left && px-31<b.right && base>b.top && base-74<b.bottom)
      limit=Math.min(limit,b.top-3)
    let compact=off || limit-top < (same && this.compact ? 78 : 74)
    // 抬升量在 0.25 秒內收斂，不讓跟拍時的目標本身落後。
    const want=base-limit
    this.lift=same ? this.lift+(want-this.lift)*(1-Math.exp(-28*dt)) : want
    if (Math.abs(this.lift-want)<.5) this.lift=want
    const radius=clamp((bottom-top)/2,7,15)
    let py=compact ? clamp(limit-radius,top+radius,bottom-radius) : Math.max(top+30,base-this.lift-44)
    if (idle) {
      const dx=px-this.mx,dy=py-this.my, k=Math.min(1,4*dt/(Math.hypot(dx,dy)||1))
      px=this.mx+dx*k;py=this.my+dy*k
      // 只看圓標本體，避免尾尖碰到呼吸中的頭部時反覆切換大小。
      if (py<top+30 || py+30>limit || py+42>ty) compact=true
    }
    // 攝影機轉動時，平滑後的圓標也要避開兩邊的頭部。
    if (!compact) for (const b of [self,head]) {
      if (b?.width && px+31>b.left && px-31<b.right && py+30>b.top && py-30<b.bottom) compact=true
    }
    if (this.edge!==off) { this.edge=off; this.mk.classList.toggle('edge',off) }
    if (this.markIcon!==icon) {
      this.markIcon=this.mk.dataset.mk=icon
      if (icon && this.drawnIcon!==icon) { this.drawnIcon=icon; this.mk.querySelector('.mi')!.innerHTML=ICON[icon] ?? ICON.foot }
    }
    const m=Math.ceil(dist)
    if (m!==this.meter) {
      this.meter=m; this.mk.querySelector('span')!.textContent=m+'m'
    }
    this.op('1')
    if (this.arrowScale!==radius/15) {
      this.arrowScale=radius/15
      ;(this.mk.firstElementChild as HTMLElement).style.scale=String(this.arrowScale)
    }
    if (this.compact!==compact) { this.compact=compact;this.mk.classList.toggle('compact',compact) }
    if (this.mx!==px || this.my!==py) {
      this.mx=px;this.my=py;this.mk.style.transform='translate('+px+'px,'+py+'px)'
    }
    const a=off ? Math.atan2(tx-px,py-ty) : Math.PI
    if (a!==this.ar) {
      this.ar=a; (this.mk.firstElementChild as HTMLElement).style.transform='rotate('+a+'rad)'
    }
    return true
  }
  /** 瀏海、圓角佔掉的寬度：左右上下 */ private safe = [0, 0, 0, 0]; private inset() { this.width = innerWidth; this.height = innerHeight; this.controls = undefined; this.lastGoal = undefined; const c = getComputedStyle(document.documentElement); this.safe = ['--sl', '--sr', '--st', '--sb'].map((k) => parseFloat(c.getPropertyValue(k)) || 0) }
  private markIcon = ''; private drawnIcon = ''; private mx = -1; private my = -1; private op(v: string) { if (v !== this.mo) { this.mo = v; this.mk.style.opacity = v } }
  update(dt: number) { this.flashFor -= dt; this.onTick?.(dt); if (this.objT > 0 && (this.objT -= dt) <= 0) $('#obj').classList.remove('on'); if (this.popT > 0 && (this.popT -= dt) <= 0) $('#pop').className = ''; if (this.toastT > 0 && (this.toastT -= dt) <= 0) $('#toast').className = ''; if (this.capT > 0 && (this.capT -= dt) <= 0) $('#cap').classList.remove('on') }
}
