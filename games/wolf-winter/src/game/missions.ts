import * as THREE from 'three'
import type { Game } from './game'
import { Creature, clamp, dist, rand, wrap, type P2 } from './creature'
import { Herd, type Deer } from './herd'
import { Bear } from './bear'
import { Pup, Rival } from './young'
import { S } from '../core/save'
import { SEASON, THAW, isChorus, isRelay, rng, stat0, type Stat, type Trip } from './daily'
import { PLACES, height, riverDist, riverX, CROSS_Z, safePath } from '../render/field'
import type { Order } from '../core/input'
import { U, VIEW } from '../render/shared'
import { Print } from '../render/trail'
import type { Tree } from '../render/forest'
import { ICON, type Icon } from '../ui/icons'
import { hyp } from '../core/num'

const EMPTY_PREY: Creature[] = [], EMPTY_KEYS: string[] = []
export const P = (k: keyof typeof PLACES): P2 => ({ x: PLACES[k][0], z: PLACES[k][1] })
/** 繞著一點慢慢轉的紀錄片鏡頭 */
export const orbit = (c: () => THREE.Vector3, a0: number, a1: number, d0: number, d1: number, h: number, fov = 40, up = .7) => (_t: number, k: number, C: { pos: THREE.Vector3; look: THREE.Vector3; fov: number }) => { const e = k * k * (3 - 2 * k), a = a0 + (a1 - a0) * e, d = d0 + (d1 - d0) * e, q = c(); C.pos.set(q.x + Math.sin(a) * d, q.y + h, q.z + Math.cos(a) * d); C.look.set(q.x, q.y + up, q.z); C.fov = fov }
export const mid = (a: Creature, b: Creature) => { const center = new THREE.Vector3(); return () => center.set((a.pos.x + b.pos.x) / 2, (a.pos.y + b.pos.y) / 2, (a.pos.z + b.pos.z) / 2) }

export abstract class Mission {
  t = 0; step = ''; st = 0; title = ''; T: Trip | null = null; stat: Stat = stat0(); private gT = rand(8, 14); private gN = 0
  constructor(public g: Game) {}
  abstract start(cp: number): void
  update(dt: number) { this.t += dt; this.st += dt; if (this.T) this.outing(dt); this.tick(dt) }
  protected abstract tick(dt: number): void
  go(s: string) { this.step = s; this.st = 0; this.g.hud.hand('') }
  onHowl(_near: number) {} onOrder(_o: Order, _assisted = false) {} onHit(_c: Creature, _good: boolean) {} onGrab(_p: Pup) {} onPupFall(_p: Pup) {} end() {}
  /** 嚎叫鍵被任務接手（對決時） */ takeHowl() { return false }
  /** 「撲」暫時變成別的動作：回傳按鈕圖示 */ act(): Icon | null { return null }
  onAct() {}
  onLand() {}
  /** 有特殊撲擊條件時，同時限制手勢與按鈕亮光。 */ pounceHint(): boolean | null { return null }
  wantsOrder(o: Order) { return this.g.hud.asks === o }
  /** 大按鈕現在按下去真的有用嗎（教練問的） */ ready() { return !!(this.act() || this.canDig()) }
  /** 大按鈕現在要學的是哪一種操作 */ skill(): string { const g = this.g; return this.act() || (this.canDig() ? 'dig' : g.actKind === 'carry' || g.pups.some((q) => q.inWater > 0 && dist(q.pos, g.player.pos) < 3.6) ? 'carry' : 'pounce') }
  /** 帶路帶到一半要先停一下 */ get halt() { return false }
  /** 系統帶路時走多快 */ get pace() { return 4.6 }
  /** 頭狼趴下來休息 */ lying = false
  /** 可以撲的目標 */ prey(): Creature[] { return EMPTY_PREY }
  /** 撲中 prey 時：rel＝離正面的角度，good＝起跳時機好 */ struck(_c: Creature, _rel: number, _good: boolean) {}
  /** 這時候適合趴下取暖嗎（正在逼近獵物就不行） */ cozy() { return true }
  /** 卡住時該往哪裡走；沒有就回 null */ lead(): P2 | null { return this.g.goal }
  /** 做成了幾件事（數字變了就算有進展） */ get feat() { return 0 }
  /** 可以讓頭狼自己帶路嗎（會驚動獵物時不行） */ get escort() { return true }
  /** 剛開始學：連群令、潛行都先不給 */ get lean() { return false }
  get shieldingPup() { return false }
  get approach() { return false }
  /** 現在用得到鼻子嗎：找蹤跡的時候才亮「嗅」 */ get nosy() { return !!this.T }
  /** 這一關有東西會衝過來 */ get shove() { return false }
  /** 現在就該等著、別動：不要催 */ get rest() { return false }
  /** 這一刻一定要亮著的按鈕 */ keys(): string[] { return EMPTY_KEYS }
  /** 走反了，鏡頭就慢慢帶回目標那邊（不必等到卡住） */ get guide() { return false }
  /** 卡住時鏡頭可以轉過去看嗎（只是看，不驚動獵物） */ get gaze() { return this.escort }
  /** 畫面上的標記：一個一個交給 g.mark() */ marks() {}
  /** 被發現了多少（0–1）；null＝這一關不顯示警戒條 */ get wary(): number | null { return null }
  /** 每日雪地：天候、條件、統計 */
  private outing(dt: number) {
    const g = this.g, T = this.T!; if (g.inCine || /^(over|down|feast)$/.test(this.step)) return; this.stat.t += dt; this.stat.cold = Math.min(this.stat.cold, g.warmth)
    const C = this.cache; if (C && C.n < 3) { C.c.a.fur.u.uSnow.value = .9 - C.n * .28 }
    if (T.mods.includes('gale')) { this.gT -= dt; const on = this.gT < 0; g.gust = clamp(g.gust + dt * (on ? .5 : -.4), 0, .85); if (on && this.gT < -8) { this.gT = rand(16, 24); if (!this.gN++) g.note('gale') } if (on && g.gust > .3) g.once('gale', () => g.hud.cue('shelter')) }
  }
  /** 岔路：雪底下埋著前一場風雪凍死的鹿，繞過去可以多帶食物回家 */
  cache: { p: P2; n: number; c: Creature } | null = null
  bury() {
    if(this.stat.extra)return
    const g = this.g, p = g.player.pos, r = rng(this.T!.seed + 77), taken = [...g.extra, ...(g.herd?.members || [])].map((c) => c.pos); for (let i = 0; i < 80; i++) { const a = r() * 6.28, d = 48 + r() * 34, q = { x: p.x + Math.sin(a) * d, z: p.z + Math.cos(a) * d }; if (riverDist(q.x, q.z) < 8 || hyp(q.x, q.z) > 380 || Math.abs(height(q.x, q.z) - p.y) > 9 || taken.some((t) => dist(t, q) < 26) || g.stage.forest.shelter(q.x, q.z, g.wind) > .9) continue
      const c = new Creature(g.env, 'deer', 'deer', .92); c.ghost = true; c.place(q.x, q.z, r() * 6.28); c.alive = false; c.rig.want.side = 1; c.a.fur.u.uSnow.value = .9; g.extra.push(c); this.cache = { p: q, n: 0, c }; const t = g.stage.scent.add('kill'); g.stage.scent.lay(t, [[p.x + Math.sin(a + .5) * 9, p.z + Math.cos(a + .5) * 9], [p.x + Math.sin(a + .16) * d * .5, p.z + Math.cos(a + .16) * d * .5], [q.x, q.z]], 230, 120); return }
  }
  canDig(): Icon | null { const C = this.cache; return C && C.n < 3 && dist(C.p, this.g.player.pos) < 2.8 ? 'dig' : null }
  dig() { const g = this.g, C = this.cache!, p = g.player; C.n=g.guide?3:C.n+1; p.face(C.p); p.rig.want.feed = 1; p.rig.want.shake = .5; g.after(.35, () => { p.rig.want.shake = 0; p.rig.want.feed = 0 }); g.stage.puffs.burst(C.c.pos, 12, 2.4, .7, .75); g.sound.at('deep' + (C.n % 2 + 1), C.p, .8); g.buzz(14); if (C.n >= 3) { g.coach.did('dig'); this.stat.extra = 2; g.food = Math.min(1, g.food + .2); g.track(S.run?.cp || 0); g.sound.play('chime', .5); g.hud.toast('@meat|+2'); g.note('cache') } }
  /** 套用今天的天候 */
  protected dress(T: Trip) { const g = this.g; g.stage.sky.set(T.sky); g.snowAmt = T.sky === 'fog' ? .14 : T.mods.includes('deep') ? .55 : .24; g.sound.mood('calm'); const a = (T.seed % 628) / 100, w = T.mods.includes('gale') ? 3.4 : 2.4; g.wind.set(Math.sin(a) * w, 0, Math.cos(a) * w); g.hud.unlock(['pause', 'scent', 'howl', 'pounce', 'stalk', 'cmd']); const W = isRelay(T) || isChorus(T) ? SEASON[11] : (T.story && SEASON[T.story]) || THAW[T.type]; if (W) { g.snowAmt = 0; g.stage.spring.season(...W); g.stage.spring.flow(.9); g.sound.mood('spring') } }
}

