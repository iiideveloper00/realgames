import { REC } from './core/baked'
import * as THREE from 'three'
import { App as CapApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { clamp, hyp } from './core/math'
import { VIEW } from './core/view'
import { GameAudio } from './core/audio'
import { Controls } from './core/input'
import type { I } from './ui/icons'
import { Guidance, playButton, resultButtons } from './ui/guidance'
import { Hud } from './ui/hud'
import { Sim } from './game/sim'
import { DAILY, FREE, HOMES, MISSIONS } from './game/missions'
import { Plan, SKY_NAME, planFor } from './game/daily'
import { FEATHERS, KEY, LAB, LEGACY, NAMES, SEASON_NAME, TRAITS, YEAR, collect, dayOf, grow, life, nextFeather, parseSave, pickSave, usableSlot } from './game/save'
import { featherImage } from './birds/coat'
import { texMB } from './core/ktx'
import { RIM, Stage, TIERS } from './world/stage'
import { frame, longest, slice } from './core/slice'
import { MOODS, SeasonK, current } from './world/atmos'
import { forestAt, heightAt, place, surfaceAt, topAt } from './world/terrain'
import { inCity } from './world/towers'
import { GameMap, type MapState, type Pin } from './ui/map'
import { Pace } from './core/pace'
import { after, clock, wait } from './core/clock'
import { QUARRY, nestPos } from './game/ai'

/** 另一個分頁剛存過檔：這一頁手上的進度是舊的，不再寫回去；回到這一頁時重新載入 */
let stale = false, readFailed = false
/** 測試入口（window.__game）一被碰到，這一頁就再也不寫玩家的進度；網址加 ?lab=1 則從頭到尾用另一份存檔 */
const LABS = /[?&]lab=1/.test(location.search), SLOT = LABS ? LAB : KEY; let lab = false
const HOME = 'falcon-sky-home', read = (k: string) => {
  if (k === SLOT) readFailed = false
  try { return localStorage.getItem(k) } catch { if (k === SLOT) readFailed = true; return null }
}
let last = read(SLOT)
const blocked = readFailed || !usableSlot(last)
const previous = blocked ? read(SLOT + '-prev') : last
const safe = usableSlot(previous) ? previous : null
const raw = LABS ? safe : pickSave(safe, read(LEGACY))
const warning = (on: boolean) => document.body.classList.toggle('unsaved', on)
const store = () => {
  if (stale || lab && !LABS) return
  const c = read(SLOT)
  if (blocked || readFailed) { warning(true); return }
  if (c !== last) { stale = true; if (document.hasFocus()) location.reload(); return }
  const d = JSON.stringify(save)
  if (d === last) { warning(false); return }
  try {
    try { localStorage.setItem(SLOT, d) } catch {
      if (LABS) throw Error()
      localStorage.removeItem(HOME); localStorage.removeItem(HOME + '-k')
      localStorage.setItem(SLOT, d)
    }
    const old = last
    last = d
    warning(false)
    // 備份失敗不能阻止主槽存檔。只保留一份已核對過的前次內容。
    if (old) try { localStorage.setItem(SLOT + '-prev', old) } catch {}
  } catch { warning(true) }
}
addEventListener('storage', e => { if (e.key === SLOT && e.newValue) { stale = true; if (document.hasFocus()) location.reload() } }); addEventListener('focus', () => { if (stale) location.reload() }); addEventListener('blur', () => { hud.dropHold(); if (!framed && ready && !document.hidden) sleep() })
const save = parseSave(raw), hud = new Hud(), audio = new GameAudio(), stage = new Stage(document.getElementById('c') as HTMLCanvasElement), ctl = new Controls(hud.pad, hud.stick, hud.knob, hud.tuck, hud.brake)
const guidance = new Guidance(hud)
function tap(target: boolean) {
  if (!ready || tall.matches || busy || paused || halt || !ctl.enabled || sim.phase !== 'fly') return
  sim.cruise!.tap(target)
  vib(12)
  events()
}
hud.tuck.addEventListener('pointerdown', () => tap(false))
hud.tuck.addEventListener('click', e => { if (!e.detail) tap(false) })
document.addEventListener('pointerdown', e => {
  if (!ctl.enabled || tall.matches || paused || halt || busy || (e.target as Element).closest('button, #panel')) return
  if (guidance.hit(e.clientX, e.clientY)) tap(true)
  else if (!hud.pad.contains(e.target as Node)) sim.cruise?.mistake()
})
const mobile = matchMedia('(pointer: coarse)').matches || Capacitor.isNativePlatform()
let sim: Sim, paused = false, ready = false, busy = false, bot = false, manual = false, now = () => new Date()
/** 畫質檔位與省電：自動時從上次穩定的那一級開始 */
const NIGHT = /^(dusk|night|gold)$/
const PK = 'falcon-sky-pace', pace = new Pace((t, k) => { stage.setTier(t, k); still = 0; try { if (!lab && !LABS && save.quality < 0 && !save.eco) localStorage.setItem(PK, t + ',' + k) } catch { } })
const t0 = () => save.quality >= 0 ? save.quality : mobile ? 1 : 2, paceUp = () => pace.start(t0(), save.quality < 0, save.eco)
let still = 0
const applyOpt = () => { audio.volume(save.music * save.vol, save.sfx * save.vol); if (ctl.swap !== !!save.cnt.swap) ctl.release(true); ctl.swap = !!save.cnt.swap; document.body.classList.toggle('swap', ctl.swap) }
hud.click = () => { audio.start(); audio.tick() }
for (const n of ['pointerdown', 'pointerup']) addEventListener(n, () => { if (clock.run()) audio.start() }, { capture: true })   // 有些手機放開手指才准出聲

// ---------- 流程 ----------
let fq: Promise<void> = Promise.resolve()
/** 暗一下再換場；連續要求時排隊，不會漏掉任何一次 */
function fade(f: () => void | Promise<void>, again?: () => void) { return fq = fq.then(async () => { busy = true; const cold = hud.cover; if (cold) { hud.bye(); await wait(0) } else { stage.dimTo = again ? .38 : 1; hud.bye(); await wait(again ? 100 : 330); stage.dim = stage.dimTo } try { await f() } catch (e) { console.error(e); lost(again ?? (() => location.reload())) } finally { stage.hurry = false; if (!cold) await wait(70); stage.dimTo = 0; busy = false; if (pauseAfterLoad) { pauseAfterLoad = false; pause() } } }) }
/** 回首頁；另一邊的世界載不到時，可以再試，或先回到手上這一邊的首頁 */
const goHome = () => void fade(toTitle, goHome)
/** 換關時東西沒載到（多半是斷線）：留在這裡，可以再試或回首頁 */
function lost(again: () => void) { ctl.enabled = false; hud.show(false); hud.result({ ok: false, title: '沒有連上', btns: [{ t: '再試一次', main: true, icon: 'retry', go: again }, { t: '回標題', icon: 'home', go: () => void fade(async () => { try { await toTitle() } catch (e) { console.error(e); title() } }) }] }) }
const TITLE_SKY: Record<SeasonK, string> = { spring: 'day', summer: 'day', autumn: 'warm', winter: 'clear' }
const flown = () => save.mission >= 2
/** 每一章一個圖：熱氣流、俯衝、暴風、金鵰、樹冠、河口、伴侶、大群 */
const CH_ICON = ['thermal', 'tuck', 'storm', 'eagle', 'tree', 'wave', 'mate', 'swarm', 'kettle', 'reed', 'city', 'light', 'quill', 'clock', 'wave', 'storm', 'prey', 'mate', 'beacon', 'balloon', 'chicks']
/** 首頁在哪一邊：遷徙那一季在南方，走完以後就看你最後飛在哪裡 */
const where = () => { const n = save.mission; return n < MISSIONS.length ? MISSIONS[n].place ?? 0 : save.cnt.south ?? 0 }
const SOUTH_SKY = ['sail', 'glow', 'gold', 'night', 'dawn'], showOf = () => save.mission < MISSIONS.length ? clamp(save.mission - 8, 0, 3) : 4
/** 守巢開場：先看巢和孩子幾秒，再回到飛行 */
let intro = 0
/** 首頁的巢：帶過獵物回家以後才看得到。章節裡孩子跟著故事長大，之後跟著成長點數 */
function homeOf() { if (!save.prey && !save.mission) return { look: 1, k: .1 }; const m = save.mission, L = sim.life; return m < 4 ? { look: MISSIONS[m].look!, k: clamp([.1, .5, .3, .5][m] + save.prey * .08) } : { look: L.look, k: L.k } }
/** 巢裡的羽毛：先放收藏到的，再放平常帶回來的 */
function plumesOf() {
  const owned = (from: number, to?: number) => FEATHERS.slice(from, to).filter((_, i) => save.fe >> (from + i) & 1)
  const L = [...owned(18), ...owned(0, 18)].map(f => ({ kind: f.kind, cell: f.cell }))
  for (const k of ['pigeon', 'duck', 'snipe', 'starling'] as const) for (let n = 0; n < Math.min((save.cnt[k] ?? 0) * 2, 6) && L.length < 18; n++) L.push({ kind: k, cell: [1, 3, 5][n % 3] })
  return L
}
/** 首頁的巢拍一張小圖留著，下次開頁一開始就看得到自己的家 */
let shotT = 0
function homeShot() {
  if (lab || LABS) return
  const key = JSON.stringify([place ? stage.showK : stage.home, save.fe, save.prey, sim.life.s]); try { if (localStorage.getItem(HOME + '-k') === key) return } catch { return }
  const c = document.createElement('canvas'), r = stage.r.domElement; c.width = 896; c.height = Math.round(896 * r.height / r.width); c.getContext('2d')!.drawImage(r, 0, 0, c.width, c.height)
  c.toBlob(b => { if (!b || b.size > 260e3) return; const f = new FileReader(); f.onload = () => { if (lab) return; try { localStorage.setItem(HOME, f.result as string); localStorage.setItem(HOME + '-k', key) } catch { } }; f.readAsDataURL(b) }, 'image/webp', .74)
}
function toTitle(): void | Promise<void> { const w = where(); if (w !== place) return stage.goto(w).then(title); title() }
function title() {
  stage.closeSea(); sim.sea = null; sim.airCatch = null
  if (sim.cruise) { sim.cruise.storm = undefined; sim.cruise.festival = undefined }
  hud.clearFlight(); traceEnd = traceFrame = 0
  paused = reveal = false; intro = 0; const L = sim.life, story = !flown(), S = place === 1; sim.phase = 'title'; sim.south = S; stage.view = 'title'; stage.company = !story && L.i === 4 ? 1 : !story && L.i === 5 ? 2 : 0; if (save.mission) map.land(); shotT = 1.6
  if (S) { stage.setHome(null); stage.showK = showOf(); stage.resetShow(); stage.mood(SOUTH_SKY[stage.showK], 'autumn'); const h = MISSIONS[Math.min(save.mission, 11)].home ?? HOMES.light; sim.nest.set(h.p[0], h.p[1], h.p[2]) } else { sim.nest.copy(nestPos()); stage.setHome(homeOf()); void stage.feathers(plumesOf()); stage.resetShow(); stage.mood(TITLE_SKY[L.s], story ? 'spring' : L.s) }
  hud.show(false); hud.clearCaption(); ctl.enabled = false; ctl.release(true); if (save.mission) audio.play(S ? 'south' : 'home')
  const next = Math.min(save.mission, MISSIONS.length), end = next >= MISSIONS.length, plan = flown() ? today() : null, done = plan && save.today.k === plan.key && save.today.bits
  const daily = plan ? { t: '今日飛行', icon: TASK_ICON[plan.a] as keyof typeof I, days: save.days, done: !!done, go: goDaily } : null, chapter = playButton(next, start)
  const fly = (s: boolean) => () => { sim.south = s; start(FREE, true) }, free = !save.done ? [] : save.mission < 9 ? [{ t: '自由翱翔', icon: 'wLong' as const, go: fly(false) }] : [{ t: '海崖自由翱翔', icon: 'nest' as const, go: fly(false) }, { t: '南方自由翱翔', icon: 'city' as const, go: fly(true) }]
  if (!lab && !LABS) try { localStorage.setItem('falcon-sky-sky', story ? 'spring' : L.s) } catch { }
  hud.title({
    festival: save.cnt?.festival, fresh: !save.mission && !save.at && !save.prey, main: end ? { ...daily!, t: '玩' } : chapter, more: [...(end || !daily ? [] : [daily]), ...free], page: Math.min(next, MISSIONS.length - 1) >> 2, settings: () => options(toTitle), map: openMap,
    missions: MISSIONS.map((m, i) => ({ n: m.name, icon: CH_ICON[i], open: i <= save.mission, cur: i === next, bits: save.stars[i] ?? 0, at: i === next && save.at?.i === i ? [save.at.s, save.at.n] as [number, number] : undefined, go: () => start(i, i === next) })),
    life: flown() ? { name: L.name, k: L.all, go: family } : null,
  })
}
/** 今天這一局；季節以今天第一次打開時的家族為準，飛完也不會中途換題目 */
function today(): Plan { const p = planFor(now(), save.pts); if (save.today.k !== p.key) { dayOf(save, p.key); store() } return planFor(now(), save.today.p ?? save.pts, save.today.n, save.today.m ?? 0) }
function goDaily() { sim.plan = null; start(DAILY, true) }
/** 首頁的每日任務圖示 */
const TASK_ICON: Record<Plan['a'], string> = { festival:'balloon', beacon:'beacon', talon: 'prey', edge: 'wave', pigeon: 'flock', duck: 'wave', snipe: 'flock', chase: 'tree', murmur: 'swarm', pair: 'mate', teach: 'family', eagle: 'eagle', strait: 'kettle', marsh: 'reed', tower: 'city' }
function family() {
  const L = sim.life; hud.show(false)
  hud.family({ year: L.year, k: L.all, names: save.fam.slice(-9).map(f => NAMES[f.n % NAMES.length]), feathers: FEATHERS.map((f, i) => ({ c: featherImage(f.kind, f.cell), n: f.name, how: f.how, icon: f.icon, h: f.have(save), have: !!(save.fe >> i & 1) })), next: nextFeather(save)?.i ?? -1, stats: [['day', `${save.days}`, '飛行的日子'], ['prey', `${save.prey}`, '帶回巢的獵物'], ['tuck', `${Math.round(save.best)}`, '最快俯衝時速'], ['quill', `${save.top}`, '最高得分']],
    traits: save.done ? TRAITS.map(t => ({ n: t.name, s: t.sub, icon: t.icon, up: t.up, dn: t.dn })) : null, trait: save.trait, pick: i => { save.trait = i; store() }, back: toTitle })
}
/** on：接著上次做到的那一步 */
function start(i: number, on = false, gate?: number) {
  if (trace) performance.mark('falcon:start')
  void fade(async () => {
    hud.clearFlight()
    if (i === DAILY && !sim.plan) sim.plan = today()
    if (trace) performance.mark('falcon:loading')
    hud.hidePanel(); await frame(); stage.hurry = true
    const m = sim.missionOf(i), light = i === 0 || i === 13 || !!m.sea || !!m.festival
    const birds = m.festival ? stage.kin() : light ? stage.warmFlight() : stage.more()
    if (i) void audio.prime(light).catch(e => console.warn(e))
    await birds
    const L = sim.life, S = m.place ?? 0
    if (S) { await stage.kin(); stage.spot = m.home ?? stage.spot }
    await stage.goto(S); stage.hurry = false
    if (!i) audio.play(null)
    if (trace) performance.mark('falcon:submitted')
    await stage.finishWarmup()
    await frame()
    if ((save.cnt.south ?? 0) !== S) save.cnt.south = S
    if (i) map.land(); stage.mood(i === FREE ? TITLE_SKY[L.s] : m.mood, i === FREE ? L.s : m.season)
    if (m.wind) current.wind = m.wind; else current.wind = current.storm > .5 ? 6 : 5
    await frame()
    const at = gate !== undefined && lab && (m.sea || m.catchRun || m.stormRun || m.festival) ? { s: gate, t: 0 } : on ? sim.continueFlight(i) : undefined
    if (trace) { trace.clear(); traceEnd = 10000; traceFrame = 0; first('flight'); traceGPU() }
    stage.closeSea()
    if (m.festival) {
      paused = true; ctl.enabled = false; ctl.release()
      await stage.openFestival()
      await stage.finishWarmup()
    }
    if (m.stormRun) {
      paused = true; ctl.enabled = false; ctl.release()
      await stage.openStorm()
      await stage.finishWarmup()
    }
    if (m.catchRun === 2 && at?.s !== m.steps.length - 1) {
      paused = true; ctl.enabled = false; ctl.release()
      await stage.openFalls(m)
      await stage.finishWarmup()
    }
    if (m.sea) {
      paused = true; ctl.enabled = false; ctl.release()
      await stage.openSea(m.sea === 2, m.steps.length - 1)
      await stage.finishWarmup()
    }
    sim.input.x = sim.input.y = 0
    sim.begin(i, false, at)
    trail = []; trailT = 0
    intro = 0
    stage.view = 'chase'
    stage.cut(); hud.show(false); reveal = true; hud.flash('transparent'); ctl.touched = 0; paused = false
    ctl.release(true); ctl.enabled = true; pace.reset(); map.clearDots(); teachT = 0
  }, () => start(i, on, gate))
}
function options(back: () => void) {
  hud.settings({ v: save, set: (k, v) => { (save as any)[k] = v; if (k === 'quality' || k === 'eco') paceUp(); applyOpt(); store() }, btns: [{ t: '返回', main: true, icon: 'play', go: () => { hud.hidePanel(); back() } }] })
}
function pause() {
  if (paused || sim.phase !== 'fly' && sim.phase !== 'nest' || busy) return; paused = true; ctl.enabled = false; ctl.release(); store(); hud.show(false); hud.pauseReward(true); hud.clearCaption(); pauseMenu()
}
function pauseMenu() {
  hud.pause({ settings: () => options(pauseMenu), swap: !!save.cnt.swap, help: !save.cnt.manualAim,
    toggle: key => { save.cnt[key] = +!save.cnt[key]; applyOpt(); store(); pauseMenu() }, vol: save.vol, set: v => { save.vol = v; applyOpt(); store() }, go: () => { hud.hidePanel(); resume() }, map: sim.phase === 'fly' && !intro ? openMap : null, ask: sim.phase === 'fly' && !intro ? () => { sim.cruise!.replay(); hud.hidePanel(); resume() } : null, retry: () => start(sim.mi), home: goHome })
}
// ---------- 地圖 ----------
const map = new GameMap(); map.mount(hud.miniBox); let trail: number[] = [], trailT = 0
const KIND: Record<string, string> = { balloon:'熱氣球', kick:'蹬飛', sun:'雲頂', shield:'擋風', beacon:'燈塔', thermal: '上升氣流', nest: '巢', prey: '獵物', eagle: '金鵰', mate: '伴侶', swarm: '椋鳥群', perch: '落腳處', light: '光柱', quill: '風羽', family: '孩子' }
/** 地圖上要畫的東西：自己、巢、目標、看得到的其他鳥。一直是同一份物件，只改內容 */
const PINS: Pin[] = Array.from({ length: 8 }, () => ({ x: 0, z: 0, kind: 'flock', name: '' })), YOU = { x: 0, z: 0, a: 0 }, TGT: Pin = { x: 0, z: 0, kind: 'flock', name: '' }, MS: MapState = { you: null, nest: { x: 0, z: 0, k: 'nest' }, radius: 0, trail: [], pins: [], target: null }; let tgt: THREE.Vector3 | null = null
function pin(ok: boolean, p: THREE.Vector3, kind: Pin['kind'], name: string) { if (!ok || MS.pins.length >= PINS.length || tgt && hyp(p.x - tgt.x, p.z - tgt.z) < 60) return; const q = PINS[MS.pins.length]; q.x = p.x; q.z = p.z; q.kind = kind; q.name = name; MS.pins.push(q) }
function mapState(): MapState {
  const s = sim, f = s.falcon, on = s.phase === 'fly', m = on ? s.marker : null, n = QUARRY[s.flock.k?.id ?? 'pigeon'].name; tgt = m?.p ?? (on && s.lock ? s.lock.p : on && s.eagleLock ? s.eagle.p : null); MS.pins.length = 0; MS.bank = on ? s.cur.bank : undefined
  if (on && s.airCatch) {
    const a = s.airCatch
    for (let i = a.index; i < a.drops.length && MS.pins.length < 6; i++)
      pin(true, a.point(a.drops[i], tv), 'prey', '接食')
  }
  if (on && s.sea) {
    for (let i = s.sea.index + 1; i < s.sea.gates.length && MS.pins.length < 6; i++)
      pin(true, s.sea.point(s.sea.gates[i], tv), 'quill', '海蝕門')
  }
  if (on) { pin(s.flock.active, s.flock.c, 'flock', n); pin(s.murmur.on, s.murmur.c, 'swarm', place ? '候鳥' : '椋鳥群'); pin(s.mate.mode !== 'off', s.mate.p, 'mate', '伴侶'); pin(s.eagle.mode !== 'off' && s.eagle.mode !== 'leave', s.eagle.p, 'eagle', '金鵰'); for (const k of s.kids.birds) if (k.st !== 'off') { pin(true, k.p, 'family', '孩子'); break } }
  if (on) { YOU.x = f.pos.x; YOU.z = f.pos.z; YOU.a = Math.atan2(f.vel.x, -f.vel.z) } MS.you = on ? YOU : null; MS.nest.x = s.nest.x; MS.nest.z = s.nest.z; MS.nest.k = place ? 'perch' : 'nest'; MS.radius = s.radius; MS.trail = on ? trail : []
  if (tgt) { TGT.x = tgt.x; TGT.z = tgt.z; TGT.kind = (m?.kind ?? (s.eagleLock ? 'eagle' : 'flock')) as Pin['kind']; TGT.name = m?.kind === 'flock' || !m && !s.eagleLock ? n : KIND[m?.kind ?? 'eagle'] } if (on && s.sea) TGT.name = s.sea.out ? '外海' : '海蝕門'
  MS.target = tgt ? TGT : null; return MS
}
function openMap() {
  once(256)
  if (!ready || busy || map.isOpen || sim.phase !== 'fly' && sim.phase !== 'title') return
  const fly = sim.phase === 'fly'; mapBack = fly && paused; if (fly && !paused) { paused = true; ctl.enabled = false; ctl.release(); store(); hud.show(false); hud.clearCaption() }
  const p = hud.mapPanel(closeMap, !(save.tips & 64)), demo = p.querySelector('.mapDemo'), seen = { pan: !!(save.tips & 128), zoom: false }; if (demo && seen.pan) demo.className = 'mapDemo zoom'; map.gap = save.eco ? 31 : 14; map.open(p, mapState())
  map.did = k => { if (!demo?.isConnected || seen[k]) return; seen[k] = true; if (seen.pan && seen.zoom) { demo.remove(); once(64) } else { demo.className = 'mapDemo ' + (seen.pan ? 'zoom' : 'pan'); if (seen.pan) once(128) } }   // 拖過、縮放過才算會了；沒做完下次再示範
  if (!fly || mapBack) return
  // 飛到一半打開的地圖：五秒沒有碰它就自己關掉、接著飛；叉叉外圈會慢慢繞滿。手勢還沒做過時一直示範、不自己關，要離開就按叉叉
  const x = p.querySelector('.x') as HTMLElement, again = () => { mapT(); x.classList.remove('idle'); void x.offsetWidth; const go = () => { x.classList.add('idle'); mapT = after(5000, () => { if (map.isOpen) closeMap() }) }; if (down <= 0 && !demo?.isConnected) go() }; let down = 0
  const { signal } = mapOff = new AbortController(); mapWake = () => { down = 0; again() }   // 面板是重複用的：關掉地圖時監聽也要一起拿掉
  p.addEventListener('pointerdown', () => { down++; again() }, { signal }); for (const n of ['pointerup', 'pointercancel']) p.addEventListener(n, () => { down = Math.max(0, down - 1); again() }, { signal }); p.addEventListener('wheel', again, { passive: true, signal }); again()
}
let mapBack = false, mapT = () => { }, mapOff: AbortController | null = null, mapWake: (() => void) | null = null
function closeMap() { mapT(); mapOff?.abort(); mapOff = mapWake = null; map.close(); if (mapBack && paused) { mapBack = false; pauseMenu(); return } hud.hidePanel(); if (sim.phase === 'fly') resume(); else toTitle() }   // 從暫停頁打開的，關掉就回暫停頁
hud.miniBox.addEventListener('click', () => { hud.click(); openMap() })
function resume() { paused = false; hud.pauseReward(false); clock.reset(); traceFrame = 0; const fly = sim.phase === 'fly' && !intro; ctl.enabled = fly; hud.show(sim.phase === 'fly'); pace.reset() }
hud.onPause(() => { hud.click(); pause() })
function onFail() { const m = sim; hud.clearCaption(); ctl.enabled = false; ctl.release(); audio.lose(); audio.play(null); after(900, () => { if (sim.phase !== 'fail') return; hud.show(false); hud.result({ ok: false, title: m.tries > 1 && m.failTip || m.failWhy, btns: [{ t: '再試一次', main: true, icon: 'retry', go: () => start(m.mi, true) }, { t: '回標題', icon: 'home', go: goHome }] }) }) }
// 星星只顯示本趟成績，歷史最佳留在選關頁。
function card() { return { ok: true, bits: sim.res!.bits } }
function onComplete() {
  const i = sim.mi, m = sim.mission; store(); audio.win(); ctl.enabled = false; hud.show(false)
  if (i === 3 || i === 7 || i === 11) { outro(i); return }
  if (sim.daily) {
    hud.result({ ...card(), title: m.name, btns: [
      { t: '再飛一次', main: true, icon: 'retry', go: goDaily },
      { t: '回標題', icon: 'home', go: goHome },
    ] }); return
  }
  hud.result({ ...card(), title: m.reward!, btns: resultButtons(i, start, goDaily, goHome) })
}
function outro(i: number) {
  const one = i === 3, far = i === 11
  void fade(async () => { if (far) stage.showK = 4; await stage.goto(far ? 1 : 0); stage.view = 'outro'; stage.resetShow(-700); stage.mood(far ? 'dawn' : one ? 'warm' : 'dusk', one ? 'summer' : 'autumn'); audio.play(far ? 'south' : one ? 'soar' : 'dusk'); hud.hidePanel() }).then(async () => {
    const say = async (a: string, t: number) => { if (sim.phase === 'outro' && !cut.on) { if (a) hud.caption(a, t - 700); await Promise.race([wait(t), cut.p]) } }; cut.arm()
    await say('', 1400); if (one) { await say('第四十二天', 5200); audio.beg(.05); await say('', 3600); await say('牠們飛起來了', 6200) }
    else if (far) { await say('', 1400); await say('天亮了', 4600); audio.beg(.05); await say('', 1800); await say('孩子記住了路', 5600) }
    else { await say('', 3200); audio.kak(4, .06); await say('再見，孩子們', 5600); await say('', 1800); await say('明年春天見', 5000) }
    if (sim.phase !== 'outro') return; hud.clearCaption()
    hud.result({ ...card(), title: sim.mission.name, btns: resultButtons(i, start, goDaily, goHome) })
  })
}
function back() { if (!ready || busy || halt) return true; if (map.isOpen) { closeMap(); return true } if (paused && document.querySelector('#panel.bad')) { goHome(); return true } if (paused && document.querySelector('#panel.set:not(.pz)')) { pauseMenu(); return true } if (paused) { hud.hidePanel(); resume(); return true } if (sim.phase === 'fly' || sim.phase === 'nest') { pause(); return true } if (sim.phase !== 'title') { goHome(); return true } if (document.querySelector('#panel.res, #panel.atlas')) { toTitle(); return true } return false }
if (Capacitor.isNativePlatform()) void CapApp.addListener('backButton', () => { if (!back()) void CapApp.exitApp() })
ctl.onKey = k => { if (k === 'Escape' || k === 'KeyP') { back(); return true } if (k === 'KeyM') { if (map.isOpen) closeMap(); else openMap(); return true } if (ctl.enabled && (k === 'Space' || k.startsWith('Shift') || k === 'Enter')) { tap(false); return true } if ((k === 'Enter' || k === 'Space') && !ready) { document.getElementById('go')?.click(); return true } if ((k === 'Enter' || k === 'Space') && document.querySelector('#panel .bt.main') && !document.querySelector('#panel.hide')) { (document.querySelector('#panel .bt.main') as HTMLElement).click(); return true } return false }

/** 過場點一下就跳過：開場看巢、回巢餵食、章末的尾聲 */
const cut = { on: false, p: Promise.resolve(), go: () => { }, arm() { cut.on = false; cut.p = new Promise<void>(r => cut.go = () => { cut.on = true; r() }) } }
addEventListener('pointerdown', e => {
  if (!ready || busy || paused || halt || stage.dim > .3 || (e.target as HTMLElement).closest?.('button,#panel:not(.hide)')) return
  if (intro > 0 && sim.phase === 'fly') intro = Math.min(intro, .01); else if (sim.phase === 'nest' && stage.view === 'nest' && !nestDone) sim.phaseT = Math.max(sim.phaseT, 9); else if (sim.phase === 'outro') cut.go()
})

// ---------- 事件：聲音、粒子、字卡 ----------
let teachT = 0, nestDone = false, tauntT = 0, stormT = 3, flockT = 2
const once = (bit: number) => { if (save.tips & bit) return false; save.tips |= bit; store(); return true }
const vib = (n: number | number[]) => { try { if (mobile) navigator.vibrate?.(n) } catch { } }
const lookOf = () => sim.mission.look ?? sim.life.look
// ?trace=1 供正式成品對齊頁面長工作、首次事件和 GPU 資源計數，平常不取樣。
const trace = /[?&]trace=1/.test(location.search) ? new Set<string>() : null
let traceEnd = 0, traceFrame = 0
function traceGPU() {
  const info = stage.r.info
  first('GPU:' + info.programs?.length + '/' + info.memory.geometries + '/' + info.memory.textures)
}
function first(k: string) {
  if (trace && !trace.has(k)) { trace.add(k); performance.mark('falcon:' + k) }
}
function events() {
  if (!sim.events.length) return; const f = sim.falcon, P = stage.parts, L = sim.events.splice(0)
  if (traceEnd) for (const [e, d] of L) first(e === 'step' ? 'step:' + d.s : e === 'learned' ? 'learned:' + d : e)
  for (const [e, d] of L) switch (e) {
    case 'mission': break
    case 'sparkle': if (sim.res) store(); guidance.check(d); audio.spark(d ? 5 : 3); vib(d ? 32 : 18); P.emit(4.9, f.pos, f.vel, 14, 2, .14, .68); break
    case 'learned': store(); break
    case 'caughtHome': hud.note(d ? 'nest' : 'prey', false, d ? '帶回家了' : '抓到了', true); break
    case 'step': teachT = 0; if (sim.checkpoint(d)) store(); break
    case 'grip': audio.open(); break
    case 'fabric': audio.thud(.45); audio.rustle(); vib(28); P.emit(0, f.pos, ZERO, 9, 1.6, .075, .88); break
    case 'kick': audio.flap(.8); break
    case 'spring': audio.whoosh(d ? .85 : .48); vib(d ? [16,32,28] : 16); stage.punch = d ? .75 : .32
      P.emit(d ? 4.9 : 0, f.pos, ZERO, 12, 2.5, .13, .85); break
    case 'call': audio.kak(3); audio.beg(.22); break
    case 'squall': audio.whoosh(.8); audio.splash(); break
    case 'ascend':
    case 'wave': audio.flap(.7); stage.punch = .3; break
    case 'shield':
      audio.open(); audio.thud(.38); audio.whoosh(.92); vib([24, 40, 35])
      stage.punch = .8; stage.shake = .48
      P.emit(1, f.pos, f.vel, 18, 3, .12, .85)
      break
    case 'beacon': audio.boom(); audio.kak(2); stage.punch = 1; break
    case 'roll': audio.tuck(); vib(12); stage.punch = .48; break
    case 'talon':
      audio.grab(); vib(d ? [20, 25, 30] : 18); stage.punch = .48
      if (d) { audio.slowmo(); audio.spark(4) }
      P.emit(0, f.pos, f.vel, d ? 14 : 5, 2.5, .055, 1.1)
      if (d) P.emit(4.9, f.pos, f.vel, 12, 2, .14, .7)
      break
    case 'fumble': audio.whoosh(.5); stage.shake = .34; vib(14); break
    case 'returnFlight': hud.sea(false); hud.catchPad(null); ctl.flick.reset(); stage.cut(); break
    case 'windCut': audio.slowmo(); audio.whoosh(.85); vib([18, 30, 18]); break
    case 'cleft':
      if (!d) audio.whoosh(.32)
      if (sim.sea?.cave) { audio.clatter(); audio.thud(.65); stage.shake = .58 }
      P.emit(d ? 4.9 : 1, f.pos, f.vel, d ? 22 : 9, 3, .16, .8)
      break
    case 'horizon': hud.flash('#fff0c688', 800); stage.punch = 1; if (d) audio.boom(); else audio.kak(3); break
    case 'mote': audio.spark(((d.n - 1) % 5) + 1); vib(10); P.emit(4.9, d.p, f.vel.clone().multiplyScalar(.7), 7, 3, .16, .9); break
    case 'assist': hud.note(sim.cruise?.festival ? 'balloon' : sim.cruise?.storm ? 'shield' : sim.airCatch ? 'mate' : sim.sea ? 'wave' : 'steer'); break
    case 'stepDone': audio.step(); vib(18); hud.pop(); break
    case 'style': audio.spark(d.chain); hud.style(d.name, d.p, d.chain); if (d.name === '時速三百' || d.name === '低空拉起') { audio.boom(); stage.shake = Math.max(stage.shake, .5) } if (d.name === '貼樹掠過') audio.rustle(); break
    case 'lock': audio.lock(); break
    case 'lostLock': audio.tick(); break
    case 'slowmo': audio.slowmo(); break
    case 'hit': audio.hit(); vib([30, 20, 60]); stage.shake = d.gift ? .36 : 1; stage.punch = d.gift ? .4 : 1; hud.flash('#ffffff66', 300); P.emit(0, d.p, d.v.clone().multiplyScalar(.5), d.k === 'duck' ? 60 : 46, 5, .075, 3.4, d.k === 'starling' ? .35 : d.k === 'pigeon' ? 1 : .75); d.gift ? P.emit(1, d.p, d.v.clone().multiplyScalar(.7), 4, 1.2, .16, .5, .7) : P.emit(1, d.p, d.v.clone().multiplyScalar(.3), 5, 1.5, .55, .7, .7); if (d.k === 'duck') audio.quack(.12); break
    case 'miss': audio.tuck(); break
    case 'tooSlow': audio.thud(.4); if (d.closing) hud.note('aim', true, '迎面追擊'); else hud.note('tuck', true, '>' + Math.floor(d.need * 3.6)); break
    case 'alert': audio.flap(.5); if (d.k === 'duck') audio.quack(.16); if (d.k === 'snipe') audio.scape(); break
    case 'jink': audio.flap(.9); if (d.k === 'snipe') audio.scape(.1); if (sim.lock || sim.chasing) P.emit(0, d.p, d.v.clone().multiplyScalar(.3), 3, 2, .05, 1.6); break
    case 'sheltered': if (d.k === 'duck') { audio.splash(); P.emit(1, d.p, ZERO, 10, 3, .5, 1) } else if (d.k === 'starling') audio.murmur(.1); else { audio.rustle() } break
    case 'landed': if (heightAt(d.p.x, d.p.z) < 0) audio.splash(); else audio.thud(.4); P.emit(heightAt(d.p.x, d.p.z) < 0 ? 1 : 2, d.p, ZERO, 6, 2, .5, 1); break
    case 'lost': break
    case 'grab': audio.grab(); vib(25); stage.shake = Math.max(stage.shake, .4); P.emit(0, f.pos, f.vel.clone().multiplyScalar(.6), 8, 2, .05, 2); break
    case 'dropped': hud.note('prey', true); break
    // 抓到第一隻：看一眼巢裡張嘴的孩子，再切回來時風已經帶著你往家裡飛
    case 'glimpse': if (stage.brood) { intro = 1.8; stage.setNest(lookOf(), false); stage.away = true; stage.view = 'nest'; stage.dim = 1; ctl.enabled = false; ctl.release(); hud.show(false); tauntT = .1 } stage.cut(); break
    // 樹冠追獵
    case 'doves': audio.flap(1); if (d.near || d.dive) { audio.rustle(); P.emit(0, d.p, ZERO, d.dive ? 12 : 5, 4, .06, 2) } break
    case 'herd': audio.rustle(); break
    case 'flush': audio.flap(1); audio.rustle(); P.emit(0, sim.runner.q.p, ZERO, 6, 3, .06, 2); break
    case 'runnerTired': audio.spark(3); hud.note('prey'); break
    case 'runnerLost': break
    case 'caught': audio.hit(); vib([30, 20, 60]); stage.shake = 1; stage.punch = .7; P.emit(0, f.pos, f.vel.clone().multiplyScalar(.6), 34, 4, .07, 3); break
    case 'leaves': audio.rustle(); vib(20); stage.shake = Math.max(stage.shake, .5); break
    // 椋鳥、伴侶、幼鳥
    case 'split': audio.whoosh(.9); audio.murmur(.16); vib(30); stage.shake = Math.max(stage.shake, .7); stage.punch = .8; break
    case 'mateCall': audio.kak(4, .07); break
    case 'driven': audio.kak(5, .10); audio.flap(1); break
    case 'retryDrive': break
    case 'mateHas': audio.grab(); audio.kak(3, .06); break
    case 'passDrop': audio.flap(.8); hud.note('prey'); break
    case 'letGo': audio.open(); vib(20); break
    case 'kidGo': audio.beg(.12); break
    case 'kidCatch': audio.grab(); audio.beg(.14); audio.spark(4); hud.note('family'); break
    case 'gustMiss': store(); hud.note('clock', true); break
    case 'kidMiss': hud.note('prey', true); break
    case 'newFood': break
    case 'crows': audio.caw(.3); after(420, () => audio.caw(.26), true); hud.note('crow', true); break
    case 'peck': audio.caw(.34); audio.thud(.4); vib(20); stage.shake = Math.max(stage.shake, .55); P.emit(0, f.pos, f.vel.clone().multiplyScalar(.7), 5, 2, .06, 1.8, .7); break
    case 'eagleSteal': audio.eagle(); hud.note('eagle', true); break
    case 'eagleDive': audio.eagle(.2); audio.kak(4, .07); hud.note('nest', true); break
    case 'eagleHit': audio.hit(); audio.eagle(.12); vib([40, 20, 80]); stage.shake = 1.2; stage.punch = 1; hud.flash('#fff6'); P.emit(0, sim.eagle.p, sim.eagle.v.clone().multiplyScalar(.5), 30, 5, .15, 3.2, .35); break
    case 'eagleGrab': audio.thud(1); audio.kak(3, .1); vib(90); stage.shake = 1.2; hud.flash('#a0301860', 420); P.emit(0, f.pos, f.vel.clone().multiplyScalar(.5), 16, 3, .06, 2.4); break
    case 'border': hud.note('nest'); break
    case 'bump': audio.thud(.8); vib(40); stage.shake = Math.max(stage.shake, .8); P.emit(2, f.pos, ZERO, 8, 3, .5, 1); break
    case 'splash': audio.splash(); vib(30); stage.shake = Math.max(stage.shake, .6); P.emit(1, f.pos, f.vel.clone().multiplyScalar(.2), 14, 3.5, .5, 1.1); break
    case 'flap': audio.flap(clamp(f.flapping + f.sprint * .4)); break
    case 'takeoff': audio.flap(1); break
    // 遷徙：盤旋、鷹群、趕鳥、城市的光
    case 'ringOn': audio.open(); vib(15); hud.note('ring'); break
    case 'ringOff': if (d) { audio.tuck(); vib([20, 20, 40]); stage.punch = .8; stage.shake = Math.max(stage.shake, .35) } break
    case 'join': audio.spark((d - 1) % 5 + 1); if (d % 6 === 0) audio.kak(2, .03); break
    case 'kidTired': audio.beg(.14); hud.note('family', true); break
    case 'tooFast': audio.tuck(); hud.note('brake', true); break
    case 'dawn': stage.sunrise(); hud.flash('#fff2d8b0', 900); vib([30, 30, 90]); audio.boom(); stage.punch = 1; break
    case 'freed': audio.murmur(.2); audio.spark(5); hud.note('swarm'); break
    case 'nest': {
      if (sim.mission.festival) {
        hud.show(false); ctl.enabled = false; ctl.release(); store(); nestDone = false
        audio.beg(.24); break
      }
      after(250, () => { if (sim.phase === 'nest') hud.show(false) }, true)
      ctl.enabled = false; ctl.release(); store(); nestDone = false; audio.play('home'); const k = lookOf(), storm = sim.mission.food; void fade(async () => { if (!stage.brood) void stage.kin().catch(console.warn); void stage.feathers(plumesOf()); if (!sim.mission.stormRun) stage.closeSea(); stage.setNest(k, d.fed, d.kind); stage.view = 'nest' })
      if (d.fe.length) after(1200, () => hud.note('quill', false, `+${d.fe.length}`, true), true); break
    }
    case 'crash': (/海/.test(d) ? audio.splash() : audio.thud(1)); vib(90); stage.shake = 1.2; P.emit(/海/.test(d) ? 1 : 2, f.pos, ZERO, 16, 4, .6, 1.2); hud.lead(null); stage.dimTo = 1; break
    case 'recover': stage.cut(); stage.dimTo = 0; hud.note('up'); break
    case 'fail': vib(160); stage.shake = 1.3; onFail(); break
    case 'complete': onComplete(); break
  }
}

// ---------- 每幀的介面 ----------
let forestK = 0, prevTuck = false
const tv = new THREE.Vector3(), ZERO = new THREE.Vector3()
function ui(dt: number) {
  if (sim.phase !== 'fly' || paused || busy) { guidance.hide(); return }
  guidance.draw(sim.cruise!, stage.cam, !!intro, dt)
  if ((trailT -= dt) < 0) {
    trailT = 1
    const p = sim.falcon.pos
    trail.push(p.x, p.z)
    if (trail.length > 240) trail.splice(0, 2)
    map.dot(p.x, p.z)
  }
}
const AF = { v: 0, tuck: 0, load: 1, flap: 0, seaAlt: 0, coast: 0, forest: 0, storm: 0, lift: 0, slow: 0, leaves: 0, quiet: false, city: 0 }
let ambientT = 0
let pendingDetail = !save.mission
function sound(dt: number) {
  const f = sim.falcon, c = stage.cam.position, v = stage.view, chase = v === 'chase' && sim.phase === 'fly', storm = current.snow ? 0 : current.storm
  // 風聲參數本身有淡入淡出。只把環境取樣降到 30 Hz，按鍵與事件音仍逐格處理。
  if (!hud.cover && audio.ctx && (ambientT += dt) >= 1 / 30) {
    const elapsed = ambientT; ambientT = 0
    forestK += ((heightAt(c.x, c.z) > 0 ? forestAt(c.x, c.z) : 0) - forestK) * (1 - Math.exp(-2 * elapsed))
    const coast = place ? clamp(Math.max((-520 - c.z) / 260, (-1250 - c.x) / 300)) : clamp(1 - (c.x + 1150) / 420); AF.v = chase ? f.speed : v === 'nest' ? 6 : 13; AF.tuck = f.tuck; AF.load = chase ? f.load : 1; AF.flap = f.flapping; AF.seaAlt = c.y; AF.coast = coast; AF.forest = current.snow ? 0 : forestK * clamp(1 - (c.y - surfaceAt(c.x, c.z)) / 160); AF.storm = storm; AF.lift = f.lift; AF.slow = sim.slow > 0 ? 1 : 0; AF.leaves = chase ? sim.leaves : 0; AF.quiet = v === 'nest' || paused; AF.city = place && inCity(c.x, c.z, 60) ? 1 : 0; audio.frame(AF, elapsed)
  }
  if (chase && !hud.cover && !busy && ctl.enabled) {
    if (pendingDetail) {
      pendingDetail = false
      void (save.eco ? stage.kin() : stage.sharpen()).catch(console.warn)
      map.land()
    }
    if (ctl.tuck !== prevTuck) { if (ctl.tuck) audio.tuck(); else if (f.speed > 30) { audio.open(); stage.shake = Math.max(stage.shake, .25) } prevTuck = ctl.tuck }
    audio.play(sim.mission.raid && sim.cur.id === 'eagle' ? 'storm' : sim.chasing ? 'chase' : sim.lock || sim.eagle.mode === 'steal' || sim.crows.mode === 'mob' ? 'hunt' : storm > .5 ? 'storm' : place ? (sim.cur.id !== 'lead' && NIGHT.test((current as any).k) ? 'lights' : 'south') : (current as any).k === 'dusk' || (sim.murmur.on && sim.murmur.mode !== 'herd') ? 'dusk' : 'soar', 2.2)
    if (sim.murmur.on && !paused) { flockT -= dt; const d = sim.murmur.c.distanceTo(f.pos); if (flockT < 0 && d < 190) { flockT = .5 + Math.random() * .8; audio.murmur(.10 * clamp(1.15 - d / 190)); if (d < 70) audio.whoosh(.18) } }
  }
  if (storm > .5 && !paused) { stormT -= dt; if (stormT < 0) { stormT = 5 + Math.random() * 9; const n = Math.random(); stage.flash = .5 + n * .5; audio.thunder(.45 + n * .55) } }
  if (v === 'nest') { tauntT -= dt; const k = lookOf(); if (tauntT < 0) { tauntT = .5 + Math.random() * .9; if (k > 0 && k < 4 || place) audio.beg(.09); else if (Math.random() < .3) audio.kak(2, .035) } }
}

// ---------- 主迴圈 ----------
/** 起飛後等畫面亮起來，儀表才一起出現（黑幕上不會閃過舊的數字） */
let reveal = false
let turbo = 1
function advance(dt: number) {
  if ((busy || hud.cover) && sim.phase === 'fly') return
  if (!paused && intro > 0 && sim.phase === 'fly') {
    events(); if (hud.cover || (intro -= dt) > 0) return
    intro = 0; stage.view = 'chase'; stage.cut(); hud.show(true); ctl.enabled = true; return
  }
  if (!paused) {
    ctl.update(dt)
    const c = sim.cruise!
    if (bot && c.ready && (sim.airCatch?.eta ?? sim.sea?.eta ?? 0) <= .61 && sim.phase === 'fly') c.tap()
    c.touching = ctl.touching
    sim.input.x = ctl.x; sim.input.y = ctl.y
    sim.update(dt); events()
    if (sim.phase === 'fly' && c.showingNest !== (stage.view === 'nest')) {
      stage.view = c.showingNest ? 'nest' : 'chase'
      if (c.showingNest) { stage.setNest(lookOf(), false); stage.away = !c.nearNest; tauntT = 0 }
      stage.cut()
    }
    if (sim.phase === 'nest' && !nestDone && sim.phaseT > (sim.missionComplete ? 4.6 : 1.35)) { nestDone = true; if (sim.missionComplete) sim.leaveNest(); else void fade(() => { sim.leaveNest(); stage.view = 'chase'; stage.cut(); hud.show(true); ctl.enabled = true; hud.clearCaption() }) }
  }
}
/** 直拿手機：整個畫面換成「請轉橫」，底下的飛行停住 */
const tall = matchMedia('(orientation: portrait) and (max-width: 700px)'); tall.addEventListener('change', () => { traceFrame = 0; if (tall.matches) { hud.dropHold(); ctl.release(true); store(); audio.suspend() } else { clock.reset(); pace.reset(); if (clock.run()) audio.resume() } })
function loop(now: number) {
  requestAnimationFrame(loop); if (!ready || !clock.run() || manual || map.isOpen) { traceFrame = 0; return }   // 大地圖蓋住整個畫面，不必再畫 3D
  const ms = pace.tick(now, paused); if (!ms) return; const dt = Math.min(ms / 1000, .1)
  for (let i = 0; i < turbo; i++) advance(dt)
  if (paused) { traceFrame = 0; if (still++ > 3) return } else still = 0   // 暫停時畫面不動，畫過幾張就停，不發熱
  stage.idle = paused; stage.frame(paused ? 0 : dt, sim, sim.input)
  ui(dt); if (reveal && !busy && !paused) { reveal = false; hud.show(true) } sound(dt)
  if (traceEnd && !paused && sim.phase === 'fly' && !busy && !intro && !hud.cover && ctl.enabled) {
    first('interactive')
    traceGPU()
    if (sim.falcon.speed > 30 && sim.falcon.tuck > .3) first('rush')
    if (ctl.holding) first('stick')
    if (ctl.tuck) first('tuck')
    if (audio.cur) first('music:' + audio.cur)
    if (traceFrame && now - traceFrame > 50) performance.mark('falcon:gap:' + Math.round(now - traceFrame))
    if (traceFrame) traceEnd = Math.max(0, traceEnd - (now - traceFrame))
    traceFrame = now
  } else traceFrame = 0
  if (shotT > 0 && sim.phase === 'title' && (stage.home || place) && !busy && (shotT -= dt) <= 0) homeShot()
}
let pauseAfterLoad = false, nativePaused = false, contextLost = false
/** 離開畫面時清掉舊觸控，即使在換場也要等玩家按繼續。 */
function sleep() {
  mapT(); hud.dropHold(); ctl.release(true); store()
  if (ready && !halt) { if (busy) pauseAfterLoad = true; else pause() }
  audio.suspend()
}
addEventListener('focus', () => { if (!framed && ready && clock.run()) wake() })
function wake() { traceFrame = 0; if (document.hidden || nativePaused || contextLost) return; if (stale) { location.reload(); return } if (portalPaused) return; if (halt) { hush(false); return } clock.reset(); pace.reset(); if (!tall.matches) audio.resume(); if (map.isOpen) mapWake?.() }
/** 放在入口網站的框架裡：外層的選單蓋上來時整個停住（畫面、計時、過場、聲音），不跳自己的暫停頁；外層收掉就原地接著玩。自己按的暫停不受影響 */
const framed = window.top !== window; let halt = false, portalPaused = false, resumeControls = false; clock.playing = () => !paused; clock.run = () => !halt && !nativePaused && !contextLost && !document.hidden && !tall.matches
function hush(on: boolean) {
  if (on === halt) return; halt = on; traceFrame = 0; hud.freeze(on); document.documentElement.classList.toggle('halt', on)
  if (on) {
    resumeControls = ctl.enabled; ctl.enabled = false
    mapT(); hud.dropHold(); ctl.release(true); store(); audio.suspend()
  } else {
    if (resumeControls && !paused && !map.isOpen && sim.phase === 'fly' && !intro) ctl.enabled = true
    clock.reset(); pace.reset(); still = 0; if (clock.run()) audio.resume(); if (map.isOpen) mapWake?.()
  }
}
if (framed) addEventListener('message', e => { if (e.origin === location.origin && e.source === parent && e.data?.type === 'portal-pause') { portalPaused = !!e.data.paused; hush(portalPaused) } })
/** 外層假裝把分頁切到背景：外層自己其實還看得見 */
const veiled = () => { try { return framed && document.hidden && !parent.document.hidden } catch { return false } }
document.addEventListener('visibilitychange', () => veiled() ? hush(true) : document.hidden ? sleep() : wake()); addEventListener('pageshow', e => { if (e.persisted) wake() })
if (Capacitor.isNativePlatform()) { void CapApp.addListener('pause', () => { nativePaused = true; sleep() }); void CapApp.addListener('resume', () => { nativePaused = false; wake() }) }
addEventListener('resize', () => { if (ready) { stage.resize(); still = 0 } }); addEventListener('pagehide', sleep)
// 系統把顯示記憶體收走時：先存檔，拿回來就重新載入
stage.r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); contextLost = true; ready = false; hud.dropHold(); ctl.release(true); store(); ctl.enabled = false; audio.suspend()
  setTimeout(() => { document.getElementById('load')?.remove(); hud.show(false); hud.clearCaption(); hud.result({ ok: false, title: '畫面中斷了', btns: [{ t: '重新載入', main: true, icon: 'retry', go: () => location.reload() }] }) }, 1500) }); stage.r.domElement.addEventListener('webglcontextrestored', () => location.reload())

