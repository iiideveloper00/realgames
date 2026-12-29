// 食物與集體搬運：每隻蟻都占一個咬點並真的出力，重量由人數決定，會被石頭枯枝卡住
import * as THREE from 'three'
import { V, clamp, damp, lerp, rng, hyp } from '../core/math'
import { terrainRevision, settle, groundH, groundN, obst, SOLID, water, wet, bank } from '../world/sdf'
import { NEST, PITS, SAND, MAP } from '../world/layout'
import { B } from '../world/pot'
import { BODY_H, type AntBody } from '../ants/rig'
import { FOOD, foodMesh, readyFood, POOL, bits, type FoodDef, type FoodKind } from './foodgeo'
import { flow, flowReady } from './flow'
import { send } from '../render/batch'
import type { Game } from './game'
import type { Player } from './player'
import type { Ant } from './colony'
import type { Trail } from './trail'

export interface Item { bites?: { def:FoodDef; points:THREE.Vector3[]; yaw:number; q:THREE.Quaternion }; still?: number; angle?: number; flatPose?: boolean; id: number; kind: FoodKind; def: FoodDef; o: THREE.Object3D; c: THREE.Vector3; yaw: number; vel: THREE.Vector3; ants: (Ant | null)[]; player: number; holder: AntBody | null; lift: number; stuck: number; trail: Trail | null; eat: number; done: boolean; tag: string; perched: boolean; spin: number; blockN: THREE.Vector3; moved: number; locked: boolean; det: number; best: number; pt: number; d0: number; dry: boolean; /** 不是搬回巢，是搬到這裡（花瓣→渡口） */ goal: THREE.Vector3 | null }
const _a = V(), _b = V(), _n = V(), Y = V(0, 1, 0), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion()
export class Food {
  items: Item[] = []; mul = 1; extra = 0; rich = 1; stray = true; private id = 1; private r = rng(777); private spawnT = 4
  constructor(private g: Game) {}
  add(kind: FoodKind, x: number, z: number, tag = '', y?: number, obj?: THREE.Object3D) {
    const D = FOOD[kind], def = this.extra && D.big ? { ...D, need: D.need + this.extra } : D, o = obj ?? (POOL.has(kind) ? new THREE.Object3D() : foodMesh(kind)); if (!obj && POOL.has(kind)) { if (!bits.has(kind)) void readyFood([kind], true) } else if (!obj) this.g.engine.scene.add(o)
    const it: Item = { id: this.id++, kind, def, o, c: V(x, y ?? groundH(x, z) + def.h * 0.8, z), yaw: this.r() * 6.28, vel: V(), ants: Array(def.slots).fill(null), player: -1, holder: null, lift: 0, stuck: 0, trail: null, eat: 0, done: false, tag, perched: y !== undefined, spin: 0, blockN: V(), moved: 0, locked: false, det: 0, best: 1e9, pt: 0, d0: 0, dry: false, goal: kind === 'petal' ? B.dock : null }
    this.items.push(it); this.pose(it, 1); return it
  }
  remove(it: Item) { it.done = true; for (const a of it.ants) if (a) a.unhaul(); this.g.engine.scene.remove(it.o); if ((it.o as THREE.InstancedMesh).isInstancedMesh) (it.o as THREE.InstancedMesh).dispose(); this.items = this.items.filter((x) => x !== it); if (this.g.player.grip === it) this.g.player.grip = null; if (this.g.player.carry === it) this.g.player.carry = null }
  clear() { for (const it of [...this.items]) this.remove(it); this.lay() }
  /** 碎屑與草籽：把每一粒的位置寫進同一批，有動到才上傳 */
  private lay() {
    for (const [k, m] of bits) {
      if (!m.parent) this.g.engine.scene.add(m); const A = m.instanceMatrix.array as Float32Array; let n = 0, ch = false
      for (const it of this.items) if (it.kind === k && n < 48) { it.o.updateMatrix(); const e = it.o.matrix.elements, o = n++ * 16; for (let j = 0; j < 16; j++) if (Math.abs(A[o + j] - e[j]) > 1e-3) { ch = true; for (; j < 16; j++) A[o + j] = e[j] } }
      if (n !== m.count) { m.count = n; m.visible = n > 0; ch = true } if (ch && n) send(m.instanceMatrix, n)
    }
  }
  atPoint(p: THREE.Vector3 | null) { if (p) for (const i of this.items) if (i.c === p) return i; return null }
  byTag(t: string) { for (const i of this.items) if (i.tag === t) return i; return null }
  private crew = 0; private aidT = 0
  /** 要幾隻才扛得動：人手少的時候，大家咬緊一點也行 */
  need(it: Item) {
    if (it.def.need <= 4) return it.def.need
    if (!this.crew) this.crew = this.g.colony.ownCount
    // 搭橋中的工蟻不能同時扛獵物。隊伍久等時，讓已抓穩的同伴先合力拖行。
    const available=this.crew-this.g.bridge.ants.length
    const normal=Math.min(it.def.need,Math.max(4,Math.round(this.crew*.7)))
    if(it.player<0||!this.g.save.assist||this.g.coach.idle<3)return normal
    return Math.min(normal,Math.max(2,Math.min(available,Math.floor(this.power(it)))))
  }
  power(it: Item) { let n = 0; for (const a of it.ants) if (a?.set) n += a.soldier ? 1.8 : 1; return n + (it.player >= 0 ? 1.6 : 0) }
  count(it: Item) { let n = it.player >= 0 ? 1 : 0; for (const a of it.ants) if (a?.set) n++; return n }
  slot(it: Item, i: number, out: THREE.Vector3) {
    const d=it.def
    // 全隊共用同一片花瓣的咬點。轉彎時只更新一次朝向，平移仍跟著食物。
    if(!it.bites || it.bites.def!==d) {
      const k=it.kind==='leg'?2.1:2.3
      const points=Array.from({length:d.slots},(_,j)=>{
        const a=(j/d.slots)*6.2832+.2
        return V(Math.sin(a)*(d.rx*.8+k),0,Math.cos(a)*(d.rz*.8+k))
      })
      it.bites={def:d,points,yaw:it.yaw,q:new THREE.Quaternion().setFromAxisAngle(Y,it.yaw)}
    }
    const b=it.bites
    if(b.yaw!==it.yaw) b.q.setFromAxisAngle(Y,b.yaw=it.yaw)
    return out.copy(b.points[i]).applyQuaternion(b.q).add(it.c)
  }
  freeSlot(it: Item, p: THREE.Vector3) { let b = -1, bd = 1e9; for (let i = 0; i < it.def.slots; i++) if (!it.ants[i] && it.player !== i) { const d = this.slot(it, i, _a).distanceToSquared(p); if (d < bd) { bd = d; b = i } } return b }
  /** 玩家按「咬」：叼小的、咬住大的 */
  /** 附近咬得到的東西（離表面多遠以內） */
  close(p: Player, r: number, stray = r): Item | null {
    let best: Item | null = null, bd = r; for (const it of this.items) { if (it.holder || it.done || it.eat > 0 || it.locked) continue; if (!it.tag && !it.def.big && it.c.distanceTo(p.b.c) > stray) continue /* 有正事時，路邊的碎屑留給同伴撿 */; const d = (it.perched ? hyp(p.b.c.x - it.c.x, p.b.c.z - it.c.z) : p.b.c.distanceTo(it.c)) - (it.def.big ? Math.max(it.def.rx, it.def.rz) * 0.85 : it.def.r); if (d < bd && (it.perched || Math.abs(_a.copy(it.c).sub(p.b.c).dot(p.b.n)) < 12 + (it.def.big ? it.def.h : 0)) && !(it.def.big && this.freeSlot(it, p.b.c) < 0)) { bd = d; best = it } }
    return best
  }
  tryGrab(p: Player, stray = true, target:Item|null=null): boolean {
    let best: Item | null = null, bd = 1e9
    for (const it of this.items) { if (target && target!==it || it.holder || it.done || it.eat > 0 || it.locked || (!stray && !it.tag && !it.def.big)) continue; const d = _a.copy(p.b.c).addScaledVector(p.b.f, 2 * p.b.s).distanceTo(it.c) - (it.def.big ? Math.max(it.def.rx, it.def.rz) * 0.85 : it.def.r); if ((target ? p.b.c.distanceTo(it.c)<=it.def.r+(this.g.save.assist?13:6) : d<4.4) && d - (it.def.big ? 4 : 0) < bd) { bd = d - (it.def.big ? 4 : 0); best = it } }
    if (!best) return false
    if (best.def.big) { const s = this.freeSlot(best, p.b.c); if (s < 0) return false; best.player = s; p.grip = best; this.g.audio.play('grab'); this.g.onGrip(best) }
    else { best.holder = p.b; best.perched = false; p.carry = best; this.g.audio.play('grab'); this.g.onPick(best) }
    return true
  }
  release(it: Item, p: Player) { it.player = -1; p.grip = null; p.b.snap(); this.g.audio.play('grab', 0.4) }
  drop(p: Player) { if (p.carry) { const it = p.carry; it.holder = null; p.carry = null; it.perched = false; it.c.y = groundH(it.c.x, it.c.z) + it.def.h * 0.8 } else if (p.grip) this.release(p.grip, p) }
  holdPlayer(it: Item, p: Player, dt: number) { const b = p.b; this.slot(it, it.player, _a); this.seat(b, _a, it, dt); }
  /** 把螞蟻貼到咬點，面向食物 */
  seat(b: AntBody, s: THREE.Vector3, it: Item, dt: number) { const y = Math.max(groundH(s.x, s.z), water.on && wet(s.x, s.z) < 1 ? 1.3 : -99) + BODY_H * b.s; _b.set(s.x, y, s.z); b.c.lerp(_b, damp(22, dt)); settle(b.c, BODY_H * b.s, SOLID, _n, 2, 1); b.n.lerp(_n, damp(14, dt)).normalize(); _b.copy(it.c).sub(b.c); _b.addScaledVector(b.n, -_b.dot(b.n)).normalize(); b.f.lerp(_b, damp(14, dt)).normalize(); b.f.addScaledVector(b.n, -b.f.dot(b.n)).normalize(); b.vel.copy(it.vel); b.turn = 0; b.headP = lerp(b.headP, 0.2 - it.lift * (it.kind === 'petal' ? 0.62 : 0.3), damp(8, dt)); b.jaw = 0.3; b.basis(); b.gait(dt) }
  private pose(it: Item, k: number) {
    const o = it.o
    if (it.holder) { it.still = undefined; const b = it.holder; _a.copy(b.c).addScaledVector(b.f, (2.75 + it.def.r * 0.5) * b.s).addScaledVector(b.n, 0.75 * b.s); it.c.copy(_a); o.position.copy(_a); o.quaternion.slerp(_q.copy(b.q), k > 0.9 ? 1 : 0.4); return }
    // 靜止且已經轉正的花瓣與碎屑，地形／姿勢改變才重取四點法線。
    if (it.still === terrainRevision && it.angle === it.yaw && it.flatPose === it.perched && o.position.equals(it.c)) return
    o.position.copy(it.c); groundN(it.c.x, it.c.z, _n, it.def.big ? 6 : 2); if (it.perched) _n.set(0, 1, 0); _q.setFromUnitVectors(Y, _n); _q2.setFromAxisAngle(Y, it.yaw); _q.multiply(_q2); o.quaternion.slerp(_q, k)
    it.angle = it.yaw; it.flatPose = it.perched; it.still = Math.abs(o.quaternion.dot(_q)) > 1 - 1e-13 ? terrainRevision : undefined
  }
  update(dt: number) {
    this.crew = 0; const gp = this.g.player?.grip; if (gp && (this.aidT -= dt) < 0) { this.aidT = 0.7; if (this.power(gp)<this.need(gp)) this.g.colony.helpCarry(gp) } // 打完架、剛趕到的同伴，也會自己過來幫忙扛
    const g = this.g
    const L = this.items, n0 = L.length; for (let i = 0; i < n0; i++) { const it = L[i] /* 拿走東西時會換一份新的清單，這份不會變 */
      if (it.eat > 0) { // 到巢口切碎搬進去
        it.eat -= dt; const k = clamp(it.eat / 2.6, 0, 1); it.o.scale.setScalar(0.15 + 0.85 * k); it.c.y -= dt * 1.4; it.o.position.copy(it.c); if (Math.random() < dt * 9) g.fx.crumbs(it.c, 2); if (it.eat <= 0) { this.remove(it); g.deliver(it) } continue
      }
      if (it.holder) { this.pose(it, 0.5); if (hyp(it.c.x, it.c.z) < 11 && (it.holder !== g.player.b)) { const h = it.holder; it.holder = null; if (g.player.carry === it) g.player.carry = null; for (const a of g.colony.ants) if (a.b === h) a.item = null; this.remove(it); g.deliver(it) } continue }
      if (it.def.big && !it.locked) this.haul(it, dt)
      if (!it.perched) { const y = groundH(it.c.x, it.c.z) + it.def.h * 0.8 + it.lift * (it.kind === 'petal' ? 3 /* 花瓣又薄又大，舉過頭頂才不會把底下的同伴夾穿 */ : 1.5); it.c.y = lerp(it.c.y, y, damp(9, dt)) }
      this.pose(it, damp(7, dt))
    }
    this.lay()
    // 自由覓食用的零散碎屑
    this.spawnT -= dt; if (this.stray && this.spawnT <= 0) { this.spawnT = 13; if (this.items.filter((i) => !i.def.big && !i.tag).length < 7) for (let n = 0; n < 12; n++) { const a = this.r() * 6.28, d = 70 + this.r() * 230, x = Math.cos(a) * d, z = Math.sin(a) * d; if ((water.on ? bank(x, z) > 0 || wet(x, z) < 14 || (MAP.id === 'kitchen' ? z < -290 : hyp(x, z) > 380) : hyp(x - SAND.x, z - SAND.z) < SAND.r + 8) || obst(x, groundH(x, z) + 1, z) < 4) continue; this.add(this.r() < 0.5 ? 'seed' : 'crumb', x, z); break } }
  }
  private nearNode = { i: 0, d: 0 }
  private haul(it: Item, dt: number) {
    const g = this.g, P = this.power(it), need = this.need(it), up = P >= need, own = it.ants.some((a) => a && a.side === 0) || it.player >= 0
    it.lift = lerp(it.lift, up ? 1 : clamp(P / need, 0, 1) * 0.35, damp(3, dt)); if (P <= 0) { it.vel.multiplyScalar(1 - damp(8, dt)); it.stuck = 0; if (it.dry) it.dry = water.on && !it.goal && flow(it.c.x, it.c.z, it.def.r, _b) < 0 /* 橋好了、路算好了：不要一直掛著「要搭橋」 */; return }
    // 目標：有路線就沿路線，沒有就朝巢口
    let gx = (it.goal?.x ?? 0) - it.c.x, gz = (it.goal?.z ?? 0) - it.c.z
    if (it.goal) it.trail = null; else if (!it.trail || !it.trail.linked) {
      it.trail = null
      let best = 34
      for (const t of g.trails.list) if (t.linked && !t.rec) {
        const d = g.trails.nearest(t, it.c, this.nearNode).d
        if (d < best) { best = d; it.trail = t }
      }
    }
    const nearest = it.trail ? g.trails.nearest(it.trail, it.c, this.nearNode) : null
    if (it.trail && nearest) { const n = nearest, k = Math.max(0, n.i - (n.d > 9 ? 1 : 3)), q = it.trail.nodes[k]; if (n.i > 2) { gx = q.p.x - it.c.x; gz = q.p.z - it.c.z } }
    let l = hyp(gx, gz) || 1; const det = it.det > 0 || !!(it.player>=0&&!it.goal&&g.save.assist&&flowReady(it.def.r))
    // 繞路：沿流場走，直到在前方重新接回費洛蒙路線（沒有路線就一路走回巢）
    if (det) { it.det += dt; const D = flow(it.c.x, it.c.z, it.def.r, _b), n = nearest; if (it.d0 < 0) it.d0 = n ? n.i : 1; if (D < 0 || (n && n.d < 10 && n.i <= it.d0 - 7)) { it.det = 0; it.best = 1e9; it.pt = 0 } else { gx = _b.x; gz = _b.z; l = 1 } }
    // 廚房沒有草叢擋路，但有水：一律照流場走，過不去就停下來等橋
    if (water.on && !det && !it.goal) { it.dry = flow(it.c.x, it.c.z, it.def.r, _b) < 0; gx = it.dry ? 0 : _b.x; gz = it.dry ? 0 : _b.z; l = 1 } else it.dry = false
    _a.set(gx / l, 0, gz / l); if (det) l = 99; const crew = P - (it.player >= 0 ? 1.6 : 0); _a.multiplyScalar(crew > 0 ? 1 : 0)
    if (it.player >= 0 && !g.save.assist) { const pl = g.player.pull; if (!det) _a.addScaledVector(_b.set(pl.x, 0, pl.z), crew > 0 ? 1.7 : 1) } const fl = _a.length(); if (fl > 1) _a.divideScalar(fl)
    const sp = up ? (it.player>=0 ? 19 : 9.5) * this.mul * (g.player.grip === it ? g.rhythm.k : 1) * Math.min(1.75, Math.pow(P / need, 0.75)) : P / need > 0.55 ? 1.2 : 0; _a.multiplyScalar(sp)
    // 還抬不動：大家輪流試拉，東西晃一晃
    if (!up) { _a.x += Math.sin(g.engine.time * 9 + it.id) * 0.5 * (P / need); _a.z += Math.cos(g.engine.time * 7.3) * 0.5 * (P / need) }
    it.vel.lerp(_a, damp(4, dt))
    // 障礙
    const y = groundH(it.c.x, it.c.z) + 3.6, R = it.def.r * (it.det > 25 ? 0.05 : it.det > 0 ? 0.45 : 1), d = obst(it.c.x, y, it.c.z); let block = false
    if (d < R + 0.6) { const e = 0.8; _n.set(obst(it.c.x + e, y, it.c.z) - d, 0, obst(it.c.x, y, it.c.z + e) - d); if (_n.lengthSq() > 1e-6) { _n.normalize(); const vn = it.vel.dot(_n); if (vn < 0) { it.vel.addScaledVector(_n, -vn); block = vn < -1.5 } it.c.addScaledVector(_n, clamp(R - d, 0, 1) * dt * 8); it.blockN.copy(_n) } }
    for (const p of PITS) { const q = hyp(it.c.x - p.x, it.c.z - p.z); if (q < p.r + 4) { _n.set((it.c.x - p.x) / q, 0, (it.c.z - p.z) / q); const vn = it.vel.dot(_n); if (vn < 0) { it.vel.addScaledVector(_n, -vn); block = true } it.c.addScaledVector(_n, dt * 6); it.blockN.copy(_n) } }
    // 卡住＝抬得動卻沒有前進；玩家先有機會自己拉開，太久同伴就沿流場繞路
    const v = it.vel.length(), home = it.goal ? 40 + hyp(it.goal.x - it.c.x, it.goal.z - it.c.z) : hyp(it.c.x, it.c.z), rem = nearest ? nearest.i * 4.2 + home * 0.3 : home; if (rem < it.best - 5) { it.best = rem; it.pt = 0 } else if (up && !it.dry) it.pt += dt
    if (it.stuck > 1.2 && it.player >= 0 && !block && v > 2.4 && it.det <= 0 && g.player.pull.lengthSq() > 0.16 && it.vel.dot(g.player.pull) > 1 && Math.abs(g.player.pull.x * gz - g.player.pull.z * gx) > l * 0.35) g.coach.learn('side')
    it.stuck = up && !it.dry && it.det <= 0 && (block || v < 2.4 || it.pt > 2.2) && home > 32 ? it.stuck + dt : Math.max(0, it.stuck - dt * 1.5)
    if (it.det <= 0 && it.stuck > 1.2 && own && !it.goal) { it.det = 0.01; it.d0 = -1; it.stuck = 0 }
    { const x = it.c.x, z = it.c.z, w = water.on ? wet(x, z) : 99; it.c.x += it.vel.x * dt; it.c.z += it.vel.z * dt; if (w >= 1 && w < 40 && wet(it.c.x, it.c.z) < 3) { const e = 1.5, nx = wet(x + e, z) - wet(x - e, z), nz = wet(x, z + e) - wet(x, z - e), l = hyp(nx, nz) || 1, vn = (it.vel.x * nx + it.vel.z * nz) / l; if (vn < 0) { it.vel.x -= (vn * nx) / l; it.vel.z -= (vn * nz) / l } it.c.x = x + it.vel.x * dt; it.c.z = z + it.vel.z * dt; if (wet(it.c.x, it.c.z) < 3) { it.c.x += (nx / l) * dt * 5; it.c.z += (nz / l) * dt * 5 } } } it.moved += v * dt
    // 長的東西會慢慢轉到順著走
    const ty = Math.atan2(it.vel.x, it.vel.z), dy = Math.atan2(Math.sin((ty - it.yaw) * 2), Math.cos((ty - it.yaw) * 2)) / 2; if (v > 3 && it.kind !== 'berry') it.yaw += clamp(dy, -1, 1) * dt * 0.7
    it.yaw += Math.sin(g.engine.time * 2.3 + it.id) * 0.02 * dt * v
    if (v > 3 && Math.random() < dt * 5) g.fx.dust(_b.set(it.c.x + (Math.random() - 0.5) * 12, groundH(it.c.x, it.c.z) + 0.5, it.c.z + (Math.random() - 0.5) * 12), 1); g.audio.haul(v / 12)
    if (it.goal) { if (hyp(it.goal.x - it.c.x, it.goal.z - it.c.z) < 9) { for (const a of it.ants) a?.unhaul(); if (it.player >= 0) this.release(it, g.player); g.pot.dock(it) } return }
    if (hyp(it.c.x, it.c.z) < 27 && it.eat <= 0) { it.eat = 2.6; for (const a of it.ants) a?.unhaul(); if (it.player >= 0) this.release(it, g.player); g.audio.play('deliver'); g.fx.crumbs(it.c, 24) }
  }
}
export { NEST }
