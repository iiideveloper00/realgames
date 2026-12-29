import * as T from 'three'
import {V,clamp,rng,tau} from '../core/math'
import {tile} from '../core/ktx'
import {breach,Siege,taste} from '../sim/levels/siege'
import {beyond,mud} from './mudmat'
import {lump} from './fx'

export function skin(color:number,roughness=.66,wet=false) {
  const m=new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide})
  m.customProgramCacheKey=()=>wet?'membrane':'hide'
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{beyond,skinMap:tile('hide'),hideN:tile('hide_n')})
    s.vertexShader='varying vec2 st;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nst=uv;')
    s.fragmentShader='uniform sampler2D skinMap,hideN; varying vec2 st;\n'+s.fragmentShader
      .replace('#include <map_fragment>',`
        vec3 pore=texture2D(hideN,st*2.).xyz-.5;
        float crease=pow(.5+.5*sin(95.*st.y+3.*sin(st.x*8.)+pore.x),8.);
        diffuseColor.rgb*=(.57+texture2D(skinMap,st).rgb)* (1.-crease*.17);
        totalEmissiveRadiance+=diffuseColor.rgb*.17;
      `).replace('#include <normal_fragment_maps>',`
        normal=normalize(normal+.45*pore+vec3(0.,.11*crease,0.));
        // Round the form: skin turning away from the eye falls into shade.
        diffuseColor.rgb*=mix(.3,1.08,pow(abs(dot(normal,normalize(vViewPosition))),1.3));
        ${wet?`
        vec2 cell=fract(st*vec2(42.,64.)+pore.xy*.53)-.5;
        float bud=1.-smoothstep(.06,.3,length(cell));
        normal=normalize(normal+vec3(cell*bud*.85,0.));
        diffuseColor.rgb+=bud*vec3(.084,.035,.024);
        vec3 v=normalize(vViewPosition);
        float glint=pow(max(0.,dot(reflect(-v,normal),normalize(vec3(.3,.65,.6)))),56.);
        totalEmissiveRadiance+=vec3(1.,.8,.65)*(glint+.29*pow(1.-abs(dot(v,normal)),3.));`:''}
      `)
  }
  return m
}
export function oval(group:T.Object3D,m:T.Material,x:number,y:number,z:number,a:number,b:number,c:number) {
  const o=new T.Mesh(new T.SphereGeometry(1,30,20),m)
  o.position.set(x,y,z)
  o.scale.set(a,b,c)
  o.receiveShadow=true
  group.add(o)
  return o
}
function sheet(n:number,w:number,mat:T.Material) {
  const geom=new T.PlaneGeometry(1,1,w,n)
  const o=new T.Mesh(geom,mat)
  o.frustumCulled=false
  o.receiveShadow=true
  return o
}
const random=rng(590),p=new V(),next=new V(),stamp=new T.Object3D()
export class Aardvark {
  group=new T.Group()
  muzzle=new T.Group()
  eye=new T.Group()
  pores:T.Mesh[]=[]
  nails:T.Mesh[]=[]
  tongue=sheet(60,16,skin(0xa35a55,.24,true))
  trail=sheet(60,4,new T.MeshStandardMaterial({color:0x521f16,roughness:.09,transparent:true,
    opacity:.56,depthWrite:false,side:T.DoubleSide}))
  rubble=new T.InstancedMesh(lump(1),mud('stone'),54)
  constructor() {
    const hide=skin(0xa87f6c),lip=skin(0x723937,.27,true),dark=skin(0x291317,.24)
    const nose=sheet(54,36,hide),v=nose.geometry.attributes.position
    const hair:number[]=[]
    for (let i=0;i<=54;i++) for (let j=0;j<=36;j++) {
      const u=i/54,a=j*tau/36
      const fold=Math.sin(73*u+2*Math.sin(3*a)+.7*Math.cos(9*a))
      const r=(5.4+9*(1-u)**2+1.1*Math.sin(u*10)+1.6*Math.exp(-((u-.91)**2)*290))*
        (1+.036*fold+.06*Math.sin(3*a-u*8)+.025*Math.sin(8*a))*Math.sqrt(clamp((1-u)*15))
      const x=r*Math.cos(a),y=.76*r*Math.sin(a)+2*(1-u)**2+.46*Math.cos(a*2),z=32*u-26
      v.setXYZ(i*37+j,x,y,z)
      if (u>.96 || random()>.62) continue
      const l=.4+random()**2*2.6
      hair.push(x,y,z,x+.06,y+.035,z+.04,x+Math.cos(a)*l,y+Math.sin(a)*l,z-l*1.5)
    }
    nose.geometry.computeVertexNormals()
    const bristles=new T.BufferGeometry()
    bristles.setAttribute('position',new T.Float32BufferAttribute(hair,3))
    bristles.computeVertexNormals()
    this.muzzle.add(nose,new T.Mesh(bristles,skin(0x51332a)))
    for (const sign of [-1,1]) {
      // Slit nostrils tucked under a soft, folded rim, never round like eyes.
      const rim=oval(this.muzzle,hide,sign*2.5,-.3,4.3,2.5,3.5,2.1)
      rim.rotation.z=.42*sign
      this.pores.push(oval(this.muzzle,dark,sign*2.75,-.75,5.95,.95,2.35,.62))
      oval(this.muzzle,dark,sign*12,17,-24,5,18,2.4).rotation.z=-sign*.43
    }
    const nail=skin(0xa17e60,.42)
    for (let i=0;i<3;i++) {
      const claw=sheet(16,12,nail),v=claw.geometry.attributes.position
      for (let k=0;k<v.count;k++) {
        const u=Math.floor(k/13)/16,a=k%13*tau/12,r=1-u**2
        v.setXYZ(k,2.2*r*Math.cos(a),1.36*r*Math.sin(a)-7*u*u,13*u)
      }
      claw.geometry.computeVertexNormals()
      claw.position.set((i-1)*4.1,8,-8)
      this.nails.push(claw)
      this.muzzle.add(claw)
    }
    oval(this.eye,hide,0,0,-4,12,10,4)
    oval(this.eye,lip,0,0,-1.1,6.7,5,2.5)
    oval(this.eye,skin(0x713c19,.14,true),0,0,0,5.1,4,2)
    oval(this.eye,dark,0,0,1.37,2.5,3,1.04)
    const gloss=new T.MeshBasicMaterial({color:new T.Color(3,2.4,1.7)})
    oval(this.eye,gloss,-.82,1.18,2.27,.68,.42,.17)
    oval(this.eye,gloss,.44,.7,2.39,.17,.17,.09)
    this.trail.material.onBeforeCompile=s=>{s.uniforms.beyond=beyond}
    this.rubble.frustumCulled=false
    this.group.add(this.muzzle,this.eye,this.rubble,this.tongue,this.trail)
  }
  update(g:Siege) {
    const j=g.round,b=breach(j),t=g.time,age=g.age,f=g.finish
    this.muzzle.visible=!f && age>=2.38 && age<12 && (!g.carrying || g.delay>0)
    this.muzzle.position.set(b.x+Math.sin(4*t),b.y+2+.55*Math.sin(6*t),b.z+1.5-15*clamp((age-8)/3))
    this.muzzle.scale.setScalar(1.42)
    this.muzzle.rotation.y=.19*Math.sin(t*3)
    this.pores.forEach((o,i)=>{o.scale.x=.95+.3*Math.sin(t*9);o.rotation.z=(i?1:-1)*.5})
    this.nails.forEach((o,i)=>o.rotation.x=.62*Math.sin(t*9+i*.33))
    this.eye.visible=!!f && f<3
    this.eye.position.set(b.x+Math.sin(f*3)*.6,b.y+3,b.z+3-8*clamp(f-2.1))
    this.eye.scale.y=1-.98*Math.exp(-(((f-1.72)/.13)**2))
    this.rubble.count=age<3.5?54:0
    for (let i=0;i<this.rubble.count;i++) {
      const k=clamp((age-i*.042)*1.35),s=(.4+(i*.618%1)**2*1.9)*(1-k)
      const ring=Math.sqrt(i/54)*8.6
      const x=j===2?(i%2?7:-7)+Math.sin(i*7)*1.7:ring*Math.cos(i*2.4)
      stamp.position.set(b.x+x,b.y+ring*.9*Math.sin(i*2.4)+(j===1?17:2)-(j===1?31:18)*k*k,b.z+2+12*k)
      stamp.scale.set(s,s*.7,s*.84)
      stamp.rotation.set(i*k,5*k,i*3)
      stamp.updateMatrix()
      this.rubble.setMatrixAt(i,stamp.matrix)
    }
    if (this.rubble.count) this.rubble.instanceMatrix.needsUpdate=true
    this.tongue.visible=g.tongue>0
    this.trail.visible=age>=3 && !f && (!g.carrying || g.delay>0)
    if (!this.trail.visible) return
    this.trail.material.opacity=.33+.25*clamp((age-3)*2)+.06*Math.sin(t*5)
    for (const o of [this.tongue,this.trail]) {
      if (!o.visible) continue
      const film=o===this.trail,w=film?4:16,v=o.geometry.attributes.position
      for (let i=0;i<=60;i++) {
        const u=i/60,l=u*(film?1:g.tongue)
        taste(j,t,l,p)
        taste(j,t,l+.002,next).add(p,-1)
        const length=Math.hypot(next.x,next.z)||1
        const width=(3.5-1.5*u+.28*Math.sin(23*l+t*4)+.5*Math.exp(-((u-.94)**2)*300))*Math.sqrt(clamp(14*(1-u)))
        for (let k=0;k<=w;k++) {
          const a=k*tau/w,d=width*(film?(k/2-1)*1.32:Math.cos(a))
          const x=p.x-d*next.z/length,z=p.z+d*next.x/length
          const y=film?.18-g.field.at(x,0,z):p.y+width*(.5*Math.sin(a)-.17*Math.max(0,Math.sin(a))*Math.exp(-9*Math.cos(a)**2)+.05*Math.cos(4*a)+.12*Math.sin(15*l+t)*Math.cos(a))
          v.setXYZ(i*(w+1)+k,x,y,z)
        }
      }
      v.needsUpdate=true
      o.geometry.computeVertexNormals()
    }
  }
}
