import './style.css'
import './jobs.ts'
import { UI, ICON, onTap } from './ui.ts'
import { Sound } from './audio.ts'
import { load } from './save.ts'
import { titleHtml, poster, portalHome } from './title.ts'
import { dayKey } from './daily.ts'
import { type Game } from './game.ts'
const startup=window as Window & {railTimer?:number,railRetry?:()=>void}
/* 開機：先放定格的首頁，按鈕馬上能按；三維世界在後面補上，再淡入換掉定格圖 */
const rot = document.createElement('div'); rot.id = 'rot'; rot.setAttribute('aria-label', '把手機轉成橫的'); rot.innerHTML = '<svg viewBox="0 0 120 120" fill="none" stroke="#ffe3a6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 34A46 46 0 0 1 98 34M98 34l3-15M98 34l-15-2" stroke="#d8ae62"/><g><rect x="43" y="44" width="34" height="60" rx="6" fill="#23211d"/><path d="M56 96h8"/></g></svg>'; document.body.appendChild(rot);
const s0 = load(), mob = matchMedia('(pointer:coarse)').matches, Q = s0.set, qs = new URLSearchParams(location.search), step = qs.has('q') ? Math.min(5, Math.max(0, Math.floor(+qs.get('q')!) || 0)) : Q.q >= 0 ? Q.q : Q.qa ? Math.max(mob ? 2 : 0, Q.qa.s - (Q.qa.k === dayKey() ? 0 : 1)) : mob ? 2 : 0
const ui = new UI(), au = new Sound(), pic = document.getElementById('poster')!
const cover=new Image()
cover.onload=()=>{ pic.style.backgroundImage='url('+cover.src+')' }
cover.src='./poster/'+poster(s0)+'.webp'
ui.until(1)
ui.prog(.03)
au.vol = { music: s0.set.music, sfx: s0.set.sfx, voice: s0.set.voice }; au.all = s0.set.vol; let want = '', g: Game | null = null
/* 三維還沒載好就按了出發：定格圖馬上鳴笛、冒蒸汽、往車頭推近，載好就接到會動的那列車 */ const off = () => { performance.mark('rail-request'); want = 'go'; ui.root.classList.add('off'); pic.innerHTML = '<i></i><i></i>'; pic.classList.add('go'); au.toot(1.1); for (let i = 0; i < 12; i++) setTimeout(() => { if (!g && !ui.frozen && !document.hidden) au.chuff(.8, i, 2, 0) }, 900 + i * (900 - i * 25)) }
for (const b of ui.screen(titleHtml(s0), 'title').querySelectorAll<HTMLElement>('[data-a]')) onTap(b, () => { if (b.dataset.a === 'portal') return portalHome(); au.start(); au.click(); if (g) { g.menu(b.dataset.a); return } if (b.dataset.a === 'go') { off(); return } want = want === b.dataset.a ? '' : b.dataset.a!; ui.busy(want ? b : null) })
/* 沒載好（換版時舊檔已經不在、下載失敗、開不了三維）或等太久：給一顆重來，不要讓人一直等 */
const oops = () => { clearTimeout(dog); ui.root.classList.remove('off'); pic.classList.remove('go'); ui.show(false); onTap(ui.screen(`<div class="card"><h2>沒載好</h2><div class="btns"><button class="ib hot big" aria-label="重新載入">${ICON.retry}</button></div></div>`, 'fl').querySelector('button')!, () => location.reload()) }
let dog = 0; const watch = () => { clearTimeout(dog); if (!g && !document.hidden && !ui.frozen) dog = window.setTimeout(oops, 45000) }; watch(); clearTimeout(startup.railTimer)
/* 切到背景、來電、離開頁面：從第一秒起就要安靜，不等三維載好 */ /** 放在入口網站的框架裡 */ const framed = window.top !== window, /** 整頁真的到背景去了。外層開選單時只對框架假裝切走，外層自己還看得見 */ away = () => { if (!framed) return true; try { return parent.document.hidden } catch { return true } }
const hush = () => { ui.letGo(); /* 自己的暫停頁只在真的離開時跳；外層叫停的由下面那個訊息管 */ if (g?.st === 'drive' && !ui.frozen && away()) g.pause(); au.suspend() }; addEventListener('pagehide', hush); addEventListener('pageshow', e => { if (e.persisted && g?.st !== 'pause' && !ui.frozen) au.resume() }); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); else if (!g && !ui.frozen) au.resume(); watch() })
/* 放在入口網站裡：外層開選單、重看怎麼玩、手機直拿時會送暫停。整個停住但不跳出自己的暫停頁；外層說繼續就直接接著開。玩家自己按的暫停不受影響 */
const transitions = new Set<Animation>()
function freezeTransitions(animations: Animation[]) {
  for (const a of animations) if (('transitionProperty' in a || a.id === 'rail-hand') && a.playState === 'running') { transitions.add(a); a.pause() }
}
// 背景載入可能在暫停後才開始淡出首頁。
if (framed) document.addEventListener('transitionrun', e => {
  if (ui.frozen && e.target instanceof Element) freezeTransitions(e.target.getAnimations?.() ?? [])
})
if (framed) addEventListener('message', e => {
  if (e.origin !== location.origin || e.source !== parent || e.data?.type !== 'portal-pause') return
  if (e.data.paused) { if (ui.frozen) return; ui.letGo(); ui.frozen = true; document.documentElement.classList.add('portal-hold')
    // CSS animation 由 portal-hold 暫停，過場、結算長條等 transition 另存播放進度。
    freezeTransitions(document.getAnimations?.() ?? [])
    clearTimeout(dog); au.suspend() }
  else if (ui.frozen) { ui.frozen = false; document.documentElement.classList.remove('portal-hold'); for (const a of transitions) if (a.playState === 'paused') a.play(); transitions.clear(); watch(); ui.thaw(); if (!document.hidden && g?.st !== 'pause') au.resume() }
})
/* 先讓首頁畫出來再載三維；分頁在背景時不會有下一格畫面，所以加保底計時 */ await new Promise<void>(r => { requestAnimationFrame(() => setTimeout(r, 0)); setTimeout(r, 150) }); requestAnimationFrame(() => au.prime()); const panels = ui.prime().catch(e => console.warn('介面預載', e)); const more = import('./app.ts'); more.catch(() => 0)
const ctx = (document.getElementById('c') as HTMLCanvasElement).getContext('webgl2', { alpha: false, depth: true, stencil: false, antialias: step < 4, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' })
const fence = ctx?.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0); ctx?.flush()
ui.prog(.07)
 /* 繪圖環境還沒備好就先不碰它，碰了整頁會停住 */ for (const t = performance.now(); ctx && fence && performance.now() - t < 1500 && ctx.clientWaitSync(fence, 0, 0) === ctx.TIMEOUT_EXPIRED;) await new Promise(r => setTimeout(r, 12)); ctx?.deleteSync(fence??null)
try {
  const { boot } = await more; g = await boot(ui, au, s0, step, ctx, panels, w => { clearTimeout(dog); try { sessionStorage.removeItem('rail-retry') } catch {} w.zoom = want === 'go' ? new DOMMatrix(getComputedStyle(pic).transform).a : 1; pic.style.animationPlayState = 'paused'; pic.style.opacity = '0'; pic.addEventListener('transitionend', e => { if (e.propertyName === 'opacity') pic.remove() }); return want }, oops) } catch (e) { console.warn('開機失敗', e); clearTimeout(dog);startup.railRetry ? startup.railRetry() : oops() }
