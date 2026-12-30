import {batch,models,reveal} from './scenery'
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
import {lump,steam} from './fx'
import {Flight} from './flight'
import {crossSection} from './litter'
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
  private dressCut=crossSection(this.wings)
  private colony=new T.Group()
  private summit?:T.InstancedMesh
  private shell?:T.Mesh
  /** Retain the scanned outer flank. Fold its cut edge behind the live
   * section so neither the front nor the return face covers a gallery. */
  addPeak(a:{geometry:T.BufferGeometry,material:T.MeshStandardMaterial}) {
    if(this.shell) return
    const g=a.geometry.clone(),p=g.attributes.position
    for(let i=0;i<p.count;i++) {
      const z=-p.getZ(i),x=-p.getX(i)-.21
      p.setXYZ(i,Math.min(x,-.21+Math.max(0,-z-.04)*1.7),p.getY(i),z)
    }
    g.deleteAttribute('normal')
    g.computeVertexNormals()
    const m=a.material.clone(),compile=a.material.onBeforeCompile
    m.customProgramCacheKey=()=>'section-peak'
    m.onBeforeCompile=(s,r)=>{
      compile.call(m,s,r)
      s.uniforms.scanFade={value:1}
    }
    m.color.setRGB(.83,.64,.48)
    this.shell=new T.Mesh(g,m)
    this.shell.receiveShadow=this.shell.castShadow=true
    this.wings.add(this.shell)
    this.scene.userData.shadowDirty=true
  }
  applyScans() {
    if(!models.size || this.summit) return
    this.addPeak(models.get('peak')!)
    this.dressCut()
    const random=rng(74),d=new T.Object3D(),tint=new T.Color()
    this.front.add(this.colony)
    const contact=new T.InstancedMesh(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),new T.ShaderMaterial({
      transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
      vertexShader:`varying vec2 patchUV; void main(){
        patchUV=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
      fragmentShader:`varying vec2 patchUV;void main(){
        gl_FragColor=vec4(.029,.013,.007,.61*(1.-smoothstep(.03,1.,dot(patchUV,patchUV)+.05*sin(8.*patchUV.x+patchUV.y*4.))));
      }`
    }),45)
    contact.count=0
    this.colony.add(contact)
    for(const id of ['peak','sand','apron','rock','stones','wood'] as const) {
      const mesh=batch(id,({peak:1,sand:3,apron:6,rock:5,stones:22,wood:8})[id])
      if(id==='peak') this.summit=mesh
      mesh.castShadow=id==='peak'||id==='sand'
      for(let i=0;i<mesh.count;i++) {
        const main=id==='peak',shoulder=id==='sand' && !i
        const a=random()*6.283,r=main?0:shoulder?2:17+random()**2*54
        const w=main?18:shoulder?22:(id==='wood'?2:id==='stones'?1.3:4.7)*(.52+1.56*random())
        const h=main?1:shoulder?11:w*(id==='wood'?.3:id==='sand'?1.28:.72)
        d.position.set(Math.sin(a)*r,main?-.1:-.16-h*.14,Math.cos(a)*r)
        d.rotation.set(main?0:random()*.12-.06,random()*6.283,main?0:random()*.12-.06)
        d.scale.set(w,h,w*(id==='wood'?.24:.72+random()*.28))
        d.updateMatrix()
        mesh.setMatrixAt(i,d.matrix)
        mesh.setColorAt(i,tint.setRGB(1,.84,.64).multiplyScalar(.82+.27*random()))
        d.position.y=-.06
        d.rotation.set(0,d.rotation.y,0)
        d.scale.set(w*1.29,1,d.scale.z*1.29)
        d.updateMatrix()
        contact.setMatrixAt(contact.count++,d.matrix)
      }
      this.colony.add(mesh)
    }
  }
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
  private beds=new T.InstancedMesh(lump(1,.19),new T.MeshStandardMaterial({
    color:0xe7ac68,emissive:0x8c4719,roughness:.86
  }),rooms.filter(r=>r.comb).length*15)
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
    meadow(this.front,this.sky.floor)
    this.front.add(this.mound,this.beast.group,this.steam)
    this.front.visible=false
    this.beds.count=0
    this.wings.add(this.beds)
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
    for (let i=0;i<64;i++) this.actors.push(walker(.31+.05*random()))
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
      if (slab.id===this.wholeId) {
        this.dress(this.mound,slab)
        this.scene.userData.shadowDirty=true
        this.prepared=true
      }
      return
    }
    if (slab.id!==this.cutId) return
    this.dress(this.earth,slab)
    this.scene.userData.shadowDirty=true
    // Clusters on the rear slope leave a walking lane along the cut.
    const bud=new T.Object3D()
    this.beds.count=0
    for(const r of rooms) if(r.comb && r.at<=this.rooms) {
      for(let i=0;i<15;i++) {
        const u=(i%5-2)*.24+.05*Math.sin(i*7),tier=Math.floor(i/5)
        const x=r.x+u*r.w,depth=-1-r.w*(.19+.11*tier)
        const y=r.y-r.h*(.81-.17*tier-.6*u*u)
        if(r.side) bud.position.set(CUT+depth,y,x)
        else bud.position.set(x,y,depth)
        const size=r.w*(.12+.035*Math.cos(i*5))
        bud.scale.set(size,size*(.84+.28*Math.sin(i*3.5)),size)
        bud.rotation.y=i*2.4
        bud.updateMatrix()
        this.beds.setMatrixAt(this.beds.count++,bud.matrix)
      }
    }
    this.beds.instanceMatrix.needsUpdate=true
    this.beds.boundingSphere=null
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
    ;(this.scene.fog as T.FogExp2).color.setHex(dusk?0x765339:0xe9bb83)
  }
  /** Swap between the sliced city and the whole mound in its landscape. */
  private stage(whole:boolean) {
    if (this.front.visible===whole && this.scene.userData.whole===whole) return
    this.scene.userData.whole=whole
    this.scene.userData.staticShadows=!whole
    this.scene.userData.shadowDirty=true
    ;(this.scene.fog as T.FogExp2).density=whole?look.horizon*2.14:look.horizon*.72
    for(const light of this.scene.children) {
      if(light instanceof T.DirectionalLight) {
        if(whole) light.position.set(46,62,58)
        else light.position.set(-74,48,32)
      }
      if(light instanceof T.HemisphereLight) light.intensity=whole?1.5:1.05
    }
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
    // Only the elephant casts a moving shadow. Wings and steam do not.
    const hour=kind==='flight'?'dusk':kind==='sunrise'?'dawn':'day'
    if(this.scene.userData.hour!==hour) this.scene.userData.shadowDirty=true
    this.scene.userData.hour=hour
    this.scene.userData.staticShadows=kind!=='chimney'
    if(this.summit) {
      const scale=kind==='flight'?this.stature+.1:this.stature/.9
      if(this.colony.visible!==(reveal.value>=1) || this.summit.scale.y!==scale) this.scene.userData.shadowDirty=true
      this.colony.visible=reveal.value>=1
      this.mound.visible=!this.colony.visible
      this.summit.scale.y=scale
    }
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
    this.scene.userData.hour="day"
    this.evening(false)
    this.stage(false)
    this.sky.storm(0)
    this.line.visible=waking
    this.line.position.y=tall(from)-.4
    this.line.material.opacity=.75*(1-progress)
    const t=progress*progress*(3-2*progress)
    const live=tall(mix(Math.min(from,this.height),this.height,t))
    if(this.shell) {
      this.shell.position.set(-1,-.32,-.35)
      if (this.shell.scale.y!==live*.96+.32) this.scene.userData.shadowDirty=true
      this.shell.scale.set(19,live*.96+.32,17)
    }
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
        const u=time*(.24+.045*(m%3))+m*1.7+j
        const s=Math.sin(u)*.78,z=((m*.37)%1-.45)*.9
        const e=1-s*s-(z*z)/(.64*r.w*r.w)*4
        const low=y-r.h*Math.sqrt(Math.max(.03,e))*.93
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
