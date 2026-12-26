import * as THREE from 'three'
import { App as CapApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { clamp } from './core/math'
import { GameAudio } from './core/audio'
import { Controls } from './core/input'
import { Hud, type GoalV } from './ui/hud'
import { Sim } from './game/sim'
import { DAILY, FREE, MISSIONS } from './game/missions'
import { Plan, SKY_NAME, planFor } from './game/daily'
import { FEATHERS, KEY, NAMES, SEASON_NAME, TRAITS, YEAR, collect, grow, life, nextFeather, parseSave } from './game/save'
import { featherImage } from './birds/coat'
import { RIM, Stage, TIERS } from './world/stage'
import { frame, longest, slice } from './core/slice'
import { SeasonK, current } from './world/atmos'
import { forestAt, heightAt, surfaceAt } from './world/terrain'
import { GameMap, MapState } from './ui/map'
import { QUARRY } from './game/ai'

const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)) } catch { } }
const raw = (() => { try { return localStorage.getItem(KEY) } catch { return null } })()
const save = parseSave(raw), hud = new Hud(), audio = new GameAudio(), stage = new Stage(document.getElementById('c') as HTMLCanvasElement), ctl = new Controls(hud.pad, hud.stick, hud.knob, hud.tuck, hud.brake)
const mobile = matchMedia('(pointer: coarse)').matches || Capacitor.isNativePlatform()
let sim: Sim, paused = false, ready = false, busy = false, bot: any = null, tierAuto = save.quality < 0, manual = false, now = () => new Date()
const applyOpt = () => { audio.volume(save.music * save.vol, save.sfx * save.vol); ctl.invert = save.invert; document.body.classList.toggle('inv', save.invert) }
hud.click = () => { audio.start(); audio.tick() }
addEventListener('pointerdown', () => audio.start(), { capture: true })

