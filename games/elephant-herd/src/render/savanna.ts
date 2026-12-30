import * as T from 'three'
import {fx,rng,TAU} from '../core/g'
import {ground,depthAt,grassAt,LM} from '../world/land'
import {FLORA} from '../world/trees'
import {loadScan,type Pair} from './scan'
import {U,LAND_GLSL} from './gland'
import {eye} from './grass'

export const terrainNames=['dried_muddy_ground_3dc6','savanna_dry_grass_4d36','muddy_ground_a64a']
export const names=['tall_grass_d0e4','tall_grass_cce0','granite_rock_01d4',
  'grassland_african_ground_formation_sand_large_b120','horse_manure_1a0e','animal_skull_9d01','dead_tree_1b9a']
const radius=[11,12,48,24,15,16,75],limit=[65,101,26,6,5,3,8]
const budget=[19500,20000,13500,5600,4700,6800,8800]
type Site={id:number;x:number;z:number;s:number;yaw:number;tilt:number;d:number;lod:number}
type Snag={kind:string;x:number;y:number;z:number;S:number;yaw:number;lean:number}
const site=(id:number,x:number,z:number,s:number,yaw:number,tilt=0):Site=>({id,x,z,s,yaw,tilt,d:0,lod:2})
// Deterministic world cells. Only the visible cells and one margin are kept.
// Small stones and sand follow the ground. Collision-sized rocks keep the original centres.
function cell(i:number,j:number){
  const rand=rng(Math.imul(i,19349663)^Math.imul(j,73856093)^121),list:Site[]=[]
  const next=()=>rand()*8,ox=i*8,oz=j*8
  function add(id:number,x:number,z:number,s:number){
    if(depthAt(x,z)>.015)return
    list.push(site(id,x,z,s,rand()*TAU,(rand()-.5)*(id===2?.46:.12)))
  }
  for(let n=0;n<12;n++){
    const x=ox+next(),z=oz+next(),a=rand()*TAU
    const count=2+Math.floor(rand()*4)
    for(let k=0;k<count;k++){
      const r=Math.sqrt(rand())*.97,u=x+Math.cos(a+k*2.4)*r,v=z+Math.sin(a+k*2.4)*r
      if(grassAt(u,v)>.045)add(rand()<.38?0:1,u,v,.48+rand()*.69)
    }
  }
  if(rand()<.77){
    const x=ox+next(),z=oz+next(),s=.1+.19*rand(),a=rand()*TAU
    add(2,x,z,s)
    for(let k=1;k<5;k++){
      const r=.15+rand()**2*1.3
      add(2,x+Math.cos(a+k*2.4)*r,z+Math.sin(a+k*2.4)*r,s*(.12+.65*rand()))
    }
    if(rand()<.55)add(3,x+.52,z-.33,.34+.46*rand())
  }
  return list
}
// Scat, bleached bone, windfall and low outcrops on the shoulders of the migration route.
function shoulders(){
  const list:Site[]=[],rand=rng(7521)
  const route=[LM.birth,LM.mom,LM.twig,LM.grass0,LM.mudbath,[-72,65],[-30,80],LM.ring,
    [40,82],[63,55],LM.knoll,LM.lost,[122,60],LM.dig,[100,-50],LM.fordN,LM.fordS,[9,-146],LM.snag,LM.tree]
  for(let i=1;i<route.length;i++){
    const [x,z]=route[i-1],dx=route[i][0]-x,dz=route[i][1]-z,len=Math.hypot(dx,dz)
    for(let t=1+rand()*2;t<len;t+=5+rand()*8){
      const side=(rand()<.5?-1:1)*(2.1+rand()*2.5),u=x+(dx*t-dz*side)/len,v=z+(dz*t+dx*side)/len
      if(depthAt(u,v)>.01)continue
      const id=rand()<.32?5:4
      list.push(site(id,u,v,.78+rand()*.58,rand()*TAU,.18*(rand()-.5)))
      if(rand()<.54)list.push(site(3,u-.57,v+.41,.45+rand()*.44,rand()*TAU))
    }
  }
  for(const f of FLORA){
    if(f.k==='rock'||f.k==='mound'){
      list.push(site(2,f.x,f.z,f.S,f.yaw,.28*(rand()-.5)))
      for(let j=0;j<3;j++){
        const a=rand()*TAU,d=f.S*(.6+rand()*.65)
        list.push(site(2,f.x+d*Math.sin(a),f.z+d*Math.cos(a),f.S*(.15+.31*rand()),a,.12))
      }
    }
  }
  for(const [x,z] of [[-143,126],[-117,99],[-77,66],[14,101],[69,59],[130,26],[62,-89],[4,-151],[-41,-192]]){
    list.push(site(6,x,z,.52+.43*rand(),rand()*TAU,(rand()-.5)*.35))
  }
  return list
}

