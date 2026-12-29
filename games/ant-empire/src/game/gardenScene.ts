import * as T from 'three'
import { AntBody, BODY_H } from '../ants/rig'
import { V, clamp, smooth, lerp, rng } from '../core/math'
import { M, patch, slot, previews, sharpen, instDepth } from '../world/materials'
import type { Game } from './game'
import type { Garden } from './garden'

const PI=Math.PI, sin=Math.sin, cos=Math.cos
const tmp=V(),dir=V(),size=V(),matrix=new T.Matrix4(),q=new T.Quaternion(),euler=new T.Euler()
const axis=(d:number)=>smooth(14,68,d)*(10*sin(d*.032)+5*sin(d*.065))
const rise=(d:number)=>85+smooth(14,68,d)*(5*sin(d*.048)+9*sin(d*.015))
export function road(d:number,z:number,out:T.Vector3){
  return out.set(d-238,rise(d)-.006*z*z+.16*sin(z+d*.33),axis(d)+z)
}
export function arc(t:number,out:T.Vector3){
  return road(14*t,-6.6*sin(PI*t),out)
}
export function bed(i:number,out:T.Vector3){
  return out.set(980+20*(i%3),36,i<3?-9:10)
}

// 沿樹根的隆起、側邊分岔與凹槽取樣，UV 順著木纖維。根脊與腳掌同高。
function root(start:number,end:number,branch:number){
  const rows=Math.ceil((end-start)/2),cols=branch?9:22
  const geo=new T.PlaneGeometry(1,1,rows,cols),{position:p,uv}=geo.attributes
  for(let i=0;i<p.count;i++){
    const u=p.getX(i)+.5,v=-2*p.getY(i),d=lerp(start,end,u)
    const w=branch?6*(1-u*.9):20+sin(d*.072)*1.6+6*smooth(40,5,d)
    const z=v*w,edge=smooth(.62,1,Math.abs(v))
    road(d,z,tmp)
    tmp.y+=edge*(sin(11*v+d*.35)*1.2-24)+.16*cos(2*z+d*.43)
    if(branch){tmp.z+=branch*(15+u*22);tmp.y-=u*u*32+4}
    p.setXYZ(i,tmp.x,tmp.y,tmp.z)
    uv.setXY(i,d/38+.034*sin(8*v+d*.1),v*.88+.024*cos(d*.23+v))
  }
  geo.computeVertexNormals()
  return geo
}

// 葉面、切片和隊伍的葉帆都用葉脈的高度差擾動法線。切片與母葉共用切口頂點。
function foliage(){
  return patch(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.45,vertexColors:true}),{
    vPars:'varying vec2 vein;',vMain:`vein=uv;
      #ifdef USE_INSTANCING
      transformed.z+=.25*uv.x*uv.x*uWind*sin(uTime*2.8+instanceMatrix[3].x*.21);
      #endif
    `,
    fPars:'varying vec2 vein; float relief;',
    fMap:`float r=abs(vein.y);
      float side=abs(fract(vein.x*8.-r*1.65-.56*r*r+.08*sin(vein.x*17.))-.5);
      float veinMask=1.-min(smoothstep(.004,.048,r),smoothstep(.006,.084,side));
      float grain=vn(vec3(vein*vec2(74.,51.),4.));
      relief=veinMask*.68+grain*.32;
      diffuseColor.rgb*=mix(.64,1.13,grain)+veinMask*.5;
      diffuseColor.rgb+=vec3(.055,.046,.006)*veinMask;`,
    fNormal:`{vec3 x=dFdx(-vViewPosition),y=dFdy(-vViewPosition),a=cross(y,normal),b=cross(normal,x);
      float det=dot(x,a);normal=normalize(max(abs(det),1.e-7)*normal-sign(det)*.19*(dFdx(relief)*a+dFdy(relief)*b));}`,
    trans:'gTrans=.65;gTransCol=vec3(1.4,1.5,.38);'
  })
}
function surface(cols:number,rows:number,point:(u:number,v:number,i:number)=>void){
  const geo=new T.PlaneGeometry(1,1,cols,rows),p=geo.attributes.position
  const color=new T.BufferAttribute(new Float32Array(3*p.count),3)
  geo.setAttribute('color',color)
  const uv=geo.attributes.uv
  for(let i=0;i<p.count;i++){
    const u=p.getX(i)+.5,v=.5-p.getY(i)
    point(u,v,i);p.setXYZ(i,tmp.x,tmp.y,tmp.z);uv.setXY(i,dir.x,dir.y)
    color.setXYZ(i,size.x,size.y,size.z)
  }
  geo.computeVertexNormals()
  return geo
}
function leaf(piece:boolean){
  return surface(piece?42:126,piece?9:22,(u,v)=>{
    const x=piece?u*14:42*u-14,t=clamp(x/14,0,1)
    const cut=-6.6*sin(PI*t),rib=sin(PI*(x+14)/42)**.75
    const edge=1.7*sin(t*PI)+.22*sin(x*3)*sin(t*PI)
    const z=piece?lerp(cut,edge,v):lerp(-23*rib,cut,v)
    road(x,z,tmp)
    tmp.y+=.52+.14*sin(x*1.7+z)*sin(PI*v)+smooth(7,22,-z)*3.4
    if(piece)tmp.sub(origin)
    dir.set((x+14)/42,(z+3.2)/8,0)
    size.set(.12+.04*u,.33+.13*v,.026+.017*u)
  })
}
const origin=road(14,0,V())
function sail(){
  return surface(6,2,(u,v)=>{
    const w=sin(u*PI)**.72
    tmp.set((v-.5)*w*5.6+u*2.7,u*8,.84*w*(1-v)+.35*sin(5*u))
    dir.set(u,v*2-1,0);size.set(.9,.94+.06*w,.84)
  })
}

