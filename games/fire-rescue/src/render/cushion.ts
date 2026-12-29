import * as T from 'three'
import { Builder } from './geo.ts'
import { mat,patch,AMB,PL,W } from './mats.ts'
import { Person } from './people.ts'
import { Trail } from './trail.ts'
import { nightSky } from './street.ts'
import { skyline,roof } from './skyline.ts'
import { Truck,strobe } from './truck.ts'
import { K,type Flames,type Particles } from './fx.ts'
import type { Pipeline } from './pipeline.ts'
import type { Tier } from '../quality.ts'
import { view } from '../game/screen.ts'
import { ease,impact,handoff,type CushionSim } from '../sim/cushion.ts'

const sides=[-1,1],rand=(j:number)=>.5+.5*Math.sin(65.837*j+1.81)
const mix=(x:number,y:number,t:number)=>x+(y-x)*t
// 1.55–2.15 秒慢放，前後銜接同一條拋物線，落點和音效仍在 impact。
function flight(jump:number){
  const t=Math.max(0,Math.min(impact-1.18,jump-1.18))
  return (t-.56*Math.max(0,Math.min(.6,t-.37)))/(impact-1.18-.56*.6)
}
function dent(a:number){return a>0?Math.exp(-a*4)*Math.sin(12*a):0}
function altitude(s:CushionSim,u:number){
  const a=s.jump-impact,v=Math.max(0,Math.min(1,(a-.22)/.84))
  return mix(s.height,1.4-.76*dent(a),u*u)+1.06*u*(1-u)+4*v*(1-v)*(s.people[s.n]==='cat'?1.02:.68)
}

