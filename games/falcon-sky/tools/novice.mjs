// node tools/novice.mjs — 正式航線、相機、HUD 投影，無 DOM、WebGL 或伺服器。
import { stripTypeScriptTypes } from 'node:module'
import { runInNewContext } from 'node:vm'
import { build } from 'vite'
import assert from 'node:assert/strict'
import { readFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
const root = fileURLToPath(new URL('../', import.meta.url))
const outDir = 'art/novice-' + process.pid
const src = ['game/sim','game/save','game/missions','game/daily','world/terrain','world/wind','world/atmos','ui/guidance','ui/hud']
const entry = src.map(f => "export * from '/src/" + f + ".ts'").join('\n') + "\nexport { PerspectiveCamera, Vector3 } from 'three'"
await build({ root, configFile:false, logLevel:'error', plugins:[{
  name:'novice', enforce:'pre', load(id) { if (id.endsWith('/tools/novice.mjs')) return entry }
}], build:{ ssr:'tools/novice.mjs', outDir, copyPublicDir:false, rollupOptions:{output:{entryFileNames:'game.js'}} }, ssr:{noExternal:true} })
globalThis.fetch = async u => {
  const b = readFileSync(root + 'public/' + String(u).replace('./',''))
  return {ok:true, arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength), json:async()=>JSON.parse(b)}
}
Math.random=rng(2800)
const game = await import(pathToFileURL(root + outDir + '/game.js'))
rmSync(root + outDir, {recursive:true,force:true})
const {Sim, MISSIONS, freshSave, parseSave, planFor, FREE, DAILY, loadTerrain, fetchPlace, setPlace, placeThermals, applyMood, MOODS, layout, project, PerspectiveCamera, Vector3} = game
await loadTerrain(()=>{}); await fetchPlace(1)
Sim.swap = n => { if (n !== game.place) { setPlace(n); placeThermals() } }
placeThermals()
const point = new Vector3()
let samples = 0, runs = 0, stillSeconds = 0
function checkBoxes(boxes,w,h,at) {
  const used = []
  for (const [name,[x,y,a,b]] of Object.entries(boxes)) {
    assert(x>=20 && y>=20 && x+a<=w-20 && y+b<=h-20, [at,name,x,y,a,b])
    for (const [other,i,j,r,t] of used) assert(x+a<=i || y+b<=j || x>=r || y>=t,[at,name,other,x,y,i,j])
    used.push([name,x,y,x+a,y+b])
  }
}
// CSS 像素。用較小框的面積當分母，避免大翼展掩蓋整枚標記仍通過。
function overlap([x,y,w,h],[a,b,u,v]) {
  return Math.max(0,Math.min(x+w,a+u)-Math.max(x,a))*Math.max(0,Math.min(y+h,b+v)-Math.max(y,b))/Math.min(w*h,u*v)
}
// 暫停、背景和回來走 main 真正的入口及主迴圈。以時間戳快轉，禁止背景偷偷更新。
const main = readFileSync(root+'src/main.ts','utf8')
const section = (a,b) => main.slice(main.indexOf(a),main.indexOf(b,main.indexOf(a)))
const noop = () => {}
const life = { document:{hidden:false}, ready:true, manual:false, paused:false, halt:false, busy:false,
  portalPaused:false, stale:false, tall:{matches:false}, traceEnd:0, traceFrame:0, shotT:0, turbo:1, still:0,
  map:{isOpen:false}, intro:0, reveal:false, requestAnimationFrame:noop, mapT:noop, pauseMenu:noop, store:noop,
  hud:{onPause:noop,show:noop,dropHold:noop,pauseReward:noop,clearCaption:noop}, audio:{suspend:noop,resume:noop},
  ctl:{release:noop}, stage:{frame:noop}, ui:noop, sound:noop, addEventListener:noop, clock:{reset:noop,run:()=>!life.document.hidden}, pace:{reset:noop,tick:()=>33},
  advance:dt=>{if(!life.paused)life.sim.update(dt)} }
