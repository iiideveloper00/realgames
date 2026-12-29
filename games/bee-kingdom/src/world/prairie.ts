import * as T from 'three'
import type { GameState } from '../game/contract'
import { groundY,PATCHES,rng } from '../game/field'
import { batch,flush,mat,put,rot,scale,Surface,tau,up,v } from './surface'
import { swath } from './foliage'
import type { Light } from './materials'
import type { SplashSites } from './weather'

/** 地面取樣直接用 field 的高度。保留近處密度，遠方的取樣格隨距離放大。 */
function ground(scene:T.Scene,m:T.Material) {
  const g=new Surface(),axis=(t:number)=>t*320+t**3*3580
  g.grid(54,54,0,(u,t,p,uv)=>{
    p.set(axis(2*u-1),0,axis(1-2*t))
    uv.set(p.x*.029,p.z*.029)
  })
  const geom=g.geometry(),pos=geom.getAttribute('position') as T.BufferAttribute
  // 面法線先以浮點累加，只上傳正規化後的方向，跨關大幅移動時也保留草叢的頻寬。
  const scratch=geom.getAttribute('normal') as T.BufferAttribute
  const normals=new T.Int8BufferAttribute(new Int8Array(pos.count*3),3,true)
  const mesh=new T.Mesh(geom,m)
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  scene.add(mesh)
  let cx=Infinity,cz=Infinity
  return (p:T.Vector3)=>{
    const x=Math.round(p.x/68)*68,z=Math.round(p.z/68)*68
    if(x===cx && z===cz)return
    mesh.position.set(cx=x,0,cz=z)
    for(let i=0;i<pos.count;i++){
      const a=x+pos.getX(i),b=z+pos.getZ(i)
      pos.setY(i,groundY(a,b)-.11)
    }
    // 地表材質由世界座標取樣，UV 不跟著鏡頭重傳。
    pos.needsUpdate=true
    geom.setAttribute('normal',scratch)
    geom.computeVertexNormals()
    for(let i=0;i<pos.count;i++)normals.setXYZ(i,scratch.getX(i),scratch.getY(i),scratch.getZ(i))
    normals.needsUpdate=true
    geom.setAttribute('normal',normals)
    return true
  }
}
function grass(near:boolean){
  const g=new Surface()
  for(let j=0;j<(near?5:4);j++){
    const a=j*2.4,c=Math.cos(a),s=Math.sin(a),h=12+j*3.2
    g.grid(near?2:1,near?2:1,3,(u,t,p)=>{
      const x=(u-.5)*(near?2.15:5.9)*(1-.98*t**1.8)
      const r=1.5+(6+j)*t*t+(near?.29*Math.abs(x):0)
      p.set(c*r-s*x,h*t-1.5,s*r+c*x)
    })
  }
  return g.geometry()
}
function scatter(){
  const g=new Surface()
  g.grid(6,3,7,(u,t,p)=>{
    const r=(1+.19*Math.sin(11*u))*Math.sin(t*Math.PI)
    p.set(Math.sin(tau*u)*r,t*1.45-.48,Math.cos(tau*u)*r*.7)
  })
  g.grid(2,4,8,(u,t,p)=>p.set((u-.5)*2.2*Math.sin(t*Math.PI),.14+.35*t*t+.28*Math.abs(u-.5),t*5))
  return g.geometry()
}

