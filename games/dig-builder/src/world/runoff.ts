import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { BoundingInfo } from '@babylonjs/core/Culling/boundingInfo';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture';
import type { Scene } from '@babylonjs/core/scene';
import { world } from './terrainMat';
import type { Terrain } from './terrain';
import { clamp } from '../core/util';

class RunoffPlugin extends MaterialPluginBase {
  mud = 1;
  constructor(m: PBRMaterial, readonly n: BaseTexture) { super(m, 'Runoff', 200, { RUNP: false }); this._enable(true); }
  getClassName() { return 'RunoffPlugin'; } prepareDefines(d: any) { d.RUNP = true; } getSamplers(s: string[]) { s.push('tWn'); } getAttributes(a: string[]) { a.push('flw'); }
  getUniforms() { return { ubo: [{ name: 'rp0', size: 4, type: 'vec4' }] }; }
  bindForSubMesh(u: any) { u.updateFloat4('rp0', world.time, this.mud, world.rain, 0); u.setTexture('tWn', this.n); }
  getCustomCode(t: string): any {
    if (t === 'vertex') return { CUSTOM_VERTEX_DEFINITIONS: 'attribute vec3 flw; varying vec3 vFl;', CUSTOM_VERTEX_MAIN_END: 'vFl=flw;' };
    return {
      CUSTOM_FRAGMENT_DEFINITIONS: 'varying vec3 vFl; uniform sampler2D tWn; vec3 rN; float rF;',
      // 雙相位流向貼圖：水紋順著真正的流速走
      CUSTOM_FRAGMENT_UPDATE_ALPHA: `
{ vec2 p=vPositionW.xz; vec2 v=vFl.xy; float sp=length(v); float dep=vFl.z; float T=rp0.x*.7; float f1=fract(T),f2=fract(T+.5); float w=abs(f1*2.-1.);
 vec3 a=texture2D(tWn,p*.31-v*f1*.42).rgb*2.-1.,b=texture2D(tWn,p*.31+.37-v*f2*.42).rgb*2.-1.; vec3 q=mix(a,b,w); vec3 c=texture2D(tWn,p*.09-v*rp0.x*.02).rgb*2.-1.;
 float amp=.05+.16*smoothstep(.1,2.2,sp); vec3 G=normalize(vNormalW); rN=normalize(vec3(G.x+q.x*amp+c.x*.04,G.y,G.z+q.y*amp+c.y*.04));
 vec3 cl=mix(vec3(.13,.17,.14),vec3(.05,.09,.085),smoothstep(.05,.8,dep)); vec3 md=mix(vec3(.25,.165,.085),vec3(.155,.095,.045),smoothstep(.03,.5,dep)); surfaceAlbedo=mix(cl,md,rp0.y);
 float foam=smoothstep(.9,2.8,sp)*smoothstep(.0,.55,q.x*.6+q.y*.5+.28)+smoothstep(.07,.015,dep)*.25*smoothstep(.2,1.,sp); rF=clamp(foam,0.,1.)*.75; surfaceAlbedo=mix(surfaceAlbedo,vec3(.60,.55,.46),rF);
 alpha=clamp(smoothstep(.006,.085,dep)*mix(.72,.95,rp0.y)+rF*.3,0.,1.); }`,
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: 'normalW=rN;', CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness=vec2(0.,mix(.08,.6,rF));',
    };
  }
}
/**
 * 地表水：在土的高度場上跑淺水（虛擬水管法），挖溝水就真的往溝裡流。
 * 半公尺一格，只在需要的關卡啟用。
 */
