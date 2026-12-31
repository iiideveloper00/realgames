import { reflection,reflectionGLSL } from '../render/reflection'
import * as T from 'three'
import { cellX,cellY,COLS,ROWS,PITCH,Cell,type Colony } from '../game/contract'
import { mesh,output,tau,detailMap,V } from '../bees/mesh'

const count=COLS*ROWS
const nurseryLimit=112
const innerRadius=.863
export const centers=Array.from({length:count},(_,i)=>V(cellX(i%COLS,Math.floor(i/COLS)),cellY(Math.floor(i/COLS))))
export function lighting(){
  return {...reflection,clock:{value:0},heat:{value:0},player:{value:V()},wind:{value:new T.Vector4()},
    cooled:{value:[new T.Vector4(),new T.Vector4()]},passes:{value:0},breeze:{value:0},dance:{value:new T.Vector3()},stage:{value:0}}
}
export type Lighting=ReturnType<typeof lighting>
const shared=`
  uniform float clock,heat,breeze;
  uniform vec4 wind,cooled[2];
  uniform float passes;
  uniform vec3 player;
  attribute vec4 cell;
  attribute vec2 at;
  varying vec3 local;
  flat varying vec4 state;
  varying vec3 world;
  float draft(vec2 p,vec4 flow){
    vec2 d=flow.zw-flow.xy;
    float k=clamp(dot(p-flow.xy,d)/max(dot(d,d),.001),0.,1.);
    return 1.-smoothstep(.52,2.3,length(p-flow.xy-d*k));
  }
  float temperature(vec2 p){
    if(heat<=0.)return 0.;
    float cool=breeze>0.?draft(p,wind)*smoothstep(0.,.65,breeze):0.;
    if(passes>.5)cool=max(cool,draft(p,cooled[0]));
    if(passes>1.5)cool=max(cool,draft(p,cooled[1]));
    return heat*(1.-cool);
  }
`
// 半徑依對邊距換算，外圈共邊。最後一圈是同一個杯底，依內容升成液面或封蓋。
function cup(){
  const g=new T.InstancedBufferGeometry(),p:number[]=[],ix:number[]=[]
  const R=PITCH/Math.sqrt(3)
  // 保留內側弧面，厚壁和下緣共用截面，滿巢每格 54 面。
  const rings=[[1,0],[.969,2],[.917,3],[innerRadius,5],[.534,6]]
  for(const [i,[r,z]] of rings.entries()){
    for(let j=0;j<6;j++){
      const a=tau*(j+.5)/6,k=i*6+j,l=i*6+(j+1)%6
      p.push(Math.cos(a)*R*r,Math.sin(a)*R*r,z)
      if(i)ix.push(k-6,l-6,k,l-6,l,k)
    }
  }
  // 杯壁止於 z=5 的環。杯底從同一圈頂點起算，兩批沒有重疊三角形。
  const wallEnd=3*6*6
  p.push(0,0,7)
  for(let j=0;j<6;j++)ix.push(24+j,24+(j+1)%6,30)
  const floor=new T.InstancedBufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  floor.setAttribute('position',g.attributes.position)
  // 先畫凸緣和內壁，再畫容易被它們遮住的外壁。
  g.setIndex(ix.slice(36,wallEnd).concat(ix.slice(0,36)))
  floor.setIndex(ix.slice(wallEnd))
  return {wall:g,floor}
}

