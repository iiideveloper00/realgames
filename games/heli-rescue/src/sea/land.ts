import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Scene } from '@babylonjs/core/scene'
import { mats } from '../core/mats'
import { clamp, DEG } from '../core/math'
import { TONE } from './glsl'
import type { Env } from './env'
import type { Ocean } from './ocean'
/** 陽光、天光、探照燈、火光、霧、熱像：和海面同一套，岸邊接得起來 */
const LIGHT = `
uniform vec3 uCam,uSunDir,uSunCol,uAmb;uniform vec4 uWet,uFlash,uSpotP,uSpotD,uHeli,uLP[3];uniform vec3 uSpotC,uLC[3];uniform float uFog,uSnow;uniform samplerCube uEnv;
vec3 lit(vec3 alb,vec3 N,vec3 P,vec3 V,float D,float vis,float ao,float ir){
 vec3 fl=uFlash.w*vec3(.72,.82,1.);float ndl=max(dot(N,uSunDir),0.),shd=1.;
 if(uHeli.w>0.){vec2 q=P.xz-uHeli.xy;shd=1.-uHeli.w*(1.-smoothstep(uHeli.z*.35,uHeli.z,length(q)))*.55;}
 vec3 c=alb*((uAmb*(1.24+.30*N.y)+fl*.5)*ao+uSunCol*(.36*ndl*vis+.050)*shd);
 if(uSpotP.w>.5){vec3 L=uSpotP.xyz-P;float ld=length(L);L/=ld;float k=smoothstep(uSpotD.w,mix(uSpotD.w,1.,.8),dot(-L,uSpotD.xyz));if(k>0.){k=k*k*(.45+.9*smoothstep(.6,1.,k));c+=alb*uSpotC*k*mix(.26,1.,clamp((ld-14.)/60.,0.,1.))/(ld*ld*.6+60.)*exp(-ld*uFog*.55)*(max(dot(N,L),0.)*.9+.1)*2.2;}}
 for(int i=0;i<3;i++){if(float(i)>=uWet.w)break;vec3 L=uLP[i].xyz-P;float ld=length(L);L/=ld;c+=alb*uLC[i]/(ld*ld+uLP[i].w)*(max(dot(N,L),0.)*.8+.2);}
 float fg=clamp(1.-exp(-pow(D*uFog,2.)),0.,1.);if(fg>.003){vec3 f=textureLod(uEnv,normalize(vec3(-V.x,.035,-V.z)),2.5).rgb+fl*.20;c=mix(c,f,fg);}
 if(uTone.w>.5)c=vec3(mix(ir*(.75+.35*N.y),.13,fg));return c;}
`
ShaderStore.ShadersStore['landVertexShader'] = `precision highp float;attribute vec3 position;attribute vec4 color;uniform mat4 viewProjection;uniform float uRidge;uniform vec4 uO;varying vec3 vL;varying vec4 vM;void main(){vL=position;vM=color;if(uRidge>.5){float seam=sin(dot(position,vec3(.081,.21,-.14)));vL.y+=color.r*clamp(position.y*.065,0.,1.)*(2.7*abs(seam)+1.4*sin(position.z*.32)-1.6);}gl_Position=viewProjection*vec4(vL+uO.xyz,1.);}`
ShaderStore.ShadersStore['landFragmentShader'] = `precision highp float;varying vec3 vL;varying vec4 vM;uniform float uRidge;uniform vec4 uO;uniform sampler2D uBase,uNor,uRock,uRockN,uLeaf,uLeafN;
${TONE}${LIGHT}
void main(){vec3 P=vL+uO.xyz,V=uCam-P;float D=length(V);V/=D;vec2 uv=vL.xz/uO.w+.5;vec4 b=texture2D(uBase,uv);vec3 g=texture2D(uNor,uv).rgb;
 vec3 N;N.xz=(g.xy*2.-1.)*.98;N.y=sqrt(max(.03,1.-dot(N.xz,N.xz)));N=normalize(N);vec3 G=N,alb=pow(b.rgb,vec3(2.2))*.4545;
 float near=1.-smoothstep(260.,900.,D);
 if(near>0.){vec2 c1=vL.xz/34.,gx=dFdx(c1),gy=dFdy(c1);vec3 rx=dFdx(vL)/7.5,ry=dFdy(vL)/7.5;
  float rk=clamp(max(vM.x,g.b)*1.15,0.,1.)*near,lf=clamp(vM.w+vM.z*.45,0.,1.)*near*(1.-rk*.8);
  if(lf>.02){vec3 t=pow(textureGrad(uLeaf,c1,gx,gy).rgb,vec3(2.2)),n=textureGrad(uLeafN,c1,gx,gy).rgb*2.-1.;alb*=mix(vec3(1.),t/vec3(.142,.206,.060),lf*vec3(.85,.9,.7));N=normalize(N+vec3(n.x,0.,n.y)*lf*1.1);}
  if(rk>.02){vec3 q=vL/7.5,a=abs(G);vec2 u,du,dv;vec3 T,B;
   if(a.y>.80){u=q.xz;du=rx.xz;dv=ry.xz;T=vec3(1.,0.,0.);B=vec3(0.,0.,1.);}else if(a.x>a.z){u=q.zy;du=rx.zy;dv=ry.zy;T=vec3(0.,0.,1.);B=vec3(0.,1.,0.);}else{u=q.xy;du=rx.xy;dv=ry.xy;T=vec3(1.,0.,0.);B=vec3(0.,1.,0.);}
   // 陡面改用側投影的岩層色，避免把俯視航照的一個像素拉成整條垂直亮紋。
   vec2 bed=vec2(u.x+.24*u.y,u.y-.16*u.x);
   vec3 macro=textureGrad(uRock,bed*.21+.3,du*.21,dv*.21).rgb;
   u+=vec2(macro.g-.4,macro.r-.4)*.46;
   vec3 t=pow(textureGrad(uRock,u,du,dv).rgb,vec3(2.2))/vec3(.129,.123,.116),n=textureGrad(uRockN,u,du,dv).rgb*2.-1.;
   float wall=(1.-smoothstep(.19,.74,G.y))*rk;
   alb=mix(alb,macro*macro*vec3(.46,.47,.49)*(.64+.52*b.a),wall*.72);
   if(uRidge>.5){
     vec3 face=normalize(cross(dFdx(vL),dFdy(vL)));
     face*=sign(dot(face,G));
     N=normalize(mix(N,face,.65*wall));
     float grass=smoothstep(.34,.75,N.y+.65*macro.g-.22*n.y)*rk;
     alb=mix(alb*(.58+macro.r),vec3(.064,.124,.028)*(.55+macro.g),grass);
   }
   alb*=mix(vec3(1.),t*(.55+macro.g*1.15),rk);N=normalize(N+(T*n.x+B*n.y)*rk*1.25);}
 }
 if(uSnow>.5)alb=mix(alb,vec3(.62,.76,.92)*(.62+.5*b.g),smoothstep(.08,.76,N.y+.16*b.b));
 float wet=clamp(1.-(P.y-uWet.x)/2.4,0.,1.);alb*=1.-.45*max(wet,uWet.y*.5);
 vec3 c=lit(alb,N,P,V,D,b.a,.75+.25*G.y,.055+.05*vM.w);
 // 雨夜保留亮暗面，河谷底部的逆光霧比兩側山脊厚。
 if(uSunCol.x<.5&&uTone.w<.5){
   float sky=.25+.75*max(0.,dot(N,vec3(-.39,.86,.32)));
   float haze=smoothstep(18.,310.,D)*(1.-smoothstep(22.,150.,P.y));
   c+=vec3(.022,.038,.061)*(alb*(.55+sky)+(.09+.23*haze)*sky);
 }
 gl_FragColor=outC(c,1.);gl_FragColor.rgb+=(dith(gl_FragCoord.xy)-.5)/255.;}`
