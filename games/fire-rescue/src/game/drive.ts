// 趕赴現場：自己開消防車。鳴笛讓車、閃施工、過紅燈路口；愈早到，現場的火愈小。
import * as THREE from 'three'
import { HANDLE, Truck, strobe, type TruckKind } from '../render/truck.ts'
import { CH, Fleet, chunk, works, type ChunkKind } from '../render/road.ts'
import { AMB, mat, PL, tex, W } from '../render/mats.ts'
import type { Pipeline } from '../render/pipeline.ts'
import { Crowd } from '../render/people.ts'
import type { Tier } from '../quality.ts'
import { K, Flames, Particles, plume } from '../render/fx.ts'
import type { Sound } from './audio.ts'
import type { Input } from './input.ts'
interface Car { x: number; z: number; tz: number; v: number; tv: number; k: number; c: number; dir: number; yielded: number; slow: number; r: number; bump: number; cross: boolean }
export interface DriveEnd { time: number; par: number; hits: number; honks: number; yields: number }
const COL = [0xc9cdd0, 0x20262e, 0x7d1512, 0x1d3557, 0xe6e6e2, 0x5a6066, 0x9a7a18, 0x2f4a3a]
const TINY = new Set(['taill', 'white', 'black', 'bark', 'reflect', 'orange', 'yellow', 'amberl', 'sign'])
/** 天空與車燈光斑：每趟共用同一份，不必每次重建 */ let SKY: THREE.MeshBasicMaterial | null = null, BEAM: THREE.MeshBasicMaterial | null = null
export class Drive {
  scene = new THREE.Scene(); /** 人行道上圍觀的人 */ folk = new Crowd(8.1); cam = new THREE.PerspectiveCamera(56, 2, 0.1, 260); truck: Truck; private hd: (typeof HANDLE)['pump']; fleet = new Fleet(); cars: Car[] = []; x = 0; z = 1.9; vz = 0; v = 6; t = 0; len: number; par: number; hits = 0; honks = 0; yields = 0; hornT = -9; cool = 0; shake = 0; done = 0; end: DriveEnd | null = null; private ch: { g: THREE.Object3D; i: number }[] = []; private kinds: ChunkKind[] = []; private lib = new Map<string, THREE.Object3D>(); private wk: { x: number; z: number; g: THREE.Object3D; hit?: number }[] = []; private lamp: THREE.SpotLight; private spawn = 20; private rnd: () => number; private dense = 1; private camz = 1.9; rain: number; private cur = new THREE.Vector2(); private crossDone = new Set<number>(); warn = ''; private pl: Pipeline; private tier: Tier; private braked = false; private pt: Particles; private fl: Flames; private mark: THREE.Object3D; private beam: THREE.Mesh
  constructor(pl: Pipeline, tier: Tier, fx: { fl: Flames; pt: Particles }, o: { seed: number; len: number; rain: number; dense: number }, kind: TruckKind = 'pump') {
    this.truck = new Truck(kind); this.truck.g.position.set(this.x, 0, this.z); this.hd = HANDLE[kind]; W.uAmbO.value.copy(AMB).multiplyScalar(1.75)
    let s = (o.seed * 2654435761) >>> 0 || 7; this.rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }; this.pl = pl; this.tier = tier; this.pt = fx.pt; this.fl = fx.fl; this.len = o.len; this.par = o.len / (0.8356 * this.hd.v) + 3.2; this.rain = o.rain; this.spawn = 26 / o.dense; this.dense = o.dense
    const n = Math.ceil(o.len / CH) + 8; for (let i = -1; i < n; i++) { const r = this.rnd(); this.kinds.push(i > 1 && i < n - 9 && i % 5 === 3 ? 'cross' : r < 0.3 ? 'home' : r < 0.45 ? 'park' : 'shop') } for (let i = 4; i < n - 9; i += 2 + ((this.rnd() * 2.4) | 0)) if (this.kinds[i + 1] !== 'cross' && this.kinds[i] !== 'cross') { const g = works(), z = this.rnd() < 0.34 ? 5.3 : 1.95; g.position.set(i * CH + 8 + this.rnd() * 10, 0, z); this.wk.push({ x: g.position.x, z, g }); g.visible = false; this.scene.add(g) }
    this.scene.add(this.truck.g, this.fleet.g, this.folk.g); this.scene.fog = new THREE.Fog(o.rain ? 0x15161b : 0x120f10, 60, 205); this.lamp = new THREE.SpotLight(0xffe9c8, o.rain ? 95 : 620, 70, 0.6, 0.85, 1.25); this.scene.add(this.lamp, this.lamp.target); this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix(); SKY ??= new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: null }); SKY.color.setHex(o.rain ? 0x15161b : 0x15100f); const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 18, 10), SKY); sky.name = 'sky'; this.scene.add(sky); this.mark = sky; void tex; BEAM ??= new THREE.MeshBasicMaterial({ map: beamTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); if (o.rain) BEAM.color.setRGB(0.02, 0.016, 0.01); else BEAM.color.setRGB(0.3, 0.235, 0.145); this.beam = new THREE.Mesh(new THREE.PlaneGeometry(64, 15).rotateX(-Math.PI / 2), BEAM); this.beam.renderOrder = 2; this.scene.add(this.beam)
    // 目的地的火光：遠方街尾一團橘光與濃煙
    this.place(); this.camera(1) }
  /** 在黑幕下分批建立這條路實際用到的街景，避免開到一半才做幾何。 */
  *prepareRoad() {
    for (let i = -1; i <= Math.floor(this.len / CH) + 5; i++) {
      const kind = this.kinds[i + 1] ?? 'shop', v = (i + 2) % 2
      if (!this.lib.has(kind + v)) { this.get(kind, v); yield }
    }
  }
  private get(k: ChunkKind, v: number) { const key = k + v; let g = this.lib.get(key); if (!g) this.lib.set(key, (g = chunk(k, v * 17 + 5))); return g }
  private at = -99
  private place() { const i0 = Math.floor(this.x / CH) - 1, vis = 6; for (const w of this.wk) w.g.visible = w.x > this.x - 30 && w.x < this.x + 220; if (i0 === this.at) return; this.at = i0; this.ch = this.ch.filter((c) => { if (c.i < i0 || c.i > i0 + vis) { this.scene.remove(c.g); return false } return true }); for (let i = i0; i <= i0 + vis; i++) if (!this.ch.some((c) => c.i === i)) { const g = this.get(this.kinds[Math.max(0, i + 1)] ?? 'shop', ((i % 2) + 2) % 2).clone(); g.position.x = i * CH; this.scene.add(g); this.ch.push({ g, i }) } /* 遠到只剩一兩個像素的小零件先不畫 */ for (const c of this.ch) for (const o of c.g.children) o.visible = c.i < i0 + 4 || !TINY.has(o.name) }
  horn(a: Sound) { if (this.t - this.hornT < 0.35) return; this.hornT = this.t; this.honks++; a.horn(); for (const c of this.cars) { const d = c.x - this.x; if (c.cross) { if (d > 0 && d < 96) c.tv = 0; continue } if (d > -4 && d < 62 && !c.yielded && this.rnd() < 0.9) this.yield(c, 1) } }
  private yield(c: Car, k: number) { c.yielded = k; this.yields++; c.tz = c.dir > 0 ? 6.45 : -6.2; c.tv = c.dir > 0 ? 3.2 : 1.5; for (const w of this.wk) if (Math.abs(w.x - c.x - 14) < 26 && Math.abs(w.z - c.tz) < 2) { c.tz = c.z; c.tv = 17; c.yielded = 0; c.slow = 0 } }
  private engine(a:Sound) { a.siren(this.done ? 0.2 : 0.75); a.mix({ fire: 0, roar: 0.10 + this.v * 0.012, flow: this.rain * 0.35, fog: true, steam: 0, breath: 0, rate: 0, mask: false, low: false, amb: 1 }) }
  private stoppedRain = -1
  private audioEpoch = -1
  stopForLesson(dt:number, a:Sound) {
    const stopped=!this.v && !this.vz && this.braked
    this.v=this.vz=this.shake=0; this.braked=true
    if (!stopped || Math.abs(this.cam.fov - 54) > 0.0001 || Math.abs(this.camz - this.z * 0.86) > 0.0001) this.camera(dt)
    if (!stopped || this.stoppedRain!==this.rain || this.audioEpoch!==a.epoch) {
      this.engine(a); this.stoppedRain=this.rain; this.audioEpoch=a.epoch
    }
    if (stopped) return
    this.truck.g.rotation.y=this.truck.body.rotation.x=this.truck.body.rotation.z=0
    this.truck.update(0,0)
  }
  update(dt: number, inp: Input, a: Sound, ready = true) {
    this.stoppedRain=-1
    this.t += dt; const r = this.rnd; const brake = inp.my > 0.45, vmax = this.hd.v, prior = this.v; if (this.done) { this.v = Math.max(0, this.v - dt * 11); this.done += dt } else { this.v += (brake ? -13 : this.v < vmax ? 4.6 * (1.25 - this.v / vmax) + 0.6 : 0) * dt; this.v = Math.max(brake ? Math.min(2, prior) : 0, Math.min(vmax, this.v)) } if (brake && !this.braked && this.v > 9) a.brake(); this.braked = brake
    const tv = (this.done ? 0 : inp.mx) * Math.min(7.2, 1.6 + this.v * 0.34) * this.hd.turn * (this.rain ? 0.92 : 1); this.vz += (tv - this.vz) * Math.min(1, dt * (this.rain ? 4 : 5.5)); this.z += this.vz * dt; if (this.z > 6.1) { this.z = 6.1; this.vz = Math.min(0, this.vz); this.shake = Math.max(this.shake, 0.16) } if (this.z < -5.9) { this.z = -5.9; this.vz = Math.max(0, this.vz); this.shake = Math.max(this.shake, 0.16) } this.x += this.v * dt; if (!ready && !this.done) this.x = Math.min(this.x, this.len - 2); this.cool = Math.max(0, this.cool - dt); this.shake = Math.max(0, this.shake - dt * 1.4)
    const T = this.truck.g; T.position.set(this.x, 0, this.z); T.rotation.y = -Math.atan2(this.vz, Math.max(5, this.v)) * 0.95; this.truck.update(dt, this.v); this.truck.body.rotation.x += (this.vz * 0.009 - this.truck.body.rotation.x) * Math.min(1, dt * 5); this.engine(a)
    // 車流
    if ((this.spawn -= dt * this.v) < 0 && this.x < this.len - 150) { this.spawn = (15 + r() * 21) / this.dense; const dir = r() < 0.62 ? 1 : -1, z = dir > 0 ? (r() < 0.55 ? 1.9 : 5.3) : r() < 0.6 ? -1.9 : -5.3, x = this.x + 150 + r() * 25; if (!this.cars.some((c) => Math.abs(c.x - x) < 11 && Math.abs(c.z - z) < 1.5) && !this.wk.some((w) => Math.abs(w.x - x) < 24 && Math.abs(w.z - z) < 1.5)) this.cars.push({ x, z, tz: z, v: 9, tv: dir > 0 ? 8 + r() * 3 : 9 + r() * 3, k: r() < 0.28 ? 1 : 0, c: COL[(r() * COL.length) | 0], dir, yielded: 0, slow: 0, r: dir > 0 ? 0 : Math.PI, bump: 0, cross: false }) }
    if ((this.laneT -= dt) < 0) { this.laneT = 0.25; this.pick() } this.warn = ''; const ci = Math.floor((this.x + 118) / CH); for (let i = ci - 3; i <= ci; i++) if (this.kinds[i + 1] === 'cross') { const cx = i * CH + 20, d = cx - this.x; if (d > 6 && d < 118) { if (d < 82) this.warn = this.t - this.hornT < 3 ? '' : '鳴笛！'; if (!this.crossDone.has(i)) { this.crossDone.add(i); const s = r() < 0.5 ? 1 : -1, v = 6 + r() * 2.5; for (let q = 0; q < 2; q++) this.cars.push({ x: cx + (s > 0 ? -3.6 : 3.6), z: -s * (d / Math.max(14, this.v + 2) * v + q * 9 - 1), tz: 0, v, tv: v, k: q % 2, c: COL[(r() * COL.length) | 0], dir: s, yielded: 0, slow: 0, r: s > 0 ? -Math.PI / 2 : Math.PI / 2, bump: 0, cross: true }) } } }
    for (const c of this.cars) {
      if (c.cross) { const st = c.tv === 0 && Math.abs(c.z) > 8.6 && c.z * c.dir < 0; c.v += ((st || (c.tv === 0 && c.z * c.dir < -7) ? 0 : 9) - c.v) * Math.min(1, dt * 3.4); c.z += c.v * c.dir * dt }
      else { const d = c.x - this.x; if (c.dir > 0 && !c.yielded && d > 0 && d < 20 && Math.abs(c.z - this.z) < 2.4) { c.slow += dt; if (c.slow > 1.1) this.yield(c, 2) } for (const w of this.wk) if (c.dir > 0 && w.x > c.x && w.x - c.x < 34 && Math.abs(w.z - c.tz) < 1.6) c.tz = w.z > 3.5 ? 1.9 : 5.3; for (const q of this.cars) if (q !== c && !q.cross && q.dir === c.dir && Math.abs(q.z - c.z) < 1.4 && (q.x - c.x) * c.dir > 0 && (q.x - c.x) * c.dir < 9) c.v = Math.min(c.v, q.v * 0.9); c.v += (c.tv - c.v) * Math.min(1, dt * 1.5); const pz = c.z; c.z += Math.max(-dt * 3.4, Math.min(dt * 3.4, c.tz - c.z)); c.x += c.v * c.dir * dt; const y = (c.z - pz) / Math.max(dt, 0.001); c.r = (c.dir > 0 ? 0 : Math.PI) - Math.atan2(y * c.dir, Math.max(5, c.v)) * 0.8 }
      c.bump *= Math.exp(-dt * 3); const hl = c.cross ? 1 : 2.3, hw = c.cross ? 2.3 : 0.92; if (!this.cool && Math.abs(c.x - this.x - (this.hd.front - this.hd.rear) / 2) < (this.hd.front + this.hd.rear) / 2 + hl - 0.25 && Math.abs(c.z - this.z) < 1.2 + hw - 0.12) { this.crash(a, 0.42); c.bump = c.z >= this.z ? 1 : -1; if (!c.cross) { c.tz = c.z + c.bump * 2; c.tv = 0; c.yielded = 1 } } }
    for (const w of this.wk) if (w.hit) { w.hit = Math.min(1, w.hit + dt * 3); w.g.position.z = w.z + (w.z > 3 ? 1 : -1) * w.hit * 0.9; w.g.rotation.y = w.hit * 0.09 } else if (!this.cool && Math.abs(w.x - this.x) < 9 + 3.6 && Math.abs(w.z - this.z) < 1.35 + 1.1) { w.hit = 0.01; this.crash(a, 0.45); this.vz = (this.z < w.z ? -1 : 1) * 4.5; this.z += (this.z < w.z ? -1 : 1) * 0.5 }
    { const L = this.cars; let n = 0; for (const c of L) if (c.x > this.x - 45 && c.x < this.x + 230 && Math.abs(c.z) < 60) L[n++] = c; L.length = n } this.place(); if (!this.done && this.x >= this.len) this.done = 0.001; if (this.done > 1.7 && !this.end) this.end = { time: this.t, par: this.par, hits: this.hits, honks: this.honks, yields: this.yields }; this.camera(dt) }
  /** 前面近近的有車、有施工擋著：該減速了 */
  get tight() { return this.v > 8 && (this.cars.some((c) => { const d = c.x - this.x; return d > 6 && (c.cross ? d < 60 && Math.abs(c.z) < 14 && c.tv > 0 : c.dir > 0 && d < 34 && Math.abs(c.z - this.z) < 1.8 && !c.yielded) }) || this.wk.some((w) => w.x - this.x > 10 && w.x - this.x < 44 && Math.abs(w.z - this.z) < 2.2)) }
  /** 該開哪一道：前面最空的那道，盡量不換、不逆向。0.25 秒看一次 */
  lane = 1.9; private laneT = 0
  private pick() {
    let b = -1e9, L = this.lane; for (const z of [1.9, 5.3, -1.9, -5.3]) { let free = 90; for (const c of this.cars) { const d = c.x - this.x; if (!c.cross && d > -6 && d < 90 && Math.min(Math.abs(c.z - z), Math.abs(c.tz - z)) < 2.2) free = Math.min(free, c.dir > 0 ? d + c.v * 1.6 : d * 0.6) } for (const w of this.wk) { const d = w.x - this.x; if (d > -8 && d < 90 && Math.abs(w.z - z) < 2.6) free = Math.min(free, d) } const s = free - (z < 0 ? 24 : 0) - (z === this.lane ? 0 : 10) - Math.abs(z - this.z) * 1.2; if (s > b) { b = s; L = z } } this.lane = L }
  /** 標記放在前面那一道的上方（路會彎，跟著彎） */ private mk = new THREE.Vector3(); private mz = 1.9
  spot() { this.mz += (this.lane - this.mz) * 0.08; const x = Math.min(this.x + 34, this.len + 8), D = x - this.cam.position.x; return this.mk.set(x, 2.7 + W.uCurve.value.y * D * D, this.mz + W.uCurve.value.x * D * D) }
  private crash(a: Sound, k: number) { this.cool = 1.3; this.hits++; this.v *= k; this.shake = 1; a.crash(); a.burst(1800, 1, 0.5, 0.5) }
  private camera(dt: number) { const c = this.cam, q = Math.min(1, dt * 4), sh = this.shake * this.shake * 0.16, t = this.t; this.camz += (this.z * 0.86 - this.camz) * q; const k = this.v / 22; c.position.set(this.x - 7.3 - this.hd.rear - k * 1.6 + Math.sin(t * 47) * sh, 4.7 + (this.hd.rear - 3.9) * 0.3 + Math.sin(t * 39) * sh + Math.sin(t * 9) * 0.012 * k, this.camz); c.fov += (54 + k * 11 - c.fov) * q; c.updateProjectionMatrix(); c.lookAt(this.x + 13, 1.2, this.z * 0.72 + this.camz * 0.28); c.rotation.z += this.vz * -0.004
    const i = this.x / 260; this.cur.set(Math.sin(i * 2.1) * 0.0013 + Math.sin(i * 5.3) * 0.0006, Math.sin(i * 3.1 + 1) * 0.0004 - 0.0002); const h = this.mark; h.position.copy(c.position) }
  frame(dt: number, t: number) { const c = this.cam; W.uTime.value = t; W.uIn.value = 0; W.uRain.value = this.rain; W.uCurve.value.copy(this.cur).multiplyScalar(this.done ? Math.max(0, 1 - this.done) : 1); this.fleet.begin(); for (const q of this.cars) this.fleet.put(q.k, q.x, Math.abs(q.bump) * 0.12, q.z, q.r + q.bump * 0.35, q.c); this.fleet.end(); this.folk.update(this.x, this.len, dt); const [r, b] = strobe(t, 1), P = PL.uPL.value, C = PL.uPC.value, x = this.x, near = Math.floor((x + 14) / CH) * CH + 20; mat('taill').emissiveIntensity = this.braked || this.done ? 5 : 2.2
    P[0].set(near, 7, HALF_LAMP, 0.045); C[0].setRGB(4.2, 2.4, 1); P[1].set(near + 20.6, 7, -HALF_LAMP, 0.045); C[1].setRGB(4.2, 2.4, 1); const w = Math.sin(t * 9) * 0.8; P[2].set(x + 3 + w, 3.4, this.z - 1.1, 0.03); C[2].setRGB(1.7 * r, 0.1 * r, 0.05 * r); P[3].set(x + 3 - w, 3.4, this.z + 1.1, 0.03); C[3].setRGB(0.08 * b, 0.24 * b, 1.35 * b); this.beam.position.set(x + 35.2, 0.035, this.z); this.beam.rotation.y = this.truck.g.rotation.y; this.lamp.position.set(x + 3.4, this.rain ? 1.1 : 2.7, this.z); this.lamp.target.position.set(x + 26, 0.1, this.z + this.vz * 0.5); this.fl.extra.length = 0; this.fl.update(null, c.position, FWD, 0); this.pt.begin(); const far = this.len + 30 - c.position.x, D = Math.min(170, far); const fz = -22 + 20 * Math.min(1, far / 170); plume(this.pt, t, c.position.x + D, 6 + fz * 0.1 + W.uCurve.value.y * D * D, fz + W.uCurve.value.x * D * D, 1, 1.15 + 0.7 * Math.min(1, 170 / far) * Math.min(1, far / 170), 18); if (this.rain) { const n = this.tier.drops * 1.6; for (let i = 0; i < n; i++) { const s = (i * 0.618034) % 1, f = (t * (1.5 + s * 0.4) + s * 7.7 + i * 0.137) % 1, px = c.position.x + 1.5 + ((i * 0.7548) % 1) * 17, pz = c.position.z + (((i * 0.5698) % 1) - 0.5) * 17; this.pt.put(K.streak, px - f * this.v * 0.12, 8 - f * 8.4, pz, 0.012, -0.05 * this.v * 0.5, -0.62, 0, 0.55, 0.62, 0.72, 0.3) } } this.pt.end(); this.pl.render(this.scene, c) }
  resize() { this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix() }
  setTier(t:Tier){this.tier=t}
  dispose() { this.folk.dispose(); W.uAmbO.value.copy(AMB); W.uCurve.value.set(0, 0); W.uRain.value = 0; for (const c of PL.uPC.value) c.setRGB(0, 0, 0); mat('taill').emissiveIntensity = 2.2; const geometries=new Set<THREE.BufferGeometry>()
    const collect=(o:THREE.Object3D)=>{
      const m=o as THREE.InstancedMesh
      if(m.isMesh&&!m.userData.keep)geometries.add(m.geometry)
      if(m.isInstancedMesh)m.dispose()
    }
    for(const g of this.lib.values())g.traverse(collect)
    this.scene.traverse(collect)
    for(const g of geometries)g.dispose()
    this.scene.clear()
  }
}
const HALF_LAMP = 5.8, FWD = new THREE.Vector3(1, 0, 0)
let BT: THREE.DataTexture | null = null
/** 車頭燈照在路面的兩道光 */
function beamTex() { if (BT) return BT; const W0 = 64, H0 = 32, d = new Uint8Array(W0 * H0 * 4); for (let j = 0; j < H0; j++) for (let i = 0; i < W0; i++) { const u = (i + 0.5) / W0, v = ((j + 0.5) / H0 - 0.5) * 2, w = 0.2 + Math.min(1, u * 5) * 0.75, g = (c: number) => Math.exp(-(((v - c) / w) ** 2) * 2.4), a = (g(0.2 + u * 0.06) + g(-0.2 - u * 0.06)) * Math.min(1, u * 9) * (1 - u) ** 1.1 * Math.max(0, 1 - v ** 4) * 0.62; const k = (j * W0 + i) * 4; d[k] = d[k + 1] = d[k + 2] = Math.min(255, a * 255); d[k + 3] = 255 } BT = new THREE.DataTexture(d, W0, H0); BT.colorSpace = THREE.SRGBColorSpace; BT.magFilter = BT.minFilter = THREE.LinearFilter; BT.needsUpdate = true; return BT }