function cover(scene:T.Scene,m:T.Material,kind:number) {
  const n=kind===0?27:kind===1?29:9, spacing=kind===0?6.4:kind===1?12:11
  const o=batch(kind===2?scatter():grass(kind===0),m,n*n,scene)
  let last=-1,x0=Infinity,z0=Infinity
  return (p:T.Vector3,density:number,defer=false)=>{
    const cx=Math.round(p.x/spacing/2)*2,cz=Math.round(p.z/spacing/2)*2
    if(defer && last===density && Math.abs(cx-x0)<=2 && Math.abs(cz-z0)<=2)return o
    if(x0===cx && z0===cz && last===density)return o
    x0=cx;z0=cz;last=density
    o.count=0
    if(density<=0){flush(o);return o}
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const a=i-(n>>1),b=j-(n>>1)
      if(a*a+b*b>n*n*.25)continue
      const ix=cx+a,iz=cz+b
      // 依世界格子雜湊，重設視野範圍後同一株草不會換位置。
      let k=Math.imul(ix,1597334677)^Math.imul(iz,3812015801)^kind
      k=Math.imul(k^(k>>>16),2246822507);k^=k>>>13
      const f=(k&255)/256,l=((k>>>8)&255)/256,r=((k>>>16)&255)/256
      if(r>density*.94)continue
      const x=(ix+f-.5)*spacing,z=(iz+l-.5)*spacing
      const h=.74+r*.63+.23*Math.sin(x*.084+z*.05)+(kind===0 && l>.85?.48:0)
      v.set(x,groundY(x,z),z)
      mat.compose(v,rot.setFromAxisAngle(up,tau*((k>>>24)/256)),scale.set(h,kind===1?h*1.22:h,h))
      put(o,mat,kind,f,l*l)
    }
    flush(o)
    return o
  }
}
function wild(kind:number) {
  const g=new Surface(),bell=kind===3
  const n=bell?6:kind===1?5:9
  const y=kind===2?6:bell?11:9
  g.tube(new T.Vector3(),new T.Vector3(0,y,0),.067,.047,6,3)
  for(let i=0;i<n;i++){
    const a=tau*i/n,c=Math.cos(a),s=Math.sin(a)
    g.grid(bell?4:1,bell?1:2,0,(u,t,p)=>{
      const r=bell?t*1.1:.21+t*.76
      const x=bell?.39*Math.cos(u*tau):(u-.5)*.85*(1-.64*t*t)
      p.set(c*r-x*s,bell?y-i*1.46-.48*t+Math.sin(u*tau)*.4:y+.34*t*t+.11*Math.cos(a),s*r+c*x)
    })
  }
  return g.geometry()
}
/** 遠景仍保留莖和高低差。花瓣不足幾個像素時，沿視線簡化成帶花心的花瓣剪影。 */
function wildflowers(scene:T.Scene,m:T.Material,u:Light,jobs:Array<()=>void>){
  const rnd=rng(421),cap=3300,data=new Float32Array(cap*5)
  const low=Array.from({length:4},(_,k)=>batch(wild(k),m,90,scene))
  // 同一實例有兩片相接的面，細莖直達花心。花冠斜向天空，從側面看會變扁。
  const card=new Surface()
  for(let j=0;j<2;j++)card.grid(1,1,j,(x,y,p)=>p.set(x-.5,y,0))
  const densityUniform={value:1}
  const carpet=batch(card.geometry(),new T.ShaderMaterial({
    uniforms:{...u,density:densityUniform},side:T.DoubleSide,
    vertexShader:`
      uniform vec3 haze;
      uniform float dusk,storm,clock,density;
      attribute float part;
      varying vec3 tint;
      varying vec2 st;
      varying float kind;
      void main(){
        float k=instanceColor.x,r=instanceColor.y,h=instanceColor.z;
        vec3 p=instanceMatrix[3].xyz;
        float range=length(cameraPosition-p-vec3(0.,h,0.));
        if(r>0.){
          float blend=smoothstep(112.*112.,161.*161.,range*range);
          if(float(gl_InstanceID%10)*.1>=density || blend<=0. || range>2100.){
            gl_Position=vec4(2.,2.,2.,1.);return;
          }
          r*=blend;
        }else r=-r;
        vec3 right=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);
        float wave=sin(.025*p.x+.013*p.z-clock*2.3);
        vec3 stalk=vec3(.1*wave+storm*.22,1.-storm*.23,0.)*h;
        float d=length(cameraPosition-p);
        if(part<.5){
          p+=stalk*uv.y+right*position.x*max(.19*r,min(.87,d*.0019));
          tint=vec3(.077,.18,.019);
        }else{
          p+=stalk+right*position.x*2.*r;
          p+=vec3(right.z,.32+.23*abs(wave),-right.x)*(uv.y-.5)*r*1.8;
          tint=k<.5?vec3(.97,.85,.64):k<1.5?vec3(1.16,.045,.007):k<2.5?vec3(1.42,.68,.018):vec3(.83,.105,.36);
          tint*=mix(vec3(1.),vec3(1.68,1.07,.77),dusk);
        }
        float fog=d*(.00069+storm*.00039-dusk*.00027);
        tint=mix(tint*(1.-storm*.32),haze,1.-exp(-fog*fog));
        st=uv*2.-1.;kind=part;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 tint;
      varying vec2 st;
      varying float kind;
      void main(){
        vec3 c=tint;
        if(kind>.5){
          float r=length(st);
          if(r>.86+.14*sin(atan(st.y,st.x)*9.))discard;
          c*=mix(vec3(.94,.48,.055),vec3(1.),smoothstep(.23,.38,r));
        }
        gl_FragColor=vec4(c,1.);
      }`
  }),cap,scene)
  const distant=batch(carpet.geometry,carpet.material,128,scene)
  const frustum=new T.Frustum(),vp=new T.Matrix4(),bound=new T.Sphere()
  const clusters:{x:number,z:number,rangeSq:number,start:number,end:number}[]=[]
  let count=0
  function cluster(x:number,z:number,r:number,k:number,n:number) {
    const start=count
    for(let i=0;i<n && count<cap;i++){
      const a=rnd()*tau,d=Math.sqrt(rnd())*r,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d
      const w=(k===2?8.4:k===3?4.1:k===1?4.8:3.38)*(.58+.68*rnd())*
        (1+.17*Math.sin(.029*X+.017*Z)+(i%11===0 && k<2?.51:0))
      const j=count++*5
      data[j]=X;data[j+1]=groundY(X,Z);data[j+2]=Z;data[j+3]=w;data[j+4]=k
      put(carpet,mat.makeTranslation(X,data[j+1],Z),k,w,w*(k===3?11:k===2?6:9))
    }
    // 近花最遠 161 公分，整叢在水平面就超出時不用再逐株測。多留 1 公分給 Float32 取整。
    clusters.push({x,z,rangeSq:(r+162)**2,start,end:count})
  }
  function patch(i:number){
    const p=PATCHES[i]
    for(let j=0;j<9;j++){
      const a=rnd()*tau,r=p.r*(1.12+rnd()*.91)
      cluster(p.x+Math.sin(a)*r,p.z+Math.cos(a)*r,63+rnd()*65,[0,3,1,2][i],19)
    }
  }
  patch(0)
  jobs.push(()=>patch(1),()=>patch(2),()=>patch(3))
  for(let j=0;j<9;j++)jobs.push(()=>{
    for(let i=0;i<18;i++){
      const z=-(j*302+rnd()*300), x=(rnd()-.5)*1850
      cluster(x,z,54+rnd()*123,rnd()<.58?0:Math.floor(rnd()*4),14)
    }
  })
  return (cam:T.PerspectiveCamera,density:number,s:GameState)=>{
    const eye=cam.position
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    for(let j=0;j<4;j++)low[j].count=0
    // 遠花在建場時建立一次，視距縮放交給頂點著色器。
    densityUniform.value=density
    distant.count=0
    for(let c=0;c<clusters.length;c++){
      const group=clusters[c]
      if((group.x-eye.x)**2+(group.z-eye.z)**2>group.rangeSq)continue
      for(let i=group.start;i<group.end;i++){
        if((i%10)*.1>=density)continue
        const j=i*5,w=data[j+3],k=data[j+4],o=low[k],h=w*(k===3?11:k===2?6:9)
        v.fromArray(data,j)
        const d=(v.x-eye.x)**2+(v.z-eye.z)**2+(v.y+h-eye.y)**2
        if(d>=161**2 || o.count>=o.instanceMatrix.count)continue
        bound.center.copy(v);bound.center.y+=h*.5;bound.radius=h*.62+w
        if(!frustum.intersectsSphere(bound))continue
        const blend=T.MathUtils.smoothstep(d,112**2,161**2)
        const clear=T.MathUtils.smoothstep(d,(w*.58+1)**2,(w+4)**2)
        if(blend<1 && clear>0){
          const width=w*(1-blend)*clear
          mat.compose(v,rot.setFromAxisAngle(up,i*2.4),scale.set(width,w,width))
          put(o,mat,k,0,(i%11)*.09)
        }
      }
    }
    // 分蜂時花田只在腳下掠過，遠花併進同一批帶莖剪影。
    if(s.swarm.on)for(const f of s.flowers){
      const d=eye.distanceToSquared(f.p)
      if(d<=240**2 || d>2100**2 || distant.count>=distant.instanceMatrix.count)continue
      const k=f.kind==='daisy'?0:f.kind==='poppy'?1:f.kind==='sunflower'?2:3
      const y=groundY(f.p.x,f.p.z)
      put(distant,mat.makeTranslation(f.p.x,y,f.p.z),k,-f.r,f.p.y-y)
    }
    flush(distant)
    for(let j=0;j<4;j++)flush(low[j])
  }
}