// ---------- 流程 ----------
const wait = (ms: number) => new Promise(r => setTimeout(r, ms))
let fq: Promise<void> = Promise.resolve()
/** 暗一下再換場；連續要求時排隊，不會漏掉任何一次 */
function fade(f: () => void | Promise<void>) { return fq = fq.then(async () => { busy = true; stage.dimTo = 1; hud.bye(); await wait(330); stage.dim = 1; try { await f() } catch (e) { console.error(e) } finally { await wait(70); stage.dimTo = 0; busy = false } }) }
const TITLE_SKY: Record<SeasonK, string> = { spring: 'day', summer: 'day', autumn: 'warm', winter: 'clear' }
const flown = () => save.mission >= 2
/** 每一章一個圖：熱氣流、俯衝、暴風、金鵰、樹冠、河口、伴侶、大群 */
const CH_ICON = ['thermal', 'tuck', 'storm', 'eagle', 'tree', 'wave', 'mate', 'swarm']
/** 守巢開場：先看巢和孩子幾秒，再回到飛行 */
let intro = 0
/** 首頁的巢：帶過獵物回家以後才看得到。章節裡孩子跟著故事長大，之後跟著成長點數 */
function homeOf() { if (!save.prey && !save.mission) return null; const m = save.mission, L = sim.life; return m < 4 ? { look: MISSIONS[m].look!, k: clamp([.1, .5, .3, .5][m] + save.prey * .08) } : { look: L.look, k: L.k } }
/** 巢裡的羽毛：先放收藏到的，再放平常帶回來的 */
function plumesOf() { const L = FEATHERS.filter((_, i) => save.fe >> i & 1).map(f => ({ kind: f.kind, cell: f.cell })); for (const k of ['pigeon', 'duck', 'snipe', 'starling'] as const) for (let n = 0; n < Math.min((save.cnt[k] ?? 0) * 2, 6) && L.length < 18; n++) L.push({ kind: k, cell: [1, 3, 5][n % 3] }); return L }
/** 首頁的巢拍一張小圖留著，下次開頁一開始就看得到自己的家 */
let shotT = 0
function homeShot() {
  const key = JSON.stringify([stage.home, save.fe, save.prey, sim.life.s]); try { if (localStorage.getItem('falcon-sky-home-k') === key) return } catch { return }
  const c = document.createElement('canvas'), r = stage.r.domElement; c.width = 896; c.height = Math.round(896 * r.height / r.width); c.getContext('2d')!.drawImage(r, 0, 0, c.width, c.height)
  c.toBlob(b => { if (!b || b.size > 260e3) return; const f = new FileReader(); f.onload = () => { try { localStorage.setItem('falcon-sky-home', f.result as string); localStorage.setItem('falcon-sky-home-k', key) } catch { } }; f.readAsDataURL(b) }, 'image/webp', .74)
}
function toTitle() {
  paused = false; intro = 0; const L = sim.life, story = !flown(); sim.phase = 'title'; stage.view = 'title'; stage.company = !story && L.i === 4 ? 1 : !story && L.i === 5 ? 2 : 0; stage.setHome(homeOf()); void stage.feathers(plumesOf()); shotT = 1.6; stage.resetShow(); stage.mood(TITLE_SKY[L.s], story ? 'spring' : L.s); hud.show(false); hud.clearCaption(); ctl.enabled = false; ctl.release(); audio.play('home')
  const next = Math.min(save.mission, MISSIONS.length), end = next >= MISSIONS.length, plan = flown() ? today() : null, done = plan && save.today.k === plan.key && save.today.bits
  const daily = plan ? { t: '今日飛行', icon: 'day' as const, done: !!done, go: goDaily } : null, chapter = { t: '起飛', icon: 'wSharp' as const, go: () => start(next, true) }
  const free = save.done ? [{ t: '自由翱翔', icon: 'wLong' as const, go: () => start(FREE) }] : []
  try { localStorage.setItem('falcon-sky-sky', story ? 'spring' : L.s) } catch { }
  hud.title({
    main: end ? { ...daily!, t: '起飛', icon: 'wSharp' as const } : chapter, more: [...(end || !daily ? [] : [daily]), ...free], page: next >= 4 ? 1 : 0, settings: () => options(toTitle), map: openMap,
    missions: MISSIONS.map((m, i) => ({ n: m.name, icon: CH_ICON[i], open: i <= save.mission, cur: i === next, bits: save.stars[i] ?? 0, at: i === next && save.at?.i === i ? [save.at.s, save.at.n] as [number, number] : undefined, go: () => start(i, i === next) })),
    life: flown() ? { name: L.name, k: L.all, go: family } : null,
  })
}
/** 今天這一局；季節以今天第一次打開時的家族為準，飛完也不會中途換題目 */
function today(): Plan { const p = planFor(now(), save.pts); if (save.today.k !== p.key) { save.today = { k: p.key, bits: 0, best: 0, n: 0, p: save.pts }; store() } return planFor(now(), save.today.p ?? save.pts, save.today.n) }
const goalV = (g: { icon: string; v: string; text: string }, on: boolean, fresh = false): GoalV => ({ icon: g.icon, v: g.v, t: g.text, on, fresh })
function goDaily() { sim.plan = today(); start(DAILY) }
/** 明天的預告：任務和天候，兩顆圖示 */
const TASK_ICON: Record<Plan['a'], string> = { pigeon: 'flock', duck: 'wave', snipe: 'flock', chase: 'tree', murmur: 'swarm', pair: 'mate', teach: 'family', eagle: 'eagle' }, SKY_ICON: Record<string, string> = { day: 'sun', warm: 'sun', mist: 'mist', storm: 'storm', dusk: 'day', clear: 'sun', snow: 'snow' }
function family() {
  const L = sim.life; hud.show(false)
  hud.family({ year: L.year, k: L.all, names: save.fam.slice(-9).map(f => NAMES[f.n % NAMES.length]), feathers: FEATHERS.map((f, i) => ({ c: featherImage(f.kind, f.cell), n: f.name, how: f.how, icon: f.icon, h: f.have(save), have: !!(save.fe >> i & 1) })), next: nextFeather(save)?.i ?? -1, stats: [['day', `${save.days}`, '飛行的日子'], ['prey', `${save.prey}`, '帶回巢的獵物'], ['tuck', `${Math.round(save.best)}`, '最快俯衝時速'], ['quill', `${save.top}`, '最高得分']],
    traits: save.done ? TRAITS.map(t => ({ n: t.name, s: t.sub, icon: t.icon, up: t.up, dn: t.dn })) : null, trait: save.trait, pick: i => { save.trait = i; store() }, back: toTitle })
}
/** on：接著上次做到的那一步 */
function start(i: number, on = false) {
  if (i === DAILY && !sim.plan) sim.plan = today()
  void fade(async () => { hud.hidePanel(); await frame(); stage.hurry = true; await (i ? stage.more() : stage.first()); stage.hurry = false; const m = sim.missionOf(i), L = sim.life; stage.mood(i === FREE ? TITLE_SKY[L.s] : m.mood, i === FREE ? L.s : m.season); if (m.wind) current.wind = m.wind; else current.wind = current.storm > .5 ? 6 : 5; await frame(); const at = on && save.at?.i === i ? save.at : undefined; sim.begin(i, false, at); if (at) { Object.assign(sim.st, at.st); sim.topSpeed = at.v ?? 0 } trail = []; stuckK = ''; intro = m.raid && !at && sim.tries === 0 ? 2.7 : 0; if (intro) { stage.setNest(m.look ?? L.look, false); stage.raise = .17; stage.view = 'nest' } else stage.view = 'chase'; stage.cut(); hud.show(!intro); hud.flash('transparent'); ctl.touched = 0; paused = false; ctl.release(); ctl.enabled = !intro; last = 0; teachT = 0 })
}
function options(back: () => void) {
  hud.settings({ v: save, set: (k, v) => { (save as any)[k] = v; if (k === 'quality') { tierAuto = v < 0; if (v >= 0) stage.setTier(v); slowN = 0 } applyOpt(); store() }, btns: [{ t: '返回', main: true, icon: 'play', go: () => { hud.hidePanel(); back() } }] })
}
function pause() {
  if (paused || sim.phase !== 'fly' && sim.phase !== 'nest' || busy) return; paused = true; ctl.enabled = false; ctl.release(); store(); hud.show(false); hud.clearCaption()
  hud.pause({ vol: save.vol, set: v => { save.vol = v; applyOpt(); store() }, go: () => { hud.hidePanel(); resume() }, map: sim.phase === 'fly' && !intro ? openMap : null, retry: () => start(sim.mi), home: () => void fade(toTitle) })
}
// ---------- 地圖 ----------
const map = new GameMap(); map.mount(hud.miniBox); let trail: number[] = [], trailT = 0
const KIND: Record<string, string> = { thermal: '上升氣流', nest: '巢', prey: '獵物', eagle: '金鵰', mate: '伴侶', swarm: '椋鳥群' }
/** 地圖上要畫的東西：自己、巢、目標、看得到的其他鳥 */
function mapState(): MapState {
  const s = sim, f = s.falcon, on = s.phase === 'fly', m = on ? s.marker : null, tp = m?.p ?? (on && s.lock ? s.lock.p : on && s.eagleLock ? s.eagle.p : null), pins: MapState['pins'] = [], n = QUARRY[s.flock.k?.id ?? 'pigeon'].name
  const add = (ok: boolean, p: THREE.Vector3, kind: any, name: string) => { if (ok && !(tp && Math.hypot(p.x - tp.x, p.z - tp.z) < 60)) pins.push({ x: p.x, z: p.z, kind, name }) }
  if (on) { add(s.flock.active, s.flock.c, 'flock', n); add(s.murmur.on, s.murmur.c, 'swarm', '椋鳥群'); add(s.mate.mode !== 'off', s.mate.p, 'mate', '伴侶'); add(!['off', 'leave'].includes(s.eagle.mode), s.eagle.p, 'eagle', '金鵰'); const q = s.kids.birds.find(k => k.st !== 'off'); if (q) add(true, q.p, 'family', '孩子') }
  return { you: on ? { x: f.pos.x, z: f.pos.z, a: Math.atan2(f.vel.x, -f.vel.z) } : null, nest: { x: s.nest.x, z: s.nest.z }, radius: s.radius, trail, pins, target: tp ? { x: tp.x, z: tp.z, kind: m?.kind ?? (s.eagleLock ? 'eagle' : 'flock'), name: m?.kind === 'flock' || !m && !s.eagleLock ? n : KIND[m?.kind ?? 'eagle'] } : null }
}
function openMap() {
  if (!ready || busy || map.isOpen || sim.phase !== 'fly' && sim.phase !== 'title') return
  const fly = sim.phase === 'fly'; if (fly && !paused) { paused = true; ctl.enabled = false; ctl.release(); store(); hud.show(false); hud.clearCaption() }
  const p = hud.mapPanel(closeMap); map.open(p, mapState()); if (!fly) return
  // 飛到一半打開的地圖：五秒沒有碰它就自己關掉、接著飛；叉叉外圈會慢慢繞滿
  const x = p.querySelector('.x') as HTMLElement, again = () => { clearTimeout(mapT); x.classList.remove('idle'); void x.offsetWidth; if (down <= 0) { x.classList.add('idle'); mapT = window.setTimeout(() => { if (map.isOpen) closeMap() }, 5000) } }; let down = 0
  p.addEventListener('pointerdown', () => { down++; again() }); for (const n of ['pointerup', 'pointercancel']) p.addEventListener(n, () => { down = Math.max(0, down - 1); again() }); p.addEventListener('wheel', again, { passive: true }); again()
}
let mapT = 0
function closeMap() { clearTimeout(mapT); map.close(); hud.hidePanel(); if (sim.phase === 'fly') resume(); else toTitle() }
hud.miniBox.addEventListener('click', () => { hud.click(); openMap() })
function resume() { paused = false; const fly = sim.phase === 'fly' && !intro; ctl.enabled = fly; hud.show(fly); last = 0 }
hud.onPause(() => { hud.click(); pause() })
function onFail() { const m = sim; hud.clearCaption(); ctl.enabled = false; ctl.release(); audio.lose(); audio.play(null); setTimeout(() => { if (sim.phase !== 'fail') return; hud.show(false); hud.result({ ok: false, title: m.failWhy, tip: m.tries > 1 ? m.failTip : '', btns: [{ t: '再試一次', main: true, icon: 'retry', go: () => start(m.mi, true) }, { t: '回標題', icon: 'home', go: () => void fade(toTitle) }] }) }, 900) }
/** 結算的共同部分：分數、評價、成長、羽毛 */
function card() {
  const r = sim.res!, g = sim.mission.goals, seen = sim.daily ? save.today.bits : save.stars[sim.mi] ?? 0
  return {
    ok: true, score: { n: r.score, rec: r.record && r.best > 0 }, goals: g.map((x, i) => goalV(x, !!((r.bits | seen) & (2 << i)), !!(r.fresh & (2 << i)))),
    life: flown() || sim.mi > 0 ? { a: r.from.year === r.to.year ? r.from.all : 0, b: r.to.all } : undefined, feathers: r.feathers.map(f => ({ c: featherImage(f.kind, f.cell), n: f.name })),
  }
}
function onComplete() {
  const i = sim.mi, m = sim.mission; if (save.at?.i === i) save.at = undefined; store(); audio.win(); ctl.enabled = false; hud.show(false)
  if (i === 3 || i === 7) { outro(i); return }
  if (sim.daily) {
    const d = now(); d.setDate(d.getDate() + 1); const t = planFor(d, save.pts)
    hud.result({ ...card(), title: m.name, next: [TASK_ICON[t.a], SKY_ICON[t.mood]], btns: [{ t: '回到崖上', main: true, icon: 'home', go: () => void fade(toTitle) }, { t: '再飛一次', icon: TASK_ICON[today().a] as any, go: goDaily }] }); return
  }
  hud.result({ ...card(), title: m.reward!, btns: [{ t: '下一章', main: true, icon: 'wSharp', go: () => start(i + 1) }, { t: '回標題', icon: 'home', go: () => void fade(toTitle) }] })
}
function outro(i: number) {
  const one = i === 3
  void fade(() => { stage.view = 'outro'; stage.resetShow(-700); stage.mood(one ? 'warm' : 'dusk', one ? 'summer' : 'autumn'); audio.play(one ? 'soar' : 'dusk'); hud.hidePanel() }).then(async () => {
    const say = async (a: string, t: number) => { if (sim.phase === 'outro') { if (a) hud.caption(a, t - 700); await wait(t) } }
    await wait(1400); if (one) { await say('第四十二天', 5200); audio.beg(.05); await say('', 3600); await say('牠們飛起來了', 6200) }
    else { await say('', 3200); audio.kak(4, .06); await say('再見，孩子們', 5600); await say('', 1800); await say('明年春天見', 5000) }
    if (sim.phase !== 'outro') return
    hud.result({ ...card(), title: one ? '牠們準備好了' : '牠們學會了', btns: [one ? { t: '第二季', main: true, icon: 'wSharp', go: () => start(4) } : { t: '今日飛行', main: true, icon: 'day', go: goDaily }, { t: '回標題', icon: 'home', go: () => void fade(toTitle) }] })
  })
}
function back() { if (!ready) return true; if (map.isOpen) { closeMap(); return true } if (paused) { hud.hidePanel(); resume(); return true } if (sim.phase === 'fly' || sim.phase === 'nest') { pause(); return true } if (sim.phase !== 'title') { void fade(toTitle); return true } if (document.querySelector('#panel.res')) { toTitle(); return true } return false }
if (Capacitor.isNativePlatform()) void CapApp.addListener('backButton', () => { if (!back()) void CapApp.exitApp() })
ctl.onKey = k => { if (k === 'Escape' || k === 'KeyP') { back(); return true } if (k === 'KeyM') { if (map.isOpen) closeMap(); else openMap(); return true } if ((k === 'Enter' || k === 'Space') && !ready) { document.getElementById('go')?.click(); return true } if ((k === 'Enter' || k === 'Space') && document.querySelector('#panel .bt.main') && !document.querySelector('#panel.hide')) { (document.querySelector('#panel .bt.main') as HTMLElement).click(); return true } return false }

