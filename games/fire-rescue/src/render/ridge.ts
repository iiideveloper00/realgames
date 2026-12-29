import * as THREE from 'three'
import { Builder } from './geo.ts'
import { mat,patch,AMB,PL,W } from './mats.ts'
import { Person } from './people.ts'
import { hills } from './places.ts'
import { Truck,strobe } from './truck.ts'
import { K,type Flames,type Particles } from './fx.ts'
import type { Pipeline } from './pipeline.ts'
import type { Tier } from '../quality.ts'
import { N,X,type RidgeSim,type Point } from '../sim/ridge.ts'
import { view } from '../game/screen.ts'

const ease=(x:number)=>x<0?0:x>1?1:x*x*(3-2*x)
const hash=(i:number)=>Math.sin(i*354.7+13.7)*.5+.5
// 村道是整平的台地，山脊與谷地連成一張網格。投影、刀口和火都取同一高度。
export function ground(x:number,z:number){
  const edge=ease((Math.abs(x)-12)/8), road=ease((z-6)/2.4)*(1-edge)
  return (1-road)*(-.175*z+.25*Math.sin(x*.49+z*.3)+.14*Math.cos(x*.81-z*.6)+
    edge*(2.3+1.4*Math.cos(x*.44+z*.2))+ease((-z-13)/15)*(4+2.7*Math.sin(x*.27)+1.6*Math.cos(x*.53+z*.4)))-1.35*road
}
// 枝梢各自成叢，外側有垂枝，林下用低矮灌木填空。沿用原有鏤空葉片。
function scrub(b:Builder,leaf:THREE.PlaneGeometry,x:number,z:number,h:number,r:number,rand:()=>number){
  const y=ground(x,z)-.2,lean=(rand()-.5)*r*.7
  b.tube('bark',[[x,y,z],[x+lean*.23,y+h*.49,z],[x+lean,y+h,z]],.028+h*.017,4,5)
  for(let j=0;j<5;j++){
    const a=j*2.4+rand(),d=j?r*(.38+rand()*.59):0
    const u=x+lean+Math.cos(a)*d,v=z+Math.sin(a)*d,t=y+h+(j?rand()-.73:.4)*r
    if(j)b.tube('bark',[[x+lean*.23,y+h*.49,z],[(x+u)*.5,t-.44,(z+v)*.5],[u,t,v]],.018+h*.005,3,4)
    const size=r*(.77+rand()*.54)
    for(let i=0;i<(h>2?4:2);i++){
      const angle=a+i*1.88
      b.geo('leafc',leaf,u+.28*size*Math.sin(angle),t+size*(rand()-.5)*.48,v+.28*size*Math.cos(angle),
        angle,-rand()*1.35,rand()*3,[size*(1+rand()*.55),size*(.7+rand()*.43),1],true)
    }
  }
}
function lodge(b:Builder,x:number,z:number,yaw:number,scale:number,index:number){
  b.push(x,-1.35,z,yaw,0,0,scale)
  b.box('rockw',0,-.63,0,4.84,.98,3.68,.04)
  b.box(index%3===1?'concrete':'plank',0,.32,0,4.6,2.48,3.5,.025)
  for(const side of [-1,1]){
    b.push(0,3.84,0,0,side*.48)
    b.box('veneer',0,-.15,side*1.24,5.34,.16,2.6,.02)
    b.box('steel',0,0,side*1.24,5.39,.13,2.59,.024)
    for(const dx of [-2.67,2.67])b.box('metalD',dx,-.17,side*1.24,.105,.34,2.66)
    for(const dx of [-2,-1,0,1,2])b.box('bark',dx,-.29,side*2.18,.12,.18,.82)
    for(let j=-6;j<=6;j++)b.box('metalD',j*.425,.13,side*1.24,.033,.054,2.55,.008)
    b.pop()
    b.box('veneer',0,2.61,side*2.2,5.4,.15,.13)
    b.box('metalD',0,2.58,side*2.31,5.42,.1,.11)
    for(let j=0;j<10;j++)b.box('plank',side*2.28,2.78+j*.106,0,.055,.12,Math.min(3.5,4.06-j*.4))
    b.box('metalD',side*2.31,1.05,0,.08,1.03,1.38)
    b.box('glassB',side*2.36,1.11,0,.04,.91,1.25)
    b.box('veneer',side*2.39,1.1,0,.04,.94,.06)
    for(const q of [-1,1])b.box('veneer',q*2.26,.32,side*1.75,.15,2.55,.16)
    for(const q of [-1.36,1.36]){
      b.box('metalD',q,.97,side*1.77,1.15,1.17,.12)
      b.box(index%2 && q<0?'glassB':'paperL',q,1.03,side*1.84,1.03,1.03,.03)
      b.box('veneer',q,1.49,side*1.87,1.06,.07,.05)
      b.box('veneer',q,1,side*1.87,.07,1.12,.05)
      b.box('concrete',q,.94,side*1.85,1.23,.08,.25)
    }
  }
  b.box('metalD',0,.32,1.79,1.06,2.12,.12)
  b.box(index%2?'doorp':'veneer',0,.32,1.86,.91,2,.06)
  b.box('glassB',0,1.51,1.9,.59,.58,.035)
  b.box('alu',.34,1.2,1.94,.06,.19,.055)
  b.cyl('metalD',-2.24,.07,1.93,.054,.054,2.54,7)
  for(const x of [-1.96,1.82]){
    b.cyl('fabricR',x,0,2.09,.17,.24,.37,9)
    for(let j=0;j<6;j++)b.sphere('foliage',x+.16*Math.cos(j),.39+.06*j,2.09+.16*Math.sin(j),.15,[1,1.45,.84],5,3)
  }
  if(index%2===0){
    // 靠屋脊的水塔座，環形加強筋和出水管。
    b.box('metalD',-1.29,3.62,-.57,1.41,.38,1.26)
    b.cyl('steel',-1.29,4,-.57,.56,.56,1.29,16)
    for(const y of [4,4.32,4.96,5.26])b.cyl('alu',-1.29,y,-.57,.586,.586,.049,16)
    b.cyl('alu',-1.29,5.3,-.57,.56,.27,.13,16)
    b.tube('metal',[[-1.8,4.18,-.57],[-2.43,4.14,-.57],[-2.43,2.4,-.57]],.038,6,5)
  }
  if(!index || index===4){
    for(const q of [-1.6,1.6])b.cyl('metalD',q,0,3.08,.035,.035,2.12,6)
    b.box('metalD',0,2,3.08,3.21,.035,.035)
    for(let j=0;j<4;j++){
      const len=.57+.38*hash(j+index)
      b.push(j*.7-1.05,2,3.08,0,.09+.18*hash(j))
      b.box(['fabric','fabricW','fabricR','fabricW'][j],0,-len,0,.54,len,.045)
      b.pop()
    }
  }
  for(let i=0;i<3;i++)b.box('rockw',0,i*.11,2.38-i*.21,1.5,.115,.44)
  b.box('rockw',1.44,3.12,-.7,.46,1.27,.46,.03)
  b.box('metalD',1.44,4.39,-.7,.6,.12,.61,.025)
  b.box('metalD',0,3.9,0,5.5,.16,.29,.05)
  b.cyl('bark',2.775,3.96,0,.08,.08,5.55,8,0,Math.PI/2)
  b.pop()
}
function tractor(){
  const b=new Builder()
  for(const side of [-1,1]){
    const z=side*.82
    b.box('rubber',0,.05,z,3.02,.78,.56,.21)
    for(let i=-6;i<=6;i++)b.box('metalD',i*.21,.82,z,.14,.056,.59,.01)
    for(let i=-2;i<=2;i++)b.cyl('paintY',i*.54,.43,z+side*.33,.26,.26,.09,12,-side*Math.PI/2)
    b.box('paintY',.66,.64,z,2.45,.15,.13)
    b.tube('alu',[[.32,1.2,z],[1,.92,z],[1.84,.55,z]],.06,5,6)
    for(const q of [-1.15,-.07])b.box('paintY',q,1.31,side*.63,.1,1.19,.1)
    b.box('headl',-.09,2.26,side*.46,.12,.09,.13)
  }
  b.box('paintY',0,.67,0,2.92,.73,1.38,.08)
  b.box('glassB',-.6,1.39,0,1.1,1.06,1.26,.045)
  b.box('paintY',-.58,2.45,0,1.52,.13,1.58,.04)
  b.cyl('metalD',.78,1.35,-.48,.08,.075,.91,10)
  b.box('amberl',-.88,2.58,0,.18,.16,.18)
  for(let j=-3;j<=3;j++)b.box('metalD',1.47,.86,j*.138,.04,.43,.066)
  b.push(1.9,0,0,0,0,.17).box('paintY',0,0,0,.18,1.17,2.83,.04)
  b.box('alu',.1,.02,0,.08,.2,2.87,.02)
  for(const k of [-1,1])b.box('paintY',.21,.05,k*1.36,.54,1.08,.1)
  return b.pop().build()
}
// 六列窄紋理，第一列是火頭，後面五列是清開的地帶。沿坡插值，邊緣以土壤噪聲打散。
const fields=`
uniform sampler2D uRows;
uniform vec2 uBlade;
float planned=20.;
float rowZ(vec4 v){return v.r*40.-20.;}
float cleared(vec2 p){
  float u=(p.x*2.+24.5)/49., d=20.;
  if(abs(p.x)>12.45)return d;
  for(int i=1;i<=5;i++){
    vec4 q=texture2D(uRows,vec2(u,(float(i)+.5)/6.));
    if(q.g>.42)d=min(d,abs(p.y-rowZ(q)));
    else if(q.g>.17)planned=min(planned,abs(p.y-rowZ(q)));
  }
  return d;
}
`
const soil=`{
vec2 p=vW.xz;
float u=(p.x*2.+24.5)/49.;
float ash=rowZ(texture2D(uRows,vec2(u,.5/6.)));
float dry=texture2D(uNoise,p*.037).g, grit=texture2D(uNoise,p*.54).r;
float cut=cleared(p),distPath=cut+.35*(grit-.5)+.16*(dry-.5);
float road=abs(p.y-9.35+.35*sin(.56*p.x))+.55*grit;
float path=1.-smoothstep(.58,.91,distPath);
float wheel=1.-smoothstep(.095,.165,abs(cut-.39));
float rib=abs(fract(4.3*p.x+.7*cut+.19*grit)-.5);
float tread=wheel*(.24+.34*(1.-smoothstep(.12,.3,rib)));
float straw=smoothstep(.21,.71,dry+.12*sin(p.x*.68+p.y*.49));
diffuseColor.rgb*=mix(vec3(.47,.65,.28),vec3(1.72,1.28,.58),straw)*(.67+.55*grit);
gLight*=.78+.34*max(0.,dot(normalize(vWN),vec3(-.63,.72,.28)));
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.14,.049,.021),vec3(.48,.236,.088),dry)*(.49+grit)*(1.-tread),path);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.18,.14,.105)*(.55+grit),1.-smoothstep(1.16,1.66,road));
float chalk=(1.-smoothstep(.065,.13,planned))*smoothstep(.2,.28,fract(p.x*1.3));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.69,.21),chalk);
gLight+=vec3(.6,.44,.16)*chalk;
float zone=(1.-smoothstep(11.8,14.,abs(p.x)))*smoothstep(-17.,-13.,p.y);
float burnt=zone*(1.-smoothstep(ash-.65,ash+.22,p.y+.54*(grit-.5)))*(1.-path);
float dust=smoothstep(.4,.78,dry*.51+grit*.49);
gChar=burnt*(.95-.48*dust);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.17,.145)*(.38+grit),burnt);
gEmb+=vec3(1.45,.19,.025)*burnt*smoothstep(.71,.85,grit)*(1.-smoothstep(.1,3.,ash-p.y))*(1.-uRain);
if(p.y>18.){vec2 q=vec2(abs(p.x)-.21,p.y-20.38);gLight*=1.-.72*uRain*(1.-smoothstep(.1,.58,length(q)));}
gLight*=1.-.66*(1.-smoothstep(.35,1.28,length((p-uBlade)*vec2(.5,.91))));
}`
export class RidgeView{
  sim:RidgeSim;scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(46,2,.12,210)
  persons=new Map<number,Person>();npc:Person[]=[]
  private tier:Tier;private pl:Pipeline;private fx:{fl:Flames;pt:Particles}
  private sky=hills([.25,.24,.091,.038])
  private rig=tractor()
  private fringe:number[][]=[]
  private truck?:Truck
  private own:THREE.Material[]=[]
  private sun={value:0}
  private rays?:THREE.Mesh
  private bytes=new Uint8Array(49*6*4)
  private rows=new THREE.DataTexture(this.bytes,49,6)
  private blade=new THREE.Vector2()
  // 每半公尺一個斷面，埋入坡面的兩腳及不等高的脊。只更新刀口新經過的區段。
  private banks=new THREE.BufferGeometry()
  private filled=-1
  private berms(){
    const pos=new THREE.BufferAttribute(new Float32Array(5*49*6*3),3)
    const indices:number[]=[],uv:number[]=[],normals:number[]=[]
    for(let j=0;j<5*49;j++)for(let k=0;k<6;k++){
      const a=j*6+k
      uv.push(j*.41,k*.18);normals.push(0,k%3===1?1:.8,(k%3-1)*.6)
      if(j%49===48 || k%3===2)continue
      if((Math.floor(j/49)+this.sim.variant)%2)indices.push(a,a+6,a+1,a+1,a+6,a+7)
      else indices.push(a,a+1,a+6,a+1,a+7,a+6)
    }
    this.banks.setAttribute('position',pos).setAttribute('normal',new THREE.Float32BufferAttribute(normals,3))
      .setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)).setIndex(indices)
    const dirt=patch(mat('ground').clone(),{key:'ridge-dirt',mapF:'diffuseColor.rgb*=vec3(1.27,.62,.29)*(.55+.82*texture2D(uNoise,vW.xz*1.63).r);'})
    this.own.push(dirt)
    const m=new THREE.Mesh(this.banks,dirt)
    m.frustumCulled=false;this.scene.add(m)
  }
  private fillBanks(){
    const g=this.sim,s=g.s,end=s.wave*49+Math.floor(s.blade),p=this.banks.attributes.position
    if(!p||this.filled===end)return
    const start=Math.min(this.filled+1,end)
    for(let j=start;j<=end;j++){
      const row=Math.floor(j/49),i=j%49,x=X(i)*((row+g.variant)%2?-1:1)
      const z=s.tracks[row][i]??g.stake(0)[1]
      for(let k=0;k<6;k++){
        const side=k<3?-1:1,crest=k%3===1
        const v=z+side*(.86+.32*(hash(j+side)-.5))+(k%3-1)*.41
        p.setXYZ(6*j+k,x,ground(x,v)+(crest?.12+.24*hash(j*7+k):-.09),v)
      }
    }
    this.filled=end;p.needsUpdate=true
    this.banks.setDrawRange(0,(end-s.wave)*24)
  }
  private vector=new THREE.Vector3()
  private breeze={value:0}
  private clock=-1
  private sparks:Flames['extra']=[]
  constructor(g:RidgeSim,pl:Pipeline,tier:Tier,fx:{fl:Flames;pt:Particles}){
    this.sim=g;this.pl=pl;this.tier=tier;this.fx=fx
    this.rows.minFilter=this.rows.magFilter=THREE.LinearFilter
    this.scene.fog=new THREE.Fog(0x635349,33,82)
    this.pose(0)
  }
  *build(){
    const S=this.scene,b=new Builder(),night=this.sim.night
    S.add(this.sky,this.rig)
    if(night){
      // 預先載入並交給 prime 一起暖身，晨光和居民在雨停前淡入。
      for(const [j,who] of (['uncle','aunt'] as const).entries()){
        const p=new Person(who,true,false,true)
        this.persons.set(j,p);S.add(p.g);p.g.visible=false
      }
      const shaft=new THREE.ShaderMaterial({
        uniforms:{sun:this.sun},depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,
        vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:`varying vec2 v;uniform float sun;void main(){
          float a=v.x+.38*v.y;
          float f=exp(-145.*(a-.58)*(a-.58))+.68*exp(-800.*(a-.76)*(a-.76))+.29*exp(-310.*(a-.88)*(a-.88));
          gl_FragColor=vec4(1.,.76,.39,sun*f*smoothstep(0.,.56,v.y)*(1.-smoothstep(.82,1.,v.y)));
        }`
      })
      this.own.push(shaft)
      this.rays=new THREE.Mesh(new THREE.PlaneGeometry(32,19),shaft)
      this.rays.position.set(-5,7.3,7);S.add(this.rays)
      const truck=this.truck=new Truck('pump',false,true,true)
      yield* truck.work(false,true);truck.g.position.set(-8,-1.35,9.85);truck.g.rotation.y=-.19;S.add(truck.g)
    }
    for(let i=0;i<2;i++){const p=new Person('ff');this.npc.push(p);S.add(p.g)}
    const shade:number[][]=[]
    const homes=night?[[.2,10.4,.12,.85],[5.2,10,-.21,.89],[10.4,10.5,.2,.9],[-2.6,15.2,.26,.82],[4,15.2,-.15,1]]:[[1.5,10.1,-.21,1.14]]
    for(const [i,[x,z,r,k]] of homes.entries()){lodge(b,x,z,r,k,i);shade.push([x,z,4*k,3.4*k]);yield}
    if(night)shade.push([-8,9.85,5.7,1.8])
    let seed=317+this.sim.variant
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    const leaf=new THREE.PlaneGeometry(1,1)
    for(let j=0;j<95;j++){
      const x=j<52?(j%2?-1:1)*(14.6+rand()*13):rand()*60-30,z=j<52?rand()*28-18:-16-rand()*23
      const h=2.1+rand()*4.8,r=h*(.3+rand()*.24)
      scrub(b,leaf,x,z,h,r,rand)
      if(j<52){
        const u=Math.sign(x)*(12.95+rand()*3.8)
        scrub(b,leaf,u,z,.66+rand()*.89,.68+rand()*.81,rand)
        if(Math.abs(u)<14 && z<6)this.fringe.push([u,ground(u,z)+.6,z])
      }
      shade.push([x-.4,z+.55,r*1.26,r*1.36])
      if(j%5===0)yield
    }
    // 林緣凹口和次生灌木沿山脊聚成群，主火線前保持淨空。
    for(let j=0;j<18;j++){
      const x=j*1.9-16+rand(),z=-17.5+1.6*Math.sin(.52*x)+rand()
      scrub(b,leaf,x,z,1.4+rand()*3.2,1.22+rand()*.76,rand)
      if(j%6===0)yield
    }
    leaf.dispose()
    const stone=new THREE.DodecahedronGeometry(1,0)
    for(let j=0;j<156;j++){
      const x=(j%2?-1:1)*(12.65+rand()*10),z=rand()*28-17,r=.17+rand()*.92
      b.geo('rockw',stone,x,ground(x,z)-.1,z,rand()*5,rand(),rand(),[r*1.36,r*.84,r])
    }
    stone.dispose()
    for(let i=-13;i<13;i++){
      if(i>-5 && i<6)continue
      b.cyl('bark',i,ground(i,7.65)-.18,7.65,.055,.047,.91,7)
      b.box('veneer',i+.5,ground(i,7.65)+.4,7.65,1,.14,.061)
    }
    const u={uRows:{value:this.rows},uBlade:{value:this.blade},uBreeze:this.breeze}
    const leaves=patch(mat('leafc').clone(),{u,key:'ridge-leaves',headF:fields,mapF:`
      {vec2 p=vW.xz;
      vec2 n=texture2D(uNoise,p*.12+vW.y*.06).rg;
      float dry=smoothstep(.48,.72,n.r);
      float heat=(1.-smoothstep(12.4,15.1,abs(p.x)))*smoothstep(-15.,-12.,p.y)
        *smoothstep(-.6,1.4,rowZ(texture2D(uRows,vec2((p.x*2.+24.5)/49.,.5/6.)))-p.y);
      diffuseColor.rgb*=mix(vec3(.54,.84,.87),vec3(1.78,.87,.42),dry)*(.68+.59*n.g);
      gChar=smoothstep(.18,.94,heat+.28*(n.r-.5));}
    `})
    this.own.push(leaves)
    S.add(yield* b.parts({map:name=>name==='leafc'?leaves:mat(name)}))
    this.berms()
    const plane=new THREE.PlaneGeometry(88,78,148,136).rotateX(-Math.PI/2).translate(0,0,-16)
    const p=plane.attributes.position,uv=plane.attributes.uv,colors=new Float32Array(p.count*3)
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i)
      p.setY(i,ground(x,z));uv.setXY(i,x/4.7+.13*Math.sin(z*.69),z/4.4+.17*Math.sin(x*.6+z*.27))
      const tone=.83+.18*Math.sin(x*.53+z*.28)+.1*rand()
      colors.fill(tone,i*3,i*3+3)
    }
    for(const [x,z,w,d] of shade){
      const ix=(x+44)*148/88,iz=(z+55)*136/78
      for(let j=Math.max(0,Math.floor(iz-2*d));j<=Math.min(136,iz+2*d);j++)
        for(let k=Math.max(0,Math.floor(ix-2*w));k<=Math.min(148,ix+2*w);k++){
          const i=j*149+k,a=1-.79*(1-ease(((p.getX(i)-x)/w)**2+((p.getZ(i)-z)/d)**2))
          colors.fill(colors[i*3]*a,i*3,i*3+3)
        }
    }
    plane.setAttribute('color',new THREE.BufferAttribute(colors,3));plane.computeVertexNormals()
    const land=patch(mat('ground').clone(),{u,key:'ridge',headF:fields,mapF:soil})
    land.vertexColors=true;this.own.push(land);S.add(new THREE.Mesh(plane,land));yield
    const grass=new Builder()
    for(let i=0;i<490;i++){
      const u=rand()*29-14.5,v=rand()*21-13,size=.18+rand()*.39
      for(let j=0;j<6;j++){
        const x=u+rand()*.48,z=v+rand()*.37,w=.043+rand()*.072
        grass.quad('grass',[x,ground(x,z)-.065,z],[w,0,.06-rand()*.12],[(rand()-.41)*.33,size*(.51+rand()*.58),0],1,[0,0,1,1])
      }
    }
    const reed=patch(mat('grass').clone(),{u,key:'reed',headF:fields,headV:'\nuniform float uBreeze;',
      extraV:'transformed.x+=(.5-uv.x)*.072*uv.y;transformed.x+=uv.y*uBreeze*(.18+.11*sin(position.z*3.+position.x));',
      mapF:`if(cleared(vW.xz)<.98)discard;
      diffuseColor.rgb*=mix(vec3(.86,.73,.53),vec3(4.8,2.62,1.49),smoothstep(.14,.72,vMapUv.y));
      if(abs(vW.x)<12.6 && vW.z<rowZ(texture2D(uRows,vec2((vW.x*2.+24.5)/49.,.5/6.)))){
        if(vMapUv.y>.29+.31*fract(vW.x*1.7))discard;
        diffuseColor.rgb=vec3(.032,.024,.021);
      }`})
    this.own.push(reed);S.add(grass.build({map:()=>reed}))
  }
  private pose(t:number){
    const g=this.sim,c=this.cam,f=ease(g.s.dawn/(g.night?10:4)),kick=g.pulse*.07+g.landing*.14
    c.aspect=view.w/view.h;c.fov=46+Math.max(0,1.68-c.aspect)*28
    if(g.night && g.s.dawn){
      // 先拉遠看整村，再從前排屋舍外側移向相擁的兩人。
      const rise=ease(g.s.dawn/4.1),close=ease((g.s.dawn-5)/5.5)
      c.position.set(-6*rise+4.25*close,15-4.6*rise-8.78*close,29+6*rise-8.65*close)
      c.lookAt(-.35*rise,.6-.47*rise-.35*close,1+10.5*rise+4*close)
    }else{
      c.position.set(f*7,15-10*f+kick*Math.sin(t*37),29-6*f)
      c.lookAt(0,.6+1.55*f,1+f*4)
    }
    c.updateProjectionMatrix();c.updateMatrixWorld()
  }
  project([x,z]:Point):Point{
    const p=this.vector.set(x,ground(x,z)+.08,z).project(this.cam)
    return [(1+p.x)*view.w/2,(1-p.y)*view.h/2]
  }
  pick(x:number,y:number):Point{
    const o=this.cam.position,d=this.vector.set(x*2/view.w-1,1-y*2/view.h,.5).unproject(this.cam).sub(o).normalize()
    let a=8,b=55
    for(let i=0;i<13;i++){
      const m=(a+b)/2
      if(o.y+d.y*m>ground(o.x+d.x*m,o.z+d.z*m))a=m;else b=m
    }
    return [o.x+d.x*b,o.z+d.z*b]
  }
  private terrain(){
    const {sim:g,bytes:b}=this,s=g.s
    this.fillBanks()
    b.fill(0)
    for(let row=0;row<=s.tracks.length;row++){
      const dir=row?((row-1+g.variant)%2?-1:1):g.dir
      const q=row?s.tracks[row-1]:s.front
      for(let j=0;j<q.length;j++){
        const k=4*(row*49+(dir===1?j:N-j))
        b[k]=Math.round((q[j]+20)*6.375)
        b[k+1]=row===s.wave+1 && j>s.blade?64:255
      }
    }
    this.rows.needsUpdate=true
  }
  frame(dt:number,t:number){
    const {sim:g,cam:c,fx:{fl,pt}}=this,s=g.s,[x,z]=g.blade
    const dawn=ease(s.dawn/8),day=g.night?dawn:1,rain=g.night?ease(s.dawn/3):0,fire=1-ease(s.dawn/3.8)
    this.pose(t)
    W.uIn.value=0;W.uTime.value=t;W.uRain.value=rain
    this.breeze.value=g.wind*(.77+.29*Math.sin(4*t))
    W.uAmbO.value.setRGB(.2+day*1.06,.25+day*.82,.46+day*.36)
    this.sky.material.uniforms.uDawn.value=day
    ;(this.scene.fog as THREE.Fog).color.setRGB(.065+day*.42,.067+day*.36,.11+day*.31)
    this.pl.comp.uniforms.uExp.value=1.16
    this.pl.comp.uniforms.uHaze.value=-.73*fire
    this.sun.value=.36*ease((s.dawn-3)/4)
    if(this.rays)this.rays.visible=this.sun.value>0
    if(this.clock<0 || (this.clock+=dt)>.065){this.terrain();this.clock=0}
    const digging=s.blade<g.track.length-1
    this.blade.set(x,z)
    this.rig.position.set(x,ground(x,z),z)
    const j=Math.floor(s.blade),a=g.track[j+1]??z
    this.rig.rotation.set(0,g.dir>0?0:Math.PI,0)
    this.rig.rotateY(-Math.atan2(a-z,.75)*g.dir)
    this.rig.rotateZ((ground(x+g.dir,z)-ground(x-g.dir,z))*.44)
    this.npc.forEach((p,i)=>{
      const px=Math.max(-12.3,Math.min(12.3,x-g.dir*(1.8+1.12*i))),pz=z+1.35+.78*i
      p.g.position.set(px,ground(px,pz)+(digging?.059*Math.abs(Math.sin(9*t+i)):0),pz)
      p.g.rotation.y=1.73*g.dir;p.update(dt)
    })
    const hug=ease((s.dawn-6.1)/2.45)
    for(const [i,p] of this.persons){
      const side=i?1:-1,walk=ease((s.dawn-3.3)/3.3)
      p.g.visible=s.dawn>3.3
      if(!p.g.visible)continue
      const px=side*(2.55-1.53*walk-.81*hug),pz=17.4+2.98*walk+side*.075
      p.g.position.set(px,ground(px,pz)+.065*Math.abs(Math.sin(12*t))*(1-hug),pz)
      p.g.rotation.y=-side*(.36+1.14*walk)
      p.update(dt);p.u.uBend.value=.1*hug
      p.u.uWave.value=side*(.65-1.4*hug)
    }
    const P=PL.uPL.value,C=PL.uPC.value
    for(let i=0;i<3;i++){
      const j=i*16+8,xx=X(j)*g.dir,zz=s.front[j],f=fire*(4.6+Math.sin(t*9+i))
      P[i].set(xx,ground(xx,zz)+2,zz,.105);C[i].setRGB(f*2,f*.58,f*.12)
    }
    const [red,blue]=strobe(t,g.night?1:0)
    P[3].set(x,ground(x,z)+3.5,z+1,.19);C[3].setRGB(3.4+red,2.75,2.2+blue)
    if(this.sun.value){
      P[0].set(-2,3.2,22,.14);C[0].setRGB(7,5.1,3.4).multiplyScalar(this.sun.value)
      P[1].set(-9,4,11,.1);C[1].setRGB(8,6,3).multiplyScalar(this.sun.value)
    }
    pt.begin();fl.extra.length=0
    const flame=(x:number,y:number,z:number,h:number,k:number,seed:number)=>{
      const i=fl.extra.length,q=this.sparks[i]??={x,y,z,h,k,seed,w:1}
      q.x=x;q.y=y;q.z=z;q.h=h;q.w=Math.min(2.07,.59+h*.42);q.lean=this.breeze.value*(.28+.27*seed);q.k=k;q.seed=seed;fl.extra.push(q)
    }
    if(g.task==='water'){
      const [u,v]=g.hotspot,y=ground(u,v)
      flame(u,y,v,2.3-g.soak,1-g.soak*.45,.39)
      if(g.flow)for(let i=0;i<54;i++){
        const a=(t*1.62+i/54)%1
        pt.put(K.streak,-8+(u+8)*a,1.61+(y-1.61)*a+12*a*(1-a),9.85+(v-9.85)*a+hash(i)*.15,
          .075,.05*(u+8),.05*(y-1.61+12-24*a),.05*(v-9.85),1.4,1.75,2,.8)
        if(i<12)pt.put(K.puff,u+Math.cos(i)*a,y+a*2,v+Math.sin(i)*a,1+a,i,a,0,1.8,2,2.2,.48*(1-a))
      }
    }
    for(const [u,y,v] of this.fringe){
      const j=u*g.dir>0?N:0,a=(t*.24+hash(u))%1
      const heat=ease((s.front[j]-v+1.2)*.54)*(1-ease(s.dawn/8))
      if(heat)pt.put(K.puff,u+g.wind*a*1.7,y+a*3,v,1.1+a*2,u,a,0,.19,.16,.13,heat*.56*(1-a))
    }
    for(let i=0;i<39;i++){
      const j=Math.round(i*N/38),u=X(j)*g.dir,v=s.front[j],y=ground(u,v),r=hash(i*9),held=j<=s.blade && g.track.length && v>=g.track[j]-.5
      const k=fire*(held?.31:1)
      const gust=1.12+.35*Math.sin(t*3.4-u*.74)+.21*Math.sin(6*t+i*4.3)
      if(fire>0)flame(u,y-.12,v+.42*(r-.5),(g.night?3.45:2.93)*(.36+1.33*r*r)*gust*(.48+.52*k),k,r)
      for(let q=0;q<3;q++){
        const a=(t*(.17+r*.09)+q/3+r)%1,wind=g.wind*(a*4+Math.sin(t+q+i)*.6)
        pt.put(K.puff,u+wind,y+.85+a*7.6,v-a*2,1.85+4.9*a,r*6+t*.29,r,0,
          .14+1.4*k*(1-a)**4,.132+.4*k*(1-a)**4,.135,.76*(1-a*a)*ease(a*9)*(1-ease(s.dawn/9)))
        if(q<2 && k>.05){
          const f=(t*(.48+.24*r)+q*.5+r)%1
          pt.put(K.dot,u+g.wind*f*(1.5+r*3),y+.33+f*(4.6-3*f)+Math.sin(f*3.14)*r*1.9,
            v+f*(.5+1.85*r),.09+.08*r,0,0,0,7,2.1,.23,k*(1-f*f))
        }
        if(q===0 && g.landing>0 && s.wave>0){
          const f=1-g.landing
          pt.put(K.dot,u+g.wind*g.landing,y+Math.sin(f*Math.PI)*2.3,v-g.landing*1.4,.15,0,0,0,8,3,.23,g.landing)
        }
      }
    }
    if(digging)for(let i=0;i<17;i++){
      const a=(t*1.29+i*.618)%1
      pt.put(K.puff,x+1.7*g.dir-a*g.dir,ground(x,z)+a*.99,z+Math.sin(i)*(a+.7),.38+a,i,a,0,.68,.48,.26,(1-a)*.67)
    }
    if(this.sun.value)for(let j=0;j<14;j++){
      const a=(t*.13+j*.618)%1
      pt.put(K.puff,-12+1.7*j+a*4,2.7+hash(j)*3+a*2,4+hash(3*j)*4,5.2+a*4,j+t*.13,a,0,
        .88,.79,.66,this.sun.value*.6*Math.sin(a*Math.PI))
    }
    if(rain)for(let i=0;i<178;i++){
      const a=(t*1.34+i*.173)%1
      pt.put(K.streak,(i*.75487%1-.5)*38+a*2,12-15*a,1+i*.618%1*21,.019,.16,-1.22,0,1.32,1.52,1.85,rain*(.52-this.sun.value))
    }
    c.getWorldDirection(this.vector);fl.update(null,c.position,this.vector,this.tier.flames)
    const lamp=this.pl.smoke.uniforms.uLamp,prev=lamp.value
    lamp.value=0;pt.end();this.pl.render(this.scene,c);lamp.value=prev
  }
  resize(){this.pose(0)}
  setTier(t:Tier){this.tier=t}
  dispose(){
    this.fx.fl.extra.length=0;W.uAmbO.value.copy(AMB);W.uRain.value=0;strobe(0,0)
    for(const col of PL.uPC.value)col.setRGB(0,0,0)
    for(const p of [...this.npc,...this.persons.values()])p.dispose()
    this.scene.traverse(o=>{if(o instanceof THREE.Mesh&&!o.userData.keep)o.geometry.dispose()})
    for(const m of this.own)m.dispose()
    this.sky.material.dispose();this.rows.dispose();this.scene.clear()
  }
}