const vertexShader=`${shared}
invariant gl_Position;
varying vec3 lightingAt;
varying vec2 photoUV;
flat varying vec2 rotation;
void main(){
  float k=cell.x,h=temperature(at),seed=sin(dot(at,vec2(77.1,63.7)));
  float growth=smoothstep(0.,.5,clock-cell.w);
  float cap=step(2.5,k)*(1.-step(3.5,k))+step(6.5,k);
  float z=position.z;
  float level=-.394+.072*seed;
  if(k==2.)level=-.363+.289*cell.y+.008*sin(clock*2.7+seed*15.+position.x*8.);
  if(k==4.)level=-.118+.04*seed;
  if(cell.y<0.)level=-.305;
  if(cap>.5)level=.006;
  float crown=cap*(k==7.?.055:.039)*(.95+.28*seed);
  float surface=level+crown*(z<5.5?0.:z<6.5?.71:1.);
  if(k==2.)surface+=z<5.5?.032:z<6.5?.003:0.;
  // 相鄰格共用世界座標的邊角偏移，內圈再各自改變壁厚與扭角。
  vec2 corner=at+position.xy;
  vec2 warp=.012*vec2(sin(dot(corner,vec2(7.8,5.9))),sin(dot(corner,vec2(-4.7,9.1))));
  float roll=.009*sin(dot(corner,vec2(12.3,-8.2)));
  float height=z<.5?-.53:z<2.5?.021:z<3.5?.006:surface;
  height+=roll*smoothstep(.5,2.,z)*(1.-smoothstep(4.,6.,z))+.009*seed;
  vec2 p=position.xy+warp+smoothstep(1.,4.,z)*(.019*seed*position.xy+.026*seed*vec2(-position.y,position.x));
  float hot=h*smoothstep(-.38,.01,height);
  p.y-=hot*(.048+.027*seed)*smoothstep(-.15,.29,-position.y);
  p.x+=.011*hot*sin(7.*clock+at.y*4.);
  world=vec3(at+p*mix(.12,1.,growth),mix(-.54,height,growth));
  local=vec3(position.xy,z);state=vec4(k,cell.y<0.?-1.:cell.z,h,seed);
  vec2 delta=world.xy-player.xy,gate=(world.xy-vec2(-1.4,-11.))*vec2(.18,.093);
  lightingAt.xy=exp(-vec2(dot(delta,delta)*.046,dot(gate,gate)));
  lightingAt.z=.41*cos(world.x*.79+world.y*.33)+seed*.29;
  #ifndef CUP_WALL
    float slot=k==3.?0.:k==7.?1.:k==4.?2.:k==6.?3.:k==2.?4.:5.;
    float turn=k==2.?0.:floor(fract(seed*37.7)*6.)*1.0471976;
    if(k==6.)turn+=.055*sin(clock*2.6+seed*31.);
    rotation=vec2(cos(turn),sin(turn));
    vec2 q=mat2(rotation,vec2(-rotation.y,rotation.x))*position.xy;
    if(k!=2.&&fract(seed*91.3)>.5)q.x=-q.x;
    photoUV=(q*1.3968+.5+vec2(mod(slot,3.),1.-floor(slot/3.)))/vec2(3.,2.);
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`
// HDR 下的蠟壁以厚度、掠射角與洞口方向決定透光。遠處只留薄邊。
const illumination=`
uniform vec3 player;
float pool(vec2 p){
  vec2 d=p-player.xy;
  return exp(-dot(d,d)*.046);
}
float opening(vec2 p){
  vec2 d=(p-vec2(-1.4,-11.))*vec2(.18,.093);
  return exp(-dot(d,d));
}
`
const fragmentShader=`
${reflectionGLSL}
uniform sampler2D wax,waxNormal,cells,cellNormal;
varying vec3 local,world;
flat varying vec4 state;
varying vec3 lightingAt;
varying vec2 photoUV;
flat varying vec2 rotation;
void main(){
  float k=state.x,tint=state.y,heat=state.z,seed=state.w;
  vec2 p=local.xy;
  vec2 uv=world.xy*.58+vec2(world.z*.17,world.z*.26);
  vec3 relief=texture2D(waxNormal,uv).rgb;
  vec2 bump=relief.xy*2.-1.;
  // MSAA 的像素中心可能在三角形外，不能用插值高度猜它屬於哪一面。
  #ifdef CUP_WALL
    const bool wallPixel=true;
  #else
    const bool wallPixel=false;
  #endif
  vec2 grainUV=world.xy*2.3+seed*.46;
  vec2 dx=dFdx(uv),dy=dFdy(uv),gx=dFdx(grainUV),gy=dFdy(grainUV);
  vec3 tex=vec3(0.);
  if(wallPixel || k==3. || k==7.)tex=textureGrad(wax,uv,dx,dy).rgb;
  float grain=0.;
  if(wallPixel || heat>0. || k==2.)grain=textureGrad(wax,grainUV,gx,gy).g;
  float light=lightingAt.x,hole=lightingAt.y;
  float along=(world.x+.21*world.y-.91)*.58;
  float shaft=exp(-along*along);
  hole+=.41*shaft*(.77+.23*cos(world.x*7.+world.y*1.47))*smoothstep(-3.,11.,-world.y+6.);
  float pass=.12+.71*light+.58*hole;
  vec3 eye=normalize(cameraPosition-world);
  vec3 sun=normalize(vec3(-.4,.8,.5)),halfDir=normalize(eye+sun);
  float old=smoothstep(-.25,.74,.49*sin(world.y*.47+tex.r)+lightingAt.z);
  vec3 c;
  #ifdef CUP_WALL
    float rim=(1.-smoothstep(.08,1.54,abs(local.z-2.15)))*smoothstep(-.15,.008,world.z);
    float depth=smoothstep(2.86,5.,local.z);
    float waxLight=clamp(.97+1.08*(tex.g-.57)+.92*(grain-.57),.59,1.32);
    float mottling=.83+.16*sin(world.x*1.7+world.y*.82+tex.g)+.16*seed;
    vec3 n=normalize(cross(dFdx(world),dFdy(world)));
    n=normalize(n+vec3(bump,0.)*1.72);
    float facing=max(dot(n,sun),0.);
    float spec=pow(max(0.,dot(n,halfDir)),mix(84.,19.,relief.b));
    float scatter=rim*(.35+.65*max(0.,-n.y))*(.17+.86*light+1.25*hole);
    c=mix(vec3(.3,.088,.013),vec3(.82,.33,.066),rim)
      *(.3+1.03*facing)*pass*(1.-.62*depth);
    c+=vec3(.95,.36,.055)*(scatter+.1*light*(1.-.5*depth))+vec3(1.8,1.24,.62)*spec*pass*(1.-depth);
    c+=reflectedSky(reflect(-eye,n),.63)*(.065+.14*rim)*pass;
    c*=waxLight*mottling*mix(vec3(1.04,1.12,1.22),vec3(.68,.45,.28),old);
    float thin=rim*pow(1.-abs(dot(n,eye)),2.);
    c+=vec3(1.56,.79,.24)*thin*(hole+.26*light)*(1.-.62*old);
  #else
    // 每種內容一格實拍感貼圖。蜜面保持水平，其餘以六十度錯開，避免整片重複。
    float edge=smoothstep(.155,.31,length(p));
    vec3 photo=texture2D(cells,photoUV).rgb;
    vec3 grainMap=texture2D(cellNormal,photoUV).rgb;
    vec2 reliefXY=mat2(rotation.x,-rotation.y,rotation.y,rotation.x)*(grainMap.xy*2.-1.);
    // 反光沿六邊形的接觸線收進弧面，保留貼圖和微法線的清晰度。
    float inset=${PITCH*innerRadius*.5}-max(abs(p.x),dot(abs(p),vec2(.5,.8660254)));
    float sheen=smoothstep(.0,.047,inset);
    photo*=photo*(photo*.31+.69);
    float lum=dot(photo,vec3(.3,.6,.1));
    vec3 dome=normalize(vec3(p*(k==7.?1.6:k==3.?1.1:.3)+bump*.33+reliefXY*.87,1.));
    float diffuse=.52+.62*max(dot(dome,sun),0.);
    float open=k==1.||k==5.?1.:k==6.?.45:0.;
    vec3 hue=k==3.?mix(vec3(1.),vec3(1.05,.72,.4),tint*.8):k==4.?mix(vec3(.72,.95,.8),vec3(.8,.62,.5),fract(seed*14.3+tint)):vec3(1.);
    c=photo*hue*diffuse*(.1+1.02*light+.42*hole)*(1.-.4*open)*(1.-.34*edge);
    if(k==3. || k==7.){
      c*=mix(vec3(1.06,1.04,.98),vec3(.67,.45,.32),old);
      c+=photo*vec3(.72,.39,.15)*(.35*light+.62*hole);
      c+=vec3(.77,.56,.37)*pow(max(0.,dot(dome,halfDir)),mix(72.,16.,grainMap.b))*pass*sheen;
    }
    if(k==2.){
      vec3 liquid=normalize(vec3(-p*(.13+edge*1.72)+bump*.12,1.));
      vec3 refl=reflect(-eye,liquid);
      float sky=pow(max(0.,dot(refl,normalize(vec3(-.35,.54,1.)))),94.);
      float windowLight=pow(max(0.,dot(refl,normalize(vec3(-.21,-.61,1.)))),49.);
      c*=1.35;
      c+=reflectedSky(refl,.065)*(.29+.49*edge)*(.4+pass)*sheen;
      c+=vec3(2.1,1.63,.94)*(sky*(.14+.55*light)+windowLight*(.17+.92*hole))*sheen;
      c+=vec3(.69,.28,.043)*edge*(.56+grain*.44)*pass;
    }
    if(k==6.)c+=vec3(.6,.55,.48)*smoothstep(.42,.8,lum)*pow(max(0.,dot(dome,halfDir)),20.)*light;
    if(k==5.&&tint>=0.)c*=1.-.6*(1.-smoothstep(.025,.082,length(p-vec2(.023,-.022))));
    if(k==5.&&tint<0.){
      float d=length((p-vec2(0.,.024))*vec2(1.,.48))/.024;
      c=mix(c,vec3(.85,.75,.574)*(.25+.66*sqrt(max(0.,1.-d*d)))*(.21+.72*light),1.-smoothstep(.91,1.04,d));
    }
  #endif
  // 熱從杯壁下緣透出來，只在空房底部保留一點餘暉，蜜、蛹和花粉保持原色。
  if(heat>0.){
    #ifdef CUP_WALL
      float lower=smoothstep(-.08,.28,-p.y),upper=smoothstep(.03,.28,p.y);
      float deep=depth*(.32+.68*smoothstep(.01,.36,-world.z));
      float red=.59*deep+.68*lower*(.39+.61*rim);
    #else
      float red=(k==1.?.32:.037)*edge;
    #endif
    float warmth=heat*(.82+.13*seed+.12*grain);
    c*=1.-vec3(.04,.55,.49)*min(1.,red*warmth);
    c+=vec3(.41,.047,.006)*warmth*red;
    #ifdef CUP_WALL
      c+=vec3(1.18,.78,.39)*upper*rim*warmth*(.105+1.32*spec)*pass;
    #endif
  }
  // 透光已由蠟壁散射表現，杯緣要遮住後方間距不同的巢脾。
  gl_FragColor=vec4(c,1.);
${output}`

