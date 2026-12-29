import { download } from '../core/download'
// 渲染器、太陽、天空、環境光與世界模型的組裝
import * as THREE from 'three'
import { Post, QUALITY, type Quality } from './post'
import { batchKit } from './batch'
import { EYE, newView } from './strip'
import { makeMaterials, previews, sharpen, skyMesh, NEED, SUN_DIR, U, TEX, M } from '../world/materials'
import { roomMaterials, roomExtras, potExtras } from '../world/roommats'
import { SKIES, type Sky, type SkyId } from '../world/skies'
import { ENV } from '../world/envs'
import { buildYard, MAP, type MapId } from '../world/layout'
import { buildKitchen, K } from '../world/kitchen'
import { buildPot } from '../world/pot'
import { Ground, Litter, assemble, type World } from '../world/meshes'
import { wind } from '../world/sdf'
import { gen } from '../gen/gen'
import { V, lerp } from '../core/math'
import { later, rest } from '../core/later'

/** 每張地圖第一眼就會畫到的材質：[材質, 是不是重複擺放, 有沒有各自染色] */
const LOOK: Record<MapId, [string, boolean?, boolean?][]> = {
  yard: [['ground'], ['blade'], ['farBlade', true], ['bark'], ['barkThin'], ['stem'], ['rock'], ['cap'], ['leafDry'], ['leafGreen'], ['dew', true]],
  kitchen: [['tile'], ['wood'], ['felt'], ['metal'], ['paint'], ['capk'], ['sugar'], ['food'], ['cookie'], ['water'], ['dewTint', true, true]],
  pot: [['ground'], ['clay'], ['water'], ['leafGreen'], ['stem'], ['rock'], ['wood'], ['sugar'], ['blade'], ['dew', true], ['dewTint', true, true], ['petalI', true], ['petal']],
}
/** 影子不是用一般那一支的材質；與不投影子的材質 */
const SHADE: Record<string, string> = { blade: 'depthSway', stem: 'depthSway', leafGreen: 'depthSway', leafDry: 'depthLeaf' }, NOSHADE = new Set(['ground', 'tile', 'water', 'farBlade', 'dew', 'dewTint', 'petalI', 'petal'])
/** 沒有指定影子材質的東西，three.js 用它自己的一份；條件一樣就會共用 */
const PLAIN = new THREE.MeshDepthMaterial()
/** 後製是在沒有燈的空場景裡畫一個只有位置的三角形，預編也要一樣 */
const VOID = new THREE.Scene(), FULLG = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3))
/** 著色器會不會一樣，看的是這幾件事 */
const kind = (m: THREE.Mesh) => { const i = m as THREE.InstancedMesh; return [(m.material as THREE.Material).uuid, !!i.isInstancedMesh, !!i.instanceColor, m.castShadow, m.customDepthMaterial?.uuid].join() }
/** 只有「先畫一次」看得到的圖層 */
export { EYE }
const  _f = V(), _c = V(), _d = new THREE.Vector2()
export class Engine {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(52, 1, 0.4, 1500); post!: Post
  sun = new THREE.DirectionalLight(0xffe2b8, 4.6); ground!: Ground; litter!: Litter; q: Quality = QUALITY.high; time = 0; storm = 0; shake = 0
  private fogB = new THREE.Color(0.2, 0.24, 0.25); world!: World; private dewAt = V(); sky!: THREE.Mesh; mood: Sky = SKIES.clear; moodId: SkyId | '' = ''
  /** 環境光：固定一張，換天色時重畫內容 */
  private env = new THREE.WebGLRenderTarget(768, 1024, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: false, colorSpace: THREE.LinearSRGBColorSpace })
  /** 只給「先畫一次」用的小畫布與鏡頭 */ private tiny!: THREE.WebGLRenderTarget; private eye = new THREE.PerspectiveCamera(52, 1, 0.4, 1500); private bare = new THREE.Scene(); private seen = new Set<string>(); private frame = 0; /** 影子隔幾格更新一次 */ every = 2; private live = false
  constructor(canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false, alpha: false })
    if (import.meta.env.MODE === 'production') this.r.debug.checkShaderErrors = false // 測試版才檢查，正式版不為了讀訊息而等
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.shadowMap.autoUpdate = false; this.r.toneMapping = THREE.NoToneMapping
    const s = this.sun; s.castShadow = true; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.09; s.shadow.radius = 2.2; s.layers.enable(EYE); this.scene.add(s, s.target); this.eye.layers.set(EYE)
    this.scene.fog = new THREE.FogExp2(0x80854d, 0.00235); this.env.texture.mapping = THREE.CubeUVReflectionMapping; this.scene.environment = this.env.texture; const b = s.clone(); this.bare.add(b, b.target)
    batchKit.adopt = (o, now) => this.adopt(o, now); batchKit.put = (t, rows) => this.put(t, rows)
  }
  /** 材質、天空、後製都先建好，順便請背景開始編著色器；不等任何檔案 */
  async begin(q: Quality, map: MapId, sky: SkyId) {
    this.q = q; this.early = { id: sky, p: this.envPic(sky) }; void previews(NEED[map], q.name === 'low' ? 2 : 8); makeMaterials(); if (map !== 'yard') roomMaterials(); await rest()
    this.post = new Post(this.r)
    if(!this.post.hdr){ this.env.texture.type=THREE.UnsignedByteType; q=QUALITY.low }
    this.tier(q); this.post.setQuality(q); this.tiny = new THREE.WebGLRenderTarget(4, 4, { type: this.post.rt.texture.type, samples: this.post.rt.samples }); this.tiny.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); await rest()
    this.litter = new Litter(this.scene); this.sky = skyMesh(); this.scene.add(this.sky); await rest()
  }
  /** 開頁就先抓的環境光圖，第一次 setSky 直接用 */ private early: { id: SkyId; p: Promise<ImageBitmap | null> } | null = null
  /** 顯示晶片被系統收回又還來之後：自己畫的環境光要重畫，影子也重算 */
  async revive() { this.viewId++; if (this.moodId) await this.setSky(this.moodId); this.frame = 0 }
  /** 請背景編這些著色器（一次一種，中間讓畫面動）；回傳的時候都編好了 */
  async compileMap(map: MapId, now = true) {
    const g = tri(), bald = tri().clone().deleteAttribute('normal') /* 有沒有法線也算在著色器的條件裡 */, m = new THREE.Matrix4(), list: THREE.Object3D[] = LOOK[map].map(([k, inst, tint]) => { if (!inst) return new THREE.Mesh(k === 'water' ? bald : g, M[k]); const o = new THREE.InstancedMesh(g, M[k], 1); o.setMatrixAt(0, m); if (tint) o.setColorAt(0, new THREE.Color()); return o }); if (map === 'kitchen') list.push(new THREE.LineSegments(bald, M.dust))
    const wait: Promise<unknown>[] = [], go = async (p: () => Promise<unknown>) => { await later.slot(now); const q = p(); if (now) wait.push(q); else await q /* 玩的時候一支編完才編下一支：同時編一堆會把手機的核心佔滿，畫面反而排不上 */ }; for (const o of list) await go(() => this.compile(o)); const did = new Set<string>(); for (const [k] of LOOK[map]) { const d = M[SHADE[k] ?? 'depth'], m = M[k], id = d.uuid + m.side; if (NOSHADE.has(k) || did.has(id)) continue; did.add(id); await go(() => this.shade(new THREE.Mesh(g, m), d, this.bare)) } await Promise.all(wait)
  }
  /** 玩的時候順便把別張地圖的材質也編好，第一次換過去才不用等 */
  async ahead(map: MapId) { if (map !== 'yard') roomMaterials(); await previews(NEED[map]); await this.compileMap(map, false) }
  /** 後製與已經在場景裡的東西 */
  async compileRest() {
    const g = tri(), wait: Promise<unknown>[] = [], done = new Set<string>(); this.scene.traverse((o) => { const m = o as THREE.InstancedMesh, k = m.material ? kind(m) : ''; if (k && !done.has(k)) { done.add(k); wait.push(Promise.resolve(o)) } })
    const list = await Promise.all(wait as Promise<THREE.Object3D>[]); wait.length = 0; for (const o of list) { wait.push(this.compile(o)); await rest() }
    for (const m of this.post.shaders(this.q)) { wait.push(this.compile(new THREE.Mesh(FULLG, m), VOID)); await rest() } wait.push(this.compile(new THREE.Mesh(FULLG, this.post.last), VOID, null)); await Promise.all(wait)
  }
  /** 影子用的著色器不看霧，只看有幾盞燈：每個場景配一個只有燈的空場景 */
  private bares = new WeakMap<THREE.Scene, THREE.Scene>()
  private lamps(s: THREE.Scene) { if (s === this.scene) return this.bare; let b = this.bares.get(s); if (!b) { b = new THREE.Scene(); s.traverse((o) => { if ((o as THREE.Light).isLight) b!.add(o.clone()) }); this.bares.set(s, b) } return b }
  private compile(o: THREE.Object3D, into: THREE.Scene = this.scene, rt: THREE.WebGLRenderTarget | null = this.tiny) {
    const r = this.r, kids = o.children, m = o as THREE.Mesh; r.setRenderTarget(rt); const v = o.visible; o.visible = true; o.children = kids.filter((k) => !(k as THREE.Light).isLight); const p: Promise<unknown>[] = [this.done(r.compile(o, this.cam, into))]; o.children = kids; o.visible = v; r.setRenderTarget(null)
    if (m.castShadow && into !== this.bare) p.push(this.shade(m, m.customDepthMaterial ?? PLAIN, this.lamps(into))); return Promise.all(p)
  }
  /** 等顯示晶片真的編完。three.js 的 compileAsync 等的是「那份材質現在用的那支」，影子共用一份材質時會等錯；這裡記住剛剛編的那支。載入時最多等 6 秒，玩的時候沒急著要就慢慢等，沒好就不畫 */
  private done(ms: Set<THREE.Material>) {
    const L = [...ms].map((m) => (this.r.properties.get(m) as { currentProgram?: { isReady(): boolean } }).currentProgram), end = performance.now() + (later.rush ? 6000 : 30000)
    return new Promise<void>((ok) => { const f = () => { if (performance.now() > end || L.every((q) => !q || q.isReady())) ok(); else setTimeout(f, 12) }; f() })
  }
  /** 影子的著色器：three.js 畫影子時會改用反面、照本體的擺放方式與貼圖，條件要一模一樣才算編過，不然會在畫的當下停下來重編 */
  private shade(o: THREE.Mesh, d: THREE.Material, lamps: THREE.Scene) {
    const m = o.material as THREE.MeshStandardMaterial, D = d as THREE.MeshDepthMaterial, I = o as THREE.InstancedMesh, r = this.r; D.side = m.shadowSide ?? (m.side === THREE.FrontSide ? THREE.BackSide : m.side === THREE.BackSide ? THREE.FrontSide : THREE.DoubleSide); D.map = m.map ?? null; D.alphaMap = m.alphaMap ?? null; D.alphaTest = m.alphaTest
    let q: THREE.Mesh = new THREE.Mesh(o.geometry, D); if (I.isInstancedMesh) { const n = new THREE.InstancedMesh(o.geometry, D, 1); if (I.instanceColor) n.setColorAt(0, new THREE.Color()); q = n } r.setRenderTarget(this.tiny); const p = this.done(r.compile(q, this.cam, lamps) as Set<THREE.Material>); r.setRenderTarget(null); return p
  }
  /** 新東西第一次上場之前：背景編好，再在看不見的小畫布上畫一次，上場那一格就不會停頓 */
  async adopt(o: THREE.Object3D, now = false, scene: THREE.Scene = this.scene) {
    const list: THREE.Object3D[] = [], one = new Map<string, THREE.Object3D>(), out = !o.parent; o.traverse((x) => { const m = x as THREE.Mesh; if (m.geometry) { list.push(x); one.set(kind(m), x) } })
    for (const x of one.values()) { await later.slot(now); await this.compile(x, scene) } await later.slot(now); if (out) scene.add(o); this.draw(list, scene); if (out) scene.remove(o)
  }
  /** 在小畫布上真的畫一次這些東西（含影子、藏著的） */
  private draw(list: THREE.Object3D[], scene = this.scene) {
    const r = this.r, back: (() => void)[] = []
    for (const o of list) {
      const m = o as THREE.InstancedMesh, v = o.visible, f = o.frustumCulled, l = o.layers.mask, g = m.geometry as THREE.InstancedBufferGeometry; back.push(() => { o.visible = v; o.frustumCulled = f; o.layers.mask = l }); o.visible = true; o.frustumCulled = false; o.layers.set(EYE)
      for (let p = o.parent; p; p = p.parent) if (!p.visible) { const q = p; q.visible = true; back.push(() => (q.visible = false)) }
      if (m.isInstancedMesh && !m.count) { m.count = 1; back.push(() => (m.count = 0)) } if (g.isInstancedBufferGeometry && !g.instanceCount) { g.instanceCount = 1; back.push(() => (g.instanceCount = 0)) }
    }
    r.shadowMap.needsUpdate = true; newView(); r.setRenderTarget(this.tiny); r.render(scene, this.eye); r.setRenderTarget(null); this.frame = 0; back.forEach((f) => f())
  }
  /** 把整群東西的頂點送上顯示卡、每種材質畫過一次；一次做一點 */
  async warm(roots: THREE.Object3D[], scene = this.scene) {
    const news: THREE.Object3D[] = [], more: THREE.Object3D[] = []; for (const R of roots) R.traverse((o) => { const m = o as THREE.InstancedMesh; if (!m.geometry) return; const k = kind(m); if (this.seen.has(k)) more.push(o); else { this.seen.add(k); news.push(o) } })
    for (const o of news) { this.draw([o], scene); await rest() } for (let i = 0; i < more.length; i += 12) { this.draw(more.slice(i, i + 12), scene); await rest() }
  }
  /** 直接把有用到的那幾列寫進貼圖，不經過整張重傳 */
  private put(t: THREE.DataTexture, rows: number) {
    const w = (this.r.properties.get(t) as { __webglTexture?: WebGLTexture }).__webglTexture; if (!w) { t.needsUpdate = true; return } const gl = this.r.getContext() as WebGL2RenderingContext, s = this.r.state as unknown as { bindTexture(a: number, b: WebGLTexture): void; pixelStorei?(a: number, b: number | boolean): void }, i = t.image as { width: number; data: Float32Array }
    s.bindTexture(gl.TEXTURE_2D, w); const st = s.pixelStorei ? s : gl
    st.pixelStorei!(gl.UNPACK_FLIP_Y_WEBGL, false); st.pixelStorei!(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); st.pixelStorei!(gl.UNPACK_ALIGNMENT, 4); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, i.width, rows, gl.RGBA, gl.FLOAT, i.data)
  }
  /** 換地圖：背景算好的高度圖、地面、植物依序擺進來，舊的全部釋放 */
  async setMap(id: MapId, prog: (k: number) => void = () => {}, again = false): Promise<Float32Array | null> {
    if (this.world && MAP.id === id && !again) return null; const w = gen.world(id, MAP.mound, MAP.mound2), first = !this.world; if (id !== 'yard') roomMaterials(); const pre = Promise.all([previews(NEED[id]), this.compileMap(id)]); const H = await w.heights; prog(0.2)
    if (this.world) { this.scene.remove(this.ground.group, this.world.group); this.ground.dispose(); this.world.dispose() } if (id === 'yard') buildYard(H); else if (id === 'pot') buildPot(H, false); else buildKitchen(H, false); this.onLand?.(); await rest()
    const G = await w.ground; this.ground = new Ground(G); this.scene.add(this.ground.group); prog(0.5); await rest(); const P = await w.parts; this.world = assemble(P); if (id === 'kitchen') roomExtras(this.world, K.marble); else if (id === 'pot') potExtras(this.world); this.scene.add(this.world.group); this.dewAt.set(1e6, 0, 0); this.setQuality(this.q); prog(0.7); await pre; if (!first) await this.warm([this.ground.group, this.world.group]); return w.flow
  }
  /** 高度圖與碰撞好了、模型還沒擺：可以開始放角色 */ onLand?: () => void
  private envPic(id: SkyId) { return download(`./env/${id}.webp`).then((b) => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })).catch(() => null) }
  /** 換天色：太陽方向、霧、天空染色；環境光讀事先烤好的圖 */
  async setSky(id: SkyId) {
    const E = this.early, pic = await (E?.id === id ? E.p : this.envPic(id)); this.early = null; const s = (this.mood = SKIES[id] as Sky); this.moodId = id; SUN_DIR.set(...s.dir).normalize(); U.uSkyT.value.setRGB(...s.tint); U.uGlow.value.setRGB(...s.glow); if (s.lamp) U.uLamp.value.setRGB(...s.lamp); else U.uLamp.value.setRGB(0, 0, 0); U.uRoom.value = id[0] === 'k' ? 1 : id[0] === 'b' ? 2 : 0; const r = this.r
    if (pic && ENV[id] && !this.live) { const t = new THREE.Texture(pic); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; DECODE.uniforms.t.value = t; DECODE.uniforms.k.value = ENV[id]; r.setRenderTarget(this.env); r.render(FULL, FLAT); r.setRenderTarget(null); t.dispose(); pic.close(); return }
    pic?.close()
    if(!this.post.hdr)return
    const rt = this.bakeSky(); COPY.uniforms.t.value = rt.texture; QUAD.material = COPY; r.setRenderTarget(this.env); r.render(FULL, FLAT); r.setRenderTarget(null); QUAD.material = DECODE; rt.dispose()
  }
  /** 現場烤環境光：只有烤圖工具與缺圖的時候用 */
  bakeSky() { const st = U.uStorm.value; U.uStorm.value = 0; const g = new THREE.PMREMGenerator(this.r), sc = new THREE.Scene(); const sky=skyMesh(); sc.add(sky)
    try { return g.fromScene(sc,0.02,1,1000) }
    finally { sky.geometry.dispose(); sky.material.dispose(); g.dispose(); U.uStorm.value=st } }
  /** 太陽影子與地面細節：不碰緩衝區的部分 */
  private tier(q: Quality) {
    this.q = q; const sh = this.sun.shadow; if (sh.mapSize.x !== q.shadow) { sh.mapSize.set(q.shadow, q.shadow); sh.map?.dispose(); sh.map = null } this.frame = 0
    const R = q.name === 'high' ? 95 : 72, c = sh.camera; c.left = c.bottom = -R; c.right = c.top = R; c.near = 10; c.far = 620; c.updateProjectionMatrix()
  }
  setQuality(q: Quality) {
    if(!this.post.hdr)q=QUALITY.low
    this.tier(q); const L = this.litter; L.dens = q.litter; L.maxB = q.name === 'high' ? 70 : q.name === 'mid' ? 38 : 22; this.world.far.forEach((o) => (o.count = q.name === 'low' ? 40 : 54)); L.force(); L.maxS = q.name === 'high' ? 340 : 520; L.big.castShadow = true; if (this.post.q !== q || !this.post.rt) this.post.setQuality(q); this.resize()
  }
  viewId = 0
  resize() { const d = _d.set(innerWidth, innerHeight); if (this.at.equals(d) && this.atQ === this.q) return; this.viewId++; this.at.copy(d); this.atQ = this.q; this.cam.aspect = d.x / d.y; this.cam.updateProjectionMatrix(); this.post?.resize() }
  private at = new THREE.Vector2(); private atQ: Quality | null = null
  /** 開始玩之後：背景把貼圖換成清楚的 */
  sharpen(map: MapId | 'nest') { return sharpen(this.r, map==='yard'?['cookie_n',...NEED.yard]:NEED[map], () => later.slot()) }
  update(dt: number, focus: THREE.Vector3) {
    this.time += dt; wind.t = this.time; const m = this.mood, k = Math.max(this.storm, m.storm ?? 0), S = this.storm; const room = U.uRoom.value === 1; wind.amp = room ? 0 : lerp(0.8 * (m.wind ?? 1), 2.6, S); U.uTime.value = this.time; U.uWind.value = wind.amp; U.uPlayer.value.copy(focus); U.uHero.value = m.hero ?? 0.9; U.uStorm.value = room ? 0 : k
    this.sun.intensity = lerp(m.si, 1.1, S); this.sun.color.setRGB(m.sun[0], lerp(m.sun[1], 0.95, S), lerp(m.sun[2], 1, S)); this.scene.environmentIntensity = lerp(m.ei, 1.35, S)
    const fog = this.scene.fog as THREE.FogExp2; fog.color.setRGB(m.fog[0], m.fog[1], m.fog[2]).lerp(this.fogB, S); fog.density = lerp(m.fd, 0.0036, S); this.post.storm = Math.max(S, (m.storm ?? 0) * 0.7)
    // 陰影中心往鏡頭前方偏，並對齊貼圖格避免閃爍；隔格更新，跟畫面差不到一格
    if (this.frame++ % this.every === 0) {
      const R = this.sun.shadow.camera.right, f = this.cam.getWorldDirection(_f).setY(0).normalize(), c = _c.copy(focus).addScaledVector(f, R * 0.45), st = ((R * 2) / this.q.shadow) * 4
      c.set(Math.round(c.x / st) * st, Math.round(c.y / 4) * 4, Math.round(c.z / st) * st); this.sun.target.position.copy(c); this.sun.position.copy(c).addScaledVector(SUN_DIR, 300); this.r.shadowMap.needsUpdate = true
    }
    this.ground.lod(focus.x, focus.z, this.q.ground); this.world.lod(focus.x, focus.z, this.q.name === 'high' ? 10 : -35); this.world.update?.(dt, this.time); this.litter.update(focus.x, focus.z); if (this.dewAt.distanceToSquared(focus) > 196) { this.dewAt.copy(focus); this.world.dew(focus.x, focus.z) }
  }
  render() { newView(); this.post.render(this.scene, this.cam) }
  /** 貼圖記憶體是實際送上顯示卡的大小（KTX2 每個像素 1 位元組）；另計陰影圖與後製緩衝 */
  stats() {
    let t = 0; for (const x of Object.values(TEX) as THREE.Texture[]) { const i = x?.image as { width: number; height: number } | undefined; const mp = (x as THREE.CompressedTexture)?.isCompressedTexture ? ((x as THREE.CompressedTexture).mipmaps as { data: Uint8Array }[]) : null; if (mp) t += mp.reduce((a, m) => a + m.data.byteLength, 0); else if (i?.width) t += i.width * i.height * 4 * 1.33 }
    const P = this.post, rt = P.rt.width * P.rt.height, buf = rt * (8 + 4) * Math.max(1, this.q.samples) + rt * 12 + (P.a.width * P.a.height + P.b.width * P.b.height) * 8 + this.q.shadow ** 2 * 4 + 768 * 1024 * 8
    return { calls: P.stats.calls, tris: P.stats.tris, texMB: Math.round(t / 1048576), bufMB: Math.round(buf / 1048576), textures: this.r.info.memory.textures, geometries: this.r.info.memory.geometries, programs: this.r.info.programs?.length ?? 0, quality: this.q.name, q: this.q.name, scale: +P.scale.toFixed(2), px: `${P.rt.viewport.z}x${P.rt.viewport.w}` }
  }
}
/** 編著色器用的替身：一個三角形，該有的屬性都有 */
let one: THREE.BufferGeometry | null = null
const tri = () => { if (!one) { one = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'color']) one.setAttribute(k, new THREE.BufferAttribute(new Float32Array(9), 3)); one.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(6), 2)) } return one }
const FLAT = new THREE.Camera(), VS = 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', raw = (fs: string) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: null }, k: { value: 1 } } })
const DECODE = raw('uniform sampler2D t; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb; gl_FragColor=vec4(c*c*k,1.); }'), COPY = raw('uniform sampler2D t; varying vec2 u; void main(){ gl_FragColor=texture2D(t,u); }')
const QUAD = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), DECODE), FULL = new THREE.Scene(); QUAD.frustumCulled = false; FULL.add(QUAD)
