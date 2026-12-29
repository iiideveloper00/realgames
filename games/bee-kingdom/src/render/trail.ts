import * as T from 'three'
import type { GameState } from '../game/contract'

const amber = 0xffcd54
const front = new T.Vector3(0,0,1)
const overlay = { transparent:true, depthWrite:false, blending:T.AdditiveBlending, side:T.DoubleSide, forceSinglePass:true }
export class Trail {
  private p = new T.BufferAttribute(new Float32Array(128*3),3).setUsage(T.DynamicDrawUsage)
  private d = new T.BufferAttribute(new Float32Array(128*4),4).setUsage(T.DynamicDrawUsage)
  private u = { clock:{value:0}, nearEnd:{value:1}, hue:{value:new T.Color(amber)}, span:{value:1} }
  readonly mesh: T.Mesh
  constructor() {
    const g = new T.BufferGeometry().setAttribute('position',this.p).setAttribute('tangentD',this.d)
    const ix:number[]=[]
    for(let i=0;i<126;i+=2) ix.push(i,i+1,i+2,i+1,i+3,i+2)
    g.setIndex(ix)
    const m = new T.ShaderMaterial({ ...overlay, uniforms:this.u,
      vertexShader:`
      attribute vec4 tangentD;
      varying vec2 st;
      uniform float nearEnd;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        vec3 v=mat3(viewMatrix)*tangentD.xyz;
        vec3 side=cross(p.xyz,v);
        st=vec2(float(gl_VertexID%2)*2.-1.,tangentD.w);
        p.xyz+=side/max(.00001,length(side))*st.x*(.24*nearEnd+min(1.2,length(p.xyz)*.009));
        gl_Position=projectionMatrix*p;
      }`,
      fragmentShader:`
      varying vec2 st;
      uniform float clock,nearEnd,span;
      uniform vec3 hue;
      float fleck(vec2 q,float id){
        float x=fract(sin(floor(q.y)*47.3+id)*945.4);
        vec2 xy=vec2(q.x+(x-.5)*1.2,(fract(q.y)-.5)*4.);
        return exp(-dot(xy,xy)*(18.+x*38.))*(1.+x);
      }
      void main(){
        float u=st.y/nearEnd, v=u-clock*3.8;
        float particles=fleck(vec2(st.x,v*.68),2.)+fleck(vec2(st.x,v*.44+2.),8.);
        float a=smoothstep(.32,1.95,u)*(1.-smoothstep(.84,1.,abs(st.x)));
        a*=1.-.55*smoothstep(.96,1.,st.y/span);
        float haze=exp(-st.x*st.x*5.)*(.112+.057*cos(v*2.2));
        gl_FragColor=vec4(hue*1.9,a*(haze+particles));
      }` })
    this.mesh = new T.Mesh(g,m)
    this.mesh.frustumCulled=false
    this.mesh.visible=false
  }
  update(path:GameState['path'], t:number, near=1, hue:T.ColorRepresentation=amber) {
    const n=Math.min(64,path.n), a=path.pts
    this.mesh.visible=n>1
    if(n<2) return
    this.u.clock.value=t
    this.u.nearEnd.value=Math.max(.18,near)
    this.u.hue.value.set(hue)
    // 累積真正的公分距離，轉彎或取樣點忽密忽疏時光點仍等速。
    let s=0
    for(let i=0;i<n;i++) {
      const j=3*i, l=Math.max(0,j-3), r=Math.min((n-1)*3,j+3)
      s+=Math.hypot(a[j]-a[l],a[j+1]-a[l+1],a[j+2]-a[l+2])
      for(let k=i*2;k<i*2+2;k++) {
        this.p.setXYZ(k,a[j],a[j+1],a[j+2])
        this.d.setXYZW(k,a[r]-a[l],a[r+1]-a[l+1],a[r+2]-a[l+2],s)
      }
    }
    this.u.span.value=Math.max(.01,s)
    for(const attr of [this.p,this.d]){
      attr.clearUpdateRanges()
      attr.addUpdateRange(0,2*n*attr.itemSize)
      attr.needsUpdate=true
    }
    this.mesh.geometry.setDrawRange(0,(n-1)*6)
  }
}

// Stage 的既有介面只傳目標座標與互動半徑，草原更新時補上可見花徑及實際距離。
const targets=new WeakMap<T.Vector3,GameState>()
export function meadowTarget(s:GameState) {
  if(s.target?.place==='meadow')targets.set(s.target.p,s)
}
export class Ring {
  private u={clock:{value:0},opacity:{value:1},hue:{value:new T.Color(amber)}}
  readonly mesh=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.ShaderMaterial({
    ...overlay, uniforms:this.u,
    vertexShader:`varying vec2 p;
      void main(){p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;
      uniform vec3 hue;
      uniform float clock,opacity;
      void main(){
        float radius=length(p);
        if(radius<.76||radius>1.)discard;
        float angle=atan(p.y,p.x);
        float band=angle*10.185916+clock*.92;
        float seed=fract(sin(floor(band)*41.13)*4731.31);
        float d=radius-.88-.034*sin(5.*angle+clock)-.062*(seed-.5);
        vec2 q=vec2((fract(band)-.5)*.086,d);
        float fleck=exp(-dot(q,q)*(1800.+2600.*seed));
        float halo=.093*exp(-d*d*380.);
        gl_FragColor=vec4(hue*1.52,opacity*(halo+fleck*(.34+.48*seed)));
      }`
  }))
  constructor(){ this.mesh.visible=false }
  update(p:T.Vector3, n:T.Vector3, radius:number, t:number, hue:T.ColorRepresentation=amber) {
    const state=targets.get(p),goal=state?.target
    let strength=1
    if(state && goal?.p===p && state.place==='meadow'){
      strength=T.MathUtils.smoothstep(state.bee.p.distanceTo(p),goal.r,goal.r*1.53)
      // 採蜜的第一個落腳點可能在花瓣邊，圈要跟著花面傾斜並留在花徑內。
      if(goal.icon==='flower'||goal.icon==='sunflower'||goal.icon==='foxglove'){
        for(const flower of state.flowers){
          const offset=flower.p.distanceTo(p)
          if(offset>flower.r)continue
          n=flower.n
          radius=Math.min(radius,Math.max(.12,flower.r-offset))
          break
        }
      }
    }
    this.u.opacity.value=strength
    this.mesh.visible=strength>0
    this.mesh.position.copy(p).addScaledVector(n,.06+radius*.045)
    this.mesh.quaternion.setFromUnitVectors(front,n)
    this.mesh.scale.setScalar(radius)
    this.u.clock.value=t
    this.u.hue.value.set(hue)
  }
}
