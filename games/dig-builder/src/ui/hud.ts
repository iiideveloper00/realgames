import './style.css';
import { IC } from './icons';
import { measure, view } from '../core/util';
import type { Marker, Point } from './waypoint';
export type Act = { id: string; icon: keyof typeof IC; label: string; disabled?: boolean; hold?: boolean; hot?: boolean };
export type Ic = keyof typeof IC;
const ic = (k: string) => (k in IC ? IC[k as Ic] : '');
const $ = (h: string) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild as HTMLElement; };
/** 只有畫面需要的東西才出現 */
export class Hud {
  root = document.getElementById('ui')!; private e: Record<string, HTMLElement> = {}; on: (id: string, down: boolean, cancel?: boolean) => void = () => { }; private tT?: () => void; scr: HTMLElement | null = null; held = new Set<string>();
  constructor() {
    const add = (k: string, h: string) => (this.root.appendChild(this.e[k] = $(h)), this.e[k]);
    add('hands', `<div class="hands">${'<s class="pt"></s>'.repeat(8)}<svg class="tip" viewBox="0 0 24 24"><path d="M4 3 21 12 4 21 8.500 12z"/></svg><div class="ring hid"><i></i></div><div class="hand hid">${IC.hand}</div></div>`); add('aid', `<div class="aid hid" role="img" aria-label="協助中">${IC.man}${IC.hand}</div>`); add('gauge', '<svg class="gauge hid" viewBox="0 0 52 52"><circle cx="26" cy="26" r="20" fill="#0008" stroke="#fff3" stroke-width="6"/><circle class="g" cx="26" cy="26" r="20" fill="none" stroke="#ffb71b" stroke-width="6" stroke-dasharray="0 126" transform="rotate(-90 26 26)"/></svg>'); add('tag', `<div class="tag hid"><span></span>${IC.arrow}</div>`);
    add('trail', '<div class="trail hid">'+'<i></i>'.repeat(96)+'<b></b></div>');
    add('spark', '<div class="spark hid">'+IC.star+IC.check+IC.star+'</div>');
    add('top', `<div class="top hid"><button class="ib" data-a="pause" aria-label="暫停">${IC.pause}</button><div class="obj"><div><span></span><div class="bar"><i></i></div><em></em></div></div></div>`);
    add('sl', '<div class="stick hid"><i></i></div>'); add('acts', '<div class="acts hid"></div>'); add('meter', '<div class="meter hid"><div class="v"><i></i><b></b></div><span></span></div>');
    add('lmi', '<div class="lmi hid"><svg viewBox="0 0 104 58"><path d="M10 52a42 42 0 0 1 84 0" fill="none" stroke="#0009" stroke-width="12"/><path d="M10 52a42 42 0 0 1 58.100-38.800" fill="none" stroke="#5fd37a" stroke-width="7"/><path d="M68.100 13.200A42 42 0 0 1 85 26" fill="none" stroke="#ffb71b" stroke-width="7"/><path d="M85 26a42 42 0 0 1 9 26" fill="none" stroke="#ff6a3d" stroke-width="7"/><path class="n" d="M52 52 52 18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="52" cy="52" r="5" fill="#fff"/></svg></div>');
    add('save', '<div class="saveNotice" role="alert"></div>');
    add('toast', '<div class="toast hid"></div>'); add('cine', `<div class="cine hid"><b></b><button class="ib" data-a="skip" aria-label="略過">${IC.skip}</button></div>`); add('fade', '<div class="fade"></div>'); add('scr', '<div></div>'); add('port', '<div class="port"><svg viewBox="0 0 64 64" width="64" fill="none" stroke="#ffb71b" stroke-width="4"><rect x="8" y="20" width="48" height="26" rx="4"/><path d="M20 12a22 22 0 0 1 24 0l-1-7m1 7-7 1"/></svg></div>');
    this.root.addEventListener('pointerdown', e => this.down(e)); this.root.addEventListener('lostpointercapture',e=>this.up(e.pointerId,true)); for (const k of ['pointerup', 'pointercancel'] as const) window.addEventListener(k, e => this.up(e.pointerId, k === 'pointercancel', e)); this.root.addEventListener('contextmenu', e => e.preventDefault()); this.refs(); measure();
  }
  /** 顯示狀態記起來，沒變就不碰畫面 */
  private sh: Record<string, boolean> = {}; private vis(k: string, v: boolean) { if (this.sh[k] === v) return; this.sh[k] = v; this.e[k].classList.toggle('hid', !v); }
  /** 常改的節點先找好 */
  private r!: { obj: HTMLElement; step: HTMLElement; num: HTMLElement; bar: HTMLElement; mi: HTMLElement; mb: HTMLElement; ms: HTMLElement; needle: HTMLElement; arc: HTMLElement; tagI: HTMLElement; ring: HTMLElement; fill: HTMLElement; dots: HTMLElement[]; tip: HTMLElement; hand: HTMLElement; sl: HTMLElement };
  private refs() { const q = (k: string, s: string) => this.e[k].querySelector(s) as HTMLElement; this.r = { obj: q('top', '.obj'), step: q('top', '.obj span'), num: q('top', '.obj em'), bar: q('top', '.obj .bar i'), mi: q('meter', '.v i'), mb: q('meter', '.v b'), ms: q('meter', 'span'), needle: q('lmi', '.n'), arc: q('gauge', '.g'), tagI: q('tag', 'span'), ring: q('hands', '.ring'), fill: q('hands', '.ring i'), dots: [...this.e.hands.querySelectorAll<HTMLElement>('.pt')], tip: q('hands', '.tip'), hand: q('hands', '.hand'), sl: q('sl','i') }; }
  /** 系統正在幫玩家做一步：亮牌子、手勢換顏色，看得出來不是自己做的 */
  aid(v: boolean) { if (this.sh.aid === v) return; this.vis('aid', v); this.root.classList.toggle('aiding', v); }
  play(v: boolean) { this.flag('playing',v); for (const k of ['top', 'acts']) this.vis(k, v); if (!v) { this.vis('trail',false); this.flag('lead',false); this.vis('spark',false); this.aid(false); for (const k of ['sl', 'meter', 'lmi', 'gauge', 'tag']) this.vis(k, false); this.hand(null); } }
  private lw = -1; private ok: Ic[] = []; private oc = -1; private od = false; private ov = true; private on_ = '';
  /** 目標：做到哪一步（圖示）＋進度條＋數字，不寫句子 */
  /** 挖的時候先不動，收斗那一下整格跳上去 */
  hold = false; private bt?: () => void;
  bump() { const o = this.e.top.querySelector('.obj')!; o.classList.add('up'); this.bt?.(); this.bt = this.after(420, () => o.classList.remove('up')); }
  /** 進度條分幾格：大工程分細一點，讓一斗差不多推進一格 */
  notch(n: number) { (this.e.top.querySelector('.bar') as HTMLElement).style.setProperty('--n', 100 / n + '%'); }
  objective(ics: Ic[] | null, p: number, right = '', cur = 0) {
    if (ics && ics.length>3) { ics=ics.slice(0,3); cur=Math.min(2,cur); }
    const R = this.r; if (this.ov !== !!ics) { this.ov = !!ics; R.obj.style.visibility = ics ? '' : 'hidden'; } if (!ics) return; const K = this.ok; let same = K.length === ics.length && this.oc === cur; if (same) for (let i = 0; i < K.length; i++) if (K[i] !== ics[i]) { same = false; break; }
    if (!same) { this.ok = [...ics]; this.oc = cur; R.step.innerHTML = ics.map((q, i) => `<b class="${i === cur ? 'on' : i < cur ? 'ok' : ''}">${IC[q]}${i<cur?IC.check:''}</b>`).join(''); } if (this.on_ !== right) { this.on_ = right; R.num.textContent = right; }
    const w = Math.round(Math.min(1, Math.max(0, p)) * 1000), d = p >= 1; if (this.lw !== w && (!this.hold || d || ics[cur] !== 'excavator')) { this.lw = w; R.bar.style.transform = `scaleX(${w / 1000})`; } if (d !== this.od) { this.od = d; R.obj.classList.toggle('done', d); }
  }
  real(_on:boolean) { this.wh.clear(); }
  private railTray?:HTMLElement;
  private railKey='';
  rails(options:Ic[],best:number,score:number,goal:number) {
    if(!options.length){
      this.railTray?.remove(); this.railTray=undefined; this.railKey=''; return;
    }
    const key=options.join()+':'+best+':'+score+':'+goal;
    if(key===this.railKey) return;
    this.railKey=key;
    const tray=this.railTray??=this.root.appendChild($('<div class="rails"></div>'));
    tray.innerHTML=options.map((k,i)=>`<button class="${i===best?'pick':''}" data-a="rail:${i}" aria-label="${({flat:'直線',bend:'彎道',rise:'上坡',dive:'俯衝'} as Record<string,string>)[k]}">${IC[k]}<small>${'◆'.repeat(k==='dive'?3:k==='flat'?0:1)}</small></button>`).join('')+
      `<b>${IC.star} ${score} / ${goal}</b>`;
  }
  private trailCount = 0;
  private covered = false;
  private flash?: () => void;
  celebrate() {
    if (!this.e.spark) return;
    this.bump(); this.vis('spark',true); this.flash?.();
    this.flash=this.after(480,()=>this.vis('spark',false));
  }
  guide(mark:Marker, path:Point[], pulse=false) {
    if(this.covered) return;
    this.tag(mark);
    if (!this.e.trail) return;
    this.vis('trail',true);
    this.flag('prompt',pulse);
    const dots=this.e.trail.children, end=path[path.length-1];
    // 沿折線等距排固定大小的光點，重用節點，不改 SVG 幾何或讀取版面。
    let length=0, count=0;
    for(let i=1;i<path.length;i++) length+=Math.hypot(path[i].x-path[i-1].x,path[i].y-path[i-1].y);
    const spacing=Math.max(17,length/(dots.length-1));
    let next=this.demoTime()%620/620*spacing;
    for(let i=1;i<path.length;i++) {
      const a=path[i-1], dx=path[i].x-a.x, dy=path[i].y-a.y, len=Math.hypot(dx,dy);
      while(next<len && count<dots.length-1) {
        const dot=dots[count++] as HTMLElement;
        if(count>this.trailCount) dot.style.opacity='.85';
        dot.style.transform=`translate(${Math.round(a.x+dx*next/len)}px,${Math.round(a.y+dy*next/len)}px)`;
        next+=spacing;
      }
      next-=len;
    }
    for(let i=count;i<this.trailCount;i++) (dots[i] as HTMLElement).style.opacity='0';
    this.trailCount=count;
    (dots[dots.length-1] as HTMLElement).style.transform=`translate(${Math.round(end.x)}px,${Math.round(end.y)}px)`;
    const tag=this.e.tag, b=mark.badge;
    const distance=mark.meters+'m';
    tag.classList.toggle('inward',mark.small && b.x>view.w/2);
    if (tag.dataset.m!==distance) tag.dataset.m=distance;
    tag.classList.toggle('small',mark.small);
    const arrow=tag.lastElementChild as HTMLElement;
    arrow.style.transform=mark.rot
      ? `translate(${mark.x-b.x}px,${mark.y-b.y}px) rotate(${mark.rot}deg) scale(1.5)`
      : mark.small?'none':'translateY(44px)';
  }
  /** 哪根手指按著哪個鈕。放開時看手指，不看手指底下現在是什麼鈕：按住的時候按鈕可能已經換掉了 */
  get touching() { return !!this.fingers?.size; }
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
  where(s: string) { const k = view.revision; if (k !== this.wk) { this.wk = k; this.wh.clear(); } let q = this.wh.get(s); if (q === undefined) { const r = (this.e.acts.querySelector(s) ?? this.e.top.querySelector(s))?.getBoundingClientRect(); this.wh.set(s, q = r?.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null); } return q; }
  private sp=[0,0,9,9];
  stick(k: 'sl', o: { x: number; y: number; dx: number; dy: number; } | null) { this.vis(k, !!o); if (!o) return; const e = this.r[k], P = this.sp; if (P[0] !== o.x || P[1] !== o.y) { P[0] = o.x; P[1] = o.y; this.e[k].style.transform = `translate(${o.x}px,${o.y}px)`; } if (P[2] !== o.dx || P[3] !== o.dy) { P[2] = o.dx; P[3] = o.dy; e.style.transform = `translate(${o.dx * 44}px,${o.dy * 44}px)`; } }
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
  hand(x: number | null, y = 0, down = false, a = 1, fill = -1, path?: number[], above: boolean|'edge' = false) {
    const R = this.r, on = x !== null, n = on && path ? path.length >> 1 : 0; if (this.sh.hh !== on) { this.sh.hh = on; R.ring.classList.toggle('hid', !on); R.hand.classList.toggle('hid', !on); }
    if (this.dn !== n) { this.dn = n; R.dots.forEach((d, i) => { d.style.opacity = i < n - 1 ? '1' : '0'; }); R.tip.style.opacity = n > 1 ? '1' : '0'; }
    if (n > 1 && this.changedPath(path!)) { const P = this.points; for (let i = 0; i < n - 1 && i < 8; i++) R.dots[i].style.transform = `translate(${P[i * 2]}px,${P[i * 2 + 1]}px)`; const X = P[n * 2 - 2], Y = P[n * 2 - 1]; R.tip.style.transform = `translate(${X}px,${Y}px) rotate(${Math.atan2(Y - P[n * 2 - 3], X - P[n * 2 - 4])}rad)`; }
    if (x === null) return; x = Math.round(x); y = Math.round(y); const H = this.hp, d = +down; if (H[0] !== x || H[1] !== y || H[2] !== d || H[3] !== a || H[5] !== view.revision || H[6] !== +!!this.flags?.big || H[7] !== (above==='edge'?2:+above)) { H[7] = above==='edge'?2:+above; H[5] = view.revision; H[6] = +!!this.flags?.big; H[0] = x!; H[1] = y; H[2] = d; H[3] = a; const right = view.w - x - view.sr, bottom = view.h - y - view.sb;
      const left = x - view.sl, edge = Math.min(left, right, bottom, y), big = this.flags?.big;
      const flipX = right < 58, atEdge = above==='edge', flipY = !atEdge && (above || bottom < 80);
      const scale = Math.min(atEdge ? (down ? .37 : .44) : down ? .92 : 1.08, Math.max(0, Math.min(left, right)) / (big ? 28 : 20));
      // SVG 指尖在 (26.5,3)，以此為縮放及翻轉中心。
      R.hand.style.transform = `translate(${x}px,${y}px) scale(${flipX ? -scale : scale},${flipY ? -scale : scale})`; R.hand.style.opacity = a + ''; R.ring.style.transform = `translate(${x}px,${y}px) scale(${Math.min(down ? 1 : 1.22, Math.max(0, edge - 1) / (big ? 46 : 28))})`; R.ring.style.opacity = a * (down ? 1 : .55) + ''; }
    if (H[4] !== fill) { H[4] = fill; R.fill.style.transform = `scale(${Math.max(0, fill)})`; }
  }
  private gp = [0, 0, -1];
  gauge(p: { x: number; y: number; v: number } | null) { this.vis('gauge', !!p); if (p) { const G = this.gp, v = Math.round(p.v * 126); if (G[0] !== p.x || G[1] !== p.y) { G[0] = p.x; G[1] = p.y; this.e.gauge.style.transform = `translate(${p.x}px,${p.y}px)`; } if (G[2] !== v) { G[2] = v; this.r.arc.setAttribute('stroke-dasharray', v + ' 126'); this.r.arc.setAttribute('stroke', p.v > .95 ? '#5fd37a' : '#ffb71b'); } } }
  private tr = 0; private tx = NaN; private ty = NaN; private ti = '';
  /** 世界裡的標記：一個圖示加箭頭；目標在畫面外時停在邊緣、箭頭轉過去指 */
  private actionBox?: DOMRect;
  private boxSize = 0;
  overActions(x: number, y: number) {
    if (this.boxSize !== view.revision) { this.boxSize = view.revision; this.actionBox = undefined; }
    const b = this.actionBox ??= this.e.acts.getBoundingClientRect();
    return b.width > 0 && x + 24 > b.left && x - 24 < b.right && y + 12 > b.top && y - 12 < b.bottom;
  }
  tag(p: { x: number; y: number; t: string; rot?: number; badge?:Point } | null) { this.vis('tag', !!p); if (!p) this.vis('trail',false); if (p) { const at=p.badge??p; let x = Math.round(at.x), y = Math.round(at.y);
      if (x !== this.tx || y !== this.ty) { this.tx = x; this.ty = y; this.e.tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; }
      const s = this.r.tagI; if (this.ti !== p.t) { this.ti = p.t; s.innerHTML = ic(p.t); this.e.tag.classList.toggle('bad', p.t === 'warn'); } const r = p.rot ?? 0; if (r !== this.tr) { this.tr = r; this.e.tag.classList.toggle('edge', !!r); } } }
  private mp = [-1, -1, -1]; private meterIcon?: Ic;
  meter(p: { v: number; line: number; bad?: boolean; good?: boolean; dry?: boolean; i?: Ic } | null) { this.vis('meter', !!p); if (p) { const M = this.mp, R = this.r, v = Math.round(p.v * 128), l = Math.round(p.line * 128), f = +!!p.dry | +!!p.bad << 1 | +!!p.good << 2 | +!!p.i << 3; if (M[0] !== v) { M[0] = v; R.mi.style.transform = `scaleY(${v / 128})`; } if (M[1] !== l) { M[1] = l; R.mb.style.transform = `translateY(${-l}px)`; } if (M[2] !== f || this.meterIcon !== p.i) { this.meterIcon = p.i; M[2] = f; const e = this.e.meter; R.ms.innerHTML = IC[p.i ?? (p.dry ? 'hammer' : 'drop')]; e.classList.toggle('dry', !!p.dry); e.classList.toggle('bad', !!p.bad); e.classList.toggle('good', !!p.good); } } }
  private lr = -1; lmi(r: number | null) { this.vis('lmi', r !== null); if (r !== null) { const a = Math.round(Math.min(1.25, r) / 1.25 * 360); if (a === this.lr) return; this.lr = a; this.r.needle.setAttribute('transform', `rotate(${a / 2 - 90} 52 52)`); this.e.lmi.classList.toggle('bad', r > .92); } }
  /** 從畫面某一點往上飄的小字 */
  pop(x: number, y: number, t: string) { this.root.querySelector('.pop')?.remove(); const d = $(`<div class="pop" style="left:${x}px;top:${y}px">${t}</div>`); this.root.appendChild(d); this.after(1100, () => d.remove()); }
  /** 點到哪裡都有一圈回應 */
  ripple(x: number, y: number, no = false) { const d = $(`<div class="rip${no ? ' no' : ''}" style="left:${x}px;top:${y}px">${no ? IC.cross : ''}</div>`); this.root.appendChild(d); this.after(no ? 700 : 480, () => d.remove()); }
  private flags: Record<string, boolean> = {};
  private rig?: HTMLElement;
  private rigKey = '';
  private rigPos: number[] = [];
  bore(k='',sea=false,p=0,lever=0,pressure=0,alarm=false,x=0,y=0,tx=0,ty=0,socket?:number,fit=false) {
    if (!k) {
      this.rig?.remove(); this.rig=undefined; this.rigKey=''; this.rigPos.length=0; this.flag('steering',false);
      return;
    }
    if (!this.rig) {
      this.rig=$(`<div class="bore">
        <svg class="profile" viewBox="0 0 132 50">
          <path fill="${sea?'#367594':'#5c7966'}" d="${sea?'M3 14h126v13H3Z':'M3 36L38 10 51 18 75 5 106 27 129 32V38H3Z'}"/>
          <path d="M4 20Q66 57 128 20" fill="none" stroke="white" stroke-width="3" stroke-dasharray="4 3"/>
          <circle r="5.5" fill="#ffb71b" stroke="#161d21" stroke-width="2"/>
        </svg>
        <div class="throttle"><i></i><b></b><strong></strong></div>
        <div class="crosshair"><i></i><b></b></div>
        <svg class="socket" viewBox="-100 -100 200 200"><path d="M66 -61A90 90 0 0 1 66 61" fill="none" stroke="currentColor" stroke-dasharray="6 3" stroke-width="6"/></svg>
      </div>`);
      this.root.prepend(this.rig);
    }
    const e=this.rig, a=e.children, throttle=a[1] as HTMLElement, key=k+Number(alarm)+Number(fit);
    if (key!==this.rigKey) {
      e.className='bore '+k+(alarm?' danger':'')+(fit?' fit':'');
      throttle.lastElementChild!.innerHTML=k==='grout'?IC.pump:k==='rock'?IC.hammer:IC.go;
      this.flag('steering',k==='trim'); this.rigKey=key;
    }
    const last=this.rigPos, pos=Math.round(p*124), q=pos/124, lift=Math.round(-lever*90), bar=Math.round(pressure*100);
    if(last[0]!==pos) a[0].lastElementChild!.setAttribute('transform',`translate(${4+pos} ${20+74*q*(1-q)})`);
    if(last[1]!==lift) throttle.style.setProperty('--lift',lift+'px');
    if(last[2]!==bar) throttle.style.setProperty('--pressure',bar+'%');
    const aim=a[2].children;
    if(last[3]!==tx || last[4]!==ty) (aim[0] as HTMLElement).style.transform=`translate(${tx*60}px,${ty*60}px)`;
    if(last[5]!==x || last[6]!==y) (aim[1] as HTMLElement).style.transform=`translate(${x*60}px,${y*60}px)`;
    if (socket!==undefined && socket!==last[7]) {
      (a[3] as SVGElement).style.transform='rotate('+socket+'rad)';
      last[7]=socket;
    }
    last[0]=pos; last[1]=lift; last[2]=bar; last[3]=tx; last[4]=ty; last[5]=x; last[6]=y;
  }
  flag(name: string, on: boolean) {
    if (this.flags[name] === on) return;
    this.flags[name] = on; this.root.classList.toggle(name, on);
    if (name === 'sea' || name === 'mirror') { this.wh.clear(); this.actionBox = undefined; }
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
  cine(t: string | null) { this.flag('filming',t!==null); this.vis('cine', t !== null); if (t !== null) this.e.cine.querySelector('b')!.textContent = t; }
  private fT?: () => void;
  /** 黑幕；慢手機要等久一點時才轉圈 */
  fade(v: boolean, direct=false) {
    if (v && direct) return Promise.resolve();
    const f = this.e.fade; f.classList.toggle('cover', v); this.fT?.(); f.classList.remove('wait');
    this.covered=v;
    if(v && this.e.tag) this.tag(null);
    if (v) this.fT = this.after(900, () => f.classList.add('wait'));
    f.style.opacity = v ? '1' : '0';
    return new Promise<void>(r => this.after(380, r)); }
  closePlan?:()=>void;
  planTick?: (dt: number) => void;
  finishStroke?: () => void;
  screen(h: string | null) {
    this.closePlan?.(); this.closePlan=undefined;
    if (this.planTick) { this.finishStroke?.(); this.planTick = this.finishStroke = undefined; this.hand(null); }
    for (const [id, f] of this.fingers) if (f.wait) this.up(id, true);
    this.scr?.remove(); this.scr = null; if (h) { this.vis('toast', false); this.scr = $(h); this.e.scr.appendChild(this.scr); } }
}
export { IC };
