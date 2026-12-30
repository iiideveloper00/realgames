import * as T from 'three'
import {QUALITY} from '../core/pace'
import {look} from './look'

const vertexShader=`
varying vec2 st;
void main(){ st=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`
const header=`
varying vec2 st;
uniform sampler2D frame,depthMap,soft,halo;
uniform vec2 pixel,clipRange;
uniform vec4 frameArea,softArea,haloArea;
uniform float focus,aperture,heat,flash,seconds,enabled;
// Clamp to the last active texel, including heat distortion and blur taps.
vec2 atPixel(vec2 uv,vec4 area){return min(uv*area.xy,area.zw);}
float coc(vec2 uv) {
  if(aperture==0.) return 0.;
  float z=texture2D(depthMap,atPixel(uv,frameArea)).x;
  float rel=1.-focus*mix(1./clipRange.x,1./clipRange.y,z);
  return smoothstep(.17,.75,abs(rel))*aperture;
}`

/** One quarter-width defocus pass, one eighth-width glow, one full-size finish.
 * Read depth at full resolution again to preserve focused antennae and legs. */
export class Post {
  readonly hdr:boolean
  private supported:number[]
  private camera=new T.Camera()
  private quad:T.Mesh<T.BufferGeometry,T.ShaderMaterial>
  private blur:T.ShaderMaterial
  private glow:T.ShaderMaterial
  readonly pass:T.ShaderMaterial
  readonly rt:T.WebGLRenderTarget
  private soft:T.WebGLRenderTarget
  private halo:T.WebGLRenderTarget
  constructor(private r:T.WebGLRenderer) {
    const gl=r.getContext() as WebGL2RenderingContext
    const float=gl.getExtension('EXT_color_buffer_float')
    this.hdr=!!(float||gl.getExtension('EXT_color_buffer_half_float'))
    const samples=(format:number):number[]=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)??[])
    const packed=float?samples(gl.R11F_G11F_B10F):[]
    // All passes read RGB only. Never trade away 4x MSAA for a smaller format.
    const compact=packed.includes(4)
    this.supported=compact?packed:samples(this.hdr?gl.RGBA16F:gl.RGBA8)
    const color=compact?{format:T.RGBFormat,type:T.UnsignedInt101111Type}:
      {format:T.RGBAFormat,type:this.hdr?T.HalfFloatType:T.UnsignedByteType}
    this.rt=new T.WebGLRenderTarget(1,1,{...color,depthTexture:new T.DepthTexture(1,1)})
    this.soft=new T.WebGLRenderTarget(1,1,{...color,depthBuffer:false})
    this.halo=this.soft.clone()
    const uniforms={frame:{value:this.rt.texture},depthMap:{value:this.rt.depthTexture},
      frameArea:{value:new T.Vector4()},softArea:{value:new T.Vector4()},haloArea:{value:new T.Vector4()},
      pixel:{value:new T.Vector2()},clipRange:{value:new T.Vector2()},focus:{value:20},
      aperture:{value:0},enabled:{value:1},seconds:{value:0},heat:{value:0},flash:{value:0}}
    const make=(code:string,extra:Record<string,T.IUniform>={})=>new T.ShaderMaterial({
      uniforms:{...uniforms,...extra},vertexShader,depthTest:false,depthWrite:false,
      fragmentShader:header+code})
    this.blur=make(`
      void main(){
        float k=coc(st);
        vec2 span=pixel*(1.7+5.6*k);
        vec3 c=texture2D(frame,atPixel(st,frameArea)).rgb;
        vec2 dir=vec2(.92,.38);
        for(int i=0;i<8;i++){
          c+=min(vec3(8.),texture2D(frame,atPixel(st+dir*span*(.55+.064*float(i)),frameArea)).rgb);
          dir=mat2(-.737,.676,-.676,-.737)*dir;
        }
        gl_FragColor=vec4(c/9.,1.);
      }`)
    this.glow=make(`
      void main(){
        vec3 c=vec3(0.);
        for(int i=0;i<9;i++){
          vec2 off=vec2(float(i%3)-1.,float(i/3)-1.);
          vec3 a=texture2D(soft,atPixel(st+off*pixel*7.,softArea)).rgb;
          c+=a*smoothstep(1.05,2.55,max(a.r,max(a.g,a.b)));
        }
        gl_FragColor=vec4(c/9.,1.);
      }`,{soft:{value:this.soft.texture}})
    this.pass=make(`
      void main(){
        vec2 uv=st;
        if(heat>0.) uv+=vec2(sin(st.y*80.-seconds*5.+sin(st.x*24.)),cos(32.*st.x+seconds*4.))*.0026*heat*smoothstep(.4,1.,st.y);
        vec3 c=texture2D(frame,atPixel(uv,frameArea)).rgb;
        if(enabled>.5) {
          if(aperture>0.) c=mix(c,texture2D(soft,atPixel(uv,softArea)).rgb,coc(uv));
          c+=texture2D(halo,atPixel(uv,haloArea)).rgb*${look.glow};
        }
        c*=vec3(1.+heat*.1,1.-heat*.05,1.-heat*.16);
        c+=vec3(1.,.87,.55)*flash;
        c*=1.-${look.vignette}*dot(st-.5,st-.5)*2.;
        c=max(vec3(0.),c*${look.exposure});
        c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
        c=clamp(c,0.,1.);
        c=mix(c,c*c*(3.-2.*c),${look.contrast});
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,{soft:{value:this.soft.texture},halo:{value:this.halo.texture}})
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
    this.quad=new T.Mesh(g,this.pass)
    this.quad.frustumCulled=false
  }
  resize(w:number,h:number,tier:number,fullW=w,fullH=h) {
    this.rt.samples=Math.max(0,...this.supported.filter(n=>n<=QUALITY[tier].samples))
    // Keep storage stable across scale changes. Scissor also bounds the MSAA blit.
    const fit=(target:T.WebGLRenderTarget,name:string,shift:number)=>{
      const x=Math.max(1,w>>shift),y=Math.max(1,h>>shift)
      target.setSize(Math.max(1,fullW>>shift),Math.max(1,fullH>>shift))
      target.viewport.set(0,0,x,y)
      target.scissor.copy(target.viewport)
      target.scissorTest=x<target.width || y<target.height
      this.pass.uniforms[name].value.set(x/target.width,y/target.height,(x-.5)/target.width,(y-.5)/target.height)
    }
    fit(this.rt,'frameArea',0)
    fit(this.soft,'softArea',2)
    fit(this.halo,'haloArea',3)
    this.pass.uniforms.pixel.value.set(1/w,1/h)
  }
  private draw(m:T.ShaderMaterial,target:T.WebGLRenderTarget|null) {
    this.r.setRenderTarget(target)
    this.quad.material=m
    this.r.render(this.quad,this.camera)
  }
  finish(cam:T.PerspectiveCamera,tier:number,focus:number,aperture:number) {
    const u=this.pass.uniforms
    u.clipRange.value.set(cam.near,cam.far)
    u.focus.value=focus
    u.aperture.value=aperture
    u.enabled.value=Number(this.hdr)
    if (u.enabled.value) {
      this.draw(this.blur,this.soft)
      this.draw(this.glow,this.halo)
    }
    this.draw(this.pass,null)
  }
}
