// 路上的小驚喜：從眼前掃過去的塵捲風、劃過天空的流星、飛過頭頂的阿塔、會發亮的石頭。照順序輪流來，不會連續兩次一樣；錯過就算了，不記帳。
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { Game } from './game'
import { Geo, Kit } from '../geo'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import { PIT } from '../world/route'
import { INFO } from '../base/modules'
import { streakMesh } from './shower'
import { ic } from '../ui/hud'

const V = (x: number, y: number, z: number) => new Vector3(x, y, z), TAU = Math.PI * 2, ORDER = ['devil', 'gem', 'pass', 'star', 'gem', 'devil', 'star', 'gem', 'pass']
/** 石頭的顏色：青、琥珀、玫瑰、翠綠 */
const HUE: [number, number, number][] = [[.35, 2.3, 2.9], [3.0, 1.45, .30], [2.7, .55, 1.5], [.45, 2.6, 1.0]]
export class Wonder {
  gem: { p: Vector3; t: number; c: number } | null = null; last = ''; seen: string[] = []; private n = 0; private wait = 13; private root: TransformNode; private meshes: Mesh[]; private glow: MarsMat; private lamp: Lamp; private streak: Mesh; private fall: { a: Vector3; b: Vector3; t: number; d: number } | null = null
  get active() { return !!(this.gem || this.fall) }
  constructor(private g: Game) {
    const s = g.w.scene, e = this.glow = mat(s, 'gem', { color: [.10, .14, .15], rough: .12, emissive: [1, 1, 1], dust: 0 }), r = this.root = new TransformNode('gem', s), K = new Kit({ e, rock: mat(s, 'gemrock', { color: [.17, .085, .055], rough: .9, dust: .5 }) }), k = K.g
    const c = (x: number, z: number, h: number, w: number, a: number, b: number) => k.e.at(x, -.04, z, a, 0, b).lathe([[w * .82, 0], [w, h * .12], [w * .92, h * .70], [0, h]], 6).end()
    c(0, 0, .52, .085, .06, -.05); c(.12, .05, .36, .062, .22, -.42); c(-.11, .07, .33, .058, .3, .40); c(.03, -.12, .28, .055, -.52, -.05); c(-.06, -.09, .22, .042, -.38, .42); c(.16, -.07, .19, .036, -.26, -.62)
    for (const [x, z, q, a] of [[.17, .13, .13, .4], [-.18, -.04, .15, 1.2], [.02, .19, .11, 2.1], [-.05, -.2, .12, .9]]) k.rock.at(x, .0, z, a, a * 2, a * .6).sphere(q, 6).end()
    this.meshes = K.build('gem', s, r); r.setEnabled(false); this.lamp = { pos: V(0, -99, 0), color: new Color3(1, 1, 1), power: 0, range: 7, on: false }; G.lamps.push(this.lamp); this.streak = streakMesh(s).m; this.streak.rotationQuaternion = new Quaternion(); this.streak.alwaysSelectAsActiveMesh = true; this.streak.isPickable = false; this.streak.setEnabled(false)
  }
  /** 載入時先畫過一次，第一次出現才不會頓 */
  parts(): [ShaderMaterial, Mesh] { return [this.streak.material as ShaderMaterial, this.streak] }
  prime(on: boolean, x: number, z: number) { this.root.setEnabled(on); if (on) { this.root.position.set(x, this.g.w.terrain.height(x, z), z); this.tint(0, 1) } }
  private tint(c: number, k: number) { const h = HUE[c]; this.glow.emissiveColor.set(h[0] * k, h[1] * k, h[2] * k) }
  clear() { this.gem = null; this.fall = null; this.root.setEnabled(false); this.lamp.on = false; this.streak.setEnabled(false) }
  /** busy：人真的在動、沒有別的事在演 */
  update(dt: number, busy: boolean) {
    if (busy) this.wait -= dt
    if (this.wait > 0 && !this.active) return
    const g = this.g, A = g.w.atmo, h = g.mode === 'drive' ? g.rover.root.absolutePosition : g.hero.pos
    if (this.wait <= 0) { this.wait = 4; for (let i = 0; i < ORDER.length; i++) { const k = ORDER[this.n++ % ORDER.length]; if (this.try(k)) { this.last = k; this.seen.push(k); this.wait = k === 'gem' ? 20 : 17 + Math.random() * 12; break } } }
    const q = this.gem; if (q) {
      q.t += dt; const d = Math.hypot(q.p.x - h.x, q.p.z - h.z), k = Math.min(1, q.t * 1.6), b = .72 + .28 * Math.sin(q.t * 3.1); this.tint(q.c, k * b); this.root.scaling.setAll(k * 1.6); this.lamp.power = (.7 + 2.2 * Math.max(A.k[3], A.k[0])) * k * b
      if (Math.random() < dt * 3) g.w.dust.puff(q.p.x + (Math.random() - .5) * .3, q.p.y + .3, q.p.z + (Math.random() - .5) * .3, 0, .35 + Math.random() * .3, 0, { s: .022, gs: 0, a: .9, c: 9, life: 1.1, g: -.05 })
      if (d < (g.mode === 'drive' ? 3 : 1.7) && k >= 1) { const f = g.S.flags; f.gems = (f.gems ?? 0) + 1; g.S.sp += 1; g.spark(q.p.add(V(0, .4, 0)), 26); g.snd.pick(); g.snd.chain(4); g.hud.toast(ic('gem', `×${f.gems}`, 'y')); this.gem = null; this.root.setEnabled(false); this.lamp.on = false }
      else if (d > (g.mode === 'drive' ? 90 : 48) || g.cave.on) { this.gem = null; this.root.setEnabled(false); this.lamp.on = false }
    }
    const s = this.fall; if (s) { s.t += dt / s.d; if (s.t >= 1) { this.fall = null; this.streak.setEnabled(false) } else { const u = s.t, w = Math.sin(Math.min(1, u * 1.15) * Math.PI) ** .6 * 1.5; Vector3.LerpToRef(s.a, s.b, u, this.streak.position); this.streak.scaling.set(w, w * 1.5, w) } }
  }
  /** 直接叫某一個出來（測試也用這個）；條件不合就回 false */
  try(k: string): boolean {
    const g = this.g, A = g.w.atmo, drive = g.mode === 'drive', h = drive ? g.rover.root.absolutePosition : g.hero.pos, yaw = g.yaw, T = g.w.terrain, sd = Math.random() < .5 ? -1 : 1
    if (g.cave.on || g.run) return false
    if (k === 'devil') { if (A.sun.y < .2 || A.storm > .2) return false; const a = yaw + sd * .62, d = drive ? 95 : 44 + Math.random() * 14, v = 5.2, o = yaw - sd * Math.PI / 2; g.devil(h.x + Math.sin(a) * d, h.z + Math.cos(a) * d, Math.sin(o) * v, Math.cos(o) * v); return true }
    if (k === 'pass') { if (A.storm > .4 || g.ata.leading || drive) return false; g.ata.pass(h, yaw); return true }
    if (k === 'star') {
      if (A.storm > .25) return false; const f = V(Math.sin(yaw), 0, Math.cos(yaw)), r = V(Math.cos(yaw), 0, -Math.sin(yaw)); const a = h.add(f.scale(250)).add(r.scale(sd * 130)).add(V(0, 76, 0)), b = h.add(f.scale(285)).add(r.scale(-sd * 60)).add(V(0, 30, 0)), n = a.subtract(b).normalize()
      Quaternion.FromUnitVectorsToRef(Vector3.Up(), n, this.streak.rotationQuaternion!); this.fall = { a, b, t: 0, d: 2.1 }; this.streak.position.copyFrom(a); this.streak.setEnabled(true); g.after(2600, () => g.snd.boom(210)); return true
    }
    if (g.S.step < 4 || this.gem) return false
    for (let i = 0; i < 14; i++) { const a = yaw + (Math.random() - .5) * (drive ? .35 : 1.1), d = drive ? 42 + Math.random() * 18 : 9 + Math.random() * 6, x = h.x + Math.sin(a) * d, z = h.z + Math.cos(a) * d; if (this.clear2(x, z)) { this.gem = { p: V(x, T.surface(x, z), z), t: 0, c: ((g.S.flags.gems ?? 0) + (g.S.flags.gemk ?? 0)) % HUE.length }; this.root.position.copyFrom(this.gem.p); this.root.rotation.y = Math.random() * TAU; this.root.setEnabled(true); const c = HUE[this.gem.c]; this.lamp.color.set(c[0] / 3, c[1] / 3, c[2] / 3); this.lamp.pos.copyFrom(this.gem.p).addInPlaceFromFloats(0, .5, 0); this.lamp.on = true; g.snd.chain(2); return true } }
    return false
  }
  /** 平坦、沒有東西擋著、不在裂縫和坑邊 */
  private clear2(x: number, z: number) { const g = this.g, T = g.w.terrain; if (Math.abs(z - 25) < 6 && Math.abs(x - 6) < 50 || Math.hypot(x - PIT[0], z - PIT[1]) < 22 || Math.hypot(x, z + 6) < 5.4) return false; for (const m of g.S.sim.mods) if (Math.hypot(m.x - x, m.z - z) < INFO[m.kind].r + 1.8) return false; for (const c of [g.crate, g.crate2]) if (Math.hypot(c.x - x, c.z - z) < 2.6) return false; const y = T.surface(x, z); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (Math.abs(T.surface(x + a, z + b) - y) > .3) return false; return true }
}
