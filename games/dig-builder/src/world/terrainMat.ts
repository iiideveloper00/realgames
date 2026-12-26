import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { RawTexture2DArray } from '@babylonjs/core/Materials/Textures/rawTexture2DArray';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Constants } from '@babylonjs/core/Engines/constants';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture';
import type { Scene } from '@babylonjs/core/scene';
import type { Design } from './layout';

export const world = { wet: 0, rain: 0, time: 0, /** 剛挖開的土看起來多濕多深 */ dug: 0 };

/** 圖檔在背景執行緒解碼，主執行緒只負責上傳；慢手機載入少卡一秒（舊瀏覽器走原本的路） */
export const bg = typeof createImageBitmap === 'function' && /Chrome\//.test(navigator.userAgent);
const RAW: ImageBitmapOptions = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }, got = new Map<string, Promise<ImageBitmap | HTMLImageElement>>();
const image = (u: string) => { let p = got.get(u); if (!p) got.set(u, p = (async () => { if (bg) return createImageBitmap(await (await fetch(u)).blob(), RAW); const im = new Image(); im.src = u; await im.decode(); return im; })()); return p; };
export const dropImages = () => { for (const p of got.values()) p.then(i => 'close' in i && i.close()); got.clear(); };
/** 剪一塊、縮好，讀出像素 */
export async function pixels(u: string, y: number, ih: number, w: number, h: number) { const im = await image(u), k = im.width, src = bg ? await createImageBitmap(im, 0, y * k, k, ih * k, { ...RAW, resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }) : im; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true })!; if (bg) g.drawImage(src, 0, 0); else g.drawImage(src, 0, y * k, k, ih * k, 0, 0, w, h); return new Uint8Array(g.getImageData(0, 0, w, h).data.buffer); }
/** 四層疊在一張長圖裡的地面材質 */
export async function loadArrays(scene: Scene, size: number, aniso: number) {
  const mk = async (u: string, s: number) => {
    const t = new RawTexture2DArray(bg ? null : await pixels(u, 0, 4, s, s * 4), s, s, 4, Constants.TEXTUREFORMAT_RGBA, scene, true, false, Texture.TRILINEAR_SAMPLINGMODE); t.wrapU = t.wrapV = Texture.WRAP_ADDRESSMODE; t.anisotropicFilteringLevel = aniso; if (!bg) return t;
    const e = scene.getEngine() as any, gl = e._gl as WebGL2RenderingContext, T = gl.TEXTURE_2D_ARRAY; const fill = async () => { const im = await image(u), k = im.width, L = await Promise.all([0, 1, 2, 3].map(i => createImageBitmap(im, 0, i * k, k, k, k === s ? RAW : { ...RAW, resizeWidth: s, resizeHeight: s, resizeQuality: 'high' }))); e._bindTextureDirectly(T, t.getInternalTexture(), true); e._unpackFlipY(false); L.forEach((b, i) => { gl.texSubImage3D(T, 0, 0, 0, i, s, s, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); b.close(); }); gl.generateMipmap(T); e._bindTextureDirectly(T, null, true); };
    await fill(); e.onContextRestoredObservable.add(() => fill().then(dropImages)); return t;
  };
  return Promise.all([mk('tex/ground_a.webp', size), mk('tex/ground_n.webp', size / 2)]);
}