ShaderStore.ShadersStore['treeVertexShader'] = `precision highp float;attribute vec3 position;attribute vec2 uv;attribute vec4 color;uniform mat4 viewProjection;uniform vec4 uO,uWet;varying vec3 vP;varying vec2 vU;varying vec4 vC;
void main(){vec3 p=position+uO.xyz;float s=uv.y*uv.y;p.x+=sin(uWet.z*1.7+p.x*.3+p.z*.2)*.22*s;p.z+=cos(uWet.z*1.3+p.x*.2)*.16*s;vP=p;vU=uv;vC=color;gl_Position=viewProjection*vec4(p,1.);}`
ShaderStore.ShadersStore['treeFragmentShader'] = `precision highp float;varying vec3 vP;varying vec2 vU;varying vec4 vC;uniform sampler2D uTree;
${TONE}${LIGHT}
void main(){vec4 t=texture2D(uTree,vU);if(t.a<.42)discard;vec3 V=uCam-vP;float D=length(V);V/=D;vec3 N=normalize(vec3(vC.xy*2.-1.,.9).xzy);
 vec3 c=lit(mix(pow(t.rgb,vec3(2.2))*mix(vec3(.42,.4,.45),vec3(.94,.87,.74),vC.b)*(.66+.42*vU.y),vec3(.42,.54,.65)*t.g,uSnow*vU.y),N,vP,V,D,vC.a,.55+.45*vU.y,.11);gl_FragColor=outC(c,1.);}`
