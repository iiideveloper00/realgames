/** 場景、畫質分級、鏡頭、蒸汽與燈光效果。不含遊戲規則。 */
import * as THREE from 'three'
import { hfOf, type HF } from './heightfield.ts'
import { early } from './jobs.ts'
import { Terrain, layers } from './terrain.ts'
import { Env } from './env.ts'
import { Veg } from './veg.ts'
import { Track, glowTex, frame } from './track.ts'
import { fx, fresh, G, setAniso, settled } from './mats.ts'
import { Path, STOPS, PATHS, C } from './route.ts'
import { Town } from './town.ts'
import { Paddy } from './paddy.ts'
import { car, sliced, Train } from './train.ts'
import { Coach, Steam, Tender, Diesel } from './loco.ts'
import { Puffs } from './particles.ts'
import type { Sim } from './physics.ts'
import { clamp, coop, breathe, damp, lerp, ss } from './util.ts'
export type CamMode = 0 | 1 | 2
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), O = { x: 0, y: 0, z: 0 }
/** [等級, 解析度倍率]；自動降級依序往下走 */
export const STEPS: [number, number][] = [[2, 1], [2, .8], [1, .9], [1, .72], [0, .8], [0, .62]]
export class World {
  gl: THREE.WebGLRenderer; sc = new THREE.Scene(); cam = new THREE.PerspectiveCamera(56, 2, .12, 9000); hf!: HF; ter!: Terrain; env!: Env; veg!: Veg; tr!: Track; town!: Town; train!: Train; opp!: Train; puffs!: Puffs; spot = new THREE.SpotLight(0xffdca4, 0, 130, .36, .7, 1.1); private lamps!: THREE.Points; private beam!: THREE.Sprite; private cone = cone()
  step = 0; auto = true; mode: CamMode = 2; look = V(); shake = 0; oy = 0; op = 0; private idle = 9; private side = 1; private lat = 3; private latT = -4; private dwT = 0; private snap = true; private pos = V(); private tgt = V(); inTunnel = 0; ptc = 1; private fr = { t: 0, n: 0, slow: 0, warm: 0 }; onStep: (n: number) => void = () => { }; fov = 56; private camS = 0; private camP: Path = C; override: { p: THREE.Vector3, t: THREE.Vector3, fov?: number } | null = null; /** 從首頁的鏡頭飛到開車的鏡頭，還剩幾秒 */ fly = 0; /** 定格圖已經推近多少，三維從同樣大小接手 */ zoom = 1; /** 前面有事：鏡頭移到車頭旁邊往那裡看，n 每格重設 */ poi = { p: V(), n: 0, side: 1 }; private poiW = 0; stats = { calls: 0, tris: 0, ms: 0 }
  constructor(canvas: HTMLCanvasElement, startStep: number, context: WebGL2RenderingContext | null = null) {
    this.gl = new THREE.WebGLRenderer({ canvas, ...(context ? { context } : {}), antialias: startStep < 4, powerPreference: 'high-performance', stencil: false }); const gl = this.gl; gl.shadowMap.type = THREE.PCFShadowMap; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.info.autoReset = false; this.step = startStep; gl.shadowMap.enabled = true; setAniso(STEPS[startStep][0] > 1 ? 8 : 4)
  }
  get tier() { return STEPS[this.step][0] }
  async build(prog: (p: number) => void) {
    const tick = breathe; prog(.06); await tick(); await coop(sliced('steam'), 8); for (const k of ['tender', 'coach', 'coach2'] as const) { car(k); await tick() } prog(.18)
    const L = await early.land, hf = this.hf = hfOf(L.d), paddy = new Paddy(L.grid as Uint8Array<ArrayBuffer>); prog(.42); await tick(); this.ter = new Terrain(hf, L.aux, [early.lay, early.layN], paddy); this.sc.add(this.ter.mesh); await tick(); this.env = new Env(this.sc, this.gl, this.ter.heightTex, this.ter.u.uF.value, this.ter.coarseTex, this.ter.u.uK.value, 2048); await tick(); this.veg = new Veg(this.gl, { near: 420, imp: 9000, under: 2600 }); await coop(this.veg.init(), 8); this.sc.add(this.veg.group); prog(.62); await tick()
    this.tr = new Track(hf); await coop(this.tr.make(), 8); this.town = new Town(this.tr.M, L.sites); this.sc.add(this.tr.group, this.town.group); prog(.8); await tick(); this.train = new Train(); this.opp = new Train(); this.opp.g.visible = false; this.sc.add(this.train.g, this.opp.g); this.puffs = new Puffs(360); this.sc.add(this.puffs.mesh, this.spot, this.spot.target, this.cone); prog(.86); await tick()
    this.lamps = new THREE.Points(new THREE.BufferGeometry(), fx(new THREE.PointsMaterial({ map: glowTex(), color: 0xffb765, size: 2.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }), 'pts')); this.lamps.frustumCulled = false; this.relight(); this.sc.add(this.lamps)
    this.beam = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffdf9c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); this.beam.scale.setScalar(2.2); this.sc.add(this.beam); prog(.88); await coop(this.veg.fill(await early.plant), 8); prog(.93); await settled(); await this.upload(); this.veg.bake(); await tick(); prog(1); this.apply(this.step); await tick()
  }
  /** 送出一批以後，等「上一批」真的做完才往下走：隊伍裡最多兩批，畫面不會突然停住，也不會空等。回傳等了幾毫秒。
      只用在畫圖和貼圖；著色器編譯不可以這樣等，會把本來同時編的變成一個一個排隊（慢四倍時多等八秒） */
  private fen: WebGLSync | null = null
  async pace(ms = 300) {
    const t0 = performance.now(); if (document.hidden) { await breathe(); return 0 } const gl = this.gl.getContext() as WebGL2RenderingContext, f = this.fen; this.fen = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); await breathe(); if (!f) return 0
    for (let i = 0; gl.clientWaitSync(f, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() - t0 < ms; i++) await (i < 4 ? breathe() : new Promise(r => setTimeout(r, 3))); gl.deleteSync(f); return performance.now() - t0
  }
  /** 貼圖一張一張送進顯示卡 */
  private async upload() { for (let t = fresh.shift(); t; t = fresh.shift()) { this.gl.initTexture(t); await this.pace() } for (let t = layers.shift(); t; t = layers.shift()) for (let i = 1; i < 5; i++) { t.addLayerUpdate(i); t.needsUpdate = true; this.gl.initTexture(t); await this.pace() } }
  /** 著色器一個一個交給顯示卡驅動在背景編譯，主執行緒不等 */
  /** 天空與環境光的著色器先在背景編好；一定要在 new Game 之前，它一開始就會算環境光 */
  async light(gate: () => Promise<unknown> = breathe) { const M = new Set<THREE.Material>(); for (const m of this.env.ready()) { for (const q of m) M.add(q); await gate() } await this.linked(M, gate); this.env.refreshEnv(); await gate() }
  async compile(extra: THREE.Object3D[] = [], gate: () => Promise<unknown> = breathe) {
    const gl = this.gl, M = new Set<THREE.Material>(), seen = new Set<string>(), O: THREE.Object3D[] = []; if (!this.sc.environment) await this.light(gate)
    this.env.update(.01, this.cam.position, this.look); for (const r of extra.length ? extra : [this.sc]) r.traverse(o => { const q = o as THREE.SkinnedMesh & THREE.InstancedMesh; if (!q.isMesh && !(o as THREE.Points).isPoints && !(o as THREE.Line).isLine && !(o as THREE.Sprite).isSprite) return; const k = [q.material].flat().map(m => m.id).join() + (q.isInstancedMesh ? 'i' : '') + (q.isSkinnedMesh ? 's' : '') + (q.instanceColor ? 'c' : '') + (q.receiveShadow ? 'r' : ''); if (!seen.has(k)) { seen.add(k); O.push(o) } })
    let t = performance.now(); for (const o of O) { for (const m of gl.compile(o, this.cam, this.sc)) M.add(m); if (performance.now() - t > 7) { await gate(); t = performance.now() } } this.depths(O, M); await this.linked(M, gate)
  }
  /** 影子用的著色器也先在背景編：照 three 的規則替每種會投影的東西做一份同樣的深度材質。不這樣做，第一次畫影子時整頁要停下來等 */
  private dm = new Map<string, THREE.Material>(); private rt1 = new THREE.WebGLRenderTarget(1, 1)
  private depths(O: THREE.Object3D[], M: Set<THREE.Material>) {
    const gl = this.gl, L: THREE.Object3D[] = [], side = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide } as Record<number, THREE.Side>
    for (const o of O) { const q = o as THREE.Mesh & { isSkinnedMesh?: boolean, isInstancedMesh?: boolean, instanceColor?: THREE.InstancedBufferAttribute | null }; if (!q.isMesh || !q.castShadow) continue; for (const m of [q.material].flat() as THREE.MeshStandardMaterial[]) { const k = [q.customDepthMaterial?.id ?? '', !!m.map, m.alphaTest > 0, !!m.alphaMap, m.side, m.shadowSide, !!q.isSkinnedMesh, !!q.isInstancedMesh, !!q.instanceColor].join(); if (this.dm.has(k)) continue
      const d = (q.customDepthMaterial ?? new THREE.MeshDepthMaterial()) as THREE.MeshDepthMaterial; d.side = m.shadowSide ?? side[m.side]; d.alphaTest = m.alphaTest; d.map = m.map; d.alphaMap = m.alphaMap; this.dm.set(k, d); M.add(d); const g = q.geometry; let e: THREE.Mesh; if (q.isInstancedMesh) { e = new THREE.InstancedMesh(g, d, 1); if (q.instanceColor) (e as THREE.InstancedMesh).instanceColor = q.instanceColor } else if (q.isSkinnedMesh) { e = new THREE.SkinnedMesh(g, d); (e as THREE.SkinnedMesh).skeleton = (o as THREE.SkinnedMesh).skeleton } else e = new THREE.Mesh(g, d); L.push(e) } }
    if (!L.length) return; const was = gl.getRenderTarget(), fog = this.sc.fog, G = new THREE.Group(); G.add(...L); this.sc.fog = null /* 畫影子時沒有霧，條件要一樣才共用得到 */; gl.setRenderTarget(this.rt1); gl.compile(G, this.cam, this.sc); gl.setRenderTarget(was); this.sc.fog = fog
  }
  private async linked(M: Set<THREE.Material>, gate: () => Promise<unknown>) { const P = (this.gl as unknown as { properties: { get: (m: THREE.Material) => { currentProgram?: { isReady: () => boolean } } } }).properties, t = performance.now(); while (M.size && performance.now() - t < 9000) { for (const m of M) { const p = P.get(m).currentProgram; if (!p || p.isReady()) M.delete(m) } if (M.size) await new Promise(r => setTimeout(r, 12)) } await gate() }
  /** 模型與陰影材質先送進顯示卡：每次只畫一小批到角落的小圖，手指按下去不會等 */
  private drawn = new WeakSet<THREE.Object3D>()
  /** 開場之後才放進場景、還沒編過著色器的東西 */
  cold() { const P = (this.gl as unknown as { properties: { get: (m: THREE.Material) => { currentProgram?: unknown } } }).properties, L: THREE.Object3D[] = []; this.sc.traverse(o => { const m = (o as THREE.Mesh).material; if (m && [m].flat().some(q => !P.get(q).currentProgram)) L.push(o) }); return L }
  /** 同一支著色器只要畫過一次就熱了：場景裡每種挑最小的一個就好，其他的有空再畫 */
  private hotK = new Set<string>(); private kinds(A: THREE.Mesh[]) { const P = (this.gl as unknown as { properties: { get: (m: THREE.Material) => { currentProgram?: { id: number } } } }).properties, K = new Map<string, THREE.Mesh>(), n = (o: THREE.Mesh) => o.geometry?.attributes.position?.count ?? 0; for (const o of A) { const M = [o.material].flat(), k = M.map(m => (P.get(m).currentProgram?.id ?? 'm' + m.id) + (m.alphaTest > 0 ? 'a' : '')).join() + ((o as unknown as THREE.InstancedMesh).isInstancedMesh ? 'i' : '') + ((o as THREE.SkinnedMesh).isSkinnedMesh ? 's' : '') + ((o as unknown as THREE.InstancedMesh).instanceColor ? 'c' : '') + (o.receiveShadow ? 'r' : '') + (o.castShadow ? 'd' : '') + (o.customDepthMaterial?.id ?? ''), q = K.get(k); if (!this.hotK.has(k) && (!q || n(o) < n(q))) K.set(k, o) } for (const k of K.keys()) this.hotK.add(k); return K.values() }
  async warm(L: THREE.Object3D[], prog: (p: number) => void = () => { }, gate?: () => Promise<unknown>, seen = false, few = false) {
    const g = new THREE.Group(), gl = this.gl, all: THREE.Object3D[] = [], add = () => { for (const o of L) if (!o.parent) g.add(o); this.sc.add(g) }, off = () => { this.sc.remove(g); g.clear() }; const F = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse)), shown = (o: THREE.Object3D) => { for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) return false; return !o.frustumCulled || !(o as THREE.Mesh).isMesh || F.intersectsObject(o) }; add(); this.sc.traverse(o => { const q = o as THREE.Mesh; if (this.drawn.has(o) || (seen && !shown(o))) return; if (q.isMesh || (o as THREE.Points).isPoints || (o as THREE.Line).isLine || (o as THREE.Sprite).isSprite) all.push(o) }); off(); const mine = new Set<THREE.Object3D>(); for (const o of L) o.traverse(q => { mine.add(q) })
    if (few) { const own = all.filter(o => mine.has(o)), one = this.kinds(all.filter(o => !mine.has(o)) as THREE.Mesh[]); all.length = 0; all.push(...own, ...one) } performance.mark('warm' + all.length)
    for (let k = 0, n = 3; k < all.length;) {
      if (mine.has(all[k])) n = Math.min(n, 5); for (let i = 0, w = 0; i < n && k + i < all.length; i++) { w += ((all[k + i] as THREE.Mesh).geometry?.attributes.position?.count ?? 0); if (w > 9000 && i) { n = i; break } } /* 大的模型少放幾個 */
      const t = performance.now(), part = all.slice(k, k + n), hid: THREE.Object3D[] = [], cul: THREE.Object3D[] = [], mask = all.map(o => o.layers.mask); add(); for (const o of all) o.layers.mask = 0
      part.forEach((o, i) => { o.layers.mask = mask[k + i]; if (o.frustumCulled) { o.frustumCulled = false; cul.push(o) } for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) { p.visible = true; hid.push(p) } })
      this.dirty = true; gl.shadowMap.needsUpdate = this.tier > 0; const v = gl.getViewport(new THREE.Vector4()); gl.setViewport(0, 0, 32, 32); gl.render(this.sc, this.cam); gl.setViewport(v)
      all.forEach((o, i) => { o.layers.mask = mask[i] }); for (const o of hid) o.visible = false; for (const o of cul) o.frustumCulled = true; off(); gl.shadowMap.needsUpdate = this.tier > 0; k += n; const d = performance.now() - t, gp = await this.pace(); n = clamp(Math.round(n * (d > 12 || gp > 30 ? .5 : d < 6 && gp < 12 ? 1.6 : 1)), 1, 60); for (const o of part) this.drawn.add(o); prog(Math.min(1, k / all.length)); await gate?.()
    }
  }
  /** 等顯示卡把排著的工作真的做完、而且連續三格都順；最多等 ms 毫秒。黑幕後面用，揭開就不會停格 */
  async settle(ms = 1800) {
    const gl = this.gl.getContext() as WebGL2RenderingContext, raf = () => new Promise<number>(r => requestAnimationFrame(r)), t0 = performance.now(); let l = await raf(), n = 0, best = 99
    while (n < 3 && performance.now() - t0 < ms) { const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); do { const t = await raf(); best = Math.min(best, t - l); n = t - l < Math.max(40, best * 1.6) ? n + 1 : 0; l = t } while (f && gl.clientWaitSync(f, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() - t0 < ms); gl.deleteSync(f) }
  }
  /** 站燈加上小鎮門燈 */
  relight() { const P = [...this.tr.lampPos, ...this.town.lamps.flat()], a = new Float32Array(P.length * 3); P.forEach((p, i) => p.toArray(a, i * 3)); this.lamps.geometry.dispose(); this.lamps.geometry = new THREE.BufferGeometry(); this.lamps.geometry.setAttribute('position', new THREE.BufferAttribute(a, 3)) }
  apply(step: number) {
    this.dirty = true; this.step = clamp(step, 0, STEPS.length - 1); const [t, sc] = STEPS[this.step], gl = this.gl; gl.setPixelRatio(Math.min(devicePixelRatio || 1, t === 2 ? 1.75 : t === 1 ? 1.5 : 1.25) * sc); this.resize()
    const sh = t === 2 ? 2048 : 1024, L = this.env.sun; /* 低畫質：不畫陰影圖、強度歸零；材質都不換，切換當下不會停住 */ if (t && L.shadow.mapSize.x !== sh) { L.shadow.mapSize.setScalar(sh); L.shadow.map?.dispose(); L.shadow.map = null } L.shadow.intensity = t ? .96 : 0; gl.shadowMap.autoUpdate = t > 0; gl.shadowMap.needsUpdate = t > 0
    this.veg.density = t === 2 ? 1 : t === 1 ? .8 : .6; this.veg.setRange(t === 2 ? 460 : t === 1 ? 380 : 300, t === 2 ? 40 : t === 1 ? 32 : 20, t === 2 ? 34 : t === 1 ? 31 : 25); this.tr.range = t === 2 ? 620 : t === 1 ? 520 : 420; this.ptc = t === 2 ? 1 : t === 1 ? .7 : .45; this.fr.warm = 0; this.onStep(this.step)
  }
  /** 畫布被清掉或只畫了一角；暫停時主迴圈看到就補畫一格，不然會整片黑 */
  dirty = false
  /** 遠方下一站的燈火：幾點暖光，遠看也看得到 */
  private fires?: THREE.Group
  /** 先做好，暖車時一起畫過，過關那一格才不會停 */
  lit() { return this.fires ??= (() => { const q = new THREE.Group(); for (let i = 0; i < 7; i++) q.add(new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: i % 3 ? 0xff8a2e : 0xffa54a, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, fog: false }))); q.visible = false; this.sc.add(q); return q })() }
  far(N: THREE.Vector3 | null, a: number) {
    if (!N) { if (this.fires) this.fires.visible = false; return } const g = this.lit(); g.visible = a > .01
    const d = N.distanceTo(this.cam.position), r = V().subVectors(N, this.cam.position).cross(V(0, 1, 0)).normalize(), T = performance.now() / 1000; g.children.forEach((o, i) => { const s = o as THREE.Sprite, e = i ? (i - 3.5) * d * .011 : 0; s.position.copy(N).addScaledVector(r, e); s.position.y += 8 + (i % 2) * d * .004 + d * .004; s.scale.setScalar(d * (i ? .024 : .1)); s.material.opacity = clamp(a * 1.6 - i * .1) * (i ? 1 : .55) * (.85 + .15 * Math.sin(T * (2 + i * .7) + i)) })
  }
  resize() { this.dirty = true; const w = innerWidth, h = innerHeight; this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix() }
  /** 量測真實幀時間；連續偏慢就降一級 */
  /** 連續兩個 0.9 秒都慢才降；越慢一次跳越多級，降完只等 1.6 秒就再量 */
  perf(raw: number) { const f = this.fr; if (raw > .25) return; f.warm += raw; f.t += raw; f.n++; if (f.t < .9) return; const ms = f.t / f.n * 1000; this.stats.ms = ms; f.t = f.n = 0; if (f.warm < 3 || !this.auto) return; f.slow = ms > 25.5 ? f.slow + 1 : 0; if (f.slow >= 2 && this.step < STEPS.length - 1) { f.slow = 0; this.apply(this.step + (ms > 45 ? 3 : ms > 33 ? 2 : 1)); f.warm = 1.4; this.onAuto(this.step) } }
  onAuto: (n: number) => void = () => { }
  cut() { this.snap = true }
  drag(dx: number, dy: number) { const k = 3.4 / innerWidth; this.oy = clamp(this.oy - dx * k * 1.2, -2.6, 2.6); this.op = clamp(this.op + dy * k, -.35, .95); this.idle = 0 }
  /** 依視角算鏡頭；td＝行進方向（路徑座標） */
  view(dt: number, p: Path, s: number, facing: 1 | -1, td: 1 | -1, v: number, dragging: boolean) {
    const m = this.train.loco.m, c = this.cam, tn = p.structs.find(q => q.kind === 'tunnel' && s > q.a - 34 && s < q.b + 34), P = V(), T = V(); this.idle += dt; if (!dragging && this.idle > 2.6) { this.oy = damp(this.oy, 0, 1.6, dt); this.op = damp(this.op, 0, 1.6, dt) }
    let want = 56 + clamp(v / 16) * 7, k = 30, cs = s; const f = facing * td
    if (this.override) { P.copy(this.override.p); T.copy(this.override.t); want = this.override.fov ?? 44; k = 2.2 }
    else if (this.mode === 0) { const D = this.train.loco instanceof Diesel; P.set(D ? .45 : .5, D ? 2.12 : 2.32, D ? 1.15 : 2.72).applyMatrix4(m); const a = this.oy + (f < 0 ? Math.PI : 0); T.set(P.x, P.y, P.z).add(V(Math.sin(-a) * 10, -this.op * 9 - .8, -Math.cos(a) * 10).transformDirection(m).multiplyScalar(10)); want = 62; k = 60 }
    else if (this.mode === 1) {
      const st = STOPS.find(q => PATHS[q.path] === p && s > q.a - 75 && s < q.b + 75), w = st ? -st.side * facing : 1; this.side = damp(this.side, w, 1.6, dt); const q = this.side, up = (1 - q * q) * 4; P.set(q * (tn ? 1.72 : 3.1), (tn ? 1.7 : 1.45) + up + this.op * 3, tn ? 3.4 : 1.9 + Math.abs(this.oy) * 1.5).applyMatrix4(m); T.set(q * .35, 1.15 + up * .3, f > 0 ? -5.2 : 9).applyMatrix4(m); if (this.oy) T.sub(P).applyAxisAngle(V(0, 1, 0), -this.oy).add(P); want = 58; k = 40
    } else {
      // 跟車：站在車旁稍高的地方；連續彎走內側，前方軌道才不會被自己的車擋住；換邊時抬高越過車頂
      const st2 = STOPS.find(q => PATHS[q.path] === p && s > q.a - 60 && s < q.b + 75), hood = f > 0 ? 1 : 0, e0 = tn ? Math.min(ss(tn.a - 34, tn.a - 4, s), 1 - ss(tn.b + 16, tn.b + 34, s)) : 0, e = e0 * (1 - hood), back = lerp(9.5 + clamp(v / 16) * 3.5, 10.5, e), th = p.at(p.th, s - td * back), /* 經過站房：抬高、往外讓，屋簷和站牌才不會擋住半個畫面 */ house = st2?.kind === 'main' ? ss(1.5, 6, v) * (1 - ss(16, 46, Math.abs(s - td * back - (st2.a + st2.b) / 2))) : 0
      { let kk = 0; for (let a = -10; a <= 60; a += 10) kk += p.at(p.k, clamp(s + td * a, 0, p.len)) / 8; if (st2) this.latT = -st2.side * (2.4 + 2 * house); else if (Math.abs(kk) > .007) this.latT = Math.sign(kk) * 4; else if (Math.abs(this.latT) < 4) this.latT = Math.sign(this.latT) * 4 }
      this.lat = damp(this.lat, this.latT, 1.1, dt); const lx = this.lat * (1 - e), over = (1 - ss(1.3, 2.6, Math.abs(lx))) * (1 - e)
      p.pos(s - td * back, O); P.set(O.x + Math.cos(th) * lx, O.y + lerp(5, 3.6, e) + over * 1.9 + house * 2.7, O.z + Math.sin(th) * lx); if (e < .5) P.y = Math.max(P.y, this.hf.height(P.x, P.z) + 1.3); p.pos(clamp(s + td * (lerp(7, 14, e) + house * 6), 0, p.len), O); T.set(O.x, O.y + lerp(1, 2.2, e) + house * 1.6, O.z); cs = s - td * back
      const w = ss(.02, .3, Math.abs(this.oy) + Math.abs(this.op)); if (w > 0 && e < .5) { const L = V().setFromMatrixPosition(m).add(V(0, 1.5, 0)), D = P.clone().sub(T); const yaw = Math.atan2(D.x, D.z) + this.oy, pit = .3 + this.op, R = 15; const Q = V(Math.sin(yaw) * Math.cos(pit) * R, Math.sin(pit) * R, Math.cos(yaw) * Math.cos(pit) * R).add(L); Q.y = Math.max(Q.y, this.hf.height(Q.x, Q.z) + 1.4); P.lerp(Q, w); T.lerp(L, w) } k = lerp(7, 40, e0)
      // 隧道裡車頂離洞頂只有一公尺，跟在後面什麼都看不到：移到駕駛室上方往前看
      if (hood && e0 > 0) { P.lerp(V(.9, 3.5, 1.4).applyMatrix4(m), e0); p.pos(clamp(s + td * 24, 0, p.len), O); T.lerp(V(O.x, O.y + 1.2, O.z), e0); cs = s - td * back * (1 - e0) }
    }
    { const q = this.poi; this.poiW = damp(this.poiW, q.n, 2.2, dt); q.n = 0; if (this.poiW > .01 && !this.override && this.mode === 2) { const e = this.poiW, Q = V(q.side * 2.5, 3.5, 3.4).applyMatrix4(m); P.lerp(Q, e); T.lerp(q.p, e); want = lerp(want, clamp(2 * Math.atan(10 / Math.max(8, q.p.distanceTo(P))) * 57.3, 20, 46), e) } }
    if (this.fly > 0 && !this.override) { this.fly -= dt; const q = 1 - Math.max(0, this.fly) / FLY; k = lerp(1.3, Math.min(k, 9), q * q) } const cut = this.mode < 2 && !this.override && this.fly <= 0
    { const g = this.train.loco.mats.glass, o = this.mode === 0 && !this.override ? .1 : .38; if (g.opacity !== o) g.opacity = o } this.camS = cs; this.camP = p; if (this.snap) { this.pos.copy(P); this.tgt.copy(T); this.snap = false } else { const a = 1 - Math.exp(-k * dt); this.pos.lerp(P, a); this.tgt.lerp(T, a) }
    // 剛性視角下移動很快，不能只靠內插跟隨
    if (cut) { this.pos.copy(P); this.tgt.copy(T) } c.position.copy(this.pos); this.look.copy(this.tgt); const j = this.shake + (this.mode === 0 ? .1 : .03) * clamp(v / 14); if (j > .002) { const t = performance.now() / 1000; c.position.y += (Math.sin(t * 31) + Math.sin(t * 47.3)) * .012 * j; c.position.x += Math.sin(t * 37.7) * .012 * j; this.look.y += Math.sin(t * 23.1) * .05 * j } this.shake = Math.max(0, this.shake - dt * .9)
    c.lookAt(this.look); if (this.mode === 0 && !this.override) c.rotateZ(-(this.train.loco.roll ?? 0) * .6); this.fov = damp(this.fov, want, 3, dt); if (Math.abs(c.fov - this.fov) > .05) { c.fov = this.fov; c.updateProjectionMatrix() }
    if (this.zoom > 1) { if (!this.override) this.zoom = 1 + (this.zoom - 1) * Math.exp(-dt * 2.4); if (this.zoom < 1.004) { this.zoom = 1; c.clearViewOffset() } else { const W = innerWidth, H = innerHeight, q = 1 - 1 / this.zoom; c.setViewOffset(W, H, W * .46 * q, H * .6 * q, W / this.zoom, H / this.zoom) } }
  }
  /** 蒸汽、煤煙、燈、儀表 */
  /** 剛起步的那幾秒：煙和蒸汽加倍 */ heavy = 0; private night = 0; private ck = 0; private acc = 0; private wt = 0; onChuff: (p: number, k: number) => void = () => { }
  steam(dt: number, sim: Sim, whistle: number) {
    const T = this.train, L = T.loco, m = L.m, q = V(), r = Math.random, v = Math.abs(sim.v), P = this.puffs, at = (x: number, y: number, z: number) => q.set(x, y, z).applyMatrix4(m), d = V(), dir = (x: number, y: number, z: number) => d.set(x, y, z).transformDirection(m), n = this.ptc, fw = V(0, 0, -1).transformDirection(m).multiplyScalar(sim.v), low = this.inTunnel > .5; P.ceil = low ? L.m.elements[13] + 4.1 : -1; this.acc += dt * n
    if (L instanceof Steam) {
      const k = Math.floor(sim.drv / (Math.PI / 2)); if (k !== this.ck) { this.ck = k; const pw = sim.reg * clamp(sim.P / 9.5); this.onChuff(pw, k); if (pw > .03) for (let i = 0; i < (v < 6 && n > .6 ? 2 : 1) + (this.heavy > 0 ? 1 : 0); i++) { at(0, 3.12, -2.62); const g = lerp(.86, .2, clamp(sim.fresh * .85 + (sim.bed > .95 ? .25 : 0))) * (.85 + r() * .15); P.add(q.x + fw.x * i * .03, q.y + i * .3, q.z + fw.z * i * .03, fw.x * .55, 4 + pw * 7, fw.z * .55, { life: lerp(2.2, 4.4, pw) * (low ? .5 : 1), s0: .32, s1: lerp(1.6, 4.4, pw) * (low ? .5 : 1) * (this.heavy > 0 ? 1.4 : 1), a: lerp(.25, .62, pw) * (low ? .5 : 1), col: [g, g, g * 1.02], drag: 1.1, buoy: 1.0 }) } }
      while (this.acc > .1) {
        this.acc -= .1; if (sim.reg < .1 || v < .4) { at(0, 3.12, -2.62); const g = lerp(.7, .25, sim.fresh); P.add(q.x, q.y, q.z, 0, 1.2, 0, { life: 2.4, s0: .22, s1: 1.4, a: .16, col: [g, g, g] }) }
        if (sim.reg > .05 && v < (this.heavy > 0 ? 4 : 2.6) && r() < .8) for (const e of this.heavy > 0 ? [-1, 1] : [r() < .5 ? -1 : 1]) { at(e * .9, .42, -3); dir(e, .06, -.3); P.add(q.x, q.y, q.z, d.x * 4.5, .3, d.z * 4.5, { life: 1.5, s0: .14, s1: 1.9, a: Math.max(0, .5 * (1 - v / 2.8)) + .1, drag: 2.6 }) } else if (r() < .1) { const e = r() < .5 ? -1 : 1; at(e * .8, .5, -2.9); P.add(q.x, q.y, q.z, 0, .5, 0, { life: 1, s0: .1, s1: .7, a: .22 }) }
        if (this.night > .5 && this.inTunnel < .5) for (let i = r() < .3 ? 3 : 1; i--;) if (r() < .5 + sim.reg * .5) { at((r() - .5) * .2, 3.15, -2.62); P.add(q.x, q.y, q.z, fw.x * .6 + (r() - .5) * 2.4, 1.6 + r() * 2.2 + sim.reg * 4, fw.z * .6 + (r() - .5) * 2.4, { life: 1 + r() * 1.2, s0: .16, s1: .07, a: 1.9, col: [1, .24 + r() * .2, .03], add: 1, buoy: -.5, drag: .8 }) } /* 夜裡煙囪的火星 */
        if (sim.popping) { at(0, 2.75, .35); P.add(q.x, q.y, q.z, fw.x * .7, 9, fw.z * .7, { life: 1.7, s0: .14, s1: 2.2, a: .62 }) } if (whistle > .1) { at(.12, 2.66, .98); P.add(q.x, q.y, q.z, fw.x * .7, 6 * whistle, fw.z * .7, { life: .9, s0: .1, s1: 1.1, a: .6 }) }
      }
      L.needles[0].rotation.z = 2.27 - 4.54 * clamp(sim.P / 12); L.needles[1].rotation.z = 2.27 - 4.54 * clamp(1 - sim.bc[0]); L.reg.rotation.z = lerp(-.5, .75, sim.reg); L.brk.rotation.y = lerp(-1.1, .7, sim.brake); L.water.scale.y = Math.max(.05, sim.W); L.fireMat.emissiveIntensity = (1.2 + sim.bed * 4 + sim.blast * 3) * (.85 + .15 * Math.sin(performance.now() / 60)); this.wt = damp(this.wt, sim.fresh > .32 ? 1 : 0, 9, dt); for (const o of L.door) o.position.x = o.userData.e * this.wt * .17; const t = T.cars[1]; if (t instanceof Tender) t.setCoal(1 - clamp(sim.dist / 9000))
    } else if (L instanceof Diesel) while (this.acc > .1) { this.acc -= .1; if (r() < .35 + sim.reg * .6) { q.copy(L.stack).applyMatrix4(m); const g = .3 - sim.reg * .12; P.add(q.x, q.y, q.z, fw.x * .5, 2.4 + sim.reg * 4, fw.z * .5, { life: 1.6, s0: .16, s1: 1.7, a: .1 + sim.reg * .28, col: [g, g, g] }) } } else this.acc = 0
    if (v > .6 && (sim.hand > .3 || (sim.slip > .4 && sim.reg > .1))) for (let i = 0; i < 2; i++) if (r() < n) { const e = r() < .5 ? -1 : 1; at(e * .44, .05, sim.hand > .3 ? (r() < .5 ? .85 : 4.4) : -1.35 + r() * 2.2); P.add(q.x, q.y, q.z, fw.x * .4 + (r() - .5) * 2, r() * 2.4, fw.z * .4 + (r() - .5) * 2, { life: .35 + r() * .3, s0: .06, s1: .02, a: 1, col: [1, .5 + r() * .3, .16], add: 1, buoy: -9, drag: .4 }) }
    if (sim.sand && sim.sandLeft > 0 && r() < n) { const e = r() < .5 ? -1 : 1; at(e * .44, .16, -1.9); P.add(q.x, q.y, q.z, fw.x * .6, -.4, fw.z * .6, { life: .7, s0: .1, s1: .7, a: .35, col: [.74, .62, .42], buoy: -.6 }) }
  }
  /** 夜裡車窗透出暖光、月光勾出車身 */
  private glow(night: number) { for (const T of [this.train, this.opp]) for (const c of T.cars) { const g = c.mats.glass, b = c.cab.value, on = c instanceof Coach; if (on) b.set(0, 3.42, 2.45, night * (this.aim > -20 ? 2.1 : 1.5)); else if (c instanceof Steam) b.set(2.35, .74, 1.45, night * .32); else if (c instanceof Diesel) b.set(.4, .82, 2.5, night * .4); g.emissive.set(0xff9a3c); g.emissiveIntensity = on ? night * (this.aim > -20 ? .34 : .22) : 0 } const r = night * (1 - this.inTunnel) * 1.15; G.uRim.value.setRGB(.62 * r, .78 * r, r) }
  /** 車頭燈：照多遠、多亮（首頁夜裡照近一點、亮一點，軌道才看得到） */ aim = -27; lampK = 1
  lights(night: number) { this.night = night; this.glow(night)
    const L = this.train.loco as Steam | Diesel, on = Math.max(night, this.inTunnel); const p = V().copy(L.lampAt).applyMatrix4(L.m), t = V(0, .1, this.aim).applyMatrix4(L.m), wx = this.env.rainAmt; this.spot.position.copy(p); this.spot.target.position.copy(t); this.spot.target.updateMatrixWorld(); this.spot.angle = this.aim > -20 ? .86 : .36; this.spot.penumbra = this.aim > -20 ? 1 : .7; this.spot.intensity = on > .04 ? (260 + 1500 * wx) * on * this.lampK + 420 * this.inTunnel : 0; this.env.lampRain(p, V(0, 0, -1).transformDirection(L.m), on * (1 - this.inTunnel)); this.cone.visible = on > .3; { const m = this.cone.material as THREE.ShaderMaterial; m.uniforms.uA.value = (on - .3) * (.05 + .2 * wx + .06 * clamp(this.env.cur.fogD / .005)) * (1 - .6 * this.inTunnel); this.cone.position.copy(p); this.cone.quaternion.setFromRotationMatrix(L.m) } L.lampMat.emissiveIntensity = .4 + on * 9; const f = V(0, 0, -1).transformDirection(L.m), toC = this.cam.position.clone().sub(p).normalize(), k = clamp(f.dot(toC)); this.beam.position.copy(p).addScaledVector(f, .25); this.beam.material.opacity = on * (.15 + .85 * k); this.beam.scale.setScalar(1.2 + 2.6 * k); (this.lamps.material as THREE.PointsMaterial).opacity = night * .85; this.lamps.visible = night > .02; this.tr.M.lamp.emissiveIntensity = 1.2 + night * 4; this.town.night(night)
  }
  private amb = new THREE.Color()
  /** 首頁第一次畫之前：貼圖一張一張送，看得到的東西一小批一小批畫 */
  async first(prog: (p: number) => void) { this.render(0, false); await breathe(); await this.upload(); await this.warm([], prog, undefined, true) }
  render(dt: number, draw = true) {
    if (draw) { const t = fresh.shift(); if (t) this.gl.initTexture(t) }
    const c = this.cam, e = this.env, tn = this.camP.structs.find(q => q.kind === 'tunnel' && this.camS > q.a - 14 && this.camS < q.b + 14); this.inTunnel = damp(this.inTunnel, tn && this.camS > tn.a - 1 && this.camS < tn.b + 1 ? 1 : 0, 4, dt); e.tunnel = this.inTunnel; c.updateMatrixWorld(); e.update(dt, c.position, V().setFromMatrixPosition(this.train.loco.m)); this.ter.update(c.position); const deep = !!tn && this.camS > tn.a + 26 && this.camS < tn.b - 26; this.veg.group.visible = !deep; this.ter.mesh.visible = !deep; if (!deep) this.veg.update(c.position); this.tr.update(c.position); this.town.update(c.position, this.tr.range * .75)
    let best: World['tr']['tunnels'][number] | null = null, bd = 420; for (const q of this.tr.tunnels) { const d = q.c.distanceTo(c.position); if (d < bd) { bd = d; best = q } } if (best) { this.ter.u.uP0.value = best.a; this.ter.u.uP1.value = best.b } else { this.ter.u.uP0.value = NO; this.ter.u.uP1.value = NO }
    this.amb.set(e.cur.hor).multiplyScalar(.62 * e.cur.envI * (1 - .8 * this.inTunnel)).lerp(col.set(e.cur.zen), .25); this.puffs.wind.set(1.1 + e.rainAmt * 2.4, 0, .5 + e.rainAmt); this.puffs.update(dt, c, this.amb, e.cur.sunI * (1 - .9 * this.inTunnel)); if (!draw) return; this.dirty = false; this.gl.info.reset(); this.gl.render(this.sc, c); this.stats.calls = this.gl.info.render.calls; this.stats.tris = this.gl.info.render.triangles
  }
  /** 地形高度，軌道附近改用道碴面 */
  ground(p: Path, s0: number) { const a = p.pos(s0, { x: 0, y: 0, z: 0 }), t = p.at(p.th, s0), hf = this.hf; return (x: number, z: number) => { const ds = (x - a.x) * Math.sin(t) - (z - a.z) * Math.cos(t), d = hf.trackDist(x, z); return lerp(p.at(p.y, s0 + ds) - .17, hf.height(x, z), ss(1.1, 3, d)) } }
  at(p: Path, s: number, off: number, y = 0, z = 0) { return V(0, y, z).applyMatrix4(frame(p, s, off)) }
}
/** 頭燈照在雨霧裡的光柱 */
function cone() {
  const g = new THREE.CylinderGeometry(7.4, .22, 24, 20, 1, true).rotateX(-Math.PI / 2).translate(0, -.75, -12); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 } }, vertexShader: 'varying float vZ; varying vec3 vN,vV; void main(){ vZ=-position.z/24.; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform float uA; varying float vZ; varying vec3 vN,vV; void main(){ float f=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(vec3(1.,.86,.6),uA*pow(f,1.6)*pow(1.-vZ,2.4)*smoothstep(0.,.03,vZ)); }' })); m.frustumCulled = false; m.renderOrder = 19; m.visible = false; return m
}
const NO = new THREE.Vector4(0, -999, 0, 0), col = new THREE.Color()
export const FLY = 2
