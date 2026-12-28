import { clamp, damp, smooth } from '../core/g'
import { buzz } from '../core/haptic'
import { ground } from '../world/terrain'
import { relic } from '../world/relics'
import type { Actor } from './actor'
import { Danger } from './fx'
import { Cancel, type Game } from './game'
import type { Missions } from './missions'
import { save, settle, win, type CrownRun } from './save'

type Chapter = 16 | 17
type Scene = 'prey' | 'herd' | 'leader' | 'ridge'
type Phase = 'brace' | 'break' | 'dodge' | 'impact' | 'retry' | 'won'
const total = (cp: Chapter) => cp === 16 ? 12 : 25
const sceneAt = (cp: Chapter, n: number): Scene => cp === 16 ? 'prey' : n < 5 ? 'herd' : n < 13 ? 'leader' : 'ridge'
const start = { prey: 0, herd: 0, leader: 5, ridge: 13 }
const count = { prey: 12, herd: 5, leader: 8, ridge: 12 }
const stars = (run: CrownRun) => run.skips ? 1 : run.clean >= run.step * 0.75 ? 3 : run.clean >= run.step / 3 ? 2 : 1
// 進場與寫入前用同一份判定，避免只有步數的續玩點在下一頂被誤判為換檔。
function savedRun(cp: Chapter): CrownRun {
  const r = save.crown?.[cp]
  return r && Number.isInteger(r.step) && r.step >= 0 && r.step < total(cp)
    ? { step: r.step, clean: r.clean ?? 0, skips: r.skips ?? 0 }
    : { step: 0, clean: 0, skips: 0 }
}

// 每一頂、每一次閃過才落盤。過關、最佳成績與首次獎品要一起成功。
async function checkpoint(g: Game, c: Crown, run: CrownRun, home: () => void) {
  const cp = c.cp, end = run.step === total(cp)
  const valid = () => g.crown === c
  for (;;) {
    const result = await settle(commit => {
      const tut = save.tut ??= {}, k = 'crown:' + cp, before = tut[k], old = save.crown, rv = save.rv
      const saved = savedRun(cp)
      if (saved.step !== c.run.step || saved.clean !== c.run.clean || saved.skips !== c.run.skips) return null
      const loot = cp === 16 ? 'ribs' : 'horn', amount = save.h.relic[loot]
      save.crown = { ...old, [cp]: end ? undefined : run }
      if (end) {
        tut[k] = Math.max(before ?? 0, stars(run))
        if (!before) win(loot)
      }
      if (commit()) return true
      save.crown = old; save.rv = rv
      if (end && !before) {
        delete tut[k]; save.h.nw.pop()
        if (amount === undefined) delete save.h.relic[loot]
        else save.h.relic[loot] = amount
      } else if (end) tut[k] = before
      return false
    }, valid, g)
    if (!valid()) throw new Cancel()
    if (g.paused) await g.until(() => !g.paused)
    if (result === null) { home(); throw new Cancel() }
    if (result) return
    let retry = false, leave = false
    g.hud.card('<h2>無法存檔</h2><div><button id="retrySave">重試</button><button class="b2" id="leaveSave">回巢</button></div>')
    document.getElementById('leaveSave')!.onclick = () => { leave = true }
    document.getElementById('retrySave')!.onclick = () => { retry = true }
    await g.until(() => leave || retry || g.input.keyAct())
    g.hud.card(null)
    if (leave) { home(); throw new Cancel() }
  }
}

