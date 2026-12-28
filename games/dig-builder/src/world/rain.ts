import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial';
import { Effect } from '@babylonjs/core/Materials/effect';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import { world } from './terrainMat';

Effect.ShadersStore.rainVertexShader = `precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 viewProjection;uniform vec3 cam;uniform vec4 k;varying float vA;varying vec2 vU;
void main(){float R=16.;vec3 w=vec3(k.y,-1.,k.z)*(17.+position.y*.35);vec3 p=position*vec3(R*2.,14.,R*2.)+w*k.x;vec3 o=cam+vec3(-R,-5.,-R);p=o+mod(p-o,vec3(R*2.,14.,R*2.));vec3 d=normalize(w);vec3 t=p-cam;float D=length(t);vec3 s=normalize(cross(d,t));float W=.0035+D*.0011;p+=s*(uv.x-.5)*W*2.+d*(uv.y-.5)*(.5+.02*D);vU=uv;vA=smoothstep(.8,2.5,D)*(1.-smoothstep(10.,16.,D));gl_Position=viewProjection*vec4(p,1.);}`;
Effect.ShadersStore.rainFragmentShader = 'precision highp float;varying float vA;varying vec2 vU;uniform vec4 k;void main(){float e=(1.-abs(vU.x*2.-1.))*sin(vU.y*3.1416);gl_FragColor=vec4(vec3(.72,.78,.83),e*vA*.42*k.w);}';
/** 雨絲：一次 draw call，全在頂點著色器裡繞著鏡頭循環 */
export class Rain {
  mesh: Mesh; private m: ShaderMaterial; private n: number;
  constructor(readonly scene: Scene, n = 1100) {
    this.n = n; const p: number[] = [], u: number[] = [], ix: number[] = []; for (let i = 0; i < n; i++) { const a = Math.random(), b = Math.random(), c = Math.random(), o = i * 4; for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(a, b, c); u.push(x, y); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    const v = new VertexData(); v.positions = p; v.uvs = u; v.indices = ix; this.mesh = new Mesh('rain', scene); v.applyToMesh(this.mesh); const m = this.m = new ShaderMaterial('rain', scene, 'rain', { attributes: ['position', 'uv'], uniforms: ['viewProjection', 'cam', 'k'], needAlphaBlending: true }); m.backFaceCulling = false; m.disableDepthWrite = true; m.alphaMode = 2; this.mesh.material = m; this.mesh.alwaysSelectAsActiveMesh = true; this.mesh.isPickable = false; this.mesh.setEnabled(false);
  }
  amount(k: number) { this.mesh.subMeshes[0].indexCount = Math.floor(this.n * k) * 6; }
  private weather = { x: 0, y: 0, z: -.16, w: 0 };
  update(cam: Vector3) { const on = world.rain > .02; if (this.mesh.isEnabled() !== on) this.mesh.setEnabled(on); if (!on) return; this.m.setVector3('cam', cam); const k = this.weather; k.x = world.time; k.y = .30 + Math.sin(world.time * .4) * .05; k.w = world.rain; this.m.setVector4('k', k as any); }
}