/** 一：走散的同伴。第一個家人就躲在前面那棵樹後面，幾秒內自己跑出來；大按鈕永遠是「現在該做的那件事」 */
const FIR: P2 = { x: -208, z: -74 }, IRON: P2 = { x: -189, z: 9 }
class Lost extends Mission {
  title = '第一章　走散的同伴'; private will = 1; private nosed = 0; private look0 = 0; private how0 = 0
  get lean() { return true }
  lead() { return /^(intro|move|come)$/.test(this.step) ? this.mate('frost').pos :
    /^(howl|answer|fir|join)$/.test(this.step)?this.mate('fir').pos:
    /^(iron|rivals|won)$/.test(this.step)?this.mate('iron').pos:this.g.goal }
  get guide() { return true }
  private get firNear() { return this.step === 'fir' && !this.g.coach.owes('scent') && dist(this.mate('fir').pos, this.g.player.pos) < 34 }
  act(): Icon | null { return this.step === 'howl' || (this.g.howlCd <= 0 && (this.firNear || (this.step === 'rivals' && this.st > 1 && (!this.g.guide || dist(this.g.player.pos,this.mate('iron').pos)<23)))) ? 'howl' : null }
  onAct() { this.g.howl() }
  start(cp: number) {
    const g = this.g; g.stage.sky.set('morning'); g.wind.set(1.8, 0, 1.0); g.snowAmt = .28; g.sound.mood('calm'); const s = P('start'), sc = g.stage.scent
    const add = (id: string, q: P2, yaw: number) => { const m = g.join(id); m.here = false; m.place(q.x, q.z, yaw); return m }
    if (cp === 0) { g.player.place(s.x, s.z, .62); add('frost', { x: s.x + 12.4, z: s.z + 17 }, 3.7); add('fir', FIR, 1.4); add('iron', IRON, 3.2); sc.lay(sc.add('deer'), [[s.x - 26, s.z + 14], [s.x + 2, s.z + 22], [s.x + 44, s.z + 20], [s.x + 90, s.z + 8]], 190, 120); g.hud.unlock(['pause', 'pounce']); if (g.hud.root.classList.contains('simple')) this.go('move'); else { this.go('intro'); this.intro() } }
    else { if (cp >= 2) g.team(['frost', 'fir'], FIR.x + 5, FIR.z + 4, .17); else { g.team(['frost'], s.x + 6, s.z + 9, -.05); add('fir', FIR, 1.4) } add('iron', IRON, 3.2); g.hud.unlock(['pause', 'scent', 'howl', 'pounce']); this.go(cp >= 2 ? 'iron' : 'howl'); this.road(cp >= 2 ? 'iron' : 'fir') }
    for (const m of g.mates) if (!m.here) { m.rig.want.lie = 1; m.wantSpeed = 0; if (m.p.id === 'fir') m.a.fur.u.uSnow.value = .85 }
  }
  private mate(id: string) { return this.g.mates.find((m) => m.p.id === id)! }
  /** 兩個家人之間：薄冰、烏鴉、雪兔，每兩三秒遇到一件；烏鴉最後飛到下一個家人頭上打轉 */
  private road(id: 'fir' | 'iron') { const g = this.g, to = id === 'fir' ? FIR : IRON; g.wild.road(g.player.pos, to, id === 'fir' ? { ice: [13, 41], birds: [25], hares: [33], over: to } : { ice: [14, 50, 82], birds: [27, 66], hares: [38, 60], over: to }) }
  private intro() { const g = this.g, p = g.player; g.camYaw = p.yaw; g.cine(6.4, (_t, k, C) => { const e = k * k * (3 - 2 * k), a = p.yaw + .55 + e * 2.6, d = 2.6 + e * 1.8; C.pos.set(p.pos.x + Math.sin(a) * d, p.pos.y + .5 + e * .7, p.pos.z + Math.cos(a) * d); C.look.set(p.pos.x + Math.sin(p.yaw) * e * 1.2, p.pos.y + .85, p.pos.z + Math.cos(p.yaw) * e * 1.2); C.fov = 44 + e * 8 }, () => this.go('move')); g.say('狼群走散了', 3.6); if (g.coach.fresh('move') && !g.hud.root.classList.contains('simple')) g.tease() }
  private meet(id: string, next: () => void) {
    const g = this.g, m = this.mate(id), p0 = g.player.pos, a0 = Math.atan2(m.pos.x - p0.x, m.pos.z - p0.z); g.player.rig.speed = 0; m.place(p0.x + Math.sin(a0) * 2.75, p0.z + Math.cos(a0) * 2.75, a0 + Math.PI); m.rig.want.lie = 0; m.face(g.player.pos);   // 切鏡頭那一下把兩隻擺好：面對面，不疊在一起
    g.player.face(m.pos); g.player.rig.tailUp = .6; m.rig.want.shake = 1; g.sound.at('bark', m.pos, .4, 1.1); m.look(g.player.rig.headPos); g.sound.play('chime', .5); g.buzz(24)
    // 抖掉雪 → 走近、搖尾巴 → 鼻子碰鼻子 → 一起長嚎 → 頭像飛到畫面上
    const p = g.player, a = a0 + 1.5, t0 = id === 'frost' ? .15 : .8, orb = orbit(mid(m, p), a, a + .5, 3.2, 2.45, .72, 40); let s = 0, tn = 0; const gap = () => hyp(p.rig.mouth.x - m.rig.mouth.x, p.rig.mouth.z - m.rig.mouth.z)
    g.cine(id === 'frost' ? 1.65 : t0 + 4.5, (t, k, C) => {
      orb(t, k, C); p.look(m.rig.headPos); if (s < 3) m.look(p.rig.headPos)
      if (s === 0 && t > t0) { s = 1; m.rig.want.shake = 0; m.a.fur.u.uSnow.value = 0; m.rig.wag = p.rig.wag = .8 }
      if (s === 1) { const q = gap(), d = dist(m.pos, p.pos); m.face(p.pos); m.wantSpeed = q < .10 || d < 1.15 ? 0 : clamp(q * 3, .5, 2.2); if (q < .13 || d < 1.15 || t > t0 + 1.9) { s = 2; tn = t; m.wantSpeed = 0; m.rig.wag = p.rig.wag = 1; g.sound.at('pant', m.pos, .5, 1.15); g.timed('name', () => g.hud.pop(m.p.name)); g.buzz([18, 60, 18]) } }
      if (s === 2 && t > tn + .8) { s = 3; m.rig.wag = p.rig.wag = .35; p.howl(1.9); g.sound.howl(p, .7); m.howl(1.95); g.sound.howl(m, .55) }
    }, () => { m.here = true; m.rig.wag = p.rig.wag = 0; m.wantSpeed = 0; m.howlT = p.howlT = 0; m.a.fur.u.uSnow.value = 0; m.rig.want.shake = 0; p.look(null); p.rig.tailUp = 0; const h = g.proj(m.pos.x, m.pos.y + 1, m.pos.z), ids = ['frost', 'fir', 'iron'], n = ids.indexOf(id); g.timed('join', () => g.hud.join(ids.map((q, i) => (i <= n ? this.mate(q).p.color : null)), n, h.on ? h.x : VIEW.w / 2, h.on ? h.y : VIEW.h * .45)); if (id === 'iron') g.after(1.5, next); else next() })
  }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player; for (const m of g.mates) if (!m.here && !g.inCine) { m.wantSpeed = 0 }
    switch (this.step) {
      case 'move': { const m = this.mate('frost'); h.objective(''); h.hand('move'); g.goal = m.pos; if (this.st > 1 || dist(m.pos, p.pos) < 14) { this.go('come'); m.rig.want.lie = 0; m.a.fur.u.uSnow.value = 0; m.hail(p.pos) } break }
      case 'come': { const m = this.mate('frost'); const wait = g.guide?.waitingForMove ?? g.coach.owes('move'); h.objective('follow'); h.hand('move'); g.goal = m.pos; const d = m.go(p.pos, 10, wait ? 8.5 : 1.5); if (wait && d < 9.5) { m.face(p.pos); m.rig.wag = .7 } /* 還不會走：細雪停在前面等，讓玩家自己走過去 */ if (!wait && (d < 4.6 || (this.st > 6 && d < 14))) { this.go('meet'); g.goal = null; g.timed('checkpoint', () => g.checkpoint(1)); g.after(.15, () => g.timed('road', () => this.road('fir'))); this.meet('frost', () => { g.hud.unlock(['pause', 'scent', 'howl', 'pounce']); this.go('howl') }) } break }
      case 'howl': h.objective('howl'); h.hand('pounce'); break
      case 'answer': break
      case 'fir': { const m = this.mate('fir'); g.goal = m.pos; const d = dist(m.pos, p.pos); if (g.scentT > 0) this.nosed += dt; h.objective(d < 34 ? 'howl' : 'follow', '找黑杉'); h.hand(this.act() ? 'pounce' : this.st > 1 && (g.coach.owes('scent') || (d > 40 && this.nosed < .8 && this.st < 9)) ? 'scent' : ''); if (d < 8 && !g.inCine && p.howlT <= 0 && !g.coach.owes('scent')) this.found(0); break }
      case 'join': { const m = this.mate('fir'); h.objective('follow', '黑杉！'); h.hand(''); if (this.st > 2.6) { const d = m.go(p.pos, 11, 1.5); if (d < 4.6 || this.st > 8) { this.go('meet'); g.goal = null; g.after(.15, () => this.road('iron')); this.meet('fir', () => this.go('iron')) } } break }
      case 'iron': { const m = this.mate('iron'); g.goal = m.pos; const d = dist(m.pos, p.pos); if (this.st < .1) this.look0 = g.looked; h.objective('follow', '找鐵尾'); const eye = g.coach.owes('look'), run = g.coach.owes('dash'); h.hand(d < 40 && !eye && !run ? '' : this.st > 1 && (eye || (this.st < 6 && g.looked - this.look0 < h.lookDistance)) ? 'look' : g.sta > .5 && (this.st > 6 && this.st < 11 && g.sta > .9 || run) ? 'dash' : ''); if (!g.rivals.length && d < 74) this.spawnRivals(); if (d < 34 && !eye && !run) { this.go('rivals'); g.sound.mood('tense') } break }
      case 'rivals': { const m = this.mate('iron'); if (this.st < .1) this.how0 = g.howled; g.goal = dist(m.pos, p.pos) > 16 ? m.pos : null; let near = dist(p.pos, m.pos) < 24 ? 1 : 0; for (const q of g.mates) if (q.here && dist(q.pos, m.pos) < 24) near++; this.will = clamp(this.will - dt * (near >= 3 ? .028 : near >= 2 ? .015 : 0), g.howled > this.how0 || (this.st > 30 && !g.coach.owes('howl')) ? 0 : Math.min(this.will, .3), 1); /* 同伴會幫忙壓，但最後要你自己嚎一聲 */ h.bear('head', this.will, -1); h.objective('howl'); h.hand(this.act() ? 'pounce' : ''); if (this.will <= 0) { h.bear(null); g.rivals.forEach((r) => (r.leave = true)); g.sound.mood('calm'); g.sound.howl(p, .6); g.sound.play('chime', .4, .9); this.go('won'); g.after(9, () => { g.rivals.forEach((r) => r.remove()); g.rivals = [] }) } break }
      case 'won': h.objective('follow', '找鐵尾'); g.goal = this.mate('iron').pos; if (dist(this.mate('iron').pos, p.pos) < 6 && this.st > 1.5) { this.go('meet'); g.goal = null; g.wonChapter(); this.meet('iron', () => g.reward(0)) } break
    }
    for (const r of g.rivals) if (!r.gone) r.think(dt, { center: this.mate('iron').pos, player: p, will: this.will, onBite: () => { p.stun = .5; g.hit(.13, 'dodge') } })
  }
  private spawnRivals() { const g = this.g, i = IRON; for (const a of [0, 2.7]) { const r = new Rival(g.env, 1 + a * .02); r.place(i.x + Math.sin(a) * 6, i.z + Math.cos(a) * 6, a + 1.5); g.stage.scent.lay(r.trail!, [[i.x - 60, i.z - 40 + a * 9], [i.x - 30, i.z - 14], [i.x, i.z]], 140, 10); g.rivals.push(r) } const m = this.mate('iron'); m.rig.want.lie = 0; m.rig.want.crouch = .7 }
  /** 黑杉聽見了：回一聲，站起來會合 */
  private found(wait: number) { const g = this.g, m = this.mate('fir'); this.go('join'); g.goal = m.pos; g.checkpoint(2); g.after(wait, () => { m.rig.want.lie = 0; m.a.fur.u.uSnow.value = .3; m.howl(1.6); g.sound.howl(m, .7) }) }
  onHowl(near: number) {
    const g = this.g; if (this.step === 'howl') { this.go('answer'); g.hud.objective('ear'); g.after(2.6, () => { const m = this.mate('fir'); g.sound.play('howl3', .42, .88, -.6, 1500); g.goal = m.pos; const a = Math.atan2(m.pos.x - g.player.pos.x, m.pos.z - g.player.pos.z); g.stage.scent.lay(g.stage.scent.add('mate'), [[g.player.pos.x + Math.sin(a) * 5, g.player.pos.z + Math.cos(a) * 5], [m.pos.x, m.pos.z]], 120, 10); this.go('fir') }) }
    else if (this.firNear) this.found(1.3)
    else if (this.step === 'rivals') { this.will = clamp(this.will - (g.guide?.easy ? .55 : .10) - near * .11, 0, 1); g.shake = .2; g.rivals.forEach((r) => { r.stun = .5; r.rig.earBack = 1 }) }
  }
  onHit(c: Creature) { if (c instanceof Rival) this.will = clamp(this.will - .2, 0, 1) }
}

