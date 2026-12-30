import * as THREE from 'three'
import { U } from './glsl'
import type { Frame } from '../contract'

export const QUALITY = {
  high: { pr: 2, cv: 2, samples: 4 },
  mid: { pr: 1.55, cv: 2, samples: 2 },
  low: { pr: 1.1, cv: 1.5, samples: 2 },
}
export type Tier = keyof typeof QUALITY
export function dimensions(tier: Tier, w: number, h: number, dpr: number) {
  const q = QUALITY[tier], p = Math.min(q.pr, dpr)
  return { width: Math.max(1, Math.round(w*p)), height: Math.max(1, Math.round(h*p)), canvas: Math.min(dpr,q.cv) }
}

const vertexShader = `varying vec2 v; void main(){v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`
const common = `varying vec2 v; uniform sampler2D sceneMap,depthMap,softMap;
uniform vec2 clipZ,px,sceneScale,softScale,softMax; uniform float focus,aperture;
float blurAt(vec2 p){
  float z=clipZ.x*clipZ.y/(clipZ.y-texture2D(depthMap,p).r*(clipZ.y-clipZ.x));
  float d=1.-focus/z;
  return smoothstep(.19,.94,abs(d)*(d<0.?.69:1.))*aperture;
}`
// Quarter width and height. Alpha contains only energy above the HDR threshold.
const reduce = common + `
void main(){
  vec3 color=vec3(0.); float bright=0.;
  for(int i=0;i<4;i++){
    vec2 o=vec2(float(i%2),float(i/2))*2.-1.;
    vec3 c=min(texture2D(sceneMap,v*sceneScale+o*px).rgb,vec3(10.));
    color+=c;
    bright+=max(dot(c,vec3(.25,.65,.10))-1.45,0.);
  }
  gl_FragColor=vec4(color,bright)*.25;
}`
const gather = common + `
void main(){
  float radius=blurAt(v*sceneScale)*2.1+.65;
  vec2 uv=v*softScale;
  vec2 offset=vec2(1.,0.);
  vec4 c=texture2D(sceneMap,uv)*2.;
  for(int i=0;i<8;i++){
    vec2 p=offset*px;
    vec4 s=texture2D(sceneMap,min(uv+p*radius,softMax));
    c.rgb+=s.rgb;
    c.a+=texture2D(sceneMap,min(uv+p*3.2,softMax)).a;
    offset=mat2(.707107,.707107,-.707107,.707107)*offset;
  }
  gl_FragColor=c*.1;
}`
const composite = common + `
uniform float enabledFX,storm,under;
void main(){
  vec2 uv=min(v*sceneScale,sceneScale-.5*px);
  vec3 c=texture2D(sceneMap,uv).rgb;
  if(enabledFX>.5){
    vec4 b=texture2D(softMap,min(v*softScale,softMax));
    c=mix(c,b.rgb,blurAt(uv));
    c+=b.a*.22*mix(vec3(1.,.86,.72),vec3(.43,.85,1.),under);
  }
  c*=mix(vec3(1.028,.998,.972),vec3(.91,.99,1.065),max(storm,under));
  c=max(c,vec3(0.));
  c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);
  vec2 r=(v-.5)*vec2(1.18,1.);
  c*=1.-.24*dot(r,r);
  c=mix(vec3(dot(c,vec3(.25,.65,.1))),c,1.055);
  gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}`
