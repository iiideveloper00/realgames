import { PerspectiveCamera, Vector3 } from 'three'
import { clamp, damp, smooth } from '../core/math'
import type { Mission, Spot } from './missions'
import type { Cruise } from './cruise'

// 從西北外海穿過兩座小島之間的水道，再沿北岸爬升。最後一道光橫掃北面海面。
const route = [
  [-1110, 10, -2430], [-1076, 6, -2410], [-1000, 6, -2370],
  [-865, 9, -2350], [-752, 5, -2380], [-590, 7, -2430], [-422, 5, -2420],
  [-273, 6, -2370], [-112, 11, -2310], [28, 6, -2210], [105, 5, -2060],
  [144, 9, -1910], [95, 6, -1750], [41, 5, -1580], [8, 8, -1410],
  [-28, 14, -1240], [-46, 29, -1070], [-12, 46, -910], [32, 46, -790],
]
const guards = [1, 6, 11]
const beacon = route.length - 2
const at = (i: number, p: Vector3) => p.fromArray(route[i])
export function lighthouse(home: Spot): Mission {
  return {
    stormRun: true, place: 1, home, name:'風暴燈塔', sub:'帶隊擋風', reward:'一起等到天晴',
    mood:'storm', season:'autumn', wind:9, easy:.8, par:220, look:4, reach:3500,
    goals:[
      { id:'shield', icon:'shield', text:'親手擋風', v:'×3', ok:s => s.st.hits === 3 },
      { id:'crest', icon:'clock', text:'迎風展翅', v:'×2', ok:s => s.st.precise >= 2 },
    ],
    steps:route.slice(1).map((_, i) => {
      const id = !i ? 'call' : guards.includes(i) ? 'shield' : i === beacon ? 'beacon' : i >= beacon-2 ? 'ascend' : 'wave'
      return { id, cp:true, text:({call:'呼喚孩子',shield:'展翅擋風',wave:'穿浪',ascend:'借風爬升',beacon:'衝進光束'})[id], run:()=>false }
    }),
  }
}

