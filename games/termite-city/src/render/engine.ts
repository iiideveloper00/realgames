import * as T from 'three'
import {initKtx} from '../core/ktx'
import {look} from './look'
import {beyond} from './mudmat'
import {V,clamp,mix} from '../core/math'
import type {Game} from '../sim/level'
import type {Input} from '../sim/level'

/** A single linear HDR pass with four off-axis taps for soft highlights. */
function post(texture:T.Texture) {
  return new T.ShaderMaterial({
    uniforms:{heat:{value:0},flash:{value:0},seconds:{value:0},frame:{value:texture},pixel:{value:new T.Vector2()}},
    depthTest:false,depthWrite:false,
    vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      uniform sampler2D frame;
      uniform vec2 pixel;
      uniform float heat,flash,seconds;
      varying vec2 st;
      void main(){
        vec2 refraction=vec2(sin(st.y*80.-seconds*5.+sin(st.x*24.)),cos(32.*st.x+seconds*4.));
        vec3 c=texture2D(frame,st+refraction*.0026*heat*smoothstep(.4,1.,st.y)).rgb;
        c*=vec3(1.+heat*.1,1.-heat*.05,1.-heat*.16);
        c+=vec3(1.,.87,.55)*flash;
        vec2 d=pixel*2.6;
        vec3 halo=texture2D(frame,st+d).rgb+texture2D(frame,st-d).rgb
          +texture2D(frame,st+vec2(d.x,-d.y)).rgb+texture2D(frame,st+vec2(-d.x,d.y)).rgb;
        c+=max(vec3(0.),halo*.25-.55)*${look.glow};
        c*=1.-${look.vignette}*dot(st-.5,st-.5)*2.;
        c=max(vec3(0.),c*${look.exposure});
        c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
        c=clamp(c,0.,1.);
        c=mix(c,c*c*(3.-2.*c),${look.contrast});
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  })
}
export function lighting(scene:T.Scene,inside:boolean) {
  const sun=new T.DirectionalLight(inside?0xffdca0:0xffdfb0,inside?look.sun:3.7)
  sun.castShadow=true
  sun.position.set(inside?9:46,inside?65:62,inside?0:58)
  sun.target.position.set(inside?9:4,0,inside?-19:-4)
  const shadow=sun.shadow
  shadow.mapSize.set(1024,1024)
  const w=inside?32:58
  Object.assign(shadow.camera,{left:-w,right:w,bottom:-w,top:w,near:1,far:inside?118:190})
  shadow.camera.updateProjectionMatrix()
  shadow.bias=-.00045
  shadow.normalBias=inside?.09:.3
  const sky=new T.HemisphereLight(inside?0xc3cede:0xdfe4f0,inside?0xb4623a:0xc98a55,
    inside?look.ambient:1.5)
  const sh=new T.SphericalHarmonics3()
  sh.coefficients[0].set(2.4,1.67,1.3)
  sh.coefficients[1].set(.21,.26,.34)
  sh.coefficients[3].set(.17,.1,.05)
  scene.userData.open=!inside
  scene.add(sun,sun.target,sky,new T.LightProbe(sh,look.bounce))
  return sun
}
const focus=new V(),line=new V(),dir=new V(),point=new V(),hit=new V()
const target=new T.Vector3()
export class Engine {
  renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
  camera=new T.PerspectiveCamera(look.fov,1,.16,320)
  rt=new T.WebGLRenderTarget(1,1,{type:this.renderer.extensions.has('EXT_color_buffer_float')?
    T.HalfFloatType:T.UnsignedByteType})
  pass=post(this.rt.texture)
  quad=new T.Mesh(new T.PlaneGeometry(2,2),this.pass)
  flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
  axis=new V()
  locked=false
  step=0
  width=0
  height=0
  private forward=new V()
  private frame=new V(0,1,0)
  private last?:T.Scene
  constructor() {
    const r=this.renderer
    r.shadowMap.enabled=true
    r.shadowMap.type=T.PCFShadowMap
    r.shadowMap.autoUpdate=false
    r.info.autoReset=false
    document.body.prepend(r.domElement)
    initKtx(r)
  }
  size(scale:number) {
    const ratio=Math.min(1.75,devicePixelRatio,1440/innerWidth)*scale
    const w=Math.round(innerWidth*ratio),h=Math.round(innerHeight*ratio)
    if (this.width===w && this.height===h) return
    this.width=w
    this.height=h
    this.camera.aspect=w/h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w,h,false)
    this.rt.setSize(w,h)
    this.pass.uniforms.pixel.value.set(1/w,1/h)
  }
  resetCamera() {
    this.axis.set(0,0,0)
    this.frame.set(0,1,0)
    this.forward.set(0,0,0)
  }
  /** Sweep from thorax to eye. Raise the boom if the low angle is blocked. */
  chase(g:Game,input:Input,dt:number) {
    const h=g.hero
    // Slopes keep a level horizon. Only a real wall or ceiling tips the view over.
    const steep=clamp((.62-h.n.y)/.5)
    dir.set(h.n.x*steep,mix(1,h.n.y,steep),h.n.z*steep).unit()
    const n=this.frame.toward(dir,Math.min(1,dt*5)).unit()
    const cam=this.camera
    const forward=this.forward
    if (!this.locked) {
      dir.copy(g.goal.p).add(h.p,-1).plane(n).unit()
      if (!dir.len()) dir.copy(h.f)
      if (!forward.len() || g.time<.04) forward.copy(dir)
      if (g.build.queue.length || g.finish) dir.copy(h.f)
      this.axis.cross(n,forward).unit()
      const angle=Math.atan2(dir.dot(this.axis),dir.dot(forward))
      const yaw=clamp(angle,-dt*3.7,dt*3.7)
      forward.mul(Math.cos(yaw)).add(this.axis,Math.sin(yaw)).plane(n).unit()
      focus.copy(h.p).add(n,1.55)
      const intro=input.x||input.y||g.moving?0:clamp(1-g.time/2.4)
      const show=g.level!==1?0:g.finish?clamp(g.finish*.9):g.build.queue.length?1:0
      for (let i=0;i<4;i++) {
        const theta=(look.pitch+i*13-show*15)*Math.PI/180
        line.copy(forward).mul(-Math.cos(theta)).add(n,Math.sin(theta)).unit()
        const length=look.distance+intro*3+show*4-g.acting*1.7
        const wall=g.field.raycast(focus,line,length,hit)
        const range=wall?Math.max(1,focus.dist(wall)-.8):length
        point.copy(focus).add(line,range)
        if (range>=12) break
      }
      if (g.level===2 && point.dist(h.p)<9) {
        // A fresh fold can close behind the camera while the colony builds.
        // Look down over it, keeping the current heading as screen up.
        point.copy(h.p).add(forward,-3)
        point.y=h.p.y+16
        focus.copy(h.p)
        n.set(0,1,0)
      }
      if (g.level===1 && (g.build.queue.length || g.finish)) {
        // Pull back for the relay so both the ceiling and the royal chamber fit.
        point.set(-8,10,27)
        focus.set(7,g.finish?19-g.finish*3:20,-9)
      }
      cam.position.set(point.x,point.y,point.z)
      if (g.build.queue.length || g.finish) cam.up.set(0,1,0)
      else {
        cam.up.set(n.x,n.y,n.z)
        focus.add(forward,3+intro*7)
      }
      target.set(focus.x,focus.y,focus.z)
      cam.lookAt(target)
      cam.updateMatrixWorld()
    }
    const m=cam.matrixWorld.elements
    input.right.set(m[0],m[1],m[2])
    input.up.set(m[4],m[5],m[6])
  }
  draw(scene:T.Scene,tier:number) {
    const r=this.renderer
    r.info.reset()
    // A scene never seen before has no shadow texture to compare against yet.
    r.shadowMap.needsUpdate=this.step++%(tier?4:2)===0 || scene!==this.last
    this.last=scene
    beyond.value=scene.userData.open?1:0
    r.setRenderTarget(this.rt)
    r.render(scene,this.camera)
    r.setRenderTarget(null)
    r.render(this.quad,this.flat)
  }
}
