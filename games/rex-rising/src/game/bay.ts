import { Vector3 } from 'three'
import { clamp, damp, lerp, smooth } from '../core/g'
import { buzz } from '../core/haptic'
import { bigZ } from '../world/south'
import { ground, wake } from '../world/terrain'
import { relic } from '../world/relics'
import type { Actor } from './actor'
import { Cancel, type Game } from './game'
import type { Missions } from './missions'

import { save, settle, win, type CrownRun } from './save'

type Chapter = 18 | 19
type Phase = 'surface' | 'sink' | 'swim' | 'strike' | 'miss' | 'hit' | 'won'
// 每次點選一個目標，沿河道自動潛行、避開回頭的巨鱷。
const shoals = [-65, -52, -33, -10, 8, 30, 47, 70]
const total = (cp: Chapter) => cp === 18 ? shoals.length - 1 : 10
const rank = (r: CrownRun) => r.skips ? 1 : r.clean >= r.step * .75 ? 3 : r.clean >= r.step * .35 ? 2 : 1
function resume(cp: Chapter): CrownRun {
  const r = save.bay?.[cp]
  if (r && Number.isInteger(r.step) && r.step >= 0 && r.step < total(cp))
    return { step: r.step, clean: clamp(r.clean | 0, 0, r.step), skips: clamp(r.skips | 0, 0, r.step) }
  return { step: 0, clean: 0, skips: 0 }
}

// 命中才存。代做只記進度，不記學會。
async function checkpoint(b: Bay, next: CrownRun, home: () => void) {
  const { g, cp } = b, valid = () => g.bay === b, end = next.step === total(cp)
  for (;;) {
    const ok = await settle(commit => {
      const r = resume(cp), old = save.bay, rv = save.rv, tut = save.tut ?? {}
      if (r.step !== b.run.step || r.clean !== b.run.clean || r.skips !== b.run.skips) return null
      const key = 'bay:' + cp, loot = cp === 18 ? 'fish' : 'scute', before = save.h.relic[loot]
      save.bay = { ...old, [cp]: end ? undefined : next }
      save.tut = { ...tut }
      if (!b.skipped) save.tut[cp === 18 ? 'dive' : 'turnDive'] = 1
      if (end) {
        save.tut[key] = Math.max(tut[key] ?? 0, rank(next))
        if (!tut[key]) win(loot)
      }
      if (commit()) return true
      save.bay = old; save.rv = rv; save.tut = tut
      if (end && !tut[key]) {
        save.h.nw.pop()
        if (before === undefined) delete save.h.relic[loot]
        else save.h.relic[loot] = before
      }
      return false
    }, valid, g)
    if (!valid()) throw new Cancel()
    if (g.paused) await g.until(() => !g.paused)
    if (ok) return
    if (ok === null) { home(); throw new Cancel() }
    let choice = ''
    g.hud.card('<h2>無法存檔</h2><div><button id="retrySave">重試</button><button class="b2" id="leaveSave">回巢</button></div>')
    document.getElementById('retrySave')!.onclick = () => { choice = 'retry' }
    document.getElementById('leaveSave')!.onclick = () => { choice = 'leave' }
    await g.until(() => !!choice)
    g.hud.card(null)
    if (choice === 'leave') { home(); throw new Cancel() }
  }
}

export class Bay {
  phase: Phase = 'surface'
  breath = 1
  watching = false
  skipped = false
  private age = 0
  private depth = 0
  private travel = 0
  private distance = 0
  private base = 0
  private turn = 0

  private clean = false
  private pulse = 0

  private surfacing = 0
  private glances = 0
  private aim = new Vector3()
  private eye = new Vector3()
  private mouth = new Vector3()
  private fish: ReturnType<typeof relic>[] = []
  readonly rival?: Actor

  private get dir() { return this.cp === 18 ? 1 : -1 }
  private get final() { return this.cp === 19 && this.run.step >= total(this.cp) - 1 }