/** 鏡頭看向負 Z，對手朝正 Z，畫面右邊是正 X。重心與反推方向永遠相反。 */
export class Crown {
  phase: Phase = 'brace'
  side = 1
  held = 0
  private age = 0
  private elapsed = 0
  private misses = 0
  private show = true
  private swapped = false
  private clean = false
  private assisted = false
  private origin = 0
  private kick = 0
  private duration = 0
  private gap = 0
  private restoreTrees?: () => void
  private rockIn = 0
  private get lastPush() { return this.final && this.n === count.ridge - 1 }
  private rival!: Actor
  private kid?: Actor
  private herd: Actor[] = []
  private meal?: ReturnType<typeof relic>
  private exit = document.createElement('button')
  private get n() { return this.run.step - start[this.scene] }
  private get final() { return this.scene === 'ridge' }
  private get charge() { return this.scene === 'herd' }
  private get active() { return this.phase === 'dodge' || this.phase === 'brace' || this.phase === 'break' }
  constructor(private g: Game, public cp: Chapter, public scene: Scene, public run: CrownRun) {
    const p = g.player, x = p.x, z = p.z
    g.crown = this; g.lock = true; p.ghost = true
    const b = this.exit
    b.id = 'passClash'; b.textContent = '略過'; b.hidden = true
    b.onclick = () => { if (this.active && !g.paused && !b.hidden && !g.hud.carded) this.hit(false, true) }
    g.hud.clash(true); g.hud.root.append(b)
    if (this.charge) {
      for (let i = 0; i < 5; i++) {
        const a = g.spawn('trike', i ? 0.8 + i * 0.04 : 1.08, x, z - 30, 0)
        a.ghost = true; a.target.lower = 0.55; this.herd.push(a)
      }
      this.rival = this.herd[0]
    } else {
      const young = scene === 'prey', horn = scene === 'leader'
      this.restoreTrees = g.plants.clearClash(x, z + this.n * (horn ? 1.35 : 0.96))
      const t = this.rival = g.spawn(young ? 'juv' : horn ? 'trike' : 'rex', young ? 0.91 : horn ? 1.25 : 1.22, x, z - 9, 0,
        this.final ? { mark: [0.60, 0.08, 0.05], detail: true } : { tint: [1.20, 0.86, 0.68] })
      t.ghost = true
      this.gap = young ? 10.1 : horn ? 11.06 : 11.82
      t.place(x, z - this.gap, 0)
      p.target = { lower: horn ? 0.72 : 0.33, crouch: horn ? 0.55 : 0.31, jaw: 0.09 }
      t.target = { lower: horn ? 0.08 : 0.35, crouch: 0.33, jaw: 0.1 }
      Object.assign(p.rig.pose, p.target); Object.assign(t.rig.pose, t.target)
      // 正式模型俯轉後的接觸頂點。少年龍取吻端靠鏡頭的一側，三角龍取鼻角尖。
      const contact = { x, y: 0, z, weight: 1, foot: 0 }
      p.rig.contact = { ...contact, pitch: horn ? 0.65 : 0.42, dx: horn ? -0.0326 : 0.012, dy: horn ? -1.019 : -0.880, dz: horn ? 1.297 : 1.510 }
      t.rig.contact = { ...contact, pitch: young ? 0.32 : horn ? 0 : 0.55,
        dx: young ? 0.086 : horn ? 0 : 0.032, dy: young ? -0.496 : horn ? 0.257 : -0.914, dz: young ? 1.158 : horn ? 1.281 : 1.392 }
      for (const a of [p, t]) a.rig.onDig = (fx, fz) => {
        const dir = a === p ? 1 : -1
        g.fx.dig(fx, fz, dir, a === t ? this.phase === 'impact' : this.phase === 'retry')
      }
      if (young) {
        const food = this.meal = relic('meat', 1.5)
        food.position.set(x + 3.6, ground(x + 3.6, z - 13 + this.n * 0.96) + 0.25, z - 13 + this.n * 0.96)
        g.scene.add(food)
      } else if (horn) {
        const k = this.kid = g.spawn('baby', 0.28, x + 3.2, z - 1.8 + this.n * 1.35, Math.PI)
        k.ghost = true; k.target.crouch = 0.6
        g.audio.play('chirp_hurt')
      } else {
        g.fx.mood('ridge'); g.volcano.heat = 1
        g.audio.play('roar_rival'); g.addShake(0.42)
      }
    }
    g.tick = dt => { this.update(dt); if (!this.charge) this.strain(dt) }
    g.cine = (time, pos, look) => {
      const mid = p.z - (this.charge ? 5 : this.gap * 0.5)
      const pull = this.phase === 'won' ? smooth(0, 2.6, this.age) : 0
      const az = this.charge ? 0 : (this.final ? 1.55 : 1.26) + Math.sin(time * 0.45) * 0.055 - pull * (this.final ? 0.44 : 0.2)
      const d = (this.charge ? 18 : (this.final ? 15.4 : 13.6) - this.kick * 1.1 + pull * 6) * Math.max(1, 1.88 / g.cam.aspect)
      g.cy = az - Math.PI
      const h = ground(x, mid)
      look.set(x, h + (this.charge ? 1.3 : 2.65 + pull * (this.final ? 1.4 : -0.7)), mid + (this.kid ? pull * 5 : 0))
      pos.set(x + Math.sin(az) * d, h + (this.charge ? 10 : this.final ? 4.6 : 5.1) + pull * 2, mid + Math.cos(az) * d)
      return 51 - this.kick * 4
    }
    this.begin()
  }
  dispose() {
    this.restoreTrees?.()
    this.exit.onclick = null; this.exit.remove(); this.meal?.removeFromParent()
    this.g.hud.clash(false); document.body.classList.remove('bracing')
    if (this.final) { this.g.volcano.heat = 0.35; this.g.sky.flash = 0; this.g.fx.mood('erupt') }
  }
  private begin() {
    const g = this.g, p = g.player, n = this.n
    this.phase = this.charge ? 'dodge' : 'brace'
    document.body.classList.toggle('bracing', !this.charge)
    g.hud.root.classList.toggle('contest', !this.charge)
    this.age = this.held = 0; this.swapped = false
    this.side = this.charge ? (n % 2 ? -1 : 1) : ((0xb4d >> n) & 1) ? 1 : -1
    this.show = !save.tut?.[this.charge ? 'sidestep' : 'brace'] || this.misses > 0
    g.hud.pips(n, count[this.scene])
    if (this.charge) {
      this.duration = 2.9 - n * 0.22
      for (let i = 0; i < this.herd.length; i++) {
        const a = this.herd[i], lane = [0, -5, 9, -10, 14][i] * this.side
        a.place(p.x + lane, p.z - 4 - this.duration * 11 - i * 2.2, 0)
        a.sp = a.wantSp = 11
      }
      this.rival.threat(new Danger(g.scene, 'lane', p.x, p.z - 18, 0, 23, 2.15, this.duration))
      g.objective = { x: p.x + this.side * 4.6, z: p.z, near: 0, h: 1.4 }
      g.audio.play('bellow', { rate: 1.2 })
    } else {
      this.duration = 1.65 + (n % 3) * 0.25
      g.objective = { x: p.x, z: this.rival.z, a: this.rival, near: 0, h: 5.15 }
      g.audio.play('strain', { rate: this.final ? 0.78 : 1.04, vol: 0.72 })
    }
  }
  teach(replay = false, front = this.phase === 'break') {
    const g = this.g, h = g.coach.hand, s = g.input.stick
    g.hud.point(this.active || replay ? front ? 0 : -this.side * Math.PI / 2 : null)
    g.hud.keep(!front && this.phase === 'brace' && this.held > 0)
    if (!replay && (g.hud.carded || !this.active || !this.show && this.age < 5)) return h.hide()
    h.show('drag', s?.x ?? g.hud.base[0], s?.y ?? g.hud.base[1], front ? 0 : 48 * this.side, front ? -48 : 0,
      front ? '頂' : this.charge ? '閃' : '撐住')
  }
  private endAttempt(phase: 'retry' | 'impact') {
    const g = this.g
    document.body.classList.remove('bracing')
    this.exit.hidden = true; this.age = this.held = 0; this.phase = phase; this.origin = g.player.z
    this.rival.threat(null); g.hud.push(-1); g.hud.root.classList.remove('opening')
  }
  private miss() {
    this.endAttempt('retry'); this.misses++
    this.g.hud.pop('again'); this.g.addShake(0.28); this.g.audio.play('thud')
  }
  private hit(clean: boolean, assisted = false) {
    const g = this.g, p = g.player
    this.endAttempt('impact')
    this.clean = clean; this.assisted = assisted
    if (this.charge) p.jumpTo(p.x + this.side * 4.6, p.z, 0.6, 0.95)
    else {
      p.target.strike = 0.38; this.rival.target.shake = 0.8; this.kick = 1
      if (this.lastPush) {
        g.slow(0.32, 0.86); g.audio.play('roar', { rate: 0.82 })
        this.rock(1.1, 1.55)
      }
    }
    g.audio.play(this.charge ? 'whoosh' : 'thud', { rate: clean ? 0.72 : 1 })
    g.addShake(clean ? 0.44 : 0.22); buzz(clean ? 'heavy' : 'medium')
    if (assisted) g.hud.pop('foot')
    else if (clean) { g.hud.pop('claw', 'good'); g.audio.play('win', { rate: 1.5, vol: 0.38 }) }
    g.fx.dust(p.x, p.z, 2.4, 10)
    if (clean) g.fx.spark(p.x, ground(p.x, p.z) + 3, p.z - this.gap / 2, 1.4, [3, 1.45, 0.28], 16)
  }
  private rock(duration: number, size: number) {
    const g = this.g, p = g.player
    // 從火山方向落在背後，衝擊點逐次逼近。沒有傷害，不畫閃避紅圈。
    g.fx.bomb(p.x - 15 + this.n * 0.88, p.z - (this.n % 2 ? 15 : 1), 2, duration, () => {
      g.addShake(0.38 * size); g.audio.play('boom', { vol: 0.6 * size })
    }, size)
  }
  private strain(dt: number) {
    const g = this.g, p = g.player, t = this.rival, horn = !!this.kid
    const won = this.phase === 'won', lean = this.phase === 'brace' ? this.side : this.phase === 'break' ? -this.side : 0
    const force = this.phase === 'brace' ? clamp(this.held / this.duration) : this.phase === 'break' ? 1 : 0
    const drive = this.phase === 'impact' ? Math.sin(Math.PI * clamp(this.age / 1.2)) : 0
    t.rig.braceRoll = damp(t.rig.braceRoll, lean * (horn ? 0.17 : 0.32), 8, dt)
    p.rig.braceRoll = damp(p.rig.braceRoll, lean * force * 0.16, 7, dt)
    const a = p.rig.contact, b = t.rig.contact
    if (!a || !b) return
    a.weight = b.weight = won ? 1 - smooth(0, 0.38, this.age) : 1
    if (won) return
    a.foot = force > 0.13 ? this.side : 0
    b.foot = this.phase === 'brace' ? -this.side : 0
    const load = 0.06 * Math.sin(g.time * 5) + force * 0.17
    p.target.crouch = (horn ? 0.55 : this.final ? 0.36 : 0.31) + load - 0.12 * drive
    t.target.crouch = (horn ? 0.55 : this.final ? 0.43 : 0.38) + load * 0.55 + drive * 0.14
    t.target.sweep = -lean * 0.48
    t.target.pitch = lean * (horn ? 0.035 : 0.085) - drive * 0.08
    a.x = b.x = p.x - t.rig.braceRoll * 1.18
    a.z = b.z = p.z - (horn ? 5.55 : 5.60) + t.rig.braceRoll * 0.40 - drive * 0.12
    a.y = b.y = ground(p.x, a.z) + (horn ? 2.64 : this.final ? 3.18 : 3.02) - load * 0.75 + drive * 0.13
    if (this.kid) this.kid.rig.lookYaw = Math.sin(g.time * 2) * 0.45
    if (this.final && (this.rockIn -= dt) <= 0 && !this.lastPush) {
      this.rock(1.78, 0.85 + 0.04 * this.n); this.rockIn = 6.8 - this.n * 0.27
    }
  }
  private update(dt: number) {
    const g = this.g, p = g.player, t = this.rival
    this.age += dt; this.kick = damp(this.kick, 0, 5, dt)
    if (this.phase === 'won') {
      if (this.final && this.age < 2.3) {
        g.sky.flash = Math.max(0, 0.42 - this.age)
        t.z = p.z - this.gap - 3.4 * smooth(0, 2.2, this.age)
      }
      return
    }
    if (this.phase === 'retry') {
      if (!this.charge) {
        // 錯過破綻時對手反頂，兩邊重新站穩再來。只失去這一次機會。
        p.z = this.origin + Math.sin(Math.PI * clamp(this.age / 1.1)) ** 2 * 0.52
        t.z = p.z - this.gap
      }
      if (this.age > 1.1) this.begin()
      return
    }
    if (this.phase === 'impact') {
      if (!this.charge) {
        // 先發力，再跨步。用連續的身體位移餵給步態，不能瞬移或每格重置骨架。
        const u = smooth(0, 1.6, this.age)
        p.z = this.origin - u * (this.scene === 'leader' ? 1.35 : 0.96)
        t.z = p.z - this.gap
        if (this.age > 0.3) { p.target.strike = 0; t.target.shake = 0 }
      }
      return
    }
    this.elapsed += dt
    if (this.elapsed >= 25 || this.misses >= 3) { if (this.exit.hidden) this.exit.hidden = false }
    const x = g.input.mx, y = g.input.my, side = x * this.side > 0.53 && Math.abs(y) < 0.55
    if (this.phase === 'dodge') {
      const left = this.duration - this.age
      g.hud.push(clamp(this.age / this.duration))
      if (left <= 0.38) return this.miss()
      // 第一波手指示範會先放開。已推足時間就保留到閃避窗口，反向推則取消。
      if (this.held < 0.23 || x * this.side < 0) this.held = side ? this.held + dt : 0
      if (this.held >= 0.23 && left <= 1.25) this.hit(!this.misses && left < 0.84)
    } else if (this.phase === 'brace') {
      if (!side && (this.held > 0.25 || this.age > 0.6 && Math.hypot(x, y) > 0.4)) this.show = true
      this.held = side ? this.held + dt : 0
      if (this.held > 0 && this.held <= dt) { g.fx.dust(p.x, p.z, 1.35, 4); buzz('light') }
      g.hud.push(0.18 + 0.74 * clamp(this.held / this.duration))
      if (this.held < this.duration) return
      if (!this.swapped && (this.final && this.n % 3 !== 0 || this.scene === 'leader' && this.n >= 5 || this.scene === 'prey' && this.n >= 9)) {
        this.swapped = true; this.side *= -1; this.held = this.age = 0; this.duration = 1.14
        g.audio.play('growl'); g.addShake(0.16); this.show = true
        return
      }
      document.body.classList.remove('bracing')
      this.phase = 'break'; this.held = this.age = 0
      this.show = !save.tut?.brace || this.misses > 0
      g.hud.root.classList.add('opening'); g.audio.play('crack'); buzz('light')
    } else {
      const window = !save.tut?.brace || this.misses >= 2 ? 5 : this.final ? 1.25 : 1.95
      g.hud.push(0.18 + 0.74 * clamp(1 - this.age / window))
      if (this.age > window) return this.miss()
      this.held = y > 0.6 && Math.abs(x) < 0.55 ? this.held + dt : 0
      if (this.held >= 0.2) this.hit(this.age < 0.72 && !this.misses)
    }
  }
  async round(home: () => void) {
    const g = this.g
    // 成功時立即存，跨步動畫期間回巢也不會丟掉這一頂。
    await g.until(() => this.phase === 'impact')
    if (!this.assisted) (save.tut ??= {})[this.charge ? 'sidestep' : 'brace'] = 1
    const next = { step: this.run.step + 1, clean: this.run.clean + +this.clean, skips: this.run.skips + +this.assisted }
    await checkpoint(g, this, next, home)
    await g.until(() => this.age >= (this.charge ? 1.95 : 1.88))
    this.run = next; this.elapsed = this.misses = 0
    g.hud.pips(this.n, count[this.scene])
    if (this.n < count[this.scene]) { this.begin(); return }
    this.phase = 'won'; this.age = 0
    if (!this.charge) {
      const t = this.rival, p = g.player
      t.target = this.final ? { lower: 1, crouch: 0.85, pitch: 0.14 } : { fall: 0.48, lower: 0.8 }; p.target = {}
      if (this.kid) { this.kid.target.crouch = 0; this.kid.brain = a => a.dist(p) > 3 ? a.go(p.x - 1, p.z, a.run) : a.stop(); g.audio.play('chirp2') }
      if (this.meal) {
        p.wantYaw = p.to(this.meal.position); p.target.eat = 0.96; p.target.jaw = 0.8
        g.later(1.8, () => { this.meal?.removeFromParent(); g.audio.play('rip'); p.target.eat = 0 })
      } else p.roar(2.6, 'roar', 1)
      if (this.final) {
        p.rig.lookPitch = -0.27
        g.sky.flash = 0.42; g.addShake(0.65); g.audio.play('boom')
        for (const side of [-1, 1]) g.fx.rift(p.x + side * 7, p.z, p.x + side * 9, p.z - 32)
      }
      g.audio.play('win'); await g.wait(this.final ? 2.28 : 2.9)
    }
  }
}

