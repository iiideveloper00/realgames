import * as T from 'three'
import {V} from '../core/math'
import {Walker} from '../sim/walker'
import type {Game} from '../sim/level'
import {anatomy,Species} from './anatomy'
import {beyond,clock} from './mudmat'
import {tile} from '../core/ktx'

const declare=`
attribute vec2 part;
attribute vec4 basePhase,heading,upPose,traits;
uniform float tick;
varying vec3 insectNormal,belly;
varying vec2 surfaceUV;
varying float tag,royal;
mat2 rotate2(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`
const motion=`
  vec3 v=position;
  tag=part.x;
  royal=traits.z;
  vec3 f=normalize(heading.xyz);
  vec3 n=normalize(upPose.xyz);
  vec3 r=normalize(cross(n,f));
  mat3 basis=mat3(r,n,cross(r,n));
  float phase=basePhase.w/3.3;
  float bio=traits.x*31.+heading.w*14.;
  float breath=sin(tick*(royal>.5?1.14:2.5)+bio);
  float wave=tick*.89-v.z*2.08;
  vec3 shellNormal=normal;
  float tilt=traits.y;
  float pose=upPose.w;
  float bend=0.;
  if(tag>=10.){
    float leg=floor((tag-10.)/3.);
    float bone=mod(tag-10.,3.);
    float t=fract(phase+leg*.5);
    // The stance interval retracts exactly as far as the thorax travels.
    float swing=clamp((t-.6)/.4,0.,1.);
    float dz=t<.6 ? (.3-t)*3.3 : 1.98*(smoothstep(0.,1.,swing)-.5);
    float lift=.57*sin(3.14159*swing);
    float u=bone<1.?0.:(bone<2.?part.y:1.);
    float knee=bone<1.?part.y:(bone<2.?1.-part.y:0.);
    float reach=length(vec2(1.58,dz));
    float rise=sqrt(max(.05,2.56-.25*reach*reach));
    v.z+=dz*(u+.5*knee);
    v.y+=lift*u+knee*(rise-1.39+lift*.52);
    v.x+=sign(v.x)*knee*(rise-1.39)*.5;
  }else if(tag==2. || tag==7.){
    bend=-tilt*.68;
    v.y*=1.+(.018+traits.z*.042)*breath+traits.w*.19*sin(tick*14.+basePhase.x);
    if(royal>.5) {
      float pulse=.078*sin(wave)+.024*sin(wave*2.);
      v.xy=vec2(0.,1.)+(v.xy-vec2(0.,1.))*(1.+pulse);
      v.x+=.062*sin(tick*1.7+v.z*1.4);
      shellNormal.z+=.17*cos(wave);
    }
  }else if(tag==4.){
    v.xy=rotate2(sign(v.x)*(.1+.15*sin(tick*31.)))*v.xy;
  }else if(tag>0.){
    bend=tilt;
    v.y-=pose*.57;
    v.z+=pose*.36;
    if(tag==3.){
      v.x+=sign(v.x)*smoothstep(3.6,6.,v.z)*.43*sin(tick*4.+v.x+bio);
      v.y+=.29*cos(tick*3.+v.x+bio)*smoothstep(3.6,6.,v.z);
    }
    if(tag==5. || tag==6.) v.x*=1.-.46*pose;
  }else bend=tilt*.23;
  v.xz=rotate2(bend)*v.xz;
  v.y*=1.-.61*traits.w;
  vec3 world=basePhase.xyz+basis*v*heading.w;
  shellNormal.xz=rotate2(bend)*shellNormal.xz;
  insectNormal=normal;
  belly=position;
  surfaceUV=uv;
`
export const wing=tile('wing')
const uniforms={tick:clock,wing,beyond,pores:tile('cuticle_n'),chitin:tile('cuticle')}
/** Lit chitin. The abdomen is a thin pale sac: brown back plates, dark food
 * showing through and light bleeding around its rim. */
const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
  forceSinglePass:true,roughness:.3})