/** 二：第一次合作狩獵。獨立成類別，自由狩獵也用它 */
export class Hunt extends Mission {
  title = '第二章　落後的那一隻'; protected from: P2 = P('mateIron'); private obs = 0; private taught = 0; private lost = 0; private bayT = 0; protected free = false; protected home = P('meadow')
  start(_cp: number) {
    const g = this.g, i = this.from; if (this.T) { this.dress(this.T); g.team(g.crew(), i.x, i.z, Math.atan2(this.home.x - i.x, this.home.z - i.z)) } else { g.stage.sky.set('noon'); g.snowAmt = .22; g.sound.mood('calm'); g.team(['frost', 'fir', 'iron'], i.x + 4, i.z + 6, .1); g.wind.set(.7, 0, 2.7); g.hud.unlock(['pause', 'scent', 'howl', 'pounce', 'stalk', 'cmd']) }
    if(!this.free)g.stage.understory?.place('drift',g.player.pos,g.player.yaw,157)
    const H = (g.herd = new Herd(g.env, this.home, 8, 2)); H.onKick = (w, d) => g.onKick(w, d); H.onFlee = () => { g.sound.mood('hunt'); for (const d of H.members.slice(0, 4)) g.sound.at('snort', d.pos, .8); if (this.step === 'near' || this.step === 'observe') g.hud.cue(H.reason) }; H.onBay = (d) => { if (d.weak) { this.bayT = 0; g.hud.cue('round') } }
    for (const d of H.members.slice(0, 5)) { const a = rand(-6, 6); g.stage.scent.lay(d.trail!, this.T ? [[i.x + a, i.z + a], [(i.x + this.home.x) / 2 + a * 2, (i.z + this.home.z) / 2 - a], [d.pos.x, d.pos.z]] : [[i.x + 40 + a, i.z + 10], [i.x + 34 + a, i.z + 60], [this.home.x + 10 + a, this.home.z - 40], [d.pos.x, d.pos.z]], 160, 4) } this.go('near'); if (!this.free) { g.say('草原上，有鹿。', 3); g.wild.road(g.player.pos, this.home, { ice: [15], birds: [29] }) }
  }
  lead() { const g = this.g, T = g.herd && this.weak(); return this.step === 'near' ? g.herd!.center : /^(observe|flank|plan|drive|bay)$/.test(this.step) ? T!.pos : null }
  get gaze() { return true }
  get nosy() { return !!this.T || this.step === 'observe' }
  get feat() { return this.baySolid + this.obs * .5 | 0 }
  /** 鹿群走遠了、看不清楚 */ private gone = false
  get escort() { return this.step !== 'bay' && (this.step !== 'observe' || this.gone) } get pace() { return this.step === 'observe' ? 1.7 : 4.6 }
  wantsOrder(o: Order) {
    if (this.step === 'plan') {
      if (this.g.guide) return o === 'flank' || o === 'drive' && !this.g.coach.owes('flank')
      if (this.g.hud.asks) return super.wantsOrder(o)
      return o === 'flank' || (o === 'drive' && !this.g.coach.owes('flank'))
    }
    return (this.step === 'flank' || this.step === 'drive') && this.step === o
  }
  private weak(): Deer { return this.g.herd!.members.find((d) => d.weak)! }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, H = g.herd!; if (!H) return; const T = this.weak(), D = dist(H.center, p.pos), flee = H.state === 'flee'; const w = U.uWind.value, wl = hyp(w.x, w.z), dw = ((H.center.x - p.pos.x) * w.x + (H.center.z - p.pos.z) * w.z) / (D * wl); const down = dw > .45
    const range = g.has('nose') || g.keen ? 95 : 72, look = Math.abs(wrap(Math.atan2(T.pos.x - p.pos.x, T.pos.z - p.pos.z) - g.camYaw)) < .55; this.gone = !flee && (D >= range || (this.gone && D > range - 6)); this.still = D < range && look
    if (!T.known && D < range) { if ((g.has('nose') || g.keen) && g.scentT > .3) this.obs = 9; if (look) this.obs += dt * (g.scentT > 0 ? 2 : p.speed < 2 ? 1 : .4); T.a.fur.u.uMark.value = clamp(this.obs / 2.6, 0, .8); if (this.obs > 2.6) { g.note('old'); T.known = 1; g.target = T; g.sound.play('chime', .5) } }
    if (T.known) T.a.fur.u.uMark.value = .3 + U.uScent.value * .8; h.upwind(down && !flee && D < 110 && (this.step === 'near' || this.step === 'observe'))
    switch (this.step) {
      case 'near': g.goal = H.center; h.objective('elk'); if (D < Math.min(74, range - 3)) { this.go('observe'); g.note('elk') } break
      case 'observe': g.goal = this.st > 14 ? T.pos : H.center; h.objective('eye', '', Math.min(5, Math.floor(this.obs / .52)), 5); h.hand(!g.stalk && g.coach.owes('stalk') && D < range ? 'stalk' : flee ? '' : D >= range ? 'soft' : !g.stalk ? 'stalk' : !look ? 'look' : ''); if (T.known && !g.coach.owes('stalk')) this.go(this.free ? 'plan' : 'flank'); if (D > 95 && !flee) this.go('near'); break
      case 'flank': { const rd = g.mates.filter((m) => m.ready).length; h.objective('flank', '', rd, g.mates.length); h.hand(g.coach.owes('flank') || g.lastOrder !== 'flank' ? 'flank' : ''); if (!g.coach.owes('flank') && ((g.lastOrder === 'flank' && (rd >= 2 || this.st > (g.guide?1.1:26))) || flee)) this.go('drive'); break }
      case 'plan': h.objective('flank', '', g.mates.filter((m) => m.ready).length, g.mates.length); h.hand(g.coach.owes('flank') || (!g.lastOrder && !flee) ? 'flank' : this.st > 7 ? 'drive' : ''); if (!g.coach.owes('flank') && (flee || g.lastOrder === 'drive')) this.go('drive'); break
      case 'drive': h.objective('drive'); h.hand(g.coach.owes('drive') || (!flee && g.lastOrder !== 'drive') ? 'drive' : ''); g.goal = T.pos; if (T.atBay && !g.coach.owes('drive')) { this.go('bay'); break }
        this.lost = dist(T.pos, p.pos) > 95 ? this.lost + dt : 0; if (this.lost > 5 || (!flee && this.st > 12 && g.lastOrder !== 'drive' && D > 80)) { this.lost = 0; g.hud.cue('scent'); T.sta = Math.min(1, T.sta + .4); this.go('near'); g.mates.forEach((m) => m.command('follow')); g.lastOrder = null; g.sound.mood('calm') } break
      case 'bay': this.bayT += dt; g.goal = Math.abs(wrap(Math.atan2(p.pos.x - T.pos.x, p.pos.z - T.pos.z) - T.yaw)) < 1.2 ? { x: T.pos.x - Math.sin(T.yaw) * 3, z: T.pos.z - Math.cos(T.yaw) * 3 } : T.pos; h.objective('round'); h.hand(this.taught < 2 && g.sweet(T) ? 'pounce' : '')   // 站在正面會被踢：先指到牠後面，真的撲得中才教撲
        if (!T.atBay && T.alive && T.sta > .3) this.go('drive')   // 牠掙脫了：回去追
        break
    }
    if (T.alive && !g.coach.owes('stalk') && !g.coach.owes('flank') && !g.coach.owes('drive') && (T.hits >= 3 || (T.atBay && this.baySolid >= 2))) this.down(T)
  }
  private baySolid = 0; private still = false; get rest() { return this.step === 'observe' && this.still && this.g.stalk }
  onHit(c: Creature, good: boolean) { const T = this.weak(); if (c !== T || !good) return; this.taught = 2; if (T.atBay) { this.baySolid++; if (this.baySolid < 2) { T.rig.want.brace = 1; this.g.after(.5, () => (T.rig.want.brace = 0)); this.g.mates.forEach((m) => (m.tempo = 0)) } } else T.fallen = .7 }
  private down(T: Deer) {
    const g = this.g, H = g.herd!; T.alive = false; T.atBay = false; T.known = 0; T.a.fur.u.uMark.value = 0; T.rig.want.side = 1; H.active = false; g.target = null; g.hud.objective(''); g.goal = null; this.go('down'); g.ts = .45; g.sound.play('thump', .8, .7); g.stage.puffs.burst(T.pos, 40, 3, 1.5, .85); g.sound.mood('calm'); S.hunts++; if (this.T) g.clinch(); else { g.food = Math.min(1, g.food + .6); g.wonChapter() } for (const d of H.members) if (d.alive) { d.wantSpeed = 9 }
    const a = g.camYaw + Math.PI; g.cine(3.2, orbit(() => T.pos, a, a + .5, 5, 7.5, 1.3, 42), () => { g.ts = 1; void g.hud.fade(1, .6).then(() => this.feast(T)) })
  }
  private feast(T: Deer) {
    const g = this.g; g.stage.sky.set('dusk'); if (this.T) g.food = Math.min(1, g.food + .6); g.warmth = 1; g.hp = 1; const ring = [g.player, ...g.mates]; g.mates.forEach((m) => { m.order = 'follow'; m.here = false }); ring.forEach((w, i) => { const a = T.yaw + 1.4 + i * .95; w.place(T.pos.x + Math.sin(a) * 1.75, T.pos.z + Math.cos(a) * 1.75, a + Math.PI); w.pose({ feed: i === 2 ? 0 : .9, sit: i === 2 ? 1 : 0 }) }); for (const d of g.herd!.members) if (d.alive) { d.gone = true; d.a.visible = false; d.render(0) }
    void g.hud.fade(0, 1.4); if (!this.T) g.say('一點也不浪費', 4); const a = T.yaw - .9; g.cine(7.5, orbit(() => T.pos, a, a + .7, 4.6, 6.2, 1.15, 38, .5), () => { ring.forEach((w) => w.pose({})); g.mates.forEach((m) => (m.here = true)); if (this.T) { this.go('over'); void g.finish() } else g.reward(1) })
  }
}
/** 每日／自選的獵鹿 */
export class Elk extends Hunt { title = '合力獵鹿'; protected free = true; constructor(g: Game, T: Trip) { super(g); this.T = T; if (T.region === 'east') { this.home = { x: 152, z: 112 }; this.from = { x: 206, z: 232 } } else this.from = { x: -70, z: 120 } } }