// 百貨的一樓是連排櫥窗與黃銅雨棚，巷子裡保留花台、鐵窗和冷氣機。
function* buildings(b:Builder,s:CushionSim){
  const mall=s.mall,w=mall?22:16,h=mall?s.height:10
  b.quad('asphalt',[-120,0,120],[240,0,0],[0,0,-240])
  for(let j=-12;j<=12;j++){
    b.box('concrete',j*2,0,.21,1.98,.13,1.72)
    if(!(j%2))b.box('markW',j*2,.008,9.5,2.16,.006,.115)
    b.box('metalD',j*2,.012,1.25,1.97,.015,.16)
    for(let i=0;i<7;i++)b.box('black',j*2+i*.26-.8,.03,1.25,.155,.005,.065)
  }
  for(const side of sides){
    b.box('markW',side*16,.01,8.6,11,.012,.15)
    for(let k=0;k<4;k++){
      const x=(w/2+5.5+10*k)*side,z=-2.3-2*rand(k+side),height=6.4+3.2*((k+side+1)%4)
      b.quad('facadeW',[x-4.8,0,z],[9.6,0,0],[0,height,0],1,[k*.25,0,k*.25+.75,height/12.8])
      b.box('concrete',x,height,z-3,9.86,.5,6.2)
      b.box('facade_tile',x-4.8*side,0,z-3,.1,height,6)
      if(k<2)roof(b,x-4.8,z,9.6,height,-1,k+(side>0?6:5))
    }
    yield
  }
  b.box('facade_tile',0,0,-4.5,w,h,8)
  if(!mall)roof(b,-w/2,-.45,w,9.5,-1,9)
  for(const side of sides){
    b.cyl('metalD',side*(w/2-.14),0,-.18,.096,.096,h,8)
    for(let j=1;j<h;j+=1.6)b.cyl('alu',side*(w/2-.14),j,-.18,.12,.12,.06,8)
  }
  for(let floor=0;floor<3;floor++){
    const y=mall?.43+floor*3.35:.9+floor*3
    b.box('concrete',0,y-.31,-.17,w+.35,.19,.87)
    b.box('metalD',0,y-.14,-.25,w,.08,.34)
    if(mall)b.box('brass',0,y-.26,.28,w,.043,.036)
    for(let j=0;j<(mall?5:4);j++){
      const x=(j-(mall?2:1.5))*4,k=j+floor*4,open=!mall&&floor===2&&s.windows.includes(x)
      const width=mall?3.56:2.79,H=mall?2.65:2.12
      b.box('metalD',x,y-.04,-.39,width+.16,H+.12,.24)
      b.box(open?'black':'glass',x,y,-.245,width,H,.12)
      if(!open && !mall && k%3===0)b.box('curtain',x,y,-.14,width-.09,H-.1,.11)
      if(mall && !floor)b.quad('shop',[x-1.7,y,-.133],[3.4,0,0],[0,H,0],1,[j*.25,0,(j+1)*.25,1])
      for(const a of sides){
        b.box(mall?'brass':'alu',x+a*width*.49,y,-.11,.075,H,.16)
        if(open)b.box('curtain',x+a*1.11,y,-.08,.38,H,.15)
      }
      b.box('concrete',x,y-.13,.04,width+.3,.13,1.1)
      if(open)continue
      b.box('alu',x,y,-.1,.065,H,.13)
      b.box('alu',x,y+H*.74,-.08,width,.07,.13)
      if(mall){
        b.box('concrete',x-1.97,y-.27,-.13,.32,3.35,.69)
        b.box('sodium',x-1.97,y+.32,.235,.04,2.32,.04)
        if(!floor){
          b.box('green',x,y+H,.24,3.94,.15,1.41)
          for(let i=0;i<9;i++)b.sphere('sodium',x-1.7+i*.425,y+H,.945,.045,[1,1,1],6,4)
        }
      }else if(k%2){
        b.box('white',x+.81,y,.28,1.01,.61,.64,.042)
        b.cyl('black',x+.66,y+.31,.602,.232,.232,.025,16,1.57)
        for(let i=-3;i<4;i++)b.box('alu',x+.66+i*.055,y+.12,.64,.014,.38,.012)
      }else{
        for(let i=0;i<11;i++)b.box('metalD',x-1.35+i*.27,y,.53,.029,.89,.028)
        b.box('alu',x,y+.89,.53,2.86,.046,.043)
        for(let i=0;i<3;i++){
          const u=x-1.05+.46*i
          b.cyl('fabricR',u,y,.27,.11,.17,.24,8)
          for(let a=0;a<6;a++)b.sphere('leaf',u+.16*Math.sin(a),y+.27+rand(a+i)*.17,.28+.12*Math.cos(a),.12,[1,1.26,.71],7,5)
        }
      }
    }
    yield
  }
  if(mall){
    b.box('concrete',0,h-.27,-2.5,w+.66,.27,6.4)
    b.box('brass',0,h-.33,.68,w+.64,.13,.12)
    // 老百貨屋頂的放射形霓虹冠飾。缺口對齊五處落點。
    for(let j=-5;j<=5;j++){
      const y=1.58-.21*Math.abs(j)
      b.box('metalD',j*.69,h,-3,.61,y,.27)
      b.box('sodium',j*.69,h+.04,-2.85,.09,y-.08,.06)
    }
    for(let j=-10;j<=10;j+=4){
      b.box('facade_tile',j,h,.08,1.85,.64,.36)
      b.box('brass',j,h+.64,.08,2.04,.075,.45)
    }
  }
}

function trolley(){
  const b=new Builder()
  b.box('metalD',0,.27,0,2.28,.15,1.93,.052)
  b.box('yellow',0,.409,0,2.3,.054,1.95)
  for(const side of sides){
    for(const end of sides){
      const x=side*.91,z=end*.87
      b.cyl('rubber',x,.191,z-.09,.19,.19,.18,15,1.57)
      b.cyl('alu',x,.191,z-.102,.096,.096,.204,12,1.57)
      b.box('reflect',x,.31,z*1.11,.29,.07,.035)
    }
    b.cyl('red',side*.91,.57,-.74,.12,.12,1.39,12,1.57)
    b.cyl('brass',side*.91,.57,.65,.079,.057,.13,10,1.57)
  }
  b.tube('alu',[[-.51,.28,.91],[-.5,.94,1.24],[-.37,1,1.27],[.37,1,1.27],[.5,.94,1.24],[.51,.28,.91]],.043)
  return b.build()
}

