import * as T from 'three'
import type { PlaceId } from '../contract'
import { BERGS, HOLES, crackZ, edgeZ, ground, hash, trailX } from '../field'
import { FRAG, VERT, mat } from './glsl'
import { stage } from './upload'
import { initScan, loadScan } from './scan'

export const names=['ice_cliff_82a9','ice_cliff_198d','large_ice_cliff_57a5','snow_embankment_3d10',
  'snow_pile_8e55','snow_hill_6188','snowy_ground_6034','snowy_rocks_pile_0427','rocky_snow_pile_f9c3']
export interface Deposit {
  id:number; x:number; y:number; z:number; width:number; height:number; depth:number
  yaw:number; sx:number; sz:number; seed:number; dist:number; viewZ:number
}

// Base centres and extents are in world metres. No new simulation obstacles.
export function deposits(place:PlaceId){
  const out:Deposit[]=[]
  const march=place==='march',edge=place==='edge'
  function add(id:number,x:number,z:number,w:number,h:number,d:number,yaw:number){
    const seed=hash(x,z),ice=id<3
    if(!ice&&((edge&&(z<edgeZ(x)+d*.55||HOLES.some(q=>Math.hypot(x-q.x,z-q.z)<q.r+w*.6)))||
      (march&&Math.abs(z-crackZ(x))<2+d*.5)))return
    const floor=(X:number,Z:number)=>ground(place,X,Z)
    const span=Math.max(.3,Math.min(w*.45,2)),sea=edge&&z<edgeZ(x)
    const tilt=(a:number,b:number)=>ice?0:Math.max(-.32,Math.min(.32,(a-b)/(2*span)))
    const sx=tilt(floor(x+span,z),floor(x-span,z)),sz=tilt(floor(x,z+span),floor(x,z-span))
    const sink=sea?.29:ice?.23+seed*.11:.17+seed*.16
    if(!ice){
      // Keep the sheltered core, jump approach and chick routes clear.
      const corridor=march?Math.abs(x-trailX(z)):edge?Math.min(Math.abs(x),Math.abs(x-4)):
        Math.min(Math.hypot(x,z)-3.5,Math.abs(x),Math.hypot(x+7,z-46),Math.hypot(x-6,z-99))
      if(corridor<w*.48+1.25)h=Math.min(h,.14)
    }
    const y=floor(x,z)-h*sink
    out.push({id,x,y,z,width:w,height:h,depth:d,yaw,sx,sz,seed,dist:0,viewZ:0})
  }
  for(const b of BERGS(place)){
    const {x,z,r,h,seed}=b
    const yaw=march?Math.sign(trailX(z)-x)*1.57+seed*.55-.28:Math.atan2(-x,-z)+(seed-.5)*.75
    if(b.kind===2){add(seed>.65?0:2,x,z,r*2,h*1.2,r*1.75,yaw);continue}
    // Face the trail on both banks. Reuse the five placements for the
    // cap, overlapping lower shelf, snow apron and two sizes of scree.
    const dx=Math.sin(yaw),dz=Math.cos(yaw)
    const rise=h*(b.kind===0?1.58:1.16)*(.81+.43*seed)
    add(b.kind===0?1:2,x,z,r*(2.05+seed*.61),rise,r*1.96,yaw)
    add(seed<.35?1:0,x-dx*r*.48,z-dz*r*.48,r*(3.8+seed*1.5),rise*(.34+.33*seed),r*1.82,yaw+.21)
    add(3,x+dx*r*.87,z+dz*r*.87,2.84*r,.49*r,1.08*r,yaw-.18)
    for(let j=0;j<2;j++){
      const u=(j?1:-1)*(.14+hash(x,j+2)*.74),s=r*(.26+.58*hash(z,j))
      add(j?8:2,x+r*(dx+u*dz),z+r*(dz-u*dx),s,s*(.39+.39*hash(j,x)),s*.86,yaw+j)
    }
  }
  // Broken floe boundaries. Overlap along the arc, stagger the second tier.
  if(march){
    for(const side of [-1,1])for(let i=0;i<18;i++){
      const z=i*21-15+hash(i,side)*4
      add(i%3===1?1:0,trailX(z)+side*(44+hash(side,i)*6),z,28+hash(i,side+8)*17,5+hash(i,8+side)**2*26,19,-side*1.57+.3*(hash(i,9)-.5))
    }
  }else{
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,r=119+hash(i,7)*9
      add(i%5===2?1:0,Math.sin(a)*r,Math.cos(a)*r,32+hash(i,6)*18,6+hash(i,4)**2*28,23,a+Math.PI+hash(i,3)*.22)
    }
  }
  // Eroded windrows beside the route. Shallow patches near the track, high
  // banks outside it, fans of smaller chunks towards the centre.
  const start=march?-10:edge?2:-24,end=march?312:edge?110:172
  for(let j=0;j<(end-start)/3.1;j++){
    const z=start+3.1*j+hash(j,41)*2.8,sign=j%2?1:-1
    const mid=march?trailX(z):edge?(z>16?4:1):0
    const x=mid+sign*(3.6+hash(j,20)*5),yaw=-.404+(hash(j,32)-.5)*.42
    const w=2.4+hash(j,29)*3.5
    add(j%3?5:3,x,z,w,w*(.09+.10*hash(j,12)),w*.56,yaw)
    add(6,mid+sign*(1.7+hash(j,5)*1.5),z+.9,1.4+w*.26,.09+.09*hash(j,15),.76,yaw)
    for(let k=0;k<3;k++){
      const s=.24+hash(j,k+75)**2*1.33
      add([4,7,8][(j+k)%3],x-sign*(.6+hash(k,j)*1.7),z+hash(j,k+13)*2-1,
        s,s*(.18+.22*hash(j,k+25)),s*.68,yaw+hash(k,j+32)*2.9)
    }
  }
  // Short leeward banks and storm debris lie well below a bird's shoulder.
  // The broken ice uses the same three cliff scans at a much smaller scale.
  for(let j=0;j<(end-start)/5;j++){
    const z=start+j*5+hash(33,j)*2,x0=march?trailX(z):edge&&z>14?4:0
    const side=hash(28,j)>.5?1:-1,x=x0+side*(2.33+hash(52,j)*1.41)
    const w=1.25+hash(68,j)*1.52
    add(3,x,z,w,.19+.11*hash(j,58),w*.46,-.48+.2*hash(71,j))
    if(!edge||z>5){
      const s=.32+.37*hash(19,j)
      add(j%3,x+side*.62,z-.7,s,s*.54,s*.7,hash(65,j)*6.28)
    }
  }
  if(edge)for(const side of [-1,1])for(let j=0;j<4;j++){
    const size=3+hash(side,j)*7
    add(2,side*(19+hash(41,j)*12),-11-j*12,size,size*.43,size*.82,j*1.4)
  }
  if(place==='colony')for(let j=0;j<54;j++){
    const a=j*2.4,r=9+hash(j,19)*38,w=2+hash(j,21)*6
    const x=Math.sin(a)*r,z=Math.cos(a)*r
    if(Math.abs(x)<5)continue
    add(j%2?3:5,x,z,w,w*.17,w*.44,-.4+hash(j,12)*.24)
    add(j%3?8:7,x-1.4,z-.6,w*.3,w*.14,w*.21,a)
  }
  return out
}

