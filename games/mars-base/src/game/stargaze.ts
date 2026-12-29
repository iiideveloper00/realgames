// 觀星定位：抬頭 → 手指把星座一顆一顆連起來 → 順著它往外延長，找到導引星 → 把星光拉到地平線，就知道要往哪走。
// 天上每一顆亮星都在真正的位置；火星的北天極沒有亮星，要靠天鵝座的尾巴指過去，這也是真的。
import { trail } from '../world/trail'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { G, type Lamp } from '../world/materials'
import type { Game } from './game'
import type { Mini } from './mini'
import { cg, Cg, CGS, Lines, StarSky } from '../world/stars'
import { icon } from '../ui/icons'
import { VP } from '../ui/view'
const V = (x: number, y: number, z: number) => new Vector3(x, y, z), clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = (x: number) => x * x * (3 - 2 * x), T0 = V(0, 0, 0), T1 = V(0, 0, 0), T2 = V(0, 0, 0)
export interface GazeOpt { cg: string; /** 要去的方位（北 0、東 +90 度，弧度）；天極不用給 */ az?: number; first?: boolean; /** 不先亮起來，要自己找 */ dim?: boolean; /** 雲 0–1 */ cloud?: number; eye?: Vector3; done: (r: { t: number; az: number; stars: number; manual: boolean }) => void }
type Ph = 'in' | 'link' | 'show' | 'ext' | 'spin' | 'drop' | 'out'
export class StarGaze implements Mini {
  btn=true
  get presenting(){return this.ph==='in' || this.ph==='show' || this.ph==='spin' || this.ph==='out'}
  ph: Ph = 'in'; c: Cg; t = 0; private T = 0; private g!: Game; private sky!: StarSky; private eye = V(0, 0, 0); private look = V(0, 0, 1); private want = V(0, 0, 1); private fov = .7; private done = new Set<string>(); private cur: string | null = null; private ids: string[]; private L!: Lines; private F!: Lines; private A!: Lines; private X: Lines | null = null
  private finger: { id: number; x: number; y: number } | null = null; private hand!: HTMLElement; private idle = 0; private stall = 0; /** 手有在試、卻一直沒進展的秒數 */ private lost = 0; private led = false; private assisted = false; private slip = 0; private k = 0; private az = 0; private off: (() => void)[] = []; private hand0 = 0; private grab = false; private sx = 0; private sy = 0; private tipPos = { x: -1000, y: -1000 }; private hour = 0; private glyph: HTMLElement | null = null
  constructor(private o: GazeOpt) { this.c = cg(o.cg); this.ids = [...new Set(this.c.e.flat())] }
  start(g: Game) {
    this.g = g; const s = this.sky = g.w.stars, h = g.hero.pos, sc = g.w.scene; this.hour = g.w.atmo.hour; g.w.gaze = true; this.eye.copyFrom(this.o.eye ?? V(h.x, h.y + 1.66, h.z)); s.aim(this.c, this.o.az ?? 0, this.hour); s.cloud = this.o.cloud ?? 0
    const gd = s.dir(this.c.to); this.az = this.o.az ?? Math.atan2(gd.x, gd.z); this.L = new Lines(sc, 'sgLine', this.c.e.length * 4 + 5 /* 每條連線四段，加上延長線五段 */, true, 22); this.F = new Lines(sc, 'sgFing', 12, false, 24); this.A = new Lines(sc, 'sgArt', 60, true, 21); this.A.alpha = 0; this.L.width = 1.15; this.F.width = 1.0; s.lines.push(this.L, this.F, this.A); this.art()
    this.want.copyFrom(this.mid(this.ids)); this.fov = this.span(this.ids, this.want) * 1.35; this.look.copyFrom(this.fwd()); g.hud.gesture(''); g.hud.action(null); g.hud.gauge(null)
    const cv = g.w.canvas, on = (n: string, f: (e: PointerEvent) => void) => { const w = f as EventListener; cv.addEventListener(n, w); this.off.push(() => cv.removeEventListener(n, w)) }
    on('pointerdown', e => { if (g.paused || this.finger) return /* 只認第一根，另一隻手碰到不會搶走 */; this.finger = { id: e.pointerId, x: e.clientX, y: e.clientY }; this.idle = 0; this.press() }); on('pointermove', e => { const f = this.finger; if (!f || f.id !== e.pointerId) return; f.x = e.clientX; f.y = e.clientY; this.idle = 0 }); const up = (e: PointerEvent) => {
      if (this.finger?.id !== e.pointerId) return
      if(e.type==='pointerup' && Math.hypot(e.clientX-this.sx,e.clientY-this.sy)<10) g.hud.input.onTap(e.clientX,e.clientY)
      this.cancelPress()
    }; on('pointerup', up); on('pointercancel', up); on('lostpointercapture', up); g.hud.input.enabled = false
    const el = this.hand = document.createElement('div'); el.className='starHand'; el.innerHTML = icon('tap', 64); el.style.cssText = 'position:absolute;left:0;top:0;width:58px;height:58px;color:#fff;opacity:0;pointer-events:none;will-change:transform,opacity;filter:drop-shadow(0 1px 3px #000)'; (document.querySelector('#gest')?.parentElement ?? document.body).appendChild(el); this.off.push(() => el.remove()); for (const q of ['#obj', '#bm']) { const e = document.querySelector<HTMLElement>(q); if (e) { e.style.visibility = 'hidden'; this.off.push(() => { e.style.visibility = '' }) } } /* 看星星時只留天空和暫停 */ if (this.o.dim) this.mark(); this.cam(true)
  }
  target(){
    const e=this.c.e.find(([a,b])=>!this.done.has(this.key(a,b)))
    const dir=this.ph==='link'&&e?this.sky.dir(e[0]):this.ph==='drop'?V(Math.sin(this.az),.02,Math.cos(this.az)):this.sky.dir(this.c.to)
    return this.eye.add(dir.scale(30))
  }
  private fwd() { const m = this.g.w.cam.getWorldMatrix().m; return V(m[8], m[9], m[10]).normalize() }
  private mid(ids: string[]) { const m = V(0, 0, 0); for (const i of ids) m.addInPlace(this.sky.dir(i, T0)); return m.normalize() }
  private span(ids: string[], c: Vector3) { let a = 0; for (const i of ids) { this.sky.dir(i, T0); a = Math.max(a, Math.acos(clamp(Vector3.Dot(T0, c), -1, 1))) } return clamp(a * 2, .30, 1.0) }
  /** 角落的小星圖：要找的形狀長這樣 */
  private mark() {
    const c = this.mid(this.ids), r = V(c.z, 0, -c.x).normalize(), u = Vector3.Cross(c, r), P = new Map(this.ids.map(i => { const d = this.sky.dir(i, T0); return [i, [Vector3.Dot(d, r), -Vector3.Dot(d, u)]] as [string, number[]] })), m = Math.max(...[...P.values()].flat().map(Math.abs)) * 1.25, f = (v: number) => (32 + v / m * 30).toFixed(1); const el = this.glyph = document.createElement('div'); el.style.cssText = 'position:absolute;left:50%;top:calc(10px + env(safe-area-inset-top));width:76px;height:76px;margin-left:-38px;color:#ffe9c4;pointer-events:none'
    el.innerHTML = `<svg viewBox="0 0 64 64" width="76" height="76">${this.c.e.map(([a, b]) => `<path d="M${f(P.get(a)![0])} ${f(P.get(a)![1])}L${f(P.get(b)![0])} ${f(P.get(b)![1])}" stroke="currentColor" stroke-width="1.2" opacity=".65"/>`).join('')}${[...P.values()].map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="currentColor"/>`).join('')}</svg>`; this.hand.parentElement!.appendChild(el); this.off.push(() => el.remove())
  }
  private art() { artOf(this.sky, this.c, this.A) }
  /** 天上的方向 → 螢幕上的點 */
  private at(d: Vector3, out: { x: number; y: number }) { Vector3.TransformCoordinatesToRef(T2.copyFrom(d).scaleInPlace(100).addInPlace(this.g.w.cam.position), this.g.w.scene.getTransformMatrix(), T2); out.x = (T2.x + 1) / 2 * VP.w; out.y = (1 - T2.y) / 2 * VP.h; return out }
  /** 螢幕上的點 → 天上的方向 */
  private ray(x: number, y: number, out: Vector3) { const c = this.g.w.cam, m = c.getWorldMatrix().m, t = Math.tan(c.fov / 2), u = (x / VP.w * 2 - 1) * t * VP.w / VP.h, v = (1 - y / VP.h * 2) * t; return out.set(m[8] + m[0] * u + m[4] * v, m[9] + m[1] * u + m[5] * v, m[10] + m[2] * u + m[6] * v).normalize() }
  private near(ids: string[], R: number) { const f = this.finger!, p = PT; let b: string | null = null, bd = R; for (const i of ids) { this.at(this.sky.dir(i, T0), p); const d = Math.hypot(p.x - f.x, p.y - f.y); if (d < bd) { bd = d; b = i } } return b }
  cancelPress() { this.finger = null; this.cur = null; this.grab = false }
  private press() { const g = this.g; this.sx = this.finger!.x; this.sy = this.finger!.y; if (this.ph === 'link') { const s = this.near(this.ids, 52); this.cur = s; if (s) { g.snd.pick(); this.k = 0 } else this.slip++ } else if (this.ph === 'ext') { this.at(this.sky.dir(this.c.ptr[1], T0), PT); const p = this.tip(PT2), f = this.finger!; this.grab = Math.min(Math.hypot(PT.x - f.x, PT.y - f.y), Math.hypot(p.x - f.x, p.y - f.y)) < 78 } else if (this.ph === 'drop') this.grab = Math.hypot(this.sx - this.tipPos.x, this.sy - this.tipPos.y) < 78 }
  private key(a: string, b: string) { return a < b ? a + b : b + a }
  private edge(a: string, b: string) { return this.c.e.some(([p, q]) => (p === a && q === b) || (p === b && q === a)) }
  private link(a: string, b: string) {
    const k = this.key(a, b); if (this.done.has(k)) return; this.done.add(k); this.L.arc(this.sky.raw(a), this.sky.raw(b), 1.0, .86, .55, 1, 1, 4); this.g.snd.gate(this.done.size); this.g.jolt(.05); navigator.vibrate?.(12)
  }
  private slerp(a: Vector3, b: Vector3, t: number, out: Vector3) { const w = Math.acos(clamp(Vector3.Dot(a, b), -1, 1)); if (w < 1e-4) return out.copyFrom(a); const s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return out.set(a.x * p + b.x * q, a.y * p + b.y * q, a.z * p + b.z * q) }
  /** 延長線目前的尖端 */
  private tip(out: { x: number; y: number }) { return this.at(this.slerp(this.sky.dir(this.c.ptr[1], T0), this.sky.dir(this.c.to, T1), this.k, V3a), out) }
  // 點圖釘或大鈕只接下一段。點選成功不會登記成已學會拖線。
  private tapped=false
  replay() { this.idle = 9; this.stall = 9; this.hand0 = 0 }
  private go(p: Ph) { this.led = false; this.lost = this.stall = 0; this.ph = p; this.tapped=false; this.T = 0; this.k = 0; this.idle = 0; this.grab = false }
  update(g: Game, dt: number) {
    this.t += dt; this.T += dt; this.idle += dt; const phase = this.ph, n0 = this.done.size, k0_ = this.k; this.stall += dt; const s = this.sky, F = this.F, f = this.finger, night = s.gain; void night; F.clear()
    const tap=!this.presenting && g.hud.input.act
    g.hud.action(this.presenting?null:{icon:'star',label:'接星光'})
    if(tap)this.tapped=true
    this.lost += dt; const lead = !f && (phase==='link'||phase==='ext'||phase==='drop') && g.takeHelp(phase==='ext'?'extend':phase,this.lost); if (lead) this.led = this.assisted = true; let demo: [Vector3, Vector3] | null = null
    if (this.ph === 'in') { if (this.T > 1.5) this.go('link') }
    if (this.ph === 'link' || this.ph === 'in') {
      const pulse = .55 + .45 * Math.sin(this.t * 3.4), lit = !this.o.dim || this.t > 3 || this.slip > 6; for (const id of this.ids) { const on = this.c.e.some(([a, b]) => (a === id || b === id) && this.done.has(this.key(a, b))), v = on ? 1 : lit ? pulse * Math.min(1, this.t - .4) : 0; if (v > .02) this.ring(s.dir(id, T0), on ? .020 : .026 + .006 * pulse, on ? [1, .82, .45] : [.62, .85, 1], v * .8) }
      if (f && this.cur) {
        const n = this.near(this.ids, 56); if (n && n !== this.cur) { if (this.edge(this.cur, n)) { this.link(this.cur, n); this.cur = n } else { const m = this.ids.find(x => this.edge(this.cur!, x) && this.edge(x, n)); if (m && g.knows('link')) { this.link(this.cur, m); this.link(m, n); if (this.done.size > n0) { this.assisted = true; g.hud.assisting() } this.cur = n } } }
        this.ray(f.x, f.y, T1); this.rayLine(s.dir(this.cur, T0), T1)
      }
      if ((lead||tap) && this.ph === 'link') { const q = this.c.e.find(([a, b]) => !this.done.has(this.key(a, b))); if (q) this.link(q[0], q[1]) }
      if (this.ph === 'link' && this.done.size === this.c.e.length) { if (!this.led&&!this.tapped) g.learn('link'); this.go('show'); this.cur = null; g.snd.ok(); g.jolt(.12); this.glyph?.remove() }
      const e = this.c.e.find(([a, b]) => !this.done.has(this.key(a, b))); if (e && (!f || this.stall > 3) && this.ph === 'link' && this.idle > (this.stall > 3 ? -1 : this.o.first || !g.knows('link') ? .7 : 3)) { const [a, b] = this.touched(e[1]) && !this.touched(e[0]) ? [e[1], e[0]] : e; demo = [s.dir(a), s.dir(b)] }
    } else if (this.ph === 'show') {
      // 整個星座亮起來，圖案浮出來，名字亮一下
      this.A.alpha = ez(clamp(this.T / .9)) * (1 - .55 * ez(clamp((this.T - 1.8) / .8))); this.L.width = 1.15 + 1.6 * Math.exp(-this.T * 3); if (this.T - dt <= 0.3 && this.T > .3) g.hud.toast(`<b style="letter-spacing:.2em">${this.c.name}</b>`)
      const to = this.c.to, ids = [...this.ids]; this.want.copyFrom(this.mid([...ids, to, to])); if (this.T > .9) this.fov += (clamp(this.span([...ids, to], this.want) * 1.28, .62, 1.12) - this.fov) * Math.min(1, dt * 1.6); if (this.T > 2.1) this.go('ext')
    } else if (this.ph === 'ext') {
      const a = s.dir(this.c.ptr[1]), b = s.dir(this.c.to), n = 9; for (let i = 0; i < n; i++) { const u = i / n, w = (u + (this.t * .16) % (1 / n)); if (w > this.k) { this.slerp(a, b, w, V3a); this.slerp(a, b, Math.min(1, w + .035), V3b); F.add(V3a, V3b, .7, .85, 1, .35 + .3 * Math.sin(this.t * 4 - i)) } if (F.n > 8) break }
      if (f && this.grab && Math.hypot(f.x - this.sx, f.y - this.sy) >= 20) { this.ray(f.x, f.y, T1); let bu = this.k, bd = 1e9; for (let i = 0; i <= 40; i++) { const d = Vector3.DistanceSquared(this.slerp(a, b, i / 40, V3a), T1); if (d < bd) { bd = d; bu = i / 40 } } if (bu > this.k) { const k0 = Math.floor(this.k * 7); this.k = Math.min(1, this.k + Math.min(bu - this.k, dt * 2.6)); if (Math.floor(this.k * 7) > k0) g.snd.chain(k0 + 1) } }
      if (lead||tap) this.k = 1; this.slerp(a, b, this.k, V3a); if (this.k > .001) F.add(a, V3a, 1, .86, .5, 1.1, 1.3); this.ring(V3a, .030 + .006 * Math.sin(this.t * 5), [1, .85, .5], 1); if (this.k > .955) { if (!this.led&&!this.tapped) g.learn('extend'); this.seal(); this.go(this.c.to === 'pole' ? 'spin' : 'drop'); g.snd.big(); g.jolt(.15) } else if (f ? this.stall > 3 : this.idle > .8) demo = [a.clone(), b]
    } else if (this.ph === 'spin') {
      // 時間快轉一整天：所有星星都繞著那一點轉，畫出一圈圈星軌
      if (!this.X) { this.X = new Lines(g.w.scene, 'sgTrail', 1900, true, 19); s.trails(this.X, 2.2); this.X.width = .62; s.lines.push(this.X) } const D = 4.2, u = clamp(this.T / D), e = ez(u); s.set(this.hour, e * Math.PI * 2); this.X.cut = e * 1.6; this.X.alpha = clamp(this.T * 2) * (1 - ez(clamp((this.T - D) / 1.0))); this.A.alpha = .3 * (1 - clamp(this.T * 2)); this.want.copyFrom(this.sky.dir('pole', T0)); this.want.y -= .12; this.want.normalize(); this.fov += (1.05 - this.fov) * Math.min(1, dt * 1.5); this.ring(this.sky.dir('pole', T0), .032 + .012 * Math.sin(this.t * 4), [1, .85, .5], 1); if (this.T > D + .7) { s.set(this.hour); this.go('drop') }
    } else if (this.ph === 'drop') {
      const p = s.dir(this.c.to), a0 = Math.asin(clamp(p.y, -1, 1)), z0 = Math.atan2(p.x, p.z), at = (k: number, o: Vector3) => { const h = a0 + (.005 - a0) * k, q = z0 + Math.atan2(Math.sin(this.az - z0), Math.cos(this.az - z0)) * k; return o.set(Math.sin(q) * Math.cos(h), Math.sin(h), Math.cos(q) * Math.cos(h)) }
      if (f && this.grab && Math.hypot(f.x - this.sx, f.y - this.sy) >= 20) { let bu = this.k, bd = 1e9; this.ray(f.x, f.y, T1); for (let i = 0; i <= 40; i++) { const d = Vector3.DistanceSquared(at(i / 40, V3a), T1); if (d < bd) { bd = d; bu = i / 40 } } if (bu > this.k) { const k0 = Math.floor(this.k * 7); this.k = Math.min(1, this.k + Math.min(bu - this.k, dt * 1.5)); if (Math.floor(this.k * 7) > k0) g.snd.chain(k0 + 1) } }
      if (lead||tap) this.k = 1; if (this.k > .9) this.k = Math.min(1, this.k + dt * .6); for (let i = 0; i < 8; i++) { const u = i / 8 * this.k, w = (i + 1) / 8 * this.k; F.add(at(u, V3a), at(w, V3b), 1, .86, .5, .35 + .9 * u / Math.max(.01, this.k), .35 + .9 * w / Math.max(.01, this.k)) } at(this.k, V3a); this.at(V3a, this.tipPos); this.ring(V3a, .034 + .008 * Math.sin(this.t * 5), [1, .85, .5], 1.1, 3); this.want.copyFrom(at(.25 + this.k * .55, T0)); this.fov += (.98 - this.fov) * Math.min(1, dt * 1.4); if ((f ? this.stall > 3 : this.idle > .6) && this.k < .9) demo = [at(this.k, V3c), at(Math.min(1, this.k + .55), V3d)]
      if (this.k >= 1) { if (!this.led&&!this.tapped) g.learn('drop'); this.go('out'); g.snd.medal(); g.jolt(.2); g.hud.flash(.25, .1); g.after(120, () => g.hud.flash(0, .6)) }
    } else if (this.ph === 'out') { const h = .02; F.add(V3a.set(Math.sin(this.az), h - .03, Math.cos(this.az)), s.dir(this.c.to, V3b), 1, .86, .5, 1.6 * (1 - this.T * .5), .4); if (this.T > .9) { const az = this.az, t = this.t, n = this.slip < 2 && this.t < 30 ? 3 : this.t < 60 ? 2 : 1; g.endMini(); this.o.done({ t, az, stars: n, manual: !this.assisted }); return } }
    if (lead && phase === this.ph) this.lost = 0; else if (this.done.size > n0 || this.k > k0_ + .001) this.lost = this.stall = 0   // 按錯星星、按著不動也算卡住
    // 手的示範：沿著要畫的線滑過去
    const el = this.hand; if (demo) { this.hand0 += dt * .75; const u = this.hand0 % 1.35, q = ez(clamp(u)); this.at(this.slerp(demo[0], demo[1], q, V3e), PT); el.style.transform = `translate(${(PT.x - 28).toFixed(1)}px,${(PT.y - 8).toFixed(1)}px)`; el.style.opacity = String(u < .12 ? u / .12 : u > 1.05 ? Math.max(0, (1.35 - u) / .3) : 1) } else { this.hand0 = 0; if (el.style.opacity !== '0') el.style.opacity = '0' }
    this.cam()
  }
  private touched(id: string) { return this.c.e.some(([a, b]) => (a === id || b === id) && this.done.has(this.key(a, b))) }
  /** 延長線釘在天上 */
  private seal() { this.L.arc(this.sky.raw(this.c.ptr[1]), this.c.to === 'pole' ? V(0, 0, 1) : this.sky.raw(this.c.to), 1, .86, .5, .8, 1, 5) }
  private rayLine(a: Vector3, b: Vector3) { this.F.add(a, b, 1, .9, .6, .9, .5) }
  /** 圍著一顆星的小圈（用短線拼） */
  private rl: Lines | null = null
  private ring(d: Vector3, r: number, c: number[], v: number, n = 0) { void n; const R = this.rl ??= (() => { const l = new Lines(this.g.w.scene, 'sgRing', 128, false, 23); l.width = .75; this.sky.lines.push(l); return l })(); if (this.rt !== this.t) { R.clear(); this.rt = this.t } const x = RX.set(d.z, 0, -d.x).normalize(), y = Vector3.CrossToRef(d, x, RY); let p = RP.copyFrom(d).addInPlace(RT.copyFrom(x).scaleInPlace(r)); for (let i = 1; i <= 12; i++) { const a = i / 12 * 6.2832; RQ.copyFrom(d).addInPlace(RT.copyFrom(x).scaleInPlace(Math.cos(a) * r)).addInPlace(RT.copyFrom(y).scaleInPlace(Math.sin(a) * r)); R.add(p, RQ, c[0], c[1], c[2], v); p = RP.copyFrom(RQ) } }
  private rt = -1
  private cam(snap = false) { const k = snap ? 0 : 1; this.look.addInPlace(T2.copyFrom(this.want).subtractInPlace(this.look).scaleInPlace(Math.min(1, .05) * k)).normalize(); this.g.camFix = { p: this.eye, l: V(this.eye.x + this.look.x * 40, this.eye.y + this.look.y * 40, this.eye.z + this.look.z * 40), fov: this.fov, solo: true, k: snap ? 3 : 6 } }
  end() { for (const f of this.off) f(); this.off = []; const s = this.sky; for (const l of [this.L, this.F, this.A, this.X, this.rl]) if (l) { s.lines.splice(s.lines.indexOf(l), 1); l.dispose() } this.X = this.rl = null; s.cloud = 0; this.g.w.gaze = false; this.g.hud.input.enabled = true }
}
/** 星座的圖案：以兩顆星當尺，畫在天上 */
function artOf(s: StarSky, c: Cg, A: Lines) {
    const o = s.raw(c.o), x = s.raw(c.x), ex = x.subtract(o.scale(Vector3.Dot(o, x))), L = ex.length(); ex.normalize(); const ey = Vector3.Cross(o, ex), at = (p: number[]) => o.add(ex.scale(p[0] * L)).addInPlace(ey.scale(p[1] * L)).normalize(); 
    if (c.art.length) for (const l of c.art) for (let i = 0; i < l.length; i++) A.add(at(l[i]), at(l[(i + 1) % l.length]), .30, .50, .95, .55); else for (const [a, b] of c.e) A.arc(s.raw(a), s.raw(b), .30, .50, .95, .7, .7, 3); 
  }
/** 找到過的星座，晴朗的夜裡會淡淡地留在基地的天上 */
export class SkyBook {
  private l: Lines | null = null; private key = ''
  constructor(private g: Game) {}
  update(on: boolean) {
    const w = this.g.w, f = (this.g.main ?? this.g.S).flags, a = on && !w.gaze ? Math.max(0, w.atmo.k[3] - .3) * 1.4 * (1 - w.atmo.k[0]) : 0; if (this.l) this.l.alpha = Math.min(1, a) * .55; if (a <= 0) return
    const ids = CGS.filter(c => f['cg_' + c.id]), k = ids.map(c => c.id).join(); if (k === this.key) return; this.key = k; if (!this.l) { this.l = new Lines(w.scene, 'sgBook', 300, true, 12); this.l.width = 1.0; w.stars.lines.push(this.l) } this.l.clear(); for (const c of ids) { for (const [p, q] of c.e) this.l.arc(w.stars.raw(p), w.stars.raw(q), .55, .72, 1, .9, .9, 3, .0, .0); artOf(w.stars, c, this.l) }
  }
}
const PT = { x: 0, y: 0 }, PT2 = { x: 0, y: 0 }, V3a = V(0, 0, 0), V3b = V(0, 0, 0), V3c = V(0, 0, 0), V3d = V(0, 0, 0), V3e = V(0, 0, 0), RX = V(0, 0, 0), RY = V(0, 0, 0), RP = V(0, 0, 0), RQ = V(0, 0, 0), RT = V(0, 0, 0)
/** 走在路上時一直亮著的導引：星星還在天上，光柱落在要去的地方 */
export class StarGuide {
  private l: Lines; /** 光落在沙地上的那一圈 */ lamp: Lamp = { pos: V(0, 0, 0), dir: V(0, -1, 0), cone: .955, color: new Color3(1, .80, .46), power: 0, range: 60, on: false }; at = V(0, 0, 0); on = false; private c: Cg | null = null; private t = 0; private path: [number, number][] = []; private i = 0; private n = 0
  constructor(private g: Game) { this.l = new Lines(g.w.scene, 'sgGuide', 14, false, 18); this.l.width = 1.7; g.w.stars.lines.push(this.l); G.lamps.push(this.lamp) }
  show(c: string, x: number, z: number) { const s = this.g.w.stars, h = this.g.hero.pos; this.c = cg(c); this.at.set(x, 0, z); this.on = true; this.t = 0; this.path = this.g.trip.on ? trail(this.g.w.terrain, h.x, h.z, x, z) : []; this.i = this.n = 0; if (s.tag !== c) s.aim(this.c, Math.atan2(x - h.x, z - h.z), this.g.w.atmo.hour) /* 讀檔回來的時候，天空要先轉到對的樣子 */ }
  hide() { this.on = this.lamp.on = false; this.l.clear() }
  /** 光落在前面五十公尺的路上，跟著人往前滑；先落在正北，再滑到開得過去的缺口 */
  private lead(dt: number) {
    const P = this.path, h = this.g.mode === 'drive' ? this.g.rover.root.absolutePosition : this.g.hero.pos; if (this.n++ % 12 === 0) { let b = 1e9; P.forEach((p, i) => { const d = (p[0] - h.x) ** 2 + (p[1] - h.z) ** 2; if (d < b) { b = d; this.i = i } }) }
    const q = P[Math.min(P.length - 1, this.i + 6)], k = this.t < 2.5 ? 0 : Math.min(1, dt * 1.1); this.at.x += (q[0] - this.at.x) * k; this.at.z += (q[1] - this.at.z) * k
  }
  update(dt: number) {
    if (!this.on || !this.c) return; this.t += dt; if (this.path.length > 2) this.lead(dt); const e = this.g.w.cam.position, s = this.g.w.stars, dx = this.at.x - e.x, dz = this.at.z - e.z, d = Math.hypot(dx, dz) || 1, y = this.g.w.terrain.surface(this.at.x, this.at.z), h0 = Math.atan2(y - e.y, d), a = Math.atan2(dx, dz), p = s.dir(this.c.to, T0), h1 = Math.asin(clamp(p.y, -1, 1)), a1 = Math.atan2(p.x, p.z), da = Math.atan2(Math.sin(a1 - a), Math.cos(a1 - a)), v = .42 + .08 * Math.sin(this.t * 2.2), near = clamp((d - 9) / 16) * clamp(this.t / 1.2); this.l.clear(); this.l.far = Math.max(6, d * .9); const L = this.lamp; L.on = true; L.pos.set(this.at.x, y + 20, this.at.z); L.power = 11 * near
    for (let i = 0; i <= 12; i++) {
      const k = i / 12, h = h0 + (h1 - h0) * k, q = a + da * k * k, ch = Math.cos(h)
      V3b.set(Math.sin(q) * ch, Math.sin(h), Math.cos(q) * ch)
      if (i) this.l.add(V3a, V3b, 1, .84, .5, v * near * (1.5 - (i - 1) / 12), v * near * (1.5 - k))
      V3a.copyFrom(V3b)
    }
  }
}