// One instanced, segmented C-shaped body per open nursery cup, above the brood atlas.
function larvae(u:Lighting){
  const g=new T.InstancedBufferGeometry(),p:number[]=[],ix:number[]=[]
  for(let i=0;i<=18;i++)for(let j=0;j<6;j++){
    const a=j*tau/6,k=i*6+j,l=i*6+(j+1)%6
    p.push(Math.cos(a),Math.sin(a),i/18)
    if(i)ix.push(k-6,l-6,k,k,l-6,l)
  }
  g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  return mesh(g,new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,
    vertexShader:`${shared}
      void main(){
        float t=position.z,phase=dot(at,vec2(32.81,21.7));
        float angle=phase+5.21*t+.1*t*sin(clock*2.1+phase);
        vec2 dir=vec2(cos(angle),sin(angle));
        float r=(.079-.007*cos(56.5487*t))*pow(max(0.,sin(t*3.14159)),.35);
        world=vec3(at+dir*(.145+r*position.x),-.345+r*position.y+.025*t);
        local=vec3(dir*position.x,position.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:`varying vec3 local,world;
      ${illumination}
      void main(){
        vec3 n=normalize(local),l=normalize(vec3(-.4,.8,.5)),v=normalize(cameraPosition-world);
        vec3 milk=vec3(.93,.76,.49)*(.39+.61*max(0.,dot(n,l)));
        milk+=vec3(1.,.93,.84)*pow(max(0.,dot(n,normalize(v+l))),41.);
        gl_FragColor=vec4(milk*(.14+.77*pool(world.xy)+.5*opening(world.xy)),1.);
      ${output}`}))
}

function eggs(u:Lighting){
  const g=new T.InstancedBufferGeometry(),p:number[]=[],ix:number[]=[]
  for(let i=0;i<=10;i++)for(let j=0;j<5;j++){
    const a=j*tau/5,k=i*5+j,l=i*5+(j+1)%5
    p.push(Math.cos(a),Math.sin(a),i/10)
    if(i)ix.push(k-5,l-5,k,l-5,l,k)
  }
  g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  return mesh(g,new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,
    vertexShader:`${shared}
    void main(){
      float t=position.z,w=sin(t*3.14159);
      vec3 q=vec3(position.xy*.024*sqrt(max(0.,w))+vec2(0.,t*.052),-.407+.184*t);
      world=vec3(at,0.)+q;
      world.z=mix(-.54,world.z,smoothstep(0.,.5,clock-cell.w));
      local=vec3(position.xy,(t-.5)*.71);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
    fragmentShader:`varying vec3 local,world;
    ${illumination}
    void main(){
      float light=pool(world.xy);
      vec3 n=normalize(local+vec3(.001,0.,.02));
      vec3 l=normalize(vec3(-.4,.8,.5));
      float wet=max(0.,dot(n,normalize(l+normalize(cameraPosition-world))));
      float ao=smoothstep(-.414,-.273,world.z);
      vec3 c=vec3(.86,.767,.608)*(.26+.37*ao+.45*max(0.,dot(l,n)));
      c+=vec3(.82,.76,.69)*pow(wet,38.);
      gl_FragColor=vec4(c*(.145+.79*light+.1*opening(world.xy)),1.);
    ${output}`}))
}