async function boot() {
  try {
    applyOpt(); await frame(); const primed = slice(hud.primer(), () => 6), L = life(save.pts), W = where(), sky: SeasonK = W ? 'autumn' : flown() ? L.s : 'spring', go = () => !!(window as any).__go
    const prepared = slice(audio.prep(), () => 2)
    await stage.load(t0(), k => hud.progress(k), W ? SOUTH_SKY[showOf()] : TITLE_SKY[sky], sky, W); await Promise.all([primed, prepared, stage.warmFlight()]); hud.unprime(); paceUp(); try { const L = (localStorage.getItem(PK) ?? '').split(',').map(Number); if (save.quality < 0 && !save.eco && L.length === 2) pace.from(L[0], L[1]) } catch { }
    sim = new Sim(save, true); const late = raw ? collect(save).length : 0; if (raw || blocked) store(); const next = Math.min(save.mission, MISSIONS.length)
    if ((navigator as any).userActivation?.hasBeenActive) audio.start()   // 載入中就按過螢幕：聲音直接開
    if (go()) { ready = true; if (next >= MISSIONS.length) goDaily(); else start(next, true); await fq }   // 載入中就按了起飛：直接進飛行，不繞首頁
    else { const home = homeOf(); if (next && home && !W) { stage.hurry = true; await stage.kin(); void stage.feathers(plumesOf()); stage.hurry = false } toTitle() }
    if (late) after(1600, () => hud.note('quill', false, `+${late}`), true)
    stage.frame(.016, sim, sim.input); hud.progress(1); requestAnimationFrame(loop); if (ready) hud.loaded(true); else { ready = true; if (go()) { hud.go(); void fq.then(() => hud.loaded(true)) } else hud.loaded() }
    // 確認遮罩已退、能接手指，才請求高解析與巢鳥。
    if (next && !save.eco) void stage.sharpen().catch(console.warn)
    // 第一章不排其他章的模型。否則在等巢鳥時按起飛，背景工作也會被 hurry 一起喚醒。
    if (next && sim.phase === 'title') {
      const prep = stage.warmFlight().then(() => next === 0 || next === 13 || MISSIONS[next]?.sea || MISSIONS[next]?.festival ? stage.kin() : stage.more()).then(() => stage.finishWarmup())
      void prep.then(() => sim.phase === 'title' && !busy && !save.eco && save.mission > 6 && next !== 13 && !MISSIONS[next]?.sea && !MISSIONS[next]?.festival ? stage.prep(1 - place) : undefined).catch(console.error)
    } if (!framed) void (screen.orientation as any)?.lock?.('landscape').catch(() => { })
  } catch (e) { console.error(e); hud.progress(0, '沒有載入完成') }
}
if (REC) (window as any).__bake = () => import('./dev/bake')   // 只有離線烘焙的版本才有
/** 除錯與量測入口：跳關、機器人、解除格數上限都在這裡。只要碰到它，這一頁就不再寫玩家的進度（見 store）；要測存檔請用 ?lab=1，那是另一份 */
const GAME = {
    festival(windy = false, leg = 0) {
      const i = windy ? 20 : 19
      start(i, false, clamp(Math.floor(leg) || 0, 0, MISSIONS[i].steps.length - 1))
      return fq
    },
    async balloonSunrise() {
      await GAME.festival(true, MISSIONS[20].steps.length - 1)
      GAME.step(16, 1/60, s => s.cruise!.ready)
      if (sim.cruise!.ready) sim.cruise!.tap()
      GAME.step(7.6)
      GAME.manual(false)
    },
    lighthouse(leg = 0) {
      start(18, false, clamp(Math.floor(leg) || 0, 0, MISSIONS[18].steps.length - 1))
      return fq
    },
    async sunbreak() {
      await GAME.lighthouse(MISSIONS[18].steps.length - 1)
      GAME.step(16, 1/60, s => s.cruise!.ready)
      sim.cruise!.tap()
      GAME.step(4.5)
      GAME.manual(false)
    },
    airPass(gale = false, leg = 0) {
      const i = gale ? 17 : 16
      start(i, false, clamp(Math.floor(leg) || 0, 0, MISSIONS[i].steps.length - 3))
      return fq
    },
    waterfall() { return GAME.airPass(true, MISSIONS[17].steps.length - 3) },
    seaGate(cave = false, gate = 0) {
      const i = cave ? 15 : 14
      start(i, false, clamp(Math.floor(gate) || 0, 0, MISSIONS[i].steps.length - 1))
      return fq
    },
    sunset() { return GAME.seaGate(true, MISSIONS[15].steps.length - 1) },
    get sim() { return sim }, at: (x: number, z: number) => [surfaceAt(x, z), forestAt(x, z)], map, openMap, closeMap, longest, RIM, stage, audio, ctl, hud, save, MISSIONS, TIERS, DAILY, FREE, start, toTitle, goDaily, family, planFor, life, grow, YEAR, pause, resume, get ready() { return ready },
    /** 把「今天」換成別天（測試每日飛行用） */
    date(s: string) { now = () => new Date(s) }, events() { events() },
    stats: () => { const m = stage.r.info.memory; return { calls: stage.stats.calls, tris: stage.stats.tris, geometries: m.geometries, textures: m.textures, trees: stage.forest.shown, tier: stage.tier, frameMs: +pace.ft.toFixed(1), pace: { tier: pace.tier, scale: pace.scale, lock30: pace.lock30, eco: pace.eco, vs: +pace.vs.toFixed(2) }, texMB: +texMB(stage.textures()).toFixed(1), size: [stage.post.rt.width, stage.post.rt.height] } },
    async bot(on = true) { bot = on },
    turbo(n: number) { turbo = n },   // 測試用：邏輯加速，畫面與轉場照真實時間
    set(o: any) { Object.assign(save, o); store(); sim.applyUpgrades() }, reset() { localStorage.removeItem(LAB); location.reload() },
    /** 不經過畫面更新率快轉 sec 秒，最後畫一張 */
    step(sec: number, h = 1 / 60, until?: (s: Sim) => boolean) { manual = true; let t = 0; for (; t < sec; t += h) { advance(h); if (sim.phase === 'fly' && stage.view === 'chase') stage.frame(h, sim, sim.input, sec - t < .3); if (until?.(sim)) break } if (sec > 4) hud.clearCaption(); stage.frame(h, sim, sim.input); ui(h); return t },
    refreshGuide() { stage.cam.updateMatrixWorld(); ui(0) },
    frame(h = 1 / 60) { stage.frame(h, sim, sim.input) }, manual(v: boolean) { manual = v; pace.reset() }, pace, warmTo(k: number) { still = k }, moods: MOODS,
}
Object.defineProperty(window, '__game', { configurable: true, get() { lab = true; return GAME } })
void boot()