const tmp = new Vector3(), aim = new Vector3()
export class StormRun {
  child = new Vector3()
  heading = new Vector3()
  private next = new Vector3()
  private slip = 0
  private rise = 0
  private length = 0
  private gap = 0
  private seconds = 0
  private fraction = 0
  private curve = 0
  private tilt = 0
  side = 0
  get steer() { return this.side || (this.c.s.step ? 1 : -1) }
  get passed() { return guards.reduce((n,i) => n + +(i < this.c.s.step), 0) }
  warning = 0
  spread = 0
  burst = 0
  clear = 0
  duration = 0
  constructor(private c: Cruise) {}
  begin() {
    const c = this.c, s = c.s, i = s.step, id = s.cur.id
    c.action = id
    c.target.kind = !i ? 'family' : i >= beacon-2 ? 'beacon' : id === 'wave' ? 'wave' : 'shield'
    at(i, c.from); at(i + 1, c.target.p)
    this.length = c.from.distanceTo(c.target.p)
    c.forward.subVectors(c.target.p, c.from).normalize()
    c.right.set(-c.forward.z, 0, c.forward.x).normalize()
    if (i === beacon) this.next.set(-8, 0, 30).normalize()
    else at(i + 2, this.next).sub(c.target.p).normalize()
    this.side = id === 'wave' ? Math.sign(this.next.dot(c.right)) || 1 : 0
    this.gap = !i ? 5 : i === beacon ? 30 : id === 'shield' ? 14 : 9
    this.seconds = !i ? 2.4 : i === 1 ? 6 : 11 + (i * 7 % 5) * .55
    this.duration = !i ? 1.35 : i === beacon ? 6.6 : id === 'shield' ? 3.1 : 1.05
    this.curve = -this.side * Math.min(10, this.length * .065)
    this.fraction = this.slip = this.rise = this.warning = this.burst = this.clear = 0
    s.falcon.pos.copy(c.from)
    this.pose(0, 0, 0)
  }
  point(k: number, p: Vector3) {
    const c = this.c, t = this.fraction + k * (1 - this.fraction)
    const arc = Math.sin(Math.PI * t)
    p.lerpVectors(c.from, c.target.p, t).addScaledVector(c.right, arc * this.curve + this.slip * (1 - k))
    p.y += arc * (this.side ? 1.6 : .45) + this.rise * (1 - k)
    return p
  }
  pose(dt: number, real: number, action: number) {
    const c = this.c, s = c.s, f = s.falcon, i = s.step, shield = c.action === 'shield', dash = i === beacon
    const x = s.input.x, y = s.input.y
    if (!action) c.travel = clamp(c.travel + dt / this.seconds)
    const turn = smooth(.36, 1, action)
    this.heading.copy(c.forward).lerp(this.next, turn).normalize()
    const gain = (1 - smooth(4.7, 6, c.lost)) * (1 - smooth(.76, 1, c.travel))
    this.slip = damp(this.slip, x * (i ? 5 : 2) * gain, 4, dt)
    this.rise = damp(this.rise, y * 1.7 * gain, 4, dt)
    if (c.travel >= 1) this.slip = this.rise = 0
    this.fraction = c.travel * (1 - this.gap / this.length * (1 - (dash ? smooth(0, .49, action) : action)))
    const last = tmp.copy(f.pos)
    this.point(0, f.pos)
    this.burst = action
    this.clear = dash ? smooth(.29, .95, action) : 0
    if (dash) f.pos.addScaledVector(this.next, 24 * smooth(.3, 1, action))
    if (!i) f.pos.y += smooth(.34, .84, action) * 1.25
    if (i === 1) f.pos.y += 1.25 * (1 - smooth(0, .2, c.travel))
    const dist = last.distanceTo(f.pos)
    f.dist += dist
    const prev = this.warning
    this.warning = shield ? smooth(.35, .92, c.travel) * (1 - smooth(.42, .98, action)) : 0
    if (prev < .32 && this.warning >= .32) s.emit('squall')
    this.spread = shield ? smooth(0, .1, action) * (1 - smooth(.63, 1, action)) : 0
    const blow = this.warning * (1 - this.spread)
    this.tilt = damp(this.tilt, -.37 * x * gain + .2 * blow * Math.sin(9 * s.t) - this.side * .5 * Math.sin(action * Math.PI), 6, dt)
    f.bank = this.tilt
    f.brake = this.spread
    f.tuck = dash ? Math.sin(action * Math.PI) * .76 : 0
    f.load = 1 + 2.6 * this.spread + Math.abs(f.bank)
    f.phase += dt * 18
    f.flapping = (1 - this.spread) * (c.ready ? .68 : .28 + .21 * Math.sin(s.t * 2))
    f.air.copy(this.heading).multiplyScalar(clamp(real ? dist / real : 14, 9, 40))
    f.vel.copy(f.air); f.agl = f.pos.y
    s.topSpeed = Math.max(s.topSpeed, f.speed)
    // 逆風時幼鳥從側翼退到親鳥背風處。第一段從礁頂起飛，最後並翼迎光。
    const lift = i ? 1 : smooth(.08, .94, action)
    const lead = i === 1 ? 1 - smooth(.1, .93, c.travel) : !i ? 1 : 0
    this.child.copy(f.pos).addScaledVector(c.right, 1.08 - .69 * this.spread + .11 * blow + .09 * Math.sin(s.t * 1.8))
      .addScaledVector(this.heading, -.24 - .65 * this.spread + .5 * this.clear + 1.75 * lead)
    this.child.y += .14 + .10 * Math.sin(s.t * 3) - .23 * blow + this.spread * .16
    if (!i) this.child.lerp(c.target.p, 1 - lift)
  }
  camera(cam: PerspectiveCamera) {
    const c = this.c, f = c.s.falcon, a = this.burst, v = this.heading
    const sweep = this.spread * .8 + this.clear * 2.1, back = 3.25 + sweep * .48
    cam.position.copy(f.pos).addScaledVector(v, -back).addScaledVector(c.right, sweep)
    cam.position.y += back * (.24 + .14 * this.spread)
    aim.copy(c.target.p)
    if (a) aim.lerp(tmp.copy(f.pos).addScaledVector(v, 12), smooth(0, .8, a))
    cam.up.set(0,1,0); cam.lookAt(aim)
    cam.rotateX(.038 + this.clear * .03)
    cam.rotateY(this.steer * .10 * (1 - c.travel) * (c.s.step ? smooth(0, .09, c.travel) : 1))
    cam.fov = 50 + this.spread * 5 + (c.action === 'beacon' ? Math.sin(Math.PI * a) * 12 : 0)
    cam.near = .09; cam.updateProjectionMatrix()
  }
}