// ---------- 事件：聲音、粒子、字卡 ----------
let teachT = 0, nestDone = false, tauntT = 0, stormT = 3, flockT = 2
const once = (bit: number) => { if (save.tips & bit) return false; save.tips |= bit; store(); return true }
const vib = (n: number | number[]) => { try { if (mobile) navigator.vibrate?.(n) } catch { } }
const lookOf = () => sim.mission.look ?? sim.life.look
function events() {
  const f = sim.falcon, P = stage.parts, L = sim.events.splice(0)
  for (const [e, d] of L) switch (e) {
    case 'mission': hud.caption(d.name, 2000, intro || sim.mi === 0 && !save.mission ? [] : d.goals.map((g: any) => goalV(g, false))); break
    case 'step': teachT = 0; if (sim.mi === save.mission && sim.mi < MISSIONS.length) { save.at = sim.step ? { i: sim.mi, s: sim.step, n: sim.mission.steps.length, t: Math.round(sim.t0), v: sim.topSpeed, st: { ...sim.st } } : undefined; store() } break
    case 'mote': audio.spark(((d.n - 1) % 5) + 1); vib(10); P.emit(4.9, d.p, f.vel.clone().multiplyScalar(.7), 7, 3, .16, .9); break
    case 'stepDone': audio.step(); vib(18); hud.pop(); break
    case 'style': audio.spark(d.chain); hud.style(d.name, d.p, d.chain); if (d.name === '時速三百' || d.name === '低空拉起') { audio.boom(); stage.shake = Math.max(stage.shake, .5) } if (d.name === '貼樹掠過') audio.rustle(); break
    case 'lock': audio.lock(); break
    case 'lostLock': audio.tick(); break
    case 'slowmo': audio.slowmo(); break
    case 'hit': audio.hit(); vib([30, 20, 60]); stage.shake = 1; stage.punch = 1; hud.flash('#ffffff66', 300); P.emit(0, d.p, d.v.clone().multiplyScalar(.5), d.k === 'duck' ? 60 : 46, 5, .075, 3.4, d.k === 'starling' ? .35 : d.k === 'pigeon' ? 1 : .75); d.gift ? P.emit(1, d.p, d.v.clone().multiplyScalar(.7), 4, 1.2, .16, .5, .7) : P.emit(1, d.p, d.v.clone().multiplyScalar(.3), 5, 1.5, .55, .7, .7); if (d.k === 'duck') audio.quack(.12); break
    case 'miss': audio.tuck(); break
    case 'tooSlow': audio.thud(.4); hud.note('up', true); break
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
    case 'kidMiss': if (sim.cur.id === 'watch') hud.note('prey', true); break
    case 'newFood': break
    case 'crows': audio.caw(.3); setTimeout(() => audio.caw(.26), 420); hud.note('crow', true); break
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
    case 'nest': {
      hud.show(false); ctl.enabled = false; ctl.release(); store(); nestDone = false; audio.play('home'); const k = lookOf(), storm = sim.mission.food; void fade(async () => { if (!stage.brood) { stage.hurry = true; await stage.kin(); stage.hurry = false } void stage.feathers(plumesOf()); stage.setNest(k, d.fed, d.kind); stage.view = 'nest' })
      if (d.fe.length) setTimeout(() => hud.toast(d.fe[0].name, false, 2600), 1200); break
    }
    case 'crash': (/海/.test(d) ? audio.splash() : audio.thud(1)); vib(90); stage.shake = 1.2; P.emit(/海/.test(d) ? 1 : 2, f.pos, ZERO, 16, 4, .6, 1.2); hud.lead(null); stage.dimTo = 1; break
    case 'recover': stage.cut(); stage.dimTo = 0; hud.note('up'); break
    case 'fail': vib(160); stage.shake = 1.3; onFail(); break
    case 'complete': onComplete(); break
  }
}

