import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial';
import { Effect } from '@babylonjs/core/Materials/effect';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { ReflectionProbe } from '@babylonjs/core/Probes/reflectionProbe';
import { HDRFiltering } from '@babylonjs/core/Materials/Textures/Filtering/hdrFiltering';
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color';
import { SphericalPolynomial, SphericalHarmonics } from '@babylonjs/core/Maths/sphericalPolynomial';
import type { Scene } from '@babylonjs/core/scene';
import { bg } from './terrainMat';
import type { Puffs } from './soilfx';

Effect.ShadersStore.domeVertexShader = 'precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 world;uniform mat4 viewProjection;varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vP=position;vec4 p=viewProjection*world*vec4(position,1.);gl_Position=p.xyww;gl_Position.z*=.99999;}';
Effect.ShadersStore.domeFragmentShader = 'precision highp float;varying vec2 vUv;varying vec3 vP;uniform sampler2D sky;uniform vec4 k;uniform vec3 gnd;uniform vec3 sunDir;uniform vec3 sunCol;void main(){vec3 c=texture2D(sky,vUv).rgb*k.x+k.y;vec3 d=normalize(vP);float s=max(dot(d,sunDir),0.);c+=sunCol*(pow(s,900.)*1.4+pow(s,60.)*.22)*k.z;if(k.w>.5){c=pow(c,vec3(2.2));c=d.y<-.02?gnd:c*1.0;c+=sunCol*pow(s,120.)*1.2*k.z;}gl_FragColor=vec4(c,1.);}';

