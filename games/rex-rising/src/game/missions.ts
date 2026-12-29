import { openingModels } from '../core/opening'
import * as THREE from 'three'
import { G, clamp, lerp, smooth, wrap, TAU } from '../core/g'
import { ground, LM } from '../world/terrain'
import { Cancel, STAGE, DINOS, type Game, type Stage } from './game'
import { ICON } from '../ui/hud'
import type { Actor } from './actor'
import * as B from './brains'
import { save, putSave, loadSave, meet, formOf, win, visitor, LOOT, settle } from './save'
import { PLAIN } from '../world/south'
import { buzz } from '../core/haptic'
import { playMarch } from './march'
import { playWatch, denHatchling } from './watch'
import { playBay } from './bay'
import { playCrown } from './crown'
import { TREK, TREK_NAMES } from './trek'
export { save, putSave, loadSave }
const [NX, NZ] = LM.nest, [EX, EZ] = LM.eggs, [MX, MZ] = LM.mother, [DX, DZ] = LM.meadow, [AX, AZ] = LM.arena, [KX, KZ] = LM.ankyFlat
export const CP_NAMES = ['破殼', '偷蛋', '回到媽媽身邊', '追逐', '第一次狩獵', '回到出生地', '繞過三支角', '尾錘', '爭奪領地', '霸主', ...TREK_NAMES, '爭食', '王者之爭', '大河口', '鱷灣', '火山大遷徙', '守住巢地', '風雨中的巢']
/** 選單上放短名字，一眼找得到 */
export const CP_SHORT: Record<number, string> = { 2: '找媽媽', 4: '初獵', 5: '回家', 6: '三角龍', 7: '甲龍', 8: '爭地盤', 13: '巨龍' }
/** 只用暴龍的回聲不等其他物種下載 */
export const needs = (cp: number) => cp === 0 ? openingModels : cp === 1 ? ['rex_baby','edmonto'] : cp === 2 ? ['rex_adult','rex_baby','raptor'] :
  cp === 3 ? ['rex_juv','raptor'] : cp === 4 ? ['rex_juv','edmonto','trike'] :
  cp === 5 ? ['rex_adult','raptor'] : cp === 6 ? ['rex_adult','trike','edmonto'] :
  cp === 7 ? ['rex_adult','anky','edmonto'] : cp === 8 ? ['rex_adult','raptor','edmonto'] :
  cp === 9 ? ['rex_adult','rex_baby','edmonto','raptor','trike','anky'] :
  cp === 10 ? ['rex_adult','rex_baby','edmonto','croc'] : cp === 11 ? ['rex_adult','rex_baby','edmonto'] :
  cp === 12 ? ['rex_adult','trike','edmonto'] : cp === 13 ? ['rex_adult','rex_baby','titan','edmonto'] :
  cp === 14 ? ['rex_adult','rex_baby','rex_juv','croc'] :
  cp === 21 ? ['rex_adult','rex_baby','raptor'] : cp === 22 ? ['rex_adult','rex_baby','trike'] :
  cp === 15 || cp === 16 ? ['rex_adult', 'rex_juv'] : cp === 20 ? ['rex_adult', 'rex_juv', 'edmonto', 'trike'] : cp === 18 ? ['rex_adult'] : cp === 19 ? ['rex_adult', 'croc'] : cp === 17 ? ['rex_adult', 'rex_baby', 'trike'] : DINOS
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3()
export class Missions {
  cp = 0; elapsed = 0; /** 這趟是從破殼一路玩下來的，才拿來比最佳時間 */ ranked = false; /** 每日狩獵進行中時，重來交給它 */ redo: (() => void) | null = null; onFail?: () => void; private token = 0
  constructor(public g: Game) { g.onDeath = () => { g.later(1.7, () => g.hud.fade(1, 0.5)); g.hud.pop('again'); g.later(2.4, () => this.redo ? this.redo() : void this.run(this.cp)) } }
  /** 停掉正在跑的故事 */
  halt() { this.token++; this.g.reset(); this.redo = null }
  private async downloaded(w: Promise<unknown>, tk: number) {
    try { await w } finally {
      // 成功進場、失敗回巢都要等遊戲恢復。換場時 reset 會取消等待。
      if (tk !== this.token) throw new Cancel()
      if (this.g.paused) await this.g.until(() => !this.g.paused)
      if (tk !== this.token) throw new Cancel()
    }
  }
  // 故事與戰利品一起落盤。空間不足時保留原進度，讓玩家選重試或回巢。
  async checkpoint(change: () => void) {
    const g = this.g, tk = this.token, valid = () => tk === this.token
    for (;;) {
      const ok = await settle(commit => {
        const { cp, el, done, best, far, hatched, rv, h } = save
        const relic = { ...h.relic }, count = h.nw.length
        change()
        if (commit()) return true
        Object.assign(save,{ cp, el, done, best, far, hatched, rv })
        h.relic = relic; h.nw.length = count
        return false
      },valid,g)
      if (!valid()) throw new Cancel()
      if (g.paused) await g.until(() => !g.paused)
      if (ok) return
      if (ok === null) { this.onEnd?.(); throw new Cancel() }
      g.hud.card('<h2>無法存檔</h2><div><button id="retrySave">重試</button><button id="leaveSave" class="b2">回巢</button></div>')
      let choice = ''
      document.getElementById('retrySave')!.onclick = () => { choice = 'retry' }
      document.getElementById('leaveSave')!.onclick = () => { choice = 'home' }
      await g.until(() => !!choice)
      g.hud.card(null)
      if (choice === 'home') { this.onEnd?.(); throw new Cancel() }
    }
  }
  async run(from: number, reuseNest = false) {
    const g = this.g, tk = ++this.token
    const opening = reuseNest && !from && !save.hatched && !g.playing && !!this.egg && g.actors.length === 2 && g.actors.some(a => a.name === 'mom')
    if (opening) { g.cancel(); g.coach.reset(); g.input.reset(true) } else g.reset(); this.redo = null; g.weather.set('clear', true); this.cp = from; let cont = false
    try { for (let i = from; i < this.list.length; i++) { this.cp = i; const advance = i > save.cp, timed = this.ranked && i >= save.cp && !save.done
      if (!cont && (advance || timed)) {
        // 直接進入已解鎖篇章時，續玩依舊由成就和各章存點決定。
        if (advance) save.cp = i
        if (timed) save.el = Math.round(this.elapsed)
        void putSave()
      }
      for (const [q, at] of [['raptor', 0], ['edmonto', 1], ['rex', 2], ['trike', 4], ['anky', 7]] as const) if (i >= at) meet(q); const w = g.arrive(needs(i)); if (w) { await this.downloaded(w, tk); if (tk !== this.token) return } g.chapter = i
      // 下一站只預取會登場的物種，第一關的迅猛龍等玩家能動再抓。
      if (i > 0 && i < 13) void g.need?.(needs(i+1))?.catch(()=>{})
      g.onDeath && (g.playing = true)
      await this.list[i](cont || i === 0 && opening)
      cont = true
      if (tk !== this.token) return
      if (i+1 > save.cp || LOOT[i]) {
        g.lock = true
        await this.checkpoint(() => {
          if (LOOT[i]) win(LOOT[i])
          if (i+1 > save.cp) {
            save.cp = i+1
            if (this.ranked && !save.done) save.el = Math.round(this.elapsed)
          }
        })
        if (tk !== this.token) return
      }
    } } catch (e) { if (e instanceof Cancel || tk !== this.token) return; /* 檔案拿不到：回到首頁，不把人留在走不下去的畫面 */ console.error(e); this.onFail?.() }
  }
  /** 標題畫面：媽媽守著搖晃的蛋 */
  title(home = true, den = false) {
    const g = this.g; g.reset(); if (home) this.token++; g.playing = false; if (!den) { g.sky.set('dawn'); g.fx.mood('dawn') } const p = g.setStage('baby', NX, NZ, 0.9); p.hidden = true; p.d.visible = false; p.ghost = true; p.data.auto = true
    const mom = g.spawn('rex', 1.0, NX + 4.9, NZ - 2.6, -1.18, den && save.tut?.['crown:17'] ? { mark: [1, 0.56, 0.08] } : den && save.tut?.['crown:16'] ? { tint: [1.22, 1.03, 0.79] } : {}); mom.name = 'mom'; mom.target.lower = mom.rig.pose.lower = 1; mom.target.eat = mom.rig.pose.eat = 0.5; mom.brain = (a) => { a.stop(); a.rig.lookYaw = Math.sin(a.t * 0.3) * 0.22; a.target.eat = 0.5 + Math.sin(a.t * 0.42) * 0.09; a.target.jaw = 0.12 + 0.1 * Math.sin(a.t * 0.9) }
    const mine = !den && (save.hatched || save.cp > 0); if (den || mine) { if (mine) this.eggs(true); else this.clearEggs(); const F = save.h.fam, f = mine ? { i: save.cp > 2 ? 1 : 0, S: save.cp > 2 ? 0.27 : 0.165, f: { kind: (save.cp > 2 ? 'juv' : 'baby') as 'juv' | 'baby' } } : formOf(F.age), S = f.S; (mine ? ['me'] : F.names).forEach((n, i) => { const big = f.i > 1, x = NX + (mine ? (save.cp > 2 ? 2.9 : 2.3) : big ? (i ? -1.6 : -5.6 - S * 2) : i ? 0.75 + S * 1.4 : -0.35 - S * 3.2), z = NZ + (mine ? (save.cp > 2 ? 0.9 : 1.7) : big ? (i ? -5.4 - S * 5 : -3.2 - S * 3) : i ? 1.75 + S * 4.2 : 1.35 + S * 4.5), q = g.spawn(f.f.kind === 'juv' && !g.assets.rex_juv ? 'baby' : f.f.kind, S * (i ? 0.92 : 1), x, z, mine ? -0.75 : i ? 0.2 : 0.75, { tint: mine ? [1, 1, 1] : i ? [1.08, 0.94, 0.80] : [0.92, 0.98, 1.0] }); q.name = n; q.solid = false; q.data.kid = i; let m = 3 + i * 3, w = 0; q.brain = (a, dt) => { a.stop(); m -= dt; if (m <= 0) { w = Math.floor(Math.random() * 4); m = 3 + Math.random() * 4; if (w === 1) { a.target.jaw = 0.8; g.later(0.45, () => { a.target.jaw = 0 }) } } a.target.crouch = f.i === 0 && w === 2 ? 0.7 : 0; a.target.eat = w === 3 ? 0.6 : 0; a.rig.lookYaw = Math.sin(a.t * 0.5 + i * 2) * 0.7; a.rig.lookPitch = w === 0 ? -0.18 : 0; if (w === 2) a.wantYaw += Math.sin(a.t * 0.6) * dt * 0.3 } }) } else this.eggs(); if (den) this.guest(); let k = 0; g.tick = (dt) => { k += dt; const w = Math.max(0, Math.sin(k * 0.9)) ** 8 * Math.sin(k * 23) * 0.10; if (this.egg) this.egg.rotation.z = 0.18 + w }
    if (den && save.tut?.['watch:21']) denHatchling(g, NX, NZ)
    // 有家以後鏡頭抬高一點：看得到巢、孩子和巢邊擺的戰利品；平板比較方，就退遠一點
    const up = den || mine; g.cine = (t, pos, look) => { const q = 0.30 + Math.sin(t * 0.09) * 0.10, d = up ? 7.4 * clamp(1.9 / g.cam.aspect, 1, 1.45) : 6.6; pos.set(NX + Math.sin(q) * d, ground(NX, NZ) + (up ? 1.75 : 0.8), NZ + Math.cos(q) * d); look.set(NX + (up ? 0.6 : 0.9), ground(NX, NZ) + (up ? 1.5 : 1.95), NZ - 1.4); return 52 }; g.cineT = 0; p.data.hideMe = true
  }
  /** 走完大遷徙以後：離巢的孩子輪流回來探望；成家越久，帶回來的小傢伙越多 */
  private guest() { const g = this.g, v = visitor(); if (!v) return; const x = NX - 6.2, z = NZ - 11, a = g.spawn('rex', 0.86, x, z, 0.75, { tint: [1.16, 1.02, 0.86] }); a.solid = false; a.name = v.n; a.brain = (q) => { q.stop(); q.rig.lookYaw = Math.sin(q.t * 0.35) * 0.6; q.target.jaw = 0.1 + 0.1 * Math.sin(q.t * 0.8) }; for (let i = 0; i < Math.max(0, (v.k ?? 0) - 1); i++) { const b = g.spawn('baby', 0.17, x + 2.6 + i * 1.7, z + 3.6 - i * 0.9, 0.5 + i, { tint: i ? [1.1, 0.96, 0.82] : [1, 1, 1] }); b.solid = false; b.brain = (q) => { q.stop(); q.wantYaw = 0.6 + Math.sin(q.t * 0.5 + i * 2) * 0.8; q.target.jaw = Math.max(0, Math.sin(q.t * 1.7 + i)) ** 8 * 0.8 } } }
  private egg!: THREE.Object3D; private eggObjs: THREE.Object3D[] = []
  clearEggs() { for (const e of this.eggObjs) e.removeFromParent(); this.eggObjs = [] }
  eggs(broken = false) { this.clearEggs(); const g = this.g, P = [[0, 0.12, 0.25], [0.56, 0.06, 0.23], [0.42, -0.42, 0.24], [-0.02, -0.52, 0.235], [0.98, 0.46, 0.225]]; P.forEach(([x, z, s], i) => { const e = g.props.egg(NX + x, NZ + z, s, 0.5, broken && i === 0); this.eggObjs.push(e.m); if (!i) this.egg = e.m }) }
  /** 已經破殼過：不再重看一次，直接從巢邊接著走 */
  private async outside() { const g = this.g; g.reset(); this.setup(false, 'baby', NX + 3.3, NZ - 0.3, 1.7, 0, 'dawn'); this.eggs(true); const mom = g.spawn('rex', 1.0, NX + 17, NZ - 8, 2.0); mom.name = 'mom'; mom.brain = B.walkTo(NX + 52, NZ - 26, mom.walk * 1.35); await this.trek(mom) }
  /** 滾出來的一顆蛋：走到旁邊就能咬，回傳吃掉了沒有；steer 是鏡頭慢慢帶過去的速度 */
  private stray(x: number, z: number) {
    const g = this.g, e = g.props.egg(x, z, 0.17, 0.6); this.eggObjs.push(e.m); const o = { x, z, eaten: false, m: e.m, eat: () => { o.eaten = true; g.audio.play('crack', { vol: 0.9, rate: 1.15 }); g.later(0.3, () => { const k = g.props.egg(o.x, o.z, 0.17, 0.7, true); o.m.removeFromParent(); this.eggObjs.push(k.m); g.fx.spark(o.x, ground(o.x, o.z) + 0.2, o.z, 0.2, [0.9, 0.75, 0.45], 12) }); g.addGrow(0.15) },
      steer: (dt: number, k = 1.6) => { const p = g.player; if (p.sp > 0.2 || g.idle > 0.6) g.cy += wrap(Math.atan2(o.x - p.x, o.z - p.z) - g.cy) * (1 - Math.exp(-dt * k)) } }; return o
  }
  /** 找不到就讓蛋自己滾過來 */
  private roll(o: { x: number; z: number; m: THREE.Object3D }, dt: number) { const p = this.g.player, d = Math.hypot(p.x - o.x, p.z - o.z); if (d < 0.8) return; const v = Math.min(3.2, 0.8 + d * 0.4) * dt, ax = (p.x - o.x) / d, az = (p.z - o.z) / d; o.x += ax * v; o.z += az * v; o.m.position.set(o.x, ground(o.x, o.z) + 0.09, o.z); o.m.rotateOnWorldAxis(V1.set(az, 0, -ax), v / 0.1) }
  /** 離巢 → 第一次躲藏 */
  private async trek(mom: Actor) {
      const g = this.g, p = g.player; this.goal('去找媽媽', { x: EX, z: EZ + 9, near: 4 }); const sx = p.x, sz = p.z; g.snacks = 0; g.bug.off()
      await g.until(() => g.coach.done('move') && Math.hypot(p.x - sx, p.z - sz) > 2.2); void this.at(() => mom.dist(p) > 70, () => g.remove(mom))
    // 一出巢就有東西咬：蜻蜓飛到嘴邊停著，手指點在咬合鈕上；咬到了才輪到躲藏
      g.bug.off(); while (!g.snacks) { if (!g.bug.on) g.treat(900); await g.until(() => g.bug.on || g.snacks > 0); await g.until(() => g.snacks > 0 || !g.bug.on) } /* 飛走了就再來一隻：一定要自己咬到 */
    // 巢外九公尺有一顆滾出來的蛋：鏡頭慢慢帶過去，咬開它
      if (Math.hypot(EX - p.x, EZ - p.z) > 20) { const ea = Math.atan2(EX - p.x, EZ - p.z), e = this.stray(p.x + Math.sin(ea) * 9, p.z + Math.cos(ea) * 9), te = g.time; let lt = te; this.goal('', { x: e.x, z: e.z, near: 1, h: 0.6, icon: 'eat' }); try { while (!e.eaten) { await this.frame(); const dt = g.time - lt, d = Math.hypot(e.x - p.x, e.z - p.z); lt = g.time; e.steer(dt); if (g.time - te > 4) this.roll(e, dt); if (g.objective) { g.objective.x = e.x; g.objective.z = e.z } g.eatable = d < 1.3 ? { x: e.x, z: e.z, r: 1.3, fn: e.eat } : null } } finally { g.eatable = null } this.goal('去找媽媽', { x: EX, z: EZ + 9, near: 4 }); if (e.eaten) await g.wait(0.8) }
    // 第一次躲藏：一隻迅猛龍經過。最近的蕨叢發亮，靠近就會被帶進去；拖越久帶得越遠，第一次一定躲得成
      const th = g.time; await g.until(() => Math.hypot(p.x - NX, p.z - NZ) > 13 && !g.bug.on || g.time - th > 5); const own = this.token, download = g.need(['raptor']); if (download) await this.downloaded(download, own); /* 下載途中回巢或重來了：這一段作廢 */ if (own !== this.token) throw new Cancel(); const a = Math.atan2(EX - p.x, EZ - p.z), r = g.spawn('raptor', 0.24, p.x + Math.sin(a + 0.25) * 14, p.z + Math.cos(a + 0.25) * 14, a + Math.PI); let N = this.cover(p.x, p.z); g.nook = { ...N, pull: 3, grab: 16, hold: 2.6, in: false }; const o = { x: N.x, z: N.z, near: 0.2, h: 0.85, icon: 'hid' }
      let st = 0, tt = 0, w = 0; const side = Math.random() < 0.5 ? -1 : 1; r.data.keep = true; r.brain = (q, dt) => { tt += dt; w += dt; if (st > 0 && g.nook?.in) g.cy += wrap(p.to(q) - g.cy) * (1 - Math.exp(-dt * 1.7)); const n = g.nook ?? N, d = q.dist(p); if (st === 0) { const b = Math.atan2(q.x - p.x, q.z - p.z) + Math.sin(tt * 0.45) * 0.5, D = Math.max(7.5, 13 - tt * 0.6); q.go(p.x + Math.sin(b) * D, p.z + Math.cos(b) * D, q.walk * 0.85); if (d < D + 1) q.face(p); q.rig.lookYaw = Math.sin(q.t * 1.3) * 0.7; B.spot.v = g.hidden ? 0 : clamp(0.24 + (15 - d) * 0.03, 0, 0.5) } else if (st === 1) { const b = Math.atan2(q.x - n.x, q.z - n.z), X = n.x + Math.sin(b) * 3.3, Z = n.z + Math.cos(b) * 3.3, e = Math.hypot(X - q.x, Z - q.z); q.go(X, Z, Math.min(q.walk * 2.7, 0.5 + e * 1.3)); q.solid = false; if (e < 0.6 || w > 6) { st = 2; w = 0; g.audio.play('chatter', { x: q.x, z: q.z, vol: 1, ref: 8 }) } } else if (st === 2) { q.stop(); q.wantYaw = Math.atan2(n.x - q.x, n.z - q.z) + 0.3 * side; q.rig.lookYaw = Math.sin(w * 3.4) * 0.8; q.target.lower = 0.5; if (w > 1.9) { st = 3; q.target.lower = 0; q.rig.lookYaw = 0 } } else { const b = Math.atan2(q.x - n.x, q.z - n.z) + side * 0.35; q.go(q.x + Math.sin(b) * 12, q.z + Math.cos(b) * 12, q.walk * 2.2) } }
      g.audio.play('chatter', { x: r.x, z: r.z, vol: 1, ref: 14 }); g.slow(0.35, 1.0); this.goal('躲起來', o); g.objective = o; const T0 = g.time; let nx = 0
      const tk = g.tick; void tk; this.watch(); const wt = g.tick!; g.tick = (dt) => { wt(dt); const n = g.nook; if (n?.in && st && st < 3) n.hold = 0.25; if (!n || n.in || st) return; const t = g.time - T0; if (t < 1.4 || g.idle > 0.3) g.cy += wrap(Math.atan2(n.x - p.x, n.z - p.z) - g.cy) * (1 - Math.exp(-dt * (t < 1.4 ? 9 : 2.2))); n.pull = t > 3 ? 40 : 3 + t * 0.8; n.grab = 40; if ((nx -= dt) <= 0) { nx = 0.5; const c = this.cover(p.x, p.z); if (Math.hypot(c.x - p.x, c.z - p.z) < Math.hypot(n.x - p.x, n.z - p.z) - 2) { n.x = o.x = c.x; n.z = o.z = c.z; N = c } } }
      await g.until(() => !!g.nook?.in); st = 1; w = 0; g.objective = null; g.audio.play('rustle', { vol: 0.8 }); g.fx.leaves(N.x, ground(N.x, N.z) + 0.3, N.z, 1.1, 14); await g.wait(0.35); g.hud.pop('hid', 'good'); g.audio.play('win', { vol: 0.35 }); g.addGrow(0.1)
      await g.until(() => st === 3 && (r.dist(p) > 8.5 || w > 3.2) || !g.nook?.in && st > 1); if (st < 3) st = 3; g.nook = null; g.tick = null; g.hud.eye(0); g.hud.hid(false); void this.at(() => r.dist(p) > 34, () => g.remove(r))
  }
  // ---- 小工具
  setup(cont: boolean, s: Stage, x: number, z: number, yaw: number, grow: number, mood: string) {
    const g = this.g; if (cont && g.stage === s && g.player) { g.input.reset(true); g.coach.reset(); for (const a of [...g.actors]) if (a !== g.player && !a.data.keep) g.remove(a); g.hud.eye(0); g.hud.hid(false); g.tick = null; g.nook = null; g.objective = null; g.eatable = null; g.focus = null; g.onCatch = undefined; g.onSkill = undefined; g.zoomTo = 1; g.hp = Math.max(g.hp, 0.7) }
    else { if (g.player) g.reset(); this.clearEggs(); [x, z] = this.clear(x, z, yaw, s); g.setStage(s, x, z, yaw, grow); g.sky.set(mood); g.fx.mood(mood); g.hud.fade(0, 0.9) } g.playing = true; g.lock = false; g.hud.show(true)
    G.uWind.value.z = mood === 'erupt' ? 0.8 : s === 'baby' ? 0.3 : 0.42; const lp = mood === 'erupt' ? 'm_boss' : s === 'baby' ? 'm_dawn' : s === 'juv' ? 'm_hunt' : 'm_hunt'; g.audio.loop('music', lp, s === 'baby' ? 0.55 : 0.5); g.audio.loop('amb', mood === 'erupt' || mood === 'dusk' ? 'amb_ash' : 'amb_forest', 0.5); return g.player
  }
  goal(t: string, o: { x: number; z: number; near?: number; h?: number; a?: Actor; icon?: string } | null) { const g = this.g; g.hud.objective(t, !!t || !!o); return g.objective = o ? { near: 3, ...o } : null }
  /** 換場時一起收走的東西 */
  keepEggs(l: THREE.Object3D[]) { this.eggObjs.push(...l) }
  /** 大結局：一張卡，然後回巢 */ onEnd?: () => void
  async farewell() {
    const g = this.g, cp = this.cp
    g.hud.show(false); g.hud.result(3,'nextTrek','againTrek')
    let choice = ''
    document.getElementById('fin')!.onclick = () => { choice = 'home' }
    document.getElementById('againTrek')!.onclick = () => { choice = 'replay' }
    document.getElementById('nextTrek')!.onclick = () => { choice = 'next' }
    await g.until(() => !!choice || g.input.keyAct())
    g.hud.card(null); g.hud.cine(false)
    if (choice === 'home') this.onEnd?.()
    else void this.run(choice === 'replay' ? cp : cp+1)
    throw new Cancel()
  }
  /** 技能鈕亮著，等玩家自己按 */ async teach(done: () => boolean) { const p = this.g.player; p.data.skillGlow = true; try { await this.g.until(done) } finally { p.data.skillGlow = false } }
  near(x: number, z: number, r: number) { const p = this.g.player; return Math.hypot(p.x - x, p.z - z) < r }
  /** 成長過場：畫面暗下、字卡、換成下一個體型 */
  async grow(name: string, icon: string) {
    const g = this.g; g.lock = true; g.invuln = 99; g.hud.cine(true); g.audio.loop('music', null, 0, 1.5); await g.wait(0.6); g.hud.fade(1, 1.1); await g.wait(1.2); g.hud.show(false); g.audio.play('grow', { vol: 0.9 }); g.hud.card(`<h2>${name}</h2><div class="un">${ICON[icon]}</div>`); await g.wait(1.8); g.hud.card(null); await g.wait(0.5); g.hud.cine(false)
  }
  say(t: string, s = 4) { this.g.hud.caption(t, s); void this.g.audio.say(t) }
  // ---- 十個檢查點
  list: ((cont: boolean) => Promise<void>)[] = [
    // 0 破殼：點一下破殼 → 拖曳走出巢
    async (opening) => {
      if (save.hatched) return this.outside(); const g = this.g; g.hud.fade(0, 0.8); if (!opening) { g.sky.set('dawn'); g.fx.mood('dawn'); g.audio.loop('music', 'm_dawn', 0.5); g.audio.loop('amb', 'amb_forest', 0.55); this.title(false) } g.playing = true; g.lock = true; g.hud.show(true); g.hud.bare(true)
      const mom = g.actors.find((a) => a.name === 'mom')!, p = g.player; const c0 = { p: 0, k: 0, f: 0, s: 0, fk: 0, sk: 0 }; let shake = 0, taps = 0; const chips: { m: THREE.Mesh; v: number[]; w: number }[] = []; g.tick = (dt) => { for (const c of chips) { if (c.v[1] < -90) continue; c.v[1] -= dt * 7; c.m.position.x += c.v[0] * dt; c.m.position.y += c.v[1] * dt; c.m.position.z += c.v[2] * dt; c.m.rotation.x += c.w * dt; c.m.rotation.y += c.w * 0.6 * dt; const y = ground(c.m.position.x, c.m.position.z) + 0.03; if (c.m.position.y < y) { c.m.position.y = y; c.m.rotation.x = c.w > 0 ? 1.4 : 1.8; c.v[1] = -99 } } shake = Math.max(0, shake - dt * 1.6); this.egg.rotation.z = 0.18 + Math.sin(g.time * 34) * 0.16 * shake; this.egg.rotation.x = Math.cos(g.time * 27) * 0.12 * shake; c0.k = Math.min(1, c0.k + dt * 2.8); c0.p += (taps / 3 - c0.p) * Math.min(1, dt * 7); c0.fk = clamp(c0.fk + dt * c0.f / 0.45); c0.sk = clamp(c0.sk + dt * c0.s / .52) }
      const from = new THREE.Vector3().copy(g.cam.position); g.cineT = 0; g.cine = (t, pos, look) => { const k = smooth(0, 1, c0.k), gy = ground(NX, NZ); pos.set(lerp(from.x, NX - 0.62, k), lerp(from.y, gy + 0.55, k), lerp(from.z, NZ + 1.72, k)); look.set(lerp(NX + 0.9, NX + 0.12, k), gy + lerp(1.95, 0.50, k), lerp(NZ - 1.4, NZ - 0.1, k)); pos.lerp(look, c0.p * 0.42); pos.x += Math.sin(t * 0.7) * 0.035 * k; pos.y += Math.sin(t * 1.1) * 0.018 * k; look.x = lerp(look.x, NX, c0.p); let fv = lerp(52, 46, k) - c0.p * 4
        // 正面低角度看牠鑽出來 → 繞到側面，讓牠和低下頭的母龍同框對看
        const f = smooth(0, 1, c0.fk), q = smooth(0, 1, c0.sk); if (f) { V1.set(lerp(NX + 0.12, NX - 1.12, q), gy + lerp(0.40, 0.52, q), lerp(NZ + 0.94, NZ - 0.34, q)); V2.set(lerp(NX - 0.02, NX + 0.06, q), gy + lerp(0.40, 0.70, q), lerp(NZ, NZ - 0.80, q)); pos.lerp(V1, f); look.lerp(V2, f); fv = lerp(fv, lerp(44, 60, q), f) } return fv }
      g.later(0.9, () => { if (!taps) { shake = 0.8; g.audio.play('crack', { vol: 0.4, rate: 0.75 }); g.audio.play('chirp1', { vol: 0.22, rate: 0.8 }) } }); g.coach.ask = { op: 'hatch', v: new THREE.Vector3(NX, ground(NX, NZ) + 0.36, NZ) }; g.input.enabled = true
      // 一次敲開，保留碎殼動畫
      g.noSkip = true; g.input.take(); g.tapped = false; const egg = this.egg as THREE.Mesh; g.props.crackEgg(egg, 0, new THREE.Vector3(NX - 0.62, ground(NX, NZ) + 0.6, NZ + 1.72))
      {
        for (;;) { const t0 = g.time; await g.until(() => g.tapped || g.time - t0 > 2.6); if (g.tapped) break; shake = 0.75; g.audio.play('crack', { vol: 0.3, rate: 0.75 }) } g.tapped = false; taps = 3; mom.brain = null; mom.target.eat = 1; mom.target.lower = 1; shake = 1 + taps * 0.25; g.props.crackEgg(egg, taps, new THREE.Vector3(NX - 0.62, ground(NX, NZ) + 0.6, NZ + 1.72)); g.audio.play('crack', { vol: 0.9, rate: 0.9 + taps * 0.12 }); if (taps > 1) g.audio.play('chirp1', { vol: 0.35 + taps * 0.1, rate: 0.9 }); const y = ground(NX, NZ)
        for (let i = 0; i < 2 + taps * 2; i++) { const m = g.props.chip(0.10 + Math.random() * 0.13), a = -0.35 + (Math.random() - 0.5) * 2.4, v = 0.5 + Math.random() * 0.7; m.position.set(NX + Math.sin(a) * 0.1, y + 0.34 + Math.random() * 0.12, NZ + Math.cos(a) * 0.1); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); chips.push({ m, v: [Math.sin(a) * v, 1.0 + Math.random() * 1.0, Math.cos(a) * v], w: (Math.random() - 0.5) * 16 }); this.eggObjs.push(m) }
        g.fx.dust(NX, NZ, 0.35, 5, 0.35); g.fx.spark(NX, y + 0.45, NZ, 0.22, [0.9, 0.8, 0.62], 7); g.addShake(0.34); buzz(taps > 2 ? 'medium' : 'light'); await g.wait(taps > 2 ? 0.24 : 0.14)
      }
      g.noSkip = false; g.coach.learn('hatch'); g.coach.ask = null; g.hud.ctx('crack','破殼',false,false); this.eggs(true); for (const c of chips) { g.props.group.add(c.m); this.eggObjs.push(c.m) } g.hud.bare(false); g.hud.cine(true); c0.f = 1; g.audio.play('chirp2', { vol: 0.8 }); g.audio.play('crack', { vol: 1, rate: 0.8 }); g.fx.dust(NX, NZ, 0.4, 5, 0.4); g.fx.spark(NX, ground(NX, NZ) + 0.4, NZ + 0.1, 0.3, [0.92, 0.86, 0.7], 16); p.d.visible = true; p.data.hideMe = false; p.place(NX, NZ - 0.12, 0.05); p.target.crouch = 1; p.rig.lookPitch = 0.4;
      // 敲蛋本身不會略過演出。黑邊出現後，第一次觸碰就直接交還搖桿。
      const start = g.time
      await g.until(() => {
        const t = g.time - start
        p.target.crouch = Math.max(0, 1 - t * 4)
        p.target.shake = t < .38 ? .9 : 0
        p.target.jaw = t > .22 && t < .58 ? .8 : 0
        if (t > .32) { c0.s = 1; p.rig.lookPitch = -.6 }
        return g.ff || t >= 1.05
      })
      g.ff = g.tapped = false
      p.target.crouch = p.target.jaw = p.target.shake = p.rig.lookYaw = p.rig.lookPitch = 0
      p.wantYaw = 1.7; mom.target.eat = mom.target.lower = 0; mom.wantYaw = 2
      mom.brain = B.walkTo(NX + 52, NZ - 26, mom.walk * 1.35)
      g.cy = 1.7; g.snapCam(); g.cine = null; g.hud.cine(false); p.ghost = false; p.data.auto = false; await this.checkpoint(() => { save.hatched = true }); g.lock = false; await this.trek(mom)
    },
    // 1 偷蛋
    async (cont) => {
      const g = this.g, p = this.setup(cont, 'baby', EX - 18, EZ + 10, 1.95, 0.1, 'dawn'); const m = g.spawn('edmonto', 1.0, EX + 6, EZ + 2, 2.2); m.brain = B.guardNest(EX, EZ, 6.4); const es: { m: THREE.Object3D; x: number; z: number; eaten: boolean }[] = []; for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + 0.3, r = i % 2 ? 0.95 : 0.55; es.push(g.props.egg(EX + Math.cos(a) * r, EZ + Math.sin(a) * r, 0.15, 0.6)) }
      // 一顆滾出來的蛋就在前面十公尺：先嘗到甜頭，再去巢裡冒險。前幾秒鏡頭會慢慢轉向它
      const ea = Math.atan2(EX - p.x, EZ - p.z), ed = Math.hypot(EX - p.x, EZ - p.z); if (ed > 15) { es.push(g.props.egg(p.x + Math.sin(ea) * 10, p.z + Math.cos(ea) * 10, 0.17, 0.6)) } const stray = ed > 15 ? es[7] : null, t0 = g.time; this.eggObjs.push(...es.map((e) => e.m))
      let n = 0; g.hud.pips(0, 3, 'egg'); this.goal('偷蛋', { x: stray?.x ?? EX, z: stray?.z ?? EZ, near: 0.7, h: 0.8, icon: 'eat' }); this.watch()
      try { let chosen: typeof es[number] | undefined, lt = g.time, lastEgg: typeof es[number] | undefined; while (n < 3) { await this.frame(); const dt = g.time - lt; lt = g.time; let e = es[0], best = Infinity
        for (const q of es) if (!q.eaten) { const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < best) { best = d; e = q } }
        if (chosen !== e) { chosen = e; this.goal('', {x:e.x,z:e.z,near:.7,h:.8,icon:'eat'}) }
        const R = e === stray ? 1.3 : 0.75, dx = e.x - p.x, dz = e.z - p.z; if (g.objective) { /* 標記停在最近的那顆蛋上 */ g.objective.x = e.x; g.objective.z = e.z; g.objective.near = 0.7 } if (e === stray && g.time - t0 < 14 && (p.sp > 0.2 || g.idle > 0.6)) g.cy += wrap(Math.atan2(dx, dz) - g.cy) * (1 - Math.exp(-dt * 1.6)); if (e === stray && g.time - t0 > 5) this.roll(e, dt); const near = Math.hypot(dx, dz) < R
        if (near && e === lastEgg && g.eatable) { g.eatable.x = e.x; g.eatable.z = e.z; continue }
        lastEgg = near ? e : undefined
        g.eatable = near ? { x: e.x, z: e.z, r: R, fn: () => { e.eaten = true; g.audio.play('crack', { vol: 0.8, rate: 1.2 }); g.later(0.3, () => { const k = g.props.egg(e.x, e.z, 0.15, 0.7, true); e.m.removeFromParent(); this.eggObjs.push(k.m); g.fx.spark(e.x, ground(e.x, e.z) + 0.2, e.z, 0.16, [0.9, 0.75, 0.45], 6) }); n++; g.addGrow(0.22); g.hud.pips(n, 3, 'egg') } } : null } } finally { g.eatable = null }
      g.audio.play('win', { vol: 0.6 }); m.brain = null; m.target.eat = 0.6; await g.wait(0.6); const s = m; m.brain = B.graze(EX, EZ, 7); void s
    },
    // 2 穿過迅猛龍的地盤，回到媽媽身邊
    async (cont) => {
      const g = this.g, p = this.setup(cont, 'baby', EX + 2, EZ - 3, 1.7, 0.76, 'dawn'); this.goal('回媽媽身邊', { x: MX, z: MZ, near: 6, h: 2.4, icon: 'duo' })
      const mom = g.spawn('rex', 1.0, MX + 2, MZ, -1.3); mom.name = 'mom'; mom.brain = (a) => { a.stop(); a.target.eat = 0.3 + 0.2 * Math.sin(a.t * 0.4); a.rig.lookYaw = Math.sin(a.t * 0.5) * 0.7 }
      const ln = (t: number, o: number) => [lerp(EX, MX, t) + o * 0.1, lerp(EZ, MZ, t) + o]; const r1 = g.spawn('raptor', 0.25, ...(ln(0.27, 6) as [number, number]), 2), r2 = g.spawn('raptor', 0.23, ...(ln(0.52, -7) as [number, number]), 0), r3 = g.spawn('raptor', 0.24, ...(ln(0.72, 8) as [number, number]), 3)
      r1.brain = B.patrol([ln(0.27, 8), ln(0.24, -7), ln(0.38, -2)]); r2.brain = B.patrol([ln(0.5, -8), ln(0.56, 7), ln(0.45, 6)]); r3.brain = B.patrol([ln(0.72, 9), ln(0.7, -5), ln(0.78, -9), ln(0.8, 3)]); this.watch()
      // 光路持續顯示，玩家不用額外按嗅聞。
      await g.until(() => this.near(MX, MZ, 7.5)); g.objective = null; g.hud.objective(''); g.hud.eye(0); g.hud.hid(false); g.lock = true; g.invuln = 99; g.hud.cine(true); mom.brain = (a) => { a.stop(); a.face(p) }; mom.target.eat = 0
      const chase = [r1, r2, r3].sort((a, b) => a.dist(p) - b.dist(p))[0]; const a0 = Math.atan2(p.x - mom.x, p.z - mom.z); for (const [i, r] of [chase, r1 === chase ? r2 : r1].entries()) { r.place(p.x + Math.sin(a0 + 0.35 - i * 0.7) * 6.2, p.z + Math.cos(a0 + 0.35 - i * 0.7) * 6.2, a0 + Math.PI); r.brain = B.walkTo(p.x + Math.sin(a0 + 0.4 - i * 0.8) * 2.7, p.z + Math.cos(a0 + 0.4 - i * 0.8) * 2.7, 1.9) } B.spot.v = 0; g.tick = null; g.audio.play('screech', { vol: 0.7 })
      const px = p.x, pz = p.z; g.cineT = 0; g.cine = (t, pos, look) => { const k = smooth(0.3, 3.0, t), b = a0 + 1.25, d = lerp(2.6, 7.4, k); pos.set(px + Math.sin(b) * d, ground(px, pz) + lerp(0.5, 0.9, k), pz + Math.cos(b) * d); look.set(lerp(px, mom.x, 0.3 * k), ground(px, pz) + lerp(0.4, 2.3, k), lerp(pz, mom.z, 0.3 * k)); return 58 }
      p.wantYaw = a0; await g.wait(2.0); mom.go(p.x, p.z, mom.walk * 0.4); await g.wait(0.5); mom.roar(3.0, 'roar_mom', 1); mom.brain = (a) => { a.stop(); a.face(chase) }; g.addShake(0.95); g.roarWave(mom, 0); await g.wait(0.5); for (const r of [r1, r2, r3]) r.brain = (a) => { const y = Math.atan2(a.x - px, a.z - pz); a.go(a.x + Math.sin(y) * 9, a.z + Math.cos(y) * 9, 5.5) }; g.audio.play('screech', { vol: 0.9, rate: 1.2 }); await g.wait(2.4); mom.brain = null; mom.stop(); mom.target.lower = 0.8; mom.target.eat = 0.62; p.wantYaw = p.to(mom); p.target.jaw = 0.8; g.audio.play('chirp1', { vol: 0.9 }); await g.wait(1.8); p.target.jaw = 0
      await this.grow('少年', 'pounce')
    },
    // 3 少年：追小時候追你的迅猛龍
    async (cont) => {
      const g = this.g, p = this.setup(false, 'juv', 63, 51, 0.05, 0.0, 'day'); void cont; this.say('換你追了'); /* 媽媽身邊的蕨叢空地，幾乎沒有樹：看得到獵物，也不會卡住 */ const hx = 65, hz = 75, ps = [[-0.35, 9.5], [0.5, 17], [-0.75, 22], [0.05, 27]].map(([q, d], i) => { const a = g.spawn('raptor', 0.27 - i * 0.012, p.x + Math.sin(p.yaw + q) * d, p.z + Math.cos(p.yaw + q) * d, p.yaw + 1.2 + i * 2); a.brain = B.prey(hx, hz, 22); a.data.prey = true; a.solid = false; return a })
      // 只追一隻：先站在前面叫一聲再跑給你追；快撲到時急轉彎，再跳過倒木，第三次才追上。其他三隻一哄而散
      const lead = ps[0]; let n = 0; const step = (k: number) => { if (k <= n) return; n = k; g.addGrow(0.15); g.hud.pips(n, 3); if (n < 3) g.audio.play('screech', { x: lead.x, z: lead.z, vol: 0.9, rate: 1.25 }) }
      lead.brain = B.tricky({ hx, hz, R: 26, logs: g.props.logs.filter((l) => Math.hypot(l.x - hx, l.z - hz) < 22), onTrick: step, onCaught: () => { lead.dead = true; lead.brain = null; lead.stop(); lead.target.fall = 1; step(3); g.onCatch?.(lead); g.audio.play('screech', { x: lead.x, z: lead.z, vol: 0.5, rate: 0.8 }) } }); lead.state = 'wait'; lead.t = 0
      for (const [i, a] of ps.slice(1).entries()) { const y = p.yaw + [0.95, -1.05, 0.5][i]; let w = 0.9 + i * 0.25; a.brain = (q, dt) => { if ((w -= dt) > 0) { q.face(p); return } q.go(q.x + Math.sin(y) * 8, q.z + Math.cos(y) * 8, p.run * 1.25); if (q.dist(p) > 52) g.remove(q) } }
      g.hud.pips(0, 3); this.goal('追迅猛龍', { x: 0, z: 0, near: 9, h: 1.3, a: lead }); g.tick = (dt) => { /* 推著走時鏡頭慢慢轉向牠 */ if (!lead.dead) g.aim(lead, dt, 2.1) }
      await g.until(() => n >= 3); g.audio.play('win', { vol: 0.7 }); g.tick = null; g.objective = null; await g.wait(0.9); void 0
    },
    // 4 第一次獨立狩獵
    async (cont) => {
      const g = this.g, p = this.setup(cont, 'juv', DX - 34, DZ - 38, 0.7, 0.45, 'day'), cx = DX, cz = DZ; const H: Actor[] = []; for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.4, r = 9 + (i % 3) * 7, h = g.spawn('edmonto', [1.05, 0.98, 0.9, 1.0, 0.7, 0.62, 0.95][i], cx + Math.cos(a) * r, cz + Math.sin(a) * r, a * 2); h.data.o = (i % 4) * 4 - 6; h.brain = B.herd(cx, cz, 34, h.x, h.z, 1); H.push(h) }
      // 落單的一隻就在前面吃草，跑近了也沒發現：第一次撲一定撲得到，咬到才開始逃
      // 接著上一關玩過來時放在畫面剛好看不到的側邊，鏡頭轉過去才看見，不會憑空冒出來
      const t1 = Math.atan2(cx - p.x, cz - p.z), w1 = wrap(t1 - g.cy), ta = cont && Math.abs(w1) < 1.15 ? g.cy + (w1 < 0 ? -1.15 : 1.15) : t1, td = cont ? 14 : 12, [tx, tz] = this.clear(p.x + Math.sin(ta) * td, p.z + Math.cos(ta) * td, ta, 'juv'); const t = g.spawn('edmonto', 0.78, tx, tz, ta + 0.5, { tint: [1.18, 0.98, 0.76] }); t.max = t.hp = 6; t.data.kicks = true; t.data.deaf = true; t.data.o = -9; const flee = B.herd(cx, cz, 34, tx, tz, 0.69), calm = B.graze(tx, tz, 3), h0 = g.time; let bump = 0; t.brain = (a, dt) => { if (!a.data.deaf) return flee(a, dt); const d = a.dist(p); /* 一直頂著牠卻沒咬：先比一下咬合鈕，再不咬牠就嚇到，帶著整群跑 */ if (a.gap(p.x, p.z) < p.S * 1.6) { bump += dt; if (bump > (g.coach.known('bite') ? 3.2 : 8)) { a.data.deaf = false; a.data.alarm = true; return } } /* 四秒還沒靠近，牠就邊吃邊晃過來；鏡頭也慢慢轉向牠 */ if (g.time - h0 > 4 && d > 7) { a.target.eat = 0.5; a.go(p.x, p.z, a.walk * 1.1) } else calm(a, dt); if (d > 4 && (p.sp > 0.3 || g.idle > 0.6)) g.cy += wrap(p.to(a) - g.cy) * (1 - Math.exp(-dt * 1.5)) }; t.solid = true
      const tr = g.spawn('trike', 1.0, cx + 16, cz + 14, 3); tr.brain = B.charger({ hp: 99, dmg: 0.25, R: 22, guard: { x: cx + 12, z: cz + 12, r: 30 }, every: 4.5 })
      const name = '落單的鴨嘴龍'; let down = false; t.onBite = (z) => { if (t.dead) return null; const jump = !!p.data.pt; p.data.pt = null; t.hp -= jump ? 2 : 1; g.hud.boss(name, t.hp / t.max); g.audio.play('honk', { x: t.x, z: t.z, vol: 0.8, rate: 0.9 }); if (t.data.deaf) t.data.deaf = false; if (t.state === 'idle') { t.data.alarm = true } if (t.hp <= 0) { t.dead = true; down = true; t.brain = null; t.stop(); t.threat(null); t.target.pitch = 0; t.target.fall = 1 } void z; return jump ? 'crit' : 'hit' }
      this.goal('第一次狩獵', { x: 0, z: 0, near: 8, h: 4.6, a: t }); void this.at(() => t.dist(p) < 26, () => g.hud.boss(name, t.hp / t.max))
      await g.until(() => down); g.hud.boss(null); g.slow(0.25, 0.9); g.addShake(0.5); g.audio.play('thud', { vol: 1, rate: 0.6 }); g.fx.dust(t.x, t.z, 3, 12, 0.6); g.audio.play('win'); for (const h of H) { h.data.alarm = true } tr.brain = B.graze(cx + 30, cz + 26, 8); tr.threat(null); tr.solid = true; g.hud.pop('claw', 'good')
      let b = 0; this.goal('', { x: t.x, z: t.z, near: 5, h: 2.5 }); g.hud.pips(0, 3, 'eat'); g.coach.urge(6); g.eatable = { x: t.x, z: t.z, r: 2.6, fn: () => { b++; g.hud.pips(b, 3, 'eat'); g.addGrow(0.2); g.hp = Math.min(1, g.hp + 0.4) } }; await g.until(() => b >= 3); g.eatable = null; await g.wait(0.9); await this.grow('成年', 'roar')
    },
    // 5 回到出生地：同一片蕨叢，現在只到腳踝
    async (cont) => {
      const g = this.g, p = this.setup(false, 'adult', NX + 52, NZ - 4, -1.45, 0, 'day'); void cont; this.eggs(); this.say('森林變小了', 4.5); const L: Actor[] = []; let gone = 0; const add = (n: number, d0: number) => { for (let i = 0; i < n; i++) { const q = d0 + (i / n) * TAU, a = g.spawn('raptor', 0.25 + (i % 3) * 0.015, NX + Math.cos(q) * 4.5, NZ + Math.sin(q) * 4.5, q); a.solid = false; a.data.dir = i % 2 ? 1 : -1; a.brain = B.pest({ cx: NX, cz: NZ, away: () => gone++ }); L.push(a) } }
      add(5, 0); this.goal('回巢', { x: NX, z: NZ, near: 9, h: 3 }); g.skillMax = 7; /* 吼得到牠們了，吼叫鈕才亮 */ g.tick = () => { p.data.skillGlow = false; for (const a of g.actors) if (a.kind === 'raptor' && !a.dead && a.state !== 'out' && a.dist(p) < 31) { p.data.skillGlow = true; break } }
      await g.until(() => this.near(NX, NZ, 23)); this.goal('', { x: NX, z: NZ, near: 12, h: 3 }); await g.until(() => gone >= 5); g.addGrow(0.12); await g.wait(1.6)
      for (let i = 0; i < 4; i++) { const q = 2.2 + i * 0.5, a = g.spawn('raptor', 0.27, NX + Math.cos(q) * 34, NZ + Math.sin(q) * 34, q + 3); a.solid = false; a.data.dir = i % 2 ? 1 : -1; a.brain = B.pest({ cx: NX, cz: NZ, away: () => gone++ }) } g.audio.play('screech', { vol: 0.8 }); await g.until(() => gone >= 9); g.tick = null; p.data.skillGlow = false; g.skillMax = 9; g.audio.play('win', { vol: 0.7 }); g.objective = null; g.hud.objective(''); await g.wait(2.6); await this.cut()
    },
    // 6 三角龍：不要正面
    async (cont) => {
      const g = this.g, p = this.setup(false, 'adult', DX - 44, DZ - 30, 0.95, 0.2, 'day'); void cont; const t = g.spawn('trike', 1.12, DX, DZ, -2.2); let down = false; const mates = [[24, 16], [32, 6], [28, 28]].map(([x, z], i) => { const a = g.spawn('trike', [1.0, 0.92, 0.55][i], DX + x, DZ + z, i * 2 + 1); a.brain = B.graze(a.x, a.z, 6); return a }); const ed = [[-6, 46], [4, 52], [-16, 56]].map(([x, z]) => { const a = g.spawn('edmonto', 0.95, DX + x, DZ + z, x); a.brain = B.herd(DX, DZ + 30, 40, a.x, a.z); return a }); void mates; void ed
      t.brain = B.charger({ hp: 9, dmg: 0.24, R: 28, every: 1.4, onHp: (f) => g.hud.boss('三角龍首領', f), onDown: () => { down = true } }); this.goal('三角龍', { x: 0, z: 0, near: 14, h: 5, a: t }); await g.until(() => t.dist(p) < 33); g.focus = t; g.hud.boss('三角龍首領', 1)
      await g.until(() => down); await this.yields(t, 'bellow'); g.addGrow(0.25); await g.wait(2.8); await this.cut()
    },
    // 7 甲龍
    async (cont) => {
      const g = this.g, p = this.setup(false, 'adult', KX - 7, KZ - 42, 0.165, 0.5, 'dusk'); void cont; const t = g.spawn('anky', 1.2, KX, KZ, 0.6); let down = false; t.brain = B.clubber({ hp: 12, dmg: 0.28, onHp: (f) => g.hud.boss('甲龍', f), onDown: () => { down = true } }); this.goal('甲龍', { x: 0, z: 0, near: 13, h: 3.4, a: t }); for (let i = 0; i < 4; i++) { const a = this.snack('edmonto', 0.62 + (i % 3) * 0.08, KX - 26 - i * 6, KZ - 27 + (i % 2) * 4 - i, 1.5, B.walkTo(KX + 130, KZ - 10 + i * 8, 6.2 + (i % 2) * 0.5, (q) => g.later(0, () => g.remove(q)))); a.sp = 5 }
      // 一開場就有小鴨嘴龍從旁邊竄過去，在前面跑給你追；靠近甲龍牠就溜了
      const S = Math.sin(g.cy), C = Math.cos(g.cy), sn = this.snack('edmonto', 0.46, p.x + S * 2 - C * 12, p.z + C * 2 + S * 12, g.cy + 0.5, B.lure({ hx: (p.x + KX) / 2, hz: (p.z + KZ) / 2, R: 34, k: 0.85, snd: 'honk', side: -0.6, ahead: 6, rate: 1.4, tire: 4 })); sn.sp = 5; g.later(0.5, () => g.audio.play('honk', { x: sn.x, z: sn.z, vol: 0.9, ref: 18, rate: 1.4 }))
      await g.until(() => t.dist(p) < 26); if (!sn.dead) sn.brain = B.walkTo(KX + 120, KZ - 60, sn.run, (a) => g.later(0, () => g.remove(a))); g.focus = t; g.hud.boss('甲龍', 1); await g.until(() => down); await this.yields(t, 'bellow'); g.addGrow(0.25); await g.wait(1.4); await this.cut()
    },
    // 8 決戰
    async (cont) => {
      const g = this.g, p = this.setup(false, 'adult', AX + 58, AZ + 20, -1.9, 0.75, 'dusk'); void cont; const r = g.spawn('rex', 1.05, AX - 6, AZ - 4, 1.2, { tint: [0.80, 0.74, 0.70], mark: [0.60, 0.08, 0.05] }); r.name = 'rival'; let down = false, fire = false; const nm = '老暴龍'; r.brain = (a) => { a.stop(); a.rig.lookYaw = Math.sin(a.t * 0.5) * 0.5 }
      this.goal('老霸主', { x: 0, z: 0, near: 16, h: 6.5, a: r })
      // 開場：火山一震，地面朝腳邊裂過來，一群動物迎面逃命；順口咬到就補體力
      const S = Math.sin(g.cy), C = Math.cos(g.cy), at = (f: number, s: number) => [p.x + S * f + C * s, p.z + C * f - S * s] as const, fl: Actor[] = []
      ;[[34, -6, 0], [40, 7, 0], [46, -10, 1], [38, 12, 1], [52, 4.5, 0], [44, -15, 0], [50, 10, 1], [58, -7, 0]].forEach(([f, s, k], i) => { const [x, z] = at(f, s), [tx, tz] = at(-90, s * 1.5); fl.push(this.snack(k ? 'raptor' : 'edmonto', k ? 0.3 : 0.58 + (i % 3) * 0.1, x, z, g.cy + Math.PI, (a) => { if (a.t > i * 0.12) a.go(tx, tz, a.run * (0.9 + (i % 3) * 0.08)) })) })
      g.later(0.4, () => { g.volcano.burst(1); g.audio.play('boom', { vol: 0.9, rate: 0.9 }); g.addShake(0.8); buzz('heavy'); g.audio.play('honk', { vol: 0.7, rate: 1.1 }) })
      g.later(0.9, () => { const [x0, z0] = at(40, 13), [x1, z1] = at(6, -3.5); g.fx.rift(x0, z0, x1, z1, 1.7, 1.6); g.audio.play('treefall', { vol: 0.9, rate: 0.7 }); g.addShake(0.5) }); g.later(1.7, () => g.audio.play('screech', { vol: 0.6, rate: 1.1 }))
      // 走過去的路上餘震不斷：越靠近火山越頻繁，前方落下火石，偶爾再裂一道，又有動物逃出來
      let nq = 5.2, qn = 0; g.tick = (dt) => { if ((nq -= dt) > 0) return; const D = r.dist(p); nq = lerp(3.4, 6.8, clamp((D - 38) / 34)); const k = qn++, at = (f: number, s: number) => [p.x + Math.sin(g.cy) * f + Math.cos(g.cy) * s, p.z + Math.cos(g.cy) * f - Math.sin(g.cy) * s] as const; g.volcano.burst(1); g.audio.play('boom', { vol: 0.8, rate: 0.85 + Math.random() * 0.25 }); g.addShake(0.5); buzz('medium')
        // 原地停留也只保留近處這一批逃竄者和最近三道裂縫。
        for (let i = fl.length-1; i >= 0; i--) {
          const a = fl[i]
          if (!g.actors.includes(a) || a.t > 18 || a.dist(p) > 76) {
            g.remove(a); fl.splice(i,1)
          }
        }
        for (let i = 0; i < 2; i++) g.later(0.35 + i * 0.5, () => { const [x, z] = at(15 + i * 7 + Math.random() * 4, (i ^ k & 1 ? 1 : -1) * (5 + Math.random() * 5)); if (g.lock || ground(x, z) < 0.25) return; g.fx.bomb(x, z, 3.4, 1.5, () => { g.audio.play('bomb', { x, z, vol: 1, ref: 24 }); g.addShake(0.4, x, z); if (Math.hypot(p.x - x, p.z - z) < 3.4 + p.r * 0.5) g.hurt(0.08, { x, z }, 6) }) })
        if (k & 1) { const [x0, z0] = at(30, k & 2 ? 14 : -14), [x1, z1] = at(9, k & 2 ? -6 : 6); if (ground(x0, z0) > 0.3 && ground(x1, z1) > 0.3) { if (g.fx.rifts.length >= 3) g.fx.rifts.shift()!.end(); g.fx.rift(x0, z0, x1, z1, 1.4, 1.4); g.audio.play('treefall', { vol: 0.8, rate: 0.75 }) } }
        else for (let i = 0; i < 2; i++) { const [x, z] = at(34 + i * 5, i ? 9 : -8), [tx, tz] = at(-80, i ? 3 : -3); if (fl.length < 10 && ground(x, z) > 0.2) fl.push(this.snack(i ? 'raptor' : 'edmonto', i ? 0.3 : 0.6, x, z, g.cy + Math.PI, (a) => a.go(tx, tz, a.run * 0.95))) } }
      await g.until(() => r.dist(p) < 36); g.tick = null; for (const a of fl) if (g.actors.includes(a)) g.remove(a); g.lock = true; p.stop(); g.hud.cine(true); g.objective = null; g.hud.objective(''); const a0 = p.to(r); p.wantYaw = a0; r.wantYaw = a0 + Math.PI; r.brain = null; r.stop(); const mx = (p.x + r.x) / 2, mz = (p.z + r.z) / 2; g.cineT = 0
      g.cine = (t, pos, look) => { const q = a0 + 1.25 - t * 0.06, d = t < 3.1 ? 0 : 1; if (!d) { pos.set(r.x + Math.sin(a0 + Math.PI - 0.45) * 14, ground(r.x, r.z) + 1.9 + t * 0.15, r.z + Math.cos(a0 + Math.PI - 0.45) * 14); look.set(r.x, ground(r.x, r.z) + 3.9, r.z); return 50 } pos.set(mx + Math.sin(q) * 25, ground(mx, mz) + 2.6, mz + Math.cos(q) * 25); look.set(mx, ground(mx, mz) + 3.6, mz); return 48 }
      g.audio.loop('music', null, 0, 1); await g.wait(0.7); r.roar(2.6, 'roar_rival', 1); g.addShake(0.7); await g.wait(2.7); p.roar(2.2, 'roar', 1); g.addShake(0.6); await g.wait(2.3); g.cine = null; g.snapCam(); g.cy = a0; g.snapCam(); g.hud.cine(false); g.lock = false; g.audio.loop('music', 'm_boss', 0.6, 0.6); g.hud.boss(nm, 1); g.focus = r; r.state = 'stalk'; r.t = 0
      r.brain = B.rival({ hp: 21, onHp: (f) => g.hud.boss(nm, f), onDown: () => { down = true }, onRoarOff: () => { g.skillCd = 0; p.data.skillGlow = true; g.later(3.2, () => { p.data.skillGlow = false }); if (!fire) { fire = true; this.erupt() } } }); let nb = 3; this.goal('', null)
      g.tick = (dt) => { if (!fire || down) return; nb -= dt; if (nb <= 0) { nb = 4.4 + Math.random() * 1.8; const lead = 0.9, x = p.x + Math.sin(p.yaw) * p.sp * lead + (Math.random() - 0.5) * 7, z = p.z + Math.cos(p.yaw) * p.sp * lead + (Math.random() - 0.5) * 7; g.fx.bomb(x, z, 3.6, 1.7, () => { g.audio.play('bomb', { x, z, vol: 1, ref: 24 }); g.addShake(0.45, x, z); if (Math.hypot(p.x - x, p.z - z) < 3.6 + p.r * 0.5) g.hurt(0.14, { x, z }, 6) }) } }
      await g.until(() => down); g.tick = null; g.fx.clear(); p.data.skillGlow = false; await this.yields(r, 'growl')
    },
    // 9 結局與自由巡視
    async (cont) => {
      const g = this.g; const first = cont || !save.done; const p = this.setup(false, 'adult', NX + 11, NZ + 8, -2.2, 1, first ? 'dawn' : 'day'); this.eggs(true); if (first) g.sky.set('dawn'); g.audio.loop('music', 'm_dawn', 0.6); const kids = [0, 1].map((i) => { const k = g.spawn('baby', 0.1 + i * 0.008, NX + 1.2 - i * 0.8, NZ + 0.9 + i * 0.6, 0.8); k.solid = false; return k })
      if (first) {
        g.lock = true
        await this.checkpoint(() => {
          save.done = true
          if (this.ranked && (!save.best || this.elapsed < save.best)) save.best = Math.round(this.elapsed)
          delete save.el
        })
        g.hud.cine(true); g.hud.show(false); p.place(NX + 4.9, NZ - 2.6, -1.18); kids.forEach((k, i) => k.place(NX - 0.4 + i * 1.5, NZ + 2.15 - i * 0.35, 0)); p.target.lower = 1; p.target.eat = 0.55; kids.forEach((k, i) => { k.brain = (a) => { a.stop(); a.wantYaw = a.to(p) + (i ? 0.3 : -0.2); a.rig.lookPitch = -0.4; a.target.jaw = Math.max(0, Math.sin(a.t * 2 + i * 2)) ** 4 * 0.9 } })
        g.cineT = 0; g.cine = (t, pos, look) => { const q = 0.22 + t * 0.012, d = 6.6 - Math.min(1.4, t * 0.1); pos.set(NX + Math.sin(q) * d, ground(NX, NZ) + 0.75, NZ + Math.cos(q) * d); look.set(NX + 0.7, ground(NX, NZ) + 1.85, NZ - 1.2); return 52 }; g.later(1.2, () => g.audio.play('chirp1', { vol: 0.7 })); g.later(2.4, () => g.audio.play('chirp2', { vol: 0.6 })); await g.wait(.8); this.say('小龍在看你', 2); await g.wait(1.95); g.audio.play('win')
        g.hud.result(3,'roam','anew')
        let pick = ''
        document.getElementById('roam')!.onclick = () => { pick = 'next' }
        document.getElementById('anew')!.onclick = () => { pick = 'replay' }
        document.getElementById('fin')!.onclick = () => { pick = 'home' }
        await g.until(() => !!pick || g.input.keyAct())
        g.hud.card(null); g.hud.cine(false)
        if (pick === 'home') { this.onEnd?.(); throw new Cancel() }
        if (pick === 'replay') {
          this.elapsed = 0; this.ranked = true
          Object.assign(g.stats, { bites: 0, perfect: 0, trees: 0, pushes: 0, hits: 0, roars: 0 })
          void this.run(0); throw new Cancel()
        }
        await this.cut(); g.cine = null; g.hud.cine(false); g.reset(); return
      }
      kids.forEach((k, i) => { k.target.jaw = 0; k.brain = B.follow(() => g.player, 5.5 + i * 1.2, i ? 1.6 : -1.5) });
      for (let i = 0; i < 5; i++) { const a = i * 1.3, h = g.spawn('edmonto', 0.8 + (i % 3) * 0.12, DX + Math.cos(a) * 18, DZ + Math.sin(a) * 18, a); h.brain = B.herd(DX, DZ, 36, h.x, h.z) }
      for (let i = 0; i < 4; i++) { const h = g.spawn('raptor', 0.26, EX + i * 2, EZ - 6, i); h.solid = false; h.brain = B.prey(EX, EZ, 45) }
      /* 南原：成家的孩子守著自己的一窩 */ if (save.far) { const [x, z] = PLAIN, e = g.spawn('rex', 0.86, x, z, 1, { tint: [1.16, 1.02, 0.86] }); e.brain = (q) => { const w = q.t * 0.05; q.go(x + Math.sin(w) * 14, z + Math.cos(w) * 9, q.walk * 0.7) }; for (let i = 0; i < 2; i++) { const b = g.spawn('baby', 0.2, x + 3 + i * 2, z + 2, i); b.solid = false; b.brain = B.follow(() => e, 4 + i * 1.4, i ? 2 : -2) } }
      for (let n = 0; ; n++) await this.intruder(n)
    },
    // 10–13 大遷徙
    ...TREK.map((f) => (cont: boolean) => f(this, cont)),
    () => playCrown(this, 16),
    () => playCrown(this, 17),
    () => playBay(this, 18),
    () => playBay(this, 19),
    () => playMarch(this),
    () => playWatch(this,21),
    () => playWatch(this,22),
  ]
  /** 守領地：闖入者一個接一個，第一個就站在鏡頭正前方吼，之後越來越強；箭頭一直指著牠 */
  async intruder(n: number) {
    const g = this.g, p = g.player, k = (['rex', 'trike', 'rex', 'anky'] as const)[n % 4], far = n ? 46 : 24, home = Math.hypot(p.x - NX, p.z - NZ) > 38, y = (n && home ? Math.atan2(NX - p.x, NZ - p.z) : g.cy) + (n ? (Math.random() - 0.5) * (home ? 0.8 : 1.6) : 0), S = Math.min(1.12, (k === 'rex' ? 0.86 : 1.0) + n * 0.03); let x = p.x, z = p.z; for (let i = 0; i < 12; i++) { const a = y + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.35, X = p.x + Math.sin(a) * far, Z = p.z + Math.cos(a) * far; if (ground(X, Z) > 0.6 && Math.abs(ground(X, Z) - ground(NX, NZ)) < 4.5) { [x, z] = [X, Z]; break } }
    const r = g.spawn(k, S, x, z, y + Math.PI, k === 'rex' ? { tint: [0.92, 0.88, 0.82], mark: n % 8 ? [0.60, 0.08, 0.05] : [0.66, 0.26, 0.04] } : {}), hp = (k === 'rex' ? 9 : 8) + Math.min(10, n); let down = false; const nm = k === 'rex' ? '闖入者' : k === 'trike' ? '三角龍' : '甲龍', o = { hp, dmg: 0.2, onHp: (f: number) => g.hud.boss(nm, f), onDown: () => { down = true } }
    if (k === 'rex') { r.roar(2.4, 'roar_rival', 1); g.addShake(0.45) } else g.audio.play('bellow', { x: r.x, z: r.z, vol: 1, rate: 0.8, ref: 30 }); this.goal(nm, { x: 0, z: 0, near: 14, h: 6.2 * S, a: r }); await g.wait(k === 'rex' ? 2.2 : 0.2)
    r.brain = k === 'rex' ? B.rival({ ...o, onRoarOff: () => { g.skillCd = 0; p.data.skillGlow = true; g.later(3.2, () => { p.data.skillGlow = false }) } }) : k === 'trike' ? B.charger({ ...o, every: 3 }) : B.clubber(o)
    await g.until(() => r.dist(p) < 30); g.focus = r; g.hud.boss(nm, 1); if (k === 'rex') { r.state = 'stalk'; r.t = 0 } await g.until(() => down); p.data.skillGlow = false; await this.yields(r, k === 'rex' ? 'growl' : 'bellow'); g.invuln = 0; void this.at(() => r.dist(p) > 70, () => g.remove(r)); await g.wait(5)
  }
  /** 對手認輸：踉蹌、低頭、轉身離開 */
  async yields(a: Actor, snd: string) { const g = this.g; g.focus = a; g.hud.boss(null); g.audio.play('win', { vol: 0.8 }); g.slow(0.22, 1.1); g.addShake(0.6); g.invuln = 99; g.hud.pop('claw', 'good'); a.threat(null); a.stun = 0; a.brain = null; a.stop(); a.target = { fall: 0.32, lower: 1, jaw: 0.4 }; a.solid = false; await g.wait(1.5); g.audio.play(snd, { x: a.x, z: a.z, vol: 0.7, rate: 0.7 }); a.target = { lower: 0.55 }; const y = g.player.to(a) + 0.3; a.brain = B.walkTo(a.x + Math.sin(y) * 90, a.z + Math.cos(y) * 90, a.walk * 1.5); await g.wait(1.6); g.focus = null; g.objective = null; g.hud.objective('') }
  /** 路過的小獵物：順口咬到補一點體力，不咬也沒關係 */
  private snack(k: 'edmonto' | 'raptor', S: number, x: number, z: number, yaw: number, brain: B.Brain) { const g = this.g, a = g.spawn(k, S, x, z, yaw, k === 'edmonto' ? { tint: [1.18, 0.98, 0.76] } : {}); a.solid = false; a.brain = brain; a.onBite = () => { if (a.dead) return null; a.dead = true; a.brain = null; a.stop(); a.target.fall = 1; g.hp = Math.min(1, g.hp + 0.2); g.addGrow(0.05); g.audio.play(k === 'raptor' ? 'screech' : 'honk', { x: a.x, z: a.z, vol: 0.6, rate: 1.2 }); g.hud.pop('claw', 'good'); g.later(6, () => { if (g.actors.includes(a)) g.remove(a) }); return 'crit' }; return a }
  erupt() { const g = this.g; g.sky.set('erupt', 6); g.fx.mood('erupt'); g.audio.play('boom', { vol: 1 }); g.addShake(1); g.sky.flash = 1; G.uWind.value.z = 0.85; }
  async cut() { const g = this.g; g.lock = true; /* 剛從首頁化開過來，不必再黑一次 */ if (performance.now() - g.hud.mt < 300) return; g.hud.fade(1, 0.7); await g.wait(0.85) }
  frame() { const g = this.g; let n = 0; return g.until(() => n++ > 0) }
  at(p: () => boolean, f: () => void) { return this.g.until(p).then(f).catch((e) => { if (!(e instanceof Cancel)) throw e }) }
  /** 起點附近找一塊不被大樹擋住鏡頭的空地 */
  clear(x: number, z: number, yaw: number, s: Stage): [number, number] { if (s === 'baby') return [x, z]; const D = STAGE[s].cam.d, bad = (px: number, pz: number) => { let n = 0; for (const f of [-1.15, -0.6, 0, 0.5]) this.g.plants.near(px + Math.sin(yaw) * D * f, pz + Math.cos(yaw) * D * f, 12, (t) => { const d = Math.hypot(t.x - px - Math.sin(yaw) * D * f, t.z - pz - Math.cos(yaw) * D * f); const big = t.big || t.kind.name === 'snag'; if (d < (big ? 7.5 : 3) * (s === 'juv' ? 0.7 : 1)) n += big ? 2 : 1 }); return n }; let b: [number, number] = [x, z], bs = 1e9; for (let i = 0; i < 60; i++) { const a = i * 2.4, r = Math.sqrt(i) * 2.2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, v = bad(px, pz) + r * 0.05; if (v < bs) { bs = v; b = [px, pz] } } return b }
  /** 附近最好躲的高蕨叢：要沒被倒木、石頭擋住，畫面上看得到的優先 */
  cover(x: number, z: number) { const P = this.g.props, C = this.g.cam.position, cy = this.g.cy; let b = { x, z }, bs = 1e9; for (const h of this.g.plants.hides) { const dx = h.x - x, dz = h.z - z, d = Math.hypot(dx, dz); if (d > 26) continue; const seen = Math.abs(wrap(Math.atan2(h.x - C.x, h.z - C.z) - cy)) < 0.5 && Math.hypot(h.x - C.x, h.z - C.z) > 2.6, s = d + (seen ? 0 : 9) + (d < 2 ? 3 : 0); if (s < bs && !P.logs.some((l) => Math.hypot(l.x - h.x, l.z - h.z) < l.len * 0.6 + 0.8) && !P.rocks.some((k) => Math.hypot(k.x - h.x, k.z - h.z) < k.r + 0.6)) { let t = 0; this.g.plants.near(h.x, h.z, 1.6, () => { t++ }); if (!t) { bs = s; b = { x: h.x, z: h.z } } } } return bs < 1e9 ? b : this.fern(x, z, 9) }
  /** 離某點最近、夠密的蕨叢 */
  fern(x: number, z: number, R: number) { const g = this.g; let b = { x, z }, bs = -9; for (let i = 0; i < 240; i++) { const a = i * 2.4, r = R * 1.6 * Math.sqrt(i / 240), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (g.props.logs.some((l) => Math.hypot(l.x - px, l.z - pz) < l.len * 0.6 + 0.8) || g.props.rocks.some((k) => Math.hypot(k.x - px, k.z - pz) < k.r + 0.5)) continue; const c = Math.min(g.plants.coverAt(px, pz), 0.75) - (r / R) * 0.2; if (c > bs) { bs = c; b = { x: px, z: pz } } } return b }
  /** 幼龍階段：眼睛圖示與心跳 */
  watch() { const g = this.g; let hb = 0, nx = 0; g.tick = (dt) => { const v = B.spot.v, p = g.player;
    // 有迅猛龍靠近時，最近的一叢就亮起來；走近會被輕輕帶進去
    if (this.cp !== 0 && save.precise && (nx -= dt) <= 0) { nx = 0.4; const near = !g.lock && g.actors.some((a) => a.kind === 'raptor' && a.dist(p) < 15); if (!near || g.nook?.in) g.nook = null; else if (!g.nook?.in) { const c = this.cover(p.x, p.z); if (Math.hypot(c.x - p.x, c.z - p.z) < 13) g.nook = { ...c, pull: v > 0.12 ? 3.2 : 1.6, grab: v > 0.12 ? 9 : 0, hold: 0, in: false }; else g.nook = null } }
    let close = false; for (const a of g.actors) if (a !== p && a.name !== 'mom' && a.dist(p) < 20) { close = true; break } g.hud.eye(v); g.hud.hid(g.hidden && close && v < 0.9 && !g.lock); B.spot.v = 0; hb -= dt; if (v > 0.3 && hb <= 0) { hb = lerp(1.0, 0.42, clamp(v)); g.audio.play('heart', { vol: 0.35 + v * 0.45 }) } } }
}
export { STAGE, wrap }
