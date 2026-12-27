/** 市集列車：靠站後客人在櫃台前排開，頭上冒出想買的東西，點對圖示就遞出去 */
import * as THREE from 'three'
import { Kit } from './kit.ts'
import { clamp, VH, VW } from './util.ts'
import { TAP } from './ui.ts'
import type { Person } from './creatures.ts'
export type Good = 'veg' | 'bento' | 'tea' | 'wheel' | 'peach'
export const GOODS: Good[] = ['veg', 'bento', 'tea', 'wheel', 'peach']
const V = (s: string) => `<svg viewBox="0 0 48 48" fill="none" stroke="#33200f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`
/** 彩色圖示：小朋友遠遠看也分得出來 */
export const GICON: Record<Good, string> = {
  veg: V('<path d="M24 8c9 0 17 7 17 16 0 10-8 17-17 17S7 34 7 24C7 15 15 8 24 8z" fill="#7cc242"/><path d="M24 40V17M24 30l-9-8M24 26l9-8M24 21l-6-6M24 36l-11-5M24 34l12-6" stroke="#eef7cf" stroke-width="2.200"/><path d="M8 20c-3-7 4-13 10-11M40 20c3-7-4-13-10-11" fill="#a9d96b"/>'),
  bento: V('<rect x="6" y="13" width="36" height="25" rx="3.500" fill="#c0392b"/><rect x="9.500" y="16.500" width="29" height="18" rx="1.500" fill="#fffaf0"/><path d="M24 16.500v18" stroke-width="1.800"/><circle cx="16.500" cy="25.500" r="3" fill="#d6283a" stroke="none"/><path d="M28 21h7.500M28 25.500h7.500M28 30h7.500" stroke="#e08a1e" stroke-width="3.200"/>'),
  tea: V('<path d="M9 21h25v9c0 6-5 10-12.500 10S9 36 9 30z" fill="#f2b33d"/><path d="M34 24h3.500a4.500 4.500 0 0 1 0 9H34" /><path d="M15 15c-3-3 3-5 0-9M22 15c-3-3 3-5 0-9M29 15c-3-3 3-5 0-9" stroke="#7a6a58" stroke-width="2.600"/>'),
  wheel: V('<path d="M24 23v21" stroke="#8a5a2c" stroke-width="3.400"/><path d="M24 22C17 22 11 17 12 7c7 0 12 6 12 15z" fill="#e8443a"/><path d="M24 22c0-7 5-13 15-12 0 7-6 12-15 12z" fill="#ffd23f"/><path d="M24 22c7 0 13 5 12 15-7 0-12-6-12-15z" fill="#3f9be0"/><path d="M24 22c0 7-5 13-15 12 0-7 6-12 15-12z" fill="#5cc26a"/><circle cx="24" cy="22" r="2.600" fill="#fff"/>'),
  peach: V('<path d="M24 14c4-6 18-4 18 9 0 10-10 18-18 18S6 33 6 23c0-13 14-15 18-9z" fill="#ff9f7a"/><path d="M24 14c-2.500 8-2.500 17 0 27" stroke="#d9573a"/><path d="M24 13c0-5 4-8 11-8-1 6-5 9-11 8z" fill="#74b84a"/>'),
}
/** 貨品模型：櫃台上擺一排，客人拿在手上也用同一種 */
export function good(k: Kit, id: Good, mat: string) {
  if (id === 'veg') { k.tint(.32, .62, .14); k.sphere(mat, 0, .1, 0, .105, 10, 8); k.tint(.5, .78, .3); for (let i = 0; i < 5; i++) k.at(0, .09, 0, () => k.add(mat, new THREE.SphereGeometry(.1, 8, 6, 0, 1.5, .5, 1.3).scale(1.18, 1.02, 1.18)), i * 1.26) }
  else if (id === 'bento') { k.tint(.62, .1, .06); k.box(mat, 0, .05, 0, .24, .09, .17, .012); k.tint(.95, .93, .86); k.box(mat, 0, .1, 0, .21, .02, .14, .004); k.tint(.75, .12, .06); k.sphere(mat, -.05, .11, 0, .022, 8, 6); k.tint(.85, .46, .1); k.box(mat, .055, .112, 0, .07, .02, .1, .004) }
  else if (id === 'tea') { k.tint(.86, .55, .14); k.cylY(mat, 0, .08, 0, .06, .16, 14, .075); k.tint(.35, .16, .05); k.cylY(mat, 0, .157, 0, .064, .008, 14); k.tint(.86, .55, .14); k.at(.085, .08, 0, () => k.add(mat, new THREE.TorusGeometry(.036, .012, 6, 12))) }
  else if (id === 'wheel') { k.tint(.5, .3, .14); k.cylY(mat, 0, .16, 0, .009, .32, 6); const C: [number, number, number][] = [[.85, .12, .07], [.95, .7, .08], [.1, .4, .8], [.15, .62, .22]]; C.forEach((c, i) => { k.tint(...c); k.at(0, .32, .012, () => k.box(mat, .05, .035, 0, .1, .065, .012, 0), 0, 0, i * Math.PI / 2) }) }
  else { k.tint(1, .42, .24); k.at(0, .085, 0, () => k.add(mat, new THREE.SphereGeometry(.088, 12, 9).scale(1, .95, 1))); k.tint(.25, .5, .12); k.at(.03, .175, 0, () => k.box(mat, 0, 0, 0, .07, .008, .035, 0), .5, 0, .5) }
}
type Guest = { p: Person, want: Good, slot: number, st: 0 | 1 | 2, t: number, max: number, el: HTMLElement, x?: number, y?: number, bar?: number }
export interface StallHost {
  /** 請一位客人從旁邊走到櫃台前第幾個位置 */ guest(slot: number, n: number): Person
  /** 拿著東西離開 */ leave(p: Person, g: Good | null): void
  /** 頭頂在畫面上的位置 */ head(p: Person, out: [number, number]): [number, number] | null
  sold(n: number, x: number, y: number): void; miss(): void; /** 遞對了；crew＝司爐代賣，不算玩家學會 */ hit(crew: boolean): void
}
/** 一站的生意：kinds＝這站賣幾種、total＝幾位客人 */
export class Stall {
  g: Guest[] = []; came = 0; ok = 0; gone = 0; t = 0; run = 0; private el: HTMLElement; private bt: HTMLElement[] = []; private gap = .2; done = false; idle = 0; private lone = 0; private bag: Good[] = []
  constructor(private root: HTMLElement, private h: StallHost, public kinds: Good[], public total: number, private rnd: () => number, private help: boolean) {
    const e = this.el = document.createElement('div'); e.id = 'stall'; e.innerHTML = `<div class="sb">${kinds.map(k => `<button class="hit" data-g="${k}">${GICON[k]}${TAP()}</button>`).join('')}</div>`; root.appendChild(e); this.bt = [...e.querySelectorAll<HTMLElement>('button')]
    for (const b of this.bt) b.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); this.give(b.dataset.g as Good, b) }); requestAnimationFrame(() => e.classList.add('on'))
  }
  private next(): Good { const on = this.g.filter(q => q.st < 2).map(q => q.want); if (!this.bag.length) { this.bag = [...this.kinds, ...this.kinds]; for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]] } } /* 同時在場的客人盡量要不一樣的東西 */ let i = this.bag.length - 1; while (i >= 0 && on.includes(this.bag[i])) i--; return this.bag.splice(i < 0 ? this.bag.length - 1 : i, 1)[0] }
  /** 點了貨品：給等最久、想要這個的客人 */
  give(k: Good, b = this.bt[this.kinds.indexOf(k)], /** 司爐代賣的 */ crew = false) {
    if (this.done) return; const w = this.g.filter(q => q.st === 1 && q.want === k).sort((x, y) => y.t / y.max - x.t / x.max)[0]; this.highlight('')
    if (!w) { this.run = 0; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); this.h.miss(); /* 點錯：馬上把對的那一個亮出來 */ this.idle = Math.max(this.idle, 4.1); return } this.idle = 0
    const r = b.getBoundingClientRect(), to = this.h.head(w.p, [0, 0]) ?? [VW / 2, VH * .3], f = document.createElement('div'); f.className = 'fly'; f.innerHTML = GICON[k]; const x = r.left + r.width / 2, y = r.top + r.height / 2
    const move = (t: number) => {
      const p = 1 - (t / .26) ** 2
      f.style.transform = `translate(${x + (to[0] - x) * p}px,${y + (to[1] + 40 - y) * p}px) scale(${1 - .45 * p})`
    }
    move(.26); this.root.appendChild(f)
    b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); w.st = 2; w.el.classList.add('ok'); this.run++; this.ok++; this.h.hit(crew); const n = Math.round((4 + 6 * clamp(1 - w.t / w.max)) * (1 + Math.min(4, this.run - 1) * .15)); this.fly.push({ t: .26, el: f, move, f: () => { f.remove(); w.el.remove(); this.h.leave(w.p, k); this.h.sold(n, to[0], to[1]) } }); w.slot = -1 - w.slot
  }
  /** 還在路上的貨：到了才收錢、客人才走。跟著遊戲時間，叫停的時候不會自己收 */ private fly: { t: number, el: HTMLElement, move: (t: number) => void, f: () => void }[] = []
  update(dt: number, auto: boolean) {
    let pending = 0
    for (const q of this.fly) if ((q.t -= dt) > 0) { q.move(q.t); this.fly[pending++] = q } else q.f()
    this.fly.length = pending
    if (this.done) return; /* 第一次擺攤：只來一位，也不催；賣出第一件才開始計時 */ const L = this.help && !this.ok && !auto; if (!L) this.t += dt; this.gap -= dt; this.idle += dt; let busy = 0; for (const q of this.g) if (q.st < 2) busy |= 1 << q.slot
    if (this.came < this.total && this.gap <= 0 && !(L && this.came)) { const s = !(busy & 2) ? 1 : !(busy & 1) ? 0 : !(busy & 4) ? 2 : undefined; if (s !== undefined) { const p = this.h.guest(s, this.came), el = document.createElement('div'); el.className = 'bub'; const want = this.next(); el.innerHTML = `<div>${GICON[want]}<i></i></div>`; this.el.appendChild(el); this.g.push({ p, want, slot: s, st: 0, t: 0, max: this.help ? 14 : 9, el }); this.came++; this.gap = this.came < 3 ? .5 : .25 } }
    for (const q of this.g) {
      if (q.st === 0 && !q.p.path.length) { q.st = 1; q.el.classList.add('on') }
      if (q.st === 1) { if (!L) q.t += dt; if (auto && q.t > .9) this.give(q.want, undefined, true); else if (q.t > q.max) { /* 等太久，自己揮手走掉 */ q.st = 2; q.slot = -1; this.gone++; this.run = 0; q.el.remove(); this.h.leave(q.p, null) } }
      if (q.st < 2 || q.el.isConnected) {
        const a = this.h.head(q.p, this.xy), bar = Math.round(clamp(1 - q.t / q.max) * 1000)
        if (a) {
          const x = Math.round(a[0] * 10), y = Math.round(Math.max(a[1], VH * .24) * 10)
          if (x !== q.x || y !== q.y) { q.x = x; q.y = y; q.el.style.transform = `translate(${x / 10}px,${y / 10}px)` }
        }
        if (q.bar !== bar) { q.bar = bar; (q.el.firstElementChild!.lastElementChild as HTMLElement).style.transform = `scaleX(${bar / 1000})` }
      }
    }
    /* 第一次擺攤，客人站了四十秒還沒賣出去：司爐先賣一件，後面照常 */ let waiting: Guest | undefined
    for (const q of this.g) if (q.st === 1 && (!waiting || q.t > waiting.t)) waiting = q
    if (L && waiting) {
      const before = this.lone
      this.lone += dt
      if (before < 20 && this.lone >= 20) { this.h.miss(); this.highlight(''); this.idle = 0 }
      if (this.lone >= 40) { this.lone = 0; this.give(waiting.want, undefined, true); waiting = undefined }
    }
    /* 第一次玩或愣住了：把該按的那個亮起來 */ this.highlight(this.idle > (this.help ? 1 : 4) ? waiting?.want ?? '' : '')
    if ((this.came >= this.total && this.g.every(q => q.st === 2 && !q.el.isConnected)) || this.t > 60) { for (const q of this.fly.splice(0)) q.f(); this.done = true; this.el.classList.remove('on'); this.el.addEventListener('transitionend', () => this.el.remove(), { once: true }) }
  }
  private xy: [number, number] = [0, 0]
  private lit = ''
  private highlight(k: string) {
    if (this.lit === k) return
    this.lit = k
    for (const b of this.bt) b.classList.toggle('call', b.dataset.g === k)
  }
  /** 現在該按的那個按鈕（重看怎麼玩的時候用） */ hint(): DOMRect { const w = this.g.find(q => q.st === 1); return (this.bt[w ? this.kinds.indexOf(w.want) : 0] ?? this.bt[0]).getBoundingClientRect() }
  off() { for (const q of this.fly.splice(0)) q.el.remove(); this.done = true; this.el.remove() }
}
