import type { Scene } from '@babylonjs/core/scene';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial';
import { Effect } from '@babylonjs/core/Materials/effect';
import type { V2 } from '../geo/build';
import type { Terrain } from './terrain';
import { clamp, damp } from '../core/util';

Effect.ShadersStore.routeVertexShader = 'precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 viewProjection;varying vec2 v;void main(){v=uv;gl_Position=viewProjection*vec4(position,1.);gl_Position.z-=.0016*gl_Position.w;}';
// x：橫向 0..1；y：沿線公尺數。箭頭往前流，兩側有細邊線，頭尾淡出
Effect.ShadersStore.routeFragmentShader = 'precision highp float;varying vec2 v;uniform vec4 k;void main(){float s=abs(v.x-.5)*2.,e=smoothstep(1.,.94,s),c=fract((v.y+s*.62*k.w-k.x)/1.7),a=smoothstep(.04,.10,c)*smoothstep(.46,.40,c)*step(s,.74);float line=smoothstep(.80,.84,s)*e;float f=smoothstep(0.,1.4,v.y)*mix(1.,smoothstep(0.,.8,k.z-v.y),k.w);f=mix(1.,f,k.w);float o=(max(a,line*.75)*.92+.16*e)*f*k.y;gl_FragColor=vec4(mix(vec3(1.,.72,.1),vec3(1.,.93,.62),a*.35),o);}';

const N = 72;
/** 畫在地上的行車路線；也能圍成一圈，標出該挖的土堆 */
export class Route {
  mesh: Mesh; /** 畫在水面上：固定高度，不貼地 */ y: number | null = null; private pos = new Float32Array((N + 1) * 6); private uv = new Float32Array((N + 1) * 4); private m: ShaderMaterial; private a = 0; private want = 0; private len = 1; private t = 0; private flow = 1; private key = '';
  constructor(scene: Scene, readonly ter: Terrain) {
    const ind: number[] = []; for (let i = 0; i < N; i++) { const o = i * 2; ind.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } const vd = new VertexData(); vd.positions = this.pos; vd.uvs = this.uv; vd.indices = ind; this.mesh = new Mesh('route', scene); vd.applyToMesh(this.mesh, true);
    const m = this.m = new ShaderMaterial('route', scene, 'route', { attributes: ['position', 'uv'], uniforms: ['viewProjection', 'k'] }, false); m.backFaceCulling = false; m.disableDepthWrite = true; m.needAlphaBlending = () => true; this.mesh.material = m; this.mesh.alphaIndex = 20; this.mesh.isPickable = false; this.mesh.alwaysSelectAsActiveMesh = true; this.mesh.setEnabled(false);
  }
  /** 沿折線畫箭頭帶；轉角自動修圓 */
  line(p: V2[] | null, w = 1.5) { if (!p || p.length < 2) { this.want = 0; return; } this.want = 1; this.flow = 1; const q: V2[] = [p[0]]; for (let i = 1; i < p.length - 1; i++) { if (p.length > 12) { q.push(p[i]); continue; } const [a, b, c] = [p[i - 1], p[i], p[i + 1]], la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, r = Math.min(4.5, la * .48, lc * .48); for (let s = 0; s <= 6; s++) { const t = s / 6, x0 = b[0] + (a[0] - b[0]) / la * r, z0 = b[1] + (a[1] - b[1]) / la * r, x1 = b[0] + (c[0] - b[0]) / lc * r, z1 = b[1] + (c[1] - b[1]) / lc * r, u = 1 - t; q.push([u * u * x0 + 2 * u * t * b[0] + t * t * x1, u * u * z0 + 2 * u * t * b[1] + t * t * z1]); } } q.push(p[p.length - 1]); this.lay(q, w); }
  /** 圍成一圈 */
  ring(x: number, z: number, r: number, w = .5) { this.want = 1; this.flow = 0; const k = [x, z, r].map(v => v.toFixed(1)).join(); if (k === this.key && this.t % .5 > .1) return; const q: V2[] = []; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; q.push([x + Math.cos(a) * r, z + Math.sin(a) * r]); } this.lay(q, w); this.key = k; }
  private lay(q: V2[], w: number) {
    this.key = ''; const d = [0]; for (let i = 1; i < q.length; i++) d.push(d[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const L = this.len = Math.max(.1, d[d.length - 1]); let j = 0; const T = this.ter;
    for (let i = 0; i <= N; i++) { const s = L * i / N; while (j < q.length - 2 && d[j + 1] < s) j++; const u = clamp((s - d[j]) / Math.max(.001, d[j + 1] - d[j])), x = q[j][0] + (q[j + 1][0] - q[j][0]) * u, z = q[j][1] + (q[j + 1][1] - q[j][1]) * u, a = q[Math.max(0, j - (u < .5 ? 1 : 0))], b = q[Math.min(q.length - 1, j + (u < .5 ? 1 : 2))], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; for (const e of [0, 1]) { const o = (e - .5) * w, X = x + nx * o, Z = z + nz * o, k = (i * 2 + e) * 3; this.pos[k] = X; this.pos[k + 1] = this.y ?? Math.max(T.groundAt(X, Z), T.groundAt(x, z) - .1) + .07; this.pos[k + 2] = Z; this.uv[(i * 2 + e) * 2] = e; this.uv[(i * 2 + e) * 2 + 1] = s; } }
    this.mesh.updateVerticesData('position', this.pos); this.mesh.updateVerticesData('uv', this.uv);
  }
  off() { this.want = 0; } /** 換關卡：馬上收掉 */ cut() { this.want = this.a = 0; this.y = null; this.mesh.setEnabled(false); }
  update(dt: number) { this.t += dt; this.a = damp(this.a, this.want, this.want ? 6 : 9, dt); const on = this.a > .02; if (on !== this.mesh.isEnabled()) this.mesh.setEnabled(on); if (on) this.m.setVector4('k', { x: this.t * 2.1, y: this.a * (this.flow ? 1 : .75 + .25 * Math.sin(this.t * 5)), z: this.len, w: this.flow } as any); }
}