// ---------- 每幀的介面 ----------
/** 每一步的圖示；找獵物那一步跟著標記走 */
const STEP: Record<string, string> = { steer: 'steer', find: 'thermal', climb: 'up', stoop: 'tuck', pull: 'up', home: 'nest', dive: 'tuck', pick: 'prey', chase: 'sprint', split: 'tuck', join: 'mate', pass: 'mate', lift: 'up', drop: 'drop', watch: 'family', eagle: 'eagle' }
const stepIcons = (m: { kind: string } | null) => sim.mission.steps.map((s, i) => STEP[s.id] ?? (i === sim.step && m ? m.kind : 'flock'))
let stuckK = '', stuckD = 0, stuckT = 0, stuckN = 0
const ZERO = new THREE.Vector3(), tv = new THREE.Vector3(); let forestK = 0, prevTuck = false, aim = false
function ui(dt: number) {
  const f = sim.falcon, fly = sim.phase === 'fly'
  if (!fly) { hud.marker(null); hud.lead(null); hud.teach(null); return }
  const c = sim.cur, m0 = sim.marker, chase = sim.chasing; hud.mode(chase, c.act === 'drop' && !!sim.held, sim.mi === 0 && !save.mission && sim.step < 3); hud.objective(stepIcons(m0), sim.step, c.text); hud.bar(c.bar ? c.bar(sim) : null); hud.lite(sim.mi || save.mission ? 0 : sim.step < 3 ? 2 : 1); hud.gauge(f.vel.length() * 3.6, Math.max(f.pos.y - surfaceAt(f.pos.x, f.pos.z), 0), f.stamina, f.staminaMax, f.lift, f.tired > 0, f.tuck > .35 && f.speed > 24 || f.speed > 42)
  // 一次只留一種記號：遠的時候是帶距離的標記，近到抓得著才換成瞄準圈
  const gift = sim.prize, tg = gift ? gift.p : sim.lock ? sim.lock.p : sim.eagleLock ? sim.eagle.p : chase ? sim.runner.q.p : null, d = tg ? tg.distanceTo(f.pos) : 0, m = m0 ?? (tg && !chase ? { p: tg, kind: sim.eagleLock ? 'eagle' as const : 'prey' as const } : null)
  const can = !!gift && sim.giftK < .87 || !!tg && d > 7 && (chase ? d < (aim ? 60 : 48) : d < (sim.eagleLock ? 175 : 125) + (aim ? 35 : 0) && (f.tuck > .3 || c.id !== 'seek' && f.pos.y > tg.y + (aim ? 12 : 20))), q = can ? stage.project(chase || gift ? tg! : tv.copy(tg!).lerp(sim.lead, clamp(.7 / Math.max(Math.min(sim.ttc, 3), .7)) ** 2), 12) : null; aim = !!q && !q.off
  hud.lead(aim ? { ...q!, k: gift ? 1.15 + (1 - sim.giftK) * 1.3 : chase ? clamp(d / 22, 1, 2.6) : clamp(1 + sim.ttc * .45, 1, 2.8), good: gift ? sim.giftK > .3 : chase ? sim.runner.tired : tv.copy(sim.lead).sub(f.pos).normalize().dot(tv2.copy(f.vel).normalize()) > .985 } : null)
  if (m && !aim && !gift) { const p = stage.project(m.p, 58); hud.marker({ ...p, kind: m.kind, dist: m.p.distanceTo(f.pos) }) } else hud.marker(null)
  if (!paused && (trailT -= dt) < 0) { trailT = 1; trail.push(f.pos.x, f.pos.z); if (trail.length > 240) trail.splice(0, 2) } map.mini(mapState(), sim.t); if (sim.t0 > 14 && sim.mi !== 0 && once(16)) hud.hintMap()
  // 卡住：二十秒都沒有更靠近目標，才出現一句話
  const key = sim.mi + ':' + sim.step, far = c.bar ? -c.bar(sim) * 600 : m ? m.p.distanceTo(f.pos) : 0; if (key !== stuckK || far < stuckD - 25) { if (key !== stuckK) stuckN = 0; stuckK = key; stuckD = far; stuckT = 0 } else if ((stuckT += dt) > 20 && stuckN < 2) { stuckT = 0; stuckN++; hud.toast(c.text, false, 3600) }
  hud.side('food', sim.mission.food ? sim.food : null); hud.side('danger', sim.mission.raid && c.id === 'eagle' ? sim.danger : null)
  // 手勢示範：做對了就消失，卡住一陣子再出現
  teachT += dt; const t = sim.teach
  hud.teach(t && (teachT > .6) ? t : null, sim.nag > 3.5); hud.press(sim.pressing); hud.nudge(!!m && stuckT > 5)
  if (f.stall > .5 && f.stamina > .1 && once(2)) hud.note('tuck', true); if (f.stamina < .3 && !f.carry && !chase && once(4)) hud.note('thermal', true)

}
const tv2 = new THREE.Vector3()
function sound(dt: number) {
  const f = sim.falcon, c = stage.cam.position, v = stage.view, chase = v === 'chase' && sim.phase === 'fly'; forestK += ((heightAt(c.x, c.z) > 0 ? forestAt(c.x, c.z) : 0) - forestK) * (1 - Math.exp(-2 * dt))
  const coast = clamp(1 - (c.x + 1150) / 420), storm = current.snow ? 0 : current.storm; audio.frame({ v: chase ? f.speed : v === 'nest' ? 6 : 13, tuck: f.tuck, load: chase ? f.load : 1, flap: f.flapping, seaAlt: c.y, coast, forest: current.snow ? 0 : forestK * clamp(1 - (c.y - surfaceAt(c.x, c.z)) / 160), storm, lift: f.lift, slow: sim.slow > 0 ? 1 : 0, leaves: chase ? sim.leaves : 0, quiet: v === 'nest' || paused }, dt)
  if (chase) {
    if (ctl.tuck !== prevTuck) { if (ctl.tuck) audio.tuck(); else if (f.speed > 30) { audio.open(); stage.shake = Math.max(stage.shake, .25) } prevTuck = ctl.tuck }
    audio.play(sim.mission.raid && sim.cur.id === 'eagle' ? 'storm' : sim.chasing ? 'chase' : sim.lock || sim.eagle.mode === 'steal' || sim.crows.mode === 'mob' ? 'hunt' : storm > .5 ? 'storm' : (current as any).k === 'dusk' || sim.murmur.on ? 'dusk' : 'soar', 2.2)
    if (sim.murmur.on && !paused) { flockT -= dt; const d = sim.murmur.c.distanceTo(f.pos); if (flockT < 0 && d < 190) { flockT = .5 + Math.random() * .8; audio.murmur(.10 * clamp(1.15 - d / 190)); if (d < 70) audio.whoosh(.18) } }
  }
  if (storm > .5 && !paused) { stormT -= dt; if (stormT < 0) { stormT = 5 + Math.random() * 9; const n = Math.random(); stage.flash = .5 + n * .5; audio.thunder(.45 + n * .55) } }
  if (v === 'nest') { tauntT -= dt; const k = lookOf(); if (tauntT < 0) { tauntT = .5 + Math.random() * .9; if (k > 0 && k < 4) audio.beg(.09); else if (Math.random() < .3) audio.kak(2, .035) } }
}

