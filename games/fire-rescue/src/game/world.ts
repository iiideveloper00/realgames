// 一個場景：關卡＋火場模擬＋室外街景＋火光、煙、粒子。標題畫面與任務共用。
import * as THREE from 'three'
import { Level } from '../sim/level.ts'
import { FireSim } from '../sim/fire.ts'
import { LevelView } from '../render/build.ts'
import { AMB, SimTextures, W } from '../render/mats.ts'
import { K, Flames, Particles, plume, breath, tea, type Breath } from '../render/fx.ts'
import type { Pipeline } from '../render/pipeline.ts'
import { Street } from '../render/street.ts'
import { PLACES, type Place } from '../render/places.ts'
import type { MissionDef } from '../missions.ts'
import type { Tier } from '../quality.ts'
import { FxPool } from './hose.ts'
let shared: { fl: Flames; pt: Particles } | null = null
export const fxOf = (pl: Pipeline) => (shared ??= { fl: new Flames(pl), pt: new Particles(pl) })
/** 每一戶的牆裙顏色：薄荷綠、灰藍、奶黃、磚粉 */
const DADO = [[0.30, 0.47, 0.38], [0.29, 0.40, 0.50], [0.60, 0.49, 0.28], [0.52, 0.33, 0.28]]
/** 影子的畫布換關時留著接著用，不必每次重建 */
const SHADE: { map: THREE.SpotLight['shadow']['map'] } = { map: null }
export class World {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(68, 2, 0.05, 220); sim!: FireSim; view!: LevelView; st!: SimTextures; street: Street | Place | null = null; fl!: Flames; pt!: Particles; pool = new FxPool(); lamp!: THREE.SpotLight; fireL!: THREE.SpotLight; fireP!: THREE.PointLight; pl: Pipeline; flick = 1; private fk = 0; private fp = new THREE.Vector3(); private sh = 0; tier: Tier; private dir = new THREE.Vector3(); mission: MissionDef; near = 0; roar = 0; lampK = 1; /** 關燈只把亮度歸零：燈的數量一變，全部材質都要重編 */ lampOn = true; rain = 0; storm = false; thunder: () => void = () => {}; private bolt = 0; private nextBolt = 9; private amb = new THREE.Color()
  /** 火勢倍率：早到、輸過再來都比較小 */ k: number
  constructor(m: MissionDef, pl: Pipeline, tier: Tier, prerun = m.level.prerun ?? 30, k = 1, lazy = false) { this.mission = m; this.k = k; this.pl = pl; this.tier = tier; this.steps = this.work(prerun, k); if (!lazy) for (const _ of this.steps); }
  /** 分批建場景：載入畫面每幀做幾毫秒，不會整個卡住 */
  prepared = false
  steps: Generator<void>
  private *work(prerun: number, k: number): Generator<void> {
    const { mission: m, pl, tier } = this; this.sim = new FireSim(new Level(m.level)); yield; for (let i = 0; i < prerun * k * 5 && !(m.level.maxBurn && this.sim.totalBurn() > m.level.maxBurn * k); i++) { this.sim.step(0.2); yield } if (m.level.late) { this.sim.kindle(m.level.late, 0.75); this.sim.step(0.1) } this.sim.drain(); this.sim.peak = Math.max(4, this.sim.totalBurn())
    yield; this.view = new LevelView(this.sim.L, true); yield* this.view.work()
    // 首頁可先建好街景和消防車，不碰當前畫面的煙霧與火光貼圖。
    if (m.street === 'home') {
      const street = new Street(m.level, m.street, true)
      yield* street.work(m.level, m.street)
      this.street = street
    }
    this.prepared = true; yield
    let q = 0; for (const c of m.id === 'kitchen' ? '' : m.title + ((m as { seed?: number }).seed ?? '')) q = (q * 31 + c.charCodeAt(0)) >>> 0; const D = DADO[q % DADO.length]; W.uDado.value.set(D[0], D[1], D[2], 1.08);
    this.st = new SimTextures(this.sim); yield; this.scene.add(this.view.root); this.fl = fxOf(pl).fl; this.pt = fxOf(pl).pt; pl.smoke.uniforms.uBox.value.set(m.level.w, 9, m.level.d)
    if (this.street) this.scene.add(this.street.g)
    else if (m.street === 'park' || m.street === 'inn' || m.street === 'tunnel') { const P = PLACES[m.street](); yield* P.work(m.level); this.street = P; this.scene.add(P.g) } else if (m.street !== 'stair') { const S = new Street(m.level, m.street, true); this.street = S; yield* S.work(m.level, m.street); this.scene.add(S.g) } yield
    this.lamp = new THREE.SpotLight(0xfff0dc, 12, 24, 0.56, 1, 1.35); this.lamp.position.set(0.1, 0.15, 0); this.lamp.target.position.set(0, -0.1, -5); this.cam.add(this.lamp, this.lamp.target); this.scene.add(this.cam)
    this.fireL = new THREE.SpotLight(0xff7a2a, 0, 13, 1.15, 0.7, 1.5); this.fireL.castShadow = tier.shadow > 0; this.fireL.shadow.camera.layers.set(1); if (tier.shadow) { this.fireL.shadow.mapSize.set(tier.shadow, tier.shadow); this.fireL.shadow.bias = -0.002; this.fireL.shadow.normalBias = 0.03; this.fireL.shadow.radius = 4; this.fireL.shadow.camera.near = 0.15; if (SHADE.map?.width === tier.shadow) { this.fireL.shadow.map = SHADE.map; SHADE.map = null } } this.fireL.shadow.autoUpdate = false; const we = (m as { weather?: string }).weather; this.rain = we === 'rain' ? 0.75 : we === 'storm' ? 1 : 0; this.storm = we === 'storm'; W.uRain.value = this.rain; W.uAmbO.value.copy(AMB).multiplyScalar(m.street === 'stair' ? 1 : 1.35); this.amb.copy(W.uAmbO.value); this.scene.add(this.fireL, this.fireL.target); this.fireP = new THREE.PointLight(0xff6a20, 0, 9, 1.6); this.scene.add(this.fireP); { const S = new Set<number>(); this.sim.L.rooms.forEach((q, i) => { if (!q.out && q.wall === 'steel') S.add(i) }); if (S.size > 1) this.hall = S } this.st.update(1); this.view.update(1)
  }
  /** 挑高的鐵皮倉庫：遠處的火把整面鐵皮和屋頂映紅，煙貼著天花板往門口流 */
  private hall: Set<number> | null = null; private hp = new THREE.Vector3(); private hk = 0; private hs = 0
  /** 倉庫裡主要那把火在哪 */ blaze() { return this.hall && this.hk > 0.1 ? this.hp : null }
  private far(dt: number) {
    const H = this.hall, G = W.uGlow.value; if (!H) { G.z = 0; return } const s = this.sim, { L } = s; let x = 0, z = 0, w = 0; for (const i of s.list) { if (!H.has(L.room[i])) continue; const b = s.burn[i]; x += ((i % L.nx) + 0.5) * 0.25 * b; z += (((i / L.nx) | 0) + 0.5) * 0.25 * b; w += b }
    const o = this.hk; this.hk += (Math.min(1, w / 7) - this.hk) * Math.min(1, dt * 1.5); if (w > 0.2) { const k = o < 0.02 ? 1 : Math.min(1, dt); this.hp.x += (x / w - this.hp.x) * k; this.hp.z += (z / w - this.hp.z) * k } G.set(this.hp.x, this.hp.z, this.hk > 0.02 ? 0.5 + this.hk * 2.9 : 0, 11); if (this.hk < 0.05 || dt <= 0) return
    if ((this.hs += dt * (5 + this.hk * 6)) < 1) return; this.hs = 0; if (Math.random() < 0.42) { /* 大門上緣也往外冒，底下被火映紅 */ const d = L.doors.find((q) => q.out && q.w > 2 && q.open01 > 0.5), c = d && Math.hypot(this.cam.position.x - d.x, this.cam.position.z - d.z); if (d && c! > 1.6 && this.cam.position.z > d.z) { this.pool.add({ x: d.x + (Math.random() - 0.5) * d.w * 0.8, y: d.h - 0.35, z: d.z + 0.1, vx: (Math.random() - 0.5) * 0.4, vy: 0.6, vz: 0.4, life: 2.8, s0: 1.3, s1: 3.6, r: 1.3 + this.hk * 4.2, g: 1.1 + this.hk * 1.5, b: 1 + this.hk * 0.35, a: 1.5 * (0.4 + this.hk * 0.6) }); return } } const D = this.mission.level.spawn, u = Math.random() ** 1.4, dx = D.x - this.hp.x, dz = D.z - 2.4 - this.hp.z, l = Math.hypot(dx, dz) || 1, X = this.hp.x + dx * u + (Math.random() - 0.5) * 3.4, Z = this.hp.z + dz * u + (Math.random() - 0.5) * 2.4, r = L.roomAt(X, Z); if (r < 0 || !H.has(r)) return; const e = Math.exp((-u * l) / 4.5) * this.hk
    this.pool.add({ x: X, y: (L.rooms[r].h ?? L.def.h) - 0.6 - Math.random() * 0.5, z: Z, vx: (dx / l) * 2.2, vy: 0, vz: (dz / l) * 2.2, life: 3.6 + Math.random() * 1.2, s0: 2.2, s1: 6, r: 2.4 + e * 20, g: 2.1 + e * 6.5, b: 1.9 + e * 1.4, a: 0.95 }) }
  /** 離鏡頭最重要的火堆：拿來當投影光源，家具影子會跟著火晃 */
  private v1 = new THREE.Vector3(); private v2 = new THREE.Vector3(); private v3 = new THREE.Vector3()
  private lighting={rev:-1,x:0,z:0,sx:0,sy:0,sz:0,w:0,near:0}
  private light(dt: number) {
    const s=this.sim,{L}=s,c=this.v1.setFromMatrixPosition(this.cam.matrixWorld),here=L.roomAt(c.x,c.z)
    const a=this.lighting
    if(a.rev!==s.revision||a.x!==c.x||a.z!==c.z){
      let sx=0,sz=0,sy=0,w=0,near=0
      for (const i of s.list) { const b = s.burn[i], x = (i % L.nx + 0.5) * 0.25, z = (((i / L.nx) | 0) + 0.5) * 0.25, d2 = (x - c.x) ** 2 + (z - c.z) ** 2; const k = (b * b) / (1 + d2 * 0.22) / (1 + d2 * 0.05) * (L.room[i] === here ? 1 : 0.4); near += b / (1 + d2 * 0.25); sx += x * k; sz += z * k; sy += Math.min(2, L.top[i]) * k; w += k }
      a.rev=s.revision;a.x=c.x;a.z=c.z;a.sx=sx;a.sy=sy;a.sz=sz;a.w=w;a.near=near
    }
    const {sx,sy,sz,w,near}=a
    this.near += (Math.min(1, near / 9) - this.near) * Math.min(1, dt * 3); const z = here >= 0 ? s.z[here] : null; this.roar += ((z ? Math.min(1, z.roll * 0.8 + (z.T > 450 ? 0.4 : 0)) : 0) - this.roar) * Math.min(1, dt * 2)
    const t = W.uTime.value; this.flick = 0.86 + 0.1 * Math.sin(t * 11.3) * Math.sin(t * 17.1 + 1) + 0.09 * Math.sin(t * 27.7 + Math.sin(t * 5)); W.uFlick.value = this.flick
    if (w > 0.001) { this.fp.lerp(this.v2.set(sx / w, sy / w + 0.75, sz / w), Math.min(1, dt * 2.5)); this.fk += (Math.min(1, w * 0.9) - this.fk) * Math.min(1, dt * 3) } else this.fk *= Math.exp(-dt * 3)
    this.fireL.position.copy(this.fp); this.fireL.position.x += Math.sin(t * 13) * 0.03; this.fireL.position.z += Math.sin(t * 9.4) * 0.03; const q = this.v2.set(c.x - this.fp.x, 0, c.z - this.fp.z); if (q.length() < 0.8) q.set(0, 0, 1); q.normalize(); this.fireL.target.position.set(this.fp.x + q.x * 3, this.fp.y - 0.9, this.fp.z + q.z * 3); this.fireL.intensity = this.fk * 34 * this.flick; this.fireP.position.copy(this.fp).addScaledVector(q, 0.3); this.fireP.intensity = this.fk * 5 * this.flick
    if (this.tier.shadow && this.fk > 0.03 && ++this.sh % (this.tier.shadow > 600 ? 2 : 3) === 0) this.fireL.shadow.needsUpdate = true
  }
  /** 開場前先就位：火光直接到最旺的火上，並畫一次影子（影子的著色器要在黑幕底下編好） */
  snap() { this.cam.updateMatrixWorld(); this.light(1); this.far(1); this.hs = 0; if (this.tier.shadow) this.fireL.shadow.needsUpdate = true }
  breath: Breath | null = null; /** 冒熱氣的茶杯 */ mug: THREE.Object3D | null = null; private mv = new THREE.Vector3()
  frame(dt: number, t: number, o: { drops?: () => void; exhaust?: boolean } = {}) {
    W.uTime.value = t; W.uIn.value = 1; this.cam.updateWorldMatrix(false, false); this.lamp.updateWorldMatrix(false, false); this.st.update(Math.min(1, dt * 7)); this.view.update(dt); this.street?.update(t, this.near, dt); if (this.street && 'lod' in this.street) this.street.lod(this.cam.position.x, this.cam.position.z); this.light(dt); this.far(dt); this.dir.setFromMatrixColumn(this.cam.matrixWorld, 2).normalize().negate(); const c = this.v3.setFromMatrixPosition(this.cam.matrixWorld); this.leak(dt); this.beam(dt, c); this.fl.update(this.sim, c, this.dir, this.pl.lite ? Math.min(this.tier.flames, 56) : this.tier.flames); /* 噴火、回燃是別處在這一格之前放進來的：畫完才清 */ this.fl.extra.length = 0; this.sky(dt)
    this.pool.update(dt); this.pt.begin(); this.outside(t, c)
    if(this.mission.street==='inn'){
      const d=this.sim.L.doors[0]
      if(d.out && d.open01<.035 && d.state!=='broken')for(let i=0;i<11;i++){
        const a=(t*.68+i*.618)%1
        this.pt.put(K.puff,d.x+(i%2?-.44:.45)+.19*a*Math.sin(i+t),d.h-.51+a*.94,
          d.z+.12+a*.33,.18+.61*a,i+t*.45,a,0,.29+.82*(1-a),.24,.19,.57*Math.sin(a*Math.PI))
      }
    }
    o.drops?.(); if (this.breath) breath(this.pt, this.breath); if (this.mug) { const v = this.mug.getWorldPosition(this.mv); tea(this.pt, t, v.x, v.y + 0.05, v.z) } this.pool.draw(this.pt); this.wet(t, c); this.pt.end(); const u = this.pl.smoke.uniforms; u.uLampP.value.setFromMatrixPosition(this.lamp.matrixWorld); u.uLampD.value.copy(this.dir); this.pl.render(this.scene, this.cam)
  }
  /** 閃電：偶爾把室外打亮一下，再補一聲雷 */
  private sky(dt: number) { if (!this.storm) return; if ((this.nextBolt -= dt) < 0) { this.nextBolt = 11 + Math.random() * 15; this.bolt = 1; this.thunder() } this.bolt = Math.max(0, this.bolt - dt * 2.6); const k = this.bolt * (0.55 + 0.45 * Math.sin(this.bolt * 34)); W.uAmbO.value.copy(this.amb).multiplyScalar(1 + k * 14) }
  /** 人在外面時，屋頂冒煙、窗口透出火光；火滅了就變成淡淡的白煙 */
  private plumeSource={rev:-1,x:0,w:0,b:0,X:0,Z:0,B:0,Y:0}
  private outside(t: number, c: THREE.Vector3) {
    if (!this.street) return; const s = this.sim, { L } = s, r = L.roomAt(c.x, c.z); if (r >= 0 && !L.rooms[r].out) return; const o = this.mission.level.rooms.find((q) => q.out)!, yard = this.mission.street === 'yard'
    const a=this.plumeSource
    if(a.rev!==s.revision){
      let x=0,w=0,b=0,X=0,Z=0,B=0,Y=0
      for (const i of s.list) {
        const f = s.burn[i], fx = ((i % L.nx) + 0.5) * 0.25 * f
        if (f > 0.06) b += f
        x += fx; w += f
        const q = L.room[i]
        if (f < 0.12 || q < 0 || !L.rooms[q].out) continue
        X += fx; Z += (((i / L.nx) | 0) + 0.5) * 0.25 * f; Y = Math.max(Y, L.top[i]); B += f
      }
      a.rev=s.revision;a.x=x;a.w=w;a.b=b;a.X=X;a.Z=Z;a.B=B;a.Y=Y
    }
    const {x,w,b,X,Z,B,Y}=a
    const k = Math.min(1, b / 9); if (w > 0.05) this.px += (x / w - this.px) * 0.05
    /* 門外燒著的東西：火上面拖一道黑煙 */ if (B > 0.6 && t - this.sootT > 0.13) { this.sootT = t; this.pool.add({ x: X / B + (Math.random() - 0.5) * 0.4, y: Y + 0.95, z: Z / B + (Math.random() - 0.5) * 0.3, vx: 0.12 + Math.random() * 0.25, vy: 1.7 + Math.random() * 0.5, vz: 0.1, life: 2.4 + Math.random() * 0.8, s0: 0.5, s1: 2.1, r: 0.045, g: 0.042, b: 0.042, a: 0.62 * Math.min(1, 0.3 + B * 0.2) }) }
    const pm = this.street && 'plume' in this.street ? this.street.plume : undefined; if (pm) plume(this.pt, t, pm[0], pm[1], pm[2], k, pm[3]); else if (pm === undefined) plume(this.pt, t, this.px, yard ? 7.2 : 9, o.z - 4.5, k, yard ? 1.5 : 1); if (k > 0.02) for (const q of L.wins) if (q.nz && Math.abs(q.z - o.z) < 0.5) { const f = k * this.flick * (0.8 + 0.2 * Math.sin(t * 7.7 + q.x)); this.pt.put(K.dot, q.x, q.sill + 0.5, q.z + 0.12, 2.5, 0, 0, 0, 1.5 * f, 0.5 * f, 0.1 * f, 0.55) }
  }
  private px = 8; private sootT = 0
  /** 雨絲：只下在戶外 */
  private wet(t: number, c: THREE.Vector3) { if (!this.rain || !this.street) return; const { L } = this.sim, r = L.roomAt(c.x, c.z); if (r >= 0 && !L.rooms[r].out) return; const n = this.tier.drops * 1.5; for (let i = 0; i < n; i++) { const s = (i * 0.618034) % 1, f = (t * (1.5 + s * 0.4) + s * 7.7 + i * 0.137) % 1, x = c.x + (((i * 0.7548) % 1) - 0.5) * 13, z = c.z + (((i * 0.5698) % 1) - 0.5) * 13, q = L.roomAt(x, z); if (q >= 0 && !L.rooms[q].out) continue; this.pt.put(K.streak, x - f * 0.5, 7 - f * 7.2, z, 0.011, -0.05, -0.55, 0, 0.55, 0.62, 0.72, 0.28 * this.rain) } }
  private bd = 4; /** 正前方的人離多遠：太近時頭燈調暗，臉才不會白成一片 */ face = 9
  /** 頭燈：離牆近就自動調暗，免得白成一團 */
  private beam(dt: number, c: THREE.Vector3) { const { L } = this.sim, d = this.dir; let t = 0.3; for (; t < 9; t += 0.25) { const x = c.x + d.x * t, y = c.y + d.y * t, z = c.z + d.z * t, k = L.idx(x, z); if (y < 0.05) break; if (k < 0) continue; if (L.solid[k] || y > L.ceil[k] || (y < L.top[k] && L.obst[k] > 0) || (L.door[k] >= 0 && L.doors[L.door[k]].open01 < 0.5)) break } t = Math.min(t, this.face); this.bd += (t - this.bd) * Math.min(1, dt * 6); const big = this.hall ? 1.75 : 1; this.lamp.intensity = Math.min(26 * big, (1.1 + this.bd ** 1.3 * 2.3) * big, (0.4 + this.bd * this.bd * 1.35) * (this.hall ? 1.3 : 1)) * (this.lampOn ? this.lampK : 0) * (L.rooms[L.roomAt(c.x, c.z)]?.out ? 0.55 : 1); this.pl.smoke.uniforms.uLamp.value = this.lampOn ? 1 : 0 }
  private lk = 0
  /** 破窗、大門往外冒煙冒火 */
  private leak(dt: number) { const s = this.sim, { L } = s, c = this.cam.position; this.lk += dt
    for (const w of L.wins) { if (!w.broken) continue; const z = s.z[w.room]; const X = w.x - w.nx * 0.35, Z = w.z - w.nz * 0.35; if ((c.x - X) ** 2 + (c.z - Z) ** 2 > 900) continue; if (z.T > 380 || z.roll > 0.4) { this.fl.extra.push({ x: X, y: w.sill + 0.35, z: Z, w: w.w * 0.9, h: 1.9, k: 1, seed: 0.37 + w.idx * 0.13 }) } if (z.s > 0.4 && Math.random() < dt * 5) this.smokePuff(X, w.top - 0.2, Z, -w.nx * 0.7, -w.nz * 0.7, z.dens) }
    for (const d of L.doors) { if (!d.out || d.open01 < 0.3) continue; const z = s.z[L.rooms[d.a]?.out ? d.b : d.a]; if (z && z.s > z.H - d.h + 0.1 && Math.random() < dt * 5) { const j = (Math.random() - 0.5) * d.w * 0.6, s = L.rooms[d.a]?.out ? -1 : 1; if (d.ax === 'x') this.smokePuff(d.x + j, d.h - 0.15, d.z + 0.25, 0, 0.5, z.dens); else this.smokePuff(d.x + s * 0.25, d.h - 0.15, d.z + j, s * 0.6, 0, z.dens) } } if (this.mission.street === 'tunnel' && s.z[1].s > 0.8 && Math.random() < dt * 5) this.smokePuff(19.9, 4.6, 5.5 + (Math.random() - 0.5) * 7, -0.7, 0, s.z[1].dens) }
  smokePuff(x: number, y: number, z: number, vx: number, vz: number, k: number) { this.pool.add({ x, y, z, vx: vx + (Math.random() - 0.5) * 0.3, vy: 0.9 + Math.random() * 0.5, vz: vz + (Math.random() - 0.5) * 0.3, life: 2.6 + Math.random(), s0: 0.5, s1: 2.5, r: 0.085, g: 0.08, b: 0.08, a: 0.6 * Math.min(1, 0.4 + k) }) }
  setTier(t: Tier) { this.tier = t; if (this.fireL.castShadow !== t.shadow > 0) this.fireL.castShadow = t.shadow > 0; if (t.shadow) { this.fireL.shadow.map?.dispose(); this.fireL.shadow.map = null; this.fireL.shadow.mapSize.set(t.shadow, t.shadow) } }
  resize() { const a = innerWidth / innerHeight; this.cam.aspect = a; this.cam.updateProjectionMatrix() }
  dispose() { W.uRain.value = 0; W.uGlow.value.z = 0; W.uAmbO.value.copy(AMB); this.street?.off(); this.view?.dispose(); this.fl.extra.length = 0; this.scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && !m.userData.keep) m.geometry.dispose(); const q = m.material as THREE.MeshBasicMaterial | undefined; if (q?.userData?.own) { q.map?.dispose(); q.dispose() } }); SHADE.map?.dispose(); SHADE.map = this.fireL.shadow.map; this.fireL.shadow.map = null; this.st.dispose?.(); this.scene.clear() }
}
