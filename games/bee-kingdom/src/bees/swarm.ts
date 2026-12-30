import * as T from 'three'
import { V,mesh,detailMap } from './mesh'
import { beeLight,worker,splitWings,pose,workerFragment } from './workers'
import { rng } from '../game/field'
import type { Swarm } from '../game/contract'

const N=128,nearCap=12,capacity=720
// 同一隻蜂切換網格時仍用原來的編號、速度、散開幅度與出洞時刻。
function identities(n:number){
  return new T.InstancedBufferAttribute(new Uint16Array(n*4),4).setUsage(T.DynamicDrawUsage)
}
const seeds=identities(capacity),random=rng(5834)
for(let i=0;i<capacity;i++)seeds.setXYZW(i,i,random()*65535,random()*65535,random()*65535)
// 同一條母線供不透光內芯與表面蜂群使用。頂端伸入枝下，腹部偏上，尾尖略歪。
const profile=`
  vec3 dropAt(float v,float a,float offset){
    float r=(2.34+3.55*sin(3.14159*pow(v,.71)))*sqrt(max(0.,1.-v));
    r*=1.+.046*sin(a*3.+v*6.)+.033*cos(5.*a-v*11.);
    return vec3(1.12*v*v,.82-16.48*v,.42*sin(v*5.))+vec3(cos(a),0.,sin(a))*max(0.,r+offset);
  }`
