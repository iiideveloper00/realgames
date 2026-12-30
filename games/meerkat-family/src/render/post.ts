import * as T from 'three'
import {U} from './shared'

export const QUALITY = {
  high: {pr:2, cv:2, samples:4},
  mid: {pr:1.55, cv:2, samples:2},
  low: {pr:1.1, cv:1.5, samples:2}
}
export type Tier = keyof typeof QUALITY
export function dimensions(q:Tier,w:number,h:number,dpr:number){
  const {pr,cv}=QUALITY[q], scale=Math.min(pr,dpr||1)
  return {width:Math.max(1,Math.round(w*scale)),height:Math.max(1,Math.round(h*scale)),canvas:Math.min(cv,dpr||1)}
}

// Only count presented frames. Ignore pauses, slow loading frames and the 30 Hz cap.
export class Resolution {
  private step=20
  private start=-1;private frames=0;private streak=0
  get scale(){return this.step/20}
  reset(){this.start=-1;this.frames=this.streak=0}
  tick(now:number,dt:number){
    if(this.start<0||dt>.25||dt<=0||now<=this.start){
      this.reset();this.start=now;return false
    }
    this.frames++
    const elapsed=now-this.start
    if(elapsed<1000)return false
    const fps=this.frames*1000/elapsed
    this.start=now;this.frames=0
    this.streak=fps<55?Math.min(0,this.streak)-1:fps>=58?Math.max(0,this.streak)+1:0
    if(this.streak>-3&&this.streak<5)return false
    const old=this.step
    this.step=Math.max(15,Math.min(20,old+Math.sign(this.streak)))
    this.streak=0
    return old!==this.step
  }
}

// Only consecutive valid GPU timestamps count. Never substitute CPU/RAF duration.
export class Pressure {
  since=-1; last=-1
  reset(){this.since=this.last=-1}
  sample(now:number,ms:number,budget:number){
    if(now-this.last>450||now<=this.last||!(ms>budget)||!Number.isFinite(ms))this.reset()
    this.last=now
    if(!(ms>budget)||!Number.isFinite(ms))return false
    if(this.since<0)this.since=now
    if(now-this.since<3000)return false
    this.reset()
    return true
  }
}
export class Timer {
  private ext
  private query:WebGLQuery|null=null
  private at=-1
  private pressure=new Pressure()
  ms:number|null=null
  constructor(private gl:WebGL2RenderingContext){
    this.ext=new URLSearchParams(location.search).get("uncap")==="1"?null:gl.getExtension('EXT_disjoint_timer_query_webgl2')
  }
  reset(){if(this.query)this.gl.deleteQuery(this.query);this.query=null;this.pressure.reset();this.at=-1}
  begin(now:number,budget:number){
    const g=this.gl,e=this.ext
    if(!e||now-this.at<240||this.active||typeof window!=='undefined'&&(window as any).__gpuProbe!==undefined)return false
    if(g.getParameter(e.GPU_DISJOINT_EXT)){this.reset();return false}
    if(this.query){
      if(!g.getQueryParameter(this.query,g.QUERY_RESULT_AVAILABLE))return false
      this.ms=g.getQueryParameter(this.query,g.QUERY_RESULT)/1e6
      g.deleteQuery(this.query);this.query=null
      if(this.pressure.sample(this.at,this.ms,budget))return true
    }
    if(!g.getQuery(e.TIME_ELAPSED_EXT,g.CURRENT_QUERY)){
      this.query=g.createQuery()
      if(this.query){g.beginQuery(e.TIME_ELAPSED_EXT,this.query);this.at=now;this.active=true}
    }
    return false
  }
  private active=false
  end(){if(this.active){this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);this.active=false}}
}

