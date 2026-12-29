import { Quaternion, type Vector3 } from '@babylonjs/core/Maths/math.vector'
import { clamp, damp, hdist, smooth, V } from '../core/math'
import { save, store, type CargoSave } from '../core/save'
import type { Game } from './game'
import type { Mission } from './missions'
import type { SlingView } from '../ships/sling'

const SPAN = 24
export const station = [-9, 9, 328] as const
const LIMIT = 215

/** 定高吊運。右桿控制吊點速度，繩下的貨物有獨立的角度和角速度。 */
export class Sling {
  readonly base: Vector3
  readonly depot: Vector3
  readonly target = V()
  readonly cargo = V()
  readonly bridge: boolean
  private view!: SlingView
  n = 0
  returning = false
  angle = 0.32
  omega = 0
  private pitch = 0
  private rate = 0
  private stalled = 0
  private best = Infinity
  private nextSave = 8
  private corrected = false
  private approach = false
  private guide = false
  private missed = 0
  private precise = 0
  private assisted = false
  private drop = 0
  private startDrop = V()
  private lit = 0
  private ping = false
  deliveryTime?: number
  finale = 0
  ready = false
  bearing = 0
  get count() { return this.bridge ? 3 : 1 }
  get remaining() { return Math.max(0, Math.ceil(LIMIT - this.g.elapsed)) }
  get stars() {
    return this.assisted ? 1 : this.precise === this.count && this.missed <= 1 && (this.deliveryTime ?? this.g.elapsed) <= (this.bridge ? LIMIT : 90) ? 3 : 2
  }
  get done() { return this.finale >= (this.bridge ? 10 : 8) }
  get offset() { return this.cargo.x - this.target.x }
  get close() { return this.approach && !this.returning && !this.finale && !this.drop }
  constructor(private g: Game, readonly id: 'm14' | 'm15') {
    this.bridge = id === 'm15'
    const v = g.valley!
    this.base = this.bridge ? v.river(306, 10) : v.at(...station)
    this.depot = v.river(this.bridge ? 133 : 90, 8)
  }
  start(r?: CargoSave) {
    const g = this.g
    this.n = g.aboard = r?.n ?? 0
    this.returning = !!r?.back
    this.assisted = !!r?.aid
    this.precise = r?.perfect ?? 0
    this.missed = r?.miss ?? 0
    this.angle = r?.angle ?? this.angle
    this.omega = r?.omega ?? 0
    g.place(V(r?.x ?? this.depot.x, 31, r?.z ?? this.depot.z), 0)
    g.waves.channel = this.base.x
    this.pitch = r?.pitch ?? 0; this.rate = r?.rate ?? 0
    g.fl.vel.set(r?.vx ?? 0, 0, r?.vz ?? 0)
    this.view = g.buildSling(this)
    this.route()
    this.corrected = !!r?.corrected
    this.guide = !!r?.guide
    // 已進槽的吊貨續飛時別再加一次橫風，也要保留放寬的對位窗口。
    if (r) {
      this.approach = r.approach ?? Math.abs(r.z-this.target.z) < 4
      this.best = hdist(g.fl.pos, this.target)
      this.stalled = r.stalled ?? 0
    }
    g.spotOn(!this.bridge)
    if (this.n === this.count) { this.deliveryTime = r?.t; this.end() }
    else g.setAction({ icon: 'sling', label: '放下吊貨', ready: () => this.ready, fn: mine => this.release(mine),
      miss: () => {
        if (!this.close) return
        this.missed++; g.snd.thud(0.35); g.buzz(22); g.shakeBy(0.25)
        g.hud.les.again()
      } })
  }
  private route() {
    this.target.copyFrom(this.returning ? this.depot : this.base)
    if (this.bridge && !this.returning) this.target.x += (this.n - 1) * SPAN
    this.best = Infinity
    this.stalled = 0
    this.corrected = this.guide = this.approach = false
    this.g.goal(this.returning ? '取貨' : this.bridge ? '架橋' : '送電', () => this.target)
  }
  checkpoint() {
    const g = this.g
    if (g.mode === 'result' || g.mission?.id !== this.id) return
    const p = g.fl.pos
    ;(save.cargo ??= {})[this.id] = { n: this.n, back: this.returning, x: p.x, z: p.z, angle: this.angle, omega: this.omega,
      approach: !this.drop && this.approach, stalled: this.drop ? 0 : this.stalled,
      pitch: this.pitch, rate: this.rate, vx: this.drop ? 0 : g.fl.vel.x, vz: this.drop ? 0 : g.fl.vel.z,
      t: this.deliveryTime ?? g.elapsed, miss: this.missed, perfect: this.precise, aid: this.assisted || this.guide, corrected: this.corrected, guide: this.guide }
    save.cargoLast = this.id
    store()
  }
  private release(mine: boolean) {
    const g = this.g
    this.ready = false
    this.drop = 0.001
    this.startDrop.copyFrom(this.cargo)
    const clean = mine && this.corrected && !this.guide
    if (clean) g.hud.les.got('sling', false)
    else this.assisted = true
    if (clean && Math.abs(this.offset) < 0.67 && Math.abs(this.angle) < 0.105) {
      this.precise++; g.hud.pop('★')
    }
    g.snd.clip(); g.buzz(28)
    // 放手即提交這一節，動畫中離開不必再吊一次。
    this.corrected = false; this.guide = false
    this.n++; g.aboard = this.n
    this.returning = this.n < this.count
    if (!this.returning) this.deliveryTime = g.elapsed
    this.checkpoint()
  }
  dispose() { this.view?.dispose() }
  private end() {
    this.finale = 0.001
    this.g.setAction(null); this.g.goal('', null)
    this.g.fl.vel.setAll(0)
    this.g.snd.good()
  }
  /** 量測專用，呼叫端已由 __game 隔離存檔。 */
  preview(finale: boolean) {
    this.n = this.g.aboard = this.count - 1
    this.returning = false; this.route()
    this.g.fl.pos.copyFrom(this.target); this.g.fl.pos.y = 30
    this.g.fl.vel.setAll(0); this.angle = 0.36; this.omega = 0
    if (finale) { this.n = this.g.aboard = this.count; this.end() }
    else this.g.fl.pos.x += 5
  }
  private guided(dt:number) {
    const g=this.g,p=g.pilot!,d=hdist(this.target,g.fl.pos)
    if(this.returning && d<2) {
      this.returning=false; this.angle=-.25; this.omega=0
      this.pitch=this.rate=0
      g.snd.clip();g.buzz(26);this.route();this.checkpoint()
      return
    }
    this.approach=d<9
    this.angle=damp(this.angle,-g.fl.vel.x*.013,3.8,dt)
    this.pitch=damp(this.pitch,-g.fl.vel.z*.013,3.8,dt)
    this.positionLoad()
    this.ready=!this.returning && d<3 && Math.abs(this.offset)<3.8
    this.corrected=this.ready
    this.guide=p.returning
    if(this.guide)this.assisted=true
    if((this.nextSave-=dt)<=0){this.nextSave=8;this.checkpoint()}
  }
  private fly(dt: number) {
    const g = this.g, { pos: p, vel: v } = g.fl, a = this.target
    const dx = a.x - p.x, dz = a.z - p.z, d = Math.hypot(dx, dz)
    if (d < this.best - 1) { this.best = d; this.stalled = 0 }
    else this.stalled += dt
    // 長時間無進展才牽引到位，仍要自己點放下。牽引的這一節不寫入學習。
    if (this.stalled > 45) this.guide = this.assisted = true
    g.aid = this.guide
    const near = Math.abs(dz) < 4
    if (near && !this.approach) {
      this.approach = true
      this.omega += (this.n === 1 ? -1 : 1) * (this.bridge ? 0.42 : 0.34)
      g.snd.creak(0.65); g.shakeBy(0.22)
    }
    const sx = this.guide ? clamp(dx, -1, 1) : g.hand.right
    const sz = this.guide ? clamp(dz, -1, 1) : g.hand.fwd
    const speed = this.returning ? 7.2 : this.bridge ? 4.6 : 4.1
    const vx = v.x, vz = v.z
    // 接近時縮短煞車距離。吊點進入槽口後鎖住縱向，仍可左右修正。
    const lock = Math.abs(dz) < 1.6
    const align = Math.abs(dx) < 1.05 && near
    v.x = damp(vx, align ? dx * 2 : sx * (near ? 2.8 : speed), near ? 5 : 2.2, dt)
    v.z = damp(vz, lock ? dz * 2 : sz * speed, lock ? 6 : 2.2, dt)
    p.x = clamp(p.x + v.x * dt, this.base.x - 39, this.depot.x + 25)
    p.z = clamp(p.z + v.z * dt, this.depot.z - 4, this.base.z + 4)
    p.y = damp(p.y, 31 + 0.3 * Math.sin(g.time * 1.7) - (this.returning ? 0 : 2 * smooth(18, 1, d)), 2, dt)
    if (!this.guide && Math.abs(sx) > 0.12 && sx * dx > 0 && Math.abs(dx) > 1) this.corrected = true
    if (this.returning && d < 2) {
      this.returning = false; this.angle = -0.3; this.omega = 0
      this.pitch = this.rate = 0; this.positionLoad()
      g.snd.clip(); g.buzz(26)
      this.route(); this.checkpoint(); return
    }
    const gust = (this.bridge ? 0.12 + this.n * 0.035 : 0.09) * Math.sin(g.elapsed * 0.89 + this.n * 2)
    // 正中上方順著貨物橫移輕推，吊點跟進消擺。推反方向則維持原本的擺幅。
    const catching = align && lock && !this.returning && !this.guide
    const follow = catching ? Math.max(0, sx * Math.sign(this.omega)) : 0
    // 小幅擺動時順推會先把速度壓到 0.06 以下，仍須推對方向且貨物確實在動。
    if (follow > 0.18 && Math.abs(this.omega) > 0.02) this.corrected = true
    const drag = this.guide ? 2 : 0.24 + 1.8 * follow
    // 12 m 吊索，兩軸阻尼鐘擺。吊點加速時貨物落後，煞停時向前甩。
    this.omega += (gust - 9.81 / 12 * Math.sin(this.angle) - drag * this.omega) * dt - (v.x - vx) * Math.cos(this.angle) / 12
    this.rate += (-9.81 / 12 * Math.sin(this.pitch) - 0.48 * this.rate) * dt - (v.z - vz) / 12
    this.angle = clamp(this.angle + this.omega * dt, -0.68, 0.68)
    this.pitch = clamp(this.pitch + this.rate * dt, -0.46, 0.46)
    const x = this.positionLoad()
    const width = this.guide ? 3 : (g.soft ? 1.65 : 1.2) + (this.missed >= 3 || this.stalled > 20 ? 0.55 : 0)
    this.ready = (this.corrected || this.guide) && !this.returning && d < 1.9 && Math.abs(this.offset) <= width && Math.abs(x) <= width && Math.abs(this.cargo.z - a.z) < 2.3
    if (this.ready && !this.ping) { g.snd.clip(); g.buzz(12) }
    this.ping = this.ready
    const catchUp = catching && (!this.corrected || Math.abs(x) > width)
    this.bearing = catchUp ? Math.sign(this.omega) * Math.PI / 2 : Math.atan2(dx, dz)
    g.op = this.ready ? 'act' : catchUp || !align || !lock ? 'rdir' : ''
    g.coachLv = this.stalled > 20 ? 2 : 1
    if ((this.nextSave -= dt) <= 0) { this.nextSave = 8; this.checkpoint() }
  }
  private positionLoad() {
    const p = this.g.fl.pos, x = 12 * Math.sin(this.angle), z = 12 * Math.sin(this.pitch)
    this.cargo.set(p.x + x, p.y - 5.25 - Math.sqrt(144 - x*x - z*z), p.z + z)
    return x
  }
  step(dt: number) {
    const g = this.g, f = g.fl, p = f.pos, b = this.base
    g.op = ''; if(!g.pilot)g.aid = false
    if (this.finale) {
      this.finale += dt
      if (!this.bridge && this.lit < 10 && this.finale > 0.45 + this.lit * 0.52) {
        this.view.light(this.lit++); g.snd.clip()
      }
    } else if (this.drop) {
      this.drop += dt; f.vel.setAll(0)
      const t = smooth(0, 0.85, this.drop), a = this.startDrop
      this.cargo.set(a.x + (this.target.x-a.x)*t, a.y + (b.y-a.y)*t, a.z + (b.z-a.z)*t)
      if (this.drop >= 0.85) {
        this.drop = 0; g.snd.thud(0.9); g.shakeBy(0.46); g.buzz(46)
        g.fx.splash(this.target, 20, 4, 0.5)
        if (this.n === this.count) this.end()
        else { this.route(); this.checkpoint() }
      }
    } else if(g.pilot)this.guided(dt)
    else this.fly(dt)
    if (this.bridge) {
      const w = g.waves
      g.flood = 0.6 + 2.6 * clamp(g.elapsed / LIMIT)
      w.sw = 15; w.sh = 9.1; w.sk = 1
      const gap = 300 - 205 * clamp(g.elapsed / LIMIT)
      // 不論交貨花多久，後半段都以 20 m/s 通過橋下。8.8 秒浪脊到橋心。
      w.sz = b.z - gap + smooth(0, 4.2, this.finale) * (gap - 92) + 20 * Math.max(0, this.finale - 4.2)
      // 橋墩濺水優先，其餘時間從浪腳向前噴，水霧只離開水面一小段。
      if (!(this.finale > 7.8 && this.impact()) && this.finale > 4.2 + this.spray*.0625) {
        const x = b.x + 30*Math.sin(this.spray++*2.4)
        const z=w.front(x)+2
        g.fx.splash(V(x,w.lift(x,z)+.42,z),4,8,.47,0,26)
      }
    }
    if(!g.pilot)Quaternion.RotationYawPitchRollToRef(0, f.vel.z * 0.023, -f.vel.x * 0.025, f.q)
    f.axes(); g.heli.root.position.copyFrom(p); g.heli.root.rotationQuaternion!.copyFrom(f.q)
    g.heli.root.computeWorldMatrix(true)
    this.view.draw(this, !!this.drop)
  }
  private spray = 0
  private hit = 0
  private impact() {
    const g = this.g, w = g.waves, b = this.base
    // 每排四根橋墩。每格只送一束，避免共用粒子系統的發射點被覆蓋。
    for (let i=0;i<8;i++) {
      if (this.hit & (1<<i)) continue
      const x = b.x - 36 + 24*(i%4), z = b.z + (i<4 ? -2.8 : 2.8)
      if (w.front(x) < z - 3) continue
      if (!this.hit) { g.snd.splash(1.5); g.shakeBy(1.05) }
      this.hit |= 1<<i
      g.fx.splash(V(x,w.lift(x,z),z), 14, 9, 1.1, 0, 26)
      return true
    }
  }
  camera(P: Vector3, T: Vector3) {
    const p = this.g.fl.pos, b = this.base, t = this.finale
    if (t && this.g.mode==='result'){
      if(this.bridge){
        P.set(b.x+43,b.y+2.25,b.z+8.4)
        T.set(b.x+39.6,b.y+1.1,b.z+2.4)
      }else{
        const v=this.g.valley!, a=v.school.p
        P.set(v.pos.x+a.x+11,a.y+2.6,v.pos.z+a.z+1)
        T.set(v.pos.x+a.x+4,a.y+1.15,v.pos.z+a.z+3)
      }
    } else if (t && this.bridge) {
      const pull = smooth(3.7,8.4,t), x = this.busX * (1 - .79*pull)
      P.set(b.x + x + 10, b.y + 5 + 8*pull, b.z + 16 + 27*pull)
      T.set(b.x + x + 1, b.y + 1.6 - 1.9*pull, b.z - 5*pull)
    } else if (t) {
      const pan = smooth(3.7,8,t)
      P.set(b.x + 36 - 45*pan, 20 + 5*Math.sin(t*.46), b.z - 26 - 19*pan)
      T.set(b.x - 12 - 39*pan, 6, b.z - 23 - 32*pan)
    } else {
      const close = smooth(28, 1, hdist(p, this.target))
      P.set(p.x + 5, p.y + 8 + close*6, p.z - 30)
      // 送電起飛點左後方是峭壁，貼近時把鏡頭移向河心並抬高。
      if (!this.bridge) {
        const cliff = smooth(this.base.x+22,this.base.x-36,p.x)*smooth(this.depot.z+48,this.depot.z,p.z)
        P.x+=10*cliff; P.y+=20*cliff; P.z+=22*cliff
      }
      T.set(p.x, p.y - 9 - close*2, p.z + (this.returning ? -5 : 3))
    }
  }
  get busX() { return -42 + 84 * smooth(0.15, 7.3, this.finale) }
}

export function freight(id: 'm14' | 'm15'): Mission {
  const bridge = id === 'm15', total = bridge ? 3 : 1
  return { id, no: id.slice(1), name: bridge ? '斷橋・校車過溪' : '斷橋・山村送電', place: '青嵐溪谷',
    weather: bridge ? 'flood' : 'vnight', zones: ['valley'], total, need: total, reward: bridge ? 1800 : 1100, par: bridge ? LIMIT : 90, fuel: 800,
    *run(g) {
      const s = g.sling = new Sling(g, id)
      s.start(save.cargo?.[id])
      yield () => s.done
    }
  }
}
