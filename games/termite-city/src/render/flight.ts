import {models,batch} from './scenery'
import * as T from 'three'
import {clamp,mix,rng,V} from '../core/math'
import {Walker} from '../sim/walker'
import {Field} from '../sim/field'
import {anatomy} from './anatomy'
import {Batch,wing} from './insects'
import {tile} from '../core/ktx'
import {mud} from './mudmat'

/** A single indexed stream. The first thirty carry full jointed bodies,
 * the distant ones only a dark keel and four tapered, translucent sails. */
function flock() {
  const random=rng(795)
  const geo=new T.BufferGeometry()
  const model=anatomy('alate',3)
  const pos:number[]=[],seeds:number[]=[],uv:number[]=[],idx:number[]=[]
  const count=5230
  for (let i=0;i<count;i++) {
    const start=pos.length/3
    const id=i%3,smoke=i>=4630,aloft=i>=30 && i<930
    const launch=smoke?3+random()*9:i<30?i*.154:1.6+Math.pow(random(),.62)*10.6
    const lane=smoke?3+id:id+3*Math.floor(random()**2*3)
    const seed=random()
    const add=(x:number,y:number,z:number,wing:number,u:number,v:number)=>{
      pos.push(x,y,z)
      seeds.push(aloft?10+id:smoke?-lane:lane,aloft?-launch:launch,seed,wing)
      uv.push(u,v)
    }
    if (i<30) {
      const a=model.attributes
      for (let j=0;j<a.position.count;j++) add(a.position.getX(j),a.position.getY(j),a.position.getZ(j),
        a.part.getX(j)===4?Math.sign(a.position.getX(j)):0,a.uv.getX(j),a.uv.getY(j))
      for (const j of model.index!.array) idx.push(start+j)
    } else {
      add(-1,0,-3,0,0,0); add(1,0,-3,0,0,0); add(0,0,4,0,0,0)
      idx.push(start,start+1,start+2)
      for (const s of [-1,1]) for (let k=0;k<2;k++) {
        const a=pos.length/3
        add(.2*s,1,.6,s,0,.5)
        add((3.1-k*1.3)*s,1,-6.4-k*2.6,s,1,.25)
        add((1.5-k)*s,1,-7-k*2.6,s,1,.75)
        idx.push(a,a+1,a+2)
      }
    }
  }
  model.dispose()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('seed',new T.Float32BufferAttribute(seeds,4))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const mat=new T.ShaderMaterial({
    uniforms:{age:{value:0},wing,pores:tile('hide_n'),high:{value:58}},
    side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,
    vertexShader:`
      attribute vec4 seed;
      uniform float age,high;
      varying vec3 tint;
      varying vec2 st;
      varying float alpha;
      void main(){
        bool distant=seed.x<0.;
        float lane=abs(seed.x),port=mod(lane,3.)-1.,k=seed.z,span=age-seed.y;
        float t=max(0.,span)*(.82+.39*k);
        float v=1.-exp(-.62*t),a=lane*2.14+t*.92+sin(t*1.31+k)*.35;
        float eddy=sin(71.*k+t*2.)*.55+sin(183.*k+t*.84);
        float width=(.38+1.8*fract(17.7*k))*(.3+.13*t)*(.81+.45*sin(lane+t));
        vec3 p=vec3(port*1.65,high-.42,-.46+port*.34);
        p+=vec3(cos(a)*(1.3+t*1.25)+eddy*width*1.7,.9*eddy*width,sin(a)*(1.+1.1*t)+width*1.8*cos(k*147.))*v;
        // One long river: up, over, and away towards the low sun.
        float far=t*t;
        p+=vec3(-.62*far-1.1*t+2.4*sin(t*.77),5.4*t+(1.7+.5*t)*sin(k*38.+t)*v-.2*far,-t*1.2-.5*far);
        p.y+=2.2*sin(t*.9+lane)*v;
        if(distant){
          p=vec3(port*44.-14.,high*(.55+.08*port),-50.+port*6.)+
            vec3(2.*sin(a)+eddy*width,3.2*t,-t*2.)*v;
        }
        // A preceding wave is already circling on the first frame. The
        // three depth bands drift across the launch plume independently.
        bool circling=lane>=10.;
        if(circling){
          float depth=6.+(lane-10.)*14.+k*9.;
          float angle=seed.y*4.13+k*13.+age*(.22+.16*k);
          p=vec3(depth*(.89*sin(angle)-.16),high+depth*(.025+.39*fract(67.*k)+.07*sin(angle*3.)),
            -depth*(.82+.21*cos(angle)));
        }
        float beat=sin(age*(27.+k*9.)+k*123.);
        vec3 b=position;
        float sail=abs(seed.w);
        b.x+=seed.w*(1.5+beat);
        b.y+=sail*(abs(b.x)*beat+1.5);
        b.yz=mat2(.74,.67,-.67,.74)*b.yz;
        b.z=-b.z;
        float size=circling?.054+.041*fract(36.*k):distant?.067:(.03+.022*k)*(.8+.34*t);
        float shine=pow(max(.0,dot(normal,normalize(vec3(.25,.78,.56)))),16.);
        vec3 body=vec3(.043,.016,.012)+vec3(.25,.19,.15)*shine;
        // Wings flash gold only for the instant they face the sun.
        float flare=pow(.5+.5*beat,5.);
        tint=mix(body,mix(vec3(.42,.25,.17),vec3(2.7,1.18,.24),flare),sail);
        st=uv;
        alpha=step(0.,span)*mix(.95,.32+.48*flare,sail)*(circling?1.:1.-smoothstep(11.,15.,t));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p+size*b,1.);
        if(span<0.) gl_Position=vec4(2.,2.,2.,1.);
      }`,
    fragmentShader:`
      uniform sampler2D wing,pores;
      varying vec3 tint;
      varying vec2 st;
      varying float alpha;
      void main(){
        float edge=1.-smoothstep(.0,.17,min(st.y,1.-st.y));
        vec3 color=tint*(.7+.27*texture2D(wing,st).rgb+edge*.3);
        color*=.86+.28*texture2D(pores,st*6.).x;
        gl_FragColor=vec4(color,alpha);
      }`
  })
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false
  mesh.renderOrder=4
  return mesh
}
export class Flight {
  group=new T.Group()
  private cloud=flock()
  private worker=new Batch('worker',1,1)
  private patch=new Batch('patch',0,1)
  private hero=new Walker(new V(),new Field())
  private distant=new T.InstancedMesh(new T.CylinderGeometry(.07,1,1,23,13),mud('spire'),3)
  private flakes=new T.InstancedMesh(new T.SphereGeometry(1,10,5),new T.MeshStandardMaterial({
    color:0xffdf9a,emissive:0x634521,transparent:true,opacity:.69,roughness:.24,
    map:this.cloud.material.uniforms.wing.value}),6)
  private stamp=new T.Object3D()
  constructor() {
    const v=this.distant.geometry.attributes.position
    for (let i=0;i<v.count;i++) {
      const a=Math.atan2(v.getX(i),v.getZ(i))
      const r=(1+.12*Math.cos(5*a+v.getY(i)*3)+.035*Math.sin(i*8))*(1-.32*(v.getY(i)+.5))
      v.setXYZ(i,v.getX(i)*r,v.getY(i),v.getZ(i)*r)
    }
    this.distant.geometry.computeVertexNormals()
    this.flakes.frustumCulled=this.distant.frustumCulled=false
    this.group.add(this.cloud,this.worker.mesh,this.patch.mesh,this.distant,this.flakes)
  }
  update(t:number,H:number,camera:T.PerspectiveCamera) {
    const o=this.stamp
    this.flakes.material.map=wing.value
    this.cloud.material.uniforms.age.value=t
    this.cloud.material.uniforms.high.value=H
    for (let i=-1;i<=1;i++) {
      const h=H*(.55+.08*i)
      o.position.set(i*44-14,h/2,-50+i*6)
      o.rotation.set(0,i,0)
      o.scale.set(13,h,14)
      o.updateMatrix()
      this.distant.setMatrixAt(i+1,o.matrix)
    }
    this.distant.instanceMatrix.needsUpdate=true
    if(models.size && this.distant.visible) {
      this.distant.visible=false
      const m=batch('sand',3)
      for(let i=-1;i<=1;i++) {
        o.position.set(i*44-14,-.45,-50+i*6)
        o.rotation.set(.03*i,i*2.3,0)
        o.scale.set(14,H*(.55+.08*i)+.45,12)
        o.updateMatrix()
        m.setMatrixAt(i+1,o.matrix)
      }
      this.group.add(m)
    }
    const a=this.hero
    a.size=.119
    a.p.set(0,H+.015,0)
    a.n.set(0,1,.14).unit()
    a.f.set(.17,.24,-1).unit()
    this.worker.add(a,-.48)
    this.patch.add(a)
    this.worker.flush()
    this.patch.flush()
    for (let i=0;i<6;i++) {
      const u=clamp((t-1.8-i*.45)/3.34)
      o.position.set(-.4+i*.43+Math.sin(8*u+i)*(1-u),H+.15+(1-u)*5,1.63+.32*i)
      o.rotation.set((1-u)*8,.7+i+u*5,(1-u)*4)
      o.scale.set(.075,.004,.3)
      o.updateMatrix()
      this.flakes.setMatrixAt(i,o.matrix)
    }
    this.flakes.instanceMatrix.needsUpdate=true
    const u=clamp((t-3.5)/10.5),k=u*u*(3-2*u)
    const d=clamp(t/5)
    camera.position.set(-.7+k*19,H+2.65+d*2.2-k*35,7.4+d*4+k*88)
    camera.lookAt(mix(-.5,-15,k),H+2.12+d*2.25-k*17,-1-k*8)
  }
  dispose() {
    this.group.removeFromParent()
    for(const m of this.group.children) if(m instanceof T.InstancedMesh && m.geometry.userData.packed) m.dispose()
    for (const b of [this.worker,this.patch]) b.mesh.geometry.dispose()
    for (const o of [this.cloud,this.distant,this.flakes]) {
      o.geometry.dispose()
      o.material.dispose()
      if (o instanceof T.InstancedMesh) o.dispose()
    }
  }
}