function hangingCore(hang:T.IUniform<T.Vector3>){
  const g=new T.SphereGeometry(1,24,20)
  return mesh(g,new T.ShaderMaterial({uniforms:{hang,amount:{value:0}},side:T.DoubleSide,
    vertexShader:`uniform vec3 hang;uniform float amount;varying float light;
      ${profile}
      void main(){
        float v=1.-uv.y;
        vec3 p=dropAt(v,uv.x*6.283185,-.59);
        if(v<.001||v>.999)p.xz=vec2(v*1.12,.42*sin(v*5.));
        light=.65+.28*sin(uv.x*25.+v*14.)+.19*cos(v*73.);
        gl_Position=projectionMatrix*viewMatrix*vec4(hang+p*amount,1.);
      }`,
    fragmentShader:`varying float light;void main(){gl_FragColor=vec4(vec3(.049,.021,.008)*light,1.);}`}))
}
export class SwarmView {
  group=new T.Group()
  private wing=detailMap('wing')
  private path=new Float32Array(4*N)
  private u={keyDir:beeLight,vein:this.wing.map,clock:{value:0},baseIndex:{value:40},route:{value:this.path},origin:{value:V()},hang:{value:V()},
    travel:{value:new T.Vector4()},shape:{value:new T.Vector4()},migration:{value:0}}
  private core=hangingCore(this.u.hang)
  private mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:this.u,fragmentShader:workerFragment,
    vertexShader:`${pose}
    #ifdef SWARM_BANDS
      attribute vec4 identity;
    #endif
    uniform vec4 route[128];
    uniform float baseIndex,migration;
    uniform vec3 origin,hang;
    uniform vec4 travel,shape;
    float random1(float x){return fract(sin(mod(x,731.47)*12.9898)*43758.5453);}
    vec3 pathAt(float d){
      float j=clamp(d*shape.w,0.,126.9999);
      int i=int(j);
      return mix(route[i].xyz,route[i+1].xyz,fract(j));
    }
    ${profile}
    void main(){
      #ifdef SWARM_BANDS
        float id=identity.x,seed=id*2.399963,r=identity.y/65535.,w=identity.z/65535.;
        float born=.965*identity.w/65535.;
      #else
        float id=float(gl_InstanceID)+baseIndex;
        float seed=random1(id+.1)*6.283,r=random1(id+138.3),w=random1(id+23.4);
        float born=.965*random1(id+58.16);
      #endif
      float age=max(0.,travel.w-born);
      float pour=smoothstep(0.,.032,age);
      float gather=smoothstep(.27*r,.73+.27*r,shape.x);
      if(max(pour,gather)==0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      float lane=random1(id+117.8);
      // 遷徙時把中景留在隊伍後半；前方遠蜂不靠近鏡頭。
      if(migration>.5 && baseIndex<.5)lane=.48+.52*lane;
      // 模擬端的遷徙曲線已經往視線前方延伸，取整段，避免夾到前端擠成一點。
      float a=seed+clock*(.32+.43*r),stray=smoothstep(.91,1.,w);
      float launch=(1.-migration)*(1.-smoothstep(25.,82.,travel.x));
      vec3 flight=vec3(0.),f=vec3(0.),right,up;
      // 完全在洞口曲線上時，遷徙路線的權重為零。
      if(launch<1.){
        float d=travel.x+travel.y*mix(.44-1.68*lane,-1.32*lane,migration);
        d=clamp(d,.0,127./shape.w);
        f=normalize(pathAt(d+1.)-pathAt(d-1.)+vec3(.0001,0.,-.001));
        right=normalize(cross(f,vec3(0.,1.,0.)));up=cross(right,f);
        float radius=travel.z*(.08+.73*w+.71*stray)*(.8+.19*sin(.057*d+clock*.42));
        vec3 orbit=right*(radius*cos(a)+.26*travel.z*sin(.053*d)+.7*sin(3.*a))
          +up*(radius*.64*sin(a)+travel.z*.33*sin(.084*d+.7*clock)+.83*cos(2.7*a));
        flight=pathAt(d)+orbit+f*(.83*sin(a*4.)+2.*w);
      }
      if(launch>0.){
        // 單隻錯開出洞時間，喉部窄，越飛越快、越散。方向取發射曲線的切線。
        float depth=(8.+age*(28.+21.*r))*age+.42;
        float spread=w*(1.4+depth*.56);
        vec3 jet=vec3(cos(a)*spread,sin(a)*spread*.79+.15*depth,-depth);
        vec3 velocity=vec3(.56*w*cos(a),.44*w*sin(a)+.15,-1.);
        flight=mix(flight,origin+jet,launch);
        f=normalize(mix(f,normalize(velocity),launch));
      }
      // 飛行時頭朝路線切線，俯仰幅度只取一小部分，胸部略抬。
      f=normalize(vec3(f.x,.105+.15*f.y,f.z));
      right=normalize(cross(f,vec3(0.,1.,0.)));up=cross(right,f);
      float layer=mod(id,3.);
      vec3 world=flight,radial=vec3(0.,0.,1.);
      if(gather>0.){
        float v=.014+.983*pow(random1(id+47.4),1.34);
        float theta=seed+.027*sin(clock*1.34+12.*r);
        if(id<112.){
          layer=-.38;v=.032+.94*fract(id*.618034+.08*w);
          theta=1.57+1.59*(2.*r-1.)+.031*sin(clock*1.2+seed);
        }
        float loose=smoothstep(.93,1.,w);
        radial=vec3(cos(theta),0.,sin(theta));
        vec3 drop=hang+dropAt(v,theta,-.28*layer+.23*r+.36*loose+.053*sin(3.*clock+seed));
        drop.y+=.092*cos(clock*1.48+seed)-loose*.47;
        world=mix(flight,drop,gather);
      }
      // 遠級在接近鏡頭前先淡出，整隻共用中心距離，避免切碎翅膀。
      float range=distance(cameraPosition,world);
      float closeRange=migration*(1.-gather);
      float visible=baseIndex<.5?smoothstep(2.+14.*closeRange,5.+19.*closeRange,range):smoothstep(51.,68.,range);
      if(visible==0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 p=moveBee(position,seed,1.-gather,clock*w*(1.-.91*gather),.058+.052*sin(clock*3.+seed));
      if(info.x>1.5&&info.x<7.5)p.xz*=1.+gather*.26;
      float tilt=mix(.045*sin(a*3.),1.46*(lane-.5)+.109*cos(clock*1.73+seed),gather);
      float roll=(1.-gather)*(.31*(random1(id+7.6)-.5)+.12*sin(2.*a+seed));
      mat2 bank=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
      mat2 yaw=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
      vec3 norm=normal;
      p.xy=bank*p.xy;norm.xy=bank*norm.xy;
      p.xz=yaw*p.xz;norm.xz=yaw*norm.xz;
      p.y+=gather*.05*sin(6.*clock+seed);
      mat3 fly=mat3(right,up,-f),cling=mat3(cross(vec3(0.,1.,0.),radial),radial,vec3(0.,-1.,0.));
      vec3 local=mix(fly*p,cling*p,gather);
      float farSun=migration*smoothstep(47.,139.,range);
      world+=local*visible*(.85+.25*r+.14*gather+.45*farSun)*max(pour,gather);
      vec3 view=normalize(cameraPosition-world);
      vec3 n=normalize(mix(fly*norm,cling*norm,gather)+.0001);
      shadeBee(n,view,seed,0.,0.,0.);
      if(info.x==1. && gather<.5)nap.w=-1.;
      pigment*=1.-.19*max(0.,layer)*gather;
      pigment+=vec3(1.14,.64,.14)*pow(1.-min(1.,abs(dot(view,n))),3.)*(.12+.29*shape.y);
      pigment+=vec3(1.73,.89,.21)*farSun*pow(max(0.,sin(clock*4.+seed*13.)),14.);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`})
  private obj=mesh(worker(0),this.mat)
  private frontMat=new T.ShaderMaterial({side:T.DoubleSide,defines:{SWARM_BANDS:1},uniforms:{...this.u,baseIndex:{value:0}},
    vertexShader:this.mat.vertexShader,fragmentShader:workerFragment})
  private ids=identities(capacity)
  private nearest=identities(nearCap)
  private distances=new Float32Array(capacity)
  private front=mesh(worker('swarm').setAttribute('identity',this.ids),this.frontMat)
  private near=mesh(worker(3).setAttribute('identity',this.nearest),this.frontMat)
  private wingBatch(g:T.InstancedBufferGeometry,mat:T.ShaderMaterial){
    return mesh(splitWings(g),new T.ShaderMaterial({defines:mat.defines,uniforms:mat.uniforms,vertexShader:mat.vertexShader,
      fragmentShader:workerFragment,side:T.DoubleSide,transparent:true,depthWrite:false}))
  }
  private farFilm=this.wingBatch(this.obj.geometry,this.mat)
  private frontFilm=this.wingBatch(this.front.geometry,this.frontMat)
  private nearFilm=this.wingBatch(this.near.geometry,this.frontMat)
  private nearFaces=(this.near.geometry.index!.count+this.nearFilm.geometry.index!.count)/3
  private farFaces=(this.obj.geometry.index!.count+this.farFilm.geometry.index!.count)/3
  private frontFaces=(this.front.geometry.index!.count+this.frontFilm.geometry.index!.count)/3
  constructor(){
    this.near.renderOrder=-3
    this.front.renderOrder=-2
    this.obj.renderOrder=-1
    this.group.add(this.obj,this.front,this.near,this.farFilm,this.frontFilm,this.nearFilm,this.core)
    this.group.visible=false
    this.ids.copyArray(seeds.array)
  }
  private sorted=false
  private jet(s:Swarm,t:number,cam:T.Camera,total:number){
    // 只在出洞時選最近的可見實例，無需讀回 GPU 或排序整群。
    const eye=cam.position,m=cam.matrixWorldInverse.elements,p=cam.projectionMatrix.elements
    let n=0
    for(let i=0;i<total;i++){
      const age=s.pour-.965*seeds.getW(i)/65535
      this.distances[i]=Infinity
      if(age<=0)continue
      const r=seeds.getY(i)/65535,d=(8+age*(28+21*r))*age+.42
      const a=i*2.399963+t*(.32+.43*r),w=seeds.getZ(i)/65535*(1.4+d*.56)
      const x=s.origin.x-eye.x+Math.cos(a)*w,y=s.origin.y-eye.y+Math.sin(a)*w*.79+.15*d,z=s.origin.z-eye.z-d
      const depth=-(m[2]*x+m[6]*y+m[10]*z),sq=x*x+y*y+z*z
      if(depth<=0||sq<=4||Math.abs(m[0]*x+m[4]*y+m[8]*z)>depth/p[0]+1||
        Math.abs(m[1]*x+m[5]*y+m[9]*z)>depth/p[5]+1)continue
      this.distances[i]=sq
    }
    for(;n<nearCap;n++){
      let best=Infinity,id=-1
      for(let i=0;i<total;i++)if(this.distances[i]<best){best=this.distances[i];id=i}
      if(id<0)break
      this.nearest.copyAt(n,seeds,id)
      this.distances[id]=Infinity
    }
    this.nearest.needsUpdate=true
    this.ids.copyArray(seeds.array)
    let tail=total
    // 只搬尾端補空位，其他個體的飛行軌跡不變。
    for(let j=0;j<n;j++){
      const id=this.nearest.getX(j)
      if(id>=total-n)continue
      do{tail--}while(this.isNear(tail,n))
      this.ids.copyAt(id,seeds,tail)
    }
    this.ids.needsUpdate=true
    this.sorted=true
    return n
  }
  private isNear(id:number,n:number){
    for(let j=0;j<n;j++)if(this.nearest.getX(j)===id)return true
    return false
  }
  update(s:Swarm,t:number,cam:T.Camera){
    this.group.visible=s.on&&s.count>0
    if(!this.group.visible)return
    // 傍晚鏡頭切到離掛點水平 46、高差 14 公分處，舊的 24 公分門檻進不了遷徙分級。
    const migrating=s.origin.distanceToSquared(s.hang)<60**2
    const shell=migrating?T.MathUtils.smoothstep(s.gather,0,.85):1
    this.core.visible=s.gather>.42
    this.core.material.uniforms.amount.value=T.MathUtils.smoothstep(s.gather,.42,.94)
    const cost=this.core.visible?this.core.geometry.index!.count/3:0
    const byHole=!migrating && !s.gather && cam.position.distanceToSquared(s.origin)<45**2
    const pouring=byHole && s.head<=25
    const reserve=byHole?nearCap*(this.nearFaces-this.frontFaces)*(1-T.MathUtils.smoothstep(s.head,25,45)):0
    const total=Math.min(140+Math.floor((capacity-140)*shell),s.count,Math.floor((80000-cost-reserve)/this.frontFaces))
    const close=pouring?this.jet(s,t,cam,total):0
    if(!pouring && this.sorted){
      this.ids.copyArray(seeds.array)
      this.ids.needsUpdate=true
      this.sorted=false
    }
    const front=total-close
    const rest=migrating?Math.min(s.count-front,Math.floor((80000-cost-front*this.frontFaces)/this.farFaces)):0
    this.near.geometry.instanceCount=this.nearFilm.geometry.instanceCount=close
    this.near.visible=this.nearFilm.visible=close>0
    this.front.geometry.instanceCount=this.frontFilm.geometry.instanceCount=front
    this.mat.uniforms.baseIndex.value=front
    this.obj.geometry.instanceCount=this.farFilm.geometry.instanceCount=rest
    this.obj.visible=this.farFilm.visible=rest>0
    const path=s.path,u=this.u
    u.clock.value=t;u.hang.value.copy(s.hang);u.origin.value.copy(s.origin)
    u.travel.value.set(s.head,s.length,s.spread,s.pour)
    let length=0
    for(let i=1;i<path.length;i++)length+=path[i-1].distanceTo(path[i])
    u.migration.value=+migrating
    // 依弧長等距重採樣，一幀只上傳一列，三千隻不用從 CPU 逐隻追路線。
    let j=1,start=0
    for(let i=0;i<N;i++){
      const d=i*length/(N-1)
      while(j<path.length-1&&start+path[j-1].distanceTo(path[j])<d){
        start+=path[j-1].distanceTo(path[j]);j++
      }
      const a=path[j-1]??s.origin,b=path[j]??a,f=(d-start)/(a.distanceTo(b)||1)
      for(let k=0;k<3;k++){
        const val=Math.fround(a.getComponent(k)*(1-f)+b.getComponent(k)*f)
        this.path[i*4+k]=val
      }
    }
    u.shape.value.set(s.gather,Math.min(1,cam.position.distanceTo(s.hang)/72),s.count,(N-1)/(length||1))
  }
  hidden(){return [this.group,...this.group.children]}
  dispose(){this.core.geometry.dispose();this.core.material.dispose();this.wing.tex.dispose();for(const w of [this.farFilm,this.frontFilm,this.nearFilm]){w.geometry.dispose();w.material.dispose()}
    this.near.geometry.dispose();this.obj.geometry.dispose();this.front.geometry.dispose();this.mat.dispose();this.frontMat.dispose()}
}
