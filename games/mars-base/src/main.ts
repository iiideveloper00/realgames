import './ui/style.css'
import { ahead, breathe } from './pre'
import { powerPage } from './ui/power'
import { newSim } from './base/sim'
import { icon } from './ui/icons'
import { World } from './game/world'
import { Game } from './game/game'
const $ = (s: string) => document.querySelector(s) as HTMLElement, boot = $('#boot')
ahead('./data/terrain.json', './data/height.bin', './data/far.bin', './data/rocks.bin')
const fail = (e: unknown) => { console.error(e); boot.classList.remove('off'); $('#btx').innerHTML = '畫面開不起來。請更新瀏覽器，或換一台支援 WebGL2 的裝置。' }
/** 電力頁的遮罩和漸層，瀏覽器第一次畫時要當場編譯，會卡住一格。趁載入畫面還在，先幾乎全透明地畫過一次 */
function ink() {
  const u = document.createElement('div'); u.id = 'ui'; u.className = 'ink'; document.body.append(u);   /* 樣式都寫在 #ui 底下，所以借同一個名字；排在真的後面，查詢只會找到真的 */ u.setAttribute('aria-hidden', 'true'); u.innerHTML = `<div class="veil"><div class="cutw">${powerPage(newSim(), { hour: 12, storm: 1, car: 1 })}</div></div>`
  requestAnimationFrame(() => requestAnimationFrame(() => { u.querySelector('.veil')?.classList.add('ok'); u.querySelectorAll('.col,.rm,.hnd').forEach(e => e.classList.add('on')); u.querySelectorAll('.fl').forEach(e => { e.innerHTML = `<i>${icon('bolt', 22)}</i>` }); u.querySelector<HTMLElement>('.bt u')!.style.width = '44%' }))
  // 電池的每一種樣子都要畫到：真正讓瀏覽器卡住的就是它裡面那條電量
  ;['mid', 'lo', 'win', ''].forEach((k, i) => setTimeout(() => { const t = u.querySelector('#pwt'); if (t) t.className = k; u.querySelector('.veil')?.classList.toggle('out', k === 'lo') }, 90 + i * 130))
  return () => u.remove()
}
async function run() {
  const dry = ink()
  const w = new World($('#c') as HTMLCanvasElement), prog = (k: number, t = '') => { $('#bar').style.width = k * 100 + '%'; performance.mark('L' + k); void t; return breathe() }
  await w.load(prog); const g = new Game(w); await g.init(prog); try { const s = JSON.parse(localStorage.getItem('mars-base.snd') ?? 'null'); if (s) { g.snd.vol = s[0]; g.snd.mus = s[1]; g.snd.voc = s[2] ?? 1 } } catch { /* 用預設音量 */ }
  void g.snd.loadVoices(); await prog(.92); g.toTitle(); await prog(.95); (window as any).__game = g.debug(); let last = performance.now(), warm = 0
  // 首頁拍一張自己的基地存起來，下次一開頁（還沒載好）看到的就是它
  let snap = 1e9; g.onTitle = () => { snap = g.tview ? 50 : 1e9 }; const card = () => { snap = 1e9; if (!g.tview || g.mode !== 'title') return; const a = w.canvas, c = document.createElement('canvas'); c.width = 1100; c.height = Math.round(1100 * a.height / a.width); if (c.height > c.width) return; c.getContext('2d')!.drawImage(a, 0, 0, c.width, c.height); c.toBlob(b => { if (!b) return; const r = new FileReader(); r.onload = () => { try { localStorage.setItem('mars-base.shot', r.result as string) } catch { /* 存不下就算了 */ } }; r.readAsDataURL(b) }, 'image/webp', .74) }
  // 分頁藏起來時完全不畫
  w.engine.runRenderLoop(() => { const n = performance.now(), dt = (n - last) / 1000; last = n; if (document.hidden) return; if (warm < 17) g.warm(warm); g.frame(dt); w.scene.render(); if (warm >= 17 && --snap <= 0) card(); if (++warm === 17) { if ((window as any).__early) card(); else g.onTitle(); prog(1, '到了'); dry(); boot.classList.add('off'); setTimeout(() => boot.replaceChildren(), 900); g.booted = true; if ((window as any).__early) document.querySelector<HTMLElement>('#title .go')?.click() } })
  addEventListener('contextmenu', e => e.preventDefault()); const cap = (window as any).Capacitor
  if (cap?.isNativePlatform?.()) { const { App } = await import('@capacitor/app'); void App.addListener('backButton', () => { if (!g.back()) void App.exitApp() }) }
}
run().catch(fail)
