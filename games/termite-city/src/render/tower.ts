import * as T from 'three'
import {V,clamp,mix,rng} from '../core/math'
import type {Save} from '../sim/save'
import {Walker} from '../sim/walker'
import {Field} from '../sim/field'
import {CUT,FRONT,place,rooms,tall,Plan} from '../gen/section'
import {Batch} from './insects'
import {mud,rise} from './mudmat'
import {meadow,savanna} from './savanna'
import {Elephant} from './elephant'
import {steam} from './fx'
import {Flight} from './flight'
import {look} from './look'

const view=new T.Vector3()
type Slab={vertices:Float32Array,indices:Uint32Array,id:number,whole?:boolean}
const smooth=(t:number)=>{ t=clamp(t); return t*t*(3-2*t) }
/** The colony sliced like a cake. A worker shapes earth and rooms in one solid. */
export class Tower {
  scene=new T.Scene()
  height=0
  rooms=0
  ready=false
  prepared=false
  /** 0 to 1 after a new slab arrives, for the cross-fade from the poster. */
  shown=0
  request=(plan:Plan)=>{}
  private earth:T.Mesh<T.BufferGeometry>
  /** The uncut mound, its foreground and the giants of the savanna. */
  private mound:T.Mesh<T.BufferGeometry>
  private wings=new T.Group()
  private front=new T.Group()
  private flock?:Flight
  private line=new T.Mesh(new T.TorusGeometry(3.8,.075,5,64),
    new T.MeshBasicMaterial({color:0xffdd86,transparent:true,depthWrite:false}))
  private beast=new Elephant()
  private steam=steam()
  private stature=tall(16)
  private wholeId=-1
  private sky
  private dusk=false
  private termites=new Batch('worker',2,64)
  private queen=new Batch('queen',1,1)
  private king=new Batch('king',2,1)
  private shade=new Batch('patch',0,66)
  private actors:Walker[]=[]
  private lady:Walker
  private lord:Walker
  private built=tall(0)
  private id=0
  private cutId=0
  private key=''
  constructor() {
    this.sky=savanna(this.scene)
    this.line.rotation.x=Math.PI/2
    this.line.visible=false
    this.scene.add(this.line)
    const material=mud('tower')
    this.earth=new T.Mesh(new T.BufferGeometry(),material)
    this.earth.castShadow=this.earth.receiveShadow=true
    this.earth.frustumCulled=false
    this.mound=new T.Mesh(new T.BufferGeometry(),material)
    this.mound.castShadow=this.mound.receiveShadow=true
    this.mound.frustumCulled=false
    meadow(this.front)
    this.front.add(this.mound,this.beast.group,this.steam)
    this.front.visible=false
    this.scene.add(this.wings,this.front)
    this.scene.add(this.earth,this.shade.mesh,this.termites.mesh,this.queen.mesh,this.king.mesh)
    // The same strata carry on past the edges of the modelled slab.
    const wing=(x0:number,x1:number,z:number,y0=-90,y1=.35)=>{
      const g=new T.PlaneGeometry(x1-x0,y1-y0,1,1)
      const data=new Float32Array(g.getAttribute('position').count*4)
      for (let i=0;i<data.length;i+=4) data.set([1,0,0,-1],i)
      g.setAttribute('earth',new T.BufferAttribute(data,4))
      const mesh=new T.Mesh(g,material)
      mesh.position.set((x0+x1)/2,(y0+y1)/2,z)
      mesh.receiveShadow=true
      this.wings.add(mesh)
      return mesh
    }
    wing(58.7,260,0)
    wing(-240,-58.7,FRONT)
    wing(CUT,58.7,0,-90,-29.6)
    wing(-58.7,CUT,FRONT,-90,-29.6)
    const side=wing(0,FRONT,0,-90,-29.6)
    side.rotation.y=Math.PI/2
    side.position.set(CUT,side.position.y,FRONT/2)
    const field=new Field()
    const random=rng(44)
    const walker=(size:number)=>{
      const a=new Walker(new V(),field)
      a.size=size
      a.tint=.9+.2*random()
      a.n.set(0,1,0)
      return a
    }
    for (let i=0;i<64;i++) this.actors.push(walker(.19+.035*random()))
    this.lady=walker(.92)
    this.lord=walker(.27)
    this.lady.f.set(1,0,.12).unit()
    this.lord.f.set(.9,0,-.42).unit()
  }
  /** Ask for a new solid only when something about the city has changed. */
  set(cm:number,rooms:number,bites:Save['bites']) {
    this.height=Math.max(0,cm)
    this.rooms=clamp(rooms,0,6)
    const key=[this.height,this.rooms,bites.length].join()
    if (key===this.key) return
    this.key=key
    this.request({cm:this.height,rooms:this.rooms,bites:bites.slice(-26),id:this.cutId=++this.id})
  }
  /** Prepare the intact mound for an outdoor finale, long before it is seen. */
  flightMode(enabled:boolean) {
    if (enabled && !this.flock) {
      this.flock=new Flight()
      this.front.add(this.flock.group)
      this.sky.storm(1)
    } else if (!enabled && this.flock) {
      this.flock.dispose()
      this.sky.releaseStorm()
      this.flock=undefined
    }
  }
  prepare(cm:number,bites:Save['bites']) {
    this.prepared=false
    this.wholeId=++this.id
    this.stature=tall(cm)
    this.request({cm,rooms:0,bites:bites.slice(-26),id:this.wholeId,whole:true})
  }
  receive(slab:Slab) {
    if (slab.whole) {
      if (slab.id===this.wholeId) { this.dress(this.mound,slab); this.prepared=true }
      return
    }
    if (slab.id!==this.cutId) return
    this.dress(this.earth,slab)
    this.built=tall(this.height)
    this.ready=true
  }
  private dress(mesh:T.Mesh<T.BufferGeometry>,slab:Slab) {
    const g=new T.BufferGeometry()
    const buffer=new T.InterleavedBuffer(slab.vertices,10)
    g.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0))
    g.setAttribute('normal',new T.InterleavedBufferAttribute(buffer,3,3))
    g.setAttribute('earth',new T.InterleavedBufferAttribute(buffer,4,6))
    g.setIndex(new T.BufferAttribute(slab.indices,1))
    mesh.geometry.dispose()
    mesh.geometry=g
  }
  /** Evening after rain: the sun sits low behind the city and the sky fills in. */
  private evening(dusk:boolean) {
    if (this.dusk===dusk) return
    this.dusk=dusk
    this.scene.traverse(o=>{
      if (o instanceof T.DirectionalLight) {
        o.color.setHex(dusk?0xff8d45:0xffdfb0)
        o.intensity=dusk?5.2:3.7
        if (dusk) o.position.set(-62,34,-56)
        else o.position.set(46,62,58)
      } else if (o instanceof T.HemisphereLight) {
        o.color.setHex(dusk?0x8d87c4:0xdfe4f0)
        o.groundColor.setHex(dusk?0x6d4733:0xc98a55)
        o.intensity=dusk?1.25:1.5
      } else if (o instanceof T.LightProbe) o.intensity=dusk?look.bounce*.3:look.bounce
    })
    this.sky.shade(dusk?.34:1)
  }
  /** Swap between the sliced city and the whole mound in its landscape. */
  private stage(whole:boolean) {
    if (this.front.visible===whole) return
    this.front.visible=whole
    this.wings.visible=this.earth.visible=!whole
    for (const b of [this.termites,this.queen,this.king,this.shade]) b.mesh.visible=!whole
    this.sky.dawn.value=-1
  }
  /** Out of the chimney with the hot air, then down to an insect's horizon while
   * something enormous walks by. Or, at sunrise, a slow retreat from the spire. */
  vista(kind:'chimney'|'sunrise'|'flight',t:number,span:number,camera:T.PerspectiveCamera) {
    this.stage(true)
    this.line.visible=false
    this.steam.visible=kind!=='flight'
    if (this.flock) this.flock.group.visible=kind==='flight'
    this.sky.storm(kind==='flight'?1:0)
    this.evening(kind==='flight')
    rise.value.set(1,1)
    const H=this.stature,u=clamp(t/span)
    this.steam.position.set(.4,H-1.5,-.7)
    this.beast.group.visible=kind==='chimney'
    this.steam.material.uniforms.reach.value=kind==='chimney'?1:.45
    camera.up.set(0,1,0)
    if (kind==='flight') {
      this.sky.dawn.value=.6
      this.flock?.update(t,H,camera)
    } else if (kind==='chimney') {
      const e=smooth(u*1.25),a=mix(-.95,.3,e),r=mix(9,50,smooth(u*1.5))
      camera.position.set(Math.sin(a)*r,mix(H+13,6.5,smooth(u*1.35)),Math.cos(a)*r)
      camera.lookAt(view.set(mix(0,3,e),mix(H-2,H*.62+3,e),mix(0,-4,e)))
      this.beast.group.position.set(-40,0,-74)
      this.beast.group.scale.setScalar(.62)
      this.beast.walk(t*.92-1.2)
    } else {
      this.sky.dawn.value=smooth(.15+u)
      const e=smooth(u),a=mix(.62,-.12,e),r=mix(15,66,e)
      camera.position.set(Math.sin(a)*r+e*6,mix(H+3,8,smooth(u*1.2)),Math.cos(a)*r)
      camera.lookAt(view.set(e*9,mix(H-3,H*.55+3,e),-3*e))
    }
    camera.updateMatrixWorld()
  }
  /** The title and win scene use the same cameras, galleries and live workers. */
  update(time:number,camera:T.PerspectiveCamera,progress=1,from=0,waking=false) {
    this.stage(false)
    this.evening(false)
    this.sky.storm(0)
    this.line.visible=waking
    this.line.position.y=tall(from)-.4
    this.line.material.opacity=.75*(1-progress)
    const t=progress*progress*(3-2*progress)
    const live=tall(mix(Math.min(from,this.height),this.height,t))
    const k=live/this.built
    rise.value.set(k,clamp(t*1.4-.4))
    let i=0
    const list=rooms.filter(r=>r.at<=this.rooms).map(r=>place(r,this.height))
    list.forEach((r,j)=>{
      const y=r.y*(r.y>0?k:1)
      const share=Math.min(8,Math.floor(64/list.length),r.w>5?8:4)
      for (let m=0;m<share && i<this.actors.length;m++) {
        const a=this.actors[i++]
        // Ping-pong patrols over the floor bowl, slowing near each end.
        const u=time*(.13+.035*(m%3))+m*1.7+j
        const s=Math.sin(u)*.78,z=((m*.37)%1-.45)*.9
        const e=1-s*s-(z*z)/(.64*r.w*r.w)*4
        const low=y-r.h*Math.sqrt(Math.max(.03,e))*.96
        if (r.side) a.p.set(CUT-1+z*2,low,r.x+s*r.w)
        else a.p.set(r.x+s*r.w,low,-1+z*2)
        const slope=clamp(s*r.h/(r.w*Math.sqrt(Math.max(.12,1-s*s))),-.9,.9)
        a.n.set(r.side?0:-slope,1,r.side?-slope:0).unit()
        const way=Math.sign(Math.cos(u))||1
        a.f.set(r.side?z*.25:way,0,r.side?way:z*.25).plane(a.n).unit()
        a.phase=Math.sin(u)*.78*r.w/a.size
        this.termites.add(a)
        this.shade.add(a)
      }
    })
    const home=rooms[0]
    this.lady.p.set(home.x+1.2,home.y-home.h*.93,-2.1)
    this.lord.p.set(home.x-5.4,home.y-home.h*.58,-.7)
    this.queen.add(this.lady,0,1)
    this.king.add(this.lord)
    this.shade.add(this.lady,0,1)
    this.shade.add(this.lord)
    for (const batch of [this.termites,this.queen,this.king,this.shade]) batch.flush()
    if (this.ready) this.shown=Math.min(1,this.shown+.05)
    const span=Math.max(46,live+27)
    const center=(live-21)*.5
    const offset=span*.2*camera.aspect-6
    camera.position.set(offset+span*.34+Math.sin(time*.18)*1.1,center+span*.2,span*1.1)
    view.set(offset,center,0)
    if (waking) {
      const out=smooth((t-.52)/.48)
      camera.position.lerp(new T.Vector3(6,live+3,14),1-out)
      view.lerp(new T.Vector3(4,live-2,0),1-out)
    }
    camera.up.set(0,1,0)
    camera.lookAt(view)
  }
}
