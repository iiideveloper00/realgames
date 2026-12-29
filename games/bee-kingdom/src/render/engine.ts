import * as T from 'three'
import type { CamState, GameState, Tier, View } from '../game/contract'
import { Pace } from './pace'
import { Post, QUALITY } from './post'

const yieldFrame = () => new Promise(requestAnimationFrame)
export class Engine {
  readonly renderer: T.WebGLRenderer
  readonly cam = new T.PerspectiveCamera(52, 1, .055, 6500)
  readonly post: Post
  readonly dynamic = new Pace()
  private readonly views = new Set<View>()
  private last = -1
  private start = 0
  private elapsed = 0
  private tick = 0
  private current?: T.Scene
  private shadowBee?: GameState['bee']
  private shadowTime = -1
  private postQueued = false
  private depth = new T.MeshDepthMaterial()
  private ceiling: Tier['name'] = 'mid'
  private steady = 0
  get tier() { return this.post.q }
  constructor(canvas: HTMLCanvasElement) {
    const r = this.renderer = new T.WebGLRenderer({ canvas, powerPreference: 'high-performance', depth: false, stencil: false })
    r.shadowMap.enabled = true
    r.shadowMap.type = T.PCFShadowMap
    r.shadowMap.autoUpdate = false
    r.info.autoReset = false
    this.dynamic.free = new URLSearchParams(location.search).get('uncap') === '1'
    this.post = new Post(r)
    this.setTier('mid')
    this.resize()
  }
  private quality(name: Tier['name']) {
    this.post.setQuality(QUALITY[name])
    for (const view of this.views) view.setTier(this.tier)
    return this.tier
  }
  setTier(name: Tier['name']) {
    this.steady = 0
    this.ceiling = name
    this.dynamic.scale = this.post.scale = 1
    this.dynamic.slow = false
    this.dynamic.ignore(2)
    return this.quality(name)
  }
  resize() {
    this.shadowBee = undefined // 也涵蓋 WebGL 內容恢復與視錐改變。
    this.cam.aspect = innerWidth / Math.max(innerHeight, 1)
    this.cam.updateProjectionMatrix()
    this.post.resize()
  }
  applyCam(c: CamState) {
    const cam = this.cam
    cam.position.copy(c.p)
    cam.lookAt(c.look)
    if (cam.fov !== c.fov) { cam.fov = c.fov; cam.updateProjectionMatrix() }
    cam.updateMatrixWorld()
    this.post.focus = Math.max(.1, c.focus)
  }
  private drop = () => {
    this.steady = 0
    if (this.tier.name === 'low') return false
    this.quality(this.tier.name === 'high' ? 'mid' : 'low')
    return true
  }
  /** RAF 的時間是毫秒，給模擬的是秒。暫停切回來不補跑整段。 */
  frame(now: number): number | null {
    const p = this.dynamic
    if (!p.due(now)) return null
    this.elapsed = this.last < 0 ? 1000 / 60 : now - this.last
    this.last = now
    this.start = performance.now()
    if (this.elapsed > 250) p.suspend()
    this.post.scale = p.free ? 1 : p.scale
    return Math.min(.06, Math.max(0, p.free ? this.elapsed : p.smooth(this.elapsed)) * .001)
  }
  render(scene: T.Scene, s: GameState) {
    const p = this.post, r = this.renderer
    p.air.update(s,this.cam)
    p.time = s.time
    p.heat = s.level === 'fan' && s.place === 'hive' ? s.weather.heat : 0
    p.storm = s.place === 'meadow' ? s.weather.storm : 0
    p.fade = s.veil
    p.aperture = s.place === 'meadow' ? (s.bee.mode === 'fly' ? .68 : .91) : .54
    // 草原的投影只有近花和蜂身替身。兩次物理步之間，花蜜亮度與粒子不影響深度。
    // 仍按原來的隔格時機檢查，換場或新一局即使時間相同也不能沿用舊圖。
    const due = (this.tick++ & 1) === 0 || this.current !== scene
    r.shadowMap.needsUpdate = due && (this.current !== scene || s.place !== 'meadow' ||
      this.shadowBee !== s.bee || this.shadowTime !== s.time)
    if (r.shadowMap.needsUpdate) {
      this.shadowBee = s.bee
      this.shadowTime = s.time
    }
    this.current = scene
    p.render(scene, this.cam)
    if (this.elapsed > 0) this.dynamic.note(this.elapsed, performance.now() - this.start, this.drop)
    // 降檔容易，升回去必須連續穩定一段時間，且不能超過玩家選的畫質。
    if (!this.dynamic.free && !this.dynamic.slow && this.dynamic.scale === 1 &&
        this.tier.name !== this.ceiling && this.elapsed < 23) {
      this.steady += this.elapsed
      if (this.steady >= 45000) {
        this.steady = 0
        this.quality(this.tier.name === 'low' ? 'mid' : 'high')
        this.dynamic.ignore(2)
      }
    } else this.steady = 0
    this.elapsed = 0
  }
  stats() {
    const {calls, tris} = this.post.stats
    return { calls, tris, programs: this.renderer.info.programs?.length ?? 0, tier: this.tier.name }
  }