runInNewContext(stripTypeScriptTypes(section('function pause()', 'function pauseMenu')+
  section('function resume()', 'function onFail')+section('function loop(', '/** 離開畫面')+
  section('function sleep()', '/** 放在入口網站')),life)
function pauseCycle(s,hidden) {
  life.sim=s
  const before = [s.phase,s.step,s.real,s.t,s.cruise.travel]
  if(hidden) {life.document.hidden=true;life.sleep()} else life.pause()
  assert(life.paused && !life.ctl.enabled)
  for(let ms=0;ms<=10000;ms+=100) life.loop(ms)
  if(hidden) {life.document.hidden=false;life.wake()}
  assert.deepEqual([s.phase,s.step,s.real,s.t,s.cruise.travel],before)
  life.resume()
  assert(life.ctl.enabled && !life.paused)
}
const seeds=[2801,2802,2803]
function rng(seed) { return () => ((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296) }
function run(i,player,w=640,h=300,save=freshSave(),day=0,continued=null) {
  const screen = {w,h,left:0,right:0,top:0,bottom:0}
  const cam = new PerspectiveCamera(50,w/h,.09,17000)
  const swapped = w===915
  const {play,menu,portal,steps,button,stick} = layout(screen,swapped)
  for(const swap of [false,true]) {
    const [x,y,a,b]=layout(screen,swap).button
    assert(x>=0 && y>=0 && x+a<=w && y+b<=h,[w,h,swap,x,y,a,b])
  }
  checkBoxes({resume:[w-140,h/2-56,112,112],portal,retry:[96,20,192,56],options:[36,h-76,324,56],vol:[36,h/2-28,210,56]},w,h,'pause')
  checkBoxes({retry:[w/2-146,h-78,56,56],next:[w/2-78,h-80,156,60],home:[w/2+90,h-78,56,56]},w,h,'result')
  checkBoxes({play,menu,portal},w,h,'title')
  if(!continued && i<FREE) save.stage = save.mission = i
  save.cnt.swap=+swapped
  const random = rng(Number(player)||2800)
  Math.random = random
  let s = continued ?? new Sim(save,true), c = s.cruise
  if(i===DAILY) s.plan = day.plan ?? planFor(new Date(2026,11,1+day),43,0,19)
  s.south = i===FREE && !!day
  if(!continued) assert.equal(s.phase,'title')
  const start = (id,resume) => s.begin(id,false,resume ? s.continueFlight(id) : undefined)
  // 使用正式的首頁、結算按鈕和回呼。只有 DOM 容器和換場動畫以替身取代。
  let buttons=[]
  const hud=Object.assign(Object.create(game.Hud.prototype), {
    open:()=>({querySelector:()=>({addEventListener(){}})}), peek(){}, portal(){}, btns:(_,list)=>{buttons=list}
  })
  if(continued) assert([17,18,19,20].includes(i))
  else if(i<FREE) {
    hud.title({main:game.playButton(save.mission,start),missions:[{cur:true,n:MISSIONS[i].name}]})
    buttons.find(b=>b.t==='玩').go()
  } else start(i,false)
  assert.equal(s.mi,i)
  if (!continued && i<FREE && !save.at) assert.equal(game.track(c).row.length,3,'開場三格 '+i)
  assert.equal(s.phase,'fly')
  const name = i===DAILY?'每日 '+day.id:i===FREE?'自由 '+(day?'南方':'海崖'):(i+1)+' '+MISSIONS[i].name
  applyMood(MOODS[s.mission.mood])
  const resumed = s.step > 0 && !!(c.storm || c.festival)
  let first=0, last=0, gap=0, prev='', failures=0, delay=0, finished=false, count=0
  const intro = 0, dt=1/60
  let inputAt, end, absent=0, missing=0, jumps=0, errors=0, mistake='',wrongUntil=0,action=-1, reloaded=0
  const chaos=seeds.includes(player), offset=seeds.indexOf(player)
  let stepIndex=0
  let previous, drift=0, still=0
  for(let frame=0;frame<36000;frame++){
    const t=frame*dt, at=[w,i,player,s.cur.id,s.step,t.toFixed(2)].join('/')
    if(s.phase==='fly'){
      if (chaos && mistake!==count+'/'+s.step && s.stepT>=.24 && !c.firing) {
        mistake=count+'/'+s.step
        // 以種子決定每步擾動；輪替保證短關的三輪也包含離開、暫停與背景。
        // 每三步換一組順序，保留三種干擾各一次。
        const shuffle = rng(37*i+Math.floor(stepIndex/3)+2801)
        action=(stepIndex++ + offset + Math.floor(shuffle()*3))%3
        wrongUntil=t+.35+random()*.65
        c.tap(false)
        if (action<2) pauseCycle(s,action===1)
        else {
          for(const [e,v] of s.events) if(e==='step')s.checkpoint(v)
          s.events.length=0
          const prior=s.step, assists=s.st.assists, prey=save.prey, old=s
          save=parseSave(JSON.stringify(save))
          s=new Sim(save,true); s.plan=old.plan; s.south=old.south
          start(i,true); c=s.cruise; previous=undefined; reloaded++
          assert.equal(s.step,prior,at+' lost checkpoint')
          assert.equal(s.st.assists,assists,at+' assists')
          assert.equal(save.prey,prey,at+' deliveries')
          assert.equal(s.held?.k,old.held?.k,at+' carried prey')
          assert.equal(s.st.hits,old.st.hits,at+' hits')
        }
      }
      c.camera(cam); cam.updateMatrixWorld()
      const nest = c.showingNest || t<intro
      const visible=game.guideVisible(c,t<intro)
      if(t<intro || c.firing || s.freeze>0 || nest&&!c.nearNest)
        assert(!visible,at+' transition')
      if(c.storm && c.firing) assert(!visible)
      if(c.ready && !c.firing && s.freeze<=0) assert(visible,at+' missing action marker')
      const m=game.settle(project(c,cam,screen,nest),previous,dt)
      const cut=c.firing || s.freeze>0 || nest&&!c.nearNest
      if(!cut) assert(visible,at+' missing destination')
      const valid=visible && s.marker && [m.x,m.y,m.tx,m.ty,c.distance].every(Number.isFinite)
      absent=cut || valid ? 0 : absent+dt
      missing=Math.max(missing,absent)
      if (valid && inputAt===undefined && (c.stick && !s.airCatch && !s.sea || c.ready)) inputAt=t
      if (visible && previous && previous.step===m.step && previous.kind===m.kind && Math.hypot(previous.x-m.x,previous.y-m.y)>h*.18) jumps++
      const mark=m.off?[m.x-28,m.y-28,56,66]:m.small?[m.x-9,m.y-12,18,12]:[m.x-21,m.y-52,42,52]
      if(visible && previous && previous.step===s.step && previous.kind===m.kind &&
        previous.px===m.px && previous.py===m.py && previous.pz===m.pz) {
        drift+=Math.hypot(m.x-previous.x,m.y-previous.y)
        assert(drift<=4,at+' stationary marker moved '+drift)
        if(++still===60) { stillSeconds++; still=drift=0 }
      } else still=drift=0
      previous=visible?m:undefined
      if(visible && !m.off) {
        assert(Math.abs(m.x-m.tx)<.5 && m.y<m.ty,at+' not above target')
        assert(mark[1]>=steps[1]+steps[3]+12,at+' step clearance')
        const prey=c.bird || s.airCatch?.food
        const halfWing=prey ? Math.min(.27*h, .85*h/cam.position.distanceTo(c.target.p)) : 0
        const size=nest?h*.17:Math.max(m.radius,halfWing)
        const cover=overlap(mark,[m.tx-size,m.ty-size,2*size,2*size])
        if(cover>.3) {
          // 近距接食的翼展可能延伸到步驟列。此時只准小箭頭，仍須避開光圈，且最多遮住目標的 3%。
          assert(s.airCatch && m.small && m.ty-size-4<steps[1]+steps[3]+12+52 && cover*mark[2]*mark[3]/(4*size*size)<.03,at+' covers target '+JSON.stringify({m,size,cover,cam:cam.position,target:c.target.p}))
          assert(m.y<=m.ty-m.radius,at+' arrow covers halo')
        }
        if(!nest) {
          point.copy(s.falcon.pos).project(cam)
          if(Math.abs(point.z)<=1) {
            const x=w*(1+point.x)/2,y=h*(1-point.y)/2
            assert(overlap(mark,[x-h*.28,y-h*.09,h*.56,h*.18])<=.3,at+' covers falcon '+[m.x,m.y,x,y])
            if(Math.hypot(m.tx-x,m.ty-y)<80) assert(m.close,at+' close')
          }
        }
      }
      if(frame%30===0){
        assert(s.marker && Number.isFinite(c.distance),at+' missing')
        const {row,active}=game.track(c)
        const expected=c.nearNest ? (s.held?'family':'perch') : c.target.kind
        const actor = c.bird?.p ?? (s.cur.id==='eagle' ? s.eagle.p :
          ['pass','join'].includes(s.cur.id) ? s.mate.p :
          c.target.kind==='flock' ? s.flock.c : c.target.kind==='swarm' ? s.murmur.c :
          ['home','land'].includes(s.cur.id) ? s.nest : null)
        if(visible && actor) assert(actor.distanceTo(c.target.p)<.1,at+' marker detached from '+expected)
        if(visible && row[active]!==expected) errors++
        if(visible) assert.equal(row[active],expected,at+' wrong objective')
        assert.equal(new Set(row.map(game.icon)).size,row.length,at+' identical SVG')
        if(c.ready && s.airCatch) assert(!c.preview && cam.position.distanceTo(s.falcon.pos)<2.3,at+' distant camera')
        assert.equal(new Set(row).size,row.length,at+' duplicate icons')
        assert(row.length>0 && row.length<=3 && active>=0 && active<row.length,at+' icons')
        if(c.festival && visible) {
          assert(!m.small && !m.off && row.length===3,at+' festival target '+JSON.stringify(m))
          assert(c.target.p.distanceTo(c.festival.seats[c.festival.destination])<.001,at+' moving seat')
        }
        if(c.storm) {
          if(s.cur.id==='wave') assert.equal(row[active],'wave',at)
          for(const bird of [s.falcon.pos,c.storm.child]){
            point.copy(bird).project(cam)
            assert(Math.abs(point.x)<.95 && Math.abs(point.y)<.95 && Math.abs(point.z)<1, at+' bird '+point.toArray())
          }
          if(visible) assert(!m.small,at+' no distance')
        }
        samples++
      }
      if(frame%30===0 && (!(c.storm || c.festival) || visible)) {
        assert(m.tx>=w/3 && m.tx<=w*2/3 && m.ty>=h/3 && m.ty<=h*2/3,at+' target '+[m.tx,m.ty])
        const path = game.flightPath(c,cam,screen,m,nest)
        assert(nest ? !path.length : path.length>=4 && path.every(Number.isFinite),at+' stream')
        const [lastX,lastY]=path.slice(-2)
        assert(Math.hypot(lastX-m.tx,lastY-m.ty-m.radius)<1 || nest,at+' stream end')
        if(!c.preview && !nest) {
          point.copy(s.falcon.pos).project(cam)
          assert(point.z<=1 && point.z>=-1 && Math.abs(point.x)<1 && Math.abs(point.y)<1,at+' falcon '+point.toArray())
          if(c.festival) {
            // 用畫面上的獵隼與落點當基準，包含第一格、每站落腳與蹬飛前的等待。
            const x=w*(1+point.x)/2, y=h*(1-point.y)/2, dx=m.tx-x, dy=m.ty-y
            for(let j=0;j<path.length;j+=2) {
              const px=path[j], py=path[j+1]
              const deviation=Math.abs(dx*(py-y)-dy*(px-x))/(dx*dx+dy*dy)
              assert(deviation<=.25,at+' festival detour '+deviation)
              for(const [l,t,a,b] of [stick,button])
                assert(px<l-6 || px>l+a+6 || py<t-6 || py>t+b+6,at+' stream covers controls')
            }
          }
        }
        if(c.side) assert(s.trail.motes[0].on && s.trail.motes[0].p.distanceTo(c.target.p)<.01,at+' feather')
        if(i===1 && !frame) {
          cam.rotateY(1.45); cam.updateMatrixWorld()
          const edge=project(c,cam,screen)
          assert(edge.off && edge.x>=w-70 && game.hitTarget(edge,edge.x,edge.y),at+' arrow')
          checkBoxes({menu,steps,arrow:[edge.x-28,edge.y-28,56,66]},w,h,at)
          c.camera(cam); cam.updateMatrixWorld()
        }
        const boxes={menu,steps,mark}
        if(c.ready || c.storm || c.festival) boxes.button=button
        if(c.stick) boxes.stick=stick
        checkBoxes(boxes,w,h,at)
        if(m.off) assert(m.x<=70 || m.x>=w-70 || m.y<=70 || m.y>=h-70,at+' edge')
        else assert(Math.hypot(m.tx-m.x,m.ty-m.y)<Math.max(155,h*.4),at+' misplaced')
        for(let n=0;n<=20;n++){
          c.point(n/20,point)
          assert(point.toArray().every(Number.isFinite),at+' broken path')
          if(!s.sea&&!s.airCatch&&n<20) assert(point.y>=game.topAt(point.x,point.z)-.1,at+' blocked')
        }
        assert(point.distanceTo(s.marker.p)<.05,at+' wrong endpoint')
      }
      if(t<intro) continue
      s.input.x=s.input.y=0
      if(player==='a') {
        delay=c.demo ? delay+dt : 0
        if(c.side && s.stepT>=1) s.input.x=c.side
        if(delay>=1) { c.tap(); delay=0 }
      }
      if(player==='b' && visible) {
        // 只推，絕不呼叫 tap。每個目標先鬆手再推向畫面上的標記。
        if(s.stepT>.15 && c.stick) {
          const dx=m.x-w/2, dy=h/2-m.y, len=Math.hypot(dx,dy)||1
          s.input.x=dx/len; s.input.y=dy/len
        }
      }
      if(chaos) {
        if(t<wrongUntil) { s.input.x=-(c.side||c.storm?.steer||1);s.input.y=-1; if(random()<.04)c.tap() }
        else if(c.ready && visible && random()<.12)c.tap()
      }
      if(player==='c' && frame%24===0 && visible) {
        const hit=frame%48 ? game.hitTarget(m,m.tx,m.ty) : game.hitTarget(m,m.x,m.y)
        assert(hit,at+' tap')
        if(hit)c.tap(true)
      }
      if(player==='random'||player==='reverse'){
        s.input.x=player==='random'?Math.sin(t*7.2):-((c.storm ?? c.festival).side||1)
        s.input.y=player==='random'?Math.sin(t*4.6):-1
        if(c.ready && frame%49===0)c.tap()
      }
      if(player==='d' || player==='release') {
        if(t<8) {s.input.x=-1; s.input.y=-1}
        else if(player==='d' && t>=8.5 && c.demo)c.tap()
      }
    }
    if((player==='idle'||player==='release') && c.ready && c.wait>=25) {
      assert(c.demo && c.assists<=1 && !c.successes && !Object.keys(save.cnt).some(k=>k.startsWith('tap_')||k.startsWith('m_')),at)
      runs++
      return
    }
    s.update(dt)
    for (const [e,v] of s.events) {
      if(e==='step')s.checkpoint(v)
      if(e==='fail'||e==='crash'||e==='fumble'||e==='bump') failures++
    }
    s.events.length=0
    end=t+dt
    const progress=[s.phase,s.step,Math.floor(c.travel*10),c.successes].join(',')
    if(progress!==prev){gap=Math.max(gap,t-last);last=t;prev=progress}
    if(!first&&c.successes)first=t
    if(s.phase!=='fly') assert(!game.guideVisible(c,false),at+' marker outside flight')
    if(s.phase==='nest' && s.phaseT>(s.missionComplete?4.6:1.35)){
      if(s.free&&++count===4){finished=true;break}
      s.leaveNest()
      if(s.phase==='outro'||s.phase==='result'){finished=true;break}
    }
    assert.equal(failures,0,at)
  }
  gap=Math.max(gap,end-last)
  assert(finished && gap<=15 && missing<=2 && !jumps && !errors && inputAt<=6, [name,player,s.step,gap,missing,jumps,errors,inputAt])
  const stats={name,player,inputAt,first,gap,missing,jumps,errors,end,failures,reloaded}
  if(chaos && stepIndex>=3) assert(reloaded>0,name+' missing reload')
  if(player!=='idle' && player!=='release') {
    assert(first>0,[i,player,first])
    if(!chaos && ([0,1,2,8,16,17,18,19,20].includes(i) || player==='b' && i<FREE))
      assert(first<=(resumed ? 22 : 10),[i,player,first])
    assert.equal(c.assists,0,[i,player])
  } else {
    assert.equal(c.successes,0)
    assert.equal(s.res?.bits,1)
    assert(c.assists>0 && !Object.keys(save.cnt).some(k=>k.startsWith('tap_')||k.startsWith('m_')),i)
  }
  if(i<FREE) assert(save.stars[i] && save.mission===i+1 && !save.at,i)
  if (i<FREE && s.phase==='result') {
    hud.result({ok:true,title:s.mission.reward,btns:game.resultButtons(i,start,()=>start(DAILY,false),()=>{s.phase='title'})})
    assert.equal(buttons.find(b=>b.main).t,i+1<MISSIONS.length?'下一關':'今日飛行')
    assert(buttons.some(b=>b.t==='重玩' && b.bare))
    if((i>=16 && i<20) && player==='b' && w===915) {
      buttons.find(b=>b.main).go()
      runs++
      run(i+1,player,w,h,save,day,s)
      return stats
    }
    buttons.find(b=>b.t==='回標題').go()
    assert.equal(s.phase,'title')
  }
  runs++
  return stats
}
const cases=MISSIONS.map((m,i)=>[String(i),i,0])
const daily=new Map()
for(let n=0;n<366;n++)for(const story of [8,12,19,21]){
  const plan=planFor(new Date(2026,11,1+n),43,0,story)
  const id=plan.a+(plan.mission.sea??plan.mission.catchRun??plan.mission.festival??'')
  if(!daily.has(id))daily.set(id,{id,plan})
}
assert.deepEqual([...daily.keys()].sort(),[...Object.keys(game.TASKS),'edge1','edge2','talon1','talon2','beacon','festival1','festival2'].sort())
for(const [key,d] of daily) cases.push([key,DAILY,d])
cases.push(['north',FREE,0],['south',FREE,1])
const filter=process.argv.slice(2).flatMap(a=>a.split(','))
const selected=cases.filter(([k])=>!filter.length||filter.includes(k))
assert(selected.length,'node tools/novice.mjs 0,18,edge1,north')
console.log('關卡 | 可操作 | 首次完成 | 停滯 | 無目標 | 跳 | 圖錯 | 完成 | 失敗 | 重載')
for(const [key,i,d] of selected){
  const list=[[640,300],[915,412],[1200,540]].flatMap(([w,h],j)=>
    [...'abcd',seeds[j]].map(player=>run(i,player,w,h,freshSave(),d)))
  const max=k=>Math.max(...list.map(r=>r[k])).toFixed(2)
  console.log([list[0].name,...['inputAt','first','gap','missing','jumps','errors','end','failures','reloaded'].map(max)].join(' | '))
}
if(filter.length) {console.log('PASS',runs);process.exit(0)}
for(const [w,h] of [[640,300],[915,412],[1200,540]]) for(const p of ['random','reverse'])for(const i of [18,19,20])run(i,p,w,h)
for(let day=0;day<24;day++) run(DAILY,'c',640,300,freshSave(),day)
for(let i=0;i<MISSIONS.length;i++) run(i,'idle')
for(const i of [0,1,2,8,16,17,18,19,20])run(i,'release')
const save=freshSave()
run(16,'c',640,300,save)
assert.equal(save.mission,17)
run(save.mission,'c',640,300,parseSave(JSON.stringify(save)))
// 完全不碰不代抓；持續做錯有出口，不能記成學會。
{
  const s=new Sim(freshSave(),true), c=s.cruise
  s.begin(0,false)
  const tick=n=>{ for(let j=0;j<n*60;j++)s.update(1/60) }
  tick(13)
  assert(c.ready && !c.assists && s.falcon.pos.y>90 && game.topAt(c.target.p.x,c.target.p.z)===0)
  tick(47)
  assert(c.ready && !c.assists && !s.held && !s.save.cnt.tap_tuck)
  c.mistake(); c.mistake(); tick(9)
  assert(c.nearNest && c.ready && c.assists===1 && !s.save.cnt.tap_tuck && !s.save.cnt.tap_family)
  c.tap(); tick(.16)
  assert(s.save.cnt.tap_family && s.freeze>.1 && s.events.some(([e,v])=>e==='sparkle'&&v))
  const during=parseSave(JSON.stringify(s.save))
  assert.equal(s.phase,'nest')
  assert(during.mission===1 && during.stars[0]===1 && !during.at && during.prey===1)
  s.leaveNest(); tick(30); assert.equal(s.phase,'result')
  assert.equal(s.save.pts,during.pts)
  assert.equal(s.save.prey,during.prey)
  s.save.cnt.tap_tuck=1
  s.begin(0,false); c.touching=true; tick(30)
  assert(!c.assists && c.ready)
  c.touching=false; tick(19); assert(!c.assists && c.demo && c.returning)
  tick(2); assert.equal(c.assists,1)
}
// 暗鈕不算失誤。持續反推能脫困，但不代按下一步。
for(const i of [0,14,16]){
  const s=new Sim(freshSave(),true), c=s.cruise
  s.begin(i)
  c.tap(); c.tap()
  assert.equal(s.slow,0)
  s.input.y=-1
  for(let n=0;n<360;n++)s.update(.1)
  assert.equal(c.assists,1)
  assert.equal(c.successes,0)
  assert(!Object.keys(s.save.cnt).some(k=>k.startsWith('tap_')))
}
// 光束與日出播到一半就能讀回完整獎勵，鏡頭結束不再發第二次。
for (const i of [18,19,20]) {
  const s=new Sim(freshSave(),true), c=s.cruise
  s.save.mission=i
  s.begin(i,false,{s:MISSIONS[i].steps.length-1,t:15})
  for(let n=0;n<400&&!c.ready;n++) s.update(.1)
  c.tap()
  for(let n=0;n<30;n++) s.update(.1)
  const saved=parseSave(JSON.stringify(s.save))
  assert(c.firing && saved.mission===i+1 && saved.stars[i] && !saved.at)
  for(let n=0;n<70;n++) s.update(.1)
  assert.equal(s.phase,'nest')
  s.leaveNest()
  assert.equal(s.save.pts,saved.pts)
}
// 在回巢演出存檔再開，不能重複發成長點數或獵物；轉去另一區仍留著原進度。
for(const south of [false,true]) {
  let save=freshSave()
  for(let round=0;round<2;round++){
    const s=new Sim(save,true)
    s.south=south
    const from=s.continueFlight(FREE)
    if(round) assert(from?.fed)
    s.begin(FREE,false,from)
    for(let j=0;j<2400 && s.phase==='fly';j++) {
      if(s.cruise.ready) s.cruise.tap()
      s.update(1/60)
      for(const [e,v] of s.events) if(e==='step') s.checkpoint(v)
      s.events.length=0
    }
    assert.equal(s.phase,'nest')
    assert.equal(save.prey,1)
    assert.equal(save.pts,1)
    s.south=!south
    assert(!s.continueFlight(FREE))
    save=parseSave(JSON.stringify(save))
  }
}
// 關閉幫忙：重播與連按兩次空白處都不會完成操作，更不會記成學會。
{
  const s=new Sim(freshSave(),true)
  s.save.cnt.manualAim=1
  s.begin(0,false)
  const c=s.cruise
  c.replay(); c.mistake(); c.mistake()
  assert(s.slow>0)
  for(let k=0;k<600;k++)s.update(1/30)
  assert(c.demo&&c.ready&&!c.assists&&!c.successes&&!s.save.cnt.tap_tuck)
  c.tap()
  for(let k=0;k<20;k++)s.update(1/30)
  assert(s.held && s.save.cnt.tap_tuck && c.successes===1)
}
for(const [i,step] of [[0,1],[0,2],[0,3],[7,4],[11,2],[16,1],[17,9],[17,13],[18,6],[18,17],[19,1],[19,12],[20,9],[20,28]]) {
  const old=freshSave()
  old.mission=old.stage=i
  old.at={i,s:step,n:MISSIONS[i].steps.length,t:14,delivery:1,fed:false}
  const resume=parseSave(JSON.stringify(old))
  assert.equal(resume.at?.s,step)
  run(i,'c',640,300,resume)
}
// 入口網站的主頁只送到同源父視窗，獨立遊玩沒有這顆按鈕。
{
  const hud=Object.create(game.Hud.prototype), links=[], sent=[]
  globalThis.window={};window.parent=window
  globalThis.location={origin:'https://portal.test'}
  globalThis.document={createElement:()=>({content:{firstElementChild:{}}})}
  const p={append:b=>links.push(b)}
  hud.portal(p);assert.equal(links.length,0)
  window.parent={postMessage:(...args)=>sent.push(args)}
  hud.portal(p);links[0].onclick()
  assert.deepEqual(sent,[[{type:'portal-home'},location.origin]])
}
// 左右微震跨過舊版換邊門檻。保持靜止一秒，再移動並確認 0.3 秒內平滑抬到定位。
{
  const s=new Sim(freshSave(),true), cam=new PerspectiveCamera(50,2,.09,17000)
  s.begin(0,false)
  const c=s.cruise, screen={w:1200,h:600,top:0,bottom:0,left:0,right:0}
  c.camera(cam); cam.updateMatrixWorld()
  const start=project(c,cam,screen)
  let last=start, distance=0
  for(let i=0;i<60;i++){
    c.camera(cam); cam.rotateY(i%2?.005:0); cam.updateMatrixWorld()
    const m=game.settle(project(c,cam,screen),last,1/60)
    distance+=Math.hypot(m.x-last.x,m.y-last.y)
    last=m
  }
  assert(distance<=4)
  for(let i=1;i<=18;i++){
    const m=game.settle({...start,px:start.px+i,y:start.y-24},last,1/60)
    assert(m.x===start.x && m.y<=last.y && (i!==1 || m.y>start.y-24))
    last=m
  }
  assert(Math.abs(last.y-start.y+24)<.5)
}
assert(stillSeconds>0)
console.log('Stationary marker ≤4px/s:',stillSeconds,'seconds')
console.log('PASS',runs,'flights,',samples,'route / projection checks')

