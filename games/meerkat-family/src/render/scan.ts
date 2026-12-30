import * as T from 'three'

import {loadScan} from './pack'
import {loader,upload,detailFrame} from './ktx'
import {patch} from './shared'
import {ground,open,openings,meals,post,trees,rng} from '../game/world'
import type {Stage} from './stage'

const limits:Record<string,number>={pebble:32,twig:36,clod:28,dryLeaf:16,root:32,anthill:64,stone:92,log:96,acacia:14000,buried:100}
export function fitScan(key:string,raw:any,original:T.BufferGeometry){
  const {positions,normals,uv,indices}=raw
  if(!limits[key]||![positions,normals,uv,indices].every(a=>Array.isArray(a)&&a.every(Number.isFinite))||
    positions.length!==normals.length||positions.length!==uv.length*1.5||positions.length%3||
    !indices.length||indices.length%3||indices.length>limits[key]*3||
    indices.some((i:number)=>!Number.isInteger(i)||i<0||3*i>=positions.length))throw Error('scan mesh')
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices)
  original.computeBoundingBox();g.computeBoundingBox()
  const a=original.boundingBox!,b=g.boundingBox!,size=b.getSize(new T.Vector3())
  if(Math.min(size.x,size.y,size.z)<1e-6)throw Error('flat scan')
  const s=a.getSize(new T.Vector3()).divide(size)
  g.translate(-b.min.x,-b.min.y,-b.min.z).scale(s.x,s.y,s.z).translate(a.min.x,a.min.y,a.min.z)
  return g
}

export const groundNames=['red_desert_sand_2f31','cracked_soil_acec','dry_grass_dbb5']
export const modelNames={
  stone:'canyon_sandstone_boulder_3660',ledge:'sandstone_rocky_ground_137c',
  pebble:'grassland_african_ground_patch_gravel_rough_01_006f',
  twig:'dry_branches_80fd',snag:'dead_tree_c0c4',shrub:'dead_shrubs_d8fb',tuft:'dry_grass_472c'
}
type Id=keyof typeof modelNames
type Asset=Awaited<ReturnType<NonNullable<Awaited<ReturnType<typeof loadScan>>>['asset']>>
export function terrainMaps(){
  const tex=()=>({value:null as T.Texture|null})
  return {red:tex(),cracks:tex(),litter:tex(),redN:tex(),cracksN:tex(),litterN:tex(),scanned:{value:0}}
}
export const scanUniforms='uniform sampler2D red,cracks,litter,redN,cracksN,litterN;uniform float scanned;'

// Coordinates are shared by all chapters. Keep tall silhouettes off paths and sight lines.
export function sites(){
  const R=rng(12137),o=new T.Object3D()
  const out:Record<Id,T.Matrix4[]>={stone:[],ledge:[],pebble:[],twig:[],snag:[],shrub:[],tuft:[]}
  const add=(id:Id,x:number,z:number,k:number,sink:number,yaw=R()*6.28)=>{
    const h=ground(x,z),a=ground(x+.35,z)-ground(x-.35,z),b=ground(x,z+.35)-ground(x,z-.35)
    o.position.set(x,h-sink*k,z)
    o.rotation.set(-Math.atan(b/.7),yaw,Math.atan(a/.7),'ZXY')
    if(id==='snag')o.rotation.set(.04*R(),yaw,.06*(R()-.5))
    const spread=id==='stone'||id==='shrub'||id==='pebble'
    o.scale.set(k*(spread?.71+.68*R():.89+.21*R()),k,k*(spread?.64+.79*R():.87+.25*R()))
    o.updateMatrix();out[id].push(o.matrix.clone())
  }
  for(const [i,k] of [[0,1.65],[4,2.15],[24,2.44]]){
    const t=trees[i];add('snag',t.x,t.z,k,.19)
  }
  add('twig',-7,19,4.7,.048,1.48)
  const clear=[...openings,...meals,post]
  for(const [x,z] of [[-5,4],[6,9],[-11,17],[7,23],[-6,35],[18,28],[3,45],[-13,51],
    [23,59],[-7,65],[15,86],[-23,71],[-39,58],[-54,50],[-70,34]]){
    const scale=.64+.76*R(),a=R()*6.28
    for(const [id,d,k,sink] of [['ledge',0,1.42,.145],['stone',1.04,.91,.25],['stone',1.88,.36,.19],
      ['shrub',2.52,1.42,.063],['twig',3.39,1.25,.038],['pebble',4.12,.97,.008]] as const){
      const t=a+d*.57+R()*.75,u=x+Math.cos(t)*d,v=z+Math.sin(t)*d
      if(clear.some(p=>(u-p.x)**2+(v-p.z)**2<4)||open(u,v)<.4&&id!=='pebble')continue
      add(id,u,v,k*scale,sink)
    }
  }
  // Low river gravel and broken stems at the player's feet.
  for(const [x,z] of [[-1.8,4],[2.2,8],[-2,14],[3,20],[8,30],[-4,45],[10,64],[4,72],[-28,57],[-58,42]]){
    add('pebble',x,z,.54+R()*.43,.006)
    add('twig',x+.84,z+.64,.58+R()*.5,.046)
  }
  // The shallow gravel scan cuts through the curved lips. Keep the individual spoil stones there.
  return out
}