export async function playCrown(m: Missions, cp: Chapter) {
  const g = m.g
  let run = savedRun(cp)
  while (run.step < total(cp)) {
    const scene = sceneAt(cp, run.step), ridge = scene === 'ridge'
    const x = ridge ? -145 : scene === 'prey' ? 72 : 6, z = ridge ? -101 : scene === 'prey' ? 133 : 281
    const p = m.setup(false, 'adult', x, z, Math.PI, 1, ridge ? 'erupt' : scene === 'prey' ? 'dawn' : 'day')
    const n = run.step - start[scene]
    if (n && scene !== 'herd') p.place(p.x, p.z - n * (scene === 'leader' ? 1.35 : 0.96), Math.PI)
    const c = new Crown(g, cp, scene, run)
    do { await c.round(() => m.onEnd?.()); run = c.run } while (run.step < total(cp) && sceneAt(cp, run.step) === scene)
    if (run.step < total(cp)) await m.cut()
  }
  const score = stars(run)
  g.hud.show(false)
  g.hud.card('<h2>' + (cp === 16 ? '爭食' : '王者之爭') + '</h2><div class="un">' + '★'.repeat(score) + '☆'.repeat(3 - score) + '</div><div><button id="fin">回巢</button><button class="b2" id="nextCrown">' + (cp === 16 ? '下一關' : '再戰') + '</button></div>')
  let choice = ''
  document.getElementById('fin')!.onclick = () => { choice = 'home' }
  document.getElementById('nextCrown')!.onclick = () => { choice = 'next' }
  await g.until(() => !!choice || g.input.keyAct())
  g.hud.card(null)
  if (choice === 'next') void m.run(17)
  else m.onEnd?.()
}