export type SkyName = 'clear' | 'storm' | 'gold';
const CFG: Record<SkyName, { sun: [number, number]; col: number[]; I: number; env: number; fog: number[]; dens: number; exp: number; con: number; gnd: number[]; k: number; puff: number }> = {
  clear: { sun: [2.35, .78], col: [1, .93, .80], I: 5.0, env: 1.9, fog: [.66, .75, .82], dens: .0024, exp: 1.16, con: 1.05, gnd: [.12, .11, .07], k: 1, puff: 1 },
  storm: { sun: [2.35, 1.0], col: [.78, .86, .95], I: 2.0, env: 4.1, fog: [.40, .45, .49], dens: .0058, exp: 1.45, con: 1.12, gnd: [.05, .05, .045], k: 0, puff: .52 },
  gold: { sun: [2.35, .4], col: [1, .70, .42], I: 5.4, env: 3.0, fog: [.86, .72, .56], dens: .0030, exp: 1.2, con: 1.03, gnd: [.12, .095, .06], k: 1, puff: .95 },
};
export class Sky {
  sun: DirectionalLight; dome: Mesh; mat: ShaderMaterial; private pm: ShaderMaterial; private pd: Mesh; tex = {} as Record<SkyName, Texture>; name: SkyName = 'clear'; private probes: Partial<Record<SkyName, ReflectionProbe>> = {}; sunDir = new Vector3(0, 1, 0); flash = 0; private I = 5; az = 2.35; el = .7;
  constructor(readonly scene: Scene) {
    const mk = (n: string) => { const m = new ShaderMaterial(n, scene, 'dome', { attributes: ['position', 'uv'], uniforms: ['world', 'viewProjection', 'k', 'gnd', 'sunDir', 'sunCol'], samplers: ['sky'] }); m.backFaceCulling = false; m.disableDepthWrite = true; return m; };
    const pos: number[] = [], uv: number[] = [], ind: number[] = [], A = 48, B = 18; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const el = (-6 + 96 * (j / B) ** 1.35) * Math.PI / 180, az = (i / A * 2 - 1) * Math.PI; pos.push(Math.sin(az) * Math.cos(el) * 500, Math.sin(el) * 500, Math.cos(az) * Math.cos(el) * 500); uv.push(i / A, (el * 180 / Math.PI + 6) / 96); } for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i; ind.push(a, a + 1, a + A + 1, a + 1, a + A + 2, a + A + 1); } const o = pos.length / 3; pos.push(0, -500, 0); uv.push(.5, 0); for (let i = 0; i < A; i++) ind.push(o, i, i + 1);
    const vd = new VertexData(); vd.positions = pos; vd.uvs = uv; vd.indices = ind; this.dome = new Mesh('dome', scene); vd.applyToMesh(this.dome); this.dome.infiniteDistance = true; this.dome.isPickable = false; this.dome.alwaysSelectAsActiveMesh = true; this.dome.renderingGroupId = 0; this.mat = mk('dome'); this.dome.material = this.mat; this.pd = new Mesh('pdome', scene); vd.applyToMesh(this.pd); this.pm = mk('pdome'); this.pd.material = this.pm; this.pd.setEnabled(false); this.pd.isPickable = false;
    this.sun = new DirectionalLight('sun', new Vector3(0, -1, 0), scene); this.sun.autoUpdateExtends = false; this.sun.autoCalcShadowZBounds = false;
  }
  load(n: SkyName) { if (this.tex[n]) return Promise.resolve(); return new Promise<void>(r => { const t = this.tex[n] = new Texture(`tex/sky_${n}.webp`, this.scene, false, true, Texture.TRILINEAR_SAMPLINGMODE, () => r(), () => r()); t.wrapV = Texture.CLAMP_ADDRESSMODE; t.anisotropicFilteringLevel = 4; }); }
  private bindU(m: ShaderMaterial, n: SkyName, probe: number, flash = 0) { const c = CFG[n]; m.setTexture('sky', this.tex[n]); m.setVector4('k', { x: probe ? 1 : 1, y: flash, z: c.k * (probe ? 0 : 1), w: probe } as any); m.setColor3('gnd', new Color3(...(c.gnd as [number, number, number]))); m.setVector3('sunDir', this.sunDir); m.setColor3('sunCol', new Color3(...(c.col as [number, number, number]))); }
  async set(n: SkyName, puffs: Puffs) {
    if (!this.small[n]) await this.preload(n); this.name = n; const c = CFG[n], s = this.scene; this.az = c.sun[0]; this.el = c.sun[1]; this.orient(); this.bindU(this.mat, n, 0); this.I = c.I; this.sun.intensity = c.I; this.sun.diffuse = new Color3(...(c.col as [number, number, number])); this.sun.specular = this.sun.diffuse; s.fogMode = 2; s.fogDensity = c.dens; s.fogColor = new Color3(...(c.fog as [number, number, number])); s.clearColor = new Color4(...(c.fog as [number, number, number]), 1); s.environmentIntensity = c.env; const ip = s.imageProcessingConfiguration; ip.toneMappingEnabled = true; ip.toneMappingType = 1; ip.exposure = c.exp; ip.contrast = c.con; puffs.light = c.puff;
    if (!this.probes[n]) { const p = new ReflectionProbe('env' + n, 128, s, true, true, true); this.pd.setEnabled(true); this.bindU(this.pm, n, 1); p.renderList!.push(this.pd); p.refreshRate = 0; p.cubeTexture.activeCamera = null; for (let i = 0; i < 400 && !this.pd.isReady(true); i++) await new Promise(r => setTimeout(r, 10)); p.cubeTexture.render(); this.pd.setEnabled(false); p.cubeTexture.sphericalPolynomial = this.sh(n); try { const f = new HDRFiltering(s.getEngine() as any, { hdrScale: 1 }); await f.prefilter(p.cubeTexture); } catch (e) { console.warn('prefilter', e); } this.probes[n] = p; }
    s.environmentTexture = this.probes[n]!.cubeTexture; this.onSet?.();
  }
  /** 直接從天空圖積分出環境光（球諧），比讀回立方貼圖快 */
  private sh(n: SkyName) {
    const src = (this.tex[n] as any)._texture; void src; const c = CFG[n], h = new SphericalHarmonics(), im = this.small[n]; let W = 0; const cs = im ? im : null; const dir = new Vector3(); for (let j = 0; j < 24; j++) for (let i = 0; i < 48; i++) { const el = ((j + .5) / 24 - .5) * Math.PI, az = ((i + .5) / 48 * 2 - 1) * Math.PI, w = Math.cos(el) * (Math.PI / 24) * (Math.PI * 2 / 48); dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); let col: Color3; const ed = el * 180 / Math.PI; if (ed < -3 || !cs) col = new Color3(...(c.gnd as [number, number, number])); else { const y = Math.min(15, Math.max(0, ((90 - ed) / 96 * 16) | 0)), x = (i / 48 * 64) | 0, k = (y * 64 + x) * 4; col = new Color3((cs[k] / 255) ** 2.2, (cs[k + 1] / 255) ** 2.2, (cs[k + 2] / 255) ** 2.2); } h.addLight(dir, col, w); W += w; } h.scaleInPlace(4 * Math.PI / W); h.convertIncidentRadianceToIrradiance(); h.convertIrradianceToLambertianRadiance(); return SphericalPolynomial.FromHarmonics(h);
  }
  small: Partial<Record<SkyName, Uint8ClampedArray>> = {};
  async preload(n: SkyName) { const u = `tex/sky_${n}.webp`; let im: ImageBitmap | HTMLImageElement; if (bg) im = await createImageBitmap(await (await fetch(u)).blob(), { resizeWidth: 64, resizeHeight: 16, resizeQuality: 'high' }); else { im = new Image(); im.src = u; await im.decode(); } const c = document.createElement('canvas'); c.width = 64; c.height = 16; const g = c.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 64, 16); this.small[n] = g.getImageData(0, 0, 64, 16).data; await this.load(n); }
  onSet?: () => void;
  orient() { this.sunDir.set(Math.sin(this.az) * Math.cos(this.el), Math.sin(this.el), Math.cos(this.az) * Math.cos(this.el)); this.sun.direction = this.sunDir.scale(-1); this.mat.setVector3('sunDir', this.sunDir); }
  update(dt: number) { this.flash = Math.max(0, this.flash - dt * 3.2); const f = this.flash * (.6 + .4 * Math.sin(this.flash * 40)); this.sun.intensity = this.I + f * 9; this.mat.setVector4('k', { x: 1, y: f * .5, z: CFG[this.name].k, w: 0 } as any); }
}
