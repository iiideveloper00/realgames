import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Mesh, PlaneGeometry, Points, ShaderMaterial } from 'three'
import { DA } from './route.ts'
import { G } from './mats.ts'
import { frame } from './track.ts'
import { FS } from './heightfield.ts'
import { noise, rng, ss } from './util.ts'
import type { World } from './world.ts'

// 爆點相對於橋心。每朵的時間、深度、高度、色調、落尾長度各自不同。
const shows=[
  [3,-26,17,1,1], [3.42,-33,22,33,2], [3.71,-30,20,-32,3],
  [4.45,-39,25,6,4], [5.1,-26,17,-30,0], [5.45,-29,18,33,1],
  [5.92,-33,22,-5,2], [6.63,-25,16,17,3], [7.18,-38,23,-28,4],
  [7.84,-30,18,36,2], [8.25,-32,20,-3,1], [8.91,-29,19,-36,3],
  [9.32,-36,24,12,0], [9.83,-26,17,-17,4], [10.21,-29,18,37,0],
  [10.96,-34,26,-42,1], [11.34,-26,21,36,2], [11.58,-39,24,0,0]
]
const colors=[[1,.32,.008],[1,.005,.056],[.01,.36,1],[.008,1,.31],[.56,.018,1]]
const rays=176, tails=8, stride=rays*tails*2
// 在頂點著色器算空氣阻力、重力和拖尾，鏡像落在視線與實際水面的交點。
// 水下不另畫一個場景，也不需要讀回畫面。
function fireworks(clock:{value:number},time:{value:number}) {
  const n=shows.length*stride, rnd=rng(3112)
  const pos=new Float32Array(n*3),seed=new Float32Array(n*4),glow=new Float32Array(n*4)
  let j3=0,j4=0
  const layer=new Float32Array(n)
  for(const [t,x,y,z,c] of shows) for(let i=0;i<rays;i++) {
    const a=i*2.399963, h=1-2*(i+.5)/rays, r=Math.sqrt(1-h*h)
    // 外殼、內層異色星、垂柳、金雨。共用同一批點與時鐘。
    const kind=i%7<4?0:i%7-3
    const v=[21,10,17,12][kind]*(.89+rnd()*.26)
    const hue=colors[kind===1?(c+2)%5:kind===3?0:c]
    const dx=Math.cos(a)*r*v, dy=(kind>=2?Math.abs(h)*.76:h)*v, dz=Math.sin(a)*r*v
    for(let j=0;j<tails;j++) for(let mirror=0;mirror<2;mirror++) {
      layer[j4/4]=kind
      pos[j3++]=dx;pos[j3++]=dy;pos[j3++]=dz
      seed[j4]=x;seed[j4+1]=y;seed[j4+2]=z;seed[j4+3]=t+j*(kind>=2?.071:.032)
      glow[j4]=hue[0];glow[j4+1]=hue[1];glow[j4+2]=hue[2];glow[j4+3]=(mirror?-1:1)*(1-j*.122)
      j4+=4
    }
  }
  const geo=new BufferGeometry()
  geo.setAttribute('position',new BufferAttribute(pos,3))
  geo.setAttribute('seed',new BufferAttribute(seed,4))
  geo.setAttribute('glow',new BufferAttribute(glow,4))
  geo.setAttribute('layer',new BufferAttribute(layer,1))
  const mat=new ShaderMaterial({
    uniforms:{clock,time},transparent:true,depthWrite:false,blending:AdditiveBlending,
    vertexShader:`
      attribute vec4 seed,glow;
      attribute float layer;
      uniform float clock,time;
      varying vec4 ink;
      void main(){
        float t=clock-seed.w;
        if(t<-.78 || t>3.15 || (t<0. && position.y<17.)){
          gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
        }
        float u=max(t,0.),k=abs(glow.w);
        float willow=step(1.5,layer);
        vec3 p=seed.xyz+position*(1.-exp(-1.65*u))*.88;
        p.y-=(2.2+willow*1.65)*u*u;
        p.z+=u*u*.54;
        if(t<0.)p.y*=1.-pow(-t/.78,1.52);
        float light=(1.-smoothstep(.88+willow*.8,2.1+willow,u))*smoothstep(0.,1.4,p.y);
        float twinkle=.5+.5*sin(23.*t+position.z*9.);
        light*=mix(1.,.18+.82*twinkle,smoothstep(.52,1.6,u));
        float size=3.+k*(5.2+twinkle*2.);
        vec3 rgb=mix(glow.rgb,vec3(1.,.38,.012),willow*smoothstep(.6,1.96,u));
        if(t<0.) rgb=vec3(1.,.62,.19);
        if(glow.w<0.){
          vec3 eye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz);
          p.y=-max(.5,p.y);
          p=mix(eye,p,eye.y/max(.5,eye.y-p.y));
          float q=p.x*21.+time*3.7;
          p.x+=2.4*sin(q)+1.25*sin(q*2.14+p.z);
          p.z+=.38*cos(q*3.6);
          p.y=.085;
          light*=.19+.16*sin(q*3.4);
          size*=1.36;
        }
        ink=vec4(rgb,light*k*.77);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=size;
      }`,
    fragmentShader:`
      varying vec4 ink;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        float r=dot(d,d);
        float halo=exp(-4.4*r)+.66*exp(-22.*r);
        gl_FragColor=vec4(ink.rgb,ink.a*halo);
        #include <colorspace_fragment>
      }`
  })
  const points=new Points(geo,mat)
  points.frustumCulled=false
  points.renderOrder=6
  return points
}
function water(time:{value:number},flash:{value:number}) {
  const geo=new PlaneGeometry(194,158,48,40).rotateX(-Math.PI/2)
  const mat=new ShaderMaterial({
    uniforms:{time,flash,tNrm:G.tNrm},
    vertexShader:`
      uniform float time;
      varying vec3 q,vWorld;
      varying vec2 axis;
      void main(){
        q=position;
        q.y=.037*sin(q.x*1.76+time*1.43)+.022*sin(q.z*2.13-q.x*1.32+time);
        vWorld=(modelMatrix*vec4(q,1.)).xyz;
        axis=modelMatrix[0].xz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }`,
    fragmentShader:`
      precision highp sampler2DArray;
      uniform sampler2DArray tNrm;
      uniform float time,flash;
      varying vec3 q,vWorld;
      varying vec2 axis;
      void main(){
        vec2 uv=q.xz*vec2(.31,.12);
        vec2 a=texture(tNrm,vec3(uv+vec2(time*.09,time*.025),9.)).xy;
        vec2 b=texture(tNrm,vec3(uv.yx*1.71-vec2(time*.055,time*.14),9.)).xy;
        vec3 n=normalize(vec3((a.x+b.y-1.)*.56,1.,(a.y+b.x-1.)*.32));
        vec3 d=vWorld-cameraPosition;
        vec3 ray=vec3(dot(d.xz,axis),d.y,d.z*axis.x-d.x*axis.y);
        vec3 r=reflect(normalize(ray),n);
        float f=pow(1.-clamp(r.y,0.,1.),3.);
        float moon=pow(max(dot(r,normalize(vec3(-1.,.39,-.57))),0.),92.);
        vec3 lake=mix(vec3(.006,.024,.054),vec3(.072,.13,.25),f);
        lake+=moon*vec3(.53,.67,1.)+flash*vec3(.16,.056,.04)*(.34+f);
        // 橋下暗帶，三節車窗的暖光在近岸被波峰打碎。
        lake*=.43+.57*smoothstep(.5,4.,abs(q.x));
        vec2 train=q.xz+ray.xz*(5.8/max(.1,-ray.y));
        float wave=sin(q.x*7.2+time*2.4+n.z*11.)*.5+.5;
        float panes=cos((train.y+n.z*4.)*3.19)*.36+.64;
        float stripe=abs(train.x-1.+n.x*22.);
        float coaches=smoothstep(-1.,3.,train.y)*(1.-smoothstep(23.,27.,train.y));
        lake+=vec3(1.,.39,.08)*exp(-stripe*.18)*panes*coaches*(.12+.92*wave);
        gl_FragColor=vec4(lake,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  return new Mesh(geo,mat)
}
export class Midnight {
  private root=new Group()
  private time={value:0}
  private clock={value:0}
  private flash={value:0}
  private lake=water(this.time,this.flash)
  private sky=fireworks(this.clock,this.time)
  private restore:()=>void
  private env:World['env']
  constructor(w:World) {
    this.env=w.env
    const mid=frame(DA,DA.len-666),m=mid.elements
    m[13]-=4.1
    this.root.applyMatrix4(mid);this.root.add(this.lake,this.sky)
    w.sc.add(this.root)
    // 暫時收起舊溪面，避免兩層水重疊。軌道的距離裁切仍可調整 mesh.visible。
    const stream=w.tr.stream?.material
    if(stream)stream.visible=false
    const radius=(x:number,z:number)=>Math.hypot(x/86,z/(16+52*ss(2,19,Math.abs(x))))+.056*noise(x*.1,z*.09)
    const trees=w.veg.clearBank(mid,(x,z)=>radius(x,z)<1.14,2)
    // 只改橋邊高度圖的小區域。沿著原溪床保留橋台，離開立刻放回。
    const h=w.hf, saved:number[]=[]
    const cx=Math.round((m[12]-h.bx0)/FS),cz=Math.round((m[14]-h.bz0)/FS)
    if(w.ter) {
      for(let j=cz-34;j<=cz+34;j++)for(let i=cx-34;i<=cx+34;i++) {
        const dx=h.bx0+i*FS-m[12],dz=h.bz0+j*FS-m[14]
        const d=radius(dx*m[0]+dz*m[2],dx*m[8]+dz*m[10])
        if(d>=1.1)continue
        const k=j*h.nx+i
        saved.push(k,h.f[k])
        h.f[k]=Math.min(h.f[k],m[13]-3+6.5*ss(.82,1.1,d))
      }
      w.ter.heightTex.needsUpdate=true
    }
    this.restore=()=>{
      if(stream)stream.visible=true
      this.env.bloom?.setRGB(0,0,0)
      trees()
      for(let i=0;i<saved.length;i+=2)h.f[saved[i]]=saved[i+1]
      if(w.ter)w.ter.heightTex.needsUpdate=true
    }
  }
  burst(a:number,b:number) { return shows.some(([t])=>a<t && b>=t) }
  ripple(dt:number) {
    this.time.value+=dt
    if(this.flash.value>0) {
      const decay=Math.exp(-dt*3.4)
      this.env.bloom?.multiplyScalar(decay)
      this.flash.value*=decay
    }
  }
  update(t:number,dt:number) {
    this.ripple(dt)
    if(!t && !this.clock.value && !this.sky.geometry.drawRange.count)return
    this.clock.value=t
    // 只送仍在空中的煙火。最後一輪停在盛開時，水波繼續動。
    let first=0,last=0
    while(first<shows.length && shows[first][0]<t-3.7)first++
    while(last<shows.length && shows[last][0]<=t+.78)last++
    this.sky.visible=last>first || !t
    this.sky.geometry.setDrawRange(first*stride,(last-first)*stride)
    if(t>0) {
      let i=last-1
      while(i>=0 && shows[i][0]>t)i--
      if(i>=0) {
        const [r,g,b]=colors[shows[i][4]], a=Math.exp((shows[i][0]-t)*3.4)
        this.flash.value=a
        this.env.bloom?.setRGB(r*a*2.6,g*a*2.6,b*a*2.6)
      }
    }
  }
  dispose() {
    this.restore(); this.root.removeFromParent()
    for(const o of [this.sky,this.lake]) {o.geometry.dispose();o.material.dispose()}
  }
}
