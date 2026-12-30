// 海裡：魚群、豹斑海豹、從冰洞射下來的光、蛋（地上那顆）
import * as THREE from 'three'
import type { Frame } from '../contract'
import { HOLES, seaFloor } from '../field'
import { FRAG, VERT, mat } from './glsl'
function loft(rows: { z: number; y: number; w: number; h: number }[], n: number) { const P: number[] = [], ix: number[] = []; rows.forEach((r, i) => { for (let j = 0; j < n; j++) { const a = j / n * 6.2832; P.push(Math.sin(a) * r.w, r.y + Math.cos(a) * r.h, r.z); if (i < rows.length - 1) { const q = i * n + j, k = i * n + (j + 1) % n; ix.push(q, k, q + n, k, k + n, q + n) } } }); return { P, ix } }
function merge(parts: { P: number[]; ix: number[]; id: number }[]) { const P: number[] = [], ix: number[] = [], I: number[] = []; for (const p of parts) { const b = P.length / 3; P.push(...p.P); for (let i = 0; i < p.P.length / 3; i++) I.push(p.id); ix.push(...p.ix.map((k) => k + b)) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('pid', new THREE.Float32BufferAttribute(I, 1)); g.setIndex(ix); g.computeVertexNormals(); return g }
const SW = /* glsl */`uniform vec4 uA,uB; mat2 rr(float a){ return rot(a); }`
export class Sea {
  group = new THREE.Group()
  private flash=new THREE.Vector3()
  private heading=[NaN,NaN,NaN]
  private lastTime=-1
  private fishA = new THREE.InstancedInterleavedBuffer(new Float32Array(240 * 6), 6, 3); private fishG: THREE.InstancedBufferGeometry; private seal: THREE.Mesh; private rays: THREE.Mesh; private floor: THREE.Mesh; egg: THREE.Mesh
  constructor() {
    // 南極銀魚：側扁、尾鰭分叉，亮銀側面、深藍背
    const f = merge([{ ...loft([{ z: .11, y: 0, w: .001, h: .002 }, { z: .085, y: .001, w: .008, h: .014 }, { z: .04, y: 0, w: .012, h: .023 }, { z: -.03, y: 0, w: .009, h: .019 }, { z: -.085, y: 0, w: .003, h: .007 }], 6), id: 0 }, { P: [0, 0, -.08, 0, .030, -.13, 0, 0, -.108, 0, -.030, -.13], ix: [0, 1, 2, 0, 2, 3], id: 1 }]), g = new THREE.InstancedBufferGeometry(); g.index = f.index; for (const k in f.attributes) g.setAttribute(k, f.attributes[k]); g.setAttribute('fa', new THREE.InterleavedBufferAttribute(this.fishA, 4, 0)); g.setAttribute('fb', new THREE.InterleavedBufferAttribute(this.fishA, 2, 4)); g.instanceCount = 0; this.fishG = g; this.fishA.setUsage(THREE.DynamicDrawUsage)
    const fish = new THREE.Mesh(g, mat(VERT + `
      in vec4 fa; in vec2 fb; out vec3 vW,vN,vL; uniform vec3 uFlash; flat out float vFlash;
      void main(){
        float id=float(gl_InstanceID),seed=fract(id*.618034),phase=id*2.39996;
        float j=float(gl_InstanceID%3)-1.;
        vec3 p=position*(2.15+.78*seed),n=normal;
        vL=position;
        float proximity=1.-smoothstep(1.6,7.,distance(fa.xyz,uFocus));
        float turn=sin(uTime*2.8+fa.z*.43+phase*.08);
        float beat=sin(uTime*14.+phase+p.z*12.);
        p.x+=beat*.052*(1.-smoothstep(-.29,.09,p.z));
        mat2 a=rot(fb.x+.075*turn), b=rot(-fa.w-j*(.23+proximity*.93)-turn*.17);
        p.zy=a*p.zy;n.zy=a*n.zy;p.xz=b*p.xz;n.xz=b*n.xz;
        // The centre fish stays on the catchable simulation point. Its two
        // neighbours fan out and bank when a swimmer approaches.
        vec2 offset=rot(-fa.w)*vec2(.49+seed*1.16+proximity*1.18,1.19*sin(phase)+turn*.16)*j;
        vW=p+fa.xyz+vec3(offset.x,j*(.54+proximity*.51)*cos(phase+turn*.42),offset.y);
        vFlash=max(uFlash[min(2,gl_InstanceID/180)],smoothstep(.82,1.,turn)*.73);
        vN=n;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
      }`,FRAG + `
      flat in float vFlash; in vec3 vW,vN,vL;
      void main(){
        vec3 N=normalize(vN),V=normalize(uEye-vW);
        if(dot(N,V)<0.)N=-N;
        vec4 scales=surface(11.,vL.zy*12.);
        N=normalize(N+vec3(0.,scales.r-.5,scales.g-.5)*.31);
        float up=smoothstep(.001,.018,vL.y);
        vec3 c=mix(vec3(.50,.78,.81),vec3(.019,.062,.106),up);
        float spec=pow(sat(dot(reflect(-V,N),normalize(uSun+vec3(0,.7,0)))),5.+scales.a*14.);
        vec3 col=c*(.57+scales.b*.76)*(.43+.74*sat(N.y*.4+.6))*(uSky+uSunC*.16)*1.7;
        col+=vec3(.7,.95,1.)*spec*(uSunC*.22+.35);
        col+=polar(reflect(-V,N),.13)*vec3(.42,.82,1.)*(.18+.47*(1.-up));
        float stripe=1.-smoothstep(.001,.009,abs(vL.y-.002));
        col+=vec3(.72,1.38,1.6)*(stripe*.36+vFlash*(.22+.75*stripe))*(.37+.63*abs(dot(N,V)));
        if(length(vL.zy-vec2(.08,.004))<.006)col=vec3(.006);
        put(fogged(col,vW),1.);
      }`, { side: THREE.DoubleSide, u:{uFlash:{value:this.flash}} })); fish.frustumCulled = false; fish.name = 'fish'; this.group.add(fish)
    // 豹斑海豹：3 公尺長、頭大像爬蟲、嘴裂長、前鰭長
    const S = (z: number, y: number, w: number, h: number) => ({ z, y, w, h }), body = loft([S(1.52, .02, .012, .012), S(1.50, .02, .055, .045), S(1.42, .03, .095, .068), S(1.30, .045, .128, .098), S(1.17, .05, .150, .128), S(1.02, .035, .150, .140), S(.86, .01, .168, .160), S(.62, -.01, .235, .225), S(.30, -.01, .285, .270), S(-.05, 0, .285, .262), S(-.45, 0, .235, .215), S(-.85, 0, .160, .142), S(-1.15, 0, .098, .082), S(-1.34, 0, .060, .045), S(-1.40, 0, .01, .01)], 22), jaw = loft([S(1.44, -.045, .008, .006), S(1.41, -.045, .055, .020), S(1.30, -.048, .088, .032), S(1.12, -.050, .108, .050), S(.98, -.05, .06, .05)], 12)
    const fin = (s: number, z0: number, L: number, back: number, w: number, y: number) => { const r = loft([0, .25, .6, .88, 1].map((t) => ({ z: t, y: 0, w: w * Math.sqrt(Math.max(.02, 1 - t ** 4)) * (1 - .35 * t), h: .024 * (1 - t) + .004 })), 8), P: number[] = []; for (let i = 0; i < r.P.length; i += 3) { const a = r.P[i], b = r.P[i + 1], t = r.P[i + 2]; P.push(s * (.12 + t * L * .8), y - t * .12 + b, z0 - t * back + a) } return { P, ix: r.ix } }
    const tail = (s: number) => { const r = loft([0, .3, .7, 1].map((t) => ({ z: t, y: 0, w: .05 + .085 * t * (1 - .45 * t ** 3), h: .016 * (1 - t) + .004 })), 8), P: number[] = []; for (let i = 0; i < r.P.length; i += 3) { const a = r.P[i], b = r.P[i + 1], t = r.P[i + 2]; P.push(s * (.028 + t * .07) + b, a - .01, -1.27 - t * .30 - Math.abs(a) * -.35 * t) } return { P, ix: r.ix } }
    const sg = merge([{ ...body, id: 0 }, { ...jaw, id: 1 }, { ...fin(1, .52, .62, .34, .13, -.12), id: 2 }, { ...fin(-1, .52, .62, .34, .13, -.12), id: 2 }, { ...tail(1), id: 3 }, { ...tail(-1), id: 3 }])
    this.seal = new THREE.Mesh(sg, mat(VERT + SW + 'in float pid; out vec3 vW,vN,vL; flat out float vI; void main(){ vec3 p=position,n=normal; vL=p; vI=pid; float bite=uB.z; if(pid==1.){ vec3 o=vec3(0,.0,1.02); mat2 m=rot(bite*.70); p-=o; p.yz=m*p.yz; n.yz=m*n.yz; p+=o; } if(pid==0.&&p.z>1.0){ vec3 o=vec3(0,.02,1.0); mat2 m=transpose(rot(bite*.24)); p-=o; p.yz=m*p.yz; n.yz=m*n.yz; p+=o; } float t=smoothstep(.9,-1.5,p.z); float w=sin(uB.x*6.2832-p.z*2.2)*.26*t*t; p.x+=w; if(pid==2.) p.y+=sin(uB.x*6.2832)*.08*abs(p.x); float wn=cos(uB.x*6.2832-p.z*2.2)*.5*t; n.z+=n.x*wn; mat2 r=rot(uB.y); p.xy=r*p.xy; n.xy=r*n.xy; mat2 a=rot(-uB.w), b=rot(-uA.w); p.zy=a*p.zy; n.zy=a*n.zy; p.xz=b*p.xz; n.xz=b*n.xz; vW=p+uA.xyz; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }',
      FRAG + 'in vec3 vW,vN,vL; flat in float vI; uniform float uWarn; void main(){ vec3 N=normalize(vN),V=normalize(uEye-vW); if(dot(N,V)<0.)N=-N; vec4 hide=surface(15.,vL.zy*vec2(2.1,3.)+vL.x*.58); N=normalize(N+vec3(0.,hide.r-.5,hide.g-.5)*.22); float nz=texture(uNoiseT,vL.zy*vec2(1.1,1.6)+vL.x*.3).b, n2=texture(uNoiseT,vL.zx*vec2(2.3,2.6)+.3).b; float bel=smoothstep(.06,-.10,vL.y+(nz-.5)*.12); vec3 c=mix(vec3(.115,.128,.145),vec3(.56,.57,.56),bel); float sp=smoothstep(.66,.73,nz)+smoothstep(.68,.74,n2); c=mix(c,mix(vec3(.42,.43,.43),vec3(.07,.075,.085),bel),sat(sp)*.8); if(vI>=2.) c=vec3(.085,.095,.11)*(1.+nz*.5); float my=vL.y-(-.012+.018*smoothstep(1.45,1.1,vL.z)); if(vI<.5&&vL.z>1.08) c=mix(c,vec3(.03,.02,.025),smoothstep(.012,.004,abs(my))); if(vI==1.&&vL.y>-.035) c=vec3(.42,.13,.12); vec2 e=vec2(vL.z-1.27,vL.y-.092); if(vI<.5&&length(e*vec2(1.,1.15))<.021&&abs(vL.x)>.05){ c=vec3(.008); c+=pow(sat(dot(N,normalize(V+vec3(0,1,0)))),60.); } vec3 A=vec3(.35,.72,.9)*(uSky*.9+uSunC*.13)*(.42+.75*sat(N.y*.5+.5)); float ca=pow(texture(uNoiseT,vW.xz*.16+uTime*.05).g*texture(uNoiseT,vW.xz*.13-uTime*.06).g,3.); vec3 col=polar(reflect(-V,N),hide.a)*vec3(.05,.12,.16)+c*A*(1.8+.8*hide.b)+c*ca*sat(N.y)*1.3+vec3(.35,.7,.8)*pow(1.-sat(dot(N,V)),4.)*(.39-.4*hide.a); col=mix(col,col+vec3(.9,.2,.06)*pow(1.-sat(dot(N,V)),3.),uWarn*.7); put(fogged(col,vW),1.); }', { side: THREE.DoubleSide, u: { uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4() }, uWarn: { value: 0 } } })); this.seal.frustumCulled = false; this.group.add(this.seal)
    // 光柱：每個洞底下幾片會慢慢轉的光
    { const P: number[] = [], U_: number[] = [], ix: number[] = []; [...HOLES, { x: 3, z: -24, r: 6.5 }, {x:-3,z:-11,r:3.8}, {x:10,z:-17,r:3.1}, {x:-10,z:-30,r:4.2}, { x: -26, z: -52, r: 6.5 }, { x: 16, z: -36, r: 6 }].forEach((h, hi) => { for (let k = 0; k < 4; k++) { const a = k / 4 * 3.14159, w = h.r * (.5 + .45 * ((k * .618) % 1)), L = 17 + 7 * ((k * .37) % 1), b = P.length / 3, cx = Math.cos(a) * w, cz = Math.sin(a) * w, ox = Math.cos(k * 2.4) * h.r * .45, oz = Math.sin(k * 2.4) * h.r * .45; P.push(h.x + ox - cx, -.8, h.z + oz - cz, h.x + ox + cx, -.8, h.z + oz + cz, h.x + ox - cx * 2.1, -L, h.z + oz - cz * 2.1, h.x + ox + cx * 2.1, -L, h.z + oz + cz * 2.1); U_.push(-1, 0, 1, 0, -1, 1, 1, 1); ix.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); void hi } }); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U_, 2)); q.setIndex(ix)
      this.rays = new THREE.Mesh(q, mat(VERT + 'in vec2 uv; out vec2 vU; out vec3 vW; void main(){ vU=uv; vec3 p=position; p.xz+=normalize(-uSun.xz)*(-p.y)*.32; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', FRAG + `in vec2 vU; in vec3 vW; void main(){
        vec2 q=vW.xz*.021+vec2(vW.y*.012+uTime*.008,vW.y*.007);
        float n=texture(uNoiseT,q).r;
        float a=(1.-smoothstep(.04,.95,abs(vU.x+.12*(n-.5))))*(1.-vU.y)*(1.-vU.y);
        a*=smoothstep(0.,.12,vU.y)*(.23+n*.77)*smoothstep(1.,8.,length(uEye-vW));
        oC=vec4(tone(vec3(.38,.80,.92)*(uSunC*.10+.30)),a*.16);
      }`, { forceSinglePass:true, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); this.rays.frustumCulled = false; this.rays.renderOrder = 4; this.group.add(this.rays) }
    { const q = new THREE.PlaneGeometry(260, 260, 40, 40); q.rotateX(-Math.PI / 2); const p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, seaFloor(p.getX(i), p.getZ(i))); q.computeVertexNormals(); this.floor = new THREE.Mesh(q, mat(VERT + 'out vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }', FRAG + 'in vec3 vW,vN; void main(){ vec4 s=surface(13.,vW.xz*.06),rock=surface(12.,vW.xz*.29);   vec3 N=normalize(vN+vec3(s.r+rock.r-1.,0.,s.g+rock.g-1.)*.57);   vec3 c=vec3(.038,.105,.129)*(.22+s.b+.4*rock.b)*(.48+.62*sat(dot(N,uSun)))+(1.-rock.a)*vec3(.016,.04,.05); float ca=pow(texture(uNoiseT,vW.xz*.09+uTime*.03).g*texture(uNoiseT,vW.xz*.075-uTime*.035).g,3.); c+=vec3(.17,.36,.39)*ca; c*=.55+.84*surface(13.,vW.xz*.025).b; put(fogged(c,vW),1.); }')); this.floor.renderOrder=3; this.floor.frustumCulled = false; this.group.add(this.floor) }
    { const q = new THREE.SphereGeometry(1, 28, 20), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * .044 * (1 - .10 * y), y * .058, p.getZ(i) * .044 * (1 - .10 * y)) } q.computeVertexNormals(); this.egg = new THREE.Mesh(q, mat(VERT + SW + 'out vec3 vW,vN,vL; void main(){ vec3 p=position,n=normal; vL=p; mat2 l=rot(1.45); p.xy=l*p.xy; n.xy=l*n.xy; mat2 r=rot(uB.x); p.yz=r*p.yz; n.yz=r*n.yz; vW=p+uA.xyz+vec3(0,.044,0); vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }',
      FRAG + SW.replace('mat2 rr(float a){ return rot(a); }', '') + 'in vec3 vW,vN,vL; void main(){ vec3 N=normalize(vN),V=normalize(uEye-vW); vec4 shellMap=surface(14.,vL.xy*14.); N=normalize(N+vec3(shellMap.rg-.5,0.)*.26); vec3 c=vec3(.80,.785,.70)*(.89+.22*shellMap.b)*(.92+.16*texture(uNoiseT,vL.xy*9.).r); vec2 cu=vec2(atan(vL.x,vL.z)*.35,vL.y*7.); float ck=texture(uIceT,cu*.8).r; float band=smoothstep(uB.z*.055+.002,uB.z*.055-.012,abs(vL.y-.012)); c=mix(c,vec3(.05,.035,.03),smoothstep(.18,.5,ck)*band*step(.01,uB.z)); float fz=smoothstep(.62,.40,texture(uNoiseT,vL.xy*6.+.4).b*.8+(1.-uB.y)*.75-.12); c=mix(c,vec3(.72,.86,1.),fz*.8*step(.02,uB.y)); float sh=sunlit(vW,N,.015); vec3 col=c*(uSunC*.32*sat(dot(N,uSun)*.85+.15)*sh+ambient(N)*mix(.55,1.,N.y*.5+.5))+uSunC*sh*pow(sat(dot(N,normalize(uSun+V))),70.-50.*shellMap.a)*.10+vec3(1.,.55,.2)*pow(1.-sat(dot(N,V)),2.5)*.35; put(fogged(col,vW),1.); }', { u: { uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4() } } })); this.egg.frustumCulled = false }
  }
  update(f: Frame) {
    this.group.visible = f.place === 'edge' && f.under; const n = Math.min(240, f.fish.n); this.fishG.instanceCount = this.group.visible ? n*3 : 0; if (this.group.visible && n) { (this.fishA.array as Float32Array).set(n * 6 === f.fish.data.length ? f.fish.data : f.fish.data.subarray(0, n * 6)); this.fishA.clearUpdateRanges(); this.fishA.addUpdateRange(0, n * 6); this.fishA.needsUpdate = true }
    // Each school has 60 fish. Drive the specular pulse from the change
    // in mean direction, including turns across -pi / +pi.
    if(n&&this.group.visible){
      const dt=f.t-this.lastTime
      for(let k=0;k<3;k++){
        let x=0,z=0
        for(let i=k*60;i<Math.min(n,k*60+60);i+=4){
          const yaw=f.fish.data[i*6+3];x+=Math.sin(yaw);z+=Math.cos(yaw)
        }
        const a=Math.atan2(x,z),prev=this.heading[k]
        if(!Number.isFinite(prev)||dt<0||dt>.5)this.flash.setComponent(k,0)
        else if(dt>0){
          const turn=Math.abs(Math.sin(a-prev))
          const pulse=Math.min(1,Math.max(0,(turn-.003)*16))
          this.flash.setComponent(k,Math.max(pulse,this.flash.getComponent(k)*Math.exp(-dt*5.5)))
        }
        this.heading[k]=a
      }
      this.lastTime=f.t
    }else this.lastTime=-1
    const s = f.seal; this.seal.visible = !!s; if (s) { const u = (this.seal.material as THREE.RawShaderMaterial).uniforms; u.uA.value.set(s.x, s.y, s.z, s.yaw); u.uB.value.set(s.phase, s.roll, s.bite, s.pitch); u.uWarn.value = s.warn }
    const e = f.egg; this.egg.visible = !!e; if (e) { const u = (this.egg.material as THREE.RawShaderMaterial).uniforms; u.uA.value.set(e.x, e.y, e.z, 0); u.uB.value.set(e.roll, e.cold, e.crack, 0) }
  }
  all() { return [...this.group.children, this.egg] }
}
