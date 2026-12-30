import { setReflection } from '../render/reflection'
import { loadMaterials } from './tex'
import { Engine } from '../render/engine'
import { Fx } from '../render/fx'
import { makeMeadow } from './meadow'
import { preview } from './preview'

import {groundY} from '../game/field'

const name=new URLSearchParams(location.search).get('v')??'daisy'
const s=preview(name)
const engine=new Engine(document.querySelector('canvas')!)
const fx=new Fx(),view=makeMeadow(engine.renderer,s)
view.scene.add(fx.group)
addEventListener('resize',()=>engine.resize())
function draw(now:number) {
  requestAnimationFrame(draw)
  const dt=engine.frame(now)
  if(dt===null)return
  s.time+=dt
  if(name==='low'||name==='rainfly'){
    const cam=s.cam,low=name==='low',distance=s.time*(low?12:28)%(low?405:860)
    cam.p.z=(low?-205:-62)-distance
    cam.p.x=low?23+.14*distance:distance*.18
    if(low)cam.p.y=groundY(cam.p.x,cam.p.z)+32
    cam.look.set(cam.p.x+18,cam.p.y+(low?5:-23),cam.p.z-131)
    for(let i=0;i<s.drops.n;i++){
      const a=s.drops.pos,j=i*4
      a[j]=cam.p.x+((i*13.7+s.time*6)%68)-34
      a[j+2]=cam.p.z-((i*7.31+distance)%54)
    }
  }
  for(let i=0;i<s.drops.n;i++){
    const j=i*4+1
    s.drops.pos[j]-=dt*(38+i*.34)
    if(s.drops.pos[j]<s.cam.p.y-34)s.drops.pos[j]+=68
  }
  setReflection(s)
  engine.applyCam(s.cam)
  view.update(s,dt,engine.cam)
  fx.update(dt,s,engine.cam)
  engine.render(view.scene,s)
  if(!document.body.dataset.ready)document.body.dataset.ready='1'
}
async function start(){
  const ready=engine.compile(view)
  while(!view.more())await new Promise(requestAnimationFrame)
  await Promise.all([view.ready,ready,loadMaterials(engine.renderer)])
  requestAnimationFrame(draw)
}
void start()
