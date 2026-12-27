// 婚飛：有翅的新蟻后走到木牌頂端，按住拍翅往上、放開往下滑，跟著光點飛過花盆，落在對岸；抖掉翅膀，往下挖出第二個巢
import * as THREE from 'three'
import { V, clamp, damp, lerp, rng, smooth, hyp } from '../core/math'
import { groundH } from '../world/sdf'
import { B, board, RIM } from '../world/pot'
import { M, patch, U } from '../world/materials'
import { unpack } from '../gen/pack'
import { gen } from '../gen/gen'
import { BODY_H } from '../ants/rig'
import { send } from '../render/batch'
import { foodKit } from './foodgeo'
import type { Game } from './game'

const _a = V(), _m = new THREE.Matrix4(), _l = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = V(), SWARM = 130, S = 1.42
/** 光點排成的路：繞過大葉子、飛過水面、從盆緣上方轉回來 */
const PATH: [number, number, number][] = [[-150, 118, 128], [-96, 150, 34], [-10, 172, -66], [84, 176, -150], [196, 168, -206], [306, 150, -170], [346, 134, -50], [318, 128, 82], [232, 118, 150], [178, 100, 60], [206, 76, -48], [262, 46, -104]]
export const MOTES = PATH.length
interface Loose { p: THREE.Vector3; t: number; a: number; w: number; h: number; m: number }
export class Flight {
  st: 'off' | 'walk' | 'fly' | 'shed' | 'dig' | 'sink' = 'off'; got = 0; /** 輪到第幾個光點 */ next = 0; /** 還有幾片翅膀 */ left = 4; dug = 0; private v = V(); private yaw = 0; private t = 0; private beat = 0; private spread = 0; private roll = 0; private wings!: THREE.InstancedMesh; private swarm!: THREE.InstancedMesh; private motes!: THREE.Points; private uT = { value: 0 }; private uC = { value: V(-150, 130, 170) }; private uK = { value: 0 }; private loose: Loose[] = []; private ready = false; private job: Promise<void> | null = null; private dustT = 0; private flap = 0
  constructor(private g: Game) {}
  /** 正在飛或在挖土：主角的走路程式先讓開 */
  get busy() { return this.st === 'fly' || this.st === 'shed' || this.st === 'dig' || this.st === 'sink' }
  want(now = false) {
    return (this.job ??= (async () => {
      const s = this.g.engine.scene, w = await gen.food('food:wing'), a = await gen.food('food:alate'); this.wings = new THREE.InstancedMesh(unpack(w.geo), M.wing, 8); this.wings.setMatrixAt(0, _m.identity()); this.wings.name = 'queenWings'; this.wings.renderOrder = 6
      // 婚飛的蟻群：位置和拍翅都在顯示晶片上算，不用每格上傳
      const mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, side: THREE.DoubleSide }), { uniforms: { uT: this.uT, uC: this.uC, uK: this.uK }, vPars: 'attribute float aF; attribute vec4 aS; uniform float uT, uK; uniform vec3 uC;', vMain: '{ float a=aS.w+uT*aS.z*(aS.w>3.14?1.:.7), sg=1.; transformed.y+=aF*sin(uT*70.+aS.w*50.)*.75; vec3 q=transformed*(1.25+.3*sin(aS.w*9.)); float c=cos(a), s=sin(a); q=vec3(q.x*c-q.z*s, q.y+q.z*.25, q.x*s+q.z*c); float R=aS.x*(1.+.12*sin(uT*.6+aS.w*4.)); transformed=q+vec3(uC.x+c*R, uC.y+aS.y+7.*sin(uT*1.1+aS.w*7.), uC.z+s*R); transformed.y-=(1.-uK)*220.; }' }), g = unpack(a.geo), r = rng(31), aS = new Float32Array(SWARM * 4)
      for (let i = 0; i < SWARM; i++) aS.set([26 + Math.pow(r(), 0.7) * 150, (r() - 0.45) * 120, (0.5 + r() * 0.5) * (r() < 0.5 ? 1 : 0.8), r() * 6.28], i * 4); g.setAttribute('aS', new THREE.InstancedBufferAttribute(aS, 4)); this.swarm = new THREE.InstancedMesh(g, mat, SWARM); for (let i = 0; i < SWARM; i++) this.swarm.setMatrixAt(i, _m.identity()); this.swarm.name = 'swarm'
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(PATH.flat(), 3)); pg.setAttribute('aB', new THREE.BufferAttribute(new Float32Array(MOTES), 1)); this.motes = new THREE.Points(pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: this.uT }, vertexShader: 'attribute float aB; varying float vB; uniform float uT; void main(){ vB=aB*(.85+.15*sin(uT*5.+position.x)); vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(17000./-m.z*(.45+.55*aB),8.,300.); }', fragmentShader: 'varying float vB; void main(){ vec2 u=gl_PointCoord*2.-1.; float d=length(u); if(d>1.||vB<=0.) discard; float c=exp(-d*d*30.), h=pow(1.-d,2.6)*.42, r=smoothstep(.07,.0,abs(d-.52))*.5, ray=exp(-abs(u.x)*16.)*exp(-abs(u.y)*3.)+exp(-abs(u.y)*16.)*exp(-abs(u.x)*3.); gl_FragColor=vec4((vec3(1.8,1.4,.7)*c*2.+vec3(1.,.66,.26)*(h+r+ray*.5))*vB,1.); }' })); this.motes.name = 'motes'; this.motes.renderOrder = 16
      for (const o of [this.wings, this.swarm, this.motes]) { o.frustumCulled = false; o.visible = false /* 先藏好再準備，不然準備的那幾格會白畫一整群 */; s.add(o); await foodKit.adopt(o, now) } this.ready = true
    })())
  }
  /** 主角換成有翅的新蟻后 */
  start() { const b = this.g.player.b; b.s = S; b.gasterS = 1.34; b.headS = 0.96; b.tint.setRGB(1.12, 0.86, 0.72); this.st = 'walk'; this.got = this.next = 0; this.left = 4; this.dug = 0; this.spread = 0; this.loose = []; this.v.set(0, 0, 0); this.uC.value.set(board.b.x + 30, 128, board.b.z - 20); this.uK.value = 0 }
  /** 換回工蟻 */
  stop() { if (this.st === 'off') return; const b = this.g.player.b; this.st = 'off'; b.s = b.gasterS = b.headS = 1; b.gasterP = 0; b.tint.setRGB(1, 1, 1); b.fly = false; if (this.ready) this.wings.visible = this.swarm.visible = this.motes.visible = false; this.loose = [] }
  /** 站在木牌頂端，可以起飛了 */
  get top() { return this.st === 'walk' && this.g.player.b.c.distanceTo(board.b) < 11 }
  target(out: THREE.Vector3) { if (this.next < MOTES) { const p = PATH[this.next]; return out.set(p[0], p[1], p[2]) } return out.copy(B.nest2) }
  /** 大按鈕按一下：抖掉翅膀 */
  press() { if (this.st !== 'shed') return true; const g = this.g, b = g.player.b, k = this.left > 2 ? 1 : 2; for (let i = 0; i < k && this.left > 0; i++) { this.left--; const m = this.left % 2 ? 1 : -1; this.loose.push({ p: b.c.clone().addScaledVector(b.n, 1), t: 0, a: Math.random() * 6, w: m * (2 + Math.random() * 2), h: this.left < 2 ? 5 : 7.4, m }) } g.audio.play('snap', 0.7, 1.2); g.buzz(18); b.lift = 0.5; if (!this.left) { this.st = 'dig'; this.t = 0; g.coach.learn('shed') } return true }
  /** 多久沒碰到光點了 */ lost = 0
  /** 離下一個光點的方向差多少：正的要往左轉 */ get err() { const T = this.target(_a), c = this.g.player.b.c, d = Math.atan2(T.x - c.x, T.z - c.z) - this.yaw; return Math.atan2(Math.sin(d), Math.cos(d)) }
  get assisted() { return this.st === 'fly' && (this.g.coach.helping || (this.t >= 90 && (!this.g.coach.knows('turn') || !this.g.coach.knows('fly')))) }
  private personal = 0; private collected = 0; private rose = false; private fell = false; private releasing = false
  cancelHold() { this.releasing = false }
  private takeoff() { this.collected = this.personal = 0; this.rose = this.fell = this.releasing = false; this.lost = 0; const b = this.g.player.b; this.st = 'fly'; this.t = 0; this.yaw = Math.atan2(PATH[0][0] + 40 - b.c.x, PATH[0][2] - 60 - b.c.z); this.v.set(0, 46, 0); b.fly = true; this.g.audio.play('leap'); this.g.buzz(30); this.g.shake(0.3) }
  /** 飛行：一直往前，搖桿轉彎，按住往上；沒推搖桿時慢慢轉向下一個光點 */
  private fly(dt: number, hold: boolean) {
    const practice = !this.assisted && !this.g.coach.knows('fly') && this.t < 90
    const limit = practice ? MOTES - Math.max(0, 3 - this.personal) : MOTES
    // 太晚接回時，重亮最後幾顆供練習。同一顆只給一次星等分數。
    if (this.next > limit) this.next = limit
    const g = this.g, p = g.player, b = p.b, [mx, my] = p.dead ? [0, 0] : g.input.move(), [lx] = g.input.lookDelta(); const T = this.target(_a), want = Math.atan2(T.x - b.c.x, T.z - b.c.z), off = Math.atan2(Math.sin(want - this.yaw), Math.cos(want - this.yaw)); const turn = -mx * 2 - lx * 14, idle = Math.abs(mx) < 0.15 && (g.coach.knows('turn') || this.assisted) /* 練習逾時才協助轉彎 */; this.lost += dt; this.yaw += turn * dt + (idle ? clamp(off * 1.5, -1, 1) * dt * (0.75 + Math.min(1, this.lost * 0.22)) : 0)
    if (this.assisted) { this.personal = 0; this.rose = this.fell = this.releasing = false; hold = b.c.y + this.v.y * 0.35 < T.y }
    this.beat = lerp(this.beat, hold ? 1 : 0, damp(9, dt)); this.v.y = clamp(this.v.y + (hold ? 150 : -74) * dt, -38, 46); const sp = 60 * (1 + 0.22 * my) * (1 - 0.12 * this.beat) * Math.min(1, 0.35 + this.t) * (idle ? 1 - 0.4 * Math.min(1, Math.abs(off)) * Math.min(1, this.lost * 0.2) : 1) /* 繞著光點打轉：越久幫忙轉得越急、飛得越慢，一定碰得到 */; this.v.x = lerp(this.v.x, Math.sin(this.yaw) * sp, damp(4, dt)); this.v.z = lerp(this.v.z, Math.cos(this.yaw) * sp, damp(4, dt)); if (b.c.y > 300) this.v.y = Math.min(this.v.y, (330 - b.c.y) * 1.2); if (this.next >= MOTES && this.lost > 4 && (g.coach.knows('fly') || this.t >= 90)) this.v.y = Math.min(this.v.y, -18) /* 光點都過了還一直按著：自己慢慢降下來 */
    const r = hyp(b.c.x, b.c.z); if (r > RIM - 14) { const k = (r - RIM + 14) * 1.6; this.v.x -= (b.c.x / r) * k; this.v.z -= (b.c.z / r) * k } b.c.addScaledVector(this.v, dt); b.vel.copy(this.v)
    this.roll = lerp(this.roll, clamp(turn * 0.32, -0.75, 0.75), damp(5, dt)); const pit = clamp(this.v.y * 0.011, -0.42, 0.5), sy = Math.sin(this.yaw), cy = Math.cos(this.yaw); b.f.set(sy * Math.cos(pit), Math.sin(pit), cy * Math.cos(pit)); b.n.set(cy * this.roll - sy * Math.sin(pit), Math.cos(pit), -sy * this.roll - cy * Math.sin(pit)).normalize(); b.f.addScaledVector(b.n, -b.f.dot(b.n)).normalize(); b.basis(); b.gait(dt); b.gasterP = lerp(b.gasterP, 0.28 + 0.1 * Math.sin(this.t * 3), damp(4, dt))
    if (!this.assisted && hold) { this.releasing = true; if (this.v.y > 8) this.rose = true }
    else if (this.releasing && this.v.y < -8) this.fell = true
    // 光點：碰到就收；跳過前面的直接碰到後面的也算，前面的就放掉
    for (let i = this.next; i < Math.min(MOTES, limit + 1, this.next + 3); i++) { const q = PATH[i]; if (hyp(b.c.x - q[0], b.c.y - q[1], b.c.z - q[2]) < 19) { this.next = i + 1; if (!(this.collected & (1 << i))) { this.got++; this.collected |= 1 << i } if (!this.assisted) this.personal++; this.lost = 0; g.audio.play('star', 0.75, 1 + this.got * 0.05); g.buzz(16); g.fx.spark(_a.set(q[0], q[1], q[2]), 14); g.hud.beat(this.got, true); break } }
    if (this.next < MOTES) { const q = PATH[this.next], dx = q[0] - b.c.x, dz = q[2] - b.c.z; if (this.next < limit && hyp(dx, dz) < 24 && dx * this.v.x + dz * this.v.z < 0) { this.next++; this.lost = 0 } } // 從上面或下面錯過了：往下一個走
    if (this.rose && this.fell && this.personal >= 3 && !g.coach.knows('fly')) g.coach.learn('fly')
    const canLand = this.assisted || this.t >= 90 || (g.coach.knows('fly') && g.coach.knows('turn'))
    // 碰到地：最後一段落在新家附近就降落，不然彈起來再飛
    const y = groundH(b.c.x, b.c.z) + BODY_H * S; if (b.c.y < y) { b.c.y = y; const near = hyp(b.c.x - B.nest2.x, b.c.z - B.nest2.z); if (canLand && this.next >= MOTES - 2 && near < 58) this.land(); else { this.v.y = 52; g.audio.play('land', 0.6); g.fx.dust(b.c, 6) } } else if (this.next >= MOTES && hyp(b.c.x - B.nest2.x, b.c.z - B.nest2.z) < 40 && b.c.y < y + 34) { this.v.x *= 1 - damp(3, dt); this.v.z *= 1 - damp(3, dt); if (!hold || b.c.y < y + 10) this.v.y = -20 }
    p.camF.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)); p.pitch = lerp(p.pitch, 0.2 - this.v.y * 0.0035, damp(2.5, dt)); p.wantDist = 27; p.level(dt); p.moveCam(dt)
  }
  private from = V()
  private land() { const g = this.g, b = g.player.b; this.st = 'shed'; this.t = 0; this.from.copy(b.c); b.fly = false; b.vel.set(0, 0, 0); g.audio.play('land'); g.fx.dust(b.c, 16); g.shake(0.4); g.buzz(30) }
  /** 降落之後：走到定點、抖翅膀、按住往下挖 */
  private settle(dt: number, hold: boolean) {
    const g = this.g, p = g.player, b = p.b, N = B.nest2; this.t += dt; const k = smooth(0, 0.8, this.t), R = 7.5; if (this.t < 0.8 && this.st === 'shed') { b.c.x = lerp(this.from.x, N.x, k); b.c.z = lerp(this.from.z, N.z, k); b.vel.set((N.x - this.from.x) * 1.2, 0, (N.z - this.from.z) * 1.2) } else b.vel.multiplyScalar(1 - damp(10, dt)); void R
    b.n.lerp(_a.set(0, 1, 0), damp(8, dt)).normalize(); b.f.y = 0; if (b.f.lengthSq() < 0.01) b.f.set(0, 0, 1); b.f.normalize(); b.lift = lerp(b.lift, 0, damp(7, dt)); b.gasterP = lerp(b.gasterP, this.st === 'dig' ? -0.12 : 0, damp(4, dt))
    if (this.st === 'dig') { if (hold) { this.dug = Math.min(1, this.dug + dt / 3.4); b.headP = lerp(b.headP, 0.55 + 0.25 * Math.sin(this.t * 22), 0.4); b.f.applyAxisAngle(b.n, dt * 1.1); if ((this.dustT -= dt) < 0) { this.dustT = 0.09; const a = Math.random() * 6.28; g.fx.crumbs(_a.set(N.x + Math.cos(a) * 5, b.c.y + 1, N.z + Math.sin(a) * 5), 2); if (Math.random() < 0.35) { g.audio.play('dig', 0.5); g.buzz(8) } } } else b.headP = lerp(b.headP, 0.1, damp(5, dt)); g.pot.setHeap(this.dug); if (this.dug >= 1) { this.st = 'sink'; this.t = 0; g.audio.play('win', 0.8); g.fx.joy(N, 30); g.coach.learn('dig') } }
    b.c.y = lerp(b.c.y, groundH(b.c.x, b.c.z) + BODY_H * S - (this.st === 'sink' ? this.t * 7 : 0), damp(this.st === 'dig' ? 5 : 14, dt)); if (this.st === 'sink' && this.t > 1.5) { g.onFounded(); g.persist(); return }
    b.basis(); b.gait(dt); p.pitch = lerp(p.pitch, 0.42, damp(2, dt)); p.camF.applyAxisAngle(_a.set(0, 1, 0), dt * 0.16); p.wantDist = 24; p.level(dt); p.moveCam(dt)
  }
  update(dt: number, hold: boolean) {
    if (!this.ready || this.st === 'off') return; const g = this.g, b = g.player.b; this.uT.value += dt; this.uK.value = lerp(this.uK.value, 1, damp(0.8, dt)); if (this.st === 'fly') this.t += dt
    if (this.st === 'walk') { this.uC.value.lerp(_a.set(board.b.x + 30, 128, board.b.z - 20), damp(1, dt)); if (hold && this.top && !b.fly) this.takeoff() } else if (this.st === 'fly') { this.fly(dt, hold); this.uC.value.lerp(_a.copy(b.c).addScaledVector(this.v, 0.7).setY(b.c.y + 14), damp(0.9, dt)) } else { this.settle(dt, hold); this.uC.value.y += dt * 16 } if ((this.st as string) === 'off') return
    // 光點：下一個最亮，再下一個淡淡的
    const A = this.motes.geometry.attributes.aB as THREE.BufferAttribute; this.motes.visible = this.st === 'fly' || this.st === 'walk'; let ch = false; if (this.motes.visible) for (let i = 0; i < MOTES; i++) { const w = this.st === 'walk' ? (i < 3 ? 0.55 : 0) : i < this.next ? 0 : i === this.next ? 1 : i < this.next + 3 ? 0.42 : 0.12, v = lerp(A.getX(i), w, damp(6, dt)); if (Math.abs(v - A.getX(i)) > 0.002) { A.setX(i, v); ch = true } } if (ch) A.needsUpdate = true
    this.swarm.visible = this.st !== 'dig' && this.st !== 'sink'
    // 翅膀：收著疊在背上；拍的時候快到看不清
    this.spread = lerp(this.spread, this.st === 'fly' || (this.st === 'walk' && this.top) ? 1 : this.st === 'shed' ? 0.35 + 0.2 * Math.sin(this.t * 9) : 0, damp(7, dt)); this.flap += dt * lerp(13, 92, this.beat); let n = 0; const o = this.spread; _m.compose(b.c, b.q, _s.setScalar(b.s)); if (b.lift) _m.multiply(_l.makeTranslation(0, b.lift, 0))
    for (let i = 0; i < this.left; i++) { const m = i % 2 ? 1 : -1, hind = i < 2, y = Math.sin(this.flap - (hind ? 0.5 : 0)) * lerp(0.2, 0.95, this.beat) * o + 0.12, th = lerp(1.42 - (hind ? 0.1 : 0), hind ? 0.55 : 0.12, o), L = hind ? 5 : 7.4; _q.setFromEuler(_e.set(0, m > 0 ? th : Math.PI - th, m * (y * o + 0.06), 'YXZ')); _l.compose(_a.set(m * lerp(0.2, 0.36, o), 0.46 + (hind ? 0 : 0.05) + (1 - o) * 0.28, hind ? -0.25 : 0.3), _q, _s.set(L, 1, L * 0.92 * m)); this.wings.setMatrixAt(n++, _l.premultiply(_m)) }
    for (let i = this.loose.length - 1; i >= 0; i--) { const q = this.loose[i]; q.t += dt; if (q.t > 6) { this.loose.splice(i, 1); continue } const gy = groundH(q.p.x, q.p.z) + 0.4, fl = q.p.y > gy || q.t < 0.5; if (fl) { q.p.y += (q.t < 0.35 ? 20 : -7) * dt; q.p.x += (Math.sin(q.t * 3 + q.a) * 9 + q.w * 3) * dt; q.p.z += Math.cos(q.t * 2.6 + q.a) * 9 * dt; q.a += q.w * dt } _q.setFromEuler(_e.set(fl ? Math.sin(q.t * 5) * 0.6 : 0.05, q.a, fl ? Math.cos(q.t * 4) * 0.4 : 0.04, 'YXZ')); this.wings.setMatrixAt(n++, _l.compose(q.p, _q, _s.set(q.h * S * Math.min(1, 6 - q.t), S, q.h * S * 0.92 * Math.min(1, 6 - q.t)))) }
    this.wings.count = n; this.wings.visible = n > 0; send(this.wings.instanceMatrix, n); void U
  }
}
