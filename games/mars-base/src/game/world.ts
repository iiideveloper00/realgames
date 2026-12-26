// 引擎、場景、物理、鏡頭後製與畫質。遊戲規則在 game.ts。
import { slim } from '../world/slim'
import { Engine } from '@babylonjs/core/Engines/engine'
import { Scene } from '@babylonjs/core/scene'
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color4 } from '@babylonjs/core/Maths/math.color'
import { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin'
import type { PhysicsEngine } from '@babylonjs/core/Physics/v2/physicsEngine'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeHeightField, PhysicsShapeMesh } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { PhysicsRaycastResult } from '@babylonjs/core/Physics/physicsRaycastResult'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator'
import { DefaultRenderingPipeline } from '@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/defaultRenderingPipeline'
import { ImageProcessingConfiguration } from '@babylonjs/core/Materials/imageProcessingConfiguration'
import { SceneInstrumentation } from '@babylonjs/core/Instrumentation/sceneInstrumentation'
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent'
import '@babylonjs/core/Physics/joinedPhysicsEngineComponent'
import '@babylonjs/core/Physics/v2/physicsEngineComponent'
import '@babylonjs/core/Engines/Extensions/engine.dynamicBuffer'
import '@babylonjs/core/Rendering/depthRendererSceneComponent'
import HavokPhysics from '@babylonjs/havok'
import wasmUrl from '@babylonjs/havok/lib/esm/HavokPhysics.wasm?url'
import { makeMats } from '../mats'
import { Atmosphere } from '../world/atmo'
import { G, updateLamps } from '../world/materials'
import { Terrain } from '../world/terrain'
import { Rocks } from '../world/rocks'
import { Dust, Tracks } from '../world/fx'
import { DustFront } from '../world/front'
import { SITES } from '../base/props'
import { PAD, PIT } from '../world/route'
import { QS, Q, guess } from './quality'

