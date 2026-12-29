import * as THREE from 'three'
import { G, clamp, damp, lerp } from '../core/g'
import { ktxInit, ktx, ktxArray } from '../core/ktx'
import { grab } from '../core/net'
import { loadBeast, Herd, type Skel } from '../ele/asset'
import { buildLand, ground, depthAt, WATER } from '../world/land'
import { buildFlora } from '../world/trees'
import type { Kind, View, SkyName } from '../game/types'
import { Quad } from '../ele/quad'
import { Birds } from './birds'
import { initLand, patchLand, setRenderer, Terrain, U } from './gland'
import { Grass, eye } from './grass'
import { FloraView } from './flora'
import { Sky } from './sky'
import { Water } from './water'
import { Puffs } from './puffs'
import { MOODS, sunDir, type MoodSet } from './mood'
/** 整個草原的畫面：讀 View，畫出來。規則不在這裡 */
const KINDS: Kind[] = ['adult', 'juv', 'calf'], CAP = { adult: 14, juv: 5, calf: 5 }
const V = () => new THREE.Vector3(), tmp = V(), tm2 = V(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
const copyMood = (m: MoodSet): MoodSet => JSON.parse(JSON.stringify(m))
/** 這頭象離鏡頭多近（身體當成一條線段）：0 不淡，15 全淡 */
function veil(a: View['me'], x: number, z: number, n0: number, n1: number) { const s = Math.sin(a.el.yaw), c = Math.cos(a.el.yaw), L = 1.7 * a.S, t = Math.max(-L * 0.8, Math.min(L, -(x * s + z * c))), d = Math.hypot(x + s * t, z + c * t) - 0.55 * a.S, k = Math.max(0, Math.min(1, (d - n0) / Math.max(0.01, n1 - n0))); return Math.round(15 * (1 - k * k * (3 - 2 * k))) }
export class Scene3 {
  r: THREE.WebGLRenderer; s = new THREE.Scene(); cam = new THREE.PerspectiveCamera(50, 2, 0.06, 900); sun = new THREE.DirectionalLight(0xffffff, 1)
  herds!: Record<Kind, Herd>; skels!: Record<Kind, Skel>; terrain!: Terrain; grass!: Grass; flora!: FloraView; sky!: Sky; water!: Water; puffs!: Puffs; birds!: Birds; wild: Partial<Record<'lion' | 'zebra' | 'impala', { h: Herd; q: Quad[]; t: number[] }>> = {}; private det!: THREE.Texture
  private m: MoodSet = copyMood(MOODS.dawn); private mood: SkyName | '' = ''; private res = 1; private tierN = 0; private W = 1; private Hh = 1; private first = true; dpr = 1.75; private foot = [0, 0]; ready = false
  constructor(public canvas: HTMLCanvasElement) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false }); r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.info.autoReset = false; ktxInit(r); setRenderer(r)
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(1536, 1536); this.sun.shadow.radius = 1.6; this.sun.shadow.normalBias = 0.03; this.sun.shadow.bias = -0.0004; this.s.add(this.sun, this.sun.target); this.s.matrixWorldAutoUpdate = true; this.resize()
  }
  /** 載入。prog 回報 0..1 */
  async load(prog: (k: number) => void = () => { }) {
    let done = 0; const all = 11, P = <T>(p: Promise<T>) => p.then((v) => { prog(++done / all); return v })
    const img = async (u: string, srgb = false) => { const b = await createImageBitmap(new Blob([await grab(u)]), { colorSpaceConversion: 'none' }), t = new THREE.Texture(b as unknown as HTMLImageElement); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; t.onUpdate = () => { b.close?.(); t.onUpdate = null }; return t }
    buildLand(); buildFlora(); this.sky = new Sky()
    const [A, det, col, nrm, leaf, bark, wn, puff] = await Promise.all([Promise.all(KINDS.map((k) => P(loadBeast(k, 2048, false, 'ele/lo/')))), P(img('tex/skin_d.webp')), P(ktxArray(['soil', 'turf', 'mudcrack'].map((n) => `tex/${n}_c.ktx2`), true, 1024)), P(ktxArray(['soil', 'turf', 'mudcrack'].map((n) => `tex/${n}_n.ktx2`), false, 1024)), P(ktx('tex/acacia.ktx2', true)), P(ktx('tex/bark_c.ktx2', true)), P(ktx('tex/water_n.ktx2', false)), P(img('tex/puff.webp')), P(this.sky.set(MOODS.dawn.sky, 1, true))])
    bark.wrapS = bark.wrapT = wn.wrapS = wn.wrapT = THREE.RepeatWrapping; puff.wrapS = puff.wrapT = THREE.ClampToEdgeWrapping; initLand()
    this.skels = {} as never; this.herds = {} as never; KINDS.forEach((k, i) => { this.skels[k] = A[i].skel; this.herds[k] = new Herd(A[i], CAP[k], det); this.s.add(this.herds[k].group) })
    this.terrain = new Terrain(col, nrm); this.grass = new Grass(); this.flora = new FloraView(leaf, bark, col); this.water = new Water(wn); this.puffs = new Puffs(puff); this.birds = new Birds(); this.s.add(this.birds.mesh); this.det = det
    this.s.add(this.terrain.mesh, this.grass.group, this.flora.group, this.sky.mesh, this.water.mesh, this.water.wells, this.puffs.group); this.ready = true
  }
  /** 開場先用小張的皮膚貼圖，玩起來之後在背景換成大張；一張一張換，不會一次卡住 */
  async loadHi() { for (const k of ['calf', 'adult', 'juv'] as const) for (const [f, slot] of [['c', 'map'], ['n', 'normalMap']] as const) { const t = await ktx(`ele/${k}_${f}.ktx2`, f === 'c'), m = this.herds[k].mat; await new Promise((r) => setTimeout(r, 400)); this.r.initTexture(t); const o = m[slot]; m[slot] = t; setTimeout(() => o?.dispose(), 200) } }
  /** 獅子、斑馬、羚羊：開場不需要，之後在背景載入 */
  async loadWild() { for (const k of ['lion', 'zebra', 'impala'] as const) { if (this.wild[k]) continue; const a = await loadBeast(k), h = new Herd(a, 7, null); this.s.add(h.group); this.r.initTexture(a.map); this.r.initTexture(a.nrm); this.wild[k] = { h, q: [], t: [] } } }
  private beasts(v: View, dt: number, cx: number, cz: number, dx: number, dz: number) {
    this.odd8++; this.birds.begin(); for (const k in this.wild) this.wild[k as 'lion']!.h.begin(); const n: Record<string, number> = { lion: 0, zebra: 0, impala: 0 }
    for (let i = 0; i < v.beasts.length; i++) { const b = v.beasts[i]; if (b.kind === 'egret') { if (!b.on || Math.hypot(b.x - cx, b.z - cz) < 2.6) continue; const fly = b.act === 'fly' || b.act === 'flee' ? 1 : 0; this.birds.add(b.x, fly ? b.y : Math.max(b.y, ground(b.x, b.z)), b.z, b.yaw, fly, b.t * 13 + i, fly ? 0 : Math.max(0, Math.sin(b.t * 0.9 + i * 2)) ** 3, b.S * 1.15); continue }
      const w = this.wild[b.kind]; if (!w) continue; const j = n[b.kind]++; if (!b.on || j >= 7) { if (w.q[j]) w.q[j].x = 1e9; continue } let q = w.q[j]; if (!q) q = w.q[j] = new Quad(w.h.a.skel, ground, b.kind === 'lion'); q.S = b.S; if (Math.hypot(q.x - b.x, q.z - b.z) > 3) q.place(b.x, b.z, b.yaw); q.x = b.x; q.z = b.z; q.yaw = b.yaw; q.act = b.act; q.look = b.kind === 'lion' ? (this.lk[0] = v.me.el.x, this.lk[1] = v.me.el.z, this.lk) : null; const x = b.x - cx, z = b.z - cz, d = Math.hypot(x, z), out = d > 6 && x * dx + z * dz < d * 0.4 - 1.5 || d > 150; /* 看不到的降成四分之一頻率 */ w.t[j] = (w.t[j] ?? 0) + dt; if (!out || ((this.odd8 + j) & 3) === 0) { q.update(Math.min(0.1, w.t[j])); w.t[j] = 0 } if (out) continue; if (b.y > q.y) q.y = b.y
      q.write(w.h.data, w.h.add(d < 5 ? 0 : d < 13 ? 1 : 2, 0)) }
    this.birds.end(); for (const k in this.wild) this.wild[k as 'lion']!.h.end()
  }
  private odd8 = 0
  private lk: [number, number] = [0, 0]
  /** 全部材質先編譯好，遊玩中不再編譯 */
  async warm() { const vis: [THREE.Object3D, boolean][] = []; this.s.traverse((o) => { vis.push([o, o.visible]); o.visible = true }); try { await this.r.compileAsync(this.s, this.cam) } catch { this.r.compile(this.s, this.cam) } this.r.shadowMap.needsUpdate = true; this.r.render(this.s, this.cam); for (const [o, v] of vis) o.visible = v }
  resize() { const w = innerWidth, h = innerHeight; this.W = w; this.Hh = h; /* 再慢也不低於一點對一點，否則只是糊、不會變快 */ const px = Math.min(devicePixelRatio || 1, this.dpr); this.r.setPixelRatio(Math.max(Math.min(px, 1), px * this.res)); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix() }
  resolution(k: number) { this.res = k; this.resize() }
  quality(t: number) { this.tierN = t; this.dpr = [1.75, 1.4, 1.1][t] ?? 1.1; this.grass.tier(t); this.sun.shadow.mapSize.setScalar([1536, 1024, 1024][t] ?? 1024); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.fresh = true; for (const k of KINDS) this.herds[k].uDet.value = t > 1 ? 0 : 1; this.resize() }
  private applyMood(v: View, dt: number) {
    const M = MOODS[v.mood.sky], m = this.m, now = this.first, k = now ? 1 : 1 - Math.exp(-0.7 * dt); if (this.mood !== v.mood.sky) { this.mood = v.mood.sky; void this.sky.set(M.sky, M.gain, now) }
    let da = M.az - m.az; da = ((da + 540) % 360) - 180; m.az += da * k; m.el = lerp(m.el, M.el, k); m.den = lerp(m.den, M.den, k); m.ex = lerp(m.ex, M.ex, k); m.wind = lerp(m.wind, M.wind, k); for (const q of ['sun', 'up', 'side', 'down', 'fog', 'glow'] as const) for (let i = 0; i < 3; i++) m[q][i] = lerp(m[q][i], M[q][i], k)
    const hu = v.mood.hush, dim = 1 - hu * 0.55, rain = v.mood.rain; sunDir(m, G.uSunDir.value); this.sun.color.setRGB(m.sun[0], m.sun[1], m.sun[2]).multiplyScalar(dim); this.sun.intensity = 1; G.uSunC.value.set(m.sun[0], m.sun[1], m.sun[2]).multiplyScalar(dim)
    const A = G.uAmb.value, sx = G.uSunDir.value.x, sz = G.uSunDir.value.z, side = (i: number, d: number) => { const w = 1 + d * 0.22; A[i].set(m.side[0] * w, m.side[1] * w, m.side[2] * (1 + d * 0.08)).multiplyScalar(dim) }; side(0, sx); side(1, -sx); A[2].set(m.up[0], m.up[1], m.up[2]).multiplyScalar(dim); A[3].set(m.down[0], m.down[1], m.down[2]).multiplyScalar(dim); side(4, sz); side(5, -sz)
    G.uFogCol.value.setRGB(m.fog[0], m.fog[1], m.fog[2]).multiplyScalar(dim); G.uFogSun.value.setRGB(m.glow[0], m.glow[1], m.glow[2]).multiplyScalar(dim); G.uFogP.value.set(m.den * (1 + rain * 0.9), 0.028, 0, 0.96); G.uWet.value = damp(G.uWet.value, rain > 0.05 ? 1 : 0, rain > 0.05 ? 0.35 : 0.05, now ? 99 : dt); G.uWind.value.set(0.82, 0.57, m.wind)
    G.uGreen.value = v.mood.green; G.uBloom.value.set(v.mood.bloom[0], v.mood.bloom[1], v.mood.bloom[2], 14); U.uHush.value = hu; this.r.toneMappingExposure = m.ex
  }
  private ringI = 0; private ringT = [9, 9, 9, 9]
  update(v: View, dt: number) {
    const c = v.cam, cam = this.cam; G.uTime.value = (G.uTime.value + dt) % 3600; this.applyMood(v, dt)
    const sh = c.shake, t = G.uTime.value; cam.position.set(c.x + Math.sin(t * 41) * sh * 0.03, c.y + Math.sin(t * 53) * sh * 0.03, c.z); cam.lookAt(c.tx, c.ty, c.tz); if (Math.abs(cam.fov - c.fov) > 0.01) { cam.fov = c.fov; cam.updateProjectionMatrix() } cam.updateMatrixWorld()
    cam.getWorldDirection(tmp); let dx = tmp.x, dz = tmp.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const cx = c.x, cz = c.z
    // ---- 象
    const hd = Math.hypot(v.me.el.x - cx, v.me.el.z - cz), n0_ = v.mode === 'home' ? 0.3 : hd * 0.26, n1_ = v.mode === 'home' ? 0.6 : hd * 0.56; for (const k of KINDS) { this.herds[k].begin() } let nb = 0, np = 0, n0 = 0; const B = U.uBody.value, P = G.uPush.value
    for (const a of v.actors) { if (!a.on) continue; const e = a.el, x = e.x - cx, z = e.z - cz, d = Math.hypot(x, z), rad = 2.6 * a.S; if (d < 60 && nb < 16) { const y = Math.max(0, 1 - Math.max(0, e.y - ground(e.x, e.z))); B[nb++].set(e.x, e.z, 1.75 * a.S, 0.50 * y) } if (d < 45 && np < 16) P[np++].set(e.x, e.y, e.z, Math.max(0.42, 1.25 * a.S))
      const lim = d * 0.45 - rad; if (d > rad + 12 && x * dx + z * dz < lim) continue; const H = this.herds[a.kind]; if (H.count >= H.cap) continue; const q = d / a.S; e.write(H.data, H.add(q < 7 && n0++ < 2 ? 0 : q < 17 ? 1 : 2, a.wet + (a === v.me ? 2 : -4 * veil(a, x, z, n0_, n1_)))) }
    for (const k of KINDS) this.herds[k].end(); for (let i = nb; i < 16; i++) B[i].w = 0; eye.uPushN.value = np
    this.beasts(v, dt, cx, cz, dx, dz)
    // ---- 會動的東西
    const D = this.flora.dyn; D.length = 0; for (const p of v.props) if (p.on) D.push({ kind: p.kind === 'fruit' ? 'twig' : p.kind, x: p.x, y: p.y, z: p.z, S: p.S, yaw: p.yaw, lean: p.kind === 'snag' ? p.lean * 1.5 : 0, dir: p.yaw })
    // ---- 大地、草、樹
    if (v.dirty) patchLand(v.dirty[0], v.dirty[1], v.dirty[2], v.dirty[3])
    const me = v.me.el; this.terrain.update(cx + dx * 12, cz + dz * 12); this.grass.update(cx, cz, dx, dz); this.grass.dens(v.me.S < 0.5 ? 1 : v.me.S < 0.8 ? 0.75 : 0.5); eye.uEyeA.value.set(cx, c.y, cz); eye.uEyeB.value.set(me.x, me.y + 0.55 * me.H * v.me.S, me.z); this.flora.update(cx, cz, dx, dz, this.first); this.water.setWells(v.wells)
    // ---- 特效
    for (const e of v.fx) { if (e.k === 'rumble') { const i = this.ringI++ & 3; U.uRing.value[i].set(e.x, e.z, 0, 1); this.ringT[i] = 0 } else if (e.k === 'ripple') this.water.ripple(e.x, e.z, e.p); else { this.puffs.spawn(e); if (e.k === 'splash' && depthAt(e.x, e.z, v.wells) > 0) this.water.ripple(e.x, e.z, e.p) } }
    for (let i = 0; i < 4; i++) { const q = this.ringT[i] += dt, u = U.uRing.value[i]; u.z = q * 5.5; u.w = Math.max(0, 1 - q / 2.6) * 0.9 }
    const lum = (G.uSunC.value.x * G.uSunDir.value.y + G.uAmb.value[2].x) * 0.32; this.puffs.guide(v.guide, v.guide.target ? Math.hypot(v.guide.target.x - me.x, v.guide.target.z - me.z) : 9, v.mode === 'play' && !v.acting); this.puffs.update(dt, v.mood.rain, cam, lum); this.sky.update(dt)
    // ---- 影子：跟著主角，只算看得到的一塊
    const R = clamp(9 + v.me.S * 15 + Math.max(0, c.y - me.y - 2) * 1.2, 12, 34), fx = me.x + dx * R * 0.45, fz = me.z + dz * R * 0.45, sc = this.sun.shadow.camera, step = (R * 2) / this.sun.shadow.mapSize.x * 4; if (Math.abs(sc.right - R) > 0.6 || this.first) { sc.left = sc.bottom = -R; sc.right = sc.top = R; sc.near = 1; sc.far = 130; sc.updateProjectionMatrix() }
    this.sun.target.position.set(Math.round(fx / step) * step, Math.round(me.y / step) * step, Math.round(fz / step) * step); this.sun.position.copy(this.sun.target.position).addScaledVector(G.uSunDir.value, 65); this.sun.updateMatrixWorld(); this.sun.target.updateMatrixWorld()
    this.first = false; void tm2; void WATER; void this.tierN; void this.foot
  }
  /** 直接跳到新地點：不要慢慢過渡 */ cut() { this.first = this.fresh = true } private fresh = true
  private odd = 0
  render() { /* 影子隔一格更新一次；換場景那格一定更新 */ if (this.fresh || (this.odd ^= 1)) this.r.shadowMap.needsUpdate = true; this.fresh = false; this.r.info.reset(); this.r.render(this.s, this.cam) }
  /** 世界 → 畫面像素；在鏡頭後面回傳 false */
  project(x: number, y: number, z: number, o: { x: number; y: number }) { tmp.set(x, y, z).applyMatrix4(this.cam.matrixWorldInverse); const front = tmp.z < -0.05; tmp.applyMatrix4(this.cam.projectionMatrix); o.x = (tmp.x * 0.5 + 0.5) * this.W; o.y = (-tmp.y * 0.5 + 0.5) * this.Hh; return front }
  /** 畫面點 → 地面 */
  ray(px: number, py: number): { x: number; z: number } | null { ndc.set((px / this.W) * 2 - 1, -(py / this.Hh) * 2 + 1); ray.setFromCamera(ndc, this.cam); const o = ray.ray.origin, d = ray.ray.direction; for (let t = 0.3, s = 0.3; t < 160; t += s, s *= 1.06) { const x = o.x + d.x * t, z = o.z + d.z * t; if (o.y + d.y * t < ground(x, z)) return { x, z } } return null }
  stats() { const i = this.r.info; return { calls: i.render.calls, tris: i.render.triangles, programs: i.programs?.length ?? 0, textures: i.memory.textures, dpr: this.r.getPixelRatio() } }
}
