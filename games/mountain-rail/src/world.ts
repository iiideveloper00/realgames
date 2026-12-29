/** 場景、畫質分級、鏡頭、蒸汽與燈光效果。不含遊戲規則。 */
import * as THREE from 'three'
import { calm, fixed, quiet } from './kit'
import { hfOf, type HF } from './heightfield.ts'
import { early } from './jobs.ts'
import { Terrain, SPAN, view as terrainView } from './terrain.ts'
import { Env } from './env.ts'
import { Veg } from './veg.ts'
import { Track, glowTex, frame } from './track.ts'
import { fx, fresh, G, layers, openTex, setAniso, settled } from './mats.ts'
import { Path, STOPS, PATHS, C } from './route.ts'
import { Town } from './town.ts'
import { Paddy } from './paddy.ts'
import { type CarKind, car, sliced, Train } from './train.ts'
import { Coach, fine, Steam, Tender, Diesel, Plow } from './loco.ts'
import { EYE } from './creatures.ts'
import { Puffs } from './particles.ts'
import type { Sim } from './physics.ts'
import { clamp, coop, breathe, damp, lerp, ss, hy, VH, VW } from './util.ts'
export type CamMode = 0 | 1 | 2
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), /** 每格用的暫時向量：輪流借 128 個，不配置記憶體，不能留著 */ QV = Array.from({ length: 128 }, () => new THREE.Vector3()), Q = (x = 0, y = 0, z = 0) => QV[qi = (qi + 1) & 127].set(x, y, z), O = { x: 0, y: 0, z: 0 }
/** [等級, 解析度倍率]；自動降級依序往下走 */
export const STEPS: [number, number][] = [[2, 1], [2, .8], [1, .9], [1, .72], [0, .8], [0, .62]]
/** 影子圖自己配：three 會附一張用不到的彩色圖（2048² 要 16 MB）。改單色加 16 位元深度，32 MB 變 12 MB */
function shadowMap(n: number) { const r = new THREE.WebGLRenderTarget(n, n, { format: THREE.RedFormat, type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false }), d = r.depthTexture = new THREE.DepthTexture(n, n, THREE.UnsignedShortType); d.format = THREE.DepthFormat; d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; return r }
// 離屏暖機只開本批的圖層，影子替身仍限於影子圖。
const WARM = 1 << 30, WARM_SHADOW = 1 << 29
export class World {
  gl: THREE.WebGLRenderer; sc = new THREE.Scene(); cam = new THREE.PerspectiveCamera(56, 2, .12, 9000); hf!: HF; ter!: Terrain; env!: Env; veg!: Veg; tr!: Track; town!: Town; train!: Train; opp!: Train; puffs!: Puffs; spot = new THREE.SpotLight(0xffdca4, 0, 130, .36, .7, 1.1); private lamps!: THREE.Points; private beam!: THREE.Sprite; private cone = cone()
  step = 0; auto = true; mode: CamMode = 2; look = V(); shake = 0; oy = 0; op = 0; private idle = 9; private side = 1; private lat = 3; private latT = -4; private dwT = 0; private snap = true; private pos = V(); private tgt = V(); inTunnel = 0; ptc = 1; private fr = { t: 0, n: 0, c: 0, warm: 0, bad: 0, ok: 0, hold: 9, up: false, age: 0 }; onStep: (n: number) => void = () => { }; fov = 56; private camS = 0; private camP: Path = C; override: { p: THREE.Vector3, t: THREE.Vector3, fov?: number } | null = null; /** 從首頁的鏡頭飛到開車的鏡頭，還剩幾秒 */ fly = 0; /** 定格圖已經推近多少，三維從同樣大小接手 */ zoom = 1; /** 前面有事：鏡頭移到車頭旁邊往那裡看，n 每格重設 */ poi = { p: V(), n: 0, side: 1 }; private poiW = 0; /** 噴雪：鏡頭換到另一側，讓雪人和噴管同時在畫面中間 */ shL = .64; shoot = { p: V(), n: 0, side: 1, /** 手指正按著噴：鏡頭多跟一點 */ hold: false }; private shW = 0; private shP = V(); private shS = 0; stats = { calls: 0, tris: 0, ms: 0 }
  constructor(canvas: HTMLCanvasElement, startStep: number, context: WebGL2RenderingContext | null = null) {
    this.gl = new THREE.WebGLRenderer({ canvas, ...(context ? { context } : {}), antialias: startStep < 4, powerPreference: 'high-performance', stencil: false }); const gl = this.gl; gl.shadowMap.type = THREE.PCFShadowMap; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.info.autoReset = false; this.step = this.floor = startStep; gl.shadowMap.enabled = true; setAniso(STEPS[startStep][0] > 1 ? 8 : 4); this.upgrade=openTex(gl)
    /* 影子圖多看第 1 層：那裡放的是粗略的替身，平常的畫面看不到 */ const sm = gl.shadowMap as unknown as { render: (l: THREE.Light[], s: THREE.Scene, c: THREE.Camera) => void }, r = sm.render; sm.render = (l, s, c) => { const m = c.layers.mask; if (m === 1) c.layers.mask = 3; else if (m === WARM) c.layers.mask |= WARM_SHADOW; try { r.call(sm, l, s, c) } finally { c.layers.mask = m } }
  }
  private upgrade: ReturnType<typeof openTex>
  private details?: Promise<void>
  sharpen() { this.details ??= this.upgrade(()=>this.veg.bake()).catch(e=>console.warn('保留小圖',e)) }
  /** 開在兩邊都是雪牆的深溝裡（0～1）：鏡頭收到正後上方，才看得到車 */ gorge = 0
  /** 從 a 看得到 b 嗎：只看站房、月台棚這類建築，樹和人不算 */
  open(a: THREE.Vector3, b: THREE.Vector3) { const L: THREE.Object3D[] = []; for (const o of this.sc.children) if (o !== this.ter.group) o.traverseVisible(q => { const m = q as THREE.Mesh; if (m.isMesh && !(m as unknown as THREE.InstancedMesh).isInstancedMesh && !(m as unknown as THREE.SkinnedMesh).isSkinnedMesh && m.layers.isEnabled(0) && m.geometry.attributes.position?.count > 40 && !(m.material as THREE.Material).transparent) L.push(m) }); const D = b.clone().sub(a), n = D.length(); D.divideScalar(n); const R = new THREE.Raycaster(a, D, .1, n); if (R.intersectObjects(L, false).length) return false; R.set(b, D.negate()); return !R.intersectObjects(L, false).length }
  get tier() { return STEPS[this.step][0] }
  /** 首頁看不到的遠處：鐵軌、橋、小鎮。一段一段補，gate 決定隔多久補一段；急著要的時候不給 gate 就一口氣補完 */
  private lateP?: Promise<void>; full = false
  private groves?:Generator
  private *rest() {
    while(this.groves){if(this.groves.next().done)this.groves=undefined;else yield}
    const T = this.tr, N = this.town; for (let f = T.late.shift(); f; f = T.late.shift()) { const n = T.group.children.length; f(); for (const o of T.group.children.slice(n)) o.traverse(q => { q.updateMatrix(); q.matrixAutoUpdate = !!q.userData.live }); yield } N.home = null; for (const i of [...N.late]) { N.one(i); yield } this.relight(); this.full = true }
  later(gate: () => Promise<unknown>) { return this.lateP ??= (async () => { const it = this.rest(); while (!this.full) { await gate(); if (!this.full) it.next() } })() }
  now() { if (!this.full) for (const _ of this.rest()); }
  sky?:Promise<void>
  async build(prog: (p: number) => void, home?: { x: number, y: number, z: number }, kinds: CarKind[] = ['steam', 'tender', 'coach', 'coach2']) {
    const tick = breathe; prog(.06); await tick(); if (kinds.includes('steam')) await coop(sliced('steam'), 8); for (const k of kinds) if (k !== 'steam') { car(k); await tick() } prog(.18)
    const L = await early.land, hf = this.hf = hfOf(L.d), paddy = new Paddy(L.grid as Uint8Array<ArrayBuffer>); prog(.42); await tick(); this.ter = new Terrain(hf, L.aux, paddy, await early.mesh); this.sc.add(this.ter.group); await tick(); this.env = new Env(this.sc, this.gl, this.ter.heightTex, this.ter.u.uF.value, this.ter.coarseTex, this.ter.u.uK.value, 2048); this.sky=this.light(breathe,false); this.sky.catch(()=>0); await tick(); this.veg = new Veg(this.gl, { near: 420, imp: 9000, under: 2600 }); await coop(this.veg.init(), 8); this.sc.add(this.veg.group); prog(.62); await tick()
    this.tr = new Track(hf, home); await coop(this.tr.make(), 8); this.town = new Town(this.tr.M, L.sites); if (home) this.town.home = new THREE.Vector3(home.x, home.y, home.z); this.sc.add(this.tr.group, this.town.group); prog(.8); await tick(); this.train = new Train(); this.opp = new Train(); this.opp.g.visible = false; this.sc.add(this.train.g, this.opp.g); this.puffs = new Puffs(360); this.sc.add(this.puffs.mesh, this.spot, this.spot.target, this.cone); prog(.86); await tick()
    this.lamps = new THREE.Points(new THREE.BufferGeometry(), fx(new THREE.PointsMaterial({ map: glowTex(), color: 0xffb765, size: 2.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }), 'pts')); this.lamps.frustumCulled = false; this.relight(); this.sc.add(this.lamps)
    this.beam = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffdf9c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); this.beam.scale.setScalar(2.2); this.sc.add(this.beam); prog(.88); const planted=await early.plant; await coop(this.veg.fill(planted,home),8); if(home)this.groves=this.veg.fill(planted,home,true); prog(.93); await settled(); if (!G.tCol.value || !G.tNrm.value) throw new Error('地形貼圖都沒載到'); await this.upload(); this.veg.bake(); fixed(this.veg.group); fixed(this.ter.group); quiet(this.tr.group); calm(this.sc); await tick(); prog(1); this.apply(this.step); await tick()
  }
  /** 送出一批以後，等「上一批」真的做完才往下走：隊伍裡最多兩批，畫面不會突然停住，也不會空等。回傳等了幾毫秒。
      只用在畫圖和貼圖；著色器編譯不可以這樣等，會把本來同時編的變成一個一個排隊（慢四倍時多等八秒） */
  private fen: WebGLSync | null = null
  async pace(ms = 300) {
    const t0 = performance.now(); if (document.hidden) { await breathe(); return 0 } const gl = this.gl.getContext() as WebGL2RenderingContext, f = this.fen; this.fen = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); await breathe(); if (!f) return 0
    for (let i = 0; gl.clientWaitSync(f, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() - t0 < ms; i++) await (i < 4 ? breathe() : new Promise(r => setTimeout(r, 3))); gl.deleteSync(f); return performance.now() - t0
  }
  /** 貼圖一張一張送進顯示卡 */
  async upload() { for (let t = fresh.shift(); t; t = fresh.shift()) { this.gl.initTexture(t); await this.pace() } for (let t = layers.shift(); t; t = layers.shift()) for (let i = 1; i <= t.image.depth; i++) { /* 手機的瀏覽器核心會弄丟「第一次分層上傳」的那一層：最後把第 0 層補傳一次 */ t.addLayerUpdate(i % t.image.depth); t.needsUpdate = true; this.gl.initTexture(t); await this.pace() } }
  /** 著色器一個一個交給顯示卡驅動在背景編譯，主執行緒不等 */
  /** 天空與環境光的著色器先在背景編好；一定要在 new Game 之前，它一開始就會算環境光 */
  async light(gate: () => Promise<unknown> = breathe, refresh=true) { const M = new Set<THREE.Material>(); for (const m of this.env.ready()) { for (const q of m) M.add(q); await gate() } await this.linked(M, gate); if(refresh)this.env.refreshEnv(); await gate() }
  async compile(extra: THREE.Object3D[] = [], gate: () => Promise<unknown> = breathe) {
    const gl = this.gl, M = new Set<THREE.Material>(), seen = new Set<string>(), O: THREE.Object3D[] = []; if (!this.sc.environment) await this.light(gate)
    this.env.update(.01, this.cam.position, this.look); for (const r of extra.length ? extra : [this.sc]) r.traverse(o => { const q = o as THREE.SkinnedMesh & THREE.InstancedMesh; if (!q.isMesh && !(o as THREE.Points).isPoints && !(o as THREE.Line).isLine && !(o as THREE.Sprite).isSprite) return; const k = [q.material].flat().map(m => m.id).join() + (q.castShadow ? 'd' : '') + (q.customDepthMaterial?.id ?? '') + (q.isInstancedMesh ? 'i' : '') + (q.isSkinnedMesh ? 's' : '') + (q.instanceColor ? 'c' : '') + (q.receiveShadow ? 'r' : ''); if (!seen.has(k)) { seen.add(k); O.push(o) } })
    let t = performance.now(); for (const o of O) { if (o.layers.mask !== 2) for (const m of gl.compile(o, this.cam, this.sc)) M.add(m); if (performance.now() - t > 7) { await gate(); t = performance.now() } } this.depths(O, M); await this.linked(M, gate)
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
  /** 暖機用的小圖：格式、取樣數和色彩設定跟畫布一樣，編出來的著色器才共用得到 */
  private scrap() { return this.rt32 ??= (() => { const r = new THREE.WebGLRenderTarget(32, 32, { samples: this.gl.getContext().getContextAttributes()?.antialias ? 4 : 0, internalFormat: 'RGBA8', colorSpace: this.gl.outputColorSpace as THREE.ColorSpace, generateMipmaps: false }); (r as unknown as { isXRRenderTarget: boolean }).isXRRenderTarget = true; return r })() } private rt32?: THREE.WebGLRenderTarget
  /** 開場之後才放進場景、還沒編過著色器的東西 */
  cold() { const P = (this.gl as unknown as { properties: { get: (m: THREE.Material) => { currentProgram?: unknown } } }).properties, L: THREE.Object3D[] = []; this.sc.traverse(o => { const m = (o as THREE.Mesh).material; if (m && o.layers.mask !== 2 && (Array.isArray(m) ? m.some(q => !P.get(q).currentProgram) : !P.get(m).currentProgram)) L.push(o) }); return L }
  /** 剛放進場景、著色器還沒編的東西先不畫，編好再放出來；不然第一次畫到它整頁要停下來等 */
  veil() { const L = this.cold().filter(o => o.layers.mask === 1); for (const o of L) o.layers.mask = 0; return L }
  async unveil(L: THREE.Object3D[]) { try { if (L.length) await this.compile(L) } finally { for (const o of L) o.layers.mask = 1 } }
  /** 同一支著色器只要畫過一次就熱了：場景裡每種挑最小的一個就好，其他的有空再畫 */
  private hotK = new Set<string>(); private kinds(A: THREE.Mesh[]) { const P = (this.gl as unknown as { properties: { get: (m: THREE.Material) => { currentProgram?: { id: number } } } }).properties, K = new Map<string, THREE.Mesh>(), n = (o: THREE.Mesh) => o.geometry?.attributes.position?.count ?? 0; for (const o of A) { const M = [o.material].flat(), k = M.map(m => (P.get(m).currentProgram?.id ?? 'm' + m.id) + (m.alphaTest > 0 ? 'a' : '')).join() + ((o as unknown as THREE.InstancedMesh).isInstancedMesh ? 'i' : '') + ((o as THREE.SkinnedMesh).isSkinnedMesh ? 's' : '') + ((o as unknown as THREE.InstancedMesh).instanceColor ? 'c' : '') + (o.receiveShadow ? 'r' : '') + (o.castShadow ? 'd' : '') + (o.customDepthMaterial?.id ?? ''), q = K.get(k); if (!this.hotK.has(k) && (!q || n(o) < n(q))) K.set(k, o) } for (const k of K.keys()) this.hotK.add(k); return K.values() }
  async warm(L: THREE.Object3D[], prog: (p: number) => void = () => { }, gate?: () => Promise<unknown>, seen = false, few = false, /** 正在開車：每種著色器補一個就好 */ lite?: () => boolean) {
    const g = new THREE.Group(), gl = this.gl, all: THREE.Object3D[] = [], add = () => { for (const o of L) if (!o.parent) g.add(o); this.sc.add(g) }, off = () => { this.sc.remove(g); g.clear() }; const F = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse)), shown = (o: THREE.Object3D) => { for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) return false; return !o.frustumCulled || !(o as THREE.Mesh).isMesh || F.intersectsObject(o) }; add(); const lights: THREE.Object3D[] = []; this.sc.traverse(o => { if ((o as THREE.Light).isLight && o.layers.test(this.cam.layers)) lights.push(o); const q = o as THREE.Mesh; if (!q.material) return; if (this.drawn.has(o) || (seen && !shown(o))) return; if (q.isMesh || (o as THREE.Points).isPoints || (o as THREE.Line).isLine || (o as THREE.Sprite).isSprite) all.push(o) }); off(); const mine = new Set<THREE.Object3D>(); for (const o of L) o.traverse(q => { mine.add(q) })
    if (few) { const own = all.filter(o => mine.has(o)), one = this.kinds(all.filter(o => !mine.has(o)) as THREE.Mesh[]); all.length = 0; all.push(...own, ...one) } performance.mark('warm' + all.length)
    for (let k = 0, n = 3, cut = false; k < all.length;) {
      if (!cut && lite?.()) { cut = true; const r = this.kinds(all.slice(k) as THREE.Mesh[]); all.length = k; all.push(...r); if (k >= all.length) break }
      if (mine.has(all[k])) n = Math.min(n, 5); for (let i = 0, w = 0; i < n && k + i < all.length; i++) { w += ((all[k + i] as THREE.Mesh).geometry?.attributes.position?.count ?? 0); if (w > 9000 && i) { n = i; break } } /* 大的模型少放幾個 */
      const t = performance.now(), part = all.slice(k, k + n), hid: THREE.Object3D[] = [], cul: THREE.Object3D[] = []
      const batch = part.concat(lights), masks = batch.map(o => o.layers.mask), camera = this.cam.layers.mask, was = gl.getRenderTarget()
      add()
      try {
        this.cam.layers.mask = WARM
        batch.forEach((o, i) => { o.layers.mask = masks[i] & 1 ? WARM : masks[i] & 2 ? WARM_SHADOW : 0 })
        part.forEach(o => { if (o.frustumCulled) { o.frustumCulled = false; cul.push(o) } for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) { p.visible = true; hid.push(p) } })
        this.dirty = true; gl.shadowMap.needsUpdate = this.tier > 0
        gl.setRenderTarget(this.scrap()); gl.render(this.sc, this.cam)
      } finally {
        this.cam.layers.mask = camera
        batch.forEach((o, i) => { o.layers.mask = masks[i] })
        for (const o of hid) o.visible = false
        for (const o of cul) o.frustumCulled = true
        off(); gl.setRenderTarget(was); gl.shadowMap.needsUpdate = this.tier > 0
      }
      k += n; const d = performance.now() - t, gp = await this.pace(); n = clamp(Math.round(n * (d > 7 || gp > 30 ? .5 : d < 6 && gp < 12 ? 1.6 : 1)), 1, 60); for (const o of part) this.drawn.add(o); prog(Math.min(1, k / all.length)); await gate?.()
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
    this.dirty = true; this.step = clamp(step, 0, STEPS.length - 1); const t = this.tier, gl = this.gl; gl.setPixelRatio(this.scale()); this.resize()
    const sh = t === 2 ? 2048 : 1024, L = this.env.sun; /* 低畫質：不畫陰影圖、強度歸零；材質都不換，切換當下不會停住 */ if (t && (L.shadow.mapSize.x !== sh || !L.shadow.map)) { L.shadow.mapSize.setScalar(sh); L.shadow.map?.depthTexture?.dispose(); L.shadow.map?.dispose(); L.shadow.map = shadowMap(sh) } L.shadow.intensity = t ? .96 : 0; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = t > 0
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
    const d = N.distanceTo(this.cam.position), r = Q().subVectors(N, this.cam.position).cross(Q(0, 1, 0)).normalize(), T = performance.now() / 1000; g.children.forEach((o, i) => { const s = o as THREE.Sprite, e = i ? (i - 3.5) * d * .011 : 0; s.position.copy(N).addScaledVector(r, e); s.position.y += 8 + (i % 2) * d * .004 + d * .004; s.scale.setScalar(d * (i ? .024 : .1)); s.material.opacity = clamp(a * 1.6 - i * .1) * (i ? 1 : .55) * (.85 + .15 * Math.sin(T * (2 + i * .7) + i)) })
  }
  resize() { this.dirty = true; const w = VW, h = VH; this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix() }
  /** 解析度倍率；half＝鎖 30 格；eco＝省電（30 格、低解析度） */
  res = 1; half = false; eco = false; private floor = 0
  /** 目前該幾毫秒畫一格 */
  get beat() { return this.half || this.eco ? 1000 / 30 : 1000 / 60 }
  private scale() { const t = this.tier; return Math.min(devicePixelRatio || 1, t === 2 ? 1.75 : t === 1 ? 1.5 : 1.25) * STEPS[this.step][1] * (this.eco ? .74 : this.res) }
  private setRes(r: number) { r = clamp(Math.round(r * 50) / 50, .6, 1); if (r === this.res) return; this.res = r; this.gl.setPixelRatio(this.scale()); this.dirty = true }
  setEco(b: boolean) { this.eco = b; this.res = 1; this.half = false; this.apply(b ? Math.max(this.step, 3) : this.floor) }
  /** 每 0.75 秒看一次真實格時間。撐不住：先降解析度，再降一檔，都不行就鎖穩定的 30 格。
      撐得住：等一陣子才升一小步；升了又掉就退回來，下次等加倍久，不會來回跳。玩久了發熱變慢，走的也是同一條路。cpu＝這一格程式花了幾毫秒 */
  perf(raw: number, cpu: number) {
    const f = this.fr; if (raw > .25) { f.t = f.n = f.c = 0; return } f.warm += raw; if (f.warm < 1.1) return; f.t += raw; f.n++; f.c += cpu; if (f.t < .75) return
    const ms = f.t / f.n * 1000, c = f.c / f.n, T = this.beat, k = ms / T; this.stats.ms = ms; f.t = f.n = f.c = 0; f.age += .75; if (!this.auto || this.eco) return
    if (k > 1.09) { f.ok = 0; if (++f.bad < 2 && k < 1.6) return; f.bad = 0; if (f.up && f.age < 5) f.hold = Math.min(300, f.hold * 2); f.up = false; this.worse(k, c > T * .8); return }
    f.bad = 0; f.ok += .75; if (f.ok < f.hold || c > T * .62) return; f.ok = 0; if (this.better(c)) { f.up = true; f.age = 0 }
  }
  private worse(k: number, busy: boolean) {
    if (!busy && this.res > .74) { this.setRes(Math.max(.72, this.res * clamp(1 / k, .8, .93))); return }
    if (this.step < STEPS.length - 1) { this.res = .92; this.apply(this.step + (k > 2 ? 2 : 1)) } else if (!this.half) { this.half = true; this.res = .9; this.apply(Math.max(this.floor, 3)) } else { this.setRes(this.res - .1); return }
    this.fr.warm = 0; this.onAuto(this.step)
  }
  private better(c: number) {
    if (this.res < 1) { this.setRes(this.res + .06); return true } if (this.half) { if (c > 8) return false; this.half = false; this.res = .84; this.apply(Math.max(this.step, 4)); return true }
    if (this.step > this.floor) { this.res = .84; this.apply(this.step - 1); this.onAuto(this.step); return true } return false
  }
  onAuto: (n: number) => void = () => { }
  cut(fov?:number) { this.snap = true; if(fov)this.fov=fov }
  drag(dx: number, dy: number) { const k = 3.4 / VW; this.oy = clamp(this.oy - dx * k * 1.2, -2.6, 2.6); this.op = clamp(this.op + dy * k, -.35, .95); this.idle = 0 }
  timberBack = 0
  /** 依視角算鏡頭；td＝行進方向（路徑座標） */
  view(dt: number, p: Path, s: number, facing: 1 | -1, td: 1 | -1, v: number, dragging: boolean, opening = 0) {
    const m = this.train.loco.m, c = this.cam, tn = bore(p, s, 34), P = Q(), T = Q(); this.idle += dt; if (!dragging && this.idle > 2.6) { this.oy = damp(this.oy, 0, 1.6, dt); this.op = damp(this.op, 0, 1.6, dt) }
    let want = 56 + clamp(v / 16) * 7, k = 30, cs = s; const f = facing * td
    if (this.override) { P.copy(this.override.p); T.copy(this.override.t); want = this.override.fov ?? 44; k = 2.2 }
    else if (this.mode === 0) { const L0 = this.train.loco; (L0 instanceof Diesel ? P.copy(L0.eye) : P.set(.5, 2.32, 2.72)).applyMatrix4(m); const a = this.oy + (f < 0 ? Math.PI : 0); T.set(P.x, P.y, P.z).add(Q(Math.sin(-a) * 10, -this.op * 9 - (L0 instanceof Plow ? 1.7 : .8), -Math.cos(a) * 10).transformDirection(m).multiplyScalar(10)); want = 62; k = 60 }
    else if (this.mode === 1) {
      const st = stopAt(p, s, 75, 75), w = st ? -st.side * facing : 1; this.side = this.snap && !v ? w : damp(this.side, w, 1.6, dt); const q = this.side, up = (1 - q * q) * 4; P.set(q * (tn ? 1.72 : 3.1), (tn ? 1.7 : 1.45) + up + this.op * 3, tn ? 3.4 : 1.9 + Math.abs(this.oy) * 1.5).applyMatrix4(m); T.set(q * .35, 1.15 + up * .3, f > 0 ? -5.2 : 9).applyMatrix4(m); if (this.oy) T.sub(P).applyAxisAngle(Q(0, 1, 0), -this.oy).add(P); want = 58; k = 40
    } else {
      // 跟車：站在車旁稍高的地方；連續彎走內側，前方軌道才不會被自己的車擋住；換邊時抬高越過車頂
      // 追車起點：桿子與廟在左後方，先靠近駕駛室，出彎後再拉回正常跟車距離。
      const st2 = stopAt(p, s, 60, 75), hood = f > 0 ? 1 : 0, e0 = tn ? Math.min(ss(tn.a - 34, tn.a - 4, s), 1 - ss(tn.b + 16, tn.b + 34, s)) : 0, e = e0 * (1 - hood), back = lerp(lerp(9.5 + this.timberBack + clamp(v / 16) * 3.5, 10.5, e), 3.5, opening), th = p.at(p.th, s - td * back), /* 經過站房：抬高、往外讓，屋簷和站牌才不會擋住半個畫面 */ house = st2?.kind === 'main' ? ss(1.5, 6, v) * (1 - ss(16, 46, Math.abs(s - td * back - (st2.a + st2.b) / 2))) : 0
      { let kk = 0; for (let a = -10; a <= 60; a += 10) kk += p.at(p.k, clamp(s + td * a, 0, p.len)) / 8; if (st2) this.latT = -st2.side * (2.4 + 2 * house); else if (Math.abs(kk) > .007) this.latT = Math.sign(kk) * 4; else if (Math.abs(this.latT) < 4) this.latT = Math.sign(this.latT) * 4 }
      // 停車切回跟車視角時直接落在軌道正確的一側，避免目標在車沒動時橫掃畫面。
      this.lat = this.snap && !v ? this.latT : damp(this.lat, this.latT, 1.1, dt); const gg = this.gorge, lx = lerp(this.lat, -2.6, opening) * (1 - e) * (1 - .8 * gg), over = (1 - ss(1.3, 2.6, Math.abs(lx))) * (1 - e)
      p.pos(s - td * back, O); P.set(O.x + Math.cos(th) * lx, O.y + lerp(5 + this.timberBack * .36, 3.6, e) + over * 1.9 + house * 2.7 + gg * 2.2, O.z + Math.sin(th) * lx); if (e < .5) P.y = Math.max(P.y, this.hf.height(P.x, P.z) + 1.3); p.pos(clamp(s + td * (lerp(7 - this.timberBack * .68, 14, e) + house * 6), 0, p.len), O); T.set(O.x, O.y + lerp(1, 2.2, e) + house * 1.6, O.z); cs = s - td * back
      const w = ss(.02, .3, Math.abs(this.oy) + Math.abs(this.op)); if (w > 0 && e < .5) { const L = Q().setFromMatrixPosition(m).add(Q(0, 1.5, 0)), D = Q().copy(P).sub(T); const yaw = Math.atan2(D.x, D.z) + this.oy, pit = .3 + this.op, R = 15; const U = Q(Math.sin(yaw) * Math.cos(pit) * R, Math.sin(pit) * R, Math.cos(yaw) * Math.cos(pit) * R).add(L); U.y = Math.max(U.y, this.hf.height(U.x, U.z) + 1.4); P.lerp(U, w); T.lerp(L, w) } k = lerp(7, 40, e0)
      // 隧道裡車頂離洞頂只有一公尺，跟在後面什麼都看不到：移到駕駛室上方往前看
      if (hood && e0 > 0) { P.lerp(Q(.9, 3.5, 1.4).applyMatrix4(m), e0); p.pos(clamp(s + td * 24, 0, p.len), O); T.lerp(Q(O.x, O.y + 1.2, O.z), e0); cs = s - td * back * (1 - e0) }
    }
    { const q = this.poi; this.poiW = damp(this.poiW, q.n, 2.2, dt); q.n = 0; if (this.poiW > .01 && !this.override && this.mode === 2) { const e = this.poiW, U = Q(q.side * 2.5, 3.5, 3.4).applyMatrix4(m); P.lerp(U, e); T.lerp(q.p, e); want = lerp(want, clamp(2 * Math.atan(10 / Math.max(8, q.p.distanceTo(P))) * 57.3, 20, 46), e) } }
    { const q = this.shoot; if (q.n) { if (this.shW < .02) { this.shP.copy(q.p); this.shS = q.side } else { const a = 1 - Math.exp(-2.6 * dt); this.shP.lerp(q.p, a); this.shS = damp(this.shS, q.side, 2, dt) } } this.shW = damp(this.shW, q.n, 1.9, dt); q.n = 0; if (this.shW > .01 && !this.override && this.mode === 2) { const e = this.shW; P.lerp(Q(-this.shS * (2.5 - 1.7 * this.gorge), 5 + 2.6 * this.gorge, 6.4 + 3 * this.gorge).applyMatrix4(m), e); /* 看向雪堆，但最多轉到車頭還在畫面裡：雪堆到旁邊時不會把火車丟掉 */ const F = Q(0, 1.6, -7).applyMatrix4(m), G = Q().copy(F).lerp(this.shP, .62), a0 = Math.atan2(F.x - P.x, F.z - P.z); let a = Math.atan2(G.x - P.x, G.z - P.z) - a0; a -= Math.round(a / 6.2832) * 6.2832; this.shL = damp(this.shL, q.hold ? 1.15 : .64, 2.5, dt); const b = clamp(a, -this.shL, this.shL); if (a !== b) G.sub(P).applyAxisAngle(Q(0, 1, 0), b - a).add(P); T.lerp(G, e); want = lerp(want, 54, e) } }
    if (this.fly > 0 && !this.override) { this.fly -= dt; const q = 1 - Math.max(0, this.fly) / FLY; k = lerp(1.3, Math.min(k, 9), q * q) } const cut = this.mode < 2 && !this.override && this.fly <= 0
    if(this.snap && !v && !this.override) this.fov=want
    { const g = this.train.loco.mats.glass, o = this.mode === 0 && !this.override ? .1 : .38; if (g.opacity !== o) g.opacity = o } this.camS = cs; this.camP = p; if (this.snap) { this.pos.copy(P); this.tgt.copy(T); this.snap = false } else { const a = 1 - Math.exp(-k * dt); this.pos.lerp(P, a); this.tgt.lerp(T, a) }
    // 剛性視角下移動很快，不能只靠內插跟隨
    if (cut) { this.pos.copy(P); this.tgt.copy(T) } c.position.copy(this.pos); this.look.copy(this.tgt); const j = this.shake + (this.mode === 0 ? .1 : .03) * clamp(v / 14); if (j > .002) { const t = performance.now() / 1000; c.position.y += (Math.sin(t * 31) + Math.sin(t * 47.3)) * .012 * j; c.position.x += Math.sin(t * 37.7) * .012 * j; this.look.y += Math.sin(t * 23.1) * .05 * j } this.shake = Math.max(0, this.shake - dt * .9)
    c.lookAt(this.look); if (this.mode === 0 && !this.override) c.rotateZ(-(this.train.loco.roll ?? 0) * .6); this.fov = damp(this.fov, want, 3, dt); if (Math.abs(c.fov - this.fov) > .05) { c.fov = this.fov; c.updateProjectionMatrix() }
    { /* 駕駛室裡的把手、管子、錶：人在裡面或鏡頭貼近才畫 */ const L = this.train.loco as Steam | Diesel, q = TV.set(0, 1.8, 2.2).applyMatrix4(m), d = q.distanceToSquared(c.position); L.cabin.visible = d < 210; if (L instanceof Steam && L.lens) { const M = L.m.elements; L.lens.visible = (c.position.x - M[12]) * M[8] + (c.position.y - M[13]) * M[9] + (c.position.z - M[14]) * M[10] < 0 } fine(L.cabin, L instanceof Steam ? L.door : [], d < 45) }
    if (this.zoom > 1) { if (!this.override) this.zoom = 1 + (this.zoom - 1) * Math.exp(-dt * 2.4); if (this.zoom < 1.004) { this.zoom = 1; c.clearViewOffset() } else { const W = VW, H = VH, q = 1 - 1 / this.zoom; c.setViewOffset(W, H, W * .46 * q, H * .6 * q, W / this.zoom, H / this.zoom) } }
  }
  /** 蒸汽、煤煙、燈、儀表 */
  /** 剛起步的那幾秒：煙和蒸汽加倍 */ heavy = 0; private night = 0; private ck = 0; private acc = 0; private wt = 0; onChuff: (p: number, k: number) => void = () => { }
  steam(dt: number, sim: Sim, whistle: number) {
    const T = this.train, L = T.loco, m = L.m, q = Q(), r = Math.random, v = Math.abs(sim.v), P = this.puffs, at = (x: number, y: number, z: number) => q.set(x, y, z).applyMatrix4(m), d = Q(), dir = (x: number, y: number, z: number) => d.set(x, y, z).transformDirection(m), n = this.ptc, fw = Q(0, 0, -1).transformDirection(m).multiplyScalar(sim.v), low = this.inTunnel > .5; P.ceil = low ? L.m.elements[13] + 4.1 : -1; this.acc += dt * n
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
  private glow(night: number) { for (let i = 0; i < (this.opp.g.visible ? 2 : 1); i++) for (const c of (i ? this.opp : this.train).cars) { const g = c.mats.glass, b = c.cab.value, on = c instanceof Coach; if (on) b.set(0, 3.42, 2.45, night * (this.aim > -20 ? 2.1 : 1.5)); else if (c instanceof Steam) b.set(2.35, .74, 1.45, night * .32); else if (c instanceof Diesel) b.set(.4, .82, 2.5, night * .4); g.emissive.set(0xff9a3c); g.emissiveIntensity = on ? night * (this.aim > -20 ? .34 : .22) : 0 } const r = night * (1 - this.inTunnel) * 1.15; G.uRim.value.setRGB(.62 * r, .78 * r, r) }
  /** 車頭燈：照多遠、多亮（首頁夜裡照近一點、亮一點，軌道才看得到） */ aim = -27; lampK = 1
  private dayTrain?: Train['cars']
  private dayOpp?: Train['cars']
  lights(night: number, lead?: { p: THREE.Vector3, t: THREE.Vector3 }) {
    // 白天只在換車、出隧道或天亮時重設燈光。保留燈的數量與著色器。
    const day = night === 0 && this.inTunnel < .0001
    const opp = this.opp.g.visible ? this.opp.cars : undefined
    if (day && this.dayTrain === this.train.cars && this.dayOpp === opp) return
    this.dayTrain = day ? this.train.cars : undefined
    this.dayOpp = opp
    this.beam.visible = !day
    this.night = night; this.glow(night)
    const L = this.train.loco as Steam | Diesel, on = Math.max(night, this.inTunnel); // 接掛後由最前端的救援燈投射，同一盞聚光燈，避免穿過整節客車。
    const p = lead?.p ?? Q().copy(L.lampAt).applyMatrix4(L.m), t = lead?.t ?? Q(0, .1, this.aim).applyMatrix4(L.m), wx = this.env.rainAmt
    this.spot.position.copy(p); this.spot.target.position.copy(t); this.spot.target.updateMatrixWorld(); this.spot.angle = lead ? .47 : this.aim > -20 ? .86 : .36; this.spot.penumbra = this.aim > -20 ? 1 : .7; this.spot.intensity = on > .04 ? ((lead && G.uSe.value.w===5 ? 980 : 260) + 1500 * wx) * on * this.lampK + 420 * this.inTunnel : 0; const f = Q(0, 0, -1).transformDirection(L.m); this.env.lampRain(p, f, on * (1 - this.inTunnel)); this.cone.visible = on > .3; { const m = this.cone.material as THREE.ShaderMaterial; m.uniforms.uA.value = (lead && G.uSe.value.w===5 ? 4.8 : 1) * (on - .3) * (.05 + .2 * wx + .06 * clamp(this.env.cur.fogD / .005)) * (1 - .6 * this.inTunnel); this.cone.position.copy(p); if (lead) this.cone.quaternion.setFromUnitVectors(Q(0,0,-1), Q().subVectors(t,p).normalize()); else this.cone.quaternion.setFromRotationMatrix(L.m) } L.lampMat.emissiveIntensity = .4 + on * 9; const toC = Q().copy(this.cam.position).sub(p).normalize(), k = clamp(f.dot(toC)); this.beam.position.copy(p).addScaledVector(f, .25); this.beam.material.opacity = on * (.15 + .85 * k); this.beam.scale.setScalar(1.2 + 2.6 * k); (this.lamps.material as THREE.PointsMaterial).opacity = night * .85; this.lamps.visible = night > .02; G.uNi.value = night
  }
  private amb = new THREE.Color(); private sS = 0; private sN = 0
  /** 首頁第一次畫之前：貼圖一張一張送，看得到的東西一小批一小批畫 */
  async first(prog: (p: number) => void) { await this.upload();this.render(0);await breathe();prog(1) }
  render(dt: number, draw = true) {
    if (draw) { const t = fresh.shift(); if (t) this.gl.initTexture(t) }
    const c = this.cam, e = this.env, tn = bore(this.camP, this.camS, 14); this.inTunnel = damp(this.inTunnel, tn && this.camS > tn.a - 1 && this.camS < tn.b + 1 ? 1 : 0, 4, dt); e.tunnel = this.inTunnel; c.updateMatrixWorld(); e.update(dt, c.position, Q().setFromMatrixPosition(this.train.loco.m)); { const M = c.matrixWorld.elements, l = hy(M[8], M[10]) || 1; EYE.x = c.position.x; EYE.z = c.position.z; EYE.fx = -M[8] / l; EYE.fz = -M[10] / l; EYE.k = this.zoom * clamp(56 / c.fov, 1, 2.4) } const deep = !!tn && this.camS > tn.a + 26 && this.camS < tn.b - 26; this.veg.group.visible = !deep; this.ter.group.visible = !deep; if (deep) terrainView(c, SPAN); else { this.ter.update(c); this.veg.update(c.position, SPAN) } this.tr.update(c.position, SPAN); this.town.update(c.position, this.tr.range * .75)
    let best: World['tr']['tunnels'][number] | null = null, bd = 420 * 420; for (const q of this.tr.tunnels) { const d = q.c.distanceToSquared(c.position); if (d < bd) { bd = d; best = q } } if (best) { this.ter.u.uP0.value = best.a; this.ter.u.uP1.value = best.b } else { this.ter.u.uP0.value = NO; this.ter.u.uP1.value = NO }
    this.amb.copy(e.C.hor).multiplyScalar(.62 * e.cur.envI * (1 - .8 * this.inTunnel)).lerp(e.C.zen, .25); this.puffs.wind.set(1.1 + e.rainAmt * 2.4, 0, .5 + e.rainAmt); this.puffs.update(dt, c, this.amb, e.cur.sunI * (1 - .9 * this.inTunnel)); if (!draw) return; this.dirty = false; if (this.tier) { // 重用整張陰影圖，最長約 1/30 秒。跳遠或換場立刻重畫。
      this.sN += dt
      if (!dt || this.sN >= 1 / 30 - .0001 || Math.abs(this.camS - this.sS) > .5 || this.gl.shadowMap.needsUpdate) {
        this.sS = this.camS; this.sN = 0; this.gl.shadowMap.needsUpdate = true
      }
    } this.gl.info.reset(); this.gl.render(this.sc, c); this.stats.calls = this.gl.info.render.calls; this.stats.tris = this.gl.info.render.triangles
  }
  /** 地形高度，軌道附近改用道碴面 */
  ground(p: Path, s0: number) { const a = p.pos(s0, { x: 0, y: 0, z: 0 }), t = p.at(p.th, s0), hf = this.hf; return (x: number, z: number) => { const ds = (x - a.x) * Math.sin(t) - (z - a.z) * Math.cos(t), d = hf.trackDist(x, z); return lerp(p.at(p.y, s0 + ds) - .17, hf.height(x, z), ss(1.1, 3, d)) } }
  /** 軌道旁某一點，直接寫進 o：每格要算幾十次的地方用，不配置記憶體 */ beside(p: Path, s: number, off: number, o: THREE.Vector3) { p.pos(s, o); const t = p.at(p.th, s); o.x += Math.cos(t) * off; o.z += Math.sin(t) * off; return o }
  at(p: Path, s: number, off: number, y = 0, z = 0) { return V(0, y, z).applyMatrix4(frame(p, s, off)) }
}
/** 頭燈照在雨霧裡的光柱 */
function cone() {
  const g = new THREE.CylinderGeometry(7.4, .22, 24, 20, 1, true).rotateX(-Math.PI / 2).translate(0, -.75, -12); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 } }, vertexShader: 'varying float vZ; varying vec3 vN,vV; void main(){ vZ=-position.z/24.; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform float uA; varying float vZ; varying vec3 vN,vV; void main(){ float f=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(vec3(1.,.86,.6),uA*pow(f,1.6)*pow(1.-vZ,2.4)*smoothstep(0.,.03,vZ)); }' })); m.frustumCulled = false; m.renderOrder = 19; m.visible = false; return m
}
let qi = 0
const bore = (p: Path, s: number, m: number) => { for (const q of p.structs) if (q.kind === 'tunnel' && s > q.a - m && s < q.b + m) return q }, stopAt = (p: Path, s: number, a: number, b: number) => { for (const q of STOPS) if (PATHS[q.path] === p && s > q.a - a && s < q.b + b) return q }
const NO = new THREE.Vector4(0, -999, 0, 0), col = new THREE.Color(), TV = new THREE.Vector3()
export const FLY = 2