const vs='varying vec2 v; void main(){v=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}'
const header='varying vec2 v; uniform sampler2D rgb,depthTex,soft; uniform vec2 px,clipZ; uniform vec4 rect; uniform float focus,aperture,exposure,clock,heat;'
// Downsample four bilinear taps. Only energy above white contributes to the halo.
const gather=header+`
void main(){
  vec3 c=vec3(0.);float glow=0.;
  for(int i=0;i<4;i++){
    vec2 p=v*rect.xy+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.);
    vec3 s=min(texture2D(rgb,min(p,rect.zw)).rgb,vec3(10.));
    c+=s;glow+=max(0.,dot(s,vec3(.28,.59,.13))*exposure-1.25);
  }
  gl_FragColor=vec4(c*.25,glow*.25);
}`
const blur=header+`
void main(){
  vec2 d=px*1.35;
  vec4 s=texture2D(soft,v)*2.;
  s+=texture2D(soft,v+d)+texture2D(soft,v-d);
  s+=texture2D(soft,v+vec2(-d.x,d.y))+texture2D(soft,v+vec2(d.x,-d.y));
  s+=texture2D(soft,v+vec2(2.,0.)*d)+texture2D(soft,v-vec2(2.,0.)*d);
  s+=texture2D(soft,v+vec2(0.,2.)*d)+texture2D(soft,v-vec2(0.,2.)*d);
  gl_FragColor=s*.1;
}`
const finish=header+`
vec3 film(vec3 c){
  c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;
  c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);
  return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);
}
void main(){
  vec2 lookup=v;
  float invZ=0.;
  if(aperture>0.||heat>0.){
    float z=texture2D(depthTex,v*rect.xy).r;
    invZ=mix(1./clipZ.x,1./clipZ.y,z);
    if(heat>0.&&invZ<.027&&abs(v.y-.47)<.3){
      float wave=sin(v.y*242.+sin(v.x*46.+clock*1.7)*2.+clock*3.4);
      lookup.y+=(1.-smoothstep(.009,.027,invZ))*heat*.00145*wave*(1.-smoothstep(.05,.3,abs(v.y-.47)));
    }
  }
  vec3 c=texture2D(rgb,min(lookup*rect.xy,rect.zw)).rgb;
  if(aperture>=0.){

    float coc=1.-focus*invZ;
    vec4 b=texture2D(soft,v);
    // Preserve detail underfoot. Only objects passing very close to the lens soften.
    float amount=coc<0.?smoothstep(.86,2.1,-coc)*.42:smoothstep(.32,.99,coc)*.64;
    c=mix(c,b.rgb,amount*aperture);
    c+=b.a*.18*min(vec3(1.2),b.rgb/(.06+dot(b.rgb,vec3(.333))));
  }
  vec2 d=v-.5;
  c=film(c*exposure*1.56);
  c*=mix(vec3(.974,1.,1.035),vec3(1.035,1.005,.968),c.g)*(1.-.31*dot(d,d));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`

