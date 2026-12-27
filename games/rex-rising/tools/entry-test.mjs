import {entryDOM} from './entry-dom.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

// Execute the shipped module, including its save, Den, Pace and hook closures.
// Substitute only platform imports, 3D scene/mission runners and the canvas map.
export async function checkEntry(js) {
  const source=js.replace(/this\.hunts=new ([\w$]+)\(([\w$]+)\)/,'this.hunts=new $1($2),this.hunts.main=segment').replace(/import\{\w+ as (\w+)\}from"[^"]+";/g,'const $1=platform;')
    .replaceAll('import.meta.resolve','undefined').replaceAll('import.meta.url','document.baseURI')
    .replace(/this\.r=new [\w$]+\(\{canvas:([\w$]+),antialias:.*?this\.input=new /,'offlineScene(this,$1),this.input=new ')
    .replace(/(this\.g=([\w$]+),)(\2\.onDeath=\(\)=>)/,'$1offlineStory(this),$3')
    .replace(/;([\w$]+)\.hud\.onTick=([\w$]+)=>([\w$]+)\.update/,';$3.bake=noop;$1.hud.onTick=$2=>$3.update')
  for(const s of ['offlineScene(this,','offlineStory(this)','.bake=noop'])assert.ok(source.includes(s),s+' test adapter')
  assert.doesNotMatch(source,/this\.r=new [\w$]+\(\{canvas:/)
  const noop=()=>{}, fx=new Proxy({},{get:()=>noop})
  const platform=Object.assign(()=>platform,{addListener:async()=>{},exitApp:noop})
  const calls=[]
  const html=readFileSync('dist/index.html','utf8')
  const offlineStory=m=>Object.assign(m,{title:noop,run:cp=>calls.push(cp),halt:noop})
  let launch
  async function page(search,cp=6,cur=null,broken=false) {
    const events={}, timers=new Map(), key='rex-rising-v1'
    const addEventListener=(k,f)=>(events[k]??=[]).push(f)
    const window={WebGL2RenderingContext:{},addEventListener,setTimeout:(f,t)=>{timers.set(f,t);return f}}
    window.top=window
    const writes=[], data=new Map([[key,JSON.stringify({cp,reunion:cp===14,q:'mid',h:{st:1,nw:['shell'],cur}})]])
    const localStorage={getItem:k=>data.get(k)??null,setItem(k,v){writes.push(k);data.set(k,v)}}
    const document=entryDOM(html,window,localStorage)
    const q=s=>document.querySelector(s)
    const offlineScene=(g,canvas)=>{
      assert.equal(canvas,q('#c'))
      assert.ok(q('#mark .ar') && q('#mark .mi') && q('#hand'))
      Object.assign(g,{r:{domElement:canvas,info:{memory:{}}},sky:fx,fx,weather:fx,audio:fx,
        update:noop,render:noop,rest:noop,arrive:noop,unbusy:noop,setQuality(v){this.quality=v},
        load:async progress=>{
          assert.equal(document.querySelectorAll('#mark .mi').length,3)
          assert.equal(document.querySelectorAll('#mark .ar').length,3)
          progress(1)
        }})
    }
    const env={DOMRect:class {},segment:goal=>{calls.push(goal);return new Promise(()=>{})},fetch:async()=>({ok:true,headers:{get:noop},arrayBuffer:async()=>new ArrayBuffer(0)}),document,window,location:{search},innerHeight:412,innerWidth:915,screen:{},platform,offlineScene,offlineStory,
      noop,requestAnimationFrame:noop,addEventListener,setTimeout:noop,clearTimeout:f=>timers.delete(f),
      getComputedStyle:()=>({getPropertyValue:()=>0}),matchMedia:()=>({matches:true}),localStorage}
    launch??=new (async()=>{}).constructor(...Object.keys(env),source)
    if(broken){
      // Put back both halves of the regression in memory. The actual prime() must throw.
      const bad=source.replace('id="mark" data-mk=""','id="mark" data-i=""')
        .replace(/[\w$]+\.querySelectorAll\(\x60\[data-i\]\x60\)/,'document.querySelectorAll("[data-i]")')
      await new (async()=>{}).constructor(...Object.keys(env),bad)(...Object.values(env))
    } else await launch(...Object.values(env))
    await Promise.resolve();await Promise.resolve()
    const G=window.__game
    assert.ok(G.ready && G.cps===15)
    assert.ok(document.body.classList.contains('ready') && q('#oops').hidden)
    assert.ok(q('#mark .mi') && q('#mark .ar') && q('#mini') && q('#map'))
    assert.equal(document.querySelectorAll('#mark').length,1)
    assert.equal(document.querySelectorAll('#menu [data-i] svg').length,7)
    return {G,writes,q,data,timers,write:()=>q('#ql').onclick(),storage:()=>events.storage.forEach(f=>f({key,storageArea:localStorage,newValue:data.get(key)}))}
  }
  await assert.rejects(page('',0,null,true),/null .*innerHTML/)
  console.log('original data-i collision rejected by prime OK')
  const start=await page('',0)
  assert.equal(start.q('#start').textContent,'開始')
  start.q('#start').onclick()
  assert.equal(calls.at(-1),0)
  console.log('production index → HUD → prime → ready → start OK')
  const key='rex-rising-v1', held=await page('',4)
  held.q('#again').emit('pointerdown',{pointerId:1})
  const timeout=[...held.timers].find(([,t])=>t===600)[0]
  held.data.set(key,JSON.stringify({cp:5,rv:Date.now()+5}))
  held.storage();timeout();await Promise.resolve()
  assert.equal(JSON.parse(held.data.get(key)).cp,5)
  assert.ok(!held.timers.has(timeout))
  const half=await page('',6,{s:{free:true,area:'coast',goal:'fish'},seg:3,d:[0,0,0,0]})
  const button=half.q('#den [data-d="resume"]')
  assert.ok(button)
  half.data.set(key,JSON.stringify({cp:6,h:{n:1,cur:null}}))
  half.q('#den').emit('click',{target:button})
  assert.ok(!half.q('#title').classList.contains('off')&&!half.q('#den [data-d="resume"]'))
  console.log('stale restart hold and expired resume return to refreshed home OK')
  const manual=await page('?manual=1',14)
  manual.write()
  assert.deepEqual(manual.writes,[],'manual startup including today, trophies and settings')
  console.log('manual startup isolated OK')
  const normal=await page('?uncap=1')
  assert.equal(normal.G.pace.off,true)
  assert.equal(normal.G.pace.onLow,undefined)
  assert.ok(Object.isFrozen(normal.G.pace))
  assert.ok(normal.writes.length>=4)
  normal.writes.length=0
  normal.G.stats();normal.G.tris();normal.G.daily();normal.G.free('river');normal.write()
  assert.deepEqual(normal.writes,['rex-rising-v1','rex-rising-v1-b'])
  for(const [name,action] of Object.entries({
    jump:G=>{for(const cp of [3,10,11,12,13])G.jump(cp)},
    hunt:G=>G.hunt({...G.free('river'),goal:'ferry'},1),
    south:G=>G.hunt({...G.free('south'),goal:'pincer'},1),
    set:G=>G.set({time:1}),step:G=>G.step(.1),run:G=>G.run(.1),begin:G=>G.begin(3),
    openMap:G=>G.openMap(true),home:G=>G.home(),today:G=>G.today(),pause:G=>G.pause(true),onBack:G=>G.onBack(),
    ...Object.fromEntries(['g','m','save','den','hunts','map','audio','AREAS'].map(k=>[k,G=>G[k]]))
  })){
    const {G,writes,write}=await page('',name==='today'?0:6)
    writes.length=0
    await action(G);write()
    assert.deepEqual(writes,[],name)
  }
  for(const target of [3,10,11,12,13,'ferry','pincer'])assert.ok(calls.includes(target))
  console.log('production hooks and both save keys OK')
}
