import * as T from 'three'
import type { EventType, GameState } from '../game/contract'
import { sunHeight } from './air'
import { terrainGLSL } from '../world/litter'
import { rng } from '../game/field'

const CAP = 288, DUST = 112
// 常駐微塵只需要編號。讓座標在鏡頭旁的小盒子循環，轉頭時仍留在世界裡。
const vertexShader = terrainGLSL+`
attribute vec4 seed;
uniform float clock, flight, inside;
uniform vec3 eye, sun;
uniform vec3 source, destination;
uniform float breeze;
varying vec2 tangent2D;
varying vec4 tint;
varying float kind;
float hash(float x){return fract(sin(x*63.17)*4375.83);}
void main(){
  float i=float(gl_VertexID)+1., r=seed.z, age=clock-seed.x;
  vec3 p=position;
  kind=seed.y;
  float a=1., size=.15;
  vec3 col=vec3(1.8,.84,.06);
  float angle=2.39996*i+seed.z*5.;
  tangent2D=vec2(cos(angle),sin(angle));
  if(i>288. && breeze>0.){
    // 搧風時以原有微塵排出七股流線，沿巢脾展開，前端比尾端亮。
    float j=i-289.,lane=floor(j/16.),tail=mod(j,16.)/16.;
    float t=fract(clock*(.92+.047*lane)+lane*.381-tail*.53);
    vec3 dir=destination-source;
    vec2 side=vec2(-dir.y,dir.x)/max(.001,length(dir.xy));
    p=mix(source,destination,t);
    p.xy+=side*((lane-3.)*(.136+.19*t)+.083*sin(9.*t+lane-clock*3.));
    p.z+=.32+.14*sin(t*3.14159);
    vec2 axis=(mat3(viewMatrix)*dir).xy;
    tangent2D=vec2(axis.x,-axis.y)/max(.001,length(axis));
    kind=5.;
    size=clamp(length(dir)*.067,.19,.46);
    a=breeze*(1.-.77*tail)*smoothstep(0.,.15,t)*(1.-smoothstep(.72,1.,t));
    col=vec3(.44,1.08,1.62);
  }else if(i>288.){
    r=hash(i);
    float span=mix(37.,18.,inside);
    vec3 u=vec3(r,hash(i+54.),hash(i+137.))*span;
    u+=vec3(sin(clock*.57+i)+clock*.54,cos(i+clock*.42)-clock*.26,clock*.1);
    vec3 off=mod(u-eye+span*.5,span)-span*.5;
    p=eye+off;
    size=.032+r*r*.11;
    a=(1.-smoothstep(.32,.50,length(off)/span))*smoothstep(.8,3.,length(off))*flight*(.18+.54*r);
    col=vec3(1.4,1.03,.43)*(1.+2.8*pow(max(0.,dot(normalize(off),sun)),5.));
  }else{
    float life=seed.w;
    if(age<0. || age>=life){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float q=age/life, b=r*194., h=hash(i+r);
    vec3 v=vec3(cos(b),h*1.7+.28,sin(b));
    float speed=kind==2.?9.:kind==1.?3.:4.7;
    p+=v*(.45+h)*speed*age/(1.+age*2.);
    p.y-=age*age*(kind==2.?13.:kind==1.?6.:1.8);
    size=.09+.16*h;
    a=1.-smoothstep(.42,1.,q);
    if(kind==0.){
      p.x+=sin(age*3.+i)*age*.5;
      col*=1.25+2.*max(0.,dot(normalize(p-eye),sun));
    }else if(kind==1.){ col=vec3(2.4,.72,.055); size*=1.65; }
    else if(kind==2.){ col=vec3(.65,1.5,2.1); }
    else if(kind==3.){ col=vec3(.46,1.27,1.65);p+=breeze>0.?(destination-source)*q:vec3(q*2.,0.,0.);size*=1.8; }
    else if(kind==4.){ size*=2.4;col=vec3(3.,2.,.47); }
  }
  if(inside<.5 && p.y<77.)a*=smoothstep(-.05,.21+size,p.y-soilHeight(p.xz));
  vec4 mv=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*projectionMatrix[1][1]*340./max(.1,-mv.z),1.,50.);
  tint=vec4(col,a);
}`
const fragmentShader = `
varying vec2 tangent2D;
varying vec4 tint;
varying float kind;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  if(kind==5.){
    float width=abs(dot(p,vec2(-tangent2D.y,tangent2D.x)));
    gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.02,.21,width))*(1.-smoothstep(.29,.97,length(p))));
    return;
  }
  p=mat2(tangent2D.x,tangent2D.y,-tangent2D.y,tangent2D.x)*p;
  p.y=(p.y+.32*p.x*p.x)*(kind==2.?1.86:1.24);
  float d=dot(p,p);
  float a=exp(-5.8*d)*(1.-smoothstep(.42,.86,d));
  if(kind==4.) a+=exp(-abs(p.x*p.y)*49.)*(1.-smoothstep(.1,1.,d));
  if(kind==3.) a*=exp(-abs(p.y)*7.);
  if(kind==1. || kind==2.) a+=.7*exp(-45.*dot(p+.26,p+.26));
  gl_FragColor=vec4(tint.rgb,tint.a*a);
}`
const kinds: Partial<Record<EventType, number>> = {
  pollen:0, collect:0, land:0, takeoff:0, full:4, unload:1, cellfill:1, cap:1,
  drop:2, splash:2, waggle:3, fanstart:3, cool:3, beat:4, perfect:4, recruit:4,
  join:4, ballbeat:4, hatch:4, win:4, step:4, star:4, arrive:4, bump:0, greet:4
}
export class Fx {
  private pos = new T.BufferAttribute(new Float32Array((CAP+DUST)*3),3).setUsage(T.DynamicDrawUsage)
  private seed = new T.BufferAttribute(new Float32Array((CAP+DUST)*4),4).setUsage(T.DynamicDrawUsage)
  private u = { clock:{value:0}, flight:{value:0}, inside:{value:0}, eye:{value:new T.Vector3()}, sun:{value:new T.Vector3()},
    source:{value:new T.Vector3()}, destination:{value:new T.Vector3()}, breeze:{value:0} }
  private rnd = rng(718)
  private head = 0
  readonly group: T.Points
  constructor() {
    const g = new T.BufferGeometry().setAttribute('position',this.pos).setAttribute('seed',this.seed)
    this.group = new T.Points(g,new T.ShaderMaterial({
      uniforms:this.u, vertexShader, fragmentShader, transparent:true, depthWrite:false,
      blending:T.AdditiveBlending
    }))
    this.group.frustumCulled = false
  }
  emit(type: EventType, p: T.Vector3, k = 1) {
    const kind = kinds[type]
    if (kind === undefined) return
    const n = Math.min(60,Math.ceil((type==='collect'?38:kind===0?11:kind===4?18:8)*Math.max(.35,k)))
    const start = this.head
    for (let i=0;i<n;i++) {
      const j = this.head
      this.head=(j+1)%CAP
      this.pos.setXYZ(j,p.x,p.y,p.z)
      this.seed.setXYZW(j,this.u.clock.value,kind,this.rnd(),(.68+this.rnd()*.52)*(kind===0?1.6:kind===2?.48:.75))
    }
    // 環形緩衝跨尾端才拆成兩段；同一格的多次事件交給 three 合併。
    const first=Math.min(n,CAP-start)
    this.range(start,first)
    if(first<n) this.range(0,n-first)
  }
  private range(start:number, n:number) {
    this.pos.addUpdateRange(start*3,n*3)
    this.seed.addUpdateRange(start*4,n*4)
    this.pos.needsUpdate=this.seed.needsUpdate=true
  }
  update(dt:number, s:GameState, cam:T.Camera) {
    const u=this.u
    u.clock.value+=dt
    u.eye.value.copy(cam.position)
    u.flight.value=(s.bee.mode==='fly'?1:.43)*(1-.92*s.weather.rain)
    u.inside.value=s.place==='hive'?1:0
    const a=s.airflow
    u.breeze.value=u.inside.value && a.on?a.k:0
    if(u.breeze.value){u.source.value.copy(a.from);u.destination.value.copy(a.to)}
    u.sun.value.set(Math.sin(s.weather.sun),Math.tan(sunHeight(s.weather.day)),-Math.cos(s.weather.sun)).normalize()
  }
}
