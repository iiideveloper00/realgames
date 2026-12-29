// 蟻橋：水面夠窄、同伴夠多時，一隻勾著一隻搭過去；橋上的蟻不能移動，其他蟻與食物可以走過
import { V, clamp, damp, hyp } from '../core/math'
import { water, wet, bank, groundH, raiseBridge } from '../world/sdf'
import { splash } from '../world/roommats'
import { MAP } from '../world/layout'
import { BODY_H } from '../ants/rig'
import { clearFlow } from './flow'
import type { Game } from './game'
import type { Ant } from './colony'

const _t = V()
export class Bridge {
  st: 'none' | 'build' | 'on' = 'none'; ants: Ant[] = []; a = V(); b = V(); len = 0; built = 0; private undo: (() => void) | null = null; private t = 0; private near = -1; private idle = 0
  constructor(private g: Game) {}
  /** 現在這個位置搭得起來嗎：要幾隻、水面多寬 */
  site() {
    const c = this.g.player.b.c; if (!water.on || MAP.id === 'pot' || this.st !== 'none' || this.g.player.dead || this.g.player.grip || this.g.player.carry || c.y > 6) return null; const d = wet(c.x, c.z); if (d > 18 || d < -3) return null
    const z = c.z, side = bank(c.x, z), s = (water.cx(z + 2) - water.cx(z - 2)) / 4, q = 1 / hyp(1, s), nx = q, nz = -s * q, hw = water.hw(z), L = 2 * hw + 9; return { need: Math.ceil(L / 3.5), wide: 2 * hw, side, nx, nz, L, mx: water.cx(z), mz: z }
  }
  /** 在 z 這個位置搭要幾隻 */
  need(z: number) { return Math.ceil((2 * water.hw(z) + 9) / 3.5) }
  /** 夠窄、人也夠，可以按「搭橋」 */
  get ready() {
    const s = this.site()
    if (!s) return false
    let n = 0
    for (const a of this.g.colony.ants) if (a.side === 0 && a.st === 'follow' && ++n >= s.need) return true
    return false
  }
  /** 對岸沒有人也沒有東西在搬，主角也回到巢這一邊 */
  get spare() { if (this.st !== 'on' || this.busy) return false; const p = this.g.player.b.c; return bank(p.x, p.z) < 0 && !this.g.colony.ants.some((a) => a.side === 0 && a.alive && a.st !== 'nest' && a.st !== 'bridge' && bank(a.b.c.x, a.b.c.z) > 0) && !this.g.food.items.some((i) => i.def.big && !i.done && bank(i.c.x, i.c.z) > 0 && this.g.food.count(i) > 0) }
  start() {
    const s = this.site(); if (!s) return false; const fol = this.g.colony.ants.filter((a) => a.side === 0 && a.st === 'follow').sort((a, b) => a.b.c.distanceTo(this.g.player.b.c) - b.b.c.distanceTo(this.g.player.b.c)); if (fol.length < s.need) return false
    this.a.set(s.mx + s.side * s.nx * s.L * 0.5, 0, s.mz + s.side * s.nz * s.L * 0.5); this.b.set(s.mx - s.side * s.nx * s.L * 0.5, 0, s.mz - s.side * s.nz * s.L * 0.5); this.len = s.L; this.near = s.side; this.ants = fol.slice(0, s.need); this.ants.forEach((a, i) => { a.st = 'bridge'; a.slot = i; a.set = false; a.t = 0; a.item = null; a.leg = -1; a.foe = null }); this.st = 'build'; this.built = 0; this.t = 0; return true
  }
  // 續局只重建玩家已經下令的橋，完成的橋不再多算一次。
  restore(data:number[]){
    if(!Array.isArray(data)||data.length!==6||!data.every(Number.isFinite))return
    const [x,z,u,v,n,built]=data
    if(!Number.isInteger(n)||n<1||n>this.g.colony.ownCount||hyp(x-u,z-v)<1||hyp(x-u,z-v)>100)return
    this.g.colony.meet(n)
    const crew=this.g.colony.ants.filter(a=>!a.side&&a.st==='follow').slice(0,n)
    if(crew.length<n)return
    this.a.set(x,0,z);this.b.set(u,0,v);this.len=hyp(x-u,z-v);this.near=bank(x,z)
    this.built=clamp(Math.floor(built),0,n);this.t=this.idle=0;this.ants=crew
    this.st=this.built===n?'on':'build'
    crew.forEach((a,i)=>{
      a.st='bridge';a.slot=i;a.set=i<this.built;a.t=0;a.item=null;a.leg=-1
      a.b.c.lerpVectors(this.a,this.b,a.set?(i+.5)/n:0);a.b.snap()
    })
    if(this.st==='on'){this.undo=raiseBridge(x,z,u,v);clearFlow()}
  }
  /** 每隻蟻：先沿著已搭好的同伴走到最前面，再趴下勾住 */
  drive(a: Ant, dt: number) {
    const b = a.b, n = this.ants.length, u = (a.slot + 0.5) / n, sd = a.slot % 2 ? 1 : -1, dx = (this.b.x - this.a.x) / this.len, dz = (this.b.z - this.a.z) / this.len; _t.set(this.a.x + dx * this.len * u - dz * sd * 1.7, 0, this.a.z + dz * this.len * u + dx * sd * 1.7)
    if (!a.set) {
      const go = a.slot <= this.built + 1; let tx = _t.x, tz = _t.z; const pr = (b.c.x - this.a.x) * dx + (b.c.z - this.a.z) * dz, off = hyp(b.c.x - this.a.x - dx * pr, b.c.z - this.a.z - dz * pr); if (!go || (off > 4 && pr < 2)) { tx = this.a.x - dx * 5 + (go ? 0 : (a.slot % 5 - 2) * 3 * dz); tz = this.a.z - dz * 5 - (go ? 0 : (a.slot % 5 - 2) * 3 * dx); if (!go) { tx -= dx * (2 + (a.slot - this.built) * 0.9); tz -= dz * (2 + (a.slot - this.built) * 0.9) } }
      const x = tx - b.c.x, z = tz - b.c.z, d = hyp(x, z), v = Math.min(d / Math.max(dt, 1e-3), 62); if (d > 0.05) { b.vel.set((x / d) * v, 0, (z / d) * v); b.c.addScaledVector(b.vel, dt); b.f.lerp(_t.clone().set(x / d, 0, z / d), damp(12, dt)).normalize() }
      const over = wet(b.c.x, b.c.z) < 1; b.c.y += ((over ? 2.3 : groundH(b.c.x, b.c.z)) + BODY_H * b.s - b.c.y) * damp(14, dt); b.n.set(0, 1, 0); b.basis(); b.gait(dt)
      if (go && hyp(_t.x - b.c.x, _t.z - b.c.z) < 1 && this.built >= a.slot) { a.set = true; this.built = a.slot + 1; splash(b.c.x, b.c.z, 0.8); this.g.audio.play('hook', 0.8, 0.8 + 0.6 * u); this.g.buzz(8); if (this.built === n) this.finish() }
    } else {
      // 勾住：身體半沉，腿往前後同伴伸
      const T = this.g.engine.time, bob = Math.sin(T * 1.9 + a.slot * 0.7) * 0.22, walk = this.g.colony.ants.some((o) => o !== a && o.st !== 'bridge' && Math.abs(o.b.c.x - b.c.x) < 4 && Math.abs(o.b.c.z - b.c.z) < 4) ? -0.35 : 0; b.c.x += (_t.x - b.c.x) * damp(8, dt); b.c.z += (_t.z - b.c.z) * damp(8, dt); b.c.y += (0.95 + bob + walk - b.c.y) * damp(8, dt); b.vel.set(0, 0, 0); b.f.lerp(_t.set(dx * sd + dz * 0.25, 0.02 * bob, dz * sd - dx * 0.25), damp(6, dt)).normalize(); b.n.set(sd * dz * 0.25, 1, -sd * dx * 0.25).normalize(); b.basis(); b.t += dt; b.legs.forEach((l, i) => { b.home(i, _t); const k = i % 3, out = k === 1 ? 0.7 : 1.25; _t.sub(b.c); _t.multiplyScalar(out); _t.y = 0.15 - b.c.y + Math.sin(T * 5 + i + a.slot) * 0.12; l.foot.lerp(_t.add(b.c), damp(8, dt)); l.swing = -1 })
    }
  }
  private finish() { this.st = 'on'; this.undo = raiseBridge(this.a.x, this.a.z, this.b.x, this.b.z); clearFlow(); this.g.onBridge() }
  /** 橋上還有人或食物就不能收 */
  get busy() { const on = (x: number, z: number) => { const dx = this.b.x - this.a.x, dz = this.b.z - this.a.z, t = clamp(((x - this.a.x) * dx + (z - this.a.z) * dz) / (dx * dx + dz * dz), 0, 1); return t > 0.02 && t < 0.98 && hyp(x - this.a.x - dx * t, z - this.a.z - dz * t) < 12 }; return this.g.food.items.some((i) => i.def.big && on(i.c.x, i.c.z)) || this.g.colony.ants.some((a) => a.st !== 'bridge' && a.st !== 'nest' && on(a.b.c.x, a.b.c.z)) || on(this.g.player.b.c.x, this.g.player.b.c.z) }
  /** 收橋：大家回到主角這一岸 */
  release() {
    if (this.st === 'none') return; this.undo?.(); this.undo = null; const p = this.g.player.b.c, side = bank(p.x, p.z); this.ants.forEach((a, i) => { if (a.st !== 'bridge') return; const e = side === this.near ? this.a : this.b, k = i % 3; a.b.c.lerp(_t.set(e.x + side * (4 + k * 3), 0, e.z + ((i % 5) - 2) * 4), wet(a.b.c.x, a.b.c.z) < 1 ? 0.85 : 0); a.b.c.y = groundH(a.b.c.x, a.b.c.z) + BODY_H * a.b.s; a.b.n.set(0, 1, 0); a.b.snap(); a.st = 'follow'; a.set = false; a.slot = -1; a.t = 0 }); this.ants = []; this.st = 'none'; clearFlow()
  }
  update(dt: number) { this.t += dt; if (this.st === 'none') return; this.ants = this.ants.filter((a) => a.st === 'bridge'); if (this.st === 'build' && this.t > 14) this.release(); this.idle = this.st === 'on' && this.t > 20 && this.spare ? this.idle + dt : 0; if (this.idle > 4) this.release() }
}