/** 又小又貼地的東西不投影，省下繪製次數 */
const SMALL = new Set(['soil', 'door', 'leaves', 'stems', 'needle', 'valve', 'cable', 'dial', 'scr'])
export class World {
  engine: Engine; scene: Scene; cam: FreeCamera; atmo!: Atmosphere; terrain!: Terrain; rocks!: Rocks; dust!: Dust; tracks!: Tracks; front!: DustFront; pe!: PhysicsEngine; sg!: ShadowGenerator; pipe!: DefaultRenderingPipeline; q: Q; qi: number; scale = 1; inst: SceneInstrumentation; casters = new Set<AbstractMesh>(); private ray = new PhysicsRaycastResult(); private sf = new Vector3(1e9, 0, 0); shadowTex = 0
  constructor(public canvas: HTMLCanvasElement) {
    this.qi = Number(localStorage.getItem('mars-base.q') ?? guess()); if (!(this.qi in QS)) this.qi = 1; this.q = QS[this.qi]
    this.engine = new Engine(canvas, false, { powerPreference: 'high-performance', stencil: false, antialias: false, preserveDrawingBuffer: false, audioEngine: false, doNotHandleContextLost: true }, false)
    const ft = (this.engine as unknown as { _features: { forceBitmapOverHTMLImageElement: boolean } })._features; ft.forceBitmapOverHTMLImageElement = typeof createImageBitmap === 'function'   // 圖片在背景執行緒解碼，載入時主執行緒不會卡住
    const s = this.scene = new Scene(this.engine, { useGeometryUniqueIdsMap: true, useMaterialMeshMap: true, useClonedMeshMap: true }); s.clearColor = new Color4(.3, .18, .1, 1); s.skipPointerMovePicking = true; s.autoClear = true; s.detachControl()
    this.cam = new FreeCamera('cam', new Vector3(0, 6, -20), s); this.cam.minZ = .12; this.cam.maxZ = 9000; this.cam.fov = .82; this.cam.inputs.clear(); this.cam.rotationQuaternion = null as any
    this.inst = new SceneInstrumentation(s); this.inst.captureFrameTime = true; addEventListener('resize', () => this.engine.resize())
  }
  async load(prog: (k: number, t?: string) => Promise<void>) {
    const s = this.scene, sh = Promise.all([import('@babylonjs/core/Shaders/pbr.fragment'), import('@babylonjs/core/Shaders/pbr.vertex')]); await prog(.05, '啟動物理引擎')
    const hk = await HavokPhysics({ locateFile: () => wasmUrl } as any); s.enablePhysics(new Vector3(0, -3.71, 0), new HavokPlugin(true, hk)); this.pe = s.getPhysicsEngine() as unknown as PhysicsEngine; this.pe.setSubTimeStep(1000 / 60)
    await prog(.2, '點亮火星的天空'); this.atmo = new Atmosphere(s); G.atmo = this.atmo; await prog(.24); await sh; slim('pbrPixelShader'); slim('pbrVertexShader'); makeMats(s)
    await prog(.3, '鋪開岩原與隕石坑'); this.terrain = new Terrain(s); await this.terrain.load()
    await prog(.5, '散落幾千顆岩石'); this.rocks = new Rocks(s, this.terrain); await this.rocks.load(this.terrain.meta.rocks, () => prog(.55))
    this.rocks.clearForever(PIT[0], PIT[1], 14.5); this.rocks.clearForever(PAD[0], PAD[1], 10.5); for (const [x, z] of [[-16.5, -7], [-15, -12], [-13.5, -17]]) this.rocks.clearForever(x, z, 4.2); for (const d of SITES) this.rocks.clearForever(d.x, d.z, 3.4); G.pitY = this.terrain.pitY
    this.dust = new Dust(s, this.terrain); this.tracks = new Tracks(s, this.terrain); this.front = new DustFront(s)
    await prog(.6, '讓地面撐得住你'); this.ground()
    await prog(.63); this.pipe = new DefaultRenderingPipeline('pipe', true, s, [this.cam]); const ip = s.imageProcessingConfiguration; ip.toneMappingEnabled = true; ip.toneMappingType = ImageProcessingConfiguration.TONEMAPPING_ACES; ip.contrast = 1.12; ip.exposure = 1.2; ip.vignetteEnabled = true; ip.vignetteWeight = 1.1; ip.vignetteColor = new Color4(.05, .02, .01, 0)
    this.apply()
    for (const m of this.rocks.casters) this.casters.add(m)
  }
  private ground() {
    const T = this.terrain, N = T.meta.n, d = new Float32Array(N * N); for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) d[(N - 1 - z) * N + x] = T.h[z * N + x]
    const sh = new PhysicsShapeHeightField(1024, 1024, N, N, d, this.scene); sh.material = { friction: .9, restitution: .02 }; sh.filterMembershipMask = 9; const n = new TransformNode('ground', this.scene), b = new PhysicsBody(n, PhysicsMotionType.STATIC, false, this.scene); b.shape = sh
    this.rockBody()
  }
  private rb: PhysicsBody | null = null; private rn = -1
  /** 外圍的大石頭走到附近才做碰撞，一格一格來；人已經在裡面（傳送、讀檔）就馬上做好 */
  private solid = new Uint8Array(65)
  solidNear(...at: { x: number; z: number }[]) {
    let one = false; for (let c = 1; c < 65; c++) { if (this.solid[c]) continue; const x = ((c - 1) & 7) * 128 - 512, z = ((c - 1) >> 3) * 128 - 512; let d = 1e9; for (const p of at) d = Math.min(d, Math.hypot(Math.max(x - p.x, 0, p.x - x - 128), Math.max(z - p.z, 0, p.z - z - 128))); if (d > 70 || (one && d > 14)) continue; this.solid[c] = 1; this.solidRocks(c); one = true }
  }
  private solidRocks(cell: number) { const c = this.rocks.collider(cell); if (!c) return null; const rs = new PhysicsShapeMesh(c, this.scene); rs.material = { friction: .8, restitution: .03 }; rs.filterMembershipMask = 9; const n2 = new TransformNode('rocksB', this.scene), rb = new PhysicsBody(n2, PhysicsMotionType.STATIC, false, this.scene); rb.shape = rs; c.dispose(); return rb }
  /** 大石頭的碰撞；只有真的少了石頭才重建 */
  rockBody() {
    const n = this.rocks.goneKey(); if (n === this.rn) return; this.rn = n; if (this.rb) { this.rb.shape?.dispose(); this.rb.transformNode.dispose(); this.rb.dispose() } this.rb = this.solidRocks(0)
  }
  /** 套用畫質（解析度、陰影、後製） */
  apply() {
    const q = this.q = QS[this.qi]; this.engine.setHardwareScalingLevel(1 / (Math.min(devicePixelRatio || 1, q.dpr) * this.scale)); G.detail = q.detail; this.engine.resize()
    if (!this.sg || this.shadowTex !== q.shadow) { this.sg?.dispose(); const L = this.atmo.light; L.autoUpdateExtends = false; L.autoCalcShadowZBounds = false; const g = this.sg = new ShadowGenerator(q.shadow, L); g.usePercentageCloserFiltering = true; g.filteringQuality = this.qi === 2 ? ShadowGenerator.QUALITY_HIGH : this.qi === 1 ? ShadowGenerator.QUALITY_MEDIUM : ShadowGenerator.QUALITY_LOW; g.bias = .0022; g.normalBias = .02; g.darkness = 0; this.shadowTex = q.shadow; g.getShadowMap()!.renderList = [] }
    const p = this.pipe; p.samples = q.msaa; p.fxaaEnabled = true; p.bloomEnabled = q.bloom; p.bloomThreshold = 2.6; p.bloomWeight = .32; p.bloomKernel = 48; p.bloomScale = .4; p.imageProcessingEnabled = true
  }
  setQuality(i: number) { this.qi = Math.max(0, Math.min(2, i)); this.scale = 1; localStorage.setItem('mars-base.q', String(this.qi)); this.apply() }
  addCaster(ms: AbstractMesh[]) { for (const m of ms) if (!SMALL.has(m.name) && (m as any).castS !== false && !(m as any).noShadow) this.casters.add(m) }
  dropCaster(ms: AbstractMesh[]) { for (const m of ms) this.casters.delete(m) }
  /** 陰影視野跟著焦點走，並對齊像素避免閃爍 */
  shadows(f: Vector3) {
    const L = this.atmo.light, D = this.q.shadowDist; L.orthoLeft = -D; L.orthoRight = D; L.orthoTop = D; L.orthoBottom = -D; L.shadowMinZ = 10; L.shadowMaxZ = 250
    const list = this.sg.getShadowMap()!.renderList!; let n = 0; for (const m of this.casters) { if (!m.isEnabled() || !m.isVisible) continue; if (!m.name.startsWith('rock')) { const p = m.getBoundingInfo().boundingSphere; if (Vector3.DistanceSquared(p.centerWorld, f) > (D * 1.5 + p.radiusWorld) ** 2) continue } if (list.length) list[n] = m; else list.push(m); n++ } if (n) list.length = n   // 不可以先清空：清單變空會讓所有材質重新檢查
    const d = L.direction, s = 2 * D / this.q.shadow, r = Vector3.Cross(d, Math.abs(d.y) > .95 ? Vector3.Forward() : Vector3.Up()).normalize(), u = Vector3.Cross(r, d); const a = Math.round(Vector3.Dot(f, r) / s) * s, b = Math.round(Vector3.Dot(f, u) / s) * s, c = Vector3.Dot(f, d); L.position.copyFrom(r.scale(a).addInPlace(u.scale(b)).addInPlace(d.scale(c - 125)))
  }
  cast(a: Vector3, b: Vector3, mask = 1) { this.pe.raycastToRef(a, b, this.ray, { collideWith: mask }); return this.ray.hasHit ? this.ray : null }
  /** 任務用的曝光倍率（夜裡的隕石雨調亮一點） */
  gain = 1; /** 沙塵暴裡的閃光 */ bolt = 0
  /** 每影格的環境更新 */
  env(dt: number, focus: Vector3) {
    this.atmo.update(dt, focus); (this.scene.imageProcessingConfiguration as any)._exposure = this.atmo.exposure * this.gain * (1 + this.bolt);   // 走公開的設定會讓所有材質每格重新檢查，白白多花四成時間
    this.front.update(dt, this.atmo, this.cam.position); this.shadows(focus); updateLamps(focus); this.terrain.update(this.cam, this.qi); this.rocks.update(this.cam.position, this.qi)
  }
  stats() { const e = this.engine; let tris = 0; for (const m of this.scene.getActiveMeshes().data.slice(0, this.scene.getActiveMeshes().length)) { const k = (m as any).thinInstanceCount || (m as any).forcedInstanceCount || 1; tris += (m.getTotalIndices() / 3) * (m.isEnabled() ? k : 0) } let tex = 0; for (const t of e.getLoadedTexturesCache()) tex += t.width * t.height * (t.isCube ? 6 : 1) * (t.type === 2 ? 8 : 4) * (t.generateMipMaps ? 1.33 : 1); return { draws: this.inst.drawCallsCounter.current, tris: Math.round(tris), texMB: Math.round(tex / 1048576), fps: Math.round(e.getFps()), res: `${e.getRenderWidth()}x${e.getRenderHeight()}`, q: this.q.name, meshes: this.scene.meshes.length } }
}
