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
  float breath=sin(tick*2.5+basePhase.x*.23);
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
  }else if(tag==2.){
    bend=-tilt*.68;
    v.y*=1.+(.018+traits.z*.042)*breath+traits.w*.19*sin(tick*14.+basePhase.x);
    v.x+=traits.z*.055*sin(tick*1.7+v.z*1.4);
  }else if(tag==4.){
    v.xy=rotate2(sign(v.x)*(.1+.15*sin(tick*31.)))*v.xy;
  }else if(tag>0.){
    bend=tilt;
    v.y-=pose*.57;
    v.z+=pose*.36;
    if(tag==3.){
      v.x+=sign(v.x)*smoothstep(3.6,6.,v.z)*.43*sin(tick*4.+v.x);
      v.y+=.29*cos(tick*3.+v.x)*smoothstep(3.6,6.,v.z);
    }
    if(tag>=5.) v.x*=1.-.46*pose;
  }else bend=tilt*.23;
  v.xz=rotate2(bend)*v.xz;
  v.y*=1.-.61*traits.w;
  vec3 world=basePhase.xyz+basis*v*heading.w;
  insectNormal=normal;
  belly=position;
  surfaceUV=uv;
`
export const wing={value:new T.Texture()}
new T.TextureLoader().load('./tex/wing.webp',t=>{
  t.colorSpace=T.SRGBColorSpace
  wing.value=t
},undefined,()=>{})
const uniforms={tick:clock,wing,beyond,pores:tile('hide_n')}
/** Lit chitin. The abdomen is a thin pale sac: brown back plates, dark food
 * showing through and light bleeding around its rim. */
const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
  transparent:true,forceSinglePass:true,roughness:.3})
material.customProgramCacheKey=()=>'insect'
material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms)
  s.vertexShader=declare+s.vertexShader
    .replace('#include <color_vertex>','vColor=vec4(color*traits.x,1.);')
    .replace('#include <beginnormal_vertex>',motion+'vec3 objectNormal=basis*normal;')
    .replace('#include <begin_vertex>','vec3 transformed=world;')
  s.fragmentShader=`
    varying vec3 insectNormal,belly;
    varying vec2 surfaceUV;
    varying float tag,royal;
    uniform float tick;
    uniform sampler2D wing,pores;
  `+s.fragmentShader
    .replace('#include <color_fragment>',`
      vec3 tone=vColor.rgb;
      vec3 pore=texture2D(pores,surfaceUV*vec2(5.,7.)).xyz-.5;
      vec3 local=normalize(insectNormal);
      float pale=smoothstep(.3,.55,vColor.g)*step(1.5,tag)*step(tag,2.5);
      float sheer=0.,gloss=.27;
      if(tag<4.5 && tag>3.5){
        vec4 vein=texture2D(wing,surfaceUV);
        tone=mix(tone,vein.rgb,vein.a*.7);
        diffuseColor.a=.5;
      }else if(pale>0.){
        float along=surfaceUV.y+.012*pore.x;
        float seg=fract(along*(royal>.5?12.:8.));
        float plate=smoothstep(.02,.13,seg)*(1.-smoothstep(.84,.98,seg));
        float back=local.y+.16*pore.y;
        if(royal>.5){
          // Only the original narrow plates stay brown while the sac swells.
          float strip=smoothstep(.91,.975,back)*smoothstep(.3,.42,seg)*(1.-smoothstep(.58,.68,seg));
          tone=mix(vec3(.63,.49,.32),vec3(.5,.32,.19),smoothstep(.3,-.6,local.y));
          // Folded organs drift slowly behind the stretched skin.
          vec2 fold=vec2(belly.z*1.9+.35*sin(tick*.6),atan(belly.y-1.,belly.x)*2.2);
          float organs=sin(fold.x+1.7*sin(fold.y+fold.x*.6))*sin(fold.y*1.3+1.4*sin(fold.x*.8));
          tone=mix(tone,vec3(.46,.26,.12),.18+.3*smoothstep(-.1,.9,organs));
          pore*=.22;
          tone*=1.-.2*(1.-plate);
          tone=mix(tone,vec3(.13,.05,.025),strip*.88);
          gloss=.33;
        }else{
          float food=smoothstep(.72,.18,length(vec2((along-.53)*2.1,(belly.y-1.3)*.62)))
            *(.62+.5*sin(belly.z*3.7+sin(belly.y*4.1+belly.x*2.)*1.4));
          tone=mix(vec3(.56,.38,.2),vec3(.42,.25,.11),smoothstep(.2,-.7,local.y));
          tone=mix(tone,vec3(.11,.05,.03),clamp(food,0.,1.)*.75);
          tone=mix(tone,vec3(.27,.105,.036),smoothstep(.02,.5,back)*(.5+.24*plate));
          tone*=1.+.12*(1.-plate)*smoothstep(-.2,.4,back);
          gloss=.36;
        }
        sheer=1.;
      }else tone*=.93+.5*pore.x;
      diffuseColor.rgb=tone;
    `)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=gloss;')
    .replace('#include <normal_fragment_maps>',`
      normal=normalize(normal+pore*.2);
      vec3 eyeDir=normalize(vViewPosition);
      vec3 upDir=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
      float facing=clamp(dot(normal,eyeDir),0.,1.);
      float rim=pow(1.-facing,3.);
      // A painted sky and floor stand in for a reflection probe.
      float over=dot(reflect(-eyeDir,normal),upDir);
      vec3 around=mix(vec3(.2,.085,.035),vec3(1.05,.84,.6),smoothstep(-.15,.95,over));
      // Black chitin is read almost entirely from what it reflects.
      float jet=1.-smoothstep(.015,.04,vColor.r);
      totalEmissiveRadiance+=around*(.02+.24*rim+jet*(.035+.3*rim+.14*smoothstep(.62,.93,over)))*(1.-gloss);
      totalEmissiveRadiance+=sheer*tone*vec3(1.,.62,.32)*(.03+.4*pow(1.-facing,2.2));
    `)
}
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
      float d=length(st);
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
    this.mesh=new T.Mesh(g,shadow?hidden:type==='patch'?contact:material)
    this.mesh.frustumCulled=false
    this.mesh.receiveShadow=!shadow && type!=='patch'
    if (type==='patch') this.mesh.renderOrder=1
    else if (!shadow) this.mesh.renderOrder=2
    if (shadow) {
      this.mesh.castShadow=true
      this.mesh.customDepthMaterial=depth
      this.mesh.renderOrder=-1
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
    const pose='drumming' in g && g.goal.icon==='bang' && g.acting?
      1.55*Math.abs(Math.sin(Math.PI*g.drumming/.31)):
      Math.sin(Math.PI*g.acting/('drumming' in g?.65:g.level!==1 || g.carrying?.4:.35))
    this.batches[0].add(g.hero,pose)
    this.proxy.add(g.hero,pose)
    this.shade.add(g.hero)
    for (const a of g.colony.ants) {
      if (!a.size) continue
      const dist=a.p.dist(eye)
      const lod=dist<30 && tier<2 && this.batches[1].count<12?1:
        dist<55 && this.batches[2].count<22?2:3
      const chew=a.mode==='stick'?('drumming' in g?1.5*Math.abs(Math.sin(g.time*10+a.phase)):
        g.level===2 && g.finish?.55+.45*Math.sin(g.time*10+a.phase):1):0
      const rest=a.mode==='rest' && !g.finish?(g.level===4?.65:1):0
      this.batches[lod].add(a,chew,0,rest)
      this.proxy.add(a)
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