export class Post {
  private scene = new THREE.Scene()
  private camera = new THREE.Camera()
  private u = {
    sceneMap:{value:null as THREE.Texture|null}, depthMap:{value:null as THREE.Texture|null},
    softMap:{value:null as THREE.Texture|null}, clipZ:U.uClip,
    sceneScale:{value:new THREE.Vector2()},softScale:{value:new THREE.Vector2()},softMax:{value:new THREE.Vector2()},
    px:{value:new THREE.Vector2()}, focus:{value:4}, aperture:{value:1},
    enabledFX:{value:1}, storm:{value:0}, under:U.uUnder,
  }
  private passes = [reduce,gather,composite].map(fragmentShader=>new THREE.ShaderMaterial({
    vertexShader,fragmentShader,uniforms:this.u,depthTest:false,depthWrite:false,toneMapped:false
  }))
  private tri = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',
    new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),this.passes[0])
  readonly hdr:boolean
  readonly packed:boolean
  scale=1
  private samples:number[]
  rt:THREE.WebGLRenderTarget
  private a:THREE.WebGLRenderTarget
  private b:THREE.WebGLRenderTarget
  private fx=true
  private gl:WebGL2RenderingContext
  private transient:number[]
  private depthOnly:number[]
  constructor(private r: THREE.WebGLRenderer) {
    const gl=this.gl=r.getContext() as WebGL2RenderingContext
    // With implicit resolve the draw attachments ARE the sampled textures.
    this.transient=gl.getExtension('WEBGL_multisampled_render_to_texture')?[]:
      [gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]
    this.depthOnly=[gl.DEPTH_ATTACHMENT]
    const float=gl.getExtension('EXT_color_buffer_float')
    this.hdr=!!(float||gl.getExtension('EXT_color_buffer_half_float'))
    const supported=(format:number):number[]=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)??[])
    const rgb=float?supported(gl.R11F_G11F_B10F):[]
    this.packed=rgb.includes(QUALITY.high.samples)
    this.samples=this.packed?rgb:supported(this.hdr?gl.RGBA16F:gl.RGBA8)
    const type=this.hdr?THREE.HalfFloatType:THREE.UnsignedByteType
    // Only the scene is RGB. The two small passes carry bloom energy in alpha.
    this.rt=new THREE.WebGLRenderTarget(1,1,this.packed?
      {type:THREE.UnsignedInt101111Type,format:THREE.RGBFormat}:{type})
    this.rt.depthTexture=new THREE.DepthTexture(1,1,THREE.UnsignedIntType)
    this.a=new THREE.WebGLRenderTarget(1,1,{type,depthBuffer:false})
    this.b=this.a.clone()
    this.tri.frustumCulled=false
    this.scene.add(this.tri)
  }
  resize(tier:Tier,w:number,h:number,dpr:number){
    const {width,height,canvas}=dimensions(tier,w,h,dpr)
    this.r.setDrawingBufferSize(w,h,canvas)
    const requested=QUALITY[tier].samples
    const samples=this.samples.includes(requested)?requested:this.samples.find(n=>n<=4)??0
    if(this.rt.samples!==samples){this.rt.dispose();this.rt.samples=samples}
    this.rt.setSize(width,height)
    for(const t of [this.a,this.b])t.setSize(Math.max(1,width>>2),Math.max(1,height>>2))
    this.fx=tier!=='low'&&this.hdr
    this.u.enabledFX.value=+this.fx
    this.u.depthMap.value=this.rt.depthTexture
    this.u.softMap.value=this.b.texture
    U.uDepth.value=this.rt.depthTexture
    this.setScale(this.scale)
  }
  // Keep all attachments allocated. Restrict clears, draws and the MSAA blit
  // to the active rectangle. Clamp filtered reads at its last texel centre.
  setScale(scale:number){
    this.scale=Math.max(.75,Math.min(1,scale))
    const rt=this.rt,w=Math.ceil(rt.width*this.scale),h=Math.ceil(rt.height*this.scale)
    const sw=Math.max(1,w>>2),sh=Math.max(1,h>>2)
    for(const t of [rt,this.a,this.b]){
      t.viewport.set(0,0,t===rt?w:sw,t===rt?h:sh)
      t.scissor.copy(t.viewport)
      t.scissorTest=this.scale<1
    }
    const u=this.u
    u.sceneScale.value.set(w/rt.width,h/rt.height)
    u.softScale.value.set(sw/this.a.width,sh/this.a.height)
    u.softMax.value.set((sw-.5)/this.a.width,(sh-.5)/this.a.height)
    // Screen-space cues use the same depth rectangle as the composite.
    this.r.getDrawingBufferSize(U.uCanvas.value).divide(u.sceneScale.value)
  }
  begin(overlays=true){
    this.rt.resolveDepthBuffer=this.fx||overlays
    this.r.setRenderTarget(this.rt)
    this.r.clear()
  }
  // Last transparent draw, before Three resolves the scene.
  beforeResolve(){
    if(this.rt.samples&&!this.rt.resolveDepthBuffer)
      this.gl.invalidateFramebuffer(this.gl.DRAW_FRAMEBUFFER,this.depthOnly)
  }
  finish(c:THREE.PerspectiveCamera,f:Frame,forward:THREE.Vector3){
    // Three has blitted once and rebound the multisample draw FBO. Only its
    // temporary renderbuffers can be discarded, never the resolved textures.
    if(this.rt.samples&&this.transient.length)
      this.gl.invalidateFramebuffer(this.gl.DRAW_FRAMEBUFFER,this.transient)
    const u=this.u,p=U.uFocus.value
    const z=(p.x-c.position.x)*forward.x+(p.y+(f.under?0:.53)-c.position.y)*forward.y+(p.z-c.position.z)*forward.z
    const farGoal=f.ring.r>0 && Math.hypot(f.ring.x-p.x,f.ring.z-p.z)>8
    u.focus.value=Math.max(.45,z)
    u.clipZ.value.set(c.near,c.far)
    u.aperture.value=z>11?.15:f.under||farGoal||c.fov>60||f.place==='edge'?.28:.63
    u.storm.value=U.uFog.value.z
    if(this.fx){
      this.pass(0,this.rt,this.a)
      this.pass(1,this.a,this.b)
    }
    this.pass(2,this.rt,null)
  }
  private pass(i:number,src:THREE.WebGLRenderTarget,target:THREE.WebGLRenderTarget|null){
    this.u.sceneMap.value=src.texture
    this.u.px.value.set(1/src.width,1/src.height)
    this.tri.material=this.passes[i]
    this.r.setRenderTarget(target)
    this.r.render(this.scene,this.camera)
  }
}
