import { BeeAudio } from './audio'
import { Cell, type LevelId, type Place, type Tier } from './game/contract'
import { Sim } from './game/sim'
import { applyDays, disableSaving, levels, loadSave, nextLevel, saveGame, today } from './game/save'
import { Engine } from './render/engine'
import { el, visible } from './ui/icons'
import { Input } from './ui/input'
import { Hud } from './ui/hud'
import { Panels, settings, isTier } from './ui/panels'
import { Stage } from './ui/stage'
import { Visit } from './ui/visit'
import { seek, type StartOptions } from './ui/seek'

declare global {
  interface Window {
    beeBoot:{ready:boolean; queued:boolean; portal:boolean; failed:boolean; full():Promise<void>; fail():void}
    __game:typeof api
  }
}
const boot=window.beeBoot, query=new URLSearchParams(location.search)
const canvas=el('view') as HTMLCanvasElement, veil=el('veil')
const input=new Input(), hud=new Hud(input), panels=new Panels(), audio=new BeeAudio()
const save=loadSave()
let isolated=false
function isolate() {
  isolated=true
  disableSaving()
}
if (query.get('uncap')==='1') isolate()

// 先記下真正開過蓋的格子，不能用總蜂數去猜今天有沒有孵化。
const oldDate=save.lastDate, before=save.colony.kind.slice()
const born=applyDays(save,today())
let hatch=born?before.findIndex((k,i)=>k>=Cell.Egg && save.colony.kind[i]===Cell.Empty):-1
const sim=new Sim(save)
let resumeLevel:LevelId|undefined
if (save.checkpoint && sim.resume()) {
  resumeLevel=sim.state.level
  // 進行中的巢脾是副本，隔日接回也要推進育幼，否則過關時會把新蜂蓋掉。
  if (oldDate!==save.lastDate) {
    applyDays({...save,lastDate:oldDate,colony:sim.state.colony},save.lastDate)
    sim.checkpoint()
  }
  sim.title()
}
let engine:Engine, stage:Stage, visit:Visit|undefined
let paused=false, frozen=false, waiting=false, resetClock=true, game=false
let baseline=0, loadingTime=0
let complete:(()=>void)|undefined
const holds=new Set<string>()
const framed=window.parent!==window
const portrait=matchMedia('(orientation: portrait)')
const tier=query.get('tier')
if (isTier(tier)) settings.tier=tier
function setTier(name:Tier['name']) {
  if (isTier(name)) { settings.tier=name; engine?.setTier(name) }
}
function persist() {
  if (isolated || !game) return
  sim.checkpoint()
  saveGame(save)
}
function sync() {
  const stop=holds.size>0 || frozen
  input.blocked=stop || boot.failed
  input.enable(game && !paused && !waiting && !stop && sim.state.phase!=='won')
  if (stop || paused) {
    // 高刷新率時，前格的按鍵可能還留在模擬的固定步長緩衝裡。
    sim.input.press=false
    sim.input.tap=null
  }
  audio.pause(stop || paused || waiting)
  if (stop) input.clear()
  resetClock=true
}
let animations:Animation[]=[]
function halt(reason:string,on:boolean) {
  if (holds.has(reason)===on) return
  if (on) holds.add(reason)
  else holds.delete(reason)
  if (on && holds.size===1) {
    animations=document.getAnimations().filter(a=>a.playState==='running' && !el('rotate').contains((a.effect as KeyframeEffect)?.target??null))
    for (const a of animations) a.pause()
    if (game && !paused && !waiting) persist()
  } else if (!holds.size) {
    for (const a of animations) if (a.playState==='paused') a.play()
    animations=[]
  }
  sync()
}
function onVisibility() { halt('hidden',document.hidden) }
document.addEventListener('visibilitychange',onVisibility)
addEventListener('pagehide',()=>halt('page',true))
addEventListener('pageshow',()=>halt('page',false))
addEventListener('message',e=>{
  if (framed && e.source===parent && e.origin===location.origin && e.data?.type==='portal-pause' &&
      typeof e.data.paused==='boolean') halt('portal',e.data.paused)
})
portrait.addEventListener('change',()=>halt('portrait',portrait.matches))
halt('portrait',portrait.matches)
halt('portal',boot.portal)
onVisibility()
addEventListener('resize',()=>engine?.resize())
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault(); halt('lost',true)})
canvas.addEventListener('webglcontextrestored',()=>{engine.resize(); halt('lost',false)})
function unlock() { if (!holds.size && !frozen && !paused) audio.unlock() }
addEventListener('pointerdown',unlock,true)
addEventListener('pointerup',unlock,true)
addEventListener('keydown',unlock,true)
audio.volume(settings.music,settings.sfx)
input.handed(settings.swap)
function fail(error:unknown) {
  console.error(error)
  input.blocked=true
  audio.pause(true)
  boot.fail()
}
function title() {
  complete?.(); complete=undefined
  game=paused=waiting=frozen=false
  visit=undefined
  sim.title()
  audio.quiet()
  hud.reset()
  input.clear()
  visible(veil,false)
  panels.title(resumeLevel??nextLevel(save))
  sync()
}
function begin(place:Place) {
  complete?.()
  waiting=true
  loadingTime=0
  paused=frozen=false
  hud.reset()
  input.clear()
  panels.loading()
  sync()
  void stage.prepare(place,visit?.state??sim.state).catch(fail)
  // 把關卡就緒定義成第一格真的畫完，入口網站暫停時不在 Promise 裡偷換場。
  return new Promise<void>(resolve=>{ complete=resolve })
}
function start(level:LevelId,resume=false,opts?:StartOptions) {
  visit=undefined
  game=true
  baseline=save.colony.bees
  if (!resume || !sim.resume()) {
    sim.seed=opts?.seed
    sim.start(level)
  }
  resumeLevel=undefined
  if (opts) seek(sim,opts,innerWidth/innerHeight)
  return begin(sim.state.place)
}
function tour() {
  game=false
  visit=new Visit(save.colony,hatch)
  void begin('hive')
}
function pause(on:boolean) {
  if (!game || waiting) return
  paused=on
  if (on) { panels.pause(); persist() }
  else panels.play()
  sync()
}
function back() {
  if (holds.size || waiting) return true
  switch (panels.screen) {
    case 'home': return false
    case 'game': pause(true); break
    case 'paused': pause(false); break
    case 'confirm': panels.pause(); break
    default: title()
  }
  return true
}
input.onBack=back
input.onTouch=()=>{ if (sim.state.phase==='intro') sim.skipIntro() }
input.onPress=()=>audio.touch()
input.onDrag=dx=>{ if (!waiting) visit?.drag(dx) }
input.onTap=(x,y)=>{
  if (visit && !waiting) { visit.tap(x,y,stage.fx,audio); return true }
  return game && !paused && !waiting && hud.hit(x,y)
}
input.onButton=cmd=>{
  if (!boot.ready || waiting || boot.failed) return
  if (cmd==='yes') cmd=panels.confirmed
  switch (cmd) {
    case 'play': case 'daily':
      void boot.full()
      void start(cmd==='daily'?'daily':resumeLevel??nextLevel(save),cmd==='play' && !!resumeLevel)
      break
    case 'visit': tour(); break
    case 'home':
      if (paused) { resumeLevel=sim.state.level; persist() }
      title(); break
    case 'settings': panels.settings(); break
    case 'pause': pause(true); break
    case 'resume': pause(false); break
    case 'help': hud.replay(); pause(false); break
    case 'askHome': panels.confirm('home'); break
    case 'askRestart': panels.confirm('restart'); break
    case 'cancel': panels.pause(); break
    case 'restart': void start(sim.state.level); break
    case 'next': void start(nextLevel(save)); break
    case 'portal': if (framed) parent.postMessage({type:'portal-home'},location.origin); break
    default:
      if (panels.change(cmd,!isolated)) {
        if (isTier(cmd)) setTier(cmd)
        if (cmd==='swap') input.handed(settings.swap)
        audio.volume(settings.music,settings.sfx)
      }
  }
}
void import('@capacitor/app').then(({App})=>{
  void App.addListener('pause',()=>halt('app',true))
  void App.addListener('resume',()=>halt('app',false))
  void App.addListener('backButton',()=>{ if (!back()) void App.exitApp() })
}).catch(()=>{})

