import './ui/style.css'
import { ahead, breathe } from './pre'
import { powerPage } from './ui/power'
import { newSim } from './base/sim'
import { icon } from './ui/icons'
import { World } from './game/world'
import { Primer } from './world/prime'
import { Game } from './game/game'
import { full } from './game/save'
import { lost, tex } from './world/materials'
import { pref, setPref } from './pref'
const $ = (s: string) => document.querySelector(s) as HTMLElement, boot = $('#boot')
ahead('./data/terrain.json', './data/height1.bin', './data/far.bin', './data/rocks.bin')
let broken = false
const fail = (e: unknown) => { if (broken) return; broken = true; console.error(e); boot.classList.remove('off'); let gl = false; try { gl = !!document.createElement('canvas').getContext('webgl2') } catch { /* 不支援 */ } if (gl) (window as any).__bad(); else $('#btx').innerHTML = '無法顯示畫面' }
/** 電力頁的遮罩和漸層，瀏覽器第一次畫時要當場編譯，會卡住一格。趁載入畫面還在，先幾乎全透明地畫過一次 */
function ink() {
  const u = document.createElement('div'); u.id = 'ui'; u.className = 'ink'; document.body.append(u);   /* 樣式都寫在 #ui 底下，所以借同一個名字；排在真的後面，查詢只會找到真的 */ u.setAttribute('aria-hidden', 'true'); u.innerHTML = `<div class="veil"><div class="cutw">${powerPage(newSim(), { hour: 12, storm: 1, car: 1 })}</div></div>`
  requestAnimationFrame(() => requestAnimationFrame(() => { u.querySelector('.veil')?.classList.add('ok'); u.querySelectorAll('.col,.rm,.hnd').forEach(e => e.classList.add('on')); u.querySelectorAll('.fl').forEach(e => { e.innerHTML = `<i>${icon('bolt', 22)}</i>` }); u.querySelector<HTMLElement>('.bt u')!.style.transform = 'scaleX(.44)' }))
  // 電池的每一種樣子都要畫到：真正讓瀏覽器卡住的就是它裡面那條電量
  ;['mid', 'lo', 'win', ''].forEach((k, i) => setTimeout(() => { const t = u.querySelector('#pwt'); if (t) t.className = k; u.querySelector('.veil')?.classList.toggle('out', k === 'lo') }, 90 + i * 130))
  return () => u.remove()
}
async function run() {
  const dry = ink()
  const w = new World($('#c') as HTMLCanvasElement), prog = (k: number, t = '') => { $('#bar').style.width = k * 100 + '%'; performance.mark('L' + k); void t; return breathe() }
  await w.load(prog)
  // 兩款葉片留在場景快取，第一次種植、換作物時不用重新開轉檔器。
  const leaves = ['leaf.webp', 'leaf2.webp'].map(file => tex(w.scene, file))
  const g = new Game(w); void g.snd.primeOpening(); lost.f = () => { if (!g.booted) fail(Error('貼圖抓不到')) }; try { const s = JSON.parse(pref('snd') ?? 'null'); if (s) g.snd.volume(s[0], s[1], s[2] ?? 1) } catch { /* 用預設音量 */ } await g.init(prog)   // 音量先讀好：載入中就可能按下去出聲
  g.snd.prep(); await prog(.92); g.toTitle(); await prog(.95); (window as any).__game = g.debug(); const pr = new Primer(w, [() => w.front.parts(), () => g.gale.parts(), () => [...g.wonder.parts(), true], () => [...g.wonder.parts(), false], () => w.stars.primes()[0], () => w.stars.primes()[1], { ask: () => g.sites.flatMap(s => s.meshes) }]); let last = performance.now(), warm = 0, settling = 0
  // 首頁拍一張自己的基地存起來，下次一開頁（還沒載好）看到的就是它
  let snap = 1e9; g.onTitle = () => { snap = g.tview ? 50 : 1e9 }; const card = () => { snap = 1e9; if (!g.tview || g.mode !== 'title') return; const a = w.canvas, c = document.createElement('canvas'); c.width = 1100; c.height = Math.round(1100 * a.height / a.width); if (c.height > c.width) return; c.getContext('2d')!.drawImage(a, 0, 0, c.width, c.height); c.toBlob(b => { if (!b) return; const r = new FileReader(); r.onload = () => { if (!full.on) setPref('shot', r.result as string) /* 存不下就算了 */ }; r.readAsDataURL(b) }, 'image/webp', .74) }
  // 分頁藏起來時完全不畫；高刷新率的螢幕上最多一秒 60 格
  const pace = g.gov, down = (up = false) => { const q = w.qi + (up ? 1 : -1); if (q < 0 || q > 2) return false; w.qi = q; return true }, fit = () => w.fit(pace.k)
  const up = matchMedia('(orientation:portrait) and (max-width:900px)'); up.addEventListener('change', () => { if (g.booted) g.bg(up.matches) })   // 直拿時只看得到「轉過來」，遊戲整個停住
  if (pace.eco) fit()
  const loop = (n: number) => {
    if (broken) return
    requestAnimationFrame(loop)
    if ((up.matches || g.shell) && g.booted) { last = n; return }
    if (document.hidden || !pace.ready(n)) return
    const c0 = performance.now(), dt = (n - last) / 1000
    last = n
    if (warm < 16) {
      g.warm(warm)
      if (warm === 1) pr.now(() => w.dust.parts())
      if (warm > 2) pr.early(warm - 3)
    }
    w.engine.beginFrame()
    g.frame(dt)
    w.scene.physicsEnabled = !g.paused
    const probe = w.timing, split = probe ? performance.now() : 0
    w.scene.render()
    w.engine.endFrame()
    if (warm >= 17) {
      const end = performance.now()
      pace.done(n, end - c0, down, fit)
      if (probe) {
        probe.update = split - c0; probe.render = end - split
        if (end - c0 > probe.peak) {
          probe.peak = end - c0; probe.at = c0
          probe.peakUpdate = probe.update; probe.peakRender = probe.render
        }
      }
      if (--snap <= 0) card()
      return
    }
    if (pr.left) pr.tick(true)
    if (warm === 16 && (pr.left || (!w.terrain.calm && ++settling < 120) || !w.terrain.dressed || leaves.some(t => !t.isReady()))) return
    if (++warm === 17) {
      if ((window as any).__early) card(); else g.onTitle()
      prog(1, '到了'); dry(); boot.classList.add('off'); setTimeout(() => boot.replaceChildren(), 900)
      g.booted = true
      if ((window as any).__early) document.querySelector<HTMLElement>('#title .go')?.click()
    }
  }
  // 手機把遊戲放到背景時，系統可能收走顯示晶片的資源：存檔後重新載入，回來還是同一份進度
  w.canvas.addEventListener('webglcontextlost', () => { if (g.mode !== 'title') g.snapshot(true); location.reload() })
  requestAnimationFrame(n => { last = n; loop(n) }); addEventListener('contextmenu', e => e.preventDefault()); const cap = (window as any).Capacitor
  if (cap?.isNativePlatform?.()) { const { App } = await import('@capacitor/app'); void App.addListener('backButton', () => { if (!g.back()) void App.exitApp() }); void App.addListener('pause', () => g.bg(true)); void App.addListener('resume', () => { if (!document.hidden) g.bg(false) }) }
}
run().catch(fail)
