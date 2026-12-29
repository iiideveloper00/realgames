import * as T from 'three'
import {patch,U,casters} from './shared'
import {open,base,ground,river,trees,holes,meals,rng,clamp,distance,post,log} from '../game/world'
import type {Game} from '../game/game'
import {treeCard,leafCard,bushCard,upright,tree,geometry,tuft} from './flora'
import {mounds,crater} from './mound'
export type Maps=Record<string,T.Texture>
export async function textures(r:T.WebGLRenderer){
  const maps:Maps={},loader=new T.TextureLoader()
  await Promise.all(['grass','sand','clay','soil','bark','scale','tree','leaf','bush','eagle'].map(async name=>{
    let t:T.Texture|undefined
    for(let i=0;i<2&&!t;i++)try{t=await loader.loadAsync('tex/'+name+'.webp')}catch{}
    if(!t)t=U.uNoise.value!
    else{
      const cut=name==='tree'||name==='leaf'||name==='bush'||name==='eagle'
      t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=cut?T.ClampToEdgeWrapping:T.RepeatWrapping;t.anisotropy=2
    }
    r.initTexture(t);maps[name]=t
  }))
  return maps
}
export const dummy=new T.Object3D()
export function put(m:T.InstancedMesh,x:number,y:number,z:number,w:number,h:number,d:number,yaw=0,tilt=0,pitch=0){
  dummy.position.set(x,y,z);dummy.rotation.set(pitch,yaw,tilt,'YXZ');dummy.scale.set(w,h,d)
  dummy.updateMatrix();m.setMatrixAt(m.count++,dummy.matrix)
}
/** 只把用到的那幾個送進顯示晶片，不整包重傳 */
export function sent(m:T.InstancedMesh){const a=m.instanceMatrix;a.clearUpdateRanges();a.addUpdateRange(0,m.count*16);a.needsUpdate=true}
export function batch(s:T.Object3D,geo:T.BufferGeometry,mat:T.Material,n:number,shadow=false){
  const m=new T.InstancedMesh(geo,mat,n);m.count=0;m.receiveShadow=true;m.castShadow=shadow;s.add(m);return m
}
export function natural(map:T.Texture,color:number,key='rough'){
  return patch(new T.MeshLambertMaterial({map,color,side:T.DoubleSide}),{key,frag:{
    normal_fragment_maps:'#C\n normal=normalize(normal+vec3(texture2D(uND,vMapUv*2.).rg-.5,0.)*.42);'
  }})
}
/** 繪製順序：動物 0 → 近草 1 → 真樹 2 → 遠草 3 → 灌木 4 → 遠樹 6 → 地面 8 → 天空 50。前面的先畫，被擋住的像素就不用算 */
const FLOOR=8
export class Land{
  root=new T.Group()
  pits:T.InstancedMesh
  constructor(scene:T.Scene,m:Maps){
    const root=this.root,R=rng(552)
    scene.add(root)
    const soil=()=>patch(new T.MeshLambertMaterial({map:m.sand,vertexColors:true}),{key:'dunes',
      uniforms:{mud:{value:m.clay}},fragHead:'uniform sampler2D mud;',
      frag:{map_fragment:`
        vec2 st=vWP.xz;
        vec3 n=texture2D(uNoise,st*.027).rgb;
        vec2 p=st*.17+n.rg*.12;
        float dry=smoothstep(.23,.74,vColor.r+.53*(n.g-.5));
        vec3 sand=mix(texture2D(map,p).rgb,texture2D(map,mat2(.42,.24,-.24,.42)*p).rgb,.22+n.b*.42);
        vec3 bed=texture2D(mud,p*.79).rgb;
        float ridge=sin(dot(st,vec2(1.7,9.))+n.r*16.);
        sand=mix(sand,vec3(dot(sand,vec3(.36,.5,.14))),.30)*vec3(1.34,1.17,.95);
        float dug=smoothstep(.02,.5,vColor.b),deep=smoothstep(.52,1.,vColor.b);
        diffuseColor.rgb=mix(sand,bed,dry)*(.8+.32*n.g+.037*ridge);
        diffuseColor.rgb=mix(diffuseColor.rgb,sand*vec3(1.16,1.10,1.02)*(.70+.55*n.r),dug*.75);
        diffuseColor.rgb*=mix(1.,.012,deep*deep*(3.-2.*deep));
        diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.76,.5),vColor.g*.6);
        vec2 e=vWP.xz-uHawk.xy;
        e=mat2(cos(uHawk.z),-sin(uHawk.z),sin(uHawk.z),cos(uHawk.z))*e;
        // 猛鵰的影子：寬翅、翼尖分指、扇形尾
        float hx=abs(e.x),chord=mix(.60,.30,smoothstep(.2,3.4,hx)),wy=e.y-.10+.10*hx;
        float wing=(1.-smoothstep(chord-.14,chord+.06,abs(wy)))*(1.-smoothstep(3.0+.35*sin(wy*14.),3.45+.35*sin(wy*14.),hx));
        float body=1.-smoothstep(.75,1.,length(vec2(e.x*3.4,(e.y-.12)*.95)));
        float tail=(1.-smoothstep(.0,.10,abs(e.x)-.22-.20*clamp(-e.y-.7,0.,1.)))*smoothstep(-1.65,-1.5,e.y)*(1.-smoothstep(-.7,-.5,e.y));
        diffuseColor.rgb*=1.-uHawk.w*.62*max(wing,max(body,tail));
      `,color_fragment:'',normal_fragment_maps:`
        vec2 grit=texture2D(uND,st*.28).rg-.5;
        normal=normalize(normal+mat3(viewMatrix)*vec3(grit.x*.34,0.,grit.y*.34+.055*ridge));
      `}})
    const floor=soil()
    // 中間兩區用密網格，外圈以較疏的網格延展到沙丘稜線。
    const ticks=[-120,-28,0,28,56,120],div=[31,44,44,43,23]
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){
      const g=new T.PlaneGeometry(1,1,div[i],div[j]).rotateX(-Math.PI/2),p=g.attributes.position
      const colors=new Float32Array(p.count*3)
      for(let k=0;k<p.count;k++){
        const x=ticks[i]+(p.getX(k)+.5)*(ticks[i+1]-ticks[i]),z=ticks[j]+(p.getZ(k)+.5)*(ticks[j+1]-ticks[j])
        p.setXYZ(k,x,base(x,z),z);colors[k*3]=clamp(1-river(x,z)/6);colors[k*3+1]=patches(x,z)
      }
      g.setAttribute('color',new T.BufferAttribute(colors,3))
      // 法線直接從地形公式算：分塊各自平均的話，接縫會出現一條明暗直線
      const N=g.attributes.normal,e=.35
      for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),a=base(x-e,z)-base(x+e,z),b=base(x,z-e)-base(x,z+e),l=Math.hypot(a,2*e,b);N.setXYZ(k,a/l,2*e/l,b/l)}
      const o=new T.Mesh(g,floor);o.receiveShadow=true;o.renderOrder=FLOOR;root.add(o)
    }
    const bark=natural(m.bark,0xf3dcc2),dead=natural(m.bark,0xffffff);dead.color.setRGB(2.1,1.85,1.55)   // 曬到發白的枯木
    const sand=natural(m.sand,0xfac896)
    const trunk=batch(root,new T.CylinderGeometry(.62,1,1,8,1,true),dead,24,true)
    const stone=batch(root,rock(1,1),natural(m.clay,0xb59a80),170)
    const shade=patch(new T.MeshBasicMaterial({color:0x34150c,transparent:true,depthWrite:false}),{key:'contact',
      fragHead:'varying vec2 disc;',vertHead:'varying vec2 disc;',vert:{begin_vertex:'#C\n disc=uv-.5;'},
      frag:{map_fragment:'diffuseColor.a*=.57*(1.-smoothstep(.0,.5,length(disc)));'}})
    const ao=batch(root,new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),shade,430)
    // 近處五棵是真的樹（一棵枯的給爸爸站哨），遠處的用照片卡片；狐獴眼裡的樹很高
    const wood={pos:[] as number[],nor:[] as number[],uv:[] as number[],idx:[] as number[]},leaves:[T.Vector3,T.Vector3,number][]=[]
    const crowd=batch(root,upright(1),treeCard(m.tree),trees.length*2),far:number[][]=[];crowd.renderOrder=6
    trees.forEach((t,i)=>{
      const {x,z}=t,y=base(x,z)
      if(i<5)tree(wood,R,new T.Vector3(x,y-.25,z),i?11+R()*4:6.4,i>0,(p,d,q)=>leaves.push([p.clone(),d,q]))
      else{const h=12+R()*12;far.push([x,y-.35,z,h*1.36,h])}
      put(ao,x,y+.05,z,i<5?4.5:7,1,i<5?4.5:7)
    })
    // 更遠的一圈：地平線上的樹影
    for(let i=0;i<trees.length-5;i++){const a=i*2.399,d=112+R()*34,x=Math.sin(a)*d,z=Math.cos(a)*d+12,h=11+R()*10;far.push([x,base(clamp(x,-119,119),clamp(z,-119,119))-.6,z,h*1.4,h])}
    far.sort((a,b)=>Math.hypot(a[0],a[2]-25)-Math.hypot(b[0],b[2]-25));for(const [x,y,z,w,h] of far)put(crowd,x,y,z,w,h,w)
    const woods=new T.Mesh(geometry(wood),natural(m.bark,0xe8c9a6));woods.castShadow=woods.receiveShadow=true;woods.renderOrder=2;root.add(woods)
    const spray=batch(root,upright(.72),leafCard(m.leaf),leaves.length),ax=new T.Vector3(),bx=new T.Vector3(),cx=new T.Vector3(),mt=new T.Matrix4()
    // 樹蔭只用三分之一的葉片（放大一點），影子一樣濃、便宜很多
    const canopy=batch(casters(scene),upright(.72),new T.MeshBasicMaterial({map:m.leaf,alphaTest:.42,side:T.DoubleSide,colorWrite:false,depthWrite:false}),Math.ceil(leaves.length/3),true),WIDE=new T.Vector3(1.5,1.35,1.5);canopy.frustumCulled=false
    for(const [p,d,q] of leaves){ax.set(R()-.5,.35,R()-.5).cross(d).normalize();cx.crossVectors(ax,d);bx.copy(d);mt.makeBasis(ax.multiplyScalar(q),bx.multiplyScalar(q),cx.multiplyScalar(q)).setPosition(p);spray.setMatrixAt(spray.count++,mt);if(spray.count%3===0)canopy.setMatrixAt(canopy.count++,mt.scale(WIDE))}
    spray.renderOrder=2;canopy.visible=true
    const shrub=batch(root,upright(.92),bushCard(m.bush),130);shrub.renderOrder=4
    for(let i=0;i<64;i++){
      const x=R()*150-75,z=R()*140-52
      if(Math.abs(x)<5.5&&z>-8&&z<50||river(x,z)<2||[...holes,...meals,post].some(h=>Math.hypot(h.x-x,h.z-z)<3.4)||open(x,z)<1)continue
      const h=1.1+R()*1.9,a=R()*3.1;put(shrub,x,base(x,z)-.06,z,h*1.1,h,h,a);put(shrub,x+.05,base(x,z)-.06,z+.05,h,h*.94,h,a+1.6);put(ao,x,base(x,z)+.03,z,h*1.2,1,h*1.2)
    }
    // 倒木：躺在草裡的一截粗枝
    dummy.position.set(-6.9,ground(-7,19)+.30,19);dummy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(1,-.05,.10).normalize());dummy.scale.set(.30,5.2,.30);dummy.updateMatrix();trunk.setMatrixAt(trunk.count++,dummy.matrix)
    for(const [x,y,z,l,w] of [[-5.6,.5,.3,1.5,.11],[-7.7,.45,-.4,1.9,.09]]){dummy.position.set(x,ground(-7,19)+y,19+z);dummy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(.35,.9,z).normalize());dummy.scale.set(w,l,w);dummy.updateMatrix();trunk.setMatrixAt(trunk.count++,dummy.matrix)}
    for(let i=0;i<23;i++){
      const x=R()*134-67,z=R()*121-46
      if(Math.abs(x)<16&&z>-8&&z<46)continue
      for(let j=0;j<5;j++){
        const s=.45+R()*.77,a=R()*6.28
        put(stone,x+Math.sin(a),base(x,z),z+Math.cos(a),s,1+R()*3,s*.86,a,.14*R())
      }
    }
    const pebble=batch(root,rock(0,5),natural(m.clay,0xa88b72),650)
    const litter=batch(root,new T.CylinderGeometry(.3,1,1,3,1,true),bark,700)
    for(let i=0;i<580;i++){
      const x=R()*70-35,z=R()*78-18,s=.025+R()**3*.2
      put(pebble,x,ground(x,z)+.01,z,s,s*.56,s*.9,R()*6,.3)
      const a=x+R()*2,b=z+R()
      put(litter,a,ground(a,b)+.04,b,.018,R()*.6+.15,.018,6*R(),1.51)
    }
    const den=new T.Mesh(mounds(),floor);den.receiveShadow=true;den.renderOrder=FLOOR-1;root.add(den)
    this.pits=batch(root,crater(),soil(),3)
    this.pits.frustumCulled=false;this.pits.renderOrder=FLOOR-1
  }
  update(g:Game){
    this.root.visible=!g.den
    this.pits.count=0
    if(g.level===1&&g.mode!=='title')for(let i=0;i<3;i++){
      const n=i===2?7:i*2+1,h=meals[i]
      if(g.step<n)break
      const r=clamp(g.step>n?1:g.time/1.2,.01,1),y=ground(h.x,h.z)
      put(this.pits,h.x,y+.01,h.z,r*.86,.35+r*.75,r*.86,i*1.7)
    }
    this.pits.instanceMatrix.needsUpdate=true
  }
}
function patches(x:number,z:number){return clamp(.52+.29*Math.sin(x*.49+z*.16)+.27*Math.cos(z*.39-x*.27)+.15*Math.sin(z*.94+x*.5))}
/** 風化的石頭：平滑法線、壓扁、下半埋進沙裡 */
export function rock(detail:number,seed:number){
  const g=new T.IcosahedronGeometry(1,detail),p=g.attributes.position,v=new T.Vector3()
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.17*Math.sin(v.x*2.6+seed)*Math.cos(v.z*2.9)+.10*Math.sin(v.y*5.1+v.x*4.3+seed);p.setXYZ(i,v.x*k,v.y*k*.8,v.z*k)}
  g.computeVertexNormals();const n=g.attributes.normal,m=new Map<string,T.Vector3>(),key=(i:number)=>p.getX(i).toFixed(3)+p.getY(i).toFixed(3)+p.getZ(i).toFixed(3)
  for(let i=0;i<p.count;i++){const k=key(i),a=m.get(k)||new T.Vector3();a.add(v.fromBufferAttribute(n,i));m.set(k,a)}
  for(let i=0;i<p.count;i++){const a=m.get(key(i))!.clone().normalize();n.setXYZ(i,a.x,a.y,a.z)}
  return g
}
const wind=`
  #C
  vec2 root=instanceMatrix[3].xz;
  vec2 line=uFocus.xz-cameraPosition.xz;
  vec2 dif=root-cameraPosition.xz;
  float along=clamp(dot(dif,line)/max(.01,dot(line,line)),0.,1.);
  float open=smoothstep(.28,1.75,length(dif-along*line));
  float h=max(position.y,0.);
  vec2 away=root-uFocus.xz;
  vec2 ripple=root-uShake.xy;
  transformed.xz+=h*h*(vec2(.073,.02)*sin(dot(root,vec2(.44,.14))+uTime*2.1)
    +away*.37*(1.-smoothstep(.1,1.7,length(away)))+ripple*.48*uShake.z*(1.-smoothstep(.2,1.4,length(ripple))));
  transformed.y*=mix(.09,1.,open);
`
type Clump={x:number,y:number,z:number,h:number,a:number}
export class Grass {
  near:T.InstancedMesh;far:T.InstancedMesh
  cells:{x:number,z:number,d:number,items:Clump[]}[]=[];private seen:Grass['cells']=[]
  lastX=999;lastZ=999;lastA=999;farX=999;farZ=999;farA=999
  constructor(s:T.Group,m:Maps){
    const light={lights_fragment_end:'reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*(.19+.36*max(0.,dot(normalize(vWP-cameraPosition),uSunDir)));'}
    const leaf=patch(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),{key:'blade',vert:{begin_vertex:wind+' transformed.y*=1.-smoothstep(9.,13.,length(dif));'},frag:light})
    const card=patch(new T.MeshLambertMaterial({side:T.DoubleSide,map:m.grass,alphaTest:.42,alphaToCoverage:true}),{key:'tuft',vert:{beginnormal_vertex:'vec3 objectNormal=normalize(vec3(normal.x*.4,1.,normal.z*.4));',begin_vertex:wind+' transformed.y*=smoothstep(3.2,5.2,length(dif));'},frag:{...light,
      // 照片裡每叢草的根部收成一束，像插在地上的掃把：越靠地面越往外攤開，根部壓暗
      map_fragment:`{vec2 q=vMapUv;float c=q.x<.30?.116:q.x<.66?.465:.818,k=smoothstep(0.,.5,q.y);q.x=c+(q.x-c)*mix(.40,1.,k);q.y=q.y*.93+.07;
        diffuseColor*=texture2D(map,q);diffuseColor.rgb*=mix(vec3(.50,.40,.33),vec3(1.),smoothstep(.02,.34,q.y));}`}})
    this.near=batch(s,tuft(rng(110),44),leaf,97)
    this.far=batch(s,new T.PlaneGeometry(1.52,1,1,2).translate(0,.5,0),card,2550)
    this.near.frustumCulled=this.far.frustumCulled=false;this.near.renderOrder=1;this.far.renderOrder=3
    const R=rng(31),clear=[...holes,...meals,post,log]
    for(let i=-12;i<12;i++)for(let j=-12;j<12;j++){
      const items:Clump[]=[]
      for(let k=0;k<36;k++){
        const x=i*10+R()*10,z=j*10+R()*10,q=patches(x,z)
        if(R()>q*1.26||river(x,z)<2.7||Math.abs(x-1.8*Math.sin(z*.24))<1.12||clear.some(h=>Math.hypot(h.x-x,h.z-z)<2.65))continue
        if(Math.abs(x)<7&&Math.abs(z)<5.5)continue
        const o=open(x,z);if(o<.5&&R()>.42)continue
        items.push({x,z,y:base(x,z)-.05,h:(R()<.42?.55+R()*.75:1.7+R()*2.2+q*.7)*(.17+.83*o),a:R()*6.28})
      }
      this.cells.push({x:i*10+5,z:j*10+5,d:0,items})
    }
  }
  update(cam:T.Camera,yaw:number){
    const x=cam.position.x,z=cam.position.z
    if(Math.abs(this.lastX-x)+Math.abs(this.lastZ-z)<.36&&Math.abs(this.lastA-yaw)<.12)return
    // 近的草葉常常重排；遠的卡片走遠一點才重排一次（資料多，每次都傳會卡）
    const wide=this.lastX===999||Math.abs(this.farX-x)+Math.abs(this.farZ-z)>1.1||Math.abs(this.farA-yaw)>.16
    this.lastX=x;this.lastZ=z;this.lastA=yaw
    if(wide){this.farX=x;this.farZ=z;this.farA=yaw}
    const n=this.near,f=this.far,S=this.seen;n.count=S.length=0;if(wide)f.count=0
    const dx=-cam.matrixWorld.elements[8],dz=-cam.matrixWorld.elements[10]
    for(const cell of this.cells){
      const a=cell.x-x,b=cell.z-z
      if(a*a+b*b>(wide?4900:380)||a*dx+b*dz< -10)continue
      cell.d=a*a+b*b;S.push(cell)
    }
    S.sort((a,b)=>a.d-b.d)   // 近的先畫，後面的草被擋住就不用算
    for(const cell of S){
      for(const p of cell.items){
        const u=p.x-x,v=p.z-z,d=u*u+v*v
        if(d>3600||u*dx+v*dz<Math.sqrt(d)*.44-3)continue
        if(d<135&&n.count<97)put(n,p.x,p.y,p.z,p.h*.84,p.h,p.h*.84,p.a)
        if(wide&&d>9&&f.count<2548){
          put(f,p.x,p.y-p.h*.10,p.z,p.h*.80,p.h*1.1,1,p.a)
          if(d<530)put(f,p.x,p.y-p.h*.12,p.z,p.h*.74,p.h*1.04,1,p.a+1.55)
        }
      }
    }
    for(const m of wide?[n,f]:[n])sent(m)
  }
}
