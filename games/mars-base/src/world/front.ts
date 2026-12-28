// 沙塵暴前緣：一道從西邊推過來的沙牆。站在原地看著它變高、變近，直到把人吞進去。
import type { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { Vector4, type Vector3 } from '@babylonjs/core/Maths/math.vector'
import { SKY_GLSL, type Atmosphere } from './atmo'
import { TONE_GLSL, TONE_U, toned } from './tone'
Effect.ShadersStore.marsFrontVertexShader = `precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 worldViewProjection;varying vec2 vU;varying vec3 vP;void main(){vU=uv;vP=position;gl_Position=worldViewProjection*vec4(position,1.);}`
Effect.ShadersStore.marsFrontFragmentShader = `precision highp float;varying vec2 vU;varying vec3 vP;uniform vec3 uSun;uniform vec4 uSky;uniform vec4 uF;
${SKY_GLSL}${TONE_GLSL}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(17.1,9.3);a*=.5;}return s;}
float bl(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*abs(n2(p)*2.-1.);p=mat2(1.62,1.18,-1.18,1.62)*p+vec2(7.1,3.3);a*=.5;}return s;}
void main(){float t=uF.x;vec2 p=vec2(vU.x*20.,vU.y*uF.w);vec2 w=vec2(fb(p*.8+vec2(0.,-t*.08)),fb(p*.8+vec2(5.2,t*.06)))-.5;vec2 q=p+w*.9+vec2(t*.02,-t*.12);float n=bl(q);float n1=bl(q+vec2(.10,.14));float big=fb(p*.55+vec2(3.,-t*.05));
 float top=.60+.34*fb(vec2(vU.x*9.+3.,t*.02));float e=smoothstep(top,top-.13,vU.y+(n-.5)*.34);float side=smoothstep(0.,.22,vU.x)*smoothstep(1.,.78,vU.x);
 float lit=clamp(.60+(n-n1)*1.2+(n-.32)*.65+(big-.5)*.5,.22,1.25)*(.58+.62*vU.y);vec3 c=mix(vec3(.44,.225,.115),vec3(.60,.36,.21),clamp(n*1.6,0.,1.))*lit*(uSky.y*.95+uSky.z*.12+.01);vec3 d=normalize(vP);c=mix(c,skyCol(vec3(d.x,max(d.y,.02),d.z),uSun,uSky,.6),uF.z);
 gl_FragColor=vec4(tone(c),e*side*uF.y);}`
export class DustFront {
  mesh: Mesh; private m: ShaderMaterial; private t = 0; private v = new Vector4()
  /** 給暖機用 */
  parts(): [ShaderMaterial, Mesh] { return [this.m, this.mesh] }
  constructor(s: Scene) {
    const P: number[] = [], U: number[] = [], I: number[] = [], A = 72, H = 5; for (let j = 0; j <= H; j++) for (let i = 0; i <= A; i++) { const a = -Math.PI / 2 + (i / A - .5) * 3.1; P.push(Math.sin(a), j / H, Math.cos(a)); U.push(i / A, j / H) } for (let j = 0; j < H; j++) for (let i = 0; i < A; i++) { const k = j * (A + 1) + i; I.push(k, k + 1, k + A + 2, k, k + A + 2, k + A + 1) }
    const v = new VertexData(); v.positions = P; v.uvs = U; v.indices = I; this.mesh = new Mesh('front', s); v.applyToMesh(this.mesh); this.mesh.alwaysSelectAsActiveMesh = true; this.mesh.isPickable = false; this.mesh.alphaIndex = 5
    this.m = toned(new ShaderMaterial('front', s, 'marsFront', { attributes: ['position', 'uv'], uniforms: ['worldViewProjection', 'uSun', 'uSky', 'uF', ...TONE_U], needAlphaBlending: true })); this.m.backFaceCulling = false; this.m.disableDepthWrite = true; this.mesh.material = this.m; this.mesh.setEnabled(false)
  }
  update(dt: number, A: Atmosphere, eye: Vector3) {
    const s = A.storm, coming = A.stormTarget > s + .01, k = coming ? Math.min(1, s / .05) * (1 - Math.max(0, Math.min(1, (s - .30) / .22))) : 0; this.t += dt; if (this.mesh.isEnabled() !== (k > .01)) this.mesh.setEnabled(k > .01); if (k <= .01) return
    const q = Math.min(1, s / .42), R = 1250 * (1 - q) ** 1.5 + 70, H = 250 + 130 * q; this.mesh.position.set(eye.x, eye.y - 30 - 20 * (1 - q), eye.z); this.mesh.scaling.set(R, H, R)
    this.m.setVector3('uSun', A.sun); this.m.setVector4('uSky', A.v0); this.m.setVector4('uF', this.v.set(this.t, k, (1 - q) * .34, Math.max(3.8, Math.min(26, H * 6.45 / R * 1.6))))
  }
}