// ---------- 主迴圈 ----------
let last = 0, slowN = 0, ft = 16, warm = 0, turbo = 1
function tierCheck(ms: number) {   // 連續三秒撐不住就降一級；只降不升，避免來回跳
  ft += (ms - ft) * .05; if (!tierAuto || paused || document.hidden) return; warm++; if (warm < 90) return
  slowN = ft > 27 ? slowN + ms : Math.max(0, slowN - ms * .5); if (slowN > 3000 && stage.tier > 0) { slowN = 0; warm = 0; stage.setTier(stage.tier - 1) }
}
function advance(dt: number) {
  if (!paused && intro > 0 && sim.phase === 'fly') {
    events(); if (hud.cover || (intro -= dt) > 0) return
    intro = 0; stage.view = 'chase'; stage.cut(); stage.dim = 1; hud.show(true); ctl.enabled = true; return
  }
  if (!paused) {
    ctl.update(dt); if (bot) bot.drive(sim); else Object.assign(sim.input, { x: ctl.x, y: ctl.y, tuck: ctl.tuck, brake: ctl.brake })
    sim.update(dt); events()
    if (sim.phase === 'nest' && !nestDone && sim.phaseT > (sim.missionComplete ? 4.6 : 4.2)) { nestDone = true; if (sim.missionComplete) sim.leaveNest(); else void fade(() => { sim.leaveNest(); stage.view = 'chase'; stage.cut(); hud.show(true); ctl.enabled = true; hud.clearCaption() }) }
  }
}
function loop(now: number) {
  requestAnimationFrame(loop); if (!ready || document.hidden || manual) return
  const ms = last ? now - last : 16.7; last = now; const dt = Math.min(ms / 1000, .1); if (ms < 250) tierCheck(ms)
  if (map.isOpen) return   // 大地圖蓋住整個畫面，不必再畫 3D
  for (let i = 0; i < turbo; i++) advance(dt)
  ui(dt); sound(dt); stage.frame(paused ? 0 : dt, sim, sim.input)
  if (shotT > 0 && sim.phase === 'title' && stage.home && !busy && (shotT -= dt) <= 0) homeShot()
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { store(); if (ready) pause(); audio.suspend() } else { last = 0; if (audio.ctx) audio.resume() } })
addEventListener('resize', () => ready && stage.resize()); addEventListener('pagehide', store)
// 系統把顯示記憶體收走時：先存檔，拿回來就重新載入
stage.r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; store(); ctl.enabled = false; audio.suspend()
  setTimeout(() => { hud.show(false); hud.clearCaption(); hud.result({ ok: false, title: '畫面中斷了', btns: [{ t: '重新載入', main: true, icon: 'retry', go: () => location.reload() }] }) }, 1500) }); stage.r.domElement.addEventListener('webglcontextrestored', () => location.reload())

