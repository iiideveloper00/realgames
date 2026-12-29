import {Mesh,InstancedMesh} from 'three'
import {asset} from './clash-test.mjs'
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
    .replace(/;([\w$]+)\.hud\.onTick=([\w$]+|\(\))=>([\w$]+)\.update/,';$3.bake=noop;$1.hud.onTick=$2=>$3.update')
  for(const s of ['offlineScene(this,','offlineStory(this)','.bake=noop'])assert.ok(source.includes(s),s+' test adapter')
  assert.doesNotMatch(source,/this\.r=new [\w$]+\(\{canvas:/)
  const noop=()=>{}, fx=new Proxy({},{get:()=>noop})
  const platform=Object.assign(()=>platform,{addListener:async()=>{},exitApp:noop})
  const calls=[]
  const html=readFileSync('dist/index.html','utf8')
  const offlineStory=m=>{
    // Run the real chapter selection and progress writes, stopping before 3D setup.
    const title=m.title.bind(m)
    m.title=(...a)=>m.g.enterNest && title(...a)
    m.halt=noop
    m.list=m.list.map((chapter,cp)=>cont=>{calls.push(cp);return cp===0 && m.g.enterNest || cp>=20 && m.g.enterMarch ? chapter(cont) : new Promise(()=>{})})
  }
  let launch
  async function page(search,cp=6,cur=null,broken=false,withDaily=false) {
    const frames=[],events={}, timers=new Map(), key='rex-rising-v1'
    const addEventListener=(k,f)=>(events[k]??=[]).push(f)
    const window={WebGL2RenderingContext:{},addEventListener,setTimeout:(f,t)=>{timers.set(f,t);return f}}
    const parent={postMessage:(m,origin)=>{parent.posted=[m.type,origin]}}
    window.parent=window.top=search.includes('portal')?parent:window
    let work=0;const writes=[], data=new Map([[key,JSON.stringify({cp,reunion:cp>=14,done:cp>=14,far:cp>=14,tut:cp>=15?{'echo:step':9,'crown:16':cp>=16?2:0,'crown:17':cp>=17?2:0,'bay:18':cp>=18?3:0,'bay:19':cp>=19?2:0,'march:20':cp>=20?2:0,'watch:21':cp>=21?2:0}:{},q:'mid',h:{st:1,nw:['shell'],cur}})]])
    if(withDaily){
      const d=JSON.parse(data.get(key)), day='2026-12-20', s={day,seed:42,area:'river',goal:'ferry',free:false}
      d.tut['save:epoch']=1234
      d.h.topics={[day]:s};d.h.log={[day]:2}
      data.set(key,JSON.stringify(d));data.set(key+'-b',data.get(key))
      data.set(key+'-daily',JSON.stringify({epoch:1234,[day]:{s,claws:2}}))
    }
    const localStorage={getItem:k=>{work++;return data.get(k)??null},removeItem:k=>{writes.push('remove '+k);data.delete(k)},setItem(k,v){work++;writes.push(k);data.set(k,v)}}
    const document=entryDOM(html,window,localStorage)
    const q=s=>document.querySelector(s)
    const offlineScene=(g,canvas)=>{
      assert.equal(canvas,q('#c'))
      // Click the shipped Play button from a completed v19 save and run the
      // actual level constructor with inert world assets, up to the first goal.
      if(search.includes('nest')){
        g.enterNest=true
        g.plants={near:noop}
        g.props={egg:()=>({m:new Mesh()}),crackEgg:noop}
        for(const name of ['rex_adult','rex_baby'])g.assets[name]=asset(name)
      }
      if(cp>=19){
        g.enterMarch=true
        g.plants={near:noop,clearPass:()=>noop}
        g.props={egg:()=>({m:new Mesh()}),fallen:()=>new Mesh(),stones:n=>new InstancedMesh(undefined,undefined,n)}
        for(const name of ['rex_adult','rex_juv','rex_baby','raptor','trike','edmonto'])g.assets[name]=asset(name)
      }
      assert.ok(q('#mark .ar') && q('#mark .mi') && q('#hand'))
      Object.assign(g,{r:{domElement:canvas,info:{memory:{}}},sky:fx,fx,weather:fx,audio:fx,
        update:()=>work++,render:()=>work++,rest:noop,arrive:noop,unbusy:noop,setQuality(v){this.quality=v},
        load:async progress=>{
          assert.equal(document.querySelectorAll('#mark .mi').length,3)
          assert.equal(document.querySelectorAll('#mark .ar').length,3)
          progress(1)
        }})
    }
    const env={parent,DOMRect:class {},segment:goal=>{calls.push(goal);return new Promise(()=>{})},fetch:async url=>new Response(readFileSync('dist/'+url)),document,window,location:{search},innerHeight:search.includes("small")?300:412,innerWidth:search.includes("small")?640:915,screen:{},platform,offlineScene,offlineStory,
      noop,requestAnimationFrame:f=>frames.push(f),addEventListener,setTimeout:noop,clearTimeout:f=>timers.delete(f),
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
    assert.ok(G.ready && G.cps===23)
    assert.ok(document.body.classList.contains('ready') && q('#oops').hidden)
    assert.ok(q('#mark .mi') && q('#mark .ar') && !q('#mini') && !q('#skill') && q('#map'))
    assert.equal(document.querySelectorAll('#mark').length,1)
    assert.equal(document.querySelectorAll('#menu [data-i] svg').length,7)
    return {G,writes,q,data,timers,document,window,portal:paused=>events.message.forEach(f=>f({origin:undefined,source:parent,data:{type:'portal-pause',paused}})),work:()=>work,frame:()=>frames.splice(0).forEach(f=>f(0)),write:()=>q('#ql').onclick(),storage:()=>events.storage.forEach(f=>f({key,storageArea:localStorage,newValue:data.get(key)}))}
  }
  await assert.rejects(page('',0,null,true),/null .*innerHTML/)
  console.log('original data-i collision rejected by prime OK')
  const embedded=await page('?portal',0)
  for(const id of ['#portalMenu','#portalTitle']){
    const b=embedded.q(id)
    assert.equal(b.hidden,false);b.onclick()
    assert.deepEqual(embedded.window.parent.posted,['portal-home',undefined])
  }
  const start=await page('?nest',0)
  assert.match(html, /<button id=["']?start["']?>玩<\/button>/)
  const startWork=start.work(),startCalls=calls.length
  start.q('#start').onclick()
  assert.ok(start.document.body.classList.contains('want'))
  assert.equal(start.work()-startWork,0,'synchronous storage / render calls')
  assert.equal(calls.length,startCalls,'synchronous mission calls')
  start.frame()
  assert.equal(calls.length,startCalls,'feedback paints first')
  start.frame();start.frame()
  assert.ok(start.window.__startMs.length===2 && start.window.__startMs.every(ms=>ms<8))
  console.log('start: 0 synchronous storage, render or mission calls OK')
  assert.equal(calls.at(-1),0)
  assert.equal(start.G.g.coach.ask?.op,'hatch')
  assert.equal(start.G.g.actors.length,2)
  assert.ok(start.G.g.lock && !start.G.save.hatched)
  console.log('production index → HUD → prime → ready → start → hatch OK')
  const key='rex-rising-v1', held=await page('',4)
  held.q('#again').onclick();assert.equal(held.q('#confirm').hidden,false)
  held.data.set(key,JSON.stringify({cp:5,rv:Date.now()+5}))
  held.storage();held.q('#yes').onclick();await Promise.resolve()
  assert.equal(JSON.parse(held.data.get(key)).cp,5)
  assert.ok(held.q('#confirm').hidden)
  const half=await page('',6,{s:{free:true,area:'coast',goal:'fish'},seg:3,d:[0,0,0,0]})
  half.G.den.onStory(-1)
  assert.equal(half.q('#story').children.length,8,'seven chapters plus close, cannot skip to the southern chapters')
  half.q('#story').children[7].onclick()
  half.G.den.onHunt(half.G.free('coast'))
  assert.equal(half.q('#confirm').hidden,false)
  half.q('#no').onclick()
  assert.equal(JSON.parse(half.data.get(key)).h.cur.seg,3)
  assert.ok(!half.q('#title').classList.contains('off'))
  const button=half.q('#den [data-d="resume"]')
  assert.ok(button)
  half.data.set(key,JSON.stringify({cp:6,h:{n:1,cur:null}}))
  half.q('#den').emit('click',{target:button})
  assert.ok(!half.q('#title').classList.contains('off')&&!half.q('#den [data-d="resume"]'))
  console.log('stale restart confirmation and expired resume return to refreshed home OK')
  const cur={runId:'x',s:{free:true,area:'coast',goal:'fish'},seg:1,d:[0,0,0,0],f:{}}
  const waiting=await page('?portal',6,cur)
  let loaded
  const g=waiting.G.g
  g.arrive=()=>new Promise(resolve=>loaded=resolve)
  const n=calls.length
  waiting.q('#den').emit('click',{target:waiting.q('#den [data-d="resume"]')})
  waiting.portal(true)
  const replacement=JSON.parse(waiting.data.get(key))
  replacement.rv++;replacement.h.cur={...cur,runId:'y'}
  waiting.data.set(key,JSON.stringify(replacement))
  loaded();await Promise.resolve();waiting.frame()
  assert.ok(g.paused && waiting.q('#title').classList.contains('off'))
  waiting.portal(false);waiting.frame()
  assert.ok(!g.paused && !waiting.q('#title').classList.contains('off'))
  assert.equal(calls.length,n)
  console.log('paused download rechecks resume id after portal release OK')
  const unlocked=await page('',14)
  const chapter=unlocked.G.den
  chapter.onStory(-1)
  const menu=unlocked.q('#story')
  assert.equal(menu.children.length,17)
  assert.equal(menu.children[15].textContent,'▶ 回聲')
  console.log('production chapter 15 entry OK')
  for(const size of ["","?small"])for(const cp of [16,17,18,19,20,21,22]){
    const fresh=await page(size,cp-1), target=fresh.q('#den [data-d="trek"]')
    assert.ok(target?.querySelector('.new'))
    fresh.q('#den').emit('click',{target})
    fresh.frame();fresh.frame();fresh.frame()
    assert.equal(calls.at(-1),cp)
    if(cp>=21){
      await Promise.resolve()
      const g=fresh.G.g
      assert.equal(g.watch?.step,0)
      assert.equal(g.watch.cp,cp)
      assert.ok(g.objective && g.hud.root.classList.contains('play'))
    }
    if(cp===20){
      await Promise.resolve()
      const g=fresh.G.g
      assert.equal(g.march?.step,0)
      assert.equal(g.objective?.icon,'duo')
      assert.equal(g.actors.length,5)
      assert.ok(g.hud.root.classList.contains('play'))
    }
  }
  console.log('production old save → glowing chapter 16 / 17 / 18 / 19 / 20 / 21 / 22 OK')
  const album=await page('',17), H=album.G.save.h
  H.log={'2026-12-02':1,'2026-12-12':2}
  H.topics={'2026-12-12':{day:'2026-12-12',goal:'ferry'}}
  const den=album.G.den
  den.view='fam';den.draw()
  assert.equal(album.q('.tracks').children.length,7)
  assert.equal(album.q('.tracks').querySelectorAll('.earned').length,2)
  assert.ok(album.q('.tracks svg')&&album.q('.tracks .prey'))
  H.log['2026-12-12']=3;den.draw()
  assert.equal(album.q('.tracks').querySelectorAll('.earned').length,2)
  console.log('daily album: gaps, legacy tracks, replay OK')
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
    jump:G=>{for(const cp of [3,10,11,12,13,14,15,16,17,18,19,20,21,22])G.jump(cp)},
    watch:G=>{for(const cp of [21,22])for(const scene of ['start','pack','tree','final','vista'])G.watch(cp,scene)},
    march:G=>{for(const scene of ['start','log','rock','bridge','vista'])G.march(scene)},
    bay:G=>{for(const scene of ['fish','turn','duel'])G.bay(scene)},
    crown:G=>{for(const scene of ['prey','herd','leader','ridge'])G.crown(scene)},
    hunt:G=>G.hunt({...G.free('river'),goal:'ferry'},1),
    south:G=>G.hunt({...G.free('south'),goal:'pincer'},1),
    set:G=>G.set({time:1}),step:G=>G.step(.1),run:G=>G.run(.1),begin:G=>G.begin(3),
    openMap:G=>G.openMap(true),home:G=>G.home(),today:G=>G.today(),pause:G=>G.pause(true),onBack:G=>G.onBack(),
    ...Object.fromEntries(['g','m','save','den','hunts','map','audio','AREAS'].map(k=>[k,G=>G[k]]))
  })){
    const {G,writes,write,frame,data}=await page('',name==='today'||name==='begin'?0:6,null,false,true)
    const daily=JSON.parse(data.get(key+'-daily')), main=JSON.parse(data.get(key))
    assert.equal(daily.epoch,main.tut['save:epoch'])
    assert.deepEqual(daily['2026-12-20'],{s:main.h.topics['2026-12-20'],claws:2})
    const before=[...data], from=calls.length
    writes.length=0
    await action(G)
    if(name==='begin'){
      for(let i=0;i<3;i++)frame()
      assert.deepEqual(calls.slice(from),[3])
    }
    if(name==='hunt'||name==='south')await new Promise(resolve=>setImmediate(resolve))
    write()
    assert.deepEqual([...data],before,name)
    assert.deepEqual(writes,[],name)
  }
  for(const target of [3,10,11,12,13,14,15,16,17,18,19,20,21,22,'ferry','pincer'])assert.ok(calls.includes(target))
  console.log('production hooks, deferred begin and all three save keys OK')
}
