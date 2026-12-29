import { Matrix, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game } from '../game/game'
import { areaAt } from '../game/places'
import { Mover } from './dom'
import { Beacon } from './beacon'
import { Lesson, HAND, TEACH, type Op } from './lesson'
import { MINI, MiniMap, seaMap, whereText } from './map'
import { Reticle, RETICLE } from './reticle'
import type { Mission } from '../game/missions'
import { clamp, wrapPi } from '../core/math'
import { FACS, save, store, UPS, storeSky, wipe, type FacKey, type UpKey, onSave } from '../core/save'
import { flightBadges, dailyMission, newLetter, nextFac, patrolMission, planFor, toDate, type Plan } from '../game/daily'
import type { Action } from '../game/game'
import type { Input } from './input'
import type { Sound } from '../audio/audio'
const I = (p: string, v = 24) => `<svg viewBox="0 0 ${v} ${v}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`
const IC = {
  deck: I('<circle cx="15" cy="5" r="2"/><path d="M15 8v7m-4-7 4 3 5-5M2 15h20l-4 6H6zM4 15V9h4v6"/>'),
  castaway: I('<circle cx="12" cy="7" r="3"/><path d="M5 4l3 8h8l3-8M8 12v3m8-3v3M2 16q3-3 5 0t5 0 5 0 5 0M3 21q3-3 6 0t6 0 6 0"/>'),
  dinghy: I('<circle cx="12" cy="5" r="2"/><path d="M12 8v6M6 6l6 5 6-5M2 15h20l-3 5H5zM6 15v5m12-5v5"/>'),
  refuel: I('<path d="M12 2v4M8 7l-4 6h16l-4-6Z M12 22v-6m-3 3 3-3 3 3"/><path d="M9 10h6"/>'),
  cyclone: I('<path d="M20 3C6 0 1 15 8 18m-4 3c14 3 19-12 12-15"/><circle cx="12" cy="12" r="4"/>'),
  brake: I('<path d="M10 9V3l2-1 1 7m-1 3 6 3 1-2-6-4M9 12l-5 5-2-1 6-7M10 13v8H7m3 0h3"/><circle cx="10.5" cy="10.5" r="2"/><rect x="15" y="16" width="7" height="6" rx="1" fill="currentColor"/>'),
  wind: I('<path d="M2 8h13a3 3 0 1 0-3-3M2 12h18a2 2 0 1 0-2-2M3 16h11a3 3 0 1 1-3 3"/>'),
  snow: I('<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4M18 19l-1-4 4-2M3 13l4 2-1 4M18 5l-1 4 4 2"/>'),
  sling: I('<path d="M12 2v5c4 0 4 5 0 5s-4-3-4-3M3 15l9-3 9 3v6H3zM3 15h18M8 16v4m8-4v4"/>'),
  span: I('<path d="M2 15h20M5 15v6m14-6v6M2 14l5-9 5 9 5-9 5 9M7 5h10"/>'),
  takeoff: I('<path d="M12 9V2m-4 4 4-4 4 4M6 11h13m-6 0v3M8 17l-6-2v-3m6 5q0-3 4-3h3q4 0 6 5H9zM10 22h11"/>'),
  lower: I('<path d="M4 4h16M12 4v10M8 11l4 4 4-4"/><path d="M12 15v2a2.5 2.5 0 1 1-2.5 2.5"/>'), raise: I('<path d="M4 4h16M12 7v9M8 10l4-4 4 4"/><path d="M12 16v1a2.5 2.5 0 1 1-2.5 2.5"/>'), light: I('<path d="M4 9l6-3v12l-6-3zM13 8l7-3M13 12h7.5M13 16l7 3"/>'), ir: I('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/><path d="M12 1.5v1.6M12 20.9v1.6"/>'),
  water: I('<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/><path d="M9.200 14.500a2.900 2.900 0 0 0 2.300 2.700"/>'), raft: I('<ellipse cx="12" cy="16" rx="9" ry="3.800"/><path d="M5 14c1-6 4-9 7-9s6 3 7 9M12 5v8"/>'), lamp: I('<path d="M9 4h6M12 2v2M8 7h8l-1 10H9zM10 20h4"/>'),
  view: I('<path d="M3 8h4l2-2.5h6L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>'), pause: I('<path d="M8.5 5v14M15.5 5v14"/>'), help: I('<path d="M8 9a4 4 0 1 1 5.800 3.600c-1.200.600-1.800 1.300-1.800 2.700v.500"/><circle cx="12" cy="19.500" r=".700" fill="currentColor"/>'), chart: I('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'), fuel: I('<path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h6A1.5 1.5 0 0 1 14 5.5V20M3.5 20h12M7.5 7.5h4v4h-4zM14 10h2.2a1.6 1.6 0 0 1 1.6 1.6V16a1.6 1.6 0 0 0 3.2 0V9.2L18 6.2"/>'), hull: I('<path d="M12 3l7.5 3v5.5c0 4.6-3.2 7.8-7.5 9.5-4.3-1.7-7.5-4.9-7.5-9.5V6z"/>'), man: I('<circle cx="12" cy="6" r="3"/><path d="M5.5 20c.4-5 2.8-8 6.500-8s6.100 3 6.500 8"/>'), star: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.700 6 6.500.700-4.900 4.400 1.400 6.500L12 17.100l-5.700 3.300 1.400-6.500L2.800 9.500l6.500-.700z" fill="currentColor"/></svg>', gear: I('<path d="M10.1 5.3L10.4 2.5L13.6 2.5L13.9 5.3L15.5 5.9L17.5 4.2L19.8 6.5L18.1 8.5L18.7 10.1L21.5 10.4L21.5 13.6L18.7 13.9L18.1 15.5L19.8 17.5L17.5 19.8L15.5 18.1L13.9 18.7L13.6 21.5L10.4 21.5L10.1 18.7L8.5 18.1L6.5 19.8L4.2 17.5L5.9 15.5L5.3 13.9L2.5 13.6L2.5 10.4L5.3 10.1L5.9 8.5L4.2 6.5L6.5 4.2L8.5 5.9z"/><circle cx="12" cy="12" r="3"/>'),
  trash: I('<path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5.500M14 11v5.500"/>'),
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.200v15.600a1 1 0 0 0 1.500.860l13-7.800a1 1 0 0 0 0-1.720l-13-7.800A1 1 0 0 0 7 4.200z" fill="currentColor"/></svg>', back: I('<path d="M15 5l-7 7 7 7"/>'), close: I('<path d="M6 6l12 12M18 6L6 18"/>'), zoom: I('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M10.500 7.500v6M7.500 10.500h6"/>'), home: I('<path d="M3.500 11.500L12 4l8.500 7.500M6 10v9.500h12V10M10 19.500v-5h4v5"/>'), retry: I('<path d="M5 12a7 7 0 1 0 2.300-5.200M7.500 3v4h4"/>'), base: I('<path d="M9 9h6l1.500 11h-9zM8.500 9V6.500h7V9M10 4h4l1 2.500H9zM2.500 5.500L6 7M21.500 5.500L18 7"/>'),
  coin: I('<circle cx="12" cy="12" r="8"/><path d="M12 7.500l1.400 3 3.100.300-2.400 2.100.700 3.100-2.800-1.600-2.800 1.600.700-3.100-2.400-2.100 3.100-.300z"/>'), clock: I('<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.500l3.500 2"/>'), pad: I('<circle cx="12" cy="12" r="8.500"/><path d="M9 8v8M15 8v8M9 12h6"/>'), steady: I('<circle cx="12" cy="12" r="8.500"/><path d="M3.500 13.500h5l3.500-3 3.500 3h5M12 3.500V6"/><circle cx="12" cy="14.500" r=".800"/>'), heart: I('<path d="M12 20S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11-8.500 11z"/><path d="M5 12.500h4l1.500-3 2.500 5 1.500-2H19"/>'),
  heli: I('<path d="M4 5h15M11.500 5v3M5 12.500C5 10 7.500 8 11 8c4.500 0 7 2.500 7.500 6 0 1.500-1 2.500-2.500 2.500H9C6.500 16.500 5 15 5 12.500zM5.500 11L1.500 9.500M13 8.500V12h5M8 20h10M10 16.500V20M15.500 16.500V20"/>'), ship: I('<path d="M3 14h18l-2.500 5.500h-13zM7 14V9h6l3 5M10 9V4.500M2.500 22c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 3-1"/>'), turbine: I('<path d="M12 11v10M10 21h4M12 9.500L11 2l3 5M12.500 10.500l6.500 4-5.800-.200M10.800 10.500L4.500 14.500l3-5"/><circle cx="12" cy="10" r="1.300"/>'), flame: I('<path d="M12 21c-4 0-6.500-2.600-6.500-6 0-4 3.500-5.500 4-11 3.500 2 4.500 4.500 4.500 7 1-.500 1.500-1.500 1.500-2.500 2 2 3 4 3 6.500 0 3.400-2.500 6-6.500 6z"/><path d="M12 21c-1.700 0-2.700-1.200-2.700-2.700 0-1.800 1.700-2.600 2.700-4.300 1 1.700 2.700 2.500 2.700 4.300 0 1.500-1 2.700-2.700 2.700z"/>'), search: I('<circle cx="12" cy="7" r="2.500"/><path d="M8 15c.500-3 2-4.500 4-4.500s3.500 1.500 4 4.500M8 12L5 7.500M16 12l3-4.500M2.500 18c2 0 2-1.200 4.700-1.200S10 18 12 18s2.200-1.200 4.800-1.200S19.500 18 21.500 18M5 21.500c2 0 2-1 4.500-1s2.500 1 5 1 2.500-1 4.500-1"/>'),
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M18.700 5.300L17 7M7 17l-1.700 1.700"/>'), cloud: I('<path d="M7 18.500a4 4 0 0 1-.300-8A5.500 5.500 0 0 1 17.300 9.500a4.500 4.500 0 0 1 .200 9z"/>'), moon: I('<path d="M19.500 14.500A8 8 0 1 1 9.500 4.500a6.500 6.500 0 0 0 10 10z"/>'), fog: I('<path d="M4 8h16M6 12h14M3 16h14M8 20h10"/>'), rain: I('<path d="M7 14a3.500 3.500 0 0 1 0-7A5 5 0 0 1 16.500 6a4 4 0 0 1 .500 8M8 17l-1.500 4M12.500 17L11 21M17 17l-1.500 4"/>'),
  speaker: I('<path d="M4 9.500v5h3.500L13 19V5L7.500 9.500zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'), note: I('<path d="M9 18V5.500l10-2V16"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'), voice: I('<path d="M4 5h16v11H11l-4.500 4V16H4zM8 10.500h.100M12 10.500h.100M16 10.500h.100"/>'), eco: I('<path d="M3 8h15v9H3zM18 11h2.500v3H18"/><path d="M6 14.500c0-3 2.500-4.500 7-4.500 0 3.500-2 5-4.500 5-1 0-2-.200-2.500-.500zM5.500 15.500l3.500-3"/>'), vib: I('<path d="M8 4h8v16H8zM4.500 8v8M19.500 8v8M2 10v4M22 10v4"/>'), turn: I('<path d="M4 14a8 8 0 0 1 16 0M4 14l-2-3M4 14l3-2M20 14l2-3M20 14l-3-2"/>'),
  roof: I('<path d="M3 12l9-7 9 7M6 10.500V15M18 10.500V15M2 18c2 0 2-1.500 4-1.500s2 1.500 4 1.500 2-1.500 4-1.500 2 1.500 4 1.500 2-1.500 4-1.500M2 21.500c2 0 2-1.500 4-1.500s2 1.500 4 1.500 2-1.500 4-1.500 2 1.500 4 1.500 2-1.500 4-1.500"/>'), wall: I('<path d="M20 2v20M20 5l-4 2 4 3-5 3 5 3-4 3 4 3M3 5h11M8.500 5v3M4 11.500c0-2 1.500-3.500 4.500-3.500s4 1.500 4 3.500-1.500 3-4 3S4 13.500 4 11.500zM11 14.500l1.500 2.500"/><circle cx="13" cy="18" r="1.400"/>'), dam: I('<path d="M3 4h7l3 16H3zM13 9c3 0 3 3 5 3s2-1 3-1M14 14c2.500 0 2.500 3 4.500 3s1.500-1 2.500-1M15 20h6"/>'),
  f_camp1: I('<path d="M3 19l7-13 7 13zM10 19v-5M16 9h5v10h-3M18.500 11.500v3M17 13h3"/>'), f_camp2: I('<path d="M12 21V4M8 4h8M9 7l-4 4M15 7l4 4M6 21h12"/><circle cx="12" cy="4" r="1.500"/>'), f_camp3: I('<path d="M12 3l-5 18M12 3l5 18M8.500 15h7M10 9h4M5 4c-1.500 2-1.500 4 0 6M19 4c1.500 2 1.500 4 0 6"/>'),
  f_radar: I('<path d="M4 6a11 11 0 0 0 13 13zM10 12l5-5M9 20h8M12 17l-1.500 3"/><circle cx="16" cy="6" r="1.500"/>'), f_fuel: I('<ellipse cx="12" cy="6" rx="7" ry="2.800"/><path d="M5 6v12c0 1.500 3.100 2.800 7 2.800s7-1.300 7-2.800V6M12 11.500s2 2.200 2 3.700a2 2 0 0 1-4 0c0-1.500 2-3.700 2-3.700z"/>'), f_med: I('<path d="M4 9l8-5 8 5v11H4zM12 10.500v6M9 13.500h6"/>'), f_shop: I('<path d="M14.500 6.500a4 4 0 0 1 5-3l-2.500 2.500.500 2 2 .500L22 6a4 4 0 0 1-5.500 4.500L8 19a2.100 2.100 0 0 1-3-3l8.500-8.500"/>'), f_dorm: I('<path d="M3 18v-7h18v7M3 14.500h18M5.500 11V8h5.500v3M3 18v2M21 18v2"/>'), f_mast: I('<path d="M12 9L7.500 21M12 9l4.500 12M9 17h6M10.300 13h3.400M8 9a5 5 0 0 1 0-5M16 9a5 5 0 0 0 0-5M5.500 11a9 9 0 0 1 0-9M18.500 11a9 9 0 0 0 0-9"/>'), f_hangar: I('<path d="M3 20V12a9 7.500 0 0 1 18 0v8zM7 20v-7h10v7M7 16.500h10"/>'), f_pier: I('<path d="M2.500 11h19M5 11v8M12 11v8M19 11v8M2.500 21.500c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 3-1M12 11V5l4 2-4 2"/>'),
}
/** 天候、事件、任務各用一個圖示表示 */
const OPI: Record<string, string> = { eye:'cyclone', drift: 'search', search: 'search', yacht: 'ship', trawler: 'ship', capsize: 'raft', turbine: 'turbine', rigfire: 'flame', shipfire: 'flame', medevac: 'heart', sick: 'heart', flood: 'roof', ledge: 'wall', relay: 'heart' }, MI: Record<string, string> = { m1: 'raise', m2: 'ship', m3: 'search', m4: 'ship', m5: 'turbine', m6: 'flame', m7: 'heart', m8: 'roof', m9: 'wall', m10: 'heart', m11: 'dam', m12: 'raise', m13: 'lamp', m14: 'sling', m15: 'span', m16:'wind', m17:'snow', m18:'brake', m19:'refuel', m20:'cyclone' }
const fmt = (s: number) => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!)
export class Hud {
  private hotOn(on: boolean) { if (on !== this.hot_) { this.hot_ = on; this.root.classList.toggle('hot', on) } }
  root: HTMLElement; g!: Game; private q: Record<string, HTMLElement> = {}; private c: Record<string, string> = {}; private radioT = 0; private hintT = 0; private countdown = 0; private acc = 0; private ret!: Reticle; private tape!: CanvasRenderingContext2D; private map!: CanvasRenderingContext2D; private mm!: MiniMap; private near = false; private mv!: Record<'mark' | 'marka' | 'fuel' | 'hp' | 'mhp', Mover>; private ecg!: CanvasRenderingContext2D; private popT = 0; private ecgX = 0; private menu: HTMLElement; /** 海圖打開時遊戲停住，慢慢看沒關係 */ mapOn = false; private vp = new Matrix(); private pv = new Vector3(); /** 用手指示範操作 */ les!: Lesson; get teachK() { return this.les.k }
  constructor(root: HTMLElement, private input: Input, private snd: Sound) {
    this.root = root
    root.insertAdjacentHTML('beforeend', `<div class="hud" id="hud">
      <div id="guidance">
        <svg id="airway"><path id="trail"/></svg><i id="zone"></i>
        <div id="beacon"><b id="arrow"></b><div id="badge"></div><span id="meters"></span></div>
        <div id="steps"></div><div id="gesture">${HAND}</div><div id="shine">✦ ✓ ✦</div>
      </div>
      <div id="swing"><i></i><b id="pendulum"></b></div>
      <canvas id="tape" width="640" height="88"></canvas>
      <div class="tl"><div class="obj" id="obj"></div><div class="timer" id="timer"></div><div class="grp" id="grp"></div><div id="handoff" class="warn"></div></div>
      <div class="bars"><button id="b-map" aria-label="打開海圖">${MINI}<svg class="rg" viewBox="0 0 108 108"><circle cx="54" cy="54" r="51" fill="none" stroke="currentColor" stroke-width="5" pathLength="100"/></svg></button><div class="hr"><div class="here" id="here"></div><div class="gz"><b id="alt">0</b><span>m</span></div></div><div class="gz sp"><b id="spd">0</b><span>節</span></div><div class="cab" id="cab"></div><div class="bar" id="fb">${IC.fuel}<i><u id="fuel"></u></i></div><div class="bar" id="hb">${IC.hull}<i><u id="hp"></u></i></div><div class="bar" id="mb">${IC.man}<i><u id="mhp"></u></i></div></div>
      <div class="hoist" id="hoist">${RETICLE}<div id="cable"></div></div>
      <div class="mark" id="mark"><svg viewBox="0 0 40 40"><path d="M20 4L36 20 20 36 4 20z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg><svg class="ar" id="marka" viewBox="0 0 40 40"><path d="M13 7L29 20 13 33" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg><i id="marki"></i><em id="markd"></em></div>
      <div class="radio" id="radio"></div><div class="hint" id="hint"></div><div class="aid" id="aid">${IC.heli}</div><div class="teach" id="teach">${TEACH}</div>
      <div class="wb"><button id="b-raise" aria-label="收索">${IC.raise}</button><button id="b-lower" aria-label="放索">${IC.lower}</button></div><div class="ab"><button id="b-act" style="display:none"></button></div>
      <div class="pop" id="pop"></div><div class="vit" id="vit"><canvas id="ecg" width="360" height="84"></canvas><b id="vitn"></b><span id="vits"></span></div>
      <div class="rb"><button id="b-pause" aria-label="暫停">${IC.pause}</button><button id="b-light" aria-label="探照燈">${IC.light}</button><button id="b-ir" aria-label="熱像">${IC.ir}</button></div>
      <div class="chart" id="chart"><div class="sheet"><canvas id="map" role="img"></canvas><button id="b-near" aria-label="放大或看全圖">${IC.zoom}</button><button id="b-close" aria-label="回到駕駛艙">${IC.close}</button></div></div><div class="irf"></div></div><div class="menu" id="menu"></div><div class="fade" id="fade"><canvas id="veil"></canvas></div><div class="nosave" id="nosave"></div><div class="turn" aria-label="把手機橫過來"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"><rect x="20" y="8" width="24" height="48" rx="5"/><path d="M29 50h6" stroke-linecap="round"/></svg></div>`)
    root.querySelectorAll<HTMLElement>('[id]').forEach((e) => (this.q[e.id] = e)); this.menu = this.q.menu; const cx = (id: string) => (this.q[id] as HTMLCanvasElement).getContext('2d')!; this.ret = new Reticle(this.q.ret); this.tape = cx('tape'); this.map = cx('map'); this.mm = new MiniMap(cx('mini'), this.q['b-map']); this.ecg = cx('ecg'); this.les = new Lesson(this.q, this.input); this.mv = { mark: new Mover(this.q.mark), marka: new Mover(this.q.marka), fuel: new Mover(this.q.fuel), hp: new Mover(this.q.hp), mhp: new Mover(this.q.mhp) }
    if(input.single){
      root.classList.add('single')
      this.handed()
      input.onGrip=()=>this.g?.pilot?.grip()
      input.onTap=(x,y)=>{
        const pilot=this.g?.pilot
        if(!pilot || pilot.hideRoute || this.stopped || this.mapOn || this.g.mode!=='play')return
        if(this.beacon.hit(x,y))this.tapPilot()
        else pilot.wrong()
      }
    }
    this.input.onFieldDown = (x,y) => {
      const a = this.g?.action
      if (!a?.nearMiss || this.stopped || this.mapOn || this.g.mode !== 'play') return
      const narrow = this.W <= 465
      const bx = narrow ? this.W / 2 : this.sl + 196
      const by = this.H - this.bottomInset - (narrow || this.H <= 420 ? 30 : 34)
      if (Math.hypot(x - bx, y - by) <= 64 || Math.hypot(x - this.markerX, y - this.markerY) <= 40) a.nearMiss()
    }
    let own = -1
    const hold = (id: string, v: number) => { const b = this.q[id]; let t = 0, was = 0; const off = (e: PointerEvent) => { if (e.pointerId !== own) return; own = -1; if (this.input.winch !== v) return; this.input.winch = 0; if (e.type === 'pointerup' && !this.stopped && !this.mapOn && this.g.mode === 'play' && performance.now() - t < 280 && was !== v && (v < 0 || (!this.g.winchFull && this.g.action?.icon !== 'raft'))) { this.input.auto = v; this.input.mine = true } }; b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (this.stopped || this.mapOn || this.g.mode !== 'play' || own >= 0 || !this.g.winchNeed && this.g.op !== 'lower' && this.g.op !== 'raise' || (v > 0 ? this.g.winchFull || this.g.action?.icon === 'raft' : !this.g.winch.out)) return; own = e.pointerId; b.setPointerCapture(own); t = performance.now(); was = this.input.auto; this.input.auto = 0; this.input.winch = v }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(n, off); this.offs.set(id, () => { if (own < 0) return; own = -1; this.input.winch = 0 }) }; hold('b-lower', 1); hold('b-raise', -1)
    const tap = (id: string, f: () => void) => this.q[id].addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!this.stopped) f() }); tap('b-pause', () => this.g.pause(true)); tap('b-act', () => { if(this.g.pilot){if(this.g.pilot.ready)this.tapPilot()}else this.g.act(true) }); tap('b-light', () => { this.g.spotOn(!this.g.light, true); this.snd.click() }); tap('b-ir', () => this.g.toggleIR(true)); { // 小地圖要按住才會打開（滿一圈），小孩的右手碰到不會誤開；滑鼠點一下就好
      const b = this.q['b-map']; let t = 0, x = 0, y = 0; const go = () => { off(); if (this.stopped) return; this.near = !!this.g.chart; this.openMap(true) }, off = () => { clearTimeout(t); t = 0; b.classList.remove('press') }; this.offs.set('map', off)
      b.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (this.stopped) return; if (e.pointerType === 'mouse') return go(); off(); x = e.clientX; y = e.clientY; void b.offsetWidth; b.classList.add('press'); t = window.setTimeout(go, 420) }); b.addEventListener('pointermove', (e) => { if (t && Math.hypot(e.clientX - x, e.clientY - y) > 26) off() }); b.addEventListener('pointerup', () => { if (t) { off(); this.les.short() } }); b.addEventListener('pointercancel', off); b.addEventListener('click', (e) => { if (!e.detail && !this.mapOn) go() }) }
    tap('b-close', () => this.openMap(false)); tap('b-near', () => { this.near = !this.near; this.snd.click(); this.openMap(true) }); this.q.chart.addEventListener('pointerdown', (e) => { e.stopPropagation(); this.openMap(false) })
    this.menu.addEventListener('pointerdown', (e) => e.stopPropagation())
    const mq = matchMedia('(orientation:portrait) and (pointer:coarse)'), turn = () => { this.turned = mq.matches; root.classList.toggle('turned', this.turned); if (this.turned) { this.cancelHolds(); this.input.park() } this.g?.quiet() }; mq.addEventListener('change', turn); turn(); window.addEventListener('resize', () => { this.W = innerWidth; this.H = innerHeight; if (this.k_.ret && !this.ret.size()) this.k_.ret = 0; this.safe(); if (this.menu.classList.contains('sea')) this.spread() }); this.safe(); window.addEventListener('blur', () => this.cancelHolds()); onSave.lost = (on) => { this.q.nosave.textContent = on ? '進度存不了' : ''; this.q.nosave.classList.toggle('show', on) }; onSave.clash = () => this.stale(); if (onSave.loadFailed) onSave.lost(true)
  }
  /** 正在按住的鈕（垃圾桶、離開、重來、小地圖、收放索）：外層暫停、切走、鎖螢幕就全部取消，不能在停住的時候完成 */ private offs = new Map<string, () => void>()
  cancelLower() { if (this.input.winch > 0) this.offs.get('b-lower')?.() }
  private touchEpoch=0
  cancelHolds() { this.touchEpoch++; this.les?.interrupt(); this.g?.resetLookLesson(); for (const f of this.offs.values()) f() }
  private get stopped() { return this.root.inert || document.hidden || this.turned || !!this.g?.held }
  /** 檔案沒載到，回到首頁了：說一聲 */
  oops() { const e = this.q.nosave, t = e.textContent; if(t)return; e.textContent = '再試一次'; e.classList.add('show'); setTimeout(() => { if(e.textContent!=='再試一次')return; e.textContent = t; e.classList.toggle('show', !!t) }, 5000) }
  /** 同一款開了兩個分頁，另一頁飛了更新的進度：這一頁停住，只留一顆重新載入 */
  stale() { if(document.querySelector('.redo'))return; this.g?.halt(true); const d = document.createElement('div'); d.className = 'redo'; d.innerHTML = `<button class="play" aria-label="重新載入">${IC.retry}</button>`; d.firstElementChild!.addEventListener('click', () => location.reload()); document.body.append(d) }
  /** 返回鍵：先關最上面那一層。沒有可以關的就回傳 false */
  backMenu() { if (this.leaveDemo) { this.leaveDemo(); return true } const b = this.menu.querySelector<HTMLElement>('.back'); if (!b || !this.acts.back) return false; this.acts.back(b); return true }
  private leaveDemo: (() => void) | null = null
  /** 介面先暖機：遊玩中才會出現的字、鈕、標記、暫停和過關畫面，載入時先用幾乎透明畫一次；真的要用時瀏覽器就不必當場準備畫法 */
  warm() {
    const w = this.root.cloneNode(true) as HTMLElement, q = (s: string) => w.querySelector(s) as HTMLElement, put = (s: string, h: string, c = 'show') => { q(s).innerHTML = h; q(s).classList.add(c) }; w.querySelector('#view')?.remove(); w.inert = true; w.setAttribute('aria-hidden', 'true'); w.dataset.mode = 'play'; w.className = 'hot'
    w.style.cssText = 'position:fixed;inset:0;opacity:.01;z-index:21;pointer-events:none;background:none'; put('#radio', '救他！'); put('#hint', '放手'); q('#hint').style.opacity = '1'; q('#hud').className = 'hud'; put('#pop', '<b>+1</b><span>✓ ♥ ⛽ +25%</span>'); put('#marki', IC.raise); q('#markd').textContent = '128 m'; q('#mark').style.display = 'block'; put('#cable', '<b>17</b> m'); q('#hoist').classList.add('show'); q('#alt').textContent = '46'; put('#here', '燈塔外海'); put('#obj', IC.pad); q('#b-act').style.display = ''; q('#b-act').innerHTML = IC.lamp + IC.water; q('#b-raise').classList.add('lit', 'tch'); q('#b-lower').classList.add('no'); q('#b-light').classList.add('on')
    q('#tm').className = 'tm show rdir right'; q('.irf').style.display = 'block'; q('#menu').className = 'menu show pz'; q('#menu').innerHTML = `<div class="pl">${this.held('', 'home', '')}${this.held('', 'retry', '')}${this.ib('', 'speaker', '')}${this.ib('', 'view', '')}${this.ib('', 'help', '')}</div><i class="pr"><i class="play">${IC.play}</i></i><div class="stars"><i class="on">${IC.star}</i><i>${IC.star}</i></div><div class="sc">1234<small>+100</small></div>`
    document.body.append(w); setTimeout(() => w.remove(), 1500)
  }
  openMap(on: boolean) {
    if(!on && this.mapOn && this.g.mode==='pause'){
      this.mapOn=false; this.q.chart.classList.remove('show'); this.pause(true,this.g); return
    }
    if(this.g.mode==='pause' && on && this.g.pilot){
      this.menu.className='menu'; this.root.dataset.mode='play'
    }else if (on && (this.g.mode !== 'play' || this.g.cine_)) return; if (on !== this.mapOn) { this.cancelHolds(); this.snd.click(); this.input.park() } this.mapOn = on; this.q.chart.classList.toggle('show', on); if (on) { if(!this.g.pilot){save.tips.map = 1; this.les.learn('map')} const c = this.map.canvas; c.height = 720; c.width = Math.round(720 * innerWidth / innerHeight); seaMap(this.map, this.g, this.near); c.setAttribute('aria-label', whereText(this.g)) } }
  private set(id: string, v: string) { if (this.c[id] !== v) { this.c[id] = v; this.q[id].innerHTML = v } }
  private f_: Record<string, Record<string, boolean>> = {}
  private cls(id: string, k: string, on: boolean) { const m = (this.f_[id] ??= {}); if (m[k] !== on) { m[k] = on; this.q[id].classList.toggle(k, on) } }
  /** 目標：不寫字。有地點的畫在標記上；沒有地點可標的（收索、舀水、快離開）在左上角放一個大圖示 */
  goal(t: string) {
    const at = !!this.g?.goalAt, k = t === '掃雪' ? 'snow' : t === '推筏' ? 'raft' : t === '架橋' ? 'span' : t === '送電' || t === '取貨' ? 'sling' : t === '燈號' ? 'lamp' : /回|降落|醫院/.test(t) ? 'pad' : /找|還有人|落海/.test(t) ? 'search' : /投/.test(t) ? 'raft' : /舀/.test(t) ? 'water' : /澆|火/.test(t) ? 'flame' : /風/.test(t) ? 'turbine' : /船|艇|貨輪/.test(t) && /去|飛/.test(t) ? 'ship' : /岩/.test(t) ? 'wall' : /飛/.test(t) ? 'heli' : /救|接|吊/.test(t) ? 'man' : 'raise'
    this.set('marki', at ? IC[k as 'pad'] : ''); this.set('obj', t && !at ? IC[t === '起飛' ? 'takeoff' : /舀/.test(t) ? 'water' : /放下/.test(t) ? 'lower' : /收/.test(t) ? 'raise' : /停穩|回家/.test(t) ? 'pad' : 'heli'] : ''); this.q.obj.classList.remove('flash'); void this.q.obj.offsetWidth; this.q.obj.classList.add('flash') }
  radio(who: string, t: string) { this.set('radio', esc(t)); this.q.radio.dataset.who = who; this.cls('radio', 'show', true); this.radioT = 1.9 + t.length * 0.12 }
  hint(t: string, bad: boolean) { this.set('hint', esc(t)); this.cls('hint', 'show', true); this.cls('hint', 'bad', bad); this.hintT = 1.9 }
  /** 暫停頁和失敗頁的「？」：現在該做的先看，再把其他操作示範一次。點一下看下一個；回到遊戲裡每個操作也會再示範一次。學過的紀錄不動 */
  replay(g: Game, back = () => this.pause(true, g)) {
    if (g.action?.icon === 'lamp' || g.action?.icon === 'sling') {
      // 用暫停中的目標示範熄燈、亮綠燈後再按。關閉時還原實際燈況。
      const lamp = g.action
      this.les.again(); this.snd.click(); this.root.classList.add('demo', 'lampDemo')
      const out = () => {
        this.leaveDemo = null; this.les.dismiss(); this.root.classList.remove('demo', 'lampDemo')
        this.actionReady(lamp.ready(), true)
        if (g.sling) { this.cls('swing','show',g.sling.close); this.swing(g.sling.offset,g.sling.ready) }
        back()
      }
      this.leaveDemo = out
      const step = (on: boolean) => {
        this.actionReady(on, true)
        if (g.sling) { this.cls('swing','show',true); this.swing(on ? 0 : 5, on) }
        this.les.show(on ? 'act' : g.sling ? 'rdir' : null, g.sling?.bearing ?? 0)
        this.open('dm', `<button class="all" data-a="n" aria-label="下一個"></button><div class="pgs"><i class="${on ? '' : 'on'}"></i><i class="${on ? 'on' : ''}"></i></div>`, { n: on ? out : () => step(true) })
      }
      step(false); return
    }
    const op = g.op, W = save.tips.wall || this.les.knows('rwall') ? (['rwall', 'rout'] as Op[]) : [], L = g.wash ? [...new Set<Op>([...(op ? [op] : []),'ldown','rdir','release','lup'])] : [...new Set([...(op ? [op] : []), 'rfwd', 'lyaw', 'lup', 'ldown', 'release', 'lower', 'raise', ...W, 'look', ...(save.done.m1 ? ['map'] : []), ...(g.chart || g.light ? ['light'] : []), ...(g.irNeed || g.ir ? ['ir'] : []), ...(g.action ? ['act'] : [])] as Op[])]; let i = -1; this.les.again(); this.snd.click(); this.root.classList.add('demo'); const out = () => { this.leaveDemo = null; this.les.dismiss(); this.needT = -1; this.root.classList.remove('demo'); back() }; this.leaveDemo = out
    const next = () => {
      const k = L[++i], w = k === 'lower' || k === 'raise'; this.hotOn(w && g.soft); this.cls('hud', 'nw', !w); this.cls('hud', 'one', w && g.soft); this.cls('hud', 'dn', k === 'lower'); for (const n of ['lower', 'raise']) { this.cls('b-' + n, 'lit', k === n); this.cls('b-' + n, 'no', k !== n) }
      if (!k) return out();
      if (k === 'light' || k === 'ir') this.cls('b-' + k, 'off', false)
      const turn = k === 'rdir' && g.wash ? g.wash.bearing : k === 'lyaw' ? g.bridgeTurn || (g.goalNow ? g.fl.bearingTo(g.goalNow) : 0) : 0
      this.open('dm', `<button class="all" data-a="n" aria-label="下一個"></button><div class="pgs">${L.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>`, { n: next }); this.les.show(k, turn)
    }; next()
  }
  /** 情境動作鈕：放水、投筏、回應燈號 */
  action(a: Action | null) {
    if(this.input.single){if(a)this.les.kind=a.icon;return}
    const b = this.q['b-act']; this.cls('hud', 'action', !!a); this.cls('hud', 'freight', a?.icon === 'sling'); this.cls('swing','show',false); b.style.display = a ? '' : 'none'
    if (a) { this.les.kind = a.icon; b.innerHTML = IC[a.icon]; this.les.arm(b); b.setAttribute('aria-label', a.label) }
    this.cls('swing','danger',false)
    this.actionReady(!!a?.ready(), a?.icon === 'lamp' || a?.icon === 'sling')
  }
  private swing(x: number, ready: boolean) {
    const offset = Math.round(clamp(x * 8, -60, 60))
    if (offset !== this.k_.offset) {
      this.k_.offset = offset
      this.q.pendulum.style.transform = 'translateX(' + offset + 'px)'
    }
    this.cls('swing','ok',ready)
  }
  private actionReady(on: boolean, lamp: boolean) {
    this.cls('b-act', 'off', !on); this.cls('b-act', 'pulse', on); this.cls('mark', 'signal', on && lamp)
  }
  /** 做對一步：打勾 */
  tick() { this.pop('✓'); this.popT = 1.1 }
  /** 手機直著拿：只放一個轉手機的圖示，遊戲停住 */ turned = false
  /** 成果大字 */
  pop(t: string, sub = '') { const e = this.q.pop; e.innerHTML = `<b>${esc(t)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}`; e.classList.remove('show'); void e.offsetWidth; e.classList.add('show'); this.f_.pop = { show: true }; this.popT = 2.6 }
  /** 第一個任務完成後才有每日出勤 */
  today(): Plan | null { return save.done.m1 ? planFor() : null }
  /** 在過場內描海岸、畫底圖，避免第一個可操作畫格才建立畫布內容。 */
  warmVeil(g: Game) { g.copyFrame(this.q.veil as HTMLCanvasElement) }
  primeMap(g: Game) { this.mm.draw(g, 0); this.fold = 0 }
  /** 換場不用黑畫面：把眼前這一格留下來慢慢往前推，新的一場在後面準備好再疊化過去 */
  fade(on: boolean) { this.root.inert = on; if (on) this.cancelHolds(); const f = this.q.fade; if (on) { f.classList.remove('pic'); this.g?.still(this.q.veil as HTMLCanvasElement, () => { if (this.root.inert) f.classList.add('pic') }) } f.classList.toggle('show', on) }
  /** 按下大鍵的那一刻：選單先收掉，畫面還在 */
  leave() { this.menu.className = 'menu'; this.menu.innerHTML = '' }
  /** 貼壁：右搖桿靠岩壁那一側亮一道弧，踩住變綠、太重變紅 */ wall(on: boolean, grip = false, slip = false, lo = 0, hi = 0) { if (on) {
    const a = Math.round(39 + clamp(lo) * 58), b = Math.round(39 + clamp(hi) * 58)
    if (a !== this.wlo) { this.wlo = a; this.root.style.setProperty('--z0', a + 'px') }
    if (b !== this.whi) { this.whi = b; this.root.style.setProperty('--z1', b + 'px') }
  } const m = (on ? 1 : 0) + (grip ? 2 : 0) + (slip ? 4 : 0); if (m === this.wm) return; this.wm = m; const c = this.root.classList; c.toggle('wall', on); c.toggle('grip', grip); c.toggle('slip', slip) }
  private wm = 0; private wlo = -1; private whi = -1
  toggles(g: Game) { this.cls('b-light', 'act', g.light); this.cls('b-ir', 'act', g.ir); this.root.classList.toggle('ir', g.ir) }
  play(g: Game) { this.g = g; this.root.dataset.mode = 'play'; this.menu.className = 'menu'; this.menu.innerHTML = ''; this.mapOn = false; this.needT = -1; this.q.chart.classList.remove('show'); this.cls('radio', 'show', false); this.les.reset(); this.toggles(g); this.pro(); this.mapDt = 0; this.mm.reset(); this.k_.cab = this.k_.grp = '' }
  /** 這幾格的內容要拼字串才知道：先比數字，變了才拼 */ private k_: Record<string, string | number> = {}; private fold = 0; private mapDt = 0
  private acts: Record<string, (e: HTMLElement) => void> = {}
  private open(cls: string, html: string, on: Record<string, (e: HTMLElement) => void>) { clearTimeout(this.idleT); this.idleT = 0; this.idleEnd = undefined; clearInterval(this.whoT); this.tapAt = performance.now() /* 點開選單的那一下，放開時瀏覽器還會補一個 click，不能算在新按鈕上 */; this.menu.className = 'menu show ' + cls; this.menu.innerHTML = html; this.acts = on; this.bind() }
  private bind() { this.menu.querySelectorAll<HTMLElement>('[data-a]').forEach((b) => {
    // 另一隻手的拇指還按著搖桿時，瀏覽器不會替第二根手指發 click，所以觸控自己認「按下又放開」
    const fire = () => { if (this.stopped) return; this.snd.start(); this.snd.click(); this.acts[b.dataset.a!.split(':')[0]]?.(b) }; let id = -1, x = 0, y = 0
    if (b.classList.contains('held')) { let t = 0, arm = -1e9; const off = () => { clearTimeout(t); t = 0; b.classList.remove('press') }, ms = +(b.dataset.ms ?? 600), hard = ms > 1000 /* 清除存檔：滑鼠也要按住 */; this.offs.set(b.dataset.a!, () => { arm = -1e9; off() }); b.onpointermove = (e) => { if (t && Math.hypot(e.clientX - x, e.clientY - y) > 26) off() } /* 手指滑開就取消 */; b.onpointerdown = (e) => { if (this.stopped || (e.pointerType === 'mouse' && !hard)) return; off(); x = e.clientX; y = e.clientY; b.setPointerCapture(e.pointerId); void b.offsetWidth; b.classList.add('press'); t = window.setTimeout(() => { off(); if (b.isConnected && !this.stopped) fire() }, ms) }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => { this.tapAt = performance.now(); off() }; b.onclick = () => { const now = performance.now(); if (now - this.tapAt <= 500 || this.stopped) return; if (!hard) return fire(); /* 鍵盤和輔助操作沒辦法按住：要按兩次 */ if (now - arm < 6000 && now - arm > 600) return fire(); arm = now; b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 1900) }; return }
    let pressed=this.touchEpoch
    b.onclick = () => { if (performance.now() - this.tapAt > 500) fire() }; b.onpointerdown = (e) => { if (e.pointerType !== 'mouse') { pressed=this.touchEpoch; id = e.pointerId; x = e.clientX; y = e.clientY } }; b.onpointercancel = () => { id = -1 }
    b.onpointerup = (e) => { if (e.pointerId !== id) return; id = -1; if(pressed!==this.touchEpoch){this.tapAt=performance.now();return} if (Math.hypot(e.clientX - x, e.clientY - y) < 16) { this.tapAt = performance.now(); fire() } }
  }) }
  private hot_ = false; private tapAt = -999; private mk = false
  // ---- 標題：一顆大鍵就起飛 ----
  depart() { this.root.inert = true; this.menu.classList.add('depart') }
  launch() { this.root.dataset.mode = 'play'; this.pro() }
  private fly(g: Game, m: Mission) { void g.fly(m); this.full() }
  private idleLeft = 0
  private idleAt = 0
  private idleEnd?: () => void
  volumeHold(on: boolean) {
    if (!this.idleEnd) return
    if (this.idleT) {
      clearTimeout(this.idleT); this.idleT = 0
      this.idleLeft = Math.max(0, this.idleLeft - (performance.now() - this.idleAt))
    }
    if (!on) {
      this.idleAt = performance.now()
      this.idleT = window.setTimeout(this.idleEnd, this.idleLeft)
    }
  }
  private idleT = 0; /** 按住 0.6 秒、外圈轉滿才算的圓鈕 */
  private held(a: string, icon: keyof typeof IC, label: string, ms = 600) { return `<button class="ib held" data-a="${a}" data-ms="${ms}" style="--ms:${ms}ms" aria-label="${label}">${IC[icon]}<svg class="rg" viewBox="0 0 108 108"><circle cx="54" cy="54" r="50" fill="none" stroke="currentColor" stroke-width="8" pathLength="100"/></svg></button>` }
  private ib(a: string, icon: keyof typeof IC, label: string, cls = '') { return `<button class="ib ${cls}" data-a="${a}" aria-label="${label}">${IC[icon]}</button>` }
  /** 載入時就按了大鍵：全螢幕這裡補做 */ early() { this.full() }
  /** 載入時先鋪的首頁：大鍵按得下去，載好就直接起飛 */ go() { const b = this.menu.querySelector<HTMLElement>('[data-a=go]'); if (b) this.acts.go?.(b) }
  /** 下次一開頁先鋪哪張靜態圖 */
  sky(w: string) { storeSky((save.log.length || save.tips.flown ? 'p_' : '') + w) }
  private badges() {
    const {wings,stamps}=flightBadges()
    if(!stamps.length)return ''
    const cells=Array.from({length:7},(_,i)=>{
      const stamp=stamps[i]
      if(!stamp)return '<i></i>'
      const icon=(OPI[stamp.icon] ?? stamp.icon) as keyof typeof IC
      return '<i class="'+(stamp.gold?'gold':'on')+'">'+IC[icon]+'</i>'
    })
    const medal='<svg viewBox="0 0 52 26" aria-hidden="true"><path fill="currentColor" d="M0 4h18v4H4zm5 6h13v4H9zm6 6h8v4h-4zM52 4H34v4h14zm-5 6H34v4h9zm-6 6h-8v4h4zM26 1l9 5v10l-9 9-9-9V6z"/><path fill="#203c43" d="m26 6 2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z"/></svg>'
    return '<div class="badges" role="img" aria-label="出勤翼章 '+wings+'">'+cells.join('')+'<b class="'+(wings?'earned':'')+'">'+medal+(wings||'')+'</b></div>'
  }
  private portal(){
    return typeof window!=='undefined' && window.parent && window.parent!==window ? this.ib('portal','home','主頁') : ''
  }
  private portalHome(){
    if(window.parent!==window)window.parent.postMessage({type:'portal-home'},location.origin)
  }
  private handed(){
    this.input.swapped=!!save.swapped
    this.root.classList.toggle('swapped',this.input.swapped)
  }
  private hub(g:Game){
    this.open('mid', '<div class="ibs">'+this.ib('back','back','返回','back')+
      (save.done.m1 ? this.ib('map','chart','選任務')+this.ib('base','base','基地') : '')+
      this.ib('set','gear','設定')+'</div>',{
        back:()=>this.title(g),map:()=>this.pick(g),base:()=>this.base(g),set:()=>this.settings(g,()=>this.title(g))
      })
  }
  title(g: Game) {
    this.g=g; this.root.dataset.mode='title'
    const f=g.next()
    this.sky(f.weather)
    this.open('title', `<div class="tt"><h1>怒海直升機</h1>${save.done.m19?'<div class="wings" role="img" aria-label="遠洋救援翼章">'+IC.refuel+(save.done.m20?IC.cyclone:'')+'</div>':''}<button class="play" data-a="go" aria-label="玩">${IC.play}</button>
      <div class="nx freightNext">${IC[MI[f.id] as 'heli']??IC.heli}<b>${f.no}　${esc(f.name)}</b></div></div>
      ${save.done.m1?this.badges():''}<div class="dock">${this.portal()}${this.ib('set','gear','選單')}</div>`,
      {go:()=>this.fly(g,f),set:()=>this.hub(g),portal:()=>this.portalHome()})
  }
  /** 選任務就是點海圖：點哪裡就飛哪裡 */
  private pick(g: Game) {
    const M = g.missions(), nx = g.next(), t = save.resume ? planFor(save.resume.key) : nx.key ? planFor(nx.key) : this.today()! /* 昨天飛到一半的先飛完，不要被今天的蓋掉 */, AT: Record<string, [number, number]> = { m1: [430, -210], m2: [-560, 420], m3: [-170, 690], m4: [300, 800], m5: [1130, 330], m6: [-900, -470], m7: [230, -1130], m8: [-1830, -1700], m9: [-1890, -2080], m10: [-1560, -1880], m11: [-1960, -2440], m12: [-1670, -2260], m13: [350, -320], m14: [-1909, -1772], m15: [-1876, -1794], m16:[395,-360], m17:[-1853,-1961], m18:[1405,588], m19:[480,1180], m20:[465,2040] }; let open = true
    this.open('sea', `<canvas></canvas><div class="pins"></div>${this.ib('back', 'back', '返回', 'back')}`, { back: () => this.title(g), m: (b) => this.fly(g, M[+b.dataset.a!.slice(2)]), day: () => this.fly(g, dailyMission(t)), pat: () => this.fly(g, patrolMission(t.weather)) })
    const c = this.menu.querySelector('canvas')!; c.height = 720; c.width = Math.round(720 * innerWidth / innerHeight); const at = seaMap(c.getContext('2d')!, g, false, true, !!save.done.m7 || !!save.done.m8), pin = (a: string, x: number, z: number, body: string, label: string, stars = -1, cls = '') => { const [u, v] = at(x, z); return `<button class="pin ${cls}" data-a="${a}" aria-label="${label}" data-u="${u}" data-v="${v}" style="left:${(u * 100).toFixed(1)}%;top:${(v * 100).toFixed(1)}%">${body}${stars >= 0 ? this.stars(stars) : ''}</button>` }
    this.menu.querySelector('.pins')!.innerHTML = pin('pat', 0, 40, IC.heli, '自由巡邏', -1, 'pat') + pin('day', -390, -270, `<b>${toDate(t.key).getDate()}</b>`, '今日出勤', save.daily[t.key]?.g ?? -1, 'big' + (nx.kind === 'daily' ? ' now' : '')) + M.map((m, i) => { const d = save.done[m.id], ok = open; if (i > 6 && !save.done.m7 && !d) return ''; open = !!d; const [x, z] = AT[m.id]; if (ok) return pin('m:' + i, x, z, IC[MI[m.id] as 'ship'], m.name, d ? d.stars : -1, nx.id === m.id ? 'now' : ''); const [u, v] = at(x, z); return `<i class="pin lock" style="left:${(u * 100).toFixed(1)}%;top:${(v * 100).toFixed(1)}%"></i>` }).join('')
    this.spread(); this.bind()
  }
  /** 圖釘不准疊在一起，也不准貼到邊上：小螢幕的山谷四關會自己排開 */
  private spread() {
    const pins = [...this.menu.querySelectorAll<HTMLElement>('.pin:not(.lock)')]
    this.menu.classList.remove('compact', 'scroll')
    const box = this.menu.querySelector('.pins')!.getBoundingClientRect()
    const occupied = [{ x: 30, y: 30, r: 30 }]
    for (const e of pins) {
      const r = e.offsetWidth / 2, u = Number(e.dataset.u) * box.width, v = Number(e.dataset.v) * box.height
      const xMax = box.width - r, yMax = box.height - r - 18
      const xs = [clamp(u, r, xMax), r, xMax], ys = [clamp(v, r, yMax), r, yMax]
      // 最近的合法位置一定在原點、邊界，或另一顆按鈕的邊上。星星也留一排。
      for (const b of occupied) {
        xs.push(b.x - b.r - r - 4, b.x + b.r + r + 4)
        ys.push(b.y - b.r - r - 18, b.y + b.r + r + 18)
      }
      let best = Infinity, px = 0, py = 0
      for (const x of xs) for (const y of ys) {
        if (x < r || x > xMax || y < r || y > yMax) continue
        const d = (u - x) ** 2 + (v - y) ** 2
        if (d >= best || occupied.some(b => Math.abs(x - b.x) < r + b.r + 3 && Math.abs(y - b.y) < r + b.r + 17)) continue
        best = d; px = x; py = y
      }
      if (!Number.isFinite(best)) {
        // 特窄視窗改排固定欄位，保留左上角的返回鍵。
        let columns = Math.max(1, Math.floor(box.width / 60))
        const scroll = Math.ceil((pins.length + 1) / columns) * 76 > box.height
        // 要捲動時把返回鍵留在捲動區外，第一欄也能按。
        const width = box.width - (scroll ? 76 : 0)
        if (scroll) { columns = Math.max(1, Math.floor(width / 60)); this.menu.classList.add('scroll') }
        pins.forEach((p, i) => {
          p.style.left = ((i + (scroll ? 0 : 1)) % columns + 0.5) * width / columns + 'px'
          p.style.top = 30 + Math.floor((i + (scroll ? 0 : 1)) / columns) * 76 + 'px'
        })
        this.menu.classList.add('compact')
        return
      }
      occupied.push({x:px, y:py, r})
    }
    pins.forEach((p, i) => { p.style.left = occupied[i + 1].x + 'px'; p.style.top = occupied[i + 1].y + 'px' })
  }
  // ---- 收尾 ----
  private people(n: number, total: number, freight = false) { return total > 9 || n > 9 ? `<div class="pp"><i class="on">${IC.man}</i><b>${n}</b></div>` : `<div class="pp">${Array.from({ length: Math.max(n, total) }, (_, i) => `<i class="${i < n ? 'on' : ''}">${freight ? IC.sling : IC.man}</i>`).join('')}</div>` }
  private letter() { const l = newLetter(); return l ? `「${l[2]}」<small>${l[1]}</small>` : '' }
  private over(g: Game, stars: number | null) {
    this.root.dataset.mode = 'result'; this.les.reset(); this.pop('')
    const story=g.missions(),at=story.findIndex(m=>m.id===g.mission?.id)
    const next=at>=0 && story[at+1] || g.next()
    this.open('mid ok', (stars===null?'':this.stars(stars)) +
      this.ib('n','play','下一趟 '+next.name,'play') +
      '<div class="ibs">'+this.ib('a','retry','再飛一次')+this.ib('t','home','回主畫面')+'</div>',
      { n: () => this.fly(g,next), a: () => g.retry(false), t: () => void g.toTitle() })
  }
  dayResult(g: Game, r: { plan: Plan; ok: boolean[]; score: number; best: boolean; old: number; money: number; t: number }) {
    this.over(g,r.ok.filter(Boolean).length)
  }
  patrolResult(g: Game, r: { n: number; money: number; best: boolean; t: number }) { this.over(g,null) }
  // ---- 基地：看著島長大，底下一排圖示，點了就蓋 ----
  private base(g: Game) {
    g.baseCam = true; const f = nextFac(); if (save.done.m8) void g.lookCamp(this.hillOn); const U: Record<UpKey, keyof typeof IC> = { fuel: 'fuel', winch: 'raise', light: 'light', stab: 'steady' }
    const fac = f ? (() => { const p = save.saved < f.need, k = p ? save.saved / f.need : save.money / f.cost, can = !p && k >= 1; return `<button class="tile big ${can ? 'hot' : ''}" data-a="b:${f.k}" aria-label="${f.name}" ${can ? '' : 'disabled'}>${IC[('f_' + f.k) as 'f_radar']}<i class="pb"><u style="width:${Math.min(100, Math.round(k * 100))}%"></u></i><small>${p ? `${IC.man}${save.saved}/${f.need}` : `${IC.coin}${f.cost}`}</small></button>` })() : ''
    const ups = (Object.keys(UPS) as UpKey[]).map((k) => { const l = save.up[k], c = UPS[k].cost[l]; return `<button class="tile ${l < 3 && save.money >= c ? 'can' : ''}" data-a="u:${k}" aria-label="${UPS[k].name}" ${l < 3 && save.money >= c ? '' : 'disabled'}>${IC[U[k]]}<i class="pips">${[0, 1, 2].map((i) => `<s class="${i < l ? 'on' : ''}"></s>`).join('')}</i><small>${l < 3 ? IC.coin + c : IC.star}</small></button>` }).join('')
    const skin = save.fac.hangar || save.done.m14 ? `<div class="dots">${['#e8622c', '#5f7f9c', '#b8322a', '#56bc8e', '#ffbf34','#42ddff'].slice(0, save.done.m17 ? 6 : save.done.m15 ? 5 : save.done.m14 ? 4 : 3).map((c, i) => `<button data-a="s:${i}" class="${save.skin === i ? 'on' : ''}" aria-label="塗裝 ${i + 1}"><i style="background:${c}"></i></button>`).join('')}</div>` : ''
    this.open('bs', `${this.ib('back', 'back', '返回', 'back')}<div class="lit">${IC.lamp}<b>${save.saved}</b>${IC.coin}<b>${save.money}</b></div>${skin}${save.done.m8 ? this.ib('hill', this.hillOn ? 'base' : 'wall', this.hillOn ? '看基地' : '看山上的營地', 'hill') : ''}<p class="who"></p><div class="tiles">${fac}${ups}</div>`, { hill: () => { this.hillOn = !this.hillOn; this.base(g) }, back: () => { g.baseCam = false; this.hillOn = false; void g.lookCamp(false); this.title(g) }, b: (b) => { const f = FACS.find((x) => x.k === (b.dataset.a!.slice(2) as FacKey))!; if (save.money < f.cost) return; save.money -= f.cost; save.fac[f.k] = 1; store(); if (f.k.startsWith('camp')) this.hillOn = true; g.growBase(); this.snd.good(); this.base(g) }, u: (b) => { const k = b.dataset.a!.slice(2) as UpKey, c = UPS[k].cost[save.up[k]]; if (save.money >= c) { save.money -= c; save.up[k]++; store(); this.snd.good(); this.base(g) } }, s: (b) => { save.skin = +b.dataset.a!.slice(2); store(); g.paint(); this.base(g) } })
    // 救過的人，名字一個一個在島上亮起來
    const w = this.menu.querySelector<HTMLElement>('.who')!, L = save.log.slice(-60); if (L.length) { let i = Math.floor(Math.random() * L.length); const next = () => { const x = L[i++ % L.length]; w.innerHTML = `${esc(x.n)}<small>${esc(x.r)}</small>`; w.classList.remove('show'); void w.offsetWidth; w.classList.add('show') }; const letter=this.letter(); if(letter){w.innerHTML=letter;w.classList.add('show')}else next(); this.whoT = window.setInterval(() => { if (!this.stopped) next() }, 3200) }
  }
  private whoT = 0; /** 基地畫面正在看山上的營地 */ private hillOn = false
  private full() { if (window.top !== window) return /* 在入口網站的框裡：全螢幕交給外層 */; try { if (/Android|iPhone|Mobile/i.test(navigator.userAgent) && !document.fullscreenElement) void document.documentElement.requestFullscreen?.().then(() => (screen.orientation as any)?.lock?.('landscape')).catch(() => {}) } catch { /* 不支援就算了 */ } }
  private stars(n: number) { return `<span class="stars">${[0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}">${IC.star}</i>`).join('')}</span>` }
  /** live＝飛行中：只有音量，5 秒沒動作就自己回到遊戲 */
  settings(g: Game, back: () => void, live = false) {
    const scroll = this.menu.querySelector('.sets')?.scrollTop ?? 0
    const seg = (id: string, v: unknown, o: [unknown, string][]) => `<div class="seg">${o.map(([x, t]) => `<button data-a="${id}:${x}" class="${x === v ? 'on' : ''}">${t}</button>`).join('')}</div>`, sl = (id: string, icon: keyof typeof IC, name: string, v: number, a: number, b: number) => `<label aria-label="${name}">${IC[icon]}<input type="range" id="s-${id}" min="${a}" max="${b}" step="0.05" value="${v}"></label>`
    this.open('panel', `${this.ib('back', 'back', '返回', 'back')}<div class="sets"><div>${sl('sfx', 'speaker', '音效', save.sfx, 0, 1)}${sl('music', 'note', '配樂', save.music, 0, 1)}${this.snd.voice.any ? sl('voice', 'voice', '語音', save.voice, 0, 1) : ''}${live ? '</div></div>' : `</div><div><label aria-label="畫質">${IC.view}${seg('ql', save.quality, [['auto', '自動'], [0, '低'], [1, '中'], [2, '高']])}</label><div class="two"><button class="tg ${save.vib ? 'on' : ''}" data-a="vib" aria-label="震動" aria-pressed="${save.vib}">${IC.vib}</button><button class="tg ${save.eco ? 'on' : ''}" data-a="eco" aria-label="省電" aria-pressed="${save.eco}">${IC.eco}</button></div>${this.held('wipe', 'trash', '按住兩秒清除', 2000)}</div></div>`}`, { back, vib: () => { save.vib = !save.vib; store(); g.buzz(40); this.settings(g, back) }, eco: () => { g.setEco(!save.eco); this.settings(g, back) }, ql: (b) => { const v = b.dataset.a!.split(':')[1]; save.quality = v === 'auto' ? 'auto' : (+v as 0); store(); if (v !== 'auto') g.setQuality(+v as 0); this.settings(g, back) }, wipe: () => { wipe(); if(g.parked)g.title(); g.growBase(); g.paint(); this.title(g) } })
    if (scroll) this.menu.querySelector('.sets')!.scrollTop = scroll
    for (const k of ['sfx', 'music', 'voice', 'sens'] as const) this.menu.querySelector<HTMLInputElement>('#s-' + k)?.addEventListener('input', (e) => { save[k] = +(e.target as HTMLInputElement).value; if (k === 'sens') this.input.sens = save.sens; else { this.snd.vol[k] = save[k]; this.snd.setVol() } store() })
    if (live) {
      this.menu.classList.add('live')
      const m = this.menu.firstElementChild
      const on = () => { clearTimeout(this.idleT); this.idleT = 0; this.idleLeft = 5000; this.volumeHold(g.held) }
      this.idleEnd = () => { if (!m?.isConnected || g.mode !== 'pause') return; if (this.stopped) on(); else g.pause(false) }
      for (const n of ['pointerdown', 'pointermove', 'input']) this.menu.querySelector('.sets')!.addEventListener(n, on)
      on()
    }
  }
  /** 進階與硬派才顯示羅盤帶和航速；第一趟才顯示按鈕名稱 */
  private pro() { this.root.classList.toggle('pro', save.assist > 0); this.root.classList.toggle('novice', !save.done.m1) }
  private confirm(g:Game,icon:'home'|'retry',yes:()=>void){
    const park=icon==='home' && g.mission?.kind==='patrol' ? this.ib('park','pause','稍後續飛') : ''
    this.open('mid confirm','<div class="ibs">'+IC[icon]+park+this.ib('back','close','否','back')+
      '<button class="ib" data-a="yes" aria-label="是">✓</button></div>',{back:()=>this.pause(true,g),park:()=>g.parkFlight(),yes})
  }
  pause(on: boolean, g: Game) {
    if(on){
      this.root.dataset.mode='pause'
      const row=this.ib('t','back','離開')+this.ib('s','retry','重來')+this.ib('o','speaker','音量')+
        this.ib('map','chart','海圖')+this.ib('v','view','視角')+this.ib('q','help','示範')+this.portal()+
        '<button class="ib" data-a="swap" aria-label="左右手互換">⇄</button>'+
        '<button class="ib" data-a="help" aria-pressed="'+!save.precise+'">幫忙</button>'
      this.open('pz','<div class="pl">'+row+'</div><button class="pr" data-a="r" aria-label="繼續"><i class="play">'+IC.play+'</i></button>',{
        r:()=>g.pause(false),portal:()=>this.portalHome(),map:()=>this.openMap(true),
        o:()=>this.settings(g,()=>this.pause(true,g),true),
        v:()=>{if(g.pilot)g.pilot.overhead=!g.pilot.overhead;g.pause(false)},
        q:()=>{if(g.pilot){g.pilot.replay()}g.pause(false)},
        t:()=>this.confirm(g,'home',()=>{if(g.mission?.kind==='patrol')g.endFlight();else if(g.pilot)g.parkFlight();else void g.toTitle()}),
        s:()=>this.confirm(g,'retry',()=>g.restart()),
        swap:()=>{save.swapped=!save.swapped;this.handed();store();this.pause(true,g)},
        help:()=>{save.precise=!save.precise;g.pilot?.grip();store();this.pause(true,g)}
      })
      return
    }
    this.root.dataset.mode='play'; this.menu.className='menu'; this.menu.innerHTML=''
  }
  result(g: Game, r: { ok: boolean; stars: number; money: number; t: number; saved: number; total: number; why?: string; assisted?: boolean }) {
    if (!r.ok) { this.root.dataset.mode = 'result'; this.les.reset(); this.open('mid bad', `<h2>${esc(r.why ?? '')}</h2><div class="ibs">${this.ib('s', 'retry', '重來', 'play')}${this.ib('q', 'help', '操作')}${this.ib('t', 'home', '回主畫面')}</div>`, { s: () => { this.les.again(); g.retry(true) }, q: () => this.replay(g, () => this.result(g, r)), t: () => void g.toTitle() }); return }
    this.over(g,r.stars)
  }
  private needT = 0; /** 地名換了才亮五秒 */ private hereT = 0
  private handoff(seconds: number) {
    if (this.countdown === seconds) return
    this.set('handoff', seconds ? '巡護艇倒數' + seconds + '秒' : '')
    this.countdown = seconds
  }
  // ---- 飛行畫面 ----
  update(dt: number, g: Game, agl: number) {
    this.g = g; this.radioT -= dt; this.hintT -= dt; if (this.radioT < 0) this.cls('radio', 'show', false); if (this.hintT < 0) this.cls('hint', 'show', false); if (g.mode !== 'play') return; const f = g.fl, W = this.W, H = this.H
    if(g.pilot){this.guide(dt,g);return}
    this.handoff(g.handoffSeconds)
    this.popT -= dt; if (this.popT < 0) this.cls('pop', 'show', false); const A = g.action; if (!g.wash) this.actionReady(!!A?.ready(), A?.icon === 'lamp' || !!g.sling)
    this.cls('hud','wash',!!g.wash)
    if (g.wash) {
      const w=g.wash, height=f.pos.y-w.floor
      this.cls('swing','show',!w.finale)
      this.swing((height-(w.boarding ? 2 : 9.5))*.64, w.blowing || w.boarding && height<2.35)
      this.cls('swing','danger',!!w.roll || !w.boarding && height<7)
      this.cls('mark','signal',w.blowing)
      const pct=Math.round(100*w.cleared)
      if (this.k_.powder!==pct) { this.k_.powder=pct; this.q.swing.style.setProperty('--cleared',pct+'%') }
    }
    if (g.sling) {
      this.cls('swing','show',g.sling.close)
      if (g.sling.close) this.swing(g.sling.offset, g.sling.ready)
    }
    if (g.patient || this.k_.vit) this.vitals(dt, g)
    this.cls('hoist', 'show', g.winch.out); this.cls('hud', 'retract', A?.icon === 'raft' && g.winch.out)
    if (!g.winch.out) this.k_.ret = 0
    else if (!this.k_.ret && this.ret.size()) { this.k_.ret = 1; this.ret.draw(g) }
    // 目標標記：畫面內貼著目標，畫面外貼邊
    const at = g.closeup ? null : g.goalNow, cam = g.cam; if (at) { cam.getViewMatrix().multiplyToRef(cam.getProjectionMatrix(), this.vp); const m = this.vp.m, x = at.x, y = at.y, z = at.z, w = x * m[3] + y * m[7] + z * m[11] + m[15]; let sx = (x * m[0] + y * m[4] + z * m[8] + m[12]) / w, sy = (x * m[1] + y * m[5] + z * m[9] + m[13]) / w; const off = w < 0 || Math.abs(sx) > 0.90 || sy > 0.78 || sy < (Math.abs(sx) < 0.5 ? -0.88 : -0.78) /* 中間那一段沒有搖桿，標記可以再低一點 */; if (off) { const cf = cam.getWorldMatrix().m, cp = cam.globalPosition, tx = x - cp.x, tz = z - cp.z, side = tx * cf[0] + tz * cf[2], fore = tx * cf[8] + tz * cf[10]; if (g.view !== 'hoist' && (fore < 0 || Math.abs(side) > fore * 0.9)) { sx = side < 0 ? -9 : 9; sy = -0.4 } else if (w < 0) { sx = -sx; sy = -sy } // 不在畫面裡：箭頭指該往左轉還是往右轉
      const k = Math.max(Math.abs(sx) / 0.90, Math.abs(sy) / 0.74); sx /= k; sy /= k; const l = Math.hypot(sy * H, sx * W) || 1; this.mv.marka.at(sx * W / l * 36, -sy * H / l * 36, Math.atan2(-sy * H, sx * W)) } const d = Math.hypot(at.x - f.pos.x, at.z - f.pos.z); let px = (sx * 0.5 + 0.5) * W, py = (0.5 - sy * 0.5) * H; if (off) { px = Math.min(W - 118 - this.sr, Math.max(70 + this.sl, px)); py = Math.min(H - (px < 230 + this.sl || px > W - 230 - this.sr ? 186 : 150) /* 搖桿上面多讓一點，距離字才不會壓到 */, Math.max(70, py)); if (px > W - 215 - this.sr && py < 165) py = 165 } else if (px > W - 206 - this.sr && py < 196) { if (px - (W - 206 - this.sr) < 196 - py) px = W - 206 - this.sr; else py = 196 } if ((g.ir || g.ride) && !off) py -= g.ir ? 64 : 48; /* 熱像：標記移到上面，別蓋住發亮的人 */ const right = W - 14 - this.sr, left = 14 + this.sl, bottom = H - this.bottomInset
      const narrow = W <= 465, compact = (narrow && g.winch.out) || (A?.icon === 'lamp' && (narrow || bottom - this.topInset < 272))
      const targetX = (sx * 0.5 + 0.5) * W, targetY = (0.5 - sy * 0.5) * H
      if (g.wash) {
        px=clamp(targetX,left+60,right-188)
        py=clamp(targetY-42,this.topInset+79,bottom-147)
        if (off) {
          const a=g.wash.bearing-Math.PI/2
          this.mv.marka.at(Math.cos(a)*36,Math.sin(a)*36,a)
        }
      } else if (g.sling) {
        px = clamp(targetX, left + 54, right - 206)
        py = clamp(targetY, this.topInset + (g.sling.close ? 90 : 54), bottom - 134)
        if (g.sling.returning && off) this.mv.marka.at(0, 36, Math.PI/2)
      } else if (compact) {
        px = clamp(targetX, left + 30, right - 30); py = clamp(targetY, this.topInset + 30, bottom - 30)
        const mapLeft = right - (narrow ? 150 : 196)
        if (px > mapLeft && py < this.topInset + (narrow ? 90 : 136)) px = mapLeft
        const clearance = A?.icon === 'lamp' || (g.soft && g.winchFull) ? 94 : 150
        const buttonX = narrow ? W / 2 : left + 182
        if (Math.abs(px - buttonX) < 58 && py > bottom - clearance) {
          if (H < 250 && g.winch.out) py = this.topInset + 30
          else px = buttonX + (px < buttonX ? -58 : 58)
        }
        if (g.winch.out) {
          px = this.ret.avoid(px, py, left + 30, right - 120, this.topInset, bottom - 30, true)
          py = this.ret.markY
          // 儀表右側也可能有探照燈、熱像和海圖。沿用 CSS 的按鈕位置，不逐格量版面。
          const ir = !this.q['b-ir'].classList.contains('off')
          const light = (W <= 355 || H <= 260) && !this.q['b-light'].classList.contains('off')
          const occupied = light && ir ? 236 : light || ir ? 178 : 120
          if (py < this.topInset + 86 && px > right - occupied - 30) {
            px = Math.min(right - 30, W / 2 + 60); py = this.topInset + 86
          }
        }
      } else {
        px = clamp(px, left + 48, right - 48); py = clamp(py, this.topInset + 42, bottom - 44)
        if (px > right - 215 && py < this.topInset + 150) px = right - 215
        if (px > right - 104 && py < this.topInset + 225) px = right - 104
        const clear = !A && g.winch.out && !g.winch.riders.length ? 228 : 186
        if (py > bottom - clear && (px < left + (A ? 263 : 185) || px > right - (A ? 196 : 320))) py = Math.max(this.topInset + 42, bottom - clear)
        if (px > right - 215 && py < this.topInset + 150) px = right - 215
        if (g.winch.out) {
          px = this.ret.avoid(px, py, left + 56, right - 230, this.topInset + 56, bottom - clear, false)
          py = this.ret.markY
        }
      }
      // 矮框上排燈鈕會隨吊掛儀左右移，最後一次避讓後才檢查。
      if (H <= 260 && A?.icon !== 'lamp' && !g.sling && py < this.topInset + 86) {
        const ir = !this.q['b-ir'].classList.contains('off'), light = !this.q['b-light'].classList.contains('off')
        const lightX = right - 28 - (narrow ? ir ? 180 : 122 : g.winch.out ? 282 : 232)
        const irX = right - 28 - (narrow ? 122 : 174)
        if ((light && Math.abs(px - lightX) < 58) || (ir && Math.abs(px - irX) < 58)) {
          if (g.winch.out && !narrow) { px = left + 42; py = this.topInset + 32 }
          else py = this.topInset + 86
        }
      }
      // 燈號手指從右側伸入，菱形和箭頭都要離開按鈕及兩側底圈。
      if (A?.icon === 'lamp' && H <= 300) {
        const bx = narrow ? W/2 : left + 182
        if (py > bottom - 106 && (px < left + 166 || px > right - 180 || (px > bx - 62 && px < bx + 164))) {
          py = Math.max(this.topInset + 30, bottom - 138)
          px = clamp(px, left + 166, right - (narrow ? 160 : 196))
        }
      }
      this.markerX = px; this.markerY = py
      const moved = !off && Math.hypot(targetX - px, targetY - py) > 2
      if (moved) {
        const a = Math.atan2(targetY - py, targetX - px)
        this.mv.marka.at(Math.cos(a) * 36, Math.sin(a) * 36, a)
      }
      this.cls('mark', 'downArrow', moved ? targetY - py > Math.abs(targetX - px) * 0.45 : off && (sy < -0.2 || !!g.sling?.returning))
      this.mv.mark.at(px, py, 0, compact ? 0.55 : 1); /* 貼邊時讓開右邊的按鈕、小地圖和兩個搖桿 */ const mk = px > W - 235 - this.sr && py > 105 && py < 225; if (mk !== this.mk) { this.mk = mk; this.q.hud.classList.toggle('mk', mk) } this.cls('mark', 'off', off || moved); this.cls('mark', 'close', d < 22 && g.winch.out); this.cls('mark', 'show', true); const dm = d > 12 && !g.ride ? Math.round(d) : -1; if (this.k_.dm !== dm) { this.k_.dm = dm; this.set('markd', dm < 0 ? '' : dm + ' m') } } else { this.cls('mark', 'show', false); if (this.mk) { this.mk = false; this.q.hud.classList.remove('mk') } }
    this.cls('mark', 'big', g.coachLv > 1); const op = g.op, wn = g.winch, rid = wn.riders.length > 0; this.needT = g.winchNeed || op === 'lower' || op === 'raise' ? 1.5 : Math.min(this.needT - dt, wn.out ? 9 : 0.12); this.cls('hud', 'nw', this.needT < 0); { const hot = g.soft && this.needT >= 0, up = hot && wn.out && (g.winchFull || g.goalText === '收回來'), dn = hot && !wn.out; this.hotOn(hot); this.cls('hud', 'one', up || dn); this.cls('hud', 'dn', dn) } /* 收放索用到時變大、靠近右拇指，但不蓋住搖桿；只有一顆能按就只放一顆 */ this.cls('b-lower', 'lit', op === 'lower'); this.cls('b-raise', 'lit', op === 'raise'); this.cls('b-lower', 'no', g.winchFull || wn.L > wn.cap - 0.1); this.cls('b-raise', 'no', !wn.out || (!op && !rid)); this.les.update(dt, g); this.cls('aid', 'show', (g.aid || this.les.assisted > 0) && !g.closeup)
    const cine = g.cine_; this.cls('hud', 'cine', cine); if (this.k_.cine !== +cine) { this.k_.cine = +cine; this.root.classList.toggle('cine', cine) } this.cls('hud', 'pit', g.view === 'cockpit')
    if (!cine && g.winch.out && (this.fold += dt) > 0.03) { this.ret.draw(g); this.fold = 0 }
    if (!cine && (this.mapDt += dt) >= 0.065) { this.mm.draw(g, this.mapDt); this.mapDt = 0 }
    this.acc += dt; if (this.acc < 0.066) return; this.acc = 0
    this.num('alt', Math.max(0, Math.round(agl))); this.cls('alt', 'warn', agl < 6 && !g.landed); if (save.assist && !g.sling && !g.wash) { this.num('spd', Math.round(Math.hypot(f.vel.x, f.vel.z) * 1.944)); this.drawTape(g) } const fu = g.fuel / g.fuelMax; this.mv.fuel.fill(fu); this.cls('fb', 'warn', fu < 0.2); this.cls('fb', 'off', fu >= 0.3); this.mv.hp.fill(g.hp / 100); this.cls('hb', 'warn', g.hp < 40); this.cls('hb', 'off', g.hp > 99.5); this.cls('mb', 'off', g.winch.hp > 99.5); const dk = g.dark > 0.35 || !!g.chart; this.cls('b-light', 'off', !dk && !g.light && op !== 'light'); { const need = g.ir || g.irNeed; this.cls('b-ir', 'off', !need); this.cls('b-ir', 'pulse', need && !g.ir) } this.mv.mhp.fill(g.winch.hp / 100); this.cls('mb', 'warn', g.winch.hp < 40)
    { const M = g.mission, n = !M ? -1 : M.kind === 'patrol' || M.kind === 'daily' ? g.names.length : g.aboard, t = !M ? 0 : M.kind === 'patrol' ? n : g.total, k = M && (M.kind === 'patrol' || t) ? n * 100 + t : -1; if (k !== this.k_.cab) { this.k_.cab = k; this.set('cab', k < 0 ? '' : this.people(n, t, !!g.sling)) } }
    { const k = g.wash?.snow && !cine ? g.wash.remaining : g.sling?.bridge && g.sling.deliveryTime == null && !cine ? g.sling.remaining : g.timer ? Math.max(0, Math.ceil(g.timer - g.time)) : -1; if (k !== this.k_.timer) { this.k_.timer = k; this.set('timer', k < 0 ? '' : `${IC.clock}<b>${fmt(k)}</b>`); this.cls('timer', 'warn', k >= 0 && k < 45) } }
    { let k = g.groups.length + (g.groups[0]?.name.charCodeAt(0) ?? 0); for (const q of g.groups) { const l = q.left(); k = (k * 31 + q.n() * 7 + (Number.isFinite(l) ? Math.ceil(l) : 9999)) % 1e9 } if (k !== this.k_.grp) { this.k_.grp = k; this.set('grp', g.groups.map((q) => { const l = q.left(), n = q.n(); return `<div class="${n ? (l < 45 ? 'warn' : '') : 'done'}">${({ 海上: IC.search, 機艙: IC.turbine, 燈號: IC.lamp } as Record<string, string>)[q.name] ?? q.name}<b>${n ? n : l < 0 ? '✕' : '✓'}</b>${n && Number.isFinite(l) ? `<u>${fmt(l)}</u>` : ''}</div>` }).join('')) } }
    const wc = this.input.winch || this.input.auto; this.cls('b-lower', 'on', wc > 0); this.cls('b-raise', 'on', wc < 0); if (g.winch.out) { const L = Math.round(g.winch.L); if (this.k_.L !== L) { this.k_.L = L; this.set('cable', `<b>${L}</b> m`) } }
    const nm = areaAt(g.fl.pos); if (this.c.here !== nm) this.hereT = g.time + 5; this.set('here', nm); this.cls('here', 'gone', g.time > this.hereT || g.time < this.hereT - 6); this.cls('b-map', 'lock', !save.done.m1); this.cls('b-map', 'pulse', !!save.done.m1 && !save.tips.map && (!!g.chart || (g.elapsed > 10 && g.elapsed < 24)))
  }
  private tapPilot(){
    const a=this.g.pilot!
    a.tap()
    if(this.g.eye?.linked || (this.g.eye || this.g.offshore) && a.hideRoute){this.drawIn=-1;this.guide(0,this.g)}
    if(!a.ready){
      this.q['b-act'].style.display='none'
      this.k_.ready=0
      this.cls('guidance','showHand',false)
    }
  }
  readonly beacon=new Beacon()
  private drawIn=-1
  private guide(dt:number,g:Game){
    const a=g.pilot!,q=this.q,btn=q['b-act']
    this.cls('guidance','cut',a.hideRoute)
    this.cls('guidance','offshore',!!g.offshore || !!g.eye)
    this.cls('guidance','pumping',!!g.eye && !g.eye.full)
    if(this.k_.cine!==+g.cine_){
      this.k_.cine=+g.cine_
      this.root.classList.toggle('cine',g.cine_)
    }
    const task=a.task, icon=IC[task], ready=a.ready
    if(this.k_.task!==task || this.k_.ready!==+ready){
      this.k_.task=task;this.k_.ready=+ready
      btn.style.display=ready?'grid':'none'
      btn.innerHTML=icon
      btn.setAttribute('aria-label',g.action?.label??(task==='snow'?'掃雪':task==='wind'?'推筏':task==='man'?'接人':'吊救'))
      btn.dataset.task=task
      this.set('badge',icon)
      this.drawIn=-1
    }
    const w=g.wash, deck=a.onDeck, m=g.mission, id=m?.id, stage=g.completedStage
    const home=g.homing || g.goalText==='回家'
    const phase=m?.key ? Math.min(2,g.opN) :
      id==='m11' ? task==='takeoff'?2:stage?1:0 :
      id==='m12'||id==='m8'||id==='m9'||id==='m10'||id==='m7' ? Math.min(2,stage) :
      id==='m13' ? Math.min(2,g.aboard) :
      id==='m6' ? g.pail?0:1 : task==='lower' && id!=='m1' || g.aboard ? 1 : 0
    const step=g.eye ? g.eye.returning?2:g.eye.full?1:0 : g.offshore ? g.offshore.returning?2:g.offshore.locked?1:0 : w ? w.snow ? w.phase : w.finale || w.cleared>.8 ? 2 : w.blowing ? 1 : 0 :
      g.sling ? g.sling.bridge ? Math.min(2,g.sling.n) : g.sling.finale ? 2 : ready ? 1 : 0 :
      home ? 2 : phase
    const key=g.mission?.id+':'+step+':'+task+':'+deck
    if(this.k_.steps!==key){
      this.k_.steps=key
      const itinerary:Record<string,string[]> = {
        m1:[IC.deck,IC.castaway,IC.pad],m2:[IC.ship,IC.lower,IC.pad],m3:[IC.search,IC.lower,IC.pad],
        m4:[IC.ship,IC.lower,IC.pad],m5:[IC.turbine,IC.lower,IC.pad],m6:[IC.water,IC.man,IC.pad],
        m7:[IC.deck,IC.heart,IC.pad],m8:[IC.roof,IC.ship,IC.lower],m9:[IC.wall,IC.man,IC.pad],
        m10:[IC.wall,IC.heart,IC.pad],m11:[IC.dam,IC.pad,IC.takeoff],m12:[IC.roof,IC.wall,IC.pad],
        m13:[IC.lamp,IC.search,IC.lower]
      }
      const route=m?.key ? planFor(m.key).ops.map(o=>IC[(OPI[o.id]??o.id) as keyof typeof IC]??IC.man) : itinerary[id??'']
      const person=deck?IC.deck:IC.castaway
      const jobs=g.eye ? [IC.refuel,IC.lower,IC.pad] : g.offshore ? [IC.brake,IC.lower,IC.ship] : w ? w.snow ? [IC.snow,IC.home,IC.man] : [IC.dinghy,IC.wind,IC.ship] :
        g.sling ? [IC.sling,IC.steady,IC.span] :
        route ? [route[0],route[1]??IC.lower,route[2]??IC.pad] :
        task==='lower' ? (step===0 ? [person,deck?IC.castaway:IC.deck,IC.pad] : [deck?IC.castaway:IC.deck,person,IC.pad]) :
        task==='pad' ? [IC.deck,IC.castaway,IC.pad] :
        step===0 ? [icon,task==='wall'?IC.man:IC.lower,IC.pad] : [task==='heli'?IC.ship:IC.heli,icon,IC.pad]
      // 保留三格的順序，當下那格必須與目標、動作鈕使用同一圖示。
      const other=jobs.indexOf(icon)
      if(other>=0)jobs[other]=jobs[step]
      jobs[step]=icon
      for(let i=0;i<3;i++)if(i!==step && (jobs[i]===icon || jobs.indexOf(jobs[i])<i))
        jobs[i]=[IC.man,IC.lower,IC.pad].find(x=>!jobs.includes(x))!
      this.set('steps',jobs.map((job,i)=>'<i class="'+(i===step?'current':i<step?'done':'')+'">'+job+'</i>').join(''))
    }
    this.cls('guidance','helping',g.aid)
    this.cls('guidance','showHand',a.demo && a.active)
    this.cls('guidance','release',a.task==='heart')
    this.cls('guidance','press',ready)
    this.cls('guidance','star',a.flash>0)
    this.cls('guidance','warnRoute',a.away>=3 || a.demo)
    if(a.hideRoute){this.drawIn=-1;return}
    if(this.drawIn>=0 && (this.drawIn+=dt)<.033)return
    const b=this.beacon.layout(g,this.W,this.H,this.sl,this.sr,Math.max(0,this.topInset-12),Math.max(0,this.bottomInset-10),this.drawIn)
    this.drawIn=0
    this.markerX=b.x;this.markerY=b.y
    q.beacon.style.transform='translate('+b.x+'px,'+b.y+'px) scale('+b.scale.toFixed(2)+')'
    this.cls('beacon','compact',b.compact)
    if(g.eye && !g.eye.full){
      const oil=Math.round(100*g.fuel/g.fuelMax)
      if(this.k_.oil!==oil){this.k_.oil=oil;q.steps.style.setProperty('--oil',oil+'%')}
    }
    this.cls('beacon','inward',b.x>this.W/2)
    q.arrow.style.transform='rotate('+(b.edge?b.angle:Math.PI/2)+'rad) '+(b.compact?'scale(.65)':b.edge?'translateX(33px)':'translateX(57px) scale(.53)')
    q.zone.style.transform='translate('+Math.round(b.tx)+'px,'+Math.round(b.ty)+'px)'
    q.zone.style.display=b.edge?'none':''
    this.set('meters',Math.round(a.distance)+' m')
    q.trail.setAttribute('d',b.path)
    if(a.demo){
      const pad=this.input.at('R')
      q.gesture.style.setProperty('--gx',Math.round(Math.sin(a.bearing)*42)+'px')
      q.gesture.style.setProperty('--gy',Math.min(28,Math.round(-Math.cos(a.bearing)*42))+'px')
      q.gesture.style.left=pad && !ready?pad.x0+'px':''
      q.gesture.style.bottom=pad && !ready?(this.H-pad.y0)+'px':''
      q.gesture.style.right=pad && !ready?'auto':''
    }
  }
  private markerX = NaN; private markerY = NaN
  get aspect() { return this.W / this.H }
  private W = innerWidth; private H = innerHeight; /** 瀏海寬度（多出 14 px 的部分） */ private sl = 0; private sr = 0; private topInset = 10; private bottomInset = 12
  private safe() { const c = getComputedStyle(this.root.querySelector('.rb')!), l = getComputedStyle(this.root.querySelector('.tl')!); this.input.topInset = this.topInset = parseFloat(c.top) || 10; this.bottomInset = (parseFloat(getComputedStyle(this.root.querySelector('.wb')!).bottom) || 14) - 2; this.sr = Math.max(0, (parseFloat(c.right) || 14) - 14); this.sl = Math.max(0, (parseFloat(l.left) || 14) - 14) }
  private num(id: string, v: number) { if (this.k_[id] !== v) { this.k_[id] = v; this.set(id, String(v)) } }
  /** 病患心電圖：一格一格往右畫，像真的監視器 */
  private vitals(dt: number, g: Game) {
    const p = g.patient; this.cls('vit', 'show', !!p); this.k_.vit = +!!p; if (!p) return; const x = this.ecg, W = 360, H = 84, n = Math.max(1, Math.round(dt * 95)), per = 60 / (78 + (100 - p.hp) * 0.6); x.lineWidth = 2.4; x.strokeStyle = p.vf ? '#ff7a5a' : p.hp < 45 ? '#ffc24a' : '#6fe0a0'
    for (let i = 0; i < n; i++) { const t = p.t + i / 95, f = ((t / per) % 1 + 1) % 1, y = p.vf ? Math.sin(t * 31) * 14 + Math.sin(t * 47.300) * 11 + Math.sin(t * 19) * 8 : f < 0.05 ? -5 : f < 0.10 ? 0 : f < 0.13 ? 7 : f < 0.17 ? -34 : f < 0.21 ? 13 : f > 0.38 && f < 0.52 ? -8 * Math.sin((f - 0.38) / 0.14 * Math.PI) : 0; x.clearRect(this.ecgX, 0, 12, H); x.beginPath(); x.moveTo(this.ecgX, H / 2 + 8 + (this.ecgY ?? 0)); this.ecgX++; if (this.ecgX > W) { this.ecgX = 0; x.moveTo(0, H / 2 + 8 + y) } x.lineTo(this.ecgX, H / 2 + 8 + y); x.stroke(); this.ecgY = y }
    this.num('vitn', Math.round(p.hp)); this.cls('vit', 'bad', p.vf); { const v = p.vf ? Math.round(p.steady / p.need * 50) : -1; if (v !== this.k_.vits) { this.k_.vits = v; this.set('vits', v >= 0 ? `<i><u style="transform:scaleX(${v / 50})"></u></i>` : '') } } /* 要放手由手指示範，這裡只留進度 */
  }
  private ecgY = 0
  private drawTape(g: Game) { const x = this.tape, h = g.fl.heading, W = 640, k = 320 / 60; x.clearRect(0, 0, W, 88); x.font = '600 24px system-ui'; x.textAlign = 'center'; const deg = h * 57.29578; for (let a = Math.ceil((deg - 60) / 10) * 10; a <= deg + 60; a += 10) { const px = W / 2 + (a - deg) * k, al = 1 - Math.abs(a - deg) / 62, n = ((a % 360) + 360) % 360; x.fillStyle = `rgba(236,242,244,${al})`; x.fillRect(px - 1, 46, 2, n % 30 === 0 ? 16 : 9); if (n % 30 === 0) x.fillText(({ 0: '北', 90: '東', 180: '南', 270: '西' } as Record<number, string>)[n] ?? String(n), px, 36) } x.fillStyle = '#eef3f5'; x.beginPath(); x.moveTo(W / 2, 64); x.lineTo(W / 2 - 8, 78); x.lineTo(W / 2 + 8, 78); x.fill(); const at = g.goalNow; if (at) { const b = clamp(wrapPi(Math.atan2(at.x - g.fl.pos.x, at.z - g.fl.pos.z) - h) * 57.29578, -58, 58), px = W / 2 + b * k; x.fillStyle = '#ff8a3c'; x.save(); x.translate(px, 62); x.rotate(0.785); x.fillRect(-7, -7, 14, 14); x.restore() } }
}