export class Distribution{
  private cells=new Map<number,Site[]>()
  private fixed=shoulders()
  private candidates=names.map(()=>[] as Site[])
  selected:Site[]=[]
  constructor(private tris:number[][]){}
  update(cx:number,cz:number,dx:number,dz:number){
    this.selected.length=0
    for(const a of this.candidates)a.length=0
    const consider=(s:Site)=>{
      const x=s.x-cx,z=s.z-cz,q=x*x+z*z,k=s.id
      if(q>radius[k]**2)return
      const d=Math.sqrt(q)
      if(x*dx+z*dz<d*.42-(k===6?4:k===3?3:1.6))return
      s.d=d
      this.candidates[k].push(s)
    }
    const i=Math.floor(cx/8),j=Math.floor(cz/8)
    if(this.cells.size>165)this.cells.clear()
    for(let a=i-3;a<=i+3;a++)for(let b=j-3;b<=j+3;b++){
      const h=a*1024+b
      let group=this.cells.get(h)
      if(!group){group=cell(a,b);this.cells.set(h,group)}
      for(const s of group)consider(s)
    }
    for(const s of this.fixed)consider(s)
    for(let k=0;k<names.length;k++){
      const group=this.candidates[k]
      // Keep collision-sized outcrops ahead of loose pebbles at the visibility limit.
      group.sort((a,b)=>k===2?(a.d-(a.s>=.35?16:0))-(b.d-(b.s>=.35?16:0)):a.d-b.d)
      let cost=0,count=0
      for(const s of group){
        const d=s.d/Math.max(.36,s.s)
        let l=d<(k===6?11:3.4)?0:d<(k===6?23:5.3)?1:2
        while(l<2&&cost+this.tris[k][l]>budget[k]*.62)l++
        if(cost+this.tris[k][l]>budget[k]||count>=limit[k])break
        cost+=this.tris[k][l];count++;s.lod=l
        this.selected.push(s)
      }
    }
    return this.selected
  }
}

