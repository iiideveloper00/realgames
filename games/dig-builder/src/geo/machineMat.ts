import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture';
import type { Scene } from '@babylonjs/core/scene';
import { world } from '../world/terrainMat';

/** 一個材質畫完整台機具：頂點帶顏色／金屬／粗糙／掉漆，片段再加刮痕、灰塵與泥 */
export class PaintPlugin extends MaterialPluginBase {
  mudY = 0;
  constructor(m: PBRMaterial, readonly noise: BaseTexture, readonly dirt: number) { super(m, 'Paint', 200, { PAINTP: false }); this._enable(true); }
  getClassName() { return 'PaintPlugin'; }
  prepareDefines(d: any) { d.PAINTP = true; }
  getSamplers(s: string[]) { s.push('tGr'); }
  getAttributes(a: string[]) { a.push('mrw'); }
  getUniforms() { return { ubo: [{ name: 'pp0', size: 4, type: 'vec4' }] }; }
  bindForSubMesh(u: any) { /* 取整：看不出差別，但不會每格都重送整份材質參數 */ u.updateFloat4('pp0', this.dirt, Math.round(world.wet * 64) / 64, Math.round(this.mudY * 40) / 40, 0); u.setTexture('tGr', this.noise); }
  getCustomCode(t: string): any {
    if (t === 'vertex') return { CUSTOM_VERTEX_DEFINITIONS: 'attribute vec4 mrw; varying vec4 vMr; varying vec3 vLp; varying vec3 vLn;', CUSTOM_VERTEX_MAIN_END: 'vMr=mrw; vLp=position; vLn=normal;' };
    return {
      CUSTOM_FRAGMENT_DEFINITIONS: 'varying vec4 vMr; varying vec3 vLp; varying vec3 vLn; uniform sampler2D tGr; float pM; float pR;',
      CUSTOM_FRAGMENT_UPDATE_ALBEDO: `
{ vec3 an=abs(vLn); vec2 q=an.x>an.y&&an.x>an.z?vLp.zy:(an.y>an.z?vLp.xz:vLp.xy);
 vec3 g=texture2D(tGr,q*.33).rgb; vec3 g2=texture2D(tGr,q*1.7+.37).rgb; float N=normalize(vNormalW).y;
 pM=vMr.x; pR=vMr.y;
 // 邊角掉漆露底漆與鐵
 float chip=vMr.z*smoothstep(.56,.66,g2.r*.55+g.g*.25+vMr.w*.42-.12); surfaceAlbedo=mix(surfaceAlbedo,vec3(.16,.14,.13),chip); pM=mix(pM,.75,chip); pR=mix(pR,.5,chip);
 // 細刮痕與褪色
 surfaceAlbedo*=.88+.24*g.r; pR=clamp(pR+(g2.b-.5)*.22+(g.g-.5)*.16,.05,1.);
 // 灰塵積在朝上的面、泥沾在低處
 float dust=pp0.x*smoothstep(.2,1.,N*.7+g.g*.6)*.27*(1.-pp0.y*.7); surfaceAlbedo=mix(surfaceAlbedo,vec3(.36,.27,.17),dust*(1.-pM*.5)); pR=mix(pR,.95,dust); 
 float mud=pp0.x*smoothstep(1.35,.1,vPositionW.y-pp0.z+(g.r-.5)*1.1-pp0.y*.35)*smoothstep(.35,.62,g2.g*.6+g.b*.4+pp0.y*.12); surfaceAlbedo=mix(surfaceAlbedo,mix(vec3(.20,.125,.065),vec3(.085,.052,.028),pp0.y),mud*.85); pM*=1.-mud; pR=mix(pR,mix(.95,.42,pp0.y),mud);
 pR=mix(pR,pR*.62,pp0.y*(1.-mud)*smoothstep(-.2,.8,N)); }`,
      CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness=vec2(pM,pR);',
    };
  }
}
export function makePaint(scene: Scene, noise: BaseTexture, dirt = 1) {
  const m = new PBRMaterial('paint' + dirt, scene); m.metallic = 1; m.roughness = 1; m.albedoColor = Color3.White(); m.maxSimultaneousLights = 1; m.forceIrradianceInFragment = false; const plugin = new PaintPlugin(m, noise, dirt); return { mat: m, plugin };
}