const vs=VERT+`
in vec2 uv; in vec4 base,extent; in vec2 slope;
out vec2 st; out vec3 W,N; out float height; flat out float seed;
uniform vec3 box;
void main(){
  vec3 scale=extent.xyz/box;
  vec3 p=position*scale,n=normal/scale;
  // The same tilted crown is used in the depth pass.
  if(extent.y>1.5){
    float tilt=(base.w-.5)*.49*extent.y/extent.x;
    float cap=smoothstep(.38,.96,p.y/extent.y);
    p.y+=tilt*p.x*cap;
    n.x-=tilt*n.y*cap;
  }
  p.xz=rot(-extent.w)*p.xz;n.xz=rot(-extent.w)*n.xz;
  height=p.y/extent.y;
  p.y+=dot(p.xz,slope);
  n.xz-=slope*n.y;
  seed=base.w;W=base.xyz+p;N=normalize(n);st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`
const fs=FRAG+`
in vec2 st; in vec3 W,N; in float height; flat in float seed;
uniform sampler2D colorTex,detailTex;
uniform float cliff;
void main(){
  vec3 toEye=uEye-W;
  float dist=length(toEye);
  if(hiddenByStorm(W,dist)){put(fogged(vec3(0.),W),1.);return;}
  vec3 n=normalize(N),eye=toEye/dist;
  vec3 wx=dFdx(W),wy=dFdy(W);
  vec3 a=cross(wy,n),b=cross(n,wx);
  vec2 x=dFdx(st),y=dFdy(st);
  vec3 t=a*x.x+b*y.x,v=a*x.y+b*y.y;
  // 掃描件縮放後，UV 過度拉長的斜面改沿主軸投影。保留其餘原始掃描。
  float tt=dot(t,t),vv=dot(v,v),span=max(1.e-16,tt+vv);
  float stretch=1.-smoothstep(.16,.45,2.*length(cross(t,v))/span);
  vec4 data=vec4(.5,.5,.71,.84);
  vec3 al=vec3(0.),bump=vec3(0.);
  if(stretch<.98){
    data=textureGrad(detailTex,st,x,y);
    al=textureGrad(colorTex,st,x,y).rgb;
    vec2 s=data.rg*2.-1.;
    bump=(t*s.x+v*s.y)*inversesqrt(max(1.e-12,max(tt,vv)))*.85;
  }else stretch=1.;
  if(stretch>.02){
    // Project the world derivatives along the same axis as the point. Taking
    // derivatives after changing axes creates a coarse mip stripe at the seam.
    vec3 axis=abs(n);
    bool top=axis.y>max(axis.x,axis.z);
    vec2 plane=top?W.xz:axis.x>axis.z?W.zy:W.xy;
    vec2 dx=top?wx.xz:axis.x>axis.z?wx.zy:wx.xy;
    vec2 dy=top?wy.xz:axis.x>axis.z?wy.zy:wy.xy;
    vec4 relief=textureGrad(uSurface,vec3(plane*.16,3.),dx*.16,dy*.16);
    vec3 tilt=top?vec3(relief.r-.5,0.,relief.g-.5):axis.x>axis.z?
      vec3(0.,relief.g-.5,relief.r-.5):vec3(relief.rg-.5,0.);
    al=mix(al,vec3(.69+.32*(relief.b-.5)),stretch);
    data.ba=mix(data.ba,vec2(.71,.84),stretch);
    bump=mix(bump,-tilt*.52,stretch);
  }
  n=normalize(n+bump);
  if(!gl_FrontFacing)n=-n;
  float ao=clamp(data.a,.2,1.);
  float h=smoothstep(.23,.57,height+.17*(ao-.5)+.14*(al.g-.5));
  float cap=smoothstep(.22,.86,n.y);
  vec3 snow=vec3(.81,.855,.92);
  if(cliff>.5){
    vec3 tint=mix(vec3(.32,.62,.78),snow,cap);
    vec3 ice=mix(tint*.47,tint*1.08,sqrt(clamp(al.g*ao,0.,1.)));
    al=mix(vec3(.038,.21,.34),ice,smoothstep(.05,.66,ao+.26*al.b));
  }else al=mix(al*vec3(.91,1.,1.09),snow,.24+.21*cap);
  al*=.93+.12*seed;
  al=mix(snow,al,mix(.10,1.,h));
  float sh=sunlit(W,n,.075);
  vec3 c=al*(ambient(n)*(.57+.33*ao)+uSunC*.31*sh*sat(dot(n,uSun)+.055));
  c*=mix(vec3(.78,.86,.94),vec3(1.),h)*(.72+.28*ao);
  float rim=1.-sat(dot(eye,n)),rim2=rim*rim,fresnel=rim2*rim2;
  c+=polar(reflect(-eye,n),data.b)*(.034+.37*fresnel)*(1.-data.b*.69);
  c+=uSunC*sh*.18*(1.-data.b)*pow(sat(dot(n,normalize(eye+uSun))),58.);
  put(fogged(c,W),1.);
}`
const contactVS=VERT+`
in vec4 base,extent; in vec2 slope; out vec2 corner;
void main(){
  corner=position.xz;
  vec2 q=rot(-extent.w)*(position.xz*extent.xz*.67);
  vec3 p=vec3(base.x+q.x,base.y+dot(q,slope)+.018,base.z+q.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
const contactFS=FRAG+`in vec2 corner;
void main(){
  vec2 q=corner;q.y+=.17*q.x*q.x;
  oC=vec4(.014,.043,.098,.34*(1.-smoothstep(.015,.92,dot(q,q))));
}`

function batch(geo:T.BufferGeometry,material:T.Material,capacity:number){
  const g=new T.InstancedBufferGeometry()
  g.index=geo.index
  for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k])
  const data=new T.InstancedInterleavedBuffer(new Float32Array(capacity*10),10)
  data.setUsage(T.DynamicDrawUsage)
  for(const [key,offset] of [['base',0],['extent',4],['slope',8]] as const)
    g.setAttribute(key,new T.InterleavedBufferAttribute(data,offset===8?2:4,offset))
  const mesh=new T.Mesh(g,material)
  mesh.frustumCulled=false
  g.instanceCount=0
  return {mesh,g,data,capacity,tris:geo.index!.count/3,selected:[] as Deposit[]}
}
type Batch=ReturnType<typeof batch>
const frontFirst=(a:Deposit,b:Deposit)=>a.viewZ-b.viewZ
function write(b:Batch,p:Deposit,ao=false){
  const i=b.g.instanceCount++*10,a=b.data.array
  a[i]=p.x;a[i+1]=ao?p.y+p.height*(p.id<3?.23+p.seed*.11:.17+p.seed*.16):p.y
  a[i+2]=p.z;a[i+3]=p.seed
  a[i+4]=p.width;a[i+5]=p.height;a[i+6]=p.depth;a[i+7]=p.yaw
  a[i+8]=p.sx;a[i+9]=p.sz
}
export class Shelf {
  group=new T.Group()
  casters=new T.Group()
  private shadows:Batch[]
  private list:Deposit[]=[]
  private visible:Deposit[]=[]
  private contact=batch(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),
    mat(contactVS,contactFS,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),112)
  private batches:Batch[]
  private last=new T.Vector3(Infinity,0,0)
  private forward=new T.Vector3()
  bytes=0
  constructor(private rows:Batch[][]){
    // Static, coarsest scanned silhouettes, only once per place / lighting change.
    this.shadows=rows.map(row=>{
      const base=row[2],box=(base.mesh.material as T.RawShaderMaterial).uniforms.box
      const depth=mat(vs,'precision highp float;out vec4 o;void main(){o=vec4(1.);}',{side:T.DoubleSide,u:{box}})
      const shadow=batch(base.g,depth,192)
      this.casters.add(shadow.mesh)
      return shadow
    })
    this.batches=[...rows.flat(),this.contact]
    for(const b of this.batches)this.group.add(b.mesh)
  }
  async upload(r:T.WebGLRenderer){
    for(const [b] of this.rows){
      const u=(b.mesh.material as T.RawShaderMaterial).uniforms
      await stage(r,u.colorTex.value)
      await stage(r,u.detailTex.value)
    }
  }
  reset(place:PlaceId){
    this.list=deposits(place)
    for(const b of this.shadows)b.g.instanceCount=0
    for(const p of this.list){
      const b=this.shadows[p.id]
      if(p.height>.28&&b.g.instanceCount<b.capacity)write(b,p)
    }
    for(const b of this.shadows){
      b.data.clearUpdateRanges();b.data.addUpdateRange(0,b.g.instanceCount*10)
      b.data.needsUpdate=true
    }
    this.last.x=Infinity
  }
  update(eye:T.Vector3,dir:T.Vector3,tan:number,under:boolean){
    this.bytes=0
    this.group.visible=!under
    if(under||this.last.distanceToSquared(eye)<.36&&this.forward.dot(dir)>.997)return
    this.last.copy(eye);this.forward.copy(dir)
    const cone=1/Math.sqrt(1+tan*tan),items=this.visible
    items.length=0
    for(const p of this.list){
      const x=p.x-eye.x,y=p.y+p.height*.5-eye.y,z=p.z-eye.z,d=Math.sqrt(x*x+y*y+z*z)
      p.viewZ=x*dir.x+y*dir.y+z*dir.z
      if(d>(p.id<3?245:14+p.width*8)||p.viewZ<cone*d-p.width-2)continue
      p.dist=d
      items.push(p)
    }
    items.sort((a,b)=>a.dist/(Math.min(a.width,9)+2)-b.dist/(Math.min(b.width,9)+2))
    for(const b of this.batches){b.g.instanceCount=0;b.selected.length=0}
    let remaining=66000,high=3,medium=7
    for(const p of items){
      const row=this.rows[p.id]
      const level=p.dist<5&&p.width>.85&&high>0?0:p.dist<12&&p.width>1.2&&medium>0?1:2
      const b=row[level]
      if(b.selected.length>=b.capacity||remaining<b.tris)continue
      if(!level)high--
      if(level===1)medium--
      remaining-=b.tris
      b.selected.push(p)
      if(p.dist<24&&p.width<4&&this.contact.g.instanceCount<this.contact.capacity)write(this.contact,p,true)
    }
    // Keep the original size-based selection and contact order. Sort the
    // opaque instances only after the geometry budget has been allocated.
    for(const b of this.batches){
      const {g,data,mesh,selected}=b
      if(selected.length){
        selected.sort(frontFirst)
        const z=selected[0].viewZ
        mesh.renderOrder=(z<12?-1:.5)+z*.001
        for(const p of selected)write(b,p)
      }
      mesh.visible=g.instanceCount>0
      if(!mesh.visible)continue
      data.clearUpdateRanges();data.addUpdateRange(0,g.instanceCount*10);data.needsUpdate=true
      this.bytes+=g.instanceCount*40
    }
  }
}

export async function prepareShelf(r:T.WebGLRenderer){
  if(!initScan(r))return null
  const pack=await loadScan('./scan/penguin-colony.pak')
  if(!pack)return null
  try{
    const shelf=new Shelf(await Promise.all(names.map(async(name,id)=>{
      const models=await Promise.all([0,1,2].map(l=>pack.get(name,l)))
      const first=models[0]
      if(!first)throw Error(name)
      first.geometry.computeBoundingBox()
      const box=first.geometry.boundingBox!.getSize(new T.Vector3())
      const material=mat(vs,fs,{side:T.DoubleSide,u:{box:{value:box},cliff:{value:+(id<3)},
        colorTex:{value:first.material.map},detailTex:{value:first.material.normalMap}}})
      return models.map((m,i)=>{
        if(!m)throw Error(name)
        return batch(m.geometry,material,[3,7,m.slot.limit][i])
      })
    })))
    pack.finish()
    return shelf
  }catch{pack.dispose();return null}
}