export function surface(id:number,[map,normalMap]:Pair,groundColor:T.CompressedArrayTexture){
  const grass=id<2
  const mat=new T.MeshStandardMaterial({map,normalMap,side:grass?T.DoubleSide:T.FrontSide,
    alphaTest:grass ? .26 : 0,alphaToCoverage:grass,roughness:1})
  return fx(mat,{key:'savanna-'+id,field:grass?'dielectric':undefined,uniforms:{...U,...eye,tCol:{value:groundColor}},
    vertPars:LAND_GLSL+`
      attribute float wind; varying vec3 vBase;
      uniform vec4 uPush[17];uniform int uPushN;uniform vec3 uEyeA,uEyeB;`,
    vert:`
      vec3 root=instanceMatrix[3].xyz;
      vec3 world=(instanceMatrix*vec4(position,1.)).xyz;
      float h=hAt(world.xz).x;
      float seed=h21(root.xz);
      vBase=vec3(world.y-h,seed,greenAt(root.xz));
      `+(grass?`
        vec4 land=landAt(root.xz);
        float growth=clamp(max(land.a*1.51,vBase.z*.38*(1.-smoothstep(.4,.69,land.b))),.09,1.05);
        vec2 line=uEyeB.xz-uEyeA.xz;
        float t=clamp(dot(root.xz-uEyeA.xz,line)/max(dot(line,line),.001),0.,1.);
        float nearLine=distance(root.xz,uEyeA.xz+line*t);
        float d=distance(root.xz,cameraPosition.xz);
        growth*=smoothstep(.48,1.42,d)*(1.-smoothstep(7.4,11.,d))*mix(.16,1.,smoothstep(.35,1.34,nearLine));
        float wave=sin(dot(root.xz,uWind.xy)*1.9-uTime*2.+seed*.8);
        vec2 bend=uWind.xy*uWind.z*(.27+.17*wave+.07*sin(uTime*3.+world.z*6.));
        for(int i=0;i<uPushN;i++){
          vec4 b=uPush[i];vec2 offset=world.xz-b.xz;
          float q=dot(offset,offset),reach=b.w*b.w+.22;
          if(q>=reach)continue;
          float hit=1.-smoothstep(.09,reach,q);
          bend+=offset*inversesqrt(max(q,.01))*hit*.89;
          growth*=1.-.81*hit;
        }
        // Collapse the whole clump at the visibility limit, including its wind offset.
        if(growth<.035){transformed=vec3(0.,-20.,0.);bend=vec2(0.);}
        transformed.y*=max(.1,growth);
        transformed.y+=clamp(h-root.y,-.18,.18)/max(.01,length(instanceMatrix[1].xyz))-.025;
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,bend),dot(instanceMatrix[2].xz,bend))*wind*wind*min(1.,growth*2.);
        vBase.x=transformed.y;
      `:id===3?`
        vec2 edge=position.xz/vec2(3.,1.15);
        float skirt=smoothstep(.36,.94,max(abs(edge.x),abs(edge.y)));
        float relief=position.y*.51-.057-.105*skirt;
        transformed.y=(h-root.y)/length(instanceMatrix[1].xyz)+relief;
        vBase.x=relief;
      `:id===4?`
        transformed.y+=(h-root.y)/max(.01,length(instanceMatrix[1].xyz))-.019;
        vBase.x=transformed.y;
      `:''),
    fragPars:(id===3?LAND_GLSL:'')+'varying vec3 vBase;uniform highp sampler2DArray tCol;',
    frag:[['#include <map_fragment>',`#include <map_fragment>
        float base=smoothstep(-.02,${grass?'.36':id===3||id===4?'.054':'.145'},vBase.x);
        diffuseColor.rgb*=(.87+.23*vBase.y)*(1.-.36*uWet);
        `+(grass?`
          // The two cutouts have dark, prefiltered RGB at their margins. Retain
          // the scan's tonal detail, but light thin leaves from both sides.
          float bladeLight=dot(diffuseColor.rgb,vec3(.22,.68,.10));
          float vitality=clamp(.15+.76*vBase.z+.18*(vBase.y-.5),0.,1.);
          vec3 straw=mix(vec3(.53,.378,.112),vec3(.195,.306,.062),vitality);
          diffuseColor.rgb=straw*(.56+min(1.2,5.8*bladeLight))*(.69+.31*base)*(1.-.28*uWet);
        `:id===3?`
          vec2 p=vFogW.xz;
          vec2 warp=vec2(sin(p.y*.87+p.x*.17),cos(p.x*.7-p.y*.33));
          vec2 st=(p+.19*warp)/2.9;
          vec2 dx=dFdx(st),dy=dFdy(st);
          float bare=smoothstep(.34,.70,landAt(p).b*1.7);
          vec3 local=vec3(0.);
          if(bare>0.)local=bare*textureGrad(tCol,vec3(st,0.),dx,dy).rgb*vec3(.97,.88,.78);
          if(bare<1.)local+=(1.-bare)*textureGrad(tCol,vec3(st*1.38,1.),dx*1.38,dy*1.38).rgb*vec3(1.12,1.02,.91);
          float sand=clamp(dot(diffuseColor.rgb,vec3(2.,5.,1.)),.82,1.14);
          diffuseColor.rgb=local*mix(.92,sand,base*.32)*(1.-.43*uWet);
        `:`
          if(base<.995){
            vec3 soil=textureLod(tCol,vec3(vFogW.xz/2.9,0.),2.).rgb;
            diffuseColor.rgb=mix(soil*vec3(.64,.53,.44),diffuseColor.rgb,.38+.62*base);
          }
        `)+(id===5?'diffuseColor.rgb*=vec3(.73,.65,.53);':id===6?`
          float rub=(1.-smoothstep(.23,.57,abs(vBase.x-1.26+.11*sin(vFogW.x*15.)+.09*sin(vFogW.z*22.))));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.188,.075),rub*.42);
        `:'')],
      ['#include <roughnessmap_fragment>',`
        vec4 detail=texture2D(normalMap,vNormalMapUv);
        float roughnessFactor=clamp(detail.b*(1.-uWet*.48),.18,1.);
        diffuseColor.rgb*=.46+.54*detail.a;`],
      ['#include <normal_fragment_maps>',`
        vec2 xy=(detail.rg*2.-1.)*${grass?'.23':id===3?'.18':'1.'};
        normal=normalize(tbn*vec3(xy,sqrt(max(.02,1.-dot(xy,xy)))));
        ${grass?'normal=normalize(normal*.42+mat3(viewMatrix)*vec3(0.,.86,0.));':''}`]]
  })
}