/** 三：冰河 */
class River extends Mission {
  lead(){
    if(this.shieldingPup&&this.saver)return this.saver.pos
    if(this.step==='ice')return this.g.goal===this.path?this.path:this.bank
    return this.step==='climb'||this.step==='home'?this.denPoint:this.bank
  }
  get feat(){return this.step==='ice'?Math.floor((this.g.player.pos.x-this.bank.x)/5):0}
  private chill = false
  private bank = { x: riverX(CROSS_Z) - 24, z: CROSS_Z - 2 }
  private path = { x: 0, z: 0 }
  private denPoint = P('newDen')
  private shieldFrom: P2 | null = null
  get shieldingPup() { return this.chill && (this.step === 'walk' || this.step === 'climb') }
  title = '第三章　冰河'; private lag = 0; private saver: Pup | null = null; private gustT = 9; private fell = false; private first = true; private crossed = false; private aur = false
  start(cp: number) {
    const g = this.g, d = P('den'), n = P('newDen'); g.stage.sky.set('dusk'); g.wind.set(2.6, 0, -1.2); g.snowAmt = .32; g.sound.mood('calm'); const back = cp >= 1, over = cp >= 2; const x = over ? riverX(CROSS_Z) + 28 : back ? riverX(CROSS_Z) - 27 : d.x + 3, z = back ? CROSS_Z - 2 : d.z - 3; g.team(['frost', 'fir', 'iron'], x, z, Math.PI / 2 + .1); g.hud.unlock(['pause', 'scent', 'howl', 'pounce', 'stalk', 'cmd'])
    for (const [i, [nm, c, s]] of ([['小栗', 'pup', .60], ['小霧', 'pup', .55]] as const).entries()) { const p = new Pup(g.env, nm, c, s); p.place(x + 1.4 + i, z + 1.6 - i * 2.6, 1.2); if (i) p.a.fur.u.uBase.value.lerp(new THREE.Color('#8b8d92'), .55); g.pups.push(p) }
    g.stage.scent.lay(g.stage.scent.add('mate'), [[d.x + 10, d.z], [0, 332], [riverX(CROSS_Z), CROSS_Z], [110, 322], [n.x, n.z]], 260, 40); if (back) { this.go(over ? 'climb' : 'ice'); this.crossed = this.fell = over; g.stage.sky.set('night'); this.aur = true } else { this.go('intro'); const a = g.pups[0]; g.mates.forEach((m, i) => m.place(x - [2.6, 2.9, 4.6][i], z + [2.3, -2.5, .2][i], Math.PI / 2)); g.mates.forEach((m) => (m.here = false)); /* 家人站在主角後面，別擋鏡頭 */ g.cine(6, orbit(() => a.pos, 2.2, 1.2, 2.7, 3.6, .55, 40, .3), () => { g.mates.forEach((m) => (m.here = true)); this.go('walk') }); g.wild.road({ x, z }, { x: riverX(CROSS_Z) - 24, z: CROSS_Z - 2 }, { ice: [15, 40], birds: [27] }); g.say('舊巢塌了。', 2.6); g.after(3, () => g.say('新家在冰河對岸。', 3)) }
  }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, p = g.player, rx = riverX(CROSS_Z), n = this.denPoint
    let lag = 0
    for (const q of g.pups) lag = Math.max(lag, dist(q.pos, p.pos))
    this.lag = lag
    // 陣風
    if (this.step !== 'intro' && this.step !== 'home' && !g.inCine) { this.gustT -= dt; const on = this.gustT < 0; const over = p.pos.x > rx - 19 && p.pos.x < rx + 19; g.gust = clamp(g.gust + dt * (on && !over ? .6 : -.45), 0, 1); if (on && g.gust > .3 && this.first) { this.first = false; g.hud.cue('gust') } if (this.gustT < -7) this.gustT = rand(17, 24) }
    const windy = g.gust > .3; let cold: Pup | null = null; if (windy && !g.carrying) for (const q of g.pups) if (!q.safe && !q.carried && !q.saved && q.inWater <= 0 && (!cold || dist(q.pos, p.pos) < dist(cold.pos, p.pos))) cold = q
    // 對照頭狼起步的位置，幼狼自己跑近或別人擋風都不算。
    const pup = this.saver, from = this.shieldFrom
    if (windy && this.chill && pup && !g.guiding && (g.carrying === pup ||
      (from && pup.safe && dist(p.pos, pup.pos) < 2.6 && dist(from, pup.pos) >= 2.6))) g.coach.did('shield')
    if (!cold || cold !== pup || g.guiding) this.shieldFrom = null
    if (cold && !this.shieldFrom && !g.guiding && g.input.mag > .1 && p.stun <= 0 && !p.airborne) {
      const a = Math.atan2(cold.pos.x - p.pos.x, cold.pos.z - p.pos.z) - g.camYaw
      if (g.input.my * Math.cos(a) - g.input.mx * Math.sin(a) > .5) this.shieldFrom = { x: p.pos.x, z: p.pos.z }
    }
    this.chill = !!cold; this.saver = cold
    switch (this.step) {
      case 'walk': g.goal = cold ? cold.pos : this.bank; h.objective(cold ? 'gust' : 'home', cold ? '' : '搬家'); h.hand(this.act() ? 'pounce' : cold ? 'move' : '', g.coach.fresh('shield')); if (!cold && p.pos.x > rx - 27 && lag < 14) { this.go('ice'); g.checkpoint(1); g.stage.sky.set('night', 14) } break
      case 'ice': { g.goal = this.path; this.path.x = Math.min(p.pos.x + 12, rx + 26); this.path.z = riverDist(p.pos.x + 9, CROSS_Z) < 0 ? safePath(p.pos.x + 9) : CROSS_Z - 2; { const fast = g.stress > .3 || g.brittle > .18; h.objective(fast ? 'crack' : 'ice'); h.hand(fast || this.st < 5 || g.coach.owes('soft') ? 'soft' : '') }
        if (!this.fell && p.pos.x > rx + 3) { let q = g.pups[0]; for (const u of g.pups) if (u.pos.x < q.pos.x) q = u; if (riverDist(q.pos.x, q.pos.z) < -3) { this.fell = true; g.pupFall(q) } } if (p.pos.x > rx + 24 && !g.coach.owes('soft') && g.pups.every((q) => riverDist(q.pos.x, q.pos.z) > .5 || q.carried) && !g.pups.some((q) => q.inWater > 0)) { this.go('climb'); g.checkpoint(2); g.gust = 0; this.gustT = 14; this.crossed = true; g.say('一隻都沒少。', 3) } break }
      case 'climb': g.goal = cold ? cold.pos : n; h.objective(cold ? 'gust' : 'home', cold ? '' : '回新家'); h.hand(this.act() ? 'pounce' : cold ? 'move' : '', g.coach.fresh('shield')); if (!this.aur) { this.aur = true; g.stage.sky.set('night', 8) } if (!cold && dist(p.pos, n) < 11 && lag < 13) this.home(); break
    }
    if (this.step === 'ice' && g.stage.sky.name === 'night') this.aur = true
  }
  get pace() { return this.step === 'ice' ? 1.7 : 4.6 }
  /** 幼狼落後時，大按鈕就是「叫牠們過來」 */
  act(): Icon | null { const g = this.g; return /^(walk|climb)$/.test(this.step) && this.lag > 12 && g.gust < .3 && g.howlCd <= 0 && !g.carrying && !g.pups.some((q) => q.inWater > 0) ? 'howl' : null }
  onAct() { this.g.howl() }
  onHowl() { for (const q of this.g.pups) { q.play = 0; if (dist(q.pos, this.g.player.pos) > 6) this.g.after(.6, () => this.g.sound.at('pupcry', q.pos, .5, 1.2)) } }
  onPupFall(_q: Pup) { this.fell = true; this.g.sound.mood('tense') }
  marks() { const g = this.g; if (g.gust > .3) for (const q of g.pups) if (!q.safe && !q.carried && !q.saved && q.inWater <= 0) g.mark(q.pos, .95, '@cold', 'cold') }
  onGrab(q: Pup) { if (this.g.stage.sky.name !== '' && this.step === 'ice') this.g.sound.mood('calm'); q.cold = Math.max(q.cold, .25) }
  private home() {
    const g = this.g, n = P('newDen'); this.go('home'); g.wonChapter(); g.gust = 0; if (g.carrying) g.drop(); g.goal = null; g.hud.objective(''); g.wind.set(1, 0, .4); g.snowAmt = .12; void g.hud.fade(1, .6).then(() => { g.player.place(n.x, n.z, -1.25); g.mates.forEach((m, i) => { m.here = false; m.place(n.x + 2.2 - i * 2.5 + (i ? -.6 : 0), n.z - 1.3 - (i % 2) * 1.2, -1.5 + i * .22) }); g.pups.forEach((q, i) => { q.saved = true; q.place(n.x + .25 + i * .95, n.z + 1.15 + i * .1, -1.05 - i * .3); q.wantSpeed = 0; q.rig.want.sit = 1; q.play = 0 }); void g.hud.fade(0, 1.2); g.after(2.6, () => { g.player.howl(4.6); g.sound.howl(g.player, .9); g.mates.forEach((m, i) => g.after(1 + i * .6, () => { m.howl(3); g.sound.howl(m, .6) })); g.pups.forEach((q, i) => g.after(2.3 + i * .7, () => { q.rig.want.sit = 0; q.howl(1.8); g.sound.play('howl4', .35, 1.9 + i * .15) })) }); g.cine(11.5, (_t, k, C) => { const e = k * k * (3 - 2 * k), q = .85 - e * .5, D = 3.7 + e * 3.0; C.pos.set(n.x + Math.sin(q) * D, height(n.x, n.z) + .55 + e * .5, n.z + Math.cos(q) * D); C.look.set(n.x - .4, height(n.x, n.z) + .95 + e * 1.55, n.z); C.fov = 46 + e * 12 }, () => g.reward(2)) })
  }
}

