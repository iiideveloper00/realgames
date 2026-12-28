import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { Scene } from '@babylonjs/core/scene';
import { world } from './terrainMat';
import type { Terrain } from './terrain';
import { RIVZ } from './hill';

class WaterPlugin extends MaterialPluginBase {
  flow = [.55, .02]; mud = 0; chop = 1;
  constructor(m: PBRMaterial, readonly n: Texture, readonly ter: Terrain) { super(m, 'Water', 200, { WATERP: false }); this._enable(true); }
  getClassName() { return 'WaterPlugin'; } prepareDefines(d: any) { d.WATERP = true; } getSamplers(s: string[]) { s.push('tWn', 'tHgt'); }
  getUniforms() { return { ubo: [{ name: 'wp0', size: 4, type: 'vec4' }, { name: 'wp1', size: 4, type: 'vec4' }] }; }
  bindForSubMesh(u: any) { u.updateFloat4('wp0', this.flow[0] * world.time, this.flow[1] * world.time, world.time, this.mud); u.updateFloat4('wp1', this.chop, world.rain, 0, 0); u.setTexture('tWn', this.n); u.setTexture('tHgt', this.ter.heightTex); }
  getCustomCode(t: string): any {
    if (t !== 'fragment') return null; return {
      CUSTOM_FRAGMENT_DEFINITIONS: 'uniform sampler2D tWn; uniform highp sampler2D tHgt; vec3 wN; float wF;',
      CUSTOM_FRAGMENT_UPDATE_ALPHA: `
{ vec2 p=vPositionW.xz; float g=texture2D(tHgt,(p+32.)/64.*(256./257.)+.5/257.).r; vec2 o=abs(p)-32.; float outS=max(o.x,o.y); float dep=vPositionW.y-g; dep=mix(dep,max(dep,.6),smoothstep(-1.,2.,o.x)); if(o.y>0.) dep=.5;
 vec3 a=texture2D(tWn,p*.11-wp0.xy*.11).rgb*2.-1.,b=texture2D(tWn,p*.043+vec2(.3,.1)-wp0.xy*.03+vec2(0.,wp0.z*.006)).rgb*2.-1.,c=texture2D(tWn,p*.37-wp0.xy*.42).rgb*2.-1.;
 float D=length(vEyePosition.xyz-vPositionW); float fd=1.-smoothstep(20.,140.,D)*.8; wN=normalize(vec3((a.x*.6+b.x*.5+c.x*.35)*.17*wp1.x*fd,1.,(a.y*.6+b.y*.5+c.y*.35)*.17*wp1.x*fd));
 vec3 clearC=mix(vec3(.11,.17,.13),vec3(.03,.075,.07),smoothstep(.1,1.6,dep)); vec3 mudC=mix(vec3(.25,.17,.09),vec3(.15,.10,.055),smoothstep(.1,1.8,dep)); surfaceAlbedo=mix(clearC,mudC,wp0.w);
 float foam=smoothstep(.16,.02,dep+(a.z-.8)*.1)*.5+smoothstep(.62,.95,(c.x+a.y)*.5+.16*wp1.x-.1)*wp0.w*.35; wF=clamp(foam,0.,1.); surfaceAlbedo=mix(surfaceAlbedo,vec3(.62,.6,.54),wF*.8);
 alpha=clamp(smoothstep(0.,.5,dep)*mix(.80,.97,wp0.w)+wF*.4,0.,1.)*smoothstep(-.005,.03,dep); }`,
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: 'normalW=wN;', CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness=vec2(0.,mix(.10,.7,wF));',
    };
  }
}
export class Water {
  river: Mesh; flood: Mesh; level = -1.35; floodY = -5; mat: PBRMaterial; plugin: WaterPlugin; matF: PBRMaterial; pluginF: WaterPlugin; pit: Mesh; pitY = -9;
  constructor(scene: Scene, ter: Terrain) {
    const n = new Texture('tex/water_n.webp', scene, false, true); const mk = (nm: string) => { const m = new PBRMaterial(nm, scene); m.metallic = 0; m.roughness = .1; m.albedoColor = Color3.White(); m.transparencyMode = 2; m.alpha = .99; m.maxSimultaneousLights = 1; m.backFaceCulling = false; m.forceIrradianceInFragment = true; m.environmentIntensity = .55; return m; }; this.mat = mk('river'); this.plugin = new WaterPlugin(this.mat, n, ter); this.matF = mk('flood'); this.pluginF = new WaterPlugin(this.matF, n, ter); this.pluginF.flow = [.1, .05]; this.pluginF.mud = 1; this.pluginF.chop = .35;
    const pos: number[] = [], nor: number[] = [], ind: number[] = []; const sh = (x: number) => Math.sin(x * .011) * Math.max(0, Math.abs(x) - 60) * .35; for (let i = 0; i <= 60; i++) { const x = (i - 30) * 14, z = 12.8 + sh(x); pos.push(x, 0, z - 14, x, 0, z + 14); nor.push(0, 1, 0, 0, 1, 0); if (i) { const a = i * 2; ind.push(a - 2, a, a + 1, a - 2, a + 1, a - 1); } } const vd = new VertexData(); vd.positions = pos; vd.normals = nor; vd.indices = ind; this.river = new Mesh('river', scene); vd.applyToMesh(this.river); this.river.material = this.mat; this.river.isPickable = false; this.river.receiveShadows = true;
    const quad = (w: number, d: number, nm: string) => { const v = new VertexData(); v.positions = [-w, 0, -d, w, 0, -d, w, 0, d, -w, 0, d]; v.normals = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]; v.indices = [0, 1, 2, 0, 2, 3]; const m = new Mesh(nm, scene); v.applyToMesh(m); m.material = this.matF; m.isPickable = false; m.setEnabled(false); return m; }; this.flood = quad(60, 17, 'flood'); this.flood.position.z = -15; this.pit = quad(5, 3.4, 'pitw'); this.pit.position.set(1, 0, 1.6); this.river.alphaIndex = 1; this.flood.alphaIndex = 2; this.pit.alphaIndex = 3;
  }
  /** 第二個工地的河在山谷裡 */
  site(n: number) { this.river.position.z = n === 2 ? RIVZ - 12.8 : 0; this.river.setEnabled(n < 3); }
  update() {
    if (this.river.isEnabled()) this.river.position.y = this.level;
    const flood = this.floodY > -1, pit = this.pitY > -3;
    if (this.flood.isEnabled() !== flood) this.flood.setEnabled(flood);
    if (this.pit.isEnabled() !== pit) this.pit.setEnabled(pit);
    if (flood) this.flood.position.y = this.floodY;
    if (pit) this.pit.position.y = this.pitY;
  }
}
