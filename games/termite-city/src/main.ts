import * as T from 'three'
import './ui/style.css'
import {V,clamp,rng} from './core/math'
import {Pace,STEP} from './core/pace'
import {pump} from './core/later'
import {upgrade} from './core/ktx'
import {Pause} from './sim/pause'
import {levels,daily} from './sim/level'
import {Journal,nextLevel,overnight,localDate} from './sim/save'
import {Siege} from './sim/levels/siege'
import {Defence} from './render/defence'
import {Chapter} from './render/chapter'
import {icon} from './ui/icons'
import {Engine,lighting} from './render/engine'
import {Terrain} from './render/terrain'
import {Insects,zoo} from './render/insects'
import {Effects,lump} from './render/fx'
import {Tower} from './render/tower'
import {clock,lampTints,localLights,mud} from './render/mudmat'
import {look} from './render/look'
import {Sound} from './audio'
import {el,Touch} from './ui/input'
import {hud} from './ui/hud'
import {fullscreen,panels} from './ui/panels'

const storage={
  getItem:(key:string)=>localStorage.getItem(key),
  setItem:(key:string,raw:string)=>localStorage.setItem(key,raw)
}
const journal=new Journal(storage)
const save=journal.data
const yesterday=save.cm
const growth=overnight(save)
let waking=!!growth
let morning=0
let replay=false
const engine=new Engine()
const {renderer,camera}=engine
const pace=new Pace(new URLSearchParams(location.search).get('uncap')==='1')
const sound=new Sound()
sound.volume=save.volume
const tower=new Tower()
lighting(tower.scene,false)
const cave=new T.Scene()
cave.background=new T.Color(0xffd798)
cave.fog=new T.FogExp2(0x915434,look.fog)
const sun=lighting(cave,true)
const terrain=new Terrain()
tower.request=plan=>terrain.worker.postMessage({plan,edits:[]})
terrain.onTower=slab=>tower.receive(slab)
tower.set(save.cm,save.rooms,save.bites)
let game=levels[nextLevel(save)-1](save)
let chapter:Chapter|Defence|undefined
let requested=false
const standard=terrain.material
const originalFog=cave.fog
const lamps=localLights.value.map(v=>v.clone())
const bugs=new Insects(game)
const fx=new Effects()
cave.add(terrain.group,bugs.group,fx.group)
const random=rng(810)
const grit=new T.InstancedMesh(lump(1,.3),mud('stone'),165)
const dummy=new T.Object3D()
const tint=new T.Color()
for (let i=0;i<grit.count;i++) {
  const p=game.field.settle(new V(random()*70-35,2,random()*56-28))
  const s=.18+random()**4*1.28
  dummy.position.set(p.x,p.y,p.z)
  dummy.rotation.set(random(),random()*6,random())
  dummy.scale.set(s,s*.59,s*.83)
  dummy.updateMatrix()
  grit.setMatrixAt(i,dummy.matrix)
  grit.setColorAt(i,tint.setHSL(.06+random()*.03,.12,.5+random()*.3))
}
grit.castShadow=grit.receiveShadow=true
cave.add(grit)

