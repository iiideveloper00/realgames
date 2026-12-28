import { REC } from './core/baked'
import * as THREE from 'three'
import { App as CapApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { clamp, hyp } from './core/math'
import { GameAudio } from './core/audio'
import { Controls } from './core/input'
import type { I } from './ui/icons'
import { Hud, type GoalV } from './ui/hud'
import { Sim } from './game/sim'
import { DAILY, FREE, HOMES, MISSIONS } from './game/missions'
import { Plan, SKY_NAME, planFor } from './game/daily'
import { FEATHERS, KEY, LAB, LEGACY, NAMES, SEASON_NAME, TRAITS, YEAR, collect, dayOf, grow, life, nextFeather, parseSave, pickSave } from './game/save'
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
let stale = false, full = false
/** 測試入口（window.__game）一被碰到，這一頁就再也不寫玩家的進度；網址加 ?lab=1 則從頭到尾用另一份存檔 */
const LABS = /[?&]lab=1/.test(location.search), SLOT = LABS ? LAB : KEY; let lab = false
const HOME = 'falcon-sky-home', read = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
let last = read(SLOT)
const raw = LABS ? last : pickSave(last, read(LEGACY))
/** 這一頁上次讀到或寫進去的內容；位子上的東西變了，就是別的分頁存過，手上這份不能再蓋上去 */
const store = () => {
  if (stale || lab && !LABS) return; const c = read(SLOT); if (c !== last) { stale = true; if (document.hasFocus()) location.reload(); return } const d = JSON.stringify(save), put = () => { localStorage.setItem(SLOT, d); last = d }
  try { put() } catch { try { localStorage.removeItem(HOME); localStorage.removeItem(HOME + '-k'); put() } catch { if (!full) { full = true; hud.toast('進度沒有存到', true, 4000) } } }   // 空間滿了：先讓出首頁那張小圖
}
addEventListener('storage', e => { if (e.key === SLOT && e.newValue) { stale = true; if (document.hasFocus()) location.reload() } }); addEventListener('focus', () => { if (stale) location.reload() }); addEventListener('blur', () => hud.dropHold())
const save = parseSave(raw), hud = new Hud(), audio = new GameAudio(), stage = new Stage(document.getElementById('c') as HTMLCanvasElement), ctl = new Controls(hud.pad, hud.stick, hud.knob, hud.tuck, hud.brake)
ctl.bindFlick(document.getElementById('rollPad')!)
document.getElementById('bypass')!.addEventListener('click', () => {
  if (ctl.enabled && !halt && !paused && sim.sea?.canSkip) sim.sea.skip = true
})
const mobile = matchMedia('(pointer: coarse)').matches || Capacitor.isNativePlatform()
let sim: Sim, paused = false, ready = false, busy = false, bot: any = null, manual = false, now = () => new Date()
/** 畫質檔位與省電：自動時從上次穩定的那一級開始 */
const NIGHT = /^(dusk|night|gold)$/
const PK = 'falcon-sky-pace', pace = new Pace((t, k) => { stage.setTier(t, k); still = 0; try { if (!lab && !LABS && save.quality < 0 && !save.eco) localStorage.setItem(PK, t + ',' + k) } catch { } })
const t0 = () => save.quality >= 0 ? save.quality : mobile ? 1 : 2, paceUp = () => pace.start(t0(), save.quality < 0, save.eco)
let still = 0
const applyOpt = () => { audio.volume(save.music * save.vol, save.sfx * save.vol); ctl.invert = save.invert; document.body.classList.toggle('inv', save.invert) }
hud.click = () => { audio.start(); audio.tick() }
for (const n of ['pointerdown', 'pointerup']) addEventListener(n, () => audio.start(), { capture: true })   // 有些手機放開手指才准出聲

// ---------- 流程 ----------
let fq: Promise<void> = Promise.resolve()
/** 暗一下再換場；連續要求時排隊，不會漏掉任何一次 */
function fade(f: () => void | Promise<void>, again?: () => void) { return fq = fq.then(async () => { busy = true; const cold = hud.cover; if (cold) { hud.bye(); await wait(0) } else { stage.dimTo = 1; hud.bye(); await wait(330); stage.dim = 1 } try { await f() } catch (e) { console.error(e); lost(again ?? (() => location.reload())) } finally { stage.hurry = false; if (!cold) await wait(70); stage.dimTo = 0; busy = false } }) }
/** 回首頁；另一邊的世界載不到時，可以再試，或先回到手上這一邊的首頁 */
const goHome = () => void fade(toTitle, goHome)
/** 換關時東西沒載到（多半是斷線）：留在這裡，可以再試或回首頁 */
function lost(again: () => void) { ctl.enabled = false; hud.show(false); hud.result({ ok: false, title: '沒有連上', btns: [{ t: '再試一次', main: true, icon: 'retry', go: again }, { t: '回標題', icon: 'home', go: () => void fade(async () => { try { await toTitle() } catch (e) { console.error(e); title() } }) }] }) }
const TITLE_SKY: Record<SeasonK, string> = { spring: 'day', summer: 'day', autumn: 'warm', winter: 'clear' }
const flown = () => save.mission >= 2
/** 每一章一個圖：熱氣流、俯衝、暴風、金鵰、樹冠、河口、伴侶、大群 */
const CH_ICON = ['thermal', 'tuck', 'storm', 'eagle', 'tree', 'wave', 'mate', 'swarm', 'kettle', 'reed', 'city', 'light', 'quill', 'clock', 'wave', 'storm']
/** 首頁在哪一邊：遷徙那一季在南方，走完以後就看你最後飛在哪裡 */
const where = () => { const n = save.mission; return n < MISSIONS.length ? MISSIONS[n].place ?? 0 : save.cnt.south ?? 0 }
const SOUTH_SKY = ['sail', 'glow', 'gold', 'night', 'dawn'], showOf = () => save.mission < MISSIONS.length ? clamp(save.mission - 8, 0, 3) : 4
/** 守巢開場：先看巢和孩子幾秒，再回到飛行 */
let intro = 0
/** 首頁的巢：帶過獵物回家以後才看得到。章節裡孩子跟著故事長大，之後跟著成長點數 */
function homeOf() { if (!save.prey && !save.mission) return null; const m = save.mission, L = sim.life; return m < 4 ? { look: MISSIONS[m].look!, k: clamp([.1, .5, .3, .5][m] + save.prey * .08) } : { look: L.look, k: L.k } }
/** 巢裡的羽毛：先放收藏到的，再放平常帶回來的 */
function plumesOf() { const L = FEATHERS.filter((_, i) => save.fe >> i & 1).map(f => ({ kind: f.kind, cell: f.cell })); for (const k of ['pigeon', 'duck', 'snipe', 'starling'] as const) for (let n = 0; n < Math.min((save.cnt[k] ?? 0) * 2, 6) && L.length < 18; n++) L.push({ kind: k, cell: [1, 3, 5][n % 3] }); return L }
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
  stage.closeSea(); sim.sea = null
  hud.clearFlight(); traceEnd = traceFrame = 0
  paused = reveal = false; intro = 0; const L = sim.life, story = !flown(), S = place === 1; sim.phase = 'title'; sim.south = S; stage.view = 'title'; stage.company = !story && L.i === 4 ? 1 : !story && L.i === 5 ? 2 : 0; map.land(); shotT = 1.6
  if (S) { stage.setHome(null); stage.showK = showOf(); stage.resetShow(); stage.mood(SOUTH_SKY[stage.showK], 'autumn'); const h = MISSIONS[Math.min(save.mission, 11)].home ?? HOMES.light; sim.nest.set(h.p[0], h.p[1], h.p[2]) } else { sim.nest.copy(nestPos()); stage.setHome(homeOf()); void stage.feathers(plumesOf()); stage.resetShow(); stage.mood(TITLE_SKY[L.s], story ? 'spring' : L.s) }
  hud.show(false); hud.clearCaption(); ctl.enabled = false; ctl.release(); audio.play(S ? 'south' : 'home')
  const next = Math.min(save.mission, MISSIONS.length), end = next >= MISSIONS.length, plan = flown() ? today() : null, done = plan && save.today.k === plan.key && save.today.bits
  const daily = plan ? { t: '今日飛行', icon: 'day' as const, done: !!done, go: goDaily } : null, chapter = { t: '起飛', icon: 'wSharp' as const, go: () => start(next, true) }
  const fly = (s: boolean) => () => { sim.south = s; start(FREE) }, free = !save.done ? [] : save.mission < 9 ? [{ t: '自由翱翔', icon: 'wLong' as const, go: fly(false) }] : [{ t: '海崖自由翱翔', icon: 'nest' as const, go: fly(false) }, { t: '南方自由翱翔', icon: 'city' as const, go: fly(true) }]
  if (!lab && !LABS) try { localStorage.setItem('falcon-sky-sky', story ? 'spring' : L.s) } catch { }
  hud.title({
    fresh: !save.mission && !save.at && !save.prey, main: end ? { ...daily!, t: '起飛', icon: 'wSharp' as const } : chapter, more: [...(end || !daily ? [] : [daily]), ...free], page: Math.min(next, MISSIONS.length - 1) >> 2, settings: () => options(toTitle), map: openMap,
    missions: MISSIONS.map((m, i) => ({ n: m.name, icon: CH_ICON[i], open: i <= save.mission, cur: i === next, bits: save.stars[i] ?? 0, at: i === next && save.at?.i === i ? [save.at.s, save.at.n] as [number, number] : undefined, go: () => start(i, i === next) })),
    life: flown() ? { name: L.name, k: L.all, go: family } : null,
  })
}
/** 今天這一局；季節以今天第一次打開時的家族為準，飛完也不會中途換題目 */
function today(): Plan { const p = planFor(now(), save.pts); if (save.today.k !== p.key) { dayOf(save, p.key); store() } return planFor(now(), save.today.p ?? save.pts, save.today.n, save.today.m ?? 0) }
const goalV = (g: { icon: string; v: string; text: string }, on: boolean, fresh = false): GoalV => ({ icon: g.icon, v: g.v, t: g.text, on, fresh })
function goDaily() { sim.plan = null; start(DAILY) }
/** 明天的預告：任務和天候，兩顆圖示 */
const TASK_ICON: Record<Plan['a'], string> = { edge: 'wave', pigeon: 'flock', duck: 'wave', snipe: 'flock', chase: 'tree', murmur: 'swarm', pair: 'mate', teach: 'family', eagle: 'eagle', strait: 'kettle', marsh: 'reed', tower: 'city' }, SKY_ICON: Record<string, string> = { day: 'sun', warm: 'sun', glow: 'sun', gold: 'sun', sail: 'sun', mist: 'mist', storm: 'storm', dusk: 'day', clear: 'sun', snow: 'snow', night: 'moon' }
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
    const m = sim.missionOf(i), light = i === 0 || i === 13 || !!m.sea
    const birds = light ? stage.warmFlight().then(() => stage.kin().catch(e => console.error(e))) : stage.more()
    await Promise.all([audio.prime(light).catch(e => console.warn(e)), birds])
    const L = sim.life, S = m.place ?? 0
    if (S) { await stage.kin(); stage.spot = m.home ?? stage.spot }
    await stage.goto(S); stage.hurry = false
    if (!i) audio.play('soar', 2.2)
    if (trace) performance.mark('falcon:submitted')
    await stage.finishWarmup()
    await frame()
    if ((save.cnt.south ?? 0) !== S) save.cnt.south = S
    map.land(); stage.mood(i === FREE ? TITLE_SKY[L.s] : m.mood, i === FREE ? L.s : m.season)
    if (m.wind) current.wind = m.wind; else current.wind = current.storm > .5 ? 6 : 5
    await frame()
    const at = gate !== undefined && lab && m.sea ? { s: gate, t: 0 } : on && save.at?.i === i ? save.at : undefined
    if (trace) { trace.clear(); traceEnd = 10000; traceFrame = 0; first('flight'); traceGPU() }
    stage.closeSea()
    if (m.sea) {
      paused = true; ctl.enabled = false; ctl.release()
      await stage.openSea(m.sea === 2, m.steps.length - 1)
      await stage.finishWarmup()
    }
    sim.begin(i, false, at)
    trail = []; stuckK = -1; miniT = trailT = 0
    intro = m.raid && !S && !at && sim.tries === 0 ? 2.7 : 0
    if (intro) { stage.setNest(m.look ?? L.look, false); stage.raise = .17; stage.view = 'nest' } else stage.view = 'chase'
    stage.cut(); hud.show(false); reveal = !intro; hud.flash('transparent'); ctl.touched = 0; paused = false
    ctl.release(); ctl.enabled = !intro; pace.reset(); map.clearDots(); map.mini(mapState(), sim.t); teachT = 0
  }, () => start(i, on, gate))
}
function options(back: () => void) {
  hud.settings({ v: save, set: (k, v) => { (save as any)[k] = v; if (k === 'quality' || k === 'eco') paceUp(); applyOpt(); store() }, btns: [{ t: '返回', main: true, icon: 'play', go: () => { hud.hidePanel(); back() } }] })
}
function pause() {
  if (paused || sim.phase !== 'fly' && sim.phase !== 'nest' || busy) return; paused = true; ctl.enabled = false; ctl.release(); store(); hud.show(false); hud.pauseReward(true); hud.clearCaption(); pauseMenu()
}
function pauseMenu() {
  hud.pause({ vol: save.vol, set: v => { save.vol = v; applyOpt(); store() }, go: () => { hud.hidePanel(); resume() }, map: sim.phase === 'fly' && !intro ? openMap : null, ask: sim.phase === 'fly' && !intro ? () => { sim.review(); if (sim.cur.bank) hud.replayPush(); hud.hidePanel(); resume() } : null, retry: () => start(sim.mi), home: goHome })
}
// ---------- 地圖 ----------
const map = new GameMap(); map.mount(hud.miniBox); let trail: number[] = [], trailT = 0
const KIND: Record<string, string> = { thermal: '上升氣流', nest: '巢', prey: '獵物', eagle: '金鵰', mate: '伴侶', swarm: '椋鳥群', perch: '落腳處', light: '光柱', quill: '風羽', family: '孩子' }
/** 地圖上要畫的東西：自己、巢、目標、看得到的其他鳥。一直是同一份物件，只改內容 */
const PINS: Pin[] = Array.from({ length: 8 }, () => ({ x: 0, z: 0, kind: 'flock', name: '' })), YOU = { x: 0, z: 0, a: 0 }, TGT: Pin = { x: 0, z: 0, kind: 'flock', name: '' }, MS: MapState = { you: null, nest: { x: 0, z: 0, k: 'nest' }, radius: 0, trail: [], pins: [], target: null }; let tgt: THREE.Vector3 | null = null
function pin(ok: boolean, p: THREE.Vector3, kind: Pin['kind'], name: string) { if (!ok || MS.pins.length >= PINS.length || tgt && hyp(p.x - tgt.x, p.z - tgt.z) < 60) return; const q = PINS[MS.pins.length]; q.x = p.x; q.z = p.z; q.kind = kind; q.name = name; MS.pins.push(q) }
function mapState(): MapState {
  const s = sim, f = s.falcon, on = s.phase === 'fly', m = on && !s.cur.bank ? s.marker : null, n = QUARRY[s.flock.k?.id ?? 'pigeon'].name; tgt = m?.p ?? (on && s.lock ? s.lock.p : on && s.eagleLock ? s.eagle.p : null); MS.pins.length = 0; MS.bank = on ? s.cur.bank : undefined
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
function resume() { paused = false; hud.pauseReward(false); clock.reset(); traceFrame = 0; const fly = sim.phase === 'fly' && !intro; ctl.enabled = fly; hud.show(fly); pace.reset() }
hud.onPause(() => { hud.click(); pause() })
function onFail() { const m = sim; hud.clearCaption(); ctl.enabled = false; ctl.release(); audio.lose(); audio.play(null); after(900, () => { if (sim.phase !== 'fail') return; hud.show(false); hud.result({ ok: false, title: m.tries > 1 && m.failTip || m.failWhy, btns: [{ t: '再試一次', main: true, icon: 'retry', go: () => start(m.mi, true) }, { t: '回標題', icon: 'home', go: goHome }] }) }) }
/** 結算的共同部分：分數、評價、成長、羽毛 */
function card() {
  const r = sim.res!, g = sim.mission.goals, seen = sim.daily ? save.today.bits : save.stars[sim.mi] ?? 0
  return {
    ok: true, score: { n: r.score, rec: r.record && r.best > 0 }, goals: g.map((x, i) => goalV(x, !!((r.bits | seen) & (2 << i)), !!(r.fresh & (2 << i)))),
    life: flown() || sim.mi > 0 ? { a: r.from.year === r.to.year ? r.from.all : 0, b: r.to.all } : undefined, feathers: r.feathers.map(f => ({ c: featherImage(f.kind, f.cell), n: f.name })),
  }
}
function onComplete() {
  const i = sim.mi, m = sim.mission; store(); audio.win(); ctl.enabled = false; hud.show(false)
  if (i === 3 || i === 7 || i === 11) { outro(i); return }
  if (sim.daily) {
    const d = now(); d.setDate(d.getDate() + 1); const t = planFor(d, save.pts, 0, save.mission)
    hud.result({ ...card(), title: m.name, next: [TASK_ICON[t.a], SKY_ICON[t.mood]], btns: [{ t: place ? '休息' : '回到崖上', main: true, icon: 'home', go: goHome }, { t: '再飛一次', icon: TASK_ICON[today().a] as any, go: goDaily }] }); return
  }
  hud.result({ ...card(), title: m.reward!, btns: [i === MISSIONS.length - 1 ? { t: '今日飛行', main: true, icon: 'day', go: goDaily } : { t: '下一章', main: true, icon: 'wSharp', go: () => start(i + 1, true) }, { t: '回標題', icon: 'home', go: goHome }] })
}
function outro(i: number) {
  const one = i === 3, far = i === 11
  void fade(async () => { if (far) stage.showK = 4; await stage.goto(far ? 1 : 0); stage.view = 'outro'; stage.resetShow(-700); stage.mood(far ? 'dawn' : one ? 'warm' : 'dusk', one ? 'summer' : 'autumn'); audio.play(far ? 'south' : one ? 'soar' : 'dusk'); hud.hidePanel() }).then(async () => {
    const say = async (a: string, t: number) => { if (sim.phase === 'outro' && !cut.on) { if (a) hud.caption(a, t - 700); await Promise.race([wait(t), cut.p]) } }; cut.arm()
    await say('', 1400); if (one) { await say('第四十二天', 5200); audio.beg(.05); await say('', 3600); await say('牠們飛起來了', 6200) }
    else if (far) { await say('', 1400); await say('天亮了', 4600); audio.beg(.05); await say('', 1800); await say('孩子記住了路', 5600) }
    else { await say('', 3200); audio.kak(4, .06); await say('再見，孩子們', 5600); await say('', 1800); await say('明年春天見', 5000) }
    if (sim.phase !== 'outro') return; hud.clearCaption()
    hud.result({ ...card(), title: one ? '牠們準備好了' : far ? '走完這一程' : '牠們學會了', btns: [one ? { t: '第二季', main: true, icon: 'wSharp', go: () => start(4, true) } : i === 7 ? { t: '第三季', main: true, icon: 'kettle', go: () => start(8, true) } : { t: '山谷接力', main: true, icon: 'quill', go: () => start(12, true) }, { t: '回標題', icon: 'home', go: goHome }] })
  })
}
function back() { if (!ready || busy || halt) return true; if (map.isOpen) { closeMap(); return true } if (paused && document.querySelector('#panel.bad')) { goHome(); return true } if (paused) { hud.hidePanel(); resume(); return true } if (sim.phase === 'fly' || sim.phase === 'nest') { pause(); return true } if (sim.phase !== 'title') { goHome(); return true } if (document.querySelector('#panel.res')) { toTitle(); return true } return false }
if (Capacitor.isNativePlatform()) void CapApp.addListener('backButton', () => { if (!back()) void CapApp.exitApp() })
ctl.onKey = k => { if (k === 'Escape' || k === 'KeyP') { back(); return true } if (k === 'KeyM') { if (map.isOpen) closeMap(); else openMap(); return true } if ((k === 'Enter' || k === 'Space') && !ready) { document.getElementById('go')?.click(); return true } if ((k === 'Enter' || k === 'Space') && document.querySelector('#panel .bt.main') && !document.querySelector('#panel.hide')) { (document.querySelector('#panel .bt.main') as HTMLElement).click(); return true } return false }

/** 過場點一下就跳過：開場看巢、回巢餵食、章末的尾聲 */
const cut = { on: false, p: Promise.resolve(), go: () => { }, arm() { cut.on = false; cut.p = new Promise<void>(r => cut.go = () => { cut.on = true; r() }) } }
addEventListener('pointerdown', e => {
  if (!ready || busy || paused || stage.dim > .3 || (e.target as HTMLElement).closest?.('button,#panel:not(.hide)')) return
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
    case 'mission': lowGoal = sim.mission.goals.some(g => g.id === 'low'); mapN = false; if (sim.sea) break; hud.caption(d.name, 2000, intro || sim.mi === 0 && !save.mission ? [] : d.goals.map((g: any) => goalV(g, false))); break
    case 'step': teachT = 0; if (sim.checkpoint(d)) store(); break
    case 'roll': audio.tuck(); vib(12); stage.punch = .48; break
    case 'windCut': audio.slowmo(); audio.whoosh(.85); vib([18, 30, 18]); break
    case 'cleft':
      if (!d) audio.whoosh(.32)
      if (sim.sea?.cave) { audio.clatter(); audio.thud(.65); stage.shake = .58 }
      P.emit(d ? 4.9 : 1, f.pos, f.vel, d ? 22 : 9, 3, .16, .8)
      break
    case 'horizon': hud.flash('#fff0c688', 800); stage.punch = 1; if (d) audio.boom(); else audio.kak(3); break
    case 'mote': audio.spark(((d.n - 1) % 5) + 1); vib(10); P.emit(4.9, d.p, f.vel.clone().multiplyScalar(.7), 7, 3, .16, .9); break
    case 'assist': hud.note(sim.sea ? 'wave' : 'steer'); break
    case 'stepDone': audio.step(); vib(18); hud.pop(); break
    case 'style': audio.spark(d.chain); hud.style(d.name, d.p, d.chain); if (d.name === '時速三百' || d.name === '低空拉起') { audio.boom(); stage.shake = Math.max(stage.shake, .5) } if (d.name === '貼樹掠過') audio.rustle(); break
    case 'lock': audio.lock(); break
    case 'lostLock': audio.tick(); break
    case 'slowmo': audio.slowmo(); break
    case 'hit': audio.hit(); vib([30, 20, 60]); stage.shake = 1; stage.punch = 1; hud.flash('#ffffff66', 300); P.emit(0, d.p, d.v.clone().multiplyScalar(.5), d.k === 'duck' ? 60 : 46, 5, .075, 3.4, d.k === 'starling' ? .35 : d.k === 'pigeon' ? 1 : .75); d.gift ? P.emit(1, d.p, d.v.clone().multiplyScalar(.7), 4, 1.2, .16, .5, .7) : P.emit(1, d.p, d.v.clone().multiplyScalar(.3), 5, 1.5, .55, .7, .7); if (d.k === 'duck') audio.quack(.12); break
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
      hud.show(false); ctl.enabled = false; ctl.release(); store(); nestDone = false; audio.play('home'); const k = lookOf(), storm = sim.mission.food; void fade(async () => { if (!stage.brood) { stage.hurry = true; await stage.kin().catch(e => console.error(e)); stage.hurry = false } void stage.feathers(plumesOf()); stage.closeSea(); stage.setNest(k, d.fed, d.kind); stage.view = 'nest' })
      if (d.fe.length) after(1200, () => hud.note('quill', false, `+${d.fe.length}`, true), true); break
    }
    case 'crash': (/海/.test(d) ? audio.splash() : audio.thud(1)); vib(90); stage.shake = 1.2; P.emit(/海/.test(d) ? 1 : 2, f.pos, ZERO, 16, 4, .6, 1.2); hud.lead(null); stage.dimTo = 1; break
    case 'recover': stage.cut(); stage.dimTo = 0; hud.note('up'); break
    case 'fail': vib(160); stage.shake = 1.3; onFail(); break
    case 'complete': onComplete(); break
  }
}

