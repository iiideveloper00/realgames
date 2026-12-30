import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {registerHooks} from 'node:module'
import {Game,levels} from '../src/game/game.ts'
import {Journal,KEY,Pause} from '../src/game/save.ts'
import {Actor,sizeAt} from '../src/game/family.ts'
import {ground,distance,holes} from '../src/game/world.ts'
import {unpack} from '../src/animal/unpack.ts'
import ts from 'typescript'
let passed=0
function check(title,f){f();console.log('✓',title);passed++}
const map=new Map(),store={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}
check('時間戳與舊分頁',()=>{
  const a=new Journal(store),b=new Journal(store)
  a.data.level=2;assert(a.write());assert(!b.write());assert.equal(new Journal(store).data.level,2)
  const c=new Journal(store);a.data.settings.left=true;assert(a.write());assert(!c.write())
})
check('量測隔離與新版本保護',()=>{
  const a=new Journal(store),old=map.get(KEY);a.isolate(true);assert(a.write())
  assert.equal(old,map.get(KEY));assert.equal(JSON.parse(map.get(KEY+'.test')).level,1)
  const next=new Journal({getItem:()=>JSON.stringify({version:2}),setItem:()=>assert.fail()});assert(!next.write())
})
check('入口暫停及玩家暫停互不覆蓋',()=>{
  const g=new Game(),p=g.pause,parent={},origin='https://test'
  const msg=(paused)=>({source:parent,origin,data:{type:'portal-pause',paused}})
  g.play(1,1);assert(!p.message(msg(true),{},origin));assert(!p.message(msg(true),parent,'bad'))
  assert(p.message(msg(true),parent,origin));g.tick(10);assert.equal(g.time,0)
  p.manual=true;assert(p.message(msg(false),parent,origin));assert(p.stopped)
  p.manual=false;g.tick(.05);assert.equal(g.time,.05)
})
const tick=(g,s)=>{for(let i=0;i<s*60;i++)g.tick(1/60)}
check('首次操作不能靠閒置學會，代做不記學會',()=>{
  const g=new Game();g.play();tick(g,60);assert.equal(g.step,0);assert.equal(g.success,0)
  g.press();g.press();tick(g,5);assert(!g.knows('walk'));assert.equal(g.step,0)
  const a=new Game();a.play();a.tap();tick(a,3);assert(a.knows('walk'));tick(a,30);assert(!a.knows('dig'));assert.equal(a.step,0)
})
check('初次看鳥與開房不能等倒數，求助不記學會',()=>{
  const g=new Game();g.play(2,1);tick(g,25)
  assert(g.stuck&&g.demo&&g.kind==='birds'&&!g.knows('look'))
  g.requestHelp();tick(g,6);assert.equal(g.kind,'horizon');assert(!g.knows('look'))
  g.play(1,19);tick(g,26);assert(g.live&&g.den&&!g.knows('excavate'))
  g.press();g.press();assert(!g.knows('excavate'));g.press();assert(g.knows('excavate'))
  tick(g,4);assert.equal(g.mode,'win')
})
check('錯拍時求助等到亮起才帶過，不學會蹦跳',()=>{
  const g=new Game();g.play(5,3);g.miss=4;g.requestHelp()
  assert.equal(g.kind,'hop');tick(g,1);assert.equal(g.kind,'leap');assert(!g.knows('hop'))
})
check('爸爸救場重試、星數與家族成長',()=>{
  const g=new Game();g.play(2,3);tick(g,24.2)
  assert.equal(g.step,3);assert.equal(g.penalty,1);assert(!g.knows('sky'))
  g.enter(15,true);tick(g,7.1);g.press();g.press();g.press();tick(g,4);assert.equal(g.stars,2);assert.equal(g.data.members.length,10)
  g.play(2,15);tick(g,7.1);g.press();g.press();g.press();tick(g,4);assert.equal(g.data.stars[1],3);assert.equal(g.data.members.length,10)
})
check('第三次漏叫重試與暫停',()=>{
  const g=new Game();g.play(2,12);tick(g,10.3)
  assert.equal(g.penalty,1);assert(g.recover>0);assert.equal(g.step,12);assert(!g.knows('sky'))
  const left=g.recover;g.pause.portal=true;tick(g,10);assert.equal(g.recover,left);g.pause.portal=false
  tick(g,3.6);assert(g.live);assert.equal(g.step,12)
  g.tap();tick(g,1.5);assert.equal(g.action,'sky');g.press();assert.equal(g.kind,'hole')
  tick(g,25);assert.equal(g.kind,'hole');assert(!g.knows('hole'))
})
check('鳥群只示範看，鷹和蛇對準後才示範點一下警報',()=>{
  const g=new Game();g.play(2,1)
  assert.equal(g.mark,'look');g.tap();tick(g,1.5)
  assert(g.locked&&!g.action&&!g.demo&&!g.knows('sky'))
  for(const [level,step,alarm] of [[2,3,'sky'],[2,7,'snake'],[4,4,'sky']]){
    g.play(level,step);assert.equal(g.mark,'look');assert(g.demo&&!g.action)
    g.press();assert.equal(g.step,step)
    g.tap();tick(g,2);assert.equal(g.mark,alarm);assert.equal(g.action,alarm);assert(g.demo)
    g.press();assert.equal(g.step,step+1);assert(g.knows(alarm))
  }
})
check('已會走和挖也等玩家操作，求助只帶到挖掘點',()=>{
  const g=new Game();g.play();g.data.members[0].skills.push('walk','dig')
  assert(g.demo);tick(g,35);assert.equal(distance(g.hero,g.spawn),0);assert(g.stuck)
  g.requestHelp();tick(g,35);assert.equal(g.step,0);assert.equal(g.action,'dig');assert.equal(g.success,0)
  g.press();tick(g,6.5);assert.equal(g.step,2);assert(g.demo);assert.equal(g.mark,'walk')
})
check('帶隊看腳印，叼回看家人，逃生才指洞口',()=>{
  const g=new Game();g.data.members[0].skills.push('walk','carry')
  for(const [i,s] of levels[3].steps.entries()){
    const icon={march:'walk',cloud:'walk',carry:'carry',return:'head',escape:'hole'}[s.kind]
    if(!icon)continue
    g.play(4,i);assert(g.demo);assert.equal(g.mark,icon);assert.equal(g.steps[g.slot],icon)
    assert.deepEqual(g.target,s.to)
  }
})
check('逃生選起跑時最近的洞，推住也能停下，按一次才往同一洞下潛',()=>{
  for(const [level,step] of [[1,17],[2,13]]){
    const g=new Game();g.play(level,step)
    const cave=holes.reduce((a,b)=>distance(g.hero,a)<distance(g.hero,b)?a:b)
    assert.deepEqual(g.target,cave);assert.deepEqual(g.via,cave)
    g.stick(0,1);tick(g,5);assert.equal(g.action,'hole');assert.equal(g.hero.speed,0)
    assert(!g.knows('hole'));g.press();assert.equal(g.kind,'dive');assert(g.knows('hole'))
    tick(g,.8);assert(distance(g.hero,cave)<.01)
  }
})
check('首頁進關、接關、回首頁',()=>{
  const g=new Game()
  g.play()
  for(let level=1;level<=5;level++){
    assert.equal(g.level,level)
    for(let i=0;i<900&&g.mode==='play';i++){if(g.live)g.tap();tick(g,.25)}
    assert.equal(g.mode,'win');assert.equal(g.stars,3);g.next()
  }
  assert.equal(g.mode,'title')
})
check('待機與走動時家人保持間距',()=>{
  const g=new Game();g.play();let min=Infinity
  for(let f=0;f<900;f++){
    g.stick(.38*Math.sin(f*.09),f<63?.75:0);g.tick(1/60)
    for(let i=0;i<7;i++)for(let j=0;j<i;j++)min=Math.min(min,distance(g.actors[i],g.actors[j]))
  }
  console.log('最近中心距',min.toFixed(3));assert(min>.76)
})
check('舊星數、房間、進度與學會的操作升級',()=>{
  const old=JSON.parse(map.get(KEY));delete old.chapterFormat
  old.level=2;old.stars=[3,2];old.rooms=['sleep','nursery'];old.members[0].skills=['dig']
  const load=()=>new Journal({getItem:()=>JSON.stringify(old)}).data
  const d=load();assert.equal(d.level,3);assert.deepEqual(d.stars,[3,2,0,0,0])
  assert.equal(d.members.length,10);assert.deepEqual(d.members[0].skills,['dig'])
  old.stars=[3,0];old.step=4;assert.equal(load().step,7);assert.equal(load().rooms.length,1)
  old.stars=[0,0];old.level=1;assert.equal(load().rooms.length,0)
})
check('全家 7 → 10 → 14 → 18，長大保留外觀、技能與房間',()=>{
  const g=new Game()
  for(let i=1;i<=5;i++){
    g.play(i,0);g.enter(g.stage.steps.length-1,true)
    for(let j=0;j<3;j++){g.press();assert.equal(g.digs,j+1)}
    tick(g,4.2)
    assert.equal(g.data.members.length,[7,10,10,14,18][i-1]);assert.equal(g.data.rooms.length,i)
    if(i>=3)for(const m of g.data.members.slice(7,10))assert(m.skills.includes('scorpion'))
  }
  for(let i=7;i<10;i++){assert(sizeAt(i,2)<sizeAt(i,3));assert.equal(sizeAt(i,4),.78)}
  g.next();g.play();assert.equal(g.level,1);assert.deepEqual(g.data.stars,[3,3,3,3,3])
})
check('初次閃蛇重播，親自閃才學會，求助只跳過',()=>{
  const g=new Game();g.play(5)
  const step=g.stage.steps.findIndex(s=>s.kind==='dodge')
  g.play(5,step);tick(g,4)
  assert.equal(g.kind,'dodge');assert(g.demo&&!g.knows('dodge'))
  tick(g,20);assert(g.stuck);g.requestHelp()
  assert.equal(g.kind,'counter');assert(!g.knows('dodge'))
  g.play(5,step);g.press()
  assert.equal(g.kind,'counter');assert(g.knows('dodge'))
})
check('全家蹦跳有起跳時差、不同高度，落地後回到地面',()=>{
  const g=new Game();g.play(5,24);g.intro=0
  const crew=()=>g.actors.filter(a=>a.sink<1)
  tick(g,.33)
  assert.equal(g.kind,'highest')
  assert(crew().some(a=>a.lift===0)&&crew().some(a=>a.lift>.1))
  tick(g,.52)
  assert(new Set(crew().map(a=>a.lift.toFixed(2))).size>=7)
  tick(g,1.6)
  assert(crew().every(a=>a.lift<.001))
})
check('第五關蹦跳隊形有間距、放著不會蹦',()=>{
  const g=new Game();g.play(5);g.press();tick(g,13)
  assert.equal(g.kind,'hop');assert(!g.knows('hop'))
  const line=g.actors.filter(a=>a.sink<1)
  assert(line.length>=10)
  for(const [i,a] of line.entries())for(const b of line.slice(i+1))assert(distance(a,b)>.85)
})
check('提早撲不算成功，姨姨救援不算親自叼',()=>{
  const g=new Game();g.play(3,2);g.hero.z+=.65;g.guide();g.press()
  assert(g.recoil>0&&!g.knows('pin'));tick(g,2);g.press();assert(g.knows('pin'))
  g.play(4);g.enter(g.stage.steps.findIndex(s=>s.kind==='rescue'),true);tick(g,24)
  assert.equal(g.kind,'rescue');assert(!g.rescue&&g.stuck);g.requestHelp();tick(g,5)
  assert.equal(g.kind,'escape');assert.equal(distance(g.hero,g.origin),0)
  assert(g.rescue&&!g.knows('carry'));assert.equal(g.penalty,1)
})
check('叼起後跟著成體嘴部移動，後頸與嘴等高',()=>{
  const a=new Actor()
  for(const size of [.3,.58,.66])for(const x of [-5,0,12]){
    a.carriedAt({x,y:2,z:9},size)
    assert.equal(a.x,x);assert.equal(a.z,9);assert.equal(a.onFloor()+.62*size,2)
  }
})
check('重新示範後可求助，只帶過當前一步，不記學會',()=>{
  const g=new Game();g.play();tick(g,24);assert(g.stuck);g.requestHelp();tick(g,4)
  assert.equal(g.action,'dig');assert(!g.knows('walk'));assert(!g.knows('dig'))
  tick(g,24);g.requestHelp();assert.equal(g.kind,'eat');assert(!g.knows('dig'))
})
check('量測與截圖指定的每個場景都存在',()=>{
  for(const name of ['shots','controls_steps','phone','phone_add','newlevel5_steps']){
    for(const [cmd,script] of JSON.parse(readFileSync('tools/'+name+'.json')).do){
      if(cmd!=='js'||!script.startsWith('window.__game.scene('))continue
      const [l,k,,round]=JSON.parse('['+script.slice(20,-1)+']')
      assert(levels[l-1].steps.some(s=>s.kind===k&&(s.round??0)===round),script)
    }
  }
})
// 只轉譯本專案的骨架，直接讀包裝前後的模型，不建立 WebGL context。
registerHooks({
  resolve(specifier,context,next){
    if(specifier==='../core/num')specifier+='.ts'
    return next(specifier,context)
  },
  load(url,ctx,next){
    if(url.endsWith('/animal/rig.ts'))return {format:'module',shortCircuit:true,source:ts.transpileModule(readFileSync(new URL(url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText}
    return next(url,ctx)
  }
})
globalThis.location={search:''}
const {Rig}=await import('../src/animal/rig.ts')
check('平地站哨時尾巴向側後方撐地、後膝分開',()=>{
  const b=readFileSync('public/models/meerkat.bin'),sp=unpack('meerkat',b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))
  const rig=new Rig(sp),flat=()=>0
  rig.want.stand=1
  for(let i=0;i<180;i++)rig.update(1/60,flat)
  const tail=rig.P[sp.bi.tail4]
  assert(Math.abs(tail.x)>.22&&tail.z<-.65&&Math.abs(tail.y)<.06)
  assert(rig.P[sp.bi.tibL].x-rig.P[sp.bi.tibR].x>.26)
})
check('骨架著地腳世界座標',()=>{
  const b=readFileSync('public/models/meerkat.bin'),sp=unpack('meerkat',b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))
  const rig=new Rig(sp);rig.place(0,0,0,ground)
  let max=0,n=0
  for(const speed of [2.5,7,15])for(let i=0;i<180;i++){
    const old=rig.legs.map(l=>l.planted?l.world.clone():null)
    rig.speed=speed;rig.yawRate=.52;rig.yaw+=.52/60
    rig.pos.x+=speed*Math.sin(rig.yaw)/60;rig.pos.z+=speed*Math.cos(rig.yaw)/60;rig.update(1/60,ground)
    rig.legs.forEach((l,j)=>{if(l.planted&&old[j]){n++;max=Math.max(max,l.world.distanceTo(old[j]))}})
  }
  console.log('支撐期樣本',n,'最大位移',max);assert(n>250&&max<.001)
})
const {Sound}=await import('../src/core/audio.ts')
check('配樂缺檔略過、切換音量與暫停',()=>{
  const sound=new Sound(),g=new Game(),vol={}
  let suspended=0
  sound.ctx={currentTime:0,suspend:async()=>{suspended++},resume:async()=>{}}
  globalThis.__MUSIC__=[]
  sound.decode=()=>assert.fail('缺檔不應下載')
  sound.music()
  for(const name of ['home','watch','cobra'])sound.loops.set(name,{gain:{setTargetAtTime:v=>vol[name]=v}})
  const update=()=>{g.clock++;sound.update(g)}
  update();const full=vol.home;assert(full>0)
  g.play(2,3);update();assert(vol.watch>0&&!vol.home)
  g.play(5,2);update();assert(vol.cobra>0&&!vol.watch)
  g.enter(30,true);update();assert(Math.abs(vol.home-full*.4)<1e-6&&!vol.cobra)
  sound.resume(false);assert.equal(suspended,1)
})
console.log(passed,'項全部通過')
