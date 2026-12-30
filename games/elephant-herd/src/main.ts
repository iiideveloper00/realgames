import { Scene3 } from './render/scene'
import { Game } from './game/game'
import { Pace } from './core/pace'
import { Sound } from './core/audio'
import { Input } from './core/input'
import { read, write, sandbox } from './core/save'
import { Bridge } from './game/bridge'
import { Hud } from './ui/hud'

const canvas=document.querySelector<HTMLCanvasElement>('#c')!
const boot=document.getElementById('boot')!,progress=boot.querySelector('progress')!
const api={ready:false}
Object.assign(window,{__game:api})
async function start(){
  const scene=new Scene3(canvas)
  await scene.load(n=>{progress.value=n*.9})
  const save=read(),g=new Game(scene.skels,save),pace=new Pace(),input=new Input(),sound=new Sound(g)
  g.changed=()=>{write(save)}
  if(save.road||save.wells.length)g.dirty=[-256,-256,256,256]
  await scene.homeSky(g.mood.sky)
  scene.update(g,0)
  await scene.warm()
  scene.render()
  let time=0,frames=0,lastMode=g.mode,lastLevel=g.level
  const params=new URLSearchParams(location.search)
  scene.uncap=pace.off=params.get('uncap')==='1'
  // Optional main-thread wall time, including driver backpressure in render().
  // Read stats twice to delimit an interval. No GL queries or per-frame objects.
  const profile=params.get('cpu')==='1'
  let count=0,sim=0,update=0,render=0,ui=0
  function cpuMs(){
    if(!count)return null
    const result={frames:count,sim:sim/count,update:update/count,render:render/count,ui:ui/count,total:(sim+update+render+ui)/count}
    count=sim=update=render=ui=0
    return result
  }
  function sync(){
    scene.timer.reset();scene.scaling.reset()
    time=0;pace.reset();hud.clear();hud.blocked=bridge.blocked
    input.enabled=!bridge.blocked&&!g.pause&&g.mode==='play'
    sound.sync(g.pause||bridge.blocked)
  }
  const hud=new Hud(g,input,scene.project.bind(scene),sync,()=>scene.loadHi())
  const back=()=>hud.back()
  const bridge=new Bridge(g,input,sync,back)
  sync()
  input.bind(canvas,scene.ray.bind(scene),back)
  addEventListener('pointerdown',()=>sound.start(),true)
  addEventListener('keydown',()=>sound.start(),true)
  addEventListener('resize',()=>{input.reset();scene.resize();scene.render()})
  const test=()=>{sandbox(save);void scene.loadHi();input.reset();g.pause=false;scene.cut()}
  Object.assign(api,{
    g,save,ready:true,
    play(level:number){test();g.play(level,false);sync()},
    step(n:number){test();g.jump(n);sync()},
    big(level:number){test();g.play(level,false);g.jump(3,true);sync()},
    tp(x:number,z:number,yaw=g.p.yaw){test();g.p.place(x,z,yaw);g.intro=0;g.camera.update(g,true)},
    auto(on:boolean){test();g.auto=on;sync()},
    stats(){return {...scene.stats(),frames,uncap:pace.off,cpuMs:cpuMs(),level:g.level,step:g.guide.step+1,mode:g.mode}}
  })
  function loop(now:number){
    requestAnimationFrame(loop)
    if(bridge.blocked||g.pause||!pace.go(now))return
    const dt=time?Math.min(.12,(now-time)/1000):1/60
    time=now
    const start=profile?performance.now():0
    g.tick(dt,input)
    if(g.level!==lastLevel||lastMode!==g.mode){
      if(lastLevel!==g.level||g.mode==='home'||g.mode==='play')scene.cut()
      lastMode=g.mode;lastLevel=g.level
    }
    const a=profile?performance.now():0
    scene.update(g,dt)
    const b=profile?performance.now():0
    scene.render()
    const c=profile?performance.now():0
    hud.update();sound.update()
    if(profile){sim+=a-start;update+=b-a;render+=c-b;ui+=performance.now()-c;count++}
    frames++
  }
  progress.value=1;boot.hidden=true
  requestAnimationFrame(loop)

}
start().catch(e=>{
  console.error('載入失敗',e)
  const retry=document.getElementById('retry')!
  retry.hidden=false
  retry.addEventListener('pointerdown',e=>retry.setPointerCapture(e.pointerId))
  retry.addEventListener('pointerup',()=>location.reload())
})
