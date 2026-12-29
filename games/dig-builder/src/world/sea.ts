import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Constants } from '@babylonjs/core/Engines/constants';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture';
import type { Scene } from '@babylonjs/core/scene';
import type { Terrain } from './terrain';
import { toHalf } from './terrain';
import { world } from './terrainMat';
import { portHeight } from './portland';

/** 海面高低：漂在水上的東西都照這個起伏 */
export const swell = (x: number, z: number, t: number) => .05 * Math.sin(t * .9 + x * .11 + z * .05) + .035 * Math.sin(t * 1.4 - x * .07 + z * .13);
const FAR = 128, RNG = 160;
export const fireX=[-34,32,-6], fireZ=52;
class SeaPlugin extends MaterialPluginBase {
  surf=false; night=0;
  bursts=[0,0,0];
  chop = .8; /** 挖泥攪濁的地方 x、z、半徑、多濁 */ murk = [0, 0, 1, 0]; /** 船：x、z、朝向正弦、餘弦；半長、速度 */ ship = [0, 0, 0, 1]; wake = [12, 0];
  constructor(m: PBRMaterial, readonly n: BaseTexture, readonly near: () => BaseTexture, readonly far: BaseTexture) { super(m, 'Sea', 200, { SEAP: false }); this._enable(true); }
  getClassName() { return 'SeaPlugin'; } prepareDefines(d: any) { d.SEAP = true; } getSamplers(s: string[]) { s.push('tWn', 'tHgt', 'tFar'); }
  getUniforms() { return { ubo: [{ name: 'sq0', size: 4, type: 'vec4' }, { name: 'sq1', size: 4, type: 'vec4' }, { name: 'sq2', size: 4, type: 'vec4' }, { name: 'sq3', size: 4, type: 'vec4' }, { name: 'sq4', size: 4, type: 'vec4' }] }; }
  bindForSubMesh(u: any) {
    u.updateFloat4('sq0', world.time, this.chop, world.rain, +this.surf); u.updateFloat4('sq1', this.murk[0], this.murk[1], this.murk[2], this.murk[3]); u.updateFloat4('sq2', this.ship[0], this.ship[1], this.ship[2], this.ship[3]); u.updateFloat4('sq3', this.wake[0], this.wake[1], this.night, 0);
    u.updateFloat4('sq4', this.bursts[0], this.bursts[1], this.bursts[2], 0);
    u.setTexture('tWn', this.n); u.setTexture('tHgt', this.near()); u.setTexture('tFar', this.far);
  }
  getCustomCode(t: string): any {
    if (t !== 'fragment') return null; return {
      CUSTOM_FRAGMENT_DEFINITIONS: 'uniform sampler2D tWn; uniform highp sampler2D tHgt; uniform highp sampler2D tFar; vec3 sN; float sF;',
      // 越深越藍越不透明：挖深了、哪裡淺哪裡深，看水色就知道
      CUSTOM_FRAGMENT_UPDATE_ALPHA: `
{ vec2 p=vPositionW.xz; float T=sq0.x; vec2 o=abs(p)-31.9; float g=max(o.x,o.y)<0.?texture2D(tHgt,(p+32.)/64.*(256./257.)+.5/257.).r:texture2D(tFar,p/${RNG * 2}.+.5).r; float dep=max(0.,vPositionW.y-g); if(max(abs(p.x),abs(p.y))>${RNG - 2}.) dep=9.;
 float D=length(vEyePosition.xyz-vPositionW); float fd=1.-smoothstep(25.,190.,D)*.72;
 vec3 a=texture2D(tWn,p*.021+vec2(T*.006,T*.0045)).rgb*2.-1.,b=texture2D(tWn,p*.067+vec2(-T*.013,T*.009)).rgb*2.-1.,c=D<90.?texture2D(tWn,p*.24+vec2(T*.028,-T*.021)).rgb*2.-1.:vec3(0.);
 vec2 w=(a.xy*.62+b.xy*.55+c.xy*.38)*.21*sq0.y*fd; sN=normalize(vec3(w.x,1.,w.y));
 float mk=sq1.w*smoothstep(sq1.z,sq1.z*.25,length(p-sq1.xy)+b.x*2.);
 vec3 col=mix(vec3(.115,.36,.33),vec3(.03,.155,.19),smoothstep(.3,3.2,dep)); col=mix(col,vec3(.008,.045,.082),smoothstep(2.8,6.6,dep)); col=mix(col,vec3(.23,.185,.11),mk);
 float sh=.5+.5*sin(dep*8.5-T*1.15+a.x*5.+b.y*3.); float foam=smoothstep(.62,.0,dep+b.x*.22)*(.35+.65*sh); foam=max(foam,smoothstep(.80,.97,(a.z*.35+b.x+c.y*.7)*.5+.42*sq0.y-.1)*.55*fd*smoothstep(1.,3.,dep));
 if(sq3.y>.02){ vec2 r=p-sq2.xy; float f=dot(r,sq2.zw),s=abs(dot(r,vec2(sq2.w,-sq2.z))),L=sq3.x,bk=L-f; if(bk>-1.&&bk<L*2.+46.){ float n=b.x+c.y; float arm=abs(s-(.7+bk*.23)); float v=smoothstep(.5+bk*.012,.0,arm)*exp(-bk*.042); float ast=-L-f; float st=ast>-1.?smoothstep(2.3+ast*.07,.4,s)*exp(-max(ast,0.)*.05):smoothstep(.75,.0,abs(s-L*.24*(1.-pow(clamp((f/L-.24)/.76,0.,1.),2.1))-.1))*step(f,L)*.5; foam=max(foam,(v*.8+st)*sq3.y*smoothstep(-.9,.5,n+.45)); } }
 if(sq0.w>.5 && p.x>28. && dep<3.7){
   float crest=sin(5.1*dep+2.3*T+1.8*a.x+b.y);
   float wash=(1.-smoothstep(.45,3.65,dep)) * smoothstep(.12,.92,crest+.68*b.x+.36*c.y);
   foam=max(foam,.93*wash);
   sN=normalize(sN+vec3(b.x,.12,c.y)*wash*.44);
 }
 sF=clamp(foam,0.,1.);
 surfaceAlbedo=mix(col,vec3(.80,.84,.82),sF*.85); alpha=clamp((1.-exp(-dep*mix(.40,2.4,mk)))*.985+sF*.6,0.,1.)*smoothstep(0.,.05,dep); }`,
      // 沿水波拆散對岸彩燈的倒影，不另外渲染一次整座樂園。
      CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: `
 if(sq3.z>0. && vPositionW.z>12.){
   vec2 bay=vPositionW.xz;
   float spread=abs(bay.y-19.);
   float lane=bay.x+(sN.x+.45*sN.z)*(5.+spread*.44);
   float fleck=smoothstep(.25,.85,.48+sN.z*3.+.28*sin(bay.y*9.+sq0.x*2.));
   vec3 glow=vec3(1.,.52,.12)*(1.-smoothstep(.2,2.2,abs(abs(lane)-11.)));
   glow+=vec3(.12,.68,1.)*(1.-smoothstep(.2,2.6,abs(abs(lane)-6.)));
   glow+=vec3(1.,.14,.38)*(1.-smoothstep(.25,2.1,abs(lane)));
   finalColor.rgb+=glow*fleck*sq3.z*(1.-smoothstep(2.,26.,spread));
   // 從眼睛朝每朵煙火的方向投到各段水面，鏡頭平移時亮帶仍對準煙火。
   float depthRatio=(bay.y-vEyePosition.z)/max(1.,${fireZ}.-vEyePosition.z);
   vec3 centers=mix(vec3(vEyePosition.x),vec3(${fireX.join(',')}),depthRatio);
   vec3 streak=sq4.xyz*(1.-smoothstep(vec3(.5),vec3(3.)+sq4.xyz*7.,abs(centers-lane)));
   vec3 flash=streak.x*vec3(1.,.47,.06)+streak.y*vec3(.06,.78,1.)+streak.z*vec3(1.,.06,.35);
   finalColor.rgb+=flash*fleck*sq3.z*(1.-smoothstep(28.,89.,bay.y));
 }`,
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: 'normalW=sN;', CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness=vec2(0.,mix(.13,.75,sF));',
    };
  }
}
/** 港口的海：一大片水面，用高度圖算深淺 */
export class Sea {
  mesh: Mesh; mat: PBRMaterial; plugin: SeaPlugin; private far: RawTexture; private hf = new Uint16Array(FAR * FAR);
  constructor(readonly scene: Scene, readonly ter: Terrain, wn: BaseTexture) {
    this.far = new RawTexture(this.hf, FAR, FAR, Constants.TEXTUREFORMAT_R, scene, false, false, Texture.BILINEAR_SAMPLINGMODE, Constants.TEXTURETYPE_HALF_FLOAT); this.far.wrapU = this.far.wrapV = Texture.CLAMP_ADDRESSMODE;
    const m = this.mat = new PBRMaterial('sea', scene); m.metallic = 0; m.roughness = .13; m.albedoColor = Color3.White(); m.transparencyMode = 2; m.alpha = .99; m.maxSimultaneousLights = 1; m.backFaceCulling = false; m.forceIrradianceInFragment = true; m.environmentIntensity = .8; m.specularIntensity = 1; this.plugin = new SeaPlugin(m, wn, () => ter.heightTex, this.far);
    const S = 1500, v = new VertexData(); v.positions = [-S, 0, -90, S, 0, -90, S, 0, S, -S, 0, S]; v.normals = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]; v.indices = [0, 1, 2, 0, 2, 3]; const q = this.mesh = new Mesh('sea', scene); v.applyToMesh(q); q.material = m; q.isPickable = false; q.receiveShadows = true; q.alphaIndex = 1; q.freezeWorldMatrix(); q.alwaysSelectAsActiveMesh = true; q.setEnabled(false);
  }
  /** 外圍的海底換了就重算（挖好泊位、換一道海峽） */
  dispose() { this.mesh.dispose(); this.mat.dispose(); this.far.dispose(); }
  chart(m: number) { this.plugin.surf=m===24; for (let j = 0; j < FAR; j++) for (let i = 0; i < FAR; i++) this.hf[j * FAR + i] = toHalf(portHeight(((i + .5) / FAR - .5) * RNG * 2, ((j + .5) / FAR - .5) * RNG * 2, m)); this.far.update(this.hf); }
}
