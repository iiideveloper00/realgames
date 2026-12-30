import * as T from 'three'
import {rng,V,tau} from '../core/math'
import type {Game} from '../sim/level'
import {models,batch,reveal} from './scenery'
import {tile} from '../core/ktx'
import {beyond} from './mudmat'
import {CUT,FRONT} from '../gen/section'
import {ramp} from '../sim/levels/sites'
import {slope} from '../sim/levels/siege'

const up=new T.Vector3(0,1,0)
const fade=`float nearEye=1.-smoothstep(31.,45.,distance(instanceMatrix[3].xyz,cameraPosition));`

function surface(name:string,close:boolean) {
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,alphaToCoverage:name==='leaf'})
  m.customProgramCacheKey=()=>name+'-'+close
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{beyond,scanFade:reveal,fibre:tile(name),relief:tile(name+'_n')})
    s.vertexShader='uniform float scanFade; varying vec2 localUV;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      ${name!=='leaf'?'transformed*=1.-scanFade;':''}
      localUV=uv+instanceMatrix[3].xz*.21;
      ${close?fade+'transformed*=nearEye;':''}`)
    s.fragmentShader='uniform sampler2D fibre,relief; varying vec2 localUV;\n'+s.fragmentShader
      .replace('#include <map_fragment>',`
        vec3 nr=texture2D(relief,localUV).rgb;
        diffuseColor.rgb*=texture2D(fibre,localUV).rgb;
        ${name==='leaf'?'':'totalEmissiveRadiance+=diffuseColor.rgb*vec3(.18,.13,.09);'}
      `).replace('#include <normal_fragment_maps>',`
        roughnessFactor=nr.b;
        normal=normalize(normal+vec3((nr.xy-.5)*.46,0.));`)
  }
  return m
}

function chip(leaf:boolean) {
  const g=new T.PlaneGeometry(2,2,2,6)
  g.rotateX(-Math.PI/2)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++) {
    const u=p.getX(i),v=p.getZ(i)
    p.setXYZ(i,u*(leaf?.1+.9*Math.sin((v+1)*Math.PI/2):.7+.23*Math.sin(i*11))+.17*Math.sin(v*4),
      .06+.22*u*u+.16*v*v+.12*Math.sin(v*3+u),v)
  }
  g.computeVertexNormals()
  return g
}
function mineral():T.BufferGeometry {
  const g=new T.IcosahedronGeometry(1,0),p=g.attributes.position
  for (let i=0;i<p.count;i++) {
    const k=1+.19*Math.sin(p.getX(i)*4+p.getY(i)*7+p.getZ(i)*14)
    p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)
  }
  g.computeVertexNormals()
  return g
}
const defs=[
  ['pebble','shale',.66,.42,.82],['clod','shale',.52,.46,.56],
  ['twig','wood',.13,.14,1.68],['chip','wood',.36,.34,1.04],['leaflet','leaf',.63,.69,1.25]
] as const
function fallback(id:string):T.BufferGeometry {
  if (id==='twig') return new T.CylinderGeometry(.59,1,2,6).rotateX(Math.PI/2)
  if (id==='chip'||id==='leaflet') return chip(id==='leaflet')
  return mineral()
}
/** Fixed scatter follows each level's walkable surface. No per-frame matrix upload. */
export class Litter {
  group=new T.Group()
  private batches=defs.map(([id,name])=>{
    const mesh=new T.InstancedMesh(fallback(id),surface(name,true),150)
    mesh.name=id
    mesh.receiveShadow=true
    this.group.add(mesh)
    return mesh
  })
  private contact=new T.InstancedMesh(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),
    new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
      vertexShader:`varying vec2 v; void main(){v=uv*2.-1.;${fade}
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*nearEye,1.);}`,
      fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.02,.014,.009,.51*(1.-smoothstep(.015,.94,dot(v,v)+.062*sin(v.x*8.+v.y*3.))));}`
    }),750)
  private prints=new T.InstancedMesh(new T.PlaneGeometry(.24,.54).rotateX(-Math.PI/2),
    new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,
      vertexShader:`varying vec2 v; void main(){v=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v; void main(){
        vec2 p=vec2(v.x+.24*sin(v.y*4.),v.y);
        p.x*=1.12+.38*v.y;
        float d=dot(p,p)+.095*sin(12.*p.x+5.*p.y);
        gl_FragColor=vec4(.063,.026,.011,.49*(1.-smoothstep(.02,.84,d))*(1.-smoothstep(.66,1.,abs(v.x))));
      }`}),36)
  private lastStep=-1
  private slot=0
  constructor(){
    this.group.add(this.packed)
    this.prints.frustumCulled=false
    this.group.add(this.contact,this.prints)
  }
  /** An alternating tripod leaves three stationary depressions per half stride. */
  track(g:Game) {
    if(reveal.value===1 && this.batches[0].visible) {
      for(const m of this.batches) if(m.name!=='leaflet') m.visible=false
    }
    const a=g.hero,step=Math.floor(a.phase/1.65)
    if(step===this.lastStep) return
    this.lastStep=step
    if(!step || a.n.y<.62) return
    right.cross(a.n,a.f).unit()
    const start=this.slot
    for(let k=0;k<3;k++){
      const side=(k+step)%2?1:-1
      tip.copy(a.p).add(a.f,(1-k)*2.26+.19).add(right,(k===1?3:2.42)*side)
      g.field.settle(tip,.032)
      across.set(right.x,right.y,right.z)
      g.field.grad(tip,footNormal)
      vertical.set(footNormal.x,footNormal.y,footNormal.z).normalize()
      along.crossVectors(across,vertical).normalize()
      across.crossVectors(vertical,along)
      mark.makeBasis(across,vertical,along).multiply(turn.makeRotationY(.41*Math.sin(17.4*step+3.9*k)+.23*side))
      mark.setPosition(tip.x,tip.y,tip.z)
      this.prints.setMatrixAt(this.slot++,mark)
    }
    this.prints.count=Math.max(this.prints.count,this.slot)
    this.slot%=36
    const attr=this.prints.instanceMatrix
    attr.clearUpdateRanges()
    attr.addUpdateRange(start*16,48)
    attr.needsUpdate=true
  }
  private packed=new T.Group()
  private scatter(g:Game) {
    for(const m of this.packed.children) (m as T.InstancedMesh).dispose()
    this.packed.clear()
    const random=rng(378+g.level),d=new T.Object3D(),axis=new T.Vector3(),c=new T.Color()
    const f=g.field,top=g.level===4
    for(const id of ['stones','wood','root','large'] as const) {
      if(top && (id==='root'||id==='large')) continue
      const count=id==='stones'?top?29:58:id==='wood'?top?9:23:id==='root'?7:4
      const mesh=batch(id,count)
      mesh.count=0
      this.packed.add(mesh)
      let x=0,z=0,angle=0
      const root=id==='large'||id==='root'
      for(let i=0;i<count*4 && mesh.count<count;i++) {
        if(root || i%3===0) {
          x=random()*82-41
          z=random()*72-36
          angle=random()*12.45
          if(g.level===5) { x*=1.56; z=z*.43+.0014*x*x }
          if(g.level===6) z=z*1.27+28
          if(g.level>=5 && id!=='stones' && mesh.count<(root?2:5) && i<15){
            x=(g.level===5?-44:-30)+(random()<.5?-1:1)*(6+random()*6)
            z=(g.level===5?-11:-12)+random()*9-4
          }
          if(g.level===2 && (root || id==='wood') && mesh.count<3){
            x=-19+random()*16
            z=-15+random()*22
          }
        }
        const px=x+random()*7-3.5,pz=z+random()*7-3.5
        if(top && (Math.hypot(px,pz)<10 || Math.hypot(px,pz)>27)) continue
        const early=g.level===3 && mesh.count<(root?2:6) && i<18
        const p=g.level===3?ramp(early?.27+random()*.67:angle+random()*.12,
          root?30:early?18+random()*11:17+random()*15):
          new V(px,g.level===6?slope(pz)+1:g.level===2?5:1,pz)
        f.settle(p)
        const n=f.grad(p)
        if(n.y<.76 || Math.abs(f.sample(p))>.11 || p.dist(g.hero.p)<4 || p.dist(g.goal.p)<4) continue
        const s=.56+random()**2*.91
        const w=s*(id==='large'?6.7:id==='root'?4.6:id==='wood'?2.48:1.09)
        const h=w*(root?.39:id==='wood'?.32:.92),l=w*(root?.68:id==='wood'?.26:.78)
        axis.set(n.x,n.y,n.z).normalize()
        d.quaternion.setFromUnitVectors(up,axis).multiply(spin.setFromAxisAngle(up,random()*tau))
        d.position.set(p.x,p.y,p.z).addScaledVector(axis,-h*(root?.29:.19))
        d.scale.set(w,h,l)
        d.updateMatrix()
        mesh.setMatrixAt(mesh.count,d.matrix)
        mesh.setColorAt(mesh.count++,c.setRGB(1,.85,.68).multiplyScalar(.72+random()*.39))
        d.position.set(p.x,p.y,p.z).addScaledVector(axis,.042)
        d.scale.set(w*1.22,1,l*1.32)
        d.updateMatrix()
        this.contact.setMatrixAt(this.contact.count++,d.matrix)
      }
      mesh.computeBoundingSphere()
    }
  }
  reset(g:Game) {
    this.prints.count=this.slot=0
    this.lastStep=Math.floor(g.hero.phase/1.65)
    const random=rng(810+g.level),d=new T.Object3D(),c=new T.Color(),axis=new T.Vector3()
    const f=g.field
    this.contact.count=0
    if(models.size) this.scatter(g)
    this.batches.forEach((mesh,j)=>{
      mesh.visible=reveal.value<1 || j===4
      if(!mesh.visible) return
      const [id,,w,h,l]=defs[j]
      mesh.count=0
      for(let i=0;i<[150,138,73,94,41][j];i++){
        let x=random()*84-42,z=random()*78-39
        if(g.level===5) {x*=1.62;z=z*.43+.0014*x*x}
        if(g.level===6) z=z*1.17+29
        const p=g.level===3?ramp(random()*12.5,17+random()*15):
          new V(x,g.level===6?slope(z)+1:g.level===2?5:1,z)
        if (g.level===4 && (Math.hypot(x,z)<9||Math.hypot(x,z)>26)) continue
        f.settle(p)
        const n=f.grad(p)
        if(n.y<.7 || Math.abs(f.sample(p))>.1) continue
        const size=.32+random()**2*1.26
        d.position.set(p.x,p.y+.04,p.z)
        d.quaternion.setFromUnitVectors(up,axis.set(n.x,n.y,n.z)).multiply(spin.setFromAxisAngle(up,random()*tau))
        d.scale.set(w*size,h*size,l*size)
        d.updateMatrix()
        mesh.setMatrixAt(mesh.count,d.matrix)
        mesh.setColorAt(mesh.count++,c.setHex(j===1?0x995f3c:j===4?0xb6af74:0xffffff).multiplyScalar(.46+random()*.82))
        d.scale.set((w*1.45+.1)*size,1,l*size*1.29)
        d.updateMatrix()
        if(!models.size || j===4) this.contact.setMatrixAt(this.contact.count++,d.matrix)
      }
    })
    for(const m of [...this.batches,this.contact]){
      m.instanceMatrix.needsUpdate=true
      if(m.instanceColor) m.instanceColor.needsUpdate=true
      m.computeBoundingSphere()
    }
  }
}
const turn=new T.Matrix4(),footNormal=new V()
const spin=new T.Quaternion(),mark=new T.Matrix4(),tip=new V(),right=new V()
const across=new T.Vector3(),vertical=new T.Vector3(),along=new T.Vector3()
/** Unit tapered root with a crooked silhouette, buried in the cut face. */
function root():T.BufferGeometry {
  const g=new T.CylinderGeometry(.19,.016,1,7,14)
  const p=g.attributes.position
  for (let i=0;i<p.count;i++) {
    const t=.5-p.getY(i)
    p.setXYZ(i,p.getX(i)+.28*Math.sin(t*7)+.09*Math.sin(t*19),-t,p.getZ(i)+.048*Math.sin(t*17))
  }
  g.computeVertexNormals()
  return g
}
export function crossSection(parent:T.Group) {
  const random=rng(417),d=new T.Object3D(),c=new T.Color()
  const roots=new T.InstancedMesh(root(),surface('wood',false),75)
  const rock=new T.InstancedMesh(mineral(),surface('shale',false),160)
  roots.count=rock.count=0
  for(const side of [-1,1]){
    const z=side===1?0:FRONT
    for(let j=0;j<6;j++){
      const x=side*(34+random()*33)
      const length=9+random()*19
      for(let k=0;k<6;k++){
        const t=k?.12+k*.115:0
        d.position.set(x+1.8*(.28*Math.sin(t*7)+.09*Math.sin(t*19)),-t*length,z+.025)
        d.scale.set(k?.67:1.8,k?length*(.16+random()*.28):length,k?.53:1.18)
        d.rotation.z=k?(k%2?1:-1)*(.35+.63*random()):0
        d.updateMatrix()
        roots.setMatrixAt(roots.count++,d.matrix)
      }
    }
    for(let j=0;j<80;j++){
      const x=side*(side===1?32+random()*52:-CUT+random()*60)
      const y=-2-random()*32
      const size=.21+random()**3*1.8
      d.position.set(x,y,z-.12*size)
      d.rotation.set(0,random()*tau,.25*Math.sin(x+y))
      d.scale.set(size,size*(.27+.5*random()),size*.36)
      d.updateMatrix()
      rock.setMatrixAt(rock.count,d.matrix)
      rock.setColorAt(rock.count++,c.setScalar(.37+.78*random()))
    }
  }
  parent.add(roots,rock)
  return ()=>{
    if(!models.size || !roots.visible) return
    roots.visible=rock.visible=false
    for(const id of ['root','large','stones'] as const) {
      const mesh=batch(id,id==='stones'?34:6)
      for(let i=0;i<mesh.count;i++){
        const side=i%2?1:-1,stone=id==='stones'
        const size=stone?.42+random()*1.55:4+random()*4
        d.position.set(side*(33+random()*(stone?46:28)),-(stone?2+random()*29:4+random()*12),
          (side===1?0:FRONT)-size*.09)
        d.rotation.set(Math.PI/2,random()*tau,0)
        d.scale.set(size,size*(stone?.46:.27),size*.67)
        d.updateMatrix()
        mesh.setMatrixAt(i,d.matrix)
        mesh.setColorAt(i,c.setScalar(.49+.37*random()))
      }
      parent.add(mesh)
    }
  }
}