// 稠密槽位避免繪製空格。移除只搬最後一格，預留上傳區段，連續變動時由 three 合併。
class Slots {
  ids=new Int16Array(count).fill(-1)
  reverse=new Int16Array(count)
  ranges=Array.from({length:count},(_,i)=>({start:i*6,count:6}))
  buffer=new T.InstancedInterleavedBuffer(new Float32Array(count*6),6).setUsage(T.DynamicDrawUsage)
  n=0
  g:T.InstancedBufferGeometry
  constructor(g:T.InstancedBufferGeometry){
    this.g=g;g.instanceCount=0
    g.setAttribute('at',new T.InterleavedBufferAttribute(this.buffer,2,0))
    g.setAttribute('cell',new T.InterleavedBufferAttribute(this.buffer,4,2))
  }
  write(i:number,c:Colony,birth:number,present:boolean,flat=false){
    let j=this.ids[i]
    const data=this.buffer.array
    if(!present){
      if(j<0)return
      this.ids[i]=-1;this.n--
      if(j===this.n)return
      const last=this.reverse[this.n]
      this.reverse[j]=last;this.ids[last]=j
      data.copyWithin(j*6,this.n*6,this.n*6+6)
    }else{
      if(j<0){j=this.n++;this.ids[i]=j;this.reverse[j]=i}
      const offset=j*6
      data[offset]=centers[i].x;data[offset+1]=centers[i].y
      data[offset+2]=c.kind[i];data[offset+3]=flat?-1:c.fill[i];data[offset+4]=c.tint[i];data[offset+5]=birth
    }
    this.ranges[j].start=j*6;this.ranges[j].count=6
    this.buffer.updateRanges.push(this.ranges[j])
    this.buffer.needsUpdate=true
  }
}

