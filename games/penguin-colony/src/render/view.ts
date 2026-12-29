// 畫面總管。main.ts 只用這裡列出的東西。
import * as THREE from 'three'
import type { Ev, Frame, MoodId, PlaceId } from '../contract'
import { U } from './glsl'
import { Crowd } from './penguin'
import { buildLand, Prints, type Land } from './land'
import { skyMesh } from './sky'
import { flakes, Path, Puffs, veils } from './fx'
import { Sea } from './sea'
import { applyMood, MOODS } from './moods'
export type Tier = 'low' | 'mid' | 'high'
const DPR: Record<Tier, number> = { low: 1, mid: 1.35, high: 1.9 }, SH = 1024, tick = () => new Promise<void>((r) => setTimeout(r, 0))
const _v = new THREE.Vector4(), _d = new THREE.Vector3(), _f = new THREE.Vector3(), _m = new THREE.Matrix4(), _p = new THREE.Vector3(), BIAS = -0.0012
function depthTarget() { const t = new THREE.WebGLRenderTarget(SH, SH, { depthBuffer: true, generateMipmaps: false, format: THREE.RedFormat, type: THREE.UnsignedByteType }); const d = new THREE.DepthTexture(SH, SH, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; t.depthTexture = d; return t }
export class View {
  /** 立體畫面解析度倍率（pace 控制，0.6–1） */ scale = 1; tier: Tier = 'mid'
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(50, 2, .06, 900); crowd: Crowd; prints = new Prints(); puffs = new Puffs(); path = new Path(); sea = new Sea(); sky = skyMesh(); land: Land | null = null
  private snow = flakes(1100); private veil = veils(); private near = depthTarget(); private far = depthTarget(); private lightN = { value: new THREE.Matrix4() }; private lightF = { value: new THREE.Matrix4() }; private lc = new THREE.OrthographicCamera(-15, 15, 15, -15, 1, 160); private shScene = new THREE.Scene(); private farScene = new THREE.Scene(); private place: PlaceId | '' = ''; private mood: MoodId | '' = ''; private n = 0; private size = ''; private wind = 0; private heat = 0; private cnt = { calls: 0, tris: 0 }; private last = 0
  constructor(public canvas: HTMLCanvasElement) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false, alpha: false })); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.autoClear = false; r.info.autoReset = false; if (import.meta.env.PROD) r.debug.checkShaderErrors = false
    this.crowd = new Crowd(460, this.lightN); this.shScene.add(this.crowd.shadow); this.scene.add(this.sky, this.crowd.group, this.prints.mesh, this.puffs.mesh, this.path.mesh, this.path.ring, this.sea.group, this.sea.egg, this.snow, this.veil); this.scene.matrixWorldAutoUpdate = false; U.uShN.value = this.near.depthTexture; U.uShF.value = this.far.depthTexture; for (const t of [this.near, this.far]) { r.setRenderTarget(t); r.clear() } r.setRenderTarget(null); this.resize()
  }
  private tex: Promise<unknown> | null = null
  private textures() { return this.tex ??= Promise.all([['uSnowT', 'snow'], ['uNoiseT', 'noise'], ['uFeatherT', 'feather'], ['uIceT', 'ice']].map(async ([u, n]) => { let e: unknown; for (let k = 0; k < 4; k++) try { const q = await fetch(`./tex/${n}.webp`); if (!q.ok) throw q.status; const b = await createImageBitmap(await q.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), t = new THREE.Texture(b); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.flipY = false; t.needsUpdate = true; this.r.initTexture(t); (U as never as Record<string, { value: unknown }>)[u].value = t; return } catch (x) { e = x; await new Promise((r) => setTimeout(r, 500 * (k + 1))) } this.tex = null; throw e })) }
  /** 建好這個地方與天光（換關時呼叫；同一個地方只換天光會很快）。prog 0–1 */
  async load(place: PlaceId, mood: MoodId, prog: (k: number) => void = () => {}): Promise<void> {
    await this.textures(); prog(.3); this.prints.clear(); this.n = 0
    if (this.place !== place) { await tick(); const old = this.land; this.land = null; if (old) { this.scene.remove(old.group); this.farScene.remove(old.casters); old.dispose() } const L = buildLand(place, this.lightF); await tick(); prog(.6); L.group.updateMatrixWorld(true); L.casters.updateMatrixWorld(true); this.scene.add(L.group); this.farScene.add(L.casters); this.land = L; this.place = place }
    this.mood = mood; const m = MOODS[mood]; applyMood(m, m, 0, 0, 1, 0); this.farShadow(); prog(.8); await this.warm(); prog(1)
  }
  /** 每種東西先在看不見的地方畫一次，玩的時候才不會停下來編著色器 */
  private warm = async () => { this.sea.group.visible = true; const vis: [THREE.Object3D, boolean][] = []; this.scene.traverse((o) => { vis.push([o, o.visible]); o.visible = true }); await this.r.compileAsync(this.scene, this.cam).catch(() => {}); this.scene.updateMatrixWorld(true); const t = new THREE.WebGLRenderTarget(8, 8); for (const u of [1, 0]) { U.uUnder.value = u; this.r.setRenderTarget(t); this.r.render(this.scene, this.cam) } this.r.setRenderTarget(null); t.dispose(); vis.forEach(([o, v]) => (o.visible = v)) }
  private farShadow() { const L = this.land!, b = L.bounds, c = this.lc, S = U.uSun.value, R = Math.max(b[1] - b[0], b[3] - b[2]) * .56; _f.set((b[0] + b[1]) / 2, 5, (b[2] + b[3]) / 2); c.left = c.bottom = -R; c.right = c.top = R; c.near = 1; c.far = R * 4; c.position.copy(_f).addScaledVector(S, R * 2); c.up.set(0, 1, 0); c.lookAt(_f); c.updateProjectionMatrix(); c.updateMatrixWorld(true); this.lightF.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); U.uMF.value.copy(this.lightF.value); U.uMF.value.elements[14] += BIAS * 1.5; this.r.setRenderTarget(this.far); this.r.clear(); this.r.render(this.farScene, c); this.r.setRenderTarget(null) }
  private nearShadow(x: number, y: number, z: number) { const c = this.lc, S = U.uSun.value, R = 13, st = R * 2 / SH * 4; c.left = c.bottom = -R; c.right = c.top = R; c.near = 1; c.far = 130; _f.set(Math.round(x / st) * st, y, Math.round(z / st) * st); c.position.copy(_f).addScaledVector(S, 65); c.up.set(0, 1, 0); c.lookAt(_f); c.updateProjectionMatrix(); c.updateMatrixWorld(true); this.lightN.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); U.uMN.value.copy(this.lightN.value); U.uMN.value.elements[14] += BIAS; this.r.setRenderTarget(this.near); this.r.clear(); this.r.render(this.shScene, c); this.r.setRenderTarget(null) }
  /** 每格一次 */
  draw(f: Frame, evs: readonly Ev[], dt: number): void {
    if (!this.land) return; const t = (U.uTime.value += dt), c = this.cam, B = f.birds.data, h = f.heroAt * 20; this.last = t
    c.position.set(f.cam.x, f.cam.y, f.cam.z); c.up.set(Math.sin(f.cam.roll), Math.cos(f.cam.roll), 0); _f.set(f.cam.tx, f.cam.ty, f.cam.tz); c.lookAt(_f); if (c.fov !== f.cam.fov) { c.fov = f.cam.fov; c.updateProjectionMatrix() } c.updateMatrixWorld(true); U.uEye.value.copy(c.position); U.uFocus.value.set(B[h], B[h + 1], B[h + 2])
    this.wind += (f.wind - this.wind) * Math.min(1, dt * 3); applyMood(MOODS[f.mood], MOODS[f.mood2] ?? MOODS[f.mood], f.moodK, this.wind, f.windX, f.windZ); U.uUnder.value = f.under ? 1 : 0; const w = this.wind, dr = (this.snow.material as THREE.RawShaderMaterial).uniforms.uDrift.value as THREE.Vector3; if (f.under) dr.y += dt * .03; else { dr.x += f.windX * (.6 + w * 17) * dt; dr.z += f.windZ * (.6 + w * 17) * dt; dr.y -= (.55 + w * 1.2) * dt }
    U.uRip.value.set(f.rippleX, f.rippleZ, f.rippleR, f.rippleR >= 0 ? Math.max(0, 1 - f.rippleR / 14) : 0); this.heatOf(f, dt)
    for (const e of evs) this.event(e, t); this.prints.flush(); this.puffs.flush(); this.path.update(f); this.sea.update(f)
    c.getWorldDirection(_d); const tan = Math.tan(c.fov * .00872665) * Math.hypot(1, c.aspect); this.crowd.update(f.birds, c.position, _d, tan, 15, U.uFocus.value, t)
    this.veil.visible = !f.under && w > .12; this.prints.mesh.visible = !f.under; for (const o of this.land.group.children) { if (o.userData.under) o.visible = f.under; if (o.userData.top) o.visible = !f.under }
    const I = this.r.info; I.reset(); if (this.n++ % 2 === 0 && !f.under) { _f.copy(U.uFocus.value); const ahead = Math.min(6, 6); this.nearShadow(_f.x + _d.x * ahead, _f.y, _f.z + _d.z * ahead) }
    const u = (this.sky.material as THREE.RawShaderMaterial).uniforms; u.uInv.value.multiplyMatrices(c.matrixWorld, c.projectionMatrixInverse); u.uLand.value = 1; this.r.clear(); this.r.render(this.scene, c); this.cnt.calls = I.render.calls; this.cnt.tris = I.render.triangles
  }
  /** 擠團的暖：看主角附近縮起來又暖的有多少 */
  private heatOf(f: Frame, dt: number) { const D = f.birds.data; let n = 0, x = 0, z = 0, m = 0; for (let i = 0; i < f.birds.n; i += 3) { const o = i * 20; if (D[o + 12] > .3) { n++; x += D[o]; z += D[o + 2]; m += D[o + 14] } } const k = n > 12 ? Math.min(1, m / n * 1.2) : 0; this.heat += (k - this.heat) * Math.min(1, dt); if (n) U.uWarmth.value.set(x / n, z / n, Math.sqrt(n * 3) * .28, this.heat); else U.uWarmth.value.w = this.heat }
  private event(e: Ev, t: number) {
    const P = this.puffs, R = Math.random
    switch (e.t) {
      case 'step': { const s = e.scale, k = e.side ? -1 : 1; this.prints.add(e.x + Math.cos(e.yaw) * .062 * k * s, e.y, e.z - Math.sin(e.yaw) * .062 * k * s, e.yaw, .13 * s, .19 * s, 0, t); if (e.hero) for (let i = 0; i < 2; i++) P.add(0, e.x, e.y + .03, e.z, (R() - .5) * .5, .2, (R() - .5) * .5, .5, .09, t); break }
      case 'slide': { const c = Math.cos(e.yaw), s = Math.sin(e.yaw); this.prints.add(e.x, e.y, e.z, e.yaw, .29, .62, 1, t); if (e.hero || R() < .25) { const v = Math.min(1, e.v / 9); for (let i = 0; i < (e.hero ? 3 : 1); i++) { const k = R() < .5 ? -1 : 1; P.add(0, e.x + c * .17 * k, e.y + .05, e.z - s * .17 * k, c * k * (1 + 2.4 * v) * R() + s * e.v * .35, .7 + 1.6 * v * R(), -s * k * (1 + 2.4 * v) * R() + c * e.v * .35, .55 + .45 * v, .12 + .26 * v, t) } if (e.hero) for (let i = 0; i < 2 + 4 * v; i++) { const k = R() < .5 ? -1 : 1; P.add(1, e.x + c * .18 * k, e.y + .06, e.z - s * .18 * k, c * k * 2.6 * R() + s * e.v * .5, 1.2 + 2 * R() * v, -s * k * 2.6 * R() + c * e.v * .5, .5 + .3 * R(), .012 + .012 * R(), t) } } break }
      case 'puff': for (let i = 0; i < 5 + 9 * e.k; i++) { const a = R() * 6.28, v = (.6 + 1.6 * R()) * (.6 + e.k); P.add(0, e.x + Math.cos(a) * .15, e.y + .06, e.z + Math.sin(a) * .15, Math.cos(a) * v, .5 + R() * 1.1 * e.k, Math.sin(a) * v, .8 + .6 * R(), .16 + .28 * e.k * R(), t) } for (let i = 0; i < 12 * e.k; i++) { const a = R() * 6.28; P.add(1, e.x, e.y + .1, e.z, Math.cos(a) * 2 * R(), 1 + 2 * R(), Math.sin(a) * 2 * R(), .7, .014, t) } break
      case 'breath': for (let i = 0; i < 2; i++) P.add(2, e.x, e.y, e.z, Math.sin(e.yaw) * (.5 + .2 * i), .06, Math.cos(e.yaw) * (.5 + .2 * i), 1.1 + .4 * R(), .10, t); break
      case 'heat': P.add(2, e.x, e.y, e.z, (R() - .5) * .1, .35 + .3 * e.k, (R() - .5) * .1, 2.2, .22 + .2 * e.k, t); break
      case 'ripple': P.add(6, e.x, 0.05, e.z, 0, 0, 0, 1.1, .8, t); break
      case 'call': for (let i = 0; i < 3; i++) P.add(7, e.x + Math.sin(e.yaw) * (.2 + i * .28), e.y, e.z + Math.cos(e.yaw) * (.2 + i * .28), Math.sin(e.yaw) * 2, .1, Math.cos(e.yaw) * 2, .8 + i * .18, (e.who === 'other' ? .10 : .20) - i * .03, t, e.yaw); break
      case 'splash': { const n = 10 + 26 * e.k; for (let i = 0; i < n; i++) { const a = R() * 6.28, v = (.4 + 1.6 * R()) * (.6 + e.k), q = .25 + .3 * e.k; P.add(3, e.x + Math.cos(a) * q, .05, e.z + Math.sin(a) * q, Math.cos(a) * v, (e.up ? 3 : 2) + 3.4 * R() * e.k, Math.sin(a) * v, .9 + .5 * R(), .018 + .026 * R(), t) } for (let i = 0; i < 4 + 5 * e.k; i++) { const a = R() * 6.28; P.add(0, e.x + Math.cos(a) * .2, .15, e.z + Math.sin(a) * .2, Math.cos(a) * .9, 1.2 + 2.6 * R() * e.k, Math.sin(a) * .9, .8 + .4 * R(), .22 + .35 * e.k * R(), t) } P.add(6, e.x, .02, e.z, 0, 0, 0, 1.4, .5 + e.k * .6, t); break }
      case 'bubbles': for (let i = 0; i < 1 + 6 * e.k; i++) P.add(4, e.x + (R() - .5) * .25, e.y + (R() - .5) * .25, e.z + (R() - .5) * .25, (R() - .5) * .4, .1, (R() - .5) * .4, 1 + 1.2 * R(), .008 + .022 * R() * R() * (1 + e.k), t); break
      case 'eat': for (let i = 0; i < 7; i++) P.add(5, e.x, e.y, e.z, (R() - .5) * 2, (R() - .5) * 2, (R() - .5) * 2, .5, .07, t); break
      case 'crack': for (let i = 0; i < 6; i++) P.add(1, e.x, e.y, e.z, (R() - .5) * 1.2, .8 * R(), (R() - .5) * 1.2, .5, .010, t); break
      case 'bump': for (let i = 0; i < 8; i++) P.add(f_under() ? 4 : 0, e.x, e.y, e.z, (R() - .5) * 2, R(), (R() - .5) * 2, .8, .05, t); break
      case 'heart': for (let i = 0; i < 3; i++) P.add(8, e.x + (R() - .5) * .3, e.y + .1 * i, e.z + (R() - .5) * .3, (R() - .5) * .2, .55 + .2 * i, (R() - .5) * .2, 1.5, .055, t); break
      case 'good': for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; P.add(5, e.x, e.y, e.z, Math.cos(a) * 1.6, .6 + 1.4 * R(), Math.sin(a) * 1.6, .7 + .3 * R(), .07, t) } break
    }
  }
  setTier(t: Tier): void { this.tier = t; this.size = ''; this.crowd.dist = t === 'low' ? [1.6, 4.5, 11] : t === 'high' ? [2.6, 9, 22] : [2.2, 7, 17]; (this.snow.geometry as THREE.InstancedBufferGeometry).instanceCount = t === 'low' ? 600 : 1100; this.resize() }
  resize(): void { const w = innerWidth, h = innerHeight, p = Math.min(DPR[this.tier], devicePixelRatio || 1) * this.scale, k = `${w},${h},${p.toFixed(3)}`; if (k === this.size) return; this.size = k; this.r.setPixelRatio(p); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix() }
  /** 世界座標 → 螢幕像素；z>1 表示在鏡頭後面。out 重複使用 */
  project(x: number, y: number, z: number, out: { x: number; y: number; z: number }) { _p.set(x, y, z).project(this.cam); out.x = (_p.x + 1) * .5 * innerWidth; out.y = (1 - _p.y) * .5 * innerHeight; out.z = _p.z; return out }
  stats() { const i = this.r.info; return { ...this.cnt, tier: this.tier, scale: this.scale, programs: i.programs?.length ?? 0, textures: i.memory.textures, geometries: i.memory.geometries, lod: this.crowd.counts, px: this.size } }
}
const f_under = () => U.uUnder.value > .5
void _v; void _m
