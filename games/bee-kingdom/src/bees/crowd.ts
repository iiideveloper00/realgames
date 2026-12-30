import * as T from 'three'
import type { Crowd } from '../game/contract'
import { mesh,stream,detailMap,output } from './mesh'
import { beeLight,worker,splitWings,pose,workerFragment } from './workers'
import { BarkContacts } from './bark'

const noseUp=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.115)
function batch(level:1|2|3,cap:number,mat:T.ShaderMaterial,film:T.ShaderMaterial){
  const g=worker(level,true),p=stream(4,cap),q=stream(4,cap),action=stream(4,cap),tone=stream(3,cap)
  g.setAttribute('place',p.attr);g.setAttribute('orient',q.attr)
  g.setAttribute('action',action.attr);g.setAttribute('tone',tone.attr)
  g.instanceCount=0
  const obj=mesh(g,mat),wings=mesh(splitWings(g),film)
  obj.renderOrder=-level
  wings.geometry.instanceCount=0
  return {p,q,action,tone,obj,wings,n:0,flush(){
    const n=g.instanceCount=this.n
    wings.geometry.instanceCount=n
    wings.visible=obj.visible=n>0
    p.send(n);q.send(n);action.send(n);tone.send(n)
    this.n=0
  }}
}

export class CrowdView {
  group=new T.Group()
  private tex=detailMap('wing')
  private clock={value:0}
  private mat=new T.ShaderMaterial({uniforms:{keyDir:beeLight,clock:this.clock,vein:this.tex.map,pool:{value:new T.Vector3()}},side:T.DoubleSide,
    vertexShader:`${pose}
      uniform vec3 pool;
      attribute vec4 place,orient,action;attribute vec3 tone;
      void main(){
        float seed=tone.x;
        bool guard=tone.z<0.,ball=tone.z>0.&&tone.z<2.5;
        float wave=guard?smoothstep(.06,.94,action.z):0.;
        float beat=guard?(.08+.91*wave):ball?(.14+.22*step(1.5,tone.z)+.12*sin(seed+clock*(3.+sin(seed)))) :action.x;
        float flight=guard||ball?0.:action.x;
        vec3 p=moveBee(position,seed,info.x==1.?beat:flight,action.y,ball?.12+.14*action.z:action.z);
        if(tone.z>2.5 && info.x==0. && position.z>.797)p.xy=vec2(0.);
        p.y+=(1.-flight)*.322;
        if(guard&&info.x<1.5)p.y+=.29*wave*max(0.,p.z+.06);
        if(ball){
          if(info.x>1.5 && info.x<7.5){
            float reach=smoothstep(.09,.32,-p.y),phase=seed*2.17+info.x*1.73;
            p.xz+=reach*vec2(.112*sin(phase),.15*cos(phase+clock*3.));
            p.y+=reach*(.071+.07*sin(phase+clock*7.));
          }
          float roll=.28*sin(seed*1.53)+.06*cos(clock*5.+seed);
          p.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p.xy;
        }
        if(ball)p+=vec3(.041*sin(clock*61.+seed),.031*cos(clock*56.+seed),.029*sin(clock*74.+seed));
        p+=flight*vec3(.063*sin(clock*5.+seed),.078*sin(4.*clock+seed),.135*cos(clock*2.7+seed));
        if(info.x==9.)p=guard||(!ball && flight<.05)?position:vec3(0.);
        vec3 world=place.xyz+spin(orient,p)*place.w;
        shadeBee(spin(orient,normal),normalize(cameraPosition-world),seed,tone.y,action.w,wave);
        vec2 delta=place.xy-pool.xy;
        float diffuse=mix(1.,.17+.87*exp(-dot(delta,delta)*.046),pool.z);
        pigment*=diffuse;lighting.x*=diffuse;lighting.z=diffuse;
        if(tone.z>2.5 && info.x==1.)nap.w=-1.;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:workerFragment})
  private film=new T.ShaderMaterial({uniforms:this.mat.uniforms,vertexShader:this.mat.vertexShader,
    fragmentShader:workerFragment,transparent:true,depthWrite:false,side:T.DoubleSide})
  private sets
  private inv=new T.Quaternion()
  private orientation=new T.Quaternion()
  private right=new T.Vector3()
  private bark=new BarkContacts()
  private local=new T.Vector3()
  private core=mesh(new T.SphereGeometry(1,24,16),new T.ShaderMaterial({
    uniforms:{heat:{value:0},clock:this.clock},
    vertexShader:`varying vec3 v;void main(){v=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float clock,heat;varying vec3 v;
      void main(){
        float glow=.81+.11*sin(4.*v.x+3.*v.y+clock*2.)+.08*cos(v.z*5.-clock*3.);
        vec3 c=mix(vec3(.19,.042,.008),vec3(1.64,.72,.132),heat*heat);
        gl_FragColor=vec4(c*glow,1.);
      ${output}`}))
  constructor(private cap=512,private nearLimit=10){
    // 同一深度可以擠進整隊，每個級別都必須容納所有實例。
    this.sets=([1,2,3] as const).map(level=>batch(level,cap,this.mat,this.film))
    this.mat.addEventListener('dispose',()=>this.tex.tex.dispose())
    for(const b of this.sets){
      this.group.add(b.obj,b.wings)
      b.obj.onBeforeRender=b.wings.onBeforeRender=(_renderer,scene)=>{
        const p=scene.userData.hivePlayer
        this.mat.uniforms.pool.value.set(p?.x??0,p?.y??0,p?1:0)
      }
    }
    this.core.visible=false
    this.group.add(this.core)
  }
  update(c:Crowd,cam:T.Camera,t:number,escort=false){
    const n=Math.min(c.n,this.cap,c.cap),a=c.pos,q=c.quat
    this.clock.value=t
    this.inv.copy(cam.quaternion).invert()
    this.right.set(1,0,0).applyQuaternion(cam.quaternion)
    const proj=cam.projectionMatrix.elements
    const focal=.5*(typeof innerHeight==='number'?innerHeight:412)*proj[5]
    let burning=0,heat=0
    const center=this.core.position.set(0,0,0)
    // 先依附著狀態判斷成球，第一拍之前熱度仍為零。逃散時立即移除核心。
    if(n===200)for(let i=0;i<n;i++)if(c.wing[i]<.04){
      center.add(this.local.fromArray(a,3*i));burning++;heat+=c.heat[i]
    }
    this.core.visible=burning>=100
    if(this.core.visible){
      center.multiplyScalar(1/burning)
      this.core.scale.setScalar(3.39*T.MathUtils.smoothstep(burning,99,185))
      this.core.material.uniforms.heat.value=heat/burning
    }
    for(let i=0;i<n;i++){
      const k=i*3,h=i*4,seed=c.seed[i]*47+i*7.112
      const guard=n===165&&(c.wing[i]<.99||c.waggle[i]>0),ball=this.core.visible&&c.wing[i]<.04
      const orientation=this.orientation.fromArray(q,h)
      if(escort)orientation.multiply(noseUp)
      const v=this.local.fromArray(a,k)
      if(guard)v.z=this.bark.fit(this.group,i,v.x,v.y,v.z,orientation)
      // 壓緊兩層，讓內層填入外圈的縫；不改物理座標。
      if(ball)v.lerp(center,(i&1)?.119:.054)
      const x=v.x,y=v.y,z=v.z
      v.sub(cam.position).applyQuaternion(this.inv)
      const depth=-v.z,fade=T.MathUtils.smoothstep(v.lengthSq(),1.6**2,2.35**2)
      if(!fade)continue
      const scale=(c.scale[i]||1)*(1+.063*Math.sin(seed))*(ball?1.19:1)*fade
      const margin=1.42*scale
      if(depth<=.12||Math.abs(v.x)>depth/proj[0]+margin||Math.abs(v.y)>depth/proj[5]+margin)continue
      const px=1.5*scale*focal/depth
      // 近鏡時往螢幕兩側讓開，避免遮住中央的主角。
      const aside=(1-fade)*(v.x<0?-2.65:2.65)
      const b=this.sets[escort&&i<12?2:px>70&&this.sets[2].n<this.nearLimit?2:px>28?1:0],j=b.n++
      b.p.attr.setXYZW(j,x+aside*this.right.x,y+aside*this.right.y,z+aside*this.right.z,scale)
      b.q.attr.setXYZW(j,orientation.x,orientation.y,orientation.z,orientation.w)
      b.action.attr.setXYZW(j,c.wing[i],c.stride[i],c.waggle[i],c.pollen[i])
      b.tone.attr.setXYZ(j,seed,c.heat[i],guard?-1:ball?1+(i&1):escort?3:0)
    }
    for(const b of this.sets)b.flush()
  }
  hidden(){return this.group.children}
  dispose(){
    this.mat.dispose();this.film.dispose()
    this.core.geometry.dispose();this.core.material.dispose()
    for(const b of this.sets){b.obj.geometry.dispose();b.wings.geometry.dispose()}
  }
}