material.customProgramCacheKey=()=>'insect'
material.onBeforeCompile=function(s){
  Object.assign(s.uniforms,uniforms)
  s.vertexShader=declare+s.vertexShader
    .replace('#include <color_vertex>','vColor=vec4(color*traits.x,1.);')
    .replace('#include <beginnormal_vertex>',motion+'vec3 objectNormal=basis*shellNormal;')
    .replace('#include <begin_vertex>','vec3 transformed=world;')
  s.fragmentShader=`
    varying vec3 insectNormal,belly;
    varying vec2 surfaceUV;
    varying float tag,royal;
    uniform float tick;
    uniform sampler2D pores,chitin;
    ${this.transparent?'uniform sampler2D wing;':''}
  `+s.fragmentShader
    .replace('#include <metalnessmap_fragment>','const float metalnessFactor=0.;')
    .replace('#include <color_fragment>',`
      vec3 tone=vColor.rgb;
      vec3 nr=texture2D(pores,surfaceUV*vec2(3.,4.)).rgb;
      vec3 pore=vec3(nr.xy-.5,0.);
      float wrinkle=0.;
      vec3 local=normalize(insectNormal);
      float pale=smoothstep(.3,.55,vColor.g)*step(1.5,tag)*step(tag,2.5);
      float sheer=0.,gloss=.19+nr.b*.24;
      ${this.transparent?`if(tag<4.5 && tag>3.5){
        vec4 vein=texture2D(wing,surfaceUV);
        tone=mix(tone,vein.rgb,vein.a*.7);
        diffuseColor.a=.5;
      }else`:''}
      if(pale>0.){
        float along=surfaceUV.y+.004*pore.x+.003*sin(11.*belly.x+belly.z*3.);
        float cycle=along*(royal>.5?12.:8.);
        float seg=fract(cycle);
        float edge=min(seg,1.-seg);
        float tension=1.-smoothstep(.04,.21,edge);
        float back=local.y+.05*pore.y;
        wrinkle=sin(cycle*6.28318)*(.14+.46*tension);
        if(royal>.5){
          float lobe=sin(floor(cycle)*7.43);
          float width=.53+.14*lobe;
          float offset=seg-.48+.13*belly.x*belly.x+.045*lobe+.037*sin(13.*belly.x+lobe);
          float scaleEdge=length(vec2((belly.x+.11*lobe)/width,offset/(.158+.052*lobe)))+.17*pore.x+.085*sin(22.*belly.x+7.*lobe);
          float shield=(1.-smoothstep(.87,1.05,scaleEdge))*smoothstep(.12,.42,back);
          wrinkle+=.24*sin(29.*cycle+4.*sin(belly.x*8.+cycle))*(.31+tension);
          wrinkle+=.26*shield*scaleEdge;
          tone=mix(vec3(.27,.157,.084),vec3(.565,.408,.245),smoothstep(-.75,.33,back));
          float vein=sin(belly.z*7.+1.4*sin(belly.x*11.+tick*.5)+belly.y*2.);
          float contents=(1.-smoothstep(.24,1.06,abs(belly.x+.16*vein)))*(.25+.1*vein);
          tone=mix(tone,vec3(.13,.056,.021),contents);
          tone*=1.-.26*tension-.055*vein;
          tone=mix(tone,vec3(.082,.036,.019),shield);
          gloss=.128+.11*nr.b+.22*shield+.13*tension;
          pore*=.24;
        }else{
          float course=.17*sin(belly.z*3.1+.48*sin(belly.z*5.));
          float side=abs(belly.x-course);
          float gut=(1.-smoothstep(.19,1.09,side))*smoothstep(.07,.28,along)*(1.-smoothstep(.77,.96,along));
          float bolus=.72+.19*sin(9.*belly.z+sin(4.*belly.z));
          tone=mix(vec3(.22,.132,.079),vec3(.53,.393,.237),smoothstep(-.85,.46,back));
          tone=mix(tone,vec3(.086,.043,.022),gut*bolus);
          tone=mix(tone,vec3(.46,.28,.12),smoothstep(.36,.87,back)*.22*(1.-tension));
          tone*=1.-.26*tension;
          gloss=.21+.14*nr.b+.1*tension;
        }
        tone*=mix(vec3(.83,.68,.49),vec3(1.08,1.04,.97),smoothstep(.36,.67,vColor.g));
        sheer=.62;
      }else{
        tone*=.79+.28*texture2D(chitin,surfaceUV).rgb;
        if(tag==1.) {
          gloss=.255+.18*nr.b;
          float fork=max(0.,surfaceUV.y-.54)*1.55;
          float seam=abs(abs(local.x)-fork+.012*pore.x);
          float line=(1.-smoothstep(.011,.034+fwidth(seam),seam))*smoothstep(.12,.54,local.y);
          tone*=vec3(.94,1.,1.03)*(1.-.68*line);
          wrinkle=.09*line;
          sheer=.27*smoothstep(.09,.23,vColor.r);
        }
      }
      diffuseColor.rgb=tone;
    `)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=gloss;')
    .replace('#include <normal_fragment_maps>',`
      vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
      vec3 tx=cross(sy,normal),ty=cross(normal,sx);
      float det=dot(sx,tx);
      vec3 slope=dFdx(surfaceUV.y)*tx+dFdy(surfaceUV.y)*ty;
      normal=normalize(normal+pore*.18+wrinkle*sign(det)*slope/max(length(slope),.000001));
      vec3 eyeDir=normalize(vViewPosition);
      float facing=clamp(dot(normal,eyeDir),0.,1.);
      float coat=pow(max(0.,dot(reflect(-eyeDir,normal),normalize(mat3(viewMatrix)*vec3(.12,.86,.47)))),80.);
      totalEmissiveRadiance+=vec3(.9,.96,1.)*coat*(tag==1.?.19:royal>.5?.32:.078);
      totalEmissiveRadiance+=sheer*vec3(1.,.57,.24)*(.013+.33*pow(1.-facing,2.2));
    `)
}
// Only alates need alpha blending. Workers and soldiers can reject occluded fragments early.
const alate=material.clone()
alate.transparent=true
alate.onBeforeCompile=material.onBeforeCompile
alate.customProgramCacheKey=()=>'winged-insect'
const depth=new T.ShaderMaterial({vertexShader:declare+'void main(){'+motion+
  'gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}',uniforms,vertexColors:true,
  fragmentShader:'void main(){gl_FragColor=vec4(vec3(gl_FragCoord.z),1.);}'})
