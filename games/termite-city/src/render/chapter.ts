import {models,batch} from './scenery'
import * as T from 'three'
import {V,clamp,mix,tau,rng} from '../core/math'
import {Works} from '../sim/levels/works'
import {arc,course,gap,polar,vents,up} from '../sim/levels/sites'
import {daylight} from './look'
import {beyond,bloom,lampTints,localLights,mud,clock} from './mudmat'
import {savanna} from './savanna'
import {Elephant} from './elephant'
import {lump,moteVertex,moteFragment} from './fx'

const dummy=new T.Object3D(),random=rng(431)
function put(mesh:T.InstancedMesh,p:V,r:number,y=r,z=r) {
  dummy.position.set(p.x,p.y,p.z)
  dummy.rotation.set(0,mesh.count*2.4,0)
  dummy.scale.set(r,y,z)
  dummy.updateMatrix()
  mesh.setMatrixAt(mesh.count++,dummy.matrix)
}
function smooth(t:number) { t=clamp(t); return t*t*(3-2*t) }

/** Air travels in slender filaments, then accelerates through an opened vent. */
function air() {
  const geometry=new T.BufferGeometry(),data=[]
  for (let i=0;i<660;i++) data.push(i%60/60,Math.floor(i/60)/11,random())
  geometry.setAttribute('position',new T.Float32BufferAttribute(data,3))
  const o=new T.Points(geometry,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{time:clock,start:{value:0},end:{value:1},rush:{value:0},outdoor:{value:0}},
    vertexShader:`
      ${moteVertex}
      uniform float time,start,end,rush,outdoor;
      varying float opacity;
      void main(){
        float k=position.y*6.283;
        float t=fract(position.x+time*(.18+.54*rush)+position.y*.7);
        float a=mix(start,end,t);
        float drift=sin(8.*t+time+k)*1.4;
        float r=24.+drift+cos(k)*(1.1+3.*rush);
        vec3 p=vec3(r*cos(a),7.1656*a+2.+3.*position.y+drift*.56,r*sin(a));
        if(outdoor>.0){
          p=mix(p,vec3(3.*sin(k+t*5.)+drift,54.*t,3.*cos(k+t*5.)),outdoor);
        }
        spinMote(outdoor>.0?p.y:1.);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((90.+rush*170.+100.*position.z)/max(1.,-mv.z),1.,28.);
        opacity=sin(3.14159*t)*(.24+.32*rush)*(1.-.77*outdoor);
      }`,
    fragmentShader:`
      varying float opacity;
      ${moteFragment}
      void main(){float v=fluff();
        gl_FragColor=vec4(1.5,.76,.16,v*v*opacity);}`
  }))
  o.frustumCulled=false
  return o
}

/** Extend the playable crown down to the distant savanna. Flutes taper
 * from the broad foundation to ridges left by individual mouthfuls. */
function trunk() {
  const g=new T.CylinderGeometry(1,1,1,72,28,true)
  const mat=mud('field')
  const mesh=new T.Mesh(g,mat)
  const height={value:0}
  mesh.userData.height=height
  const compile=mat.onBeforeCompile
  const displace=`
    #include <begin_vertex>
    float t=1.-uv.y;
    float a=uv.x*6.2831853;
    float r=31.6-growth*.12*(1.-t)+32.*t*t+sin(5.*a+2.*t)*(1.4+5.*t)+cos(11.*a-4.*t)*(.8+2.*t)+imprint*20.;
    transformed=vec3(r*sin(a),-10.-(91.+growth)*t,r*cos(a));
  `
  const depth=new T.MeshDepthMaterial()
  mesh.customDepthMaterial=depth
  for (const m of [mat,depth]) {
    m.customProgramCacheKey=()=>m===mat?'crown':'crown-depth'
    m.onBeforeCompile=(s,r)=>{
      if (m===mat) compile.call(mat,s,r)
      s.uniforms.growth=height
      s.vertexShader='attribute float imprint; uniform float growth;\n'+s.vertexShader.replace('#include <begin_vertex>',displace)
    }
  }
  g.setAttribute('imprint',new T.BufferAttribute(new Uint8Array(g.attributes.position.count),1,true))
  g.addEventListener('dispose',()=>depth.dispose())
  const p=g.getAttribute('position')
  const data=new Float32Array(p.count*4)
  for(let i=0;i<p.count;i++) data.set([.94,1,-40,1],i*4)
  g.setAttribute('earth',new T.BufferAttribute(data,4))
  mesh.receiveShadow=mesh.castShadow=true
  mesh.frustumCulled=false
  return mesh
}

