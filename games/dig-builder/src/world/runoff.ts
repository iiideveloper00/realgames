import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { Constants } from '@babylonjs/core/Engines/constants';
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
import { F32, I8, indices, pack } from '../core/vb';

class RunoffPlugin extends MaterialPluginBase {
  mud = 1;
  constructor(m: PBRMaterial, readonly n: BaseTexture, readonly f: BaseTexture, readonly org: string) { super(m, 'Runoff', 200, { RUNP: false }); this._enable(true); }
  getClassName() { return 'RunoffPlugin'; } prepareDefines(d: any) { d.RUNP = true; } getSamplers(s: string[]) { s.push('tWn', 'tRun'); }
  getUniforms() { return { ubo: [{ name: 'rp0', size: 4, type: 'vec4' }] }; }
  bindForSubMesh(u: any) { u.updateFloat4('rp0', world.time, this.mud, world.rain, 0); u.setTexture('tWn', this.n); u.setTexture('tRun', this.f); }
  getCustomCode(t: string): any {
    if (t === 'vertex') return {   // 水面高、水深、流速整包放在一張小貼圖，頂點自己去查，法線也在這裡算
      CUSTOM_VERTEX_DEFINITIONS: 'uniform highp isampler2D tRun; varying vec3 vFl; ivec4 rGet(ivec2 c){ return texelFetch(tRun,clamp(c,ivec2(0),textureSize(tRun,0)-1),0); }',
      CUSTOM_VERTEX_UPDATE_POSITION: `ivec2 rc=ivec2(floor((position.xz-${this.org})*2.+.5)); vec4 rv=vec4(rGet(rc)); positionUpdated.y=rv.x*.001; vFl=vec3(rv.zw/3000.,rv.y*.00025);`,
      CUSTOM_VERTEX_UPDATE_NORMAL: 'normalUpdated=normalize(vec3(clamp(float(rGet(rc-ivec2(1,0)).x-rGet(rc+ivec2(1,0)).x)*.001,-1.,1.),1.,clamp(float(rGet(rc-ivec2(0,1)).x-rGet(rc+ivec2(0,1)).x)*.001,-1.,1.)));',
    };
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
  /** 房子擋水的範圍 */ block: { cx: number; cz: number; hx: number; hz: number } | null = null; private tex: RawTexture; private px: Int16Array; private wet = false; private odd = false; private j0 = 0; private j1 = 0; private i0 = 0; private i1 = 0; private tmp: Int16Array | null = null; out = 0;
  constructor(readonly scene: Scene, readonly ter: Terrain, n: BaseTexture, readonly x0 = -23, readonly z0 = -16, x1 = 14, z1 = 27) {
    this.nx = Math.round((x1 - x0) / this.c) + 1; this.nz = Math.round((z1 - z0) / this.c) + 1; const N = this.nx * this.nz, F = () => new Float32Array(N); this.d = F(); this.b = F(); this.fx = F(); this.fz = F(); this.vx = F(); this.vz = F(); this.px = new Int16Array(N * 4);
    const ind: number[] = []; for (let j = 0; j < this.nz - 1; j++) for (let i = 0; i < this.nx - 1; i++) { const a = j * this.nx + i; ((i + j) & 1) ? ind.push(a, a + 1, a + this.nx, a + 1, a + this.nx + 1, a + this.nx) : ind.push(a, a + 1, a + this.nx + 1, a, a + this.nx + 1, a + this.nx); }
    const m = this.mat = new PBRMaterial('runoff', scene); m.metallic = 0; m.roughness = .1; m.albedoColor = Color3.White(); m.transparencyMode = 2; m.alpha = .99; m.maxSimultaneousLights = 1; m.backFaceCulling = false; m.forceIrradianceInFragment = true; m.environmentIntensity = .6; const E = Constants, t = this.tex = new RawTexture(this.px, this.nx, this.nz, E.TEXTUREFORMAT_RGBA_INTEGER, scene, false, false, E.TEXTURE_NEAREST_SAMPLINGMODE, E.TEXTURETYPE_SHORT); t.wrapU = t.wrapV = E.TEXTURE_CLAMP_ADDRESSMODE; this.plugin = new RunoffPlugin(m, n, t, `vec2(${x0.toFixed(2)},${z0.toFixed(2)})`);
    const B = new ArrayBuffer(N * 16), P = new Float32Array(B), Q = new Int8Array(B); for (let k = 0; k < N; k++) { P[k * 4] = x0 + (k % this.nx) * this.c; P[k * 4 + 2] = z0 + ((k / this.nx) | 0) * this.c; Q[k * 16 + 13] = 127; } this.mesh = new Mesh('runoff', scene); for (const v of pack(this.mesh, B, 16, [['position', 0, 3, F32, false], ['normal', 12, 3, I8, true]]).vbs) this.mesh.setVerticesBuffer(v); this.mesh.setIndices(indices(ind, N), N); this.mesh.material = m; this.mesh.receiveShadows = true; this.mesh.isPickable = false; this.mesh.alphaIndex = 4; this.mesh.setBoundingInfo(new BoundingInfo(new Vector3(x0, -8, z0), new Vector3(x1, 14, z1))); this.mesh.setEnabled(false);
  }
  reset(on: boolean) { this.on = on; this.d.fill(0); this.fx.fill(0); this.fz.fill(0); this.vx.fill(0); this.vz.fill(0); this.src = []; this.rain = 0; this.out = 0; this.block = null; this.mesh.setEnabled(false); this.wet = false; this.j0 = this.i0 = 0; this.j1 = this.nz - 1; this.i1 = this.nx - 1; if (on) this.bed(); }
  private bed() { const { nx, nz, b, c } = this, s = this.ter.soil, st = Math.round(c / s.cell), i0 = Math.round((this.x0 - s.ox) / s.cell), j0 = Math.round((this.z0 - s.oz) / s.cell), B = this.block; for (let j = 0; j < nz; j++) { let k = (j0 + j * st) * s.S + i0; for (let i = 0; i < nx; i++, k += st) b[j * nx + i] = s.h[k]; } if (B) { const a = Math.ceil((B.cx - B.hx - this.x0) / c), e = Math.floor((B.cx + B.hx - this.x0) / c), f = Math.ceil((B.cz - B.hz - this.z0) / c), g = Math.floor((B.cz + B.hz - this.z0) / c); for (let j = f; j <= g; j++) for (let i = a; i <= e; i++) b[j * nx + i] += 4; } }
  at(x: number, z: number) { const i = Math.round((x - this.x0) / this.c), j = Math.round((z - this.z0) / this.c); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? 0 : this.d[j * this.nx + i]; }
  speed(x: number, z: number) { const i = Math.round((x - this.x0) / this.c), j = Math.round((z - this.z0) / this.c); if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return 0; const k = j * this.nx + i; return Math.hypot(this.vx[k], this.vz[k]); }
  /** 範圍內的平均與最高水面 */
  pool(cx: number, cz: number, hx: number, hz: number) { let n = 0, v = 0, top = -9; const { nx, c } = this; for (let j = Math.max(0, Math.ceil((cz - hz - this.z0) / c)); j <= Math.min(this.nz - 1, (cz + hz - this.z0) / c); j++) for (let i = Math.max(0, Math.ceil((cx - hx - this.x0) / c)); i <= Math.min(nx - 1, (cx + hx - this.x0) / c); i++) { const k = j * nx + i; if (this.b[k] > 2) continue; n++; v += this.d[k]; if (this.d[k] > .02) top = Math.max(top, this.b[k] + this.d[k]); } return { mean: v / Math.max(1, n), top }; }
  /** 水每格都流；量地面和把水面送去顯示輪流做，一格只做一樣 */
  update(dt: number) {
    if (!this.on) return; const t0 = performance.now(); this.odd = !this.odd; if (this.odd) this.bed(); if (dt > .02) { this.step(dt / 2); this.step(dt / 2); } else this.step(dt); if (!this.odd) this.show(); this.ms = this.ms * .9 + (performance.now() - t0) * .1;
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
  /** 只送有水的那一塊（和上次有水、這次乾掉的） */
  private show() {
    const { nx, nz, d, b, px, vx, vz } = this; let any = 0, a = nz, e = -1, l = nx, r = -1; for (let j = 0; j < nz; j++) { let row = false; for (let i = 0; i < nx; i++) {
      const k = j * nx + i, o = k * 4, w = d[k]; let y: number; if (w > .006) { y = b[k] + w; any++; row = true; if (i < l) l = i; if (i > r) r = i; px[o + 1] = w > 8 ? 32000 : w * 4000; } else { let s = 0, n = 0; if (i && d[k - 1] > .006) { s += b[k - 1] + d[k - 1]; n++; } if (i < nx - 1 && d[k + 1] > .006) { s += b[k + 1] + d[k + 1]; n++; } if (j && d[k - nx] > .006) { s += b[k - nx] + d[k - nx]; n++; } if (j < nz - 1 && d[k + nx] > .006) { s += b[k + nx] + d[k + nx]; n++; } y = n ? Math.min(s / n, b[k] - .015) : b[k] - .12; px[o + 1] = 0; }
      px[o] = y * 1000; px[o + 2] = vx[k] * 3000; px[o + 3] = vz[k] * 3000; } if (row) { if (j < a) a = j; e = j; } }
    const on = any > 2; if (on !== this.wet) { this.wet = on; this.mesh.setEnabled(on); } if (!on) { this.j0 = this.i0 = 0; this.j1 = nz - 1; this.i1 = nx - 1; return; }
    const p = Math.max(0, Math.min(a - 2, this.j0)), q = Math.min(nz - 1, Math.max(e + 2, this.j1)); const u = Math.max(0, Math.min(l - 2, this.i0)), v = Math.min(nx - 1, Math.max(r + 2, this.i1)), W = v - u + 1, h = q - p + 1, t = this.tmp ??= new Int16Array(px.length); this.j0 = a - 2; this.j1 = e + 2; this.i0 = l - 2; this.i1 = r + 2; for (let j = 0; j < h; j++) { const o = ((p + j) * nx + u) * 4; t.set(px.subarray(o, o + W * 4), j * W * 4); } (this.scene.getEngine() as any).updateTextureData(this.tex.getInternalTexture(), t.subarray(0, W * h * 4), u, p, W, h);
  }
}