// 橋腳的木紋沿枝條延伸，落土的一端較粗，避免長枝把一張樹皮拉成色塊。
function limb(pts:T.Vector3[],radius:number){
  const line=new T.CatmullRomCurve3(pts)
  const geo=new T.TubeGeometry(line,12,radius,9),{position:p,uv}=geo.attributes
  for(let j=0;j<p.count;j++){
    const u=uv.getX(j),v=uv.getY(j)
    line.getPointAt(u,tmp)
    dir.fromBufferAttribute(p,j).sub(tmp)
    tmp.addScaledVector(dir,.76+.53*u+.11*cos(6*PI*v+3*u))
    p.setXYZ(j,tmp.x,tmp.y,tmp.z)
    uv.setXY(j,1.5*v+.06*sin(9*u),u*4.5)
  }
  geo.computeVertexNormals()
  return geo
}

// 遠景把三節身體與六條折腿合成一個低面數網格；近景保留原本的骨架工蟻。
function carriers(){
  const xyz:number[]=[],idx:number[]=[]
  for(const [x,w,h] of [[-1.7,1.1,.74],[0,.84,.48],[1.24,.75,.69]]){
    const j=xyz.length/3
    xyz.push(x-w,0,0,x+w,0,0,x,h,0,x,0,h,x,-h,0,x,0,-h)
    for(let k=0;k<4;k++){
      const a=j+k+2,b=j+(k+1)%4+2
      idx.push(j,a,b,j+1,b,a)
    }
  }
  for(const s of [-1,1])for(const t of [-1,0,1]){
    const j=xyz.length/3
    xyz.push(t*.48,0,0,t*1.25,.21,s*.94,t*1.25+.17,.15,s*.89,t*1.8,-1.14,s*1.61)
    idx.push(j,j+1,j+2,j+1,j+2,j+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}

// 菌床向外一層層隆起，背面的洞壁內縮，讓斜上方鏡頭能看進剖面。
function soil(){
  const geo=new T.PlaneGeometry(160,150,82,72),p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=-p.getY(i)
    const r=Math.hypot(x*.78,z)+sin(x*.3+z*.05)*2+cos(z*.26-x*.09)*2
    const wall=smooth(36,54,r)*(1-smooth(2,28,z))
    const rough=sin(x*1.3+z)*.45+cos(z*.57-x*.32)
    // 外圈再向外展開，封住橫向廣角拉遠後看得到的兩角，前方仍保留剖面。
    const lip=smooth(61,75,Math.max(Math.abs(x),Math.abs(z)))
    const top=lip*(1-smooth(4,37,z))
    p.setXYZ(i,1000+x*(1-wall*.13+lip*1.9),36+wall*(44+rough*4)+rough*(.12+smooth(33,45,r)*2)+top*115,z*(1-wall*.15+lip*.8))
  }
  geo.computeVertexNormals()
  return geo
}
// 斜光落在泥土與菌床上。沿洞壁改用直立投影，避免紋理被拉成直線。
function earth(){
  return patch(new T.MeshStandardMaterial({roughness:.91,side:T.DoubleSide}),{
    uniforms:{soil:slot('soil'),soilN:slot('soil_n')},
    vPars:'varying vec3 wallUV;',vMain:'wallUV=normal;',
    fPars:'varying vec3 wallUV; uniform sampler2D soil,soilN; vec3 grit; float warmth;',
    fMap:`{
      vec3 n=normalize(wallUV);
      vec2 st=vec2(vW.x+.34*vW.z,vW.z-.73*vW.y)/19.;
      float layer=vn(vW*vec3(.13,.43,.16));
      vec3 clay=texture2D(soil,st).rgb;
      grit=texture2D(soilN,st).rgb*2.-1.;
      vec2 d=vW.xz-vec2(995.,-8.)+vec2(.67,.48)*(vW.y-36.);
      warmth=exp(-dot(d,d)*.0026);
      diffuseColor.rgb=(clay+.04)*vec3(1.2,.86,.62)*(.55+.82*layer)*(.8+.25*abs(n.y));
    }`,
    fNormal:'normal=normalize(normal+vec3(grit.xy*.56,0.));',
    fEmis:`totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.57,.4,.28)+warmth*vec3(2.3,1.62,.76));`
  })
}
function sunlight(){
  const geo=new T.PlaneGeometry(1,1),p=geo.attributes.position
  for(let i=0;i<4;i++){
    const h=p.getY(i)+.5
    p.setXYZ(i,995-30*h+p.getX(i)*(42-32*h),35+45*h,-8-22*h)
  }
  return new T.Mesh(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;void main(){
      float band=1.-smoothstep(.05,.5,abs(v.x-.5));
      float a=band*(.07+.2*v.y)*smoothstep(0.,.2,v.y)*(1.-smoothstep(.78,1.,v.y));
      gl_FragColor=vec4(1.,.63,.24,a*(.8+.2*cos(38.*v.x)));
    }`
  }))
}

// 菌褶、絨毛和頂端的發光小球共用一個實例網格，菌叢長大時一起展開。
function fungus(){
  const base=new T.SphereGeometry(1,10,7),p=base.attributes.position
  const xyz:number[]=[],kind:number[]=[],idx=Array.from(base.index!.array)
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const fold=1+.17*sin(x*9+z*6)*cos(y*8)+.1*sin(11*z-4*y)
    const w=(.63+.69*smooth(-.96,-.25,y))*fold
    xyz.push(w*x,.74+y*.79*fold,w*z);kind.push(0)
  }
  const rand=rng(386)
  for(let i=0;i<58;i++){
    const j=10+Math.floor(rand()*54),k=kind.length
    const x=xyz[j*3],y=xyz[j*3+1],z=xyz[j*3+2],h=.08+.13*rand()
    xyz.push(x-.022,y,z,x+.022,y,z+.03,x*(1+h),y+h,z*(1+h))
    kind.push(1,1,1);idx.push(k,k+1,k+2)
  }
  const bud=new T.SphereGeometry(.235,7,5),b=bud.attributes.position,k=kind.length
  for(let i=0;i<b.count;i++){
    xyz.push(b.getX(i)+.12,b.getY(i)+1.68,b.getZ(i));kind.push(2)
  }
  for(const i of bud.index!.array)idx.push(k+i)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('aKind',new T.Float32BufferAttribute(kind,1))
  geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
function colonyLight(){
  return patch(new T.MeshStandardMaterial({roughness:.74,side:T.DoubleSide}),{
    vPars:'attribute float aKind; varying float tissue;',vMain:'tissue=aKind;',
    fPars:'varying float tissue; float pore;',
    fMap:`{
      float cells=vn(vW*2.28)+.24*vn(vW*6.5);
      pore=1.-smoothstep(.34,.55,cells);
      diffuseColor.rgb=tissue>.5?vec3(1.,.99,.8):mix(vec3(.59,.64,.29),vec3(.075,.044,.016),pore);
    }`,
    fNormal:'if(tissue<.5)normal=normalize(normal+vec3(dFdx(pore),dFdy(pore),0.)*.76);',
    fEmis:`{
      float rim=1.-saturate(dot(normal,normalize(vViewPosition)));
      totalEmissiveRadiance+=tissue>1.5?vec3(1.75,2.25,.71)*(1.+.22*sin(uTime*2.+vW.x)):
        tissue>.5?vec3(.85,.89,.67):vec3(.21,.32,.095)*(1.-pore)*(.8+rim*rim);
    }`
  })
}
// 共用一批柔邊接觸陰影。貼著樹根坡度與菌床，不產生額外陰影圖。
function contacts(){
  const geo=new T.PlaneGeometry(1,1).rotateX(-PI/2)
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,
    vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;void main(){float a=max(0.,1.-dot(v,v)*4.);gl_FragColor=vec4(.025,.014,.005,.61*a*a);}`})
  const shadow=new T.InstancedMesh(geo,mat,count+16)
  shadow.frustumCulled=false
  return shadow
}

