import './style.css'
import './jobs.ts'
import { UI, onTap } from './ui.ts'
import { Sound } from './audio.ts'
import { load } from './save.ts'
import { titleHtml, poster } from './title.ts'
import { dayKey } from './daily.ts'
import { type Game } from './game.ts'
/* 開機：先放定格的首頁，按鈕馬上能按；三維世界在後面補上，再淡入換掉定格圖 */
const rot = document.createElement('div'); rot.id = 'rot'; rot.setAttribute('aria-label', '把手機轉成橫的'); rot.innerHTML = '<svg viewBox="0 0 120 120" fill="none" stroke="#ffe3a6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 34A46 46 0 0 1 98 34M98 34l3-15M98 34l-15-2" stroke="#d8ae62"/><g><rect x="43" y="44" width="34" height="60" rx="6" fill="#23211d"/><path d="M56 96h8"/></g></svg>'; document.body.appendChild(rot);
/* 繪圖環境要等一下子才開得起來：趁畫面還沒出現先開好，首頁出來以後就不會再停 */
const s0 = load(), mob = matchMedia('(pointer:coarse)').matches, Q = s0.set, qs = new URLSearchParams(location.search), step = qs.has('q') ? +qs.get('q')! : Q.q >= 0 ? Q.q : Q.qa ? Math.max(mob ? 2 : 0, Q.qa.s - (Q.qa.k === dayKey() ? 0 : 1)) : mob ? 2 : 0
const ctx = (document.getElementById('c') as HTMLCanvasElement).getContext('webgl2', { alpha: false, depth: true, stencil: false, antialias: step < 4, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' })
const fence = ctx?.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0); ctx?.flush()
const ui = new UI(), au = new Sound(), pic = document.createElement('div'); pic.id = 'poster'; pic.style.backgroundImage = `url(./poster/${poster(s0)}.webp)`; ui.root.before(pic)
au.vol = { music: s0.set.music, sfx: s0.set.sfx, voice: s0.set.voice }; au.all = s0.set.vol; let want = '', g: Game | null = null
/* 三維還沒載好就按了出發：定格圖馬上鳴笛、冒蒸汽、往車頭推近，載好就接到會動的那列車 */ const off = () => { want = 'go'; ui.root.classList.add('off'); pic.innerHTML = '<i></i><i></i>'; pic.classList.add('go'); au.toot(1.1); for (let i = 0; i < 12; i++) setTimeout(() => { if (!g) au.chuff(.8, i, 2, 0) }, 900 + i * (900 - i * 25)) }
for (const b of ui.screen(titleHtml(s0), 'title').querySelectorAll<HTMLElement>('[data-a]')) onTap(b, () => { au.start(); au.click(); if (g) { g.menu(b.dataset.a); return } if (b.dataset.a === 'go') { off(); return } want = want === b.dataset.a ? '' : b.dataset.a!; ui.busy(want ? b : null) })
/* 先讓首頁畫出來再載三維；分頁在背景時不會有下一格畫面，所以加保底計時 */ await new Promise<void>(r => { requestAnimationFrame(() => setTimeout(r, 0)); setTimeout(r, 150) }); void ui.prime(); const more = import('./app.ts'); /* 繪圖環境還沒備好就先不碰它，碰了整頁會停住 */ for (const t = performance.now(); ctx && fence && performance.now() - t < 1500 && ctx.clientWaitSync(fence, 0, 0) === ctx.TIMEOUT_EXPIRED;) await new Promise(r => setTimeout(r, 12)); const { boot } = await more
g = await boot(ui, au, s0, step, ctx, w => { w.zoom = want === 'go' ? new DOMMatrix(getComputedStyle(pic).transform).a : 1; pic.style.animationPlayState = 'paused'; pic.style.opacity = '0'; setTimeout(() => pic.remove(), 700); return want })
