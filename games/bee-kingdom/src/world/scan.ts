import * as T from 'three'
import { HOME,NEWHOME,groundY,rng } from '../game/field'
import { initScan,loadScan,disposeScanLoader } from '../render/scan'
import { uploadTexture } from '../render/upload'
import { reflectionGLSL } from '../render/reflection'
import { batch,flush,mat,put,rot,scale,tau,upload,v } from './surface'
import { terrainGLSL } from './litter'
import { loadMaterials } from './tex'
import { bladeLight,oakSkin,terrainColor,type Light } from './materials'

export const scans=['clovers_e767','leafy_dandelions_2017','rough_meadow_grass_82b4',
  'wild_grass_50d9','tree_bark_4ff7','oak_tree_trunk_6d6c','forest_terrain_8a89',
  'nordic_forest_ledge_moss_small_02_aa3c','mossy_forest_floor_31b1'] as const

// Local XYZ in metres, world in cm. Only the trunk shell is replaced. The
// landing lip, flight tunnel and branch with the swarm anchor stay in place.
const vertexShader=terrainGLSL+`
attribute float wind;
#ifndef USE_INSTANCING
  attribute vec4 anchor,turn;
  uniform vec2 dimensions;
#endif
uniform float clock,storm,kind;
varying vec2 st;
varying vec3 wp,wn,seed;
varying float rise;
void main(){
  st=uv;
  #ifdef USE_INSTANCING
    seed=instanceColor;
    vec3 root=instanceMatrix[3].xyz;
    mat3 basis=mat3(instanceMatrix);
  #else
    vec3 root=anchor.xyz/vec3(8.,64.,8.);
    seed=vec3(0.,0.,1.+.42*turn.w);
    vec2 az=turn.xy;
    float lean=turn.z*.17;
    float width=dimensions.x*anchor.w/2048.;
    float h=dimensions.y*anchor.w/2048.;
    float fade=1.-smoothstep(.37,.49,length(root.xz-cameraPosition.xz)/(kind<.5?382.:kind<4.?522.:690.));
    if(kind<4.)fade*=1.-smoothstep(137.,194.,cameraPosition.y-root.y);
    mat3 basis=mat3(vec3(az.x,0.,-az.y)*width,vec3(az.y*lean,1.,az.x*lean)*h*max(.001,fade),
      vec3(az.y,-lean,az.x)*width);
  #endif
  vec3 offset=basis*position;
  vec3 n=basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2])));
  if(kind==5.){
    // Fit both entrances without moving the simulation or deforming the root flare.
    float h=seed.y,rad=seed.x;
    float y=offset.y+root.y;
    vec2 axis=offset.xz+vec2(5.,-4.)*smoothstep(0.,140.,y);
    float d=length(axis);
    float r=rad+clamp((h-y)*.064,-12.,7.)+clamp((d-41.)*.36,-4.,4.);
    float throat=(1.-smoothstep(12.,44.,abs(y-h)))*(1.-smoothstep(10.,30.,abs(axis.x)));
    offset.xz=axis/max(.001,d)*mix(r,rad,throat)*smoothstep(.01,7.,d);
    offset.xz=mix(axis,offset.xz,smoothstep(7.,75.,y));
  }else if(kind==4.){
    // Curve into the root flare at both ends, including on the thicker second oak.
    vec2 axis=root.xz-(root.z< -1350.?vec2(120.,-2750.):vec2(0.));
    float y=position.y/1.2;
    offset.xz+=normalize(axis)*((root.z< -1350.?7.:0.)+8.*sin(3.14159*y)-6.);
  }else if(kind<4.){
    float wave=sin(clock*1.75+root.x*.052+root.z*.029);
    offset.x+=wind*(wave*1.66+storm*5.);
    offset.z+=wind*.72*sin(clock*1.2+root.x*.041);
    // Bend away from the lens and keep the bee visible through the tall fringe.
    vec3 p=root+offset;
    offset.y-=wind*(1.-smoothstep(1.9,6.,length(p-cameraPosition)))*9.;
  }
  wp=root+offset;
  if(kind>=6.){
    float ground=soilHeight(wp.xz);
    wp.y+=ground-soilHeight(root.xz);
    rise=wp.y-ground;
  }else rise=kind==4.?8.:kind<4.?offset.y-1.35:wp.y-soilHeight(wp.xz);
  wn=normalize(n);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`