/** 往下流的水（瀑布、壩頂溢流）：貼圖沿著 v 方向捲 */
ShaderStore.ShadersStore['fallVertexShader'] = `precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 viewProjection;uniform vec4 uO;varying vec3 vP;varying vec2 vU;void main(){vP=position+uO.xyz;vU=uv;gl_Position=viewProjection*vec4(vP,1.);}`
ShaderStore.ShadersStore['fallFragmentShader'] = `precision highp float;varying vec3 vP;varying vec2 vU;uniform sampler2D uFoam;uniform float uK,uB,uF;uniform vec3 uMud;
${TONE}${LIGHT}
void main(){float y=vP.y*.05-vP.z*.035*uB+sin(vU.x*23.+vP.z*.11)*.05*uB;float a=texture2D(uFoam,vec2(vU.x*vU.y/9.,y*.35+uWet.z*.42)).r,b=texture2D(uFoam,vec2(vU.x*vU.y/4.+.3,y+uWet.z*.9)).r;float edge=min(vU.x,1.-vU.x)+.12*(a-.5)+.046*(b-.5);
 float e=smoothstep(.01,.19,edge),k=a*.7+b*.6;
 vec3 flow=normalize(vec3((b-.48)*.8,.52+.52*a,.65+.24*b));
 vec3 V=uCam-vP;float D=length(V);V/=D;vec3 c=lit(mix(uMud*(.94+.83*a),vec3(.69,.74,.76),smoothstep(.39,.93,k)),flow,vP,V,D,.8,1.,.08);
 gl_FragColor=outC(c,smoothstep(.15,.63,k+e*.36-.2+uB)*e*uK*(1.-smoothstep(uF-9.*uB-1.,uF,vP.z+uB*(a-.5)*16.)));}`