function surface(id:Id,a:Asset,fade:{value:number},soil:ReturnType<typeof terrainMaps>){
  const plant=a.slot.kind==='plant',blade=id==='tuft'
  const mat=new T.MeshLambertMaterial({map:a.maps[0],normalMap:a.maps[1],side:plant?T.DoubleSide:T.FrontSide,
    alphaTest:plant?.39:0,alphaToCoverage:plant})
  return patch(mat,{key:'field-'+(plant||id==='pebble'?id:'solid'),uniforms:{arrival:fade,red:soil.red,scanned:soil.scanned},
    vertHead:'attribute float wind; varying vec2 rootTint;',
    vert:{begin_vertex:`#C
      vec2 baseXZ=instanceMatrix[3].xz;
      rootTint=vec2(position.y,hash12(baseXZ));
      ${id==='pebble'?'transformed.y=(position.y-.020)*2.7+.005;':''}
      `+(plant?`
      float gust=sin(dot(baseXZ,vec2(.34,.12))+uTime*1.91)+.32*sin(uTime*3.4+baseXZ.x*.63);
      vec2 lean=(vec2(.12,.046)*gust+vec2(.43,-.18)*(rootTint.y-.5))*wind*wind;
      transformed.xz+=vec2(dot(normalize(instanceMatrix[0].xz),lean),dot(normalize(instanceMatrix[2].xz),lean));
      `:'')+(blade?`
      vec2 line=uFocus.xz-cameraPosition.xz,dif=baseXZ-cameraPosition.xz;
      float along=clamp(dot(dif,line)/max(.01,dot(line,line)),0.,1.);
      transformed.xz*=1.+.29*wind;
      transformed.y*=mix(.08,1.,smoothstep(.14,1.22,length(dif-line*along)))*(1.-smoothstep(9.,13.,length(dif)));
      `:'')},
    fragHead:'varying vec2 rootTint;uniform float arrival,scanned;uniform sampler2D red;',
    frag:{alphatest_fragment:`vec2 soilUV=vWP.xz*.1,soilDx=dFdx(soilUV),soilDy=dFdy(soilUV);
      #C
      if(arrival<1.&&ign(gl_FragCoord.xy)>arrival)discard;
      ${id==='pebble'?'if(rootTint.x<.020)discard;':''}
      float foot=1.-smoothstep(0.,`+(blade?'.38':id==='pebble'?'.024':'.21')+`,rootTint.x);
      diffuseColor.rgb*=mix(vec3(.91,.82,.72),vec3(1.13,1.025,.91),rootTint.y);
      `+(plant?`diffuseColor.rgb*=mix(vec3(1.15,1.,.74),vec3(.62,.91,.49),smoothstep(.56,.94,rootTint.y));`:'')+`
      if(foot>0.){
        vec4 sand=vec4(0.);
        if(scanned>0.)sand=textureGrad(red,soilUV,soilDx,soilDy);
        foot=clamp(foot+(sand.a-.5)*foot*(1.-foot)*scanned,0.,1.);
        vec3 dust=mix(vec3(.25,.082,.036),sand.rgb,scanned);
        diffuseColor.rgb=mix(diffuseColor.rgb,dust,foot*.56)*(1.-foot*.36);}`,
      normal_fragment_maps:`vec4 detail=texture2D(normalMap,vNormalMapUv);
        vec2 slope=detail.rg*2.-1.;
        normal=normalize(tbn*vec3(slope,sqrt(max(.01,1.-dot(slope,slope)))));
        diffuseColor.rgb*=.38+.62*detail.a;`,
      lights_fragment_end:`reflectedLight.indirectDiffuse+=reflection(reflect(normalize(vWP-cameraPosition),gN),detail.b)*(.013+.058*(1.-detail.b))*detail.a;`
    }})
}