export class CushionView {
  sim:CushionSim
  scene=new T.Scene()
  cam=new T.PerspectiveCamera(52,1,.09,235)
  persons=new Map<number,Person>()
  npc:Person[]=[]
  trail=new Trail().light()
  private pl:Pipeline
  private tier:Tier
  private fx:{fl:Flames;pt:Particles}
  private sky=nightSky()
  private city=skyline()
  private truck=new Truck('pump',true,true,true)
  private cart=trolley()
  private pad=new T.Group()
  private bed=new T.Group()
  private rim=mat('canvas').clone()
  private road=mat('asphalt').clone()
  private mark=new T.Group()
  private light=new T.MeshBasicMaterial({color:0x6effd3})
  private shadows=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:'varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 p;void main(){float f=max(0.,1.-dot(p,p));gl_FragColor=vec4(.009,.005,.011,.81*f*f);}'
  }),16)
  private matrix=new T.Matrix4()
  private vec=new T.Vector3()
  private flames:Flames['extra']=[]
  private dusk={value:1}
  private gait={value:new T.Vector2()}
  private lastStride=0
  private joy={value:0}
  private fill=new T.Color(.71,.81,1)
  constructor(s:CushionSim,pl:Pipeline,tier:Tier,fx:{fl:Flames;pt:Particles}){
    this.sim=s;this.pl=pl;this.tier=tier;this.fx=fx
    this.resize()
  }
  get centerX(){return view.w/2}
  get centerY(){return view.h/2}
  resize(){this.cam.aspect=view.w/view.h;this.cam.updateProjectionMatrix();this.pose()}
  setTier(tier:Tier){this.tier=tier}
  *build(){
    const {scene:S,sim:s}=this
    S.fog=new T.Fog(s.mall?0x74647a:0xaa8780,23,126)
    // 沿用市街天空的雲層，日落餘光隨救援漸退。
    const sky=this.sky.material
    sky.uniforms.dusk=this.dusk
    sky.fragmentShader='uniform float dusk;'+sky.fragmentShader.replace('gl_FragColor=',`
      c+=dusk*mix(vec3(.69,.27,.105),vec3(.09,.16,.38),smoothstep(.01,.29,h))*(.56+.65*n);
      gl_FragColor=`)
    S.add(this.sky,this.city,this.cart,this.mark,this.shadows,this.trail.m)
    this.shadows.frustumCulled=false
    for(const [i,who] of s.people.entries()){
      const p=new Person(who,true)
      if(who==='cat'){
        // 原網格是蜷著的橘貓，跳下時保持蜷身。
        p.g.scale.setScalar(1.48)
      }else if(who==='ama'){
        // 坐姿的左手原本擱在膝蓋上，接貓時沿著前臂收回身前。
        p.g.scale.setScalar(1.28)
        patch(p.m,{key:'pad-hug',burnable:0,heat:.62,u:{...p.u,uJoy:this.joy},
          headV:'uniform float uJoy,uBend,uH;',extraV:`{
            float h=position.y/uH;
            float palm=smoothstep(.01,.12,-position.x)*(1.-smoothstep(.19,.26,-position.x))
              *smoothstep(.34,.42,position.y)*(1.-smoothstep(.48,.57,position.y));
            transformed.z+=h*h*uBend*uH+.14*palm*uJoy;
            transformed.y+=.07*palm*uJoy-.35*h*h*uBend*uH;
            transformed.x+=.077*palm*uJoy;
          }`})
      }
      else if(who==='kid'||who==='girl')p.g.scale.setScalar(1.18)
      // 孩子與警衛坐在路邊，前臂合攏、仰頭看水花。成年人沿用模型原有的揮手骨架。
      if(s.mall&&!p.arm)patch(p.m,{key:'pad-clap',burnable:0,heat:.62,u:{...p.u,uJoy:this.joy},
        headV:'uniform float uJoy,uBend,uH,uTwist,uTime;',extraV:`{
          float h=position.y/uH;
          float clap=.5+.5*sin(17.*uTime+uH*37.);
          float arm=smoothstep(.09,.2,abs(position.x)/uH)*smoothstep(.31,.44,h)*(1.-smoothstep(.55,.71,h));
          transformed.x*=1.-uJoy*arm*(.15+.58*clap);
          transformed.z+=uJoy*arm*.13+uBend*h*h*uH;
          transformed.y+=uJoy*arm*(.072+.023*clap);
          transformed.x+=uTwist*h*h*.28;
        }`})
      this.persons.set(i,p);S.add(p.g)
    }
    for(const who of ['ff','medic'] as const){
      const p=new Person(who,true);this.npc.push(p);S.add(p.g)
    }
    // 由實際輪距驅動步伐，停車與暫停時不再踏步。
    patch(this.npc[0].m,{key:'pad-step',burnable:0,heat:.4,u:{...this.npc[0].u,uGait:this.gait},
      headV:'uniform vec2 uGait; uniform float uBend,uH,uTwist;',extraV:`{
        float leg=(1.-smoothstep(.08,.9,position.y))*smoothstep(.015,.11,abs(position.x));
        float side=sign(position.x);
        float chest=position.y/uH;
        transformed.z+=uBend*chest*chest*uH;
        transformed.x+=uTwist*chest*.31+side*leg*uGait.x;
        transformed.y+=max(0.,side*uGait.y)*leg;
      }`})
    this.npc[1].g.position.set(s.station+1.62,0,7.43)
    this.npc[1].g.rotation.y=-1.04
    yield
    // 雙層帆布氣室、周邊抓帶、中央反光十字。只縮放氣室，不縮放乘客。
    const b=new Builder()
    this.rim.color.setHex(0xef4818)
    patch(this.rim,{burnable:0,key:'pad-seams',mapF:`{
      float seam=abs(fract(vW.y*8.)-.5);
      diffuseColor.rgb*=.8+.39*smoothstep(.0,.12,seam);
    }`})
    for(const y of [.24,.63]){
      b.geo('rim',new T.TorusGeometry(1.27,.265,12,48),0,y,0,0,1.57,0,[1,.9,1])
      for(let j=0;j<12;j++){
        b.push(0,0,0,j*Math.PI/6)
        b.geo('black',new T.TorusGeometry(.27,.026,6,15),0,y,1.27,1.57,0,0,[.92,1,1])
        b.pop()
      }
    }
    const bed=new Builder()
    bed.sphere('canvas',0,.42,0,1.27,[1,.39,.9],32,18)
    for(const a of sides)bed.push(0,.923,0,a*.785).box('reflect',0,0,0,1.29,.018,.125).pop()
    this.bed=bed.build()
    this.pad=b.build({map:k=>k==='rim'?this.rim:mat(k)})
    this.pad.add(this.bed)
    this.pad.position.y=.46;this.cart.add(this.pad)
    const m=new Builder()
    for(const x of sides)for(const z of sides){
      m.box('lampOn',x*1.29,.033,z*1.48,.68,.025,.078)
      m.box('lampOn',x*1.59,.033,z*1.18,.078,.025,.68)
    }
    this.mark.add(m.build({map:()=>this.light}))
    yield
    yield* this.truck.work(true,true)
    this.truck.g.position.set(-14.35,0,6.5);S.add(this.truck.g)
    const city=new Builder()
    if(s.mall){
      city.cyl('red',-10,0,7,.32,.16,1.27,14)
      city.cyl('brass',-10,1.22,7,.21,.21,.17)
      city.cyl('metalD',-10,1.36,7,.115,.091,.76,12,-.75,-.57)
      city.tube('canvas',[[-10,.29,7],[-10.36,.04,7.84],[-11.76,.041,8],[-13.9,.34,7.61]],.089)
    }
    yield* buildings(city,s)
    patch(this.road,{burnable:0,key:'pad-road',mapF:`{
      float edge=smoothstep(1.,2.3,vW.z);
      vec3 ripple=texture2D(uNoise,vW.xz*vec2(.21,1.35)).rgb;
      float grit=texture2D(uNoise,.15*vW.xz).b;
      diffuseColor.rgb*=mix(.34,1.,edge)*(.83+.32*grit);
      gWet=mix(.18,.93,smoothstep(.42,.58,grit));
      // 地面與鏡像光源的視線交點。沿路面拉長，碎紋只改亮度與橫向位置。
      gSpec=vec3(0.);
      for(int i=0;i<4;i++){
        vec3 lamp=uPL[i].xyz;
        vec2 axis=normalize(lamp.xz-cameraPosition.xz+vec2(.001));
        vec2 delta=vW.xz-mix(cameraPosition.xz,lamp.xz,cameraPosition.y/(cameraPosition.y+lamp.y));
        vec2 d=vec2(dot(delta,axis)*.29,dot(delta,vec2(-axis.y,axis.x))*1.46+(ripple.r-.5)*.8);
        gSpec+=uPC[i]*exp(-dot(d,d));
      }
      gSpec*=edge*(.07+.52*smoothstep(.33,.73,ripple.g))*(.26+.74*gWet);
    }`})
    S.add(yield* city.parts({map:k=>k==='asphalt'?this.road:mat(k)}))
    this.pose()
  }
  pose(){
    const {cam:c,sim:s}=this,p=s.p,f=s.finale
    const action=ease(s.jump/1.12)*(1-ease((s.jump-3.85)/1.15))
    const pan=mix(p.x,s.destX,.35)
    const distance=Math.max(s.mall?21.8:17.6,6+1.28*(Math.abs(pan-s.destX)+1)/Math.min(1,c.aspect/2))
    let x=pan,y=s.mall?8.45:7.25,z=distance,tx=x,ty=s.mall?4.6:3.18,tz=3
    if(action){
      const u=flight(s.jump),land=ease((u-.72)/.28),who=s.people[s.n]
      const cat=who==='cat',child=who==='kid'||who==='girl'
      const reach=(cat?1.12:child?1.76:2.83)+land*(cat?1.25:.86)
      // 入墊後鏡頭只跟一小段，才看得出下陷和彈起的高度。
      const focus=mix(altitude(s,u),1.4,s.jump>=impact?.58:0)+(cat?.18:child?.4:.77)
      tx=mix(tx,p.x,action);tz=mix(tz,mix(.32,p.z,ease(u)),action);ty=mix(ty,focus,action)
      x=mix(x,p.x+reach*(.29+.46*land),action)
      y=mix(y,focus+reach*(.19+.26*land),action)
      z=mix(z,tz+reach*(1-.33*land),action)
    }
    if(s.handover){
      const a=ease(s.handover/.84)*(1-ease((s.handover-1.65)/.75))
      x+=3.5*a;tx+=1.13*a;y=mix(y,2.25,a);z=mix(z,11.16,a);tz=mix(tz,6,a);ty=mix(ty,1.03,a)
    }
    if(f && s.mall){
      const rise=ease(f/4),orbit=ease((f-3)/6)
      x=mix(-8,16.8,orbit);y=4.5+5.85*rise-7.85*orbit;z=17+6*rise-12*orbit
      tx=-4+6*rise+10.25*orbit;ty=4.9+1.2*rise-4.91*orbit;tz=3.4+1.94*orbit
    }else if(f){
      const close=ease(f/2.2)
      x=10.35;y=1.18;z=8.54-1.61*close;tx=10;ty=.63+.12*close;tz=5.59
    }
    c.position.set(x,y,z);c.lookAt(tx,ty,tz);c.updateMatrixWorld()
  }
  private shadow(x:number,z:number,w:number,d:number){
    this.shadows.setMatrixAt(this.shadows.count++,this.matrix.makeScale(w,1,d).setPosition(x,.016,z))
  }
  private actors(dt:number,t:number){
    const {sim:s,cart,pad}=this,{p,jump,ride,finale}=s
    const unload=ease(s.handover/handoff),a=jump-impact
    const u=flight(jump),hit=dent(a)
    const air=ride?1-ease(unload*2):ease(jump/1.08)
    const depth=air*(1-.46*hit)
    const size=.61+.39*air+.054*hit
    this.joy.value=s.mall?ease((s.finale-4)/2):ease((s.finale-.85)/.95)
    if(dt>0){
      const speed=Math.min(1,(s.stride-this.lastStride)/(dt*.45))
      this.lastStride=s.stride
      this.gait.value.set(Math.sin(s.stride*7)*speed*.105,Math.cos(s.stride*7)*speed*.087)
    }
    const walk=s.nozzle&&s.mall
    cart.position.set(walk?s.station:p.x,0,walk?7:p.z)
    pad.scale.set(size,.158+.842*depth,size)
    this.bed.scale.y=(1-.76/.94*hit)/(1-.842*.46*hit)
    const ff=this.npc[0],medic=this.npc[1]
    ff.g.position.set(p.x+(walk?.8:0),0,p.z+(walk?.65:1.61))
    ff.g.rotation.y=walk?-2.42:Math.PI
    ff.update(dt);medic.update(dt)
    ff.u.uBend.value=.12+.021*Math.cos(s.stride*8)
    ff.u.uTwist.value=.05*Math.sin(s.stride*7)
    this.shadows.count=0
    this.shadow(cart.position.x,cart.position.z,4.4,3.88)
    this.shadow(-14.35,6.5,11,4.3)
    for(const q of this.npc)this.shadow(q.g.position.x,q.g.position.z,1.38,.82)
    this.mark.position.set(s.destX,0,s.destZ)
    this.mark.visible=!s.acting
    this.light.color.setHex(s.blocked?0xffac38:s.parked?0x74ffac:0xffdc65).multiplyScalar(1.72+.54*Math.cos(t*5))
    for(const [j,q] of this.persons){
      const here=s.n===j,waiting=s.n<j||here&&!jump&&!ride
      const endX=s.station+1.46+(s.mall?j%3*.94:j*.6),endZ=s.mall?4.79+Math.floor(j/3)*1.26:5.6-j*.26
      const pos=q.g.position
      q.update(dt)
      q.g.rotation.set(0,0,0)
      if(waiting){
        pos.set(s.windows[j],s.height,.32)
        q.u.uBend.value=.095+.052*Math.sin(t*2+j)
        if(here)q.hi=1
      }else if(here&&jump){
        pos.set(p.x,altitude(s,u),mix(.32,p.z,ease(u)))
        if(q.who==='kid'||q.who==='girl')q.g.rotation.x=.29*Math.sin(Math.PI*u)
        q.u.uBend.value=.12*Math.sin(Math.PI*u)+.34*Math.max(0,hit)
        q.g.rotation.z=.11*Math.sin(u*Math.PI)
      }else{
        const v=here?unload:1
        pos.set(mix(cart.position.x,endX,v),here?(.46+.94*pad.scale.y)*(1-v)+.12*Math.abs(Math.sin(3*Math.PI*v)):0,
          mix(cart.position.z,endZ,v))
        q.g.rotation.y=here?-.19:-.73
        if(finale){
          if(!s.mall){
            const lift=ease((finale-.85)/.95)
            q.g.rotation.y=j?-.14:1.2-1.35*lift
            if(j)q.u.uBend.value=.07+.12*lift
            else {pos.x+=.49*lift;pos.z+=.09*lift;pos.y+=.53*lift+.2*Math.sin(lift*Math.PI)}
          }else{
            const clap=ease((finale-4)/2),beat=Math.sin(17*t+j*2.32)
            q.g.rotation.y=-1.42+.15*Math.sin(j)
            q.u.uBend.value=-.146+.022*beat*clap
            q.u.uTwist.value=.07*beat*clap
            if(q.arm)q.u.uWave.value=(q.who==='aunt'?1:-1)*(1.1+.36*beat)*clap
          }
        }
      }
      if(pos.y<.55)this.shadow(pos.x,pos.z,1.46,.86)
    }
    this.shadows.instanceMatrix.needsUpdate=true
  }
  private fire(t:number){
    const {sim:s,fx:{pt,fl}}=this
    const strength=1-ease((s.finale-(s.mall?2:.1))/(s.mall?4:2)),wind=s.smoke
    for(let j=0;strength>0&&j<15;j++){
      const u=rand(j),x=s.mall?-4+j*.56:4.8+j*.19
      const y=s.mall?s.height-3.16:3.96
      const dx=x-this.jetX
      const spray=s.mall?ease((s.finale-.55)/.24)*Math.exp(-.47*dx*dx):0
      const k=strength*(.68+.31*u+.09*Math.sin(8*t+j))*(1-.88*spray)
      const q=this.flames[j]??={x,y,z:.85,w:1,h:1,k:1,seed:u*.99}
      q.k=k;q.w=.85+k;q.h=(1.8+u*2.3)*k;q.lean=.21+.28*wind+.14*Math.sin(4*t+j)+dx*spray
      if(k>.01)fl.extra.push(q)
      for(let i=0;i<4;i++){
        const seed=(j*.618+i*.254)%1,a=(t*(.21+.04*u)+seed)%1
        pt.put(K.puff,x+a*(1.55+wind*3+dx*spray),y+.8+a*6,.95+a*.58,
          1.17+a*(1.72+u),seed*6+t*.38,seed,0,.24+.83*(1-a)**5+spray*1.7,.19+.23*(1-a)**5+spray*1.85,.21+spray*2,
          strength*ease(9*a)*(1-a)*.73)
        pt.put(K.dot,x+a*(1+u*1.8),y+a*(3+4*u),1.35,.064,0,0,0,7,2,.32,k*(1-a))
      }
    }
    // 低雲帶先探進窗口，再往下風側抽走。顯示和放行用相同的風相。
    if(wind)for(let j=0;j<38;j++){
      const seed=j*.618%1,a=(seed+t*.44)%1
      pt.put(K.puff,s.x-4.8+a*9.6,s.height+.19+Math.sin(j*2.12+a*3)+a*.92,1.3+rand(j),
        2.7+rand(j+4)*1.64,j+t*.43,seed,0,.32,.32,.38,wind*.66*Math.sin(a*Math.PI))
    }
    const age=s.jump-impact
    if(age>0&&age<1.27)for(let j=0;j<38;j++){
      const r=1+age*(.42+rand(j)*1.38)
      pt.put(K.dot,s.p.x+Math.sin(17*j)*r,1+age*(1+rand(j)*3-2*age),s.p.z+Math.cos(17*j)*r,
        .084,0,0,0,2.5,4.9,3.6,1-age/1.27)
    }
  }
  private jetX=0
  private jet(t:number){
    const {sim:s,fx:{pt}}=this,f=s.finale
    const x=this.jetX+9.76,y=6.35+.4*Math.cos(f*3)+3.25*ease((f-5)/2.45)
    const end=ease(f/.63),fade=1-ease((f-9)/1.8)
    // 水芯各段首尾交疊，沿外緣帶出逐漸擴散的霧滴。與火焰共用同一個命中點。
    for(let j=1;j<=48;j++){
      const a=end*j/48,b=Math.max(0,a-.044),px=-9.76+x*a,py=1.88+y*a+8*a*(1-a),pz=6.55-5.7*a
      const width=.38+.65*a+.06*Math.sin(39*a-22*t)
      pt.put(K.streak,px,py,pz,width,x*(a-b),(y+8*(1-a-b))*(a-b),-5.7*(a-b),.61,.79,.91,fade*.89)
      const v=(j*.618+t*1.6)%1
      pt.put(K.puff,px+width*(v-.5),py+width*(rand(j)-.5),pz+.12,width*(.81+v),
        j+t*2,v,0,1.18,1.52,1.73,fade*(.18+.34*a))
    }
    for(let j=0;j<108;j++){
      const u=rand(j),a=(j*.618+t*(.43+u*.36))%1
      const px=-9.76+x+Math.cos(j*4.2)*a*4.44,pz=.7+a*(.97+3*u)
      const alpha=fade*(1-a)*ease(f-.52)
      if(j%3)pt.put(K.streak,px,y+1.88+a*(u*5-a*11),pz,.065,.025,(u-4*a)*.081,.03,1.1,1.45,1.62,alpha)
      else pt.put(K.puff,px,y+1.4+a*(2+u*4),pz,1.1+3.41*a,t+j,u*.99,0,2.21,2.81,3.22,alpha*.75)
    }
  }
  frame(dt:number,_time:number){
    const {cam:c,sim:s,fx:{fl,pt}}=this,t=s.t+s.finale
    const night=s.mall?ease(t/205):0
    this.dusk.value=1-.91*night
    W.uTime.value=t;W.uRain.value=.28;W.uIn.value=0
    W.uAmbO.value.setRGB(.64-.31*night,.53-.17*night,.49+.03*night)
    this.pl.comp.uniforms.uExp.value=1.13
    this.actors(dt,t)
    const P=PL.uPL.value,C=PL.uPC.value,[red,blue]=strobe(t,1)
    P[0].set(s.x,s.height+1.45,2.1,.24);C[0].setRGB(2.65,2.18,1.49)
    P[1].set(s.p.x,3.47,s.p.z+1.7,.18);C[1].setRGB(2.7,2.86,3.34)
    P[2].set(s.mall?0:5,s.height-1.62,1.8,.094)
    C[2].setRGB(6+Math.cos(11*t),1.86,.34).multiplyScalar(1-ease(s.finale/6))
    P[3].set(s.finale?s.station:-10,3.23,7.47,.092)
    C[3].setRGB(.58+4*red,.57,.74+3*blue)
    if(s.finale&&!s.mall){
      C[1].setRGB(.24,.21,.18);C[3].setRGB(.42,.34,.28)
    }
    pt.begin();fl.extra.length=0
    this.jetX=3.86*Math.sin(s.finale*1.77)
    this.fire(t)
    if(s.mall&&s.finale&&s.finale<10.8)this.jet(t)
    if(s.mall){
      // 有風時的斜雨在近景受警燈照亮，收隊時漸停。
      const rain=.38*(1-ease(s.finale/5))
      if(rain)for(let j=0;j<91;j++){
        const a=(t*1.24+j*.619)%1
        pt.put(K.streak,(j*.754%1-.5)*32+a*2,14-15*a,j*.73%10,
          .024,.082,-.47,0,1.26,1.84,2.4,rain)
      }
    }
    c.getWorldDirection(this.vec);fl.update(null,c.position,this.vec,this.tier.flames);pt.end()
    const lamp=this.pl.smoke.uniforms.uLamp,prev=lamp.value
    const sky=(pt.mesh.material as T.ShaderMaterial).uniforms.uSky,old=sky.value
    lamp.value=0;sky.value=this.fill
    try{this.pl.render(this.scene,c)}finally{lamp.value=prev;sky.value=old}
  }
  dispose(){
    W.uAmbO.value.copy(AMB);W.uRain.value=0;this.fx.fl.extra.length=0
    for(const c of PL.uPC.value)c.setRGB(0,0,0)
    for(const p of [...this.persons.values(),...this.npc])p.dispose()
    this.trail.dispose();this.shadows.dispose()
    this.scene.traverse(o=>{if(o instanceof T.Mesh&&!o.userData.keep)o.geometry.dispose()})
    for(const m of [this.sky.material,this.city.material,this.rim,this.road,this.light,this.shadows.material])m.dispose()
    this.scene.clear()
  }
}
