/** 巢狀網格地形：一次繪製，頂點從高度圖取樣；片段依高度/坡度混合貼圖 */
import * as THREE from 'three'
import { FS, CS, type HF } from './heightfield.ts'
import { fx, G, VN } from './mats.ts'
import { Paddy } from './paddy.ts'
const LV = 6, N = 96, SP = [3, 6, 12, 24, 48, 96]
/** 方位切成幾塊：只畫鏡頭看得到的那一扇 */
const SEC = 48, NEAR = 7
export class Terrain {
  mesh: THREE.Mesh; /** 腳下那一塊，每格都畫 */ core: THREE.Mesh; group = new THREE.Group(); u: Record<string, THREE.IUniform>; private at: number[] = []
  yard = new THREE.Vector4(0,0,0,0)
  heightTex: THREE.DataTexture; coarseTex: THREE.DataTexture
  constructor(public hf: HF, pre: Uint8Array[], paddy: Paddy) {
    const pos: number[] = [], core: number[] = [], sec: number[][] = Array.from({ length: SEC }, () => [])
    for (let l = 0; l < LV; l++) {
      const base = pos.length / 3, h = N / 2
      for (let j = -h; j <= h; j++) for (let i = -h; i <= h; i++) pos.push(i, l, j)
      const q = h / 2 - 1
      for (let j = -h; j < h; j++) for (let i = -h; i < h; i++) {
        if (l && i >= -q && i < q && j >= -q && j < q) continue
        const a = base + (j + h) * (N + 1) + i + h, b = a + 1, c = a + N + 1, d = c + 1
        const idx = !l && i >= -NEAR && i < NEAR && j >= -NEAR && j < NEAR ? core : sec[Math.floor((Math.atan2(i + .5, -(j + .5)) / (Math.PI * 2) + 1) * SEC) % SEC]
          ; ((i + j) & 1) ? idx.push(a, c, b, b, c, d) : idx.push(a, c, d, a, d, b)
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); { /* 同一圈排兩遍，跨過正北方時也是連續的一段 */ const I: number[] = []; for (let r = 0; r < 2; r++) for (const q of sec) { this.at.push(I.length); for (const x of q) I.push(x) } this.at.push(I.length); g.setIndex(new THREE.BufferAttribute(new Uint16Array(I), 1)) } const g0 = new THREE.BufferGeometry(); g0.setAttribute('position', g.attributes.position); g0.setIndex(new THREE.BufferAttribute(new Uint16Array(core), 1))
    const ft = (a: Float32Array, w: number, h: number) => { const t = new THREE.DataTexture(a, w, h, THREE.RedFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t }
    this.heightTex = ft(hf.f, hf.nx, hf.nz); this.coarseTex = ft(hf.c, hf.cnx, hf.cnz)
    const aux = (d: Uint8Array, w: number, h: number) => {
      const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t
    }
    const cs = Array.from({ length: LV }, () => new THREE.Vector2())
    this.u = {
      tH: { value: this.heightTex }, tC: { value: this.coarseTex }, tA: { value: aux(pre[0], hf.nx, hf.nz) }, tB: { value: aux(pre[1], hf.cnx, hf.cnz) },
      uYard: { value: this.yard },
      uF: { value: new THREE.Vector4(hf.bx0, hf.bz0, hf.nx, hf.nz) }, uK: { value: new THREE.Vector4(hf.cx0, hf.cz0, hf.cnx, hf.cnz) }, uCen: { value: cs }, tP: { value: paddy.tex }, uPd: { value: paddy.par },
      uP0: { value: new THREE.Vector4(0, -999, 0, 0) }, uP1: { value: new THREE.Vector4(0, -999, 0, 0) },
    }
    /* cut＝會在隧道口挖洞的那一版。挖洞要丟棄像素，晶片就不能先判斷遮擋，貴一倍；所以只有隧道口那幾扇用它 */ const make = (cut: boolean) => fx(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), cut ? 'terrainCut' : 'terrain', s => {
      Object.assign(s.uniforms, this.u)
      const pars = `uniform vec4 uF; uniform vec4 uK; uniform vec2 uCen[${LV}]; varying vec3 vW;`
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        uniform highp sampler2D tH; uniform highp sampler2D tC; uniform vec3 uCam; ${pars}
        float hc(vec2 w){ vec2 p=clamp((w-uK.xy)/${CS}.,vec2(0.),uK.zw-1.001); ivec2 i=ivec2(p); vec2 f=p-vec2(i); return mix(mix(texelFetch(tC,i,0).r,texelFetch(tC,i+ivec2(1,0),0).r,f.x),mix(texelFetch(tC,i+ivec2(0,1),0).r,texelFetch(tC,i+ivec2(1,1),0).r,f.x),f.y);}
        float hAt(vec2 w,int l){ vec2 p=(w-uF.xy)/${FS}.; float r=0.; if(l<3&&p.x>=0.&&p.y>=0.&&p.x<uF.z-.5&&p.y<uF.w-.5) r=texelFetch(tH,ivec2(p+.5),0).r; else r=hc(w); return r;}`)
        // 內圈交界收攏重疊格子，避免重繪。
        .replace('#include <begin_vertex>', `int l=int(position.y+.5); float sp=3.*exp2(position.y); vec2 g=position.xz; vec2 w=uCen[l]+g*sp;
        if(l>0){ vec2 e=w-uCen[l-1], ae=abs(e); float mm=max(ae.x,ae.y), B=24.*sp; if(mm<B-.01){ if(ae.x>mm-.01) e.x=e.x<0.?-B:B; if(ae.y>mm-.01) e.y=e.y<0.?-B:B; w=uCen[l-1]+e; } }
        float md=max(abs(w.x-uCam.x),abs(w.y-uCam.z))/sp; float mo=smoothstep(36.,45.,md); float h=hAt(w,l);
        vec2 od=mod(abs(g),2.);
        if(mo>0.&&od.x+od.y>.5){ float a,b; if(od.x>.5&&od.y>.5){ vec2 q=(g-1.)*.5; bool f=mod(abs(q.x+q.y),2.)>.5; vec2 e=f?vec2(1.,-1.):vec2(1.,1.); a=hAt(w+e*sp,l); b=hAt(w-e*sp,l);} else { a=hAt(w+od*sp,l); b=hAt(w-od*sp,l);} h=mix(h,.5*(a+b),mo); }
        vec3 transformed=vec3(w.x,h,w.y); vW=transformed;`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
      // pet 隨機旋轉花葉，遠處換成平均色。txr 用指定斜率混合三層貼圖。
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        precision highp sampler2DArray; uniform sampler2D tA; uniform sampler2D tB; uniform sampler2DArray tCol; uniform sampler2DArray tNrm; uniform vec4 uYard; uniform vec4 uP0; uniform vec4 uP1; uniform vec4 uSe; uniform float uWet; uniform float uSunMul; ${pars}
        float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} ${VN}
        float pet(vec2 p,float dn,vec2 el,float w){ vec2 c=floor(p), f=fract(p)-.5; float h=hsh(c), a=hsh(c+5.3)*6.283, s=sin(a), k=cos(a); f-=(vec2(hsh(c+17.),hsh(c+31.))-.5)*.56; f=vec2(f.x*k-f.y*s,f.x*s+f.y*k)/(el*(.7+.6*hsh(c+47.))); return mix(step(1.-dn,h)*(1.-smoothstep(.7,1.,dot(f,f))),dn*el.x*el.y*3.1,smoothstep(.3,.75,w)); }
        vec3 txr(vec3 c,float k,vec2 u,float s,vec2 a,vec2 b,float far,float vfar){ if(vfar>.002) c=mix(c,textureGrad(tCol,vec3(u*s*.011+.13,k),a*s*.011,b*s*.011).rgb,vfar); if(far<.998) c=mix(textureGrad(tCol,vec3(u*s,k),a*s,b*s).rgb,c,.35+.65*far); return c; }
        ${cut ? 'void bore(vec4 p){ if(p.y<-900.) return; vec3 d=vW-p.xyz; vec2 f=vec2(sin(p.w),-cos(p.w)); float a=dot(d.xz,f), b=dot(d.xz,vec2(-f.y,f.x)); if(a>-1.5&&a<17.&&abs(b)<2.5&&d.y<4.9) discard; }' : ''}
        ${Paddy.GLSL}
        vec3 gN; float gR; float gAO;`)
        .replace('#include <map_fragment>', `
        ${cut ? 'bore(uP0); bore(uP1);' : ''}
        vec2 fp=(vW.xz-uF.xy)/${FS}.; vec2 cp=(vW.xz-uK.xy)/${CS}.; vec4 ax=vec4(0.);
        float inf=smoothstep(0.,12.,min(min(fp.x,fp.y),min(uF.z-1.-fp.x,uF.w-1.-fp.y))); if(inf<1.) ax=textureLod(tB,(cp+.5)/uK.zw,0.); if(inf>0.) ax=mix(ax,textureLod(tA,(fp+.5)/uF.zw,0.),inf);
        vec2 nn=ax.xy*2.-1.; vec3 N0=vec3(nn.x,sqrt(max(0.,1.-dot(nn,nn))),nn.y);
        float n1=vn(vW.xz/37.), n2=vn(vW.xz/9.), dcam=distance(vW,cameraPosition); float y=vW.y+(n1-.5)*26.;
        float wF=smoothstep(13.,34.,y)*(1.-smoothstep(196.,226.,y)); float wA=smoothstep(196.,226.,y); wF=mix(wF, smoothstep(.6,.8,n1)*.45, (1.-smoothstep(13.,34.,y)));
        float steep=1.-N0.y; float wR=smoothstep(.2,.34,steep+(n2-.5)*.12); float wB=ax.w*(1.-wR*.6);
        vec3 an=abs(N0); vec2 uv=vW.xz; vec2 ur=an.x>an.z?vW.zy:vW.xy; ur=mix(uv,ur,step(.3,steep));
        float far=smoothstep(28.,110.,dcam), vfar=smoothstep(180.,900.,dcam); float LG=wA>.5?2.:(wF>.5?0.:1.); float bl=wA>.5?wA:(wF>.5?wF:1.-max(wF,wA));
        uv.y=-uv.y; ur.y=-ur.y; /* 壓縮貼圖是上下翻過的 */
        vec2 dx=dFdx(uv), dy=dFdy(uv), rx=dFdx(ur), ry=dFdy(ur);
        vec3 cg=txr(texture(tCol,vec3(uv*.42*.137+.31,LG)).rgb,LG,uv,.42,dx,dy,far,vfar); cg*=LG>.5?1.55:1.25; float lum=dot(cg,vec3(.4)); 
        vec3 cb=wA>.5?vec3(.13,.12,.05):(LG<.5?vec3(.075,.062,.028):vec3(.082,.1,.034)); cg=mix(cb*(.7+lum*2.),cg,clamp(bl*2.-.9,.35,1.));
        vec3 ck=cg; if(wB>.25){ ck=mix(textureGrad(tCol,vec3(uv*1.5,4.),dx*1.5,dy*1.5).rgb,textureGrad(tCol,vec3(uv*.011,4.),dx*.011,dy*.011).rgb,far*.8+.2); ck=mix(vec3(dot(ck,vec3(.36))),ck,.4)*vec3(.95,.84,.68); ck=mix(ck,cg*.8,smoothstep(.3,.62,n2)*.75); }
        cg*=mix(vec3(.68,.84,.72),vec3(1.46,1.23,.87),n1)*(.72+.56*n2);
        // 遠處以樹冠色呈現森林
        float woods=(1.-wA)*smoothstep(12.,26.,y)*smoothstep(170.,420.,dcam); float seX=max(uSe.x,smoothstep(284.,336.,vW.y+n1*26.)), cn=0.; /* 高山上終年有雪 */ if(woods+seX+uSe.y+uSe.z>.001) cn=vn(vW.xz/7.)*.6+vn(vW.xz/16.)*.4; cg=mix(cg,mix(vec3(.018,.034,.014),vec3(.055,.085,.03),cn),woods*.92); wR*=1.-woods*.75; float mt=smoothstep(900.,2200.,dcam); if(mt>0.) wR=mix(wR,wR*smoothstep(.3,.62,vn(vW.xz/140.)+N0.y*.1),mt);
        vec3 cc=cg; if(wR>.002) cc=mix(cg,txr(textureGrad(tCol,vec3(ur*.21*.137+.31,3.),rx*.21*.137,ry*.21*.137).rgb,3.,ur,.21,rx,ry,far,vfar),wR); cc=mix(cc,ck,smoothstep(.25,.75,wB)); 
        vec3 dn=vec3(0.,0.,1.); if(far<.998){ float ns=wR>.5?.21:wB>.5?1.5:.42; dn=(wR>.5?textureGrad(tNrm,vec3(ur*ns,wB>.5?4.:3.),rx*ns,ry*ns):textureGrad(tNrm,vec3(uv*ns,wB>.5?4.:LG),dx*ns,dy*ns)).xyz*2.-1.; } dn.xy*=(1.-far)*(wR>.5?1.5:wB>.5?.74:1.2);
        vec3 T=normalize(vec3(N0.y,-N0.x,0.)), B2=cross(N0,T); gN=N0+T*dn.x*.9-B2*dn.y*.9; if(woods>.001) gN+=woods*vec3(cn-.5,0.,vn(vW.xz/7.+40.)-.5)*1.1; gN=normalize(gN);
        gAO=ax.z; gR=mix(.96,.45,uWet*(.55+.45*wB)); if(y<60.&&wB<.5) paddy(cc,gR,gN,n2);
        if(dot(uYard.zw,uYard.zw)>.5 && dcam<65.){
          vec2 d=vW.xz-uYard.xy;
          float x=dot(d,uYard.zw), z=dot(d,vec2(uYard.w,-uYard.z));
          float yard=(1.-smoothstep(12.,19.,abs(x)))*(1.-smoothstep(55.,65.,dcam))
            *smoothstep(-42.,-25.,z)*(1.-smoothstep(86.,108.,z))*(1.-wR);
          if(yard>.001){
            float grain=vn(vW.xz*2.8), edge=vn(vW.xz*.55), lane=x-5.9+(n2-.5)*.75;
            float rut=1.-smoothstep(.06,.21,abs(abs(lane)-.78)+.08*(grain-.5));
            float grass=smoothstep(.37,.7,edge*.45+n2*.55+.14*(grain-.5)) * smoothstep(1.,2.5,abs(lane));
            float saw=(1.-smoothstep(1.,5.,abs(x+4.)+edge))*(1.-smoothstep(8.,19.,abs(z+10.)));
            float fleck=saw>0.?pet(vW.xz*8.,saw*.72,vec2(.36,.105),8.*length(abs(dx)+abs(dy))):0.;
            vec3 soil=mix(vec3(.165,.095,.048),vec3(.075,.138,.043),grass)*(.53+grain*.66+edge*.25);
            soil*=1.-rut*(.33+.28*edge);
            soil=mix(soil,vec3(.54,.33,.15),.19*saw+.68*fleck);
            cc=mix(cc,soil*(.63+lum*2.2),yard*(1.-wB)*.82);
            gAO=mix(gAO,.64+.36*gAO,yard*.74);
            gR-=yard*rut*(.09+.12*uWet);
          }
        }
        if(seX+uSe.y+uSe.z>.001){ /* 景色：積雪、落花、紅葉 */ float tr=smoothstep(.42,.6,vn(vW.xz/19.+7.)*.6+cn*.4);
          float sn=seX*mix(smoothstep(.62,.8,N0.y+(n2-.5)*.22),.5+.4*cn,woods)*(1.-.45*wB*(1.-far)); cc=mix(cc,vec3(.7,.75,.83)*(.86+.2*n2),sn); gR=mix(gR,.8,sn);
          cc=mix(cc,mix(vec3(.42,.2,.26),vec3(.8,.5,.57),cn),uSe.y*woods*tr*.9); cc=mix(cc,mix(vec3(.3,.07,.02),vec3(.62,.27,.05),fract(cn*3.7+n1)),uSe.z*woods*tr*.95);
          if(uSe.y+uSe.z>.001){ float cl=vn(vW.xz/2.3+11.)*.55+vn(vW.xz/.8+3.)*.45, dn=clamp(smoothstep(.34,.72,cl*.7+n2*.45)*1.1,0.,.9)*(1.-.75*wB); vec2 q=mat2(.829,.559,-.559,.829)*vW.xz, el=mix(vec2(.3,.19),vec2(.36,.24),uSe.z); vec2 q2=q.yx*7.1+vW.xz*2.3; float p1=pet(q*11.3,dn,el,11.3*length(fwidth(q))), p2=pet(q2,dn*.8,el,length(fwidth(q2))), pt=max(p1,p2)*(1.-far), v=vn(vW.xz*5.);
            cc=mix(cc,mix(vec3(.5,.24,.29),vec3(.72,.42,.48),cl),uSe.y*dn*.32*(1.-far)); cc=mix(cc,mix(vec3(.82,.44,.5),vec3(.95,.66,.7),v),uSe.y*pt*.85); cc=mix(cc,mix(vec3(.32,.09,.02),vec3(.69,.32,.06),v),uSe.z*max(pt*.84,dn*.23)*(1.-far)); } }
        cc*=1.-.35*uWet; diffuseColor.rgb=cc*(.45+.55*gAO);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
        .replace('#include <normal_fragment_begin>', 'float faceDirection=1.; vec3 normal=normalize((viewMatrix*vec4(gN,0.)).xyz); vec3 nonPerturbedNormal=normal;')
        .replace('#include <normal_fragment_maps>', '')
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse*=mix(gAO,1.,.35); reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=gAO*.5;')
    })
    const m = this.plain = make(false), mc = this.cutM = make(true); this.mesh = new THREE.Mesh(g, [m, mc]); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.matrixAutoUpdate = false; this.core = new THREE.Mesh(g0, m); this.core.frustumCulled = false; this.core.receiveShadow = true; this.core.matrixAutoUpdate = false; /* 地面著色最貴：排在火車、樹、軌道後面畫，被擋住的就不用算 */ this.mesh.renderOrder = this.core.renderOrder = 1; this.group.add(this.mesh, this.core)
  }
  private plain: THREE.Material; private cutM: THREE.Material; /** 暖機時兩種材質都畫一次 */ both = true
  private H = new Uint8Array(SEC); private coreCut = false; private seen = [0, 0, 0, 0, 0, 0]; private runs: { start: number, count: number, materialIndex: number }[] = Array.from({ length: SEC }, () => ({ start: 0, count: 0, materialIndex: 0 }))
  /** 隧道口的洞落在哪幾扇 */
  private hole(p: THREE.Vector4) {
    if (p.y < -900) return; const c = this.u.uCen.value as THREE.Vector2[], fx = Math.sin(p.w), fz = -Math.cos(p.w), H = this.H
    for (let t = -1.5; t < 17.6; t += 2.5) for (let b = -2.5; b < 3; b += 5) { const x = p.x + fx * t - fz * b, z = p.z + fz * t + fx * b; for (let l = 0; l < LV; l++) { const i = (x - c[l].x) / SP[l], j = (z - c[l].y) / SP[l], m = Math.max(Math.abs(i), Math.abs(j)); if (m > N / 2 + 2) continue; if (l && m < N / 4 - 4) break; if (!l && m < NEAR + 1) this.coreCut = true; if (!l && m < NEAR - 2) break; for (let q = 0; q < 4; q++) H[Math.floor((Math.atan2(i + (q & 1 ? 1.1 : -1.1), -(j + (q & 2 ? 1.1 : -1.1))) / (Math.PI * 2) + 1) * SEC) % SEC] = 1 } }
  }
  private sector = -1
  update(cam: THREE.PerspectiveCamera) {
    const c = this.u.uCen.value as THREE.Vector2[], p = cam.position; for (let l = 0; l < LV; l++) { const s = SP[l] * 2; c[l].set(Math.round(p.x / s) * s, Math.round(p.z / s) * s) }
    { const a = this.u.uP0.value as THREE.Vector4, b = this.u.uP1.value as THREE.Vector4, S = this.seen; if (S[0] !== c[0].x || S[1] !== c[0].y || S[2] !== a.x || S[3] !== a.z || S[4] !== b.x || S[5] !== b.z) { S[0] = c[0].x; S[1] = c[0].y; S[2] = a.x; S[3] = a.z; S[4] = b.x; S[5] = b.z; this.sector = -1; this.H.fill(0); this.coreCut = false; this.hole(a); this.hole(b); this.core.material = this.coreCut ? this.cutM : this.plain } }
    view(cam, SPAN); const g = this.mesh.geometry; let k = 0, n = SEC; if (SPAN.w <= 170) { /* 每圈的中心最多偏鏡頭 2.5 度 */ const d = SEC / 360, a = Math.floor((SPAN.a - SPAN.w - 4 + 720) * d), b = Math.floor((SPAN.a + SPAN.w + 4 + 720) * d); n = Math.min(SEC, b - a + 1); k = a % SEC }
    const key = (k * (SEC + 1) + n) * 2 + +this.both
    if (key === this.sector) return
    this.sector = key
    /* 相鄰、同材質的扇區併成一次畫 */ const R = g.groups; let q = 0; for (let i = 0; i < n; i++) { const w = this.H[(k + i) % SEC] || this.both && !i ? 1 : 0; if (i && R[q - 1].materialIndex === w) { R[q - 1].count = this.at[k + i + 1] - R[q - 1].start; continue } const o = this.runs[q]; o.start = this.at[k + i]; o.count = this.at[k + i + 1] - o.start; o.materialIndex = w; R[q++] = o } R.length = q
  }
}
/** 鏡頭看得到的方位：a＝正中（度，0 是 −z、順時針），w＝左右各幾度；看向正下或正上時是整圈 */
export const SPAN = { a: 0, w: 180 }
export function view(cam: THREE.PerspectiveCamera, o: { a: number, w: number }) {
  const e = cam.matrixWorld.elements, P = cam.projectionMatrix.elements, tx0 = (-1 + P[8]) / P[0], tx1 = (1 + P[8]) / P[0], ty0 = (-1 + P[9]) / P[5], ty1 = (1 + P[9]) / P[5]
  /* 世界的上下方向換到鏡頭座標：落在畫面裡就看得到整圈 */ const ux = e[1], uy = e[5], uz = e[9]; for (let s = -1; s < 2; s += 2) { const z = -uz * s; if (z > 1e-3 && ux * s / z > tx0 && ux * s / z < tx1 && uy * s / z > ty0 && uy * s / z < ty1) { o.w = 180; return } }
  const fx = -e[8], fz = -e[10], a0 = Math.atan2(fx, -fz); let lo = 0, hi = 0; for (let i = 0; i < 4; i++) { const x = i & 1 ? tx1 : tx0, y = i & 2 ? ty1 : ty0, dx = e[0] * x + e[4] * y + fx, dz = e[2] * x + e[6] * y + fz; let d = Math.atan2(dx, -dz) - a0; if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2; if (d < lo) lo = d; if (d > hi) hi = d }
  o.a = (a0 + (lo + hi) / 2) * 57.29578; o.w = (hi - lo) / 2 * 57.29578
}
export { G }
