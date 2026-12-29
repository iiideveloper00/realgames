import './ui/style.css'
import { active, delay, freeze } from './core/timers'
import { Game } from './game/game'
import { makeDay } from './game/daily'
import { migrate, behind, isolateMeasurement } from './save'
import { Panels } from './ui/panels'
import { I } from './ui/icons'
import { gen } from './gen/gen'
import { pace } from './core/pace'
import { later } from './core/later'

gen.open() // 兩條背景執行緒最先叫起來

// 一打開就是首頁：靜態圖先鋪著、播放鈕馬上能按，真正的世界在後面準備
const w = window as unknown as { __tap?: number }, root = document.getElementById('ui')!, cover = document.getElementById('cover'), marks: [number, string][] = [[Math.round(performance.now()), '程式碼']]
pace.free = new URLSearchParams(location.search).get('uncap') === '1'
if (pace.free) isolateMeasurement()
const g = new Game(document.getElementById('view') as HTMLCanvasElement), ui = new Panels(g, root); ui.home(); if (w.__tap) ui.tap('go'); w.__tap = 0
// 載入失敗自動重試過的網址，不讓日後重開一直跳過首頁。
if(new URLSearchParams(location.search).has('bootRetry')){
  const u=new URL(location.href)
  u.searchParams.delete('bootRetry');u.searchParams.delete('play')
  history.replaceState(history.state,'',u)
}
root.insertAdjacentHTML('beforeend', `<div class="rot" aria-label="把手機橫過來">${I.phone}</div>`)
// 停住的理由：切到背景、入口網站開了選單、手機直拿、顯示晶片被收回。只要還有一個，畫面、時間與聲音全停；都沒了就從原地接著動
const hold = new Set<string>(), framed = window.top !== window
const held = new Map<number, HTMLElement>()
let resetClock = false
let pausedAnimations: Animation[] = []
function halt(k: string, on: boolean) {
  if (on === hold.has(k)) return
  const was = hold.size > 0
  if (on) hold.add(k)
  else hold.delete(k)
  if (was === !!hold.size) return
  freeze(on)
  if (on) {
    pace.suspend()
    held.clear()
    ui.unhold(); ui.flushVolumes?.()
    g.cancelInput()
    if (g.ready && g.mode !== 'title' && g.mode !== 'load') g.persist()
    pausedAnimations = document.getAnimations().filter(a => a.playState === 'running')
    for (const a of pausedAnimations) a.pause()
  } else {
    resetClock = true
    g.input.interrupt()
    for (const a of pausedAnimations) if (a.playState === 'paused') a.play()
    pausedAnimations = []
  }
  g.audio.away(on)
}
for (const type of ['pointerdown', 'keydown', 'click']) addEventListener(type, e => {
  if (hold.size && !(e.target as Element)?.closest?.(hold.size===1&&hold.has('lost')?'.reload':'.rot')) { e.preventDefault(); e.stopImmediatePropagation() }
}, true)
document.addEventListener('visibilitychange', () => {
  halt('hidden', document.hidden)
  if (g.ready && g.mode === 'play' && !framed && document.hidden) g.pause()
})
addEventListener('message', (e) => { if (e.origin === location.origin && e.source === parent && framed && e.data?.type === 'portal-pause' && typeof e.data.paused === 'boolean') halt('portal', e.data.paused === true) })
// 不以玩家下一次觸控直接重載，讓本人決定何時離開未存的一局。
const conflict = document.createElement('button')
conflict.className = 'conflict'; conflict.textContent = '進度衝突・重讀'
conflict.onclick = () => { if (behind()) location.reload() }
root.appendChild(conflict)
{ const m = matchMedia('(orientation:portrait) and (max-width:700px)'), f = () => halt('tall', m.matches); m.addEventListener('change', f); f(); root.querySelector('.rot')!.addEventListener('click', () => ui.full()) }
for (const t of ['pointerup', 'keydown']) addEventListener(t, () => g.audio.sync(), true) // 瀏覽器要真的按過才給出聲音：沒開成就下一次再試
// 左手還按著搖桿時，瀏覽器不會替第二根手指送出 click：自己補一個
const HIT = 'button,[data-a],[data-s],[data-do]'; let synth = 0, twin: HTMLElement | null = null
document.addEventListener('pointerdown', (e) => { const b = e.pointerType === 'touch' && !e.isPrimary ? ((e.target as Element).closest?.(HIT) as HTMLElement | null) : null; if (b) held.set(e.pointerId, b) }, true)
document.addEventListener('pointerup', (e) => { const b = held.get(e.pointerId); held.delete(e.pointerId); if (b && document.elementFromPoint(e.clientX, e.clientY)?.closest(HIT) === b) { synth = performance.now(); twin = b; b.click() } }, true)
document.addEventListener('pointercancel', (e) => held.delete(e.pointerId), true); document.addEventListener('click', (e) => { if (e.isTrusted && twin && performance.now() - synth < 400 && (e.target as Element).closest?.(HIT) === twin) { twin = null; e.stopImmediatePropagation(); e.preventDefault() } }, true)
addEventListener('resize', () => { if (g.ready) g.engine.resize() }); addEventListener('contextmenu', (e) => e.preventDefault())
const back = () => { if (hold.size) return true; if (!g.ready) return ui.back() || document.body.classList.contains('queued'); if (g.mode === 'load') return true /* 換地圖時不離開 */; if (g.mode === 'nest') { if (!ui.back()) g.leaveNest() } else if (g.mode === 'play') g.pause(); else if (g.mode === 'pause') g.resume(); else return ui.back(); return true }
addEventListener('keydown', (e) => { if (e.code === 'Escape' && !e.repeat && g.mode !== 'play') { e.stopImmediatePropagation(); back() } }, true)
void import('@capacitor/app').then(({ App }) => { void App.addListener('pause', () => halt('app', true)); void App.addListener('resume', () => halt('app', false)); return App.addListener('backButton', () => { if (!back()) void App.exitApp() }) }).catch(() => {})
// 顯示晶片被系統收回：停在暫停頁，還回來之後補畫環境光再繼續
{
  const c=g.engine.r.domElement, retry=document.createElement('button')
  retry.className='reload rnd'; retry.innerHTML=I.again; retry.setAttribute('aria-label','重新開啟')
  retry.onclick=()=>location.reload()
  let timer=0, attempt=0
  c.addEventListener('webglcontextlost',e=>{
    e.preventDefault(); halt('lost',true); attempt++
    if(g.mode==='play')g.pause()
    clearTimeout(timer)
    timer=window.setTimeout(()=>root.appendChild(retry),12000)
  })
  c.addEventListener('webglcontextrestored',()=>{
    if(!g.ready){root.appendChild(retry);return}
    const id=attempt
    void g.engine.revive().then(()=>{
      if(id!==attempt)return
      clearTimeout(timer); retry.remove(); halt('lost',false)
    }).catch(()=>root.appendChild(retry))
  })
}
await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))) // 首頁先畫出來，再開始做重的事
void g.audio.start(true).catch(() => {}) // 裝置若要求手勢，按下開始時再試
g.hud.warm(true) // 遊戲中的介面先在封面底下真的畫一次，瀏覽器才不會在按下開始那一刻才準備；留到可以玩之前才收，太早收會被載入的工作擠掉、等於沒畫
await g.init((k, t) => { document.body.style.setProperty('--loaded', String(k)); marks.push([Math.round(performance.now()), t]) }).catch((x) => { document.body.classList.remove('queued'); for (const b of root.querySelectorAll('.go')) { b.innerHTML = I.again; b.setAttribute('aria-label','再試一次') } root.addEventListener('click', () => location.reload(), true); throw x }) // 準備失敗：播放鈕變成重來，按了重新載入

