import * as T from 'three'
import {patch,U,casters} from './shared'
import {terrainMaps,scanUniforms} from './scan'
import {Scatter} from './scatter'
import {openings,open,base,ground,river,trees,holes,meals,rng,clamp,distance,post,log} from '../game/world'
import type {Game} from '../game/game'
import {leafCluster,leafDepth,treeCard,leafCard,bushCard,upright,tree,geometry,tuft} from './flora'
import {mounds,crater} from './mound'
import type {Maps} from './ktx'
export {textures,type Maps} from './ktx'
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
export function natural(map:T.Texture,color:number,key='rough',packed?:T.Texture){
  return patch(new T.MeshLambertMaterial({map,color,side:T.DoubleSide}),{key,uniforms:{surface:packed?{value:packed}:U.uND},fragHead:'uniform sampler2D surface;',frag:{
    normal_fragment_maps: `#C
      vec4 grain=texture2D(surface,vMapUv);
      normal=normalize(normal+vec3(grain.rg-.5,0.)*.64);
      diffuseColor.rgb*=.87+.25*texture2D(uNoise,vWP.xz*.47+vWP.y*.31).b;`,
    lights_fragment_end:'reflectedLight.indirectDiffuse+=reflection(reflect(normalize(vWP-cameraPosition),gN),grain.b)*.022;reflectedLight.directDiffuse+=SUN*(1.-grain.b)*.067*gSh*pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),20.);'
  }})
}
/** 繪製順序：動物 0 → 近草 1 → 真樹 2 → 遠草 3 → 灌木 4 → 遠樹 6 → 地面 8 → 天空 50。前面的先畫，被擋住的像素就不用算 */
const FLOOR=8
export class Land{
  root=new T.Group()
  private tiles:T.Mesh[]=[]
  private trackBounds=new T.Vector4(321,321,-1,-1)
  // One texel per patch of sand. Upload only new paw contacts, even on long walks.
  wear=new T.DataTexture(new Uint8Array(320*320*4),320,320)
  tread(x:number,z:number){
    const i=Math.floor(x*1.5+160),j=Math.floor(z*1.5+160)
    if(i<0||j<0||i>=320||j>=320)return
    const k=(j*320+i)*4,t=this.wear,data=t.image.data!
    if(data[k])return
    data[k]=255;t.addUpdateRange(k,4);t.needsUpdate=true
    // Include the half-texel linear filter footprint on both sides.
    const b=this.trackBounds
    b.set(Math.min(b.x,i-.5),Math.min(b.y,j-.5),Math.max(b.z,i+1.5),Math.max(b.w,j+1.5))
  }
  contacts:T.InstancedMesh
  scatter:Scatter
  pits:T.InstancedMesh
  constructor(scene:T.Scene,m:Maps,scans=terrainMaps()){
    const root=this.root,R=rng(552)
    scene.add(root)
    this.wear.magFilter=this.wear.minFilter=T.LinearFilter;this.wear.needsUpdate=true
    const soil=()=>patch(new T.MeshLambertMaterial({map:m.sand,vertexColors:true}),{key:'dunes',
      uniforms:{...scans,mud:{value:m.clay},terrain:{value:m.groundN},tracks:{value:this.wear},trackBounds:{value:this.trackBounds}},fragHead:scanUniforms+'uniform sampler2D mud,tracks;uniform vec4 trackBounds;uniform highp sampler2DArray terrain;',
      frag:{map_fragment:`
        vec2 st=vWP.xz;
        vec3 n=texture2D(uNoise,st*.027).rgb;
        vec2 p=st*.181+n.rg*.098;
        vec2 fine=mat2(.89,.46,-.46,.89)*st*.49+n.gb*.12;
        vec4 grit=vec4(.5,.5,.8,.95);
        vec3 sand=vec3(0.),bed=vec3(0.);
        if(scanned<1.){
          grit=mix(texture(terrain,vec3(p,0.)),texture(terrain,vec3(p*.79,1.)),vColor.r);
          sand=mix(texture2D(map,p).rgb,texture2D(map,fine).rgb,.18+n.b*.34);
          bed=texture2D(mud,p*.79).rgb;
        }
        float nearSand=1.-smoothstep(3.,13.,distance(cameraPosition,vWP));
        vec4 fineN=texture(terrain,vec3(fine*2.7,0.));
        vec2 gx=dFdx(fine)*3.6,gy=dFdy(fine)*3.6;
        float grain=0.;
        if(nearSand>0.){
          vec3 grains=textureGrad(map,fine*3.6,gx,gy).rgb;
          grain=clamp(dot(grains,vec3(.45,.39,.16))*3.2-.54,-.46,.55);
        }
        float soilDepth=vColor.b+(n.b-.5)*.105*smoothstep(.01,.15,vColor.b)*(1.-smoothstep(.28,.48,vColor.b));
        float worn=smoothstep(.12,.32,soilDepth)*(1.-smoothstep(.42,.56,soilDepth));
        float dry=smoothstep(.23,.74,vColor.r+.53*(n.g-.5)+.30*(.92-fineN.a));

        float trail=(1.-smoothstep(.34,1.34,abs(st.x-1.8*sin(st.y*.24))+.46*(n.g-.5)))*(1.-smoothstep(48.,57.,abs(st.y)));
        worn=max(worn,trail);
        float pressed=worn;
        vec2 track=clamp(st*1.5+160.,0.,320.);
        if(worn<1.&&all(greaterThanEqual(track,trackBounds.xy))&&all(lessThanEqual(track,trackBounds.zw)))
          pressed=max(worn,smoothstep(.055,.31,textureLod(tracks,track/320.,0.).r));
        const vec2 windDir=vec2(.95578,.29409); // Prevailing wind stays fixed when the player stands up.
        vec3 faceN=(vec4(vNormal,0.)*viewMatrix).xyz;
        float exposed=smoothstep(.025,.17,-dot(faceN.xz,windDir));
        float relief=exposed*(1.-dry)*(1.-pressed)*smoothstep(.24,.72,n.b)*(1.-smoothstep(.03,.27,soilDepth));
        float ridge=0.,slopeWind=0.;
        if(relief>0.){
          float phase=dot(st,windDir)*14.+n.r*11.+3.6*sin(dot(st,vec2(.91,-.76))+n.g*3.);
          ridge=sin(phase)*relief;slopeWind=.068*cos(phase)*relief;
        }
        sand=mix(sand,vec3(dot(sand,vec3(.36,.5,.14))),.30)*vec3(1.34,1.17,.95);
        float dug=smoothstep(.035,.51,soilDepth),deep=smoothstep(.52,1.,soilDepth);
        vec3 soilBase=mix(sand,bed,dry);
        if(scanned>0.){
          vec2 q=st*.1+(n.rb-.5)*.055;
          vec2 v=mat2(.81,.59,-.59,.81)*q;
          vec4 s=texture2D(red,q),b=texture2D(cracks,v),g=texture2D(litter,q*1.17);
          float grass=smoothstep(.24,.89,vColor.g+n.r*.48-.20)*(1.-worn*.78)*(1.-dug);
          vec3 w=vec3(1.-.75*dry,.02+dry,.005+.75*grass)*exp2((vec3(s.a,b.a,g.a)-.5)*4.);
          w.x+=worn;w/=dot(w,vec3(1.));
          vec3 scanRGB=s.rgb*w.x+b.rgb*vec3(1.1,.85,.72)*w.y+g.rgb*vec3(1.2,1.02,.81)*w.z;
          soilBase=mix(soilBase,scanRGB,scanned);
          // Keep all three height samples. Fold a sub-percent normal into the sand.
          vec2 qx=dFdx(q),qy=dFdy(q),vx=dFdx(v),vy=dFdy(v);
          vec4 rn=texture2D(redN,q),blend=rn;
          if(w.y>.005)blend+=(textureGrad(cracksN,v,vx,vy)-rn)*w.y;
          if(w.z>.005)blend+=(textureGrad(litterN,q*1.17,qx*1.17,qy*1.17)-rn)*w.z;
          grit=mix(grit,blend,scanned);
          sand=mix(sand,s.rgb,scanned);
        }
        diffuseColor.rgb=soilBase*(.84+.32*n.g+.075*ridge);
        diffuseColor.rgb=mix(diffuseColor.rgb,sand*vec3(.69,.57,.48)*(.70+.55*n.r),dug*.75);
        float luma=dot(diffuseColor.rgb,vec3(.34,.52,.14));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(luma)*vec3(1.12,1.17,.78),.32);
        float spoil=dug*(1.-deep);
        diffuseColor.rgb*=1.+nearSand*grain*(.38+.57*spoil)+spoil*(fineN.a-.85)*.7;
        diffuseColor.rgb*=mix(1.,.024,deep*deep*(3.-2.*deep))*mix(1.,grit.a,.63)*(1.-.19*worn);
        float distant=smoothstep(24.,55.,distance(cameraPosition,vWP));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.83,.94,.62),distant*vColor.g);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.76,.5),vColor.g*.6);
        if(uHawk.w>.001 && distance(vWP.xz,uHawk.xy)<4.){
        vec2 e=vWP.xz-uHawk.xy;
        e=mat2(cos(uHawk.z),-sin(uHawk.z),sin(uHawk.z),cos(uHawk.z))*e;
        // 猛鵰的影子：寬翅、翼尖分指、扇形尾
        float hx=abs(e.x),chord=mix(.60,.30,smoothstep(.2,3.4,hx)),wy=e.y-.10+.10*hx;
        float wing=(1.-smoothstep(chord-.14,chord+.06,abs(wy)))*(1.-smoothstep(3.0+.35*sin(wy*14.),3.45+.35*sin(wy*14.),hx));
        float body=1.-smoothstep(.75,1.,length(vec2(e.x*3.4,(e.y-.12)*.95)));
        float tail=(1.-smoothstep(.0,.10,abs(e.x)-.22-.20*clamp(-e.y-.7,0.,1.)))*smoothstep(-1.65,-1.5,e.y)*(1.-smoothstep(-.7,-.5,e.y));
        diffuseColor.rgb*=1.-uHawk.w*.62*max(wing,max(body,tail));
        }
      `,color_fragment:'',normal_fragment_maps:`
        vec2 slope=(grit.rg-.5)*1.12+(fineN.rg-.5)*(.49+nearSand*.62+spoil*1.46);
        slope=slope*(1.-pressed*.32)+windDir*slopeWind;
        normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
      `,lights_fragment_end:`
        float rough=clamp(.72+.25*grit.b-.08*worn,.68,.98);
        vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
        reflectedLight.directDiffuse+=SUN*gSh*(1.-deep)*.034*(1.-rough)*pow(max(dot(h,normal),0.),26.);
      `}})
    const floor=soil()
    // 中間兩區用密網格，外圈以較疏的網格延展到沙丘稜線。
    const ticks=[-120,-28,0,28,56,120],div=[21,40,40,37,19]
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){
      const g=new T.PlaneGeometry(1,1,div[i],div[j]).rotateX(-Math.PI/2),p=g.attributes.position
      const colors=new Float32Array(p.count*3)
      for(let k=0;k<p.count;k++){
        const x=ticks[i]+(p.getX(k)+.5)*(ticks[i+1]-ticks[i]),z=ticks[j]+(p.getZ(k)+.5)*(ticks[j+1]-ticks[j])
        p.setXYZ(k,x,sandline(x,z),z);colors[k*3]=clamp(1-river(x,z)/6);colors[k*3+1]=patches(x,z)
      }
      g.setAttribute('color',new T.BufferAttribute(colors,3))
      // 法線直接從地形公式算：分塊各自平均的話，接縫會出現一條明暗直線
      const N=g.attributes.normal,e=.35
      for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),a=sandline(x-e,z)-sandline(x+e,z),b=sandline(x,z-e)-sandline(x,z+e),l=Math.hypot(a,2*e,b);N.setXYZ(k,a/l,2*e/l,b/l)}
      const o=new T.Mesh(g,floor);o.receiveShadow=true;o.renderOrder=FLOOR;root.add(o)
      g.computeBoundingBox();this.tiles.push(o)
    }
    const dead=natural(m.bark,0xffffff,'rough',m.bark_n);dead.color.setRGB(2.1,1.85,1.55)   // 曬到發白的枯木
    const trunk=batch(root,new T.CylinderGeometry(.62,1,1,8,1,true),dead,24,true)
    const stone=batch(root,rock(1,1),natural(m.clay,0xb59a80),170)
    const shade=patch(new T.MeshBasicMaterial({color:0x34150c,transparent:true,depthWrite:false}),{key:'contact',
      fragHead:'varying vec2 disc;',vertHead:'varying vec2 disc;',vert:{begin_vertex:'#C\n disc=uv-.5;'},
      frag:{map_fragment:`
        vec2 q=disc*vec2(1.,1.17),p=vWP.xz*.53,dx=dFdx(p),dy=dFdy(p);
        if(dot(q,q)>.515*.515)discard;
        diffuseColor.a*=.48*(1.-smoothstep(.0,.46,length(q)+.11*(textureGrad(uNoise,p,dx,dy).r-.5)));`}})
    const ao=this.contacts=batch(root,new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),shade,430)
    // The living crowns and the replaceable snags have independent shadow batches.
    const wood={pos:[] as number[],nor:[] as number[],uv:[] as number[],idx:[] as number[]},leaves:[T.Vector3,T.Vector3,number][]=[]
    const dryWood={pos:[] as number[],nor:[] as number[],uv:[] as number[],idx:[] as number[]}
    const crowd=batch(root,upright(1),treeCard(m.tree),trees.length*2),far:number[][]=[];crowd.renderOrder=6
    trees.forEach((t,i)=>{
      const {x,z}=t,y=base(x,z)
      if(i<5)tree(i&&i!==4?wood:dryWood,R,new T.Vector3(x,y-.25,z),i?11+R()*4:6.4,i>0&&i!==4,(p,d,q)=>leaves.push([p.clone(),d,q]))
      else if(i===24)tree(dryWood,R,new T.Vector3(x,y-.25,z),10,false,()=>{})
      else{const h=3.5+R()**2*11;far.push([x,y-.35,z,h*(1.02+R()*.38),h])}
      put(ao,x,y+.05,z,i<5?4.5:7,1,i<5?4.5:7)
    })
    // 更遠的一圈：地平線上的樹影
    for(let i=0;i<11;i++){const a=i*2.399,d=112+R()*34,x=Math.sin(a)*d,z=Math.cos(a)*d+12,h=4+R()*6;far.push([x,base(clamp(x,-119,119),clamp(z,-119,119))-.6,z,h*1.4,h])}
    far.sort((a,b)=>Math.hypot(a[0],a[2]-25)-Math.hypot(b[0],b[2]-25));for(const [x,y,z,w,h] of far)put(crowd,x,y,z,w,h,w)
    const snag=new T.Mesh(geometry(dryWood),natural(m.bark,0xdec6a4,'rough',m.bark_n))
    snag.userData.scan='snag';snag.castShadow=snag.receiveShadow=true;root.add(snag)
    const woods=new T.Mesh(geometry(wood),natural(m.bark,0xe8c9a6,'rough',m.bark_n));woods.userData.scan='acacia';trunk.userData.scan='twig';stone.userData.scan='stone';woods.castShadow=woods.receiveShadow=true;woods.renderOrder=2;root.add(woods)
    const spray=batch(root,leafCluster(),leafCard(m.leaf),leaves.length),ax=new T.Vector3(),bx=new T.Vector3(),cx=new T.Vector3(),mt=new T.Matrix4()
    // 樹蔭只用三分之一的葉片（放大一點），影子一樣濃、便宜很多
    const canopy=batch(casters(scene),upright(.72),new T.MeshBasicMaterial({map:m.leaf,alphaTest:.42,side:T.DoubleSide,colorWrite:false,depthWrite:false}),Math.ceil(leaves.length/3),true),WIDE=new T.Vector3(1.5,1.35,1.5);canopy.frustumCulled=false
    for(const [p,d,q] of leaves){ax.set(R()-.5,.35,R()-.5).cross(d).normalize();cx.crossVectors(ax,d);bx.copy(d);mt.makeBasis(ax.multiplyScalar(q),bx.multiplyScalar(q),cx.multiplyScalar(q)).setPosition(p);spray.setMatrixAt(spray.count++,mt);if(spray.count%3===0)canopy.setMatrixAt(canopy.count++,mt.scale(WIDE))}
    spray.renderOrder=2;canopy.visible=true;canopy.customDepthMaterial=leafDepth(m.leaf)
    const shrub=batch(root,upright(.92),bushCard(m.bush),130);shrub.renderOrder=4;shrub.userData.scan='shrub'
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
    this.scatter=new Scatter(root,m)
    const loose=batch(root,rock(0,5),natural(m.soil,0xffc099,'rough',m.soil_n),openings.length*14)
    // Fan of spoil on the downhill side of each entrance.
    for(const o of openings)for(let i=0;i<14;i++){
      const a=R()*3.8-1.9,d=.53+R()**2*.70
      const x=o.x+d*(o.fx*Math.cos(a)+o.fz*Math.sin(a)),z=o.z+d*(o.fz*Math.cos(a)-o.fx*Math.sin(a)),s=.026+R()**2*.079
      const rim=.03+.096*(1-clamp((d-.53)/.29))*(1-.35*Math.cos(a))
      put(loose,x,ground(x,z)+rim-s*.14,z,s*(.81+R()*.53),s*(.62+R()*.48),s*.78,a,R()*.86)
    }
    const print=patch(new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:0x5b321e,opacity:.40}),{
      key:'oldTracks',vertHead:'varying vec2 paw;',vert:{begin_vertex:'#C\n paw=uv-.5;'},
      fragHead:'varying vec2 paw;',frag:{map_fragment:`
        vec2 t=paw+.096*(texture2D(uNoise,vWP.xz*2.24).gr-.5);t.x=abs(t.x);
        float pad=length((t-vec2(0.,.105))*vec2(.78,1.1))-.18;
        float toe=min(length(t-vec2(.10,-.185)),length(t-vec2(.285,-.104)))-.081;
        diffuseColor.a*=1.-smoothstep(-.035,.065,min(pad,toe));`}})
    const tracks=batch(root,new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),print,240)
    for(let i=0;i<24;i++){
      const x=R()*36-18,z=R()*50-5,a=R()*6.28
      for(let j=0;j<10;j++){
        const u=x+Math.sin(a)*j*.39+Math.cos(a)*(.1*(j%2)),v=z+Math.cos(a)*j*.39
        put(tracks,u,ground(u,v)+.019,v,.175,1,.219,a+.21*Math.sin(i+3*j),
          Math.atan((ground(u+.1,v)-ground(u-.1,v))*5),-Math.atan((ground(u,v+.1)-ground(u,v-.1))*5))
      }
    }
    const den=new T.Mesh(mounds(patches),floor);den.receiveShadow=true;den.renderOrder=FLOOR-1;root.add(den)
    this.pits=batch(root,crater(),soil(),3)
    this.pits.frustumCulled=false;this.pits.renderOrder=FLOOR-1
  }
  order(cam:T.Camera,fr:T.Frustum){
    // Large edge tiles have misleading centre depths. Use their nearest point.
    for(const tile of this.tiles){
      const box=tile.geometry.boundingBox!
      tile.visible=fr.intersectsBox(box)
      if(tile.visible)tile.renderOrder=FLOOR+box.distanceToPoint(cam.position)*.01
    }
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
// Only the unplayable fringe rises into a second line of wind-carved crests.
function sandline(x:number,z:number){
  const edge=clamp((Math.max(Math.abs(x),Math.abs(z))-106)/14)
  return base(x,z)+edge*edge*(2.8+2.3*Math.sin(.086*x+.061*z)+.94*Math.cos(.13*z-.082*x))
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
  float open=smoothstep(.13,mix(.72,1.46,along),length(dif-along*line));
  float h=max(position.y,0.);
  vec2 away=root-uFocus.xz;
  vec2 ripple=root-uShake.xy;
  vec2 breeze=vec2(.18,.063)*sin(dot(root,vec2(.34,.12))+uTime*1.91);
  transformed.xz+=h*h*(vec2(dot(normalize(instanceMatrix[0].xz),breeze),dot(normalize(instanceMatrix[2].xz),breeze))
    +away*.37*(1.-smoothstep(.1,1.7,length(away)))+ripple*.48*uShake.z*(1.-smoothstep(.2,1.4,length(ripple))));
  transformed.y*=mix(.09,1.,open);
`
type Clump={x:number,y:number,z:number,h:number,a:number}
export class Grass {
  near:T.InstancedMesh;far:{mesh:T.InstancedMesh;x:number;z:number}[]=[];short={value:1}
  cells:{x:number,z:number,d:number,items:Clump[]}[]=[];private seen:Grass['cells']=[]
  lastX=999;lastZ=999;lastA=999
  constructor(s:T.Group,m:Maps){
    const light={normal_fragment_maps:'vec3 reed=texture2D(uND,vWP.xy*.67+vWP.z*.28).rgb; normal=normalize(normal+vec3((reed.rg-.5)*.19,0.));',lights_fragment_end:'reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*(.75+.45*reed.b)*(.08+.63*pow(max(0.,dot(normalize(vWP-cameraPosition),uSunDir)),2.));'}
    const leaf=patch(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),{key:'blade',vert:{begin_vertex:wind+' transformed.y*=1.-smoothstep(9.,13.,length(dif));'},frag:light})
    const card=patch(new T.MeshLambertMaterial({side:T.DoubleSide,map:m.grass,alphaTest:.42,alphaToCoverage:true}),{key:'tuft',uniforms:{shorten:this.short},vertHead:'uniform float shorten;',vert:{beginnormal_vertex:'vec3 objectNormal=normalize(vec3(normal.x*.4,1.,normal.z*.4));',begin_vertex:wind+' float dist=length(dif);transformed.x+=h*h*(hash12(root)-.5)*.67;transformed.y*=smoothstep(7.,11.,dist)*(1.-smoothstep(25.,40.,dist))*shorten;'},frag:{...light,
      // 照片裡每叢草的根部收成一束，像插在地上的掃把：越靠地面越往外攤開，根部壓暗
      map_fragment:`vec2 q=vMapUv;float c=q.x<.30?.116:q.x<.66?.465:.818,k=smoothstep(0.,.5,q.y);q.x=c+(q.x-c)*mix(.40,1.,k);q.y=q.y*.93+.07;
        diffuseColor*=texture2D(map,q);`,
      alphatest_fragment:`#C
        diffuseColor.rgb*=mix(vec3(.71,.89,.51),vec3(1.09,.93,.74),texture2D(uNoise,vWP.xz*.065).r)*mix(vec3(.50,.40,.33),vec3(1.),smoothstep(.02,.34,q.y));`}})
    this.near=batch(s,tuft(rng(110),34),leaf,97)
    this.near.userData.scan='tuft';this.near.frustumCulled=false;this.near.renderOrder=1
    const cards=new T.PlaneGeometry(1.52,1,1,2).translate(0,.5,0)
    const tiles=new Map<number,T.InstancedMesh>()
    const R=rng(31),clear=[...holes,...meals,post,log]
    for(let i=-12;i<12;i++)for(let j=-12;j<12;j++){
      const items:Clump[]=[]
      for(let k=0;k<36;k++){
        const anchor=k%3?items.at(-1):undefined
        const x=anchor?anchor.x+(R()-.5)*1.9:i*10+R()*10,z=anchor?anchor.z+(R()-.5)*1.9:j*10+R()*10,q=patches(x,z)
        if(R()>q*q*1.68||river(x,z)<2.7||Math.abs(x-1.8*Math.sin(z*.24))<1.12||clear.some(h=>Math.hypot(h.x-x,h.z-z)<2.65))continue
        if(Math.abs(x)<7&&Math.abs(z)<5.5)continue
        const o=open(x,z);if(o<.5&&R()>.42)continue
        items.push({x,z,y:base(x,z)-.05,h:(R()<.46?.37+R()*.78:.89+R()*1.15+q*.45)*(.17+.83*o),a:R()*6.28})
      }
      const tx=Math.floor(i/3),tz=Math.floor(j/3),key=tx*16+tz
      let mesh=tiles.get(key)
      if(!mesh){
        mesh=batch(s,cards,card,9*36);mesh.renderOrder=3
        this.far.push({mesh,x:tx*30+15,z:tz*30+15});tiles.set(key,mesh)
      }
      for(const p of items)put(mesh,p.x,p.y-p.h*.035,p.z,p.h*1.42,p.h*.74,1,p.a)
      this.cells.push({x:i*10+5,z:j*10+5,d:0,items})
    }
  }
  update(cam:T.Camera,yaw:number){
    const x=cam.position.x,z=cam.position.z
    if(Math.abs(this.lastX-x)+Math.abs(this.lastZ-z)<.36&&Math.abs(this.lastA-yaw)<.12)return
    this.lastX=x;this.lastZ=z;this.lastA=yaw
    // Static far batches are only uploaded during warm-up. Shrink into terrain colour at 40 units.
    for(const tile of this.far){
      const d=(x-tile.x)**2+(z-tile.z)**2
      tile.mesh.visible=d<4096;tile.mesh.renderOrder=3+d*.0001
    }
    const n=this.near,S=this.seen;n.count=S.length=0
    const dx=-cam.matrixWorld.elements[8],dz=-cam.matrixWorld.elements[10]
    for(const cell of this.cells){
      const a=cell.x-x,b=cell.z-z
      if(a*a+b*b>380||a*dx+b*dz< -10)continue
      cell.d=a*a+b*b;S.push(cell)
    }
    S.sort((a,b)=>a.d-b.d)   // 近的先畫，後面的草被擋住就不用算
    for(const cell of S){
      for(const p of cell.items){
        const u=p.x-x,v=p.z-z,d=u*u+v*v
        if(d>3600||u*dx+v*dz<Math.sqrt(d)*.44-3)continue
        if(d<135&&n.count<36)put(n,p.x,p.y,p.z,p.h*1.25,p.h,p.h*1.15,p.a)

      }
    }
    if(n.count)sent(n) // 只有近草改變位置清單
  }
}