type Mode='home'|'play'|'win'|'zoo'
let mode:Mode='home'
const pause=new Pause()
pause.hidden=document.hidden
let elapsed=0,winTime=0,fromHeight=waking?yesterday:save.cm
let pending=false,compiled=false,warming=false,upgraded=false
let gallery:T.Scene|undefined
let lastHeight=-1,bytes=0,activeFrames=0
let lastPose=0
const home=el('home'),play=el('play'),load=el('load')
const number=el('height').querySelector('strong')!
const screenRay=new T.Vector3()
const eye=new V(),aim=new V()
const touch=new Touch(renderer.domElement,(x,y)=>{
  if ((game.level===3 || game.level===6) && game.finish) { touch.data.tap=true; return }
  screenRay.set(2*x/innerWidth-1,1-2*y/innerHeight,.5).unproject(camera)
  screenRay.sub(camera.position).normalize()
  eye.set(camera.position.x,camera.position.y,camera.position.z)
  aim.set(screenRay.x,screenRay.y,screenRay.z)
  const p=game.field.raycast(eye,aim)
  if (!p) return
  if (p.dist(game.goal.p)<game.goal.r+2) touch.data.tap=true
  else touch.data.ground=p
})
const stopped=()=>pause.stopped
function syncPause() {
  touch.clear()
  el('ui').classList.toggle('frozen',stopped())
  touch.enabled=mode==='play' && !stopped()
  el('menu').hidden=!pause.manual
  el('hud').hidden=pause.manual || mode!=='play' || game.busy
  sound.suspend(stopped())
  pace.reset()
}
addEventListener('message',e=>{
  if (e.origin!==location.origin || e.source!==parent || e.data?.type!=='portal-pause') return
  pause.portal=e.data.paused===true
  el('ui').inert=pause.portal
  syncPause()
})
document.addEventListener('visibilitychange',()=>{
  pause.hidden=document.hidden
  syncPause()
})
addEventListener('pointerdown',()=>sound.unlock(),{capture:true,once:true})
addEventListener('keydown',e=>{
  sound.unlock()
  if (e.code==='Escape' && mode==='play' && !pause.portal) {
    pause.manual=!pause.manual
    el('confirm').hidden=true
    syncPause()
  }
})
/** Connect ephemeral effects to the deterministic level. */
function attach() {
  compiled=requested=false
  chapter?.dispose()
  chapter=undefined
  if (terrain.material!==standard) terrain.material.dispose()
  terrain.garden=game.level===2?game.blooms:undefined
  terrain.material=game.level===2?mud('field',true):standard
  if (game.level===5) {
    const edge=mud('field')
    const compile=edge.onBeforeCompile
    edge.customProgramCacheKey=()=>'sunlit-wall'
    edge.onBeforeCompile=(shader,renderer)=>{
      compile.call(edge,shader,renderer)
      shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n'+
        'float wallGlow=smoothstep(16.,20.,.0014*wp.x*wp.x-wp.z)*max(0.,wn.z);'+
        'totalEmissiveRadiance+=vec3(.38,.083,.012)*wallGlow*(.6+.4*sin(wp.x*.32+wp.y*.5));')
    }
    terrain.material=edge
  }
  grit.visible=game.level===1
  bugs.queen.field=bugs.mate.field=game.field
  if (game instanceof Siege) chapter=new Defence(game,cave,sun)
  else if (game.level!==1) chapter=new Chapter(game,cave,sun)
  else {
    cave.userData.open=false
    cave.fog=originalFog
    ;(cave.background as T.Color).setHex(0xffd798)
    const hemi=cave.children.find(o=>o instanceof T.HemisphereLight) as T.HemisphereLight
    hemi.color.setHex(0xc3cede)
    hemi.intensity=look.ambient
    sun.color.setHex(0xffdca0)
    sun.position.set(9,65,0)
    sun.target.position.set(9,0,-19)
    Object.assign(sun.shadow.camera,{left:-32,right:32,bottom:-32,top:32,far:118})
    sun.shadow.camera.updateProjectionMatrix()
    lamps.forEach((v,i)=>localLights.value[i].copy(v))
    for (const tint of lampTints.value) tint.set(1,.68,.38)
  }
  camera.far=game.level>=3?780:320
  camera.updateProjectionMatrix()
  game.onEvent=(name,p)=>{
    if (name==='thunder') sound.scene('rain')
    // The guards hold: danger gives way to the colony's own tune.
    if (game.level===6 && game.count===12 && name==='rise') sound.scene('amb_nest','m_nest')
    if (name==='star' || name==='crumble' || name==='quake') fx.burst(p,game.time)
    if (game.level===1 && name==='stick') sound.scene('amb_nest','m_build')
    sound.play(name)
  }
  game.onSave=()=>{ if (!replay) journal.write() }
  terrain.reset(game.field)
  tower.flightMode(game.level===6)
  if (game.level===3 || game.level===4 && !game.day || game.level===6)
    tower.prepare(game.level===3?30:game.level===6?300:60,save.bites)
  lastPose=0
  engine.resetCamera()
  fx.burst(game.hero.p,-100)
}
attach()
function start() {
  waking=false
  el('floors').hidden=true
  if (!compiled || !terrain.ready || terrain.queue.length || game.level===6 && !tower.prepared) {
    pending=true
    load.hidden=false
    play.style.opacity='.55'
    return
  }
  pending=false
  home.hidden=load.hidden=true
  play.style.opacity=''
  mode='play'
  renderer.domElement.classList.add('live')
  pause.manual=false
  activeFrames=0
  fromHeight=save.cm
  syncPause()
  if (game.level===4) sound.scene('amb_savanna','m_build')
  else if (game.level===3) sound.scene('amb_nest','heat','m_nest')
  else if (game.level===6 && game.climbing) sound.scene('rain')
  else if (game.level===6 && game.count<12) sound.scene('amb_nest','hiss','m_danger')
  else if (game.level===5) sound.scene('amb_nest','m_danger')
  else sound.scene('amb_nest','m_nest')
}
function showHome(win=false,cm=save.cm,rooms=save.rooms) {
  mode=win?'win':'home'
  winTime=0
  pending=pause.manual=false
  home.hidden=false
  load.hidden=true
  play.hidden=win
  el('replay').hidden=win || rooms<1
  el('floors').hidden=true
  home.classList.toggle('ending',win && game.level===6)
  el('rise').hidden=true
  el('stars').hidden=!win
  if (win) {
    el('stars').innerHTML=icon('star').repeat(3)
    Array.from(el('stars').children).forEach((o,i)=>{
      if (i<game.stars) o.classList.add('earned')
      ;(o as SVGElement).style.animationDelay=(i*.27)+'s'
    })
  }
  camera.up.set(0,1,0)
  tower.set(cm,rooms,save.bites)
  syncPause()
  sound.scene('amb_savanna')
}
function resetRound(state=save) {
  state.checkpoint=null
  state.seconds=0
  state.assisted=false
  state.round=0
  state.loaded=false
}
function restart() {
  const state=game.save
  resetRound(state)
  if (!replay) journal.write()
  game=game.level===4 && game.day?daily(state,game.day.date):levels[game.level-1](state)
  attach()
  showHome()
  start()
}
panels(save,touch,{
  pause(value) {
    pause.manual=value
    syncPause()
  },
  home:()=>{
    if (replay || game instanceof Siege || game.level===4 && game.day) {
      replay=false
      game=levels[nextLevel(save)-1](save)
      attach()
    }
    showHome()
  },
  restart,
  help() {
    pause.manual=false
    game.guide.wrong=2
    syncPause()
  },
  settings() {
    sound.volume=save.volume
    journal.write()
  }
})
const floors=el('floors')
el('replay').innerHTML=icon('floors')
el('replay').hidden=save.rooms<1
el('replay').onclick=()=>{
  floors.hidden=!floors.hidden
  floors.replaceChildren()
  for (let n=1;n<=Math.min(save.rooms,6);n++) {
    const button=document.createElement('button')
    button.ariaLabel='第 '+n+' 關'
    button.innerHTML=icon(['','scoop','stick','heat','move','bang','fly'][n])+'<small>'+n+'</small>'
    button.onclick=()=>{
      if (waking) journal.write()
      const state=structuredClone(save)
      resetRound(state)
      replay=true
      game=levels[n-1](state)
      attach()
      start()
    }
    floors.append(button)
  }
}
el('homePortal').hidden=window.parent===window
el('homePortal').innerHTML=icon('portal')
el('homePortal').onclick=()=>parent.postMessage({type:'portal-home'},location.origin)
play.onclick=()=>{
  if (terrain.failed) {
    location.reload()
    return
  }
  void fullscreen()
  sound.play('ui')
  if (waking) journal.write()
  if (game.level===4 && game.day && !save.checkpoint && game.day.date!==localDate() && !journal.isolated) {
    overnight(save)
    game=daily(save)
    attach()
  }
  if (game.done) {
    game=levels[nextLevel(save)-1](save)
    attach()
  }
  start()
}
function simulate() {
  elapsed+=STEP
  if (waking && tower.shown===1) {
    morning+=STEP
    if (morning>=3.6) { waking=false; journal.write() }
  }
  if (mode==='play') {
    game.tick(STEP,touch.data)
    if (game.level===6 && game.count===12) sound.gain('hiss',.37*clamp(game.delay/3.8))
    if (game.level===5 && game.finish>3) sound.gain('step',.55*clamp((5.8-game.finish)/2.8))
    if (game.finish && !requested) {
      requested=true
      if (game.level===6) {
        sound.scene('amb_savanna','m_flight')
        sound.play('wings')
        sound.play('thunder')
        sound.gain('thunder',.24)
      }
      if (!replay) {
        const day=game.level===4?game.day:undefined
        const extra=day && !save.days.some(d=>d.date===day.date)?day.gain:0
        const marks=day && extra && game.level===4?save.bites.concat(game.marks.map(b=>({...b,level:7,shape:day.shape}))):save.bites
        tower.set(Math.max(save.cm+extra,[0,6,16,30,60,150,300][game.level]),Math.max(save.rooms,game.level),marks)
      }
      if (game.level===3) sound.scene('amb_savanna')
    }
    if (game.done) {
      if (replay) {
        save.stars[game.level-1]=game.save.stars[game.level-1]
        Object.assign(save.learned,game.save.learned)
        journal.write()
        replay=false
      }
      showHome(true)
      game=levels[nextLevel(save)-1](save)
      attach()
    }
  } else if (mode==='win') {
    winTime+=STEP
    if (winTime>=3) {
      mode='home'
      el('stars').hidden=true
      play.hidden=false
      el('replay').hidden=save.rooms<1
    }
  }
}
function pose(dt:number) {
  clock.value=game.time
  engine.chase(game,touch.data,dt)
  if (chapter) {
    chapter.update(cave)
    if (!engine.locked) chapter.camera(camera)
  }
  bugs.update(game,camera,pace.tier)
  fx.update(game)
  if (chapter) return
  sun.intensity=look.sun*(.08+.92*game.light)
  localLights.value[0].w=17+15*game.light
  localLights.value[3].set(game.hero.p.x,game.hero.p.y+4,game.hero.p.z,game.carrying?10:0)
}
/** Warm all play materials off screen without replacing the live title frame. */
async function warm() {
  warming=true
  const epoch=terrain.epoch
  try {
    pose(STEP)
    await renderer.compileAsync(cave,camera)
    if (game.level>=3 && game.level!==5 && !(game.level===4 && game.day) && epoch===terrain.epoch && mode!=='play') {
      // The finale reuses the title scene. Compile and upload its cast now.
      tower.vista(game.level===6?'flight':'chimney',3,game.level===6?14:6,camera)
      await renderer.compileAsync(tower.scene,camera)
      if (!stopped() && epoch===terrain.epoch) {
        // Title frames can hide the foreground while compilation is pending.
        tower.vista(game.level===6?'flight':'chimney',3,game.level===6?14:6,camera)
        renderer.shadowMap.needsUpdate=true
        renderer.setRenderTarget(engine.rt)
        renderer.render(tower.scene,camera)
        renderer.setRenderTarget(null)
      }
    }
    if (stopped() || epoch!==terrain.epoch) {
      warming=false
      return
    }
    pose(STEP)
    const restore:(()=>void)[]=[]
    cave.traverse(obj=>{
      if (!obj.visible) { obj.visible=true; restore.push(()=>obj.visible=false) }
      if (obj.frustumCulled) { obj.frustumCulled=false; restore.push(()=>obj.frustumCulled=true) }
      if (obj instanceof T.InstancedMesh && !obj.count) {
        obj.count=1
        restore.push(()=>obj.count=0)
      }
    })
    try {
      renderer.shadowMap.needsUpdate=true
      renderer.setRenderTarget(engine.rt)
      renderer.render(cave,camera)
    } finally {
      renderer.setRenderTarget(null)
      restore.forEach(fn=>fn())
    }
    compiled=true
  } catch {
    if (epoch===terrain.epoch) terrain.failed=true
  }
  warming=false
}
function render(now:number) {
  requestAnimationFrame(render)
  if (stopped() || !pace.frame(now,simulate)) return
  engine.size(pace.scale)
  const uniforms=engine.pass.uniforms
  uniforms.seconds.value=game.time
  uniforms.heat.value=uniforms.flash.value=0
  bytes=terrain.update(game.field)
  if (!bytes) pump()
  if (terrain.failed) {
    play.textContent='重試'
    play.style.opacity=''
    load.hidden=true
    pending=false
  } else if (terrain.ready && !terrain.queue.length) {
    if (!compiled && !warming && (game.level!==6 || tower.prepared)) void warm()
    if (compiled && pending && (game.level!==6 || tower.prepared)) start()
  }
  if (mode==='play') {
    if (!upgraded && ++activeFrames>5) {
      upgraded=true
      void upgrade()
    }
    pose(clamp(game.time-lastPose,0,.1))
    lastPose=game.time
    uniforms.heat.value=chapter?.heat??0
    uniforms.flash.value=chapter?.flash??0
    const rolling=game.level===4 && !game.day && !!game.finish
    if (el('rise').hidden===rolling) el('rise').hidden=!rolling
    if (rolling) {
      const value=Math.round(30+30*clamp(game.finish/6.6))+' cm'
      if (el('rise').textContent!==value) el('rise').textContent=value
    }
    hud(game,camera,touch)
    const wide=chapter && !engine.locked?chapter.wide:-1
    if (wide>=0) {
      tower.vista(game.level===6?'flight':game.level===3?'chimney':'sunrise',wide,game.level===6?14:game.level===3?5.76:6.05,camera)
      engine.draw(tower.scene,pace.tier)
    } else engine.draw(cave,pace.tier)
  } else if (mode==='zoo' && gallery) {
    clock.value=elapsed
    engine.draw(gallery,pace.tier)
  } else {
    clock.value=elapsed
    const t=waking?clamp((morning-.85)/2.4):mode==='win'?clamp(winTime/3):1
    if (!engine.locked) tower.update(elapsed,camera,t,fromHeight,waking)
    const cm=Math.round(fromHeight+(tower.height-fromHeight)*t)
    if (lastHeight!==cm) {
      number.textContent=String(cm)
      lastHeight=cm
    }
    if (pending) {
      const fraction=(terrain.received-terrain.queue.length)/terrain.total
      load.firstElementChild!.setAttribute('style','transform:scaleX('+clamp(fraction*.93,.03,1)+')')
    }
    engine.draw(tower.scene,pace.tier)
    if (tower.shown===1) renderer.domElement.classList.add('live')
    if (!upgraded && compiled && elapsed>3.5) {
      upgraded=true
      void upgrade()
    }
  }
}

