import * as T from 'three'

export const QUALITY = [
  { name: 'high', pr: 2, cv: 2, samples: 4 },
  { name: 'mid', pr: 1.55, cv: 2, samples: 2 },
  { name: 'low', pr: 1.1, cv: 1.5, samples: 2 },
] as const
export function dimensions(w: number,h: number,dpr: number,tier: number) {
  const q=QUALITY[tier], scale=Math.min(q.pr,dpr)
  return {width:Math.max(1,Math.round(w*scale)),height:Math.max(1,Math.round(h*scale)),canvas:Math.min(q.cv,dpr)}
}

// A slow interval only counts if it immediately follows the previous one.
export class Pressure {
  private since=-1
  private last=-1
  reset(){this.since=this.last=-1}
  sample(at:number,ms:number,start=at){
    if(!(ms>1000/55)||!Number.isFinite(ms)){this.reset();return false}
    if(this.since<0 || start-this.last>450 || at<=this.last)this.since=start
    this.last=at
    if(at-this.since<3000)return false
    this.reset()
    return true
  }
}

// Count presented game frames after the 60 Hz pacer. Ignore pauses and require
// consecutive slow / recovered seconds, including on phones without timer queries.
export class FrameScale {
  private start=-1
  private last=-1
  private frames=0
  private pressure=new Pressure()
  private recovered=0
  private steps=0
  get scale(){return (20-this.steps)/20}
  reset(){this.start=this.last=-1;this.frames=this.recovered=0;this.pressure.reset()}
  frame(now:number){
    if(this.last<0 || now<=this.last || now-this.last>450){
      this.reset();this.start=this.last=now;return false
    }
    this.last=now
    const elapsed=now-this.start
    this.frames++
    if(elapsed<1000)return false
    const fps=this.frames*1000/elapsed
    const slow=this.pressure.sample(now,elapsed/this.frames,this.start)
    this.frames=0;this.start=now
    this.recovered=fps>=58?this.recovered+elapsed:0
    if(slow && this.steps<5)this.steps++
    else if(this.recovered>=5000 && this.steps>0)this.steps--
    else return false
    this.recovered=0
    return true
  }
}
export class GpuClock {
  private ext
  private pending: WebGLQuery|null=null
  private active=false
  private at=-1e6
  ms:number|null=null
  constructor(private gl:WebGL2RenderingContext){
    this.ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
  }
  reset(){
    if(this.pending)this.gl.deleteQuery(this.pending)
    this.pending=null
  }
  begin(now:number){
    const gl=this.gl,e=this.ext
    if(!e || '__gpuProbe' in globalThis)return
    if(this.pending){
      if(!gl.getQueryParameter(this.pending,gl.QUERY_RESULT_AVAILABLE))return
      const invalid=gl.getParameter(e.GPU_DISJOINT_EXT)
      const ms=gl.getQueryParameter(this.pending,gl.QUERY_RESULT)/1e6
      gl.deleteQuery(this.pending);this.pending=null
      if(invalid){this.ms=null;return}
      this.ms=ms
    }
    if(now-this.at<100 || gl.getQuery(e.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return
    this.pending=gl.createQuery()
    if(this.pending){this.at=now;gl.beginQuery(e.TIME_ELAPSED_EXT,this.pending);this.active=true}
  }
  end(){if(this.active){this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);this.active=false}}
}

const vs=`varying vec2 vUv;
void main(){vUv=.5*position.xy+.5;gl_Position=vec4(position.xy,0.,1.);}`
const common=`varying vec2 vUv; uniform sampler2D src; uniform vec2 px;
uniform vec4 region;
vec2 srcUV(vec2 offset){return min(vUv*region.xy+offset,region.zw);}`
// Quarter width and height. Keep a separate bright-energy channel so midtones cannot bloom.
const reduce=common+`
vec4 tap(vec2 d){
  vec3 c=min(texture2D(src,srcUV(d*px)).rgb,vec3(12.));
  float y=dot(c,vec3(.24,.68,.08));
  return vec4(c,max(y-1.15,0.)*smoothstep(1.15,2.,y));
}
void main(){gl_FragColor=.25*(tap(vec2(1))+tap(vec2(-1))+tap(vec2(-1,1))+tap(vec2(1,-1)));}`
const blur=common+`
void main(){
  vec2 uv=vUv*region.xy;
  vec4 c=texture2D(src,uv)*.2;
  vec2 d=px*1.17;
  c+=.15*(texture2D(src,srcUV(d))+texture2D(src,srcUV(-d))+texture2D(src,srcUV(vec2(-d.x,d.y)))+texture2D(src,srcUV(vec2(d.x,-d.y))));
  c+=.05*(texture2D(src,srcUV(vec2(2.6*px.x,0)))+texture2D(src,srcUV(-vec2(2.6*px.x,0)))+texture2D(src,srcUV(vec2(0,2.6*px.y)))+texture2D(src,srcUV(-vec2(0,2.6*px.y))));
  gl_FragColor=c;
}`
const finish=common+`
uniform sampler2D depthTex,soft; uniform vec4 softRegion;
uniform vec4 lens;
uniform vec2 grade;
uniform bool effects; uniform vec2 heat;
void main(){
  vec2 uv=srcUV(vec2(0.));
  float d=1.;
  if(effects || heat.x>.01)d=texture2D(depthTex,uv).r;
  if(heat.x>.01 && d>.997 && d<.99999){
    float wave=sin(vUv.y*360.+heat.y*3.+sin(vUv.x*31.+heat.y*1.7));
    uv.y+=px.y*wave*heat.x*smoothstep(.997,.9994,d)*1.25;
  }
  vec3 c=texture2D(src,min(uv,region.zw)).rgb;
  if(effects){
    float z=lens.x*lens.y/(lens.y-d*(lens.y-lens.x));
    float coc=max(0.,abs(z-lens.z)-grade.x)/max(z,.05);
    vec4 b=texture2D(soft,min(vUv*softRegion.xy,softRegion.zw));
    float k=smoothstep(.23,.85,coc)*lens.w*(d>=.99999?.14:1.);
    c=mix(c,b.rgb,k)+min(b.a,2.)*.18*b.rgb/max(.4,max(b.r,max(b.g,b.b)));
  }
  vec2 q=vUv-.5;
  c*=(1.-.37*dot(q,q))*mix(vec3(1.),vec3(.94,.99,1.075),grade.y);
  // ACES fitted transform in linear light, with one final display transfer.
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export class Post {
  private screen=new T.Scene()
  private camera=new T.Camera()
  private tri=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),new T.ShaderMaterial())
  private make(fragmentShader:string){
    return new T.ShaderMaterial({vertexShader:vs,fragmentShader,depthTest:false,depthWrite:false,
      uniforms:{region:{value:new T.Vector4()},softRegion:{value:new T.Vector4()},src:{value:null},px:{value:new T.Vector2()},depthTex:{value:null},soft:{value:null},
        lens:{value:new T.Vector4()},grade:{value:new T.Vector2()},effects:{value:true},heat:{value:new T.Vector2()}}})
  }
  private down=this.make(reduce)
  private filter=this.make(blur)
  private output=this.make(finish)
  target:T.WebGLRenderTarget
  private a:T.WebGLRenderTarget
  private b:T.WebGLRenderTarget
  private samples:number[]
  private spent:number[]
  private depthOnly:number[]
  readonly hdr:boolean
  tier=0
  heat=new T.Vector2();focus=4;focusRadius=1; aperture=.68; rain=0
  constructor(private r:T.WebGLRenderer){
    const gl=r.getContext() as WebGL2RenderingContext
    this.spent=[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]
    this.depthOnly=[gl.DEPTH_ATTACHMENT]
    const float=gl.getExtension('EXT_color_buffer_float')
    this.hdr=!!(float||gl.getExtension('EXT_color_buffer_half_float'))
    const type=this.hdr?T.HalfFloatType:T.UnsignedByteType
    const counts=(format:number):number[]=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)??[])
    // Scene alpha is never read. Bloom uses its own RGBA target for bright energy.
    const rgb=float?counts(gl.R11F_G11F_B10F):[]
    const packed=rgb.includes(4)
    this.samples=packed?rgb:counts(this.hdr?gl.RGBA16F:gl.RGBA8)
    this.target=new T.WebGLRenderTarget(1,1,{type:packed?T.UnsignedInt101111Type:type,
      format:packed?T.RGBFormat:T.RGBAFormat,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
    this.a=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
    this.b=this.a.clone()
    this.tri.frustumCulled=false;this.screen.add(this.tri)
  }
  resize(w:number,h:number,dpr:number,tier:number){
    this.tier=tier
    const {width,height,canvas}=dimensions(w,h,dpr,tier)
    this.r.setPixelRatio(canvas);this.r.setSize(w,h,false)
    const want=QUALITY[tier].samples,rt=this.target
    const samples=this.samples.includes(want)?want:this.samples.find(n=>n<=4)??0
    if(rt.samples!==samples){rt.dispose();rt.samples=samples}
    rt.setSize(width,height)
    for(const t of [this.a,this.b])t.setSize(Math.max(1,width>>2),Math.max(1,height>>2))
  }
  // Keep the original attachments. Restrict draws and MSAA resolve to a common
  // corner, clamping linear reads to its last texel instead of stale neighbours.
  setScale(scale:number){
    for(const t of [this.target,this.a,this.b]){
      t.viewport.set(0,0,Math.ceil(t.width*scale),Math.ceil(t.height*scale))
      t.scissor.copy(t.viewport);t.scissorTest=scale<1
    }
  }
  private region(out:T.Vector4,t:T.WebGLRenderTarget){
    const {z:w,w:h}=t.viewport
    out.set(w/t.width,h/t.height,(w-.5)/t.width,(h-.5)/t.height)
  }
  private pass(m:T.ShaderMaterial,src:T.WebGLRenderTarget,dst:T.WebGLRenderTarget|null){
    this.tri.material=m;m.uniforms.src.value=src.texture
    this.region(m.uniforms.region.value,src)
    m.uniforms.px.value.set(1/src.width,1/src.height)
    this.r.setRenderTarget(dst);this.r.render(this.screen,this.camera)
  }
  render(scene:T.Scene,cam:T.PerspectiveCamera,markers:boolean){
    const rt=this.target,r=this.r,u=this.output.uniforms
    const on=this.tier!==2&&this.hdr
    const depth=on||this.heat.x>.01||markers
    rt.resolveDepthBuffer=depth
    r.setRenderTarget(rt);r.render(scene,cam)
    // r186 blits once inside render() and rebinds the separate MSAA draw FBO.
    // With implicit render-to-texture the attachment IS the output: discard
    // only unused depth before switching targets, never the resolved colour.
    const separate=rt.samples>0 && (r.properties.get(rt) as {__webglMultisampledFramebuffer?:WebGLFramebuffer}).__webglMultisampledFramebuffer
    if(separate||!depth){
      const gl=r.getContext() as WebGL2RenderingContext
      gl.invalidateFramebuffer(gl.DRAW_FRAMEBUFFER,separate?this.spent:this.depthOnly)
    }
    if(on){this.pass(this.down,rt,this.a);this.pass(this.filter,this.a,this.b)}
    this.region(u.softRegion.value,this.b)
    u.soft.value=on?this.b.texture:rt.texture;u.depthTex.value=depth?rt.depthTexture:null
    u.heat.value=this.heat;u.effects.value=on;u.lens.value.set(cam.near,cam.far,this.focus,this.aperture)
    u.grade.value.set(this.focusRadius,this.rain)
    this.pass(this.output,rt,null)
  }
}
