/** 天空、太陽、霧、雲海、雨、環境光照 */
import * as THREE from 'three'
import { fx, G, tex } from './mats.ts'
import { CLOUD_Y } from './route.ts'
import { clamp, damp, lerp, ss } from './util.ts'
export type Mood = {
  zen: number, hor: number, sun: number, sunI: number, el: number, az: number, fog: number, fogSun: number, fogD: number, fogH: number, haze: number,
  envI: number, clouds: number, cloudCol: number, exp: number, stars?: number, overcast: number
}
export const MOODS: Record<string, Mood> = {
  morning: { zen: 0x2f69b8, hor: 0xb9d3e4, sun: 0xffe1b1, sunI: 3.6, el: 29, az: 235, fog: 0x9fbcd4, fogSun: 0xffe6bd, fogD: .0007, fogH: 75, haze: .00000005, envI: 1.2, clouds: .42, cloudCol: 0xffffff, exp: .9, overcast: 0 },
  mist: { zen: 0x7f97a5, hor: 0xc3cdd0, sun: 0xfff0d6, sunI: 2.1, el: 40, az: 215, fog: 0xb6c1c2, fogSun: 0xf6ecd2, fogD: .0048, fogH: 130, haze: .0000004, envI: .95, clouds: .75, cloudCol: 0xe4e8ea, exp: .84, overcast: .55 },
  storm: { zen: 0x3b5468, hor: 0x86a0a6, sun: 0xc4d6de, sunI: 2.1, el: 38, az: 60, fog: 0x64808a, fogSun: 0x93a6a6, fogD: .0026, fogH: 160, haze: .0000005, envI: 2.3, clouds: 1, cloudCol: 0x8396a0, exp: 1.75, overcast: 1 },
  dawn: { zen: 0x3f74b4, hor: 0xffd7a2, sun: 0xffd09a, sunI: 4.6, el: 15, az: 78, fog: 0xa9aec4, fogSun: 0xffcf94, fogD: .00013, fogH: 200, haze: .000000028, envI: .95, clouds: .34, cloudCol: 0xffd9b8, exp: 1, overcast: 0 },
  night: { zen: 0x0b1730, hor: 0x24344e, sun: 0xb4c8ee, sunI: .95, el: 36, az: 262, fog: 0x121d30, fogSun: 0x1f304c, fogD: .001, fogH: 90, haze: .00000006, envI: 1.9, clouds: .22, cloudCol: 0x3a4c66, exp: 1.55, stars: 1.3, overcast: 0 },
  dusk: { zen: 0x34507f, hor: 0xe8b184, sun: 0xffd3a4, sunI: 3.6, el: 19, az: 262, fog: 0xc6a894, fogSun: 0xffc58c, fogD: .0009, fogH: 120, haze: .00000007, envI: 1.3, clouds: .4, cloudCol: 0xffd9b4, exp: .85, overcast: 0 },
  /* 每日的景色（season.ts） */
  /* 每日的雲海班次：從森林裡出發，影子裡也要看得清楚 */ seadawn: { zen: 0x3f74b4, hor: 0xffd7a2, sun: 0xffd09a, sunI: 4.2, el: 23, az: 78, fog: 0xa9aec4, fogSun: 0xffcf94, fogD: .00013, fogH: 200, haze: .000000028, envI: 1.9, clouds: .34, cloudCol: 0xffd9b8, exp: 1, overcast: 0 },
  sakura: { zen: 0x3f8fe0, hor: 0xe9e1ea, sun: 0xfff0dc, sunI: 4.1, el: 37, az: 246, fog: 0xd8cbd9, fogSun: 0xffeadf, fogD: .00042, fogH: 60, haze: .00000006, envI: 1.05, clouds: .3, cloudCol: 0xffffff, exp: .84, overcast: 0 },
  maple: { zen: 0x3a72b4, hor: 0xf4d2a0, sun: 0xffdda6, sunI: 4, el: 23, az: 228, fog: 0xbdb6af, fogSun: 0xffd193, fogD: .0007, fogH: 70, haze: .00000006, envI: 1.3, clouds: .24, cloudCol: 0xfff0dc, exp: .9, overcast: 0 },
  snow: { zen: 0x86a3bd, hor: 0xdde6ee, sun: 0xfff0dc, sunI: 2.3, el: 32, az: 240, fog: 0xc2cdd8, fogSun: 0xefeae2, fogD: .0019, fogH: 120, haze: .0000001, envI: 1.05, clouds: .7, cloudCol: 0xeff3f7, exp: .7, overcast: .35 },
  stars: { zen: 0x0a1534, hor: 0x2b4d7c, sun: 0xa9c4f4, sunI: .95, el: 40, az: 262, fog: 0x17294a, fogSun: 0x2a426a, fogD: .0005, fogH: 80, haze: .00000004, envI: 1.75, clouds: .02, cloudCol: 0x2a3c58, exp: 1.35, stars: 3, overcast: 0 },
  /* 雪山線：剛下過雪的早晨 */ snowsun: { zen: 0x3a78c8, hor: 0xf0dcc8, sun: 0xffe2b8, sunI: 4.3, el: 24, az: 232, fog: 0xc4d2e2, fogSun: 0xffe6c4, fogD: .0007, fogH: 130, haze: .00000006, envI: 1, clouds: .3, cloudCol: 0xfff2e4, exp: .7, overcast: 0 },
  /* 雪山線：雲上的大晴天、夕照雪山、雪崩過後的慶典夜 */ alpine: { zen: 0x1b56b4, hor: 0xc3dcf0, sun: 0xfff3e0, sunI: 4.4, el: 38, az: 236, fog: 0xaecbe4, fogSun: 0xf4ecdc, fogD: .00028, fogH: 160, haze: .00000004, envI: .95, clouds: .16, cloudCol: 0xffffff, exp: .64, overcast: 0 },
  alpenglow: { zen: 0x3c5a92, hor: 0xf3b79a, sun: 0xffc48e, sunI: 3.7, el: 21, az: 238, fog: 0xc9a9ac, fogSun: 0xffc79c, fogD: .0007, fogH: 160, haze: .00000006, envI: 1.15, clouds: .36, cloudCol: 0xffc9b4, exp: .74, overcast: 0 },
  snownight: { zen: 0x12244a, hor: 0x40608e, sun: 0xc8d8f8, sunI: 1.5, el: 40, az: 262, fog: 0x334a6a, fogSun: 0x4a668c, fogD: .0014, fogH: 100, haze: .00000006, envI: 1.7, clouds: .3, cloudCol: 0x5a7298, exp: 1.2, stars: 1.6, overcast: 0 },
  /** 雨勢轉小、雲縫透光（第三關後半） */
  rift: { zen: 0x5f86a6, hor: 0xe8cda0, sun: 0xffe2b0, sunI: 4.4, el: 46, az: 70, fog: 0x93a3a4, fogSun: 0xf0cf98, fogD: .0019, fogH: 160, haze: .0000002, envI: 2.1, clouds: .7, cloudCol: 0xd8d2c4, exp: 1.3, overcast: .3 },
}
const col = new THREE.Color(), col2 = new THREE.Color(), CK = ['zen', 'hor', 'sun', 'fog', 'fogSun', 'cloudCol'] as const, NK = ['sunI', 'el', 'az', 'fogD', 'fogH', 'haze', 'envI', 'clouds', 'exp', 'overcast', 'stars'] as const, hues = () => ({ zen: new THREE.Color(), hor: new THREE.Color(), sun: new THREE.Color(), fog: new THREE.Color(), fogSun: new THREE.Color(), cloudCol: new THREE.Color() })
export class Env {
  sun = new THREE.DirectionalLight(0xffffff, 3); sky: THREE.Mesh; sea: THREE.Mesh; rain: THREE.LineSegments; fog = new THREE.FogExp2(0xffffff, .001)
  cur: Mood = { ...MOODS.morning }; from = this.cur; rainAmt = 0; rainT = 0; seaOn = false; inCloud = 0; flash = 0; extraFog = 0; extraFogT = 0; tunnel = 0; /** 雲海的高度 */ cy = { value: CLOUD_Y }; private fall!: THREE.Points; private fu!: Record<string, THREE.IUniform>; private fallK = 0
  bloom=new THREE.Color(0,0,0)
  private u: Record<string, THREE.IUniform>; private pm: THREE.PMREMGenerator; private rt?: THREE.WebGLRenderTarget; private envScene = new THREE.Scene(); private lastEnv: Mood | null = null; private ru: Record<string, THREE.IUniform>
  constructor(public scene: THREE.Scene, private gl: THREE.WebGLRenderer, hTex: THREE.DataTexture, hp: THREE.Vector4, cTex: THREE.DataTexture, cp: THREE.Vector4, shadow: number) {
    scene.fog = this.fog; scene.add(this.sun, this.sun.target); for (const k of CK) { this.C[k].set(this.cur[k]); this.C2[k].set(this.target[k]) }
    this.sun.castShadow = shadow > 0
    if (shadow) { this.sun.shadow.mapSize.setScalar(shadow); const c = this.sun.shadow.camera; c.left = c.bottom = -46; c.right = c.top = 46; c.near = 1; c.far = 260; this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .05; this.sun.shadow.intensity = .96 }
    this.u = { uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSC: { value: new THREE.Color() }, uCC: { value: new THREE.Color() }, uCl: { value: .4 }, uOv: { value: 0 }, uSt: { value: 0 }, tNoise: { value: tex('noise', false) }, uFC: { value: new THREE.Color() }, uFl: { value: 0 }, uEnv: { value: 0 }, ...G }
    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.BackSide, depthWrite: false, depthTest: true, /* 天空最後補：前面有東西的地方不用算 */ toneMapped: true,
      vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 vD; uniform vec3 uZen,uHor,uSC,uCC,uFC,uSunDir; uniform float uCl,uOv,uSt,uTime,uFl,uEnv; uniform sampler2D tNoise;
      float fb(vec2 p){ return texture2D(tNoise,p).r*.62+texture2D(tNoise,p*2.7+.3).g*.3+texture2D(tNoise,p*6.1).g*.08; }
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.), s=max(dot(d,uSunDir),0.);
        vec3 c=mix(uHor,uZen,1.-exp(-y*3.4)); c+=uSC*(pow(s,6.)*.16*(1.-y)+pow(s,60.)*.35+pow(s,900.)*1.6)*(1.-uOv*.9); 
        c+=uSC*smoothstep(.99985,.99994,s)*24.*(1.-uOv)*(1.-uEnv);
        if(y>.012){ vec2 p=d.xz/(d.y+.11)*.045; vec2 w=vec2(uTime*.00045,uTime*.0002); float a=fb(p+w), b=fb(p+w+uSunDir.xz*.012); float cov=mix(.62,.3,uCl); float m=smoothstep(cov,cov+.34,a); float lit=clamp(.62+(a-b)*5.,.25,1.25);
          vec3 cc=uCC*mix(.55,1.05,lit)+uSC*pow(s,8.)*.35*(1.-m*.6); c=mix(c,cc,m*smoothstep(.012,.16,y)*mix(.86,1.,uOv)); }
        c=mix(uFC,c,smoothstep(-.02,.085+uOv*.1,d.y)); if(d.y<0.) c=mix(c,uFC*.42,smoothstep(0.,-.5,d.y)*uEnv);
        if(uSt>0.){ vec2 q=floor(d.xz/(d.y+.4)*190.); float h=fract(sin(dot(q,vec2(12.98,78.2)))*43758.5); c+=vec3(.8,.9,1.)*step(.9965,h)*uSt*smoothstep(.15,.5,y)*(.4+.6*fract(h*77.));
          if(uSt>1.5){ /* 銀河與流星 */ float b=dot(d,normalize(vec3(.86,.16,.48))), k=(uSt-1.5)*smoothstep(.02,.14,y); float m=exp(-b*b*13.)*(.2+1.5*pow(fb(vec2(atan(d.x,d.z)*.16,d.y*.34)),2.)); c+=mix(vec3(.05,.085,.17),vec3(.2,.15,.17),m)*m*k*1.5; vec2 s2=d.xz/(d.y+.55)*64., r=floor(s2), rf=s2-r-.5; float e=fract(sin(dot(r,vec2(39.35,11.13)))*24634.6); vec2 jt=vec2(fract(e*91.7),fract(e*37.1))*.6-.3; float sz=.03+.09*pow(fract(e*193.),4.); c+=mix(vec3(1.,.86,.7),vec3(.72,.85,1.),fract(e*17.))*step(.62-.4*m,e)*smoothstep(sz,sz*.25,length(rf-jt))*k*(.75+.35*sin(uTime*3.+e*90.)); float t=uTime/7., i=floor(t), f=fract(t)*7.; vec2 a=vec2(fract(sin(i*12.9)*437.5)*1.6-.8,.45+.3*fract(sin(i*7.3)*913.1)), v=normalize(vec2(fract(i*.37)-.5,-.45)); vec2 q2=vec2(d.x/max(.2,abs(d.z)),d.y)-a-v*f*.9; float al=dot(q2,v), ac=length(q2-v*al); c+=vec3(1.,.95,.85)*k*2.*smoothstep(.0035,0.,ac)*smoothstep(-.28,0.,al)*step(al,0.)*step(f,.7); } }
        c+=uFl*vec3(.5,.6,.8)*(.35+y); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })
    const sg = new THREE.SphereGeometry(1, 40, 24); this.sky = new THREE.Mesh(sg, skyMat); this.sky.frustumCulled = false; this.sky.renderOrder = 2; scene.add(this.sky)
    const es = new THREE.Mesh(sg, skyMat.clone()); (es.material as THREE.ShaderMaterial).uniforms = { ...this.u, uEnv: { value: 1 } }; es.frustumCulled = false; this.envScene.add(es)
    this.pm = new THREE.PMREMGenerator(gl)
    // 雲海
    const R = 38, S = 76, pos: number[] = [], idx: number[] = []
    for (let r = 0; r <= R; r++) for (let s = 0; s <= S; s++) { const d = 9 + 6200 * Math.pow(r / R, 2.5), a = s / S * Math.PI * 2; pos.push(Math.cos(a) * d, 0, Math.sin(a) * d) }
    for (let r = 0; r < R; r++) for (let s = 0; s < S; s++) { const a = r * (S + 1) + s, b = a + S + 1; idx.push(a, a + 1, b, b, a + 1, b + 1) }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); cg.setIndex(idx)
    this.sea = new THREE.Mesh(cg, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...this.u, tH: { value: hTex }, uF: { value: hp }, tC: { value: cTex }, uK: { value: cp }, uFogD: { value: 0 }, uCY: this.cy },
      vertexShader: `uniform vec3 uCam; uniform float uTime,uCY; uniform vec4 uSe; uniform sampler2D tNoise; varying vec3 vW; varying float vH;
      float cl(vec2 p){ vec2 w=vec2(uTime*.9,uTime*.35); float a=textureLod(tNoise,(p+w)/1900.,0.).r, b=textureLod(tNoise,(p+w*1.5)/520.,0.).g; return (a-.5)*52.+(b-.5)*20.; }
      void main(){ vec3 p=position; p.xz+=uCam.xz; float d=length(position.xz); vH=cl(p.xz);
        if(uSe.w==1.) vH=vH*1.55+8.*smoothstep(45.,210.,d);
        p.y=uCY+vH*(.35+.65*smoothstep(30.,400.,d)); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform vec3 uSC,uZen,uHor,uCC,uFC,uSunDir,uFogSun; uniform vec4 uSe; uniform float uTime; uniform highp sampler2D tH; uniform highp sampler2D tC; uniform vec4 uF,uK; uniform sampler2D tNoise; varying vec3 vW; varying float vH;
      float fb(vec2 p){ vec2 w=vec2(uTime*.9,uTime*.35); return texture2D(tNoise,(p+w)/520.).g*.6+texture2D(tNoise,(p+w*1.6)/130.).g*.28+texture2D(tNoise,(p+w*2.)/37.).b*.12; }
      float bh(sampler2D t,vec2 p){ ivec2 i=ivec2(floor(p)); vec2 f=fract(p); return mix(mix(texelFetch(t,i,0).r,texelFetch(t,i+ivec2(1,0),0).r,f.x),mix(texelFetch(t,i+ivec2(0,1),0).r,texelFetch(t,i+ivec2(1,1),0).r,f.x),f.y); }
      void main(){ vec3 v=vW-cameraPosition; float d=length(v); vec3 n=v/d; vec2 p=vW.xz; float e=7.+d*.012; float a=fb(p), ax=fb(p+vec2(e,0.)), az=fb(p+vec2(0.,e));
        vec3 N=normalize(vec3((a-ax)*19./e*3.,1.,(a-az)*19./e*3.)); float l=clamp(dot(N,uSunDir)*1.5+.28,0.,1.3); float s=max(dot(n,uSunDir),0.);
        vec3 c=mix(uZen*.55+uHor*.28, uSC*1.02+uHor*.12, l); c*=.62+.62*smoothstep(.3,.72,a); /* 雲要偏白：照著夕陽整片染黃會像沙丘 */ c=mix(vec3(dot(c,vec3(.3,.5,.2))),c,.5)*1.12; c+=uSC*pow(s,5.)*.35;
        if(uSe.w==1.){
          float crest=smoothstep(-12.,23.,vH+(a-.5)*24.);
          c*=mix(vec3(.54,.66,.86),vec3(1.16,1.11,1.03),crest);
          c+=uSC*crest*pow(1.-abs(dot(N,n)),2.)*.22;
        }
        vec2 q=(p-uF.xy)/${3}.; float th; if(q.x>1.&&q.y>1.&&q.x<uF.z-2.&&q.y<uF.w-2.) th=bh(tH,q); else th=bh(tC,clamp((p-uK.xy)/24.,vec2(0.),uK.zw-2.));
        float thick=vW.y+(a-.5)*16.-th; float al=smoothstep(-2.,30.,thick)*.97; al*=smoothstep(4.,70.,d); al*=smoothstep(-4.,14.,cameraPosition.y-vW.y+d*.02);
        float f=1.-exp(-d*.00016); c=mix(c,mix(uFC,uFogSun,pow(s,4.)*.8),f); al*=1.-smoothstep(4600.,6100.,d); gl_FragColor=vec4(c,al);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })); this.sea.frustumCulled = false; this.sea.renderOrder = 5; this.sea.visible = false; scene.add(this.sea)
    // 雨
    const n = 2600, rp = new Float32Array(n * 6), ra = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); rp.set([x, y, z, x, y, z], i * 6); ra[i * 2 + 1] = 1 }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3)); rg.setAttribute('e', new THREE.BufferAttribute(ra, 1))
    this.ru = { ...G, uA: { value: 0 }, uV: { value: new THREE.Vector3(2, -17, 1) }, uC: { value: new THREE.Color() } }
    this.rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: this.ru, vertexShader: `attribute float e; uniform vec3 uCam,uV; uniform float uTime,uA; varying float vA; void main(){ vec3 B=vec3(26.,18.,26.); vec3 p=position*B+uV*uTime; p=mod(p-uCam+B*.5,B)-B*.5+uCam; p-=uV*e*.032; float d=distance(p,uCam); vA=smoothstep(1.,4.,d)*(1.-smoothstep(8.,13.,d))*(1.-e*.8); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: 'uniform float uA; uniform vec3 uC; varying float vA; void main(){ gl_FragColor=vec4(uC,vA*uA*.5); }',
    })); this.rain.frustumCulled = false; this.rain.renderOrder = 20; scene.add(this.rain)
    // 頭燈光裡的雨：車頭前面一箱雨絲，照到光才看得見
    { const n = 1100, rp = new Float32Array(n * 6), ra = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); rp.set([x, y, z, x, y, z], i * 6); ra[i * 2 + 1] = 1 } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(rp, 3)); g.setAttribute('e', new THREE.BufferAttribute(ra, 1)); this.lr = { ...G, uA: this.ru.uA, uV: this.ru.uV, uP: { value: new THREE.Vector3() }, uD: { value: new THREE.Vector3(0, 0, -1) }, uI: { value: 0 } }
      this.lit = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.lr, vertexShader: 'attribute float e; uniform vec3 uP,uD,uV; uniform float uTime; varying float vA; void main(){ vec3 B=vec3(24.,11.,24.),C=uP+uD*12.; vec3 p=position*B+uV*uTime; p=mod(p-C+B*.5,B)-B*.5+C; vec3 w=p-uP; float z=dot(w,uD),r=length(w-uD*z); vA=smoothstep(.4,1.6,z)*(1.-smoothstep(7.,24.,z))*(1.-smoothstep(z*.04,z*.34+.3,r))*(1.-e*.7); p-=uV*e*.05; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'uniform float uA,uI; varying float vA; void main(){ gl_FragColor=vec4(vec3(1.,.9,.68),vA*uA*uI); }' })); this.lit.frustumCulled = false; this.lit.renderOrder = 21; this.lit.visible = false; scene.add(this.lit) }
    this.flakes()
  }
  /** 飄雪、花瓣、落葉：鏡頭四周一箱會繞回來的點，一次繪製 */
  private flakes() {
    const n = 1500, p = new Float32Array(n * 3), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { p.set([Math.random(), Math.random(), Math.random()], i * 3); e.set([Math.random(), Math.random()], i * 2) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('e', new THREE.BufferAttribute(e, 2)); this.fu = { ...G, uK: { value: 1 }, uL: { value: 1 }, uH: { value: 400 }, uA: { value: 0 } }
    this.fall = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.fu, vertexShader: `attribute vec2 e; uniform vec3 uCam; uniform float uTime,uK,uH,uA; varying float vA; varying vec2 vE; varying float vT; void main(){ vec3 B=vec3(34.,18.,34.); vec3 v=uK<1.5?vec3(1.1,-1.5,.6):vec3(1.3,-.85,.7); vec3 p=position*B+v*uTime*(.7+.6*e.x); p.x+=sin(uTime*1.3+e.y*40.)*(uK<1.5?.35:.8); p.z+=cos(uTime*1.1+e.x*40.)*(uK<1.5?.3:.7); p=mod(p-uCam+B*.5,B)-B*.5+uCam; vec4 q=viewMatrix*vec4(p,1.); float d=-q.z; vA=smoothstep(.7,2.4,d)*(1.-smoothstep(11.,17.,length(p-uCam)))*step(e.x,uK<1.5?uA:uA*.42); vE=e; vT=uTime; gl_Position=projectionMatrix*q; gl_PointSize=vA<=0.?0.:clamp(uH/max(d,.3)*(uK<1.5?.035+.03*e.y:.085+.03*e.y),1.5,46.); }`,
      fragmentShader: `uniform float uK,uL; varying float vA; varying vec2 vE; varying float vT; void main(){ vec2 q=gl_PointCoord*2.-1.; vec3 c; float a; if(uK<1.5){ a=smoothstep(1.,.25,length(q)); c=vec3(.93,.96,1.); } else { float r=vT*(1.+2.*vE.x)+vE.y*6.28; q=mat2(cos(r),sin(r),-sin(r),cos(r))*q; q.y/=.35+.55*abs(sin(vT*(1.6+vE.y*2.)+vE.x*9.)); a=smoothstep(1.,.8,length(q)+.25*max(0.,q.x)*step(uK,2.5)); c=uK<2.5?mix(vec3(1.,.7,.78),vec3(1.,.88,.91),vE.x):mix(vec3(.72,.16,.04),vec3(.95,.55,.1),vE.x); c*=.82+.3*q.x*.5; } gl_FragColor=vec4(c*uL,a*vA*.92); if(gl_FragColor.a<.02) discard; }` })); this.fall.frustumCulled = false; this.fall.renderOrder = 19; this.fall.visible = false; this.scene.add(this.fall)
  }
  /** 換景色：k＝飄什麼（0 沒有）、se＝[雪, 櫻, 楓] */
  season(k: number, se: [number, number, number], dark: boolean) { G.uSe.value.set(se[0], se[1], se[2], G.uSe.value.w); this.fallK = k; this.fu.uK.value = Math.max(1, k); this.fu.uL.value = dark ? .62 : 1 }
  private lit!: THREE.LineSegments; private lr!: Record<string, THREE.IUniform>
  lampRain(p: THREE.Vector3, d: THREE.Vector3, on: number) { this.lr.uP.value.copy(p); this.lr.uD.value.copy(d); this.lr.uI.value = on * .62; this.lit.visible = on > .2 && this.rainAmt > .05 }
  /** 天色變化的快慢；收尾鏡頭會調快 */ rate = .35
  set(m: string | Mood, now = false, rate = .35) { this.blending = !now; this.rate = rate; this.target = { stars: 0, ...(typeof m === 'string' ? MOODS[m] : m) }; { /* 太陽走近的那一邊 */ const d = this.target.az - this.cur.az; this.target.az -= Math.round(d / 360) * 360 } for (const k of CK) this.C2[k].set(this.target[k]); if (now) { for (const k of CK) this.C[k].copy(this.C2[k]); this.cur = { ...this.target }; this.rainAmt = this.rainT; this.extraFog = this.extraFogT; this.refreshEnv() } }
  target: Mood = MOODS.morning; /** 現在的顏色與要變成的顏色：用小數慢慢走，不繞回整數色碼 */ C = hues(); private C2 = hues();
  /** 天空反射用的著色器先交給驅動編譯，第一次算反射才不會停住 */
  *ready(): Generator<THREE.Material[]> {
    const gl = this.gl, old = gl.getRenderTarget(), rt = new THREE.WebGLRenderTarget(4, 4), cam = new THREE.PerspectiveCamera(90, 1, .1, 100), M: THREE.Material[] = [], go = (o: THREE.Object3D) => { gl.setRenderTarget(rt); try { M.push(...gl.compile(o, cam)) } finally { gl.setRenderTarget(old) } }
    this.apply(); go(this.envScene); yield M
    try { const p = this.pm as unknown as { _setSize: (n: number) => void, _allocateTarget: () => THREE.WebGLRenderTarget, _getSourceTarget: (d: boolean) => void, _applyPMREM: (t: THREE.WebGLRenderTarget) => void, _cubeMapGenerator: { render: unknown }, _ggxMaterial: THREE.Material, _integrationMaterial: THREE.Material }, g = p._cubeMapGenerator, own = Object.prototype.hasOwnProperty.call(g, 'render'), r = g.render; p._setSize(256); p._getSourceTarget(true); g.render = () => { }; try { const t = p._allocateTarget(); p._applyPMREM(t); t.dispose() } finally { if (own) g.render = r; else delete (g as { render?: unknown }).render } const b = new THREE.BoxGeometry(1, 1, 1); for (const m of [p._ggxMaterial, p._integrationMaterial]) { go(new THREE.Mesh(b, m)); yield M } } catch { /* 套件改版就照舊，第一次慢一點 */ }
    rt.dispose()
  }
  refreshEnv() { this.apply(); const o = this.rt; this.rt = this.pm.fromScene(this.envScene, 0, .1, 100); this.scene.environment = this.rt.texture; o?.dispose(); this.lastEnv = { ...this.cur } }
  private lastEl = NaN; private lastAz = NaN
  private apply() {
    const m = this.cur, el = m.el * Math.PI / 180, az = m.az * Math.PI / 180; if (this.lastEl !== el || this.lastAz !== az) { this.lastEl = el; this.lastAz = az; G.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)) }
    const C = this.C; this.u.uZen.value.copy(C.zen); this.u.uHor.value.copy(C.hor); this.u.uSC.value.copy(C.sun); this.u.uCC.value.copy(C.cloudCol); this.u.uCl.value = m.clouds; this.u.uOv.value = m.overcast; this.u.uSt.value = m.stars ?? 0; this.u.uFC.value.copy(C.fog)
    this.fog.color.copy(C.fog); G.uFogSun.value.copy(C.fogSun); G.uSunCol.value.copy(C.sun)
  }
  private t = 0; private envT = 0; private blending = true
  update(dt: number, cam: THREE.Vector3, focus: THREE.Vector3) {
    this.t += dt; G.uTime.value = this.t; G.uCam.value.copy(cam); G.uFocus.value.copy(focus)
    const c = this.cur, T = this.target, k = 1 - Math.exp(-dt * this.rate)
    if (this.blending) {
      for (const key of CK) this.C[key].lerp(this.C2[key], k)
      for (const key of NK) c[key] = lerp(c[key] ?? 0, T[key] ?? 0, k)
    }
    this.apply(); this.rainAmt = damp(this.rainAmt, this.rainT, .5, dt); this.extraFog = damp(this.extraFog, this.extraFogT, .5, dt); this.flash = Math.max(0, this.flash - dt * 3)
    const y = cam.y, CY = this.cy.value, band = this.seaOn ? ss(CY - 46, CY - 14, y) * (1 - ss(CY - 2, CY + 12, y)) : 0; this.inCloud = band
    this.fog.density = c.fogD; G.uFogH.value.set(band * .021 + this.extraFog, 0, c.fogH, c.haze)
    if (this.extraFog > .001 || band > .05) { const q = clamp(Math.max(this.extraFog * 40, band)); this.fog.color.lerp(col.copy(this.C.hor).lerp(c.overcast > .5 ? this.C.fog : col2.set(0xaab4b8), .5), q * .6) ; this.u.uFC.value.copy(this.fog.color); this.u.uOv.value = Math.max(this.u.uOv.value, q); (this.u.uHor.value as THREE.Color).lerp(this.fog.color, q); (this.u.uZen.value as THREE.Color).lerp(this.fog.color, q * .85); this.u.uCl.value = lerp(this.u.uCl.value, 0, q) }
    const dark = 1 - .7 * this.tunnel, sunI = c.sunI * (1 - .8 * band) * dark; this.u.uFl.value = this.flash
    this.sun.color.copy(this.C.sun).add(this.bloom); this.sun.intensity = sunI + this.flash * 4; G.uSunMul.value = dark
    this.scene.environmentIntensity = c.envI * dark + this.flash * .6; this.gl.toneMappingExposure = lerp(this.gl.toneMappingExposure, c.exp * (1 + .75 * this.tunnel), 1 - Math.exp(-dt * 2))
    if (this.tunnel > .01) this.fog.color.multiplyScalar(1 - .96 * this.tunnel), G.uFogSun.value.multiplyScalar(1 - .96 * this.tunnel)
    // 陰影跟隨並對齊像素
    const sh = this.sun.shadow, cs = 92 / Math.max(1, sh.mapSize.x), d = G.uSunDir.value; const f = this.sun.target.position.copy(focus); f.x = Math.round(f.x / cs / 8) * cs * 8; f.y = Math.round(f.y / cs / 8) * cs * 8; f.z = Math.round(f.z / cs / 8) * cs * 8
    this.sun.position.copy(f).addScaledVector(d, 120); this.sun.target.updateMatrixWorld()
    this.sea.visible = this.seaOn && y > CY - 16; this.fu.uA.value = damp(this.fu.uA.value, this.fallK && this.tunnel < .5 ? 1 : 0, 2.5, dt); this.fall.visible = this.fu.uA.value > .02; this.fu.uH.value = this.gl.domElement.height; this.rain.visible = this.rainAmt > .02 && this.tunnel < .5; this.ru.uA.value = this.rainAmt; this.ru.uC.value.copy(this.C.hor).lerp(col.set(0xdfe8ee), .5)
    G.uWet.value = damp(G.uWet.value, clamp(this.rainAmt * 1.3), .3, dt); G.uWind.value = 1 + this.rainAmt * 1.6
    this.envT += dt; if (this.envT > 1.2 && this.lastEnv) { this.envT = 0; const L = this.lastEnv; if (Math.abs(L.sunI - c.sunI) + Math.abs(L.overcast - c.overcast) * 3 + Math.abs(L.exp - c.exp) * 3 > .5) this.refreshEnv() }
  }
}
