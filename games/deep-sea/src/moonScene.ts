import * as T from 'three'
import type { Game } from './game'
import type { Moon } from './moon'
import { smooth } from './config'
import { SWIM, turtleStroke } from './creatures'
import { U, sea, waveH } from './ocean'
import { patchBump, rockMaterial } from './world'
import { V, merge, mulberry, noise2, tube } from './util'

// 一側的沙嘴露出水面，另一側下切成幼龜可以穿過的水道。
function shore(x:number,z:number,far=false){
  const u=x+155
  const back=far?12:0
  const beach=smooth(1.5+back,13+back*1.6,u+Math.sin(z*.27)*1.1+noise2(x*.21,z*.24)*1.6)*smooth(3,25,z+noise2(x*.17,z*.13)*3)
  return -8.5+beach*10.8+noise2(x*.15,z*.16)*.42+noise2(x*.39,z*.35)*.13+
    smooth(12,29,Math.abs(u))*noise2(x*.09,z*.06)*5-smooth(-126,-234,z)*7
}

export class MoonScene {
  root=new T.Group()
  private owned=new Set<{dispose():void}>()
  private own<A extends {dispose():void}>(a:A){this.owned.add(a);return a}
  private original:[T.Mesh,T.Material|T.Material[]][]=[]
  private shells:T.InstancedMesh
  private bodies:T.InstancedMesh
  private fish:T.Mesh
  private fin={value:0}
  private gear:T.Mesh[]=[]
  private foam:T.Points
  private current={value:0}
  private mark={value:V()}
  private beam={value:0}
  private predator={value:V(0,0,0)}
  private tear={value:0}
  private dummy=new T.Object3D()
  private far=false
  private lay:(far:boolean)=>void
  constructor(private g:Game,private h:Moon){
    const tex=g.texs.t
    const floor=this.own(patchBump(rockMaterial(tex,false),.48)),base=floor.onBeforeCompile
    floor.onBeforeCompile=(s,r)=>{
      base.call(floor,s,r)
      Object.assign(s.uniforms,{uGuide:{value:h.light},uShine:this.beam,uPredator:this.predator,uMoonSub:U.uSubP})
      s.fragmentShader='uniform vec3 uGuide,uMoonSub,uPredator; uniform float uShine;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
        vec2 qG=vSeaP.xz-uGuide.xz;
        float pool=exp(-dot(qG,qG)*.34);
        float shade=exp(-dot((vSeaP.xz-uMoonSub.xz)*vec2(.65,.41),(vSeaP.xz-uMoonSub.xz)*vec2(.65,.41)));
        vec2 shadowP=vSeaP.xz-uPredator.xz;
        shadowP.y+=.24*sin(uTime*2.5+shadowP.x);
        float sharkBody=dot(shadowP*vec2(.24,.93),shadowP*vec2(.24,.93));
        float fin=abs(shadowP.x+.5+.55*abs(shadowP.y))+.56*abs(shadowP.y);
        float shadowFish=1.-smoothstep(.56,1.44,min(sharkBody,fin*.69));
        diffuseColor.rgb*=(1.-.54*shade)*(1.-uPredator.y*.73*shadowFish);
        totalEmissiveRadiance+=pool*vec3(1.,.67,.22)*(diffuseColor.rgb+.08)*(1.8+uShine);
      `)
    }
    floor.customProgramCacheKey=()=>'moon-sand'
    const sand=this.own(new T.PlaneGeometry(114,360,76,260).rotateX(-Math.PI/2).translate(-155,0,-110))
    const p=sand.attributes.position
    // 孵化時沙灘貼著水道；鏡頭切到水下後換成退開的沙坡，不擋住帶路的光
    this.lay=(far:boolean)=>{for(let i=0;i<p.count;i++)p.setY(i,shore(p.getX(i),p.getZ(i),far));p.needsUpdate=true;sand.computeVertexNormals()}
    this.lay(this.far=!h.intro)
    const bed=new T.Mesh(sand,floor);bed.receiveShadow=true;this.root.add(bed)
    this.reefs()
    const parts=g.life.turtle0.o.children as T.Mesh[]
    const make=(body:boolean)=>{
      const m=this.own(sea(new T.MeshStandardMaterial({map:body?tex.turtleskin:tex.shell,roughness:body?.64:.43,
        side:T.DoubleSide,vertexColors:body}),{
        key:body?'hatch':'shellMoon',
        vertPars:'\n#define PH (uTime*5.3+float(gl_InstanceID)*2.38)\n',
        vert:body?turtleStroke:'',
        emis:`float rim=1.-abs(dot(normalize(vSeaN),normalize(cameraPosition-vSeaP)));
          totalEmissiveRadiance+=diffuseColor.rgb*.38+vec3(.12,.48,.45)*rim*rim;`
      }))
      const o=this.own(new T.InstancedMesh(parts[+body].geometry,m,8))
      o.castShadow=true;o.frustumCulled=false;this.root.add(o)
      return o
    }
    this.shells=make(false);this.bodies=make(true)
    const shark=this.own(sea(new T.MeshStandardMaterial({map:tex.sixgill,color:0x49637b,roughness:.47}),{
      key:'moonFish',vertPars:'uniform float PH;',uniforms:{PH:this.fin},vert:SWIM(4.8,.09,'x',4.4)
    }))
    this.fish=new T.Mesh((g.life.shark.o as T.Mesh).geometry,shark)
    this.fish.castShadow=true;this.fish.scale.setScalar(1.75);this.root.add(this.fish)
    this.net()
    this.foam=this.wake()
    this.water()
  }
  // 延用原本的海面折射、天空貼圖和波浪。月盤也由同一個 skyCol 投映在波峰上。
  private water(){
    for(const o of [this.g.ocean.dome,this.g.ocean.surf]){
      const src=o.material as T.ShaderMaterial
      const m=this.own(new T.ShaderMaterial({
        uniforms:src.uniforms,defines:src.defines,side:src.side,depthTest:src.depthTest,depthWrite:src.depthWrite,
        vertexShader:src.vertexShader,
        fragmentShader:src.fragmentShader.replace('return c*uDay;',`
          float r=length(d-normalize(vec3(.19,.151,-1.)));
          vec3 moon=vec3(.86,.95,1.);
          float dust=texture2D(uCaus,d.xy*5.).g;
          return c*uDay+moon*((1.-smoothstep(.048,.051,r))*(2.+dust)+.42*exp(-r*13.)+.075*exp(-r*3.3));`)
          .replace('col=mix(body,skyCol',`body*=vec3(.28,.48,.64);
            float wake=texture2D(uCaus,vP.xz*.063+uTime*.031).r;
            body+=vec3(.01,.8,.95)*pow(wake,3.)*(.65+.35*sin(vP.x*.7+uTime));
            col=mix(body,skyCol`)
      }))
      this.original.push([o,src]);o.material=m
    }
  }
  private reefs(){
    const rand=mulberry(1617),d=this.dummy
    // 低面數珊瑚、柳珊瑚與礁岩共用原有網格和擺動材質。
    for(const [id,n] of [[6,96],[4,72],[2,40]]){
      const src=this.g.flora.sets[id].mesh
      const geo=(src.children[0] as T.Mesh|undefined)?.geometry??src.geometry
      const o=this.own(new T.InstancedMesh(geo,src.material,n))
      const c=new T.Color()
      for(let i=0;i<n;i++){
        const z=42-rand()*288,edge=rand()<.5?-1:1
        const x=-155+edge*(16+rand()*14+2*Math.sin(z*.15))
        const y=shore(x,z),k=(id===6?1.2:1)*(1+rand()*1.9)
        d.position.set(x,y-.22,z)
        d.rotation.set(rand()*.4-.2,rand()*5,rand()*.4-.2)
        d.scale.set(k,k*(.65+rand()*.64),k*(.76+rand()*.54));d.updateMatrix()
        o.setMatrixAt(i,d.matrix)
        o.setColorAt(i,c.setRGB(.46+rand()*.68,.52+rand()*.44,.49+rand()*.5))
      }
      o.receiveShadow=true;o.castShadow=id===6;this.root.add(o)
    }
  }
  private net(){
    const m=this.own(sea(new T.MeshStandardMaterial({map:this.g.texs.t.reef,color:0xffcd86,roughness:.78,
      emissive:0x573015,emissiveIntensity:.65}),{key:'meshLine',
      vert:'transformed.z+=.19*sin(uTime*1.8+position.x*.9+position.y*.67);'}))
    // 每半張網分開編織，兩條斜線在同一曲面交織。剪下時兩側各自回捲。
    for(const sign of [-1,1]){
      const threads:T.BufferGeometry[]=[]
      const node=(x:number,y:number)=>V(sign*x,y-1.25-.76*Math.sin(.37*x),.58*Math.sin(.78*x+.36*y)+.1*y)
      for(const dir of [-1,1])for(let j=-8;j<16;j++){
        const pts=[]
        for(let i=0;i<=32;i++){
          const x=i*.25,y=j+dir*x
          if(y>=-3.2 && y<=4)pts.push(node(x,y))
        }
        if(pts.length>1)threads.push(tube(pts,.034,.029,pts.length-1,4))
      }
      threads.push(tube(Array.from({length:17},(_,i)=>node(i*.5,4)),.088,.08,24,6))
      for(const x of [.6,2.2,4.3,6.8]){
        const a=node(x,4)
        threads.push(new T.SphereGeometry(.21,9,6).scale(1.4,1,1).translate(a.x,a.y,a.z))
      }
      const o=new T.Mesh(this.own(merge(threads)),m)
      o.castShadow=true;this.gear.push(o);this.root.add(o)
    }
  }
  private wake(){
    const rand=mulberry(704),a=new Float32Array(1152*3)
    for(let i=0;i<a.length;i++)a[i]=rand()
    const geo=this.own(new T.BufferGeometry())
    geo.setAttribute('position',new T.BufferAttribute(a,3))
    const mat=this.own(new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      uniforms:{uTime:U.uTime,flow:this.current,tear:this.tear,shine:this.beam,goal:this.mark,light:{value:this.h.light},pod:{value:this.h.young},n:{value:0},px:{value:1}},
      vertexShader:`uniform vec3 goal,light,pod[8];uniform float flow,uTime,px,n,tear,shine;varying float alpha;varying vec3 tint;
        void main(){
          float t=uTime, i=position.x, j=position.y, k=position.z;
          float a=fract(j+t*(.13+i*.16));
          float r=.75+1.6*k;
          vec3 p=goal+vec3(sin(i*6.28+t*.35)*r,cos(i*6.28+t*.35)*r*.65,1.-a*2.);
          tint=vec3(.06,.98,.93);
          if(i<.51){
            int id=int(k*7.999);
            p=pod[id]+vec3(sin(k*81.+t)*a*.52,(i-.25)*a,a*3.);
            if(float(id)>=n)p=light+vec3(cos(k*45.)*a,a*.6,sin(k*45.)*a);
          }else if(i<.73){
            p=light+vec3(sin(k*54.+t)*1.75,k-.5,cos(k*54.+t)*1.75)*a;
            tint=vec3(1.,.66,.17);
            if(tear>0.){
              p=goal+vec3((k-.5)*a*3.,tear*5.-2.5+a*j,a*1.3);
              tint=vec3(.45,1.,.88);
            }else if(shine>0.){
              p=light+vec3(sin(k*54.)*a,(i-.62)*5.,cos(k*54.)*a)*(6.-shine*.31);
              tint=vec3(1.,.88,.59)*(1.+shine);
            }
          }else if(flow>0.){
            p=goal+vec3((k-.5)*33.,(i-.86)*12.,17.-a*52.);
            p.x+=sin(p.z*.27+t)*2.;p.y+=sin(p.z*.31+k*13.+t)*.36;
          }
          vec4 v=viewMatrix*vec4(p,1.);
          alpha=sin(a*3.14159)*(.54+.45*sin(71.*k+t*3.))*smoothstep(0.,3.,-v.z);
          gl_Position=projectionMatrix*v;
          gl_PointSize=clamp(px*(22.+k*74.)/max(1.,-v.z),1.,18.);
        }`,
      fragmentShader:`varying float alpha;varying vec3 tint;void main(){
        vec2 q=gl_PointCoord*2.-1.;float a=max(0.,1.-dot(q,q));
        gl_FragColor=vec4(tint*1.7,alpha*a*a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
    }))
    const foam=new T.Points(geo,mat);foam.frustumCulled=false;this.root.add(foam);return foam
  }
  update(release:number,flash:number,close:boolean){
    const h=this.h,t=h.time,d=this.dummy,a=h.target
    if(!h.intro&&!this.far)this.lay(this.far=true)
    this.mark.value.copy(a)
    this.current.value=h.stage===2?1:0
    this.beam.value=flash*11
    this.tear.value=h.icon==='snip' && release<.8?release/.8:0
    const u=(this.foam.material as T.ShaderMaterial).uniforms
    u.n.value=h.count;u.px.value=this.g.pxK
    for(let i=0;i<8;i++){
      const active=i<h.count
      d.position.copy(h.young[i])
      if(i<2&&t<3.4&&h.index===0){
        const s=smooth(0,3.4,t)
        d.position.lerp(V(-144.6+i*1.2,0,26-i*.75),1-s)
        d.position.y=Math.max(shore(d.position.x,d.position.z,this.far)+.2,
          waveH(d.position.x,d.position.z,U.uTime.value)+.03-s*7.1)
      }
      if(!active)d.position.y+=.06*Math.sin(t+i)
      const heading=active?h.heading[i]:i<2?1.32*(1-smooth(1.4,3.4,t)):.35*Math.cos(i*3.3)
      const tilt=active?.55*Math.sin(Math.PI*smooth(1,5.3,h.finale-i*.1)):0
      d.rotation.set(.09*Math.cos(t*3+i)-tilt,Math.PI+.14*Math.sin(t*1.75+i)+heading,.11*Math.sin(t*3+i),'YXZ')
      d.scale.setScalar(.63+.075*Math.sin(i*8.3))
      d.updateMatrix();this.shells.setMatrixAt(i,d.matrix);this.bodies.setMatrixAt(i,d.matrix)
    }
    this.shells.instanceMatrix.needsUpdate=this.bodies.instanceMatrix.needsUpdate=true
    const leave=smooth(0,1.55,release)
    this.fish.visible=h.icon==='flare'
    if(this.fish.visible){
      this.fin.value=t*(close?3.2:2.2)+leave*8
      this.fish.position.copy(a);this.fish.position.x+=Math.sin(t*.69)*1.15+leave*15
      this.fish.position.y+=.48+leave*1.8
      this.fish.rotation.set(-.1,1.53+.29*Math.cos(t*.69)+leave*.7,.12*Math.cos(t*1.2))
    }
    this.predator.value.copy(this.fish.position)
    this.predator.value.y=this.fish.visible?1-leave:0
    const open=smooth(.24,1.55,release)
    this.gear.forEach((o,i)=>{
      // 進入網區先繞過伸入水道的大片殘網，再剪開纏住幼龜的部分。
      const bypass=h.index===4||h.index===8
      o.visible=h.net||bypass
      const sign=i?1:-1
      o.position.copy(a);o.position.x+=sign*open*4.2+(bypass?(h.path[h.index+1].x<a.x?9.8:-9.8):0)
      o.position.y-=open*3
      o.scale.x=1-open*.69;o.rotation.z=sign*open*.68
    })
  }
  dispose(){
    this.root.removeFromParent()
    for(const [o,m] of this.original)o.material=m
    for(const q of this.owned)q.dispose()
  }
}
