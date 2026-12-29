import * as T from 'three'
import { rng, smooth } from '../core/math'
import type { Cruise } from '../game/cruise'
import { G, ATMOS_PARS, current, MOODS, skyLight, turnMood } from './atmos'
import type { Particles } from './fx'
import { rockMaterial } from './nest'
import { LAMP } from './props'

// 浪頭兩側先隆起，浪脊向前捲、碎成泡沫。中間留一道可以穿越的浪谷。
function breaker() {
  return new T.ShaderMaterial({
    uniforms:{ ...G, surge:{ value:0 } }, transparent:true, depthWrite:false, side:T.DoubleSide, forceSinglePass:true,
    vertexShader:`
      uniform float uTime, surge;
      varying vec2 st;
      varying vec3 ray;
      void main(){
        float x=position.x, t=uv.y, k=uTime;
        float fork=smoothstep(2.,9.,abs(x+.65*sin(x*.4+k)));
        float h=(.55+fork*(1.7+2.3*surge))*(.90+.15*sin(.46*x+k*2.)+.12*sin(x+3.*k));
        float z=position.y+sin(x*.37+k)*1.4-.017*x*x+1.6*cos(t*5.+k);
        vec3 w=vec3(x,-1.7+(h+1.7)*pow(sin(t*3.14159),2.),z-h*2.1*pow(t,3.));
        w=(modelMatrix*vec4(w,1.)).xyz;
        st=uv; ray=w-cameraPosition;
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      }`,
    fragmentShader:`
      ${ATMOS_PARS}
      uniform sampler2D tWaterN;
      varying vec2 st;
      varying vec3 ray;
      void main(){
        vec2 p=st*vec2(4.1,.63);
        vec2 rip=texture2D(tWaterN,p-vec2(.02,.21)*uTime).rg-.5;
        vec3 foam=texture2D(tNoise,p*vec2(.76,1.3)+rip*.21+uTime*vec2(.035,-.27)).rgb;
        vec3 n=normalize(cross(dFdx(ray),dFdy(ray))+vec3(.01*rip,0.));
        float crest=1.-smoothstep(.0,.13,abs(st.y-.51));
        float streak=texture2D(tNoise,vec2(p.x*2.3+rip.x*.4,p.y*.5-uTime*.09)).g;
        float white=smoothstep(.50,.92,.42*foam.b+.24*foam.g+.20*streak+.46*crest);
        // 浪身透光：越靠近浪脊越薄，透出青綠色；只有浪脊和碎紋是白的
        vec3 body=mix(vec3(.010,.040,.055),vec3(.022,.115,.125),smoothstep(.12,.48,st.y)*smoothstep(1.,.5,st.y))*(.8+.5*foam.r+rip.x*.8);
        vec3 c=mix(body,vec3(.80,.90,.95),white*.86)*(uAmbSky*1.6+.18+.18*abs(n.y));
        float edge=smoothstep(.0,.16,min(st.x,1.-st.x))*smoothstep(.0,.17,min(st.y,1.-st.y));
        gl_FragColor=vec4(applyAtmos(c,ray,cameraPosition),edge*(.62+.3*white)*smoothstep(7.,20.,length(ray)));
      }`
  })
}

// 在燈芯與霧中光束的軸線兩旁展開。順著視線積出暖色內芯、外緣和飄動的雨霧。
function beam() {
  return new T.ShaderMaterial({
    uniforms:{ ...G, axis:{ value:new T.Vector3() } }, transparent:true, depthWrite:false,
    blending:T.AdditiveBlending, side:T.DoubleSide, forceSinglePass:true,
    vertexShader:`
      uniform vec3 axis;
      varying vec2 st;
      varying float haze;
      void main(){
        vec3 src=modelMatrix[3].xyz, eye=cameraPosition-src;
        vec3 wing=normalize(cross(axis,eye)+vec3(.0001));
        float d=uv.x*340.;
        vec3 w=src+axis*d+wing*position.y*(1.7+d*.132);
        st=vec2(uv.x,position.y);
        haze=(1.-smoothstep(250.,820.,length(eye)))*smoothstep(.6,9.,length(w-cameraPosition));
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      }`,
    fragmentShader:`
      uniform sampler2D tNoise;
      uniform float uTime, uStorm;
      varying vec2 st;
      varying float haze;
      void main(){
        float mist=texture2D(tNoise,st*vec2(2.,.13)+uTime*vec2(.04,.025)).b;
        float y=st.y*st.y;
        float a=(exp(-y*6.)*.62+exp(-y*48.)*.36)*(1.-smoothstep(.06,1.,st.x));
        gl_FragColor=vec4(vec3(1.,.74,.32),a*haze*(.32+.68*uStorm)*(.55+mist)*(.65+2.4*exp(-st.x*32.)));
      }`
  })
}