/** A soft contact shade keeps feet on the ground where no direct sun arrives. */
const contact=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,
  polygonOffsetFactor:-3,polygonOffsetUnits:-6,
  vertexShader:`
    attribute vec4 basePhase,heading,upPose,traits;
    varying vec2 st;
    void main(){
      st=position.xy;
      vec3 f=normalize(heading.xyz),n=normalize(upPose.xyz),r=normalize(cross(n,f));
      f=cross(r,n);
      float swell=1.+traits.z*.9;
      vec3 world=basePhase.xyz+n*.16+(r*position.x*2.9+f*(position.y*4.7*swell-.1-traits.z*.5))*heading.w;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
  fragmentShader:`
    varying vec2 st;
    void main(){
      float d=length(st*vec2(1.+.13*st.y,1.))+.035*sin(11.*st.y)*st.x;
      gl_FragColor=vec4(.035,.012,.004,.74*pow(max(0.,1.-d),1.25));
    }`})
const hidden=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})
function patch() {
  const g=new T.InstancedBufferGeometry()
  const p=new T.CircleGeometry(1,20)
  g.setIndex(p.index)
  g.setAttribute('position',p.getAttribute('position'))
  return g
}

/** Four vec4s per worker. Only the used prefix is uploaded. */
export class Batch {
  mesh:T.Mesh<T.InstancedBufferGeometry>
  buffer:T.InstancedInterleavedBuffer
  count=0
  constructor(type:Species|'patch',lod:number,capacity:number,shadow=false) {
    const g=type==='patch'?patch():anatomy(type,lod)
    this.buffer=new T.InstancedInterleavedBuffer(new Float32Array(capacity*16),16)
    this.buffer.setUsage(T.DynamicDrawUsage)
    ;['basePhase','heading','upPose','traits'].forEach((key,i)=>{
      g.setAttribute(key,new T.InterleavedBufferAttribute(this.buffer,4,i*4))
    })
    g.instanceCount=0
    this.mesh=new T.Mesh(g,shadow?hidden:type==='patch'?contact:type==='alate'?alate:material)
    this.mesh.frustumCulled=false
    this.mesh.receiveShadow=!shadow && type!=='patch'
    if (type==='patch') this.mesh.renderOrder=1
    else if (!shadow) this.mesh.renderOrder=type!=='alate' && lod===0?-2:2
    if (shadow) {
      this.mesh.castShadow=true
      this.mesh.customDepthMaterial=depth
      this.mesh.renderOrder=-1
      // This batch only casts shadows. The untransformed proxy bodies would
      // otherwise all rasterize at the origin in the main camera pass.
      g.setDrawRange(0,0)
      this.mesh.onBeforeShadow=()=>g.setDrawRange(0,Infinity)
      this.mesh.onAfterShadow=()=>g.setDrawRange(0,0)
    }
  }
  add(a:Walker,pose=0,queen=0,flat=0) {
    const data=this.buffer.array
    let i=this.count++*16
    data[i++]=a.p.x
    data[i++]=a.p.y
    data[i++]=a.p.z
    data[i++]=a.phase
    data[i++]=a.f.x
    data[i++]=a.f.y
    data[i++]=a.f.z
    data[i++]=a.size
    data[i++]=a.n.x
    data[i++]=a.n.y
    data[i++]=a.n.z
    data[i++]=pose
    data[i++]=a.tint
    data[i++]=a.turn
    data[i++]=queen
    data[i]=flat
  }
  flush() {
    this.mesh.geometry.instanceCount=this.count
    if (this.count) {
      this.buffer.clearUpdateRanges()
      this.buffer.addUpdateRange(0,this.count*16)
      this.buffer.needsUpdate=true
    }
    this.count=0
  }
}
const eye=new V()
export class Insects {
  group=new T.Group()
  private frustum=new T.Frustum()
  private projection=new T.Matrix4()
  private bounds=new T.Sphere()
  batches=[0,1,2,3].map(i=>new Batch('worker',i,[1,16,32,112][i]))
  proxy=new Batch('worker',3,112,true)
  shade=new Batch('patch',0,112)
  royal=new Batch('queen',0,1)
  king=new Batch('king',1,1)
  queen:Walker
  mate:Walker
  constructor(game:Game) {
    this.queen=new Walker(new V(-4,1,-22),game.field)
    this.queen.size=6.45
    this.queen.n.set(0,1,0)
    this.queen.f.set(1,0,.055).unit()
    this.mate=new Walker(new V(-9,1,-11),game.field)
    this.mate.size=1.43
    this.mate.f.set(.96,0,-.28)
    for (const b of [this.shade,...this.batches,this.royal,this.king,this.proxy]) this.group.add(b.mesh)
  }
  update(g:Game,camera:T.Camera,tier:number) {
    const c=camera.position
    eye.set(c.x,c.y,c.z)
    this.frustum.setFromProjectionMatrix(this.projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    const pose='drumming' in g && g.goal.icon==='bang' && g.acting?
      1.55*Math.abs(Math.sin(Math.PI*g.drumming/.31)):
      Math.sin(Math.PI*g.acting/('drumming' in g?.65:g.level!==1 || g.carrying?.4:.35))
    this.batches[0].add(g.hero,pose)
    this.proxy.add(g.hero,pose)
    this.shade.add(g.hero)
    for (const a of g.colony.ants) {
      if (!a.size) continue
      this.bounds.center.set(a.p.x,a.p.y,a.p.z)
      this.bounds.radius=8*a.size
      if (!this.frustum.intersectsSphere(this.bounds)) continue
      const dist=a.p.dist(eye)
      const lod=dist<30 && this.batches[1].count<8?1:
        dist<55 && this.batches[2].count<22?2:3
      const chew=a.mode==='stick'?('drumming' in g?1.5*Math.abs(Math.sin(g.time*10+a.phase)):
        g.level===2 && g.finish?.55+.45*Math.sin(g.time*10+a.phase):1):0
      const rest=a.mode==='rest' && !g.finish?(g.level===4?.65:1):0
      this.batches[lod].add(a,chew,0,rest)
      if (dist<44) this.proxy.add(a)
      this.shade.add(a)
    }
    if (g.level===1) {
      this.royal.add(this.queen,0,1)
      this.king.add(this.mate)
      this.shade.add(this.queen,0,1)
      this.shade.add(this.mate)
    }
    for (const batch of this.batches) batch.flush()
    this.proxy.flush()
    this.shade.flush()
    this.royal.flush()
    this.king.flush()
  }
}
/** The inspection lineup has the same shaders, scale and anatomy as play. */
export function zoo(game:Game) {
  const group=new T.Group()
  const types:Species[]=['worker','soldier','king','queen','alate','matabele']
  types.forEach((type,i)=>{
    const b=new Batch(type,0,1)
    const a=new Walker(new V(),game.field)
    a.p.set(i===3?0:(i<3?i:i-1)*18-36,0,i===3?-22:9)
    a.size=[1,1.45,1.35,6.45,1.24,1.9][i]
    a.n.set(0,1,0)
    a.f.set(1,0,i===3?.02:.63).unit()
    b.add(a,0,i===3?1:0)
    b.flush()
    group.add(b.mesh)
  })
  return group
}