export class Post {
  tier:Tier='high'
  rt!:T.WebGLRenderTarget
  private a!:T.WebGLRenderTarget
  private b!:T.WebGLRenderTarget
  private sc=new T.Scene()
  private cam=new T.Camera()
  private quad:T.Mesh<T.BufferGeometry,T.ShaderMaterial>
  private u={clock:U.uTime,heat:{value:0},rgb:{value:null as T.Texture|null},depthTex:{value:null as T.Texture|null},soft:{value:null as T.Texture|null},
    rect:{value:new T.Vector4()},px:{value:new T.Vector2()},clipZ:{value:new T.Vector2()},focus:{value:3},aperture:{value:1},exposure:{value:1}}
  private shaders=[gather,blur,finish].map(fragmentShader=>new T.ShaderMaterial({uniforms:this.u,vertexShader:vs,fragmentShader,depthWrite:false,depthTest:false,toneMapped:false}))
  readonly hdr:boolean
  readonly timer:Timer
  readonly resolution=new Resolution()
  private packed:boolean
  private supported:number[]
  constructor(private r:T.WebGLRenderer){
    const gl=r.getContext() as WebGL2RenderingContext
    this.timer=new Timer(gl)
    const float=gl.getExtension('EXT_color_buffer_float')
    this.hdr=!!(float||gl.getExtension('EXT_color_buffer_half_float'))
    const depth:number[]=Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,gl.SAMPLES)??[])
    const modes=(fmt:number)=>Array.from<number>(gl.getInternalformatParameter(gl.RENDERBUFFER,fmt,gl.SAMPLES)??[]).filter(n=>depth.includes(n))
    // The scene never reads destination alpha. The smaller bloom buffers do.
    const rgb=float?modes(gl.R11F_G11F_B10F):[]
    this.packed=rgb.includes(4)
    this.supported=this.packed?rgb:modes(this.hdr?gl.RGBA16F:gl.RGBA8)
    const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
    this.quad=new T.Mesh(geo,this.shaders[0]);this.quad.frustumCulled=false;this.sc.add(this.quad)
    r.info.autoReset=false
  }
  private canvasW=0;private canvasH=0;private pixelRatio=0
  resize(w:number,h:number){
    const {width,height,canvas}=dimensions(this.tier,w,h,devicePixelRatio)
    if(this.canvasW!==w||this.canvasH!==h||this.pixelRatio!==canvas){
      this.canvasW=w;this.canvasH=h;this.pixelRatio=canvas
      this.r.setPixelRatio(canvas);this.r.setSize(w,h,false)
    }
    const wanted=QUALITY[this.tier].samples
    const samples=this.supported.includes(wanted)?wanted:Math.min(...this.supported,4)
    if(this.rt&&this.rt.width===width&&this.rt.height===height&&this.rt.samples===samples)return
    this.timer.reset()
    this.rt?.dispose();this.a?.dispose();this.b?.dispose()
    const type=this.hdr?T.HalfFloatType:T.UnsignedByteType
    this.rt=new T.WebGLRenderTarget(width,height,{...(this.packed?{format:T.RGBFormat,type:T.UnsignedInt101111Type}:{type}),samples:this.supported.includes(samples)?samples:0})
    this.rt.storeMultisampledColorBuffer=false
    this.rt.depthTexture=new T.DepthTexture(width,height,T.UnsignedIntType)
    const small=()=>new T.WebGLRenderTarget(Math.max(1,width>>2),Math.max(1,height>>2),{type,depthBuffer:false})
    this.a=small();this.b=small()
    this.resolution.reset();this.viewport()
  }
  // Keep all allocations (including the canvas) stable. Scissor also limits MSAA blits.
  viewport(){
    const {rt,resolution}=this
    const w=Math.max(1,Math.round(rt.width*resolution.scale)),h=Math.max(1,Math.round(rt.height*resolution.scale))
    rt.viewport.set(0,0,w,h);rt.scissor.copy(rt.viewport);rt.scissorTest=resolution.scale<1
    this.u.rect.value.set(w/rt.width,h/rt.height,(w-.5)/rt.width,(h-.5)/rt.height)
  }
  private discardDepth=()=>{
    const gl=this.r.getContext() as WebGL2RenderingContext
    gl.invalidateFramebuffer(gl.DRAW_FRAMEBUFFER,[gl.DEPTH_ATTACHMENT])
  }
  render(scene:T.Scene,cam:T.PerspectiveCamera,focus:number,aperture:number,motes?:T.Mesh){
    const {r,rt,a,b,u}=this
    u.rgb.value=rt.texture;u.depthTex.value=rt.depthTexture;u.clipZ.value.set(cam.near,cam.far)
    u.heat.value=aperture>0&&this.tier!=='low'?Math.max(0,U.uSunDir.value.y-.08):0;u.focus.value=focus;u.exposure.value=r.toneMappingExposure
    u.aperture.value=this.tier==='low'||!this.hdr?-1:aperture
    rt.resolveDepthBuffer=rt.storeMultisampledDepthBuffer=u.aperture.value>0||u.heat.value>0
    r.info.reset();r.setRenderTarget(rt)
    const separate=rt.samples>0&&!!(r.properties.get(rt) as {__webglMultisampledFramebuffer?:WebGLFramebuffer}).__webglMultisampledFramebuffer
    // Scene.onAfterRender is already past Three's blit. The uncullable translucent
    // dust batch is present even underground. Finish depth testing there first.
    const discard=separate&&!rt.resolveDepthBuffer&&motes
    if(discard){
      const {renderOrder,onAfterRender}=discard
      discard.renderOrder=Infinity;discard.onAfterRender=this.discardDepth
      try{r.render(scene,cam)}
      finally{discard.renderOrder=renderOrder;discard.onAfterRender=onAfterRender}
    }else r.render(scene,cam)
    // Three r186 leaves the separate MSAA draw framebuffer bound after blit.
    // Never invalidate a single-sample or implicit render-to-texture attachment.
    if(separate){
      const gl=r.getContext() as WebGL2RenderingContext
      gl.invalidateFramebuffer(gl.DRAW_FRAMEBUFFER,discard?[gl.COLOR_ATTACHMENT0]:[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT])
    }
    if(u.aperture.value>=0){
      u.px.value.set(1/rt.width,1/rt.height);this.pass(0,a)
      u.soft.value=a.texture;u.px.value.set(1/a.width,1/a.height);this.pass(1,b)
      u.soft.value=b.texture
    }else u.soft.value=rt.texture
    this.pass(2,null)
  }
  private pass(i:number,target:T.WebGLRenderTarget|null){
    this.quad.material=this.shaders[i];this.r.setRenderTarget(target);this.r.render(this.sc,this.cam)
  }
}