export interface Ledge { p: [number, number, number]; n: [number, number]; len: number; deep: number; name: string }
interface Head { size: number; ledge: Ledge[]; bridge: [number, number, number]; camp: [number, number, number]; dam: [number, number, number]; river: [number, number, number][]; n: number; tri: number; wide: boolean; y0: number; yr: number; trees: number }
const NG = 750
/** 青嵐溪谷的地形：一片減過面的網格、一千多棵樹，外加給碰撞和小地圖用的高度表 */
export class Land {
  meta!: Head; ground!: Mesh; trees!: Mesh; mat: ShaderMaterial; tree: ShaderMaterial; falls: { m: Mesh; s: ShaderMaterial }[] = []; /** 高度表：每格 2 公尺 */ H = new Float32Array(NG * NG).fill(-99); treeAt: Float32Array = new Float32Array(0)
  private o4: Vector4; private wet = new Vector4()
  constructor(private scene: Scene, private root: TransformNode, public at: Vector3) {
    const U = ['uRidge','uSnow','viewProjection', 'uO', 'uCam', 'uSunDir', 'uSunCol', 'uAmb', 'uFlash', 'uSpotP', 'uSpotD', 'uSpotC', 'uHeli', 'uLP', 'uLC', 'uFog', 'uTone', 'uWet']; this.o4 = new Vector4(at.x, at.y, at.z, 1500)
    this.mat = new ShaderMaterial('land', scene, 'land', { attributes: ['position', 'color'], uniforms: U, samplers: ['uBase', 'uNor', 'uRock', 'uRockN', 'uLeaf', 'uLeafN', 'uEnv'] }); this.tree = new ShaderMaterial('tree', scene, 'tree', { attributes: ['position', 'uv', 'color'], uniforms: U, samplers: ['uTree', 'uEnv'] }); this.tree.backFaceCulling = false
  }
  /** 分段造，不卡畫面 */
  *build(buf: ArrayBuffer): Generator<unknown, void> {
    const hl = new DataView(buf).getUint32(0, true), M = (this.meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)))), S = M.size, al = (n: number) => (n + 3) & ~3; let o = 4 + hl
    const q = new Uint16Array(buf, o, M.n * 3); o += al(M.n * 6); const c8 = new Uint8Array(buf, o, M.n * 4); o += M.n * 4; const I = M.wide ? new Uint32Array(buf, o, M.tri * 3) : new Uint16Array(buf, o, M.tri * 3); o += al(M.tri * (M.wide ? 12 : 6)); const tr = new Int16Array(buf, o, M.trees * 5)
    const P = new Float32Array(M.n * 3), C = new Float32Array(M.n * 4); for (let i = 0; i < M.n; i++) { P[i * 3] = (q[i * 3] / 65535 - 0.5) * S; P[i * 3 + 1] = q[i * 3 + 1] / 65535 * M.yr + M.y0; P[i * 3 + 2] = (q[i * 3 + 2] / 65535 - 0.5) * S } for (let i = 0; i < M.n * 4; i++) C[i] = c8[i] / 255; yield
    const idx = new Uint32Array(I); for (let i = 1; i < idx.length; i += 3) { const k = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = k } this.ground = this.mesh('land', P, idx, C, null, this.mat); yield
    // 高度表直接由網格畫出來，和看到的山完全一致，也不用多存一份檔案
    const H = this.H, cs = S / NG; for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3, ax = P[a], az = P[a + 2], bx = P[b], bz = P[b + 2], cx = P[c], cz = P[c + 2], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-6) continue
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx, cx) + S / 2) / cs)), i1 = Math.min(NG - 1, Math.floor((Math.max(ax, bx, cx) + S / 2) / cs)), j0 = Math.max(0, Math.floor((Math.min(az, bz, cz) + S / 2) / cs)), j1 = Math.min(NG - 1, Math.floor((Math.max(az, bz, cz) + S / 2) / cs))
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = (i + 0.5) * cs - S / 2, z = (j + 0.5) * cs - S / 2, u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d; if (u < -0.02 || v < -0.02 || u + v > 1.02) continue; const y = u * P[a + 1] + v * P[b + 1] + (1 - u - v) * P[c + 1], k = j * NG + i; if (y > H[k]) H[k] = y }
      if ((t & 6143) === 0) yield
    }
    // 樹：兩片交叉的立牌全部併成一個網格，一次畫完
    const n = M.trees, tp = new Float32Array(n * 24), tu = new Float32Array(n * 16), tc = new Float32Array(n * 32), ti = new Uint32Array(n * 12), HT = [11, 10, 19, 11], WD = [11, 8, 8.5, 5.4]; this.treeAt = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) {
      const x = tr[i * 5] / 10, y = tr[i * 5 + 1] / 10, z = tr[i * 5 + 2] / 10, k = tr[i * 5 + 3], s = tr[i * 5 + 4] / 100, h = HT[k] * s, w = WD[k] * s / 2, a = (i * 2.4) % 3.14, tint = (i * 0.618) % 1; this.treeAt.set([x, y + h, z, w], i * 4)
      for (let f = 0; f < 2; f++) { const dx = Math.cos(a + f * 1.571) * w, dz = Math.sin(a + f * 1.571) * w; for (let v = 0; v < 4; v++) { const sx = v & 1 ? 1 : -1, up = v >> 1, p = i * 8 + f * 4 + v; tp.set([x + dx * sx, y - 0.6 + up * (h + 0.6), z + dz * sx], p * 3); tu.set([(k + 0.5 + sx * 0.49) / 4, up * 0.995], p * 2); tc.set([0.5 + dx * sx / w * 0.42, 0.5 + dz * sx / w * 0.42, tint, 1], p * 4) } const e = i * 8 + f * 4; ti.set([e, e + 1, e + 2, e + 1, e + 3, e + 2], i * 12 + f * 6) }
      if ((i & 255) === 0) yield
    }
    this.trees = this.mesh('trees', tp, ti, tc, tu, this.tree)
    const T = (k: string) => mats.t(k, 1, false), m = this.mat, tx = (n: string, sm: string) => m.setTexture(sm, T(n)); tx('valley_c', 'uBase'); tx('valley_n', 'uNor'); tx('rock_c', 'uRock'); tx('rock_n', 'uRockN'); tx('leaf_c', 'uLeaf'); tx('leaf_n', 'uLeafN'); for (const k of ['valley_c', 'valley_n']) { const t = T(k); t.wrapU = t.wrapV = Texture.CLAMP_ADDRESSMODE } const t = T('tree'); t.wrapU = t.wrapV = Texture.CLAMP_ADDRESSMODE; this.tree.setTexture('uTree', t)
  }
  private mesh(name: string, P: Float32Array, I: Uint32Array, C: Float32Array | null, U: Float32Array | null, mat: ShaderMaterial) { const m = new Mesh(name, this.scene), vd = new VertexData(); vd.positions = P; vd.indices = I; if (C) vd.colors = C; if (U) vd.uvs = U; vd.applyToMesh(m); m.material = mat; m.parent = this.root; m.isPickable = false; m.hasVertexAlpha = false; m.computeWorldMatrix(true); m.freezeWorldMatrix(); m.doNotSyncBoundingInfo = true; return m }
  /** 一條往下掉的水：上緣中心、下緣中心、寬度。座標是山谷裡的位置 */
  /** 潰壩：一大片水順著壩面往下灌。先藏著，front() 給水頭走到哪裡（z） */
  burst(z0: number, z1: number, w: number, foam: Texture) {
    const r = this.fall(new Vector3(0, 0, z0), new Vector3(0, 0, z1), w, foam), f = this.falls.pop()!, n = 22, c = 6, P = new Float32Array((n + 1) * (c + 1) * 3), U = new Float32Array((n + 1) * (c + 1) * 2), I: number[] = []
    for (let i = 0; i <= n; i++) for (let q = 0; q <= c; q++) { const k = i / n, z = z0 + (z1 - z0) * k, u = q / c, e = Math.abs(2 * u - 1), x = this.river(z) + (u - 0.5) * w * (0.8 + 0.35 * k), o = i * (c + 1) + q; let h = -99; for (const d of [-3, 0, 3]) h = Math.max(h, this.h(x + d + this.root.position.x, z + d + this.root.position.z)); P.set([x, Math.max(h, 0.8) + 4.6 * (1 - e ** 2.6) * Math.min(1, 0.25 + k * 2) - 0.7 * e, z], o * 3); U.set([u, w], o * 2); if (i < n && q < c) I.push(o, o + 1, o + c + 1, o + 1, o + c + 2, o + c + 1) }
    f.m.dispose(); const m = this.mesh('burst', P, new Uint32Array(I), null, U, r); r.setFloat('uB', 0.55); m.setEnabled(false); this.falls.push({ m, s: r }); return { front: (z: number) => { m.setEnabled(z > z0); r.setFloat('uF', this.root.position.z + z) } }
  }
  fall(a: Vector3, b: Vector3, w: number, foam: Texture) { const s = new ShaderMaterial('fall', this.scene, 'fall', { attributes: ['position', 'uv'], uniforms: ['viewProjection', 'uO', 'uWet', 'uK', 'uB', 'uF', 'uMud', 'uCam', 'uSunDir', 'uSunCol', 'uAmb', 'uFlash', 'uSpotP', 'uSpotD', 'uSpotC', 'uHeli', 'uLP', 'uLC', 'uFog', 'uTone'], samplers: ['uFoam', 'uEnv'], needAlphaBlending: true }), d = b.subtract(a), side = new Vector3(d.z, 0, -d.x).normalize().scale(w / 2), n = 10, P = new Float32Array((n + 1) * 6), U = new Float32Array((n + 1) * 4), I = new Uint32Array(n * 6); s.backFaceCulling = false; s.disableDepthWrite = true
    for (let i = 0; i <= n; i++) { const k = i / n, y = a.y + d.y * k * k * 0.6 + d.y * k * 0.4, g = 1 + k * 0.35; for (let q = 0; q < 2; q++) { const e = q ? 1 : -1; P.set([a.x + d.x * Math.sqrt(k) + side.x * e * g, y, a.z + d.z * Math.sqrt(k) + side.z * e * g], (i * 2 + q) * 3); U.set([q, w], (i * 2 + q) * 2) } if (i < n) I.set([i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2], i * 6) } s.setTexture('uFoam', foam); s.setFloat('uK', 1); s.setFloat('uB', 0); s.setFloat('uF', 1e4); const m = this.mesh('fall', P, I, null, U, s); this.falls.push({ m, s }); return s }
  /** 地面高度（世界座標）。不在山谷裡就是很低 */
  h(x: number, z: number) { const S = this.meta?.size ?? 0, c = S / NG, u = (x - this.at.x + S / 2) / c - 0.5, v = (z - this.at.z + S / 2) / c - 0.5, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= NG - 1 || j >= NG - 1) return -99; const a = u - i, b = v - j, k = j * NG + i, H = this.H; return (H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + NG] * (1 - a) + H[k + NG + 1] * a) * b }
  /** 河心的 x（山谷座標） */
  river(z: number) { const R = this.meta.river, k = clamp((z + 740) / 20, 0, R.length - 1.001), i = Math.floor(k); return R[i][1] + (R[i + 1][1] - R[i][1]) * (k - i) }
  /** 給海面著色器的高度圖：河岸淺灘、浪花 */
  depth(range: number) { const n = 256, o = new Uint8Array(n * n), S = this.meta.size; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) o[j * n + i] = 255 * clamp(this.h(this.at.x + ((i + 0.5) / n - 0.5) * S, this.at.z + ((j + 0.5) / n - 0.5) * S) / range + 0.5); return o }
  update(cam: Vector3, env: Env, sea: Ocean, t: number, level: number) {
    // 地面、樹與瀑布共用水位、雨量、時間和燈數。只在換天候或鏡頭物件時重綁。
    this.wet.set(level, env.w.rain, t, sea.nl)
    if (this.cube === env.cube && this.cam === cam) return
    this.cube = env.cube; this.cam = cam
    this.put(this.mat, cam, env, sea); this.put(this.tree, cam, env, sea)
    for (const f of this.falls) { this.put(f.s, cam, env, sea); f.s.setVector3('uMud', env.scatter) }
  }
  private cube?: Env['cube']
  private cam?: Vector3
  private put(m: ShaderMaterial, cam: Vector3, env: Env, sea: Ocean) {
    m.setVector4('uWet', this.wet); m.setVector3('uCam', cam); m.setFloat('uFog', env.fog); m.setTexture('uEnv', env.cube ?? env.blank)
    m.setVector4('uO', this.o4); m.setVector3('uSunDir', env.sunDir); m.setVector3('uSunCol', env.sunCol); m.setVector3('uAmb', env.amb); m.setVector4('uFlash', env.flash); m.setVector4('uTone', env.tone); m.setVector4('uSpotP', sea.spotP); m.setVector4('uSpotD', sea.spotD); m.setVector3('uSpotC', sea.spotC); m.setVector4('uHeli', sea.heliShadow); m.setArray4('uLP', sea.lp); m.setArray3('uLC', sea.lc)
  }
}
/** 陽光方位：山谷的光影是照這個角度烘的 */
export const VALLEY_ROT = 140 * DEG + 0.6