function finish() {
  game=false
  input.enable(false)
  if (!isolated) saveGame(save)
  panels.won(sim.state.stars,save.colony.bees-baseline,nextLevel(save))
  audio.quiet()
}
function draw(dt:number) {
  const s=visit?.state??sim.state
  if (!waiting && game) {
    const controls=input.read()
    // 模擬尚未把幫忙開關列在 PlayerInput，關閉時保留提示，僅抑制自動接手的倒數。
    if (!settings.assist) {
      sim.idle=Math.min(4,sim.idle)
      sim.wrong=Math.min(4,sim.wrong)
      sim.returning=false
    }
    sim.step(dt,controls)
  }
  if (!stage.ready(s.place)) {
    if (!waiting) {
      waiting=true
      loadingTime=0
      visible(veil,true)
      sync()
      void stage.prepare(s.place,s).catch(fail)
    }
    if ((loadingTime+=dt)>20) fail(Error('場景載入逾時'))
    return
  }
  if (visit) visit.update(dt,stage.fx,audio)
  const scene=stage.update(s,dt,visit?.showBee??true)
  if (waiting) {
    waiting=false
    visible(veil,false)
    if (visit) {
      panels.visit()
      if (hatch>=0 && !isolated) saveGame(save)
      hatch=-1
    }
    else panels.play()
    sync()
  }
  audio.update(s,dt,!!visit)
  if (!visit) hud.update(s,dt)
  s.events.length=0
  engine.render(scene,s)
  if (game && s.phase==='won') finish()
  if (complete) { complete(); complete=undefined }
}
function tick(now:number) {
  if (boot.failed) return
  requestAnimationFrame(tick)
  if (frozen || holds.size || paused || document.hidden) return
  const dt=engine.frame(now)
  if (dt===null) return
  try {
    if (game || visit) {
      const elapsed=resetClock?1/60:dt
      resetClock=false
      draw(elapsed)
    }
    stage.more()
  } catch (e) { fail(e) }
}
function testStart(level:LevelId,opts:StartOptions={}) {
  isolate()
  if (!levels.includes(level) && level!=='daily') throw Error('未知關卡 '+level)
  return start(level,false,opts)
}
const api={
  get sim() { isolate(); return sim },
  get state() { isolate(); return visit?.state??sim.state },
  get engine() { return engine },
  start:testStart,
  go:(level:LevelId,part?:string|number)=>testStart(level,{part,skipIntro:true}),
  stats:()=>({...engine.stats(),level:sim.state.level,step:sim.state.step,stage:sim.stage,
    place:visit?'hive':sim.state.place,phase:sim.state.phase,screen:panels.screen,paused:paused||!!holds.size||frozen}),
  title, setTier,
  freeze(on:boolean) { isolate(); frozen=on; sync() },
  press() { isolate(); input.press() },
  stick(x:number,y:number) { isolate(); input.stick(x,y) }
}

async function init() {
  if (boot.failed) return
  panels.title(resumeLevel??nextLevel(save))
  if (boot.queued) panels.loading()
  await new Promise(requestAnimationFrame)
  engine=new Engine(canvas)
  setTier(settings.tier)
  stage=new Stage(engine)
  if (boot.failed) return
  window.__game=api
  boot.ready=true
  // 首頁可按後立即準備兩個場景，玩家早按則沿用既有載入畫面。
  void stage.prepare('meadow',sim.state).catch(fail)
  void stage.prepare('hive',sim.state).catch(fail)
  if (boot.queued) void start(resumeLevel??nextLevel(save),!!resumeLevel)
  requestAnimationFrame(tick)
}
void init().catch(fail)
