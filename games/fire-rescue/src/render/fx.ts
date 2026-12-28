// 火焰片（流體模擬圖集）與粒子（水柱、水霧、蒸氣、火星、煙團）。各一次 instanced draw。
import * as THREE from 'three'
import { W, tex } from './mats.ts'
import { SMOKE_FN, type Pipeline } from './pipeline.ts'
import { FUELS, C } from '../sim/level.ts'
import type { FireSim } from '../sim/fire.ts'
const VATT = `${SMOKE_FN}
uniform vec3 uCam2; uniform float uFog;
float transTo(vec3 p){ if(uIn<.5) return 1.; float a=0.; vec3 d=p-uCam2; float L=length(d); for(int i=0;i<5;i++){ vec3 q=uCam2+d*(float(i)+.5)/5.; vec4 sk; float H; smokeAt(q,sk,H); vec4 n=textureLod(uNoise,q.xz*.21+vec2(uTime*.045,uTime*.03),0.); a+=smokeDens(q,sk,H,n); } return exp(-a*uFog*L/5.); }`
const SOFT = `uniform sampler2D uDepth; uniform vec2 uFxRes,uNF; float lin(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); } float soft(float z,float k){ float d=lin(texture2D(uDepth,gl_FragCoord.xy/uFxRes).r); return clamp((d-z)/k,0.,1.); }`
const quadGeo = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); return g }
const PREMUL = { transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor } as const
export class Flames {
  mesh: THREE.Mesh; private A: THREE.InstancedBufferAttribute; private B: THREE.InstancedBufferAttribute; geo = quadGeo(); max = 160; count = 0; u: Record<string, THREE.IUniform>
  extra: { x: number; y: number; z: number; w: number; h: number; k: number; seed: number; lean?: number }[] = []
  constructor(p: Pipeline) {
    this.A = new THREE.InstancedBufferAttribute(new Float32Array(this.max * 4), 4); this.B = new THREE.InstancedBufferAttribute(new Float32Array(this.max * 4), 4); this.A.setUsage(THREE.DynamicDrawUsage); this.B.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute('iA', this.A); this.geo.setAttribute('iB', this.B)
    const t = tex('flame.webp', false); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter
    this.u = { ...W, uTex: { value: t }, uCam2: p.smoke.uniforms.uCam, uFog: p.smoke.uniforms.uFog, uDepth: p.smoke.uniforms.uDepth, uFxRes: p.comp.uniforms.uFxRes, uNF: p.comp.uniforms.uNF }
    // 左右翻面只翻貼圖：翻幾何會變成背面，整片火被剔除
    // 紅 → 橘 → 只有根部最厚的地方才黃白；上緣留一層黑煙，不整片發白
    // 貼到鏡頭前一公尺半以內的火焰片淡出，不蓋住畫面
    const m = new THREE.ShaderMaterial({ ...PREMUL, uniforms: this.u, vertexShader: `attribute vec4 iA,iB; varying vec2 vUv; varying float vZ,vK,vF,vT; ${VATT}
      void main(){ vUv=uv; vK=iB.z; float s=iB.w; vF=uTime*24.*(.85+.3*fract(s*7.3))+s*64.; vec3 c=iA.xyz; vec3 f=normalize(vec3(uCam2.x-c.x,0.,uCam2.z-c.z)); vec3 r=vec3(f.z,0.,-f.x); if(fract(s*13.7)<=.5) vUv.x=1.-uv.x;
        vec3 p=c+r*position.x*iB.x+vec3(0.,position.y*iB.y,0.)+f*.12; p.x+=iA.w*position.y*position.y*iB.y; p.xz+=r.xz*sin(uTime*1.7+s*40.)*.06*position.y*iB.y; vT=transTo(c+vec3(0.,iB.y*.35,0.)); vec4 mv=viewMatrix*vec4(p,1.); vZ=-mv.z; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `precision highp float; varying vec2 vUv; varying float vZ,vK,vF,vT; uniform sampler2D uTex; ${SOFT}
      vec4 fr(float f){ f=mod(f,64.); float c=mod(f,8.),r=floor(f/8.); vec2 u=clamp(vUv,.012,.988); return texture2D(uTex,vec2((c+u.x)/8.,1.-(r+1.-u.y)/8.)); }
      void main(){ float f=floor(vF); vec4 a=mix(fr(f),fr(f+1.),fract(vF)); float e=smoothstep(0.,.16,vUv.y)*smoothstep(.5,.30,abs(vUv.x-.5)); float t=a.r*e*(.35+.65*vK); if(t<.015) discard;
        float up=smoothstep(.35,.95,vUv.y); vec3 col=vec3(1.,.17,.02)*smoothstep(.02,.34,t)*.8+vec3(1.,.38,.055)*smoothstep(.24,.74,t)*1.35+vec3(1.,.70,.26)*smoothstep(.66,1.,t)*1.5*(1.-up); col*=.7+.6*a.b;
        float s=soft(vZ,.28)*smoothstep(.55,1.6,vZ)*vT; float al=clamp(t*1.05+a.g*(.2+.45*up)*e,0.,.84)*s; gl_FragColor=vec4(col*s*min(1.,t*3.),al); }` })
    this.mesh = new THREE.Mesh(this.geo, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; p.fxScene.add(this.mesh)
  }
  /* 每一格都要排一次火焰片：全部用固定大小的陣列，不產生垃圾 */
  private bk = new Int32Array(4096).fill(-1); private bi = new Int32Array(512); private bv = new Float32Array(512 * 6); private bn = 0; private lv = new Float32Array(640 * 8); private ld = new Float32Array(640); private lo = new Int16Array(640)
  private field?: object
  private version=-1
  private groupSize=0
  update(sim: FireSim | null, cam: THREE.Vector3, dir: THREE.Vector3, cap: number) {
    const { bk, bi, bv, lv, ld, lo } = this; let m = 0
    if (sim) {
      const { L } = sim, { nx } = L, g = cap < 60 ? 4 : 3, W2 = Math.ceil(nx / g) + 1
      if (this.field!==sim.fieldId || this.version!==sim.revision || this.groupSize!==g) {
        this.field=sim.fieldId; this.version=sim.revision; this.groupSize=g
        for (let i=0;i<this.bn;i++) bk[bi[i]]=-1
        let n=0
        for (let c = 0; c < sim.list.length; c++) { const i = sim.list[c], b = sim.burn[i]; if (b < 0.03) continue; const x = i % nx, z = (i / nx) | 0, k = ((z / g) | 0) * W2 + ((x / g) | 0); if (k >= 4096) continue; let q = bk[k]; if (q < 0) { if (n >= 512) continue; q = bk[k] = n; bi[n++] = k; bv.fill(0, q * 6, q * 6 + 6) } const o = q * 6; bv[o] += x * b; bv[o + 1] += z * b; bv[o + 2] += b; bv[o + 3] = Math.max(bv[o + 3], L.top[i]); bv[o + 4] += FUELS[L.mat[i]].fh * b; bv[o + 5]++ }
        this.bn=n
      }
      for (let c = 0; c < this.bn; c++) {
        const o = c * 6, q0 = bv[o], q1 = bv[o + 1], q2 = bv[o + 2], q3 = bv[o + 3], q4 = bv[o + 4], q5 = bv[o + 5], key = ((bi[c] / W2) | 0) * 4096 + (bi[c] % W2), x = (q0 / q2 + 0.5) * C, z = (q1 / q2 + 0.5) * C, dx = x - cam.x, dz = z - cam.z, d = Math.hypot(dx, dz); if ((dx * dir.x + dz * dir.z < -1.2 && d > 1.5) || d < 0.5) continue
        const av = q2 / q5, fill = Math.min(1, q2 / 6), H = L.ceil[L.idx(x, z)] || 2.7, r = L.roomAt(x, z), hot = r >= 0 ? sim.z[r].T : 20
        let y = Math.max(0, q3 - 0.12), h = (q4 / q2) * (0.5 + 0.9 * av) * (0.65 + 0.6 * fill) * (1 + Math.min(0.5, hot / 1200)) * 0.78; const s = ((key * 0.61803) % 1 + 1) % 1
        y = y * (0.55 + 0.45 * s); h = Math.min(h + (q3 - y) * 0.6, (H - y) * 1.12); const w = (0.55 + 0.6 * fill) * (0.75 + 0.5 * s) * Math.max(0.8, h * 0.66), v = m * 8
        lv[v] = x; lv[v + 1] = y; lv[v + 2] = z; lv[v + 3] = 0; lv[v + 4] = w; lv[v + 5] = h; lv[v + 6] = 0.45 + 0.55 * av; lv[v + 7] = s; ld[m] = d - h; lo[m] = m; m++
      }
    }
    for (const e of this.extra) { if (m >= 640) break; const v = m * 8; lv[v] = e.x; lv[v + 1] = e.y; lv[v + 2] = e.z; lv[v + 3] = e.lean ?? 0; lv[v + 4] = e.w; lv[v + 5] = e.h; lv[v + 6] = e.k; lv[v + 7] = e.seed; ld[m] = 0; lo[m] = m; m++ }
    /* 遠的先畫；張數少，插入排序就夠 */ for (let i = 1; i < m; i++) { const v = lo[i], d = ld[v]; let j = i - 1; while (j >= 0 && ld[lo[j]] > d) { lo[j + 1] = lo[j]; j-- } lo[j + 1] = v }
    const n = Math.min(m, cap), A = this.A.array as Float32Array, B = this.B.array as Float32Array; for (let i = 0; i < n; i++) { const v = lo[n - 1 - i] * 8, o = i * 4; A[o] = lv[v]; A[o + 1] = lv[v + 1]; A[o + 2] = lv[v + 2]; A[o + 3] = lv[v + 3]; B[o] = lv[v + 4]; B[o + 1] = lv[v + 5]; B[o + 2] = lv[v + 6]; B[o + 3] = lv[v + 7] }
    this.geo.instanceCount = this.count = n; part(this.A, n); part(this.B, n); this.mesh.visible = n > 0
  }
}
/** 只把用到的那幾筆送進顯示卡 */
const part = (a: THREE.InstancedBufferAttribute, n: number) => { if (!n) return; a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true }
export const K = { puff: 0, streak: 1, dot: 2 }
export class Particles {
  max = 420; n = 0; geo = quadGeo(); mesh: THREE.Mesh; p = new Float32Array(420 * 4); q = new Float32Array(420 * 4); c = new Float32Array(420 * 4); private at: THREE.InstancedBufferAttribute[]
  constructor(pl: Pipeline) {
    this.at = [this.p, this.q, this.c].map((a, i) => { const b = new THREE.InstancedBufferAttribute(a, 4); b.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute('i' + 'PQC'[i], b); return b })
    const t = tex('puff.webp', false); const U = pl.smoke.uniforms
    const m = new THREE.ShaderMaterial({ ...PREMUL, uniforms: { ...W, uTex: { value: t }, uCam2: U.uCam, uFog: U.uFog, uDepth: U.uDepth, uFxRes: pl.comp.uniforms.uFxRes, uNF: pl.comp.uniforms.uNF, uLampP: U.uLampP, uLampD: U.uLampD, uLamp: U.uLamp, uStrobe: U.uStrobe, uSky: { value: new THREE.Color(0.02, 0.024, 0.03) } },
      // 長條由頭往尾沿 -d 展開，橫軸需用 v × d，正面才會朝鏡頭。
      // iP=位置+大小；iQ=速度方向(拉伸)+種類；iC=顏色+透明
      vertexShader: `attribute vec4 iP,iQ,iC; varying vec2 vUv; varying vec4 vC; varying float vZ,vK,vS; varying vec3 vL; uniform vec3 uFireCol,uLampP,uLampD,uStrobe,uSky; uniform float uLamp; ${VATT}
      void main(){ vUv=uv; vK=iQ.w; vC=iC; vS=fract(iP.w*31.7+iC.r*3.1); vec3 c=iP.xyz; vec3 v=normalize(uCam2-c); vec3 p; vec2 k=position.xy-vec2(0.,.5);
        if(vK>.5&&vK<1.5){ vec3 d=iQ.xyz; vec3 s=normalize(cross(v,d)+1e-5); p=c+s*k.x*iP.w-d*(k.y+.5); }
        else { vec3 r=normalize(cross(vec3(0.,1.,0.),v)),u=cross(v,r); float a=iQ.x; vec2 q=vec2(k.x*cos(a)-k.y*sin(a),k.x*sin(a)+k.y*cos(a)); p=c+(r*q.x+u*q.y)*iP.w; vS=iQ.y; }
        float fl=0.; if(uIn>.5){ float f=texture2D(uState,c.xz*uInv.xy).b; fl=f*f*4.; } vec3 l=c-uLampP; float ll=length(l); vL=uSky+uFireCol*fl*.42+uStrobe*.25+vec3(1.,.95,.85)*uLamp*smoothstep(.82,.97,dot(l/ll,uLampD))/(1.+ll*ll*.3)*.9;
        vC.a*=transTo(c); vec4 mv=viewMatrix*vec4(p,1.); vZ=-mv.z; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `precision highp float; varying vec2 vUv; varying vec4 vC; varying float vZ,vK,vS; varying vec3 vL; uniform sampler2D uTex,uNoise; uniform float uTime; ${SOFT}
      void main(){ float a; vec3 c;
        if(vK<.5){ float f=floor(vS*16.); vec4 t=texture2D(uTex,(vec2(mod(f,4.),floor(f/4.))+clamp(vUv,.01,.99))/4.); a=t.a*vC.a*soft(vZ,.5)*smoothstep(.35,1.8,vZ); c=vC.rgb*vL*(.75+.5*(t.g-.3)); gl_FragColor=vec4(c*a,a); }
        else if(vK<1.5){ float x=abs(vUv.x-.5)*2.; float n=texture2D(uNoise,vec2(vUv.x*.35+vS,vUv.y*.9-uTime*3.+vS)).g; a=smoothstep(1.,.1,x)*smoothstep(0.,.12,vUv.y)*smoothstep(1.,.75,vUv.y)*(.35+1.1*n)*vC.a*soft(vZ,.06); c=vC.rgb*(vL*1.5+.012); gl_FragColor=vec4(c*a,a*.75); }
        else { float r=length(vUv-.5)*2.; a=smoothstep(1.,0.,r)*vC.a*soft(vZ,.05); gl_FragColor=vec4(vC.rgb*a*a,a*.3); } }` })
    this.mesh = new THREE.Mesh(this.geo, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; pl.fxScene.add(this.mesh)
  }
  begin() { this.n = 0 }
  put(k: number, x: number, y: number, z: number, size: number, a: number, b: number, d: number, r: number, g: number, bl: number, al: number) {
    if (this.n >= this.max) return; const o = this.n++ * 4; const { p, q, c } = this; p[o] = x; p[o + 1] = y; p[o + 2] = z; p[o + 3] = size; q[o] = a; q[o + 1] = b; q[o + 2] = d; q[o + 3] = k; c[o] = r; c[o + 1] = g; c[o + 2] = bl; c[o + 3] = al
  }
  end() { this.geo.instanceCount = this.n; for (const a of this.at) part(a, this.n); this.mesh.visible = this.n > 0 }
}
/** 門把冒出來的氣：hot=0 藍白色涼氣往下沉；hot>0 門把發紅、熱氣往上竄 */
export interface Breath { x: number; y: number; z: number; nx: number; nz: number; hot: number; t: number; k: number }
export function breath(pt: Particles, b: Breath) {
  const { x, y, z, nx, nz, hot, k, t } = b, f = k * (0.88 + 0.12 * Math.sin(t * 23)), h = 0.35 + 0.65 * hot
  if (hot) { pt.put(K.dot, x, y, z, 1.05 * h, 0, 0, 0, 2.6 * f * h, 0.42 * f * h, 0.05 * f, 0.6); pt.put(K.dot, x, y, z, 0.24, 0, 0, 0, 5 * f * h, 1.6 * f * h, 0.35 * f, 0.6) } else pt.put(K.dot, x, y - 0.1, z, 1.1, 0, 0, 0, 0.14 * k, 0.6 * k, 1.3 * k, 0.4)
  for (let i = 0; i < 16; i++) { const s = (i * 0.618034) % 1, q = (s * 7.3) % 1, u = (t * (hot ? 1.15 : 0.62) + i / 16) % 1, a = k * Math.min(1, u * 6) * (1 - u), w = (s - 0.5) * (0.1 + u * (hot ? 0.12 : 0.34)), o = (q - 0.3) * (hot ? 0.05 : 0.06 + u * 0.24), X = x - nz * w + nx * o + nz * Math.sin(t * 7 + i * 2.1) * 0.015, Z = z + nx * w + nz * o
    if (hot) pt.put(K.dot, X, y + 0.03 + u * 0.5 * (0.6 + 0.8 * q), Z, 0.12 + u * 0.16, 0, 0, 0, 2.6 * a * h, 0.62 * a * h, 0.08 * a, 0.35)
    else pt.put(K.dot, X, y + 0.04 - u * 0.42 * (0.6 + 0.6 * q), Z, 0.14 + u * 0.26, 0, 0, 0, 0.95 * a, 1.9 * a, 2.9 * a, 0.4) } }
/** 熱茶的白煙：細細一縷往上飄 */
export function tea(pt: Particles, t: number, x: number, y: number, z: number) { for (let i = 0; i < 7; i++) { const u = (t * 0.42 + i / 7) % 1, a = Math.min(1, u * 5) * (1 - u) * 0.62, w = Math.sin(t * 1.7 + i * 1.9 + u * 5) * 0.02 * (0.3 + u); pt.put(K.dot, x + w, y + u * 0.2, z + 0.02 + u * 0.03, 0.05 + u * 0.07, 0, 0, 0, a, a, a * 1.02, 0.5) } }
/** 遠遠就看得到的濃煙柱：底下被火照亮，越高越散。k=火勢（0 剩白煙），sc=放大 */
export function plume(pt: Particles, t: number, x: number, y: number, z: number, k: number, sc = 1, n = 22) {
  const fl = 0.8 + 0.2 * Math.sin(t * 9.1) * Math.sin(t * 5.3 + 1); if (k > 0.02) pt.put(K.dot, x, y + 2 * sc, z, 17 * sc, 0, 0, 0, 0.95 * k * fl, 0.3 * k * fl, 0.06 * k * fl, 0.6)
  for (let i = n - 1; i >= 0; i--) {
    const s = (i * 0.618034) % 1, f = (t * 0.075 + i / n) % 1, h = f * (0.55 + 0.45 * k), w = f ** 1.4, g = k * fl * Math.exp(-f * 3.6)
    pt.put(K.puff, x + (w * 6.5 + (s - 0.5) * (0.8 + f * 3)) * sc, y + h * 15 * sc, z + (((s * 7.3) % 1) - 0.5) * (0.8 + f * 2.4) * sc, (1.9 + f * 5.4) * sc, s * 6.28 + t * (s - 0.5) * 0.3, s, 0, 7 - k * 3 + g * 34, 6.2 - k * 2.8 + g * 11, 5.4 - k * 2.4 + g * 2, (0.3 + 0.4 * k) * Math.min(1, f * 9) * (1 - f) ** 0.9)
  }
}
