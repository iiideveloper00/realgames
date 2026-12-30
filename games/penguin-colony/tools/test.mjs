import sim from './bundle.mjs'
import assert from 'node:assert/strict'
import { existsSync,readdirSync,statSync,readFileSync } from 'node:fs'
const {Game,STRIDE,Saves,upgrade,BN,B,trailX}=sim
let passed=0
function test(name,fn){
  try{fn();console.log('ok',++passed,name)}
  catch(e){console.error('FAIL',name,e);process.exitCode=1}
}
const stick={mx:0,my:1,btn:false,tapWorld:null}
function advance(g,seconds,v){
  for(let j=0;j<Math.round(seconds*60);j++){g.step(1/60,v);g.evs.length=0}
}
test('步態與位移、原地轉向',()=>{
  const g=new Game();g.start(2)
  let sum=0
  for(let j=0;j<150;j++){
    const x=g.x,z=g.z,yaw=g.b[3]
    g.step(1/60,stick)
    const a=Math.abs(g.b[3]-yaw)
    assert(a<=2.63/60)
    sum+=Math.hypot(g.x-x,g.z-z)+a*.17
    assert(Math.abs(sum-g.b[B.PHASE]*STRIDE)<.001)
  }
  assert(Math.abs(sum-4.625)<.03)
})
test('新動作停住、協助與學會分開',()=>{
  const g=new Game();g.start(2);advance(g,6,stick)
  assert.equal(g.s.stage,1);advance(g,21)
  assert.equal(g.s.stage,1);assert(g.guide.demo)
  advance(g,6);assert.equal(g.s.stage,2);assert(!g.save.learned.catch)
  g.restart();advance(g,6,stick)
  advance(g,3,{...stick,btn:true});assert(g.save.learned.catch)
})
test('接蛋只在亮圈時示範，救過同伴仍要教第一次擋風',()=>{
  const g=new Game(),press={...sim.idle,btn:true}
  g.start(2);g.seek(1)
  advance(g,.5,press)
  assert(!g.frame.ring.hot&&!g.goal.ready&&!g.goal.demo&&!g.save.learned.catch)
  advance(g,.5)
  assert(g.frame.ring.hot&&g.goal.ready&&g.goal.demo)
  g.step(1/60,press);assert(g.save.learned.catch)
  g.start(3);g.seek(1)
  assert(g.save.learned.hug&&!g.save.learned.shield)
  advance(g,2,press)
  assert.equal(g.goal.act,'hug');assert(!g.goal.ready&&!g.goal.demo&&!g.save.learned.shield)
  advance(g,.5);assert(g.goal.ready&&g.goal.demo)
  g.step(1/60,press);assert(g.save.learned.shield&&!g.goal.ready&&!g.goal.demo)
})
test('首次走反先示範，逾時帶回不算學會',()=>{
  const g=new Game(),back={...stick,my:-1}
  g.start(1);advance(g,21,back)
  assert(g.goal.demo&&g.goal.uy>0&&!g.goal.help&&!g.save.learned.walk)
  const z=g.z
  advance(g,6,back)
  assert(g.goal.help&&g.goal.demo&&g.z>z-4*1.85&&!g.save.learned.walk)
})
test('冰縫停下，玩家按跳才學會',()=>{
  const g=new Game();g.start(1);g.seek(1)
  while(!g.goal.act&&g.frame.t<50)g.step(1/60,stick)
  assert.equal(g.goal.act,'slide')
  g.step(1/60,{...stick,btn:true});advance(g,21)
  assert.equal(g.goal.act,'jump');assert(!g.s.crossed)
  g.step(1/60,{...stick,btn:true});advance(g,1.2)
  assert(g.s.crossed&&g.save.learned.jump)
})
test('反覆點錯地面也能脫困，不記成自己走對',()=>{
  const g=new Game();g.start(1)
  const v={...sim.idle,tapWorld:{x:4,z:-10,marker:false}}
  advance(g,21,v)
  assert(g.goal.demo&&!g.goal.help&&!g.save.learned.walk)
  advance(g,5,v)
  assert(g.goal.help&&!g.save.learned.walk)
})
test('第一次擋風、閃避須留時間重試，逾時不記成學會',()=>{
  for(const [level,key] of [[3,'shield'],[5,'dodge']]){
    const g=new Game();g.start(level);g.seek(1)
    const stage=g.s.stage
    advance(g,21)
    assert.equal(g.s.stage,stage)
    assert(!g.save.learned[key])
    advance(g,8)
    assert(g.s.stage>stage)
    assert(!g.save.learned[key])
  }
})
test('格子、體溫交換、靠緊與聚集範圍',()=>{
  const g=new Game();g.start(3,{count:300})
  const h=g.huddle,b=g.b
  h.ripple(g)
  let min=Infinity,spread=0,events=new Set(),wave=0,hot=0
  for(let frame=0;frame<2400;frame++){
    g.step(1/60,g.goal.near && g.s.stage===0?{...stick,btn:true}:undefined)
    for(const e of g.evs)events.add(e.t)
    g.evs.length=0
    if(frame===158)wave=h.hits
    if(frame%20)continue
    for(let i=BN;i<g.n*BN;i+=BN){
      const r=Math.hypot(b[i],b[i+2])
      spread=Math.max(spread,r);hot=Math.max(hot,b[i+B.WARM])
      for(let j=0;j<i;j+=BN){
        const dx=b[i]-b[j],dz=b[i+2]-b[j+2]
        if(Math.abs(dx)<.5)min=Math.min(min,Math.sqrt(dx*dx+dz*dz))
      }
    }
  }
  console.log({min,spread,wave,returns:h.returns,hot})
  assert(min>=.3&&spread<h.radius+1.3)
  assert(wave>=.9*g.n&&hot>.95&&h.returns>0)
  for(const t of ['ripple','heat','breath','step','gust'])assert(events.has(t),t)
})
test('舊檔補欄、多分頁、測試隔離',()=>{
  let raw=JSON.stringify({level:3,kids:1,stars:[1,2]})
  const store={getItem:()=>raw,setItem:(k,s)=>{assert.equal(k,'penguin-colony.save.v1');raw=s}}
  const a=new Saves(store),b=new Saves(store),old=a.read(),next=b.read()
  assert.equal(old.level,3);assert.equal(old.stars.length,6);assert(old.assist)
  next.level=5;assert(b.write(next));assert(!a.write(old));assert.equal(upgrade(raw).level,5)
  b.isolated=true;next.level=1;assert(!b.write(next));assert.equal(upgrade(raw).level,5)
})
test('每日輪替與跨年家人',()=>{
  const g=new Game(),set=new Set()
  for(let d=20261227;d<=20261229;d++){
    g.daily(d);set.add(g.level);g.end();assert(g.save.daily[d]);assert.equal(g.save.level,1)
  }
  assert.equal(set.size,3);g.start(6);g.end();assert.equal(g.save.year,2);assert.equal(g.save.kids,1)
  g.start(1);assert.equal(g.n,260);assert.equal(g.b[g.older*BN+B.MARK],2)
})
test('存檔復原、暫停與所有數值有效',()=>{
  for(let l=1;l<=6;l++){
    const g=new Game();g.start(l);g.seek(1)
    g.pause();const t=g.frame.t;g.step(10);assert.equal(t,g.frame.t);g.resume()
    g.checkpoint()
    const other=new Game(upgrade(JSON.stringify(g.save)));other.start(l,{resume:true})
    assert.deepEqual(other.b,g.b);assert.equal(other.s.stage,g.s.stage)
    advance(other,1)
    assert(other.b.every(Number.isFinite)&&other.frame.fish.data.every(Number.isFinite))
    assert(Object.values(other.frame.cam).every(Number.isFinite))
  }
})
test('極光收尾低頭護蛋，頭頂和腳下都有留白',()=>{
  const g=new Game(),p={}
  g.start(3);g.seek(2,true);advance(g,6.65)
  for(let k=0;k<10;k++){
    const c=g.frame.cam
    assert.equal(g.shot,10)
    for(const height of [0,1.12]){
      sim.project(c,915,412,g.x,g.y+height,g.z,p)
      assert(!p.z&&p.x>120&&p.x<795&&p.y>56&&p.y<388)
    }
    assert(g.b[B.EGG]>.95&&g.frame.moodK===1)
    if(k>=4)assert(g.b[B.HEADP]>.85)
    advance(g,.25)
  }
})
test('跳海遠景最後一秒仍有多隻在畫面內起跳和入水',()=>{
  const g=new Game(),p={}
  g.start(6);g.seek(2,true);advance(g,8)
  let entries=0,minAir=Infinity
  for(let k=0;k<60;k++){
    g.step(1/60)
    for(const e of g.evs)if(e.t==='splash'&&e.k>.6)entries++
    g.evs.length=0
    const c=g.frame.cam,b=g.b
    let air=0
    for(let i=BN;i<g.n*BN;i+=BN){
      if(b[i+B.PITCH]<.16||b[i+1]<1.02||b[i+B.FLIP]<.8)continue
      sim.project(c,915,412,b[i],b[i+1]+.2,b[i+2],p)
      if(!p.z&&p.x>20&&p.x<895&&p.y>20&&p.y<392)air++
    }
    minAir=Math.min(minAir,air)
  }
  console.log('sea final second: min airborne',minAir,'entries',entries)
  assert(minAir>=3&&entries>=10)
})
test('大場面可跳過、全隊逐隻跳海',()=>{
  for(const l of [3,5,6]){
    const g=new Game();g.start(l);g.seek(2,true)
    assert(g.film&&g.s.filmEnd<=9)
    if(l===6){
      let splashes=0
      for(let i=0;i<540;i++){
        g.step(1/60);for(const e of g.evs)if(e.t==='splash')splashes++
        g.evs.length=0
      }
      assert(splashes>=120);console.log('splash',splashes)
    }
    g.skip();assert.equal(g.mode,'win')
  }
})
test('放手慢游不會讓協助一直重設，也不會錯記成學會',()=>{
  const g=new Game();g.start(5)
  for(let i=0;i<420&&g.mode==='play';i++)advance(g,1)
  assert.equal(g.mode,'win');assert.deepEqual(g.save.learned,{})
})
test('關掉幫忙照手勢游，能追完三群魚、抵達冰洞並自己破水',()=>{
  const g=new Game();g.save.assist=false;g.start(5)
  const a=g.goal
  g.step(3,{...sim.idle,tapWorld:{x:a.x,z:a.z,marker:true}})
  g.step(1/60,{...sim.idle,btn:true});g.skip()
  assert.equal(g.s.stage,1)
  let hole=0
  for(let i=0;i<90*60&&!g.film;i++){
    if(g.s.stage===3)hole++
    g.step(1/60,{mx:a.ux,my:a.uy,btn:a.ready&&i%23===0,tapWorld:null})
    assert(!a.help);g.evs.length=0
  }
  assert.equal(g.s.caught,18);assert(hole>0&&hole<25*60)
  assert.equal(g.film,'breach');assert(g.save.learned.swim&&g.save.learned.breach)
})
test('海豹警示只接受一次閃避，錯過不亮衝刺，後兩次往相反側閃',()=>{
  const g=new Game(),press={...sim.idle,btn:true}
  g.start(5);g.seek(1)
  const a=g.goal
  assert(a.locked&&a.demo&&a.ready&&a.act==='dodge')
  advance(g,1.4);assert(!a.act&&!a.ready&&!a.demo)
  advance(g,1,press);assert(!g.save.learned.dodge&&g.s.hit)
  for(const side of [-1,1]){
    advance(g,1)
    assert.equal(a.act,'dodge')
    const x=g.x,z=g.z,h=g.heading
    g.step(1/60,press)
    assert(g.save.learned.dodge&&!a.act&&!a.ready&&!a.demo)
    advance(g,2.35,press)
    assert(!g.s.hit&&side*((g.z-z)*Math.sin(h)-(g.x-x)*Math.cos(h))>0)
  }
})
test('量測腳本格式與大場面入口',()=>{
  for(const file of ['controls_steps','newlevel_steps','phone_penguin-colony']){
    const spec=JSON.parse(readFileSync('tools/'+file+'.json','utf8'))
    for(const cmd of spec.do)if(cmd[0]==='js')new Function('return '+cmd[1])
    if(file.startsWith('phone'))assert.equal(spec.do.filter(c=>c[0]==='fps'&&c[1].endsWith('_慢4倍')).length,6)
  }
  const review='../_shared/review/tools/phone_penguin-colony.json'
  if(existsSync(review)){
    const spec=JSON.parse(readFileSync(review,'utf8'))
    for(const [action,js] of spec.do)if(action==='js'){
      new Function('return '+js)
      for(const [,key] of js.matchAll(/PC\.(\w+)/g))
        assert(['manual','play','run','stats','goto','big','g','ui'].includes(key),key)
    }
  }
  const g=new Game();g.start(3);g.seek(1,false,2)
  assert.equal(g.s.round,2);assert.equal(g.s.stage,1)
})
test('300 隻邏輯時間與常駐堆積',()=>{
  const g=new Game();g.start(3,{count:300});advance(g,4)
  const heap=process.memoryUsage().heapUsed,t=performance.now()
  advance(g,30)
  const ms=(performance.now()-t)/1800,delta=process.memoryUsage().heapUsed-heap
  console.log('ms/tick',ms.toFixed(4),'heap delta',delta)
  assert(ms<1.2&&delta<16*1024*1024)
})
if(existsSync('dist/index.html'))test('正式版起始資源與量測入口',()=>{
  const files=['index.html',...readdirSync('dist/assets').filter(n=>/\.(js|css|wasm)$/.test(n)).map(n=>'assets/'+n),
    ...readdirSync('dist/env').map(n=>'env/'+n),
    ...readdirSync('dist/tex/preview').map(n=>'tex/preview/'+n),
    ...['tap','step0','step1','step2','wind','murmur','m_home'].map(n=>'audio/'+n+'.mp3')]
  if(existsSync('dist/home.webp'))files.push('home.webp')
  let total=0,src=''
  for(const file of files){
    const bytes=statSync('dist/'+file).size;console.log(file,bytes);total+=bytes
    if(file.endsWith('.js'))src+=readFileSync('dist/'+file,'utf8')
  }
  console.log('startup',total)
  assert(total<=4e6)
  for(const name of ['__game','uncap','portal-pause','portal-home','penguin-colony.save.v1','manual(','play(','goto(','big(','run(','stats(','get g()','get ui()','tapWorld'])assert(src.includes(name),name)
})
console.log(passed,'passed',process.exitCode?'FAILED':'PASS')