export class Scenery{
  ground=terrainMaps()
  private layout=sites()
  private changes:{fade:{value:number};old:T.Object3D[]}[]=[]
  private blades?:T.InstancedMesh
  private local:{mesh:T.InstancedMesh;sites:T.Matrix4[];bounds:T.Sphere[];visible:T.Matrix4[]}[]=[]
  private last=new T.Vector3(Infinity,0,0)
  private stage:Stage
  constructor(stage:Stage){this.stage=stage}
  // Complementary screen-door masks keep both passes opaque during a handover.
  bindFallbacks(){
    this.stage.land.root.traverse(o=>{
      const id=o.userData.scan as Id
      if(!modelNames[id])return
      const mat=(o as T.Mesh).material as T.Material
      const fade=o.userData.outgoing={value:0}
      const compile=mat.onBeforeCompile.bind(mat),key=mat.customProgramCacheKey()
      mat.customProgramCacheKey=()=>key+'-fallback'
      mat.onBeforeCompile=(shader,r)=>{
        compile(shader,r)
        shader.uniforms.outgoing=fade
        shader.fragmentShader='uniform float outgoing;\n'+shader.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          '#include <clipping_planes_fragment>\nif(outgoing>0.&&ign(gl_FragCoord.xy)<=outgoing)discard;')
      }
    })
  }
  async load(){
    const {r}=this.stage
    const pack=await loadScan('./scan/meerkat-family.pak',loader(r))
    if(!pack)return false
    let ok=true
    async function ready(name:string,level=2){
      const a=await pack!.asset(name,level)
      for(const t of a.maps)await upload(r,t)
      return a
    }
    try{
      const [red,cracks,litter]=await Promise.all(groundNames.map(n=>ready(n)))
      const b=this.ground
      ;[b.red.value,b.redN.value]=red.maps
      ;[b.cracks.value,b.cracksN.value]=cracks.maps
      ;[b.litter.value,b.litterN.value]=litter.maps
      this.changes.push({fade:b.scanned,old:[]})
    }catch{ok=false}
    for(const id of Object.keys(modelNames) as Id[]){
      try{
        const a=await ready(modelNames[id],id==='snag'?1:2)
        await this.mount(id,a)
      }catch{ok=false}
    }
    pack.close()
    return ok
  }
  async mount(id:Id,a:Asset){
    const {land,grass,r,scene,view}=this.stage,geo=a.mesh!,arr=this.layout[id],blade=id==='tuft'
    await detailFrame()
    const fade={value:0},mat=surface(id,a,fade,this.ground)
    if(blade)geo.scale(4.6,2.1,4.6)
    const m=new T.InstancedMesh(geo,mat,blade?grass.near.instanceMatrix.count:arr.length)
    m.name=modelNames[id];m.receiveShadow=true;m.castShadow=id==='snag';m.renderOrder=blade?1:2
    if(blade){m.instanceMatrix=grass.near.instanceMatrix;m.count=grass.near.count;m.frustumCulled=false}
    else arr.forEach((v,i)=>m.setMatrixAt(i,v))
    // Compile for the same linear multisample target as Post.render. Compiling for
    // the canvas instead causes a second program lookup on the first live draw.
    await detailFrame()
    const previous=r.getRenderTarget()
    let compiled:Promise<unknown>
    try{
      r.setRenderTarget(this.stage.post.rt)
      compiled=r.compileAsync(m,view.cam,scene)
    }finally{r.setRenderTarget(previous)}
    await compiled
    await detailFrame()
    const old:T.Object3D[]=[]
    if(!blade&&id!=='pebble'){
      const ao=land.contacts,span=id==='snag'?1.35:id==='twig'?.39:id==='shrub'?1:id==='ledge'?1.82:2.65
      const first=ao.count
      for(const matrix of arr){
        const q=matrix.clone().scale(new T.Vector3(span,1,id==='twig'?1.23:span))
        const e=q.elements
        e[13]=ground(e[12],e[14])+.028
        ao.setMatrixAt(ao.count++,q)
      }
      ao.instanceMatrix.addUpdateRange(first*16,arr.length*16)
      ao.instanceMatrix.needsUpdate=true;ao.boundingSphere=null
    }
    land.root.traverse(o=>{if(o.userData.scan===id)old.push(o)})
    // Preserve the fourth chapter's camera hide callbacks and the existing den layout.
    if(id==='stone'||id==='shrub'){
      const cover=id==='stone'?this.stage.wild.rockCover:this.stage.wild.shrubCover
      cover.geometry=id==='stone'?geo.clone().translate(0,-.5,0).scale(.82,1.6,.95):geo
      cover.material=mat;cover.boundingSphere=null
      if(id==='stone'){
        land.scatter.stones(geo,a.maps[0])
        const embedded=this.stage.den.stones
        embedded.geometry=cover.geometry
        embedded.material=mat
        embedded.boundingSphere=null
      }
    }
    if(blade)this.blades=m
    else if(id!=='snag'){
      geo.computeBoundingSphere()
      const bounds=arr.map(matrix=>{
        const b=geo.boundingSphere!.clone()
        // Account for the shader's stem sway and the raised pebble crest.
        if(id==='shrub')b.radius+=.6
        if(id==='pebble')b.radius+=1.7*(Math.abs(b.center.y)+b.radius+.02)
        return b.applyMatrix4(matrix)
      })
      m.frustumCulled=false // Individual expanded bounds above include vertex displacement.
      this.local.push({mesh:m,sites:arr,bounds,visible:arr.slice()})
      this.last.x=Infinity
    }
    land.root.add(m)
    this.changes.push({fade,old})
  }
  update(dt:number){
    if(this.blades)this.blades.count=this.stage.grass.near.count
    // Don't submit the other end of the migration route with every gravel patch.
    const cam=this.stage.view.cam.position
    if(!this.stage.g.den){
      if(this.last.distanceToSquared(cam)>16)this.last.copy(cam)
      for(const {mesh,sites,bounds,visible} of this.local){
        let n=0,first=sites.length
        for(let i=0;i<sites.length;i++){
          const matrix=sites[i],e=matrix.elements
          if((e[12]-this.last.x)**2+(e[14]-this.last.z)**2>42*42||!this.stage.fr.intersectsSphere(bounds[i]))continue
          if(visible[n]!==matrix){
            visible[n]=matrix;mesh.setMatrixAt(n,matrix);first=Math.min(first,n)
          }
          n++
        }
        if(first<n){
          if(mesh.instanceMatrix.updateRanges.length)first=0 // fast-forward may update several times before rendering
          mesh.instanceMatrix.clearUpdateRanges()
          mesh.instanceMatrix.addUpdateRange(first*16,(n-first)*16);mesh.instanceMatrix.needsUpdate=true
        }
        if(first<n||mesh.count!==n)mesh.boundingSphere=null
        mesh.count=n
      }
    }
    for(let i=this.changes.length-1;i>=0;i--){
      const {fade,old}=this.changes[i]
      fade.value=Math.min(1,fade.value+dt*1.7)
      for(const o of old)o.userData.outgoing.value=fade.value
      if(fade.value===1){
        for(const o of old)o.visible=false
        this.changes.splice(i,1)
      }
    }
  }
}
