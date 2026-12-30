import * as T from 'three'
import { fx,rng } from '../core/g'
import type { View } from '../game/types'
import { LAND_GLSL,U } from './gland'
import { maps,type Model } from './scan'

const kits = [
  ['gravel',350,0x9f9382,.082],['clod',143,0x887257,.057],['litter',90,0x79563d,.053],
  ['twig',61,0x825831,.195],['dung',14,0x694420,.14]
] as const

function shape(key:Model){
  if(key==='twig')return new T.CylinderGeometry(.025,.061,1.9,4,1,true).rotateZ(1.48).translate(0,.055,0)
  if(key==='litter'){
    const g=new T.BufferGeometry()
    const p:number[]=[],uv:number[]=[],idx:number[]=[]
    for(let j=0;j<5;j++){
      const t=j/4,w=[.016,.26,.33,.23,.008][j],o=j*3
      for(const side of [-1,0,1]){
        p.push(side*w+.16*t*t,.02+.42*t**4+Math.abs(side)*w*(side<0?.34:.72),2*t-1)
        uv.push(.5+.5*side,t)
      }
      if(j)for(let i=o;i<o+2;i++)idx.push(i-3,i,i+1,i-3,i+1,i-2)
    }
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(idx);g.computeVertexNormals();return g
  }
  if(key==='gravel'||key==='clod'){
    // Open underside sits below the soil. Two rounded rings share smooth normals.
    const g=new T.SphereGeometry(1,7,2,0,2*Math.PI,0,1.84),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),bulge=1+.13*x*z+.08*z
      p.setXYZ(i,x*bulge+.14*y,(key==='clod'?.37:.31)*y-.032,z*(.69+.09*x))
    }
    g.computeVertexNormals();return g
  }
  const g=new T.IcosahedronGeometry(1)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    p.setXYZ(i,x+z*.23+y*.13,y*.71+.22,z*.8+x*.18)
  }
  g.computeVertexNormals();return g
}
const base=`
  attribute vec4 aSeed; uniform vec2 centre;
  varying vec3 vGrain;
  vec2 spin(vec2 p){float s=sin(aSeed.w),c=cos(aSeed.w);return mat2(c,s,-s,c)*p;}
`
const place=`
  vec2 root=aSeed.xy+floor((centre-aSeed.xy)/18.+.5)*18.;
  float d=distance(root,cameraPosition.xz);
  float scale=aSeed.z*(1.-smoothstep(6.4,8.8,d));
  vec2 p=root+spin(position.xz)*scale;
`
const plane=()=>new T.PlaneGeometry(2,2).rotateX(-Math.PI/2)
function inst(g:T.BufferGeometry,seeds:number[]){
  const q=new T.InstancedBufferGeometry()
  for(const k of ['position','normal','uv'])q.setAttribute(k,g.attributes[k])
  q.setIndex(g.index);q.setAttribute('aSeed',new T.InstancedBufferAttribute(new Float32Array(seeds),4))
  q.instanceCount=seeds.length/4
  return q
}
export class Scatter {
  group=new T.Group()
  private centre={value:new T.Vector2()}
  private lots=new Map<Model,{obj:T.Mesh;seeds:number[]}>()
  private contact={value:Array.from({length:68},()=>new T.Vector4())}
  private pads:T.InstancedBufferGeometry
  private prints:T.InstancedBufferGeometry
  private cursor=0
  private clock=0
  private elapsed={value:0}
  private level=-1
  constructor(){
    const rand=rng(795),shadows:number[]=[]
    const add=(g:T.InstancedBufferGeometry,m:T.Material)=>{
      const o=new T.Mesh(g,m);o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=1;this.group.add(o);return o
    }
    const uniforms={...U,...maps,centre:this.centre}
    for(const [key,count,color,r] of kits){
      const a:number[]=[]
      for(let i=0;i<count;i++){
        const angle=rand()*6.28,x=rand()*18,z=rand()*18,s=r*(.34+rand()**2*1.16)
        a.push(x,z,s,angle)
        if(key==='twig'||key==='litter')shadows.push(x,z,s*(key==='twig'?.46:1.05),angle)
      }
      const pebble=key==='gravel'||key==='clod'
      const m=new T.MeshLambertMaterial({color,side:T.DoubleSide})
      m.forceSinglePass=true
      fx(m,{key:'debris-'+key,uniforms,
        vertPars:LAND_GLSL+base,vertNormal:'objectNormal=vec3(spin(normal.xz),normal.y).xzy;',
        vert:place+`
          vec2 h=hAt(p);
          float rise=${pebble?'position.y*scale*(.69+.48*fract(aSeed.w*2.73))':'position.y*scale+.004'};
          transformed=vec3(p.x,h.x+rise,p.y);
          vGrain=vec3(uv,fract(aSeed.w*.83)*h.y);
        `,
        fragPars:'uniform sampler2D tStone,tStoneN; varying vec3 vGrain;',
        frag:[['#include <map_fragment>',`
          vec2 grainUV=vGrain.xy*.37+vGrain.z;
          vec4 stone=texture2D(tStoneN,grainUV);
          diffuseColor.rgb*=texture2D(tStone,grainUV).rgb*(2.4+2.1*vGrain.z)*(1.-.41*uWet);
        `+(key==='litter'?`
          vec2 leaf=vGrain.xy-vec2(.5);
          float vein=1.-smoothstep(.012,.065,abs(leaf.x));
          float rib=pow(abs(cos((leaf.y-abs(leaf.x)*.38)*32.)),14.);
          diffuseColor.rgb*=vec3(.94,.95,.92)*(.84+.14*vein+.08*rib);
          stone.r+=.13*vein;stone.b=.82;
        `:key==='twig'?`
          diffuseColor.rgb*=.86+.28*abs(sin(vGrain.x*37.+stone.a*2.));
        `:key==='dung'?`
          diffuseColor.rgb*=.74+.65*stone.a;
          stone.b=.9-.3*uWet;
        `:'')],
        ['#include <normal_fragment_maps>','normal=normalize(normal+vec3(stone.xy-.5,0.)*.55);'],
        ['#include <emissivemap_fragment>',`vec3 h=normalize(normalize(cameraPosition-vFogW)+uSunDir);
          totalEmissiveRadiance+=uFogSun*pow(saturate(dot(normal,mat3(viewMatrix)*h)),mix(35.,8.,stone.b))*(.012+.078*uWet);`]]})
      this.lots.set(key,{obj:add(inst(shape(key),a),m),seeds:a})
    }
    const shade=(feet:boolean)=>new T.ShaderMaterial({
      uniforms:{...U,centre:this.centre,feet:this.contact},depthWrite:false,transparent:true,
      vertexShader:LAND_GLSL+base+`uniform vec4 feet[68]; varying vec2 offset;
      void main(){
        `+(feet?`vec4 pad=feet[gl_InstanceID];vec2 p=pad.xy+position.xz*pad.z;float alpha=pad.w;`:
        place+'float alpha=.39;')+`
        offset=position.xz;vGrain.z=alpha;
        gl_Position=projectionMatrix*viewMatrix*vec4(p.x,hAt(p).x+.008,p.y,1.);
      }`,
      fragmentShader:`varying vec3 vGrain; varying vec2 offset;
        void main(){float a=max(0.,1.-dot(offset,offset));gl_FragColor=vec4(.036,.019,.013,a*a*vGrain.z);}`
    })
    add(inst(plane(),shadows),shade(false))
    this.prints=inst(new T.PlaneGeometry(2,2,3,3).rotateX(-Math.PI/2),new Array(96*4).fill(0))
    this.prints.setAttribute('heading',new T.InstancedBufferAttribute(new Float32Array(96),1))
    this.prints.instanceCount=0
    add(this.prints,new T.ShaderMaterial({
      uniforms:{...U,elapsed:this.elapsed,tStoneN:maps.tStoneN},transparent:true,depthWrite:false,
      vertexShader:LAND_GLSL+base+`
        attribute float heading; uniform float elapsed;varying vec2 pad;varying float strength;
        void main(){
          pad=position.xz;
          float c=cos(heading),s=sin(heading);
          vec2 p=aSeed.xy+mat2(c,-s,s,c)*(pad*vec2(.242,.312)*aSeed.z);
          strength=(1.-smoothstep(20.,35.,elapsed-aSeed.w))*(.47+.53*landAt(p).b);
          gl_Position=projectionMatrix*viewMatrix*vec4(p.x,hAt(p).x+.011,p.y,1.);
        }`,
      fragmentShader:`varying vec2 pad;varying float strength;uniform sampler2D tStoneN;
        void main(){
          vec4 grit=texture2D(tStoneN,pad*.33);
          vec2 q=pad+vec2(.07*pad.y*pad.y,.037*sin(8.*pad.x))+.14*(grit.rg-.5);
          float r=length(q*vec2(1.12-.12*q.y,1.04));
          float toe=length(vec2(fract(q.x*3.45+.5)-.5,(q.y-.65+.44*q.x*q.x)*3.8));
          float toes=(1.-smoothstep(.26,.49,toe))*(1.-smoothstep(.42,.59,abs(q.x)));
          float crack=1.-smoothstep(.008,.045,abs(q.y+.25*q.x+.055*sin(q.x*17.)+grit.r*.21));
          float loose=smoothstep(.62,.86,r)*smoothstep(.4,.68,grit.a);
          float imprint=(.19+.13*q.y+.11*crack+.29*loose+.20*toes)*(1.-smoothstep(.67,.98,r));
          gl_FragColor=vec4(.046,.026,.014,strength*imprint);
        }`
    }))
    this.pads=inst(plane(),new Array(68*4).fill(0))
    add(this.pads,shade(true))
  }
  useScans(){
    this.lots.get('dung')!.obj.visible=false
  }
  replace(m:Partial<Record<Model,T.BufferGeometry>>){
    for(const [k,{obj,seeds}] of this.lots){
      if(!m[k])continue
      obj.geometry.dispose();obj.geometry=inst(m[k],seeds)
    }
  }
  update(x:number,z:number,dx:number,dz:number,v:View){
    this.centre.value.set(x+dx*.15,z+dz*.15)
    if(v.level!==this.level||v.time<this.clock||v.mode==='home'){
      this.cursor=0;this.prints.instanceCount=0;this.level=v.level
    }
    this.elapsed.value=this.clock=v.time
    const data=this.prints.attributes.aSeed as T.InstancedBufferAttribute
    for(const e of v.fx)if(e.footprint){
      let overlap=false
      for(let j=0;j<this.prints.instanceCount;j++){
        if(v.time-data.getW(j)>35)continue
        const gap=.265*(e.footprint+data.getZ(j))
        if((data.getX(j)-e.x)**2+(data.getY(j)-e.z)**2<gap*gap){overlap=true;break}
      }
      if(overlap)continue
      const i=this.cursor++%96
      const yaw=this.prints.attributes.heading as T.InstancedBufferAttribute
      yaw.setX(i,(e.heading??0)+.115*Math.sin(e.x*18+e.z*31))
      yaw.addUpdateRange(i,1);yaw.needsUpdate=true
      data.setXYZW(i,e.x,e.z,e.footprint,v.time)
      data.addUpdateRange(4*i,4);data.needsUpdate=true
      this.prints.instanceCount=Math.min(96,this.cursor)
    }
    let n=0
    for(const a of v.actors){
      if(!a.on||(a.el.x-x)**2+(a.el.z-z)**2>400)continue
      for(let j=0;j<4 && n<68;j++){
        const f=a.el.feet[j]
        this.contact.value[n++].set(f.x,f.z,a.S*(f.front?.41:.37),.18+.62*a.el.pressure[j])
      }
    }
    this.pads.instanceCount=n
  }
}