  /** 材質是否共用取決於燈、霧、實例屬性及輸出色域。分批送編譯，不把隱藏模型加到正在玩的場景。 */
  async compile(view: View) {
    const r = this.renderer, scene = view.scene, bare = new T.Scene(), lamps = new T.Scene()
    this.views.add(view)
    view.setTier(this.tier)
    const todo: T.Mesh[] = [], seen = new Set<string>()
    const add = (o: T.Object3D) => {
      const m = o as T.InstancedMesh
      if (!m.material || !m.geometry) return
      const mat = Array.isArray(m.material) ? m.material[0] : m.material
      const key = [mat.uuid, m.type, !!m.isInstancedMesh, !!m.instanceColor, m.castShadow, m.customDepthMaterial?.uuid].join()
      if (!seen.has(key)) { seen.add(key); todo.push(m) }
    }
    scene.traverse(add)
    for (const o of view.hidden()) o.traverse(add)
    scene.traverseVisible(o => { if ((o as T.Light).isLight) lamps.add(o.clone(false)) })
    const pending: Promise<unknown>[] = []
    const compile = (obj: T.Object3D, target: T.Scene, out: T.WebGLRenderTarget | null) => {
      const old = r.getRenderTarget(), children = obj.children
      try {
        obj.children = []
        r.setRenderTarget(out)
        pending.push(r.compileAsync(obj, this.cam, target))
      } finally { obj.children = children; r.setRenderTarget(old) }
    }
    const screen = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(new Float32Array(9), 3))
    if (!this.postQueued) {
      this.postQueued = true
      const passes = new Set(Object.values(QUALITY).flatMap(q => this.post.shaders(q)))
      passes.add(this.post.last)
      let i = 0
      for (const m of passes) {
        if (i++ % 2 === 0) await yieldFrame()
        compile(new T.Mesh(screen, m), bare, m === this.post.last ? null : this.post.a)
      }
    }
    let batch = 0
    for (const obj of todo) {
      if (batch++ % 2 === 0) await yieldFrame()
      compile(obj, scene, this.post.rt)
      if (!obj.castShadow) continue
      const m = (Array.isArray(obj.material) ? obj.material[0] : obj.material) as T.MeshStandardMaterial
      const depth = (obj.customDepthMaterial ?? this.depth) as T.MeshDepthMaterial
      const side = depth.side, map = depth.map, alpha = depth.alphaMap, test = depth.alphaTest
      depth.side = m.shadowSide ?? (m.side === T.DoubleSide ? T.DoubleSide : m.side === T.FrontSide ? T.BackSide : T.FrontSide)
      depth.map = m.map ?? null
      depth.alphaMap = m.alphaMap ?? null
      depth.alphaTest = m.alphaTest
      const material = obj.material
      try {
        obj.material = depth
        compile(obj, lamps, this.post.rt)
      } finally {
        obj.material = material
        depth.side = side
        depth.map = map
        depth.alphaMap = alpha
        depth.alphaTest = test
      }
    }
    await Promise.all(pending)
    screen.dispose()
  }
}
