import './ui/style.css'
import { icePaint } from './game/iceScene'
import { ahead, breathe } from './pre'
import { powerPage } from './ui/power'
import { newSim } from './base/sim'
import { icon } from './ui/icons'
import { streamMaps } from './world/ktx'
import { World } from './game/world'
import { Primer } from './world/prime'
import { signalBoard } from './game/signal'
import { Game } from './game/game'
import { full } from './game/save'
import { lost, tex } from './world/materials'
import { pref, setPref } from './pref'
const $ = (s: string) => document.querySelector(s) as HTMLElement, boot = $('#boot')
ahead('./data/terrain.json','./data/height1.bin','./data/far.bin','./data/rocks.bin')
let broken = false
const fail = (e: unknown) => { if (broken) return; broken = true; console.error(e); boot.classList.remove('off'); let gl = false; try { gl = !!document.createElement('canvas').getContext('webgl2') } catch { /* 不支援 */ } if (gl) (window as any).__bad(); else $('#btx').innerHTML = '無法顯示畫面' }
/** 電力頁的遮罩和漸層，瀏覽器第一次畫時要當場編譯，會卡住一格。趁載入畫面還在，先幾乎全透明地畫過一次 */
function ink() {
  const u = document.createElement('div'); u.id = 'ui'; u.className = 'ink'; document.body.append(u);   /* 樣式都寫在 #ui 底下，所以借同一個名字；排在真的後面，查詢只會找到真的 */ u.setAttribute('aria-hidden', 'true'); u.innerHTML = `<div class="veil"><div class="cutw">${powerPage(newSim(), { hour: 12, storm: 1, car: 1 })}</div></div><div class="sheet signal">${signalBoard}</div>`
  u.querySelector('.dials')!.setAttribute('data-stage', '2')
  u.querySelectorAll<HTMLElement>('[data-dial]').forEach((b, i) => {
    b.style.setProperty('--dial', '0deg'); b.style.setProperty('--target', i * 90 + 'deg')
    b.classList.add(i ? 'guide' : 'aligned')
  })
  requestAnimationFrame(() => requestAnimationFrame(() => { u.querySelector('.veil')?.classList.add('ok'); u.querySelectorAll('.col,.rm,.hnd').forEach(e => e.classList.add('on')); u.querySelectorAll('.fl').forEach(e => { e.innerHTML = `<i>${icon('bolt', 22)}</i>` }); u.querySelector<HTMLElement>('.bt u')!.style.transform = 'scaleX(.44)' }))
  // 電池的每一種樣子都要畫到：真正讓瀏覽器卡住的就是它裡面那條電量
  ;['mid', 'lo', 'win', ''].forEach((k, i) => setTimeout(() => { const t = u.querySelector('#pwt'); if (t) t.className = k; u.querySelector('.veil')?.classList.toggle('out', k === 'lo') }, 90 + i * 130))
  return () => u.remove()
}
async function run() {
  let streamed=false, timed=false
  const dry=ink()
  const w = new World($('#c') as HTMLCanvasElement), prog = (k: number, t = '') => { $('#bar').style.width = k * 100 + '%'; performance.mark('L' + k); void t; return breathe() }
  // 暖機失去 context 也可重試。短時間內第二次失敗就停在按鈕，避免重載迴圈。
  let recover: (() => Promise<void>) | undefined
  let safe = false
  try { safe = Date.now() - Number(sessionStorage.getItem('mars-base.glLost')) < 120000 } catch {}
  if (safe) w.qi = 0
  const restart = () => {
    if (!safe) try { sessionStorage.setItem('mars-base.glLost', String(Date.now())); location.reload(); return } catch {}
    boot.className = ''
    boot.innerHTML = '<div class="ti"><button class="go">再試一次</button></div>'
    boot.querySelector('button')!.onclick = () => location.reload()
  }
  w.canvas.addEventListener('webglcontextlost', () => {
    broken = true
    if (recover) void recover()
    else restart()
  }, {once:true})
  await w.load(prog)
  // 兩款葉片留在場景快取，第一次種植、換作物時不用重新開轉檔器。
  const leaves = ['leaf.webp', 'leaf2.webp'].map(file => tex(w.scene, file))
  const g = new Game(w); void g.snd.loadVoices(); lost.f = () => { if (!g.booted) fail(Error('貼圖抓不到')) }; try { const s = JSON.parse(pref('snd') ?? 'null'); if (s) g.snd.volume(s[0], s[1], s[2] ?? 1) } catch { /* 用預設音量 */ } await g.init(prog)   // 音量先讀好：載入中就可能按下去出聲
  g.snd.prep(); await prog(.91); g.snd.start(true); await prog(.92); g.toTitle(); await prog(.95); (window as any).__game = g.debug(); const pr = new Primer(w, [() => w.front.parts(), () => g.gale.parts(), () => [...g.wonder.parts(), true], () => [...g.wonder.parts(), false], () => w.stars.primes()[0], () => w.stars.primes()[1], { ask: () => g.sites.flatMap(s => s.meshes) }]); let last = performance.now(), warm = 0, settling = 0
  // 首頁拍一張自己的基地存起來，下次一開頁（還沒載好）看到的就是它
  let snap = 1e9; g.onTitle = () => { snap = g.tview ? 50 : 1e9 }; const card = () => { snap = 1e9; if (!g.tview || g.mode !== 'title') return; const a = w.canvas, c = document.createElement('canvas'); c.width = 1100; c.height = Math.round(1100 * a.height / a.width); if (c.height > c.width) return; c.getContext('2d')!.drawImage(a, 0, 0, c.width, c.height); c.toBlob(b => { if (!b) return; const r = new FileReader(); r.onload = () => { if (!full.on) setPref('shot', r.result as string) /* 存不下就算了 */ }; r.readAsDataURL(b) }, 'image/webp', .74) }
  // 分頁藏起來時完全不畫；高刷新率的螢幕上最多一秒 60 格
  const polar = icePaint(w.scene,w.terrain.flightMaps)
  const pace = g.gov, down = (up = false) => { const q = w.qi + (up ? 1 : -1); if (q < 0 || q > 2) return false; w.qi = q; return true }, fit = () => w.fit(pace.k)
  const up = matchMedia('(orientation:portrait) and (max-width:900px)'); up.addEventListener('change', () => { if (g.booted) g.bg(up.matches,'portrait') })   // 直拿時只看得到「轉過來」，遊戲整個停住
  if (pace.eco) fit()
  const resetTime = () => { last = performance.now() }
  document.addEventListener('visibilitychange',resetTime)
  addEventListener('pageshow',resetTime)
  const loop = (n: number) => {
    if(g.booted)draw(n)
    else try { draw(n) } catch(e) { fail(e) }
  }
  const draw = (n:number) => {
    if (broken) return
    requestAnimationFrame(loop)
    if ((up.matches || g.shell || g.hud.background) && g.booted) { last = n; return }
    if (document.hidden || !pace.ready(n)) return
    if (g.booted && g.paused) { g.pausedFrame((n-last)/1000); last=n; return }
    const rest = g.booted && !pace.free && g.resting
    if (rest && n-last < 32) return
    const c0 = performance.now(), dt = (n - last) / 1000
    last = n
    if (g.advanceStart()) return
    if (warm < 16) {
      g.warm(warm)
      if (warm === 1) pr.now(() => w.dust.parts())
      if (warm > 2) pr.early(warm - 3)
    }
    w.engine.beginFrame()
    g.frame(dt)
    // 人物控制器自行查詢碰撞。車停穩且無活動拖車時，世界裡只剩靜態剛體。
    w.scene.physicsEnabled = !g.paused && !w.stage && (!g.rover.stationary || g.trip.movingBoxes)
    const probe = w.timing, split = probe ? performance.now() : 0
    if (g.flight) g.flight.scene.render()
    else w.scene.render()
    w.engine.endFrame()
    if (warm >= 17) {
      if(!timed && !g.phobos?.warming && g.mode!=='title' && !g.paused && !g.frozen && performance.getEntriesByName('mars-play').length){
        performance.measure('mars-play-to-input','mars-play')
        timed=true
      }
      if(g.mode!=='title'&&!g.paused){
        streamMaps(w.engine)
        if(!streamed){streamed=true;g.snd.allowMusic()}
      }
      const end = performance.now()
      if (!rest) pace.done(n, end - c0, down, fit)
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
    const polarReady = polar.isReady(w.rocks.casters[0],false)
    if (pr.left) { pr.tick(true); if(warm<16)pr.tick(true) }
    if(warm<16) $('#bar').style.width=(95+warm/4)+'%'
    if (warm === 16 && (!polarReady || pr.left || (!w.terrain.calm && ++settling < 120) || !w.terrain.dressed || leaves.some(t => !t.isReady()))) return
    if (++warm === 17) {
      if (!(window as any).__early) g.onTitle()
      prog(1, '到了'); dry(); boot.classList.add('off'); setTimeout(() => { if (!broken) boot.replaceChildren() }, 900)
      clearTimeout(guard); g.booted = true
      if ((window as any).__early) document.querySelector<HTMLElement>('#title .go')?.click()
    }
  }
  // 手機把遊戲放到背景時，系統可能收走顯示晶片的資源：存檔後重新載入，回來還是同一份進度
  recover = async () => {
    g.snd.pause(true)
    if (!g.booted) return restart()
    boot.className = ''
    boot.innerHTML = '<div class="ti">儲存中…</div>'
    if (await g.saveForReload()) return restart()
    boot.innerHTML = '<div class="ti">沒存到<div class="row"><button class="go">再存一次</button><button class="go sub">讀取舊進度</button></div></div>'
    boot.querySelectorAll('button').forEach((b,i) => { b.onclick = i ? restart : recover! })
  }
  requestAnimationFrame(n => { last = n; loop(n) }); addEventListener('contextmenu', e => e.preventDefault()); const cap = (window as any).Capacitor
  if (cap?.isNativePlatform?.()) { const { App } = await import('@capacitor/app'); void App.addListener('backButton', () => { if (!g.back()) void App.exitApp() }); void App.addListener('pause', () => g.bg(true)); void App.addListener('resume', () => { resetTime(); g.bg(false) }) }
}
const guard=setTimeout(()=>fail(Error('載入逾時')),90000)
run().catch(fail)