/** Inspection calls that alter play permanently opt this tab out of writes. */
function isolate() {
  journal.isolated=true
  replay=waking=false
  engine.locked=false
  pause.manual=false
  touch.clear()
}
type XYZ=[number,number,number]|{x:number,y:number,z:number}
function coords(p:XYZ):[number,number,number] {
  return Array.isArray(p)?p:[p.x,p.y,p.z]
}
const api={
  level(n=1,step=0) {
    isolate()
    if (!levels[n-1]) return false
    resetRound()
    game=levels[n-1](save)
    game.jump(step)
    attach()
    showHome()
    start()
    return true
  },
  scene(name:string) {
    isolate()
    if (!['chimney','elephant','sunrise','tongue','plug','flight','eye'].includes(name)) return false
    resetRound()
    game=levels[name==='chimney'?2:name==='tongue'||name==='eye'?4:name==='plug'||name==='flight'?5:3](save)
    if (game.level!==1) game.spectacle(name)
    attach()
    showHome()
    start()
    return true
  },
  daily(date=localDate()) {
    isolate()
    if (!/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date))) return false
    resetRound()
    game=daily(save,date)
    attach()
    showHome()
    start()
    return true
  },
  tp(x:number,y:number,z:number) {
    isolate()
    game.hero.place(new V(x,y,z))
    if (game.level!==1) game.relocate()
    game.guide.reset()
    game.refresh()
  },
  stats() {
    const {calls,triangles}=renderer.info.render
    return {calls,draws:calls,triangles,width:engine.width,height:engine.height,
      resolution:[engine.width,engine.height],scale:pace.scale,tier:pace.tier,cap:pace.free?0:pace.cap,meshBytes:bytes}
  },
  cam(view?:{pos:XYZ,look:XYZ}) {
    if (view) journal.isolated=true
    engine.locked=!!view
    if (!view) return
    camera.up.set(0,1,0)
    camera.position.set(...coords(view.pos))
    camera.lookAt(...coords(view.look))
    camera.updateMatrixWorld()
  },
  home(cm=save.cm,rooms=save.rooms) {
    isolate()
    showHome(false,cm,rooms)
  },
  zoo() {
    isolate()
    if (!gallery) {
      gallery=new T.Scene()
      gallery.background=new T.Color(0x7f583b)
      lighting(gallery,false)
      gallery.add(zoo(game))
      const floor=new T.Mesh(new T.PlaneGeometry(240,180),new T.MeshStandardMaterial({color:0x925635}))
      floor.rotation.x=-Math.PI/2
      gallery.add(floor)
    }
    pending=false
    mode='zoo'
    renderer.domElement.classList.add('live')
    home.hidden=true
    syncPause()
    camera.up.set(0,1,0)
    camera.position.set(0,57,56)
    camera.lookAt(0,0,-4)
  },
  ui(visible=true) { el('ui').hidden=!visible },
  state() {
    return {mode,cm:save.cm,rooms:save.rooms,progress:game.progress,level:game.level===4 && game.day?7:game.level,day:game.level===4?game.day:undefined,
      step:game.step,time:game.time,round:game.round,hero:{...game.hero.p},
      goal:structuredClone(game.goal),near:game.near,carry:game.carrying,light:game.light,
      workers:game.level===1?game.build.queue.length:game.relay.length,population:game.colony.ants.length,
      mouth:game.level===1?Number(game.carrying):game.mouth,stars:[...save.stars],paused:stopped(),ready:compiled && terrain.ready,
      learned:{...save.learned},done:game.done,isolated:journal.isolated}
  },
  auto(value=true) {
    isolate()
    if (game.done) api.level(1)
    game.auto=value
    if (mode!=='play') start()
  }
}
Object.assign(window,{__game:api})
requestAnimationFrame(render)
