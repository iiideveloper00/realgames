import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { Game,Saves } from './sim/game'
import type { Options } from './sim/game'
import { Hud,el } from './ui/hud'
import { Sound } from './audio'
import { pace } from './pace'
import type { View } from './render/view'

let storage:Storage|undefined
try{storage=localStorage}catch{}
const saves=new Saves(storage),g=new Game(saves.read()),sound=new Sound(g.save)
const embedded=top!==window
const mobile=Capacitor.isNativePlatform()||navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches
pace.free=new URLSearchParams(location.search).get('uncap')==='1'
if(pace.free)saves.isolated=true
let view:View,loading=true,manual=false,portal=false,hidden=document.hidden,user=false,portrait=false
let serial=0,previous=0,checkpointAt=0,attempt=0
const ui=new Hud(g,command,()=>sound.unlock())
const input={enabled:false}
Object.assign(g,{input})
const canvas=el('view') as HTMLCanvasElement
const stopped=()=>portal||hidden||user||portrait

function checkpoint(){
  if(saves.isolated)return
  if(g.mode==='play'&&!g.s.day)g.checkpoint()
  saves.write(g.save)
}
function sync(){
  const stop=stopped()
  if(stop){g.pause();ui.clear();pace.suspend();view?.timer.reset()}
  else g.resume()
  previous=0
  ui.enabled=!portal&&!hidden&&!portrait
  input.enabled=!stop&&!loading&&g.mode==='play'&&!g.film
  sound.freeze(stop||loading)
}
function pause(){
  if(loading||g.mode!=='play'||portal||user)return
  user=true;ui.open('menu');sync();checkpoint()
}
function resume(){
  user=false;ui.open('hud');sync()
}
async function fullscreen(){
  if(embedded)return
  try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen()}catch{}
  try{await (screen.orientation as ScreenOrientation&{lock:(s:string)=>Promise<void>}).lock('landscape')}catch{}
}
function resize(){
  portrait=innerHeight>innerWidth
  ui.resize();view?.resize();sync()
}
addEventListener('resize',resize)
addEventListener('message',e=>{
  if(!embedded||e.source!==parent||e.origin!==location.origin||e.data?.type!=='portal-pause'||typeof e.data.paused!=='boolean')return
  portal=e.data.paused;sync()
})
function background(v:boolean){
  if(hidden===v)return
  hidden=v
  if(v){if(!embedded)pause();checkpoint()}
  sync()
}
document.addEventListener('visibilitychange',()=>background(document.hidden))
addEventListener('pagehide',()=>background(true))
addEventListener('pageshow',()=>background(document.hidden))
if(Capacitor.isNativePlatform()){
  void App.addListener('backButton',()=>{
    if(loading)return
    if(ui.page==='settings')ui.open('menu')
    else if(ui.page==='menu')resume()
    else if(ui.page==='levels')ui.open('home')
    else if(ui.page==='home')void App.exitApp()
    else if(ui.page==='win')void home()
    else pause()
  })
  void App.addListener('appStateChange',e=>background(!e.isActive))
}
addEventListener('keydown',e=>{if(e.key==='Escape')pause()})

