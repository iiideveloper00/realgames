import * as T from 'three'
import {V,clamp,rng,tau} from '../core/math'
import {tile} from '../core/ktx'
import {breach,Siege,taste,tongueLength} from '../sim/levels/siege'
import {beyond,mud,clock} from './mudmat'
import {lump} from './fx'

export function skin(color:number,roughness=.66,wet=false) {
  const m=new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide})
  m.customProgramCacheKey=()=>wet?'membrane':'hide'
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{beyond,skinMap:tile('hide'),hideN:tile('hide_n')})
    s.vertexShader='varying vec2 st;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nst=uv;')
    s.fragmentShader='uniform sampler2D skinMap,hideN; varying vec2 st;\n'+s.fragmentShader
      .replace('#include <map_fragment>',`
        vec3 nr=texture2D(hideN,st*2.).rgb;
        vec3 pore=vec3(nr.xy-.5,0.);
        float crease=pow(.5+.5*sin(67.*st.y+3.*sin(st.x*8.)+pore.x*3.),8.);
        float nap=sin(st.x*930.+sin(st.y*29.+st.x*78.)+pore.y*4.);
        diffuseColor.rgb*=(.57+texture2D(skinMap,st).rgb)* (1.-crease*.13+.072*nap);
        totalEmissiveRadiance+=diffuseColor.rgb*.17;
      `).replace('#include <normal_fragment_maps>',`
        roughnessFactor=clamp(roughnessFactor*(.61+.78*nr.b),.08,.94);
        normal=normalize(normal+.45*pore+vec3(0.,.11*crease,0.));
        // Round the form: skin turning away from the eye falls into shade.
        diffuseColor.rgb*=mix(.3,1.08,pow(abs(dot(normal,normalize(vViewPosition))),1.3));
        ${wet?`
        vec2 patchUV=st*vec2(61.,172.)+pore.xy*.63;
        patchUV.x+=.5*mod(floor(patchUV.y),2.);
        vec2 cell=fract(patchUV)-.5;
        float bud=1.-smoothstep(.04,.41,length(cell*vec2(1.15,.85)));
        float slime=smoothstep(.11,.42,nr.g+sin(st.x*34.+st.y*5.)*.22);
        float film=pow(.5+.5*cos(12.566*st.x+.2*sin(22.*st.y)+.25*pore.y),19.);
        roughnessFactor=mix(.21,.085,slime)+bud*.044;
        totalEmissiveRadiance+=vec3(.37,.23,.16)*film*slime;
        normal=normalize(normal+vec3(cell*bud*1.74,0.));
        diffuseColor.rgb+=bud*vec3(.135,.046,.046);
        vec3 v=normalize(vViewPosition);
        float glint=pow(max(0.,dot(reflect(-v,normal),normalize(vec3(.3,.65,.6)))),56.);
        totalEmissiveRadiance+=vec3(1.,.8,.65)*(glint*(1.+slime)+.29*pow(1.-abs(dot(v,normal)),3.));`:''}
      `)
  }
  return m
}
// A single surface blends from short fur to the wet, hairless nose.
function snout() {
  const m=new T.MeshStandardMaterial({side:T.DoubleSide})
  m.customProgramCacheKey=()=>'snout-fur'
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{beyond,grainMap:tile('cuticle_n')})
    s.vertexShader='attribute float cavity; varying vec3 coat;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncoat=vec3(uv,cavity);')
    s.fragmentShader='varying vec3 coat; uniform sampler2D grainMap;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
      vec2 st=coat.xy;
      vec2 pore=texture2D(grainMap,st*2.).rg-.5;
      float wet=1.-smoothstep(.38,.49,st.y+.018*pore.x+.015*sin(st.x*25.13));
      vec2 fibre=texture2D(grainMap,st*vec2(3.,.53)+.009*pore).rg-.5;
      normal=normalize(normal+vec3(mix(fibre*.85,pore*.36,wet),0.));
      vec3 eyeDir=normalize(vViewPosition);
      float edge=abs(dot(normal,eyeDir));
      float openSkin=1.-coat.z;
      roughnessFactor=mix(.83,.22+pore.y*.14,wet*openSkin);
      diffuseColor.rgb=mix(vec3(.215,.135,.088),vec3(.062,.054,.053),wet);
      diffuseColor.rgb*=(.68+.32*edge+fibre.x*.47)*(.035+.965*openSkin);
      float drop=pow(max(0.,dot(reflect(-eyeDir,normal),normalize(vec3(-.36,.69,.62)))),38.);
      totalEmissiveRadiance+=diffuseColor.rgb*(.15+.24*pow(1.-edge,3.));
      totalEmissiveRadiance+=vec3(1.,.91,.82)*wet*openSkin*(1.24*drop+.12*pow(1.-edge,4.));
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
/** Sweep a round cross-section perpendicular to the moving tongue. */
function tongueMesh() {
  const m=skin(0xb6666b,.18,true)
  const path={value:new T.Vector4()},lipPoint={value:new T.Vector3()}
  const base=m.onBeforeCompile
  m.customProgramCacheKey=()=>'muscular-tongue'
  m.onBeforeCompile=(s,r)=>{
    base.call(m,s,r)
    Object.assign(s.uniforms,{path,lipPoint,tick:clock})
    s.vertexShader=`
      uniform vec4 path;
      uniform vec3 lipPoint;
      uniform float tick;
      vec3 centre(float u){
        float x=path.x+path.y*${tongueLength}.*u;
        float z=.0014*x*x+sin(9.*u-2.*tick)*6.;
        float curl=clamp((u-.83)*6.,0.,1.);
        vec3 trailPoint=vec3(x-5.*path.y*curl*curl,1.8+
          curl*curl*(3.+2.*sin(tick*3.)),z);
        // Only the root follows the lips. The sweep rejoins taste() before
        // the first reachable strip of trail, with a nonzero initial tangent.
        vec3 mouth=lipPoint+vec3(path.y*34.,-9.,42.)*u;
        return mix(mouth,trailPoint,smoothstep(.0,.185,u));
      }
    `+s.vertexShader.replace('#include <beginnormal_vertex>',`
      float u=1.-uv.y,l=u*path.w,a=uv.x*6.2831853;
      vec3 p=centre(l);
      vec3 dir=normalize(centre(l+.002)-centre(l-.002));
      vec3 side=normalize(cross(dir,vec3(0.,1.,0.)));
      vec3 up=cross(side,dir);
      float radius=(1.56-.61*u+.07*sin(23.*l+tick*4.))*sqrt(clamp(16.*(1.-u),0.,1.));
      radius*=mix(.34,1.,smoothstep(0.,.075,l));
      vec3 objectNormal=side*cos(a)+up*sin(a);
      vec3 flesh=p+radius*objectNormal;
    `).replace('#include <begin_vertex>','vec3 transformed=flesh;')
  }
  const mesh=sheet(92,28,m)
  mesh.userData.path=path.value
  mesh.userData.lipPoint=lipPoint.value
  return mesh
}
const random=rng(590),p=new V(),next=new V(),stamp=new T.Object3D()
export class Aardvark {
  group=new T.Group()
  muzzle=new T.Group()
  eye=new T.Group()
  // Two torn shafts along the light direction, attenuated before the floor.
  shafts=new T.Mesh(new T.PlaneGeometry(2,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec2 beamUV;
      void main(){
        beamUV=uv;
        vec3 p=vec3(position.x*(11.+5.*uv.y),8.-12.*uv.y,1.+32.*uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec2 beamUV;
      void main(){
        float x=beamUV.x,y=beamUV.y;
        float veil=exp(-78.*(x-.39)*(x-.39))+.62*exp(-310.*(x-.73)*(x-.73));
        float streak=.84+.12*sin(48.*x)+.04*sin(154.*x);
        float fade=smoothstep(.0,.064,y)*(1.-smoothstep(.16,1.,y));
        gl_FragColor=vec4(1.,.64,.29,.29*veil*streak*fade);
      }`
  }))
  tongue=tongueMesh()
  trail=sheet(60,4,Object.assign(skin(0x8e4739,.12,true),{transparent:true,opacity:.56,depthWrite:false,forceSinglePass:true}))
  rubble=new T.InstancedMesh(lump(1),mud('stone'),54)
  constructor() {
    const hide=skin(0x837269),lip=skin(0x723937,.27,true),dark=skin(0x291317,.24)
    const shaft=46,cap=28,sides=80
    const nose=sheet(shaft+cap,sides,snout()),v=nose.geometry.attributes.position
    const cavity=new T.BufferAttribute(new Float32Array(v.count),1)
    nose.geometry.setAttribute('cavity',cavity)
    const hair:number[]=[]
    for (let i=0;i<=shaft+cap;i++) for (let j=0;j<=sides;j++) {
      const u=Math.min(1,i/shaft),a=j*tau/sides,c=Math.cos(a),s=Math.sin(a)
      const t=Math.max(0,i-shaft)/cap*Math.PI/2
      // Shallow, interrupted folds die away before the rounded nose.
      const fold=Math.sin(u*51+3*Math.sin(3*a+4*u)+Math.cos(7*a-3*u))
      const r=(3.68+4.94*(1-u)**1.65+.08*fold*(.5+.5*Math.sin(5*a+u*17))*(1-u))*
        (1+.028*Math.sin(3*a-4*u)+.011*Math.cos(5*a))*Math.cos(t)
      const x=r*c*(1+.07*s),y=r*s*(.89+.1*u)+1.9*(1-u)**2-.57
      const z=31.35*u-29+3.22*Math.sin(t)
      // Carve paired, oblique wells directly into the front surface.
      const dx=Math.abs(x)-1.68,dy=y-.06
      const d=((dx+.31*dy)/.79)**2+((dy-.31*dx)/1.11)**2
      const depth=i>shaft?Math.exp(-1.38*d*d):0
      const k=i*(sides+1)+j
      v.setXYZ(k,x,y,z-1.34*depth)
      cavity.setX(k,clamp(depth*1.63))
      if (u>.88 || j===sides || random()>.57) continue
      const l=.07+random()**2*.17
      hair.push(x,y,z,x-.036*s,y+.036*c,z+.02,x+c*l,y+s*l,z-l*2.1)
    }
    nose.geometry.computeVertexNormals()
    const bristles=new T.BufferGeometry()
    bristles.setAttribute('position',new T.Float32BufferAttribute(hair,3))
    bristles.computeVertexNormals()
    const pelt=new T.MeshStandardMaterial({color:0x614f41,side:T.DoubleSide,roughness:.87})
    pelt.onBeforeCompile=s=>{s.uniforms.beyond=beyond}
    this.muzzle.add(nose,new T.Mesh(bristles,pelt))
    // Tuck the jaw under the muzzle, with the tongue rooted in the slit.
    const snoutJaw=new T.MeshStandardMaterial({color:0x503c35,roughness:.42})
    snoutJaw.onBeforeCompile=s=>{s.uniforms.beyond=beyond}
    const mouth=new T.MeshBasicMaterial({color:0x1a0b0b})
    oval(this.muzzle,snoutJaw,0,-3.59,.24,2.7,1.19,3.86)
    oval(this.muzzle,mouth,0,-4.14,3.78,2.06,.31,.62)
    oval(this.muzzle,snoutJaw,0,-4.48,2.15,2.12,.38,2.1)
    oval(this.eye,hide,0,0,-4,12,10,4)
    oval(this.eye,lip,0,0,-1.1,6.7,5,2.5)
    oval(this.eye,skin(0x713c19,.14,true),0,0,0,5.1,4,2)
    oval(this.eye,dark,0,0,1.37,2.5,3,1.04)
    const gloss=new T.MeshBasicMaterial({color:new T.Color(3,2.4,1.7)})
    oval(this.eye,gloss,-.82,1.18,2.27,.68,.42,.17)
    oval(this.eye,gloss,.44,.7,2.39,.17,.17,.09)
    this.rubble.frustumCulled=false
    this.shafts.frustumCulled=false
    this.group.add(this.muzzle,this.eye,this.rubble,this.tongue,this.trail,this.shafts)
  }
  update(g:Siege) {
    const j=g.round,b=breach(j),t=g.time,age=g.age,f=g.finish
    this.muzzle.visible=!f && age>=2.45 && (g.repair<0 || g.delay>0)
    const reach=clamp((age-2.45)/1.36)*(g.delay?clamp(g.delay/1.3):1)
    const extension=reach*reach*(3-2*reach),side=j===1?-1:1
    const yaw=side*(.31+.055*Math.sin(t*2.1)),pitch=.16+.039*Math.sin(3*t)
    const travel=-6+18*extension
    this.muzzle.rotation.set(pitch,yaw,0,'YXZ')
    this.muzzle.scale.setScalar(1.06)
    this.muzzle.position.set(0,0,travel).applyQuaternion(this.muzzle.quaternion)
    this.muzzle.position.add(b).y+=1.54
    this.muzzle.updateMatrix()
    this.tongue.userData.lipPoint.set(0,-4.14,4.02).applyMatrix4(this.muzzle.matrix)

    this.eye.visible=!!f && f<3
    this.eye.position.set(b.x+Math.sin(f*3)*.6,b.y+3,b.z+3-8*clamp(f-2.1))
    this.eye.scale.y=1-.98*Math.exp(-(((f-1.72)/.13)**2))
    this.shafts.visible=this.muzzle.visible
    this.shafts.position.copy(b)
    this.rubble.count=this.muzzle.visible?54:0
    for (let i=0;i<this.rubble.count;i++) {
      const a=i*2.4,r=10.2+j*1.2+Math.sin(i*35)*.82
      const k=i<32?0:clamp((age-2.45-(i-32)*.19)*1.18)
      const s=(.46+(i*.618%1)**2*1.46)*(1-.53*k)
      const y=b.y+r*Math.sin(a)
      stamp.position.set(b.x+r*Math.cos(a)+k*Math.sin(i)*2,Math.max(s*.39,y-25*k*k),b.z+1.25+6*k)
      stamp.scale.set(s,s*.7,s*.84)
      stamp.rotation.set(i*k,5*k,i*3)
      stamp.updateMatrix()
      this.rubble.setMatrixAt(i,stamp.matrix)
    }
    if (this.rubble.count) this.rubble.instanceMatrix.needsUpdate=true
    this.tongue.visible=g.tongue>0
    this.tongue.userData.path.set(b.x,j===1?-1:1,j===1?11:5,g.tongue)
    this.trail.visible=age>=3 && !f && (!g.carrying || g.delay>0)
    if (!this.trail.visible) return
    this.trail.material.opacity=.33+.25*clamp((age-3)*2)+.06*Math.sin(t*5)
    const v=this.trail.geometry.attributes.position
    for (let i=0;i<=60;i++) {
      const u=i/60
      taste(j,t,u,p)
      taste(j,t,u+.002,next).add(p,-1)
      const length=Math.hypot(next.x,next.z)||1
      const width=(1.56-.61*u+.07*Math.sin(23*u+t*4))*Math.sqrt(clamp(14*(1-u)))
      for(let k=0;k<=4;k++){
        const d=width*(k/2-1)*(1.23+.1*Math.sin(i*4+k))
        const x=p.x-d*next.z/length,z=p.z+d*next.x/length
        v.setXYZ(i*5+k,x,.16-g.field.at(x,0,z),z)
      }
    }
    v.needsUpdate=true
    this.trail.geometry.computeVertexNormals()
  }
}
