import * as T from 'three'
import { V,mesh,detailMap } from './mesh'
import { worker,splitWings,pose,workerFragment } from './workers'
import type { Swarm } from '../game/contract'

const N=128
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
  private tex=new T.DataTexture(this.path,N,1,T.RGBAFormat,T.FloatType)
  private u={vein:this.wing.map,clock:{value:0},baseIndex:{value:40},route:{value:this.tex},origin:{value:V()},hang:{value:V()},
    travel:{value:new T.Vector4()},shape:{value:new T.Vector4()},migration:{value:0}}
  private core=hangingCore(this.u.hang)
  private mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:this.u,fragmentShader:workerFragment,
    vertexShader:`${pose}
    uniform sampler2D route;
    uniform float baseIndex,migration;
    uniform vec3 origin,hang;
    uniform vec4 travel,shape;
    float random1(float x){return fract(sin(mod(x,731.47)*12.9898)*43758.5453);}
    vec3 pathAt(float d){
      float j=clamp(d*shape.w,0.,126.9999);
      int i=int(j);
      return mix(texelFetch(route,ivec2(i,0),0).xyz,texelFetch(route,ivec2(i+1,0),0).xyz,fract(j));
    }
    ${profile}
    void main(){
      float id=float(gl_InstanceID)+baseIndex;
      float seed=random1(id+.1)*6.283,r=random1(id+138.3),w=random1(id+23.4);
      float born=.965*random1(id+58.16);
      float age=max(0.,travel.w-born);
      float pour=smoothstep(0.,.032,age);
      float gather=smoothstep(.27*r,.73+.27*r,shape.x);
      float lane=random1(id+117.8);
      // 模擬端的遷徙曲線已經往視線前方延伸，取整段，避免夾到前端擠成一點。
      float d=travel.x+travel.y*mix(.44-1.68*lane,-1.32*lane,migration);
      float endD=127./shape.w;
      d=clamp(d,.0,endD);
      vec3 line=pathAt(d),f=pathAt(max(d,0.)+1.)-pathAt(max(d,0.)-1.);
      f=normalize(f+vec3(.0001,0.,-.001));
      vec3 right=normalize(cross(f,vec3(0.,1.,0.))),up=cross(right,f);
      float a=seed+clock*(.32+.43*r),stray=smoothstep(.91,1.,w);
      float radius=travel.z*(.08+.73*w+.71*stray)*(.8+.19*sin(.057*d+clock*.42));
      vec3 orbit=right*(radius*cos(a)+.26*travel.z*sin(.053*d)+.7*sin(3.*a))
        +up*(radius*.64*sin(a)+travel.z*.33*sin(.084*d+.7*clock)+.83*cos(2.7*a));
      vec3 flight=line+orbit+f*(.83*sin(a*4.)+2.*w);
      float launch=(1.-migration)*(1.-smoothstep(25.,82.,travel.x));
      if(launch>0.){
        // 單隻錯開出洞時間，喉部窄，越飛越快、越散。方向取發射曲線的切線。
        float depth=(8.+age*(28.+21.*r))*age+.42;
        float spread=w*(1.4+depth*.56);
        vec3 jet=vec3(cos(a)*spread,sin(a)*spread*.79+.15*depth,-depth);
        vec3 velocity=vec3(.56*w*cos(a),.44*w*sin(a)+.15,-1.);
        flight=mix(flight,origin+jet,launch);
        f=normalize(mix(f,normalize(velocity),launch));
        right=normalize(cross(f,vec3(0.,1.,0.)));up=cross(right,f);
      }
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
      float visible=baseIndex<.5?smoothstep(2.,5.,range):smoothstep(25.,38.,range);
      vec3 p=moveBee(position,seed,1.-gather,clock*w*(1.-.91*gather),.058+.052*sin(clock*3.+seed));
      if(info.x>1.5&&info.x<7.5)p.xz*=1.+gather*.26;
      float tilt=mix(.66*(lane-.5)+.23*sin(a*3.),1.46*(lane-.5)+.109*cos(clock*1.73+seed),gather);
      float roll=(1.-gather)*(.98*(random1(id+7.6)-.5)+.29*sin(2.*a+seed));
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
      pigment*=1.-.19*max(0.,layer)*gather;
      pigment+=vec3(1.14,.64,.14)*pow(1.-min(1.,abs(dot(view,n))),3.)*(.12+.29*shape.y);
      pigment+=vec3(1.73,.89,.21)*farSun*pow(max(0.,sin(clock*4.+seed*13.)),14.);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`})
  private obj=mesh(worker(0),this.mat)
  private frontMat=new T.ShaderMaterial({side:T.DoubleSide,defines:{SWARM_BANDS:1},uniforms:{...this.u,baseIndex:{value:0}},
    vertexShader:this.mat.vertexShader,fragmentShader:workerFragment})
  private front=mesh(worker('swarm'),this.frontMat)
  private wingBatch(g:T.InstancedBufferGeometry,mat:T.ShaderMaterial){
    return mesh(splitWings(g),new T.ShaderMaterial({uniforms:mat.uniforms,vertexShader:mat.vertexShader,
      fragmentShader:workerFragment,side:T.DoubleSide,transparent:true,depthWrite:false}))
  }
  private farFilm=this.wingBatch(this.obj.geometry,this.mat)
  private frontFilm=this.wingBatch(this.front.geometry,this.frontMat)
  private farFaces=(this.obj.geometry.index!.count+this.farFilm.geometry.index!.count)/3
  private frontFaces=(this.front.geometry.index!.count+this.frontFilm.geometry.index!.count)/3
  constructor(){
    this.group.add(this.obj,this.front,this.farFilm,this.frontFilm,this.core);this.group.visible=false
  }
  update(s:Swarm,t:number,cam:T.Camera){
    this.group.visible=s.on&&s.count>0
    if(!this.group.visible)return
    // 遷徙的路徑才從掛點起飛。散團期間逐步讓出面數，保留同一批實例的相位。
    const migrating=s.origin.distanceToSquared(s.hang)<24**2
    const shell=migrating?T.MathUtils.smoothstep(s.gather,0,.85):1
    const front=Math.min(32+Math.floor(688*shell),s.count)
    this.core.visible=s.gather>.42
    this.core.material.uniforms.amount.value=T.MathUtils.smoothstep(s.gather,.42,.94)
    const cost=this.core.visible?this.core.geometry.index!.count/3:0
    const rest=migrating?Math.min(s.count-front,Math.floor((80000-cost-front*this.frontFaces)/this.farFaces)):0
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
    let j=1,start=0,changed=false
    for(let i=0;i<N;i++){
      const d=i*length/(N-1)
      while(j<path.length-1&&start+path[j-1].distanceTo(path[j])<d){
        start+=path[j-1].distanceTo(path[j]);j++
      }
      const a=path[j-1]??s.origin,b=path[j]??a,f=(d-start)/(a.distanceTo(b)||1)
      for(let k=0;k<3;k++){
        const val=Math.fround(a.getComponent(k)*(1-f)+b.getComponent(k)*f)
        if(this.path[i*4+k]!==val){this.path[i*4+k]=val;changed=true}
      }
    }
    if(changed||!this.tex.version)this.tex.needsUpdate=true
    u.shape.value.set(s.gather,Math.min(1,cam.position.distanceTo(s.hang)/72),s.count,(N-1)/(length||1))
  }
  hidden(){return [this.group,...this.group.children]}
  dispose(){this.core.geometry.dispose();this.core.material.dispose();this.wing.tex.dispose();for(const w of [this.farFilm,this.frontFilm]){w.geometry.dispose();w.material.dispose()}
    this.tex.dispose();this.obj.geometry.dispose();this.front.geometry.dispose();this.mat.dispose();this.frontMat.dispose()}
}