let queue:Promise<void>=Promise.resolve()
let reveal:Animation|undefined
function load(){
  const id=++serial,home=g.mode==='home',place=g.frame.place,mood=g.frame.mood
  user=false;loading=true;checkpointAt=g.frame.t;pace.fresh()
  reveal?.cancel()
  el('cover').hidden=false;ui.open(home?'home':'load');ui.progress(.04);sync()
  const task=async()=>{
    if(id!==serial)return
    try{
      if(!view){
        const {View}=await import('./render/view')
        view=new View(canvas)
      }
      if(id!==serial)return
      await view.load(place,mood,k=>{if(id===serial)ui.progress(k)},!home)
      if(id!==serial)return
      view.draw(g.frame,g.evs,0)
      g.evs.length=0;loading=false;attempt=0
      const cover=el('cover')
      reveal=cover.animate?.([{opacity:1},{opacity:0}],{duration:210,easing:'ease-out',fill:'forwards'})
      if(reveal)reveal.onfinish=()=>{if(id===serial)cover.hidden=true}
      else cover.hidden=true
      if(!home||ui.page!=='levels')ui.open(home?'home':'hud')
      ui.draw(view,0);sync()
    }catch(err){
      if(id!==serial)return
      console.error(err)
      if(++attempt<2){queueMicrotask(()=>{if(serial===id)void load()});return}
      ui.open('error')
    }
  }
  queue=queue.then(task,task)
  return queue
}
function play(l:number,opts:Options={}){
  g.start(l,opts);sound.prepare(l);return load()
}
function home(){g.home();return load()}
function daily(d:Date|number=new Date()){
  g.daily(d);sound.prepare(g.level);return load()
}
function command(id:string){
  if(portal||hidden||portrait)return
  sound.play('tap',.29)
  if(id==='portal'||id==='exit'){if(embedded)parent.postMessage({type:'portal-home'},location.origin);return}
  if(id==='retry'){attempt=0;void load();return}
  if(id==='select'){ui.open('levels');return}
  if(id==='back'){ui.open('home');return}
  if(id==='play'||id==='daily'||id.startsWith('lv')){
    void fullscreen()
    if(id==='play')void play(g.save.checkpoint?.level||g.save.level,{resume:true})
    else if(id==='daily')void daily()
    else void play(Number(id.slice(2)))
    return
  }
  if(loading)return
  switch(id){
    case 'skip':g.skip();ui.clear();paint(0);break
    case 'pause':pause();break
    case 'help':g.guide.replay=true;resume();break
    case 'resume':resume();break
    case 'options':ui.open('settings');break
    case 'close':ui.open('menu');break
    case 'house':checkpoint();void home();break
    case 'restart':case 'again':g.restart();void load();break
    case 'next':if(g.s.day)void home();else void play(g.save.level);break
    case 'swap':case 'sound':case 'music':case 'assist':case 'eco':
      g.save[id]=!g.save[id];ui.resize();ui.open('settings');checkpoint();break
  }
}
function paint(dt:number){
  view.draw(g.frame,g.evs,dt);sound.draw(g.frame,g.evs,g.mode==='home');g.evs.length=0
  if(g.mode==='win'&&ui.page!=='win'){
    ui.open('win');checkpoint()
  }
  input.enabled=!stopped()&&g.mode==='play'&&!g.film
  ui.draw(view,dt)
}
let accumulator=0
function animate(now:number){
  requestAnimationFrame(animate)
  if(loading||stopped()||manual||!pace.due(now))return
  const ms=previous?now-previous:16.667
  previous=now;pace.eco=g.save.eco
  const dt=Math.min(.1,pace.smooth(ms)/1000)
  accumulator+=dt
  while(accumulator>=1/60){
    g.step(1/60,ui.input);ui.consumed();accumulator-=1/60
  }
  if(g.mode==='play'){
    if(mobile)view.setScale(pace.scale(now))
    view.timer.begin(now)
  }
  try{paint(dt)}finally{view.timer.end()}
  if(g.mode==='play'&&!g.s.day&&!saves.isolated&&g.frame.t-checkpointAt>=12){
    checkpointAt=g.frame.t;checkpoint()
  }
}
function isolate(){saves.isolated=true}
function scene(l:number,slot:number,big:boolean,round=0){
  isolate();g.start(l);g.seek(slot,big,round)
  return load()
}
const api={
  // g、ui.g 和座標陣列都可直接改遊戲狀態。交出可寫物件前就隔離，純量測可用 stats()。
  get g(){isolate();return g},get ui(){isolate();return ui},get view(){return view},
  play(l:number,opt?:Options){isolate();return play(l,opt)},
  home(){isolate();return home()},
  daily(n:number){isolate();return daily(n)},
  goto(l:number,step:number,round=0){return scene(l,Math.max(0,step-1),false,round)},
  big(l:number){return scene(l,2,true)},
  run(sec:number){
    isolate()
    if(loading||stopped())return
    for(let i=0;i<Math.round(sec*60);i++){
      g.step(1/60,ui.input);ui.consumed()
      if(i%4===3)paint(1/15)
      if(g.mode==='win')break
    }
    paint(0)
  },
  manual(v:boolean){isolate();manual=v;previous=0;pace.suspend()},
  tp(x:number,z:number){isolate();g.tp(x,z);if(!loading)paint(0)},
  stats(){return {...view?.stats(),level:g.level,stage:g.s.stage,birds:g.n,mode:g.mode,loading,free:pace.free,cap:pace.cap}}
}
Object.assign(window,{__game:api})
resize();void home();requestAnimationFrame(animate)
