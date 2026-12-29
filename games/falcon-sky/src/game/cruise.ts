import { PerspectiveCamera, Vector3 } from 'three'
import { clamp, damp, smooth } from '../core/math'
import { heightAt, surfaceAt, topAt } from '../world/terrain'
import { roofAt } from '../world/trees'
import { thermals } from '../world/wind'
import type { Marker } from './missions'
import type { Pigeon } from './ai'
import { Festival } from './festival'
import { StormRun } from './storm'
import type { Sim } from './sim'

// 共用一條航線。飛行、光點、鏡頭與觸控都讀同一個世界座標。
const V = Vector3, tmp = new V(), eye = new V(), aim = new V()
const floor = (x: number, z: number) => Math.max(topAt(x, z), roofAt(x, z), 0) + 3
const actions: Record<string, string> = {
  stoop: 'tuck', dive: 'tuck', chase: 'sprint', split: 'sprint', pass: 'prey',
  eagle: 'eagle', herd: 'swarm', drop: 'drop', crosswind: 'quill', land: 'brake',
  ring: 'up', gather: 'up', break: 'up', talon: 'flip', slit: 'roll',
}
export class Cruise {
  festival?: Festival
  storm?: StormRun
  target: Marker = { p: new V(), kind: 'prey' }
  from = new V()
  forward = new V()
  right = new V()
  private prev = new V()
  private route = Array.from({ length: 257 }, () => new V())
  private segments = 1
  bird: Pigeon | null = null
  action = ''
  ready = false
  travel = 0
  private duration = 1
  private offset = 0
  private height = 0
  private going = false
  private push = 0
  private aimed = 0
  private heldAim = false
  side = 0
  private orbit = false
  private pending = 0
  private assisted = false
  private helpedOnce = false
  private released = false
  touching = false
  private idle = 0
  private glimpse = 0
  private errors = 0
  private wrong = false
  private chime = 0
  private skim = 0
  private elapsed = 0
  private first = true
  private review = false
  wait = 0
  lost = 0
  successes = 0
  get assists() { return this.s.st.assists }
  get precise() { return this.s.st.precise }
  constructor(readonly s: Sim) {}
  get showingNest() { return this.glimpse > 0 || this.nearNest }
  get nearNest() { return this.s.cur.id === 'home' && this.travel >= 1 }
  get stick() { return this.glimpse <= 0 }
  get stormHint() {
    if (this.ready || this.firing || this.s.freeze > 0 || this.push !== 0) return 0
    return this.storm?.side || (this.festival?.gust ? this.festival.steer : 0)
  }
  get demo() { return this.ready && (this.wait >= (this.festival ? .65 : 3) || this.errors >= 2 || this.review || !this.s.save.cnt['tap_' + this.action]) }
  get returning() { return this.lost >= 3 || this.wait >= 6 }
  get helping() { return !this.s.save.cnt.manualAim }
  get firing() { return this.pending > 0 }
  get distance() { return this.nearNest ? 0 : this.target.p.distanceTo(this.s.falcon.pos) }
  get preview() {
    if (!this.s.mi || this.storm || this.festival) return 0
    if (this.first && this.s.airCatch) return 1 - smooth(.35, 1.65, this.elapsed)
    return 1 - smooth(this.first ? .65 : .12, this.first ? 2.65 : .95, this.elapsed)
  }
  replay() { this.review = true }
  // 一次只教一種手勢。點標記可以代替推桿，但不能把它記成推過搖桿。
  tap(target = false) {
    if (this.firing || this.s.phase !== 'fly' || this.glimpse > 0) return
    if (!this.ready) {
      // 暗鈕只是預告。提早點不扣分、不排隊，也不算已經做過。
      if (target) { this.going = true; this.s.emit('lock') }
      return
    }
    this.act(false)
  }
  mistake() {
    this.idle = 0; this.helpedOnce = false
    if (++this.errors === 2) { this.s.slow = 1.15; this.review = true }
  }
  private act(auto: boolean) {
    const s = this.s, r = s.airCatch ?? s.sea
    this.assisted = auto
    this.helpedOnce = auto; this.released = false
    if (auto) { s.st.assists++; s.emit('assist') }
    this.ready = false
    if (this.festival) {
      this.pending = this.festival.duration
      s.emit(this.action)
      return
    }
    if (this.storm) {
      this.pending = this.storm.duration
      s.emit(this.action)
      return
    }
    this.pending = r ? 2 : this.nearNest ? .14 : .52
    if (r) {
      if (s.sea) {
        if (auto) s.sea.helped = true
        else s.input.swipe = s.sea.branch
      } else s.input.swipe = s.airCatch!.drift + 2
    } else {
      s.emit(this.nearNest ? 'grab' : 'roll')
      s.falcon.tuck = this.action === 'tuck' ? .85 : 0
      s.falcon.sprint = +(this.action === 'sprint')
      s.slow = .45
    }
  }
  reset() {
    this.first = true
    this.skim = 0
    this.helpedOnce = this.heldAim = false
    this.festival = this.s.mission.festival ? new Festival(this) : undefined
    this.storm = this.s.mission.stormRun ? new StormRun(this) : undefined
    this.successes = 0
    this.begin()
  }
  begin() {
    const s = this.s, f = s.falcon, dest = this.target.p
    if (s.cur.id === 'pick' && s.held) s.next()
    const id = s.cur.id
    this.glimpse = !s.mi && id === 'home' && !this.first ? 1.35 : 0
    this.elapsed = this.idle = this.wait = this.errors = this.pending = this.lost = this.push = this.chime = 0
    this.going = this.ready = this.review = this.assisted = this.wrong = this.orbit = false
    this.offset = this.height = this.travel = this.side = 0
    this.aimed = 0
    this.bird = null
    this.action = actions[id] ?? ''
    f.tuck = f.sprint = f.brake = 0
    const featherTarget = s.trail.motes[0]
    featherTarget.on = false
    if (this.festival) {
      this.festival.begin()
      this.wrong = this.helpedOnce && (s.input.y < -.45 || s.input.x * this.festival.steer < -.3)
      return
    }
    if (this.storm) {
      this.storm.begin()
      if (this.storm.steer * s.input.x > .25) this.push = -1
      return
    }
    if (s.airCatch || s.sea) {
      // 舊檔可能存於略過動畫中，不能接著把自動側翻當作新輸入。
      if (s.sea) s.sea.helped = false
      this.special(); return
    }
    const home = id === 'home' || id === 'land'
    const hunt = id === 'stoop' || id === 'dive' || id === 'chase'
    const thermal = id === 'reach' || id === 'break' || s.mi === 2 && id === 'seek'
    const feather = (s.mi === 1 && id === 'seek') || id === 'crosswind'
    // 第一眼已飛到外海，鴿子在正前方。
    if (this.first && s.mi === 0 && !home) f.pos.copy(s.nest).add(tmp.set(-32, 12, -21))
    else if (this.first && !s.mission.place && !home) f.pos.y = floor(f.pos.x, f.pos.z) + 7
    this.from.copy(f.pos)
    this.forward.copy(f.vel).setY(0).normalize()
    if (!s.mi && !home) this.forward.set(-.84, 0, -.54).normalize()
    if (!this.forward.lengthSq()) this.forward.set(0, 0, -1)
    this.right.set(-this.forward.z, 0, this.forward.x)
    dest.copy(f.pos).addScaledVector(this.forward, hunt ? 74 : 60)
    this.target.kind = 'prey'
    if (home) {
      dest.copy(s.nest); this.target.kind = id !== 'land' ? 'nest' : s.mission.home?.k === 'light' ? 'beacon' : s.mission.home?.k === 'ledge' ? 'ledge' : 'perch'
      this.action = s.held && id === 'home' ? 'family' : 'brake'
    } else if (feather) {
      this.side = s.cur.bank ?? 1
      this.action = this.target.kind = 'quill'
      dest.addScaledVector(this.right, this.side * 5)
    } else if (thermal) {
      const q = s.mission.gust ? s.gust : thermals[s.at]
      dest.set(q.x, Math.max(floor(q.x, q.z) + 22, Math.min(f.pos.y + 6, q.top - 64)), q.z)
      this.target.kind = s.at === 10 ? 'light' : 'thermal'
      this.action = 'up'
    } else if (id === 'lead') {
      dest.copy(s.away); this.target.kind = 'sun'
    } else if (id === 'herd' || id === 'split') {
      dest.copy(s.murmur.c); this.target.kind = 'swarm'
    } else if (id === 'join' || id === 'pass') {
      this.target.kind = 'mate'
      if (s.mate.mode === 'off') s.mate.spawn(dest)
      if (id === 'pass' && !s.mate.has) s.mate.has = s.spare()
    } else if (id === 'eagle') {
      this.target.kind = 'eagle'
      if (s.eagle.mode === 'off') s.eagle.spawn('raid', dest)
    } else if (id === 'drop' || id === 'lift' || id === 'watch') {
      this.target.kind = 'family'
      if (id === 'lift') dest.y += 34
      if (id === 'drop') dest.y -= 5
      if (id === 'watch') dest.copy(f.pos).addScaledVector(this.forward, 16).y -= 4
    } else if (hunt) {
      const chase = id === 'chase'
      const q = this.bird = s.gift ?? (chase ? s.runner.q : s.spare(s.mission.steps[s.step - 1]?.id === 'split' ? 'starling' : s.flock.k.id))
      if (chase) s.runner.run = true
      q.hide = false; q.st = 'stray'; q.limp = 0; q.v.copy(this.forward).multiplyScalar(11)
      dest.y = s.mi ? floor(dest.x, dest.z) + 2 : f.pos.y + 1
    } else {
      const m = s.cur.marker?.(s)
      if (m) { dest.copy(m.p); this.target.kind = m.kind }
      // 舊的自由操控標記在鳥群上空，巡航已有避障路徑，光圈直接套在鳥群上。
      if (id === 'seek' && m?.kind === 'flock') dest.copy(s.flock.c)
      if (id === 'seek' && m?.kind === 'swarm') dest.copy(s.murmur.c)
    }
    if (!home) dest.y = Math.max(dest.y, floor(dest.x, dest.z) + 1)
    this.forward.subVectors(dest, f.pos).setY(0).normalize()
    if (!this.forward.lengthSq()) this.forward.set(0, 0, -1)
    this.right.set(-this.forward.z, 0, this.forward.x)
    if (feather) {
      featherTarget.p.copy(dest); featherTarget.on = true; featherTarget.t = .4
    }
    this.duration = s.mi === 0 && this.bird ? .85 : this.action ? (home ? 4.6 : this.first ? 3.7 : 3) : id === 'watch' ? 1.15 : this.first ? 2.75 : 1.6
    if (!this.first && this.action) this.duration = Math.max(this.duration, Math.min(8, this.from.distanceTo(dest) / 86))
    this.plan()
    this.pose(0)
  }
  // 每段起飛時採樣地形、樹冠及屋頂，前後各掃一遍，提早抬頭越過障礙。
  private plan() {
    const b = this.target.p, a = this.from, d = a.distanceTo(b)
    const n = this.segments = clamp(Math.ceil(d / 5), 2, this.route.length - 1)
    for (let i = 0; i <= n; i++) {
      const p = this.route[i].lerpVectors(a, b, i / n)
      p.y = Math.max(p.y, floor(p.x, p.z))
    }
    for (let i = n - 1; i >= 0; i--) this.route[i].y = Math.max(this.route[i].y, this.route[i + 1].y - d / n * .55)
    for (let i = 1; i <= n; i++) this.route[i].y = Math.max(this.route[i].y, this.route[i - 1].y - d / n * .65)
  }
  private sample(t: number, p: Vector3) {
    const u = clamp(t) * this.segments, i = Math.min(Math.floor(u), this.segments - 1)
    p.lerpVectors(this.route[i], this.route[i + 1], u - i)
    const end = this.route[this.segments], target = this.target.p
    p.x += (target.x - end.x) * t; p.z += (target.z - end.z) * t
    p.y = Math.max(p.y, floor(p.x, p.z))
    return p
  }
  // 只畫前方，近處密一點。海蝕門岔路沿用場景本身的曲線。
  point(k: number, p: Vector3) {
    const s = this.s, r = s.sea, a = s.airCatch
    if (this.festival) return this.festival.point(k, p)
    if (this.storm) return this.storm.point(k, p)
    if (r) return r.point(r.distance + k * ((r.gates[r.index] ?? r.last + 165) - r.distance), p, true)
    if (a && a.out) return a.point(a.distance + k * (a.last + 80 - a.distance), p)
    if (a || this.orbit || this.nearNest) return p.lerpVectors(s.falcon.pos, this.target.p, k)
    const start = this.fraction()
    this.sample(start + k * (1 - start), p)
    p.addScaledVector(this.right, this.offset * (1 - k))
    p.y = Math.max(p.y + this.height * (1 - k), floor(p.x, p.z))
    if (k === 1) p.copy(this.target.p)
    return p
  }
  private fraction() {
    const end = 1 - Math.min(.35, (this.side ? 9 : !this.s.mi && this.bird ? 8 : 5) / Math.max(1, this.from.distanceTo(this.target.p)))
    return this.travel * (this.pending ? 1 - (1 - end) * (this.pending / .52) ** 2 : end)
  }
  private pose(dt: number) {
    const s = this.s, f = s.falcon, p = f.pos, d = this.target.p, id = s.cur.id
    this.prev.copy(p)
    if (this.bird) {
      const lead = s.mi ? 12 : 67 - 28 * this.travel
      d.copy(this.route[this.segments]).addScaledVector(this.forward, -lead * (1 - this.travel))
      d.y = Math.max(d.y + .35 * Math.sin(s.t * 2.2), floor(d.x, d.z) + 1)
    }
    if (id === 'watch' && s.kids.target) s.kids.target.p.lerpVectors(this.from, d, this.travel)
    if (this.orbit) {
      const r = s.ring
      r.t += dt; r.a += dt * 1.65; r.kettle = Math.min(18, r.t * 7); r.str = 1
      p.set(r.c.x + Math.sin(r.a) * 9, r.c.y + Math.min(45, r.t * 10), r.c.z + Math.cos(r.a) * 9)
      p.y = Math.max(p.y, floor(p.x, p.z)); r.core.copy(r.c).setY(p.y)
      d.copy(r.core).y += 3
      if (s.at === 10) s.gather = clamp(r.t / 2.2)
      f.bank = .54
    } else {
      this.point(0, p)
      if (this.bird) {
        const lift = this.firing ? (this.pending / .52) ** 2 : 1
        p.y += (s.mi ? 3 : 1) * this.travel * lift + (d.y - this.route[this.segments].y) * (1 - lift)
      }
      f.bank = damp(f.bank, -.12 * this.offset, 7, dt)
    }
    if (dt) f.dist += this.prev.distanceTo(p)
    const speed = dt ? clamp(this.prev.distanceTo(p) / dt, 7, 94) : 18
    f.air.copy(this.forward)
    if (this.orbit) f.air.set(Math.cos(s.ring.a), .3, -Math.sin(s.ring.a))
    else f.air.y = clamp((d.y - p.y) / Math.max(6, p.distanceTo(d)), -.64, .54)
    f.air.normalize().multiplyScalar(speed); f.vel.copy(f.air)
    f.phase += dt * 22; f.flapping = this.ready ? .76 : .31; f.agl = p.y - surfaceAt(p.x, p.z)
    f.load = 1 + Math.abs(f.bank) * 2
    if (this.bird) {
      const q = this.bird
      q.phase += 4 * dt; q.p.copy(d); q.bank = .2 * Math.sin(s.t * 3)
      if (!s.mi) s.giftK = this.travel
    }
    if (id === 'eagle') { s.eagle.p.copy(d); s.eagle.v.copy(f.vel).negate(); s.eagle.phase += dt * 10 }
    if (id === 'pass' || id === 'join') { s.mate.p.copy(d); if (s.mate.has) s.mate.has.p.copy(d).y -= .22; s.mate.phase += dt * 20; s.mate.v.copy(f.vel); s.mate.flap = .5 }
    if (s.held) { s.held.p.copy(p); f.carry = 1 }
    if (s.kids.n) {
      const watching = id === 'watch' && s.kids.pick && !s.kids.pick.fed
      s.kids.step(dt, s.t, f, s.kids.target, s.nest, s.emit, s.ring)
      if (watching && s.kids.pick?.fed) s.save.cnt.teach = (s.save.cnt.teach ?? 0) + 1
    }
    if (id === 'drop' || id === 'lift') s.kids.learner(p)?.p.copy(d)
    if (s.murmur.on) {
      if (s.murmur.mode === 'beam' || s.murmur.mode === 'away') s.murmur.swirl(dt, f, s.ring, s.gather)
      else s.murmur.step(dt, f, s.emit, false)
    }
    if (s.crows.mode !== 'off') {
      const mob = s.crows.mode === 'mob'
      f.invuln = 1
      s.crows.step(dt, s.t, f, s.emit)
      if (mob && s.crows.mode !== 'mob') s.save.cnt.crows = (s.save.cnt.crows ?? 0) + 1
    }
    if (s.flock.active) s.flock.step(dt, s.t, f, null, 99, 1, s.emit)
    if (!s.mission.place && s.mi && !s.mission.catchRun) s.meadow.step(dt, f, true, s.emit)
    if (this.target.kind === 'flock') d.copy(s.flock.c)
    else if (this.target.kind === 'swarm') d.copy(s.murmur.c)
    else if (id === 'seek' && this.target.kind === 'prey' && s.runner.on) d.copy(s.runner.q.p)
    s.topSpeed = Math.max(s.topSpeed, speed); s.save.best = Math.max(s.save.best, s.kmh)
  }
  private special() {
    const s = this.s, a = s.airCatch, r = a ?? s.sea!
    if (a && !a.out) {
      this.target.kind = 'prey'
      // 交接時獵物還在腳下。先看前方的伴侶，再跟著牠放開的獵物。
      const since = (a.distance - (a.drops[a.index - 1] ?? -1e4)) / a.speed
      this.target.p.copy(a.food.p)
      if (since < 2.6) {
        this.target.kind = 'mate'
        this.target.p.lerp(a.point(a.distance + 10, tmp), 1 - smooth(2.1, 2.6, since))
      }
    } else if (a) {
      this.target.kind = 'mate'
      a.point(a.last + 80, this.target.p)
    } else {
      this.target.kind = r.out ? 'sun' : 'slit'
      this.target.p.copy(s.sea!.target)
    }
    this.travel = clamp(1 - (r.eta - .64) / 3)
    this.ready = !this.firing && r.ready && r.eta <= (this.helping ? .82 : .64)
    this.forward.copy(s.falcon.vel).normalize()
  }
  private success() {
    const s = this.s
    const first = !this.assisted && !s.save.cnt['tap_' + this.action]
    if (!this.assisted) {
      this.successes++
      s.save.cnt['tap_' + this.action] = 1
      if (this.festival ? this.festival.perfect : this.storm ? this.action === 'shield' && this.wait < 1.15 : this.wait < .65) s.st.precise++
      s.emit('learned', this.action)
    }
    s.freeze = first ? .19 : .075
    s.emit('sparkle', first)
    this.first = false
  }
  private finish() {
    const s = this.s, id = s.cur.id
    this.first = false
    if (this.action) this.success()
    const count = (k: string) => { s.save.cnt[k] = (s.save.cnt[k] ?? 0) + 1 }
    if (id === 'home' || id === 'land' || id === 'lead') {
      if (id === 'lead' && !s.st.released) { s.murmur.mode = 'away'; count('beam'); s.st.released = 1; s.emit('freed'); s.recordStep() }
      if (s.held) s.emit('caughtHome', true)
      s.arrive(); return
    }
    if (this.bird) {
      const q = this.bird
      s.st.hits++; s.slow = .65; s.emit('caughtHome', false)
      s.gift = null; q.st = 'held'; q.limp = 1
      if (id === 'chase') { s.runner.run = s.runner.on = false; count(s.mission.place ? 'city' : 'runner') }
      if (s.mission.steps[s.step + 1]?.id === 'pass') { s.mate.has = q; s.mate.set('bring') }
      else s.held = q
    } else if (id === 'pass') {
      s.held = s.mate.has; s.mate.has = null; count('pass'); s.emit('grab'); s.emit('caughtHome', false)
    } else if (id === 'drop' && s.held) s.letGo()
    else if (id === 'watch') {
      const k = s.kids.pick
      if (k && !k.fed) { k.fed = true; k.st = 'eat'; k.has = s.kids.target; count('teach'); s.emit('kidCatch', k) }
      s.kids.target = null
    } else if (id === 'eagle') {
      s.eagle.hp--; s.emit('eagleHit'); count('eagle')
      if (s.eagle.hp <= 0) s.eagle.mode = 'leave'
    } else if (id === 'herd') s.serve(s.kids.birds.find(k => k.st === 'wait')?.id ?? 0)
    else if (id === 'split') {
      s.st.splits++; s.flock.burst(s.falcon.pos, this.forward); s.emit('split')
    }
    if (this.orbit) {
      s.ring.on = false; s.emit('ringOff', true)
      if (s.ring.kettle >= 8) count('kettle')
      if (s.at === 10) { s.gather = 1; s.emit('dawn') }
    }
    if (this.side) s.emit('mote', { n: s.step + 1, p: s.falcon.pos })
    if (this.action && !this.assisted) s.style(s.cur.text, this.wait < .65 ? 120 : 45)
    // 收翅和接住合為一次。保留原章節的步號、進場事件和檢查點。
    do s.next()
    while (s.step < s.mission.steps.length - 1 && ['pick', 'ring', 'gather', 'sail', 'break'].includes(s.cur.id))
    this.begin()
  }
  tick(dt: number, real: number) {
    const s = this.s, f = s.falcon, r = s.airCatch ?? s.sea
    if (s.freeze > 0) return
    if (this.glimpse > 0) { this.glimpse -= real; return }
    this.elapsed += real; s.stepT += dt; s.t0 += dt
    // 指向上方標記也能出手。每次都要在亮圈時推對，沿用上一步按住的方向不算。
    if (s.input.y < .2) this.heldAim = false
    if (this.helpedOnce) {
      if (Math.abs(s.input.x) + Math.abs(s.input.y) < .1) this.released = true
      else if (this.released) this.helpedOnce = false
    }
    if (this.ready && !this.heldAim && s.input.y > .4 && Math.abs(s.input.x) <= s.input.y * 1.1) {
      this.aimed += real
      if (this.aimed >= .18) { this.heldAim = true; this.act(false) }
    } else this.aimed = 0
    if (this.festival) {
      const run = this.festival
      const wrong = s.input.y < -.45 || s.input.x * run.steer < -.3
      if (wrong && !this.wrong && !this.helpedOnce) this.mistake()
      if (s.input.x * run.steer > .25) this.push += real
      else this.push = 0
      this.wrong = wrong
      this.lost = wrong ? this.lost + real : 0
      if (this.ready) {
        this.wait += real
        if (this.helping && !this.helpedOnce && this.wait >= 10 &&
            (this.errors >= 2 || wrong || s.save.cnt['tap_' + this.action])) this.act(true)
      }
      const acting = this.firing
      if (acting) this.pending = Math.max(0, this.pending - real)
      run.pose(dt, real, acting ? 1 - this.pending / run.duration : 0)
      // 最後一次落腳已不可撤回。日出開始就存，剩下的鏡頭播完再切結算。
      if (s.res) { if (!this.pending) s.arrive(); return }
      if (acting && (!this.pending || run.final && run.sun > 0)) {
        this.success()
        if (!this.assisted) {
          if (!run.kick) s.st.hits++
          s.st.style += run.perfect ? 150 : 45
        }
        if (run.final) { s.finish(); return }
        s.next(); this.begin()
      } else if (!acting && !this.ready && this.travel === 1) {
        this.ready = true; s.emit('lock')
      }
      return
    }
    if (this.storm) {
      const run = this.storm, x = s.input.x, y = s.input.y
      const wrong = x * run.steer < -.25 || y < -.45
      this.lost = wrong ? this.lost + real : 0
      if (!this.firing && this.ready) {
        this.wait += real
        // 長推錯向也給出口。上一段已代做時，繼續等一個新的手勢。
        if (this.helping && !this.helpedOnce && this.wait >= 10 && (this.errors || wrong || s.save.cnt['tap_' + this.action])) this.act(true)
      }
      const acting = this.firing
      if (acting) this.pending = Math.max(0, this.pending - real)
      run.pose(dt, real, acting ? 1 - this.pending / run.duration : 0)
      if (s.res) { if (!this.pending) s.arrive(); return }
      if (acting && (!this.pending || run.clear > 0)) {
        this.success()
        if (!this.assisted) {
          if (this.action === 'shield') s.st.hits++
          s.st.style += this.wait < 1.15 ? 120 : 45
        }
        if (this.action === 'beacon') { s.finish(); return }
        s.next(); this.begin()
      } else if (!acting) {
        if (!this.ready && this.travel === 1) { this.ready = true; s.emit('lock') }
        if (run.steer * x <= .25) this.push = 0
        else if (this.push >= 0) this.push += real
        if (this.ready && run.side && this.push >= .18 && y > -.45) this.act(false)
      }
      return
    }
    if (this.ready) {
      this.wait += real
      // 每次代做只限一個動作。長按不交出控制，下一步需有新嘗試才再計時。
      const learned = s.save.cnt['tap_' + this.action]
      const trying = Math.abs(s.input.x) + Math.abs(s.input.y) > .01
      if (trying || this.touching) this.idle = 0
      else this.idle += real
      // 連續推錯只會觸發一次 mistake，海門、接食和巢邊甚至不走方向判定。
      // 從未輸入就等玩家。代做後仍需一次新嘗試，不能一路自動完成。
      if (this.helping && !this.helpedOnce && (this.wait >= 10 && (this.errors >= 2 || trying) || learned && this.idle >= 20)) this.act(true)
    }
    if (r) {
      const a = s.airCatch
      // 接力長直線也要有節奏，最長七秒就到下一個可操作點。
      const speed = r.eta > 2 && !r.out ? 2.25 : 1
      const ev = a ? a.tick(s, dt * speed) : s.sea!.tick(s, dt * speed, real)
      s.topSpeed = Math.max(s.topSpeed, f.speed)
      if (ev === 'end') { s.arrive(); return }
      if (ev) {
        if (ev === 'home') { s.airCatch = null; s.mate.set('escort'); s.emit('returnFlight') }
        else { this.success(); if (a) s.emit('caughtHome', false) }
        s.next(); this.begin()
      } else this.special()
    } else if (this.firing) {
      // 在切換目標之前先看見抓取與羽毛。動作只觸發一次。
      if (this.bird && this.pending > .22 && this.pending - real <= .22) {
        const q = this.bird
        s.freeze = .075
        s.emit('hit', { p: q.p.clone(), v: q.v.clone(), k: q.k, gift: !s.mi })
      }
      this.pending -= real
      if (this.pending <= 0) { this.finish(); return }
      this.offset = damp(this.offset, 0, 11, real); this.height = damp(this.height, 0, 11, real)
      this.pose(dt)
    } else {
      const x = this.stick && !this.nearNest ? s.input.x : 0, y = this.stick && !this.nearNest ? s.input.y : 0
      const wrong = this.side ? x * this.side < -.28 : y < -.45
      if (wrong && !this.wrong && !this.helpedOnce) this.mistake()
      this.wrong = wrong; this.lost = wrong ? this.lost + real : 0
      const gain = 1 - (wrong ? .6 : 1) * smooth(.72, 1, this.travel)
      this.offset = damp(this.offset, x * gain * 5, 6, dt)
      this.height = damp(this.height, y * gain * 4, 6, dt)
      if (this.side) this.push = x * this.side > (this.helping ? .2 : .5) ? this.push + real : 0
      this.travel = clamp(this.travel + dt * (this.going ? 1.35 : 1) / this.duration)
      this.pose(dt)
      if (this.travel >= 1) {
        if (!this.action) { this.finish(); return }
        if (this.action === 'up' && !this.orbit) {
          const q = s.mission.gust ? s.gust : thermals[s.at]
          this.orbit = true; s.ring.start(s, q)
          s.ring.c.copy(this.target.p); s.ring.r = 9
          s.ring.a = Math.atan2(f.pos.x - s.ring.c.x, f.pos.z - s.ring.c.z)
        }
        this.ready = !this.orbit || s.ring.t >= (s.at === 10 ? 2.2 : 1.65)
        if (this.ready && this.side && this.push >= .18 && y > -.45) { s.save.cnt.m_steer = 1; this.act(false) }
      }
    }
    // 巡航也累計原有的拍翅、貼水與低空俯衝成績。
    if (f.flapping > .4 && !this.ready) s.st.flap += dt
    if (this.bird && this.firing && f.tuck > .5 && f.agl < 15 && f.speed > 40) s.st.low = 1
    this.skim = f.agl < 7 && f.speed > 15 && heightAt(f.pos.x, f.pos.z) < 0 ? this.skim + dt : 0
    if (this.skim > .9) {
      this.skim = -4; s.st.skim++
      s.save.cnt.skim = (s.save.cnt.skim ?? 0) + 1
    }
    if (!this.firing && (this.chime -= real) <= 0) {
      this.chime = this.ready ? 1.35 : 1.5 - this.travel
      if (this.travel > .25) s.emit(this.ready ? 'lock' : 'lostLock')
    }
  }

