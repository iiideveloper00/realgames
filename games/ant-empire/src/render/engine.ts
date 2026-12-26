// 渲染器、太陽、天空、環境光與世界模型的組裝
import * as THREE from 'three'
import { Post, QUALITY, type Quality } from './post'
import { loadTextures, loadTile, makeMaterials, skyMesh, SUN_DIR, U, TEX } from '../world/materials'
import { SKIES, col, type Sky, type SkyId } from '../world/skies'
import { buildYard, MAP, type MapId } from '../world/layout'
import { buildKitchen, kitchenMeshes } from '../world/kitchen'
import { buildWorldMeshes, Ground, Litter, type World } from '../world/meshes'
import { wind } from '../world/sdf'
import { V, lerp } from '../core/math'

export class Engine {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(52, 1, 0.4, 1500); post!: Post
  sun = new THREE.DirectionalLight(0xffe2b8, 4.6); ground!: Ground; litter!: Litter; q: Quality = QUALITY.high; time = 0; storm = 0; shake = 0
  private fogB = new THREE.Color(0.2, 0.24, 0.25); world!: World; private dewAt = V(); sky!: THREE.Mesh; mood: Sky = SKIES.clear; moodId: SkyId = 'clear'; private envRT: THREE.WebGLRenderTarget | null = null; private skies = new Map<SkyId, THREE.WebGLRenderTarget>()
  constructor(canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false })
    if (import.meta.env.MODE === 'production') this.r.debug.checkShaderErrors = false // 測試版才檢查，正式版不為了讀訊息而等
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.toneMapping = THREE.NoToneMapping
    const s = this.sun; s.castShadow = true; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.09; s.shadow.radius = 2.2; this.scene.add(s, s.target)
    this.scene.fog = new THREE.FogExp2(0x80854d, 0.00235)
  }
  async init(q: Quality, prog: (k: number, t: string) => void) {
    this.q = q; await loadTextures(this.r, q.name === 'low' ? 2 : 8, (k) => prog(k * 0.6, '整理泥土與落葉'))
    makeMaterials(); prog(0.65, '草叢長出來了'); await tick(); this.litter = new Litter(this.scene); this.sky = skyMesh(); this.scene.add(this.sky)
    await this.setMap('yard', (k) => prog(0.65 + k * 0.12, k < 0.5 ? '挖好蟻巢' : '擺放石頭與枯枝')); this.setSky('clear'); prog(0.78, '天亮了'); await tick(); this.post = new Post(this.r); this.setQuality(q); prog(0.8, '叫醒工蟻'); await tick()
  }
  /** 換地圖：重建高度圖、碰撞與模型，舊的全部釋放 */
  async setMap(id: MapId, prog: (k: number) => void = () => {}) {
    if (this.world && MAP.id === id) return; if (id === 'kitchen') await loadTile(this.r, this.q.name === 'low' ? 2 : 8); prog(0.1); await tick()
    if (this.world) { this.scene.remove(this.ground.group, this.world.group); this.ground.dispose(); this.world.group.traverse((o) => { const m = o as THREE.InstancedMesh; m.geometry?.dispose(); if (m.isInstancedMesh) m.dispose() }) }
    if (id === 'yard') buildYard(); else buildKitchen(); prog(0.35); await tick(); this.ground = new Ground(); this.scene.add(this.ground.group); prog(0.6); await tick(); this.world = id === 'yard' ? buildWorldMeshes() : kitchenMeshes(); this.scene.add(this.world.group); this.dewAt.set(1e6, 0, 0); if (this.post) this.setQuality(this.q); prog(1); await tick()
  }
  /** 換天色：太陽方向、霧、天空染色，環境光每種只烤一次 */
  setSky(id: SkyId) {
    const s = (this.mood = SKIES[id] as Sky); this.moodId = id; SUN_DIR.set(...s.dir).normalize(); U.uSkyT.value.copy(col(s.tint)); U.uGlow.value.copy(col(s.glow)); U.uLamp.value.copy(s.lamp ? col(s.lamp) : new THREE.Color(0, 0, 0)); U.uRoom.value = id[0] === 'k' ? 1 : 0
    let rt = this.skies.get(id); if (!rt) { const st = U.uStorm.value; U.uStorm.value = 0; const g = new THREE.PMREMGenerator(this.r), sc = new THREE.Scene(); sc.add(skyMesh()); rt = g.fromScene(sc, 0.02, 1, 1000); g.dispose(); U.uStorm.value = st; this.skies.set(id, rt) } this.envRT = rt; this.scene.environment = rt.texture
  }
  setQuality(q: Quality) {
    this.q = q; const sh = this.sun.shadow; sh.mapSize.set(q.shadow, q.shadow); sh.map?.dispose(); sh.map = null
    const R = q.name === 'high' ? 95 : 72, c = sh.camera; c.left = c.bottom = -R; c.right = c.top = R; c.near = 10; c.far = 620; c.updateProjectionMatrix()
    this.litter.dens = q.litter; this.litter.maxB = q.name === 'high' ? 70 : q.name === 'mid' ? 38 : 22; this.world.far.forEach((o) => ((o as THREE.InstancedMesh).count = q.name === 'high' ? 54 : q.name === 'mid' ? 54 : 40)); this.litter.force(); this.litter.maxS = q.name === 'high' ? 340 : 520; this.litter.big.castShadow = true; this.post.setQuality(q); this.resize()
  }
  resize() { this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix(); this.post?.resize() }
  update(dt: number, focus: THREE.Vector3) {
    this.time += dt; wind.t = this.time; const m = this.mood, k = Math.max(this.storm, m.storm ?? 0); wind.amp = U.uRoom.value ? 0 : lerp(0.8 * (m.wind ?? 1), 2.6, this.storm); U.uTime.value = this.time; U.uWind.value = wind.amp; U.uPlayer.value.copy(focus); U.uHero.value = m.hero ?? 0.9; U.uStorm.value = U.uRoom.value ? 0 : k
    this.sun.intensity = lerp(m.si, 1.1, this.storm); this.sun.color.setRGB(m.sun[0], lerp(m.sun[1], 0.95, this.storm), lerp(m.sun[2], 1, this.storm)); this.scene.environmentIntensity = lerp(m.ei, 1.35, this.storm)
    const fog = this.scene.fog as THREE.FogExp2; fog.color.setRGB(...m.fog).lerp(this.fogB, this.storm); fog.density = lerp(m.fd, 0.0036, this.storm); this.post.storm = Math.max(this.storm, (m.storm ?? 0) * 0.7)
    // 陰影中心往鏡頭前方偏，並對齊貼圖格避免閃爍
    const R = this.sun.shadow.camera.right, f = this.cam.getWorldDirection(V()).setY(0).normalize(), c = focus.clone().addScaledVector(f, R * 0.45), st = (R * 2) / this.q.shadow * 4
    c.set(Math.round(c.x / st) * st, Math.round(c.y / 4) * 4, Math.round(c.z / st) * st); this.sun.target.position.copy(c); this.sun.position.copy(c).addScaledVector(SUN_DIR, 300)
    this.ground.lod(focus.x, focus.z, this.q.ground); this.world.lod(focus.x, focus.z, this.q.name === 'high' ? 10 : -35); this.world.update?.(dt, this.time); this.litter.update(focus.x, focus.z); if (this.dewAt.distanceTo(focus) > 14) { this.dewAt.copy(focus); this.world.dew(focus.x, focus.z) }
  }
  render() { this.post.render(this.scene, this.cam) }
  /** 除錯：背景編譯、第一次畫各花多久 */ primeMs: number[][] = []
  /** 開場前把每一種材質都真的畫一次（含影子、藏著的、還沒出場的）。不然第一次看到某樣東西的那一格，會停下來編譯 0.1 秒 */
  async prime(scene: THREE.Scene, cam: THREE.Camera, extra: THREE.Object3D[] = []) {
    const t0 = performance.now(), r = this.r, rt = this.post.rt, back: (() => void)[] = [], seen = new Set<string>(); if (extra.length) scene.add(...extra)
    r.setRenderTarget(rt); await Promise.race([r.compileAsync(scene, cam), new Promise((ok) => setTimeout(ok, 6000))]); const t1 = performance.now()
    scene.traverse((o) => {
      const m = o as THREE.InstancedMesh, v = o.visible, f = o.frustumCulled, l = o.layers.mask; if (o.type.includes('Light') || o === scene) return; back.push(() => { o.visible = v; o.frustumCulled = f; o.layers.mask = l }); o.visible = true; if (!m.geometry) return
      const g = m.geometry as THREE.InstancedBufferGeometry, k = [([] as THREE.Material[]).concat(m.material).map((x) => x.uuid), o.type, m.isInstancedMesh, !!m.instanceColor, m.castShadow, m.receiveShadow, m.customDepthMaterial?.uuid, Object.keys(g.attributes)].join()
      if (seen.has(k)) { o.layers.mask = 0; return } seen.add(k); o.frustumCulled = false
      if (m.isInstancedMesh && !m.count) { m.count = 1; back.push(() => (m.count = 0)) } if (g.isInstancedBufferGeometry && !g.instanceCount) { g.instanceCount = 1; back.push(() => (g.instanceCount = 0)) }
    })
    rt.scissorTest = true; rt.scissor.set(0, 0, 4, 4); r.setRenderTarget(rt); r.render(scene, cam); rt.scissorTest = false; rt.scissor.set(0, 0, rt.width, rt.height); r.setRenderTarget(null)
    back.forEach((f) => f()); if (extra.length) scene.remove(...extra); this.primeMs.push([Math.round(t1 - t0), Math.round(performance.now() - t1)])
  }
  /** 貼圖記憶體為估計值：未壓縮 RGBA8＋mipmap，另計陰影圖與後製緩衝 */
  stats() {
    let t = 0; for (const x of Object.values(TEX) as THREE.Texture[]) { const i = x?.image as { width: number; height: number } | undefined; const mp = (x as THREE.CompressedTexture)?.isCompressedTexture ? ((x as THREE.CompressedTexture).mipmaps as { data: Uint8Array }[]) : null; if (mp) t += mp.reduce((a, m) => a + m.data.byteLength, 0); else if (i?.width) t += i.width * i.height * 4 * 1.33 }
    const P = this.post, rt = P.rt.width * P.rt.height, buf = rt * (8 + 4) * Math.max(1, this.q.samples) + rt * 12 + (P.a.width * P.a.height + P.b.width * P.b.height) * 8 + this.q.shadow ** 2 * 4
    return { calls: P.stats.calls, tris: P.stats.tris, texMB: Math.round(t / 1048576), bufMB: Math.round(buf / 1048576), textures: this.r.info.memory.textures, geometries: this.r.info.memory.geometries, quality: this.q.name }
  }
}
const tick = () => new Promise((r) => setTimeout(r, 0))
