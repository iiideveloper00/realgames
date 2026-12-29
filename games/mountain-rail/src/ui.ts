/** 抬頭顯示、操縱桿、各畫面。只管外觀與輸入，不含遊戲規則。 */
import { clamp, hy as hyp, lerp, VH, VW } from './util.ts'
import { layout, type Guidance } from './guide.ts'
const S = (d: string, w = 24) => `<svg viewBox="0 0 ${w} 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
export const ICON: Record<string, string> = {
  meet: S('<path d="M3 16h14l-4-4m4 4-4 4" stroke="#8dffc0" stroke-width="3"/><path d="M21 8H7l4-4M7 8l4 4" stroke="#ff916d"/>'),
  branch: S('<path d="M12 22v-6Q12 11 5 4m0 6V4h6" opacity=".45"/><path d="M12 22v-6q0-5 7-12m-6 0h6v6" stroke="#95ffb8" stroke-width="3"/>'),
  guests: S('<circle cx="9" cy="6" r="3"/><circle cx="17" cy="12" r="2"/><path d="M5 21v-7q0-6 7-2l3 4 6-3M15 21v-4h4v4M5 13 2 7"/>'),
  bloom: S('<path stroke="#ffd45d" d="M12 10V2M9 11 4 5m11 6 5-6M6 13H2m16 0h4M9 16l-4 4m10-4 4 4M12 14v8"/><path stroke="#ff8c68" d="M7 2v1M17 2v1M2 9v1m20-1v1M2 17v1m20-1v1"/>'),
  push: S('<path d="M2 12h8m-4-4 4 4-4 4M13 5v14m3-12h6v9h-6zM17 19h4" stroke-width="2.5"/>'),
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
const KNOB = (c: string, d: string) => `<svg viewBox="0 0 100 60"><defs><linearGradient id="k${c.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".28" stop-color="${c}"/><stop offset=".72" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7b0"/><stop offset=".45" stop-color="#c99643"/><stop offset="1" stop-color="#6d4a16"/></linearGradient></defs><rect x="26" y="20" width="48" height="20" rx="5" fill="url(#br)" stroke="#3a270b"/><rect x="2" y="13" width="28" height="34" rx="13" fill="url(#k${c.slice(1)})" stroke="${d}" stroke-width="1.500"/><rect x="70" y="13" width="28" height="34" rx="13" fill="url(#k${c.slice(1)})" stroke="${d}" stroke-width="1.500"/><circle cx="50" cy="30" r="9.500" fill="url(#br)" stroke="#3a270b"/><circle cx="50" cy="30" r="3.200" fill="#3d2a0e"/></svg>`
const HAND = `<svg viewBox="0 0 64 72"><path d="M25 40V13.500a5 5 0 0 1 10 0V31l14.500 3.200c4 .9 6 3.600 5.500 7.800l-2 14c-.8 6-4.500 11-11 11H31c-4 0-7-1.600-9.500-5L10.500 47c-1.700-2.500-1-5.300 1.200-6.800 2.200-1.400 5-1 6.900 1z" fill="#fff" stroke="#33251a" stroke-width="2.600" stroke-linejoin="round"/><path d="M35 31v10M44 33.500V42" stroke="#33251a" stroke-width="2.200" stroke-linecap="round"/></svg>`
/** 選單上的示範手：點在主要的按鈕上。w＝停幾秒沒按才出現 */
export const TAP = (w = 0) => `<span class="hand on" style="animation-delay:${w}s">${HAND}</span>`
export type Input = { reg: number, brake: number, sand: boolean, whistle: number, inj: boolean, hand: boolean }
export type MiniPose = { x: number, y: number, a: number, on: boolean, ax: number, ay: number, aa: number, at: string, tx: number, ty: number }
export type Ghost = '' | 'regUp' | 'brkUp' | 'regDown' | 'brkDown' | 'cord' | 'couple' | 'keep' | 'keepB'
export class UI {
  root = document.getElementById('ui')!
  inp: Input = { reg: 0, brake: 0, sand: false, whistle: 0, inj: false, hand: false }
  el: Record<string, HTMLElement> = {}
  onHelp = () => {}; onPause = () => {}; onAny = () => {}; onAct = () => {}; onTarget = () => {}
  onLever = (_v: number, _attempt=true) => {}; onNotch = (_: string) => {}
  onDrag = (_x:number, _y:number) => {}; free = () => false
  stopped = () => false
  onSignal = (_:number) => {}
  private capT = 0
  private finger = -1
  private held = new Set<number>()
  get touching() { return this.held.size>0 }
  private counted=false
  private swap = false
  private box = layout()
  private lastBars = ''
  private lastPath = ''
  private lastIcon = ''
  private lastSteps = ''
  private lastHand = ''
  private lastButton = ''
  private mark?: Guidance
  frozen = false; thaw = () => {}
  cancelMap?: () => void
  cancelHoist?: () => void
  hoist = { x:0, y:0, tx:0, ty:0 }
  constructor() {
    this.root.innerHTML = `<div id="vig"></div><div id="hud" class="hide">
      <svg id="lamps"><path id="railLight"/><path id="limits"/><path id="braking"/><path id="haltLine"/><text id="kmh"/><ellipse id="arrival" rx="38" ry="11"/></svg>
      <div id="midnight"></div><div id="itinerary"></div><div id="lineBar"><b id="lineFill"></b></div>
      <button id="destination" class="hit" aria-label="前往目標"><span id="sign"></span><b id="metres"></b><i id="edge"></i></button>
      <div class="hit" id="master" role="slider" aria-label="推桿" aria-valuemin="-3" aria-valuemax="3">
        <i></i><span id="green"></span><div id="grip">${KNOB('#368a4c','#123c21')}</div>
        <b>${ICON.fast}</b><b>${ICON.halt}</b></div>
      <button id="context" class="ib hit hide"></button>
      <button id="pause" class="rb sm hit" aria-label="暫停">${ICON.pause}</button>
      <div id="coach">${HAND}</div><div id="helper" role="button" aria-label="請司爐協助一步">${ICON.crew}</div>
    </div><div id="cap"></div><div id="big"></div><div id="scr"></div><div id="fade"><i></i><i></i></div>`
    for (const e of this.root.querySelectorAll<HTMLElement>('[id]')) this.el[e.id] = e
    const E = this.el, canvas = document.getElementById('c')!
    onTap(E.helper, () => { if (!this.frozen) this.onHelp() })
    onTap(E.pause, () => { this.onAny(); this.onPause() })
    for (const b of [E.context,E.destination]) {
      const press = () => { if (!this.frozen) { this.onAny(); this.buzz(12); b === E.context ? this.onAct() : this.onTarget() } }
      b.addEventListener('pointerdown', e => { e.preventDefault(); press() })
      b.addEventListener('click', e => { if (!e.detail) press() })
    }
    let x = 0, y = 0, anchor = 0, track = false, moved = false
    addEventListener('click', e => { if (this.frozen) { e.preventDefault(); e.stopImmediatePropagation() } }, true)
    addEventListener('pointerdown', e => {
      if (this.frozen) { e.stopPropagation(); return }
      this.held.add(e.pointerId)
      if(this.mark) this.mark.awaitInput=false
      if (this.finger >= 0 || e.button || (e.clientX < 34 && Math.abs(e.clientY-VH/2)<32)) return
      const target = e.target as HTMLElement
      track = target === E.master || target.closest?.('#master') === E.master
      if (!track && target !== canvas) return
      this.onAny()
      this.finger = e.pointerId; this.counted=false
      x = e.clientX; y = anchor = e.clientY; moved = false
      if (track && this.free()) this.setLever((this.box.y-y)/this.box.travel)
      try { target.setPointerCapture(e.pointerId) } catch { /* 合成事件 */ }
    },true)
    addEventListener('pointermove', e => {
      if (e.pointerId !== this.finger || this.frozen) return
      const dx = e.clientX-x, dy = e.clientY-y
      if (!moved && Math.max(Math.abs(dx),Math.abs(dy))<5) return
      moved = true
      if (!this.free()) { this.onDrag(dx,dy); x=e.clientX; y=e.clientY; return }
      const r = this.box.travel
      const v = ((track ? this.box.y : anchor)-e.clientY)/r
      if (!track && Math.abs(v)>1) anchor=e.clientY+Math.sign(v)*r
      this.setLever(v)
    })
    const end = (e:PointerEvent) => {
      this.held.delete(e.pointerId)
      if (e.pointerId !== this.finger) return
      this.finger=-1
      const m=this.mark
      if (!track && !moved && m && e.type==='pointerup' && !this.frozen &&
        (Math.hypot(x-m.rawX,y-m.rawY)<72 || Math.hypot(x-m.x,y-m.y)<58)) this.onTarget()
    }
    addEventListener('pointerup',end,true); addEventListener('pointercancel',end,true)
    addEventListener('contextmenu', e => e.preventDefault())
    addEventListener('resize', () => this.fit(this.swap))
    this.fit(false)
  }
  setLever(v:number) {
    if (!this.free() || this.frozen) return
    const n = Math.round(clamp(v,-1,1)*3)/3
    if (n!==this.inp.reg-this.inp.brake) { this.buzz(9); this.onNotch('master') }
    this.inp.reg=Math.max(0,n); this.inp.brake=Math.max(0,-n)
    this.sync(); this.onLever(n,this.finger<0 || !this.counted)
    if(n) this.counted=true
  }
  letGo(keepTouches=false) {
    if(!keepTouches) this.held.clear()
    this.finger=-1; this.cancelHoist?.(); cut++; this.cancelMap?.()

    this.inp.whistle=0; this.inp.sand=this.inp.inj=this.inp.hand=false
  }
  sync() {
    const v=this.inp.reg-this.inp.brake
    this.el.grip.style.transform='translateY('+Math.round(-v*this.box.travel)+'px)'
    this.el.master.setAttribute?.('aria-valuenow',String(Math.round(v*3)))
  }
  fit(swap:boolean) {
    this.swap=swap
    const r=this.box=layout(VW,VH,swap), E=this.el
    E.master.style.height=r.rail+'px'
    E.master.style.left=r.x+'px'; E.master.style.top=r.y+'px'
    E.context.style.left=r.ax+'px'; E.context.style.top=r.ay+'px'
    this.lastHand='resize'; this.sync()
  }
  // 按下就收起，即使下一格正好是成功定格也不留舊按鈕。
  consumeAction() {
    this.el.context.classList.add('hide')
    this.el.coach.style.display='none'
    this.lastButton=this.lastHand=''
  }
  navigation(visible:boolean) {
    this.el.destination.classList.toggle('hide',!visible)
    this.el.lamps.classList.toggle('hide',!visible)
  }
  guide(g:Guidance, lock:boolean, custom='') {
    const E=this.el, r=this.box, icon=custom || ICON[g.icon]
    this.mark=g
    if(g.eve)E.hud.classList.toggle('cinema',lock)
    const redraw=g.path!==this.lastPath
    if (redraw) { E.railLight.setAttribute?.('d',g.path); this.lastPath=g.path }
    const bars=g.rails+'|'+g.brakeLine+'|'+g.haltLine+'|'+g.speedX+','+g.speedY
    if(bars!==this.lastBars){
      this.lastBars=bars
      E.limits.setAttribute('d',g.rails)
      E.braking.setAttribute('d',g.brakeLine)
      E.haltLine.setAttribute('d',g.haltLine)
      E.kmh.style.transform='translate('+g.speedX+'px,'+g.speedY+'px)'
    }
    const km=g.kmh && !lock ? g.kmh+' km/h':''
    if(E.kmh.textContent!==km)E.kmh.textContent=km
    if(g.glow) E.arrival.style.transform='translate('+Math.round(g.ringX)+'px,'+Math.round(g.ringY)+'px) scale('+(.42+g.glow*.8).toFixed(2)+')'
    E.arrival.style.opacity=g.glow.toFixed(2)
    E.destination.style.transform='translate('+Math.round(g.x)+'px,'+Math.round(g.y)+'px)'
    if (icon!==this.lastIcon) { E.sign.innerHTML=icon; this.lastIcon=icon }
    const label=g.intro>0?'':Math.ceil(g.distance)+(g.eve?'':' m')
    if (E.metres.textContent!==label) E.metres.textContent=label
    E.edge.style.transform='rotate('+g.angle+'rad)'
    E.edge.classList.toggle('outside',g.arrow)
    E.destination.classList.toggle('small',g.small)
    if(g.small) E.destination.classList.toggle('inward',g.x>VW/2)
    E.destination.classList.toggle('near',g.distance<48)
    E.hud.classList.toggle('beckon',g.idle>=3 || g.away>=3 || g.wrong>=2 || g.wait>=3)
    E.hud.classList.toggle('resuming',g.helped>0)
    E.master.classList.toggle('hide',lock || g.intro>0)
    E.green.style.opacity=g.greenDelay>0?'0':'1'
    if(!g.greenDelay) E.green.style.transform='translateY('+Math.round(-g.notch*r.travel)+'px)'
    const btn=g.action && g.intro<=0 ? g.key+custom : ''
    if (btn!==this.lastButton) {
      this.lastButton=btn
      E.context.classList.toggle('hide',!btn)
      E.context.dataset.kind=g.action
      if(g.fork) E.context.dataset.left=String(g.fork.left)
      if(btn && E.context.animate) E.context.animate([{scale:'.7'},{scale:'1.06'},{scale:'1'}],{duration:220,id:'rail-hand'})
      E.context.innerHTML=btn ? g.action==='turn'?ICON.branch:g.action==='horn'?ICON.horn:icon : ''
      E.context.setAttribute?.('aria-label',({turn:'扳道',back:'倒回月台',horn:'鳴笛',couple:'接掛',push:'頂住前車',bag:'接郵袋',log:'裝車',lamp:'調度',sell:'交貨',saw:'拉鋸',play:'發車'} as Record<string,string>)[g.action] || '噴雪')
    }
    const steps=g.steps.join()+g.phase
    if (steps!==this.lastSteps) {
      this.lastSteps=steps
      E.itinerary.innerHTML=g.steps.map((k,i)=>'<span class="'+(i<g.phase?'checked':i===g.phase?'current':'')+'">'+ICON[k]+'</span>').join('')
    }
    E.lineFill.style.transform='scaleX('+g.progress.toFixed(3)+')'
    const hand=g.hand, key=hand && hand!=='tap'?hand+g.notch+(this.inp.reg-this.inp.brake):hand
    if (key!==this.lastHand) {
      this.lastHand=key
      const b=hand==='tap', y=b?r.ay+12:r.y-(this.inp.reg-this.inp.brake)*r.travel
      E.coach.style.left=(b?r.ax:r.x)+'px'; E.coach.style.top=y+'px'
      E.coach.style.setProperty('--dy',(b?-12:r.y-y-g.notch*r.travel)+'px')
      E.coach.style.display=hand?'block':'none'
    }
  }
  show(b:boolean) { this.el.hud.classList.toggle('hide',!b); if (!b) this.mark=undefined }
  async prime() {
    const p=document.createElement('div')
    p.id='pre'; p.inert=true; p.innerHTML=this.el.hud.outerHTML
    p.firstElementChild?.classList.remove('hide')
    this.root.append(p)
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
    p.remove()
  }
  private leverPause=false
  holdLevers(hold:boolean) { this.leverPause=hold; this.el.hud.classList.toggle('paused',hold) }
  private saveWarning=false
  buzz(n: number | number[]) { if (navigator.userActivation?.hasBeenActive === false) return; try { navigator.vibrate?.(n) } catch { /* 不支援 */ } }
  saved() { this.saveWarning = false }
  warnSave() {
    if (this.root.classList.contains('routing')) this.saveWarning = true
    else this.say('進度存不進去',4)
  }
  advance(dt: number) {
    if (this.frozen || this.leverPause) return
    if (this.saveWarning && !this.root.classList.contains('routing')) { this.saveWarning = false; this.warnSave() }
    if (this.capT > 0 && (this.capT -= dt) <= 0) this.hush()
  }
  say(text: string, t = 0) { const e = this.el.cap; e.textContent = text; e.classList.add('on'); this.capT = t || 1.8 + text.length * .17 }
  hush() { this.capT = 0; this.el.cap.classList.remove('on') }
  private transient(e: HTMLElement) { e.addEventListener('animationend', () => e.remove(), { once: true }); this.root.appendChild(e) }
  big(t: string, dispatch = false) { const e = this.el.big; e.textContent = t; e.classList.toggle('dispatch-title',dispatch); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go') }
  /** 在客人頭上跳出賺到的錢 */ plus(n: number, x: number, y: number) { const e = document.createElement('div'); e.className = 'plus'; e.innerHTML = `<b>+${n}</b>`; e.style.transform = `translate(${x}px,${y}px)`; this.transient(e) }
  pop(t: string) { const e = document.createElement('div'); e.className = 'pop'; e.innerHTML = t; /* 連著拿到兩筆就往上疊，不要蓋在一起 */ const up = [...this.root.children].filter(q => q.classList.contains('pop')).map(q => +(q as HTMLElement).dataset.n!), n = [0, 1, 2, 3].find(i => !up.includes(i)) ?? 0; e.dataset.n = '' + n; e.style.top = 44 - n * 9 + '%'; this.transient(e) }
  /** 還在暖車時按了出發：那顆按鈕自己跑進度 */
  busy(b: HTMLElement | null) { this.root.querySelectorAll('.busy').forEach(e => e.classList.remove('busy')); b?.classList.add('busy') }
  private pr = 0; private top = .9
  prog(p: number) { performance.mark('p' + p.toFixed(2)); this.pr = p; this.root.style.setProperty('--pressure', (p*240-120)+'deg'); this.root.style.setProperty('--p', Math.min(1, p / this.top).toFixed(3)) }
  /** 進度條的終點：第一關不必等全部的車 */
  until(p: number) { this.top = p; this.prog(this.pr) }
  /** 換場景時整片蒸汽湧上來，再散開；晚上的蒸汽暗一點 */
  fade(b: boolean, night = false) { const e = this.el.fade; e.classList.toggle('nt', night); e.classList.toggle('on', b)
    if(b) this.navigation(false)
    // 暫停時牆鐘仍在走，換場須等蒸汽真正蓋滿。
    if (b) return e.getAnimations?.().find(a => 'transitionProperty' in a && a.transitionProperty === 'opacity')?.finished.catch(() => {})
  }
  vig(a:number) { this.el.vig.style.opacity=String(clamp(a)) }
  /** 現在這一頁的原文 */ page = ''
  screen(html: string, id = '') { this.page = html; if (html) { this.el.big.classList.remove('go','dispatch-title'); this.root.querySelectorAll('.pop').forEach(e => e.remove()) } this.el.scr.innerHTML = html ? `<div class="scr" id="${id}">${html}</div>` : ''; return this.el.scr }
}
