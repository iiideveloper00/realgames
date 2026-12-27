// 色調：標準與省電檔直接在材質裡把亮度轉成螢幕顏色，不必整張畫面再搬一次；精緻檔才走後製（泛光）。
// Babylon 自己的 PBR 會照 imageProcessingConfiguration 處理，這裡讓自己寫的著色器（天空、塵、痕跡、光）用同一套算式。
import { Vector4 } from '@babylonjs/core/Maths/math.vector'
import type { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import type { Engine } from '@babylonjs/core/Engines/engine'
const all: ShaderMaterial[] = [], v = new Vector4(0, 1.12, 0, 0), g = new Vector4()
export const TONE_GLSL = `uniform vec4 uTM;uniform vec4 uVG;
vec3 tone(vec3 c){if(uTM.x<=0.)return c;vec2 q=(gl_FragCoord.xy*uTM.zw*2.-1.)*uVG.xy;c*=uTM.x*mix(uVG.z*vec3(1.,.4,.2),vec3(1.),pow(1.+dot(q,q),uVG.w));
 c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);
 c=pow(c,vec3(.4545454545));return mix(c,c*c*(3.-2.*c),uTM.y-1.);}
`
export const TONE_U = ['uTM', 'uVG']
/** 登記一個自己寫的著色器；每影格一起更新曝光 */
export function toned<T extends ShaderMaterial>(m: T): T { m.setVector4('uTM', v); m.setVector4('uVG', g); all.push(m); m.onDisposeObservable.add(() => { const i = all.indexOf(m); if (i >= 0) all.splice(i, 1) }); return m }
/** on=false：這一檔有後製，著色器輸出原始亮度 */
export function setTone(e: Engine, on: boolean, exposure: number) {
  const w = e.getRenderWidth(), h = e.getRenderHeight(), sy = Math.tan(.25) /* 和 vignetteCameraFov 的預設值一致 */, sx = sy * w / h; v.set(on ? exposure : 0, 1.12, 1 / w, 1 / h); g.set(sx, sy, .05, -2.2)
}
