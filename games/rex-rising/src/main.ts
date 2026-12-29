import { Game, lap, type Quality } from './game/game'
import { Missions, needs, CP_NAMES, CP_SHORT, loadSave, putSave, save } from './game/missions'
import { unsaved, sameDaily, sync, SAVE, restartStory, simulate, storageChanged, nextTrek, storyLimit } from './game/save'
import { openingModels } from './core/opening'
import { beat } from './core/net'
import { Den } from './ui/den'
import type { Op } from './game/coach'
import { GameMap } from './ui/map'
import { ICON, prime } from './ui/hud'
import { daily, today, free, AREAS, huntModels, type Spec } from './game/hunt'
import { App as CapApp } from '@capacitor/app'
import { audio } from './core/audio'
import { multiTap } from './ui/tap'
import { Pace } from './core/pace'
/** 放在入口網站的框裡 */ const FRAME = window.top !== window
const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T, U = new URLSearchParams(location.search)
// 開發用 ?cold：讓著色器快取失效，等於第一次玩的人
if (import.meta.env.DEV && U.has('cold')) { const G = WebGL2RenderingContext.prototype, f = G.shaderSource, L: number[] = ((window as any).__sh = []), k = Math.random(), lk = G.linkProgram; G.shaderSource = function (s, t) { f.call(this, s, t.replace(/void main\s*\(\s*\)\s*\{/, `float cold_${String(k).slice(2)}() { return ${k}; }\n$&`)) }; G.linkProgram = function (p) { L.push(Math.round(performance.now())); lk.call(this, p) } }
const manual = U.has('manual')
multiTap(); if (manual) simulate(); loadSave(); const touch = matchMedia('(pointer: coarse)').matches; const q0 = (U.get('q') ?? save.q ?? (touch ? 'mid' : 'high')) as Quality
const g = new Game($('#c'), ['low', 'mid', 'high'].includes(q0) ? q0 : 'mid'), m = new Missions(g); audio.vol.music = save.vm; audio.vol.sfx = save.vs; audio.vol.voice = save.vv; const den = new Den(g, m), hunts = den.hunts, map = new GameMap(g, hunts); g.hud.onTick = () => map.update()
const story = $('#story'), startButton = $('#start')
const bar = $('#load'); bar.innerHTML = Array.from({ length: 9 }, () => ICON.foot).join(''); let ready = false, started = false; /** 載入中先按下的：載好就照做 */ let want: (() => void) | null = null
const ask = (f: () => void) => { want = f; audio.unlock(); audio.play('tap', { vol: 0.6 }); document.body.classList.add('want') }
const title = $('#title'), menu = $('#menu')
/** 換場：眼前的畫面留一張，直接換過去再把它化開，不必等全黑 */
const cross = () => { g.render(); g.hud.melt(g.r.domElement) }
/** 首頁上方一句短訊；again：變成重新載入的按鈕（index.html 裡，程式沒起來也能用） */ const oops = (t: string, again = false) => (window as any).__oops(t, again)
let trip = 0, told = false
function warnSave(failed = unsaved) { if (failed && !told) { told = true; oops('無法存檔') } }
function home() { trip++; document.body.classList.remove('want'); menu.classList.remove('soon'); g.unbusy(); if (started) cross(); if (started && m.ranked && m.cp === save.cp && !save.done && !hunts.on) { save.el = Math.round(m.elapsed); void putSave().then(ok => warnSave(ok === false)) } started = false; g.paused = portalPaused; audio.setPaused(portalPaused || document.hidden || lost); menu.classList.remove('on'); title.classList.remove('off'); g.hud.show(false); g.hud.cine(false); g.hud.fade(0, 0.4); sync(); den.home(); label(); warnSave() }
function label() { const has = save.cp > 0 || save.hatched; document.body.classList.toggle('mine', has); $('#station').textContent = CP_NAMES[save.cp]; $('#again').hidden = !has; mark() }
$('#again').innerHTML = ICON.again; menu.querySelectorAll<HTMLElement>('[data-i]').forEach((e) => { e.innerHTML = ICON[e.dataset.i!] }); const primed = prime()
// 先讓按鈕變色並送出一格，再拆開離巢、切場和第一格任務。
function afterPaint(id: number, work: () => void) {
  const next = () => {
    if (!started || id !== trip) return
    if (portalPaused || document.hidden || lost || g.paused) { requestAnimationFrame(next); return }
    work()
  }
  requestAnimationFrame(next)
}
function begin(cp: number) {
  unhold()
  if (started) return
  if (!ready) return ask(() => begin(cp))
  started = true
  const id = ++trip
  const times: number[] = (window as any).__startMs = []
  document.body.classList.add('want')
  requestAnimationFrame(() => afterPaint(id, () => {
    const t = performance.now()
    g.coach.learn('start'); audio.unlock(); audio.play('tap', { vol: 0.6 })
    const opening = cp === 0 && !save.hatched
    den.leave(); title.classList.add('off')
    document.body.classList.remove('want')
    times.push(performance.now() - t)
    afterPaint(id, () => {
      const t = performance.now()
      g.input.reset()
      m.ranked = !cp || !save.done && cp === save.cp && save.el !== undefined
      m.elapsed = cp && m.ranked ? save.el! : 0
      void m.run(cp, opening)
      if (!opening) afterPaint(id, () => void g.rest())
      times.push(performance.now() - t)
    })
  }))
}
function hunt(s: Spec | null, expected = save.h.cur?.runId) {
  unhold()
  if (started) return
  if (!ready) return ask(() => hunt(s, expected))
  if (!s) { sync(); if (!expected || save.h.cur?.runId !== expected) return home() }
  started = true; g.coach.learn('start'); den.leave(true); audio.unlock(); title.classList.add('off'); g.input.reset()
  void full(() => { cross(); if (s) void hunts.start(s, 0, undefined, expected ?? null); else if (!hunts.resume(expected)) home(); void g.rest() }, huntModels(s ?? save.h.cur!.s))
}
/** 還有恐龍沒下載完就先亮腳印等一下；中途回巢就作罷 */
async function full(f: () => void, models?: readonly string[]) {
  const w = g.arrive(models), id = trip
  if (!w) return f()
  menu.classList.add('soon')
  let failed = false
  try { await w } catch (e) { console.error(e); failed = true }
  afterPaint(id, () => { menu.classList.remove('soon'); if (failed) fail(); else f() })
}
const fail = m.onFail = () => { home(); oops('↻ 再試一次', true) }
hunts.onDone = reason => { home(); if (reason) oops(reason) }
m.onEnd = () => home(); den.wait = (f) => { if (ready) return false; ask(f); return true }; den.onHunt = s => {
  const cur = save.h.cur
  if (!s || !cur) return hunt(s)
  if (sameDaily(s,cur.s)) return hunt(null)
  // 用原有的確認鈕，讓玩家能取消替換未完成的旅程。
  confirmAction(ICON.again + ICON.claw, () => hunt(s,cur.runId))
}; den.onStory = (cp) => { if (cp >= 0) begin(cp); else { const c = $('#story'); c.innerHTML = ''; CP_NAMES.slice(0, (save.done ? Math.max(storyLimit(), save.cp) : save.cp) + 1).forEach((n, i) => { const b = document.createElement('button'); b.textContent = (CP_SHORT[i] ?? n) + (i >= 16 ? '★'.repeat(save.tut?.[(i >= 21 ? 'watch:' : i === 20 ? 'march:' : i >= 18 ? 'bay:' : 'crown:') + i] ?? 0) : ''); const here = i === (nextTrek() ?? save.cp); if (here) { b.setAttribute('aria-current', 'step'); b.textContent = '▶ ' + b.textContent } b.setAttribute('aria-label', here ? n + '，目前位置' : n); b.onclick = () => { c.classList.remove('on'); begin(i) }; c.append(b) }); const x = document.createElement('button'); x.innerHTML = ICON.close; x.setAttribute('aria-label', '關閉'); x.className = 'x'; x.onclick = () => c.classList.remove('on'); c.append(x); c.classList.add('on') } }
function pause(on: boolean) { if (!started || lost && !on || g.paused === on || portalPaused && !on) return; unhold(); g.paused = on; menu.classList.toggle('on', on); g.coach.flash(null); audio.setPaused(on); g.input.reset(); if (on) { (document.querySelector('#vm') as HTMLInputElement).value = String(audio.vol.music); (document.querySelector('#vs') as HTMLInputElement).value = String(audio.vol.sfx); (document.querySelector('#vv') as HTMLInputElement).value = String(audio.vol.voice) } else { last = performance.now(); g.hud.peek() } }
let mapReady = false
function openMap(on: boolean) { if (on) { if (!started || g.paused || !g.playing) return; g.paused = true; if (!mapReady) { map.bake(); mapReady = true } g.coach.learn('map'); g.coach.hand.hide(); audio.setPaused(true); g.input.reset(); audio.play('tap', { vol: 0.5 }); map.show() } else if (map.open) { map.hide(); g.paused = false; audio.setPaused(false); g.input.reset(); last = performance.now(); g.hud.peek() } }
/** 首頁最該按的那一顆：第一次玩會有手指點著它 */
g.coach.home = () => !$('#confirm').hidden || started || g.paused || story.classList.contains('on') || document.body.classList.contains('busy') ? null : den.open ? (den.view === 'home' && den.first && document.querySelector<HTMLElement>(`#den [data-d="${den.first}"]`)) || document.querySelector<HTMLElement>('#den .big') : startButton
/** 暫停頁的「？」：停在原地，把這個年紀會用的操作一個一個在真正的位置上示範；點一下換下一個、叉叉或返回鍵收掉，放完回到暫停頁。學過的紀錄留著，回去玩時把現在該做的那一招再示範一次 */
const demo = document.createElement('div'); demo.id = 'demo'; demo.innerHTML = `<p></p><button aria-label="關閉">${ICON.close}</button>`; document.body.append(demo); let di = -1, dt_ = 0, wasCine = false, L: Op[] = []
const drawLesson = () => { g.hud.joy(null); if (L[di] === 'look') { const [x, y] = g.hud.base; g.hud.joy({ x, y, dx: 0, dy: -0.85 }) } g.coach.demo(L[di]); }
const lesson = () => { clearTimeout(dt_); if (++di >= L.length || !started) return undemo(); demo.firstElementChild!.innerHTML = L.map((_, i) => `<i class="${i === di ? 'on' : ''}"></i>`).join(''); drawLesson(); dt_ = window.setTimeout(lesson, 6000) }
const undemo = () => { if (di < 0) return; clearTimeout(dt_); di = -1; document.body.classList.remove('demo'); g.hud.joy(null); g.hud.cine(wasCine); g.coach.reset(false); if (started && g.paused) menu.classList.add('on') }
/** 切出去或外層暫停時，示範停在這一頁 */ const doze = (on: boolean) => { if (di < 0) return; clearTimeout(dt_); if (!on) dt_ = window.setTimeout(lesson, 6000) }
const replay = () => { unhold(); L = g.coach.lessons(); g.coach.urge(5, true); wasCine = g.hud.inCine; g.hud.cine(false); menu.classList.remove('on'); document.body.classList.add('demo'); di = -1; lesson() }; demo.addEventListener('click', (e) => { audio.play('tap', { vol: 0.5 }); if ((e.target as HTMLElement).closest('button')) undemo(); else lesson() })

map.onClose = () => openMap(false)
/** 畫質放在暫停頁：點一下換一檔，葉子越多越精緻 */
const QS: Quality[] = ['low', 'mid', 'high'], QN = ['流暢', '標準', '精緻'], ql = $('#ql'); const mark = () => { const i = QS.indexOf(g.quality); ql.innerHTML = ICON[`leaf${i + 1}`]; ql.setAttribute('aria-label', `畫質：${QN[i]}`) }
ql.onclick = () => { g.setQuality(QS[(QS.indexOf(g.quality) + 1) % 3]); save.q = g.quality; putSave(); audio.play('tap', { vol: 0.5 }); mark() }
const confirmBox = $('#confirm')
let pending: (() => void) | null = null
$('#start').onclick = () => begin(save.cp);
/** 程式還沒載完就先按了開始：網頁先記著，這裡接手 */ if (document.body.dataset.tap) { if (!den.open) begin(save.cp); else den.act(den.first ?? 'today') }
g.hud.onPause = g.input.onPause = () => pending ? unhold() : di >= 0 ? undemo() : map.open ? openMap(false) : pause(!g.paused)
const act = (a?: string) => { if (a === 'retry') { pause(false); if (menu.classList.contains('soon')) return; /* 恐龍還在下載：這一趟本來就要從頭開始，不能先跑去故事 */ if (hunts.on) m.redo?.(); else void m.run(m.cp) } if (a === 'home') home() }

function unhold() { pending = null; confirmBox.hidden = true }
function confirmAction(icon: string, f: () => void) {
  if (portalPaused || document.hidden) return
  pending = f; confirmBox.firstElementChild!.innerHTML = icon; confirmBox.hidden = false
  g.coach.hand.hide()
}
$('#no').onclick = unhold
$('#yes').onclick = () => {
  const f = pending; unhold()
  if (!portalPaused && !document.hidden) f?.()
}
addEventListener('blur', unhold)
$('#again').onclick = () => {
  const rv = save.rv
  confirmAction(ICON.again, () => {
    if (started || den.open || rv !== save.rv) return
    void restartStory(() => !started && !portalPaused && !document.hidden && !den.open && !$('#again').hidden).then(ok => {
      if (ok) begin(0); else if (!started && !portalPaused) home()
    })
  })
}
const house = '<svg viewBox="0 0 40 40" stroke="currentColor" fill="none" stroke-width="3"><path d="M4 19 20 5 36 19M9 15v19h22V15M17 34V23h6v11"/></svg>'
if (window.parent !== window) for (const b of [$('#portalMenu'),$('#portalTitle')]) {
  b.hidden = false; b.innerHTML = house
  b.onclick = () => window.parent.postMessage({type:'portal-home'},location.origin)
}
const prefs = () => {
  g.input.leftHand = !!save.leftHand; g.hud.swap(!!save.leftHand)
  $('#swap').classList.toggle('on',!!save.leftHand)
  $('#assist').classList.toggle('on',!save.precise)
  $('#assist').setAttribute('aria-pressed',String(!save.precise))
  $('#swap').setAttribute('aria-pressed',String(!!save.leftHand))
}
prefs()
$('#swap').onclick = () => { save.leftHand = !save.leftHand; prefs(); g.coach.reset(false); putSave() }
$('#assist').onclick = () => { save.precise = !save.precise; prefs(); putSave() }
$('#mapButton').innerHTML = ICON.eye
$('#mapButton').onclick = () => { if (g.playing && !portalPaused) { pause(false); openMap(true) } }
menu.addEventListener('click', e => {
  if (e.target === menu) return pause(false)
  const a = (e.target as HTMLElement).closest('button')?.dataset.a
  if (a === 'resume') pause(false)
  if (a === 'help') replay()
  if (a === 'home' || a === 'retry' && !menu.classList.contains('soon'))
    confirmAction(a === 'home' ? ICON.nest : ICON.again, () => act(a))
})
for (const [id, k] of [['#vm', 'music'], ['#vs', 'sfx'], ['#vv', 'voice']] as const) $(id).addEventListener('input', (e) => { const v = Number((e.target as HTMLInputElement).value); audio.vol[k] = v; audio.levels(); if (k === 'music') save.vm = v; else if (k === 'sfx') save.vs = v; else save.vv = v; putSave() })
addEventListener('pointerdown', () => audio.unlock(), { passive: true }); let last = performance.now(), lost = false, turned = false; const turn = () => {
  const up = innerWidth <= 700 && innerHeight > innerWidth
  if (up && map.open) { map.hide(); g.paused = false }
  if (started && up && (!g.paused || held)) {
    unhold(); turned = true; g.paused = true; audio.setPaused(true); g.input.reset()
  } else if (!up && turned) {
    turned = false
    if (portalPaused || document.hidden) { held = true; return }
    held = g.paused = false; audio.setPaused(lost); last = performance.now()
  }
}
addEventListener('resize', () => { if (ready) g.resize(); turn(); if (di >= 0) drawLesson() })
/** 離開畫面（切出去、來電、分割視窗失去焦點）：開著地圖就先收掉它和它的倒數，停在暫停頁 */ const away = () => { unhold(); doze(true); if (map.open) { map.hide(); g.paused = false } if (started) pause(true); audio.setPaused(true); g.input.reset() }, back = () => { if (portalPaused) return; if (held) portal(false); doze(false); last = performance.now(); if (!document.hidden && !g.paused && !lost) audio.setPaused(false) }
/** 入口網站的選單、重看怎麼玩、直拿手機：外層假裝切到背景並送訊息。停住但不跳自己的暫停選單，回來直接接著玩；玩家自己按的暫停不幫忙恢復 */
let held = false, portalPaused = false; const faked = () => FRAME && Object.prototype.hasOwnProperty.call(document, 'hidden')
const portal = (on: boolean) => { portalPaused = on; unhold(); doze(on); if (on) { if (map.open) { map.hide(); g.paused = false } if (g.paused) return; held = g.paused = true; g.coach.flash(null); audio.setPaused(true); g.input.reset() } else if (held && !turned && !document.hidden) { held = g.paused = false; if (!lost) audio.setPaused(false); g.input.reset(); last = performance.now() } }
/* 另一個分頁也開著這一款：停在首頁的這一頁跟上那邊的進度 */ addEventListener('storage', (e) => { storageChanged(e); if ((e.key === SAVE || e.key === null || e.key === SAVE + '-b' || e.key === SAVE + '-daily') && ready && !started) { unhold(); if (sync()) { den.home(); label() } } })
addEventListener('message', (e) => { if (FRAME && e.origin === location.origin && e.source === parent && e.data?.type === 'portal-pause') portal(!!e.data.paused) })
if (!FRAME) { addEventListener('blur', away); addEventListener('focus', back) }
document.addEventListener('visibilitychange', () => document.hidden ? faked() ? portal(true) : away() : back()); CapApp.addListener('pause', away).catch(() => {}); CapApp.addListener('resume', back).catch(() => {})
/** Android 返回鍵 */ const onBack = () => { if (portalPaused) return; if (pending) unhold(); else if (di >= 0) undemo(); else if (map.open) openMap(false); else if (started) pause(!menu.classList.contains('on')); /* 暫停時再按就回遊戲：要離開得確認回巢 */ else if (document.querySelector('#story.on')) document.querySelector('#story')!.classList.remove('on'); else if (den.view !== 'home') den.home(); else void CapApp.exitApp() }; CapApp.addListener('backButton', onBack).catch(() => {})
/* 在入口網站的框裡不自己鎖方向、不自己進全螢幕，由外層處理 */ if (!FRAME && 'orientation' in screen) (screen.orientation as any).lock?.('landscape')?.catch?.(() => {})
let fps = 60
/** 出圖節奏：上限 60、先降解析度再降一檔畫質、還是撐不住就穩定 30。?uncap=1 全部關掉（量餘裕用） */
const pace = new Pace(); pace.off = U.has('uncap'); pace.onRes = (k) => g.setRes(k); pace.onLow = () => { const n = g.quality === 'high' ? 'mid' : g.quality === 'mid' ? 'low' : null; if (n) { g.setQuality(n); save.q = n; putSave(); mark() } return !!n }
/** 省電：30 格、解析度低一點，手機不燙 */
const eco = $('#eco'), ecoOn = (on: boolean) => { pace.setEco(on); eco.classList.toggle('on', on); eco.setAttribute('aria-pressed', String(on)) }; eco.innerHTML = ICON.eco; eco.onclick = () => { save.eco = !save.eco; putSave(); audio.play('tap', { vol: 0.5 }); ecoOn(!!save.eco) }; if (save.eco) ecoOn(true)
let entered = false
function frame(t: number) { requestAnimationFrame(frame); if (!ready || manual || document.hidden || lost || portalPaused) return; if (g.paused) { last = t; pace.reset(); return } if (!started && !pace.off && t-last < 1000/30-.5) return
  if (started && !pace.go(t)) return; const dt = (t - last) / 1000, w0 = performance.now(); last = t; if (dt <= 0) return
  const storyTime = started && g.playing && !hunts.on && !g.cine
  if (!entered && storyTime && !g.lock) { entered = true; void g.rest() }
  let advanced: boolean
  if (g.ff) {
    const s = Math.min(dt * 2, 0.045)
    g.sub = true; advanced = g.update(s); g.sub = false
    if (advanced && g.ff) g.update(s)
  } else advanced = g.update(dt)
  if (!advanced) { if (g.redraw) g.render(); return }
  if (storyTime) m.elapsed += Math.min(dt, 0.05)
  g.render(); fps += (1 / Math.max(dt, 0.001) - fps) * 0.05; if (started && g.calm > 1) pace.fed(dt * 1000, performance.now() - w0); else pace.reset() }
/** 首頁載完的第一格先拍下來，下次載入就鋪這張：姿勢和真畫面的第一格一樣，淡接時不會疊影 */
let first: HTMLCanvasElement | null = null
function snap() { const w = 128, h = Math.round(w * innerHeight / innerWidth); first = document.createElement('canvas'); first.width = w; first.height = h; first.getContext('2d')!.drawImage($('#c') as HTMLCanvasElement, 0, 0, w, h) }
function keep() { try { if (first && !manual) localStorage.setItem('rex-rising-bg', first.toDataURL('image/webp', 0.5)) } catch { /* 存不下就用內建那張 */ } first = null }
label(); den.draw(); const T0 = performance.now(); g.load((f) => { beat(); [...bar.children].forEach((e, i) => e.classList.toggle('on', f >= (i + 0.5) / 9)) }, manual ? undefined : den.open ? ['rex_adult', 'rex_baby', 'rex_juv'] : save.cp > 2 ? ['rex_adult', 'rex_juv', 'rex_baby'] : openingModels).then(() => { if (lost) return; ready = true; den.home(); lap('首頁'); g.update(1 / 60); g.render(); if (den.open || save.hatched) snap(); lap('第一格'); label(); document.body.classList.add('ready'); $('#oops').hidden = true; primed(); last = performance.now(); (window as any).__loadMs = Math.round(last - T0); document.body.classList.remove('want'); if (want) { const f = want; want = null; f() } if (manual || den.open || save.hatched) void g.rest(); setTimeout(keep, 2500) }).catch((e) => { console.error(e); document.body.classList.remove('want'); oops('↻ 再試一次', true) })
// 系統回收顯示資源時，天空與遠樹的烘焙圖會不見：先停下來（看不到畫面不能繼續挨打），拿回來就重新載入，進度已存檔
$('#c').addEventListener('webglcontextlost', e => {
  e.preventDefault(); lost = true; away()
  oops('↻ 再試一次', true)
})
$('#c').addEventListener('webglcontextrestored', () => location.reload())
requestAnimationFrame(frame)
/** 除錯入口：__game.jump(6) 跳關、__game.stats() 讀統計、__game.step(秒) 手動推進 */
// 暴露可搬動角色、切關或改進度的物件時，先隔離這一頁。stats、ready、pace 仍可單獨讀取。
;(window as any).__game = { cps: CP_NAMES.length, get g() { simulate(); return g }, get m() { simulate(); return m }, get audio() { simulate(); return audio }, get save() { simulate(); return save }, get den() { simulate(); return den }, get hunts() { simulate(); return hunts }, get map() { simulate(); return map },
  get pace() { const { lv, half, eco, off, target, res } = pace; return Object.freeze({ lv, half, eco, off, target, res }) },
  openMap(on: boolean) { simulate(); openMap(on) }, daily, today() { simulate(); return today() }, free, get AREAS() { simulate(); return AREAS },
  watch(cp: 21 | 22 = 21, scene: 'start' | 'pack' | 'tree' | 'final' | 'vista' = 'start') {
    simulate()
    const step = scene === 'start' ? 0 : scene === 'pack' ? 4 : scene === 'tree' ? 2 : cp === 21 ? 8 : 11
    save.watch = { [cp]: { step, clean: step, skips: 0 } }
    this.jump(cp, scene === 'vista')
  },
  march(scene: 'start' | 'log' | 'rock' | 'bridge' | 'vista' = 'start') {
    simulate()
    const step = { start: 0, log: 2, rock: 4, bridge: 6, vista: 6 }[scene]
    save.march = { step, clean: Math.max(0, step / 2 - 1), skips: 0 }
    this.jump(20, scene === 'vista')
  },
  bay(scene: 'fish' | 'turn' | 'duel' = 'fish') {
    simulate()
    const cp = scene === 'fish' ? 18 : 19
    ;(save.bay ??= {})[cp] = { step: scene === 'duel' ? 9 : 0, clean: 0, skips: 0 }
    this.jump(cp)
  },
  crown(scene: 'prey' | 'herd' | 'leader' | 'ridge' = 'prey') {
    simulate()
    const cp = scene === 'prey' ? 16 : 17
    ;(save.crown ??= {})[cp] = { step: scene === 'ridge' ? 13 : scene === 'leader' ? 5 : 0, clean: 0, skips: 0 }
    this.jump(cp)
  },
  hunt(s: Spec, seg = 0) { simulate(); trip++; document.body.classList.remove('want'); started = true; den.leave(true); title.classList.add('off'); g.input.reset(); void full(() => void hunts.start(s, seg), huntModels(s)) }, get ready() { return ready }, jump(cp: number, vista = false) { simulate(); trip++; document.body.classList.remove('want'); started = true; hunts.stop(); den.leave(); title.classList.add('off'); g.input.reset(); void full(() => { void m.run(cp); if (vista) { g.march?.showVista(); g.watch?.showVista() } }, cp === 21 || cp === 22 ? needs(cp) : undefined) }, step(s: number, dt = 1 / 30) { simulate(); for (let t = 0; t < s; t += dt) g.update(dt); g.render() }, async run(s: number, dt = 1 / 30, f?: () => void) { simulate(); for (let t = 0; t < s; t += dt) { f?.(); g.update(dt); await Promise.resolve(); await Promise.resolve(); await Promise.resolve() } g.render() }, set(k: Record<string, any>) { simulate(); Object.assign(g, k) }, pause(on: boolean) { simulate(); pause(on) }, home() { simulate(); home() }, begin(cp: number) { simulate(); begin(cp) }, onBack() { simulate(); onBack() },
  /** 三角形明細（除錯） */
  tris() { const o: [string, number][] = []; g.scene.traverseVisible((x: any) => { if (!x.isMesh) return; const t = (x.geometry.index ? x.geometry.index.count : x.geometry.attributes.position.count) / 3 * (x.isInstancedMesh ? x.count : x.geometry.instanceCount ?? 1); if (t > 1500) o.push([`${x.name || x.parent?.name || x.type}${x.castShadow ? '*' : ''} n${x.isInstancedMesh ? x.count : x.geometry.instanceCount ?? 1}`, Math.round(t)]) }); return o.sort((a, b) => b[1] - a[1]).slice(0, 22).map((v) => v.join(':')).join(' | ') },
  stats() { let tex = 0; const seen = new Set<any>(); g.scene.traverse((o: any) => { for (const mt of [o.material].flat().filter(Boolean)) for (const v of [...Object.values(mt), ...Object.values(mt.uniforms ?? {}).map((u: any) => u?.value)] as any[]) if (v?.isTexture && !seen.has(v)) { seen.add(v); const i = v.image; if (v.isCompressedTexture) { tex += v.userData.bytes ?? 0; continue } if (i) tex += (i.width ?? 0) * (i.height ?? 0) * (i.depth ?? 1) * 4 * (v.generateMipmaps ? 1.33 : 1) } }); return { ...g.frame, fps: Math.round(fps), quality: g.quality, res: pace.res, half: pace.half, texMB: +(tex / 1048576).toFixed(1), geos: g.r.info.memory.geometries, texs: g.r.info.memory.textures, actors: g.actors.length, cp: m.cp, stage: g.stage, hp: g.hp } } }
