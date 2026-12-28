import './style.css';
import { IC } from './icons';
import { measure, view } from '../core/util';
export type Act = { id: string; icon: keyof typeof IC; label: string; disabled?: boolean; hold?: boolean; hot?: boolean };
export type Ic = keyof typeof IC;
const ic = (k: string) => (k in IC ? IC[k as Ic] : '');
const $ = (h: string) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild as HTMLElement; };
/** 只有畫面需要的東西才出現 */
export class Hud {
  root = document.getElementById('ui')!; private e: Record<string, HTMLElement> = {}; on: (id: string, down: boolean, cancel?: boolean) => void = () => { }; private tT?: () => void; scr: HTMLElement | null = null; held = new Set<string>();
  constructor() {
    const add = (k: string, h: string) => (this.root.appendChild(this.e[k] = $(h)), this.e[k]);
    add('hands', `<div class="hands">${'<s class="pt"></s>'.repeat(8)}<svg class="tip" viewBox="0 0 24 24"><path d="M4 3 21 12 4 21 8.500 12z"/></svg><div class="ring hid"><i></i></div><div class="hand hid">${IC.hand}</div></div>`); add('aid', `<div class="aid hid">${IC.man}<b>幫忙中</b></div>`); add('gauge', '<svg class="gauge hid" viewBox="0 0 52 52"><circle cx="26" cy="26" r="20" fill="#0008" stroke="#fff3" stroke-width="6"/><circle class="g" cx="26" cy="26" r="20" fill="none" stroke="#ffb71b" stroke-width="6" stroke-dasharray="0 126" transform="rotate(-90 26 26)"/></svg>'); add('tag', `<div class="tag hid"><span></span>${IC.arrow}</div>`);
    add('top', `<div class="top hid"><button class="ib" data-a="pause" aria-label="暫停">${IC.pause}</button><div class="obj"><div><span></span><div class="bar"><i></i></div><em></em></div></div><div class="tr"><button class="ib" data-a="real" aria-label="切換操作模式">${IC.sticks}</button><button class="ib" data-a="cam" aria-label="切換鏡頭">${IC.cam}</button></div></div>`);
    add('cash', `<div class="cash hid"><span>${IC.coin}<b></b></span><span class="fuel">${IC.fuel}<i><b></b></i></span></div>`); add('mach', '<div class="mach hid"></div>'); add('sl', '<div class="stick hid"><u></u><u></u><u></u><u></u><i></i></div>'); add('sr', '<div class="stick hid"><u></u><u></u><u></u><u></u><i></i></div>'); add('acts', '<div class="acts hid"></div>'); add('meter', '<div class="meter hid"><div class="v"><i></i><b></b></div><span></span></div>');
    add('lmi', '<div class="lmi hid"><svg viewBox="0 0 104 58"><path d="M10 52a42 42 0 0 1 84 0" fill="none" stroke="#0009" stroke-width="12"/><path d="M10 52a42 42 0 0 1 58.100-38.800" fill="none" stroke="#5fd37a" stroke-width="7"/><path d="M68.100 13.200A42 42 0 0 1 85 26" fill="none" stroke="#ffb71b" stroke-width="7"/><path d="M85 26a42 42 0 0 1 9 26" fill="none" stroke="#ff6a3d" stroke-width="7"/><path class="n" d="M52 52 52 18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="52" cy="52" r="5" fill="#fff"/></svg></div>');
    add('save', '<div class="saveNotice" role="alert"></div>');
    add('toast', '<div class="toast hid"></div>'); add('cine', `<div class="cine hid"><b></b><button class="ib" data-a="skip" aria-label="略過">${IC.skip}</button></div>`); add('fade', '<div class="fade"></div>'); add('scr', '<div></div>'); add('port', '<div class="port"><svg viewBox="0 0 64 64" width="64" fill="none" stroke="#ffb71b" stroke-width="4"><rect x="8" y="20" width="48" height="26" rx="4"/><path d="M20 12a22 22 0 0 1 24 0l-1-7m1 7-7 1"/></svg></div>');
    this.root.addEventListener('pointerdown', e => this.down(e)); for (const k of ['pointerup', 'pointercancel'] as const) window.addEventListener(k, e => this.up(e.pointerId, k === 'pointercancel', e)); this.root.addEventListener('contextmenu', e => e.preventDefault()); this.refs(); measure();
  }
  /** 顯示狀態記起來，沒變就不碰畫面 */
  private sh: Record<string, boolean> = {}; private vis(k: string, v: boolean) { if (this.sh[k] === v) return; this.sh[k] = v; this.e[k].classList.toggle('hid', !v); }
  /** 常改的節點先找好 */
  private r!: { obj: HTMLElement; step: HTMLElement; num: HTMLElement; bar: HTMLElement; fuel: HTMLElement; cash: HTMLElement; mi: HTMLElement; mb: HTMLElement; ms: HTMLElement; needle: HTMLElement; arc: HTMLElement; tagI: HTMLElement; ring: HTMLElement; fill: HTMLElement; dots: HTMLElement[]; tip: HTMLElement; hand: HTMLElement; sl: HTMLElement[]; sr: HTMLElement[] };
  private refs() { const q = (k: string, s: string) => this.e[k].querySelector(s) as HTMLElement, st = (k: string) => [q(k, 'i'), ...this.e[k].querySelectorAll('u')]; this.r = { obj: q('top', '.obj'), step: q('top', '.obj span'), num: q('top', '.obj em'), bar: q('top', '.obj .bar i'), fuel: q('cash', '.fuel b'), cash: q('cash', 'b'), mi: q('meter', '.v i'), mb: q('meter', '.v b'), ms: q('meter', 'span'), needle: q('lmi', '.n'), arc: q('gauge', '.g'), tagI: q('tag', 'span'), ring: q('hands', '.ring'), fill: q('hands', '.ring i'), dots: [...this.e.hands.querySelectorAll<HTMLElement>('.pt')], tip: q('hands', '.tip'), hand: q('hands', '.hand'), sl: st('sl'), sr: st('sr') }; }
  /** 系統正在幫玩家做一步：亮牌子、手勢換顏色，看得出來不是自己做的 */
  aid(v: boolean) { if (this.sh.aid === v) return; this.vis('aid', v); this.root.classList.toggle('aiding', v); }
  play(v: boolean) { this.flag('playing',v); for (const k of ['top', 'cash', 'mach', 'acts']) this.vis(k, v); if (!v) { this.aid(false); for (const k of ['sl', 'sr', 'meter', 'lmi', 'gauge', 'tag']) this.vis(k, false); this.hand(null); } }
  private lw = -1; private ok: Ic[] = []; private oc = -1; private od = false; private ov = true; private on_ = '';
  /** 目標：做到哪一步（圖示）＋進度條＋數字，不寫句子 */
  /** 挖的時候先不動，收斗那一下整格跳上去 */
  hold = false; private bt?: () => void;
  bump() { const o = this.e.top.querySelector('.obj')!; o.classList.add('up'); this.bt?.(); this.bt = this.after(420, () => o.classList.remove('up')); }
  /** 進度條分幾格：大工程分細一點，讓一斗差不多推進一格 */
  notch(n: number) { (this.e.top.querySelector('.bar') as HTMLElement).style.setProperty('--n', 100 / n + '%'); }
  objective(ics: Ic[] | null, p: number, right = '', cur = 0) {
    const R = this.r; if (this.ov !== !!ics) { this.ov = !!ics; R.obj.style.visibility = ics ? '' : 'hidden'; } if (!ics) return; const K = this.ok; let same = K.length === ics.length && this.oc === cur; if (same) for (let i = 0; i < K.length; i++) if (K[i] !== ics[i]) { same = false; break; }
    if (!same) { this.ok = [...ics]; this.oc = cur; R.step.innerHTML = ics.map((q, i) => `<b class="${i === cur ? 'on' : i < cur ? 'ok' : ''}">${IC[q]}</b>`).join(''); } if (this.on_ !== right) { this.on_ = right; R.num.textContent = right; }
    const w = Math.round(Math.min(1, Math.max(0, p)) * 1000), d = p >= 1; if (this.lw !== w && (!this.hold || d || ics[cur] !== 'excavator')) { this.lw = w; R.bar.style.transform = `scaleX(${w / 1000})`; } if (d !== this.od) { this.od = d; R.obj.classList.toggle('done', d); }
  }
  private lm = NaN; private lf = -1;
  money(m: number, fuel: number) { m = Math.round(m); const f = Math.round(fuel * 200); if (f !== this.lf) { this.lf = f; this.r.fuel.style.transform = `scaleX(${f / 200})`; } if (m === this.lm) return; this.lm = m; this.r.cash.textContent = (m < 0 ? '−$' : '$') + Math.abs(m).toLocaleString('en-US'); }
  real(on: boolean) { this.wh.clear(); /* 開著雙搖桿時，切回去的鈕第一關也看得到 */ this.e.top.querySelector('[data-a=real]')!.classList.toggle('on', on); }
  /** 哪根手指按著哪個鈕。放開時看手指，不看手指底下現在是什麼鈕：按住的時候按鈕可能已經換掉了 */
  private fingers = new Map<number, { id: string; b: HTMLElement; wait: boolean; t: number; timer?: number; crate?: {x:number; y:number} }>();
  /** 選單上該按哪一顆：手指一直點給他看，換頁就收 */
  point(sel: string) { const s = this.scr, t0 = this.demoTime(); let n = 0, x = 0, y = 0; const f = () => { const b = s?.querySelector(sel); if (!b || this.scr !== s || !b.isConnected) { this.hand(null); return; } requestAnimationFrame(f); if (n++ % 30 === 0) { const r = b.getBoundingClientRect(); x = r.x + r.width / 2; y = r.y + r.height / 2; } const t = (this.demoTime() - t0) / 1500 % 1; this.hand(x, y, t > .3 && t < .8, 1); }; f(); }
  /** 要按住的鈕只點了一下：手指按住給他看一次，圈慢慢轉滿 */
  private demoHold(b: HTMLElement) { const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, t0 = this.demoTime(), s = this.scr; const f = () => { const t = (this.demoTime() - t0) / 1000; if (t > 1.7 || this.scr !== s || !b.isConnected || b.classList.contains('down')) { this.hand(null); b.classList.remove('try'); return; } b.classList.toggle('try', t > .3 && t < 1.3); this.hand(x, y, t > .25 && t < 1.3, 1, Math.min(1, Math.max(0, (t - .3) / .9))); requestAnimationFrame(f); }; f(); }
  private down(ev: PointerEvent) { const b = (ev.target as HTMLElement).closest?.('[data-a]') as HTMLButtonElement | null; if (!b || b.disabled) return; ev.preventDefault(); const id = b.dataset.a!, wait = +(b.dataset.h ?? 0); if (id.startsWith('crate:')) {
      // 選箱和放箱必須是兩次獨立的點放。另一指、系統取消及滑離都不能搬箱。
      for (const f of this.fingers.values()) if (f.crate) return;
      b.classList.add('down'); b.setPointerCapture(ev.pointerId);
      this.fingers.set(ev.pointerId, {id,b,wait:false,t:performance.now(),crate:{x:ev.clientX,y:ev.clientY}});
      return;
    }
    if (wait) {
      // 重來與離開互斥，只有先按下的手指能觸發或取消。
      for (const f of this.fingers.values()) if (f.wait) return;
      b.classList.add('down'); b.setPointerCapture(ev.pointerId); const timer = window.setTimeout(() => { if (b.isConnected && !document.hidden && !this.root?.inert && this.fingers.get(ev.pointerId)?.timer === timer) this.on(id, true); }, wait);
      this.fingers.set(ev.pointerId, { id, b, wait: true, t: performance.now(), timer }); return; } b.classList.add('down'); b.setPointerCapture(ev.pointerId); this.fingers.set(ev.pointerId, { id, b, wait: false, t: performance.now() }); this.held.add(id); this.on(id, true); }
  private up(k: number, cancel = false, e?: PointerEvent) { const f = this.fingers.get(k); if (!f) return; this.fingers.delete(k); f.b.classList.remove('down');
    if (f.crate) {
      if (!cancel && f.b.isConnected !== false && (!e || Math.hypot(e.clientX-f.crate.x,e.clientY-f.crate.y)<24)) this.on(f.id,true);
      return;
    }
    if (f.wait) { clearTimeout(f.timer); if (!cancel && f.b.isConnected && performance.now() - f.t < 600) this.demoHold(f.b); return; } for (const q of this.fingers.values()) if (q.id === f.id) return; this.held.delete(f.id); this.root.querySelector(`[data-a="${f.id}"]`)?.classList.remove('down'); this.on(f.id, false, cancel); }
  /** 暫停、切到背景：全部當作放開，而且要告訴機具，不然倒到一半的車斗會一直翹著 */
  drop() { this.finishStroke?.(); for (const f of this.fingers.values()) { clearTimeout(f.timer); f.b.classList.remove('down'); } const H = [...this.held]; this.fingers.clear(); this.held.clear(); for (const id of H) this.on(id, false, true); }
  private al: Act[] = []; private alift = false; actions(a: Act[], lift = false) { const L = this.al; let same = L.length === a.length && this.alift === lift; if (same) for (let i = 0; i < a.length; i++) if (a[i].id !== L[i].id || a[i].icon !== L[i].icon || a[i].disabled !== L[i].disabled || a[i].label !== L[i].label || !a[i].hot !== !L[i].hot) { same = false; break; } if (same) return; this.actionBox = undefined; this.al = a.map(x => ({ ...x })); this.alift = lift; this.e.acts.classList.toggle('lift', lift); this.e.acts.innerHTML = a.map(x => `<button class="bb${x.hot ? ' hot' : ''}${this.held.has(x.id) ? ' down' : ''}" data-a="${x.id}" ${x.disabled ? 'disabled' : ''} aria-label="${x.label}">${IC[x.icon]}</button>`).join(''); this.wh.clear(); }
  /** 某顆鈕在畫面哪裡（示範用）。量一次就記住，鈕換了、畫面大小變了才重量 */
  private wh = new Map<string, { x: number; y: number } | null>(); private wk = 0;
  where(s: string) { const k = view.revision; if (k !== this.wk) { this.wk = k; this.wh.clear(); } let q = this.wh.get(s); if (q === undefined) { const r = (this.e.acts.querySelector(s) ?? this.e.mach.querySelector(s) ?? this.e.top.querySelector(s))?.getBoundingClientRect(); this.wh.set(s, q = r?.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null); } return q; }
  private ml: { id: string; on: boolean }[] = []; machines(m: { id: string; icon: keyof typeof IC; on: boolean }[]) { const L = this.ml; let same = L.length === m.length; if (same) for (let i = 0; i < m.length; i++) if (m[i].id !== L[i].id || m[i].on !== L[i].on) { same = false; break; } if (same) return; this.machineBox = undefined; this.ml = m.map(x => ({ ...x })); this.wh.clear(); this.e.mach.innerHTML = m.length < 2 ? '' : m.map(x => `<button class="ib${x.on ? ' on' : ''}" data-a="m:${x.id}">${IC[x.icon]}</button>`).join(''); }
  private labels: Record<string, string[] | undefined> = {};
  private sp: Record<string, number[]> = { sl: [0, 0, 9, 9], sr: [0, 0, 9, 9] };
  stick(k: 'sl' | 'sr', o: { x: number; y: number; dx: number; dy: number; labels?: string[] } | null) { this.vis(k, !!o); if (!o) return; const e = this.r[k], P = this.sp[k]; if (P[0] !== o.x || P[1] !== o.y) { P[0] = o.x; P[1] = o.y; this.e[k].style.transform = `translate(${o.x}px,${o.y}px)`; } if (P[2] !== o.dx || P[3] !== o.dy) { P[2] = o.dx; P[3] = o.dy; e[0].style.transform = `translate(${o.dx * 44}px,${o.dy * 44}px)`; } if (this.labels[k] === o.labels) return; this.labels[k] = o.labels; for (let i = 0; i < 4; i++) { const t = o.labels?.[i] ?? '', u = e[i + 1]; if (u.dataset.k !== t) { u.dataset.k = t; u.innerHTML = ic(t); } } }
/** 手勢：手、按下去的圈、（按住時）慢慢填滿、（拖的時候）一排點和箭頭。全部只動 transform 和透明度 */
  private points: number[] = []; private dn = 0; private hp = [0, 0, 0, 0, -1];
  private changedPath(path: number[]) {
    const last = this.points; let changed = last.length !== path.length;
    last.length = path.length;
    for (let i = 0; i < path.length; i++) {
      const v = Math.round(path[i]); if (v !== last[i]) { last[i] = v; changed = true; }
    }
    return changed;
  }
  hand(x: number | null, y = 0, down = false, a = 1, fill = -1, path?: number[], above = false) {
    const R = this.r, on = x !== null, n = on && path ? path.length >> 1 : 0; if (this.sh.hh !== on) { this.sh.hh = on; R.ring.classList.toggle('hid', !on); R.hand.classList.toggle('hid', !on); }
    if (this.dn !== n) { this.dn = n; R.dots.forEach((d, i) => { d.style.opacity = i < n - 1 ? '1' : '0'; }); R.tip.style.opacity = n > 1 ? '1' : '0'; }
    if (n > 1 && this.changedPath(path!)) { const P = this.points; for (let i = 0; i < n - 1 && i < 8; i++) R.dots[i].style.transform = `translate(${P[i * 2]}px,${P[i * 2 + 1]}px)`; const X = P[n * 2 - 2], Y = P[n * 2 - 1]; R.tip.style.transform = `translate(${X}px,${Y}px) rotate(${Math.atan2(Y - P[n * 2 - 3], X - P[n * 2 - 4])}rad)`; }
    if (x === null) return; x = Math.round(x); y = Math.round(y); const H = this.hp, d = +down; if (H[0] !== x || H[1] !== y || H[2] !== d || H[3] !== a || H[5] !== view.revision || H[6] !== +!!this.flags?.big || H[7] !== +above) { H[7] = +above; H[5] = view.revision; H[6] = +!!this.flags?.big; H[0] = x!; H[1] = y; H[2] = d; H[3] = a; const right = view.w - x - view.sr, bottom = view.h - y - view.sb;
      const left = x - view.sl, edge = Math.min(left, right, bottom, y), big = this.flags?.big;
      const flipX = right < (big ? 80 : 58), flipY = above || bottom < (big ? 102 : 74);
      const scale = Math.min(down ? .92 : 1.08, Math.max(0, Math.min(left, right)) / (big ? 28 : 20));
      // 圈和路徑仍在真實觸點，指尖往掌心側退一點，保留按鈕中央圖示。
      const gap = big ? 14 : 10;
      R.hand.style.transform = `translate(${x+(flipX?-gap:gap)}px,${y+(flipY?-gap:gap)}px) scale(${flipX ? -scale : scale},${flipY ? -scale : scale})`; R.hand.style.opacity = a + ''; R.ring.style.transform = `translate(${x}px,${y}px) scale(${Math.min(down ? 1 : 1.22, Math.max(0, edge - 1) / (big ? 46 : 28))})`; R.ring.style.opacity = a * (down ? 1 : .55) + ''; }
    if (H[4] !== fill) { H[4] = fill; R.fill.style.transform = `scale(${Math.max(0, fill)})`; }
  }
  private gp = [0, 0, -1];
  gauge(p: { x: number; y: number; v: number } | null) { this.vis('gauge', !!p); if (p) { const G = this.gp, v = Math.round(p.v * 126); if (G[0] !== p.x || G[1] !== p.y) { G[0] = p.x; G[1] = p.y; this.e.gauge.style.transform = `translate(${p.x}px,${p.y}px)`; } if (G[2] !== v) { G[2] = v; this.r.arc.setAttribute('stroke-dasharray', v + ' 126'); this.r.arc.setAttribute('stroke', p.v > .95 ? '#5fd37a' : '#ffb71b'); } } }
  private tr = 0; private tx = NaN; private ty = NaN; private ti = '';
  /** 世界裡的標記：一個圖示加箭頭；目標在畫面外時停在邊緣、箭頭轉過去指 */
  private machineBox?: DOMRect; private actionBox?: DOMRect;
  private boxSize = 0;
  overActions(x: number, y: number) {
    if (this.boxSize !== view.revision) { this.boxSize = view.revision; this.machineBox = this.actionBox = undefined; }
    const b = this.actionBox ??= this.e.acts.getBoundingClientRect();
    return b.width > 0 && x + 24 > b.left && x - 24 < b.right && y + 12 > b.top && y - 12 < b.bottom;
  }
  tag(p: { x: number; y: number; t: string; rot?: number } | null) { this.vis('tag', !!p); if (p) { let x = Math.round(p.x), y = Math.round(p.y);
      if (this.ml.length > 1) {
        const size = view.revision;
        if (size !== this.boxSize) { this.boxSize = size; this.machineBox = this.actionBox = undefined; }
        const b = this.machineBox ??= this.e.mach.getBoundingClientRect();
        const h = (this.flags.big ? 46 : 28) + (p.t ? 49 : 0);
        if (x + 24 > b.left && x - 24 < b.right && y + 7 > b.top && y - h < b.bottom) {
          const actions = this.actionBox ??= this.e.acts.getBoundingClientRect();
          const fits = (u: number, v: number) => {
            if (v + 7 > view.h - view.sb || u - 24 < view.sl || u + 24 > view.w - view.sr) return false;
            if (actions.width && u + 24 > actions.left && u - 24 < actions.right && v + 7 > actions.top && v - h < actions.bottom) return false;
            for (const k of ['sl', 'sr'] as const) {
              const stick = this.sp[k];
              if (this.sh[k] && Math.abs(u - stick[0]) < 92 && v + 7 > stick[1] - 68 && v - h < stick[1] + 68) return false;
            }
            return true;
          };
          const below = b.bottom + h + 4;
          if (fits(x, below)) y = below;
          else if (fits(b.left - 28, y)) x = b.left - 28;
          else { x = b.left - 28; y = Math.min(y, actions.top - 10, view.h - view.sb - 10); }
        }
      }
      if (x !== this.tx || y !== this.ty) { this.tx = x; this.ty = y; this.e.tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; }
      const s = this.r.tagI; if (this.ti !== p.t) { this.ti = p.t; s.innerHTML = ic(p.t); this.e.tag.classList.toggle('bad', p.t === 'warn'); } const r = p.rot ?? 0; if (r !== this.tr) { this.tr = r; this.e.tag.classList.toggle('edge', !!r); (this.e.tag.lastElementChild as HTMLElement).style.rotate = r + 'deg'; } } }
  private mp = [-1, -1, -1]; private meterIcon?: Ic;
  meter(p: { v: number; line: number; bad?: boolean; good?: boolean; dry?: boolean; i?: Ic } | null) { this.vis('meter', !!p); if (p) { const M = this.mp, R = this.r, v = Math.round(p.v * 128), l = Math.round(p.line * 128), f = +!!p.dry | +!!p.bad << 1 | +!!p.good << 2 | +!!p.i << 3; if (M[0] !== v) { M[0] = v; R.mi.style.transform = `scaleY(${v / 128})`; } if (M[1] !== l) { M[1] = l; R.mb.style.transform = `translateY(${-l}px)`; } if (M[2] !== f || this.meterIcon !== p.i) { this.meterIcon = p.i; M[2] = f; const e = this.e.meter; R.ms.innerHTML = IC[p.i ?? (p.dry ? 'hammer' : 'drop')]; e.classList.toggle('dry', !!p.dry); e.classList.toggle('bad', !!p.bad); e.classList.toggle('good', !!p.good); } } }
  private lr = -1; lmi(r: number | null) { this.vis('lmi', r !== null); if (r !== null) { const a = Math.round(Math.min(1.25, r) / 1.25 * 360); if (a === this.lr) return; this.lr = a; this.r.needle.setAttribute('transform', `rotate(${a / 2 - 90} 52 52)`); this.e.lmi.classList.toggle('bad', r > .92); } }
  /** 從畫面某一點往上飄的小字 */
  pop(x: number, y: number, t: string) { this.root.querySelector('.pop')?.remove(); const d = $(`<div class="pop" style="left:${x}px;top:${y}px">${t}</div>`); this.root.appendChild(d); this.after(1100, () => d.remove()); }
  /** 點到哪裡都有一圈回應 */
  ripple(x: number, y: number, no = false) { const d = $(`<div class="rip${no ? ' no' : ''}" style="left:${x}px;top:${y}px">${no ? IC.cross : ''}</div>`); this.root.appendChild(d); this.after(no ? 700 : 480, () => d.remove()); }
  private flags: Record<string, boolean> = {};
  flag(name: string, on: boolean) {
    if (this.flags[name] === on) return;
    this.flags[name] = on; this.root.classList.toggle(name, on);
    if (name === 'sea' || name === 'dual') { this.wh.clear(); this.machineBox = this.actionBox = undefined; }
    if (name === 'big') this.hp[0] = -1;
  }
  /** 語音字幕 */
  private clocks = new Set<{ pause(): void; resume(): void }>();
  private after(ms: number, run: () => void) {
    let at = 0, timer = 0;
    const clock = {
      pause: () => { clearTimeout(timer); ms -= performance.now() - at; },
      resume: () => {
        at = performance.now();
        timer = window.setTimeout(() => { this.clocks.delete(clock); run(); }, ms);
      },
    };
    this.clocks.add(clock);
    if (!this.root.inert) clock.resume();
    return () => { clearTimeout(timer); this.clocks.delete(clock); };
  }
  private frozenAt?: number;
  private skipped = 0;
  private demoTime() { return (this.frozenAt ?? performance.now()) - this.skipped; }
  freeze(on: boolean) {
    if (on) this.frozenAt = performance.now();
    else if (this.frozenAt !== undefined) { this.skipped += performance.now()-this.frozenAt; this.frozenAt = undefined; }
    this.clocks?.forEach(c => on ? c.pause() : c.resume());
    this.root.getAnimations?.({subtree:true}).forEach(a => on ? a.pause() : a.play());
  }
  sub(who: string, t: string) { document.querySelector('.subt')?.remove(); const d = $(`<div class="subt"><b>${who}</b>${t}</div>`); this.root.appendChild(d); this.after(1400 + t.length * 190, () => d.remove()); }
  get unsaved() { return !!this.e.save?.firstChild; }
  private warning = '';
  saveWarning(html: string) {
    if (this.warning === html) return;
    this.warning = html;
    this.root.classList.toggle('unsaved', !!html);
    if (this.e.save && (html || this.e.save.firstChild)) this.e.save.innerHTML = html;
  }
  get toasting() { return !!this.sh.toast; }
  /** 事件：大圖示，最多再加一個名字或數字 */
  toast(i: Ic | '', t = '', bad = false, ms = 1500) { this.e.toast.innerHTML = ic(i) + (t ? `<b>${t}</b>` : ''); this.e.toast.classList.toggle('bad', bad); this.vis('toast', true); this.tT?.(); this.tT = this.after(ms, () => this.vis('toast', false)); }
  cine(t: string | null) { this.vis('cine', t !== null); if (t !== null) this.e.cine.querySelector('b')!.textContent = t; }
  private fT?: () => void;
  /** 黑幕；慢手機要等久一點時才轉圈 */
  fade(v: boolean) { const f = this.e.fade; f.classList.toggle('cover', v); this.fT?.(); f.classList.remove('wait');
    if (v) this.fT = this.after(900, () => f.classList.add('wait'));
    f.style.opacity = v ? '1' : '0';
    return new Promise<void>(r => this.after(380, r)); }
  planTick?: (dt: number) => void;
  finishStroke?: () => void;
  screen(h: string | null) {
    if (this.planTick) { this.finishStroke?.(); this.planTick = this.finishStroke = undefined; this.hand(null); }
    for (const [id, f] of this.fingers) if (f.wait) this.up(id, true);
    this.scr?.remove(); this.scr = null; if (h) { this.vis('toast', false); this.scr = $(h); this.e.scr.appendChild(this.scr); } }
}
export { IC };
