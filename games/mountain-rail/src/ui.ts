/** 抬頭顯示、操縱桿、各畫面。只管外觀與輸入，不含遊戲規則。 */
import { clamp, hy as hyp, lerp, VH, VW } from './util.ts'
const S = (d: string, w = 24) => `<svg viewBox="0 0 ${w} 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
export const ICON: Record<string, string> = {
  couple: S('<path d="M9 7H6a5 5 0 0 0 0 10h3m6 0h3a5 5 0 0 0 0-10h-3M7 12h10M12 3v5m-2-2 2 2 2-2" stroke-width="2.4"/>'),
  man: S('<circle cx="12" cy="16" r="5" fill="currentColor" fill-opacity=".22"/><circle cx="12" cy="7.6" r="3.4"/><path d="M7.200 14.200L3.500 11.500M16.800 14.200l3.700-2.700M11 7.200v.01M13.200 7.200v.01M12 15v.01M12 17.600v.01"/>'), fan: S('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 10c-2-3-1-6 1.500-6.500M14 12c3-2 6-1 6.500 1.500M12 14c2 3 1 6-1.500 6.500M10 12c-3 2-6 1-6.500-1.500"/>'), flake: S('<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.500 4.200L12 6.500l2.500-2.300M9.500 19.800L12 17.500l2.500 2.300M4 10.600l3.200-1L6.500 6.200M20 13.400l-3.200 1 .700 3.400M20 10.600l-3.200-1 .700-3.400M4 13.400l3.200 1-.700 3.400"/>'),
  pause: S('<path d="M8 5v14M16 5v14" stroke-width="3.4"/>'), cam: S('<path d="M3 8h3l1.6-2.6h5L14 8h3v10H3z"/><circle cx="10" cy="12.8" r="3"/><path d="M17 11l4-2v7l-4-2"/>'),
  coal: S('<path d="M20.5 3.5l-8 8"/><path d="M18.6 2.6l2.9 2.9"/><path d="M13.6 9.2l1.7 1.7c.7 2.8-1.6 6.6-5 9.2-2.2.9-5.200-1.500-5.900-3.900 2.300-3.600 5.900-7 9.200-7z" fill="currentColor" fill-opacity=".22"/><path d="M7.500 14.800l1.600-1.100 1.600.900M8.600 17.300l1.700-.600"/>'),
  water: S('<path d="M12 3c3.600 4.600 5.800 7.700 5.800 11a5.800 5.800 0 0 1-11.600 0C6.200 10.700 8.400 7.600 12 3z" fill="currentColor" fill-opacity=".22"/><path d="M9 14.500a3.200 3.200 0 0 0 2.600 3"/>'),
  steam: S('<path d="M8 21c-3-3 3-5 0-9s3-5 0-9M13 21c-3-3 3-5 0-9s3-5 0-9M18 21c-3-3 3-5 0-9s3-5 0-9"/>'),
  sand: S('<path d="M7 3h10l-3.300 5.400h-3.400z" fill="currentColor" fill-opacity=".22"/><path d="M12 11v.1M10.600 13.600v.1M13.400 13.600v.1M9.400 16.400v.1M12 16.200v.1M14.600 16.400v.1" stroke-width="2.200"/><path d="M4 20.500h16"/>'),
  rev: S('<path d="M8 20V5M4.500 8.500L8 5l3.500 3.500M16 4v15M12.500 15.500L16 19l3.500-3.500"/>'), wheel: S('<circle cx="12" cy="12" r="8.600"/><circle cx="12" cy="12" r="2.400"/><path d="M12 3.400v6.200M12 14.400v6.200M3.400 12h6.200M14.400 12h6.200"/>'),
  coin: S('<circle cx="12" cy="12" r="8.800" fill="#c9973f" stroke="#7a5418"/><circle cx="12" cy="12" r="6" stroke="#7a5418" stroke-width="1.300"/><path d="M8.600 14.500h6.800M9.600 9.500h4.800v3H9.600zM12 9.500v3" stroke="#5e3f10" stroke-width="1.400"/>'),
  star: S('<path d="M12 3.200l2.600 5.700 6.200.700-4.600 4.200 1.200 6.100L12 16.900l-5.400 3 1.200-6.100-4.600-4.200 6.200-.700z" fill="currentColor"/>'), star0: S('<path d="M12 3.200l2.600 5.700 6.200.700-4.600 4.200 1.200 6.100L12 16.900l-5.400 3 1.200-6.100-4.600-4.200 6.200-.700z" opacity=".45"/>'),
  sun: S('<circle cx="12" cy="12" r="4.400" fill="#ffc95a" stroke="#ffdf9c"/><path d="M12 2.500v2.600M12 18.900v2.600M2.500 12h2.600M18.900 12h2.600M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M18.700 5.300l-1.800 1.800M7.100 16.900l-1.800 1.800" stroke="#ffdf9c"/>'), dawn: S('<path d="M6 15a6 6 0 0 1 12 0" fill="#ffb15a" stroke="#ffd9a0"/><path d="M2.500 15h19M5 19c2-1.400 4-1.400 6 0s4 1.400 8 0M12 3v3M4.600 7l2 1.800M19.400 7l-2 1.800" stroke="#ffe9cc"/>'), dusk: S('<path d="M6 14a6 6 0 0 1 12 0" fill="#ff7d45" stroke="#ffb48a"/><path d="M2.500 14h19M6 17.500h12M9 21h6" stroke="#ffc9a4"/>'), fog: S('<path d="M3 7h13M6 11h15M3 15h14M8 19h12" stroke="#d5e0e2" stroke-width="2.200"/>'), rain: S('<path d="M7 13.500a4 4 0 0 1 .4-8 5.200 5.200 0 0 1 9.900 1.300A3.500 3.500 0 0 1 17 13.500z" fill="#6f8794" stroke="#c4d6de"/><path d="M8 16.500l-1.200 3.500M12.500 16.500l-1.200 3.500M17 16.500l-1.200 3.500" stroke="#9cd0ea"/>'), moon: S('<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z" fill="#e8dfb4" stroke="#fff3c8"/>'), horn: S('<path d="M9 21V11.500c0-2 1.300-3 3-3s3 1 3 3V21zM8 21h8M12 8.500V5M9 3.500h6M9 14h6"/><path d="M18 6c1.500 1 1.500 3 0 4M6 6c-1.500 1-1.500 3 0 4"/>'), car: S('<rect x="2.500" y="6" width="19" height="10" rx="1.500"/><path d="M6 9h3v3H6zM10.500 9h3v3h-3zM15 9h3v3h-3z"/><circle cx="7" cy="18.500" r="1.800"/><circle cx="17" cy="18.500" r="1.800"/>'),
  back: S('<path d="M14.500 5l-7 7 7 7" stroke-width="3"/>'), play: S('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'), retry: S('<path d="M19 12a7 7 0 1 1-2.200-5.100M19 3.500V8h-4.500" stroke-width="2.400"/>'), home: S('<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6" stroke-width="2.100"/>'), ok: S('<path d="M5 12.500l4.500 4.500L19 7.500" stroke-width="3"/>'), lock: S('<rect x="5.500" y="11" width="13" height="9" rx="1.800" fill="currentColor" fill-opacity=".25"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2"/>'),
  map: S('<path d="M3.500 6.500L9 4l6 2.500L20.500 4v13.500L15 20l-6-2.500L3.500 20zM9 4v13.500M15 6.500V20" fill="currentColor" fill-opacity=".16"/>'), tools: S('<path d="M14.800 6.200a4.200 4.200 0 0 1 5.200-1.400l-2.700 2.700.400 1.800 1.800.400 2-2a4.200 4.200 0 0 1-5.600 5L8 20.500a2.100 2.100 0 0 1-3-3l7.800-7.800a4.200 4.200 0 0 1 2-3.500z" fill="currentColor" fill-opacity=".2"/>'), gear: S('<circle cx="12" cy="12" r="3.200"/><path d="M12 2.800v3M12 18.200v3M2.800 12h3M18.200 12h3M5.500 5.500l2.100 2.100M16.400 16.400l2.100 2.100M18.500 5.500l-2.100 2.100M7.600 16.400l-2.100 2.100" stroke-width="2.800"/><circle cx="12" cy="12" r="6.300"/>'), day: S('<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 9.500h17M8 3v4M16 3v4" stroke-width="2.200"/>'),
  clock: S('<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2.200"/>'), bag: S('<path d="M8.500 7.500C5 11 4.500 20.500 7 20.500h10c2.500 0 2-9.500-1.500-13zM8 4.500l1.500 3h5l1.500-3-2 .8-2-1-2 1z" fill="currentColor" fill-opacity=".22"/><path d="M9 14l3 2 3-2"/>'), log: S('<ellipse cx="6.500" cy="14" rx="3" ry="4"/><path d="M6.500 10L18 7c1.700 0 3 1.800 3 4s-1.300 4-3 4L6.500 18M6.500 13.200v1.600"/>'), brake: S('<path d="M9 3.500v17" stroke-width="3.200" stroke-opacity=".45"/><rect x="2.500" y="8.500" width="13" height="5.500" rx="2.700" fill="currentColor"/><path d="M20 15V6M17 9l3-3.200L23 9" stroke-width="2.300"/>'), stamp: S('<circle cx="12" cy="12" r="8.500"/><path d="M12 7l1.500 3.300 3.500.400-2.600 2.400.700 3.500L12 14.900l-3.100 1.700.700-3.500L7 10.700l3.500-.400z"/>'), town: S('<path d="M3.500 20V11l5-4.500 5 4.500v9zM13.500 20v-7l3.500-3 3.500 3v7zM7 20v-4.500h3V20" fill="currentColor" fill-opacity=".2"/>'),
  music: S('<path d="M9 18V5.500l10-2V16"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="16" r="2.500" fill="currentColor"/>'), sfx: S('<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z" fill="currentColor" fill-opacity=".3"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'), voice: S('<path d="M4 5.500h16v10.500h-8.500L7 20v-4H4z" fill="currentColor" fill-opacity=".2"/><path d="M8 10.800h.1M12 10.800h.1M16 10.800h.1" stroke-width="2.600"/>'), pic: S('<rect x="3.500" y="5" width="17" height="14" rx="1.500"/><path d="M4 16l5-5 4 4 2.500-2.500L20 17"/><circle cx="15.500" cy="9" r="1.400"/>'), zin: S('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L20.500 20.500M7.500 10.500h6M10.500 7.500v6" stroke-width="2.400"/>'), zout: S('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L20.500 20.500M7.500 10.500h6" stroke-width="2.400"/>'),
  eco: S('<rect x="2.500" y="7" width="16.500" height="10.500" rx="2.400"/><path d="M21.500 10.500v3.500" stroke-width="2.600"/><path d="M7 14.800c-.6-3.800 2.400-6 7.200-5.700.3 4.600-2.700 7-6 5.200M7 15.600c1.200-2.300 2.700-3.500 4.600-4.300" stroke-width="1.600"/>'),
  q: S('<path d="M8 9a4 4 0 1 1 5.600 3.700c-1.100.5-1.600 1.200-1.600 2.500" stroke-width="2.600"/><circle cx="12" cy="19.200" r="1.700" fill="currentColor" stroke="none"/>'),
  /* 桿子上的牌子：綠的往上＝走，紅的八角牌＝停 */ fast: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#2f8a45" stroke="#f4e6c4" stroke-width="3"/><path d="M11 20l9-9 9 9M11 29l9-9 9 9" fill="none" stroke="#fff" stroke-width="4.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  halt: '<svg viewBox="0 0 40 40"><path d="M13 2.500h14L37.500 13v14L27 37.500H13L2.500 27V13z" fill="#c3281a" stroke="#f4e6c4" stroke-width="3" stroke-linejoin="round"/><rect x="9" y="16" width="22" height="8" rx="1.500" fill="#fff"/></svg>',
  /* 司爐：戴帽子的人 */ crew: '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="9" fill="#f0c9a0"/><path d="M9 18c0-8 5-12 11-12s11 4 11 12z" fill="#23405e" stroke="#d8ae62" stroke-width="1.6"/><path d="M7 18.500h26" stroke="#d8ae62" stroke-width="3" stroke-linecap="round"/><path d="M8 37c1-6 6-8 12-8s11 2 12 8z" fill="#23405e"/><circle cx="16.600" cy="23" r="1.300" fill="#33200f"/><circle cx="23.400" cy="23" r="1.300" fill="#33200f"/><path d="M17 26.800c2 1.600 4 1.600 6 0" stroke="#33200f" stroke-width="1.300" fill="none" stroke-linecap="round"/></svg>',
  /* 前方標記 */ /* 月台雨棚下有人在等 */ stn: S('<path d="M2 7.500L12 3l10 4.500" stroke-width="2.600"/><path d="M4.500 8v12.500M19.500 8v12.500M2 20.800h20"/><circle cx="12" cy="11" r="2.200" fill="currentColor"/><path d="M12 13.500v3.500M10.500 20.500l1.500-3.500 1.500 3.500M9 15l3-1 3 1"/>'), cow: S('<path d="M4 5c0 3 2 4 4 4M20 5c0 3-2 4-4 4M8 9h8l-1 7c-.4 2.400-1.500 4-3 4s-2.600-1.600-3-4z" fill="currentColor" fill-opacity=".25"/><path d="M10.200 12.500v.1M13.800 12.500v.1"/>'), warn: S('<path d="M12 3.500L22 20.500H2z" fill="currentColor" fill-opacity=".25" stroke-width="2.200"/><path d="M12 9.500v5.500M12 17.800v.1" stroke-width="2.600"/>'),
  lamp: S('<rect x="1" y="7" width="22" height="10" rx="4"/><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>'),
  sw: S('<path d="M5 21V12M5 12L17 4"/><circle cx="18" cy="3.700" r="2" fill="currentColor"/><path d="M2.500 21h10M14 21l6-6M14 17l6 4"/>'),
}
/** 雪犁瞄準的範圍：手指按這裡才算，示範的手也只能比在這裡 */
export const inAim = (x: number) => x > VW * .2 && x < VW * .82
const heldButtons = new Set<() => void>()
let tapped = -1e9, /** 被叫停過幾次：按下以後又被叫停，那一下（點、長按）就作廢 */ cut = 0
/** 任何一根手指點一下都算。瀏覽器的 click 只認第一根手指，另一手按著拉桿時選單會沒反應 */
export function onTap(e: HTMLElement, f: () => void) {
  let id = -1, c = 0; e.addEventListener('pointerdown', v => { if (!v.button) { id = v.pointerId; c = cut } }); e.addEventListener('pointercancel', () => { id = -1 })
  e.addEventListener('pointerup', v => { if (v.pointerId !== id) return; id = -1; if (c !== cut) return; const r = e.getBoundingClientRect(), m = 14; if (v.clientX < r.left - m || v.clientX > r.right + m || v.clientY < r.top - m || v.clientY > r.bottom + m) return; tapped = performance.now(); f() })
  e.addEventListener('click', v => { if (v.isTrusted && (v.detail && c !== cut || performance.now() - tapped < 600)) return; f() }) // 鍵盤與輔助工具
}
/** 點面板外面就關；剛打開的那一下不算，免得連點兩下馬上關掉 */
export function onOut(scr: HTMLElement, f: () => void) {
  let id = -1, c = 0; const t0 = performance.now(), out = (v: PointerEvent) => !(v.target as HTMLElement).closest('.card,.vo,button'); scr.addEventListener('pointerdown', v => { if (out(v) && !v.button && performance.now() - t0 > 260) { id = v.pointerId; c = cut } })
  scr.addEventListener('pointerup', v => { if (v.pointerId !== id) return; id = -1; if (c !== cut || !out(v)) return; tapped = performance.now(); f() }); scr.addEventListener('pointercancel', () => { id = -1 })
}
/** 按住一下才算：會離開這一趟的按鈕，小孩誤碰不會退出 */
export function onHold(e: HTMLElement, f: () => void, ms = 600) {
  let id = -1, t = 0, c = 0; const cancel = () => stop(false), stop = (miss: boolean) => { if (id < 0) return; heldButtons.delete(cancel); id = -1; clearTimeout(t); e.classList.remove('dn'); if (miss) { e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); /* 短點沒用：就在這顆按鈕上示範按住 */ if (!e.classList.contains('demo')) { e.insertAdjacentHTML('beforeend', TAP()); e.classList.add('demo') } } }
  e.style.setProperty('--h', ms + 'ms'); e.addEventListener('pointerdown', v => { if (v.button || id >= 0) return; id = v.pointerId; c = cut; heldButtons.add(cancel); e.classList.add('dn'); t = window.setTimeout(() => { const ok = c === cut && e.isConnected; stop(false); if (ok) f() }, ms) }); /* 觸控的手指滑出去不會送 pointerleave，要自己看位置 */ e.addEventListener('pointermove', v => { if (v.pointerId !== id) return; const r = e.getBoundingClientRect(), m = 10; if (v.clientX < r.left - m || v.clientX > r.right + m || v.clientY < r.top - m || v.clientY > r.bottom + m) stop(true) }); for (const k of ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture'] as const) e.addEventListener(k, v => { if (v.pointerId === id) stop(true) }); e.addEventListener('click', v => { if (!v.isTrusted || !v.detail) f() })
}
const KNOB = (c: string, d: string) => `<svg viewBox="0 0 100 60"><defs><linearGradient id="k${c.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".28" stop-color="${c}"/><stop offset=".72" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7b0"/><stop offset=".45" stop-color="#c99643"/><stop offset="1" stop-color="#6d4a16"/></linearGradient></defs><rect x="26" y="20" width="48" height="20" rx="5" fill="url(#br)" stroke="#3a270b"/><rect x="2" y="13" width="28" height="34" rx="13" fill="url(#k${c.slice(1)})" stroke="${d}" stroke-width="1.500"/><rect x="70" y="13" width="28" height="34" rx="13" fill="url(#k${c.slice(1)})" stroke="${d}" stroke-width="1.500"/><circle cx="50" cy="30" r="9.500" fill="url(#br)" stroke="#3a270b"/><circle cx="50" cy="30" r="3.200" fill="#3d2a0e"/></svg>`
const HAND = `<svg viewBox="0 0 64 72"><path d="M25 40V13.500a5 5 0 0 1 10 0V31l14.500 3.200c4 .9 6 3.600 5.500 7.800l-2 14c-.8 6-4.500 11-11 11H31c-4 0-7-1.600-9.500-5L10.500 47c-1.700-2.500-1-5.300 1.200-6.800 2.200-1.400 5-1 6.900 1z" fill="#fff6e4" stroke="#33251a" stroke-width="2.600" stroke-linejoin="round"/><path d="M35 31v10M44 33.500V42" stroke="#33251a" stroke-width="2.200" stroke-linecap="round"/></svg>`
/** 選單上的示範手：點在主要的按鈕上。w＝停幾秒沒按才出現 */
export const TAP = (w = 0) => `<span class="hand on" style="animation-delay:${w}s">${HAND}</span>`
const signals = ['sun', 'man', 'star']
export type Input = { reg: number, brake: number, sand: boolean, whistle: number, inj: boolean, hand: boolean }
export type MiniPose = { x: number, y: number, a: number, on: boolean, ax: number, ay: number, aa: number, at: string, tx: number, ty: number }
const ND = (n: number) => `<svg class="nd" id="nd${n}" viewBox="-100 -100 200 200"><path d="M-20-4L74-1.300V1.300L-20 4Z" fill="#8c1b10" stroke="rgba(0,0,0,.28)" stroke-width="2"/><circle r="9" fill="#3b2b16"/></svg>`
export type Hud = { P: number, bed: number, W: number, v: number, vmax: number, reg: number, brake: number, slip: number, sand: number, handHeat: number, diesel: boolean, /** 雪犁號：左邊的錶看雪有多重 */ plow: boolean, low: boolean, /** 只畫速度錶 */ solo: boolean, /** 還沒教到的先不畫 */ hw: boolean, hb: boolean }
const GID = { regUp: 'reg', regDown: 'reg', brkDown: 'brk', brkUp: 'brk', cord: 'cord', coal: 'coal', water: 'water', release: 'water', sand: 'sand', hand: 'hand', act: 'act', couple: 'act', rev: 'rev', saw: '', aim: '', sell: '', look: '', keep: 'reg', keepB: 'brk', mini: 'mini', cam: 'cam' }, PRESS = new Set(['coal', 'act', 'rev', 'mini', 'cam', 'sell']), HOLD = new Set(['couple', 'water', 'sand', 'hand', 'aim']), FLAT = new Set(['couple', 'cord', 'act', 'saw', 'aim', 'look', 'sell'])
export type Ghost = '' | keyof typeof GID
export class UI {
  root = document.getElementById('ui')!; inp: Input = { reg: 0, brake: 1, sand: false, whistle: 0, inj: false, hand: false }; el: Record<string, HTMLElement> = {}; private gx: CanvasRenderingContext2D; private mx: CanvasRenderingContext2D; private face?: HTMLCanvasElement; private lv: { w: HTMLElement, f: HTMLElement, v: number }[] = []; private LH = 0
  /** 玩家自己做了什麼（遊戲代勞的不算） */ onDid = (_: string) => { }; onCoal = () => { }; onPause = () => { }; onMap = () => { }; onCam = () => { }; onRev = () => { }; onNotch = (_: string) => { }; onAct = () => { }; onAny = () => { }; onDrag = (_x: number, _y: number) => { }; /** 現在能不能滑空白處開車、車是不是停著 */ free = () => false; /** 雪犁：手指碰畫面中間就是瞄準 */ aims = () => false; onAim = (_x: number, _y: number, _on: boolean) => { }; stopped = () => false; drag = false; private capT = 0; private ghostT = 0; private ghostK: Ghost = ''
  onSignal = (_: number) => {}
  signals(seq: readonly number[], index: number, hint: boolean, group: number) {
    this.root.classList.toggle('routing', index < seq.length)
    if (index >= seq.length) { if (this.fitPending) this.fit(); return }
    this.el.pattern.innerHTML = `<b>${group}/3</b>` + seq.map((n,i) => `<span class="${i < index ? 'lit' : i === index ? 'target' : ''}">${ICON[signals[n]]}</span>`).join('')
    for (let i=0; i<3; i++) this.el['lamp'+i].classList.toggle('guide', hint && i === seq[index])
  }
  constructor() {
    const lev = (id: string, lab: string, c: string, d: string) => `<div class="lever hit" id="${id}"><div class="slot"><div class="fill"></div></div>${[0, 25, 50, 75, 100].map(t => `<div class="tick" style="bottom:calc(11% + ${t * .84}%)"></div>`).join('')}<div class="kw"><div class="knob">${KNOB(c, d)}</div></div><div class="lab" aria-label="${lab}">${ICON[id === 'reg' ? 'fast' : 'halt']}</div></div>`
    this.root.innerHTML = `<div id="vig"></div><div id="hud" class="hide"><button id="mini" class="hit" aria-label="放大地圖"><canvas id="minic"></canvas><svg id="mtr" viewBox="-14 -14 28 28"><circle r="13" fill="rgba(200,40,20,.26)"/><path d="M9.5 0L4.9 4.3H-8V-4.3H4.900Z" fill="#c62f1c" stroke="#fff6df" stroke-width="1.700" stroke-linejoin="round"/><circle cx="3.400" r="1.900" fill="#1c1a18"/><path d="M-6.400-2.800h3.800v5.600h-3.800z" fill="#ffd98a"/></svg><svg id="mar" viewBox="-8 -8 16 16"><path d="M7 0L-4 5.500V-5.500Z" fill="#c62f1c" stroke="#fff6df" stroke-width="1.400"/></svg><span id="mwh"></span><svg id="mzo" viewBox="0 0 16 16"><path d="M10.2 10.2L14.2 14.2M6.500 4.300v4.400M4.300 6.500h4.400" stroke-width="1.700"/><circle cx="6.500" cy="6.500" r="4.700" stroke-width="1.500"/></svg></button><div id="goal"></div><div id="lim"></div><div id="gau"><canvas id="gauc"></canvas><i id="bw"></i><i id="bb"></i>${ND(1)}${ND(2)}</div><div id="stopm" class="hide"><canvas id="stc"></canvas><i id="smp"></i><i id="smt"></i></div>${lev('reg', '汽門', '#2f8a45', '#124021')}${lev('brk', '煞車', '#b3261a', '#4c0d07')}
      <button class="rb hit" id="coal" aria-label="加煤">${ICON.coal}</button><button class="rb hit" id="water" aria-label="加水">${ICON.water}</button><button class="rb hit" id="sand" aria-label="撒砂">${ICON.sand}<svg class="ring" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="none" stroke="#ffd27a" stroke-width="3" pathLength="100" stroke-dasharray="100 100"/></svg></button><button class="rb hit hide" id="rev" aria-label="前進後退">${ICON.rev}</button><button class="rb hit hide" id="hand" aria-label="手煞車">${ICON.wheel.replace('<svg', '<svg class="w"')}<svg class="ring" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="none" stroke="#ff5a2a" stroke-width="3.500" pathLength="100" stroke-dasharray="0 100"/></svg></button>
      <div id="cord" class="hit" role="button" aria-label="汽笛"><div class="r"></div><div class="h"><svg viewBox="0 0 60 74"><path d="M30 0v14" stroke="#c9ad74" stroke-width="5"/><path d="M12 58C8 40 18 16 30 14c12 2 22 26 18 44-1 5-5 8-9 8H21c-4 0-8-3-9-8z" fill="none" stroke="#3a240f" stroke-width="12"/><path d="M12 58C8 40 18 16 30 14c12 2 22 26 18 44-1 5-5 8-9 8H21c-4 0-8-3-9-8z" fill="none" stroke="#a66a35" stroke-width="8"/></svg></div></div>
      <button class="rb sm hit" id="pause" aria-label="暫停">${ICON.pause}</button><button class="rb sm hit" id="cam" aria-label="換視角">${ICON.cam}</button><button class="pl g hide" id="act"></button>
      <div id="dispatch"><div id="pattern"></div><div class="lamps">${signals.map((k,i) => `<button id="lamp${i}" class="ib" aria-label="${['太陽','雪人','星星'][i]}">${ICON[k]}${TAP()}</button>`).join('')}</div></div></div><div id="cap"></div><div id="big"></div><div id="aim"></div><div id="way"><i></i></div><div id="trail"><i></i><i></i><p><b></b><b></b><b></b><b></b></p></div><div id="ghost">${HAND}</div><div id="scr"></div><div id="fade"><i></i><i></i></div>`
    for (const e of this.root.querySelectorAll<HTMLElement>('[id]')) this.el[e.id] = e
    this.el.big.addEventListener('animationend', () => this.el.big.classList.remove('dispatch-title'))
    signals.forEach((_,i) => onTap(this.el['lamp'+i], () => { if (!this.frozen) { this.onAny(); this.onSignal(i) } }))
    this.gx = (this.el.gauc as HTMLCanvasElement).getContext('2d')!; this.mx = (this.el.stc as HTMLCanvasElement).getContext('2d')!; this.rings = [this.el.sand.querySelector('.ring circle')!, this.el.hand.querySelector('.ring circle')!]; this.lv = (['reg', 'brk'] as const).map(id => ({ w: this.el[id].querySelector('.kw') as HTMLElement, f: this.el[id].querySelector('.fill') as HTMLElement, v: -1 }))
    this.lever('reg', 'reg'); this.lever('brk', 'brake'); const hold = (id: string, f: (b: boolean) => void) => { const e = this.el[id], /** 按著的手指：全部放開才算放開 */ P = new Set<number>(); let lt = 0; const off = () => { clearTimeout(lt); P.clear(); f(false); e.classList.remove('on') }, up = (ev: PointerEvent) => { if (P.delete(ev.pointerId) && !P.size) off() }; this.drops.push(() => { if (P.size) off() }); e.addEventListener('pointerdown', ev => { ev.preventDefault(); try { e.setPointerCapture(ev.pointerId) } catch { /* 合成事件 */ } P.add(ev.pointerId); if (P.size > 1) return; /* 加煤點一下就算（先看爐火還要不要煤，再丟下去）；其他的要真的按住才算學會 */ if (id === 'coal') this.onDid(id); f(true); e.classList.add('on'); this.buzz(8); if (id !== 'coal') { clearTimeout(lt); lt = window.setTimeout(() => { if (P.size) this.onDid(id) }, 600) } this.onAny() }); e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); e.addEventListener('lostpointercapture', up) }
    // 共用動作鈕，接掛只收接觸之後新按下的那根手指。中斷立即歸零。
    let latch = -1
    const release = () => { if (latch >= 0) this.onCouple(false); latch = -1 }
    this.drops.push(release)
    this.el.act.addEventListener('pointerdown', e => {
      if (latch >= 0 || !this.free() || !this.el.act.classList.contains('ready')) return
      latch = e.pointerId
      try { this.el.act.setPointerCapture(latch) } catch { /* 合成事件 */ }
      this.onCouple(true)
    })
    for (const k of ['pointerup','pointercancel','lostpointercapture'] as const)
      this.el.act.addEventListener(k, e => { if (e.pointerId === latch) release() })
    hold('sand', b => { this.inp.sand = b }); hold('water', b => { this.inp.inj = b }); hold('hand', b => { this.inp.hand = b }); let ct = 0; hold('coal', b => { clearInterval(ct); if (b) { this.onCoal(); ct = window.setInterval(() => this.onCoal(), 700) } })
    { const c = this.el.cord, h = c.querySelector('.h') as HTMLElement, r = c.querySelector('.r') as HTMLElement; let y0 = 0, id = -1, t0 = 0, tm = 0; const pose = (d: number) => { h.style.transform = `translate(-50%,${d}px)`; r.style.transform = `translateY(${d}px)` }; /* 點一下也算拉：至少響七百毫秒 */ const up = (ev?: PointerEvent) => { if (ev && ev.pointerId !== id) return; id = -1; this.cordDown = false; const left = 700 - (performance.now() - t0); if (left > 0) { this.inp.whistle = Math.max(this.inp.whistle, .8); clearTimeout(tm); tm = window.setTimeout(() => { if (id < 0) up() }, left); h.style.transition = r.style.transition = 'transform .12s'; pose(VH * .07); return } this.inp.whistle = 0; h.style.transition = r.style.transition = 'transform .18s'; pose(0) }; c.addEventListener('pointerdown', e => { e.preventDefault(); if (id >= 0) return; try { c.setPointerCapture(e.pointerId) } catch { /* */ } id = e.pointerId; this.cordDown = true; clearTimeout(tm); t0 = performance.now(); y0 = e.clientY; this.inp.whistle = .45; h.style.transition = r.style.transition = 'none'; pose(12); this.buzz(12); this.onDid('cord'); this.onAny() }); c.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const d = clamp((e.clientY - y0) / (VH * .2)); this.inp.whistle = .45 + .55 * d; pose(12 + d * VH * .12) }); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('lostpointercapture', up); /* 被叫停：馬上放掉，不留那七百毫秒 */ this.drops.push(() => { t0 = -1e9; clearTimeout(tm); up() }) }
    const tap = (id: string, f: () => void) => onTap(this.el[id], () => { this.onAny(); /* 開地圖會停住，先記下學會了 */ this.onDid(id); f() }); tap('pause', () => this.onPause()); tap('cam', () => this.onCam()); tap('mini', () => this.onMap()); tap('rev', () => this.onRev()); tap('act', () => this.onAct())
    // 左半邊上下滑＝汽門，右半邊下方上下滑＝煞車，不必對準桿子；橫著滑、或在右上方滑＝轉頭看
    type Slide = { x: number, y: number, k: 'reg' | 'brake' | '', m: '' | 'lev' | 'look' | 'aim', v: number, y0: number, px: number, py: number, /** 按下時碰到的東西 */ el: HTMLElement, /** 上次移動時能不能開車 */ ok: boolean, /** 上次移動的時間 */ at: number, /** 中途接回來的手指：上下動就是推桿，不當成轉鏡頭 */ ag?: boolean }; const F = this.fingers as Map<number, Slide>, cv = document.getElementById('c')!, soft = new Set<HTMLElement>([cv, this.el.coal, this.el.water, this.el.sand]); let look = -1
    const side = (x: number, y: number) => x < VW * .5 ? 'reg' as const : y > VH * .42 ? 'brake' as const : '' as const, lv = (k: string) => this.el[k === 'reg' ? 'reg' : 'brk'], end = (id: number, f: Slide) => { if (f.m === 'lev') lv(f.k).classList.remove('drag'); if (id === look) { look = -1; this.drag = false } if (f.m === 'aim') this.onAim(0, 0, false); f.m = '' }
    addEventListener('click', e => { if (this.frozen) { e.preventDefault(); e.stopImmediatePropagation() } }, true)
    this.drops.push(() => { for (const [id, f] of F) end(id, f); F.clear() })
    addEventListener('pointerdown', e => { if (this.frozen) { /* 停住的時候什麼都按不動 */ e.stopPropagation(); return } if (this.root.classList.contains('routing')) return; const el = e.target as HTMLElement, h = el.closest?.<HTMLElement>('.hit,button,input') ?? el, ok = this.free(); if (h === cv) this.onAny(); /* 左邊緣正中間是入口網站的主頁把手：從那裡開始滑不算推桿 */ if (h === cv && e.clientX < 34 && Math.abs(e.clientY - VH / 2) < 32) return; F.set(e.pointerId, { x: e.clientX, y: e.clientY, k: ok && soft.has(h) ? side(e.clientX, e.clientY) : '', m: '', v: 0, y0: 0, px: e.clientX, py: e.clientY, el: h, ok: ok && soft.has(h), at: performance.now() }); if (ok && h === cv && this.aims() && /* 正在教轉頭看，手比的就是在這裡滑：不當成瞄準 */ this.ghostK !== 'look' && ![...F.values()].some(f => f.m === 'aim') /* 一次只認一根手指瞄準 */ && inAim(e.clientX)) { F.get(e.pointerId)!.m = 'aim'; this.onAim(e.clientX, e.clientY, true) } }, true)
    addEventListener('pointermove', e => {
      const f = F.get(e.pointerId); if (!f) return; if (f.el === this.el.water && this.ghostK === 'release') { end(e.pointerId,f); F.delete(e.pointerId); return } f.at = performance.now(); const fr = this.free(); if (f.m === 'aim') { if (fr && this.aims()) this.onAim(e.clientX, e.clientY, true); else end(e.pointerId, f); return }
      /* 手指一直沒離開、中間開過面板或換過關：回到開車就從現在的位置重新接上，不必放開再按 */ if (!fr) f.ok = false; else if (!f.ok) { if (!soft.has(f.el) && f.el.isConnected && f.el.closest('.hit,button,input')) return; end(e.pointerId, f); f.ok = f.ag = true; f.k = side(e.clientX, e.clientY); f.x = f.px = e.clientX; f.y = f.py = e.clientY; return }
      if (!soft.has(f.el) && f.el.isConnected && !f.k) return; const dx = e.clientX - f.x, dy = e.clientY - f.y, ax = Math.abs(dx), ay = Math.abs(dy)
      if (!f.m) { const btn = (e.target as HTMLElement).closest?.('.rb'); if (Math.max(ax, ay) < (btn ? 26 : 9)) return; if (f.ag && f.k && ay < 9) return; if (f.k && (f.ag || ay >= ax * .8) && !this.el[f.k === 'reg' ? 'reg' : 'brk'].matches('.dead,.hide,.drag')) { f.m = 'lev'; if (btn) try { btn.releasePointerCapture(e.pointerId) } catch { /* 合成事件 */ } /* 從圓鈕滑出去就放開它 */ f.y0 = f.y; f.v = this.inp[f.k]; /* 停著時第一下往上推就給夠力 */ if (f.k === 'reg' && dy < 0 && f.v < .3 && this.stopped()) f.v = .34; this.el[f.k === 'reg' ? 'reg' : 'brk'].classList.add('drag') } else if (btn) return; else { f.m = 'look'; if (look < 0) look = e.pointerId; f.px = e.clientX; f.py = e.clientY } }
      /* 先橫著滑、後來才往上推，車又還停著：改當成推汽門 */ if (f.m === 'look' && f.k === 'reg' && fr && f.y - e.clientY > 18 && this.stopped() && !this.el.reg.matches('.dead,.hide,.drag')) { end(e.pointerId, f); f.m = 'lev'; f.y0 = e.clientY; f.v = Math.max(.34, this.inp.reg); this.el.reg.classList.add('drag') }
      if (f.m === 'lev' && f.k) { if (fr) { const H = VH * .34; let v = f.v + (f.y0 - e.clientY) / H; /* 推到底或拉到底以後，一回頭馬上有反應 */ if (v < 0 || v > 1) { f.v = v = clamp(v); f.y0 = e.clientY } else if (f.k === 'reg' && f.v === 0 && v > .06 && v < .34 && this.stopped()) { f.v = v = .34; f.y0 = e.clientY } this.pull(f.k, v) } } else if (f.m === 'look' && look === e.pointerId) { if ((this.lk += Math.abs(e.clientX - f.px)) > 36) { this.lk = 0; this.onDid('look') } this.drag = true; this.onDrag(e.clientX - f.px, e.clientY - f.py); f.px = e.clientX; f.py = e.clientY }
    }); const off = (e: PointerEvent) => { const f = F.get(e.pointerId); F.delete(e.pointerId); if (f) end(e.pointerId, f) }; addEventListener('pointerup', off); addEventListener('pointercancel', off)
    addEventListener('contextmenu', e => e.preventDefault()); addEventListener('resize', () => this.fit()); this.fit(); this.sync()
  }
  buzz(n: number | number[]) { if (navigator.userActivation?.hasBeenActive === false) return; try { navigator.vibrate?.(n) } catch { /* 不支援 */ } }
  private lever(id: string, key: 'reg' | 'brake') {
    const e = this.el[id]; let pid = -1, y0 = 0, v0 = 0, t0 = 0, mv = 0, ly = 0; e.addEventListener('pointerdown', ev => { ev.preventDefault(); if (pid >= 0 || e.classList.contains('drag') || e.classList.contains('dead')) return; ly = ev.clientY; try { e.setPointerCapture(ev.pointerId) } catch { /* */ } pid = ev.pointerId; y0 = ev.clientY; v0 = this.inp[key]; t0 = performance.now(); mv = 0; e.classList.add('drag'); this.onAny() })
    e.addEventListener('pointermove', ev => { if (ev.pointerId !== pid) return; if (!this.free()) { ly = NaN; return } if (ly !== ly) { v0 = this.inp[key]; y0 = ev.clientY } /* 面板關掉後從現在的格數接著推 */ ly = ev.clientY; mv = Math.max(mv, Math.abs(ly - y0)); if (mv < 5) return; const H = this.LH * .84, v = v0 + (y0 - ly) / H * 1.12; if (v < 0 || v > 1) { v0 = clamp(v); y0 = ly } else if (key === 'reg' && v > this.inp.reg && v > .05 && v < .34 && this.stopped()) { v0 = .34; y0 = ly } this.pull(key, v0 + (y0 - ly) / H * 1.12) }); this.regrips.push(() => { ly = NaN })
    this.drops.push(() => { pid = -1; e.classList.remove('drag') })
    const up = (ev: PointerEvent) => { if (ev.pointerId !== pid) return; pid = -1; e.classList.remove('drag'); if (ly !== ly || mv > 7 || performance.now() - t0 > 450 || ev.type !== 'pointerup') return; const r = e.getBoundingClientRect(), q = clamp((r.bottom - r.height * .11 - ev.clientY) / (r.height * .84)), k = this.ghostK, h = key === 'reg' ? (k === 'regUp' ? .55 : k === 'regDown' ? -1 : 0) : k === 'brkDown' ? -1 : k === 'brkUp' ? Math.max(.35, this.brakeTarget - this.inp.brake) : 0; const o = this.inp[key]; this.nudge(key, h ? this.inp[key] + h : Math.abs(q - v0) < .1 ? v0 : q); this.moved(key, this.inp[key] - o, this.inp[key]); this.buzz(10); this.onNotch(key) }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); e.addEventListener('lostpointercapture', up)
  }
  private fingers = new Map<number, { ok: boolean, el: HTMLElement, at: number }>(); /** 最近 ms 毫秒內，有沒有從畫面上開始、還沒放開的手指在動 */ active(ms: number) { for (const f of this.fingers.values()) if (performance.now() - f.at < ms && f.el.isConnected && !f.el.closest('#scr')) return true; return false }
  private regrips: (() => void)[] = []
  /** 遊戲自己動過桿子之後：還按著的手指從新的格數接著推，不會一動就跳回原來的位置 */
  /** 入口網站叫停了（畫面、時間、聲音都停住） */ frozen = false; thaw = () => { }; private drops: (() => void)[] = []; /** 手指真的還拉著汽笛（點一下會多響一會兒，那段不算） */ cordDown = false
  /** 放開所有正按著的東西：按到一半的鈕、拉著的汽笛、瞄準的手指、還沒按滿的長按都作廢，不會在停住的時候自己做完 */ cancelMap?: () => void
  onCouple = (_down: boolean) => { }
  releaseKeys = () => { }
  letGo() { this.releaseKeys(); cut++; this.cancelMap?.(); for (const cancel of heldButtons) cancel(); this.lk = this.acc.reg = this.acc.brake = 0; for (const f of this.drops) f(); if (this.fingers.size && this.aims()) this.onAim(0, 0, false); this.drag = false; const I = this.inp; I.whistle = 0; I.sand = I.inj = I.hand = false; this.regrip() }
  regrip() { for (const f of this.fingers.values()) f.ok = false; for (const f of this.regrips) f() }
  /** 推了夠多才算做到這個動作 */ private acc = { reg: 0, brake: 0 }; private lk = 0; private moved(key: 'reg' | 'brake', d: number, end = this.inp[key] + d) { if (!d) return; const a = this.acc; a[key] = d * a[key] > 0 ? a[key] + d : d; if (Math.abs(a[key]) > .12 || (d < 0 && end <= .035)) { this.onDid((key === 'reg' ? 'reg' : 'brk') + (a[key] > 0 ? 'Up' : 'Down')); a[key] = 0 } }
  private notch = { reg: 0, brake: 0 }
  private pull(key: 'reg' | 'brake', v: number) { v = clamp(v); if (v < .035) v = 0; if (v > .97) v = 1; this.moved(key, v - this.inp[key]); this.inp[key] = v; const n = Math.round(v * 10); if (n !== this.notch[key]) { this.notch[key] = n; this.onNotch(key); this.buzz(n === 0 || n === 10 ? 14 : 5) } this.sync() }
  /** 桿子自己滑到某一格（點一下、或司爐幫忙時） */
  nudge(key: 'reg' | 'brake', v: number) { v = clamp(v); this.inp[key] = v < .06 ? 0 : v > .94 ? 1 : v; const e = this.el[key === 'reg' ? 'reg' : 'brk']; e.classList.add('auto'); this.autoT.set(e, .42); this.sync() } private autoT = new Map<HTMLElement, number>()
  sync() { this.stick(0, this.inp.reg); this.stick(1, this.inp.brake) }
  private stick(i: number, v: number) { const q = this.lv[i]; if (!q || Math.abs(q.v - v) < .0015) return; q.v = v; q.w.style.transform = `translateY(${-v * .84 * this.LH}px)`; q.f.style.transform = `scaleY(${v})` }
  private fitPending = false
  private fit() {
    if (this.root.classList.contains('routing')) { this.fitPending = true; return }
    this.fitPending = false
    const c = this.el.gauc as HTMLCanvasElement, r = Math.min(2, devicePixelRatio || 1), w = Math.max(2, Math.round(c.clientWidth * r)), h = Math.max(2, Math.round(c.clientHeight * r)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h } this.face = undefined; this.ruled = 0; this.el.stopm.classList.add('hide'); this.gr = null; this.LH = this.el.reg.clientHeight || this.LH; for (const q of this.lv) q.v = -1; this.sync() }
  /** 每種陰影、漸層第一次畫，瀏覽器都要現場編譯，一種約 0.1 秒。趁首頁還是定格圖時，用一份幾乎透明的介面分批畫過，開車時才不會停格 */
  async prime() {
    const P = document.createElement('div'), at = (s: string) => P.querySelectorAll<HTMLElement>(s); P.id = 'pre'; P.inert = true; P.setAttribute('aria-hidden', 'true'); const src = ['vig', 'hud', 'cap', 'big', 'trail', 'ghost', 'way'].map(k => this.el[k].outerHTML).join('')
    P.innerHTML = src.replace(/(id="|url\(#)(k[0-9a-f]{6}|br)\b/g, '$1p$2') + `<div id="pz"><div class="card"><div class="ib hd" style="--a:.6turn">${ICON.home}</div></div><div class="vo"><span>${ICON.sfx}</span><input type="range"></div><div class="ib hot">${ICON.play}</div></div><div class="tk"><h2>青竹</h2><div class="mid"><div class="rows"><div class="row"><span>平穩</span><em><u style="width:80%"></u></em></div></div><div class="st go"><div>${ICON.star}</div></div></div></div><div class="fd on"><i></i><i></i></div><div id="day"><div class="board"><div class="trs"><button class="tr"><i class="ph"></i><time>06:40</time><b>早班</b></button></div></div></div><div id="map" class="scr"><div class="cards"><button class="mc"><i class="ph"></i><b>平地</b></button></div></div><div class="pop" style="animation:none;opacity:1">${ICON.coin}+20</div>`
    for (const e of at('.hide,.wait')) e.classList.remove('hide', 'wait'); for (const [k, t] of [['#goal', '溪橋 675 m'], ['#lim', '30'], ['#cap', '前方落石'], ['#big', '平地試車']]) for (const e of at(k)) e.textContent = t; for (const e of at('.fill')) e.style.transform = 'scaleY(.4)'
    const board = P.querySelector<HTMLElement>('#dispatch')!
    board.querySelector('#pattern')!.innerHTML = signals.map(k => '<span class="target">' + ICON[k] + '</span>').join('')
    board.querySelector('button')!.classList.add('guide')
    this.root.append(P); const next = () => new Promise<void>(r => { setTimeout(r, 160); requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 24))) })
    /* 錶盤、對位尺、小地圖是二維畫布，也要先畫一次 */ const cv = (k: string) => { const c = P.querySelector<HTMLCanvasElement>('#' + k)!, r = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(c.clientWidth * r)) { c.width = Math.round(c.clientWidth * r); c.height = Math.round(c.clientHeight * r) } return c }
    const dials = (solo: boolean, v = 20, vmax = 50) => { const { gauc, stc } = this.el, { gx, mx } = this; try { this.gx = (this.el.gauc = cv('gauc')).getContext('2d')!; this.mx = (this.el.stc = cv('stc')).getContext('2d')!; this.face = undefined; this.gauges({ P: 8, bed: .8, W: .8, v, vmax, reg: 0, brake: 1, slip: 0, sand: 1, handHeat: 0, diesel: false, plow: false, low: false, solo, hw: true, hb: true }); if (!solo) this.rule() } finally { this.ruled = 0; this.el.gauc = gauc; this.el.stc = stc; this.gx = gx; this.mx = mx; this.face = undefined } }
    const chart = () => { const c = cv('minic'), x = c.getContext('2d')!, W = c.width, G = c.height, t = document.createElement('canvas'); t.width = t.height = 64; const y = t.getContext('2d')!; y.putImageData(new ImageData(64, 64), 0, 0); x.fillStyle = '#b7bd96'; x.fillRect(0, 0, W, G); x.drawImage(t, -9, -9, W * 3, W * 3); x.lineJoin = x.lineCap = 'round'; const q = new Path2D(); for (let i = 0; i < 30; i++) q.lineTo(i * W / 30, G / 2 + Math.sin(i) * 9); for (const w of [8, 4]) { x.strokeStyle = '#ffd467'; x.lineWidth = w; x.stroke(q) } x.beginPath(); x.moveTo(20, 20); x.lineTo(34, 40); x.lineTo(9, 40); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.arc(60, 30, 9, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.roundRect(40, 60, 60, 20, 6); x.fill(); x.font = '700 22px "Noto Serif TC","PMingLiU",serif'; x.strokeText('溪橋', 90, 40); x.fillStyle = 'rgba(20,28,22,.82)'; x.fillText('溪橋', 90, 40); x.save(); x.translate(50, 50); x.rotate(.4); x.globalAlpha = .8; x.fillRect(0, 0, 20, 9); x.beginPath(); x.roundRect(0, 0, 20, 9, 3); x.fill(); x.stroke(); x.restore() }
    for (const [s, f] of [['#gau', () => dials(true)], ['#gau', () => dials(true, 0, 30)] /* 停著的指針角度不同，也要先畫 */, ['#gau,#stopm', () => dials(false)], ['#mini', chart]] as const) { for (const e of at(s)) e.classList.add('on'); f(); await next() }
    for (const s of ['#reg .slot', '#reg', '#brk', '#pause,#coal,#sand', '#cord,#goal,#lim', '#cap,#big,#ghost', '#trail,#way,#dispatch', '#vig', '#pz', '.tk', '.pop', '.fd', '.board', '.mc']) { for (const e of at(s)) e.classList.add('on'); await next() }
    /* 提示時會發亮的樣子 */ for (const e of at('#reg,#coal')) e.classList.add('call'); for (const e of at('#cord,#sand')) e.classList.add('need'); for (const e of at('#mini')) e.classList.add('new'); await next(); await next(); P.remove()
  }
  show(b: boolean) {
    const h = this.el.hud.classList, hidden = h.contains('hide')
    if (hidden === b) h.toggle('hide', !b)
    if (!b || !hidden) h.remove('staging')
    if (b && hidden) this.fit()
  }
  /* ── 儀表 ── */
  private dial(x: CanvasRenderingContext2D, cx: number, cy: number, R: number, max: number, step: number, lab: string, zones: [number, number, string][]) {
    const g = x.createRadialGradient(cx - R * .3, cy - R * .4, R * .1, cx, cy, R * 1.12); g.addColorStop(0, '#fff0c4'); g.addColorStop(.55, '#b98434'); g.addColorStop(1, '#4e340f'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); x.fillStyle = '#f0e7d0'; x.beginPath(); x.arc(cx, cy, R * .88, 0, 7); x.fill()
    const A = (v: number) => (-220 + 260 * v / max) * Math.PI / 180; for (const [a, b, c] of zones) { x.strokeStyle = c; x.lineWidth = R * .1; x.beginPath(); x.arc(cx, cy, R * .77, A(a), A(b)); x.stroke() } x.fillStyle = '#1c1712'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${R * .2}px Georgia,serif`
    for (let v = 0; v <= max + .01; v += step / 2) { const a = A(v), big = Math.abs(v / step - Math.round(v / step)) < .01; x.save(); x.translate(cx, cy); x.rotate(a); x.fillRect(R * (big ? .68 : .74), -R * .012, R * (big ? .14 : .08), R * .028); x.restore(); if (big) x.fillText(String(Math.round(v)), cx + Math.cos(a) * R * .53, cy + Math.sin(a) * R * .53) } x.font = `700 ${R * .19}px "Noto Serif TC","PMingLiU",serif`; x.fillText(lab, cx, cy + R * .62)
  }
  /** 底下這些只有數字真的變了才寫進畫面：指針轉、水位縮放、標記平移，都不會引起重排 */
  private was: Record<string, number> = {}; private diff(k: string, v: number, e: number) { const o = this.was[k]; if (o !== undefined && Math.abs(o - v) < e) return false; this.was[k] = v; return true }
  private flag(id: string, cls: string, b: boolean) { if (this.diff(id + cls, b ? 1 : 0, .5)) this.el[id].classList.toggle(cls, b) }
  gauges(h: Hud) {
    const S = h.solo, over = h.v > h.vmax * 1.06, vm = Math.min(80, Math.round(h.vmax / 2) * 2), key = (S ? 1 : 0) + (h.diesel ? 2 : 0) + (h.hw ? 4 : 0) + (h.hb ? 8 : 0) + (over ? 16 : 0) + (h.plow ? 4096 : 0) + vm * 32; if (key !== this.fkey || !this.face) this.frame(h, key, vm, over)
    if (!S && this.diff('nP', h.P, .04)) this.el.nd1.style.transform = `rotate(${-220 + 260 * clamp(h.P / 12, 0, 1.03)}deg)`; if (this.diff('nV', h.v, h.v === 0 ? Number.EPSILON : .12)) this.el.nd2.style.transform = `rotate(${-220 + 260 * clamp(h.v / 80, 0, 1.03)}deg)`
    if (!S && !h.diesel) { if (h.hw) { if (this.diff('bW', h.W, .006)) this.el.bw.style.transform = `scaleY(${clamp(h.W)})`; this.flag('bw', 'warn', h.W < .2) } if (h.hb) { if (this.diff('bB', h.bed, .006)) this.el.bb.style.transform = `scaleY(${clamp(h.bed)})`; this.flag('bb', 'low', h.bed < .3); this.flag('bb', 'warn', h.bed < .2) } }
    this.flag('reg', 'shake', h.slip > .3); this.flag('coal', 'need', !h.diesel && h.bed < .3); this.flag('water', 'need', !h.diesel && h.W < .24); this.flag('sand', 'need', h.slip > .3 && h.sand > 0); if (this.diff('sr', h.sand, .012)) this.rings[0].setAttribute('stroke-dasharray', `${h.sand * 100} 100`); if (this.diff('hr', h.handHeat, .012)) this.rings[1].setAttribute('stroke-dasharray', `${h.handHeat * 100} 100`)
  }
  private fkey = -1; private rings: Element[] = []
  /** 錶盤底圖：刻度、限速紅弧、玻璃管外框。限速變了才重畫 */
  private frame(h: Hud, key: number, vm: number, over: boolean) {
    const c = this.el.gauc as HTMLCanvasElement, x = this.gx, W = c.width, H = c.height, R = H * .46, y = H * .5, S = h.solo, x1 = R * 1.06, x2 = S ? W / 2 : W - R * 1.06, q = c.clientWidth ? W / c.clientWidth : 2; if (!this.face || (this.fkey & 4099) !== (key & 4099)) { const f = this.face = document.createElement('canvas'); f.width = W; f.height = H; const g = f.getContext('2d')!; if (!S) this.dial(g, x1, y, R, 12, 2, h.plow ? '負荷' : h.diesel ? '油壓' : '汽壓', h.plow ? [[9, 12, '#c4301d']] : h.diesel ? [] : [[0, 5, '#c98f3a'], [6.5, 10.6, '#4e9a55'], [10.8, 12, '#c4301d']]); this.dial(g, x2, y, R, 80, 20, 'km/h', []) } this.fkey = key; this.was = {}
    x.clearRect(0, 0, W, H); x.drawImage(this.face, 0, 0); if (vm < 80) { const A = (v: number) => (-220 + 260 * v / 80) * Math.PI / 180; x.strokeStyle = over ? '#ff3a1c' : '#d23c22'; x.lineWidth = R * .1; x.beginPath(); x.arc(x2, y, R * .77, A(vm), A(80)); x.stroke() }
    const w = W * .062, gx = W / 2 - w * 1.25, gy = H * .16, gh = H * .66, two = h.hw && h.hb, mid = W / 2 - w / 2, box = (id: string, l: number, t: number, a: number, b: number, on: boolean) => { const e = this.el[id].style; e.display = on ? '' : 'none'; e.left = l / q + 'px'; e.top = t / q + 'px'; e.width = a / q + 'px'; e.height = b / q + 'px' }
    box('nd1', x1 - R, y - R, R * 2, R * 2, !S); box('nd2', x2 - R, y - R, R * 2, R * 2, true); const tube = (id: string, bx: number, on: boolean, ic: 'w' | 'f') => { box(id, bx, gy, w, gh, on); if (!on) return; x.fillStyle = '#5d4319'; x.beginPath(); x.roundRect(bx - w * .28, gy - w * .3, w * 1.56, gh + w * .6, w * .4); x.fill(); x.fillStyle = '#15191a'; x.beginPath(); x.roundRect(bx, gy, w, gh, w * .3); x.fill(); x.fillStyle = '#f7e3b6'; const cy = gy + gh + w * .85, s = w * .42; x.beginPath(); if (ic === 'w') { x.moveTo(bx + w / 2, cy - s); x.quadraticCurveTo(bx + w / 2 + s * 1.3, cy + s * .8, bx + w / 2, cy + s * .8); x.quadraticCurveTo(bx + w / 2 - s * 1.3, cy + s * .8, bx + w / 2, cy - s) } else { x.moveTo(bx + w / 2, cy - s * 1.1); x.quadraticCurveTo(bx + w / 2 + s * 1.5, cy + s * .2, bx + w / 2 + s * .3, cy + s * .8); x.quadraticCurveTo(bx + w / 2 - s * 1.4, cy + s * .7, bx + w / 2, cy - s * 1.1) } x.fill() }
    const wet = !S && !h.diesel; tube('bw', two ? gx : mid, wet && h.hw, 'w'); tube('bb', two ? gx + w * 1.8 : mid, wet && h.hb, 'f')
  }
  /** 停車對位尺：底尺只畫一次，火車和「會停在哪」兩個標記平移。d＝距停車標、p＝照現在的煞車會停在哪裡 */
  stopMeter(d: number | null, p: number | null) {
    const e = this.el.stopm; if (d === null) { if (this.ruled) { this.ruled = 0; e.classList.add('hide') } return } if (!this.ruled) { e.classList.remove('hide'); this.rule() } const W = this.ruled, X = (q: number) => W * .82 - clamp(q, -14, 62) / 62 * W * .74; if (this.diff('sd', d, .04)) this.el.smt.style.transform = `translateX(${X(d)}px)`; this.flag('smp', 'on', p !== null); if (p !== null) { if (this.diff('sp', p, .08)) this.el.smp.style.transform = `translateX(${X(p)}px)`; this.flag('smp', 'ok', Math.abs(p) < 1.6) }
  }
  private ruled = 0
  private rule() {
    const c = this.el.stc as HTMLCanvasElement, r = Math.min(2, devicePixelRatio || 1); this.ruled = c.clientWidth || 1; delete this.was.sd; delete this.was.sp; c.width = Math.max(2, c.clientWidth * r); c.height = Math.max(2, c.clientHeight * r); const x = this.mx, W = c.width, H = c.height, m = H * .62, X = (q: number) => W * .82 - clamp(q, -14, 62) / 62 * W * .74; x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(12,13,12,.62)'; x.beginPath(); x.roundRect(0, H * .3, W, H * .64, H * .2); x.fill(); x.fillStyle = 'rgba(96,190,110,.55)'; x.fillRect(X(1.5), m - H * .2, X(-1.5) - X(1.5), H * .4); x.fillStyle = 'rgba(96,190,110,.22)'; x.fillRect(X(5), m - H * .2, X(-5) - X(5), H * .4); x.fillStyle = 'rgba(240,226,196,.5)'; for (let i = 0; i <= 60; i += 10) x.fillRect(X(i) - 1, m - H * .12, 2, H * .24)
    x.fillStyle = '#d3301d'; x.fillRect(X(0) - H * .03, H * .08, H * .06, H * .76); x.fillRect(X(0), H * .08, H * .26, H * .18)
  }
  /** 小地圖：底圖固定不動，火車永遠在中間，地圖自己平移 */
  mini(m: MiniPose) { if (+this.diff('mx', m.x, .15) | +this.diff('my', m.y, .15)) this.el.minic.style.transform = `translate(${m.x}px,${m.y}px)`; if (+this.diff('ma', m.a, .02) | +this.diff('mt', m.tx * 3 + m.ty, .2)) this.el.mtr.style.transform = `translate(${m.tx}px,${m.ty}px) rotate(${m.a}rad)`; this.flag('mar', 'on', m.on); if (m.on && this.diff('mq', m.ax * 3 + m.ay, .5)) this.el.mar.style.transform = `translate(${m.ax}px,${m.ay}px) rotate(${m.aa}rad)`; if (m.at !== this.whr) { this.whr = m.at; this.el.mwh.textContent = m.at } } private whr = ''
  /** 只有數字在變的時候改字就好，不整段重建 */
  goal(html: string) {
    if (html === this.gh) return; this.gh = html; const e = this.el.goal, sk = html.replace(/>[^<]+</g, '><').replace(/^[^<]+|[^>]+$/g, ''), T = html.split(/<[^>]*>/).filter(Boolean); if (sk === this.gs && T.length === this.gn.length && !html.includes('&')) { T.forEach((t, i) => { if (this.gn[i].data !== t) this.gn[i].data = t }); return }
    e.innerHTML = html; this.gs = sk; this.gn = []; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (w.nextNode()) if ((w.currentNode as Text).data) this.gn.push(w.currentNode as Text)
  }
  private gh = ''; private gs = ''; private gn: Text[] = []
  limit(v: number, hot: boolean) { if (v > 0 && this.diff('lv', v, .5)) this.el.lim.textContent = String(v); this.flag('lim', 'on', v > 0); this.flag('lim', 'hot', hot) }
  /** 遊戲畫格驅動字幕。短動畫跟著 CSS 暫停，到播放完才移除。 */
  private leverPause = false
  private pausedLevers: Animation[] = []
  holdLevers(hold: boolean) {
    if (this.leverPause === hold) return
    this.leverPause = hold
    if (hold) {
      if (this.handLoop?.playState === 'running') { this.handLoop.pause(); this.pausedLevers.push(this.handLoop) }
      for (const id of ['reg','brk']) for (const a of this.el[id].getAnimations?.({ subtree: true }) ?? []) {
        if ('transitionProperty' in a && a.playState === 'running') { a.pause(); this.pausedLevers.push(a) }
      }
    } else for (const a of this.pausedLevers.splice(0)) if (a.playState === 'paused') a.play()
  }
  private saveWarning = false
  saved() { this.saveWarning = false }
  warnSave() {
    if (this.root.classList.contains('routing')) this.saveWarning = true
    else this.say('進度存不進去',4)
  }
  advance(dt: number) {
    if (this.frozen || this.leverPause) return
    if (this.saveWarning && !this.root.classList.contains('routing')) { this.saveWarning = false; this.warnSave() }
    if (this.capT > 0 && (this.capT -= dt) <= 0) this.hush()
    if (this.autoT.size) for (const [e, t] of this.autoT) {
      if (t > dt) this.autoT.set(e, t - dt)
      else { e.classList.remove('auto'); this.autoT.delete(e) }
    }
  }
  say(text: string, t = 0) { const e = this.el.cap; e.textContent = text; e.classList.add('on'); this.capT = t || 1.8 + text.length * .17 }
  hush() { this.capT = 0; this.el.cap.classList.remove('on') }
  private transient(e: HTMLElement) { e.addEventListener('animationend', () => e.remove(), { once: true }); this.root.appendChild(e) }
  big(t: string, dispatch = false) { const e = this.el.big; e.textContent = t; e.classList.toggle('dispatch-title',dispatch); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go') }
  /** 在客人頭上跳出賺到的錢 */ plus(n: number, x: number, y: number) { const e = document.createElement('div'); e.className = 'plus'; e.innerHTML = `<b>+${n}</b>`; e.style.transform = `translate(${x}px,${y}px)`; this.transient(e) }
  /** 接袋倒數獨立於示範手，學會後也看得到。 */
  private ringSize = ''
  ring(due: number | null) {
    const e = this.el.act, size = due === null ? '' : due <= .02 ? '1' : (1 + due * clamp(VH / 200 - 1, .25, 2.6)).toFixed(2)
    if (this.ringSize === size) return
    if (size === '1' && this.ghostK === 'act') this.ghostT = 0
    if (!this.ringSize !== !size) e.classList.toggle('timing', !!size)
    if (size) e.style.setProperty('--ring', size)
    this.ringSize = size
  }
  act(label: string | null) { const e = this.el.act; if (label === null) { this.ring(null); if (!e.classList.contains('hide')) e.classList.add('hide') } else { if (e.dataset.l !== label) { e.innerHTML = label; e.dataset.l = label } if (e.classList.contains('hide')) e.classList.remove('hide') } }
  pop(t: string) { const e = document.createElement('div'); e.className = 'pop'; e.innerHTML = t; /* 連著拿到兩筆就往上疊，不要蓋在一起 */ const up = [...this.root.children].filter(q => q.classList.contains('pop')).map(q => +(q as HTMLElement).dataset.n!), n = [0, 1, 2, 3].find(i => !up.includes(i)) ?? 0; e.dataset.n = '' + n; e.style.top = 44 - n * 9 + '%'; this.transient(e) }
  /** 還在暖車時按了出發：那顆按鈕自己跑進度 */
  busy(b: HTMLElement | null) { this.root.querySelectorAll('.busy').forEach(e => e.classList.remove('busy')); b?.classList.add('busy') }
  private pr = 0; private top = .9
  prog(p: number) { performance.mark('p' + p.toFixed(2)); this.pr = p; this.root.style.setProperty('--p', Math.min(1, p / this.top).toFixed(3)) }
  /** 進度條的終點：第一關不必等全部的車 */
  until(p: number) { this.top = p; this.prog(this.pr) }
  /** 換場景時整片蒸汽湧上來，再散開；晚上的蒸汽暗一點 */
  fade(b: boolean, night = false) { const e = this.el.fade; e.classList.toggle('nt', night); e.classList.toggle('on', b)
    // 暫停時牆鐘仍在走，換場須等蒸汽真正蓋滿。
    if (b) return e.getAnimations?.().find(a => 'transitionProperty' in a && a.transitionProperty === 'opacity')?.finished.catch(() => {})
  }
  vig(a: number) { a = clamp(a); if (this.diff('vg', a, a ? .01 : 1e-6)) { this.el.vig.style.opacity = a.toFixed(3); if (this.diff('visible', +!!a, .5)) this.el.vig.style.visibility = a ? 'visible' : 'hidden' } }
  /** 手勢比了很久沒人動：把那個控制項放大發亮 */
  call(kind: string) { const id = kind === 'regUp' || kind === 'regDown' ? 'reg' : kind === 'brkUp' || kind === 'brkDown' ? 'brk' : kind; if (id === this.callK) return; /* 控制項正要放大，等它定下來再量 */ this.gt = performance.now() - 2600; if (this.callK) this.el[this.callK]?.classList.remove('call'); this.callK = id; if (id) this.el[id]?.classList.add('call'); this.el.ghost.classList.toggle('xl', !!id) } private callK = ''
  private gr: DOMRect | null = null; private gk = ''; private gt = 0; private gw = 0; private gH = 0; private gz = false
  /** 手勢示範：在控制項上拖曳。位置量一次就記住，不每格問 */
  ax = 0; ay = 0; /** 噴雪的準星 */ private ah = ''; aim(x: number, y: number, k: number, on: number) { const e = this.el.aim, h = on ? `translate(${x.toFixed(0)}px,${y.toFixed(0)}px) scale(${(on > 1 ? 1.15 - .45 * k : 1.5).toFixed(2)})` : ''; if (h === this.ah) return; if (!on !== !this.ah) e.classList.toggle('on', !!on); this.ah = h; if (on) e.style.transform = h }
  /** 重看示範時：桿子跟著手一起動 */ demo = false; brakeTarget = .25; /** 還有多久才輪到按（0＝現在），圈會慢慢縮進按鈕 */ due = 0; private tk = 0; private lastHand = ''; private nowK = ''; private hidK = false
  /** 圈＝手指放哪，箭頭＝往哪動，手沿著箭頭走 */
  private handLoop?: Animation
  private loopKey = 0
  ghost(kind: Ghost, dt: number) {
    const g = this.el.ghost, T = this.el.trail
    if (kind !== this.ghostK && this.handLoop) { this.handLoop.cancel(); this.handLoop = undefined }
    if (!kind) { if (this.ghostK) { g.classList.remove('on'); T.classList.remove('on'); this.now(''); this.ghostK = '' } return }
    const id = GID[kind]; if (kind !== this.ghostK) { this.ghostK = kind; this.ghostT = 0; this.tk = 0; g.classList.add('on'); T.classList.add('on'); this.now(id) } this.ghostT += dt
    { const now = performance.now(); if (!this.gr || kind !== this.gk || now - this.gt > 3000) { this.gr = (this.el[id] ?? this.root).getBoundingClientRect(); this.gk = kind; this.gt = now; this.gw = g.clientWidth; this.gH = g.clientHeight } }
    const r = this.gr, t = (this.ghostT % 1.7) / 1.7, e = clamp((t - .15) / .55), q = e * e * (3 - 2 * e), H = r.height * .84, b = r.bottom - r.height * .11, lev = id === 'reg' || id === 'brk', v = id === 'reg' ? this.inp.reg : this.inp.brake, D = this.demo; let ax = r.left + r.width / 2, ay = r.top + r.height / 2, bx = ax, two = false, v0 = v, v1 = v; if (kind !== 'couple' && (PRESS.has(kind) || HOLD.has(kind))) { /* 指尖點在按鈕右下，圖案才看得到 */ ax += r.width * .17; ay += r.height * .2; bx = ax }
    if (kind === 'regUp' || kind === 'brkUp') { v0 = D ? 0 : Math.min(v, .7); v1 = D ? .7 : Math.min(1, v0 + (kind === 'regUp' ? .55 : Math.max(.4, this.brakeTarget - v0))) } else if (kind === 'regDown' || kind === 'brkDown') { v0 = D ? .7 : Math.max(v, .4); v1 = 0 } if (lev) ay = b - H * v0; let by = lev ? b - H * v1 : ay
    if (kind === 'cord') { ay = r.top + r.height * .74; by = Math.min(VH - 24, ay + VH * .2) } else if (kind === 'look') { ax = VW * .4; bx = VW * .62; ay = by = VH * .56; two = true } else if (kind === 'saw') { ax = VW * .33; bx = VW * .67; ay = by = VH * .66; two = true } else if (kind === 'aim' || kind === 'sell') { ax = bx = this.ax; ay = by = this.ay }
    /* 手指已經按在桿子上：手先讓開，箭頭留著，看得到要推到哪 */ const own = lev && !D && this.el[id].classList.contains('drag'); if (own !== this.hidK) { this.hidK = own; g.classList.toggle('off', own) }
    const L = hyp(bx - ax, by - ay), key = 1 + Math.round(ax / 5) + Math.round(ay / 5) * 4096 + Math.round(L / 8) * 16777216; if (key !== this.tk && !(own && this.tk && L > 24)) { const p = T.lastElementChild as HTMLElement; T.style.transform = `translate(${ax.toFixed(0)}px,${ay.toFixed(0)}px)`; p.style.width = L.toFixed(0) + 'px'; p.style.transform = `rotate(${Math.atan2(by - ay, bx - ax).toFixed(3)}rad)`; T.className = `on ${L > 24 ? '' : 'dot'} ${two ? 'two' : ''} ${HOLD.has(kind) || kind.startsWith('keep') ? 'hold' : ''} ${kind === 'act' && this.due > 0 ? 'due' : ''} ${kind === 'cord' ? 'side' : ''}`; this.tk = key }
    if (kind === 'act' && T.classList.contains('due') !== (this.due > .02)) T.classList.toggle('due', this.due > .02)
    // 固定的拖曳軌跡交給合成器，只有落點、方向或放大狀態改變才換動畫。
    if (!D && L > 24 && (lev || kind === 'cord' || kind === 'look') && g.animate) {
      const loopKey = this.callK ? -key : key
      if (this.handLoop && this.loopKey === loopKey) return
      this.handLoop?.cancel()
      const tilt = FLAT.has(kind) ? 0 : ax < VW / 2 ? -66 : 66
      const pose = (x: number, y: number, p: number) =>
        `translate(${x - this.gw * .47}px,${y - this.gH * .06}px) rotate(${tilt}deg) scale(${p * (this.callK ? 1.35 : 1)})`
      const a = pose(ax,ay,1), b = pose(bx,by,1)
      this.loopKey = loopKey
      this.handLoop = g.animate([
        { offset:0, transform:a, opacity:0 }, { offset:.09, transform:a, opacity:.98 },
        { offset:.15, transform:pose(ax,ay,.9), opacity:.98, easing:'cubic-bezier(.33,0,.67,1)' },
        { offset:.7, transform:pose(bx,by,.9), opacity:.98 }, { offset:.8, transform:b, opacity:.98 },
        { offset:1, transform:b, opacity:0 },
      ], { id:'rail-hand', duration:1700, iterations:Infinity })
      this.handLoop.currentTime = this.ghostT * 1000
      return
    }
    if (this.handLoop) { this.handLoop.cancel(); this.handLoop = undefined }
    if (D && lev) this.stick(id === 'reg' ? 0 : 1, lerp(v0, v1, q)); const w = kind === 'saw' ? .5 + .5 * Math.sin(this.ghostT * 4.2) : q, still = kind.startsWith('keep') || (kind === 'act' && this.due > .02), x = lerp(ax, bx, w) + (kind === 'aim' ? Math.cos(this.ghostT * 4) * 9 : 0), y = lerp(ay, by, w) + (kind === 'aim' ? 10 + Math.sin(this.ghostT * 4) * 7 : 0)
    const tip = kind === 'couple' ? r.width * .28 : 0 // 接掛圈留在鍵心，指尖落在右下緣
    const press = kind === 'release' ? .86 + .3 * q : still ? 1 : kind === 'act' && this.ringSize ? .88 + .14 * Math.sin(this.ghostT * 7) ** 2 : HOLD.has(kind) ? (t > .12 && t < .86 ? .86 : 1.04) : PRESS.has(kind) ? 1.06 - .2 * Math.sin(q * Math.PI) : 1 - .1 * (t > .12 && t < .8 ? 1 : 0); /* 左右兩側的控制項：手從畫面中央伸過去，才不會被邊緣切掉 */ const tilt = kind === 'act' && this.ringSize ? -90 : FLAT.has(kind) ? 0 : x < VW / 2 ? -66 : 66; const hand = `translate(${(x + tip - this.gw * .47).toFixed(1)}px,${(y + tip - this.gH * .06).toFixed(1)}px) rotate(${tilt}deg) scale(${(press * (this.callK ? 1.35 : 1)).toFixed(3)})`; if (hand !== this.lastHand) g.style.transform = this.lastHand = hand; const hide = kind === 'release' ? t > .52 : t > .9 && L > 24 && kind !== 'saw'; if (hide !== this.gz) { this.gz = hide; g.style.opacity = hide ? '0' : '' }
  }
  /** 手從頭再比一次 */ again() { this.ghostT = 0; if (this.handLoop) this.handLoop.currentTime = 0 }
  /** 司爐幫忙做了一下：在那個控制項上冒出一頂司爐帽，看得出不是自己做的 */
  aid(kind: string) { const id = GID[kind as 'keep'] ?? kind, h = this.el[id]; const r = h?.getBoundingClientRect() ?? new DOMRect(VW / 2 - 40, VH * .34, 80, 80); if (!r.width) return; this.root.querySelector('.aid')?.remove(); const e = document.createElement('div'); e.className = 'aid'; e.innerHTML = ICON.crew; e.style.left = clamp(r.left + r.width / 2, 40, VW - 40) + 'px'; e.style.top = clamp(r.top + r.height * .3, 44, VH - 44) + 'px'; this.transient(e) }
  /** 示範完，桿子回到真的位置 */ redo() { for (const q of this.lv) q.v = -1; this.sync() }
  /** 現在要用的那個控制項亮起來 */
  private now(id: string) { if (id === this.nowK) return; if (this.nowK) this.el[this.nowK].classList.remove('now'); this.nowK = id; if (id) this.el[id].classList.add('now') }
  /** 做對了：原地打個勾 */
  good() { const r = this.gr; if (!r || !this.gk) return; const id = GID[this.gk as 'keep'], at = this.gk === 'aim', e = document.createElement('div'); e.className = 'good'; e.innerHTML = ICON.ok; e.style.left = clamp(id ? r.left + r.width / 2 : at ? this.ax : VW / 2, 40, VW - 40) + 'px'; e.style.top = clamp(id ? r.top + r.height / 2 : at ? this.ay : VH * .5, 60, VH - 60) + 'px'; this.transient(e) }
  /** 前方的標記：一直指著現在要去的地方 */
  private wk = ''; private wx = NaN; private wy = NaN; private wz = NaN; private wa = 0
  /** a＝尖角轉多少：0 朝下；目標在畫面外時朝著它 */
  way(k: string, x = 0, y = 0, z = 1, a = 0) { const e = this.el.way; if (!k) { if (this.wk) { this.wk = ''; e.classList.remove('on') } return } if (k !== this.wk) { this.wk = k; e.firstElementChild!.innerHTML = ICON[k]; e.classList.toggle('bad', k === 'cow' || k === 'warn' || k === 'horn' || k === 'halt'); e.classList.add('on') } if (Math.abs(a - this.wa) > .07) { this.wa = a; e.style.setProperty('--d', a.toFixed(2) + 'rad') } const ix = Math.round(x), iy = Math.round(y), iz = Math.round(z * 100); if (ix !== this.wx || iy !== this.wy || iz !== this.wz) { this.wx = ix; this.wy = iy; this.wz = iz; e.style.transform = `translate(${ix}px,${iy}px) scale(${iz / 100})` } }
  /** 現在這一頁的原文 */ page = ''
  screen(html: string, id = '') { for (const cancel of heldButtons) cancel(); this.page = html; if (html) { this.ghost('', 0); this.way(''); this.call(''); this.el.big.classList.remove('go','dispatch-title'); this.root.querySelectorAll('.pop').forEach(e => e.remove()) } this.el.scr.innerHTML = html ? `<div class="scr" id="${id}">${html}</div>` : ''; return this.el.scr }
}
