import './style.css';
import { IC } from './icons';
export type Act = { id: string; icon: keyof typeof IC; label: string; hold?: boolean; hot?: boolean };
export type Ic = keyof typeof IC;
const ic = (k: string) => (k in IC ? IC[k as Ic] : '');
const $ = (h: string) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild as HTMLElement; };
/** 只有畫面需要的東西才出現 */
export class Hud {
  root = document.getElementById('ui')!; private e: Record<string, HTMLElement> = {}; on: (id: string, down: boolean) => void = () => { }; private actKey = ''; private machKey = ''; private tT = 0; scr: HTMLElement | null = null; held = new Set<string>(); /** 要按住一下才算的按鈕 */ private hT = 0;
  constructor() {
    const add = (k: string, h: string) => (this.root.appendChild(this.e[k] = $(h)), this.e[k]);
    add('hands', `<div><div class="ring hid"></div><div class="hand hid">${IC.hand}</div></div>`); add('gauge', '<svg class="gauge hid" viewBox="0 0 52 52"><circle cx="26" cy="26" r="20" fill="#0008" stroke="#fff3" stroke-width="6"/><circle class="g" cx="26" cy="26" r="20" fill="none" stroke="#ffb71b" stroke-width="6" stroke-dasharray="0 126" transform="rotate(-90 26 26)"/></svg>'); add('tag', `<div class="tag hid"><span></span>${IC.arrow}</div>`);
    add('top', `<div class="top hid"><button class="ib" data-a="pause" aria-label="暫停">${IC.pause}</button><div class="obj"><div><span></span><div class="bar"><i></i></div><em></em></div></div><div class="tr"><button class="ib" data-a="real" aria-label="切換操作模式">${IC.sticks}</button><button class="ib" data-a="cam" aria-label="切換鏡頭">${IC.cam}</button></div></div>`);
    add('cash', `<div class="cash hid"><span>${IC.coin}<b></b></span><span class="fuel">${IC.fuel}<i><b></b></i></span></div>`); add('mach', '<div class="mach hid"></div>'); add('sl', '<div class="stick hid"><u></u><u></u><u></u><u></u><i></i></div>'); add('sr', '<div class="stick hid"><u></u><u></u><u></u><u></u><i></i></div>'); add('acts', '<div class="acts hid"></div>'); add('meter', '<div class="meter hid"><div class="v"><i></i><b></b></div><span></span></div>');
    add('lmi', '<div class="lmi hid"><svg viewBox="0 0 104 58"><path d="M10 52a42 42 0 0 1 84 0" fill="none" stroke="#0009" stroke-width="12"/><path d="M10 52a42 42 0 0 1 58.100-38.800" fill="none" stroke="#5fd37a" stroke-width="7"/><path d="M68.100 13.200A42 42 0 0 1 85 26" fill="none" stroke="#ffb71b" stroke-width="7"/><path d="M85 26a42 42 0 0 1 9 26" fill="none" stroke="#ff6a3d" stroke-width="7"/><path class="n" d="M52 52 52 18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="52" cy="52" r="5" fill="#fff"/></svg></div>');
    add('toast', '<div class="toast hid"></div>'); add('cine', `<div class="cine hid"><b></b><button class="ib" data-a="skip" aria-label="略過">${IC.skip}</button></div>`); add('fade', '<div class="fade"></div>'); add('scr', '<div></div>'); add('port', '<div class="port"><svg viewBox="0 0 64 64" width="64" fill="none" stroke="#ffb71b" stroke-width="4"><rect x="8" y="20" width="48" height="26" rx="4"/><path d="M20 12a22 22 0 0 1 24 0l-1-7m1 7-7 1"/></svg></div>');
    const h = (ev: PointerEvent, d: boolean) => { const b = (ev.target as HTMLElement).closest?.('[data-a]') as HTMLButtonElement | null; if (!b || b.disabled) return; ev.preventDefault(); const id = b.dataset.a!, wait = +(b.dataset.h ?? 0); if (wait) { clearTimeout(this.hT); b.classList.toggle('down', d); if (d) { b.setPointerCapture(ev.pointerId); this.hT = window.setTimeout(() => { if (b.isConnected) this.on(id, true); }, wait); } return; } if (d) { b.classList.add('down'); b.setPointerCapture(ev.pointerId); this.held.add(id); } else { b.classList.remove('down'); this.held.delete(id); } this.on(id, d); }; this.root.addEventListener('pointerdown', e => h(e, true)); this.root.addEventListener('pointerup', e => h(e, false)); this.root.addEventListener('pointercancel', e => h(e, false)); this.root.addEventListener('contextmenu', e => e.preventDefault());
  }
  private vis(k: string, v: boolean) { this.e[k].classList.toggle('hid', !v); }
  play(v: boolean) { for (const k of ['top', 'cash', 'mach', 'acts']) this.vis(k, v); if (!v) { for (const k of ['sl', 'sr', 'meter', 'lmi', 'gauge', 'tag']) this.vis(k, false); this.hand(null); } }
  private lw = '';
  private ok = '';
  /** 目標：做到哪一步（圖示）＋進度條＋數字，不寫句子 */
  /** 挖的時候先不動，收斗那一下整格跳上去 */
  hold = false; private bt = 0;
  bump() { const o = this.e.top.querySelector('.obj')!; o.classList.add('up'); clearTimeout(this.bt); this.bt = window.setTimeout(() => o.classList.remove('up'), 420); }
  /** 進度條分幾格：大工程分細一點，讓一斗差不多推進一格 */
  notch(n: number) { (this.e.top.querySelector('.bar') as HTMLElement).style.setProperty('--n', 160 / n + 'px'); }
  objective(ics: Ic[] | null, p: number, right = '', cur = 0) { const o = this.e.top.querySelector('.obj')! as HTMLElement; o.style.visibility = ics ? '' : 'hidden'; if (!ics) return; const b = o.querySelector('em')!, k = ics.join() + cur; if (this.ok !== k) { this.ok = k; o.querySelector('span')!.innerHTML = ics.map((q, i) => `<b class="${i === cur ? 'on' : i < cur ? 'ok' : ''}">${IC[q]}</b>`).join(''); } if (b.textContent !== right) b.textContent = right; const w = Math.min(100, p * 100).toFixed(1) + '%', e = o.querySelector('.bar i') as HTMLElement; if (this.lw !== w && (!this.hold || p >= 1 || ics[cur] !== 'excavator')) { this.lw = w; e.style.width = w; } o.classList.toggle('done', p >= 1); }
  private lm = NaN; private lf = -1;
  money(m: number, fuel: number) { m = Math.round(m); const f = Math.round(fuel * 200) / 2; if (f !== this.lf) { this.lf = f; (this.e.cash.querySelector('.fuel b') as HTMLElement).style.width = f + '%'; } if (m === this.lm) return; this.lm = m; const s = (m < 0 ? '−$' : '$') + Math.abs(Math.round(m)).toLocaleString('en-US'); const b = this.e.cash.querySelector('b')!; b.textContent = s; }
  real(on: boolean) { this.e.top.querySelector('[data-a=real]')!.classList.toggle('on', on); }
  actions(a: Act[], lift = false) { const k = JSON.stringify(a) + lift; if (k === this.actKey) return; this.actKey = k; this.e.acts.classList.toggle('lift', lift); this.e.acts.innerHTML = a.map(x => `<button class="bb${x.hot ? ' hot' : ''}${this.held.has(x.id) ? ' down' : ''}" data-a="${x.id}" aria-label="${x.label}">${IC[x.icon]}</button>`).join(''); this.hotP = null; if (a.some(x => x.hot)) { const r = this.e.acts.querySelector('.hot')!.getBoundingClientRect(); this.hotP = { x: r.x + r.width / 2, y: r.y + r.height / 2 }; } }
  /** 正在發亮的按鈕在哪（手勢示範用） */
  hotP: { x: number; y: number } | null = null;
  machines(m: { id: string; icon: keyof typeof IC; on: boolean }[]) { const k = JSON.stringify(m); if (k === this.machKey) return; this.machKey = k; this.e.mach.innerHTML = m.length < 2 ? '' : m.map(x => `<button class="ib${x.on ? ' on' : ''}" data-a="m:${x.id}">${IC[x.icon]}</button>`).join(''); }
  stick(k: 'sl' | 'sr', o: { x: number; y: number; dx: number; dy: number; labels?: string[] } | null) { this.vis(k, !!o); if (!o) return; const e = this.e[k]; const l = o.x + 'px', p = o.y + 'px'; if (e.style.left !== l) e.style.left = l; if (e.style.top !== p) e.style.top = p; (e.querySelector('i') as HTMLElement).style.transform = `translate(${o.dx * 44}px,${o.dy * 44}px)`; const u = e.querySelectorAll('u'); for (let i = 0; i < 4; i++) { const t = o.labels?.[i] ?? ''; if (u[i].dataset.k !== t) { u[i].dataset.k = t; u[i].innerHTML = ic(t); } } }
  hand(p: { x: number; y: number; down: boolean; a: number } | null) { const [r, h] = this.e.hands.children as any as HTMLElement[]; r.classList.toggle('hid', !p); h.classList.toggle('hid', !p); if (p) { h.style.transform = `translate(${p.x}px,${p.y}px) scale(${p.down ? .92 : 1.08})`; h.style.opacity = p.a + ''; r.style.transform = `translate(${p.x}px,${p.y}px) scale(${p.down ? 1 : .4})`; r.style.opacity = (p.down ? p.a : 0) + ''; } }
  gauge(p: { x: number; y: number; v: number } | null) { this.vis('gauge', !!p); if (p) { this.e.gauge.style.transform = `translate(${p.x}px,${p.y}px)`; const g = this.e.gauge.querySelector('.g')!; g.setAttribute('stroke-dasharray', `${p.v * 125.7} 126`); g.setAttribute('stroke', p.v > .95 ? '#5fd37a' : '#ffb71b'); } }
  private tr = 0;
  /** 世界裡的標記：一個圖示加箭頭；目標在畫面外時停在邊緣、箭頭轉過去指 */
  tag(p: { x: number; y: number; t: string; rot?: number } | null) { this.vis('tag', !!p); if (p) { this.e.tag.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-100%)`; const s = this.e.tag.querySelector('span') as HTMLElement; if (s.dataset.k !== p.t) { s.dataset.k = p.t; s.innerHTML = ic(p.t); this.e.tag.classList.toggle('bad', p.t === 'warn'); } const r = p.rot ?? 0; if (r !== this.tr) { this.tr = r; this.e.tag.classList.toggle('edge', !!r); (this.e.tag.lastElementChild as HTMLElement).style.rotate = r + 'deg'; } } }
  meter(p: { v: number; line: number; bad?: boolean; good?: boolean; dry?: boolean } | null) { this.vis('meter', !!p); if (p) { const e = this.e.meter, k = p.dry ? 'hammer' : 'drop', c = e.querySelector('span')! as HTMLElement; if (c.dataset.k !== k) { c.dataset.k = k; c.innerHTML = IC[k]; } e.classList.toggle('dry', !!p.dry); e.classList.toggle('bad', !!p.bad); e.classList.toggle('good', !!p.good); (e.querySelector('i') as HTMLElement).style.height = p.v * 100 + '%'; (e.querySelector('.v b') as HTMLElement).style.bottom = p.line * 100 + '%'; } }
  lmi(r: number | null) { this.vis('lmi', r !== null); if (r !== null) { this.e.lmi.querySelector('.n')!.setAttribute('transform', `rotate(${-90 + Math.min(1.25, r) / 1.25 * 180} 52 52)`); this.e.lmi.classList.toggle('bad', r > .92); } }
  /** 從畫面某一點往上飄的小字 */
  pop(x: number, y: number, t: string) { this.root.querySelector('.pop')?.remove(); const d = $(`<div class="pop" style="left:${x}px;top:${y}px">${t}</div>`); this.root.appendChild(d); setTimeout(() => d.remove(), 1100); }
  /** 點到哪裡都有一圈回應 */
  ripple(x: number, y: number) { const d = $(`<div class="rip" style="left:${x}px;top:${y}px"></div>`); this.root.appendChild(d); setTimeout(() => d.remove(), 480); }
  /** 提示圈落在哪顆按鈕上，那顆就先收起來 */
  private dk = 0; duck(p: { x: number; y: number } | null, dt: number) { this.dk -= dt; if (this.dk > 0) return; this.dk = p ? .12 : .4; for (const b of this.root.querySelectorAll<HTMLElement>('.top .ib,.acts button,.mach button')) { let v = false; if (p) { const r = b.getBoundingClientRect(); v = r.width > 0 && p.x > r.left - 30 && p.x < r.right + 30 && p.y > r.top - 30 && p.y < r.bottom + 30 && !b.classList.contains('hot'); } b.classList.toggle('duck', v); } }
  /** 語音字幕 */
  sub(who: string, t: string) { document.querySelector('.subt')?.remove(); const d = $(`<div class="subt"><b>${who}</b>${t}</div>`); this.root.appendChild(d); setTimeout(() => d.remove(), 1400 + t.length * 190); }
  get toasting() { return !this.e.toast.classList.contains('hid'); }
  /** 事件：大圖示，最多再加一個名字或數字 */
  toast(i: Ic | '', t = '', bad = false, ms = 1500) { this.e.toast.innerHTML = ic(i) + (t ? `<b>${t}</b>` : ''); this.e.toast.classList.toggle('bad', bad); this.vis('toast', true); clearTimeout(this.tT); this.tT = window.setTimeout(() => this.vis('toast', false), ms); }
  cine(t: string | null) { this.vis('cine', t !== null); if (t !== null) this.e.cine.querySelector('b')!.textContent = t; }
  private fT = 0;
  /** 黑幕；慢手機要等久一點時才轉圈 */
  fade(v: boolean) { const f = this.e.fade; clearTimeout(this.fT); f.classList.remove('wait'); if (v) this.fT = window.setTimeout(() => f.classList.add('wait'), 900); f.style.opacity = v ? '1' : '0'; return new Promise(r => setTimeout(r, 380)); }
  screen(h: string | null) { clearTimeout(this.hT); this.scr?.remove(); this.scr = null; if (h) { this.vis('toast', false); this.scr = $(h); this.e.scr.appendChild(this.scr); } }
}
export { IC };
