import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Scene } from '@babylonjs/core/scene'
// 使用已翻正的 WebP 預覽，Babylon 會在上傳時翻面。保留所有 PBR 貼圖槽。
const previews: Record<string, string> = {
  heli_c: new URL('../../assets_src/tex/heli_c_h.webp', import.meta.url).href,
  heli_m: new URL('../../assets_src/tex/heli_m.webp', import.meta.url).href,
  hull_c: new URL('../../assets_src/tex/hull_c_h.webp', import.meta.url).href,
  deck_c: new URL('../../assets_src/tex/deck_c.webp', import.meta.url).href,
  cloth_c: new URL('../../assets_src/tex/cloth_c.webp', import.meta.url).href,
}
export async function loadFull(scene: Scene, url: string, sky = false) {
  for (let i = 0; i < 2; i++) {
    const src = url + (url.includes('?') ? '&' : '?') + 'stream=' + i
    const t = await new Promise<Texture | null>(resolve => {
      const tex = new Texture(src, scene, { noMipmap: sky, samplingMode: sky ? Texture.BILINEAR_SAMPLINGMODE : Texture.TRILINEAR_SAMPLINGMODE,
        onLoad: () => resolve(tex), onError: () => { tex.dispose(); resolve(null) } })
    })
    if (t) return t
  }
  return null
}
export let mats: Mats
/** 全遊戲共用的 PBR 材質，盡量少種，讓著色器編譯與繪製次數都低。 */
export class Mats {
  private tex = new Map<string, Texture>(); private m = new Map<string, PBRMaterial>()
  constructor(public scene: Scene, public aniso: number, /** 中低檔：機身用半尺寸貼圖（跳過最大的一層） */ public half = false, /** 低檔：岩石、船殼也用半尺寸 */ private low: RegExp | null = null, private quick = false) { mats = this }
  private pending = new Map<string, Texture[]>()
  t(n: string, scale = 1, half = this.low?.test(n) ?? false) {
    const k = n + scale, old = this.tex.get(k)
    if (old) return old
    const url = 'tex/' + n + '.ktx2' + (half ? '?skip=1' : '')
    let src = url
    if (this.quick) {
      src = previews[n]
      if (!src) {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = 2
        const c = canvas.getContext('2d')!
        c.fillStyle = n.endsWith('_n') ? '#8080ff' : n.endsWith('_r') ? '#ffb720' : n === 'grass_c' ? '#70805b' : '#929699'
        c.fillRect(0, 0, 2, 2)
        src = canvas.toDataURL()
      }
    }
    const t = new Texture(src, this.scene, { onError: () => this.lost(n, src) })
    if (this.quick) t.name = url
    t.uScale = t.vScale = scale; t.anisotropicFilteringLevel = this.aniso
    this.tex.set(k, t)
    if (this.quick) {
      const group = this.pending.get(url) ?? []
      group.push(t); this.pending.set(url, group)
    }
    return t
  }
  async refine() {
    this.quick = false
    // 材質 clone 也要換到同一份貼圖。每種暫用色可能由多張不同貼圖共用。
    const jobs = [...this.pending].map(([url, group]) => {
      const textures = this.scene.textures.filter(t => t.name === url || group.includes(t as Texture))
      return { url, textures }
    })
    this.pending.clear()
    const next = async () => {
      for (let job; (job = jobs.shift());) {
        const { url, textures } = job
        const full = await loadFull(this.scene, url)
        if (!full) continue
        const gpu = full.getInternalTexture()!
        for (const t of textures) {
          if (!t.getInternalTexture()) continue
          gpu.incrementReferences()
          t.releaseInternalTexture()
          t._texture = gpu
          if (t instanceof Texture) t.url = url
        }
        full.dispose()
      }
    }
    await Promise.all([next(), next()])
  }
  /** 單張貼圖載不到：再試一次；還是不行就用一小格純色頂著（法線＝平的）。不然那個材質永遠「還沒好」，載入會停在 97% */
  private tried = new Set<string>()
  private lost(n: string, url: string) {
    const again = !this.tried.has(url); this.tried.add(url); let to = url + (url.includes('?') ? '&' : '?') + 'r=1'
    if (!again) { const c = document.createElement('canvas'), x = c.getContext('2d')!; c.width = c.height = 4; x.fillStyle = n.endsWith('_n') ? '#8080ff' : n.endsWith('_r') ? '#ffc800' : '#8d9296'; x.fillRect(0, 0, 4, 4); to = c.toDataURL('image/png') }
    setTimeout(() => { for (const t of this.scene.textures as Texture[]) if (t.url === url || t.url === url + (url.includes('?') ? '&' : '?') + 'r=1') t.updateURL(to, null, undefined, again ? (url.includes('.webp') ? '.webp' : '.ktx2') : '.png') }, again ? 300 : 0)
  }
  /** 帶貼圖的面 */
  surf(name: 'hull' | 'deck' | 'rock' | 'grass' | 'conc' | 'cont' | 'cloth', o: { scale?: number; key?: string; bump?: number; tint?: [number, number, number]; metal?: number; rough?: number } = {}) {
    const key = `${name}|${JSON.stringify(o)}`; let m = this.m.get(key); if (m) return m
    m = new PBRMaterial(key, this.scene); const s = o.scale ?? 1; m.albedoTexture = this.t(name + '_c', s); m.bumpTexture = this.t(name + '_n', s); m.bumpTexture.level = o.bump ?? 1; m.metallicTexture = this.t(name + '_r', s); m.useRoughnessFromMetallicTextureGreen = true; m.useRoughnessFromMetallicTextureAlpha = false; m.useMetallnessFromMetallicTextureBlue = true; m.useAmbientOcclusionFromMetallicTextureRed = true; m.metallic = 1; m.roughness = o.rough ?? 1
    if (o.tint) m.albedoColor = new Color3(...o.tint); this.fin(m); this.m.set(key, m); return m
  }
  /** 純色／頂點色的面 */
  plain(key: string, rough: number, metal: number, o: Partial<PBRMaterial> = {}) { let m = this.m.get(key); if (m) return m; m = new PBRMaterial(key, this.scene); m.metallic = metal; m.roughness = rough; Object.assign(m, o); this.fin(m); this.m.set(key, m); return m }
  glow(key: string, c: [number, number, number], i = 1) { let m = this.m.get(key); if (m) return m; m = new PBRMaterial(key, this.scene); m.albedoColor = Color3.Black(); m.metallic = 0; m.roughness = 1; m.emissiveColor = new Color3(c[0], c[1], c[2]); m.emissiveIntensity = i; m.disableLighting = true /* 自己發光的東西不受燈影響，開關燈時不必重編 */; this.fin(m); this.m.set(key, m); return m }
  fin(m: PBRMaterial) { m.maxSimultaneousLights = 3; m.realTimeFiltering = false }
  private cv = new Map<string, DynamicTexture>()
  /** 畫一次就留著重用：船名、甲板標線每次任務都一樣，不能每次重做又不釋放 */
  once(name: string, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, set: (m: PBRMaterial) => void) { let m = this.m.get('cv' + name); if (m) return m; const t = this.canvas(name, w, h, draw, true); this.cv.set(name, t); m = new PBRMaterial(name, this.scene); m.albedoTexture = t; m.metallic = 0; m.roughness = 0.65; set(m); this.fin(m); this.m.set('cv' + name, m); return m }
  canvas(name: string, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, alpha = false) { const t = new DynamicTexture(name, { width: w, height: h }, this.scene, true); draw(t.getContext() as unknown as CanvasRenderingContext2D); t.hasAlpha = alpha; t.update(); t.anisotropicFilteringLevel = this.aniso; return t }
}