export function prairie(scene:T.Scene,green:T.Material,petal:T.Material,foliage:T.Material,u:Light,jobs:Array<()=>void>){
  const soil=ground(scene,green),near=cover(scene,green,0),far=cover(scene,green,1)
  const stones=cover(scene,green,2),decor=wildflowers(scene,petal,u,jobs)
  let lastNear=0
  const middle=swath(scene,foliage,19),horizon=swath(scene,foliage,67)
  return (cam:T.PerspectiveCamera,density:number,s:GameState,hits:SplashSites)=>{
    const p=cam.position
    // 高空由草浪接手單葉，避免為了每次爬升重填整批矩陣。
    const detail=p.y-groundY(p.x,p.z)>91?0:density
    const moved=soil(p)
    const blades=near(p,detail,moved)
    far(p,detail,moved||blades.instanceMatrix.version!==lastNear)
    lastNear=blades.instanceMatrix.version
    stones(p,detail);decor(cam,density,s)
    middle(p,density);horizon(p,density)
    if(s.weather.rain>.001){
      const pos=blades.geometry.attributes.position,t=s.time
      for(let i=0;i<blades.count && hits.n<hits.centers.count;i+=5){
        blades.getMatrixAt(i,mat)
        v.setFromMatrixPosition(mat)
        const d=(v.x-p.x)**2+(v.z-p.z)**2
        if(d<12**2 || d>51**2 || p.y-v.y>49)continue
        // 取最後一片草尖，和 materials.ts 的近草共用同一陣風。
        const wave=Math.sin(v.x*.039+v.z*.019-t*2.8+Math.sin(v.z*.024-t))
        const sway=Math.sin(t*1.66+v.x*.13)*.55
        v.fromBufferAttribute(pos,pos.count-2)
        v.x+=(.9+s.weather.wind*1.8)*wave+s.weather.storm*7
        v.y=(v.y+1.5)*(1-s.weather.storm*.37)-1.5
        v.z+=sway
        hits.add(v.applyMatrix4(mat))
      }
    }
  }
}