  get automatic() { return this.assisted }
  // 固定翼展與目標的構圖，只有預覽時沿航線向前推近。
  camera(cam: PerspectiveCamera) {
    if (this.festival) return this.festival.camera(cam)
    if (this.storm) return this.storm.camera(cam)
    const s = this.s, p = s.falcon.pos, b = this.target.p
    const v = tmp.subVectors(b, p)
    if (v.lengthSq() < .04) v.copy(this.forward)
    v.normalize()
    // 俯衝時拉廣視野並側移，保留前方景深。平飛時靠近背羽，讓開中央標記。
    const zoom = this.preview
    const hunt = s.mi === 4 || s.mi === 7 || s.mi === 10
    const dive = hunt ? smooth(.16,.79,-v.y) : 0
    const night = s.mi === 11 && this.orbit ? smooth(0,.8,s.ring.t) : 0
    // 穿縫時翼展轉成垂直，順著側翻把機位退回原距離。
    const closeUp = hunt ? 1-smooth(.50,.83,-v.y) : s.mi === 9 && s.cur.id === 'land' ? 1 : s.mi === 11 ? 1-night :
      s.mi === 14 || s.mi === 15 ? 1-Math.abs(s.sea?.roll ?? 0) : 0
    const fov = 50 + 34*dive + 18*night
    const back = clamp((s.airCatch ? 4.35 : 5.15) / cam.aspect, 1.75, 3.15) * (1 - .48*dive - .29*night) * (1 - .27*closeUp)
    eye.copy(p).addScaledVector(v, -back)
    aim.set(-v.x * v.y, 1 - v.y * v.y, -v.z * v.y).normalize()
    eye.addScaledVector(aim, back * (.32 - .06*dive + .17*night + .09*closeUp))
    if (dive) eye.addScaledVector(this.right, back * .32*dive)
    if (zoom) {
      aim.copy(b).addScaledVector(v, -(this.bird ? 6 : 10))
      aim.y += 1.3; eye.lerp(aim, zoom)
    }
    if (!s.sea && !s.airCatch) {
      // 崖緣忽然升高時，先沿視線拉近，單獨抬高鏡頭會把獵隼擠出下緣。
      if (!zoom) for (let i = 0; i < 4 && eye.y < topAt(eye.x, eye.z) + .6; i++) eye.lerp(p, .25)
      eye.y = Math.max(eye.y, topAt(eye.x, eye.z) + .6)
    }
    cam.position.copy(eye)
    cam.up.set(0, 1, 0)
    // 機位從目標退回獵隼時，注視點不可退得比機位快，否則會瞬間回頭。
    cam.lookAt(b)
    // 高樓後方有牆時機位會被推近，留出小螢幕上箭頭與獵物的翼展。
    const close = this.bird ? 1 - smooth(7,10,eye.distanceTo(b)) : 0
    cam.rotateX((-.095 + .052 * close + .14*dive - .082*night - .012*closeUp) * (1 - zoom))
    if (this.side) cam.rotateY(this.side * .17 * (1 - this.travel))
    cam.fov = fov; cam.near = .09; cam.updateProjectionMatrix()
  }
}