export class SoilPlugin extends MaterialPluginBase {
  private _d: Design | null = null; designA = 0; dm: RawTexture | null = null; get design() { return this._d; }
  set design(d: Design | null) { this._d = d; if (d?.map) { const { n, m, h } = d.map, b = new Uint8Array(32 * 32 * 4); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = h[j * n + i], o = (j * 32 + i) * 4; if (!Number.isNaN(v)) { b[o] = Math.round((v + 4) / 8 * 255); b[o + 3] = 255; } } this.dm!.update(b); } }
  constructor(m: PBRMaterial, readonly alb: RawTexture2DArray, readonly nrm: RawTexture2DArray, readonly noise: BaseTexture, readonly state: () => BaseTexture) { super(m, 'Soil', 200, { SOILP: false }); this.dm = RawTexture.CreateRGBATexture(new Uint8Array(32 * 32 * 4), 32, 32, m.getScene(), false, false, 1); this._enable(true); }
  getClassName() { return 'SoilPlugin'; }
  prepareDefines(d: any) { d.SOILP = true; }
  getSamplers(s: string[]) { s.push('tAlb', 'tNrm', 'tNoise', 'tState', 'tDm'); }
  getAttributes(a: string[]) { a.push('soil'); }
  getUniforms() { return { ubo: [{ name: 'sp0', size: 4, type: 'vec4' }, { name: 'dRect', size: 4, type: 'vec4' }, { name: 'dPlane', size: 4, type: 'vec4' }, { name: 'dSl', size: 4, type: 'vec4' }] }; }
  bindForSubMesh(u: any) {
    u.updateFloat4('sp0', world.wet, world.rain, world.time, world.dug); const d = this.design;
    u.updateFloat4('dRect', d?.cx ?? 0, d?.cz ?? 0, d?.hx ?? 0, d?.hz ?? 0); u.updateFloat4('dPlane', d?.y0 ?? 0, d?.k ?? 0, d?.tol ?? 1, d ? this.designA : 0); u.updateFloat4('dSl', d?.s ? d.zb! - d.cz : 0, d?.s ?? 0, d?.map ? 1 : 0, d?.map?.c ?? 1);
    u.setTexture('tAlb', this.alb); u.setTexture('tNrm', this.nrm); u.setTexture('tNoise', this.noise); u.setTexture('tState', this.state()); u.setTexture('tDm', this.dm);
  }
  getCustomCode(t: string): any {
    if (t === 'vertex') return { CUSTOM_VERTEX_DEFINITIONS: 'attribute vec3 soil; varying vec3 vSoil;', CUSTOM_VERTEX_MAIN_END: 'vSoil=soil;' };
    return {
      CUSTOM_FRAGMENT_DEFINITIONS: `
varying vec3 vSoil;
uniform highp sampler2DArray tAlb; uniform highp sampler2DArray tNrm; uniform sampler2D tNoise; uniform sampler2D tState; uniform sampler2D tDm;
vec3 gN; float gRough; float gWater; vec3 gGlow;
struct Smp{vec3 a;vec3 n;};
Smp smp(float L,vec2 uv,vec2 dx,vec2 dy){Smp s;s.a=textureGrad(tAlb,vec3(uv,L),dx,dy).rgb;s.n=textureGrad(tNrm,vec3(uv,L),dx,dy).rgb;return s;}
Smp mixS(Smp a,Smp b,float t){a.a=mix(a.a,b.a,t);a.n=mix(a.n,b.n,t);return a;}
float hb(float a,float b,float t){return smoothstep(0.,1.,clamp((t*1.6-.3)+(b-a)*.55*(1.-abs(t*2.-1.)),0.,1.));}
`,
      CUSTOM_FRAGMENT_UPDATE_ALBEDO: `
{
 vec3 P=vPositionW; vec3 N=normalize(vNormalW); float dist=length(vEyePosition.xyz-P);
 vec2 uv=P.xz*.42; vec4 st=vec4(.5,0.,0.,0.); vec2 suv=(P.xz+32.)/64.; bool outer=vSoil.z>.5;
 if(!outer) st=texture2D(tState,suv); else {st.g=clamp((vSoil.z-1.)*2.,0.,1.);st.b=smoothstep(5.,8.,vSoil.z);}
 vec3 nz=texture2D(tNoise,P.xz*.031).rgb; vec3 nz2=texture2D(tNoise,P.xz*.17+.3).rgb;
 float below=vSoil.x+(nz2.g-.5)*.16;
 float steep=1.-smoothstep(.62,.82,N.y+(nz2.r-.5)*.1);
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 float clay=smoothstep(.28,.5,below);
 float under=clay; float L0=1.;
 Smp a=smp(1.,uv,dx,dy);
 if(clay>.01&&clay<.99) a=mixS(a,smp(2.,uv,dx,dy),hb(a.n.b,.5,clay)); else if(clay>=.99) a=smp(2.,uv,dx,dy);
 if(steep>.01){ vec2 us=(abs(N.x)>abs(N.z)?P.zy:P.xy)*.42; vec2 sx=dFdx(P.xy+P.zy)*.3,sy=dFdy(P.xy+P.zy)*.3; Smp s=smp(clay>.5?2.:1.,us,sx,sy); s.a*=.92+.25*(texture2D(tNoise,vec2(us.x*.12,P.y*.9)).r-.5); a=mixS(a,s,steep);}
 float loose=smoothstep(.015,.12,vSoil.y);
 a.a=mix(vec3(dot(a.a,vec3(.34))),a.a,.72)*vec3(1.36,1.33,1.27); a.a*=mix(vec3(1.),vec3(1.1,1.07,1.03),loose);
 if(st.b>.02){Smp g=smp(3.,uv*1.15,dx*1.15,dy*1.15);a=mixS(a,g,hb(a.n.b,g.n.b,st.b));}
 float gw=st.g*(1.-steep*.8); float rough=.96;
 if(gw>.02){Smp g=smp(0.,uv*.8,dx*.8,dy*.8);g.a*=.72+.62*nz.g;g.a=mix(g.a,g.a*vec3(1.16,1.03,.78),nz.r*.4)*vec3(.96,1.06,.98);float t=hb(a.n.b,g.n.b+.1,clamp(gw+(nz2.b-.5)*.35*(1.-gw),0.,1.));a=mixS(a,g,t);}
 // 遠處用大尺度變化打散重複感
 a.a*=.8+.4*nz.r; a.a*=.92+.16*nz2.g;
 // 壓痕
 vec3 T=vec3(0.); float fade=1.-smoothstep(16.,34.,dist);
 if(!outer&&fade>0.){float e=1./1024.;float hx=texture2D(tState,suv+vec2(e,0.)).r-texture2D(tState,suv-vec2(e,0.)).r;float hy=texture2D(tState,suv+vec2(0.,e)).r-texture2D(tState,suv-vec2(0.,e)).r;T=vec3(-hx,0.,-hy)*2.4*fade;}
 float dent=clamp((.5-st.r)*2.,0.,1.); a.a*=1.-dent*.34;
 vec2 dn=(a.n.xy*2.-1.)*mix(1.,.25,smoothstep(12.,60.,dist)); dn*=1.-st.a*.45;
 vec3 tx=normalize(vec3(1.,0.,0.)-N*N.x),tz=normalize(cross(tx,N)); tz=tz.z<0.?-tz:tz;
 vec3 nn=normalize(N+tx*dn.x*.85+tz*dn.y*.85+T);
 rough=mix(rough,.74,st.a*.6);
 // 剛挖開的面：深色濕土，帶一條條比較乾的紋
 float dug=(outer?0.:smoothstep(.05,.17,vSoil.z+(nz2.g-.5)*.05))*sp0.w; if(dug>.01){ float lu=dot(a.a,vec3(.36,.46,.18)); float str=.82+.36*smoothstep(.35,.65,texture2D(tNoise,vec2(P.x*.09,P.y*.55+P.z*.09)).g); vec3 wetc=mix(a.a,lu*vec3(1.24,.88,.62),.6)*.60*str; a.a=mix(a.a,wetc,dug); rough=mix(rough,.58,dug*.8); }
 // 濕：變暗、變亮滑、低處積水
 float w=sp0.x; float dampK=clamp(w*(.75+.7*nz.g)+smoothstep(.9,2.2,below)*.35,0.,1.); a.a*=mix(1.,.64,dampK); rough=mix(rough,.5,dampK*.8);
 float flatK=smoothstep(.965,.995,N.y); float pud=smoothstep(.62,.7,nz.g*.55+(1.-a.n.b)*.18+dent*.34+w*.34-.06)*flatK*smoothstep(.35,.7,w)*(1.-gw*.7);
 if(pud>0.){ vec2 rp=vec2(0.); if(sp0.y>.05&&dist<22.){vec2 q=P.xz*3.2;vec2 id=floor(q);vec2 f=fract(q)-.5;float r=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);float tt=fract(sp0.z*1.5+r);float dd=length(f);float rg=sin((dd-tt*.6)*38.)*smoothstep(.12,.0,abs(dd-tt*.6))*(1.-tt);rp=f/max(dd,.01)*rg*.35*sp0.y;}
  a.a=mix(a.a,vec3(.075,.055,.035),pud*.72); nn=normalize(mix(nn,vec3(rp.x,1.,rp.y),pud)); rough=mix(rough,.06,pud); }
 // 施工藍圖：高於設計＝藍、到位＝綠、挖太深＝橘
 gGlow=vec3(0.);
 if(dPlane.w>0.){ vec2 q=P.xz-dRect.xy; vec2 o=abs(q)-dRect.zw; float ins=max(o.x,o.y); float ty=dPlane.x+q.y*dPlane.y; if(dSl.y>0.) ty=max(ty,dPlane.x+(q.y-dSl.x)*dSl.y); float mbd=0.; if(dSl.z>.5&&ins<.2){ vec2 ij=(q+dRect.zw)/dSl.w; vec4 c0=texture2D(tDm,(floor(ij)+.5)/32.); ty=c0.r*8.-4.; vec4 c1=texture2D(tDm,(floor(ij+vec2(.09,0.))+.5)/32.),c2=texture2D(tDm,(floor(ij-vec2(.09,0.))+.5)/32.),c3=texture2D(tDm,(floor(ij+vec2(0.,.09))+.5)/32.),c4=texture2D(tDm,(floor(ij-vec2(0.,.09))+.5)/32.); float sg=c0.a*sign(ty+.0157); mbd=step(.5,max(max(abs(sg-c1.a*sign(c1.r*8.-3.984)),abs(sg-c2.a*sign(c2.r*8.-3.984))),max(abs(sg-c3.a*sign(c3.r*8.-3.984)),abs(sg-c4.a*sign(c4.r*8.-3.984))))); ins=c0.a>.5?-1.:(mbd>.5?.05:1.); } float dh=P.y-ty; float tol=dPlane.z;
  if(ins<.14+.1*sp0.y){ float ok=smoothstep(tol*1.25,tol*.8,abs(dh)); vec3 c=dh>0.?vec3(.10,.42,1.):vec3(1.,.34,.04); if(dh>0.&&(dPlane.x<-.5||dSl.z>.5)) c=mix(c,vec3(.06,.85,.75),smoothstep(1.1,.3,dh)*.75); c=mix(c,vec3(.1,.95,.32),ok);
   vec2 g=abs(fract(q)-.5); float ln=smoothstep(.47,.495,max(g.x,g.y)); float hat=smoothstep(.42,.5,abs(fract((q.x+q.y+P.y)*1.6-sp0.z*.25)-.5))*.35; float bd=dSl.z>.5?mbd:smoothstep(.13+.1*sp0.y,.02+.06*sp0.y,abs(ins));
   float open=1.; if(dSl.y>0.){ open=1.-.75*ok; if(dh<-tol*.8){ open=0.; c=vec3(0.); } } // 斜坡挖好的面少蓋顏色，露出濕土
   float k=ins<0.?(.10+.10*sp0.y+.30*ln+.2*hat*(1.-ok))*open:0.; gGlow=c*(k+bd*.95)*dPlane.w*(1.+1.3*sp0.y); a.a=mix(a.a,a.a*(.55+c*.6),(ins<0.?.55:0.)*dPlane.w*open); } }
 surfaceAlbedo=a.a*a.a*(.35+.65*a.a)*1.55; // sRGB 近似線性化＋去飽和偏灰
 gN=nn; gRough=rough;
}`,
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: 'normalW=gN;',
      CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness=vec2(0.,gRough);',
      CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION: 'finalEmissive+=gGlow*.55;',
    };
  }
}
export function makeTerrainMat(scene: Scene, alb: RawTexture2DArray, nrm: RawTexture2DArray, noise: BaseTexture, state: () => BaseTexture) {
  const m = new PBRMaterial('terrain', scene); m.metallic = 0; m.roughness = 1; m.albedoColor = new Color3(1, 1, 1); m.specularIntensity = .55; m.forceIrradianceInFragment = true; m.maxSimultaneousLights = 1;
  const p = new SoilPlugin(m, alb, nrm, noise, state); return { mat: m, plugin: p };
}
