// 大雨滴：先看到地上的影子和縮小的圈，再砸下來。打中會把螞蟻打飛；躲在葉子底下就沒事。一陣一陣地下
import * as THREE from 'three'
import { V, clamp, hyp } from '../core/math'
import { groundH, march, wet } from '../world/sdf'
import { splash } from '../world/roommats'
import { M } from '../world/materials'
import { send } from '../render/batch'
import { foodKit } from './foodgeo'
import type { Game } from './game'

interface Drop { x: number; y: number; z: number; t: number; r: number; hit: boolean; on: boolean }
const N = 10, T = 1.15, FALL = 430, RAD = 13.5, RN = 4, AN = 20, VN = 1 + RN * AN, UP = V(0, 1, 0), _m = new THREE.Matrix4(), _o = V(), _a = V()
export class Showers {
  /** 0＝停；1＝照著一陣一陣下 */ on = 0; hits = 0; /** 這一陣還剩幾秒（負的＝正在歇） */ wave = -2; private L: Drop[] = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0, t: 9, r: 1, hit: true, on: false })); private im!: THREE.InstancedMesh; private disc!: THREE.Mesh; private k = new Float32Array(N).fill(2); private gap = 0; private ready = false; private job: Promise<void> | null = null; private aim = 0
  constructor(private g: Game) {}
  want(now = false) {
    return (this.job ??= (async () => {
      const s = this.g.engine.scene; this.im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 28, 20), M.dew, N); this.im.name = 'bigDrops'; this.im.setMatrixAt(0, _m.identity())
      const g = new THREE.BufferGeometry(), id: number[] = [], uv = new Float32Array(VN * N * 2), ai = new Float32Array(VN * N), pos = new THREE.BufferAttribute(new Float32Array(VN * N * 3), 3)
      for (let d = 0; d < N; d++) { const o = d * VN; ai.fill(d, o, o + VN); for (let r = 0; r < RN; r++) for (let a = 0; a < AN; a++) { const v = o + 1 + r * AN + a, q = (a / AN) * 6.28318, k = (r + 1) / RN, b = o + 1 + r * AN + ((a + 1) % AN); uv[v * 2] = Math.cos(q) * k; uv[v * 2 + 1] = Math.sin(q) * k; if (!r) id.push(o, b, v); else id.push(v - AN, b - AN, v, b - AN, b, v) } }
      g.setAttribute('position', pos); g.setAttribute('aUv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aI', new THREE.BufferAttribute(ai, 1)); g.setIndex(id)
      this.disc = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uK: { value: this.k } }, vertexShader: `attribute vec2 aUv; attribute float aI; varying vec2 vU; varying float vK; uniform float uK[${N}]; void main(){ vU=aUv; vK=uK[int(aI+.5)]; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
        // 影子越來越黑、圈越縮越小；砸到之後圈往外散
        fragmentShader: 'varying vec2 vU; varying float vK; void main(){ if(vK>=1.6) discard; float r=length(vU); if(r>1.) discard; if(vK<1.){ float sh=smoothstep(.85,.1,r)*vK*vK*.62, R=mix(.95,.42,vK), w=smoothstep(.075,.02,abs(r-R))*smoothstep(0.,.18,vK); vec3 c=mix(vec3(.75,.9,1.),vec3(1.,.86,.55),vK)*w*mix(.34,.6,vK); gl_FragColor=vec4(c,clamp(sh+w*.5,0.,1.)); } else { float k=(vK-1.)/.6, w=smoothstep(.16,.02,abs(r-mix(.25,1.,sqrt(k))))*(1.-k); gl_FragColor=vec4(vec3(.8,.92,1.)*w*.5,w*.25+.4*(1.-k)*smoothstep(1.,.2,r)); } }' })); this.disc.name = 'dropShadow'; this.disc.renderOrder = 8
      for (const o of [this.im, this.disc]) { o.frustumCulled = false; o.visible = false; s.add(o); await foodKit.adopt(o, now) } this.ready = true
    })())
  }
  clear() { this.on = 0; this.aim = this.hits = 0; this.wave = -2; this.gap = 0; for (const d of this.L) { d.on = false; d.t = 9 } this.k.fill(2); if (this.ready) { this.im.visible = this.disc.visible = false; this.im.count = 0 } }
  /** 頭頂有葉子擋著嗎 */
  cover(x: number, z: number) { return march(_o.set(x, groundH(x, z) + 7, z), UP, 90, 0.4) < 88 }
  /** 這個位置快被哪一滴打中（給測試的自動駕駛閃雨用） */
  over(x: number, z: number, late = 0.4) { return this.L.find((d) => d.on && !d.hit && d.t > late && hyp(d.x - x, d.z - z) < RAD + 1.5) ?? null }
  private fall(x: number, z: number) {
    const P0 = this.g.player, q0 = P0.grip; if (q0 && q0.lift < 0.6 && hyp(P0.b.c.x - x, P0.b.c.z - z) < RAD + 4) return /* 一個人咬著搬不動的東西時走不開：不往他身上落 */; if (hyp(x, z) > 396 || hyp(x, z) < 48 /* 巢口的土丘太陡，圈會被切碎；在家門口也不該挨打 */ || this.L.some((d) => d.on && hyp(d.x - x, d.z - z) < 15) || this.cover(x, z)) return; const i = this.L.findIndex((d) => !d.on); if (i < 0) return; const d = this.L[i]; d.x = x; d.z = z; d.y = Math.max(groundH(x, z), wet(x, z) < 0 ? 0 : -99); d.t = 0; d.r = 4.6 + Math.random() * 1.6; d.hit = false; d.on = true
    const P = this.disc.geometry.attributes.position as THREE.BufferAttribute, U = this.disc.geometry.attributes.aUv.array as Float32Array, o = i * VN; for (let v = o; v < o + VN; v++) { const X = x + U[v * 2] * RAD, Z = z + U[v * 2 + 1] * RAD; P.setXYZ(v, X, Math.max(groundH(X, Z), wet(X, Z) < 0 ? 0.1 : -99) + 0.35, Z) } P.clearUpdateRanges(); P.addUpdateRange(o * 3, VN * 3); P.needsUpdate = true
  }
  private land(d: Drop) {
    const g = this.g, p = g.player, c = p.b.c, D = hyp(c.x - d.x, c.z - d.z), near = 1 - clamp(D / 130, 0, 1), over = wet(d.x, d.z) < 0; if (over) splash(d.x, d.z, 1.6); g.fx.burst(_o.set(d.x, d.y + 1, d.z), 16, 1.5, true); if (near > 0) { g.audio.play('splash', 0.3 + near * 0.9, 0.8 + Math.random() * 0.3); g.shake(0.3 * near) }
    if (D < RAD && c.y < d.y + 14 && !p.dead && !p.b.fly && p.inv <= 0 && !g.pot.flight.busy) { this.hits++; g.seen('bigdrop'); p.inv = g.save.assist ? 6 : 2.6; if (p.carry || p.grip) g.food.drop(p); _a.set(c.x - d.x, 0, c.z - d.z); if (_a.lengthSq() < 0.5) _a.set(p.b.f.x, 0, p.b.f.z); p.fling(_a.normalize().multiplyScalar(44).setY(66)); g.shake(0.8); g.buzz(45); g.audio.play('leap', 0.6); g.hud.hurt() }
    for (const a of g.colony.ants) { if (a.side !== 0 || !a.alive || a.st === 'nest' || a.st === 'fly' || a.st === 'bridge') continue; const q = a.b.c, l = hyp(q.x - d.x, q.z - d.z); if (l < RAD * 0.92 && q.y < d.y + 14) g.colony.toss(a, V(((q.x - d.x) / (l || 1)) * (30 + Math.random() * 22), 46 + Math.random() * 26, ((q.z - d.z) / (l || 1)) * (30 + Math.random() * 22))) }
    for (const it of g.food.items) if (it.def.big && !it.done) { const l = hyp(it.c.x - d.x, it.c.z - d.z); if (l < RAD + 5) { it.vel.x += ((it.c.x - d.x) / (l || 1)) * 14; it.vel.z += ((it.c.z - d.z) / (l || 1)) * 14; it.yaw += (Math.random() - 0.5) * 0.7 } }
  }
  update(dt: number) {
    if (!this.ready) return; const g = this.g, p = g.player.b
    if (this.on > 0) {
      const was = this.wave; if (this.wave > 0) { this.wave -= dt; if (this.wave <= 0) this.wave = -(3.6 + Math.random() * 1.2) } else { this.wave += dt; if (this.wave >= 0) this.wave = 6.5 } if (was <= 0 && this.wave > 0) g.audio.play('thunder', 0.35) // 一陣雨要來了
      if (this.wave > 0 && (this.gap -= dt) < 0) { this.gap = 0.54 / this.on; const n = this.aim++, k = g.player.grip || g.pot.dance /* 正在扛東西、踩拍子：少一點落在頭上，不然一直被打斷 */ ? (n % 8 ? (n % 3 ? 2 : 1) : 0) : n % 5, v = p.vel, it = g.food.items.find((i) => i.goal && g.food.count(i) > 0); if (k === 0 && !(g.save.assist && (g.player.grip || g.coach.ready))) this.fall(p.c.x + v.x * T * 0.85 + (Math.random() - 0.5) * 16, p.c.z + v.z * T * 0.85 + (Math.random() - 0.5) * 16); else if (k === 1 && it) { const a = Math.random() * 6.28, r = 15 + Math.random() * 16; this.fall(it.c.x + Math.cos(a) * r, it.c.z + Math.sin(a) * r) /* 落在花瓣旁邊：扛的人會被打散一半，不會每次都打中主角 */ } else { const a = Math.random() * 6.28, r = 22 + Math.random() * 62; this.fall(p.c.x + Math.cos(a) * r, p.c.z + Math.sin(a) * r) } }
    }
    let n = 0, any = false; for (let i = 0; i < N; i++) { const d = this.L[i]; if (!d.on) { this.k[i] = 2; continue } any = true; d.t += dt; if (!d.hit && d.t >= T) { d.hit = true; this.land(d) } this.k[i] = d.hit ? 1 + (d.t - T) * 1.5 : d.t / T; if (this.k[i] >= 1.6) d.on = false; if (!d.hit && d.t > T - 0.5) { const y = d.y + d.r + (T - d.t) * FALL; this.im.setMatrixAt(n++, _m.makeScale(d.r * 0.88, d.r * 1.2, d.r * 0.88).setPosition(d.x, y, d.z)) } }
    this.im.count = n; this.im.visible = n > 0; send(this.im.instanceMatrix, n); this.disc.visible = any
  }
}