/** A rain-worn pinnacle, one unit tall, fluted and leaning a little. */
function spire() {
  const g=new T.CylinderGeometry(1,1,1,18,12,true)
  const p=g.getAttribute('position')
  for (let i=0;i<p.count;i++) {
    const t=p.getY(i)+.5,a=Math.atan2(p.getZ(i),p.getX(i))
    const r=Math.pow(Math.max(0,1-t**1.7),.62)*(.62+.38*(1-t))*(1+.12*Math.sin(3*a+t*5)+.07*Math.sin(7*a-t*9))
    p.setXYZ(i,r*Math.cos(a)+.16*Math.sin(t*4),t,r*Math.sin(a)+.1*t*t)
  }
  g.computeVertexNormals()
  return g
}
export class Chapter {
  group=new T.Group()
  private outside=new T.Scene()
  private sky?:ReturnType<typeof savanna>
  private beast?:Elephant
  private base?:ReturnType<typeof trunk>
  private wind?:ReturnType<typeof air>
  private pile=new T.InstancedMesh(lump(2,.22),mud('ball'),12)
  private line=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
    new T.MeshBasicMaterial({color:new T.Color(2,1.3,.36)}),100)
  private pearls=new T.InstancedMesh(new T.SphereGeometry(1,7,5),
    new T.MeshStandardMaterial({color:0xfffbeb,emissive:daylight.comb,emissiveIntensity:.2,roughness:.21}),144)
  private debris=new T.InstancedMesh(lump(0),mud('stone'),90)
  private buttress=new T.InstancedMesh(spire(),mud('spire'),34)
  private buttressScan?:T.InstancedMesh
  private previous=-1
  private pop:{at:number,p:V,r:number}[]=[]
  private seen=0
  private target=new T.Vector3()
  private saved=new T.Vector3()
  private quakeLast=0
  heat=0
  flash=0
  constructor(private g:Works,scene:T.Scene,private sun:T.DirectionalLight) {
    const style=daylight[g.level]
    scene.fog=new T.FogExp2(style.fog,style.density)
    scene.userData.open=g.level===4
    // Whatever shows through a tunnel mouth is more earth, never paper white.
    scene.background=new T.Color(style.fog)
    const hemi=scene.children.find(o=>o instanceof T.HemisphereLight) as T.HemisphereLight
    hemi.color.setHex(style.sky)
    hemi.intensity=style.fill
    sun.color.setHex(style.sun)
    sun.intensity=style.power
    this.pearls.material.onBeforeCompile=s=>{s.uniforms.beyond=beyond}
    this.pile.castShadow=this.pile.receiveShadow=true
    this.buttress.castShadow=this.buttress.receiveShadow=true
    if (g.level===2) {
      this.pile.material.color.setRGB(1.5,1.62,.72)
      this.line.material.color.setHex(daylight.comb).multiplyScalar(1.75)
    } else {
      this.wind=air()
      this.group.add(this.wind)
      if (g.level===4) {
        this.sky=savanna(this.outside,true)
        if (g.day?.weather===3) this.sky.storm(.78)
        this.beast=new Elephant()
        this.outside.add(this.beast.group)
        this.group.add(this.outside)
        this.base=trunk()
        this.group.add(this.base)
      }
    }
    for (const mesh of [this.pile,this.pearls,this.line,this.debris,this.buttress]) {
      mesh.frustumCulled=false
      this.group.add(mesh)
    }
    scene.add(this.group)
  }
  dispose() {
    this.group.removeFromParent()
    this.sky?.dispose()
    this.group.traverse(o=>{
      if (o instanceof T.InstancedMesh) o.dispose()
      if (o instanceof T.Mesh || o instanceof T.Points) {
        if(!o.geometry.userData.packed) o.geometry.dispose()
        if(!o.material.userData.packed) o.material.dispose()
      }
    })
  }
  private garden(g:Works) {
    bloom.value=g.finish
    const f=g.field
    for (;this.seen<g.blooms.length;this.seen++) {
      const {p,time}=g.blooms[this.seen]
      for(let j=0;j<15;j++) {
        const q=polar(j*2.4,random()*3.7,2+random()*2).add(p)
        this.pop.push({p:q,at:time+.28+j*.092,r:.16+random()**2*.36})
      }
    }
    for (const pearl of this.pop) {
      const age=g.time-pearl.at
      if (age<0) continue
      const q=f.settle(pearl.p.clone(),.16)
      const eat=g.finish?clamp(1-(g.finish-1.3-randomFor(pearl.p)*2)*2):1
      put(this.pearls,q,pearl.r*eat*(smooth(age*5)+.42*Math.sin(10*age)*Math.exp(-age*3)))
    }
    if (!g.finish) for(let i=0;i<51;i++) {
      const p=arc(g.round,i/50)
      f.settle(p.add(up,1.8),.38)
      put(this.line,p,.13+.1*Math.sin(i*.4-g.time*5)**2)
    }
  }
  private ridge(g:Works) {
    this.base!.userData.height.value=g.height
    if (this.previous===g.count) return
    this.previous=g.count
    const imprint=this.base!.geometry.getAttribute('imprint')
    for (let i=0;i<imprint.count;i++) {
      const a=i%73*tau/72,t=Math.floor(i/73)/28
      const h=10+(91+g.height)*t
      let bump=0
      for(const m of g.marks){
        bump+=Math.max(0,Math.cos(a-m.angle)-.9)*25*Math.exp(-(((h-19-m.height*2)/13)**2))
      }
      imprint.setX(i,clamp(bump/20))
    }
    imprint.needsUpdate=true
  }
  private exterior(g:Works) {
    const crown=g.level===4,t=g.time
    const air=this.wind!.material.uniforms
    air.start.value=g.heading-.1
    air.end.value=Math.max(g.heading+.26,Math.min(g.heading+1.9,vents[g.round]??14))
    air.rush.value=clamp(1-(t-g.surge)/2.4)
    air.outdoor.value=crown?1:0
    this.wind!.position.y=crown?0:g.finish*6
    if (!crown && g.finish) {
      air.start.value=11.95
      air.end.value=13.7
      air.rush.value=1
    }
    if (!crown) return
    this.outside.position.y=-100-g.height
    this.sky!.dawn.value=.62
    if (g.day) {
      this.sky!.dawn.value=[.16,-1,.02,.73][g.day.weather]
      this.sky!.overcast.value=g.day.weather===1?.48:0
      this.sky!.storm(g.day.weather===3?.78:0)
    }
    const beast=this.beast!
    beast.group.visible=g.day?g.day.guest%2===0:!!g.quake || g.count>=12 && g.count<15 || g.fixing
    beast.group.position.set(0,0,-111)
    if (beast.group.visible) beast.walk(g.day?(t%36)*.64-10:g.quake?g.quake-2.6:g.count<15?-16+g.count*.78:5+(t-g.surge))
    this.ridge(g)
    if(models.size && !this.buttressScan) {
      this.buttressScan=batch('rock',18)
      // The tall overlapping flutes sit behind the playable rim and trunk.
      this.buttressScan.renderOrder=5
      this.buttressScan.frustumCulled=false
      this.group.add(this.buttressScan)
      this.buttress.visible=false
    }
    const flutes=this.buttressScan??this.buttress
    flutes.count=0
    for (let i=0;i<9;i++) {
      const a=i*2.4
      const s=(g.height/36)*(.65+.32*Math.sin(7*a))
      put(flutes,polar(a,35,-100-g.height),13,92+s*30+8*Math.sin(i*5),13)
      if (s>0) put(flutes,polar(a+.35,28.5,-14),4.6,12+s*15,5)
    }
    if(this.buttressScan) this.buttressScan.instanceMatrix.needsUpdate=true
    if (g.carrying && !g.busy && !g.fixing) {
      // Only the current placement pulses. Keep the remaining outline quiet.
      put(this.line,g.goal.p.clone().add(up,.48),.54+.11*Math.sin(t*6))
      for(let i=g.count%(g.day?5:10)*8+1;i<(g.day?40:80);i++) {
        const q=g.day?g.spot(i/8-g.count%5):course(g.round,i/80)
        g.field.settle(q.add(up,4),.48)
        put(this.line,q,.14)
      }
    }
    if (g.quake) {
      const u=g.quake%1.55
      for (let i=0;i<58;i++) {
        const d=10+i%18,h=Math.max(0,u-d*.012)
        const q=polar(i*2.4,d,3)
        g.field.settle(q)
        q.y+=Math.max(0,h*(9+i%9)-34*h*h)
        put(this.debris,q,.1+i%4*.085)
      }
    }
  }
  update(scene:T.Scene) {
    const g=this.g,style=daylight[g.level]
    const sun=this.sun,p=g.goal.p
    this.pile.count=this.line.count=this.pearls.count=this.buttress.count=this.debris.count=0
    if (g.level!==3) for (let i=0;i<g.stock;i++) {
      const q=polar(i*2.4,Math.sqrt(i)*1.25,1).add(g.source)
      g.field.settle(q)
      q.y+=i<3?1.48:.65
      put(this.pile,q,1.48,1.23,1.33)
    }
    if (g.level===2) this.garden(g)
    else this.exterior(g)
    for (const mesh of [this.line,this.pearls,this.pile,this.buttress,this.debris]) {
      if (mesh.count) {
        mesh.instanceMatrix.clearUpdateRanges()
        mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
        mesh.instanceMatrix.needsUpdate=true
      }
    }
    const lamp=localLights.value
    lamp[0].set(p.x,p.y+6,p.z,g.level===4?12:22)
    for (const tint of lampTints.value) tint.set(1,.68,.38)
    lamp[1].set(g.source.x,g.source.y+4,g.source.z,g.level===2?11:0)
    lamp[2].set(0,0,0,0)
    if (g.level===2) {
      // The garden itself becomes the lamp as the threads take hold.
      lamp[2].set(-3,12,1,18+Math.min(9,g.blooms.length)*3.6+clamp(g.finish)*12)
      lampTints.value[2].set(.4,.72,.86).multiplyScalar(.35+Math.min(9,g.blooms.length)*.075+clamp(g.finish)*.4)
      lamp[0].w=15
    }
    if (g.level===3 && g.lastChip) {
      const q=g.lastChip
      lamp[2].set(q.x,q.y,q.z,12+clamp(1-(g.time-g.chipAt)*.5)*18)
    }
    lamp[3].set(g.hero.p.x,g.hero.p.y+3,g.hero.p.z,g.carrying?9:0)
    const outside=g.level===4
    scene.userData.open=outside
    this.heat=g.level===3 && !g.finish?1-g.round*.31:0
    this.flash=g.level===3?Math.exp(-(((g.finish-1.24)/.2)**2))*1.7:
      g.level===4 && g.finish?Math.exp(-(((g.finish-.95)/.2)**2))*1.2:0
    const fog=scene.fog as T.FogExp2
    if (g.level===3) {
      fog.color.setHex(style.fog).lerp(new T.Color(0xb57d45),g.round/3)
      fog.density=mix(mix(style.density,.0075,g.round/3),.0048,smooth(g.finish))
      sun.color.setHex(style.sun).lerp(new T.Color(daylight.gold),g.round/3)
    }
    if (outside) {
      fog.density=.00265
      scene.userData.hour=g.day?['dawn','day','dusk','storm'][g.day.weather]:'dawn'
      const t=smooth(g.finish/7)
      sun.color.setHex(style.sun).lerp(new T.Color(daylight.morning),t)
      sun.target.position.set(0,g.level===4?-g.height*.5:60,0)
      sun.position.set(-110+125*t,52+t*89,-138)
      if (g.day) {
        sun.color.setHex([0xffcf8b,0xffe9c4,0xff9a58,0xffd9b0][g.day.weather])
        sun.position.set([-100,18,115,-47][g.day.weather],[62,180,39,97][g.day.weather],-114)
      }
      const w=g.finish?196:48
      Object.assign(sun.shadow.camera,{left:-w,right:w,top:w,bottom:-w,far:550})
      sun.shadow.camera.updateProjectionMatrix()
    } else {
      sun.target.position.set(p.x,p.y,p.z)
      sun.position.set(p.x-9,p.y+68,p.z+7)
    }
  }
  /** Seconds spent in the wide outdoor shot, or -1 while still at the nest. */
  get wide() {
    const {level,finish}=this.g
    return level===3 && finish>1.24?finish-1.24:level===4 && !this.g.day && finish>.95?finish-.95:-1
  }
  camera(cam:T.PerspectiveCamera) {
    const g=this.g,t=g.finish
    if (g.quake) {
      if (!this.quakeLast) this.saved.copy(cam.position)
      const u=g.quake,jolt=Math.exp(-5*(u%1.55))
      this.quakeLast=u
      const reveal=smooth(u/.8),breakage=smooth((u-2.94)/.8)
      cam.position.copy(this.saved).lerp(this.target.set(40,23,7),reveal)
        .lerp(this.target.set(-7,18,24),breakage)
      cam.position.y+=1.6*Math.sin(41*u)*jolt
      cam.position.x+=Math.sin(32*u)*jolt
      cam.lookAt(this.target.set(18,-39,-96).lerp(new T.Vector3(gap.x,0,gap.z),breakage))
    } else if (t && g.level===2) {
      cam.position.set(20,24,31)
      cam.lookAt(-3,5,1)
    } else if (t && g.level===3) {
      const e=smooth(t/1.5)
      cam.position.set(21*(1-e),mix(93,131,e),-11*(1-e))
      cam.lookAt(0,107,-20*e)
    } else if (t && g.level===4) {
      const e=smooth(t/1.2)
      cam.position.set(16+e*5,16+e*5,33+e*5)
      cam.lookAt(0,0,-3)
    } else if (g.lift) {
      cam.position.y+=4*Math.sin(Math.PI*g.lift/1.8)
    } else return
    cam.up.set(0,1,0)
    cam.updateMatrixWorld()
  }
}
function randomFor(p:V) { return .5+.5*Math.sin(p.x*3+p.z*5) }