const fragmentShader=reflectionGLSL+`
uniform sampler2D albedo,detailMap,floorColor,barkColor,barkRelief;
uniform vec3 sunDir,haze,player;
uniform float kind,storm,rain,dusk,scanFade;
#ifdef SCAN_TREE
  ${terrainColor}
  ${oakSkin}
#endif
#ifdef SCAN_PLANT
  ${bladeLight}
#endif
varying vec2 st;
varying vec3 wp,wn,seed;
varying float rise;
void main(){
  if(scanFade<1. && fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403)))>=scanFade)discard;
  vec3 view=cameraPosition-wp;
  float dist2=dot(view,view);
  #ifdef SCAN_TREE
  if(kind==5.){
    vec3 hole=seed.y<130.?vec3(0.,120.,-38.):vec3(120.,150.,-2702.);
    vec3 gap=wp-hole;
    vec2 oval=gap.xy/vec2(4.73,7.47);
    if(abs(gap.z)<13. && dot(oval,oval)<1.)discard;
  }
    // 主幹用青苔取代原本的底色取樣，仍保留掃描網格的凹凸和遮蔽。
    vec4 tex=vec4(1.);
    vec2 detailUV=kind==4.?st*2.:st;
    if(kind==4.)tex.rgb=timber(texture2D(albedo,detailUV).rgb);
  #else
    vec2 detailUV=st;
    vec4 tex=texture2D(albedo,st);
  #endif
  float coverage=1.;
  #ifdef SCAN_PLANT
    float aa=max(.055,fwidth(tex.a)*.58);
    coverage=smoothstep(.43-aa,.43+aa,tex.a);
    vec3 gap=wp-player;
    if(coverage<.08 || dot(gap,gap)<.92*.92 || dist2<.64)discard;
  #endif
  vec4 data=texture2D(detailMap,detailUV);
  vec3 n=normalize(wn),eye=view*inversesqrt(dist2);
  if(dot(n,eye)<0.)n=-n;
  vec3 x=dFdx(wp),y=dFdy(wp),a=cross(y,n),b=cross(n,x);
  vec2 u=dFdx(st),w=dFdy(st);
  vec3 t=a*u.x+b*w.x,f=a*u.y+b*w.y;
  vec2 slope=data.xy*2.-1.;
  #ifdef SCAN_TREE
  if(kind==5.){
    // Keep the scan's native UV islands and layer centimetre-scale relief over them.
    vec2 axis=wp.xz-(seed.y<130.?vec2(0.):vec2(120.,-2750.));
    // Project along the circumference. Whole turns keep the seam closed behind the tree.
    vec2 facing=seed.y<130.?axis:-axis;
    vec2 wood=vec2(atan(facing.x,-facing.y)*floor(seed.x*1.03+.5)/6.283185,wp.y*.164);
    wood.x+=.054*sin(wood.y*1.5+axis.x*.13);
    vec4 fibres=texture2D(barkRelief,wood);
    vec3 oak=texture2D(barkColor,wood).rgb;
    float closeUp=1.-smoothstep(26.,89.,sqrt(dist2));
    tex.rgb=mossyBark(oak*(.89+.25*fibres.a),wp,n.y+.35*(fibres.y*2.-1.));
    // Bark relief uses the same world-space axes as its colour, not the trunk UV islands.
    vec3 tangent=normalize(vec3(-axis.y,0.,axis.x)+vec3(.0001));
    vec2 grooves=fibres.xy*2.-1.;
    n=normalize(n+(.38+.31*closeUp)*(tangent*grooves.x+vec3(0.,grooves.y,0.)));
  }
  #endif
  n=normalize(n+.76*(slope.x*t+slope.y*f)*inversesqrt(max(1.e-14,max(dot(t,t),dot(f,f)))));
  float sun=dot(n,sunDir),edge=1.-clamp(dot(n,eye),0.,1.),rim=edge*edge*edge;
  vec3 base=tex.rgb*seed.z;
  float wet=rain;
  #ifndef SCAN_PLANT
  if(kind>=5. && rise<3.){
    vec4 moss=texture2D(floorColor,wp.xz/110.);
    base=mix(moss.rgb*.65,base,smoothstep(-.2,2.1,rise+(tex.g-moss.a)*.88));
  }
  #endif
  vec3 direct=mix(vec3(1.36,1.13,.81),vec3(1.4,.58,.19),dusk)*(1.-.46*storm);
  vec3 ambient=mix(vec3(.34,.4,.32),vec3(.48,.52,.6),storm)*(.86+.25*n.y);
  vec3 c=base*(ambient+direct*max(0.,sun));
  #ifdef SCAN_PLANT
    float shade=mix(.52,1.,smoothstep(-.1,6.,rise))*(.36+.64*data.a);
    float back=max(0.,dot(-eye,sunDir)),through=back*back*back;
    if(kind>=2.)c=grassLight(base,sun,through,shade);
    else c+=base*direct*(.41*max(0.,-sun)+.55*through+.16);
    if(kind<2. && dist2<72.*72.){
      // Sub-millimetre hairs along the cutout and bead normals in leaf UV space.
      float fuzz=fract(sin(dot(floor(st*1250.),vec2(17.,41.)))*134.8);
      c+=vec3(.71,.77,.29)*(.16+through)*(.12+rim)*fuzz*(1.2-.78*tex.a);
      vec2 grid=st*32.,cell=floor(grid);
      vec2 p=fract(grid)-.5-.26*sin(cell.yx*12.37);
      float bead=1.-smoothstep(.074,.113,length(p*vec2(1.,.82+.22*sin(cell.x))));
      bead*=step(.76,fract(sin(dot(cell,vec2(12.7,51.2)))*381.));
      if(bead>0.){
        n=normalize(n+bead*11.*(normalize(t+vec3(.000001))*p.x+normalize(f+vec3(.000001))*p.y));
        wet=max(wet,bead);
        c+=bead*vec3(.57,.74,.65)*(.16+2.1*pow(max(0.,dot(n,normalize(eye+sunDir))),49.));
      }
    }
  #else
    float shade=mix(.52,1.,smoothstep(-.1,2.7,rise))*(.36+.64*data.a);
  #endif
  float rough=mix(data.b,.09,wet*.87);
  // 草葉的遮蔽已算進透光，濕葉仍沿用原本的天空反射。
  if(kind!=2. && kind!=3.)c*=shade;
  c+=reflectedSky(reflect(-eye,n),rough)*(.022+.12*rim+.19*wet)*(1.-rough*.72)*shade;
  #ifdef SCAN_TREE
    c=max(c,base*.31);
  #endif
  float fog=.00069+storm*.00039-dusk*.00027;
  gl_FragColor=vec4(mix(c,haze,1.-exp(-dist2*fog*fog)),coverage);
}`