export class Comb {
  private tex=detailMap('wax')
  private normal=detailMap('wax_n')
  private photo=detailMap('cells')
  private cellNormal=detailMap('cells_n')
  private larvaSlots:Slots
  private cupSlots:Slots
  private floor:T.InstancedBufferGeometry
  private broodSlots:Slots
  private previous?:Colony
  private version=-1
  private lastTime=-1
  private kind=new Uint8Array(count)
  private fill=new Float32Array(count)
  private tint=new Float32Array(count)
  private birth=new Float32Array(count)
  constructor(parent:T.Group,u:Lighting){
    const {wall,floor}=cup()
    const params={uniforms:{...u,wax:this.tex.map,waxNormal:this.normal.map,cells:this.photo.map,cellNormal:this.cellNormal.map},
      vertexShader,fragmentShader,side:T.FrontSide}
    const cups=mesh(wall,new T.ShaderMaterial({...params,defines:{CUP_WALL:1}}))
    const contents=mesh(floor,new T.ShaderMaterial(params))
    cups.renderOrder=1
    contents.renderOrder=2
    cups.material.addEventListener('dispose',()=>{this.tex.tex.dispose();this.normal.tex.dispose();this.photo.tex.dispose();this.cellNormal.tex.dispose()})
    const standing=eggs(u)
    const larva=larvae(u)
    parent.add(cups,standing,larva,contents)
    this.larvaSlots=new Slots(larva.geometry)
    this.cupSlots=new Slots(cups.geometry);this.broodSlots=new Slots(standing.geometry)
    this.floor=floor
    for(const key of ['at','cell'])floor.setAttribute(key,wall.attributes[key])
  }
  update(c:Colony,t:number){
    // 重玩時模擬時鐘會歸零，不能把上一關尚未完成的長蠟時間帶過來。
    const fresh=this.previous!==c||t<this.lastTime
    this.lastTime=t
    if(!fresh&&this.version===c.version)return false
    let shapeChanged=fresh
    for(let i=0;i<count;i++){
      const k=c.kind[i]
      if(!fresh&&this.kind[i]===k&&this.fill[i]===c.fill[i]&&this.tint[i]===c.tint[i])continue
      if(fresh||!this.kind[i])this.birth[i]=fresh?t-1:t+(i%11)*.013
      if((this.kind[i]===0)!==(k===0))shapeChanged=true
      const eggs=this.broodSlots,old=eggs.ids[i],alive=k===Cell.Egg
      eggs.write(i,c,this.birth[i],alive)
      this.larvaSlots.write(i,c,this.birth[i],k===Cell.Larva)
      if(!alive&&old>=0&&old<nurseryLimit&&eggs.n>=nurseryLimit){
        const moved=eggs.reverse[old]
        this.cupSlots.write(moved,c,this.birth[moved],true)
      }
      this.cupSlots.write(i,c,this.birth[i],!!k,eggs.ids[i]>=nurseryLimit)
      this.kind[i]=k;this.fill[i]=c.fill[i];this.tint[i]=c.tint[i]
    }
    this.previous=c;this.version=c.version
    this.floor.instanceCount=this.cupSlots.g.instanceCount=this.cupSlots.n
    this.larvaSlots.g.instanceCount=Math.min(48,this.larvaSlots.n)
    this.broodSlots.g.instanceCount=Math.min(nurseryLimit,this.broodSlots.n)
    return shapeChanged
  }
}
