import assert from 'node:assert/strict'
import {done} from './load.mjs'
import {Game,Input,assets,land,saves} from './fixtures.mjs'
const {KEY,fresh,read,write,Trails,sandbox}=saves
let raw=null,n=0
const db={getItem(k){assert.equal(k,KEY);return raw},setItem(k,v){assert.equal(k,KEY);raw=v}}
const ok=label=>console.log('ok',++n,label)
try{
  const s=read(db),old=read(db)
  s.settings.leftHand=true;s.family.push('bro');s.leaves[0]=3;s.progress=2
  assert(write(s,db));assert.deepEqual(read(db),s);ok('round trip')
  assert(!write(old,db));assert.equal(read(db).progress,2)
  const stale=read(db);s.progress=3;assert(write(s,db));assert(!write(stale,db));ok('stale tabs')
  const road=new Trails(),copy=land.LAND.slice()
  land.wear(-150,128,2,1);road.mark(-150,128)
  s.road=road.encode();assert(s.road.length*2<=24576)
  assert.notEqual(s.road,new Trails().encode())
  land.LAND.set(copy)
  const t=new Trails();t.restore(s);assert.equal(t.encode(),s.road)
  assert.notDeepEqual(land.LAND,copy);ok('128x128 trail '+s.road.length+' chars')
  s.wells.push({x:118,z:-8,level:-1.1,r:3})
  const h=land.ground(118,-8);new Trails().restore(s)
  assert(land.ground(118,-8)<h-.7);ok('well')
  const g=new Game(assets,fresh()),input=new Input()
  g.play()
  input.tap(50,50);g.tick(1/60,input);input.stick.x=.03;g.tick(1/60,input);input.reset()
  assert(!g.acting);assert.deepEqual(g.save.learned,[]);ok('off-target tap and stick jitter do not stand')
  for(let f=0;f<60*21;f++)g.tick(1/60,input)
  assert.equal(g.index,0);assert.equal(g.acting,false);assert.deepEqual(g.save.learned,[])
  for(let f=0;f<60*7;f++)g.tick(1/60,input)
  assert.equal(g.index,1);assert.deepEqual(g.save.learned,[]);ok('first-use rescue does not teach')
  input.stick.y=-1;g.tick(.1,input);input.reset()
  for(let f=0;f<330;f++)g.tick(1/60,input)
  assert(g.save.learned.includes('stand'));assert(!g.save.learned.includes('walk'))
  assert.equal(g.index,2);ok('real action')
  input.stick.y=-1
  for(let f=0;f<120;f++)g.tick(1/60,input)
  input.reset();g.checkpoint()
  const before=g.p.x,mem={getItem(){return this.v||null},setItem(_,v){this.v=v}}
  assert(write(g.save,mem));const resumed=new Game(assets,read(mem));resumed.play()
  assert.equal(resumed.index,2);assert.equal(resumed.p.x,before)
  assert.equal(resumed.guide.target.icon,'mom');assert(resumed.guide.n>=2);ok('resume')
  resumed.pause=true;const time=resumed.time;input.press();resumed.tick(10,input)
  assert(!input.pressed);assert.equal(resumed.time,time);ok('pause clears press and freezes clock')
  const prior=mem.v;resumed.jump(3);resumed.checkpoint();assert(!write(resumed.save,mem));assert.equal(mem.v,prior)
  sandbox(s);assert(!write(s,db));ok('debug session isolated')
  raw='{"version":99,"stamp":123}';assert(!write(read(db),db));assert.equal(JSON.parse(raw).version,99);ok('future version protected')
  const tail=new Game(assets,fresh())
  tail.play(2,false);tail.place(0,-119,94);tail.tick(.05,input)
  input.press();tail.tick(.1,input)
  for(let f=0;f<270;f++)tail.tick(1/60,input)
  assert.equal(tail.index,1);assert(!tail.save.learned.includes('walk'))
  const at=[tail.p.x,tail.p.z]
  for(let f=0;f<180;f++)tail.tick(1/60,input)
  assert(Math.hypot(tail.p.x-at[0],tail.p.z-at[1])<.04)
  assert(tail.hint);ok('tether waits for the first real walk')
  console.log(n+' passed')
}finally{await done()}
