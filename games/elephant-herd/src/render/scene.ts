import * as THREE from 'three'
import { G, clamp, damp, lerp,fx,rng } from '../core/g'
import { ktxInit, ktx, streamTextures } from '../core/ktx'
import { Post, GpuClock, FrameScale, QUALITY } from './post'
import { bindMaps, materials, type Maps } from './scan'
import { savanna,type Savanna } from './savanna'
import { Scatter } from './scatter'
import { loadBeast, Herd, type Skel } from '../ele/asset'
import { buildLand, ground, depthAt, WATER } from '../world/land'
import { buildFlora } from '../world/trees'
import type { Kind, View, SkyName } from '../game/types'
import { Quad } from '../ele/quad'
import { Birds } from './birds'
import { initLand, patchLand, setRenderer, Terrain, U } from './gland'
import { Grass, eye } from './grass'
import { FloraView } from './flora'
import { Sky, skyTex } from './sky'
import { Water } from './water'
import { Puffs } from './puffs'
import { MOODS, environment, sunDir, type MoodSet } from './mood'
/** 整個草原的畫面：讀 View，畫出來。規則不在這裡 */
const KINDS: Kind[] = ['adult', 'juv', 'calf'], CAP = { adult: 14, juv: 5, calf: 5 }
const V = () => new THREE.Vector3(), tmp = V(), tm2 = V(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
const copyMood = (m: MoodSet): MoodSet => JSON.parse(JSON.stringify(m))
// One draw per species. Use the last mesh range and its own striped/pelt map,
// with lower contrast through the far haze and no additional skeleton updates.
export function distantHerd(h:Herd,zebra:boolean){
  const a=h.a,g=new THREE.BufferGeometry(),[start,count]=a.ranges.at(-1)!
  for(const k of ['position','normal','uv'])g.setAttribute(k,a.at[k])
  g.setIndex(a.index);g.setDrawRange(start,count)
  const mat=fx(new THREE.MeshLambertMaterial({map:a.map}),{
    key:'distant-herd',uniforms:{rest:{value:new THREE.Vector4(...a.min as [number,number,number],a.scale)}},
    vertPars:'uniform vec4 rest; varying float haze;',
    vert:`transformed=position.xyz*rest.w+rest.xyz;
      float d=distance(instanceMatrix[3].xz,cameraPosition.xz);
      float fade=smoothstep(39.,57.,d)*(1.-smoothstep(130.,165.,d));
      transformed.y*=fade;haze=smoothstep(45.,164.,d);
      if(fade<.01)transformed=vec3(0.,-500.,0.);`,
    fragPars:'varying float haze;',
    frag:[['#include <map_fragment>',`#include <map_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb*.54,vec3(.073,.056,.041),.54);`],
      ['#include <opaque_fragment>',`outgoingLight=mix(outgoingLight,uFogCol,.18+.61*haze);
      #include <opaque_fragment>`]]
  })
  const rand=rng(zebra?179:462),m=new THREE.InstancedMesh(g,mat,15)
  const sites=zebra?[[-92,80],[66,102],[-97,-142]]:[[-101,57],[72,19],[-35,-134]]
  let i=0
  for(const [u,v] of sites)for(let j=0;j<5;j++){
    const x=u+(rand()-.5)*18,z=v+(rand()-.5)*11
    const scale=.79+rand()*.34
    m.setMatrixAt(i++,new THREE.Matrix4().makeRotationY(rand()*2.5-1.5)
      .scale(new THREE.Vector3(scale,scale,scale)).setPosition(x,ground(x,z)-.02,z))
  }
  m.frustumCulled=false
  return m
}
export class Scene3 {
  r: THREE.WebGLRenderer; s = new THREE.Scene(); cam = new THREE.PerspectiveCamera(50, 2, 0.06, 900); sun = new THREE.DirectionalLight(0xffffff, 1)
  herds!: Record<Kind, Herd>; skels!: Record<Kind, Skel>; terrain!: Terrain; grass!: Grass; flora!: FloraView; sky!: Sky; water!: Water; puffs!: Puffs; birds!: Birds; wild: Partial<Record<'lion' | 'zebra' | 'impala', { h: Herd; q: Quad[]; t: number[] }>> = {}; private surface!:Maps
  readonly post:Post
  readonly timer:GpuClock
  uncap=false
  readonly scaling=new FrameScale()
  private mobile=navigator.maxTouchPoints>0
  private scans?:Savanna
  private scatter!:Scatter
  private live=false
  private m: MoodSet = copyMood(MOODS.dawn); private mood: SkyName | '' = ''; private tierN = 0; private W = 1; private Hh = 1; private first = true; dpr = devicePixelRatio || 1; ready = false
  constructor(public canvas: HTMLCanvasElement) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, depth:false, powerPreference: 'high-performance', alpha: false, stencil: false }); r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.info.autoReset = false; ktxInit(r); setRenderer(r); this.post=new Post(r);this.timer=new GpuClock(r.getContext() as WebGL2RenderingContext)
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(1536, 1536); this.sun.shadow.radius = 1.6; this.sun.shadow.normalBias = 0.03; this.sun.shadow.bias = -0.0004; this.s.add(this.sun, this.sun.target); this.s.matrixWorldAutoUpdate = true; this.resize()
  }
  /** 載入。prog 回報 0..1 */
  async load(prog: (k: number) => void = () => { }) {
    let done = 0; const all = 6, P = <T>(p: Promise<T>) => p.then((v) => { prog(++done / all); return v })
    buildLand(); buildFlora(); this.sky = new Sky()
    const [A,surface,wn,puff]=await Promise.all([
      Promise.all(KINDS.map(k=>P(loadBeast(k,2048,false,'ele/lo/')))),
      P(materials(true)),P(ktx('tex/water_n.ktx2',false)),P(ktx('tex/puff.ktx2',false))
    ])
    this.surface=surface;bindMaps(surface)
    wn.wrapS=wn.wrapT=THREE.RepeatWrapping;initLand()
    this.skels = {} as never; this.herds = {} as never; KINDS.forEach((k, i) => { this.skels[k] = A[i].skel; this.herds[k] = new Herd(A[i], CAP[k], surface.hide, 2); this.s.add(this.herds[k].group) })
    this.terrain = new Terrain(); this.grass = new Grass(); this.flora = new FloraView(surface.leaf); this.water = new Water(wn); this.puffs = new Puffs(puff); this.birds = new Birds(); this.s.add(this.birds.mesh); this.scatter=new Scatter();this.s.add(this.scatter.group)
    this.s.add(this.terrain.mesh, this.grass.group, this.flora.group, this.sky.mesh, this.water.mesh, this.water.wells, this.puffs.group); this.ready = true
  }
  async homeSky(name:SkyName){
    const m=MOODS[name]
    await this.sky.set(m.sky,m.gain,true)
  }
  private loading?:Promise<void>
  loadHi(){return this.loading??=this.prepare()}
  private async prepare(){
    const frame=()=>new Promise<void>(ok=>requestAnimationFrame(()=>ok()))
    const upload=streamTextures(this.r)
    const scanned=savanna(upload).catch(()=>null)
    const env=Promise.allSettled((Object.keys(MOODS) as SkyName[]).map(async key=>{
      const t=await environment(key);await upload(t)
    }))
    const commit:(()=>void)[]=[]
    const jobs=[
      ...KINDS.map(async k=>{
        const [c,n]=await Promise.all([ktx('ele/'+k+'_c.ktx2',true),ktx('ele/'+k+'_n.ktx2',false)])
        await upload(c);await upload(n)
        commit.push(()=>this.herds[k].setMaps(c,n))
      }),
      materials(false,{},scanned.then(b=>b?.maps)).then(async m=>{
        for(const t of Object.values(m))await upload(t)
        commit.push(()=>{
          const old=this.surface;bindMaps(m);this.surface=m;this.flora.leaf(m.leaf)
          for(const t of Object.values(old))t.dispose()
        })
      }),
      ...Array.from(new Set(Object.values(MOODS).map(m=>m.sky)),n=>skyTex(n).then(upload)),
      this.loadWild(upload)
    ]
    for(const j of await Promise.allSettled(jobs))if(j.status==='rejected')console.warn('detail',j.reason)
    const bundle=await scanned
    await env
    const pixel=new THREE.WebGLRenderTarget(1,1)
    if(bundle){
      // Warm shaders and vertex buffers while the animated menu still owns the screen.
      const group=bundle.view.group
      for(const o of group.children)o.visible=true
      const r=this.r,old=r.getRenderTarget(),rt=this.post.target
      r.setRenderTarget(rt)
      const compile=r.compileAsync(group,this.cam,this.s)
      r.setRenderTarget(old)
      await compile
      for(const o of group.children)o.visible=false
      const stage=new THREE.Scene()
      const lamp=new THREE.DirectionalLight()
      // autoUpdate is off. The warm-up lamp would otherwise sample a null
      // shadow (Three's empty 2D texture is not a PCF comparison texture).
      lamp.shadow.map=this.sun.shadow.map
      lamp.castShadow=!!lamp.shadow.map?.depthTexture?.compareFunction
      stage.add(group,lamp)
      for(const mesh of group.children as THREE.InstancedMesh[]){
        await frame()
        const previous=r.getRenderTarget()
        try{
          mesh.visible=true;mesh.count=1;r.setRenderTarget(pixel);r.render(stage,this.cam)
        }finally{mesh.visible=false;mesh.count=0;r.setRenderTarget(previous)}
      }
      lamp.shadow.map=null;lamp.dispose()
      commit.push(()=>{
        this.scans=bundle.view;this.s.add(group)
        if(this.surface.col!==bundle.maps.col){this.surface.col.dispose();this.surface.nrm.dispose()}
        Object.assign(this.surface,bundle.maps);bindMaps(this.surface)
        U.uScanned.value=1;this.flora.scanned=this.grass.scanned=true;this.scatter.useScans()
        this.first=true
      })
    }
    // One atomic switch at the cut. Touch dormant geometry offscreen so the first
    // lion, bird or replacement tree won't allocate vertex buffers mid-level.
    for(const apply of commit)apply()
    const hidden:THREE.Object3D[]=[]
    this.s.traverse(o=>{if(!o.visible){hidden.push(o);o.visible=true}})
    const r=this.r,old=r.getRenderTarget()
    try{r.setRenderTarget(pixel);r.render(this.s,this.cam)}
    finally{r.setRenderTarget(old);pixel.dispose();for(const o of hidden)o.visible=false}
    this.live=true
    if(this.mood)this.setEnvironment(this.mood)
  }
  async loadWild(upload:(t:THREE.Texture)=>Promise<void>=async t=>this.r.initTexture(t)){
    const jobs=await Promise.allSettled((['lion','zebra','impala'] as const).map(async k=>{
      if(this.wild[k])return
      const a=await loadBeast(k), h=new Herd(a,7,null,2)
      const r=this.r,old=r.getRenderTarget()
      let compiled:Promise<unknown>
      r.setRenderTarget(this.post.target)
      try{compiled=r.compileAsync(h.group,this.cam,this.s)}
      finally{r.setRenderTarget(old)}
      await Promise.all([compiled,upload(a.map),upload(a.nrm),upload(h.tex)])
      this.s.add(h.group);this.wild[k]={h,q:[],t:[]}
      if(k!=='lion')this.s.add(distantHerd(h,k==='zebra'))
    }))
    for(const j of jobs)if(j.status==='rejected')console.warn('wildlife',j.reason)
  }
  private beasts(v: View, dt: number, cx: number, cz: number, dx: number, dz: number) {
    this.odd8++; this.birds.begin(); for (const k in this.wild) this.wild[k as 'lion']!.h.begin(); const n: Record<string, number> = { lion: 0, zebra: 0, impala: 0 }
    for (let i = 0; i < v.beasts.length; i++) { const b = v.beasts[i]; if (b.kind === 'egret') { if (!b.on || Math.hypot(b.x - cx, b.z - cz) < 2.6) continue; const fly = b.act === 'fly' || b.act === 'flee' ? 1 : 0; this.birds.add(b.x, fly ? b.y : Math.max(b.y, ground(b.x, b.z)), b.z, b.yaw, fly, b.t * 13 + i, fly ? 0 : Math.max(0, Math.sin(b.t * 0.9 + i * 2)) ** 3, b.S * 1.15); continue }
      const w = this.wild[b.kind]; if (!w) continue; const j = n[b.kind]++; if (!b.on || j >= 7) { if (w.q[j]) w.q[j].x = 1e9; continue } let q = w.q[j]; if (!q) q = w.q[j] = new Quad(w.h.a.skel, ground, b.kind === 'lion'); q.S = b.S; if (Math.hypot(q.x - b.x, q.z - b.z) > 3) q.place(b.x, b.z, b.yaw); q.x = b.x; q.z = b.z; q.yaw = b.yaw; q.act = b.act; q.look = b.kind === 'lion' ? (this.lk[0] = v.me.el.x, this.lk[1] = v.me.el.z, this.lk) : null; const x = b.x - cx, z = b.z - cz, d = Math.hypot(x, z), out = d < 1.5 + 1.95*b.S || d > 6 && x * dx + z * dz < d * 0.4 - 1.5 || d > 150; /* 看不到的降成四分之一頻率 */ w.t[j] = (w.t[j] ?? 0) + dt; if (!out || ((this.odd8 + j) & 3) === 0) { q.update(Math.min(0.1, w.t[j])); w.t[j] = 0 } if (out) continue; if (b.y > q.y) q.y = b.y
      const off=w.h.add(d<5?0:d<13?1:2);q.write(w.h.data,off);w.h.pack(off/w.h.stride,q.p.g,q.x,q.y,q.z,q.yaw,q.S) }
    this.birds.end(); for (const k in this.wild) this.wild[k as 'lion']!.h.end()
  }
  private odd8 = 0
  private lk: [number, number] = [0, 0]
  /** 全部材質先編譯好，遊玩中不再編譯 */
  async warm(){
    const vis:[THREE.Object3D,boolean][]=[]
    for(const root of [this.s,this.puffs.markers])root.traverse(o=>{vis.push([o,o.visible]);o.visible=true})
    this.r.setRenderTarget(this.post.target)
    try{await this.r.compileAsync(this.s,this.cam)}catch{this.r.compile(this.s,this.cam)}
    this.fresh=true;this.render()
    for(const [o,v] of vis)o.visible=v
  }
  resize(){
    const w=this.W=innerWidth,h=this.Hh=innerHeight
    this.post.resize(w,h,this.dpr,this.tierN)
    this.scaling.reset();this.post.setScale(this.scaling.scale)
    this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.timer.reset()
  }
  private setEnvironment(key:SkyName){
    void environment(key).then(t=>{
      if(this.mood===key){G.tHorizon.value=t;G.uEnv.value=1}
    }).catch(()=>{if(this.mood===key)G.uEnv.value=0})
  }
  private applyMood(v: View, dt: number) {
    const M = MOODS[v.mood.sky], m = this.m, now = this.first, k = now ? 1 : 1 - Math.exp(-0.7 * dt); if (this.mood !== v.mood.sky) { this.mood = v.mood.sky;
      if(this.live)this.setEnvironment(v.mood.sky)
      void this.sky.set(M.sky,M.gain,now).catch(()=>{this.mood=''}) }
    let da = M.az - m.az; da = ((da + 540) % 360) - 180; m.az += da * k; m.el = lerp(m.el, M.el, k); m.den = lerp(m.den, M.den, k); m.ex = lerp(m.ex, M.ex, k); m.wind = lerp(m.wind, M.wind, k); for (const q of ['sun', 'up', 'side', 'down', 'fog', 'glow'] as const) for (let i = 0; i < 3; i++) m[q][i] = lerp(m[q][i], M[q][i], k)
    const hu = v.mood.hush, dim = 1 - hu * 0.55, rain = v.mood.rain; sunDir(m, G.uSunDir.value); this.sun.color.setRGB(m.sun[0], m.sun[1], m.sun[2]).multiplyScalar(dim); this.sun.intensity = 1; G.uSunC.value.set(m.sun[0], m.sun[1], m.sun[2]).multiplyScalar(dim)
    const A = G.uAmb.value, sx = G.uSunDir.value.x, sz = G.uSunDir.value.z, side = (i: number, d: number) => { const w = 1 + d * 0.22; A[i].set(m.side[0] * w, m.side[1] * w, m.side[2] * (1 + d * 0.08)).multiplyScalar(dim) }; side(0, sx); side(1, -sx); A[2].set(m.up[0], m.up[1], m.up[2]).multiplyScalar(dim); A[3].set(m.down[0], m.down[1], m.down[2]).multiplyScalar(dim); side(4, sz); side(5, -sz)
    G.uFogCol.value.setRGB(m.fog[0], m.fog[1], m.fog[2]).multiplyScalar(dim); G.uFogSun.value.setRGB(m.glow[0], m.glow[1], m.glow[2]).multiplyScalar(dim); G.uFogP.value.set(m.den * (1 + rain * 0.9), 0.028, 0, 0.96); G.uWet.value = damp(G.uWet.value, rain > 0.05 ? 1 : 0, rain > 0.05 ? 0.35 : 0.05, now ? 99 : dt); G.uWind.value.set(0.82, 0.57, m.wind)
    G.uGreen.value = v.mood.green; G.uBloom.value.set(v.mood.bloom[0], v.mood.bloom[1], v.mood.bloom[2], 14); U.uHush.value = hu; this.r.toneMappingExposure = m.ex
  }
  private ringI = 0; private ringT = [9, 9, 9, 9]
  update(v: View, dt: number) {
    // Multiple renders can share one simulation pose. Count distinct poses only.
    if(this.poseTime!==v.time){this.poseTime=v.time;this.odd++}
    const c = v.cam, cam = this.cam; G.uTime.value = (G.uTime.value + dt) % 3600; this.applyMood(v, dt)
    const sh = c.shake, t = G.uTime.value; cam.position.set(c.x + Math.sin(t * 41) * sh * 0.03, c.y + Math.sin(t * 53) * sh * 0.03, c.z); cam.lookAt(c.tx, c.ty, c.tz); if (Math.abs(cam.fov - c.fov) > 0.01) { cam.fov = c.fov; cam.updateProjectionMatrix() } cam.updateMatrixWorld()
    cam.getWorldDirection(tmp); let dx = tmp.x, dz = tmp.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const cx = c.x, cz = c.z
    // ---- 象
    const hd = Math.hypot(v.me.el.x - cx, v.me.el.z - cz); for (const k of KINDS) { this.herds[k].begin() } let nb = 0, np = 0, n0 = 0; const B = U.uBody.value, P = G.uPush.value
    for (const a of v.actors) { if (!a.on) continue; const e = a.el, x = e.x - cx, z = e.z - cz, d = Math.hypot(x, z), rad = 2.6 * a.S; if (d < 60 && nb < B.length) { const y = Math.max(0, 1 - Math.max(0, e.y - ground(e.x, e.z))); B[nb++].set(e.x, e.z, 1.75 * a.S, 0.50 * y) } if (d < 45 && np < P.length) P[np++].set(e.x, e.y, e.z, Math.max(0.42, 1.25 * a.S))
      const lim=d*.43-rad
      if(a!==v.me && (a.fade===1 || d>150 || d>rad+3 && x*dx+z*dz<lim))continue; const H = this.herds[a.kind]; if (H.count >= H.cap) continue; const q = d / a.S; H.elephant(e, a===v.me || q<6.5 && n0++<1 ? 0 : q<14 ? 1 : 2, a.wet,a.tint,a.id,a.fade) }
    for (const k of KINDS) this.herds[k].end(); U.uBodyN.value=nb; eye.uPushN.value = np
    this.beasts(v, dt, cx, cz, dx, dz)
    // ---- 會動的東西
    const D = this.flora.dyn; D.length = 0; for (const p of v.props) if (p.on) D.push({ kind: p.kind === 'fruit' ? 'twig' : p.kind, x: p.x, y: p.y, z: p.z, S: p.S, yaw: p.yaw, lean: p.kind === 'snag' ? p.lean * 1.5 : 0, dir: p.yaw })
    // ---- 大地、草、樹
    if (v.dirty) patchLand(v.dirty[0], v.dirty[1], v.dirty[2], v.dirty[3])
    const me = v.me.el; this.terrain.update(cx + dx * 12, cz + dz * 12); this.grass.update(cam, cx, cz, dx, dz, v.me.S < 0.5 ? 1 : v.me.S < 0.8 ? 0.75 : 0.5); eye.uEyeA.value.set(cx, c.y, cz); eye.uEyeB.value.set(me.x, me.y + 0.55 * me.H * v.me.S, me.z); this.flora.update(cx, cz, dx, dz, this.first); this.water.setWells(v.wells)
    // ---- 特效
    for (const e of v.fx) { if (e.k === 'rumble') { const i = this.ringI++ & 3; U.uRing.value[i].set(e.x, e.z, 0, 1); this.ringT[i] = 0 } else if (e.k === 'ripple') this.water.ripple(e.x, e.z, e.p); else { this.puffs.spawn(e); if (e.k === 'splash' && depthAt(e.x, e.z, v.wells) > 0) this.water.ripple(e.x, e.z, e.p) } }
    for (let i = 0; i < 4; i++) { const q = this.ringT[i] += dt, u = U.uRing.value[i]; u.z = q * 5.5; u.w = Math.max(0, 1 - q / 2.6) * 0.9 }
    const lum = (G.uSunC.value.x * G.uSunDir.value.y + G.uAmb.value[2].x) * 0.32; this.puffs.guide(v.guide, v.guide.target ? Math.hypot(v.guide.target.x - me.x, v.guide.target.z - me.z) : 9, v.mode === 'play' && !v.acting); this.puffs.update(dt, v.mood.rain, cam, lum); this.sky.update(dt)
    // ---- 影子：跟著主角，只算看得到的一塊
    const R = clamp(9 + v.me.S * 15 + Math.max(0, c.y - me.y - 2) * 1.2, 12, 34), fx = me.x + dx * R * 0.45, fz = me.z + dz * R * 0.45, sc = this.sun.shadow.camera, step = (R * 2) / this.sun.shadow.mapSize.x * 4; if (Math.abs(sc.right - R) > 0.6 || this.first) { sc.left = sc.bottom = -R; sc.right = sc.top = R; sc.near = 1; sc.far = 130; sc.updateProjectionMatrix() }
    this.sun.target.position.set(Math.round(fx / step) * step, Math.round(me.y / step) * step, Math.round(fz / step) * step); this.sun.position.copy(this.sun.target.position).addScaledVector(G.uSunDir.value, 65); this.sun.updateMatrixWorld(); this.sun.target.updateMatrixWorld()
    this.scans?.update(cx,cz,dx,dz,D.find(p=>p.kind==='snag'),this.first)
    this.scatter.update(cx,cz,dx,dz,v)
    tm2.set(me.x,me.y+me.H*me.S*.68,me.z).applyMatrix4(cam.matrixWorldInverse)
    const target=v.guide.target
    this.post.focus=Math.max(.3,-tm2.z)
    // Keep the whole animal inside the focus band, including a close rear view.
    this.post.focusRadius=me.S*(.96+.85*Math.abs(dx*Math.sin(me.yaw)+dz*Math.cos(me.yaw)))
    const far=target?Math.hypot(target.x-me.x,target.z-me.z):0
    this.post.aperture=lerp(.68,.13,clamp(Math.max((far-6)/18,(hd-6)/10,(c.y-me.y-4)/6)))
    this.post.rain=v.mood.rain
    this.post.heat?.set(clamp((this.m.el-38)/9)*(1-G.uWet.value),t)
    this.first=false
  }
  /** 直接跳到新地點：不要慢慢過渡 */ cut() { this.first = this.fresh = true } private fresh = true
  private poseTime=-1
  private odd = 0
  render(){
    const r=this.r
    if(this.live&&!this.uncap){
      const now=performance.now()
      if(this.mobile&&this.scaling.frame(now))this.post.setScale(this.scaling.scale)
      this.timer.begin(now)
    }
    try{
      if(this.fresh||this.odd>=3){r.shadowMap.needsUpdate=true;this.odd=0}
      const markers=this.puffs.markers.children.some(o=>o.visible)
      this.fresh=false;r.info.reset();this.post.render(this.s,this.cam,markers)
      if(markers){
        this.puffs.guideDepth.value=this.post.target.depthTexture
        const rt=this.post.target
        this.puffs.viewport.value.set(this.canvas.width*rt.width/rt.viewport.z,this.canvas.height*rt.height/rt.viewport.w)
        r.autoClear=false;r.render(this.puffs.markers,this.cam);r.autoClear=true
      }
    }finally{r.autoClear=true;this.timer.end()}
  }
  /** 世界 → 畫面像素；在鏡頭後面回傳 false */
  project(x: number, y: number, z: number, o: { x: number; y: number }) { tmp.set(x, y, z).applyMatrix4(this.cam.matrixWorldInverse); const front = tmp.z < -0.05; tmp.applyMatrix4(this.cam.projectionMatrix); o.x = (tmp.x * 0.5 + 0.5) * this.W; o.y = (-tmp.y * 0.5 + 0.5) * this.Hh; return front }
  /** 畫面點 → 地面 */
  ray(px: number, py: number): { x: number; z: number } | null { ndc.set((px / this.W) * 2 - 1, -(py / this.Hh) * 2 + 1); ray.setFromCamera(ndc, this.cam); const o = ray.ray.origin, d = ray.ray.direction; for (let t = 0.3, s = 0.3; t < 160; t += s, s *= 1.06) { const x = o.x + d.x * t, z = o.z + d.z * t; if (o.y + d.y * t < ground(x, z)) return { x, z } } return null }
  stats() { const i = this.r.info; const {viewport:{z:width,w:height},samples,texture}=this.post.target,q=QUALITY[this.tierN]
    return {quality:q.name,q:q.name,tier:this.tierN,width,height,px:width+'x'+height,canvas:[this.canvas.width,this.canvas.height],res:Math.min(q.pr,this.dpr)*this.scaling.scale,scale:this.scaling.scale,packedHDR:texture.type===THREE.UnsignedInt101111Type,samples,hdr:this.post.hdr,gpuMs:this.timer.ms,prepared:this.live,scans:!!this.scans,calls: i.render.calls, tris: i.render.triangles, programs: i.programs?.length ?? 0, textures: i.memory.textures, dpr: this.r.getPixelRatio() } }
}