// ---------- 每幀的介面 ----------
/** 每一步的圖示；找獵物那一步跟著標記走 */
const STEP: Record<string, string> = { slit: 'wave', openSea: 'sun', crosswind: 'clock', steer: 'steer', find: 'thermal', climb: 'up', stoop: 'tuck', pull: 'up', home: 'nest', dive: 'tuck', pick: 'prey', chase: 'sprint', split: 'tuck', join: 'mate', pass: 'mate', lift: 'up', drop: 'drop', watch: 'family', eagle: 'eagle', reach: 'thermal', ring: 'ring', sail: 'tuck', land: 'perch', herd: 'reed', gather: 'ring', break: 'tuck', lead: 'swarm' }
let icons: string[] = [], icM = -1, icS = -1, icK = ''
const stepIcons = (m: { kind: string } | null) => { const k = m ? m.kind : 'flock'; if (icM !== sim.mi || icS !== sim.step || icK !== k || icons.length !== sim.mission.steps.length) { icM = sim.mi; icS = sim.step; icK = k; icons = sim.mission.steps.map((s, i) => i === sim.step && s.id === 'lift' && k === 'family' ? k : STEP[s.id] ?? (i === sim.step ? k : 'flock')) } return icons }
let lowGoal = false, slowK = false, stuckK = -1, stuckT = 20, stuckN = 0, miniT = 0, mapN = false
const ZERO = new THREE.Vector3(), tv = new THREE.Vector3(); let forestK = 0, prevTuck = false, aim = false
function ui(dt: number) {
  const f = sim.falcon, fly = sim.phase === 'fly'
  if (!fly || intro > 0 || paused) { hud.marker(null); hud.lead(null); hud.teach(null); hud.drift(0); return }
  const c = sim.cur, m0 = sim.marker, chase = sim.chasing, t = sim.teach, lite = !sim.mi && !save.mission; hud.mode(chase, c.act === 'drop' && !!sim.held); hud.objective(stepIcons(m0), sim.step, c.text); hud.bar(c.bar ? c.bar(sim) : null); hud.lite(!lite ? 0 : sim.step < 3 ? 2 : 1)
  if (!sim.sea) hud.gauge(sim.kmh, lite || !hud.needsAltitude(dt) ? 0 : Math.max(lowGoal ? f.agl : f.pos.y - topAt(f.pos.x, f.pos.z), 0), f.stamina, f.staminaMax, f.lift, f.tired > 0, f.tuck > .35 && f.speed > 24 || f.speed > 42, lowGoal, dt, lowGoal ? sim.lowStage : 0)
  hud.race(sim.mi === 13, sim.t0, sim.st.miss)
  if (sim.sea) {
    const r = sim.sea
    hud.sea(true, r.ready, r.demo, r.canSkip, Math.abs(r.roll) > .4, r.out, sim.st.hits, r.precise)
    hud.teach(null); hud.lead(null)
    tv.copy(r.target); tv.y += Math.max(1.45, .15 * tv.distanceTo(f.pos))
    stage.project(tv, 46, PB, 0, 0, 0)
    hud.marker(PB, r.out ? 'sun' : 'quill')
    if ((miniT -= dt) <= 0) { miniT = .05; map.mini(mapState(), sim.t) }
    if ((trailT -= dt) < 0) { trailT = 1; trail.push(f.pos.x, f.pos.z); if (trail.length > 240) trail.splice(0, 2); map.dot(f.pos.x, f.pos.z) }
    return
  }
  const overlay = hud.overlay
  overlay.status = !!(sim.mission.food || sim.mission.wings && sim.kids.n || sim.mission.raid && !place && c.id === 'eagle')
  const demoPad = t && teachT + dt > .6 && t !== 'tuck' && t !== 'brake' && t !== 'release' && t !== 'releaseBrake'
  overlay.liftX = demoPad && ctl.regrip ? ctl.liftX : 0; overlay.liftY = ctl.liftY
  const radius = demoPad && !ctl.regrip ? 112 * ctl.scale : ctl.guideRadius
  // 一次只留一種記號：遠的時候是帶距離的標記，近到抓得著才換成瞄準圈
  // 追獵和空中交接時，目標轉出畫面就換成邊緣的箭頭，不會兩個都不見
  const gift = sim.prize, pass = c.id === 'pass' && sim.mate.has && m0 ? m0.p : null, split = c.id === 'split' && sim.murmur.on, tg = gift ? gift.p : pass ? pass : sim.lock ? sim.lock.p : sim.eagleLock ? sim.eagle.p : chase ? sim.runner.q.p : null, d = tg ? tg.distanceTo(f.pos) : 0, mp = m0 ? m0.p : tg ? tg : split ? sim.murmur.c : null, near = !m0 && split && !tg, mk = m0 ? m0.kind : split ? 'swarm' : sim.eagleLock ? 'eagle' : 'prey'
  const can = !!gift && sim.giftK < .87 || !!pass && d < 30 || !!tg && !pass && d > 7 && (chase ? d < (aim ? 60 : 48) : d < (sim.eagleLock ? 175 : 125) + (aim ? 35 : 0) && (f.tuck > .3 || c.id !== 'seek' && f.pos.y > tg.y + (aim ? 12 : 20)))
  const scale = gift ? 1.15 + (1 - sim.giftK) * 1.3 : pass ? 1.1 + (1 - clamp(sim.mate.hold / .8)) * 1.4 : chase ? clamp(d / 22, 1, 2.6) : clamp(1 + sim.ttc * .45, 1, 2.8)
  aim = can && !stage.project(chase || gift || pass ? tg! : tv.copy(tg!).lerp(sim.lead, clamp(.7 / Math.max(Math.min(sim.ttc, 3), .7)) ** 2), Math.ceil(19 * scale) + 2, PA, ctl.centerX, ctl.centerY, radius, overlay).off
  if (aim) hud.lead(PA, scale, gift ? sim.giftK > .3 : pass ? sim.mate.hold > 0 : chase ? sim.runner.tired : tv.copy(sim.lead).sub(f.pos).normalize().dot(tv2.copy(f.vel).normalize()) > .985); else hud.lead(null)
  if (mp && !aim && (!gift || can) && (stage.project(mp, 58, PB, ctl.centerX, ctl.centerY, radius, overlay, c.bank).off || !near)) hud.marker(PB, mk as any, c.bank ? 0 : mp.distanceTo(f.pos), c.bank ? Math.ceil(sim.gateTime) : 0); else hud.marker(null)
  if (!paused && (trailT -= dt) < 0) { trailT = 1; trail.push(f.pos.x, f.pos.z); if (trail.length > 240) trail.splice(0, 2); map.dot(f.pos.x, f.pos.z) } if ((miniT -= dt) < 0) { miniT = .05; map.mini(mapState(), sim.t) } if (sim.t0 > 14 && sim.mi !== 0 && !(save.tips & 256) && !mapN && !t) { mapN = true; hud.hintMap() }   // 沒打開過地圖：每趟提醒一次，等沒有別的手指時才出來
  // 卡住：二十秒都沒有更靠近目標、畫面上又沒有示範，才再閃一次步驟圖示
  const key = sim.mi * 100 + sim.step; if (key !== stuckK) { stuckK = key; stuckN = 0 } if (sim.lag < 1) stuckT = 20; else if (sim.lag > stuckT && stuckN < 2 && !t) { stuckN++; stuckT = sim.lag + 20; hud.note(stepIcons(m0)[sim.step] as keyof typeof I) }
  hud.side('food', sim.mission.food ? sim.food : sim.mission.wings && sim.kids.n ? sim.kidE : null, sim.mission.wings ? 'family' : 'nest'); hud.side('danger', sim.mission.raid && !place && c.id === 'eagle' ? sim.danger : null)
  // 手勢示範：做對了就消失，卡住一陣子再出現
  teachT += dt
  { const on = t && teachT > .6 ? t : null, btn = on === 'tuck' || on === 'brake' || on === 'releaseBrake' || on === 'release', w = on && !btn ? sim.direction(on) : 0; hud.teach(!on ? null : btn ? on as 'tuck' : w < 0 ? 'steer' : 'push', sim.nag > 3.5, !btn && save.invert && on !== 'ring' ? (8 - w) % 8 : w, !!on && (c.bank ? sim.good && !sim.bankReplay : sim.good || !btn && sim.following(on, w)), ctl.regrip ? ctl.liftAt : ctl.anchor, ctl.regrip, ctl.repress); if (traceEnd && on && !hud.cover && !reveal) first('hint:' + on) }   // 盤旋時搖桿推的是畫面上的圈子，不管上下有沒有反過來
  slowK = f.speed > 12 ? false : f.speed < 10.5 ? true : slowK; hud.able(!(f.perched && !sim.canGo) && !(chase && f.stamina < .1) && !sim.ring.busy(sim), c.act === 'drop' ? !!sim.held : !f.perched && !slowK && !sim.ring.on); hud.press(sim.pressing); hud.drift(sim.nudging); hud.nudge(!c.bank && !!mp && sim.lag > 5)
  if (f.stall > .5 && f.stamina > .1 && once(2)) hud.note('tuck', true); if (f.stamina < .3 && !f.carry && !chase && once(4)) hud.note('thermal', true)

}
const tv2 = new THREE.Vector3(), PA = { x: 0, y: 0, off: false, ang: 0 }, PB = { x: 0, y: 0, off: false, ang: 0 }, AF = { v: 0, tuck: 0, load: 1, flap: 0, seaAlt: 0, coast: 0, forest: 0, storm: 0, lift: 0, slow: 0, leaves: 0, quiet: false, city: 0 }
let ambientT = 0
function sound(dt: number) {
  const f = sim.falcon, c = stage.cam.position, v = stage.view, chase = v === 'chase' && sim.phase === 'fly', storm = current.snow ? 0 : current.storm
  // 風聲參數本身有淡入淡出。只把環境取樣降到 30 Hz，按鍵與事件音仍逐格處理。
  if (audio.ctx && (ambientT += dt) >= 1 / 30) {
    const elapsed = ambientT; ambientT = 0
    forestK += ((heightAt(c.x, c.z) > 0 ? forestAt(c.x, c.z) : 0) - forestK) * (1 - Math.exp(-2 * elapsed))
    const coast = place ? clamp(Math.max((-520 - c.z) / 260, (-1250 - c.x) / 300)) : clamp(1 - (c.x + 1150) / 420); AF.v = chase ? f.speed : v === 'nest' ? 6 : 13; AF.tuck = f.tuck; AF.load = chase ? f.load : 1; AF.flap = f.flapping; AF.seaAlt = c.y; AF.coast = coast; AF.forest = current.snow ? 0 : forestK * clamp(1 - (c.y - surfaceAt(c.x, c.z)) / 160); AF.storm = storm; AF.lift = f.lift; AF.slow = sim.slow > 0 ? 1 : 0; AF.leaves = chase ? sim.leaves : 0; AF.quiet = v === 'nest' || paused; AF.city = place && inCity(c.x, c.z, 60) ? 1 : 0; audio.frame(AF, elapsed)
  }
  if (chase) {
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
  if (!paused && intro > 0 && sim.phase === 'fly') {
    events(); if (hud.cover || (intro -= dt) > 0) return
    intro = 0; stage.view = 'chase'; stage.cut(); stage.dim = 1; hud.show(true); ctl.enabled = true; return
  }
  if (!paused) {
    ctl.update(dt); if (bot) bot.drive(sim); else { const n = sim.input; n.x = ctl.x; n.y = ctl.y; n.tuck = ctl.tuck; n.brake = ctl.brake; if (sim.sea) n.swipe = ctl.flick.take() }
    sim.update(dt); events()
    if (sim.phase === 'nest' && !nestDone && sim.phaseT > (sim.missionComplete ? 4.6 : 4.2)) { nestDone = true; if (sim.missionComplete) sim.leaveNest(); else void fade(() => { sim.leaveNest(); stage.view = 'chase'; stage.cut(); hud.show(true); ctl.enabled = true; hud.clearCaption() }) }
  }
}
/** 直拿手機：整個畫面換成「請轉橫」，底下的飛行停住 */
const tall = matchMedia('(orientation: portrait) and (max-width: 700px)'); tall.addEventListener('change', () => { traceFrame = 0; if (tall.matches) { hud.dropHold(); ctl.release(); store(); audio.suspend() } else { clock.reset(); pace.reset(); if (!document.hidden && !halt) audio.resume() } })
function loop(now: number) {
  requestAnimationFrame(loop); if (!ready || document.hidden || manual || halt || map.isOpen || tall.matches) { traceFrame = 0; return }   // 大地圖蓋住整個畫面，不必再畫 3D
  const ms = pace.tick(now); if (!ms) return; const dt = Math.min(ms / 1000, .1)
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
/** 離開畫面（切走、來電、鎖屏、關頁）：存檔、暫停、安靜；回來時聲音恢復，遊戲留在暫停頁讓你自己按繼續 */
function sleep() { mapT(); hud.dropHold(); store(); if (ready && !halt) pause(); audio.suspend() }
function wake() { traceFrame = 0; if (document.hidden) return; if (stale) { location.reload(); return } if (portalPaused) return; if (halt) { hush(false); return } clock.reset(); pace.reset(); if (!tall.matches) audio.resume(); if (map.isOpen) mapWake?.() }
/** 放在入口網站的框架裡：外層的選單蓋上來時整個停住（畫面、計時、過場、聲音），不跳自己的暫停頁；外層收掉就原地接著玩。自己按的暫停不受影響 */
const framed = window.top !== window; let halt = false, portalPaused = false, resumeControls = false; clock.playing = () => !paused; clock.run = () => !halt && !document.hidden && !tall.matches
function hush(on: boolean) {
  if (on === halt) return; halt = on; traceFrame = 0; hud.freeze(on); document.documentElement.classList.toggle('halt', on)
  if (on) {
    resumeControls = ctl.enabled; ctl.enabled = false
    mapT(); hud.dropHold(); ctl.release(); store(); audio.suspend()
  } else {
    if (resumeControls && !paused && !map.isOpen && sim.phase === 'fly' && !intro) ctl.enabled = true
    clock.reset(); pace.reset(); still = 0; if (!document.hidden && !tall.matches) audio.resume(); if (map.isOpen) mapWake?.()
  }
}
if (framed) addEventListener('message', e => { if (e.origin === location.origin && e.source === parent && e.data?.type === 'portal-pause') { portalPaused = !!e.data.paused; hush(portalPaused) } })
/** 外層假裝把分頁切到背景：外層自己其實還看得見 */
const veiled = () => { try { return framed && document.hidden && !parent.document.hidden } catch { return false } }
document.addEventListener('visibilitychange', () => veiled() ? hush(true) : document.hidden ? sleep() : wake()); addEventListener('pageshow', e => { if (e.persisted) wake() })
if (Capacitor.isNativePlatform()) { void CapApp.addListener('pause', sleep); void CapApp.addListener('resume', wake) }
addEventListener('resize', () => { if (ready) { stage.resize(); still = 0 } }); addEventListener('pagehide', sleep)
// 系統把顯示記憶體收走時：先存檔，拿回來就重新載入
stage.r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; store(); ctl.enabled = false; audio.suspend()
  setTimeout(() => { hud.show(false); hud.clearCaption(); hud.result({ ok: false, title: '畫面中斷了', btns: [{ t: '重新載入', main: true, icon: 'retry', go: () => location.reload() }] }) }, 1500) }); stage.r.domElement.addEventListener('webglcontextrestored', () => location.reload())

