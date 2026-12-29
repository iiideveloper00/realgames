// node tools/novice.mjs — 正式航線、相機、HUD 投影，無 DOM、WebGL 或伺服器。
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
  checkBoxes({next:[w/2-124,h-78,180,56],home:[w/2+68,h-78,56,56]},w,h,'result')
  checkBoxes({play,menu,portal},w,h,'title')
  if(!continued && i<FREE) save.stage = save.mission = i
  save.cnt.swap=+swapped
  const s = continued ?? new Sim(save,true), c = s.cruise
  if(i===DAILY) s.plan = planFor(new Date(2026,11,1+day),43,0,19)
  s.south = i===FREE && !!day
  if(!continued) assert.equal(s.phase,'title')
  const start = (id,resume) => s.begin(id,false,resume && save.at?.i===id ? save.at : undefined)
  // 使用正式的首頁、結算按鈕和回呼。只有 DOM 容器和換場動畫以替身取代。
  let buttons=[]
  const hud=Object.assign(Object.create(game.Hud.prototype), {
    open:()=>({querySelector:()=>({addEventListener(){}})}), peek(){}, portal(){}, btns:(_,list)=>{buttons=list}
  })
  if(continued) assert([17,18].includes(i))
  else if(i<FREE) {
    hud.title({main:game.playButton(save.mission,start),missions:[{cur:true,n:MISSIONS[i].name}]})
    buttons.find(b=>b.t==='玩').go()
  } else start(i,false)
  assert.equal(s.mi,i)
  assert.equal(s.phase,'fly')
  const resumed = s.step > 0 && !!c.storm
  applyMood(MOODS[s.mission.mood])
  let first=0, last=0, gap=0, prev='', failures=0, delay=0, finished=false, count=0
  const intro = !i && s.step===1 ? 1.3 : 0, dt=1/60
  let previous, drift=0, still=0
  for(let frame=0;frame<36000;frame++){
    const t=frame*dt, at=[w,i,player,s.cur.id,s.step,t.toFixed(2)].join('/')
    if(s.phase==='fly'){
      c.camera(cam); cam.updateMatrixWorld()
      const nest = c.showingNest || t<intro
      const visible=game.guideVisible(c,t<intro)
      if(t<intro || c.firing || s.freeze>0 || nest&&!c.nearNest || s.sea?.out || s.airCatch?.out)
        assert(!visible,at+' transition')
      if(c.storm && c.firing) assert(!visible)
      if(c.ready && !c.firing && s.freeze<=0) assert(visible,at+' missing action marker')
      const m=game.settle(project(c,cam,screen,nest),previous,dt)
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
          assert(s.airCatch && m.small && m.ty-size-4<steps[1]+steps[3]+12+52 && cover*mark[2]*mark[3]/(4*size*size)<.03,at+' covers target')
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
        if(i===16||i===17||c.storm) {
          assert.equal(row[active],c.nearNest?'family':c.target.kind,at+' wrong objective')
          if(c.ready && s.airCatch) assert(!c.preview && cam.position.distanceTo(s.falcon.pos)<2.3,at+' distant camera')
        }
        assert.equal(new Set(row).size,row.length,at+' duplicate icons')
        assert(row.length>0 && row.length<=3 && active>=0 && active<row.length,at+' icons')
        if(c.storm) {
          for(const bird of [s.falcon.pos,c.storm.child]){
            point.copy(bird).project(cam)
            assert(Math.abs(point.x)<.95 && Math.abs(point.y)<.95 && Math.abs(point.z)<1, at+' bird '+point.toArray())
          }
          if(visible) assert(!m.small,at+' no distance')
        }
        samples++
      }
      if(frame%30===0 && (!c.storm || visible)) {
        assert(m.tx>=w/3 && m.tx<=w*2/3 && m.ty>=h/3 && m.ty<=h*2/3,at+' target '+[m.tx,m.ty])
        const path = game.flightPath(c,cam,screen,m,nest)
        assert(nest ? !path.length : path.length>=4 && path.every(Number.isFinite),at+' stream')
        const [lastX,lastY]=path.slice(-2)
        assert(Math.hypot(lastX-m.tx,lastY-m.ty-m.radius)<1 || nest,at+' stream end')
        if(!c.preview && !nest) {
          point.copy(s.falcon.pos).project(cam)
          assert(point.z<=1 && point.z>=-1 && Math.abs(point.x)<1 && Math.abs(point.y)<1,at+' falcon '+point.toArray())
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
        if(c.ready || c.storm) boxes.button=button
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
      const right = Math.sign(m.x-w/2), up = Math.sign(h/2-m.y)
      s.input.x=s.input.y=0
      if(player==='a') {
        delay=c.demo ? delay+dt : 0
        if(c.side && s.stepT>=1) s.input.x=c.side
        if(delay>=1) { c.tap(); delay=0 }
      }
      if(player==='b') {s.input.x=right; s.input.y=up; if(c.ready)c.tap()}
      if(player==='c' && frame%24===0 && visible) {
        const hit=frame%48 ? game.hitTarget(m,m.tx,m.ty) : game.hitTarget(m,m.x,m.y)
        assert(hit,at+' tap')
        if(hit)c.tap(true)
      }
      if(player==='random'||player==='reverse'){
        s.input.x=player==='random'?Math.sin(t*7.2):-(c.storm.side||1)
        s.input.y=player==='random'?Math.sin(t*4.6):-1
        if(c.ready && frame%49===0)c.tap()
      }
      if(player==='d' || player==='release') {
        if(t<8) {s.input.x=-1; s.input.y=-1}
        else if(player==='d' && c.ready)c.tap()
      }
    }
    if((player==='idle'||player==='release') && c.assists===1 && c.ready && c.wait>=25){
      assert(c.demo && !c.successes && !Object.keys(save.cnt).some(k=>k.startsWith('tap_')||k.startsWith('m_')),at)
      runs++
      return
    }
    s.update(dt)
    for (const [e,v] of s.events) {
      if(e==='step')s.checkpoint(v)
      if(e==='fail'||e==='crash'||e==='fumble'||e==='bump') failures++
    }
    s.events.length=0
    const progress=[s.phase,s.step,Math.floor(c.travel*10),c.successes].join(',')
    if(progress!==prev){gap=Math.max(gap,t-last);last=t;prev=progress}
    if(!first&&c.successes)first=t
    if(s.phase!=='fly') assert(!game.guideVisible(c,false),at+' marker outside flight')
    if(s.phase==='nest' && s.phaseT>(s.missionComplete?4.6:1.35)){
      if(s.free&&++count===2){finished=true;break}
      s.leaveNest()
      if(s.phase==='outro'||s.phase==='result'){finished=true;break}
    }
    assert.equal(failures,0,at)
  }
  assert(finished && gap<=15, [i,player,s.step,gap])
  if(player!=='idle' && player!=='release') {
    assert(first>0 && first<=(resumed ? 22 : 10),[i,player,first])
    assert.equal(c.assists,0,[i,player])
  } else {
    assert.equal(c.successes,0)
    assert.equal(s.res?.bits,1)
    assert(c.assists>0 && !Object.keys(save.cnt).some(k=>k.startsWith('tap_')||k.startsWith('m_')),i)
  }
  if(i<FREE) assert(save.stars[i] && save.mission===i+1 && !save.at,i)
  if (i<FREE && s.phase==='result') {
    hud.result({ok:true,title:s.mission.reward,btns:game.resultButtons(i,start,()=>start(DAILY,false),()=>{s.phase='title'})})
    if(i===16) assert.equal(buttons.find(b=>b.main).t,MISSIONS[17].name)
    if((i===16||i===17) && player==='b' && w===915) {
      buttons.find(b=>b.main).go()
      runs++
      return run(i+1,player,w,h,save,day,s)
    }
    buttons.find(b=>b.t==='回標題').go()
    assert.equal(s.phase,'title')
  }
  runs++
  return [first.toFixed(2),gap.toFixed(2),failures].join('/')
}
for(const w of [640,915,1200]) for(const i of [0,1,2,8,16,17,18]) {
  console.log(w,MISSIONS[i].name,...Array.from('abcd',p=>run(i,p,w,w===640?300:w===915?412:540)))
}
for(const [w,h] of [[640,300],[915,412],[1200,540]]) for(const p of ['random','reverse'])run(18,p,w,h)
for(let i=0;i<MISSIONS.length;i++) run(i,'b')
for(let i=0;i<MISSIONS.length;i++)run(i,'idle')
for(let day=0;day<24;day++)run(DAILY,'c',640,300,freshSave(),day)
run(FREE,'c');run(FREE,'b',915,412,freshSave(),1)
const save=freshSave()
run(16,'c',640,300,save)
assert.equal(save.mission,17)
run(save.mission,'c',640,300,parseSave(JSON.stringify(save)))
for(const i of [0,1,2,8,16,17,18])run(i,'release')
// 沒碰螢幕 60 秒，只代抓一次。下一步需等玩家，第一次餵食才有學會回饋。
{
  const s=new Sim(freshSave(),true), c=s.cruise
  s.begin(0,false)
  const tick=n=>{ for(let j=0;j<n*60;j++)s.update(1/60) }
  tick(13)
  assert(c.ready && !c.assists && s.falcon.pos.y>90 && game.topAt(c.target.p.x,c.target.p.z)===0)
  tick(47)
  assert(c.nearNest && c.ready && c.assists===1 && !s.save.cnt.tap_tuck && !s.save.cnt.tap_family)
  c.tap(); tick(.16)
  assert(s.save.cnt.tap_family && s.freeze>.1 && s.events.some(([e,v])=>e==='sparkle'&&v))
  s.leaveNest(); tick(30); assert.equal(s.phase,'result')
  s.save.cnt.tap_tuck=1
  s.begin(0,false); c.touching=true; tick(30)
  assert(!c.assists && c.ready)
  c.touching=false; tick(19); assert(!c.assists && c.demo && c.returning)
  tick(2); assert.equal(c.assists,1)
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
for(const [i,step] of [[0,1],[0,2],[0,3],[7,4],[11,2],[16,1],[17,9],[17,13],[18,6],[18,17]]) {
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

