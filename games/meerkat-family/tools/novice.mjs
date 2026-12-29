import assert from 'node:assert/strict'
import {Game} from '../src/game/game.ts'
import {Journal} from '../src/game/save.ts'
import {View} from '../src/game/camera.ts'
import {angle,bearing,distance,nearest,rng} from '../src/game/world.ts'
const start=performance.now()
import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads'
let checks=0,total=0
if(isMainThread){
  const results=await Promise.all([1,2,3,4,5].map(level=>new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:level})
    worker.on('message',resolve);worker.on('error',reject)
  })))
  for(const r of results){checks+=r.checks;total+=r.total}
  console.log(total,'組通過，指引檢查',checks,'次，失敗 0，耗時',((performance.now()-start)/1000).toFixed(2),'秒')
  assert(performance.now()-start<60000)
  await import('./round.mjs')
}else{
const level=workerData
for(const type of 'abcde'){
  let first=0,stall=0,end=0
  for(const [w,h] of [[640,300],[915,412],[812,375]])for(const seed of [11,32,71]){
    const rand=rng(seed),store=new Map(),j={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}
    let g=new Game(new Journal(j))
    g.play(level,0)
    const view=new View();view.resize(w,h)
    let last=-1,wait=0,progress=0,lastTime=0,done=false,resumed=false,firstHit=false
    for(let tick=0;tick<7200;tick++){
      const t=tick/30
      if(g.mode==='win'){end=Math.max(t,end);done=true;break}
      if(g.step!==last){last=g.step;wait=type==='a'?1:type==='e'?rand()*1.5:0
        if(type==='e'){
          g.pause.manual=true;g.tick(10);g.pause.manual=false
          g.pause.hidden=true;const then=g.clock;g.tick(10);assert.equal(g.clock,then);g.pause.hidden=false
          if(!resumed&&g.step>1){const step=g.step;g=new Game(new Journal(j));g.play();assert.equal(g.step,step);resumed=true}
        }
      }
      view.update(g)
      if(tick%15===0&&g.live){
        checks++
        const m=view.marker
        assert(m.x>=46&&m.y>=40&&m.x<w-30&&m.y<h-30)
        assert.equal(g.steps.length,3);assert.equal(new Set(g.steps).size,3)
        assert.equal(g.steps[g.slot],level<=2&&!g.den&&g.slot===0?(level===1?'walk':'hill'):g.mark)
        assert(g.mark&&Number.isFinite(g.height)&&Number.isFinite(g.dist)&&Math.abs(distance(g.hero,g.target)-g.dist)<.001)
        assert(distance(g.hero,g.via)+distance(g.via,g.target)<g.dist+5)
        if(g.def.to&&g.kind!=='pounce')assert.equal(distance(g.kind==='hole'?nearest(g.origin):g.def.to,g.target),0)
        if(!m.edge)assert(Math.abs(m.x-(view.dot.x+1)*w/2)<1)
      }
      if(g.live){
        const a=angle(bearing(g.hero,g.via)-g.yaw)
        if(type==='d'&&t<8){g.stick(Math.sin(a),-Math.cos(a))}
        else if(wait>0){wait-=1/30;if(type==='e'){g.stick(rand()*2-1,-rand());if(!g.action)g.press()}}
        else if(type==='c'){if(!g.follow&&tick%8===0)g.tap()}
        else if(type==='a'&&!g.demo){g.stick(0,0)}
        else if(g.action){g.stick(0,0);g.press();wait=type==='a'?1:0}
        else if(g.watch)g.stick(-Math.sign(g.delta),0)
        else g.stick(-Math.sin(a),Math.cos(a))
      }
      g.tick(1/30)
      if(g.success&&!firstHit){first=Math.max(first,t);firstHit=true}
      if(g.progress!==progress){lastTime=t;progress=g.progress}
      stall=Math.max(stall,t-lastTime)
    }
    assert(done&&firstHit,'卡住 '+[level,type,w,seed,g.step,g.time,g.dist,g.delta,g.action])
    total++
  }
  console.log(level,type,'首次成功',first.toFixed(2),'最長停滯',stall.toFixed(2),'通關上限',end.toFixed(2))
  assert(stall<=15&&first<=10,[level,type,stall,first].join('/'))
}
parentPort.postMessage({checks,total})
}