type Batch=T.InstancedMesh<T.BufferGeometry,T.Material>
const matrix=new T.Matrix4(),euler=new T.Euler(),axis=new T.Vector3(),rotation=new T.Matrix4()
export class Savanna{
  group=new T.Group()
  distribution:Distribution
  private contacts:Batch
  private x=1e6;private z=1e6;private dx=0;private dz=0;private tilt=-1
  constructor(public batches:Batch[][]){
    this.distribution=new Distribution(batches.map(row=>row.map(b=>b.geometry.index!.count/3)))
    const m=new T.ShaderMaterial({uniforms:{...U},transparent:true,depthWrite:false,
      vertexShader:LAND_GLSL+`varying vec2 p;void main(){
        p=position.xz;vec4 w=instanceMatrix*vec4(position,1.);w.y=hAt(w.xz).x+.009;
        gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`varying vec2 p;void main(){
        float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.042,.022,.012,a*a*.55);}`})
    this.contacts=new T.InstancedMesh(new T.PlaneGeometry(2,2,3,3).rotateX(-Math.PI/2),m,64)
    for(const b of [...batches.flat(),this.contacts]){
      b.frustumCulled=false;b.count=0;b.visible=false;this.group.add(b)
    }
  }
  update(x:number,z:number,dx:number,dz:number,snag?:Snag,force=false){
    const tilt=snag?.lean??-1
    if(!force&&tilt===this.tilt&&Math.abs(x-this.x)+Math.abs(z-this.z)<.34&&
      Math.abs(dx-this.dx)+Math.abs(dz-this.dz)<.07)return
    this.x=x;this.z=z;this.dx=dx;this.dz=dz;this.tilt=tilt
    for(const b of this.group.children as Batch[])b.count=0
    for(const s of this.distribution.update(x,z,dx,dz)){
      const k=s.id,b=this.batches[k][s.lod],size=s.s
      const burial=k===2?.52:k===6?.19:k===5?.042:k<2?.035:0
      matrix.makeRotationFromEuler(euler.set(0,s.yaw,k===3?0:s.tilt,'YXZ')).scale(axis.setScalar(size))
      matrix.setPosition(s.x,ground(s.x,s.z)-burial*size,s.z)
      b.setMatrixAt(b.count++,matrix)
      if(k>=2&&k!==3){
        const r=size*(k===2?1.29:k===6?.63:k===4?.39:.23)
        matrix.makeRotationY(s.yaw).scale(axis.set(r,1,r*(k===5?1.89:.86))).setPosition(s.x,0,s.z)
        this.contacts.setMatrixAt(this.contacts.count++,matrix)
      }
    }
    if(snag){
      const b=this.batches[6][0],s=snag
      matrix.makeRotationY(s.yaw).scale(axis.setScalar(s.S))
      matrix.premultiply(rotation.makeRotationAxis(axis.set(Math.cos(s.yaw),0,-Math.sin(s.yaw)),s.lean))
      matrix.setPosition(s.x,s.y-.1,s.z);b.setMatrixAt(b.count++,matrix)
    }
    for(const b of this.group.children as Batch[]){
      b.visible=b.count>0
      if(!b.visible)continue
      b.instanceMatrix.clearUpdateRanges();b.instanceMatrix.addUpdateRange(0,b.count*16);b.instanceMatrix.needsUpdate=true
    }
  }
}

export async function savanna(upload:(t:T.Texture)=>Promise<void>){
  const pack=await loadScan('./scan/elephant-herd.pak')
  if(!pack)return null
  try{
    const maps=await pack.groundMaps(terrainNames)
    await upload(maps.col);await upload(maps.nrm)
    const rows:Batch[][]=[]
    for(const [id,name] of names.entries()){
      const [pair,geos]=await Promise.all([pack.mapsFor(name),Promise.all([0,1,2].map(l=>pack.mesh(name,l)))])
      await upload(pair[0]);await upload(pair[1])
      if(id===6){
        // The scan is centred on the crown. Rotate the trunk around its actual foot.
        const p=geos[0].attributes.position
        let x=0,z=0,n=0
        for(let i=0;i<p.count;i++)if(p.getY(i)<.36){x+=p.getX(i);z+=p.getZ(i);n++}
        if(n)for(const g of geos)g.translate(-x/n,0,-z/n)
      }
      const mat=surface(id,pair,maps.col)
      rows.push(geos.map(g=>{
        const b=new T.InstancedMesh(g,mat,limit[id]+1)
        b.receiveShadow=true
        b.castShadow=(id===6||id===2)&&g!==geos[2]
        return b
      }))
    }
    return {maps,view:new Savanna(rows)}
  }catch{pack.dispose();return null}
  finally{pack.finish()}
}
