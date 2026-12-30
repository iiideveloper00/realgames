import * as T from 'three'
import {clamp,V,mix} from '../core/math'
import {Siege,gate,breach,slope} from '../sim/levels/siege'
import {Walker} from '../sim/walker'
import {Batch} from './insects'
import {Aardvark} from './aardvark'
import {lampTints,localLights} from './mudmat'
import {tile} from '../core/ktx'
import {daylight} from './look'

class Guards {
  group=new T.Group()
  private black=new Batch('matabele',2,60)
  private red=new Batch('soldier',1,6)
  private shade=new Batch('patch',0,112)
  private wings=new Batch('alate',3,42)
  private batches=[this.black,this.red,this.shade,this.wings]
  private a:Walker
  private rain=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({
    color:0xcceaff,transparent:true,opacity:.6,depthWrite:false}))
  private feel=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xffce85}))
  constructor(g:Siege) {
    this.a=new Walker(new V(),g.field)
    this.group.add(...this.batches.map(b=>b.mesh),this.rain,this.feel)
    this.rain.geometry.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(720),3))
    this.feel.geometry.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(39),3))
    this.rain.frustumCulled=this.feel.frustumCulled=false
  }
  update(g:Siege) {
    const a=this.a,t=g.time,n=g.count,age=t-g.last
    let index=0
    const place=(b:Batch,x:number,z:number,dx:number,dz:number,size:number)=>{
      a.p.set(x,slope(z),z)
      a.p.y-=g.field.sample(a.p)
      g.field.grad(a.p,a.n)
      a.f.set(dx,0,dz).plane(a.n).unit()
      const individual=Math.sin(index++*17.43)
      a.size=size*(1+.065*individual)
      a.tint=1+.12*individual
      a.phase+=individual*.51
      b.add(a)
      this.shade.add(a)
    }
    this.feel.visible=false
    for (let j=0;j<3;j++) {
      const p=gate(j),stage=n-j*4
      const blocking=stage>0 || stage===0 && !!g.acting
      const seal=stage>=4 && n<13+j
      const relief=n>=13+j
      const u=stage>1?1:blocking?clamp(g.drumming/2.85):0
      if (!g.climbing && n<13 && (j<2 || n>=4)) {
        for (let i=0;i<30;i++) {
          if (j===0 && n>=4) continue
          const row=Math.floor(i/3)
          const queue=clamp((u-.42)*2+Math.max(0,stage-1))
          // They boil at the mouth of the tunnel, lunging, until a head shuts it.
          const lunge=Math.max(0,Math.sin(t*1.7+i*2.3))**3*4*Number(row<3)
          const z=mix(-24-row*3.1+(i%3===1?1.3:0)+lunge,-37-row*1.5+.6*Math.sin(t*8+i),queue)
          const x=p.x+(i%3-1)*mix(5.6,4.2,queue)+Math.sin(t*3+i*1.7)*.9
          a.phase=t*(queue?2:4)+i
          place(this.black,x,z,.35*Math.sin(t*2.1+i*1.9),1,1.28)
        }
      }
      if (!blocking) continue
      const home=relief?clamp((n-13-j)*3+age/2.1):0
      for (const s of [-1,1]) {
        a.phase=36*u+home*18
        const x=p.x+s*(4.3+3*(1-u)),z=mix(-3,-35,u)+home*24
        if (!g.climbing || age<4) place(this.red,x,z,home*(-s*.4),u<.86?-1:1,2.04)
      }
      if (seal && stage===4 && age<1.5) {
        this.feel.visible=true
        const v=this.feel.geometry.attributes.position,h=g.hero.p
        for (let i=0;i<=12;i++) {
          const w=i/12*clamp((1.5-age)*3)
          v.setXYZ(i,mix(p.x-3,h.x,w)+Math.sin(w*3)*1.4,mix(5,h.y+2,w)+1.6*Math.sin(w*3+t*.4),mix(-27,h.z,w))
        }
        v.needsUpdate=true
      }
    }
    this.rain.visible=g.climbing && (n>15 || age>3)
    if (this.rain.visible) {
      for (let i=0;i<42;i++) {
        const z=(t*(3+i%4)+i*23)%74
        a.phase=t*(3+i%4)
        place(this.wings,(i%2?1:-1)*(12+i%6+5*clamp((z-49)/16)),z,Math.sin(i+t)*.13,1,1.04)
      }
      const v=this.rain.geometry.attributes.position
      this.rain.geometry.setDrawRange(0,n===15 && age<4.65?2:v.count)
      for (let i=0;i<120;i++) {
        const first=n===15 && age<4.65
        const x=first?g.hero.p.x:32*Math.sin(321*i),z=first?g.hero.p.z+4:69+12*Math.cos(i*47)
        const y=first?Math.max(.3,25-(age-3)*18):54-(t*34+13*i)%31
        v.setXYZ(i*2,x,y,z)
        v.setXYZ(i*2+1,x+(first?.04:.28),y-1.72,z)
      }
      v.needsUpdate=true
    }
    for (const b of this.batches) b.flush()
  }
  dispose() { for (const b of this.batches) b.mesh.removeFromParent().geometry.dispose() }
}
export class Defence {
  group=new T.Group()
  heat=0
  flash=0
  private predator?:Aardvark
  private guard?:Guards
  private rings=new T.InstancedMesh(new T.TorusGeometry(1,.0055,4,72),
    new T.MeshBasicMaterial({color:new T.Color(1.5,.8,.34),transparent:true,opacity:.34,depthWrite:false}),6)
  private stamp=new T.Object3D()
  private sky?:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>
  constructor(private g:Siege,scene:T.Scene,private sun:T.DirectionalLight) {
    const style=daylight[2]
    scene.fog=new T.FogExp2(style.fog,style.density)
    // Daylight behind the snout reads as sky, not as a hole in the picture.
    scene.background=new T.Color(g.level===5?0xb3d9f2:style.fog)
    scene.userData.open=false
    const hemi=scene.children.find(o=>o instanceof T.HemisphereLight) as T.HemisphereLight
    hemi.color.setHex(style.sky)
    hemi.intensity=style.fill
    sun.color.setHex(style.sun)
    Object.assign(sun.shadow.camera,{left:-41,right:41,top:41,bottom:-41,far:160})
    sun.shadow.camera.updateProjectionMatrix()
    if (g.level===5) {
      this.predator=new Aardvark()
      const photo=tile('pano_gold')
      this.sky=new T.Mesh(new T.PlaneGeometry(220,82),new T.MeshBasicMaterial({map:photo.value,fog:false,color:0xaac6e0}))
      this.sky.material.onBeforeRender=()=>{ this.sky!.material.map=photo.value }
      this.group.add(this.sky)
    } else {
      this.guard=new Guards(g)
      // The rain front itself, seen through the three doors at the top.
      const map=tile('pano_storm').value
      this.sky=new T.Mesh(new T.PlaneGeometry(420,190),new T.MeshBasicMaterial({map,fog:false,side:T.BackSide,color:0xd8d8e8}))
      this.sky.position.set(0,-6,190)
      this.sky.visible=false
      this.group.add(this.sky)
      this.sky.material.onBeforeRender=()=>{ this.sky!.material.map=tile('pano_storm').value }
    }
    this.sky.renderOrder=100
    this.rings.frustumCulled=false
    this.group.add((this.predator??this.guard!).group,this.rings)
    scene.add(this.group)
  }
  get wide() { return this.g.level===6 && this.g.finish?this.g.finish:-1 }
  update(scene:T.Scene) {
    const g=this.g,h=g.hero.p,t=g.time,b=g.level===5?breach(g.round):g.goal.p
    this.predator?.update(g)
    this.guard?.update(g)
    const lamp=localLights.value
    for (const tint of lampTints.value) tint.set(1,.68,.38)
    if (g.level===6 && g.count>=12 && g.count<15) {
      const p=gate(g.count-12)
      lampTints.value[0].set(1,.83,.48)
      lamp[1].set(p.x,p.y,p.z+4,24)
    }
    const glare=g.level===5 && g.age>2.4 && !g.finish
    if(glare) lampTints.value[0].set(1,.84,.61)
    if(this.predator) this.sky!.position.set(b.x,b.y-2,b.z-36)
    lamp[0].set(b.x,b.y+4,b.z+4,glare?42-5*Math.max(0,g.repair):19)
    if (g.level!==6 || g.count<12 || g.count>=15) lamp[1].set(h.x,h.y+6,h.z,16)
    lamp[2].set(g.origin.x,3,g.origin.z,Math.max(0,1-g.drumming/3)*24)
    lamp[3].set(h.x,h.y+2,h.z-5,g.carrying?10:0)
    scene.userData.hour=g.climbing?'storm':'nest'
    if (this.sky) this.sky.visible=!!this.predator || g.climbing
    if (g.climbing) {
      lampTints.value[0].set(.62,.78,1)
      lamp[2].set(0,35,73,31)
      lampTints.value[2].set(.52,.68,1)
      ;(scene.background as T.Color).setHex(0x5d5a83)
    }
    this.sun.target.position.set(h.x,h.y,h.z)
    this.sun.position.set(b.x,b.y+14,b.z+(g.climbing?58:-56))
    this.sun.intensity=glare?8:3.2
    this.rings.count=0
    for (let i=0;i<3;i++) {
      const u=g.drumming-i*.31
      if (u<0 || u>3) continue
      const o=this.stamp
      o.scale.setScalar(30*u)
      o.rotation.x=-Math.PI/2
      o.position.set(g.origin.x,.55,g.origin.z)
      o.updateMatrix()
      this.rings.setMatrixAt(this.rings.count++,o.matrix)
    }
    if (this.rings.count) this.rings.instanceMatrix.needsUpdate=true
  }
  camera(cam:T.PerspectiveCamera) {
    const g=this.g,t=g.time-g.last,h=g.hero.p
    if (this.predator) {
      const p=breach(g.round),s=g.round===1?-1:1
      if (g.finish) {
        const u=clamp((g.finish-2.7)/1.6)
        cam.position.set(p.x+4*u,p.y+3+5*u,p.z+17+20*u)
        cam.lookAt(p.x,p.y+3-7*u,p.z+11*u)
      } else if (g.preview==='tongue') {
        cam.position.set(p.x-14*s,11,p.z+33)
        cam.lookAt(p.x+14*s,6,p.z+13)
      } else if (g.opening) {
        cam.position.set(p.x+8*s,13,p.z+29)
        cam.lookAt(p.x,p.y,p.z)
      } else if (g.repair<0 || g.delay || g.preview) {
        const x=mix(h.x,p.x,.33)
        cam.position.set(x+s*17,12,15)
        cam.lookAt(x-s*14,4.5,-5)
      } else return
    } else if (g.preview==='plug' || g.delay && (g.count<=12 || t<2)) {
      const p=gate(g.count>12?g.count-13:Math.floor((g.count-1)/4))
      const close=g.count<=12 && g.count%4===0 && t<1.6
      cam.position.set(p.x+(close?6:2),close?5:10,close?-12:-3)
      cam.lookAt(p.x,3,close?-22:-28)
    } else return
    cam.up.set(0,1,0)
    cam.updateMatrixWorld()
  }
  dispose() {
    this.guard?.dispose()
    this.group.removeFromParent()
    this.group.traverse(o=>{
      if (o instanceof T.InstancedMesh) o.dispose()
      if (o instanceof T.Mesh || o instanceof T.Line) {
        o.geometry.dispose()
        o.material.dispose()
      }
    })
  }
}
