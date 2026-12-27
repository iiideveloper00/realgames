// 畫面大小：直接問瀏覽器 innerWidth 會逼它當場重新排版，所以只在真的改變大小時量一次
/** 畫面大小；l、r、t、b 是瀏海和手勢列佔掉的邊 */
export const VP = { w: innerWidth, h: innerHeight, l: 0, r: 0, t: 0, b: 0 }
let probe: HTMLElement | null = null
const set = () => {
  VP.w = innerWidth; VP.h = innerHeight; if (!document.body) return; if (!probe) { probe = document.createElement('div'); probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:var(--st) var(--sr) var(--sb) var(--sl)'; document.body.append(probe) }
  const c = getComputedStyle(probe), n = (s: string) => parseFloat(s) || 0; VP.l = n(c.paddingLeft); VP.r = n(c.paddingRight); VP.t = n(c.paddingTop); VP.b = n(c.paddingBottom)
}
set()
addEventListener('resize', set, true); addEventListener('orientationchange', () => setTimeout(set, 60))
const got = new Map<string, HTMLElement>(), was = new WeakMap<Element, Record<string, string>>()
/** 介面上固定存在的元素只找一次 */
export const at = (s: string) => { const e = got.get(s); if (e?.isConnected) return e; const n = document.querySelector(s) as HTMLElement; if (n) got.set(s, n); return n }
const keep = (e: Element) => { let m = was.get(e); if (!m) was.set(e, m = {}); return m }
/** 值沒變就不碰畫面 */
export const sty = (e: HTMLElement | SVGElement, k: string, v: string) => { const m = keep(e); if (m[k] !== v) { m[k] = v; if (k.startsWith('--')) e.style.setProperty(k, v); else (e.style as unknown as Record<string, string>)[k] = v } }
export const txt = (e: Element, v: string) => { const m = keep(e); if (m.$t !== v) { m.$t = v; e.textContent = v } }
export const cls = (e: Element, c: string, on: boolean) => { const m = keep(e), v = on ? '1' : '0'; if (m['.' + c] !== v || e.classList.contains(c) !== on) { m['.' + c] = v; e.classList.toggle(c, on) } }
