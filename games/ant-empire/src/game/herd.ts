// 牧場：蚜蟲吸葉汁、分泌蜜露。按住大按鈕用觸角輕撫，蜜露越長越大，在金圈裡放手剛剛好。葉子黃了就把牠們叼到新葉。
import * as THREE from 'three'
import { V, clamp, damp, lerp, rng, smooth, tangent, hyp } from '../core/math'
import { settle, SOLID, groundH } from '../world/sdf'
import { pads } from '../world/pot'
import { leafW } from '../world/layout'
import { M, U } from '../world/materials'
import { unpack } from '../gen/pack'
import { gen } from '../gen/gen'
import { send } from '../render/batch'
import { FOOD, foodKit } from './foodgeo'
import type { Ant } from './colony'
import type { Game } from './game'

export interface Aphid { p: THREE.Vector3; n: THREE.Vector3; f: THREE.Vector3; pad: number; source?: number; slot: number; ant: Ant | null; hero: boolean; milk: number; pop: number; hop: number; from: THREE.Vector3; to: THREE.Vector3; t: number; size: number; gone: number; fear: number }
export const CAP = 14
const SLOTS: [number, number][] = [[0.34, 0.42], [0.5, -0.4], [0.66, 0.36], [0.42, -0.05], [0.58, 0.62], [0.28, -0.4], [0.72, -0.3], [0.5, 0.2], [0.62, -0.68], [0.36, 0.8], [0.44, -0.75], [0.78, 0.12], [0.24, 0.1], [0.55, -0.12]]
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _x = V(), _s = V(), _a = V(), _b = V(), _c = new THREE.Color(), _bas = new THREE.Matrix4()
/** 撫摸到幾成放手算剛好 */
export const GOOD = [0.66, 1] as const
export class Herd {
  list: Aphid[] = []; /** 每片葉子枯了幾成 */ wilt = [0, 0, 0]; honey = 0; best = 0; combo = 0; /** 正在撫摸的那一隻、蜜露多大 */ cur: Aphid | null = null; fill = 0; carrying = false; ready = false; /** 枯得多快（故事關卡自己調） */ thirst = 1; /** 搬家的關卡指定要搬到哪一片葉子；−1＝不指定 */ goal = -1; private im!: THREE.InstancedMesh; private drop!: THREE.InstancedMesh; private ring!: THREE.Mesh; private r = rng(91); private job: Promise<void> | null = null; private held = false; private chainT = 0; private chain: Aphid[] = []; private pickT = 0; private coolT = 0; slowRelease = false
  constructor(private g: Game) {}
  want(now = false) {
    return (this.job ??= (async () => {
      const s = this.g.engine.scene, d = await gen.food('food:aphid'); this.im = new THREE.InstancedMesh(unpack(d.geo), M.aphid, CAP); this.im.setColorAt(0, _c.setRGB(1, 1, 1)); this.im.castShadow = this.im.receiveShadow = true; this.im.name = 'aphids'
      this.drop = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), M.dewTint, CAP); this.drop.setColorAt(0, _c.setRGB(1.6, 0.85, 0.16)); this.drop.name = 'honey'
      this.ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { uF: { value: 0 }, uA: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU=position.xy*2.; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); float k=length(modelMatrix[0].xyz); c.xy+=position.xy*k; gl_Position=projectionMatrix*c; }',
        // 外圈金帶＝剛好的大小；裡面的亮圈跟著蜜露長大
        fragmentShader: `varying vec2 vU; uniform float uF, uA; float band(float r,float a,float b){ return smoothstep(a-.03,a+.01,r)*smoothstep(b+.03,b-.01,r); } void main(){ float r=length(vU), lo=.9*${GOOD[0].toFixed(2)}, hi=.9; float good=step(${GOOD[0].toFixed(2)},uF)*step(uF,1.); float z=band(r,lo,hi), e=band(r,.9*uF-.035,.9*uF+.02); vec3 c=mix(vec3(1.,.78,.3),vec3(1.,.95,.6),good); float a=z*(.34+.4*good)+e; if(uF>1.) c=vec3(1.,.3,.15); gl_FragColor=vec4(mix(c,vec3(1.),e*.7),min(1.,a)*uA); if(gl_FragColor.a<.01) discard; }` })); this.ring.renderOrder = 30; this.ring.name = 'gauge'; this.ring.visible = false
      for (const o of [this.im, this.drop]) { o.frustumCulled = false; o.count = 1; o.visible = false; s.add(o); await foodKit.adopt(o, now); o.count = 0 } this.ring.frustumCulled = false; s.add(this.ring); await foodKit.adopt(this.ring, now); this.ring.visible = false; this.ready = true
    })())
  }
  get needsRelease() { return this.held && !this.cur }
  releaseStroke() { if (this.held) this.stroke(0, false) }
  cancelStroke() { this.cur = null; this.held = false; this.fill = 0 }
  clear() { this.slowRelease = false; this.wilt.fill(0); this.held = false; this.coolT = this.chainT = this.pickT = 0; this.list = []; this.cur = null; this.fill = 0; this.carrying = false; this.honey = this.best = this.combo = 0; this.chain = []; this.thirst = 1; this.goal = -1; this.g.player.load = false }
  /** 在第 k 片葉子上放 n 隻 */
  put(k: number, n: number, slot?: number) { for (let i = 0; i < n && this.list.length < CAP; i++) { const a: Aphid = { p: V(), n: V(0, 1, 0), f: V(), pad: k, slot: slot ?? this.slot(k), ant: null, hero: false, milk: 0.55 + this.r() * 0.6, pop: 0, hop: 1, from: V(), to: V(), t: this.r() * 9, size: 0.92 + this.r() * 0.3, gone: 0, fear: 0 }; this.spot(k, a.slot, a.p, a.n); const q = this.r() * 6.28; a.f.set(Math.cos(q), 0, Math.sin(q)); tangent(a.f, a.n); this.list.push(a) } }
  // 同一片葉上每隻各佔一格。先還原固定位置，再替搬運中的蚜蟲找空位。
  positions() { return this.list.filter(a => !a.gone).map(({pad, source, slot, milk}) => ({pad: pad < 0 ? source ?? 0 : pad, slot, milk})) }
  restore(positions: ReturnType<Herd['positions']>) {
    for (const a of positions) if (a.pad >= 0) {
      this.put(a.pad, 1, a.slot)
      this.list[this.list.length - 1].milk = a.milk
    }
    for (const a of positions) if (a.pad < 0) {
      this.put(0, 1)
      this.list[this.list.length - 1].milk = a.milk
    }
  }
  private slot(k: number) { for (let i = 0; i < SLOTS.length; i++) if (!this.list.some((a) => (a.pad < 0 ? a.source : a.pad) === k && a.slot === i && !a.gone)) return i; return Math.floor(this.r() * SLOTS.length) }
  /** 葉面上的位置與朝上的方向 */
  spot(k: number, i: number, out: THREE.Vector3, n: THREE.Vector3) { const l = pads[k].leaf, [t, u] = SLOTS[i % SLOTS.length], j = t * (l.pts.length - 1), a = Math.floor(j), w = j - a; out.copy(l.pts[a]).lerp(l.pts[Math.min(a + 1, l.pts.length - 1)], w); const o = u * leafW(t) * l.hw * 0.74; out.addScaledVector(l.side[a], o); out.y += Math.abs(o) * Math.sin(l.tilt) + 2; settle(out, 0.05, SOLID, n, 6); return out }
  get alive() { let n = 0; for (const a of this.list) if (!a.gone) n++; return n }
  on(k: number) { let n = 0; for (const a of this.list) if (a.pad === k && !a.gone && a.hop >= 1 && !a.hero && !a.ant) n++; return n }
  /** 站在哪一片葉子的範圍裡；−1＝不在 */
  under(p: THREE.Vector3, m = 0) { for (let k = 0; k < pads.length; k++) if (hyp(p.x - pads[k].c.x, p.z - pads[k].c.z) < pads[k].r + m) return k; return -1 }
  near(p: THREE.Vector3, r: number, ok: (a: Aphid) => boolean) { let b: Aphid | null = null; for (const a of this.list) { if (a.gone || a.ant || a.hero || a.hop < 1 || !ok(a)) continue; const d = a.p.distanceTo(p); if (d < r) { r = d; b = a } } return b }
  /** 主角旁邊有沒有鼓鼓的、可以撫摸的 */
  ripe(r = 14) { const p = this.g.player; return p.carry || p.grip || this.carrying || this.goal >= 0 ? null : this.near(p.b.c, r, (a) => a.milk >= 1 && a.pad >= 0 && a.fear <= 0 && ((this.g.run.kind !== 'free' && this.g.daily?.day.goal !== 'honey') || !this.stale(a))) }
  /** 旁邊有沒有該搬走的：葉子黃了，或掉在地上的 */
  move(r = 15) { const p = this.g.player; return p.carry || p.grip || this.carrying ? null : this.near(p.b.c, r, (a) => this.stale(a)) }
  /** 該搬走的 */ private stale(a: Aphid) { return a.pad < 0 || (this.goal >= 0 ? a.pad !== this.goal : this.wilt[a.pad] > 0.62) }
  /** 可以放在這一片嗎 */ fits(k: number) { return this.goal >= 0 ? k === this.goal : this.wilt[k] < 0.6 }
  dropPad() {
    const k = this.under(this.g.player.b.c, 4)
    return k >= 0 && this.fits(k) ? k : -1
  }
  at(k: number) { return pads[k].c }
  /** 按下大按鈕：叼起來搬家（撫摸走 stroke，看按住多久） */
  press() {
    const g = this.g, p = g.player; if (this.carrying) { const k = this.dropPad(); if (k >= 0) { this.release(k); g.coach.learn('move'); return true } if (!g.coach.knows('stick')) { g.coach.miss(); return true } g.dashTo(pads[this.fresh()].c, 6); return true }
    if (this.ripe()) { if (!g.input.hold && !g.input.helpHold) g.coach.miss(); return true } const a = this.move(); if (!a) return false
    a.hero = true; if (a.pad >= 0) a.source = a.pad; a.pad = -1; a.hop = 1; a.pop = 1; this.carrying = p.load = true; g.audio.play('grab'); g.buzz(14); g.seen('aphid'); this.call(); return true
  }
  /** 跟著的同伴一隻叼一隻 */
  private call() { const g = this.g, L = g.colony.ants.filter((a) => a.side === 0 && a.st === 'follow' && !a.item && !this.list.some((x) => x.ant === a)); for (const x of this.list) { if (!L.length) break; if (x.gone || x.ant || x.hero || x.hop < 1 || !this.stale(x)) continue; let k = 0; L.forEach((a, i) => { if (a.b.c.distanceToSquared(x.p) < L[k].b.c.distanceToSquared(x.p)) k = i }); const a = L.splice(k, 1)[0]; if (a.b.c.distanceTo(x.p) > 90) continue; x.ant = a; a.st = 'tend'; a.t = 0 } }
  /** 走去叼蚜蟲（狀態 tend 的同伴由這裡帶） */
  tend(a: Ant, dt: number) { let x: Aphid | undefined; for (const q of this.list) if (q.ant === a) { x = q; break } if (!x || x.gone || a.t > 9) { if (x) x.ant = null; a.st = 'follow'; a.t = 0; return } if (this.g.colony.steer(a, x.p.x, x.p.z, a.speed * 1.4, dt) < 4.2) { if (x.pad >= 0) x.source = x.pad; x.pad = -1; x.pop = 1; a.st = 'follow'; a.t = 0; this.g.audio.play('grab', 0.25) } }
  /** 放到第 k 片葉子上；其他叼著的走近了自己放 */
  private release(k: number) { const a = this.list.find((x) => x.hero); if (a) { a.hero = false; this.hopTo(a, k) } this.carrying = this.g.player.load = false; this.g.audio.play('deliver', 0.7); this.g.buzz(14) }
  private hopTo(a: Aphid, k: number) { a.slot = this.slot(k); a.pad = k; a.from.copy(a.p); this.spot(k, a.slot, a.to, _a); a.hop = 0; a.ant = null; a.milk = Math.max(a.milk, 0.5) }
  drop_() { const a = this.list.find((x) => x.hero); if (a) { a.hero = false; a.p.y = groundH(a.p.x, a.p.z) } this.carrying = this.g.player.load = false }
  /** 按住撫摸：長大、放手。回傳正在撫摸 */
  private stroke(dt: number, hold: boolean) {
    const g = this.g, p = g.player; if (this.coolT > 0) this.coolT -= dt
    if (!this.cur) { if (hold && !this.held && this.coolT <= 0 && !p.dead && !p.b.fly) { const a = this.ripe(); if (a) { this.cur = a; this.fill = 0; a.pop = 0.6; this.held = true; g.audio.play('ui', 0.4, 1.3) } } if (!hold) this.held = false /* 先按住、走過去才碰到也算；摸完一次要放開才能再摸 */; return }
    const a = this.cur; if (!hold) this.held = false; if (p.dead || a.gone || a.fear > 0 || a.p.distanceTo(p.b.c) > 16) { this.end(0); return }
    if (hold) { const was = this.fill; // 放得太晚後放慢金圈內的成長，仍須玩家自己在圈內放手。
      this.fill += dt * (this.slowRelease && was >= GOOD[0] && was <= 1 ? .25 : 0.62 + 0.22 * this.fill); if (was < GOOD[0] && this.fill >= GOOD[0]) { g.audio.play('star', 0.35, 1.2); g.buzz(8) } if (this.fill > 1.16) { this.end(-1); return } } else if (this.fill < 0.12) { g.coach.miss(); this.end(0); this.coolT = 0 } else this.end(this.fill >= GOOD[0] && this.fill <= 1 ? 1 : this.fill > 1 ? -1 : 0.4)
  }
  private end(k: number) {
    const g = this.g, a = this.cur!; this.cur = null; this.coolT = 0.12; a.pop = 1
    if(k<=0){this.held=false;g.coach.stopMilk()}
    if (k < 0) { this.slowRelease = true; g.coach.miss(); this.combo = 0; a.milk = 0.35; a.fear = 1.2; g.audio.play('splash', 0.7); g.fx.burst(a.p, 9, 0.6, true); g.hud.toast(I_DROP(), '×', 'warn', 1.1) } else if (k === 0) { a.milk = Math.max(a.milk, 0.9) } else {
      const good = k === 1
      if (!good && !g.coach.passed('milk')) { g.coach.miss(); this.combo = 0; a.milk = 1; return }
      a.milk = 0; this.combo = good ? this.combo + 1 : 0; this.best = Math.max(this.best, this.combo); this.give(a, good ? 2 : 1); g.audio.play(good ? 'star' : 'drop', good ? 0.75 : 0.6, good ? 1 + Math.min(8, this.combo) * 0.06 : 0); g.buzz(good ? 22 : 10); if (good) { g.fx.joy(a.p, 8); g.hud.beat(this.combo, true); g.coach.learn('milk') } else g.coach.miss()
      // 連著幾次剛剛好：旁邊鼓鼓的跟著一起給
      if (good && this.combo >= 2) { this.chain = this.list.filter((x) => x !== a && !x.gone && !x.ant && x.pad === a.pad && x.milk >= 1 && x.p.distanceTo(a.p) < 34).slice(0, Math.min(3, this.combo - 1)); this.chainT = 0.28 }
    }
  }
  private give(a: Aphid, n: number) { this.honey += n; const g = this.g; _a.copy(a.p).addScaledVector(a.f, -2.4).addScaledVector(a.n, 1.4); const it = g.food.add('dew', _a.x, _a.z, 'honey', _a.y); it.def = { ...FOOD.dew, value: n > 1 ? 7 : 4 }; it.o.scale.setScalar(n > 1 ? 1 : 0.72); if (!g.colony.relay(it)) { /* 沒人跟著：自己滴落，等一下有人來撿 */ it.tag = ''
      // 蜜滴太多時併到最近的無主蜜滴，總糧值不變。
      const loose=g.food.items.filter(q=>q.kind==='dew'&&!q.tag&&!q.holder&&q.def.value!==FOOD.dew.value)
      if(loose.length>18){
        const old=loose.slice(0,-1).reduce((b,q)=>q.c.distanceToSquared(it.c)<b.c.distanceToSquared(it.c)?q:b)
        old.def={...old.def,value:old.def.value+it.def.value};g.food.remove(it)
      }
    } g.onHoney(n) }
  /** 瓢蟲吃掉一隻 */
  eat(a: Aphid) { a.gone = 0.01; if (a.ant) a.ant = null; if (this.cur === a) { this.cancelStroke(); this.g.coach.stopMilk() } }
  scare(p: THREE.Vector3, r: number) { for (const a of this.list) if (!a.gone && a.p.distanceTo(p) < r) a.fear = 1 }
  /** 哪一片最適合搬過去 */
  fresh() { const here = this.carrying ? this.dropPad() : -1; if (here >= 0) return here; if (this.goal >= 0) return this.goal; let b = 0; const c = this.g.player.b.c; let bd = 1e9; for (let k = 0; k < pads.length; k++) { const d = (this.fits(k) ? 0 : 1e4) + this.wilt[k] * 900 + hyp(pads[k].c.x - c.x, pads[k].c.z - c.z) * 0.4 + (this.on(k) ? 60 : 0); if (d < bd) { bd = d; b = k } } return b }
  update(dt: number, hold: boolean) {
    if (!this.ready || !pads.length) return; const g = this.g, p = g.player.b; this.stroke(dt, hold)
    if (this.chain.length && (this.chainT -= dt) <= 0) { this.chainT = 0.16; const a = this.chain.shift()!; a.milk = 0; a.pop = 1; this.give(a, 1); g.audio.play('drop', 0.5, 1.2) }
    // 每日與自由牧場可能三葉都還有蚜蟲，沒有空葉能自行恢復。
    // 全部枯黃時讓最不乾的一片恢復，仍要玩家自己搬過去放下。
    if (this.carrying && this.goal < 0 && this.wilt.every(w => w >= .6)) {
      this.wilt[this.wilt.indexOf(Math.min(...this.wilt))] = .45
    }
    if (this.carrying && g.player.dead) this.drop_(); if (this.carrying && (this.pickT -= dt) < 0) { this.pickT = 0.8; if (this.under(p.c, -6) < 0 || !this.fits(Math.max(0, this.under(p.c, -6)))) this.call() } // 路上掉隊的再叼起來
    for (let k = 0; k < pads.length; k++) { const n = this.on(k); this.wilt[k] = clamp(this.wilt[k] + (n ? (n * dt * this.thirst) / 1700 : -dt / 170), 0, 1); const u = U.uPad.value[k] as THREE.Vector4; u.set(pads[k].c.x, pads[k].c.z, pads[k].r + 8, lerp(u.w, this.wilt[k], damp(1.5, dt))) }
    let n = 0, d = 0; const T = g.engine.time
    for (let i = this.list.length - 1; i >= 0; i--) if (this.list[i].gone > 1) this.list.splice(i, 1)
    for (const a of this.list) {
      a.t += dt; a.pop = Math.max(0, a.pop - dt * 2.6); a.fear = Math.max(0, a.fear - dt); let sc = a.size * 1.5; if (a.gone) { a.gone += dt * 3; sc *= Math.max(0, 1 - a.gone) }
      const by = a.hero ? p : a.ant && a.pad < 0 ? a.ant.b : null; if (a.ant && !by && a.ant.st !== 'tend') a.ant = null
      if (by) { if (a.ant && (!a.ant.alive || a.ant.st !== 'follow')) { a.ant = null; a.p.y = groundH(a.p.x, a.p.z); a.n.set(0, 1, 0) } else { a.p.copy(by.c).addScaledVector(by.f, 3.5 * by.s).addScaledVector(by.n, -0.2 * by.s); a.n.copy(by.n); a.f.crossVectors(by.n, by.f).normalize(); if (a.ant) { const k = this.under(by.c, -7); if (k >= 0 && this.fits(k)) { this.hopTo(a, k); g.audio.play('deliver', 0.3) } } } }
      else if (a.hop < 1) { a.hop = Math.min(1, a.hop + dt * 2.3); a.p.lerpVectors(a.from, a.to, a.hop); a.p.y += Math.sin(a.hop * 3.14) * 9; if (a.hop >= 1) { this.spot(a.pad, a.slot, a.p, a.n); a.pop = 1; tangent(a.f, a.n) } }
      else if (a.pad >= 0 && !a.ant) { const fr = 1 - smooth(0.5, 0.85, this.wilt[a.pad]); if (a.fear <= 0 && this.cur !== a) a.milk = Math.min(1.02, a.milk + (dt / 6.5) * fr) } else a.p.y = lerp(a.p.y, groundH(a.p.x, a.p.z), damp(9, dt))
      // 身體：鼓起來、被撫摸時一縮一縮、害怕時發抖
      const cur = this.cur === a, shake = a.fear > 0 ? Math.sin(T * 60 + a.t) * 0.1 : 0, br = 1 + 0.03 * Math.sin(a.t * 2.4) + (cur ? 0.07 * Math.sin(T * 17) : 0) + 0.22 * a.pop * Math.sin(a.pop * 9); _x.crossVectors(a.n, a.f).normalize(); _b.copy(a.f).addScaledVector(_x, shake + 0.1 * Math.sin(a.t * 0.7)).normalize(); _x.crossVectors(a.n, _b); _bas.makeBasis(_x, a.n, _b); _q.setFromRotationMatrix(_bas); const fat = 0.9 + 0.12 * a.milk; _m.compose(a.p, _q, _s.set(sc * fat * br, (sc * fat) / br, sc)); this.im.setMatrixAt(n, _m); const w = a.pad >= 0 ? this.wilt[a.pad] : 0.3; this.im.setColorAt(n, _c.setRGB(lerp(0.95, 1.3, w), lerp(1.08, 0.95, w), lerp(0.9, 0.55, w))); n++
      const r = cur ? 0.25 + this.fill * 1.5 : a.pad >= 0 && !a.gone && a.milk >= 1 ? 0.34 + 0.05 * Math.sin(a.t * 3) : 0; if (r > 0) { _a.copy(a.p).addScaledVector(_b, -2.05 * sc).addScaledVector(a.n, 1.25 * sc + r * 0.35); this.drop.setMatrixAt(d++, _m.makeScale(r, r * (cur ? 1.06 : 1), r).setPosition(_a)); if (cur) { const S = this.ring.material as THREE.ShaderMaterial; this.ring.position.copy(_a); this.ring.scale.setScalar(4.4); S.uniforms.uF.value = this.fill } }
    }
    const S = this.ring.material as THREE.ShaderMaterial; S.uniforms.uA.value = this.cur ? 1 : 0; this.ring.visible = !!this.cur; this.im.count = n; this.im.visible = n > 0; this.drop.count = d; this.drop.visible = d > 0; send(this.im.instanceMatrix, n); if (this.im.instanceColor) send(this.im.instanceColor, n); send(this.drop.instanceMatrix, d)
  }
  /** 收起來（離開花盆） */
  hide() { if (!this.ready) return; this.im.visible = this.drop.visible = this.ring.visible = false; this.im.count = this.drop.count = 0 }
}
import { pic } from '../ui/icons'
const I_DROP = () => pic('dew')