async function boot() {
  try {
    applyOpt(); hud.prime(true); const t0 = save.quality >= 0 ? save.quality : mobile ? 1 : 2; await stage.load(t0, k => hud.progress(k)); sim = new Sim(save); const late = raw ? collect(save).length : 0; if (raw) store(); const home = homeOf(); if (home) { stage.hurry = true; await stage.kin(); await stage.feathers(plumesOf()); stage.hurry = false } hud.prime(false); toTitle(); if (late) setTimeout(() => hud.note('quill', false, `+${late}`), 1600)
    stage.frame(.016, sim, sim.input); hud.progress(1); ready = true; requestAnimationFrame(loop); if ((window as any).__go) { hud.go(); void fq.then(() => hud.loaded(true)) } else hud.loaded(); setTimeout(() => void slice(audio.prep(), () => sim.phase === 'title' ? 6 : 2).then(() => stage.more()), 200); setTimeout(() => { if (sim.phase === 'title') map.mini({ ...mapState(), you: { x: sim.nest.x, z: sim.nest.z, a: 0 } }, -9) }, 1100); void (screen.orientation as any)?.lock?.('landscape').catch(() => { })
  } catch (e) { console.error(e); hud.progress(0, '這台裝置沒辦法開啟 3D 畫面，請更新瀏覽器或系統後再試一次') }
}
/** 除錯與自動測試入口 */
Object.assign(window, {
  __game: {
    get sim() { return sim }, at: (x: number, z: number) => [surfaceAt(x, z), forestAt(x, z)], map, openMap, closeMap, longest, RIM, stage, audio, ctl, hud, save, MISSIONS, TIERS, DAILY, FREE, start, toTitle, goDaily, family, planFor, life, grow, YEAR, pause, resume, get ready() { return ready },
    /** 把「今天」換成別天（測試每日飛行用） */
    date(s: string) { now = () => new Date(s) }, events() { events() },
    stats: () => { const m = stage.r.info.memory; return { calls: stage.stats.calls, tris: stage.stats.tris, geometries: m.geometries, textures: m.textures, trees: stage.forest.shown, tier: stage.tier, frameMs: +ft.toFixed(1), size: [stage.post.rt.width, stage.post.rt.height] } },
    async bot(on = true) { bot = on ? new (await import('./dev/bot')).Bot() : null },
    turbo(n: number) { turbo = n },   // 測試用：邏輯加速，畫面與轉場照真實時間
    set(o: any) { Object.assign(save, o); store(); sim.applyUpgrades() }, reset() { localStorage.removeItem(KEY); location.reload() },
    /** 不經過畫面更新率快轉 sec 秒，最後畫一張 */
    step(sec: number, h = 1 / 60, until?: (s: Sim) => boolean) { manual = true; let t = 0; for (; t < sec; t += h) { advance(h); if (sim.phase === 'fly' && stage.view === 'chase') stage.frame(h, sim, sim.input, sec - t < .3); if (until?.(sim)) break } if (sec > 4) hud.clearCaption(); ui(h); stage.frame(h, sim, sim.input); return t },
    frame(h = 1 / 60) { stage.frame(h, sim, sim.input) }, manual(v: boolean) { manual = v; last = 0 },
  },
})
void boot()
