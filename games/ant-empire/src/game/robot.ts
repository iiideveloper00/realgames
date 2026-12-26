// 掃地機器人：三十公分的巨獸。先有震動與燈光照出它要走的那一條，過幾秒才壓過來；貼著椅腳或離開光帶就安全。
import * as THREE from 'three'
import { V, clamp, damp, lerp, smooth } from '../core/math'
import { K } from '../world/kitchen'
import { M, U } from '../world/materials'
import { groundH } from '../world/sdf'
import type { Game } from './game'
import type { Item } from './food'

export const RR = 150
type Lane = { ax: 'x' | 'z'; at: number; from: number; to: number }
/** 兩條剛好穿過椅腳中間的路，加上靠牆與靠冰箱的兩條 */
const LANES: Lane[] = [{ ax: 'z', at: K.lane[0], from: 760, to: -205 }, { ax: 'x', at: K.lane[1], from: -820, to: 6 }, { ax: 'z', at: -400, from: 760, to: -205 }, { ax: 'x', at: 368, from: -820, to: 40 }]
export class Robot {
  on = false; st: 'idle' | 'warn' | 'go' | 'turn' | 'back' = 'idle'; t = 20; c = V(0, 0, 900); lane = LANES[0]; order: number[] = [0, 1]; private k = 0; group = new THREE.Group(); private brush: THREE.Object3D[] = []; private roll!: THREE.Mesh; private beam!: THREE.Mesh; private yaw = 0; every = 34; sweeps = 0; caught = 0; private made = false; private hit = new Set<unknown>(); private puff = 0; saved = 0
  constructor(private g: Game) {}
  private build() {
    this.made = true; const G = this.group, std = (c: number, r: number, m = 0, e = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, emissive: e, emissiveIntensity: e ? 2.6 : 0 }), add = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; G.add(o); return o }, pts = (l: [number, number][]) => l.map(([a, b]) => new THREE.Vector2(a, b))
    const shell = std(0xe9e6df, 0.24), dark = std(0x17181a, 0.45), rub = std(0x0c0c0d, 0.85), grey = std(0x55585c, 0.5)
    add(new THREE.LatheGeometry(pts([[147, 60], [146, 68], [140, 75], [128, 78], [60, 79], [0.1, 79]]), 72), shell); add(new THREE.LatheGeometry(pts([[0.1, 9.4], [138, 9.4], [146, 12], [148.5, 18], [149, 38], [149, 58], [147, 61]]), 72), dark); add(new THREE.LatheGeometry(pts([[149, 14], [151, 16], [151, 54], [149, 56]]), 48, -1.25 + Math.PI * 0, 2.5), std(0x2b2d30, 0.3)) // 前緩衝板
    add(new THREE.TorusGeometry(36, 3, 10, 48).rotateX(Math.PI / 2), std(0x0d1512, 0.4, 0, 0x7fd8ff), 0, 79, 30); add(new THREE.CylinderGeometry(42, 44, 12, 40), dark, 0, 84, -38)
    // 前燈：一排暖白光，與底盤縫裡的微光
    add(new THREE.TorusGeometry(150.4, 2.6, 8, 40, 1.5).rotateX(Math.PI / 2).rotateY(-0.82 - Math.PI / 2 + Math.PI), std(0x1a1712, 0.3, 0, 0xffe2b0), 0, 40, 0).castShadow = false
    // 底部：主滾刷、輪子、邊刷
    const rl = new THREE.CylinderGeometry(15, 15, 172, 20).rotateZ(Math.PI / 2), P = rl.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getZ(i), P.getY(i)), k = 1 + 0.13 * Math.max(0, Math.sin(a * 5 + P.getX(i) * 0.05)); P.setY(i, P.getY(i) * k); P.setZ(i, P.getZ(i) * k) } rl.computeVertexNormals(); this.roll = add(rl, rub, 0, 15, 22); for (const s of [-1, 1]) add(new THREE.CylinderGeometry(34, 34, 20, 28).rotateZ(Math.PI / 2), rub, s * 112, 34, -6); add(new THREE.SphereGeometry(12, 20, 14), grey, 0, 12, 112)
    for (const s of [-1, 1]) { const b = new THREE.Group(); b.position.set(s * 96, 9, 92); for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) { const a = (i / 3) * 6.283 + (j - 4) * 0.035, g = new THREE.CylinderGeometry(0.5, 0.3, 66, 4).translate(0, 33, 0).rotateZ(-1.66), h = new THREE.Mesh(g, grey); h.rotation.y = a; h.castShadow = j === 4; b.add(h) } b.add(new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 6, 16), dark)); G.add(b); this.brush.push(b) }
    G.traverse((o) => (o.name ||= 'robot')); G.visible = false; this.g.engine.scene.add(G)
    // 照在地上的光帶：機器還沒到，先看見它要走哪裡
    this.beam = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, uA: { value: 0 }, uL: { value: 1 }, uNight: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU=vec2(position.x*2.,.5-position.z); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 vU; uniform float uTime,uA,uL,uNight; void main(){ float x=abs(vU.x), px=x*150., d=vU.y*uL; float rail=smoothstep(135.,137.5,px)*(1.-smoothstep(146.,149.,px)); float ch=fract((d+px*.55)/74.-uTime*1.25); float arrow=smoothstep(0.,.06,ch)*(1.-smoothstep(.2,.34,ch))*(1.-smoothstep(126.,133.,px)); float glow=exp(-d*.0016); float a=rail*.9+arrow*.34*(.4+.6*glow)+.1*(1.-smoothstep(140.,150.,px)); vec3 c=mix(vec3(1.,.45,.06),vec3(1.,.78,.36),glow)*mix(1.25,.85,uNight); gl_FragColor=vec4(c,a*uA); }' })); this.beam.renderOrder = 11; this.beam.visible = false; this.beam.frustumCulled = false; this.beam.name = 'beam'; this.g.engine.scene.add(this.beam)
  }
  /** 先把模型做好，不要等牠第一次出場才做 */
  make() { if (!this.made) this.build() }
  start(first = 26, every = 34, order = [0, 1]) { if (!this.made) this.build(); this.on = true; this.st = 'idle'; this.t = first; this.every = every; this.order = order; this.k = 0; this.sweeps = 0; this.caught = 0; this.saved = 0 }
  stop() { this.on = false; this.st = 'idle'; if (this.made) { this.group.visible = this.beam.visible = false } this.g.audio.level('vac', 0) }
  /** 這個位置在不在它要走的那一條裡 */
  danger(x: number, z: number, m = 0) { if (!this.on || this.st === 'idle') return false; const l = this.lane; return Math.abs((l.ax === 'z' ? x : z) - l.at) < RR + m && (l.ax === 'z' ? z > l.to - RR - m : x < l.to + RR + m) }
  /** 離主角最近的安全點：椅腳外側 */
  haven(p: THREE.Vector3, out: THREE.Vector3) { const l = this.lane; let bd = 1e9; for (const q of K.legs) { const s = Math.sign((l.ax === 'z' ? q.x : q.z) - l.at) || 1, x = q.x + (l.ax === 'z' ? s * 24 : 0), z = q.z + (l.ax === 'x' ? s * 24 : 0), d = Math.hypot(x - p.x, z - p.z); if (d < bd && Math.hypot(x, z) < 385) { bd = d; out.set(x, 3, z) } } return out }
  /** 最近的光帶外側；回傳要走多遠 */
  exit(x: number, z: number, out: THREE.Vector3) { const l = this.lane, v = (l.ax === 'z' ? x : z) - l.at, d = RR + 14 - Math.abs(v), s = Math.sign(v) || 1; out.set(l.ax === 'z' ? l.at + s * (RR + 18) : x, 0, l.ax === 'x' ? l.at + s * (RR + 18) : z); return d }
  update(dt: number) {
    if (!this.on) return; const g = this.g, l = this.lane, P = g.player.b.c; this.t -= dt; const near = this.c.distanceTo(P), dir = l.from > l.to ? -1 : 1
    if (this.st === 'idle') { if (this.t <= 0) { this.lane = LANES[this.order[this.k++ % this.order.length]]; const L = this.lane; this.st = 'warn'; this.t = 7.5; this.hit.clear(); this.c.set(L.ax === 'z' ? L.at : L.from, 0, L.ax === 'z' ? L.from : L.at); this.yaw = L.ax === 'z' ? Math.PI : Math.PI / 2; this.group.visible = this.beam.visible = true; g.onRobot('warn') } }
    else if (this.st === 'warn') { if (this.t <= 0) { this.st = 'go'; g.audio.play('clunk') } }
    else if (this.st === 'go') { const v = 175; if (l.ax === 'z') this.c.z += dir * v * dt; else this.c.x += dir * v * dt; if ((l.ax === 'z' ? this.c.z - l.to : this.c.x - l.to) * dir >= 0) { this.st = 'turn'; this.t = 2.1; g.audio.play('clunk'); g.shake(0.5) } }
    else if (this.st === 'turn') { this.yaw += (Math.PI / 2.1) * dt; if (this.t <= 0) { this.st = 'back'; this.hit.clear() } }
    else { const v = 210; if (l.ax === 'z') this.c.z -= dir * v * dt; else this.c.x -= dir * v * dt; if ((l.ax === 'z' ? this.c.z - l.from : this.c.x - l.from) * dir <= 0) { this.st = 'idle'; this.t = this.every; this.group.visible = this.beam.visible = false; this.sweeps++; g.onRobot('gone') } }
    const G = this.group, T = g.engine.time, live = this.st !== 'idle'; G.position.set(this.c.x, Math.sin(T * 31) * 0.12, this.c.z); G.rotation.y = this.yaw; this.roll.rotation.x += dt * 34; this.brush.forEach((b, i) => (b.rotation.y += dt * (i ? -13 : 13)))
    const loud = live ? clamp(1.25 - near / 900, 0.1, 1) : 0; g.audio.level('vac', loud * 0.9); if (live) g.shake(clamp(0.34 - near / 1500, 0, 0.3))
    const bm = this.beam, L = Math.abs((l.ax === 'z' ? this.c.z : this.c.x) - l.to) + RR; if (live) { const mid = (dir * L) / 2; bm.position.set(l.ax === 'z' ? l.at : this.c.x + mid, 0.55, l.ax === 'z' ? this.c.z + mid : l.at); bm.rotation.y = l.ax === 'z' ? (dir < 0 ? 0 : Math.PI) : dir > 0 ? -Math.PI / 2 : Math.PI / 2; bm.scale.set(RR * 2, 1, L); const m = bm.material as THREE.ShaderMaterial; m.uniforms.uL.value = L; m.uniforms.uNight.value = g.engine.moodId === 'knight' ? 1 : 0; m.uniforms.uA.value = lerp(m.uniforms.uA.value, this.st === 'warn' ? 0.62 + 0.3 * Math.sin(T * 6) : this.st === 'go' ? 0.75 : 0.1, damp(6, dt)) } else (bm.material as THREE.ShaderMaterial).uniforms.uA.value = 0
    if (this.st === 'idle' || this.st === 'warn') return
    // 掃到的：小東西吹開，螞蟻被吸走（過一陣子自己從牆角繞回來），主角被撞飛
    this.puff -= dt; if (this.puff < 0) { this.puff = 0.05; const a = (Math.random() - 0.5) * 2.4 + this.yaw; g.fx.dust(V(this.c.x + Math.sin(a) * RR, 1, this.c.z + Math.cos(a) * RR), 2) }
    const inside = (x: number, z: number, m = 0) => Math.hypot(x - this.c.x, z - this.c.z) < RR - 3 + m, side = (x: number, z: number) => (l.ax === 'z' ? V(Math.sign(x - l.at) || 1, 0, 0) : V(0, 0, Math.sign(z - l.at) || 1))
    for (const a of g.colony.ants) if (a.alive && a.st !== 'nest' && a.st !== 'fly' && a.st !== 'bridge' && a.b.c.y < 62 && inside(a.b.c.x, a.b.c.z)) { if (a.side === 0) { this.caught++; g.onSwept(a) } else g.colony.kill(a) }
    const pl = g.player; if (!pl.dead && P.y < 62 && inside(P.x, P.z) && !this.hit.has(pl) && Math.hypot(P.x, P.z) > 9) { this.hit.add(pl); pl.inv = 0; pl.hurt(58); if (!pl.dead) { const s = side(P.x, P.z); const out = RR + 22 - Math.abs((l.ax === 'z' ? P.x : P.z) - l.at); pl.fling(s.multiplyScalar(out * 1.7).setY(58)) } }
    for (const it of g.food.items) if (!it.holder && !it.perched && it.eat <= 0 && inside(it.c.x, it.c.z, it.def.r)) this.shove(it, side(it.c.x, it.c.z), dt)
    const b = g.beetle; if (b.active && inside(b.c.x, b.c.z)) b.swept(side(b.c.x, b.c.z))
  }
  private shove(it: Item, s: THREE.Vector3, dt: number) { const l = this.lane, d = Math.abs((l.ax === 'z' ? it.c.x : it.c.z) - l.at), k = clamp((RR + it.def.r + 4 - d) * 5, 0, 260) * dt; it.c.addScaledVector(s, k); it.yaw += dt * 5; it.c.y = groundH(it.c.x, it.c.z) + it.def.h; it.det = 0; it.stuck = 0; it.trail = null; it.best = 1e9 }
}