/** 高潮：白色之夜，守住獵物 */
class WhiteNight extends Mission {
  title = '第四章　白色之夜'; private left = 1; private away = 0; private round = 0; private from = 0; private beat = 0; private omen: Tree[] = []; private side: 'left' | 'right' = 'right'; private rush = false; private mark: P2 | null = null; private helped = false; private kill!: Creature
  private dodging = false
  start(cp: number) {
    const g = this.g, k = P('kill'); g.stage.sky.set('storm'); g.wind.set(11, 0, 5); g.snowAmt = 1; g.sound.mood('storm'); this.from = this.open(); const fs = Math.sin(this.from), fc = Math.cos(this.from); g.team(['frost', 'fir', 'iron'], k.x - fs * 5 + fc * 1.3, k.z - fc * 5 - fs * 1.3, this.from); g.hud.unlock(['pause', 'scent', 'howl', 'pounce', 'stalk', 'cmd']); g.food = Math.min(g.food, .5)
    this.kill = new Creature(g.env, 'deer', 'deer'); this.kill.place(k.x, k.z, 1.2); this.kill.alive = false; this.kill.rig.want.side = 1; this.kill.ghost = true; g.extra.push(this.kill); this.round = cp; const b = (g.bear = new Bear(g.env, k)); b.hero = g.player; b.bluff = cp === 0; b.place(k.x + 60, k.z + 40, 0); b.resolve = [1, .66, .33][cp] ?? 1; (b as any).left = [.66, .33].slice(cp); b.a.visible = false
    b.onHit = (w) => { const a = b.yaw; w.shoveX = Math.sin(a) * 11; w.shoveZ = Math.cos(a) * 11; w.stun = w === g.player ? 1.1 : 2.4; g.sound.at('thump', w.pos, 1, .8); g.stage.puffs.burst(w.pos, 14, 2.6, .8, .7); if (w === g.player) g.hit(this.round ? .3 : .2, 'dodge'); else { g.sound.at('yelp', w.pos, .7); w.sta = Math.max(0, w.sta - .3) } }
    b.onRoar = () => { g.sound.at('roar', b.pos, 1, rand(.92, 1.05), 50); g.shake = Math.max(g.shake, .4) }; b.onNip = () => { g.stage.puffs.burst(b.pos, 5, 1.6, .7, .4) }; b.onLeave = (final) => this.leave(final)
    if (cp > 2) { this.go('won'); g.after(1.5, () => this.dawn()) } else if (cp === 0) { this.go('intro'); g.cine(4.6, orbit(() => this.kill.pos, this.from + Math.PI + 1, this.from + Math.PI + .42, 7.5, 5.4, 1.5, 42), () => this.wait(4.4, true)); g.say('守到天亮', 4) } else this.wait(4.4, true)
  }
  end() { U.uShake.value.z = 0; for (const b of U.uBare.value) b.z = 0; this.g.still = false }
  /** fresh：一開場就等在那裡，牠剛剛才來過，雪地上有一排大腳印往林子裡去，鏡頭也正對著那邊 */
  private wait(t: number, fresh = false) { this.go('wait'); this.away = this.g.guide?.easy?Math.min(7,t):t; this.beat = 0; for (const b of U.uBare.value) b.z = 0; const g = this.g, b = g.bear!, k = P('kill'); if (!fresh) this.from = this.open(); this.omens(); if (fresh) { g.camYaw = this.from; for (let i = 0; i < 44; i++) { const d = -9 + i * .82, w = 2.7 - clamp((d + 2) / 11, 0, 1) * 2.4 + Math.sin(d * .24) * .3 + (i % 2 ? .40 : -.40), s = Math.sin(this.from), c = Math.cos(this.from); g.stage.trail.stamp(k.x + s * d + c * w, k.z + c * d - s * w, this.from - (d > -2 && d < 9 ? .21 : 0) + (i % 2 ? .15 : -.15), .42, Print.Bear, 1) } } const x = k.x + Math.sin(this.from) * 46, z = k.z + Math.cos(this.from) * 46; b.trail!.pts.length = 0; b.place(x, z, 0); b.a.visible = false; b.away = true; g.stage.scent.lay(b.trail!, [[k.x + Math.sin(this.from + .5) * 72, k.z + Math.cos(this.from + .5) * 72], [x, z], [k.x + Math.sin(this.from) * 24, k.z + Math.cos(this.from) * 24]], 30, 1); g.checkpoint(this.round) }
  /** 牠走過來會擠到的樹：遠的先搖，一棵比一棵近 */
  private omens() { const F = this.g.stage.forest, k = P('kill'), s = Math.sin(this.from), c = Math.cos(this.from); this.omen = []; for (const d of [40, 33, 27]) { let best: Tree | null = null, bs = 15; for (const t of F.trees) { if (t.kind > 1 || t.h < 5 || this.omen.includes(t)) continue; const x = t.x - k.x, z = t.z - k.z, f = x * s + z * c, l = Math.abs(x * c - z * s), q = Math.abs(f - d) + l * .5 + (f < 19 || l > f * .5 ? 12 : 0); if (q < bs) { bs = q; best = t } } if (best) this.omen.push(best) } }
  private stir(t?: Tree) {
    if (!t) return; const g = this.g, n = this.beat; U.uShake.value.set(t.x, t.z, 1, 3.2); U.uBare.value[n - 1].set(t.x, t.z, .01, 0); for (let i = 0; i < 30; i++) { const u = rand(.12, .9), a = rand(6.28), r = t.h * .2 * (1 - u) + .3; g.stage.puffs.emit(t.x + Math.sin(a) * r, t.y + t.h * u, t.z + Math.cos(a) * r, rand(-.8, .8), rand(-1.2, -.2), rand(-.8, .8), rand(1.3, 2.4), .5, rand(1.3, 2.4), .95, 2.6) } if (n === 2) g.wild.startle(t.x, t.y + t.h * .7, t.z);
    g.sound.at('thump', t, .8 + n * .1, .55, 46); g.sound.at('deep' + (n % 2 + 1), t, .8, .6, 40); if (n === 2) { const m = g.pals[0]; if (m) g.sound.at('growl', m.pos, .55, 1.25) } if (n > 2) g.sound.at('snort', t, .8, .6, 40); g.shake = Math.max(g.shake, .16 + n * .1); g.buzz(12 + n * 9)
  }
  /** 灰熊從哪邊來：挑一個沒有樹擋住鏡頭、也沒有樹擋在牠和獵物之間的方向 */
  private open() {
    const F = this.g.stage.forest, k = P('kill'); let best = 0, bs = 1e9; const a0 = rand(6.28); for (let i = 0; i < 40; i++) { const a = a0 + i * .157, s = Math.sin(a), c = Math.cos(a), bx = k.x + s * 27, bz = k.z + c * 27, cx = bx - s * 6.5 + c * 1.6, cz = bz - c * 6.5 - s * 1.6; let n = F.between(k.x, k.z, bx, bz) * .5 + rand(.6), near = 0; for (const t of F.trees) { if (t.kind < 2 && t.h > 5) { const f = (t.x - k.x) * s + (t.z - k.z) * c, l = Math.abs((t.x - k.x) * c - (t.z - k.z) * s); if (f > 21 && f < 43 && l > 2.5 && l < f * .42) near++ } /* 兩旁要有幾棵樹可以搖 */ const d = hyp(t.x - cx, t.z - cz), e = hyp(t.x - bx, t.z - bz), r = t.kind < 2 ? t.h * .17 : .5; if (d < r + 1.2) n += 6; if (e < r + 1.6) n += 4; const f = hyp(t.x - (cx + bx) / 2, t.z - (cz + bz) / 2); if (f < r + 1.4) n += 3; if (Math.min(hyp(t.x - k.x + s * 5, t.z - k.z + c * 5), hyp(t.x - k.x + s * 9, t.z - k.z + c * 9)) < r + 1.5) n += 4 } for (const r of F.rocks) if (hyp(r.x - cx, r.z - cz) < r.r + 1 || hyp(r.x - bx, r.z - bz) < r.r + 1.5 || hyp(r.x - k.x + s * 5, r.z - k.z + c * 5) < r.r + 2 || hyp(r.x - k.x + s * 9, r.z - k.z + c * 9) < r.r + 1) n += 5; n -= Math.min(near, 5) * 1.6; if (n < bs) { bs = n; best = a } } return best
  }
  private leave(final: boolean) { const g = this.g; g.sound.at('roar', g.bear!.pos, .7, .85, 50); g.checkpoint(final ? 3 : this.round + 1); if (final) { this.go('won'); g.hud.bear(null); g.say('牠走了。', 3); g.after(6.5, () => this.dawn()) } else { this.round++; this.helped = false; this.go('retreat') } }
  /** 頭狼快撐不住了：家人衝上來把牠引開，每一輪一次 */
  private rescue() {
    const g = this.g, b = g.bear!, m = g.mates.filter((q) => q.alive).sort((u, v) => dist(u.pos, b.pos) - dist(v.pos, b.pos)); if (!m.length) return; this.helped = true; g.hp = Math.max(g.hp, .6); g.mates.forEach((q) => q.command('drive')); b.focus = m[0]; b.state = 'warn'; Object.assign(b, { t: 1.6, cd: 4 }); b.charging = false; b.daunt(.03)
    m.slice(0, 3).forEach((q, i) => g.after(i * .22, () => { g.sound.at('growl', q.pos, 1, 1.15 + i * .1); g.stage.puffs.burst(q.pos, 8, 1.8, .6, .6) })); g.hud.cue('drive', true); g.hud.sting(); g.buzz([20, 30, 40])
  }
  protected tick(dt: number) {
    const g = this.g, h = g.hud, b = g.bear!, k = P('kill'), p = g.player; if (!b) return; const D = dist(p.pos, k)
    for (const q of U.uBare.value) if (q.z > 0) q.z = Math.min(1, q.z + dt * 1.6)
    if (b.eating && this.step === 'fight') { this.left = clamp(this.left - dt * .024, g.guide?.easy ? .12 : 0, 1); if (this.left <= 0) g.fail('獵物被搶走了') }
    switch (this.step) {
      case 'wait': this.away -= dt; if (this.away > 9) { h.objective('flame'); if (g.warmth < .8 && !g.huddle && !g.stalk) h.hand('stalk'); else h.hand('') } else { h.hand(''); h.objective('bear'); const n = this.away < 1 ? 3 : this.away < 2.3 ? 2 : this.away < 3.6 ? 1 : 0, t = this.omen[Math.max(0, this.beat - 1)]; if (n > this.beat) { this.beat = n; this.stir(this.omen[n - 1]) } if (this.beat && t) p.look(new THREE.Vector3(t.x, t.y + 2.2, t.z)) } g.still = this.away < 6; h.bear(null); g.goal = D > 22 ? k : null   // 血條等牠露臉才亮；先聽到腳步、看到樹搖
        if (this.away <= 0) { p.look(null); g.still = false; const { a, R } = this.gate(); b.enter(k.x + Math.sin(a) * R, k.z + Math.cos(a) * R); b.a.visible = true; this.go('fight'); b.rise(2.2); b.onRoar?.(); g.stage.puffs.burst(b.pos, 26, 3, 1.2, .8); g.cine(this.round ? 2.4 : 3.6, (_t, q, C) => { C.pos.set(b.pos.x - Math.sin(a) * (7 - q * 1.5) + Math.cos(a) * 1.6, b.pos.y + .7, b.pos.z - Math.cos(a) * (7 - q * 1.5) - Math.sin(a) * 1.6); C.look.copy(b.pos); C.look.y += 1.25; C.fov = 42 }) } break
      case 'fight': {
        // 第一回合的佯衝要給玩家閃的機會，別讓同伴一口把警告轉走。
        if (g.guide && b.bluff && b.state==='warn' && dist(b.pos,p.pos)<12 && g.coach.owes('dodge')) b.focus=p
        const rush = b.focus === p && p.stun <= 0 && (b.charging || (b.state === 'warn' && (b as any).t < .5)); if (rush && !this.rush) this.side = g.evade(b.pos); this.rush = rush; if (rush) { if (!g.guiding && (g.input.mag > .3 || g.guide?.walk)) this.dodging = true; this.mark ||= { x: p.pos.x, z: p.pos.z } } else if (this.mark) { if (this.dodging && !g.guiding && p.stun <= 0 && dist(p.pos, this.mark) > 1.6) { g.coach.did('dodge'); g.hud.cue('dodge', true); g.hud.sting(); b.daunt(.02) } this.dodging = false; this.mark = null } /* 閃過了：給個勾，牠的氣勢也少一點 */   // 牠站起來快要衝了（或衝到一半改衝你）：往反方向閃，箭頭和手勢指同一邊
        if (g.guide && this.round===0 && g.coach.owes('dodge')) {
          if (this.st>=20 && this.st-dt<20) h.rehand()
          if (this.st>=23) g.coach.pass('dodge')
        }
        b.floor = this.round === 0 && g.coach.owes('dodge') ? .68 : 0   // 還沒自己閃過一次：誰咬牠都不會先走
        if (!this.helped && g.hp > 0 && g.hp < .34) this.rescue(); h.bear('bear', b.resolve, this.left); g.goal = rush ? null : D > 26 ? k : b.pos; h.objective(D > 26 ? 'meat' : 'bear', D > 26 ? '守住獵物' : '趕走牠'); h.hand(rush ? this.side : this.st > 9 && (this.st < 16 || g.coach.fresh('drive')) && this.round === 0 && (!g.lastOrder || g.lastOrder === 'follow') ? 'drive' : ''); break }
      case 'retreat': g.goal = D > 10 ? k : null; h.bear('bear', b.resolve, this.left); h.objective('meat', '守住獵物'); if (b.away) { b.a.visible = false; g.mates.forEach((m) => { m.command('follow') }); this.wait(g.guide ? 9 : 21) } break
      case 'won': h.objective('') ; break
    }
  }
  get guide() { return this.step === 'fight' || this.step === 'wait' } get rest() { return this.step === 'retreat' && !this.g.goal }
  lead() { const k = P('kill'); if(this.g.guide && this.step==='fight' && this.g.bear && !this.g.bear.away)return this.g.bear.pos; return this.step === 'wait' && this.away < 5 ? { x: k.x + Math.sin(this.from) * 27, z: k.z + Math.cos(this.from) * 27 } : this.g.goal || k }
  /** 牠出場的地方離獵物多遠：玩家自己往林子裡走過去了，牠就再退遠一點，不要一露臉就貼在面前 */
  private gate() {
    const g = this.g, F = g.stage.forest, k = P('kill'), p = g.player.pos, hard = (x: number, z: number, m: number) => F.trees.some((t) => hyp(t.x - x, t.z - z) < (t.kind < 2 ? t.h * .13 : .5) + m) || F.rocks.some((r) => hyp(r.x - x, r.z - z) < r.r + m); let best = { a: this.from, R: 27 }, far = 0
    for (let R = 27; R < 47; R += 2) for (const o of [0, .14, -.14, .28, -.28, .42, -.42]) { const a = this.from + o, s = Math.sin(a), c = Math.cos(a), x = k.x + s * R, z = k.z + c * R, d = hyp(x - p.x, z - p.z); if (d > far && (R === 27 && !o || !hard(x, z, 1.1) && !hard(x - s * 6.5 + c * 1.6, z - c * 6.5 - s * 1.6, .8))) { far = d; best = { a, R }; if (d > 24) return best } } return best
  }
  /** 離牠還遠：大按鈕就是嚎，嚇得住牠。牠還在林子裡、樹在搖的時候也行 */ act() { const b = this.g.bear, p = this.g.player; if (this.step === 'wait') return this.away < 6 && this.g.howlCd <= 0 ? 'howl' as const : null; return this.step === 'fight' && b && !b.away && !b.charging && this.g.howlCd <= 0 && dist(b.pos, p.pos) > 10 ? 'howl' as const : null }
  onAct() { this.g.howl() }
  /** 牠盯上你：警告；背對你而且夠近：撲 */
  marks() { const g = this.g, b = g.bear, p = g.player; if (!b || b.away || this.step !== 'fight') return; const d = dist(b.pos, p.pos), back = Math.abs(wrap(Math.atan2(p.pos.x - b.pos.x, p.pos.z - b.pos.z) - b.yaw)) > 1.4; if (b.state === 'warn' && b.focus === p) g.mark(b.pos, 3, '@warn', 'hot'); else if (g.sweet(b)) g.mark(b.pos, 3, '@pounce', 'go'); else if (b.charging && d < 16) g.mark(b.pos, 3, '@warn', 'hot'); else if (d < 11 && !back) g.mark(b.pos, 3, '@round', 'weak'); else if (d > 14) g.mark(b.pos, 3, '@bear', 'foe') }
  onHowl(near: number) { const g = this.g, b = g.bear!; if (this.step === 'wait' && this.away < 6) { b.resolve = Math.min(b.resolve, Math.max(b.resolve - .04, [.8, .45, .12][this.round] ?? .12)); g.hud.cue('howl', true); const t = this.omen[Math.max(0, this.beat - 1)]; if (t) g.after(.8, () => { if (this.step !== 'wait') return; U.uShake.value.set(t.x, t.z, 1, 3.2); g.sound.at('growl', t, .9, .55, 46) }); return } /* 牠聽到了：林子裡低吼一聲，出來時氣勢少一點 */ if (this.step === 'fight' && !b.away) { b.daunt(.03 + near * .02); g.hud.cue('howl', true); g.hud.sting(); if (b.state === 'eat') { b.state = 'warn'; (b as any).t = 1; b.focus = g.player } g.shake = .15 } }
  private dawn() {
    const g = this.g, k = P('kill'); g.goal = null; void g.hud.fade(1, 1.2, '#e9eff6').then(() => {
      g.stage.sky.set('dawn'); g.wind.set(1.4, 0, .6); g.snowAmt = .1; U.uFog.value.z = 0; g.sound.mood('calm'); g.warmth = 1; g.hp = 1; g.food = 1; S.done = S.den = true; g.note('dawn'); g.checkpoint(0, 4); g.bear?.remove(); g.bear = null; if(!g.guide)g.hud.show(false); const y = 1.35, q = new THREE.Vector3(k.x - 6, 0, k.z - 6); g.player.place(q.x, q.z, y); g.player.a.fur.u.uSnow.value = .5; g.mates.forEach((m, i) => { m.here = false; m.place(q.x - 1.8 - i * .6, q.z - 2.4 + i * 2.3, y + .1 * i); m.pose({ sit: i === 1 ? 1 : 0, lie: i === 2 ? 1 : 0 }) }); for (const [i, nm] of ['小栗', '小霧'].entries()) { const u = new Pup(g.env, nm, 'pup', .60 - i * .05); u.saved = true; if (i) u.a.fur.u.uBase.value.lerp(new THREE.Color('#8b8d92'), .55); u.place(q.x + 1.1 + i * .7, q.z + .9 - i * 1.7, y - .3); u.rig.want.sit = i ? 1 : 0; g.pups.push(u) }
      void g.hud.fade(0, 2.2, '#e9eff6'); g.say('天亮了。', 3); g.after(3.4, () => g.say('我們還在一起', 4)); g.after(5, () => { g.player.howl(5); g.sound.howl(g.player, .9); g.mates.forEach((m, i) => g.after(1.2 + i * .5, () => { m.pose({ sit: m.rig.want.sit }); m.howl(3.4); g.sound.howl(m, .6) })) })
      g.cine(g.guide?7.5:12.5, (_t, e, C) => { const s = e * e * (3 - 2 * e), a = y + .75 - s * .9, d = 4.2 + s * 6; q.y = height(q.x, q.z); C.pos.set(q.x + Math.sin(a) * d, q.y + .6 + s * 1.1, q.z + Math.cos(a) * d); C.look.set(q.x, q.y + .85 + s * .5, q.z); C.fov = 40 + s * 8 }, () => this.credits())
    })
  }
  private credits() { const g = this.g; g.state = 'end'; g.den.awards([true], () => void g.begin(3,0), true) }
}
export const MISSIONS: (new (g: Game) => Mission)[] = [Lost, Hunt, River, WhiteNight]