export class Runoff {
  readonly c = .5; readonly nx: number; readonly nz: number; d: Float32Array; b: Float32Array; private fx: Float32Array; private fz: Float32Array; vx: Float32Array; vz: Float32Array; mesh: Mesh; mat: PBRMaterial; plugin: RunoffPlugin; on = false; src: { x: number; z: number; q: number; r: number }[] = []; rain = 0; loss = .0012; ms = 0;
  /** 房子擋水的範圍 */ block: { cx: number; cz: number; hx: number; hz: number } | null = null; private pos: Float32Array; private nor: Float32Array; private flw: Float32Array; private wet = false; out = 0;
  constructor(readonly scene: Scene, readonly ter: Terrain, n: BaseTexture, readonly x0 = -23, readonly z0 = -16, x1 = 14, z1 = 27) {
    this.nx = Math.round((x1 - x0) / this.c) + 1; this.nz = Math.round((z1 - z0) / this.c) + 1; const N = this.nx * this.nz, F = () => new Float32Array(N); this.d = F(); this.b = F(); this.fx = F(); this.fz = F(); this.vx = F(); this.vz = F(); this.pos = new Float32Array(N * 3); this.nor = new Float32Array(N * 3); this.flw = new Float32Array(N * 3);
    const ind: number[] = []; for (let j = 0; j < this.nz - 1; j++) for (let i = 0; i < this.nx - 1; i++) { const a = j * this.nx + i; ((i + j) & 1) ? ind.push(a, a + 1, a + this.nx, a + 1, a + this.nx + 1, a + this.nx) : ind.push(a, a + 1, a + this.nx + 1, a, a + this.nx + 1, a + this.nx); }
    const m = this.mat = new PBRMaterial('runoff', scene); m.metallic = 0; m.roughness = .1; m.albedoColor = Color3.White(); m.transparencyMode = 2; m.alpha = .99; m.maxSimultaneousLights = 1; m.backFaceCulling = false; m.forceIrradianceInFragment = true; m.environmentIntensity = .6; this.plugin = new RunoffPlugin(m, n);
    this.mesh = new Mesh('runoff', scene); const vd = new VertexData(); vd.positions = this.pos; vd.normals = this.nor; vd.indices = ind; vd.applyToMesh(this.mesh, true); this.mesh.setVerticesBuffer(new VertexBuffer(scene.getEngine(), this.flw, 'flw', true, false, 3)); this.mesh.material = m; this.mesh.receiveShadows = true; this.mesh.isPickable = false; this.mesh.alphaIndex = 4; this.mesh.setBoundingInfo(new BoundingInfo(new Vector3(x0, -8, z0), new Vector3(x1, 14, z1))); this.mesh.setEnabled(false);
  }
  reset(on: boolean) { this.on = on; this.d.fill(0); this.fx.fill(0); this.fz.fill(0); this.vx.fill(0); this.vz.fill(0); this.src = []; this.rain = 0; this.out = 0; this.block = null; this.mesh.setEnabled(false); if (on) this.bed(); }
  private bed() { const { nx, nz, b, c } = this, s = this.ter.soil, st = Math.round(c / s.cell), i0 = Math.round((this.x0 - s.ox) / s.cell), j0 = Math.round((this.z0 - s.oz) / s.cell), B = this.block; for (let j = 0; j < nz; j++) { let k = (j0 + j * st) * s.S + i0; for (let i = 0; i < nx; i++, k += st) b[j * nx + i] = s.h[k]; } if (B) { const a = Math.ceil((B.cx - B.hx - this.x0) / c), e = Math.floor((B.cx + B.hx - this.x0) / c), f = Math.ceil((B.cz - B.hz - this.z0) / c), g = Math.floor((B.cz + B.hz - this.z0) / c); for (let j = f; j <= g; j++) for (let i = a; i <= e; i++) b[j * nx + i] += 4; } }
  at(x: number, z: number) { const i = Math.round((x - this.x0) / this.c), j = Math.round((z - this.z0) / this.c); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? 0 : this.d[j * this.nx + i]; }
  speed(x: number, z: number) { const i = Math.round((x - this.x0) / this.c), j = Math.round((z - this.z0) / this.c); if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return 0; const k = j * this.nx + i; return Math.hypot(this.vx[k], this.vz[k]); }
  /** 範圍內的平均與最高水面 */
  pool(cx: number, cz: number, hx: number, hz: number) { let n = 0, v = 0, top = -9; const { nx, c } = this; for (let j = Math.max(0, Math.ceil((cz - hz - this.z0) / c)); j <= Math.min(this.nz - 1, (cz + hz - this.z0) / c); j++) for (let i = Math.max(0, Math.ceil((cx - hx - this.x0) / c)); i <= Math.min(nx - 1, (cx + hx - this.x0) / c); i++) { const k = j * nx + i; if (this.b[k] > 2) continue; n++; v += this.d[k]; if (this.d[k] > .02) top = Math.max(top, this.b[k] + this.d[k]); } return { mean: v / Math.max(1, n), top }; }
  update(dt: number) {
    if (!this.on) return; const t0 = performance.now(); this.bed(); const n = dt > .02 ? 2 : 1; for (let i = 0; i < n; i++) this.step(dt / n); this.build(); this.ms = this.ms * .9 + (performance.now() - t0) * .1;
  }
  private step(dt: number) {
    const { nx, nz, c, d, b, fx, fz } = this, A = c * c; for (const s of this.src) { const i = Math.round((s.x - this.x0) / c), j = Math.round((s.z - this.z0) / c), R = s.r, q = s.q * dt / A / ((2 * R + 1) ** 2); for (let v = -R; v <= R; v++) for (let u = -R; u <= R; u++) d[(j + v) * nx + i + u] += q; }
    const ra = this.rain * dt - this.loss * dt; for (let k = 0; k < d.length; k++) { const v = d[k] + (d[k] > .004 ? ra : this.rain * dt * .5); d[k] = v > 0 ? v : 0; }
    // 流量（單位寬度 m²/s）：深的地方快、薄水層慢
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, H = b[k] + d[k]; for (let e = 0; e < 2; e++) { if (e ? j >= nz - 1 : i >= nx - 1) continue; const q = e ? k + nx : k + 1, F = e ? fz : fx, G = b[q] + d[q], dm = Math.max(0, Math.max(H, G) - Math.max(b[k], b[q])); if (dm < .0015) { F[k] = 0; continue; } let f = (F[k] + dt * 9.81 * dm * clamp((H - G) / c, -1.2, 1.2)) / (1 + dt * .055 / (dm + .015)); const lim = 3.4 * dm; F[k] = f > lim ? lim : f < -lim ? -lim : f; }
    }
    // 流出不能超過有的水
    const r = dt / c; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, L = i ? fx[k - 1] : 0, U = j ? fz[k - nx] : 0, o = (Math.max(0, fx[k]) + Math.max(0, -L) + Math.max(0, fz[k]) + Math.max(0, -U)) * r; if (o > d[k]) { const s = d[k] / o; if (fx[k] > 0) fx[k] *= s; if (L < 0) fx[k - 1] *= s; if (fz[k] > 0) fz[k] *= s; if (U < 0) fz[k - nx] *= s; } }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, L = i ? fx[k - 1] : 0, U = j ? fz[k - nx] : 0; d[k] = Math.max(0, d[k] + (L - fx[k] + U - fz[k]) * r); const m = Math.max(.03, d[k]); this.vx[k] = (L + fx[k]) * .5 / m; this.vz[k] = (U + fz[k]) * .5 / m; }
    for (let i = 0; i < nx; i++) { this.out += d[i] * A; d[i] = 0; d[(nz - 1) * nx + i] = 0; } for (let j = 0; j < nz; j++) { d[j * nx] = 0; d[j * nx + nx - 1] = 0; }
  }
  private build() {
    const { nx, nz, c, d, b, pos, nor, flw } = this; let any = 0; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, o = k * 3; let y: number; const w = d[k]; if (w > .006) { y = b[k] + w; any++; flw[o + 2] = w; } else { let s = 0, n = 0; for (const q of [i ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, j ? k - nx : -1, j < nz - 1 ? k + nx : -1]) if (q >= 0 && d[q] > .006) { s += b[q] + d[q]; n++; } y = n ? Math.min(s / n, b[k] - .015) : b[k] - .12; flw[o + 2] = 0; }
      pos[o] = this.x0 + i * c; pos[o + 1] = y; pos[o + 2] = this.z0 + j * c; flw[o] = this.vx[k]; flw[o + 1] = this.vz[k];
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const o = (j * nx + i) * 3, a = clamp((pos[(j * nx + Math.max(0, i - 1)) * 3 + 1] - pos[(j * nx + Math.min(nx - 1, i + 1)) * 3 + 1]) / (2 * c), -1, 1), e = clamp((pos[(Math.max(0, j - 1) * nx + i) * 3 + 1] - pos[(Math.min(nz - 1, j + 1) * nx + i) * 3 + 1]) / (2 * c), -1, 1), l = 1 / Math.sqrt(a * a + 1 + e * e); nor[o] = a * l; nor[o + 1] = l; nor[o + 2] = e * l; }
    this.wet = any > 2; this.mesh.setEnabled(this.wet); if (this.wet) { this.mesh.updateVerticesData(VertexBuffer.PositionKind, pos); this.mesh.updateVerticesData(VertexBuffer.NormalKind, nor); this.mesh.updateVerticesData('flw', flw); }
  }
}
