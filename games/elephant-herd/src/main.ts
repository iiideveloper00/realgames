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
  scene.update(g,0)
  await scene.warm()
  scene.render()
  // Neither stream blocks the first touch. Retry the wildlife stream on a later level.
  let wildPending=false
  function wildlife(){
    if(wildPending)return
    wildPending=true
    void scene.loadWild().catch(e=>{wildPending=false;console.warn('wildlife',e)})
  }
  let time=0,frames=0,tier=0,lastMode=g.mode,lastLevel=g.level
  pace.off=new URLSearchParams(location.search).get('uncap')==='1'
  pace.onRes=k=>scene.resolution(k)
  pace.onLow=()=>{if(tier>=2)return false;scene.quality(++tier);return true}
  function sync(){
    time=0;pace.reset();hud.clear();hud.blocked=bridge.blocked
    input.enabled=!bridge.blocked&&!g.pause&&g.mode==='play'
    sound.sync(g.pause||bridge.blocked)
  }
  const hud=new Hud(g,input,scene.project.bind(scene),sync)
  const back=()=>hud.back()
  const bridge=new Bridge(g,input,sync,back)
  sync()
  input.bind(canvas,scene.ray.bind(scene),back)
  addEventListener('pointerdown',()=>sound.start(),true)
  addEventListener('keydown',()=>sound.start(),true)
  addEventListener('resize',()=>{input.reset();scene.resize();scene.render()})
  const test=()=>{sandbox(save);input.reset();g.pause=false;scene.cut()}
  Object.assign(api,{
    g,save,ready:true,
    play(level:number){test();g.play(level,false);sync()},
    step(n:number){test();g.jump(n);sync()},
    big(level:number){test();g.play(level,false);g.jump(3,true);sync()},
    tp(x:number,z:number,yaw=g.p.yaw){test();g.p.place(x,z,yaw);g.intro=0;g.camera.update(g,true)},
    auto(on:boolean){test();g.auto=on;sync()},
    stats(){return {...scene.stats(),frames,tier,res:pace.res,uncap:pace.off,level:g.level,step:g.guide.step+1,mode:g.mode}}
  })
  function loop(now:number){
    requestAnimationFrame(loop)
    if(bridge.blocked||g.pause||!pace.go(now))return
    const t=performance.now(),dt=time?Math.min(.12,(now-time)/1000):1/60
    time=now
    g.tick(dt,input)
    if(g.level!==lastLevel||lastMode!==g.mode){
      if(g.level>=2)wildlife()
      if(lastLevel!==g.level||g.mode==='home'||g.mode==='play')scene.cut()
      lastMode=g.mode;lastLevel=g.level
    }
    scene.update(g,dt);scene.render();hud.update();sound.update()
    frames++;pace.fed(dt*1000,performance.now()-t)
  }
  progress.value=1;boot.hidden=true
  requestAnimationFrame(loop)
  requestAnimationFrame(()=>{
    if(g.level>=2)wildlife()
    void scene.loadHi().catch(e=>console.warn('detail',e))
  })
}
start().catch(e=>{
  console.error('載入失敗',e)
  const retry=document.getElementById('retry')!
  retry.hidden=false
  retry.addEventListener('pointerdown',e=>retry.setPointerCapture(e.pointerId))
  retry.addEventListener('pointerup',()=>location.reload())
})