function contact(scene:T.Scene,u:Light){
  const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:terrainGLSL+`
      attribute vec4 anchor;varying vec2 q;
      void main(){
        vec3 p=anchor.xyz/vec3(8.,64.,8.)+position*anchor.w/64.;
        p.y=soilHeight(p.xz)+.13;
        float span=anchor.w<1550.?522.:690.;
        float fade=1.-smoothstep(.37,.49,length(p.xz-cameraPosition.xz)/span);
        float a=dot(anchor.xz,vec2(.19,.57));
        q=mat2(cos(a),sin(a),-sin(a),cos(a))*(uv*2.-1.)/max(.01,fade);
        q.y*=1.31;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`uniform float scanFade;varying vec2 q;
      void main(){vec2 p=q+vec2(.12*q.y*q.y,.063*sin(q.x*7.));float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.013,.008,.002,.52*a*a*scanFade);}`})
  return compact(scene,m,180,new T.PlaneGeometry(2,2,3,3).rotateX(-Math.PI/2),true)
}

// Fixed-point cm and a normalized azimuth. 12 bytes per clump instead of
// changing 16 floats and a colour for each small shift of the viewing cone.
function compact(scene:T.Scene,m:T.Material,capacity:number,source:T.BufferGeometry,shadow=false){
  const anchor=new T.InstancedBufferAttribute(new Int16Array(capacity*4),4)
  const turn=new T.InstancedBufferAttribute(new Int8Array(capacity*4),4,true)
  const g=new T.InstancedBufferGeometry()
  function bind(src:T.BufferGeometry){
    if(g.index)g.dispose()
    g.setIndex(src.index)
    for(const [name,a] of Object.entries(src.attributes))g.setAttribute(name,a)
  }
  bind(source)
  g.setAttribute('anchor',anchor)
  if(!shadow)g.setAttribute('turn',turn)
  const mesh=new T.Mesh(g,m)
  mesh.frustumCulled=mesh.visible=false
  scene.add(mesh)
  let count=0,first=capacity,last=-1
  function write(p:T.Vector3,size:number,item?:typeof undergrowth[number]){
    const x=Math.round(p.x*8),y=Math.round(p.y*64),z=Math.round(p.z*8),w=Math.round(size*(shadow?64:2048))
    if(anchor.getX(count)!==x || anchor.getY(count)!==y || anchor.getZ(count)!==z || anchor.getW(count)!==w){
      anchor.setXYZW(count,x,y,z,w)
      if(item)turn.setXYZW(count,item.cs,item.sn,item.lean,(item.tint-1)/.42)
      first=Math.min(first,count)
      last=count
    }
    count++
  }
  // 只排通過篩選的草花，每批至多 18 株。先決定名額，再排序，避免改變植株分布。
  const queue=Array.from({length:!shadow && m.alphaToCoverage?capacity:0},
    ()=>({p:new T.Vector3(),distance:0,item:undefined as typeof undergrowth[number]|undefined}))
  let pending=0
  return {mesh,bind,get full(){return count+pending>=capacity},
    add(p:T.Vector3,size:number,item?:typeof undergrowth[number],distance=0){
      if(!queue.length){write(p,size,item);return}
      const next=queue[pending]
      let i=pending++
      while(i>0 && queue[i-1].distance>distance){queue[i]=queue[i-1];i--}
      queue[i]=next
      next.p.copy(p);next.distance=distance;next.item=item
    },
    finish(){
      if(pending){
        mesh.renderOrder=queue[0].distance/(90000+queue[0].distance)
        for(let i=0;i<pending;i++){
          const {p,item}=queue[i]
          write(p,item!.size,item)
        }
        pending=0
      }
      mesh.visible=count>0
      g.instanceCount=count
      if(last>=first){
        upload(anchor,last-first+1,first)
        if(!shadow)upload(turn,last-first+1,first)
        first=capacity;last=-1
      }
      count=0
    }}
}
type Small=ReturnType<typeof compact>
const widths=[119,98,79,91,0,0,39,72],heights=[203,163,82,118,0,0,39,76]
type Pack=NonNullable<Awaited<ReturnType<typeof loadScan>>>
export function forest(scene:T.Scene,u:Light){
  const shadow=contact(scene,u)
  const batches:ReturnType<typeof batch>[]=[]
  const small:Small[]=[]
  const slots=scans.slice(0,8).map((name,i)=>{
    const albedo={value:null as T.Texture|null},detailMap={value:null as T.Texture|null}
    // 只特化原有的三種片段程式。地表和草叢仍共用同一支頂點程式。
    const category=i<4?'#define SCAN_PLANT\n':i<6?'#define SCAN_TREE\n':''
    const m=new T.ShaderMaterial({uniforms:{...u,albedo,detailMap,kind:{value:i},dimensions:{value:new T.Vector2(widths[i],heights[i])}},
      vertexShader,fragmentShader:category+fragmentShader,alphaToCoverage:i<4,side:T.DoubleSide})
    const makeSmall=(capacity:number,order:number)=>{
      const g=new T.PlaneGeometry()
      g.setAttribute('wind',new T.Float32BufferAttribute([0,0,0,0],1))
      const b=compact(scene,m,capacity,g)
      b.mesh.name=name
      b.mesh.renderOrder=order
      small.push(b)
      return b
    }
    if(i===4||i===5){
      const g=new T.PlaneGeometry()
      g.setAttribute('wind',new T.Float32BufferAttribute([0,0,0,0],1))
      const tree=batch(g,m,i===4?4:2,scene)
      tree.name=name;tree.visible=false
      batches.push(tree)
      return {tree,albedo,detailMap}
    }
    const near=makeSmall([7,8,7,5,0,0,2,3][i],0)
    const mid=makeSmall(i<4?18:9,1)
    return {near,mid,albedo,detailMap}
  })
  let ready=false,closed=false,pack:Pack|undefined
  // Warm the new buffers through the normal meadow pass with zero coverage.
  // One geometry per frame, including the first upload of the scanned oak.
  const warm:T.Mesh[]=[]
  let cursor=0
  async function attach(source:Pack,r?:T.WebGLRenderer){
    pack=source
    // Keep at most two scan requests active instead of releasing every decode at Play.
    const fetchAsset=async (name:string,i:number)=>{
      const [main,mid]=await Promise.all([source.get(name,i===6?1:0),slots[i]?.mid?source.get(name,2):null])
      if(r)for(const tex of main.maps)await uploadTexture(r,tex)
      return {main,mid}
    }
    const assets:Awaited<ReturnType<typeof fetchAsset>>[]=[]
    for(let i=0;i<scans.length;i+=2){
      if(closed)return
      if(r)await new Promise(requestAnimationFrame)
      assets.push(...await Promise.all(scans.slice(i,i+2).map((name,j)=>fetchAsset(name,i+j))))
    }
    if(closed)return
    for(const [i,slot] of slots.entries()){
      if(r)await new Promise(requestAnimationFrame)
      if(closed)return
      const {main,mid}=assets[i]
      slot.albedo.value=main.maps[0];slot.detailMap.value=main.maps[1]
      if(slot.tree){
        slot.tree.geometry.dispose()
        slot.tree.geometry=main.mesh!
      }else{
        slot.near.bind(main.mesh!)
        slot.mid.bind(mid!.mesh!)
      }
    }
    u.floorColor.value=assets[8].main.maps[0];u.floorRelief.value=assets[8].main.maps[1]
    u.barkColor.value=assets[4].main.maps[0];u.barkRelief.value=assets[4].main.maps[1]
    if(r){
      await new Promise(requestAnimationFrame)
      warm.push(...batches,...small.map(b=>b.mesh))
    }else ready=true
  }
  async function load(r:T.WebGLRenderer){
    const source=await loadScan('./scan/bee-kingdom.pak')
    if(!source)return
    try{
      await loadMaterials(r)
      if(closed){source.dispose();return}
      initScan(r)
      await attach(source,r)
    }
    catch{source.dispose()}
    finally{source.finish();disposeScanLoader()}
  }

  const e=new T.Euler(),ball=new T.Sphere(),vp=new T.Matrix4(),frustum=new T.Frustum()
  function update(cam:T.PerspectiveCamera,dt:number){
    if(!ready){
      if(!warm.length)return
      if(cursor){
        const previous=warm[cursor-1]
        previous.visible=false
        previous.geometry.setDrawRange(0,Infinity)
      }
      if(cursor<warm.length){
        const o=warm[cursor++]
        o.geometry.setDrawRange(0,3)
        if(o instanceof T.InstancedMesh)o.count=1
        else (o.geometry as T.InstancedBufferGeometry).instanceCount=1
        o.visible=true
        return
      }
      ready=true
    }
    if(u.scanFade.value<1){
      u.scanFade.value=Math.min(1,u.scanFade.value+dt*1.6)
      if(u.scanFade.value===1)for(const o of scene.children)if(o.userData.shellEnd)
        (o as T.Mesh).geometry.setDrawRange(o.userData.shellEnd,Infinity)
    }
    for(const b of batches)b.count=0
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    for(let j=0;j<2;j++){
      const home=j?NEWHOME:HOME
      const {x,y,z}=home.hole,base=j?-2750:0
      ball.center.set(x,254,base);ball.radius=310
      if(!frustum.intersectsSphere(ball))continue
      put(slots[5].tree!,mat.makeScale(j?57:50,136,j?57:50).setPosition(x,-23,base),Math.abs(z-base),y,1.18)
      for(const side of [-1,1]){
        // Bark grows from the root collar, away from the entrance.
        const angle=side*(.67+.14*j)
        v.set(x+Math.sin(angle)*40,-8,base+(j?-1:1)*Math.cos(angle)*40)
        rot.setFromEuler(e.set(.14,Math.PI*(1-j)-angle,.045*side))
        put(slots[4].tree!,mat.compose(v,rot,scale.set(35,45,32)),0,0,1.06)
      }
    }
    populate(cam,u.coverDensity.value,frustum,ball,slots,shadow)
    for(const b of batches)flush(b)
    for(const b of small)b.finish()
    shadow.finish()
  }
  return {load,attach,update,dispose(){closed=true;pack?.dispose()}}
}

// A toroidal patch: wrap only beyond the fade radius. Each tuft has its own
// siblings, tilt and pigment. Reuse the same positions on the return flight.
const random=rng(7214)
const undergrowth=[0,1,2,3,6,7].flatMap(kind=>{
  const plants=kind<4,span=kind===0?382:plants?522:690,items=[]
  for(let j=0;j<(plants?29:14);j++){
    const cx=random()*span,cz=random()*span
    for(let k=0;k<(plants?3:2);k++){
      const a=tau*random(),radius=k*(plants?12:29)
      const size=(plants?.86:.66)+random()*(plants?.53:.46)-k*.064
      const w=widths[kind]*size
      const lean=(random()-.5)*(plants?1.8:.61),angle=tau*random()
      items.push({kind,x:cx+radius*Math.cos(a),z:cz+radius*Math.sin(a),span,cs:Math.cos(angle),sn:Math.sin(angle),lean,
        tint:.9+random()*.39,rank:random(),size,w})
    }
  }
  return items
})
function populate(cam:T.PerspectiveCamera,density:number,frustum:T.Frustum,ball:T.Sphere,
  slots:{near?:Small,mid?:Small}[],shadow:Small){
  const eye=cam.position,altitude=eye.y-groundY(eye.x,eye.z)
  for(const item of undergrowth){
    const {kind,span,size,w}=item,plant=kind<4
    if((plant && altitude>194) || item.rank>density)continue
    const x=item.x+span*Math.round((eye.x-item.x)/span),z=item.z+span*Math.round((eye.z-item.z)/span)
    const sq=(x-eye.x)**2+(z-eye.z)**2
    if(sq>(span*.49)**2 || x*x+z*z<56**2 || (x-120)**2+(z+2750)**2<60**2)continue
    const y=groundY(x,z)
    ball.center.set(x,y+(plant?23:3),z)
    ball.radius=plant?51:kind===6?80:54
    if(!frustum.intersectsSphere(ball))continue
    const {near,mid}=slots[kind]
    const o=sq<(plant?51:98)**2 && !near!.full?near!:mid!
    if(o.full)continue
    v.set(x,y-(plant?1.35:kind===6?4.7:3.9)*size,z)
    o.add(v,size,item,ball.center.distanceToSquared(eye))
    shadow.add(v,w*(plant?.14:kind===6?1.38:.49))
  }
}
