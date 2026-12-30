import * as T from 'three'
import type { CamState, GameState, Tier, View } from '../game/contract'
import { Pace, Budget, GpuTimer } from './pace'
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
  private shadowRevision = -1
  private budget = new Budget()
  private touch = navigator.maxTouchPoints>0 || matchMedia('(pointer: coarse)').matches
  private postQueued = false
  private depth = new T.MeshDepthMaterial()
  private gpu: GpuTimer
  get tier() { return this.post.q }
  constructor(canvas: HTMLCanvasElement) {
    const r = this.renderer = new T.WebGLRenderer({ canvas, powerPreference: 'high-performance', depth: false, stencil: false })
    r.shadowMap.enabled = true
    r.shadowMap.type = T.PCFShadowMap
    r.shadowMap.autoUpdate = false
    r.info.autoReset = false
    this.dynamic.free = new URLSearchParams(location.search).get('uncap') === '1'
    this.post = new Post(r)
    this.gpu = new GpuTimer(r.getContext() as WebGL2RenderingContext)
    this.setTier('high')
    this.resize()
  }
  private quality(name: Tier['name']) {
    this.post.setQuality(QUALITY[name])
    for (const view of this.views) view.setTier(this.tier)
    return this.tier
  }
  setTier(name: Tier['name']) {
    this.budget.reset()
    this.gpu.reset()
    return this.quality(name)
  }
  resize() {
    this.budget.reset()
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
  /** RAF 的時間是毫秒，給模擬的是秒。暫停切回來不補跑整段。 */
  frame(now: number): number | null {
    const p = this.dynamic
    if (!p.due(now)) return null
    this.elapsed = this.last < 0 ? 1000 / 60 : now - this.last
    this.last = now
    this.start = performance.now()
    if (this.elapsed > 250) this.gpu.reset()
    return Math.min(.06, Math.max(0, p.free ? this.elapsed : p.smooth(this.elapsed)) * .001)
  }
  render(scene: T.Scene, s: GameState) {
    const p = this.post, r = this.renderer
    p.air.update(s,this.cam)
    p.time = s.time
    p.heat = s.level === 'fan' && s.place === 'hive' ? s.weather.heat : 0
    p.storm = s.place === 'meadow' ? s.weather.storm : 0
    p.fade = s.veil
    const wide=s.swarm.on || s.dance.on || p.focus>27 || (s.target?.dist??0)>55
    const atOak=s.place==='meadow' && Math.abs(s.bee.p.x)<16 && Math.abs(s.bee.p.z+38)<26
    p.aperture = atOak ? .135 : wide ? .16 : s.place==='hive' ? .34 :
      s.bee.mode==='fly' ? .34 : s.level==='rain' && s.phase==='show' ? .28 : .88
    // 草原的投影只有近花和蜂身替身。兩次物理步之間，花蜜亮度與粒子不影響深度。
    // 仍按原來的隔格時機檢查，換場或新一局即使時間相同也不能沿用舊圖。
    const due = (this.tick++ & 1) === 0 || this.current !== scene
    const revision=scene.userData.shadowRevision??s.time
    r.shadowMap.needsUpdate = due && s.place==='meadow' && (this.current !== scene ||
      this.shadowBee !== s.bee || this.shadowRevision !== revision)
    if (r.shadowMap.needsUpdate) {
      this.shadowBee = s.bee
      this.shadowRevision = revision
    }
    this.current = scene
    if(!this.dynamic.free){
      if(this.touch){
        const scale=this.budget.frame(this.last,this.elapsed,p.scale)
        if(scale!==p.scale)p.setScale(scale)
      }
      this.gpu.begin(this.start)
    }
    try { p.render(scene, this.cam) } finally { this.gpu.end() }
    this.elapsed = 0
  }
  stats() {
    const {calls, tris} = this.post.stats
    const {viewport:{z:width,w:height},samples}=this.post.rt, quality=this.tier.name
    return { calls, tris, quality, q:quality, width, height, px:width+'x'+height,
      samples, scale:this.post.scale,hdr:this.post.hdr, gpuMs:this.gpu.ms, programs: this.renderer.info.programs?.length ?? 0, tier: this.tier.name }
  }

  /** compileAsync only prepares programs. Touch every hidden geometry before handing over control. */
  warm(view:View,actors:T.Group){
    const r=this.renderer,scene=view.scene
    const texture=this.post.rt.texture
    const tiny=new T.WebGLRenderTarget(4,4,{type:texture.type,format:texture.format===T.RGBFormat?T.RGBFormat:T.RGBAFormat})
    const before=r.getRenderTarget(),undo:Array<()=>void>=[]
    scene.add(actors)
    try{
      scene.traverse(o=>{
        const visible=o.visible,culled=o.frustumCulled
        undo.push(()=>{o.visible=visible;o.frustumCulled=culled})
        o.visible=true;o.frustumCulled=false
        const mesh=o as T.InstancedMesh,g=mesh.geometry as T.InstancedBufferGeometry
        if(!g)return
        const {start,count}=g.drawRange
        undo.push(()=>g.setDrawRange(start,count))
        g.setDrawRange(0,3)
        if(mesh.isInstancedMesh){
          const n=mesh.count
          mesh.count=1
          undo.push(()=>{mesh.count=n})
        }
        if(g.isInstancedBufferGeometry){
          const n=g.instanceCount
          g.instanceCount=1
          undo.push(()=>{g.instanceCount=n})
        }
      })
      r.setRenderTarget(tiny)
      r.shadowMap.needsUpdate=true
      r.render(scene,this.cam)
    }finally{
      for(let i=undo.length-1;i>=0;i--)undo[i]()
      scene.remove(actors)
      r.setRenderTarget(before)
      tiny.dispose()
      this.current=undefined
    }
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
