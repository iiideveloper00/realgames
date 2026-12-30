// 粒子（雪塵、白霧、蒸氣、水花、泡泡、星光）、風雪、光路、目標圈、叫聲的波紋
import * as THREE from 'three'
import type { Frame } from '../contract'
import { FRAG, VERT, mat } from './glsl'
const quad = () => { const q = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.instanceCount = 0; return g }
/** 種類：0 柔軟的雪霧 1 雪粒 2 白氣／蒸氣 3 水滴 4 泡泡 5 星光 6 波紋圈（貼地） 7 直立的聲波圈 8 愛心暖光 */
export class Puffs {
  liveUntil=0
  static CAP = 420; mesh: THREE.Mesh; private a: THREE.InstancedBufferAttribute; private b: THREE.InstancedBufferAttribute; private c: THREE.InstancedBufferAttribute; private at = 0; private pending = 0;
  constructor() {
    const g = quad(), mk = (n: number) => { const x = new THREE.InstancedBufferAttribute(new Float32Array(Puffs.CAP * n), n); x.setUsage(THREE.DynamicDrawUsage); return x }; this.a = mk(4); this.b = mk(4); this.c = mk(4); (this.b.array as Float32Array).fill(0); g.setAttribute('pa', this.a); g.setAttribute('pb', this.b); g.setAttribute('pc', this.c)
    // pa 位置＋出生時間；pb 速度＋壽命；pc 大小、種類、亂數、朝向
    const m = mat(VERT + /* glsl */`in vec4 pa,pb,pc; out vec3 vW; out vec2 vU; out float vA,vGround; flat out vec2 vK; void main(){ float t=uTime-pa.w, k=t/max(pb.w,.01); vU=position.xy; vK=pc.yz; vW=pa.xyz; if(k<0.||k>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; }
      float ty=pc.y; vec3 v=pb.xyz; vec3 p=pa.xyz; float drag=ty==3.?.25:ty==4.?.6:1.8; p+=v*(1.-exp(-t*drag))/drag; if(ty<1.5) p.y-=.5*(ty<.5?.35:3.2)*t*t; if(ty==3.) p.y-=4.9*t*t; if(ty==4.){ p.y+=t*(.5+pc.z*.8); p.xz+=.05*sin(t*7.+pc.z*30.); } if(ty==2.) p.y+=.10*t; if(ty<2.5&&ty!=1.) p.xz+=uWind.xy*uWind.z*2.6*t*(ty==2.?1.2:.8);
      float s=pc.x*(ty<.5?.45+1.5*k:ty==2.?.35+1.9*k:ty==5.?sin(k*3.14)*(1.):ty>=6.&&ty<8.?.15+k*3.:ty==8.?.6+.9*k:1.); vA=ty<.5?(1.-k)*(1.-k)*smoothstep(0.,.08,k):ty==2.?(1.-k)*smoothstep(0.,.15,k):ty==5.?1.:1.-k*k;
      if(ty==6.){ vec2 wave=rot(pc.z*6.28)*position.xy; p+=vec3(wave.x*s,.06,wave.y*s*.81); } else if(ty==7.){ float y=pc.w; vec3 r=vec3(cos(y),0.,-sin(y)); p+=r*position.x*s+vec3(0,position.y*s,0); } else { float a=pc.z*6.28+(ty<2.5?t*.5*(pc.z-.5):0.); vec2 q=ty==5.?position.xy:rot(a)*position.xy; if(ty==1.||ty==3.){ q=position.xy; vec4 vv=viewMatrix*vec4(v-vec3(0,ty==3.?9.8*t:3.2*t,0),0.); vec2 dd=normalize(vv.xy+1e-3); q=q.x*vec2(-dd.y,dd.x)*.55+q.y*dd*(1.+.05*length(vv.xy)); } p=(inverse(viewMatrix)*(viewMatrix*vec4(p,1.)+vec4(q*s,0.,0.))).xyz; } vGround=(p.y-pa.y)/max(s,.001); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      FRAG + /* glsl */`in vec3 vW; in vec2 vU; in float vA,vGround; flat in vec2 vK; void main(){ float r=length(vU), ty=vK.x; vec3 lit=uSunC*.24+uSky*.75+uGnd*.35, c=lit; float a=0.; float nr=smoothstep(.35,1.1,length(uEye-vW));
        if(ty<.5){ float n=texture(uNoiseT,vU*.23+vK.y).r; a=(1.-smoothstep(.04,1.,r+(.5-n)*.86))*(1.-smoothstep(.59,1.,r))*smoothstep(-.33,.16,vGround)*vA*.43; c=mix(uSky*.8+uGnd*.4,lit*1.12,sat(vU.y*.5+.55)); } else if(ty<1.5){ a=(1.-smoothstep(.05,.99,r))*vA; c=lit*1.25; } else if(ty<2.5){ float n=texture(uNoiseT,vU*.19+vK.y).r; a=(1.-smoothstep(.0,1.,r+(.5-n)*.8))*(1.-smoothstep(.6,1.,r))*vA*.37; c=lit*1.28+uSunC*.10; }
        else if(ty<3.5){ a=(1.-smoothstep(.06,.97,r))*vA*.79; c=lit*1.2; } else if(ty<4.5){ float glint=1.-smoothstep(.02,.41,length(vU-vec2(-.23,.29)));
          a=(glint+.28*(1.-smoothstep(.25,.94,r)))*vA*smoothstep(.78,1.95,length(uEye-vW)); c=vec3(.62,1.,1.12); } else if(ty<5.5){ float s=max(0.,1.-abs(vU.x*vU.y)*22.-r*.6)*smoothstep(1.,.2,r); a=s; c=vec3(1.6,1.05,.45); } else if(ty<6.5){
          vec2 spray=texture(uNoiseT,vU*.22+vK.y).rb;
          float crest=abs(r-.66+(spray.x-.5)*.42);
          a=(1.-smoothstep(.012,.21,crest))*smoothstep(.34,.71,spray.y)*vA*.66;
          c=vec3(.52,.82,.93)*(uSky+uSunC*.19);
        }else if(ty<7.5){ a=(1.-smoothstep(.0,.070,abs(r-.89)))*vA*.86; c=vec3(1.5,.92,.38); } else { vec2 h=vU*vec2(1.15,1.15)+vec2(0,.12); float f=length(vec2(h.x,h.y-.62*sqrt(abs(h.x)+.001))); a=smoothstep(.72,.62,f)*vA; c=mix(vec3(1.5,.55,.30),vec3(1.8,.9,.5),smoothstep(.6,.1,f)); }
        a*=nr; if(a<.004) discard;
        float gap=sceneDepth()-1./gl_FragCoord.w;
        if(gap<=0.)discard;
        a*=smoothstep(0.,ty<.5||ty==2.?.15:.032,gap);
        if(ty<4.5||ty==6.)c=tone(fogged(c,vW));
        oC=vec4(displayColor(c),a);
      }`, { transparent: true, depthTest:false, depthWrite: false, forceSinglePass:true, side: THREE.DoubleSide })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; g.instanceCount = Puffs.CAP; for (let i = 0; i < Puffs.CAP; i++) this.a.setW(i, -1e4)
  }
  add(ty: number, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, t: number, yaw = 0) { if(this.pending>=80)return; this.liveUntil=Math.max(this.liveUntil,t+life); const i = this.at; this.at = (i + 1) % Puffs.CAP; this.a.setXYZW(i, x, y, z, t); this.b.setXYZW(i, vx, vy, vz, life); this.c.setXYZW(i, size, ty, Math.random(), yaw); this.pending++ }
  uploaded=0
  flush() {
    this.uploaded=this.pending*48
    const n=this.pending
    if(!n)return
    // Split a wrapped run at index zero instead of resending the entire pool.
    for(const q of [this.a,this.b,this.c]){
      q.clearUpdateRanges()
      if(this.at<n)q.addUpdateRange((Puffs.CAP+this.at-n)*4,(n-this.at)*4)
      if(this.at)q.addUpdateRange(Math.max(0,this.at-n)*4,Math.min(n,this.at)*4)
      q.needsUpdate=true
    }
    this.pending=0
  }
}
// First draw the nine veils, then the three depth ranges of snow in the same batch.
export const VEILS = 9
export function flakes(n: number) {
  const g=quad(), a=new Float32Array((VEILS+n)*4)
  for(let i=0;i<VEILS*4;i++)a[i]=(i*.618+(i%4)*.27)%1
  for(let i=VEILS*4;i<a.length;i++)a[i]=Math.random()
  g.setAttribute('ra',new THREE.InstancedBufferAttribute(a,4))
  g.instanceCount=VEILS+n
  const m = mat(VERT + /* glsl */`in vec4 ra; out vec2 vU; out float vA; out vec3 vW; flat out float vType; uniform vec3 uDrift;
  void main(){
    bool uw=uUnder>.5; vType=ra.w; float w=uWind.z;
    if(gl_InstanceID<${VEILS}){
      if(uw||w<=.12){gl_Position=vec4(2.,2.,2.,1.);return;}
      bool low=uFog.z>.05&&gl_InstanceID<5;
      float width=low?11.:34.;
      vec2 p=ra.xz*width+uWind.xy*uTime*(5.+5.*ra.w)*1.2;
      p=mod(p-uEye.xz,width)-width*.5;
      float h=low?.07+.052*ra.y:mix(-.6,1.6,ra.y);
      vec4 q=viewMatrix*vec4(p.x+uEye.x,uFocus.y+h,p.y+uEye.z,1.);
      q.xy+=position.xy*(low?vec2(2.7,.19):vec2(6.5,2.1))*(.7+ra.w*.6);
      vU=position.xy;vType=-1.-ra.w;
      float d=length(p);
      vA=low?smoothstep(.65,1.5,d)*(1.-smoothstep(3.9,5.5,d))*uFog.z*2.8:
        smoothstep(3.,8.,d)*(1.-smoothstep(11.,17.,d))*uWind.z;
      if(vA*.17<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
      gl_Position=projectionMatrix*q;
      return;
    }
    if(uFog.z>.01&&!uw){
      // 同一批粒子分布在鏡頭前的三個深度範圍，沿風向斜落，仍由場景深度遮擋。
      float layer=mod(float(gl_InstanceID-${VEILS}),3.);
      float z=layer<.5?1.05+ra.z*1.72:layer<1.5?2.77+ra.z*2.55:5.32+ra.z*5.4;
      vec2 box=vec2(2.22/projectionMatrix[0][0],2.22/projectionMatrix[1][1])*z;
      float speed=(.62+.44*ra.w)*(1.-.12*layer);
      vec2 drift=uDrift.xy*vec2(.68,1.18)*speed;
      vec2 center=mod(ra.xy*box+drift,box)-box*.5;
      vec2 dir=normalize(vec2(-.68*(.6+w*12.),-1.18*(.65+w*2.3)));
      float size=(.0034+ra.w*.0036)*(1.+layer*.41);
      vec2 offset=position.x*vec2(-dir.y,dir.x)+position.y*dir*(1.5+w*2.5);
      vU=position.xy;vW=uEye+vec3(0.,0.,z);
      vA=(.53+.36*ra.y)*smoothstep(.05,.36,uFog.z);
      gl_Position=projectionMatrix*vec4(center+size*offset,-z,1.);
      return;
    }
    vec3 B=uw?vec3(14.,9.,14.):vec3(18.,9.,18.); vec3 v=uw?vec3(.05,.03,.04):vec3(uWind.x*(.6+w*12.),-.65-w*2.3,uWind.y*(.6+w*12.))*(.75+.5*ra.w); vec3 p=ra.xyz*B+uDrift*(.75+.5*ra.w)+vec3(sin(uTime*1.3+ra.w*40.),cos(uTime*1.1+ra.x*40.),sin(uTime+ra.y*40.))*(.10+w*.15); if(uw)p.y+=uTime*(.15+ra.w*.34); p=mod(p-uEye,B)-B*.5; float d=length(p); vec3 c=p+uEye; vW=c; vec4 q=viewMatrix*vec4(c,1.); vec4 vv=viewMatrix*vec4(v,0.); vec2 dir=length(vv.xy)>.01?normalize(vv.xy):vec2(0,1); float blur=1.-smoothstep(.65,3.1,d);
    float s=mix(.0032,.009,ra.w)*(uw?.74:1.+blur*.36);
    float st=uw?1.:1.+min(length(vv.xy)*.038,.52)*w;
    if(!uw)dir=normalize(dir+vec2(0.,-.08-ra.z*.14));
    q.xy+=position.x*vec2(-dir.y,dir.x)*s+position.y*dir*s*st;
    vU=position.xy; vA=smoothstep(.65,1.8,d)*(1.-smoothstep(B.x*.34,B.x*.5,d))*(uw?.62:mix(.0,1.,step(ra.w,.16+w*1.1)))*(ra.z*.5+.5); if(vA<=0.) { gl_Position=vec4(2.); return; } gl_Position=projectionMatrix*q; }`,
    FRAG + `in vec2 vU; in float vA; in vec3 vW; flat in float vType;
    void main(){
      if(vType<0.){
        float vR=-1.-vType;
        float n=texture(uNoiseT,vU*vec2(.32,.14)+vec2(vR*7.-uTime*.05,vR)).r;
        float a=(1.-smoothstep(.0,1.,length(vU*vec2(1.,1.1))+(.5-n)*1.3))*vA*.17*(1.-smoothstep(.55,1.,abs(vU.x)))*(1.-smoothstep(.45,1.,abs(vU.y)));
        if(a<.004) discard;
        put(uFogC*1.7+uSunC*.07,a);
        return;
      }
      vec2 q=vU; q.x+=q.y*q.y*(vType-.5)*.38;
      float r=dot(q,q),blur=1.-smoothstep(.9,3.2,length(uEye-vW));
      float a=(1.-smoothstep(.01,.92,r))*(1.-r*.74)*vA*(1.-.55*blur);
      if(a<.004) discard;
      vec3 c=uUnder>.5?vec3(.28,.59,.64):uSunC*.32+uSky*1.6+uGnd*.5;
      put(c*(1.36+uWind.z*.51),a);
    }`, { transparent: true, depthWrite: false, forceSinglePass:true, side: THREE.DoubleSide, u: { uDrift: { value: new THREE.Vector3() } } })
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 7; return o
}
/** 光路：一串往前流的光點，夜裡會發光、雪上有深色外圈 */
export class Path {
  mesh: THREE.Mesh; private a = new THREE.InstancedBufferAttribute(new Float32Array(90 * 4), 4); ring: THREE.Mesh; private g = quad()
  constructor() {
    this.a.setUsage(THREE.DynamicDrawUsage); this.g.setAttribute('pa', this.a); this.mesh = new THREE.Mesh(this.g, mat(VERT + /* glsl */`in vec4 pa; out vec2 vU; out float vK; void main(){ vU=rot(float(gl_InstanceID)*2.4)*position.xy; vK=pa.w; float s=.115*(.75+.45*vK); vec3 p=pa.xyz; if(uUnder>.5){ vec4 q=viewMatrix*vec4(p,1.); q.xy+=position.xy*s*.54; gl_Position=projectionMatrix*q; } else { p+=vec3(position.x,0.,position.y)*s*vec3(1.,1.,1.)+vec3(0,.05,0); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); } }`,
      FRAG + `in vec2 vU; in float vK; void main(){
        float dz=texture(uDepth,gl_FragCoord.xy/uCanvas).r-gl_FragCoord.z;
        float r=length(vU*vec2(1.07,.96))+.17*abs(vU.x*vU.y);
        float a=(1.-smoothstep(.08,.94,r))*smoothstep(-.00008,.00003,dz);
        if(a<.004)discard;
        oC=vec4(mix(vec3(.97,.42,.055),vec3(1.,.91,.55),vK),a*.93);
      }`, { depthTest:false, transparent: true, depthWrite: false, forceSinglePass:true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 3
    const p = new THREE.PlaneGeometry(2, 2); p.rotateX(-Math.PI / 2); this.ring = new THREE.Mesh(p, mat(VERT + 'uniform vec4 uRing; out vec2 vU; void main(){ vU=position.xz; vec3 p=uRing.xyz+position*uRing.w*1.25; p.y=uRing.y+.07; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
      FRAG + 'in vec2 vU; uniform float uHot; void main(){ if(gl_FragCoord.z>texture(uDepth,gl_FragCoord.xy/uCanvas).r+.00009)discard; float r=length(vU)*1.25, a=atan(vU.y,vU.x); float puls=.5+.5*sin(uTime*4.); float line=smoothstep(.075,.045,abs(r-1.)), dark=smoothstep(.12,.07,abs(r-1.))*.5; float in_=smoothstep(1.,.2,r)*(.10+.16*uHot+.06*puls)*step(r,1.); float dash=mix(step(.32,fract(a*2.546+uTime*.35)),1.,uHot); float ar=line*dash; float al=max(max(ar,dark*dash),in_); if(al<.01) discard; oC=vec4(mix(vec3(.08,.11,.22),vec3(1.,.70,.24)*(1.+.25*uHot),max(ar,step(dark*dash,in_))),al); }', { depthTest:false, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, u: { uRing: { value: new THREE.Vector4() }, uHot: { value: 0 } } })); this.ring.frustumCulled = false; this.ring.renderOrder = 3
  }
  update(f: Frame) {
    const n = Math.min(f.path.n, 200), D = f.path.data, A = this.a.array as Float32Array; let k = 0
    if (n > 1) { let acc = 0; const gap = f.under ? .9 : .52, flow = (f.t * 1.1) % gap; let next = (f.under ? 1.38 : .7) + flow; for (let i = 1; i < n && k < 90; i++) { const o = i * 3, x0 = D[o - 3], y0 = D[o - 2], z0 = D[o - 1], dx = D[o] - x0, dy = D[o + 1] - y0, dz = D[o + 2] - z0, l = Math.hypot(dx, dy, dz); while (next <= acc + l && k < 90) { const u = (next - acc) / (l || 1); A.set([x0 + dx * u, y0 + dy * u, z0 + dz * u, .5 + .5 * Math.sin(next * 1.6 - f.t * 6)], k * 4); k++; next += gap } acc += l } }
    this.g.instanceCount = k; this.mesh.visible = k > 0; if (k) { this.a.clearUpdateRanges(); this.a.addUpdateRange(0, k * 4); this.a.needsUpdate = true }
    const r = f.ring; this.ring.visible = r.r > 0 && !f.under; const u = (this.ring.material as THREE.RawShaderMaterial).uniforms; u.uRing.value.set(r.x, r.y, r.z, r.r); u.uHot.value = r.hot ? 1 : 0
  }
}