const count=336
export class GardenScene {
  group=new T.Group()
  private grove=new T.Group()
  private cave=new T.Group()
  private hero=new AntBody()
  private friends=Array.from({length:4},()=>new AntBody())
  private green=foliage()
  private blade=new T.Mesh(leaf(true),this.green)
  private shadow=contacts()
  private gusts=new T.InstancedMesh(sail(),this.green,42)
  private crowd=new T.InstancedMesh(carriers(),new T.MeshStandardMaterial({color:0x3b1a12,side:T.DoubleSide}),count)
  private flags=new T.InstancedMesh(sail(),this.green,count+10)
  private seam=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:43},(_,j)=>arc(j/42,V()))),42,.115,5),
    new T.MeshBasicMaterial({color:0xffe785}))
  private incision=new T.Mesh(this.seam.geometry.clone(),new T.MeshBasicMaterial({color:0x372913}))
  private dirt=earth()
  private beam=sunlight()
  private beds=new T.InstancedMesh(fungus(),colonyLight(),360)
  private mulch=new T.InstancedMesh(sail(),this.green,156)
  private glow=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v;void main(){v=uv-.5;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
      c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}`,
    fragmentShader:`varying vec2 v;void main(){float a=max(0.,1.-4.*dot(v,v));gl_FragColor=vec4(.61,.93,.48,a*a*a*.21);}`
  }),16)
  private nest=V()
  private sprouts:{p:T.Vector3;s:number;tilt:number;h:number}[]=[]
  private focus=V()
  private old:number[]
  private mulching=false
  private bloom=-1
  private time=0
  private played=false
  private colors:T.Color[]=[]
  private flagsUsed=0
  tip=V()
  direction=V()
  constructor(private g:Game,private level:Garden){
    const e=g.engine,r=rng(913)
    this.old=[e.cam.fov,e.post.focus,e.post.aperture,e.storm,e.post.fade]
    this.hero.hero=1;this.hero.flat=true
    for(const a of this.friends){a.flat=true;a.s=.68+r()*.18}
    for(let i=0;i<24;i++)this.colors.push(new T.Color(.075+r()*.25,.27+r()*.3,.017+r()*.052))
    this.group.add(this.grove,this.cave,this.flags,this.glow,this.shadow)
    this.grove.add(this.gusts);this.gusts.frustumCulled=false
    for(let j=0;j<42;j++)this.gusts.setColorAt(j,this.colors[j%24])
    for(const obj of [this.flags,this.crowd,this.mulch,this.beds,this.glow]){
      obj.frustumCulled=false;obj.receiveShadow=true
      obj.customDepthMaterial=instDepth
    }
    this.blade.castShadow=true
    this.blade.customDepthMaterial=M.depth as T.MeshDepthMaterial
    // 預熱前先配置 instanceColor，避免第一片葉子出現才編譯另一個版本。
    this.flags.setColorAt(0,this.colors[0]);this.mulch.setColorAt(0,this.colors[0])
  }
  private solid(group:T.Group,geo:T.BufferGeometry,material:T.Material){
    const mesh=new T.Mesh(geo,material)
    mesh.castShadow=mesh.receiveShadow=true;mesh.customDepthMaterial=M.depth as T.MeshDepthMaterial
    group.add(mesh)
    return mesh
  }
  async prepare(){
    const e=this.g.engine,r=rng(126),L=this.level
    const bark=['bark','bark_n']
    const textures=typeof e.r.initTexture==='function'?previews(bark):Promise.resolve()
    const end=14+20*L.spans
    for(let d=-50;d<end+52;d+=75)this.solid(this.grove,root(d,d+75,0),M.bark)
    for(let j=0;j<13;j++){
      const d=r()*end
      this.solid(this.grove,root(d,d+24+r()*46,j%2?1:-1),M.bark)
    }
    this.solid(this.grove,leaf(false),this.green)
    this.blade.position.copy(origin);this.blade.receiveShadow=true
    this.incision.position.y=this.seam.position.y=.68
    this.grove.add(this.blade,this.crowd,this.seam,this.incision)
    // 根冠兩端垂回原花盆。枝上有前後兩層小葉，隨風擺動。
    const canopy=new T.InstancedMesh(sail(),this.green,144+48*5)
    for(let j=0;j<24;j++){
      const d=j<6?end-6+r()*32:j<10?-15+r()*20:r()*end
      const side=j%3?-1:1
      const base=road(d,side*(15+r()*3),V())
      const spine=[base,base.clone().add(V(6,-9,side*8)),base.clone().add(V(16,-42,side*24)),base.clone().add(V(22,-98,side*40))]
      this.solid(this.grove,limb(spine,2+r()*5),M.bark)
      for(let i=0;i<6;i++){
        const k=j*6+i,scale=(.65+r()*1.7)*(side>0?.54:1)
        tmp.copy(base).add(V(r()*4,-2-r()*3,side*3))
        canopy.setMatrixAt(k,matrix.compose(tmp,q.setFromEuler(euler.set(side*(.36+r()),r()*1.5,r()*2.6-1.3)),size.setScalar(scale)))
        canopy.setColorAt(k,this.colors[k%24])
      }
    }
    // 遠岸兩層葉叢，避開樹根上的近景鏡頭。與原來的小葉共用一次繪製。
    const far=rng(375),shade=new T.Color()
    for(let j=0;j<48;j++){
      const x=-380+(j%24)*33,z=-175-(j>>4)*48-far()*42
      const y=-34+far()*16
      for(let k=0;k<5;k++){
        const i=144+j*5+k,w=6+far()*10
        tmp.set(x,y,z)
        q.setFromEuler(euler.set(far()*.8-.4,far()*PI,(k-2)*.49))
        canopy.setMatrixAt(i,matrix.compose(tmp,q,size.set(w*.76,w,w)))
        canopy.setColorAt(i,shade.copy(this.colors[i%24]).multiplyScalar(.34))
      }
    }
    canopy.receiveShadow=true;this.grove.add(canopy)
    road(end+5,-2,this.nest).y+=3.8
    const rim=new T.TorusGeometry(6.8,2.9,10,38)
    const p=rim.attributes.position
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),y=p.getY(j)
      p.setXYZ(j,x+.55*sin(y*1.8),y+.62*cos(x),p.getZ(j)+.77*sin(x+y))
    }
    rim.computeVertexNormals()
    const door=this.solid(this.grove,rim,M.bark)
    door.position.copy(this.nest);door.rotation.set(-.39,-.68,.22)
    const throat=this.solid(this.grove,new T.CylinderGeometry(5.6,.1,11,26,5,true).rotateX(PI/2).scale(-1,1,1).translate(0,0,-5),M.bark)
    throat.position.copy(this.nest);throat.rotation.copy(door.rotation)
    if(L.hard){
      this.solid(this.cave,soil(),this.dirt).castShadow=false
      this.cave.add(this.beam)
      this.cave.add(this.beds,this.mulch)
      for(let j=0;j<15;j++){
        const x=947+r()*105,z=-33+r()*9
        const pts=[V(x,75,z-4),V(x+r()*8,53,z),V(x+9,39,z+2),V(x+14,35,z+10)]
        this.solid(this.cave,new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,1+r()*3,7),M.bark)
      }
      for(let j=0;j<360;j++){
        const i=j%6,a=r()*PI*2,radius=Math.sqrt(r())*10
        const p=bed(i,V())
        p.x+=cos(a)*radius+3.3;p.z+=sin(a)*radius*.5-7.3
        if(j>=228){p.z-=10;p.x+=r()*18-9}
        p.y-=.16
        this.sprouts.push({p,h:0,s:(.47+r()**2*1.85)*(j>=228?1.65:1),tilt:r()*.57-.28})
      }
    }
    await textures
    e.scene.add(this.group)
    await e.adopt(this.group,true)
    if(typeof e.r.initTexture==='function')void sharpen(e.r,bark,async()=>{})
  }
  dispose(){
    const e=this.g.engine
    this.group.removeFromParent()
    // 第一關沒有掛上菌床，仍釋放建構時保留的實例緩衝。
    this.group.add(this.mulch,this.beds,this.beam)
    this.group.traverse(o=>{
      if(o instanceof T.Mesh)o.geometry.dispose()
      if(o instanceof T.InstancedMesh)o.dispose()
    })
    for(const mat of [this.dirt,this.beam.material,this.seam.material,this.incision.material,this.green,this.crowd.material,this.glow.material,this.beds.material,this.shadow.material])mat.dispose()
    ;[e.cam.fov,e.post.focus,e.post.aperture,e.storm,e.post.fade]=this.old
    e.cam.updateProjectionMatrix();e.litter.force()
  }
  private ant(a:AntBody,p:T.Vector3,f:T.Vector3,dt:number,i:number){
    const g=this.g
    p.y+=BODY_H*a.s
    a.vel.subVectors(p,a.c).multiplyScalar(dt?1/dt:0).clampLength(0,12)
    a.f.copy(f);a.n.set(0,1,0).addScaledVector(a.f,-a.f.y).normalize()
    a.c.copy(p);a.basis();a.gait(dt)
    this.shade(p,6.8*a.s,4.6*a.s,BODY_H*a.s)
    const chew=i?this.level.indoors&&sin(this.time*2+i)>.4:(this.level.cutting||this.level.indoors&&(this.level.sim.delay>0||this.level.sim.finish>0&&this.level.sim.finish<1))
    a.headP=chew?.3+.18*sin(this.time*19):-.12+.07*sin(this.time*4+i)
    a.jaw=chew?.42+.4*sin(this.time*22):.15
    g.ants.push(a,i?i===1?2:3:g.engine.q.name==='low'?1:0,i?i:-1)
  }
  private shade(p:T.Vector3,w:number,h:number,dy:number){
    matrix.makeScale(w,1,h).setPosition(p.x,p.y-dy+.21,p.z)
    this.shadow.setMatrixAt(this.shadow.count++,matrix)
  }
  private flag(p:T.Vector3,k:number,angle:number,tilt:number,color:number){
    const i=this.flagsUsed++
    this.flags.setMatrixAt(i,matrix.compose(p,q.setFromEuler(euler.set(tilt,angle,.23+tilt*.48)),size.setScalar(k)))
    this.flags.setColorAt(i,this.colors[color%24])
  }
  private caravan(pan:number){
    const L=this.level,t=this.time,d=L.travel,end=20*L.spans+14
    let n=0
    // 五條交錯的行列，遠鏡才送出全隊。沿途只更新鏡頭兩側的實例。
    for(let i=0;i<count;i++){
      const row=i%5
      const at=((i*7.73+row*81+t*3.25)%(end+44))-18
      if(Math.abs(at-d)>99+pan*480)continue
      const z=-6.4-row*2.53+sin(i*3.4+t*1.3)*.45
      if(at<29||at>end+16||Math.abs(at-d)<12&&row===0)continue
      const k=.67+.085*sin(i*15)
      road(at,z,tmp).y+=1.14*k
      this.shade(tmp,5.4*k,3*k,1.14*k)
      const yaw=Math.atan2(axis(at-1)-axis(at+1),2)
      this.crowd.setMatrixAt(n++,matrix.compose(tmp,q.setFromEuler(euler.set(0,yaw,0)),size.setScalar(k)))
      tmp.x+=1.38*k;tmp.y+=.56+.09*sin(t*9+i)
      this.flag(tmp,k*(1+.22*sin(i*8)),yaw+.64*sin(i*4.1),.24*sin(t*2+at*.15)+L.gust*.54,i)
    }
    this.crowd.count=n;this.crowd.instanceMatrix.needsUpdate=true
    const gust=L.gust
    this.gusts.count=Math.floor(Math.abs(gust)*42)
    for(let j=0;j<this.gusts.count;j++){
      const drift=(t*.52+j*.618)%1
      road(d+drift*37-17+sin(j*13)*19,Math.sign(gust)*(drift-.5)*36,tmp)
      tmp.y+=3.1+sin(j*3+t)*2+7*drift
      this.gusts.setMatrixAt(j,matrix.compose(tmp,q.setFromEuler(euler.set(j+t*4,j+t,-.9)),size.set(.037,.15,.14)))
    }
    if(this.gusts.count)this.gusts.instanceMatrix.needsUpdate=true
  }
  private garden(){
    const L=this.level,s=L.sim,f=s.finish,t=this.time
    // 咀嚼的葉屑先鋪地；各簇錯開萌發，最後一波從近床傳到洞壁。
    const growing=f?smooth(.35,2.3,f):1-smooth(0,2.25,s.delay)
    const done=f?6:L.plot+(L.part===-1&&s.delay?1:0)
    const value=done-(s.delay&&L.part!==L.spans+5||f?1-growing:0)
    if(value!==this.bloom||f>0&&f<7.3){
      this.bloom=value
      let count=0
      for(let j=0;j<this.sprouts.length;j++){
        const {p,s:k,tilt}=this.sprouts[j],n=j%6
        const amount=j>=228?smooth(1+n*.62,4+n*.62,f):Math.max(n===0&&j<18?.55:0,smooth(n+.28+j%7*.039,n+1,value))
        const h=this.sprouts[j].h=amount*k*(.82+.4*smooth(1,6,f))
        if(h<=0)continue
        this.beds.setMatrixAt(count++,matrix.compose(p,q.setFromEuler(euler.set(tilt,j,tilt*.72)),size.set(h*1.17,h,h)))
      }
      this.beds.count=count;this.beds.instanceMatrix.needsUpdate=true
    }
    if(this.mulch.count!==26*done||growing<1||s.delay===0&&this.mulching){
      this.mulching=growing<1
      this.mulch.count=0
      for(let j=0;j<156;j++)if(j%6<done){
        const i=this.mulch.count++,k=j%6
        const mix=smooth(k+j%4*.06,k+.67,value)
        bed(k,tmp).x+=3.3;tmp.y+=2.2;tmp.lerp(this.sprouts[j].p,mix).y+=sin(mix*PI)*2.7+.35
        this.mulch.setMatrixAt(i,matrix.compose(tmp,q.setFromEuler(euler.set(1.39*mix,j*13,j)),size.set(.35,.27,.3)))
        this.mulch.setColorAt(i,this.colors[j%24])
      }
      this.mulch.instanceMatrix.needsUpdate=this.mulch.instanceColor!.needsUpdate=true
    }
    this.glow.count=0
    for(let i=0;i<6;i++){
      const a=bed(i,tmp);a.x+=3.3;a.y+=1.5
      if(i<done){a.z-=6.4;this.shade(a,23,15,1.5)}
      if(i>=done)this.flag(a,.72,.46,.3,i+9)
      else {
        const k=smooth(i,i+1,value)*(17+1.7*sin(t*2+i)+smooth(1,8,f)*12)
        this.glow.setMatrixAt(this.glow.count++,matrix.makeScale(k,k,k).setPosition(a))
      }
    }
    if(f&&f<8&&Math.random()<.14)this.g.fx.spark(this.sprouts[Math.floor(Math.random()*300)].p,4)
  }

  pose(dt:number){
    const L=this.level,g=this.g,e=g.engine,c=e.cam,s=L.sim,f=s.finish,t=this.time+=dt
    const inside=L.indoors,at=L.travel
    const vista=!inside&&L.span===10&&s.delay?sin(PI*s.delay/3.8):0
    const pan=L.hard?vista:smooth(1,4,f)
    this.cave.visible=inside;this.grove.visible=!inside
    this.shadow.count=0;this.flagsUsed=0;g.ants.begin()
    const p=L.position(s.progress,tmp)
    if(L.ready||f)dir.set(1,0,0)
    else {
      const a=L.position(Math.min(1,s.progress+.035),dir)
      a.sub(p).normalize()
    }
    if(!inside&&L.part===0)p.x-=3.25*s.progress
    if(L.cutting||L.part===1){
      if(L.part===1)road(0,0,p)
      p.addScaledVector(dir,-3.25)
      p.y=rise(0)+.46
    }
    const lift=L.span===0?smooth(1.65,.06,s.delay):Number(L.span>0)
    if(!inside&&L.span===0&&s.delay){
      dir.lerp(size.set(14,0,6.6*PI).normalize(),1-lift).normalize()
      p.addScaledVector(dir,-3.25*(1-lift));p.y+=.46*(1-lift)
    }
    if(f)dir.applyAxisAngle(this.hero.n,-PI*smooth(.3,2,f))
    this.hero.hero=inside?2.2:1
    this.ant(this.hero,p,dir,dt,0)
    const b=this.hero
    g.player.b.c.copy(b.c)
    this.tip.copy(b.c).addScaledVector(b.f,3.25).y-=.9
    if(inside)this.garden()
    for(let j=0;j<4;j++){
      const a=this.friends[j]
      a.hero=inside?1.25:0
      if(inside){
        const n=j<3?j:4, phase=t*.74+j*1.9
        bed(n,tmp);tmp.x+=3.3+5*cos(phase);tmp.z+=2.3*sin(phase)-7.3
        dir.set(-5*sin(phase),0,2.3*cos(phase)).normalize()
        // 腳落在實際長出的菌蓋上，低頭整理菌絲。
        let height=36
        for(let i=n;i<this.sprouts.length;i+=6){
          const {p,h:radius}=this.sprouts[i]
          if(!radius)continue
          const d=(tmp.x-p.x)**2+(tmp.z-p.z)**2
          if(d<radius*radius*2.6)height=Math.max(height,p.y+1.55*radius-d/(radius*1.7))
        }
        tmp.y=height
      }else{
        const d=at-9-j*7.5
        road(d,4+sin(j+t)*.65,tmp)
        dir.set(1,0,axis(d+1)-axis(d)).normalize()
      }
      this.ant(a,tmp,dir,dt,j+1)
      if(!inside){
        tmp.copy(a.c).addScaledVector(dir,2.05);tmp.y+=.72
        this.flag(tmp,.73,.37*sin(t+j),L.gust*.6+.14*sin(t*3+j),j*5)
      }
    }
    if(!inside){
      this.caravan(pan)
      this.blade.position.copy(origin)
      this.blade.rotation.set(0,0,0);this.blade.scale.setScalar(1)
      if(lift){
        tmp.copy(b.c).addScaledVector(b.f,2.65);tmp.y+=.65+.12*sin(t*4)
        this.blade.position.lerp(tmp,lift).y+=sin(lift*PI)*3
        this.blade.rotation.set(lift*(.33+L.gust*.67+.12*sin(t*3)),.78*lift,-1.74*lift)
        this.blade.scale.setScalar(1-.28*lift)
      }
      if(f)this.blade.position.lerp(this.nest,smooth(0,1.7,f))
      this.seam.visible=L.part<5
      const cut=Math.floor(L.cut*42)
      this.seam.geometry.setDrawRange(cut*30,(42-cut)*30)
      this.incision.visible=L.cutting
      this.incision.geometry.setDrawRange(0,cut*30)
      this.seam.material.color.setRGB(1.8,1.05+.35*sin(t*6),.13)
      this.glow.count=1
      this.glow.setMatrixAt(0,matrix.makeScale(19,19,19).setPosition(this.nest))
    }
    this.shadow.instanceMatrix.needsUpdate=true
    this.glow.instanceMatrix.needsUpdate=true
    this.flags.count=this.flagsUsed;this.flags.instanceMatrix.needsUpdate=this.flags.instanceColor!.needsUpdate=true
    const turning=smooth(.5,8.6,f)
    this.focus.copy(b.c)
    if(inside&&f)this.focus.lerp(tmp.set(1000,39,-4),turning)
    if(pan)this.focus.lerp(road(L.hard?14+L.spans*10:at-84,0,tmp),pan)
    const angle=inside?.08-.47*turning:-.25+(L.hard?-1.03:1.32)*pan
    const pitch=inside?.59+.075*turning:.65-.34*pan
    const dist=(inside?46+turning*64:46+pan*(L.hard?142:115)-9*(1-lift))*Math.max(1,2.08/c.aspect)
    const r=dist*cos(pitch)
    c.position.copy(this.focus).add(tmp.set(r*sin(angle),dist*sin(pitch),r*cos(angle)))
    tmp.copy(this.focus);tmp.x+=f?0:4;tmp.y+=f?1.4:5.35
    c.up.set(0,1,0);c.lookAt(tmp);c.updateMatrixWorld()
    if(c.fov!==43){c.fov=43;c.updateProjectionMatrix()}
    this.direction.copy(b.c).add(b.f).project(c).sub(tmp.copy(b.c).project(c))
    e.post.focus=dist;e.post.aperture=pan?.29:f?.15:.39
    e.post.fade=s.delay&&L.hard&&(L.part===0||L.part===L.spans+5)?smooth(1.1,2.8,s.delay):0
    e.storm=inside?.12:(L.hard?.36:.08)+Math.abs(L.gust)*.49
    if(dt){
      if(f>2&&!this.played){this.played=true;g.audio.play('hatch');g.fx.spark(b.c,42)}
      if(Math.abs(L.gust)>.48&&Math.random()<dt*6){
        tmp.copy(b.c);tmp.x-=4;tmp.y+=3;g.fx.spark(tmp,2)
      }
      g.audio.update(dt)
    }
  }
  render(dt:number){
    const g=this.g,e=g.engine
    g.fx.update(dt);e.update(dt,this.hero.c)
    if(this.level.indoors){
      e.scene.environmentIntensity=1.36
      if(e.sun){e.sun.intensity=3.65;e.sun.color.setRGB(1,.76,.46)}
      if(e.scene.fog instanceof T.FogExp2){
        e.scene.fog.color.setRGB(.21,.118,.062);e.scene.fog.density=.0033
      }
    }
    g.ants.end(e.r.shadowMap.needsUpdate);e.render()
  }
}
