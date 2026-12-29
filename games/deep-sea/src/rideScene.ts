import * as T from 'three'
import type { Game } from './game'
import type { Ride } from './ride'
import { clamp, lerp, smooth } from './config'
import { V, mulberry, noise2 } from './util'
import { patchBump, rockMaterial } from './world'
import { sea, U } from './ocean'
import { Squid, skin, SWIM } from './creatures'

const UP=V(0,1,0)
const fin=`vWing=position;
  transformed.y*=1.85;
  float a=abs(position.x)/2.5;
  float f=pow(a,1.55);
  transformed.y+=f*1.18*sin(PH-a*1.35)+f*.16;
  transformed.x*=1.-.12*f*abs(sin(PH-a*1.35));
  if(position.z<-1.)transformed.y+=.1*sin(PH*.7+position.z*2.);`

export class RideScene {
  root=new T.Group()
  private owned=new Set<{dispose():void}>()
  private own<A extends {dispose():void}>(a:A){this.owned.add(a);return a}
  private original:[T.Mesh,T.ShaderMaterial][]=[]
  private animals:T.Mesh[]=[]
  private phases:{value:number}[]=[]
  private squid?:Squid
  private cord:T.Mesh
  private cup:T.Mesh
  private seat=V()
  private foot=V()
  get contact(){return this.foot}
  private offset=V()
  private aim=V()
  private splash={value:0}
  private pulse={value:0}
  private flash={value:0}
  private clock={value:0}
  private focus={value:V()}
  private pod=[V(),V(),V(),V(),V()]
  private anchor=V()
  private depart=0
  constructor(private g:Game,private b:Ride){
    this.ridge()
    const tex=g.texs.t
    // 借用網格，不沿用原物件的鎖定圖層、世界座標或泳姿時鐘。
    for(let i=0;i<(b.deep?5:2);i++){
      const src=b.deep?g.life.whale.o:i?g.life.manta.o:g.dv.more.beasts.whaleshark!.o
      const map=b.deep?tex.spermwhale:i?tex.manta:tex.whaleshark
      const ray=!b.deep && i===1
      const markings=b.deep?`
        float sunSide=max(0.,dot(normalize(vSeaN),normalize(vec3(-.7,.6,-.4))));
        diffuseColor.rgb*=mix(vec3(1.),vec3(.14,.21,.29),uAbove);
        totalEmissiveRadiance+=uAbove*vec3(1.,.46,.14)*rimLight*rimLight*(.22+sunSide*1.8);`
        :ray?`
        float wing=abs(vWing.x);
        float shoulder=smoothstep(.42,.7,vWing.z+wing*.48)*(1.-smoothstep(.58,1.7,wing));
        float bib=max(1.-smoothstep(-.014,.014,vWing.y),shoulder*smoothstep(.45,.7,wing));
        diffuseColor.rgb=mix(vec3(.009,.019,.032),vec3(.79,.85,.82),bib)*(.8+diffuseColor.g*.35);`
        :`
        float spots=smoothstep(.28,.65,diffuseColor.g);
        diffuseColor.rgb=mix(vec3(.012,.034,.066)+diffuseColor.rgb*.22,vec3(.68,.79,.85),spots);`
      const k=skin(map,{key:'passenger',swim:b.deep?SWIM(16.5,.11,'y',3):i?fin:SWIM(9.6,.065,'x',3.6),
        rough:b.deep?.59:.53,extra:{uFoot:{value:this.foot},uBurst:this.flash},
        emis:`float rimLight=1.-abs(dot(normalize(vSeaN),normalize(cameraPosition-vSeaP)));
        vec3 footDelta=vSeaP-uFoot;
        float seatOcclusion=exp(-dot(footDelta,footDelta)*1.7);
        ${markings}
        diffuseColor.rgb*=1.-.68*seatOcclusion;
        totalEmissiveRadiance+=(.24+uBurst)*diffuseColor.rgb+vec3(.015,.15,.21)*rimLight*rimLight*(1.-uAbove);`})
      const mat=this.own(k.m),base=mat.onBeforeCompile
      mat.bumpMap=map;mat.bumpScale=.064
      mat.onBeforeCompile=(s,r)=>{
        base.call(mat,s,r)
        if(ray){
          s.vertexShader='varying vec3 vWing;\n'+s.vertexShader
          s.fragmentShader='varying vec3 vWing;\n'+s.fragmentShader
        }
        s.fragmentShader='uniform vec3 uFoot;uniform float uBurst;\n'+s.fragmentShader
      }
      const o=new T.Mesh((src as T.Mesh).geometry,mat)
      o.scale.setScalar(b.deep?[1.72,.62,1.14,.84,1.35][i]:i?3.9:2.25)
      o.castShadow=i<2;o.receiveShadow=true
      this.animals.push(o);this.phases.push(k.ph);this.root.add(o)
    }
    if(!b.deep){
      // 越過山脊時從背流面迎上來的小蝠魟，共用成體的網格、材質與波動。
      for(const size of [.34,.53,.42,.27]){
        const o=this.animals[1].clone()
        o.castShadow=false;o.scale.multiplyScalar(size)
        this.animals.push(o);this.root.add(o)
      }
    }
    if(b.deep){
      const q=this.squid=new Squid(tex)
      q.add(this.root);q.size(.92);q.host=this.animals[1];q.hostR=1.67;q.hostS.set(1,.98,1.55)
      for(const part of [q.o,q.arms])part.traverse(o=>{
        if(o instanceof T.Mesh){this.own(o.geometry);this.own(o.material)}
      })
      this.sunset()
    }
    const brass=this.own(sea(new T.MeshStandardMaterial({color:0xf3ad49,metalness:.48,roughness:.34,emissive:0x351809})))
    const rubber=this.own(sea(new T.MeshStandardMaterial({color:0x10657a,roughness:.49,side:T.DoubleSide,emissive:0x063034})))
    this.cord=new T.Mesh(this.own(new T.CylinderGeometry(.105,.13,1,12)),brass)
    const profile=[[.08,.37],[.17,.35],[.19,.23],[.32,.14],[.5,.055],[.52,.01],[.43,.005],[.28,.095],[.11,.24]]
    this.cup=new T.Mesh(this.own(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),24)),rubber)
    const rim=new T.Mesh(this.own(new T.TorusGeometry(.48,.038,7,32).rotateX(Math.PI/2)),brass)
    this.cup.add(rim);this.root.add(this.cord,this.cup)
    this.clouds()
  }
  private ridge(){
    const b=this.b,rand=mulberry(2037),end=b.legs.at(-1)!.p
    const bed=(x:number,z:number)=>{
      const wall=smooth(21,50,Math.abs(x+210)+5*noise2(x*.1,z*.087))
      const crest=smooth(44,5,Math.hypot(x-end.x-3,(z-end.z+12)*.8))
      const h=b.deep?-220+(12-z)*.47:-59+crest*30-19*smooth(62,32,Math.abs(z+155))
      return Math.min(-6,h+wall*(24+18*noise2(x*.045,z*.04))+noise2(x*.125,z*.109)*4+noise2(x*.31,z*.32)*1.35)
    }
    const mat=this.own(patchBump(rockMaterial(this.g.texs.t,false),.52))
    const geo=this.own(new T.PlaneGeometry(130,456,68,202).rotateX(-Math.PI/2).translate(-210,0,-174))
    const p=geo.attributes.position
    for(let i=0;i<p.count;i++)p.setY(i,bed(p.getX(i),p.getZ(i)))
    geo.computeVertexNormals()
    const floor=new T.Mesh(geo,mat)
    floor.receiveShadow=true;this.root.add(floor)
    const dummy=new T.Object3D(),c=new T.Color()
    for(const [id,n] of [[6,58],[4,36],[2,24]]){
      const src=this.g.flora.sets[id].mesh
      const rocks=this.own(new T.InstancedMesh((src.children[0] as T.Mesh)?.geometry??src.geometry,src.material,n))
      for(let i=0;i<n;i++){
        const peak=!b.deep && i<n*.47
        const z=peak?end.z+rand()*22-23:28-rand()*362
        const x=peak?end.x+(rand()-.5)*31:-210+(rand()>.5?-1:1)*(19+rand()*15)
        const k=(peak?1:2.3)*(.8+rand()*2)
        dummy.position.set(x,bed(x,z)-.33,z)
        dummy.rotation.set(rand()*.36-.18,rand()*6.28,rand()*.57-.3)
        dummy.scale.set(k,k*(.78+rand()*.52),k*.91);dummy.updateMatrix()
        rocks.setMatrixAt(i,dummy.matrix);rocks.setColorAt(i,c.setRGB(.5+rand()*.6,.67+rand()*.4,.64+rand()*.44))
      }
      rocks.receiveShadow=true;this.root.add(rocks)
    }
  }
  private sunset(){
    // 同一張天空與同一套波面反射，落日的方向與最後一個鏡位對齊。
    for(const o of [this.g.ocean.dome,this.g.ocean.surf]){
      const old=o.material as T.ShaderMaterial
      const m=this.own(new T.ShaderMaterial({side:old.side,defines:old.defines,depthTest:old.depthTest,
        depthWrite:old.depthWrite,uniforms:{...old.uniforms,uPod:{value:this.pod},uLeap:this.splash},
        vertexShader:old.vertexShader,fragmentShader:'uniform vec3 uPod[5];uniform float uLeap;\n'+old.fragmentShader
          .replace('return c*uDay;',`
            float r=distance(d,normalize(vec3(-.86,.124,-.32)));
            vec3 gold=vec3(1.,.38,.095);
            float haze=exp(-d.y*4.);
            return c*uDay*.65+gold*(haze*.32+exp(-r*5.8)*1.35+(1.-smoothstep(.055,.061,r))*5.);`)
          .replace('float hz=smoothstep',`if(uLeap>0.){
            float foam=0.;
            float n1=texture2D(uCaus,vP.xz*.064+uTime*.046).g;
            float n2=texture2D(uCaus,vP.zx*.24-uTime*.07).r;
            for(int i=0;i<5;i++){
              vec3 delta=vP-uPod[i];
              float r=length(delta.xz*vec2(.84,1.16));
              foam+=(1.-smoothstep(0.,8.,abs(delta.y)))*(1.-smoothstep(1.,7.,r-n1*2.));
            }
            col=mix(col,vec3(1.72,1.46,1.24),clamp(foam*(n1*.92+n2*.6),0.,.88));
          }float hz=smoothstep`)
      }))
      this.original.push([o,old]);o.material=m
    }
  }
  private clouds(){
    const rand=mulberry(741),data=new Float32Array(3200*3)
    for(let i=0;i<data.length;i++)data[i]=rand()
    const geo=this.own(new T.BufferGeometry())
    geo.setAttribute('position',new T.BufferAttribute(data,3))
    const mat=this.own(new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      uniforms:{t:this.clock,leap:this.splash,hue:this.pulse,goal:this.focus,center:{value:this.b.light},
        pod:{value:this.pod},burst:this.flash,uCaus:U.uCaus},
      vertexShader:`uniform float t,leap,hue,burst;uniform vec3 goal,center,pod[5];
      varying vec3 tint;varying float soft;
      void main(){
        float a=position.x*6.283,j=position.y,k=position.z;
        vec3 p;float sz=1.5+j*3.;soft=0.;
        if(leap>0.){
          int n=int(k*4.999);
          float f=fract(j+t*(.72+.32*k));
          float r=1.+f*(3.+4.5*k);
          p=pod[n]+vec3(cos(a)*r,0.,sin(a)*r*1.3);
          p.y=.12+f*(1.-f)*(14.+11.*k);
          soft=step(.55,j);
          sz=3.+soft*(7.+k*18.);
          tint=vec3(1.55,1.25,1.05)*(1.-f)*(.3+1.-soft)*(1.-smoothstep(2.,10.,abs(pod[n].y)));
          if(n<2 && j<.45){
            // 背部兩側落下的水滴，隨下墜散開。
            float size=n==0?1.:.36;
            p=pod[n]+vec3(sin(a)*9.,.8,cos(a)*2.7)*size;
            p.y-=f*f*8.;
            p.z+=f*1.8;
            soft=0.;sz=1.6+2.4*k;
            tint=vec3(1.45,1.16,.93)*(1.-f)*smoothstep(0.,.6,p.y);
          }
        }else{
          float depth=(k-.5)*24.;
          float spin=a+sin(depth*.29+t*.36)*.85+t*.15;
          float r=.6+6.*j*j+sin(k*12.+t*.42)*.58;
          p=goal+vec3(cos(spin)*r+sin(depth*.32)*2.,sin(spin)*r*.69+cos(depth*.28+t*.36),depth);
          soft=step(.89,j);
          sz+=soft*(24.+k*42.);
          tint=mix(vec3(.03,.93,1.52),vec3(.68,1.48,.43),.5+.5*cos(a+t*.35));
          if(hue>0.)tint=mix(tint,vec3(1.7,.28,.06),hue);
          if(j<.25){
            float f=fract(k+t*.18);
            p=center+vec3(cos(a)*(.94+f*3.),sin(a)*(.94+f*3.),f*18.-6.);
            tint=vec3(.15,.78,.97)*(.65+burst);
          }
          tint*=mix(.72,.028,soft)*(.55+.45*sin(42.*k+t*2.))*(1.-smoothstep(15.,46.,distance(p,cameraPosition)));
        }
        vec4 mv=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(sz*21./max(5.,-mv.z),1.,82.);
        tint*=smoothstep(2.,7.,-mv.z);
      }`,
      fragmentShader:`uniform sampler2D uCaus;uniform float t;varying vec3 tint;varying float soft;
        void main(){
          vec2 q=gl_PointCoord-.5;
          float a=max(0.,1.-dot(q,q)*4.);
          if(soft>.5)a*=texture2D(uCaus,gl_PointCoord*.24+t*.033).g;
          gl_FragColor=vec4(tint,a*a);
        }`
    }))
    const pts=new T.Points(geo,mat);pts.frustumCulled=false;this.root.add(pts)
  }
  // 母子一起出水，同伴錯開起跳；艇身隨背部一起越過浪峰。
  breach(p:T.Vector3){
    const t=this.b.finale,a=this.b.light
    p.copy(a)
    const f=clamp(t/7.4)
    p.y+=Math.sin(f*Math.PI)*21+smooth(4.5,7.4,t)*17.1
    p.z-=t*2.8;p.x-=t*.9
  }
  update(dt:number){
    const b=this.b,t=b.time,end=b.finale,s=this.g.sub,leg=b.leg
    this.clock.value=t
    this.flash.value=leg.button==='flare'&&b.effect?Math.exp(-b.effect*2)*2.5:0
    this.pulse.value=b.alarm?(.55+.38*Math.sin(t*(b.alarm>8?9:4))):0
    this.focus.value.lerp(b.target,dt?1-Math.exp(-dt*2):1)
    this.splash.value=b.deep?end:0
    const pos=this.seat
    if(leg.aboard)pos.copy(b.separation?b.light:s.pos)
    else if(b.deep&&leg.button==='flare')pos.lerpVectors(b.previous,b.legs[b.index+1].p,b.fraction*.52)
    else if(b.deep&&b.index>0)pos.lerpVectors(b.legs[b.index-2].p,leg.p,.52+.48*b.fraction)
    else pos.copy(leg.p)
    const carrier=b.deep||b.index<=6?0:1
    const body=this.animals[carrier]
    const bearing=Math.atan2(b.previous.x-leg.p.x,b.previous.z-leg.p.z)
    const yaw=lerp(Math.PI+.15*Math.sin(t*.62)+.38*bearing,2.28,b.deep?smooth(0,2.8,end):0)
    const tilt=b.deep?(end?lerp(.78,-.48,smooth(2,7,end))+.49*smooth(7,9,end):.39):.05*Math.sin(t*.64)
    body.rotation.set(-tilt,lerp(body.rotation.y,yaw,dt?1-Math.exp(-dt*2.2):1),.065*Math.sin(t*.87),'YXZ')
    this.foot.copy(pos);this.foot.y-=2.05;this.foot.z-=2.35
    this.offset.set(0,b.deep?1.5:carrier?.45:.81,b.deep?2.6:carrier?.3:1.28)
      .multiplyScalar(body.scale.x).applyQuaternion(body.quaternion)
    body.position.subVectors(this.foot,this.offset)
    this.pod[0].copy(body.position)
    for(let i=0;i<this.phases.length;i++)this.phases[i].value=t*(b.deep?1.16+i*.11:i?1.05:1.64)+i*2.8
    if(b.deep)this.family(dt)
    else{
      const peak=b.legs.at(-1)!.p
      for(let i=2;i<this.animals.length;i++){
        const o=this.animals[i],a=t*.29+i*2.38
        o.visible=b.index>=11
        o.position.set(peak.x+Math.sin(a)*(6+i*1.8),peak.y-2.8+i*.57+Math.cos(a*2)*1.6,peak.z-14+Math.cos(a)*7)
        o.rotation.set(.16*Math.cos(a),Math.atan2(Math.cos(a)*(6+i*1.8),-Math.sin(a)*7),Math.sin(a)*.43,'YXZ')
      }
      const other=this.animals[1-carrier]
      other.position.copy(b.legs[carrier?6:7].p)
      other.position.y-=4;other.position.z-=2
      other.rotation.set(.06,Math.PI+(carrier?-.6:.21),.14*Math.sin(t),'YXZ')
      if(carrier){
        this.depart+=dt
        other.position.x-=this.depart*2.3
        other.position.z-=this.depart*1.4
        other.position.y-=this.depart*.54
      }
      if(end){
        body.position.x-=end*1.76;body.position.z-=end*2.73
        body.position.y+=Math.sin(end*.45)*2.4
      }
    }
    const k=b.link
    this.cord.visible=this.cup.visible=k>0
    if(k>0){
      this.anchor.set(0,-.48,-.72).applyQuaternion(s.o.quaternion).add(s.pos)
      this.aim.subVectors(this.foot,this.anchor)
      const len=this.aim.length()*k
      this.aim.normalize()
      this.cord.position.copy(this.anchor).addScaledVector(this.aim,len*.5)
      this.cord.scale.y=len;this.cord.quaternion.setFromUnitVectors(UP,this.aim)
      this.cup.position.copy(this.anchor).addScaledVector(this.aim,len)
      this.cup.quaternion.setFromUnitVectors(UP,this.aim.negate())
      this.cup.scale.setScalar(.7+.3*k+.21*Math.sin(k*Math.PI))
    }
  }
  private family(dt:number){
    const b=this.b,t=b.time,end=b.finale,q=this.squid!,calf=this.animals[1],p=calf.position
    const danger=b.threat
    const near=danger>=0 && danger-b.index<=1
    const squeeze=near?(danger===b.index?1:smooth(.12,.84,b.fraction)):0
    p.copy(this.seat)
    p.x-=8+Math.sin(t*.6)*1.7;p.y-=3.7;p.z-=6.4
    if(b.index>0&&b.leg.button==='suction'){
      // 鬆綁後先在原地抖落墨汁，再從側面追上母鯨。
      p.lerp(this.offset.copy(b.previous).add(this.aim.set(0,-2.5,-5.7)),1-smooth(0,.82,b.fraction))
    }
    if(near){
      const target=b.legs[danger].p
      p.lerp(this.offset.copy(target).add(this.aim.set(0,-2.5,-5.7)),squeeze)
    }
    calf.rotation.set(-.26,Math.PI+Math.sin(t*.48)*.17,.13*Math.sin(t*1.2),'YXZ')
    q.show(near)
    if(near){
      const escape=b.leg.button==='flare'?b.effect:0
      q.o.position.copy(p)
      q.o.position.z+=3.35;q.o.position.y+=.45
      q.o.position.x+=(1-squeeze)*6+escape*6
      q.o.rotation.y=Math.PI+escape*1.2
      q.grip=squeeze*(1-smooth(0,.65,escape));q.dist.value=.64+.36*Math.sin(t*5)
      calf.updateMatrixWorld();q.update(dt,t)
    }
    const a=b.light
    for(let i=1;i<this.pod.length;i++){
      const o=this.animals[i]
      o.visible=i===1||!!end
      if(end){
        const f=clamp((end-[0,0,.65,2.3,1.8][i])/(i===1?7.4:6.8))
        this.aim.set(a.x+[0,7,-25,21,-14][i]-end*.9,-5+Math.sin(f*Math.PI)*(i===1?11:9+i)+4.7*smooth(.78,1,f),
          a.z-[0,12,12,24,39][i]-end*2.8)
        if(i===1)p.lerp(this.aim,smooth(0,1.5,end))
        else o.position.copy(this.aim)
        o.rotation.set(lerp(-.98,.72,f)-.72*smooth(.82,1,f),i===1?2.28:3.74-i*.19,.23*Math.sin(t+i),'YXZ')
      }
      this.pod[i].copy(o.position)
    }
  }
  dispose(){
    this.root.removeFromParent()
    for(const [o,m] of this.original)o.material=m
    for(const o of this.owned)o.dispose()
  }
}