const sun = { ...MOODS.glow, sun:[128, 9] as [number, number] }
export class Storm {
  group = new T.Group()
  private wave = new T.Mesh(new T.PlaneGeometry(56, 15, 72, 18), breaker())
  private ray = new T.Mesh(new T.PlaneGeometry(1, 2, 32, 1), beam())
  private stones: T.InstancedMesh<T.IcosahedronGeometry, T.MeshLambertMaterial>
  private p = new T.Vector3()
  private v = new T.Vector3()
  private mist = 0
  private light = -1
  private restore = () => {}
  constructor(ground:{ tAlb:T.IUniform<T.Texture>, tDet:T.IUniform<T.Texture> }, private reef:T.Vector3, props?:T.Mesh) {
    // 只在這趟航程替既有燈室點燈。保留塔身原有的雨痕，用同一張噪聲貼圖擾動石灰牆法線。
    if (props && props.material instanceof T.MeshStandardMaterial) {
      const base=props.material, wet=base.clone()
      wet.onBeforeCompile=(shader,renderer)=>{
        base.onBeforeCompile(shader,renderer)
        shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>', `
          #include <normal_fragment_maps>
          vec3 wall=vFogRay+cameraPosition;
          vec3 chip=texture2D(tNoise,wall.xz*1.82+wall.y*.91).rgb-.5;
          normal=normalize(normal+chip*.22);
          if(abs(wall.y-46.3)<.92 && length(wall.xz-vec2(24.,-760.))<1.29)
            totalEmissiveRadiance+=vec3(4.8,2.7,.68)*(.72+.22*sin(wall.y*21.));
        `)
      }
      props.material=wet
      this.restore=()=>{props.material=base;wet.dispose()}
    }
    const rock = rockMaterial(ground.tAlb.value, ground.tDet.value, `
      c*=mix(vec3(.34,.45,.52),vec3(.86,.89,.92),smoothstep(.4,4.,vW.y));
      c*=.63+.37*smoothstep(.14,1.25,length(vW.xz-vec2(-1076.,-2410.)));
    `)
    const geo = new T.IcosahedronGeometry(1,1), p = geo.attributes.position
    for (let i=0;i<p.count;i++) {
      const x=p.getX(i), y=p.getY(i), z=p.getZ(i)
      p.setXYZ(i,x+.15*y,Math.min(.72,y+.1*x*z),z*(1+.16*Math.sin(x*9+y)))
    }
    geo.computeVertexNormals()
    const stones = this.stones = new T.InstancedMesh(geo, rock, 80)
    const r = rng(885), o = new T.Object3D()
    const put = (i:number,x:number,z:number,w:number,h:number) => {
      o.rotation.set(i ? r()*.47 : 0,r()*6,i ? r()*.46-.23 : 0)
      o.scale.set(w,h,w*(.53+r()*.47)); o.position.set(x,i ? -.32 : .04,z)
      o.updateMatrix(); stones.setMatrixAt(i,o.matrix)
    }
    put(0,-1076,-2410,3.9,8)
    for(let i=1;i<80;i++){
      const near=i<15, a=r()*6.28, d=near ? 4+r()*10 : 13+r()*36
      const j=Math.floor((i-15)/13)
      const x=near ? -1076 : [-761,-273,105,95,8][j]
      const z=near ? -2410 : [-2380,-2370,-2060,-1750,-1410][j]
      const side=j%2 ? -1 : 1
      put(i,x+(near||!j?0:side*78)+Math.cos(a)*d,z+(near?0:j?0:69)+Math.sin(a)*d,1+r()*(near?2:8),1+r()*(near?4:17))
    }
    this.ray.position.set(LAMP.x,LAMP.y+22.3,LAMP.z)
    this.ray.frustumCulled = this.wave.frustumCulled = false
    this.group.add(stones,this.wave,this.ray)
  }
  frame(c:Cruise, dt:number, fx:Particles) {
    const a=c.storm!, s=c.s, f=s.falcon, w=this.wave
    const flash = a.warning, k = a.clear
    if (k && k !== this.light) {
      turnMood(MOODS.storm,sun,k)
      G.uNight.value = 0
      G.uWet.value = G.uStorm.value = current.storm = 1-k
      G.uShaft.value = k*1.45
      if ((k*32|0)!==(this.light*32|0)) skyLight()
      this.light=k
    }
    const angle = .261 + Math.sin(s.t*.86)*.94*(c.action==='beacon' ? 1-smooth(.18,.84,c.travel) : 1)
    this.ray.material.uniforms.axis.value.set(Math.sin(angle),-.008,-Math.cos(angle))
    w.visible = f.pos.y<19 && !!s.step && c.action!=='ascend'
    const d= c.distance
    if (w.visible) {
      w.position.copy(c.target.p).setY(0)
      w.rotation.y=Math.atan2(c.forward.x,c.forward.z)
      w.material.uniforms.surge.value=flash
      this.reef.set(w.position.x,w.position.z,.88)
    } else this.reef.set(-1076,-2410,s.step?0:1)
    if ((this.mist-=dt)>0 || d>85 || f.pos.y>19 || !w.visible && s.step) return
    this.mist=.079
    const side=Math.random()<.5?-1:1
    this.p.copy(c.target.p).addScaledVector(c.right,side*(5+Math.random()*6)).setY(2+3*flash)
    this.v.copy(c.forward).multiplyScalar(-4-flash*7).setY(4+flash*3)
    fx.emit(1,this.p,this.v,5,4,.9+flash*.7,.87)
    fx.emit(1,this.p,this.v,6,6,.18,.72)
  }
  dispose() {
    this.restore()
    this.group.removeFromParent(); this.reef.set(0,0,0)
    this.stones.dispose()
    for (const o of [this.stones,this.ray,this.wave]) { o.geometry.dispose(); o.material.dispose() }
  }
}
