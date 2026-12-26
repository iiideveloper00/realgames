// 新篇章共用：三盞「假燈」。放一盞亮一盞，不新增真正的光源（加光源會讓所有著色器重編）
import * as THREE from 'three'
export class Lit {
  p = [new THREE.Vector3(0, -900, 0), new THREE.Vector3(0, -900, 0), new THREE.Vector3(0, -900, 0)]; c = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]; k = { value: 1 }
  u = { uLp: { value: this.p }, uLc: { value: this.c }, uLk: this.k }
}
export const LIT_P = ' uniform vec3 uLp[3],uLc[3]; uniform float uLk;'
export const LIT_F = `{ vec3 ln=normalize(vSeaN), lv=normalize(cameraPosition-vSeaP); if(dot(ln,lv)<0.) ln=-ln; vec3 ls=vec3(0.); for(int i=0;i<3;i++){ vec3 l=uLp[i]-vSeaP; float d=length(l); ls+=uLc[i]*(.14+.86*max(dot(ln,l/d),0.))*exp(-d*.030)/(1.+d*d*.012); } gl_FragColor.rgb+=diffuseColor.rgb*ls*uLk; }`
/** 世界座標三向投影 */
export const TRI = (tex: string, s: number, p = 'vSeaP') => `vec3 tw=pow(abs(normalize(vSeaN)),vec3(4.)); tw/=tw.x+tw.y+tw.z; vec3 tp=${p}*${s.toFixed(3)}; vec3 tc=texture2D(${tex},tp.zy).rgb*tw.x+texture2D(${tex},tp.xz).rgb*tw.y+texture2D(${tex},tp.xy).rgb*tw.z;`
