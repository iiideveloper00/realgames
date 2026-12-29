import { ground } from '../world/terrain'
import type { Game } from './game'

type Point = { x: number; z: number }
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)

// The trail, thumb hint and tap-to-walk all follow the same remaining bends.
// Look ahead in short sections so a long river crossing doesn't query the entire forest.
export class Route {
  points: Point[] = []
  private next = 0
  private key?: unknown
  private end = { x: 0, z: 0 }
  private origin = { x: 0, z: 0 }
  private obstacle = { x: 0, z: 0, r: 0 }
  clear() { this.points.length = 0; this.key = undefined; this.next = 0 }
  blocked(g: Game, a: Point, b: Point) {
    const p = g.player, d = distance(a, b)
    if (d < .05 || g.bay || g.crown) return false
    const x = (b.x - a.x) / d, z = (b.z - a.z) / d, hit = this.obstacle
    let best = Infinity
    for (let i = 0; i < d && i < best; i += 12) {
      const len = Math.min(d - i, 12)
      g.plants.near(a.x + x * (i + len / 2), a.z + z * (i + len / 2), len / 2 + p.r + 3, t => {
        if (!t.big && p.S > .75) return
        const dx = t.x - a.x, dz = t.z - a.z, f = dx*x + dz*z
        const r = t.r + p.r * .9 + .12
        if (f <= 0 || f >= best || f >= d || Math.abs(dx*z - dz*x) >= r || distance(t, b) < r) return
        best = f; hit.x = t.x; hit.z = t.z; hit.r = r
      })
      if (!p.swims) {
        const floor = g.march?.floor ?? ground
        let h = floor(a.x + x*i, a.z + z*i)
        for (let j = i + 1; j < Math.min(i + len + .01, best); j++) {
          const px = a.x + x*j, pz = a.z + z*j, y = floor(px, pz)
          if (y < -.32 - p.S * 1.1 || Math.abs(y - h) > 1.6) {
            hit.x = px; hit.z = pz; hit.r = 2; return true
          }
          h = y
        }
      }
    }
    return best < Infinity
  }
  update(g: Game, key: unknown, target: Point, dt: number) {
    const p = g.player, path = this.points
    while (path.length > 1 && distance(path[0], p) < .25 + p.r * .5) path.shift()
    this.next -= dt
    // 動物、落點與玩家都可能在重算間隔中越過樹幹的切線。兩端移動時先檢查受影響的線段。
    const moved = (g.chapter === -1 || g.chapter === 3) && path.length && (distance(this.origin,p) > 0 || distance(this.end,target) > 0)
    const obstructed = moved && (this.blocked(g,p,path.length === 1 ? target : path[0]) ||
      path.length > 1 && this.blocked(g,path[path.length-2],target))
    if (obstructed || key !== this.key || !path.length || this.next <= 0 && (distance(this.origin, p) > .6 || distance(this.end, target) > .5)) {
      this.key = key; this.next = .32
      this.origin.x = p.x; this.origin.z = p.z
      this.end.x = target.x; this.end.z = target.z
      path.length = 0
      let a: Point = p
      for (let n = 0; n < 14 && this.blocked(g, a, target); n++) {
        const {x,z,r} = this.obstacle, d = distance(a, target)
        const nx = (target.z-a.z)/d, nz = (a.x-target.x)/d
        const side = (x-a.x)*nx + (z-a.z)*nz > 0 ? -1 : 1
        let bend: Point | undefined
        for (const k of [1,-1,2,-2,4,-4,8,-8]) {
          const w = side * k * (r * 1.35 + .3)
          const b = {x:x + nx*w, z:z + nz*w}
          if (!this.blocked(g,a,b) && (p.swims || ground(b.x,b.z) >= -.3)) { bend = b; break }
        }
        if (!bend) {
          // 靠著樹幹起步時先退到側後方，才有空間轉彎。
          for (const k of [1,-1,2,-2,4,-4]) {
            const w = k*(r+.5), b = {x:a.x+nx*w+nz*r,z:a.z+nz*w-nx*r}
            if (!this.blocked(g,a,b) && !this.blocked(g,b,target)) { bend=b; break }
          }
        }
        if (!bend) {
          // 角色被碰撞推進安全邊距時，先沿樹幹法線離開。
          const len = Math.hypot(a.x-x,a.z-z)
          if (len > .001 && len < r+.5) {
            const k = (r+1)/len, b={x:x+(a.x-x)*k,z:z+(a.z-z)*k}
            if (!this.blocked(g,a,b)) bend=b
          }
        }
        if (!bend) break
        path.push(bend); a = bend
      }
      path.push({x:target.x,z:target.z})
    }
    const last = path[path.length - 1]
    last.x = target.x; last.z = target.z
    return path[0]
  }
}
