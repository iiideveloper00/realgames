// 幾丁質外殼材質：全部節肢動物共用
import * as THREE from 'three'
import { patch } from '../world/materials'

/** 幾丁質：低粗糙度＋細網紋凹凸；fine=0 給遠處用 */
export function chitin(fine: number, bumpFreq = 13, bumpAmt = 0.16, uniforms?: Record<string, { value: unknown }>, ghost = false, extra: { fPars?: string; fMap?: string; fEmis?: string } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0, transparent: ghost })
  return patch(m, {
    part: !!uniforms, uniforms,
    vPars: 'attribute float aG; varying float vG; varying vec3 vO;' + (uniforms ? ' varying float vH;' : ''), vMain: 'vG=aG; vO=position;' + (uniforms ? ' vH=partRim();' : ''),
    fPars: 'varying float vG; varying vec3 vO;' + (uniforms ? ' varying float vH;' : '') + (extra.fPars ?? ''),
    /* 主角的輪廓：越側面、越朝上越亮，像背後有光 */ fEmis: ghost ? '' : uniforms ? 'if(vH>.01){ float fr=1.-saturate(dot(nonPerturbedNormal,normalize(vViewPosition))); totalEmissiveRadiance+=vH*vec3(1.,.62,.26)*(fr*fr*fr*(.25+.75*saturate(inverseTransformDirection(nonPerturbedNormal,viewMatrix).y+.35))); }' + (extra.fEmis ?? '') : '', trans: 'gTrans=.16; gTransCol=vec3(1.7,.8,.35);',
    fMap: ghost ? 'diffuseColor.a*=vH;' : (fine ? 'diffuseColor.rgb*=mix(.72,1.2,vn(vO*5.));' : '') + (extra.fMap ?? ''),
    fRough: fine ? `roughnessFactor=clamp(vG+.16*(vn(vO*${(bumpFreq * 1.7).toFixed(1)})-.5),.08,1.);` : 'roughnessFactor=vG+.05;',
    fNormal: fine ? `if(vG>.12 && vG<.5){ float F=${bumpFreq.toFixed(1)}; vec3 q=vO*F; float e=.35, n0=vn(q); vec3 g=vec3(vn(q+vec3(e,0,0)),vn(q+vec3(0,e,0)),vn(q+vec3(0,0,e)))-n0; vec3 sx=dFdx(vO), sy=dFdy(vO); vec3 vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); float hx=dot(g,sx)*F/e, hy=dot(g,sy)*F/e; vec3 r1=cross(vy,normal), r2=cross(normal,vx); float dt=dot(vx,r1); normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${bumpAmt.toFixed(2)}); }` : '',
  })
}
