// 粒子（雪塵、白霧、蒸氣、水花、泡泡、星光）、風雪、光路、目標圈、叫聲的波紋
import * as THREE from 'three'
import type { Frame } from '../contract'
import { FRAG, VERT, mat } from './glsl'
const quad = () => { const q = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.instanceCount = 0; return g }
/** 種類：0 柔軟的雪霧 1 雪粒 2 白氣／蒸氣 3 水滴 4 泡泡 5 星光 6 波紋圈（貼地） 7 直立的聲波圈 8 愛心暖光 */
export class Puffs {
  static CAP = 420; mesh: THREE.Mesh; private a: THREE.InstancedBufferAttribute; private b: THREE.InstancedBufferAttribute; private c: THREE.InstancedBufferAttribute; private at = 0; private lo = 1e9; private hi = -1; private used = 0
  constructor() {
    const g = quad(), mk = (n: number) => { const x = new THREE.InstancedBufferAttribute(new Float32Array(Puffs.CAP * n), n); x.setUsage(THREE.DynamicDrawUsage); return x }; this.a = mk(4); this.b = mk(4); this.c = mk(4); (this.b.array as Float32Array).fill(0); g.setAttribute('pa', this.a); g.setAttribute('pb', this.b); g.setAttribute('pc', this.c)
    // pa 位置＋出生時間；pb 速度＋壽命；pc 大小、種類、亂數、朝向
    const m = mat(VERT + /* glsl */`in vec4 pa,pb,pc; out vec3 vW; out vec2 vU; out float vA; flat out vec2 vK; void main(){ float t=uTime-pa.w, k=t/max(pb.w,.01); vU=position.xy; vK=pc.yz; vW=pa.xyz; if(k<0.||k>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; }
      float ty=pc.y; vec3 v=pb.xyz; vec3 p=pa.xyz; float drag=ty==3.?.25:ty==4.?.6:1.8; p+=v*(1.-exp(-t*drag))/drag; if(ty<1.5) p.y-=.5*(ty<.5?.35:3.2)*t*t; if(ty==3.) p.y-=4.9*t*t; if(ty==4.){ p.y+=t*(.5+pc.z*.8); p.xz+=.05*sin(t*7.+pc.z*30.); } if(ty==2.) p.y+=.10*t; if(ty<2.5&&ty!=1.) p.xz+=uWind.xy*uWind.z*2.6*t*(ty==2.?1.2:.8);
      float s=pc.x*(ty<.5?.45+1.5*k:ty==2.?.35+1.9*k:ty==5.?sin(k*3.14)*(1.):ty>=6.&&ty<8.?.15+k*3.:ty==8.?.6+.9*k:1.); vA=ty<.5?(1.-k)*(1.-k)*smoothstep(0.,.08,k):ty==2.?(1.-k)*smoothstep(0.,.15,k):ty==5.?1.:1.-k*k;
      if(ty==6.){ p+=vec3(position.x*s,.03,position.y*s); } else if(ty==7.){ float y=pc.w; vec3 r=vec3(cos(y),0.,-sin(y)); p+=r*position.x*s+vec3(0,position.y*s,0); } else { float a=pc.z*6.28+(ty<2.5?t*.5*(pc.z-.5):0.); vec2 q=ty==5.?position.xy:rot(a)*position.xy; if(ty==1.||ty==3.){ q=position.xy; vec4 vv=viewMatrix*vec4(v-vec3(0,ty==3.?9.8*t:3.2*t,0),0.); vec2 dd=normalize(vv.xy+1e-3); q=q.x*vec2(-dd.y,dd.x)*.55+q.y*dd*(1.+.05*length(vv.xy)); } p=(inverse(viewMatrix)*(viewMatrix*vec4(p,1.)+vec4(q*s,0.,0.))).xyz; } vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      FRAG + /* glsl */`in vec3 vW; in vec2 vU; in float vA; flat in vec2 vK; void main(){ float r=length(vU), ty=vK.x; vec3 lit=uSunC*.24+uSky*.75+uGnd*.35, c=lit; float a=0.; float nr=smoothstep(.35,1.1,length(uEye-vW));
        if(ty<.5){ float n=texture(uNoiseT,vU*.23+vK.y).r; a=smoothstep(1.,.15,r+(.5-n)*1.0)*vA*.62; c=mix(uSky*.8+uGnd*.4,lit*1.12,sat(vU.y*.5+.55)); } else if(ty<1.5){ a=smoothstep(1.,.3,r)*vA; c=lit*1.25; } else if(ty<2.5){ float n=texture(uNoiseT,vU*.19+vK.y).r; a=smoothstep(1.,.0,r+(.5-n)*.8)*vA*.34; c=lit*1.1+uSunC*.10; }
        else if(ty<3.5){ a=smoothstep(1.,.5,r)*vA*.85; c=lit*1.2; } else if(ty<4.5){ a=(smoothstep(.72,.95,r)*smoothstep(1.,.96,r)*.8+smoothstep(.28,.0,length(vU-vec2(-.35,.4)))*.9+.10*step(r,.96))*vA; c=vec3(.55,.9,1.)*(.7+uSunC*.15); } else if(ty<5.5){ float s=max(0.,1.-abs(vU.x*vU.y)*22.-r*.6)*smoothstep(1.,.2,r); a=s; c=vec3(1.6,1.05,.45); } else if(ty<7.5){ a=smoothstep(.06,.0,abs(r-.90))*vA*.9+smoothstep(.9,.3,r)*.0; c=vec3(1.5,.92,.38); } else { vec2 h=vU*vec2(1.15,1.15)+vec2(0,.12); float f=length(vec2(h.x,h.y-.62*sqrt(abs(h.x)+.001))); a=smoothstep(.72,.62,f)*vA; c=mix(vec3(1.5,.55,.30),vec3(1.8,.9,.5),smoothstep(.6,.1,f)); }
        a*=nr; if(a<.004) discard; if(ty>=4.5) { oC=vec4(sat(pow(c*.72,vec3(1./2.2))),a); return; } put(fogged(c,vW),a); }`, { transparent: true, depthWrite: false, side: THREE.DoubleSide })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; g.instanceCount = Puffs.CAP; for (let i = 0; i < Puffs.CAP; i++) this.a.setW(i, -1e4)
  }
  add(ty: number, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, t: number, yaw = 0) { const i = this.at; this.at = (i + 1) % Puffs.CAP; this.a.setXYZW(i, x, y, z, t); this.b.setXYZW(i, vx, vy, vz, life); this.c.setXYZW(i, size, ty, Math.random(), yaw); this.lo = Math.min(this.lo, i); this.hi = Math.max(this.hi, i); this.used++ }
  flush() { if (this.hi < 0) return; for (const q of [this.a, this.b, this.c]) { q.clearUpdateRanges(); q.addUpdateRange(this.lo * 4, (this.hi - this.lo + 1) * 4); q.needsUpdate = true } this.lo = 1e9; this.hi = -1 }
}
/** 空中的雪：鏡頭四周一個會循環的盒子。水下變成浮游的微粒 */
export function flakes(n: number) {
  const g = quad(), a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); g.setAttribute('ra', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n
  const m = mat(VERT + /* glsl */`in vec4 ra; out vec2 vU; out float vA; out vec3 vW; uniform vec3 uDrift; void main(){ bool uw=uUnder>.5; float w=uWind.z; vec3 B=uw?vec3(14.,9.,14.):vec3(18.,9.,18.); vec3 v=uw?vec3(.05,.03,.04):vec3(uWind.x*(.6+w*17.),-.55-w*1.2,uWind.y*(.6+w*17.))*(.75+.5*ra.w); vec3 p=ra.xyz*B+uDrift*(.75+.5*ra.w)+vec3(sin(uTime*1.3+ra.w*40.),cos(uTime*1.1+ra.x*40.),sin(uTime+ra.y*40.))*(.10+w*.15); p=mod(p-uEye,B)-B*.5; float d=length(p); vec3 c=p+uEye; vW=c; vec4 q=viewMatrix*vec4(c,1.); vec4 vv=viewMatrix*vec4(v,0.); vec2 dir=length(vv.xy)>.01?normalize(vv.xy):vec2(0,1); float s=mix(.006,.013,ra.w)*(uw?.8:1.+w*1.5); float st=uw?1.:1.+min(length(vv.xy)*.50,7.)*w; q.xy+=position.x*vec2(-dir.y,dir.x)*s+position.y*dir*s*st; vU=position.xy; vA=smoothstep(.4,1.3,d)*smoothstep(B.x*.5,B.x*.34,d)*(uw?.35:mix(.0,1.,step(ra.w,.16+w*1.1)))*(ra.z*.5+.5); if(vA<=0.) { gl_Position=vec4(2.); return; } gl_Position=projectionMatrix*q; }`,
    FRAG + 'in vec2 vU; in float vA; in vec3 vW; void main(){ float a=smoothstep(1.,.2,length(vU))*vA; if(a<.01) discard; vec3 c=(uUnder>.5?vec3(.5,.8,.85)*.7:uSunC*.26+uSky*1.3+uGnd*.5); put(c*(1.25+uWind.z*.7),a*.9); }', { transparent: true, depthWrite: false, side: THREE.DoubleSide, u: { uDrift: { value: new THREE.Vector3() } } })
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 7; return o
}
/** 風雪的一團團白幕：幾片很大的柔邊雲橫著飄過 */
export function veils(n = 9) {
  const g = quad(), a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = (i * .618 + (i % 4) * .27) % 1; g.setAttribute('ra', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n
  const o = new THREE.Mesh(g, mat(VERT + /* glsl */`in vec4 ra; out vec2 vU; out float vA; flat out float vR; void main(){ vec3 B=vec3(34.,6.,34.); vec3 p=ra.xyz*B+vec3(uWind.x,0.,uWind.y)*uTime*(5.+5.*ra.w)*1.2; p=mod(p-uEye,B)-B*.5; p.y=mix(-.6,1.6,ra.y); float d=length(p.xz); vec4 q=viewMatrix*vec4(p+vec3(uEye.x,uFocus.y,uEye.z),1.); q.xy+=position.xy*vec2(6.5,2.1)*(.7+ra.w*.6); vU=position.xy; vR=ra.w; vA=smoothstep(3.,8.,d)*smoothstep(17.,11.,d)*uWind.z; gl_Position=projectionMatrix*q; }`,
    FRAG + 'in vec2 vU; in float vA; flat in float vR; void main(){ float n=texture(uNoiseT,vU*vec2(.32,.14)+vec2(vR*7.-uTime*.05,vR)).r; float a=smoothstep(1.,.0,length(vU*vec2(1.,1.1))+(.5-n)*1.3)*vA*.62*smoothstep(1.,.55,abs(vU.x))*smoothstep(1.,.45,abs(vU.y)); if(a<.004) discard; put(uFogC*1.7+uSunC*.07,a); }', { transparent: true, depthWrite: false }))
  o.frustumCulled = false; o.renderOrder = 5; return o
}
/** 光路：一串往前流的光點，夜裡會發光、雪上有深色外圈 */
export class Path {
  mesh: THREE.Mesh; private a = new THREE.InstancedBufferAttribute(new Float32Array(90 * 4), 4); ring: THREE.Mesh; private g = quad()
  constructor() {
    this.a.setUsage(THREE.DynamicDrawUsage); this.g.setAttribute('pa', this.a); this.mesh = new THREE.Mesh(this.g, mat(VERT + /* glsl */`in vec4 pa; out vec2 vU; out float vK; void main(){ vU=position.xy; vK=pa.w; float s=.115*(.75+.45*vK); vec3 p=pa.xyz; if(uUnder>.5){ vec4 q=viewMatrix*vec4(p,1.); q.xy+=position.xy*s*1.2; gl_Position=projectionMatrix*q; } else { p+=vec3(position.x,0.,position.y)*s*vec3(1.,1.,1.)+vec3(0,.05,0); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); } }`,
      FRAG + 'in vec2 vU; in float vK; void main(){ float r=length(vU); float a=smoothstep(1.,.86,r); if(a<.01) discard; vec3 c=mix(vec3(.10,.13,.24),mix(vec3(1.,.60,.16),vec3(1.,.88,.55),vK),smoothstep(.74,.60,r)); oC=vec4(c,a*(r>.68?.55:.95)); }', { transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 3
    const p = new THREE.PlaneGeometry(2, 2); p.rotateX(-Math.PI / 2); this.ring = new THREE.Mesh(p, mat(VERT + 'uniform vec4 uRing; out vec2 vU; void main(){ vU=position.xz; vec3 p=uRing.xyz+position*uRing.w*1.25; p.y=uRing.y+.07; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
      FRAG + 'in vec2 vU; uniform float uHot; void main(){ float r=length(vU)*1.25, a=atan(vU.y,vU.x); float puls=.5+.5*sin(uTime*4.); float line=smoothstep(.075,.045,abs(r-1.)), dark=smoothstep(.12,.07,abs(r-1.))*.5; float in_=smoothstep(1.,.2,r)*(.10+.16*uHot+.06*puls)*step(r,1.); float dash=mix(step(.32,fract(a*2.546+uTime*.35)),1.,uHot); float ar=line*dash; float al=max(max(ar,dark*dash),in_); if(al<.01) discard; oC=vec4(mix(vec3(.08,.11,.22),vec3(1.,.70,.24)*(1.+.25*uHot),max(ar,step(dark*dash,in_))),al); }', { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, u: { uRing: { value: new THREE.Vector4() }, uHot: { value: 0 } } })); this.ring.frustumCulled = false; this.ring.renderOrder = 3
  }
  update(f: Frame) {
    const n = Math.min(f.path.n, 200), D = f.path.data, A = this.a.array as Float32Array; let k = 0
    if (n > 1) { let acc = 0; const gap = f.under ? .9 : .52, flow = (f.t * 1.1) % gap; let next = .7 + flow; for (let i = 1; i < n && k < 90; i++) { const o = i * 3, x0 = D[o - 3], y0 = D[o - 2], z0 = D[o - 1], dx = D[o] - x0, dy = D[o + 1] - y0, dz = D[o + 2] - z0, l = Math.hypot(dx, dy, dz); while (next <= acc + l && k < 90) { const u = (next - acc) / (l || 1); A.set([x0 + dx * u, y0 + dy * u, z0 + dz * u, .5 + .5 * Math.sin(next * 1.6 - f.t * 6)], k * 4); k++; next += gap } acc += l } }
    this.g.instanceCount = k; this.mesh.visible = k > 0; if (k) { this.a.clearUpdateRanges(); this.a.addUpdateRange(0, k * 4); this.a.needsUpdate = true }
    const r = f.ring; this.ring.visible = r.r > 0 && !f.under; const u = (this.ring.material as THREE.RawShaderMaterial).uniforms; u.uRing.value.set(r.x, r.y, r.z, r.r); u.uHot.value = r.hot ? 1 : 0
  }
}
