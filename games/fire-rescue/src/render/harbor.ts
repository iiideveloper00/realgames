import * as T from 'three'
import { Builder } from './geo.ts'
import { mat,patch,AMB,PL,W } from './mats.ts'
import { Person } from './people.ts'
import { Trail } from './trail.ts'
import { K,type Flames,type Particles } from './fx.ts'
import type { Pipeline } from './pipeline.ts'
import type { ViewModel } from './viewmodel.ts'
import type { Tier } from '../quality.ts'
import { crew,lanes,posts,stops,type Crossing } from '../sim/harbor.ts'
import { view } from '../game/screen.ts'

const ease=(x:number)=>x<=0?0:x>=1?1:x*x*(3-2*x)
const rand=(i:number)=>.5+.5*Math.sin(i*73.431+2.24)
const sides=[-1,1]
const sea=-3.8
// 遠處岸線用視線方位取樣。仰角只控制霧與天光，不拉伸山景。
function portSky(){
  const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{noiseMap:W.uNoise},
    vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 ray;uniform sampler2D noiseMap;
      void main(){
        vec3 d=normalize(ray);
        float a=atan(d.x,d.z)*.159155+.5;
        vec2 n=texture2D(noiseMap,vec2(a*4.,d.y*1.6)).rg;
        vec3 sky=mix(vec3(.24,.102,.064),vec3(.012,.023,.062),smoothstep(-.03,.37,d.y+.08*n.r));
        sky+=.046*n.g;
        for(int j=0;j<2;j++){
          float k=float(j),u=a*(119.+k*84.);
          float h=texture2D(noiseMap,vec2(floor(u)*.235,.3+k*.4)).r;
          float roof=.013+h*(.16-.06*k);
          if(d.y<roof){
            sky=mix(vec3(.065,.065,.087),vec3(.014,.024,.041),k);
            float lights=step(.65,fract(u*4.))*step(.72,fract(d.y*98.))*step(.47,h);
            sky+=vec3(.9,.46,.14)*lights*smoothstep(.0,.045,d.y);
          }
        }
        gl_FragColor=vec4(mix(sky,vec3(.085,.087,.115),.65*exp(-abs(d.y)*22.)),0.);
      }`})
  return new T.Mesh(new T.SphereGeometry(175,40,20),m)
}
const patina=`{
  vec2 st=vec2(vW.z+vW.x,vW.y);
  vec3 grit=texture2D(uNoise,st*vec2(.46,.12)).rgb;
  float edge=abs(fract(vW.y/2.64)-.5)*2.;
  float rust=smoothstep(.68,.89,grit.g*.66+.34*grit.r+.25*edge);
  diffuseColor.rgb=mix(diffuseColor.rgb*(.62+.54*grit.b),vec3(.24,.07,.021),rust);
  diffuseColor.rgb*=1.-.72*smoothstep(.74,1.,edge);
}`
// 七段漆字，直接併入反光漆批次。
function serial(b:Builder,n:number,side:number){
  for(const [j,c] of String(1700+n*13).slice(-4).split('').entries()){
    const mask=[63,6,91,79,102,109,125,7,127,111][+c]
    for(let k=0;k<7;k++)if(mask&(1<<k)){
      const x=[0,1,1,0,-1,-1,0][k],y=[2,1,-1,-2,-1,1,0][k]
      b.quad('markW',[side*1.265,1.97+y*.065,side*(4.91-j*.21-x*.064)], [0,0,-side*(x?.023:.148)],[0,x?.125:.022,0])
    }
  }
}
// 波紋板的每道折邊有實體法線，門端加鎖桿、鉸鏈與反光角片。
function container(b:Builder,x:number,z:number,level:number,n:number){
  const m='cargo'+n%6
  b.push(x,level*2.64,z,(rand(n)-.5)*.022)
  b.box(m,0,.06,0,2.38,2.5,11.84,.045)
  for(const s of sides){
    serial(b,n,s)
    for(let j=0;j<30;j++){
      const v=(j-15)*.39,depth=.065*(rand(n+j*31)<.12?.22:1)
      for(const [a,h,u,w] of [[0,0,.055,depth],[.055,depth,.19,0],[.245,depth,.055,-depth]]){
        b.quad(m,[s*(1.19+h),s<0?.12:2.52,v+a],[s*w,0,u],[0,-s*2.4,0])
      }
    }
    for(const y of [0,2.52])b.box('metalD',s*1.19,y,0,.14,.12,11.96)
    for(const end of sides){
      b.box('metalD',s*1.17,0,end*5.91,.13,2.64,.14)
      b.box('yellow',s*1.17,2.41,end*5.99,.115,.17,.016)
    }
    b.box('metalD',s*.56,.11,5.932,1.12,2.4,.03)
    b.box(m,s*.56,.15,5.96,1.04,2.32,.045)
    for(const u of [.21,.89]){
      b.cyl('alu',s*u,.14,6,.029,.029,2.34,6)
      b.box('steel',s*(u-.07),.84,6.04,.22,.05,.05)
    }
    b.box('markW',s*.59,1.63,5.999,.37,.18,.012)
  }
  b.pop()
}
function rails(b:Builder,x:number,z:number,len:number){
  for(const y of [.44,1.03])b.box('alu',x,y,z,.053,.052,len)
  for(let j=0;j<=len;j+=2)b.cyl('white',x,0,z-len/2+j,.037,.035,1.08,6)
}
function wheel(b:Builder,x:number,z:number,yaw:number){
  b.push(x,0,z,yaw)
  b.box('metalD',0,0,0,.63,.13,.56)
  b.cyl('red',0,.09,0,.16,.13,1.12,10)
  for(const h of [.24,1.16])b.cyl('brass',0,h,0,.18,.18,.07,12)
  b.cyl('metal',0,.87,0,.09,.09,.26,10,Math.PI/2)
  b.geo('red',new T.TorusGeometry(.29,.039,6,22),0,.87,.27)
  for(let j=0;j<3;j++)b.cyl('brass',0,.87,.27,.022,.022,.29,6,0,j*2.094)
  b.box('exitg',0,1.24,0,.22,.07,.19)
  b.pop()
}
function crane(b:Builder,x:number,z:number,yaw:number,h:number){
  b.push(x,0,z,yaw,0,0,h)
  for(const k of sides){
    b.tube('orange',[[k*4,0,0],[k*2,8,0],[k*2,15,0]],.42,4,6)
    b.tube('metalD',[[k*2,15,0],[0,22,0],[0,13,16]],.071,4,4)
    b.box('yellow',k*1.2,13,5,.46,.9,27)
  }
  b.box('orange',0,14,0,5,.88,5);b.cyl('orange',0,14,0,.41,.24,8)
  b.box('white',0,11.1,4,2.3,2,2.94);b.box('glass',0,11.6,4,2.45,1,3.02)
  for(const u of sides)b.cyl('metalD',u,5,14,.038,.038,8,5)
  b.box('yellow',0,4.7,14,3,.45,.81);b.pop()
}
// 以幾個橫剖面放樣出收尖的船首、外傾舷板和水線。
function launch(fire:boolean){
  const b=new Builder(),paint=fire?'red':'orange'
  const ribs=[[-3.8,.04],[-3,.87],[-1.7,1.29],[1.8,1.29],[3.4,1.04]]
  for(let i=1;i<ribs.length;i++){
    const [z,w]=ribs[i-1],[e,v]=ribs[i]
    const sheet=(m:string,x0:number,x1:number,y:number,h:number,inside=false)=>{
      const a=[w*x0,y,z],c=[v*x0,y,e],d=[w*x1,y+h,z],f=[v*x1,y+h,e]
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute([...a,...d,...f,...c],3))
      g.setIndex((x1>0)!==inside?[0,1,2,0,2,3]:[0,2,1,0,3,2]);g.computeVertexNormals()
      b.geo(m,g);g.dispose()
    }
    for(const s of sides){
      sheet('metalD',s*.58,s*.9,-.48,.67);sheet(paint,s*.9,s,.19,.72)
      sheet('white',s,s,.91,.12);sheet('rubber',s,s,1.03,.11)
      sheet(paint,-s,-s*.89,1.14,.025)
      // 從甲板俯看也能看見舷板的內側。
      sheet('steel',s*.89,s*.89,.53,.61,true)
    }
  }
  b.box('plank',0,.45,.43,2.04,.09,5.48)
  b.box(paint,0,-.34,3.36,2.07,1.42,.12,.045)
  b.box('rubber',0,1.05,3.36,2.11,.11,.14)
  b.box(paint,0,.43,-2.5,1.62,.14,.97,.061)
  b.tube('metalD',[[-.85,1.12,-3],[0,1.15,-3.79],[.85,1.12,-3]],.069,10,6)
  for(const s of sides){
    b.tube('canvas',ribs.map(([z,w])=>[s*(w+.04),1.18,z]),.039,16,5)
    for(const z of [-1.3,1.45])b.geo('rubber',new T.TorusGeometry(.23,.079,6,14),s*1.33,.68,z,Math.PI/2)
  }
  if(fire){
    b.box('white',0,.52,.6,1.92,1.73,2.88,.11)
    b.box('glass',0,1.48,.59,1.98,.65,2.93,.064)
    for(const s of sides)for(const z of [-.77,.16,1,1.96])b.box('white',s*.99,1.45,z,.06,.75,.079)
    b.box('red',0,2.23,.56,2.22,.14,3.1)
    b.cyl('metal',0,2.34,.61,.045,.035,1.52)
    b.box('white',0,3.32,.61,1.24,.073,.11)
    b.box('headl',0,2.41,-.61,.34,.14,.22)
    b.cyl('red',0,.52,-1.75,.23,.16,1.25)
    b.cyl('alu',0,1.76,-1.75,.14,.088,.7,10,-.88)
  }else for(const z of [-1.82,1.94])b.box('plank',0,.69,z,2.32,.12,.4)
  return b.build()
}
const deckPaint=`{
  vec2 p=vW.xz;
  float row=p.y < -43.?6.:0.;
  float gap=min(abs(p.x-row),abs(p.x-13.));
  float edge=smoothstep(1.02,1.83,gap)*smoothstep(1.4,3.,abs(p.y+41.))*smoothstep(-87.,-84.,p.y)*(1.-smoothstep(-5.,-2.,p.y));
  vec2 n=texture2D(uNoise,p*.075).rg;
  float seam=max(step(.992,fract(p.x*.4)),step(.994,fract(p.y*.235)));
  float rust=smoothstep(.58,.78,n.y+.16*edge);
  diffuseColor.rgb*=mix(vec3(.53,.79,.88),vec3(.69,.31,.13),rust)*(.8+.42*n.x)*(1.-.74*edge)*(1.-.48*seam);
  float pool=smoothstep(.51,.56,n.x+.18*n.y);
  gSpec*=.15+pool*1.75;
  gWet=mix(.14,.98,pool);
}`
const waves=`{
  vec2 p=vW.xz;
  vec2 a=texture2D(uNoise,p*vec2(.058,.18)+uTime*vec2(.029,-.056)).rg;
  vec2 b=texture2D(uNoise,p*vec2(.21,.072)-uTime*vec2(.086,.029)).gb;
  float roll=sin(p.x*1.5+p.y*.45+uTime*1.6+3.*a.y);
  float crest=a.x*.42+b.x*.43+roll*.15;
  float glint=pow(max(0.,crest),8.);
  float wash=1.-smoothstep(.05,1.2,abs(p.x-16.)+.61*roll);
  diffuseColor.rgb=vec3(.009,.034,.054)*(.55+crest)*(.72+diffuseColor.g);
  gEmb=vec3(.036,.083,.114)*crest*crest+vec3(2.7,1.7,.76)*glint+vec3(.55,.74,.82)*wash*smoothstep(.28,.81,a.g+b.y*.31);
}`
export class HarborView {
  sim:Crossing
  scene=new T.Scene()
  cam=new T.PerspectiveCamera(61,1,.045,225)
  npc:Person[]=[]
  persons=new Map<number,Person>()
  trail=new Trail().light()
  private sky=portSky()
  private origins=[new T.Vector3(),new T.Vector3()]
  private pressure={value:0}
  private fan={value:0}
  private strobes:T.MeshBasicMaterial[]=[]
  private pl:Pipeline
  private tier:Tier
  private fx:{fl:Flames;pt:Particles}
  private vm:ViewModel
  private variant:number
  private boat=new T.Group()
  private fleet:T.Group[]=[]
  private gates=new Map<number,T.Group>()
  private cables=new T.Group()
  private own:T.Material[]=[]
  private v=new T.Vector3()
  private tip=new T.Vector3()
  private sprayLight=new T.Color()
  private rainbow={value:0}
  private clock={value:0}
  private shade:T.Mesh[]=[]
  private flames:Flames['extra']=[]
  constructor(s:Crossing,pl:Pipeline,tier:Tier,fx:{fl:Flames;pt:Particles},vm:ViewModel,variant:number){
    this.sim=s;this.pl=pl;this.tier=tier;this.fx=fx;this.vm=vm;this.variant=variant
    this.scene.fog=new T.FogExp2(0x55566a,.012)
    this.cam.add(vm.root);this.scene.add(this.sky,this.cam,this.trail.m)
    this.resize()
  }
  *build(){
    const S=this.scene,b=new Builder()
    const shadow=new T.ShaderMaterial({transparent:true,depthWrite:false,
      vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v;void main(){float a=dot(v,v);gl_FragColor=vec4(.006,.01,.015,.7*exp(-a*4.)+.15*exp(-a*12.));}'})
    this.own.push(shadow)
    for(const [j,id] of crew.entries()){
      const contact=new T.Mesh(new T.PlaneGeometry(1.56,1.03).rotateX(-Math.PI/2),shadow)
      S.add(contact);this.shade.push(contact)
      const p=new Person(id,true,true),q=stops[posts[j]]
      const gear=new Builder(),[x,y,z]=[[.18,1.655,0],[.05,.931,.01],[-.16,1.556,-.02]][j]
      gear.sphere('yellow',x,y-.017,z,.151,[1,.71,1.06])
      gear.cyl('yellow',x,y-.061,z+.023,.175,.161,.022,16)
      gear.cyl('markW',x,y-.038,z,.154,.154,.027,16)
      p.g.add(gear.build())
      p.g.position.set(q.x,0,q.z);this.npc.push(p);S.add(p.g)
    }
    const deck=patch(mat('steel').clone(),{key:'wet-deck',mapF:deckPaint})
    const cargo=[0x415767,0x814c40,0x926146,0x777264,0x47615c,0x626970].map(color=>{
      const panel=patch(mat('doorp').clone(),{key:'container',mapF:patina})
      panel.color.setHex(color);return panel
    })
    this.own.push(deck,...cargo)
    // 船身中段保持可走的甲板寬度。船頭收尖，外板向水線內縮。
    const section=[[-94,10.1],[-90,11],[-5,11],[2,10.8],[5,9.6],[8,7.2],[10,4.6],[11.6,.1]]
    for(let i=1;i<section.length;i++){
      const [z,w]=section[i-1],[v,d]=section[i]
      const strip=(key:string,y:number,h:number,a:number,c:number)=>{
        const geo=new T.BufferGeometry()
        geo.setAttribute('position',new T.Float32BufferAttribute([5+w*a,y,z,5+w*c,h,z,5+d*c,h,v,5+d*a,y,v],3))
        geo.setIndex(key==='deck'||a>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]);geo.computeVertexNormals()
        b.geo(key,geo);geo.dispose()
      }
      strip('deck',0,0,-1,1)
      for(const s of sides){
        strip('paintB',-.72,-4.6,s,.91*s)
        strip('markW',-.35,-.72,s,s)
        strip('metalD',0,-.35,s,s)
      }
    }
    for(const s of sides){
      for(const y of [.48,1.04])b.tube('alu',section.slice(2).map(([z,w])=>[5+s*w,y,z]),.033,18,6)
      for(const [z,w] of section.slice(3))b.cyl('metal',5+s*w,0,z,.041,.04,1.05,6)
      for(const y of [.21,.42])b.tube('steel',[[10.6+s*.1,0,-85],[10.6+s*.1,y,-83],[10.6+s*.1,y,-37],[10.6+s*.1,0,-35]],.082,20,7)
      b.tube('canvas',[[5+s*10.8,.9,2],[5+s*10,.36,4],[5+s*7.2,.85,8]],.051,12,5)
    }
    b.box('concrete',-27,-5,-38,22,5,148)
    b.box('steel',-11,-.21,0,10.1,.21,2.73)
    for(const s of sides){
      b.push(-11,0,s*1.29,Math.PI/2);rails(b,0,0,10);b.pop()
      b.box('yellow',-11,.003,s*1.12,10,.006,.083)
      for(let j=0;j<7;j++)b.box('metalD',-15.5+j*1.48,-3.52,s*1.28,.13,3.44,.12)
      for(let j=0;j<3;j++){
        const x=[0,6,13][j]+s*1.35
        b.box('yellow',x,.003,[-20,-64,-57][j],.08,.006,[33,38,58][j])
      }
    }
    for(const [x,z,d] of [[-5.81,-47,89],[15.81,-60,55],[15.81,-11,24]])rails(b,x,z,d)
    for(const i of [0,3,7,8]){
      const q=stops[i]
      wheel(b,q.x,q.z,i===8?Math.PI:-1.57)
    }
    for(const [i,x,z] of [[0,-1.36,-1.82],[3,4.61,-43.58],[7,11.58,-84.68]]){
      const arm=new Builder()
      arm.box('yellow',1.4,0,0,2.87,.17,.11)
      for(let j=0;j<6;j++)arm.box('black',.25+j*.47,-.007,0,.21,.184,.128)
      arm.box('taill',2.75,.18,0,.14,.085,.085)
      const gate=arm.build()
      gate.position.set(x,.96,z);this.gates.set(i,gate);S.add(gate)
      b.cyl('metalD',x,0,z,.105,.105,1.26,8)
    }
    // 港側的絞盤、纜索和舷梯工作燈，在上船前框住通往火場的缺口。
    for(const side of sides){
      b.cyl('metalD',-5,0,side*2,.39,.33,.74,10)
      b.cyl('steel',-5,.72,side*2,.48,.48,.1,12)
      b.tube('canvas',[[-5,.62,side*2],[-9,.31,side*3],[-17,.55,side*4]],.076,10,6)
      b.cyl('yellow',-5.78,0,side*1.68,.09,.07,3.1,8)
      b.box('headl',-5.86,2.79,side*1.68,.15,.2,.4)
    }
    b.box('white',6,0,3.31,14,3.86,2.69,.14)
    b.box('blue',6,3.81,3.31,14.43,.18,3)
    for(let j=0;j<8;j++){
      b.cyl('metalD',j*1.65,1.98,1.98,.39,.39,.12,14,-Math.PI/2)
      b.cyl(j%3?'glass':'paperL',j*1.65,1.98,1.88,.31,.31,.05,14,-Math.PI/2)
    }
    b.cyl('white',3,3.91,3,.28,.09,7.34,10)
    for(const y of [7,9])b.box('white',3,y,3,4.7,.11,.11)
    b.box('taill',3,11.25,3,.21,.21,.21)
    for(const s of sides)b.tube('metalD',[[3,10.51,3],[3+2*s,7,3],[3+5*s,4,3]],.033,6,4)
    yield
    for(const z of [-32,-24]){
      b.tube('yellow',[[15,0,z],[15,3.2,z],[15.5,3.8,z],[18.5,4,z]],.135,10,8)
      const rope=new Builder()
      rope.cyl('metalD',18,-1,z,.029,.029,1)
      this.cables.add(rope.build())
      b.box('metalD',15,0,z,.59,.36,.62)
    }
    for(let i=0;i<4;i++){crane(b,-24,-4-27*i,.89+i*.14,.88+rand(i)*.42);yield}
    // 船橋、雷達桅、煙囪，舷邊有通風管、工作燈和救生圈。
    b.box('white',5,0,-91,19,5.6,4.6,.17)
    b.box('white',5,5.55,-91,21,2.19,5.8,.12)
    b.box('blue',5,7.69,-91,21.25,.25,6)
    for(let j=-7;j<=7;j++){
      b.box('glass',5+1.29*j,6.17,-88.05,1.11,1.09,.11)
      b.box('metalD',5+1.29*j,2.71,-88.62,.72,.76,.18)
    }
    b.cyl('white',6,7.9,-91,.19,.08,6);b.box('white',6,12,-91,4,.17,.2)
    b.cyl('red',1,7.85,-91,1.04,.91,3);b.cyl('metalD',1,10.84,-91,.91,.9,.72)
    for(let i=0;i<11;i++){
      const z=-5-i*7.75
      b.cyl('metalD',11.24,0,z,.066,.05,3.7,7)
      b.box('lampOn',11.36,3.47,z,.32,.17,.39)
      if(i%2)b.geo('orange',new T.TorusGeometry(.34,.094,6,20),15.66,.68,z,Math.PI/2)
      b.cyl('steel',11.2,0,z-.56,.31,.31,.84,12)
      for(const y of [.13,.68])b.cyl('red',11.2,y,z-.56,.327,.327,.058,12)
    }
    for(const [row,x] of [-3,3,9].entries()){
      for(let i=0;i<6;i++){
        const z=i<3?-9.6-12*i:-49.2-12.03*(i-3)
        const n=13*i+row*7+this.variant
        for(let k=0;k<(rand(n)>.46?2:1);k++)container(b,x,z,k,n+k*4)
        yield
      }
    }
    for(let i=0;i<7;i++){
      const z=-7-11*i
      b.push(38+rand(i)*6,0,z,.12*i)
      b.box('concrete',38,-5,0,40,5,17)
      b.box('facade_tile',33,0,0,17,6+rand(i)*13,16)
      b.pop()
    }
    S.add(yield* b.parts({map:k=>k==='deck'?deck:k.startsWith('cargo')?cargo[+k.slice(5)]:mat(k)}))
    this.boat=launch(false);this.cables.position.y=4;S.add(this.boat,this.cables)
    for(const side of sides){
      const o=launch(true);o.scale.setScalar(1.62)
      o.rotation.y=Math.PI/2-side*.34;o.position.set(26,sea,-28+side*14)
      const bulb=new T.MeshBasicMaterial()
      const flash=new T.Mesh(new T.SphereGeometry(.19,10,6),bulb)
      flash.position.set(0,3.91,.61);o.add(flash)
      this.strobes.push(bulb);this.own.push(bulb)
      const spot=new T.SpotLight(0xffeed1,370,44,.31,.68,1.4)
      spot.position.set(0,2.49,-.77);o.add(spot)
      spot.target.position.set(12,1,-28+side*4);S.add(spot.target)
      this.fleet.push(o);S.add(o);yield
    }
    const water=patch(mat('steel').clone(),{key:'harbor-sea',headV:'\nuniform float tide;\n',u:{tide:this.clock},
      extraV:'transformed.y+=.13*sin(position.x*.62+tide+position.z*.33)+.092*sin(position.z*.79-tide*1.51);',mapF:waves})
    const ocean=new T.PlaneGeometry(245,320,100,113).rotateX(-Math.PI/2)
    const uv=ocean.attributes.uv
    for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*53,uv.getY(j)*69)
    const bay=new T.Mesh(ocean,water);bay.position.set(0,sea,-42);S.add(bay)
    this.own.push(water)
    this.arch()
  }
  private arch(){
    // 扇面固定在水槍前方。角度決定水絲方向，沿半徑向外流動，中央保持透視。
    const mist=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      uniforms:{strength:this.fan,tide:this.clock,noiseMap:W.uNoise},
      vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 v;uniform float strength,tide;uniform sampler2D noiseMap;
        void main(){
          if(strength<.01)discard;
          vec2 p=(v-vec2(.56,.16))*vec2(1.77,1.);
          float a=atan(p.x,p.y),r=length(p);
          float n=texture2D(noiseMap,vec2(a*.64,r*.32-tide*.83)).g;
          float fine=texture2D(noiseMap,vec2(a*3.,r*.48-tide*1.7)).r;
          float edge=r+.095*n;
          float mask=smoothstep(.06,.19,r)*(1.-smoothstep(.71,.83,edge))*(1.-smoothstep(.94,1.32,abs(a)));
          float rim=smoothstep(.53,.72,edge);
          gl_FragColor=vec4(vec3(.56,.85,1.1),mask*strength*(.1+.55*n*fine+.35*rim));
        }`})
    const screen=new T.Mesh(new T.PlaneGeometry(3.75,2.13),mist)
    screen.position.z=-1.84;screen.renderOrder=4;this.cam.add(screen);this.own.push(mist)
    // 水砲和飛沫共用拋物線，只有水柱外圍的薄霧帶一點色散。
    for(const [j,origin] of this.origins.entries()){
      const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
        uniforms:{origin:{value:origin},sideZ:{value:j?3:-3},phase:{value:j},pressure:this.pressure,
          strength:this.rainbow,tide:this.clock,noiseMap:W.uNoise},
        vertexShader:`uniform vec3 origin;uniform float phase,tide,sideZ,pressure;varying vec2 v;
          void main(){
            float a=uv.x*pressure;
            vec3 p=mix(origin,vec3(12.,origin.y+2.+sin(tide*2.+phase),-28.+sideZ),a);
            p.y+=43.*a*(1.-a)+(uv.y-.5)*(.57+a*1.56);
            v=vec2(a,uv.y*2.-1.);
            gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
          }`,
        fragmentShader:`varying vec2 v;uniform float strength,tide,pressure;uniform sampler2D noiseMap;
          void main(){
            float n=texture2D(noiseMap,vec2(v.x*3.-tide*2.,v.y*.35)).r;
            float d=abs(v.y+.16*(n-.5));
            vec3 light=mix(vec3(.71,.93,1.2),vec3(1.42,.91,.53),smoothstep(.56,.98,v.x));
            vec3 tint=.12*strength*(1.+cos(6.*d+vec3(0.,2.,4.)));
            gl_FragColor=vec4(light*exp(-d*d*13.)+(.23+tint)*n,pressure*(1.-smoothstep(.54,1.,d))*(.55+n*.58));
          }`})
      m.forceSinglePass=true
      const jet=new T.Mesh(new T.PlaneGeometry(1,1,48,1),m)
      jet.frustumCulled=false;jet.renderOrder=3
      this.scene.add(jet);this.own.push(m)
    }
  }
  resize(){this.cam.aspect=view.w/view.h;this.cam.updateProjectionMatrix();this.pose()}
  setTier(t:Tier){this.tier=t}
  pose(){
    const s=this.sim,c=this.cam,p=s.p,f=s.finale
    if(!f){
      c.position.set(p.x,1.56,p.z)
      c.rotation.set(p.pitch+.043*s.kick,p.yaw,0,'YXZ')
    }else{
      const turn=ease(f/3.4),out=ease((f-2)/9)
      const sweep=Math.sin(turn*Math.PI)
      c.position.set(p.x+(33-p.x)*turn+13*out,1.56+1.1*turn+2.8*out+2.4*sweep,
        p.z+(-28-p.z)*turn+7.5*sweep+1.2*out)
      c.lookAt(18+turn*1.1,.82-.82*turn+2.44*out,-28)
    }
    c.updateMatrixWorld()
  }
  private spray(t:number){
    const s=this.sim,pt=this.fx.pt,tip=this.vm.tip.getWorldPosition(this.tip)
    const fan=s.fan,yaw=s.p.yaw,sn=Math.sin(yaw),cs=Math.cos(yaw)
    for(let j=0;j<95;j++){
      const a=(j*.618+t*(2.6+.37*rand(j)))%1
      const u=(j*.75488%1-.5)*3.8*fan,v=rand(j*7)
      const dx=cs*u-sn*3.38,dz=-sn*u-cs*3.38
      const x=tip.x+a*dx,z=tip.z+a*dz
      const y=tip.y+a*(.22+fan*(v*2.1-.49)-a*.92)
      pt.put(K.streak,x,y,z,.019+.018*v,dx*.04,(.2+fan*v*2-1.8*a)*.04,dz*.04,1.12,1.89,2.5,.78-.49*fan)
      if(fan>.05 && j<64){
        const f=.5+.45*a
        pt.put(K.puff,tip.x+dx*f,y+.26,tip.z+dz*f,.56+v*.68,j+t*.58,v,0,1.17,1.65,1.9,
          fan*(.06+.14*Math.abs(u))*Math.sin(a*Math.PI))
      }
    }
  }
  private jets(t:number){
    const pt=this.fx.pt,force=ease((this.sim.finale-.85)/2)
    for(const [j,o] of this.fleet.entries()){
      const side=j?1:-1
      this.v.set(0,2.2,-2.28).applyQuaternion(o.quaternion).multiplyScalar(1.62).add(o.position)
      this.pressure.value=force;this.origins[j].copy(this.v)
      for(let k=0;k<105;k++){
        const u=(t*.58+k/105)%1,r=rand(k+j),a=u*force
        const dx=12-this.v.x,dz=-28+side*3-this.v.z
        const x=this.v.x+a*dx+(r-.5)*a*1.3,y=this.v.y+43*a*(1-a)+2*a+Math.sin(2*t+j)*a
        const z=this.v.z+a*dz+Math.sin(23*k)*a
        pt.put(K.streak,x,y,z,.13+.15*r,dx*.035,(45-86*a)*.035,dz*.035,1.68,2.02,2.45,.79*force)
        if(k%2===0)pt.put(K.puff,x+a*r,y-a*r*2,z-a*r,.65+2.8*a,k+t,r,0,1.58,1.88,2.15,.35*force)
      }
    }
  }
  private fire(t:number){
    const {sim:s,fx:{fl,pt}}=this
    const end=1-ease((s.finale-2)/5)
    // 保留貨櫃的額度。低階每對火點交替取左右，避免只剩同一側。
    const low=this.tier.flames<80
    for(let lane=0;lane<2;lane++){
      const [x,z,len]=lanes[lane]
      for(let j=0;j<34;j++){
        const seed=rand(j+this.variant+lane*43),v=z-len*(j*.029+.016*seed)
        const cold=s.cooled(lane,v),sign=j%2?1:-1
        const u=x+sign*(.14+.98*seed+cold*(1.21-.9*seed))
        const gust=Math.sin(t*3+j*.7+lane)*.24
        const k=(1-.85*cold)*end
        if(k<=0)continue
        const h=(1.35+seed*2.02+gust+lane*.57)*k
        const q=this.flames[lane*34+j]??={x:u,y:-.12,z:v,h,k,w:1,seed}
        q.x=u;q.h=h;q.w=.26+.57*h;q.k=k;q.lean=.1+gust*(lane+.44)
        if(low ? j%4===0 || j%4===3 : j!==16 || this.tier.flames>=82)fl.extra.push(q)
        const a=(seed+t*(.25+.09*seed))%1
        if(j%2===0 || cold>.3){
          const steam=cold*(1-a)
          pt.put(K.puff,u+a*1.4,.51+a*5.6,v,1+a*2.82,seed*5+t*.37,seed,0,
            .18+steam*1.85,.15+steam*1.99,.15+steam*2.16,end*(1-a)*(.52+.17*cold))
        }
        if(cold<.35)pt.put(K.dot,u+a*.8,a*(4.52+seed),v,.057,0,0,0,6,1.72,.2,k*(1-a))
      }
    }
    // 高處未熄的貨櫃，從外側甲板看得到。消防船打中後，煙會被風吹散。
    for(let j=0;j<14;j++){
      const seed=rand(j*3),a=(t*.16+seed)%1,z=-28+(j-7)*.75
      const q=this.flames[68+j]??={x:9.3,y:2.43,z,h:1,k:1,w:2.8,seed}
      q.h=(4+seed*3.3)*end;q.k=end;q.lean=.25
      if(end && (!low || j%2===0))fl.extra.push(q)
      pt.put(K.puff,9.2+a*5,4+a*11,z,3.4+a*6,j+.2*t,a,0,.23,.22,.22,(1-a)*.64*end)
    }
  }
  private people(dt:number,t:number){
    const {sim:s,boat}=this,f=s.finale
    for(const [i,o] of this.gates)o.rotation.z=1.54*ease(s.open(i))
    const hoist=1.46*(1-ease(s.open(8)))
    // 三人都踏穩後才下放，吊索收起後再駛離船側。
    const afloat=ease((f-1.88)/2.15)
    boat.position.set(18+ease((f-4.1)/6.4)*11,hoist-.54+(sea+.54)*afloat+.09*afloat*Math.sin(t*1.9),-28)
    this.cables.scale.y=(3.04-boat.position.y)*(1-ease((f-3.93)/1.17))+.002
    boat.rotation.z=afloat*.026*Math.sin(t*1.7)
    for(const [j,p] of this.npc.entries()){
      const q=p.g.position
      if(f){
        const a=ease((f-j*.27)/1.3)
        const start=14-j*.69
        q.set(start+(boat.position.x-start)*a,boat.position.y+.57+Math.sin(a*Math.PI)*.49,-28+(j-1)*1.05)
        p.g.rotation.y=1.45+(1-j)*.22+ease((f-3-j*.48)/2.5)*2.92;p.hi=1
      }else if(s.n>posts[j]){
        const ahead=this.npc[j-1]?.g.position??s.p
        // 獲救時先讓出人行道，等水槍通過再跟在同伴身後。
        const side=s.n===posts[j]+1 && Math.abs(s.p.z-stops[posts[j]].z)<2.8
        const dx=(side?stops[posts[j]].x-1.15:ahead.x)-q.x,dz=(side?stops[posts[j]].z:ahead.z)-q.z,d=Math.hypot(dx,dz)
        const step=Math.max(0,Math.min(dt*1.63,d-(side?0:j?.91:1.51)))
        if(d>.01){q.x+=step*dx/d;q.z+=step*dz/d;p.g.rotation.y=Math.atan2(dx,dz)}
        q.y=step?.037*Math.abs(Math.sin(t*7+j)):0
      }else if(posts[j]===s.n){
        p.g.rotation.y=Math.atan2(s.p.x-q.x,s.p.z-q.z)
        if(Math.sin(t*2)>0)p.hi=.65
      }
      this.shade[j].position.set(q.x,f?boat.position.y+.554:.016,q.z)
      p.update(dt)
    }
  }
  frame(dt:number,_time:number){
    const {sim:s,cam:c,fx:{fl,pt}}=this,t=s.t+s.finale
    const clear=ease(s.finale/6),rain=(1-clear)*(.42+this.variant*.045)
    this.clock.value=t;this.rainbow.value=ease((s.finale-2)/3)
    W.uIn.value=0;W.uTime.value=t;W.uRain.value=.57+rain*.35
    W.uAmbO.value.setRGB(.17+.04*clear,.205+.04*clear,.32)
    this.sky.position.copy(c.position)
    this.pl.comp.uniforms.uExp.value=.89
    this.pl.comp.uniforms.uMask.value=s.finale?0:.76
    this.pl.comp.uniforms.uWetV.value=s.finale?0:s.fan*(.58+.27*Math.sin(s.stride*3)**2)
    this.fan.value=s.finale?0:s.fan
    const P=PL.uPL.value,C=PL.uPC.value
    for(let j=0;j<2;j++){
      const [x,z,len]=lanes[j],v=Math.max(z-len,Math.min(z,s.p.z-3))
      P[j].set(x,1.65,v,.16)
      const glow=(1-s.cooled(j,v)*.7)*(4.5+Math.sin(11*t+j))
      C[j].setRGB(glow,.32*glow,.07*glow)
    }
    P[2].set(10,4,-28,.085);C[2].setRGB(6-5*clear,1.9,1.1)
    P[3].set(c.position.x,2.75,c.position.z,.28);C[3].setRGB(.78,.86,1.08)
    if(s.finale)this.pose()
    this.vm.root.visible=!s.finale
    this.vm.update(dt,{pose:'hose',flow:s.mist?1:0,fog:s.mist,vx:0,bob:Math.sin(s.stride*5),look:[0,0],size:1,breath:0,low:0})
    this.people(dt,t)
    for(const [j,o] of this.fleet.entries()){
      const pulse=Math.pow(Math.max(0,Math.sin(t*9+j*Math.PI)),4)
      const color=this.strobes[j].color.setHex(j?0xff261c:0x3075ff).multiplyScalar(.24+pulse*14)
      if(s.finale || s.segment===2){
        P[j].set(o.position.x,1.5,o.position.z,.055)
        C[j].copy(color)
      }
      o.position.y=sea+.12*Math.sin(t*1.67+j*2)
      o.rotation.z=.043*Math.sin(t*1.53+j)
    }
    pt.begin();fl.extra.length=0
    if(s.finale){
      this.jets(t)
      const wake=ease((s.finale-4.1)/1.2)*(1-ease((s.finale-9)/2.8))
      if(wake)for(let j=0;j<36;j++){
        const u=(t*.91+j*.618)%1
        pt.put(K.puff,this.boat.position.x-1.05-u*3.1,sea+.15,-28+(j%2?1:-1)*(2.14+rand(j)*.9+u),
          .52+u,j+t,rand(j),0,1.21,1.64,1.84,wake*(1-u)*.59)
      }
    }
    else if(s.fan>.03)this.spray(t)
    this.fire(t)
    if(rain)for(let j=0;j<88;j++){
      const a=(t*1.6+j*.693)%1
      pt.put(K.streak,c.position.x+(j*.754%1-.5)*16+a,6-7*a,c.position.z+(j*.616%1-.5)*16,
        .013,.09,-.64,0,1.43,1.6,1.78,rain*.61)
    }
    c.getWorldDirection(this.v);fl.update(null,c.position,this.v,this.tier.flames);pt.end()
    const lamp=this.pl.smoke.uniforms.uLamp,prev=lamp.value
    // 戶外沒有室內煙層的散射光。讓水滴吃到探照燈與火光，離場還原。
    const sky=(pt.mesh.material as T.ShaderMaterial).uniforms.uSky
    const dim=sky.value
    sky.value=this.sprayLight.setRGB(.79,.86,.98)
    lamp.value=0
    try{this.pl.render(this.scene,c)}finally{lamp.value=prev;sky.value=dim}
  }
  dispose(){
    this.cam.remove(this.vm.root);this.vm.root.visible=true;this.trail.dispose()
    this.fx.fl.extra.length=0;W.uAmbO.value.copy(AMB);W.uRain.value=0
    for(const col of PL.uPC.value)col.setRGB(0,0,0)
    for(const p of this.npc)p.dispose()
    this.scene.traverse(o=>{if(o instanceof T.Mesh&&!o.userData.keep)o.geometry.dispose()})
    for(const m of this.own)m.dispose()
    this.sky.material.dispose();this.scene.clear()
  }
}
