import {Game} from './game/game'
import {excavate} from './game/den'
import {Journal,legacySteps} from './game/save'
import {Stage} from './render/stage'
import {Pace} from './core/pace'
import {Sound} from './core/audio'
import {Hud} from './ui/hud'

export async function start(){
  let storage:Storage|undefined
  try{storage=localStorage}catch{}
  const g=new Game(new Journal(storage)),pace=new Pace(),audio=new Sound()
  const button=document.getElementById('play')!
  let ready=false,ui:Hud
  g.pause.portal=button.dataset.paused==='1';g.pause.hidden=document.hidden
  const settings=()=>{
    pace.eco=g.data.settings.eco
    audio.enabled=g.data.settings.sound
    audio.resume(!g.pause.stopped)
  }
  const halt=()=>{
    pace.rest();ui?.reset();audio.resume(!g.pause.stopped)
    if(ready){stage.post.timer.reset();stage.post.resolution.reset();ui.update();if(!g.pause.stopped&&button.dataset.intent)launch()}
  }
  addEventListener('message',e=>{
    if(parent!==window&&g.pause.message(e,parent,location.origin))halt()
  })
  document.addEventListener('visibilitychange',()=>{g.pause.hidden=document.hidden;halt()})
  let loading=false,selected:number|undefined
  async function launch(){
    if(g.pause.stopped)return
    audio.start()
    if(!ready||loading||g.mode!=='title')return
    loading=true;button.classList.add('wait')
    void stage.prepare()
    loading=false
    if(g.pause.stopped||g.mode!=='title')return
    delete button.dataset.intent
    button.classList.remove('wait');audio.music();g.play(selected,selected?0:undefined);selected=undefined;ui.update();pace.rest()
  }
  settings()
  addEventListener('playgame',launch)
  addEventListener('pointerdown',()=>{if(!g.pause.stopped&&!audio.ctx)audio.start()},{passive:true})
  const stage=await Stage.create(g)
  g.sound=name=>audio.play(name)
  ui=new Hud(g,stage.view);ui.pauseChanged=halt
  const resize=()=>{stage.resize();stage.post.resolution.reset();pace.rest()}
  ui.select=level=>{selected=level;button.dataset.intent='1';void launch()}
  ui.settingsChanged=()=>{settings();resize()}
  addEventListener('resize',resize);resize()
  document.getElementById('sky')!.hidden=true
  document.getElementById('c')!.style.opacity='1'
  ready=true
  if(button.dataset.intent)launch()
  function isolate(reset=false){
    g.journal.isolate(reset);ui.reset();ui.options()
  }
  function stats(){
    const info=stage.r.info.render
    const {tier,rt,hdr,timer,resolution}=stage.post
    const {z:width,w:height}=rt.viewport
    return {detailed:stage.detailed,quality:tier,q:tier,width,height,scale:resolution.scale,px:width+'x'+height,hdr,samples:rt.samples,gpuMs:timer.ms,tris:info.triangles,level:g.level,step:g.step,kind:g.kind,mode:g.mode,time:g.time,action:g.action,
      target:g.live?{...g.target,y:g.height}:null,marker:g.live?{...stage.view.marker,icon:g.mark,distance:g.dist}:null,
      path:g.live?[{x:g.hero.x,z:g.hero.z},{...g.via},{...g.target}]:[],steps:g.live?[...g.steps]:[],active:g.slot,
      rooms:g.rooms,digs:g.digs,count:g.count,visible:stage.herd.stats().shown,calls:info.calls,triangles:info.triangles,stars:g.stars,paused:g.pause.stopped,
      key:g.journal.key,programs:stage.r.info.programs?.length}
  }
  const draw=()=>{if(!g.pause.stopped)stage.draw(1/60);ui.update();pace.rest();return stats()}
  function jump(level=1,step:number|string=0){
    isolate();void stage.prepare();g.play(level,0)
    const index=typeof step==='number'?(legacySteps[level-1]?.[step]??step):g.stage.steps.findIndex(s=>s.kind===step)
    if(index>0&&g.stage.steps[index])g.play(level,index)
    g.intro=0
    if(g.snake&&g.watch){g.yaw+=g.delta;g.hero.yaw=g.yaw;g.guide()}
    return draw()
  }
  function sim(seconds=1,walk=false){
    isolate()
    if(g.pause.stopped)return stats()
    if(walk&&g.live&&!g.action)g.tap()
    const frames=Math.ceil(Math.min(600,seconds)*60)
    for(let i=1;i<=frames;i++){
      g.tick(1/60)
      if(i%3===0&&i>frames-90)stage.update(.05)
    }
    return draw()
  }
  let bot=false
  ;(window as any).__game={jump,stats,sim,key:()=>g.journal.key,
    scene:(level:number,kind:string,seconds=0,round=0,digs=0)=>{
      isolate();void stage.prepare();g.play(level,0)
      const index=g.stage.steps.findIndex(s=>s.kind===kind&&(s.round??0)===round)
      if(index<0)throw Error('Unknown scene '+[level,kind,round])
      g.play(level,index);g.intro=0
      if(g.den)for(let i=0;i<Math.min(3,digs);i++)excavate(g)
      return sim(seconds,kind==='move'||kind==='escape'||kind==='return'||kind==='pin'||kind==='march')
    },
    until:(level:number,step:number|string=0,seconds=0)=>{jump(level,step);return sim(seconds)},
    fresh:()=>{isolate(true);g.home();bot=false;return draw()},
    auto:(on=true)=>{isolate();bot=on;if(on&&g.mode==='title'){void stage.prepare();g.play()};return draw()}}
  let lastBot=0
  const loop=(now:number)=>{
    requestAnimationFrame(loop)
    if(g.pause.stopped)return
    const dt=pace.tick(now);if(dt<0)return
    const d=Math.min(.075,dt)
    if(bot&&g.clock>lastBot+.48){lastBot=g.clock;if(g.live)g.tap()}
    g.tick(d)
    const post=stage.post
    if(!pace.free){
      if(!pace.eco&&post.resolution.tick(now,dt))post.viewport()
      post.timer.begin(now,1000/(pace.eco?30:60))
    }
    stage.draw(d);post.timer.end();ui.update();audio.update(g)
  }
  requestAnimationFrame(loop)
  // 安裝版：返回鍵切換暫停／繼續，過關頁回首頁，首頁才離開；切到背景就停
  if((window as any).Capacitor?.isNativePlatform?.())void import('@capacitor/app').then(({App})=>{
    void App.addListener('pause',()=>{g.pause.hidden=true;halt()})
    void App.addListener('resume',()=>{g.pause.hidden=document.hidden;halt()})
    void App.addListener('backButton',()=>{
      if(g.mode==='title')void App.exitApp()
      else if(g.mode==='play')ui.pause(!g.pause.manual)
      else{g.home();ui.update()}
    })
  }).catch(()=>{})
}
