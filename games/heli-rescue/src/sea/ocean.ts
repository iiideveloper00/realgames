import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture'
import { Constants } from '@babylonjs/core/Engines/constants'
import { Vector2, Vector3, Vector4 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import { bitmap } from '../core/math'
import { NW, Waves } from './waves'
import { makeDetail, DETAIL_F, DETAIL_L, DETAIL_T } from './detail'
import { TONE } from './glsl'
import type { Env } from './env'
export const NOBJ = 8
const NEAR = 78, FAR = 5200, POW = 6
ShaderStore.ShadersStore['oceanVertexShader'] = `
precision highp float;
attribute vec3 position; uniform mat4 viewProjection; uniform vec4 uA[${NW}]; uniform vec4 uB[${NW}]; uniform float uT; uniform vec2 uC;
uniform sampler2D uIsle; uniform vec4 uIsleR;
varying vec3 vP; varying vec2 vB; varying float vDepth;
void main(){ vec2 b=uC+position.xz; float cell=position.y; vec3 p=vec3(b.x,0.,b.y);
 vec2 iu=(b-uIsleR.xy)/uIsleR.z*.5+.5; float dep=30.; if(abs(iu.x-.5)<.5&&abs(iu.y-.5)<.5)dep=-(texture2D(uIsle,iu).r*uIsleR.w-uIsleR.w*.5);
 float sh=smoothstep(-1.,9.,dep)*.85+.15; if(dep>=29.)sh=1.;
 for(int i=0;i<${NW};i++){vec4 a=uA[i];vec4 w=uB[i];float f=smoothstep(2.2,5.,w.w/cell)*sh;float th=a.z*dot(a.xy,b)-w.x*uT+w.y;float s=sin(th)*w.z*a.w*f;p.xz-=a.xy*s;p.y+=cos(th)*a.w*f;}
 vP=p;vB=b;vDepth=dep;gl_Position=viewProjection*vec4(p,1.);}`
ShaderStore.ShadersStore['oceanFragmentShader'] = `
precision highp float; precision highp sampler2DArray;
varying vec3 vP; varying vec2 vB; varying float vDepth;
uniform vec4 uA[${NW}]; uniform vec4 uB[${NW}]; uniform float uT; uniform vec3 uCam; uniform vec2 uWind;
uniform sampler2DArray uDet; uniform sampler2D uFoam; uniform samplerCube uEnv;
uniform vec3 uSunDir,uSunCol,uAmb,uScat; uniform vec4 uSea; // 細浪強度, 白沫門檻, 風痕, 雨
uniform vec4 uSpotP,uSpotD; uniform vec3 uSpotC; uniform vec4 uWash; uniform vec4 uWash2; uniform vec4 uFlash; uniform float uFog;
uniform vec4 uOA[${NOBJ}]; uniform vec4 uOB[${NOBJ}]; uniform vec4 uHeli; uniform float uNO; uniform vec4 uLP[3]; uniform vec3 uLC[3]; uniform float uNL;
${TONE}
vec4 det(vec2 u,float t){float f=fract(t)*${DETAIL_F}.;float a=floor(f);return mix(texture(uDet,vec3(u,a)),texture(uDet,vec3(u,mod(a+1.,${DETAIL_F}.))),f-a);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec3 V=uCam-vP;float D=length(V);V/=D;
 // 大浪：逐像素解析法線，遠處按像素足跡淡出避免閃爍
 // 遠處把浪峰線打斷：低頻雜訊擾動相位（只影響法線，近處與物理一致）
 float brk=(texture2D(uFoam,vB/410.,3.).r+texture2D(uFoam,vB.yx/173.+.4,3.).r-.62)*9.*smoothstep(110.,520.,D);
 float xx=1.,zz=1.,xz=0.,yx=0.,yz=0.,foot=D*.0022/max(V.y,.06);
 for(int i=0;i<${NW};i++){vec4 a=uA[i];vec4 w=uB[i];float th=a.z*dot(a.xy,vB)-w.x*uT+w.y+brk*(1.+float(i)*.35);float f=1.-smoothstep(.18,.6,foot/w.w);if(f<=0.)continue;float c=cos(th)*a.w*a.z*f,s=sin(th)*a.w*a.z*f;xx-=w.z*c*a.x*a.x;zz-=w.z*c*a.y*a.y;xz-=w.z*c*a.x*a.y;yx-=a.x*s;yz-=a.y*s;}
 float J=xx*zz-xz*xz; vec3 N=normalize(vec3(xz*yz-yx*zz,xx*zz-xz*xz,yx*xz-xx*yz));
 // 細浪（FFT 動畫）
 vec2 W=uWind,Wp=vec2(W.y,-W.x); vec2 du=vec2(dot(vB,Wp),dot(vB,W));
 float f1=1.-smoothstep(.10,1.5,foot),f2=1.-smoothstep(.03,.34,foot);
 vec4 d1=det(du/${DETAIL_L}.,uT/${DETAIL_T}); vec4 d2=f2>.0?det((du*mat2(.94,.342,-.342,.94))/6.7+vec2(.31,uT*.013),uT/${DETAIL_T}*1.9+.4):vec4(.5);
 vec2 s1=(d1.xy*2.-1.),s2=(d2.xy*2.-1.)*mat2(.94,-.342,.342,.94);
 vec2 sl=(s1*.62*f1+s2*.42*f2)*uSea.x;
 // 雨點漣漪
 if(uSea.w>.01&&D<70.){vec2 r=vB*2.3;float rf=(1.-D/70.)*uSea.w;for(int k=0;k<2;k++){vec2 c=floor(r),f=fract(r)-.5;float h=h2(c+float(k)*17.);float t=fract(uT*1.7+h);vec2 o=(vec2(h2(c+3.1),h2(c+7.7))-.5)*.5;vec2 q=f-o;float l=length(q);float w=sin(l*38.-t*17.)*smoothstep(.08,.0,abs(l-t*.42))*(1.-t);sl+=q/(l+.01)*w*.55*rf;r=r*1.37+5.2;}}
 // 旋翼下洗：中心壓平、外圈一圈圈往外跑的波紋與放射狀白沫
 float washF=0.; vec2 wd=vP.xz-uWash.xy; float wr=length(wd);
 if(uWash.z>.01&&wr<uWash.w*3.4){float R=uWash.w,x=wr/R;vec2 wn=wd/(wr+.01);float an=atan(wd.y,wd.x);
   float nz=texture2D(uFoam,vec2(an*1.9099,wr*.085-uT*.62)).r, nz2=texture2D(uFoam,vec2(an*2.8648+.3,wr*.15-uT*1.1)).r;
   float env=smoothstep(.18,.62,x)*(1.-smoothstep(1.15,3.1,x))*uWash.z; float wob=nz*2.2;
   sl*=1.-.75*uWash.z*(1.-smoothstep(.25,.8,x));
   float w=sin(wr*2.45-uT*15.+wob)*.6+sin(wr*4.7-uT*24.+wob*1.7)*.38; sl+=wn*w*env*.62;
   float ring=smoothstep(.45,.95,x)*(1.-smoothstep(1.0,2.2,x));
   float rp=.5+.5*sin(wr*2.45-uT*15.+wob);washF=uWash.z*ring*(.05+.20*rp*rp+smoothstep(.42,1.05,nz*.7+nz2*.55)*.42);}
 N=normalize(N+vec3(-sl.x*W.y-sl.y*W.x,0.,sl.x*W.x-sl.y*W.y)*vec3(1.,1.,1.));
 float nv0=dot(N,V),nvs=.5*(nv0+sqrt(nv0*nv0+.016)); N=normalize(N+V*(nvs-nv0));
 // 白沫：碎浪尖＋細浪翻捲＋順風長條＋船身與礁石
 vec2 fu=vB+vec2(uT*.25)*W; float t1=texture2D(uFoam,fu/13.).r,t2=texture2D(uFoam,fu.yx/5.1+.37).r,t3=texture2D(uFoam,fu/47.+.11).r;
 float lace=mix(t1*.62+t2*.45,t3,smoothstep(60.,400.,D)*.6);
 float cr=smoothstep(uSea.y+.26,uSea.y-.16,J-(d1.z-.5)*.42*f1);
 float hgt=clamp(vP.y/(uA[2].w*2.+.4),-1.,1.); cr*=.55+.45*smoothstep(-.1,.7,hgt);
 float st=texture2D(uFoam,vec2(du.x/7.5,du.y/95.)).r*texture2D(uFoam,vec2(du.x/23.+.2,du.y/210.)).r;
 float foam=smoothstep(1.-cr*1.02,1.28-cr*.62,lace+.22*cr); foam=max(foam,cr*cr*.72*smoothstep(.25,.7,t3+.35*t1));
 float streak=uSea.z*smoothstep(.14,.62,st)*(.25+.75*smoothstep(.3,.75,t2))*smoothstep(.12,.5,t3)*.9; 
 float ao=1.;
 for(int i=0;i<${NOBJ};i++){vec4 o=uOB[i];if(float(i)>=uNO)break;if(o.y<=0.)continue;vec2 a=uOA[i].xy,b=uOA[i].zw,p=vP.xz-a,ba=b-a;float h=clamp(dot(p,ba)/max(dot(ba,ba),.001),0.,1.);float d=length(p-ba*h)-o.x;
   float n=(t1*.6+t3*.7-.45);float k=1.-smoothstep(-.4,o.z,d+n*o.z*.7);foam=max(foam,k*o.y*smoothstep(.30,1.05,lace*.9+t3*.25+k*.42));ao*=mix(1.,smoothstep(-1.5,4.5,d)*.65+.35,o.w);}
 float shal=0.; if(vDepth<14.){shal=1.-smoothstep(0.,12.,vDepth);float sw=sin(vDepth*1.7+uT*.9+t3*5.)*.5+.5;float k=(1.-smoothstep(.2,3.4,vDepth+t1*1.5))*(.55+.45*sw);foam=max(foam,k*smoothstep(.15,.6,lace+k*.35));}
 foam=clamp(max(foam,max(streak,washF)),0.,1.)*(1.-.35*smoothstep(500.,2500.,D));
 // 陽光下的機影
 float shd=1.; if(uHeli.w>0.){vec2 q=vP.xz-uHeli.xy;shd=1.-uHeli.w*(1.-smoothstep(uHeli.z*.35,uHeli.z,length(q)))*.55;}
 float ndv=max(dot(N,V),0.001); float rough=clamp(.07+.16*smoothstep(80.,1800.,D)+.05*uSea.w+foam*.4,0.,1.);
 // 粗糙海面的平均菲涅耳（像素內還有看不到的小浪，掠射時不會變成鏡子）
 float sg=.07+.05*uSea.x+.10*uSea.x*(1.-.5*f1-.5*f2); float F=.02+.98*pow(1.-ndv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
 vec3 R=reflect(-V,N); R.y=abs(R.y)+.02*smoothstep(100.,1500.,D); R=normalize(R);
 vec3 fl=uFlash.w*vec3(.72,.82,1.);
 vec3 env=textureLod(uEnv,R,rough*5.2).rgb*ao; float fd=max(dot(R,normalize(uFlash.xyz)),0.); env+=fl*(.16+1.5*pow(fd,5.));
 vec3 amb=uAmb+fl*.55; float ndl=max(dot(N,uSunDir),0.);
 // 水體散射：浪尖透光偏綠
 vec3 sc=mix(uScat,uScat*vec3(1.5,3.2,2.5)+vec3(0.,.012,.012)*dot(amb,vec3(.33)),shal*.8);
 float bk=pow(max(dot(-V,normalize(uSunDir+N*.35)),0.),3.); float sss=smoothstep(-.1,1.,hgt)*(.35+2.2*bk)+.25*max(s1.y,0.);
 vec3 body=sc*(amb*1.1+uSunCol*(.10+.16*ndl)*shd)+sc*vec3(.9,1.7,1.45)*sss*(uSunCol*.34*shd+amb*.55);
 vec3 H=normalize(uSunDir+V);float a2=pow(rough*.8+.055,4.);float nh=max(dot(N,H),0.);float dn=nh*nh*(a2-1.)+1.;float spec=a2/(3.1416*dn*dn)*.25*(.02+.98*pow(1.-max(dot(H,V),0.),5.))/max(max(dot(uSunDir,V),.35),.1);
 vec3 col=mix(body,env,F)+uSunCol*min(spec*ndl,18.)*shd;
 vec3 fc=vec3(.86,.89,.90)*(amb*1.25+uSunCol*(.10+.30*ndl)*shd)*(.72+.4*t2);
 // 探照燈（圓錐、真的照在浪上）
 if(uSpotP.w>.5){vec3 L=uSpotP.xyz-vP;float ld=length(L);L/=ld;float c=dot(-L,uSpotD.xyz);float k=smoothstep(uSpotD.w,mix(uSpotD.w,1.,.8),c);k=k*k*(.45+.9*smoothstep(mix(uSpotD.w,1.,.6),1.,c));
   if(k>.0){vec3 sl2=uSpotC*k*mix(.26,1.,clamp((ld-14.)/60.,0.,1.))/(ld*ld*.6+60.)*exp(-ld*uFog*.55);float nl=max(dot(N,L),0.);vec3 h=normalize(L+V);float a=pow(rough+.12,4.);float n2=max(dot(N,h),0.);float e=n2*n2*(a-1.)+1.;float sp=a/(3.1416*e*e)*.25*(.02+.98*pow(1.-max(dot(h,V),0.),5.));
     col+=sl2*((sc*.9+vec3(.012,.017,.017))*(nl*1.1+.12)+min(sp,30.)*nl);fc+=vec3(.8)*sl2*(nl*.6+.4)*.32;}}
 // 船燈、信號彈、目標的光：在浪上拖出一道道反光
 for(int i=0;i<3;i++){if(float(i)>=uNL)break;vec3 L=uLP[i].xyz-vP;float ld=length(L);L/=ld;vec3 h=normalize(L+V);float nl=max(dot(N,L),0.),n2=max(dot(N,h),0.),a=pow(rough+.17,4.),e=n2*n2*(a-1.)+1.,sp=a/(3.1416*e*e)*.25*(.02+.98*pow(1.-max(dot(h,V),0.),5.));vec3 I=uLC[i]/(ld*ld+uLP[i].w);col+=I*((sc*.9+vec3(.012,.017,.017))*(nl+.10)+min(sp,30.)*nl);fc+=I*(nl*.6+.3)*.30;}
 col=mix(col,fc,foam*.93);
 vec3 fdv=normalize(vec3(-V.x,.035,-V.z)); vec3 fogc=textureLod(uEnv,fdv,2.5).rgb+fl*.20; float fg=1.-exp(-pow(D*uFog,2.)); col=mix(col,fogc,clamp(fg,0.,1.));
 if(uTone.w>.5){float g=.075+.050*(F*.6+s1.x*.25)+foam*.05;g=mix(g,.13,clamp(fg,0.,1.));gl_FragColor=outC(vec3(g),1.);}
 else gl_FragColor=outC(col,1.);
 gl_FragColor.rgb+=(dith(gl_FragCoord.xy)-.5)/255.;
}`
/** 泡沫圖只有明暗：讀進來轉成單通道，顯存只要四分之一 */
async function foamR8(scene: Scene, aniso: number) { const im = await bitmap('tex/foam.webp'), n = im.width, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0); im.close(); const d = x.getImageData(0, 0, n, n).data, o = new Uint8Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) o[(n - 1 - j) * n + i] = d[(j * n + i) * 4]; const t = new RawTexture(o, n, n, Constants.TEXTUREFORMAT_R, scene, true, false, Texture.TRILINEAR_SAMPLINGMODE); t.wrapU = t.wrapV = Texture.WRAP_ADDRESSMODE; t.anisotropicFilteringLevel = aniso; return t }
export class Ocean {
  mesh: Mesh
  foam: Promise<void>
  mat: ShaderMaterial
  oa = new Array<number>(NOBJ * 4).fill(0)
  ob = new Array<number>(NOBJ * 4).fill(0)
  wash = new Vector4(0, 0, 0, 8)
  heliShadow = new Vector4(0, 0, 5, 0)
  spotP = new Vector4(0, 0, 0, 0)
  spotD = new Vector4(0, -1, 0, 0.97)
  spotC = new Vector3(0, 0, 0)
  private c = new Vector2()
  private n: number
  constructor(private scene: Scene, private waves: Waves, tier: number, det: Uint8Array) {
    const n = (this.n = [112, 150, 190][tier]), pos = new Float32Array((n + 1) ** 2 * 3), idx = new Uint32Array(n * n * 6)
    const warp = (t: number) => NEAR * t + FAR * Math.sign(t) * Math.abs(t) ** POW, dw = (t: number) => (NEAR + FAR * POW * Math.abs(t) ** (POW - 1)) * 2 / n
    let q = 0; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, v = j / n * 2 - 1; pos[q++] = warp(u); pos[q++] = Math.max(dw(u), dw(v)); pos[q++] = warp(v) }
    q = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; if ((i + j) & 1) { idx.set([a, b, c, b, d, c], q) } else idx.set([a, d, c, a, b, d], q); q += 6 }
    const m = (this.mesh = new Mesh('ocean', scene)), vd = new VertexData(); vd.positions = pos; vd.indices = idx; vd.applyToMesh(m)
    m.alwaysSelectAsActiveMesh = true; m.isPickable = false; m.doNotSyncBoundingInfo = true
    const mat = (this.mat = new ShaderMaterial('ocean', scene, 'ocean', {
      attributes: ['position'], uniforms: ['viewProjection', 'uA', 'uB', 'uT', 'uC', 'uCam', 'uWind', 'uSunDir', 'uSunCol', 'uAmb', 'uScat', 'uSea', 'uSpotP', 'uSpotD', 'uSpotC', 'uWash', 'uWash2', 'uFlash', 'uFog', 'uOA', 'uOB', 'uTone', 'uIsleR', 'uHeli', 'uNO', 'uLP', 'uLC', 'uNL'], samplers: ['uDet', 'uFoam', 'uEnv', 'uIsle'],
    }))
    mat.backFaceCulling = false; m.material = mat
    mat.setTexture('uDet', makeDetail(scene, det) as unknown as Texture)
    this.foam = foamR8(scene, [2, 4, 8][tier]).then((t) => { mat.setTexture('uFoam', t) }); mat.setTexture('uFoam', new RawTexture(new Uint8Array([90]), 1, 1, Constants.TEXTUREFORMAT_R, scene, false, false))
    this.setIsland(new Uint8Array([0]), 1, 1e9, 1e9, 1, 60)
  }
  /** 島嶼高度圖：海面在淺灘變色、起浪花 */
  setIsland(h: Uint8Array, n: number, cx: number, cz: number, half: number, range: number) {
    this.mat.setTexture('uIsle', new RawTexture(h, n, n, Constants.TEXTUREFORMAT_R, this.scene, false, false, Texture.BILINEAR_SAMPLINGMODE)); this.mat.setVector4('uIsleR', new Vector4(cx, cz, half, range))
  }
  /** 讓船身、礁石旁起白沫並擋光 */
  setObj(i: number, ax: number, az: number, bx: number, bz: number, r: number, strength: number, width: number, ao: number) { this.oa.splice(i * 4, 4, ax, az, bx, bz); this.ob.splice(i * 4, 4, r, strength, width, ao) }
  /** 夜裡照在浪上的燈（最多三盞） */ lp = new Array<number>(12).fill(0); lc = new Array<number>(9).fill(0); nl = 0
  lampAt(x: number, y: number, z: number, soft: number, r: number, g: number, b: number) { const i = this.nl; if (i > 2) return; this.nl++; this.lp.splice(i * 4, 4, x, y, z, soft); this.lc.splice(i * 3, 3, r, g, b) }
  clearObjs() { this.oa.fill(0); this.ob.fill(0) }
  update(cam: Vector3, env: Env) {
    const m = this.mat, w = this.waves, cell = NEAR * 2 / this.n
    this.c.set(Math.round(cam.x / cell / 2) * cell * 2, Math.round(cam.z / cell / 2) * cell * 2)
    m.setVector2('uC', this.c); m.setVector3('uCam', cam); m.setFloat('uT', w.time); m.setArray4('uA', w.A); m.setArray4('uB', w.B); m.setVector2('uWind', new Vector2(w.windX, w.windZ))
    m.setVector3('uSunDir', env.sunDir); m.setVector3('uSunCol', env.sunCol); m.setVector3('uAmb', env.amb); m.setVector3('uScat', env.scatter); m.setVector4('uSea', env.sea)
    m.setVector4('uFlash', env.flash); m.setFloat('uFog', env.fog); m.setVector4('uTone', env.tone); m.setTexture('uEnv', env.cube ?? env.blank)
    m.setVector4('uWash', this.wash); m.setVector4('uSpotP', this.spotP); m.setVector4('uSpotD', this.spotD); m.setVector3('uSpotC', this.spotC); m.setArray4('uOA', this.oa); m.setArray4('uOB', this.ob); m.setVector4('uHeli', this.heliShadow); let no = 0; for (let i = 0; i < NOBJ; i++) if (this.ob[i * 4 + 1] > 0) no = i + 1; m.setFloat('uNO', no); m.setArray4('uLP', this.lp); m.setArray3('uLC', this.lc); m.setFloat('uNL', this.nl)
  }
}
