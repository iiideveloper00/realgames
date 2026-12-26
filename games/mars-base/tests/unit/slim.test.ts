// 著色器瘦身前後，Babylon 整理出來的程式要一行不差
import '@babylonjs/core/Shaders/pbr.fragment.js'
import '@babylonjs/core/Shaders/pbr.vertex.js'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore.js'
import { Process } from '@babylonjs/core/Engines/Processors/shaderProcessor.js'
import { WebGL2ShaderProcessor } from '@babylonjs/core/Engines/WebGL/webGL2ShaderProcessors.js'
import { slim } from '../../src/world/slim'
import { expect, test } from 'vitest'
const S = ShaderStore.ShadersStore as any, I = ShaderStore.IncludesShadersStore as any, org: Record<string, string> = { f: S.pbrPixelShader, v: S.pbrVertexShader }
const BASE = 'NORMAL UV1 MAINUV1 METALLICWORKFLOW REFLECTION REFLECTIONMAP_CUBIC USESPHERICALFROMREFLECTIONMAP USESPHERICALINVERTEX SPHERICAL_HARMONICS LODBASEDMICROSFURACE ENVIRONMENTBRDF ENVIRONMENTBRDF_RGBD SPECULARTERM LIGHT0 DIRLIGHT0 SHADOW0 SHADOWS SHADOWPCF0 SHADOWLOWQUALITY0 RADIANCEOCCLUSION HORIZONOCCLUSION USEPHYSICALLIGHTFALLOFF SPECULARAA BRDF_V_HEIGHT_CORRELATED MS_BRDF_ENERGY_CONSERVATION SPECULAR_GLOSSINESS_ENERGY_CONSERVATION IMAGEPROCESSINGPOSTPROCESS'.split(' ')
const NUM = ['DEBUGMODE 0', 'ALPHATESTVALUE 0.5', 'NUM_SAMPLES 0', 'SCENE_MRT_COUNT 0', 'ALBEDODIRECTUV 1', 'BUMPDIRECTUV 1', 'USE_EXACT_SRGB_CONVERSIONS 0', 'TEXTURE_REPETITION_MODE 0']
const SETS = ['', 'ALBEDO BUMP', 'ALBEDO BUMP TANGENT REFLECTIVITY ROUGHNESSSTOREINMETALMAPGREEN METALLNESSSTOREINMETALMAPBLUE', 'VERTEXCOLOR', 'INSTANCES THIN_INSTANCES INSTANCESCOLOR', 'ALPHABLEND ALPHAFROMALBEDO ALBEDO OPACITY', 'EMISSIVE ALBEDO ALPHATEST', 'SHADOWCSM0', 'AMBIENT ALBEDO', 'TWOSIDEDLIGHTING BUMP', 'FOG', 'NONUNIFORMSCALING']
const run = (src: string, isFragment: boolean, d: string[]) => { let r = ''; Process(src, { defines: d.map(x => '#define ' + x), indexParameters: { maxSimultaneousLights: 2, maxSimultaneousMorphTargets: 0 }, isFragment, shouldUseHighPrecisionShader: true, processor: new WebGL2ShaderProcessor(), supportsUniformBuffers: true, shadersRepository: '', includesShadersStore: I, version: '300', platformName: 'WEBGL2', processingContext: null, isNDCHalfZRange: false, useReverseDepthBuffer: false } as any, (c: string) => { r = c }, null as any); return r.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map(l => l.replace(/\/\/.*$/, '').trim()).filter(Boolean) }
test('瘦身後的 PBR 著色器和原本一行不差，而且真的變短', () => {
  slim('pbrPixelShader'); slim('pbrVertexShader'); expect(S.pbrPixelShader.split('\n').length).toBeLessThan(2700); expect(S.pbrPixelShader.startsWith('//slim')).toBe(true)
  for (const x of SETS) for (const nb of [0, 4]) for (const k of ['f', 'v']) { const d = [...new Set([...BASE, ...x.split(' ').filter(Boolean)]), ...NUM, 'NUM_BONE_INFLUENCERS ' + nb, 'BonesPerMesh ' + (nb ? 20 : 0)]; const a = run(org[k], k === 'f', d); expect(a.length).toBeGreaterThan(200); expect(run(k === 'f' ? S.pbrPixelShader : S.pbrVertexShader, k === 'f', d)).toEqual(a) }
})
