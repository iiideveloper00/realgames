/** 巢狀網格地形：一次繪製，頂點從高度圖取樣；片段依高度/坡度混合貼圖 */
import * as THREE from 'three'
import { FS, CS, type HF } from './heightfield.ts'
import { fx, G, fresh, loading } from './mats.ts'
import { Paddy } from './paddy.ts'
const LV = 6, N = 96, SP = [3, 6, 12, 24, 48, 96]
/** 五層地面貼圖：先送第一層，其餘一層一層補 */
export const layers: THREE.DataArrayTexture[] = []
export class Terrain {
  mesh: THREE.Mesh; u: Record<string, THREE.IUniform>; tris: number
  heightTex: THREE.DataTexture; coarseTex: THREE.DataTexture
  constructor(public hf: HF, pre: Uint8Array[], lay: [Promise<Uint8Array>, Promise<Uint8Array>], paddy: Paddy) {
    const pos: number[] = [], idx: number[] = []
    for (let l = 0; l < LV; l++) {
      const base = pos.length / 3, h = N / 2
      for (let j = -h; j <= h; j++) for (let i = -h; i <= h; i++) pos.push(i, l, j)
      const q = h / 2 - 1
      for (let j = -h; j < h; j++) for (let i = -h; i < h; i++) {
        if (l && i >= -q && i < q && j >= -q && j < q) continue
        const a = base + (j + h) * (N + 1) + i + h, b = a + 1, c = a + N + 1, d = c + 1
          ; ((i + j) & 1) ? idx.push(a, c, b, b, c, d) : idx.push(a, c, d, a, d, b)
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); this.tris = idx.length / 3
    const ft = (a: Float32Array, w: number, h: number) => { const t = new THREE.DataTexture(a, w, h, THREE.RedFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t }
    this.heightTex = ft(hf.f, hf.nx, hf.nz); this.coarseTex = ft(hf.c, hf.cnx, hf.cnz)
    const aux = (d: Uint8Array, w: number, h: number) => {
      const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t
    }
    const arr = (d: Promise<Uint8Array>, srgb: boolean, S: number) => {
      const t = new THREE.DataArrayTexture(null, S, S, 5)
      t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace
      void loading(d.then(q => { t.image.data = q as Uint8Array<ArrayBuffer>; t.addLayerUpdate(0); t.needsUpdate = true; fresh.push(t); layers.push(t) }))
      return t
    }
    const cs = Array.from({ length: LV }, () => new THREE.Vector2())
    this.u = {
      tH: { value: this.heightTex }, tC: { value: this.coarseTex }, tA: { value: aux(pre[0], hf.nx, hf.nz) }, tB: { value: aux(pre[1], hf.cnx, hf.cnz) },
      uF: { value: new THREE.Vector4(hf.bx0, hf.bz0, hf.nx, hf.nz) }, uK: { value: new THREE.Vector4(hf.cx0, hf.cz0, hf.cnx, hf.cnz) }, uCen: { value: cs }, tP: { value: paddy.tex }, uPd: { value: paddy.par },
      tL: { value: arr(lay[0], true, 1024) }, tN: { value: arr(lay[1], false, 512) }, uP0: { value: new THREE.Vector4(0, -999, 0, 0) }, uP1: { value: new THREE.Vector4(0, -999, 0, 0) },
    }
    const m = fx(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), 'terrain', s => {
      Object.assign(s.uniforms, this.u)
      const pars = `uniform vec4 uF; uniform vec4 uK; uniform vec2 uCen[${LV}]; varying vec3 vW; flat varying int vL;`
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        uniform highp sampler2D tH; uniform highp sampler2D tC; uniform vec3 uCam; ${pars}
        float hc(vec2 w){ vec2 p=clamp((w-uK.xy)/${CS}.,vec2(0.),uK.zw-1.001); ivec2 i=ivec2(p); vec2 f=p-vec2(i); return mix(mix(texelFetch(tC,i,0).r,texelFetch(tC,i+ivec2(1,0),0).r,f.x),mix(texelFetch(tC,i+ivec2(0,1),0).r,texelFetch(tC,i+ivec2(1,1),0).r,f.x),f.y);}
        float hAt(vec2 w,int l){ vec2 p=(w-uF.xy)/${FS}.; if(l<3&&p.x>=0.&&p.y>=0.&&p.x<uF.z-.5&&p.y<uF.w-.5) return texelFetch(tH,ivec2(p+.5),0).r; return hc(w);}`)
        .replace('#include <begin_vertex>', `int l=int(position.y+.5); float sp=3.*exp2(position.y); vec2 g=position.xz; vec2 w=uCen[l]+g*sp;
        float md=max(abs(w.x-uCam.x),abs(w.y-uCam.z))/sp; float mo=smoothstep(36.,45.,md); float h=hAt(w,l);
        vec2 od=mod(abs(g),2.);
        if(mo>0.&&od.x+od.y>.5){ float a,b; if(od.x>.5&&od.y>.5){ vec2 q=(g-1.)*.5; bool f=mod(abs(q.x+q.y),2.)>.5; vec2 e=f?vec2(1.,-1.):vec2(1.,1.); a=hAt(w+e*sp,l); b=hAt(w-e*sp,l);} else { a=hAt(w+od*sp,l); b=hAt(w-od*sp,l);} h=mix(h,.5*(a+b),mo); }
        vL=l; vec3 transformed=vec3(w.x,h,w.y); vW=transformed;`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        precision highp sampler2DArray; uniform sampler2D tA; uniform sampler2D tB; uniform sampler2DArray tL; uniform sampler2DArray tN; uniform vec4 uP0; uniform vec4 uP1; uniform vec4 uSe; uniform float uWet; uniform float uSunMul; ${pars}
        float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}
        /* 散在地上的花瓣、落葉：每片位置、方向、大小都不同；遠到畫不出一片一片時換成平均的顏色 */ float pet(vec2 p,float dn,vec2 el){ vec2 c=floor(p), f=fract(p)-.5; float h=hsh(c), a=hsh(c+5.3)*6.283, s=sin(a), k=cos(a); f-=(vec2(hsh(c+17.),hsh(c+31.))-.5)*.56; f=vec2(f.x*k-f.y*s,f.x*s+f.y*k)/(el*(.7+.6*hsh(c+47.))); float w=length(fwidth(p)); return mix(step(1.-dn,h)*smoothstep(1.,.7,dot(f,f)),dn*el.x*el.y*3.1,smoothstep(.3,.75,w)); }
        void bore(vec4 p){ if(p.y<-900.) return; vec3 d=vW-p.xyz; vec2 f=vec2(sin(p.w),-cos(p.w)); float a=dot(d.xz,f), b=dot(d.xz,vec2(-f.y,f.x)); if(a>-1.5&&a<17.&&abs(b)<2.5&&d.y<4.9) discard; }
        ${Paddy.GLSL}
        vec3 gN; float gR; float gAO;`)
        .replace('#include <map_fragment>', `
        if(vL>0){ vec2 e=abs(vW.xz-uCen[vL-1]); if(max(e.x,e.y)<48.*1.5*exp2(float(vL))-.01) discard; }
        bore(uP0); bore(uP1);
        vec2 fp=(vW.xz-uF.xy)/${FS}.; vec2 cp=(vW.xz-uK.xy)/${CS}.; vec4 ax=texture2D(tB,(cp+.5)/uK.zw);
        float inf=smoothstep(0.,12.,min(min(fp.x,fp.y),min(uF.z-1.-fp.x,uF.w-1.-fp.y))); ax=mix(ax,texture2D(tA,(fp+.5)/uF.zw),inf);
        vec2 nn=ax.xy*2.-1.; vec3 N0=vec3(nn.x,sqrt(max(0.,1.-dot(nn,nn))),nn.y);
        float n1=vn(vW.xz/37.), n2=vn(vW.xz/9.), dcam=distance(vW,cameraPosition); float y=vW.y+(n1-.5)*26.;
        float wF=smoothstep(13.,34.,y)*(1.-smoothstep(196.,226.,y)); float wA=smoothstep(196.,226.,y); wF=mix(wF, smoothstep(.6,.8,n1)*.45, (1.-smoothstep(13.,34.,y)));
        float steep=1.-N0.y; float wR=smoothstep(.2,.34,steep+(n2-.5)*.12); float wB=ax.w*(1.-wR*.6);
        vec3 an=abs(N0); vec2 uv=vW.xz; vec2 ur=an.x>an.z?vW.zy:vW.xy; ur=mix(uv,ur,step(.3,steep));
        float far=smoothstep(28.,110.,dcam), vfar=smoothstep(180.,900.,dcam); float LG=wA>.5?2.:(wF>.5?0.:1.); float bl=wA>.5?wA:(wF>.5?wF:1.-max(wF,wA));
        #define TX(k,u,s) mix(texture(tL,vec3((u)*(s),k)).rgb, mix(texture(tL,vec3((u)*(s)*.137+.31,k)).rgb,texture(tL,vec3((u)*(s)*.011+.13,k)).rgb,vfar), .35+.65*far)
        vec3 cg=TX(LG,uv,.42); cg*=LG>.5?1.55:1.25; float lum=dot(cg,vec3(.4)); 
        vec3 cb=wA>.5?vec3(.13,.12,.05):(LG<.5?vec3(.075,.062,.028):vec3(.082,.1,.034)); cg=mix(cb*(.7+lum*2.),cg,clamp(bl*2.-.9,.35,1.));
        vec3 cr=TX(3.,ur,.21); vec3 ck=mix(texture(tL,vec3(uv*1.5,4.)).rgb,texture(tL,vec3(uv*.011,4.)).rgb,far*.8+.2); ck=mix(vec3(dot(ck,vec3(.36))),ck,.4)*vec3(.95,.84,.68); ck=mix(ck,cg*.8,smoothstep(.3,.62,n2)*.75);
        cg*=mix(vec3(1.),mix(vec3(.72,.86,.72),vec3(1.2,1.08,.9),n1),.6); cg*=.82+.36*n2;
        // 遠處以樹冠色呈現森林
        float woods=(1.-wA)*smoothstep(12.,26.,y)*smoothstep(170.,420.,dcam); float cn=vn(vW.xz/7.)*.6+vn(vW.xz/16.)*.4; cg=mix(cg,mix(vec3(.018,.034,.014),vec3(.055,.085,.03),cn),woods*.92); wR*=1.-woods*.75; float mt=smoothstep(900.,2200.,dcam); wR=mix(wR,wR*smoothstep(.3,.62,vn(vW.xz/140.)+N0.y*.1),mt);
        vec3 cc=mix(cg,cr,wR); cc=mix(cc,ck,smoothstep(.25,.75,wB)); 
        vec3 dn=texture(tN,vec3(wR>.5?ur*.21:uv*(wB>.5?1.5:.42),wB>.5?4.:(wR>.5?3.:LG))).xyz*2.-1.; dn.xy*=(1.-far)*(wR>.5?1.5:wB>.5?.55:1.1);
        vec3 T=normalize(vec3(N0.y,-N0.x,0.)), B2=cross(N0,T); gN=normalize(N0+T*dn.x*.9-B2*dn.y*.9+woods*vec3(cn-.5,0.,vn(vW.xz/7.+40.)-.5)*1.1);
        gAO=ax.z; gR=mix(.96,.45,uWet*(.55+.45*wB)); if(y<60.&&wB<.5) paddy(cc,gR,gN,n2);
        if(uSe.x+uSe.y+uSe.z>.001){ /* 景色：積雪、落花、紅葉 */ float tr=smoothstep(.42,.6,vn(vW.xz/19.+7.)*.6+cn*.4);
          float sn=uSe.x*mix(smoothstep(.62,.8,N0.y+(n2-.5)*.22),.5+.4*cn,woods)*(1.-.45*wB*(1.-far)); cc=mix(cc,vec3(.7,.75,.83)*(.86+.2*n2),sn); gR=mix(gR,.8,sn);
          cc=mix(cc,mix(vec3(.42,.2,.26),vec3(.8,.5,.57),cn),uSe.y*woods*tr*.9); cc=mix(cc,mix(vec3(.3,.07,.02),vec3(.62,.27,.05),fract(cn*3.7+n1)),uSe.z*woods*tr*.95);
          if(uSe.y+uSe.z>.001){ float cl=vn(vW.xz/2.3+11.)*.55+vn(vW.xz/.8+3.)*.45, dn=clamp(smoothstep(.34,.72,cl*.7+n2*.45)*1.1,0.,.9)*(1.-.75*wB); vec2 q=mat2(.829,.559,-.559,.829)*vW.xz, el=mix(vec2(.3,.19),vec2(.36,.24),uSe.z); float p1=pet(q*11.3,dn,el), p2=pet(q.yx*7.1+vW.xz*2.3,dn*.8,el), pt=max(p1,p2)*(1.-far), v=vn(vW.xz*5.);
            cc=mix(cc,mix(vec3(.5,.24,.29),vec3(.72,.42,.48),cl),uSe.y*dn*.32*(1.-far)); cc=mix(cc,mix(vec3(.82,.44,.5),vec3(.95,.66,.7),v),uSe.y*pt*.85); cc=mix(cc,mix(vec3(.3,.07,.02),vec3(.62,.3,.06),v),uSe.z*pt*.8); } }
        cc*=1.-.35*uWet; diffuseColor.rgb=cc*(.45+.55*gAO);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
        .replace('#include <normal_fragment_begin>', 'float faceDirection=1.; vec3 normal=normalize((viewMatrix*vec4(gN,0.)).xyz); vec3 nonPerturbedNormal=normal;')
        .replace('#include <normal_fragment_maps>', '')
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse*=mix(gAO,1.,.35); reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=gAO*.5;')
    })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.matrixAutoUpdate = false
  }
  update(cam: THREE.Vector3) { const c = this.u.uCen.value as THREE.Vector2[]; for (let l = 0; l < LV; l++) { const s = SP[l] * 2; c[l].set(Math.round(cam.x / s) * s, Math.round(cam.z / s) * s) } }
}
export { G }
