// 材質著色器瘦身：Babylon 的 PBR 原始碼有四千多行，每一種材質第一次出現都要從頭整理一遍，慢手機上一種要幾十毫秒。
// 這裡先把引用展開、把整個遊戲都不會用到的功能（烤漆、絲絨、次表面散射、薄膜干涉…）整段拿掉，之後每一種材質只要整理剩下的三成。
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
export const NEVER = new Set(`UNLIT SUBSURFACE CLEARCOAT SHEEN ANISOTROPIC IRIDESCENCE PREPASS PREPASS_VELOCITY PREPASS_VELOCITY_LINEAR VELOCITY VELOCITY_LINEAR DETAIL LIGHTMAP PARALLAX PARALLAXOCCLUSION PARALLAX_RHS DECAL
 SS_REFRACTION SS_TRANSLUCENCY SS_SCATTERING SS_DISPERSION CLEARCOAT_BUMP CLEARCOAT_TINT CLEARCOAT_TEXTURE CLEARCOAT_DEFAULTIOR SHEEN_TEXTURE OBJECTSPACE_NORMALMAP BENTNORMAL
 REALTIME_FILTERING ORDER_INDEPENDENT_TRANSPARENCY ORDER_INDEPENDENT_TRANSPARENCY_16BITS LOGARITHMICDEPTH CLIPPLANE CLIPPLANE2 CLIPPLANE3 CLIPPLANE4 CLIPPLANE5 CLIPPLANE6 AREALIGHTUSED CLUSTLIGHT_BATCH MORPHTARGETS MORPHTARGETS_TEXTURE
 BAKED_VERTEX_ANIMATION_TEXTURE WEBGPU NATIVE MULTIVIEW OPENPBR_VERTEX_SHADER IBL_CDF_FILTERING`.split(/\s+/))
type T3 = boolean | null
/** 條件式裡只看「一定不會有」的名稱；看不出來就回傳 null，原樣留著 */
function test(e: string): { v: T3; e: string } {
  if (/[()]/.test(e.replace(/defined\s*\(\s*\w+\s*\)/g, ''))) return { v: null, e }
  const or: string[] = []; for (const t of e.split('||')) { const and: string[] = []; let dead = false; for (const c of t.split('&&')) { const m = c.trim().match(/^(!?)\s*defined\s*\(\s*(\w+)\s*\)$/); if (m && NEVER.has(m[2])) { if (!m[1]) dead = true } else and.push(c.trim()) } if (dead) continue; if (!and.length) return { v: true, e }; or.push(and.join(' && ')) }
  return or.length ? { v: null, e: or.join(' || ') } : { v: false, e }
}
export function prune(src: string) {
  const out: string[] = [], st: { on: boolean; had: boolean; mode: 'keep' | 'cut'; }[] = []; let live = true; const now = () => { live = st.every(s => s.on) }
  for (const raw of src.replace(/\/\*[\s\S]*?\*\//g, '').split('\n')) {   // 原始碼的區塊註解裡夾著 #else，要先拿掉
    const l = raw.trim(), m = l.match(/^#\s*(ifdef|ifndef|if|elif|else|endif)\b\s*(.*)$/)
    if (!m) { if (live && l && !l.startsWith('//')) out.push(l); continue }
    const [, k, a] = m, x = a.replace(/\/\/.*$/, '').trim()
    if (k === 'ifdef' || k === 'ifndef' || k === 'if') {
      const nv = k !== 'if' ? NEVER.has(x) ? { v: (k === 'ifndef') as T3, e: x } : { v: null, e: x } : test(x), was = live
      if (nv.v === null) { st.push({ on: true, had: false, mode: 'keep' }); if (was) out.push(`#${k} ${nv.e}`) } else { st.push({ on: nv.v, had: nv.v, mode: 'cut' }); now() }
      continue
    }
    const s = st[st.length - 1]; if (k === 'endif') { st.pop(); now(); if (s.mode === 'keep' && live) out.push('#endif'); continue }
    if (s.mode === 'keep') { if (live) out.push(k === 'else' ? '#else' : `#elif ${x}`); continue }
    if (k === 'else') { s.on = !s.had; s.had = true; now(); continue }
    if (s.had) { s.on = false; now(); continue } const nv = test(x); s.on = nv.v !== false; s.had = nv.v === true; now(); if (nv.v === null) { s.mode = 'keep'; if (live) out.push('#if ' + nv.e) }   // 前面的條件拿掉了，elif 就變成開頭的 if
  }
  return out.join('\n')
}
export function slim(name: string) {
  const S = ShaderStore.ShadersStore, I = ShaderStore.IncludesShadersStore, src = S[name]; if (!src || src.startsWith('//slim')) return
  const open = (t: string, d = 0): string => t.replace(/#include\s?<([^>]+)>(\(([^)]*)\))?(\[[^\]]*\])?/g, (m, n, a, r, ix) => { if (ix || n.startsWith('__decl__') || !(n in I) || d > 9) return m; let c = I[n]; if (a) { const p = r.split(','); for (let i = 0; i < p.length; i += 2) c = c.replace(new RegExp(p[i], 'g'), p[i + 1]) } return open(c, d + 1) })
  try { S[name] = '//slim\n' + prune(open(src)) } catch (e) { console.warn(e) }
}