  private channel(x: number) { return bigZ(x) + (this.cp === 18 ? 14.5 : -13.5) }
  constructor(public g: Game, public cp: Chapter, public run: CrownRun) {
    const p = g.player
    g.bay = this; g.lock = true; p.ghost = true
    // 河道內的支撐面固定，深度由眼眶骨定位，不讓河床的起伏把吻部推離水面。
    p.floor = () => -2.6; p.rig.onStep = undefined
    g.hud.clash(true); g.hud.root.classList.add('bay')
    g.audio.loop('amb', 'amb_sea', .58)
    g.audio.loop('music', cp === 18 ? 'm_coast' : 'm_boss', .52)
    if (cp === 18) {
      for (const size of [2.05, 1.15, .88, 1.32]) {
        const f = relic('fish', size); this.fish.push(f); g.scene.add(f)
      }
    } else {
      this.rival = g.spawn('croc', 1.70, p.x, p.z, 1.57)
      this.rival.swim!.y = -.04
      this.rival.d.mat.userData.uHero.value = .85
      g.weather.set('rain', true)
    }
    this.begin(true)
    g.tick = dt => this.update(dt)
    g.cine = (_, pos, look) => {
      const rush = this.phase === 'hit' && !this.skipped ? Math.sin(Math.PI * clamp(this.age / 2.4)) : 0
      const near = smooth(this.rival ? .18 : .45, 1, this.travel / this.distance)
      const side = this.rival ? .54 + near * .70 + rush * .10 : .36 + near * .49 + rush * .56
      // 長焦看清水面上的鱷吻，接近後轉向兩顎之間。窄螢幕多留一點尾部空間。
      const retreat = this.phase === 'hit' ? smooth(.72, 1.75, this.age) : 0
      const lead = this.rival ? lerp(9, 9.65, near) + 2.5*retreat : lerp(6.5, 4.3, near)
      const d = this.rival
        ? (lerp(16.5, 13.2, near) - 1.45*this.depth + rush*.45 + 2*retreat) * Math.max(1,2.13/g.cam.aspect)
        : lerp(14.3, 11.3, this.depth) + rush * 2
      const cx = p.x + this.dir * lead, cz = this.channel(cx)
      g.cy = this.dir * (Math.PI / 2 - side)
      look.set(cx, lerp(1.05, .17, this.depth) + rush * .85, cz)
      pos.set(cx - Math.sin(g.cy) * d, 4.35 - 2.2 * this.depth - 1.75 * rush, cz - Math.cos(g.cy) * d)
      if (this.rival) pos.y = lerp(3.05,1.96,this.depth) - near * .32 - rush * .45
      if (this.phase === 'won') {
        // 從側面繞到斜前方，將眼睛留在左半邊，右邊留給分數。
        const t = smooth(0,2.4,this.age), a = p.yaw + this.dir * 1.04, shift = this.rival ? 6.4 : 1.1
        this.mouth.set(p.x+shift*Math.cos(a),1.35,p.z-shift*Math.sin(a))
        look.lerp(this.mouth,t)
        this.mouth.x += 10.8*Math.sin(a); this.mouth.z += 10.8*Math.cos(a); this.mouth.y = 2.35
        pos.lerp(this.mouth,t)
      }
      pos.y = Math.max(pos.y, ground(pos.x, pos.z) + 1.25)
      if (this.phase === 'won') return 49
      return this.rival ? 32 + near*12 - rush*5 : 46 - rush*5
    }
  }
  private begin(first = false, retry = false) {
    const g = this.g, p = g.player, i = this.run.step
    this.base = this.cp === 18 ? shoals[i] : 88 - i * 17
    this.distance = this.cp === 18 ? shoals[i + 1] - this.base - 3 : 14
    if (first) p.place(this.base, this.channel(this.base), this.dir * Math.PI / 2)
    this.surfacing = first ? 1 : 0
    this.phase = 'surface'; this.age = this.travel = 0; this.breath = 1; this.skipped = false; this.glances = 0
    this.turn = this.rival ? 1.4 + (i % 3) * .45 : 0
    this.watching = !!this.rival
    g.objective = { x: p.x, z: p.z, near: 0, h: 5 }
    g.hud.pips(i, total(this.cp))
    if (retry) return
    if (this.final) { g.weather.set('storm'); g.sky.set('storm', 4); g.audio.play('growl'); g.addShake(.24) }
    else if (i === 4 || first && i > 4) g.sky.set(this.rival ? 'storm' : 'day', 7)
  }
  dive(auto = false) {
    if (this.phase !== 'surface' || this.g.paused || this.g.hud.carded) return
    this.skipped = auto; this.clean = !auto && this.age < 5
    this.phase = 'sink'; this.age = 0
    this.g.audio.play('splash', { rate: .68 }); buzz('light')
  }
  private hit() {
    const g = this.g
    this.phase = 'hit'; this.age = 0; g.hud.check()
    if (!this.skipped && !g.coach.known('dive')) g.success('dive')
    g.fx.spark(this.aim.x,this.aim.y,this.aim.z,1,[2,1.5,.5],10)
    g.audio.play('bigsplash'); g.addShake(this.final ? .68 : .34); buzz(this.clean ? 'heavy' : 'medium')
    g.fx.splash(this.eye.x, this.eye.z, this.final ? 3.8 : 2.2)
    this.pulse = 1
    if (this.clean) g.slow(.42, .38)
  }
  private snap() {
    const g=this.g
    if (this.final) {
      g.audio.play('boom')
      g.weather.strike(g.cam.position, g.cy - .29, 48)
    }
    g.audio.play(this.rival ? 'clash' : 'snap')
    const impact = this.rival ? this.rival.rig.mouth(this.mouth) : this.aim
    g.fx.splash(impact.x, impact.z, this.rival ? 2.5 : 1.7)
    if (this.clean) g.hud.pop('bite', 'good')
  }
  private update(dt: number) {
    const g = this.g, p = g.player, i = this.run.step
    // 與合顎姿勢共用動畫時鐘，首次定格與慢動作都不能讓水花先跑。
    const previous = this.age
    this.age += dt
    if (this.phase === 'hit' && previous < .46 && this.age >= .46) this.snap()
    if (this.phase === 'strike' && this.age >= .18) this.hit()
    if (this.phase === 'sink' || this.phase === 'swim') {
      if (this.age >= .65) this.phase = 'swim'
      this.turn = Math.max(0, this.turn - dt)
      this.watching = this.turn > 0
      if (this.phase === 'swim') {
        if (!this.watching) {
          this.travel += dt * 5.6
          // 決戰前先假裝轉身，剛過半程便回頭再咬一次。
          const feint = this.rival && i >= 7, fraction = this.travel / this.distance
          const first = !this.glances && (this.rival ? i >= 2 : i >= 5) && fraction > (feint ? .25 : .38) + .07 * (i % 4)
          if (first || feint && this.glances === 1 && fraction > .69) {
            this.glances++; this.watching = true
            this.turn = !first ? 1.45 : this.rival ? 1.9 + (i % 3) * .32 : 1.18
            g.audio.play(!first ? 'snap' : this.rival ? 'growl' : 'splash', { vol: .5 })
            if (!first) { g.addShake(.16); g.fx.splash(this.aim.x, this.aim.z, 1.8) }
          }
          if (this.travel >= this.distance) {
            this.travel = this.distance; this.phase = 'strike'; this.age = 0
            g.audio.play('whoosh'); buzz('light')
          }
        }
      }
    }
    const hit = this.phase === 'hit', leap = hit
    this.depth = damp(this.depth, +(this.phase === 'swim' || this.phase === 'strike' || this.phase === 'sink'), leap ? 9 : 5, dt)
    const burst = leap ? Math.sin(Math.PI * clamp(this.age / 1.25)) : 0
    const advance = hit ? smooth(0, .65, this.age) : 0
    const offset = hit ? lerp(this.travel, this.distance + 3, advance) : this.travel
    if (this.phase !== 'won') {
      p.x = this.base + this.dir * offset; p.z = this.channel(p.x)
      p.wantYaw = Math.atan2(this.dir * 5, this.channel(p.x + this.dir * 5) - p.z)
    }
    p.target.pitch = -burst * .12
    p.target.jaw = leap ? 1.64 * (1 - smooth(.20, .46, this.age)) : .04
    p.target.tailSwing = Math.sin(g.time * 3.6) * .28
    this.pulse = Math.max(0, this.pulse - dt * .78)
    const tx = this.base + this.dir * (this.distance + (this.rival ? 14.7 + (this.rival.S - 1.32) * 4.798 : 8.4))
    const tz = this.channel(tx)
    this.aim.set(tx, 1.4, tz)
    if (this.rival) {
      const a = this.rival, end = this.phase === 'won', snap = this.phase === 'strike' || leap
      const along = (hit || end ? smooth(.55, 2.4, end ? 2.4 : this.age) * (this.final ? 9 : 17) : 0)
      a.x = tx + this.dir * along; a.z = this.channel(a.x)
      // 最後三公尺先轉頭，讓放手第一格就看見迎面張開的上下顎。
      const retreat = hit && (this.skipped || this.age > .75)
      const face = !retreat && (snap || this.watching || this.distance - this.travel < 3.4)
      a.wantYaw = face ? a.to(p) : retreat ? Math.atan2(-5, this.channel(a.x - 5) - a.z) : this.dir * .93
      a.data.y = -.04 + .08 * Math.sin(g.time * 2.1) + burst * (this.final ? 1.72 : .9) - (end ? 1.2 : 0)
      a.data.pitch = -burst * (this.final ? .13 : .22); a.data.thrash = snap || retreat ? 10 : 3
      a.target.jaw = (!retreat && snap) || this.watching && this.glances === 2 ? 1.5 : this.watching ? .58 : .06
      this.aim.set(a.x, 1.8 + burst * 1.7, a.z)
    } else {
      this.surfacing = Math.min(1, this.surfacing + dt * 1.5)
      for (let j = 0; j < this.fish.length; j++) {
        const f = this.fish[j], t = g.time * (j + 1.8) + j * 7
        const flee = hit && j ? smooth(0, 1.15, this.age) : 0
        f.position.set(tx + this.dir * (j * 1.6 + flee * 7), -.19 + Math.sin(t) * .19 - flee - (1 - this.surfacing) * 1.5, tz + Math.sin(t * .53) * (j ? 2.6 : .66) + (j % 2 ? 1 : -1) * j * .64)
        f.rotation.set(Math.cos(t) * .15, (this.watching ? -1.45 : 0) + Math.sin(t * .8) * .48 + (j % 2 ? 3.14 : 0), Math.sin(t) * .19)
        if (!j) { this.aim.z = f.position.z; f.visible = this.phase !== 'won' && (!leap || this.age < 2) }
      }
    }
    const o = g.objective
    if (o) { o.x = this.aim.x; o.z = this.aim.z; o.h = this.aim.y - ground(o.x, o.z) }
    g.hud.eye(this.watching && !hit ? 1 : 0)
    g.hud.push(this.phase === 'swim' ? this.travel / this.distance : -1)
  }
  // 骨架完成後才對準水線，維持原模型尺寸。魚被咬中後跟著下顎起伏。
  pose() {
    const p = this.g.player, d = p.d, head = d.bones.head
    head.localToWorld(this.eye.copy(d.rest['eye.L']).sub(d.rest.head).setX(0))
    const leap = this.phase === 'hit'
    const rise = leap ? Math.sin(Math.PI * clamp(this.age / 1.25)) : 0
    const y = lerp(1.87, .115, this.depth) + rise * 1.28 + .035 * Math.sin(this.g.time * 4)
    d.position.y += y - this.eye.y; p.rig.y = d.position.y
    wake.value.set(this.eye.x, this.eye.z, .2 + this.pulse * .8, this.pulse > 0 ? 1 + 5 * (1 - this.pulse) : .84 + .16 * Math.sin(this.g.time * 4))
    if (leap && this.fish.length && this.age > .12) {
      const f = this.fish[0]
      f.position.lerp(p.rig.mouth(this.mouth), smooth(.12, .36, this.age))
      f.rotation.z = 1.3 + .28 * Math.sin(this.age * 18)
    }
  }
  dispose() {
    for (const f of this.fish) f.removeFromParent()
    wake.value.set(0, 0, 0, 0)
    this.g.hud.root.classList.remove('bay', 'alert'); this.g.hud.clash(false); this.g.hud.soft(false)
  }
  async round(home: () => void) {
    const g = this.g
    await g.until(() => this.phase === 'hit')
    const next = { step: this.run.step + 1, clean: this.run.clean + +this.clean, skips: this.run.skips + +this.skipped }
    await checkpoint(this, next, home)
    await g.until(() => this.age >= 1.8)
    this.run = next
    if (next.step < total(this.cp)) return this.begin()
    this.phase = 'won'; this.age = 0; g.objective = null; g.clearGuide(); g.hud.show(false); g.hud.pips(next.step, next.step)
    g.audio.play('win'); g.player.roar()
    if (this.rival) { g.weather.set('clear'); g.sky.set('dawn', 3) }
    await g.wait(2.6)
  }
}

export async function playBay(m: Missions, cp: Chapter) {
  const g = m.g, r = resume(cp)
  m.setup(false, 'adult', 0, bigZ(0), cp === 18 ? 1.57 : -1.57, 1, cp === 18 ? 'dawn' : 'rain')
  const b = new Bay(g, cp, r)
  while (b.run.step < total(cp)) await b.round(() => m.onEnd?.())
  const score = rank(b.run)
  g.hud.result(score, 'nextBay', 'againBay')
  let choice = ''
  document.getElementById('againBay')!.onclick = () => { choice = 'replay' }
  document.getElementById('fin')!.onclick = () => { choice = 'home' }
  document.getElementById('nextBay')!.onclick = () => { choice = 'next' }
  let released = !g.input.keyAct()
  await g.until(() => {
    if (!g.input.keyAct()) released = true
    return !!choice || released && g.input.keyAct()
  })
  g.hud.card(null)
  if (choice === 'next') void m.run(cp + 1)
  else if (choice === 'replay') void m.run(cp)
  else m.onEnd?.()
}
