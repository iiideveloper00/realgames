import * as T from 'three'
import {V,clamp,rng,tau} from '../core/math'
import type {Game} from '../sim/level'
import type {Walker} from '../sim/walker'
import {look} from './look'
import {clock,mud} from './mudmat'

const dummy=new T.Object3D()
const random=rng(632)
const pos=new V()
function stamp(mesh:T.InstancedMesh,index:number,p:V,x:number,y=x,z=x) {
  dummy.position.set(p.x,p.y,p.z)
  dummy.scale.set(x,y,z)
  dummy.updateMatrix()
  mesh.setMatrixAt(index,dummy.matrix)
}
// One stable orientation per particle. Use an analytic distance to the
// emitter surface so the lower edge fades before the depth test cuts it off.
export const moteVertex=`
  varying vec3 eddy;
  void spinMote(float height){
    float a=float(gl_VertexID)*2.39996;
    eddy=vec3(cos(a),sin(a),height);
  }
`
export const moteFragment=`
  varying vec3 eddy;
  float fluff(){
    vec2 q=gl_PointCoord-.5;
    vec2 p=mat2(eddy.x,eddy.y,-eddy.y,eddy.x)*q;
    p.x+=.064*sin(14.*p.y+eddy.x*3.)+.036*sin(28.*p.y);
    p.y*=1.31+.18*eddy.y;
    float haze=1.-smoothstep(.01,.176,dot(p,p));
    return haze*(1.-smoothstep(.38,.5,length(q)))*smoothstep(-.06,.3,eddy.z-q.y);
  }
`
/** Dust and falling crumbs move entirely in the vertex shader. */
function dust() {
  const geo=new T.BufferGeometry()
  const vertices=[]
  for (let i=0;i<470;i++) vertices.push(random(),random(),random())
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  const obj=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{tick:clock,gap:{value:1}},
    vertexShader:`
      ${moteVertex}
      uniform float tick,gap;
      varying float alpha,stone;
      void main(){
        float t=position.y;
        stone=step(.94,t);
        float h=fract(position.z-tick*(.033+.3*stone));
        float a=position.x*6.283;
        vec3 p=vec3(9.,0.,-19.)+vec3(cos(a),0.,sin(a))*(4.+t*5.)*gap;
        p+=vec3(sin(a+tick*.4),35.*h,h*10.);
        spinMote(p.y);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((38.+stone*110.)/max(1.,-mv.z),1.,9.);
        alpha=gap*sin(h*3.14159);
      }`,
    fragmentShader:`
      ${moteFragment}
      varying float alpha,stone;
      void main(){
        float f=fluff();
        gl_FragColor=vec4(mix(vec3(2.,1.4,.7),vec3(.27,.1,.035),stone),f*alpha);
      }`
  }))
  obj.frustumCulled=false
  return obj
}
/** A chewed pellet, never a perfect sphere. */
export function lump(detail:number,rough=.13) {
  const g=new T.IcosahedronGeometry(1,detail)
  const p=g.getAttribute('position')
  for (let i=0;i<p.count;i++) {
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const k=1+rough*(Math.sin(x*3.1+y*1.7)*Math.cos(z*2.6-x)+.6*Math.sin(y*5.3+z*4.1+x*2.2))
    p.setXYZ(i,x*k,y*k,z*k)
  }
  g.computeVertexNormals()
  if (detail>1) for (let i=0;i<p.count;i++) {
    // Smooth shading on an unindexed sphere: the radial direction is enough.
    const n=g.getAttribute('normal'),l=Math.hypot(p.getX(i),p.getY(i),p.getZ(i))
    n.setXYZ(i,p.getX(i)/l,p.getY(i)/l,p.getZ(i)/l)
  }
  return g
}
/** Warm air pouring from a chimney: soft gold puffs that widen and thin out. */
export function steam() {
  const geo=new T.BufferGeometry(),seeds=[]
  const roll=rng(91)
  for (let i=0;i<150;i++) seeds.push(roll(),roll(),roll())
  geo.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
  const o=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{tick:clock,reach:{value:1}},
    vertexShader:`
      ${moteVertex}
      uniform float tick,reach;
      varying float alpha,glow;
      void main(){
        float t=fract(position.x+tick*(.1+.07*position.y));
        float a=position.z*6.283+t*3.;
        float w=.5+t*t*7.5;
        vec3 p=vec3(cos(a)*w*position.y+t*t*7.,t*30.*reach,sin(a)*w*position.y-t*3.);
        spinMote(p.y*.3);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((240.+1900.*t)/max(1.,-mv.z),1.,110.);
        glow=position.y;
        alpha=.1*smoothstep(0.,.12,t)*pow(1.-t,1.6);
      }`,
    fragmentShader:`
      ${moteFragment}
      varying float alpha,glow;
      void main(){
        float d=fluff();
        gl_FragColor=vec4(mix(vec3(1.7,1.1,.55),vec3(1.5,1.3,1.),glow),d*d*alpha);
      }`
  }))
  o.frustumCulled=false
  return o
}
export class Effects {
  group=new T.Group()
  motes=dust()
  powder=new T.Points(new T.BufferGeometry().setAttribute('position',
    new T.Float32BufferAttribute(Array.from({length:3*46},()=>random()),3)),
    new T.ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{age:{value:0},center:{value:new T.Vector3()}},
      vertexShader:`
        ${moteVertex}
      uniform float age;
        uniform vec3 center;
        varying float fade;
        void main(){
          float t=age*(.8+position.z*.4);
          float a=position.x*6.283;
          vec3 p=center+vec3(cos(a),position.y*.9,sin(a))*(.4+t*7.);
          p.y-=3.*t*t;
        spinMote((p.y-center.y+.22)/(.4+2.*t));
          vec4 mv=viewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp((130.+800.*t)/max(1.,-mv.z),1.,64.);
          fade=.24*max(0.,1.-t);
        }`,
      fragmentShader:`
        ${moteFragment}
        varying float fade;
        void main(){
          float w=fluff();
          gl_FragColor=vec4(.83,.44,.19,fade*w*w);
        }`
    }))
  path=new T.InstancedMesh(new T.SphereGeometry(1,6,4),
    new T.MeshBasicMaterial({color:new T.Color(1.9,1.27,.35)}),160)
  cargo=new T.InstancedMesh(lump(3),mud('ball'),13)
  loads=new T.InstancedMesh(lump(0),this.cargo.material,88)
  spark=new T.InstancedMesh(new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial({color:new T.Color(3,1.7,.45)}),24)
  flecks=new T.InstancedMesh(lump(1),mud('ball'),24)
  ring=new T.Mesh(new T.TorusGeometry(1,.029,6,52),
    new T.MeshBasicMaterial({color:0xffdb7b,transparent:true,depthWrite:false}))
  beam=new T.Mesh(new T.CylinderGeometry(8.6,11.5,37,40,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending,
    uniforms:{strength:{value:1}},
    vertexShader:`
      varying vec3 N,E;
      varying float h;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        N=normalMatrix*normal;
        E=-mv.xyz;
        h=uv.y;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec3 N,E;
      varying float h;
      uniform float strength;
      void main(){
        float rim=abs(dot(normalize(N),normalize(E)));
        float density=pow(rim,1.55)*smoothstep(0.,.22,h)*(.55+h*.55);
        gl_FragColor=vec4(.53,.78,1.,${look.shaft}*density*strength);
      }`
  }))
  private dynamic=[this.spark,this.flecks,this.path,this.cargo,this.loads]
  private burstAt=-10
  private origin=new V()
  private normal=new V()
  private up=new T.Vector3(0,0,1)
  constructor() {
    this.beam.position.set(9,18,-14)
    this.beam.rotation.x=.275
    this.group.add(this.loads,this.motes,this.path,this.cargo,this.spark,this.flecks,this.ring,this.beam,this.powder)
    for (const o of this.group.children) o.frustumCulled=false
    this.ring.renderOrder=3
  }
  burst(p:V,time:number) {
    this.origin.copy(p)
    this.burstAt=time
  }
  private ball(a:Walker,i:number,t:number,press:number,scale=1) {
    pos.copy(a.p).add(a.f,4.66*a.size).add(a.n,a.size*(1.04+.11*Math.sin(t*8)-press*.4))
    const s=1.24*a.size*scale
    stamp(this.cargo,i,pos,s*(1+.22*press),s*(1-.56*press),s)
  }
  update(g:Game) {
    this.motes.visible=this.beam.visible=g.level===1 && g.light>0
    this.cargo.material.color.setHex(g.level===2?0x77864c:0xffffff)
    const t=g.time
    const light=clamp(g.light)
    this.beam.scale.set(Math.max(.01,light),1,Math.max(.01,light))
    this.beam.material.uniforms.strength.value=light
    this.motes.material.uniforms.gap.value=light
    dummy.rotation.set(0,0,0)
    const path=g.guide.path
    let count=0
    if (!g.busy) for (let j=0;j<path.length-1 && j<159;j++) {
      const s=.14+.14*(.5+.5*Math.sin(t*6-j*.81))
      pos.copy(path[j]).toward(path[j+1],t*2%1)
      stamp(this.path,count++,pos,s,s,s)
    }
    this.path.count=count
    this.ring.visible=!g.busy
    g.field.grad(g.goal.p,this.normal)
    dummy.position.set(this.normal.x,this.normal.y,this.normal.z)
    this.ring.quaternion.setFromUnitVectors(this.up,dummy.position)
    const q=g.goal.p
    this.ring.position.set(q.x,q.y+.3,q.z)
    this.ring.scale.setScalar(g.goal.r*(.92+.07*Math.sin(t*4)))
    this.ring.material.opacity=.75+.2*Math.cos(t*5)
    count=0
    if (g.carrying) this.ball(g.hero,count++,t,Math.sin(g.acting/.4*Math.PI),
      g.level===1?1:.52+.92*g.mouth/g.capacity)
    for (const a of g.colony.ants) if (a.hauling && count<13) this.ball(a,count++,t,0)
    this.cargo.count=count
    this.loads.count=0
    if (g.level===5) {
      let carried=g.carrying?1:0
      for (const a of g.colony.ants) if (a.hauling && carried++>=13) {
        pos.copy(a.p).add(a.f,4.66*a.size).add(a.n,a.size)
        stamp(this.loads,this.loads.count++,pos,a.size*1.23)
      }
    }
    const age=t-this.burstAt
    this.powder.visible=g.level>=3 && age>=0 && age<1.25
    this.powder.material.uniforms.age.value=age
    this.powder.material.uniforms.center.value.set(this.origin.x,this.origin.y,this.origin.z)
    count=0
    if (age>=0 && age<.76) for (let i=0;i<22;i++) {
      const a=tau*i/22
      pos.set(Math.cos(a)*age*8,age*(7+i%7)-(g.level===3?29:13)*age*age,Math.sin(a)*age*8).add(this.origin)
      const s=(1-age/.76)*(.15+i%4*.06)
      stamp(this.flecks,count,pos,s)
      pos.y+=age*5
      stamp(this.spark,count++,pos,s*.36,s*1.57,s*.36)
    }
    this.spark.count=this.flecks.count=count
    for (const mesh of this.dynamic) {
      if (mesh.count) {
        mesh.instanceMatrix.clearUpdateRanges()
        mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
        mesh.instanceMatrix.needsUpdate=true
      }
    }
  }
}