let last = performance.now(), manual = false, drawn = 0, measured = false
const drop = () => g.lower()
const tick = (t: number) => {
  requestAnimationFrame(tick); if (manual || hold.size || document.hidden) { last = t; return }
  if (resetClock) { resetClock = false; last = t; return }
  const idle=g.mode==='title'||g.mode==='result'
  if(idle&&!pace.free&&t-last<32)return
  if (!pace.due(t)) return; const ms = pace.smooth(t - last), real = Math.min(0.5, ms / 1000), t0 = performance.now(); last = t; g.frame(Math.min(0.05, real), real); later.tick()
  if (idle || g.mode === 'pause' || g.mode === 'load') pace.suspend()
  else pace.note(ms, performance.now() - t0, drop)
  if (cover && !measured && g.mode==='play' && g.input.enabled) {
    measured=true
    marks.push([Math.round(performance.now()),'首格可操作'])
  }
  if (cover && !document.body.classList.contains('queued') && g.mode !== 'load' && ++drawn === 2) { cover.classList.add('off'); delay(() => cover.remove(), 700) }
}
requestAnimationFrame(tick); { let n = 0; const go = () => { if (hold.size) { void active().then(go); return } if (++n < 3) { if (n === 2) g.hud.warm(false); requestAnimationFrame(go) } else { later.hurry(false); ui.ready(); (w as { __up?: number }).__up = 1; marks.push([Math.round(performance.now()), '可以玩']) } }; requestAnimationFrame(go) } // 第一次畫世界：留在進度條底下畫完，再開始玩
addEventListener('pointerdown', () => { if (g.shot > 0) g.shot = 0 }) // 開場帶看大甲蟲的鏡頭：點一下就跳過
/** 除錯入口：跳關、傳送、加速模擬、讀統計 */
Object.assign(window, { __game: { get g() { isolateMeasurement(); return g }, marks, stats: () => ({ ...g.engine.stats(), cap: pace.free ? 0 : pace.cap, pace: [...pace.log], hz: Math.round(1000 / pace.period), later: later.left, mission: g.save.mission, run: structuredClone(g.run), step: g.step, mode: g.mode, food: g.save.food, eggs: g.eggs, workers: g.colony.workers, followers: g.colony.followers, ants: g.colony.ants.reduce<Record<string, number>>((o, a) => ((o[a.st] = (o[a.st] ?? 0) + 1), o), {}) }), get ui() { isolateMeasurement(); return ui }, go: (i: number) => { isolateMeasurement(); ui.hide(); if (g.mode === 'nest') { if (!ui.back()) g.leaveNest() } void g.startMission(i) }, day: (key: string, team = 'worker') => { isolateMeasurement(); ui.hide(); return g.start({ kind: 'day', day: makeDay(key), team }) }, play: (ch: 0 | 1 | 2, i: number) => { isolateMeasurement(); ui.hide(); return g.start({ kind: 'story', ch, i }) }, free: (map: 'yard' | 'kitchen' | 'pot') => { isolateMeasurement(); ui.hide(); return g.start({ kind: 'free', map }) }, rain: async (level=1, finale=false) => {
    isolateMeasurement(); ui.hide()
    await g.start({kind:'story',ch:2,i:level===2?7:6})
    const s=g.burrow?.sim
    if (!s) throw Error('雨夜地下城載入失敗')
    if (finale) {
      s.build(s.stages-1)
      while (s.guide.length) {
        const old=s.target
        s.stroke(s.guide,true)
        if (old===s.target) break
      }
      s.march=s.end
      for (const a of s.springs) s.cut(a.from,a.to)
      s.dirty=true
      g.frame(.016,.016)
      for (const a of s.springs) a.front=a.path.length
      s.flood=.001
    }
  }, living: async (level=1, finale=false) => {
    isolateMeasurement(); ui.hide()
    await g.start({kind:'story',ch:2,i:level===2?9:8})
    const view=g.living
    if (!view) throw Error('活的橋載入失敗')
    if (finale) {
      const s=view.sim
      s.links=11; s.stage=s.count-1; s.solved=s.need; s.finish=.001
      g.frame(.016,.016)
    }
  }, garden: async (level=1,at='') => {
    isolateMeasurement(); ui.hide()
    await g.start({kind:'story',ch:2,i:level===2?12:11})
    if (!g.garden) throw Error('切葉花園載入失敗')
    if (at) g.garden.preview(at)
  }, march: async (at=0) => {
    isolateMeasurement(); ui.hide()
    await g.start({kind:'story',ch:2,i:10})
    if (!g.march) throw Error('大搬家載入失敗')
    if (at) g.march.preview(at)
  }, makeDay, migrate, tp: (x: number, z: number, fx = 0, fz = 1) => { isolateMeasurement(); g.player.spawn(x, z, fx, fz) }, manual: (v: boolean) => { isolateMeasurement(); manual = v }, run: (sec: number, dt = 1 / 60) => { isolateMeasurement(); const r = g.engine.render; g.engine.render = () => {}; for (let i = 0; i < sec / dt; i++) g.frame(dt, 0.016); g.engine.render = r; g.frame(dt, 0.016) } } })

if (import.meta.env.MODE !== 'production') { void import('./dev/bake').then((m) => Object.assign(window, { __bake: m.baker(g), __env: (id: 'clear') => m.bakeEnv(g, id), __skies: m.skies })); void import('./dev/pilot').then((m) => Object.assign(window, { __pilot: m.pilot(g) })) }