async function boot() {
  try {
    applyOpt(); await frame(); const primed = slice(hud.primer(), () => 6), L = life(save.pts), W = where(), sky: SeasonK = W ? 'autumn' : flown() ? L.s : 'spring', go = () => !!(window as any).__go
    void map.ready()
    await stage.load(t0(), k => hud.progress(k), W ? SOUTH_SKY[showOf()] : TITLE_SKY[sky], sky, W); await primed; await slice(audio.prep(), () => 6); hud.unprime(); paceUp(); try { const L = (localStorage.getItem(PK) ?? '').split(',').map(Number); if (save.quality < 0 && !save.eco && L.length === 2) pace.from(L[0], L[1]) } catch { }
    sim = new Sim(save); const late = raw ? collect(save).length : 0; if (raw) store(); const next = Math.min(save.mission, MISSIONS.length)
    if ((navigator as any).userActivation?.hasBeenActive) audio.start()   // 載入中就按過螢幕：聲音直接開
    if (go()) { ready = true; if (next >= MISSIONS.length) goDaily(); else start(next, true); await fq }   // 載入中就按了起飛：直接進飛行，不繞首頁
    else { const home = homeOf(); if (home && !W) { stage.hurry = true; await stage.kin(); await stage.feathers(plumesOf()); stage.hurry = false } toTitle() }
    if (late) after(1600, () => hud.note('quill', false, `+${late}`), true)
    stage.frame(.016, sim, sim.input); hud.progress(1); requestAnimationFrame(loop); if (ready) hud.loaded(true); else { ready = true; if (go()) { hud.go(); void fq.then(() => hud.loaded(true)) } else hud.loaded() }
    // 第一章不排其他章的模型。否則在等巢鳥時按起飛，背景工作也會被 hurry 一起喚醒。
    if (sim.phase === 'title') {
      const prep = stage.warmFlight().then(() => next === 0 || next === 13 || MISSIONS[next]?.sea ? stage.kin() : stage.more()).then(() => stage.finishWarmup())
      void prep.then(() => sim.phase === 'title' && !busy && save.mission > 6 && next !== 13 && !MISSIONS[next]?.sea ? stage.prep(1 - place) : undefined).catch(console.error)
    } if (!framed) void (screen.orientation as any)?.lock?.('landscape').catch(() => { })
  } catch (e) { console.error(e); hud.progress(0, '沒有載入完成') }
}
if (REC) (window as any).__bake = () => import('./dev/bake')   // 只有離線烘焙的版本才有
/** 除錯與量測入口：跳關、機器人、解除格數上限都在這裡。只要碰到它，這一頁就不再寫玩家的進度（見 store）；要測存檔請用 ?lab=1，那是另一份 */
const GAME = {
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
    async bot(on = true) { bot = on ? new (await import('./dev/bot')).Bot() : null },
    turbo(n: number) { turbo = n },   // 測試用：邏輯加速，畫面與轉場照真實時間
    set(o: any) { Object.assign(save, o); store(); sim.applyUpgrades() }, reset() { localStorage.removeItem(LAB); location.reload() },
    /** 不經過畫面更新率快轉 sec 秒，最後畫一張 */
    step(sec: number, h = 1 / 60, until?: (s: Sim) => boolean) { manual = true; let t = 0; for (; t < sec; t += h) { advance(h); if (sim.phase === 'fly' && stage.view === 'chase') stage.frame(h, sim, sim.input, sec - t < .3); if (until?.(sim)) break } if (sec > 4) hud.clearCaption(); miniT = 0; stage.frame(h, sim, sim.input); ui(h); return t },
    frame(h = 1 / 60) { stage.frame(h, sim, sim.input) }, manual(v: boolean) { manual = v; pace.reset() }, pace, warmTo(k: number) { still = k }, moods: MOODS,
}
Object.defineProperty(window, '__game', { configurable: true, get() { lab = true; return GAME } })
void boot()
