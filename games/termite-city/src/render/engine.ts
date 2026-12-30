import {light} from './environment'
import * as T from 'three'
import {initKtx} from '../core/ktx'
import {look} from './look'
import {beyond} from './mudmat'
import {V,clamp,mix} from '../core/math'
import type {Game} from '../sim/level'
import type {Input} from '../sim/level'

import {Post} from './post'
import {resolution} from '../core/pace'
import {GpuTimer} from './timer'

export function lighting(scene:T.Scene,inside:boolean) {
  const sun=new T.DirectionalLight(inside?0xcde6ff:0xffdfb0,inside?look.sun:3.7)
  sun.castShadow=true
  sun.position.set(inside?9:46,inside?65:62,inside?0:58)
  sun.target.position.set(inside?9:4,0,inside?-19:-4)
  const shadow=sun.shadow
  shadow.mapSize.set(1024,1024)
  const w=inside?32:58
  Object.assign(shadow.camera,{left:-w,right:w,bottom:-w,top:w,near:1,far:inside?118:190})
  shadow.camera.updateProjectionMatrix()
  shadow.bias=-.00045
  shadow.normalBias=inside?.09:.3
  const sky=new T.HemisphereLight(inside?0xc3cede:0xdfe4f0,inside?0x976449:0xc98a55,
    inside?look.ambient:1.5)
  const sh=new T.SphericalHarmonics3()
  sh.coefficients[0].set(1.88,1.62,1.51)
  sh.coefficients[1].set(.21,.26,.34)
  sh.coefficients[3].set(.17,.1,.05)
  scene.userData.open=!inside
  scene.add(sun,sun.target,sky,new T.LightProbe(sh,look.bounce))
  return sun
}
const focus=new V(),line=new V(),dir=new V(),point=new V(),hit=new V()
const target=new T.Vector3()
export class Engine {
  renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
  camera=new T.PerspectiveCamera(look.fov,1,.16,320)
  post=new Post(this.renderer)
  timer=new GpuTimer(this.renderer.getContext() as WebGL2RenderingContext)
  rt=this.post.rt
  pass=this.post.pass
  axis=new V()
  locked=false
  step=0
  width=0
  height=0
  private forward=new V()
  private frame=new V(0,1,0)
  private last?:T.Scene
  private shadowTime=-1
  constructor() {
    const r=this.renderer
    // Keep explicit foreground/background bands, then prefer depth over
    // material id so near chunks reject the more distant cave walls.
    r.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder || a.renderOrder-b.renderOrder ||
      a.z-b.z || a.material.id-b.material.id || a.id-b.id)
    r.shadowMap.enabled=true
    r.shadowMap.type=T.PCFShadowMap
    r.shadowMap.autoUpdate=false
    r.info.autoReset=false
    document.body.prepend(r.domElement)
    initKtx(r)
  }
  size(tier:number) {
    const {width:w,height:h,canvas}=resolution(innerWidth,innerHeight,devicePixelRatio||1,tier)
    const fullW=Math.round(innerWidth*canvas),fullH=Math.round(innerHeight*canvas)
    const resized=this.rt.width!==fullW || this.rt.height!==fullH || canvas!==this.renderer.getPixelRatio()
    if (!resized && this.width===w && this.height===h) return
    this.width=w
    this.height=h
    this.camera.aspect=fullW/fullH
    this.camera.updateProjectionMatrix()
    if (resized) {
      this.renderer.setPixelRatio(canvas)
      this.renderer.setSize(innerWidth,innerHeight,false)
    }
    this.post.resize(w,h,tier,fullW,fullH)
  }
  resetCamera() {
    this.axis.set(0,0,0)
    this.frame.set(0,1,0)
    this.forward.set(0,0,0)
  }
  /** Sweep from thorax to eye. Raise the boom if the low angle is blocked. */
  chase(g:Game,input:Input,dt:number) {
    const h=g.hero
    // Slopes keep a level horizon. Only a real wall or ceiling tips the view over.
    const steep=clamp((.62-h.n.y)/.5)
    dir.set(h.n.x*steep,mix(1,h.n.y,steep),h.n.z*steep).unit()
    const n=this.frame.toward(dir,Math.min(1,dt*5)).unit()
    const cam=this.camera
    const forward=this.forward
    if (!this.locked) {
      dir.copy(g.goal.p).add(h.p,-1).plane(n).unit()
      if (!dir.len()) dir.copy(h.f)
      if (!forward.len() || g.time<.04) forward.copy(dir)
      if (g.build.queue.length || g.finish) dir.copy(h.f)
      this.axis.cross(n,forward).unit()
      const angle=Math.atan2(dir.dot(this.axis),dir.dot(forward))
      const yaw=clamp(angle,-dt*3.7,dt*3.7)
      forward.mul(Math.cos(yaw)).add(this.axis,Math.sin(yaw)).plane(n).unit()
      focus.copy(h.p).add(n,1.55)
      const intro=input.x||input.y||g.moving?0:clamp(1-g.time/2.4)
      const show=g.level!==1?0:g.finish?clamp(g.finish*.9):g.build.queue.length?1:0
      for (let i=0;i<4;i++) {
        const theta=(look.pitch+i*13-show*15)*Math.PI/180
        line.copy(forward).mul(-Math.cos(theta)).add(n,Math.sin(theta)).unit()
        const length=look.distance+intro*3+show*4-g.acting*1.7
        const wall=g.field.raycast(focus,line,length,hit)
        const range=wall?Math.max(1,focus.dist(wall)-.8):length
        point.copy(focus).add(line,range)
        if (range>=12) break
      }
      if (g.level===2 && point.dist(h.p)<9) {
        // A fresh fold can close behind the camera while the colony builds.
        // Look down over it, keeping the current heading as screen up.
        point.copy(h.p).add(forward,-3)
        point.y=h.p.y+16
        focus.copy(h.p)
        n.set(0,1,0)
      }
      if (g.level===1 && (g.build.queue.length || g.finish)) {
        // Pull back for the relay so both the ceiling and the royal chamber fit.
        point.set(-8,10,27)
        focus.set(7,g.finish?19-g.finish*3:20,-9)
      }
      cam.position.set(point.x,point.y,point.z)
      if (g.build.queue.length || g.finish) cam.up.set(0,1,0)
      else {
        cam.up.set(n.x,n.y,n.z)
        focus.add(forward,3+intro*7)
      }
      target.set(focus.x,focus.y,focus.z)
      cam.lookAt(target)
      cam.updateMatrixWorld()
    }
    const m=cam.matrixWorld.elements
    input.right.set(m[0],m[1],m[2])
    input.up.set(m[4],m[5],m[6])
  }
  draw(scene:T.Scene,tier:number,g?:Game) {
    const r=this.renderer
    light(scene)
    r.info.reset()
    // A scene never seen before has no shadow texture to compare against yet.
    const animated=!scene.userData.staticShadows && (!g || g.time!==this.shadowTime)
    r.shadowMap.needsUpdate=scene!==this.last || !!scene.userData.shadowDirty || (this.step++%2===0 && animated)
    if (r.shadowMap.needsUpdate) {
      this.shadowTime=g?.time??-1
      scene.userData.shadowDirty=false
    }
    this.last=scene
    beyond.value=scene.userData.open?1:0
    let z=30,aperture=0
    if (g && !g.busy && !this.locked) {
      const p=g.hero.p,n=g.hero.n
      z=-target.set(p.x+n.x*1.3,p.y+n.y*1.3,p.z+n.z*1.3).applyMatrix4(this.camera.matrixWorldInverse).z
      aperture=g.level===4?.12:g.guide.distance>26 || g.level>=3?.23:.38
    }
    // Three resolves at the end of render(), before the post passes run.
    this.rt.resolveDepthBuffer=this.post.hdr && aperture>0
    this.rt.storeMultisampledDepthBuffer=this.rt.resolveDepthBuffer
    r.setRenderTarget(this.rt)
    r.render(scene,this.camera)
    this.post.finish(this.camera,tier,z,aperture)
  }
}
