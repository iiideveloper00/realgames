// node --test tools/save.test.mjs (Node 24)
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import assert from 'node:assert/strict'

registerHooks({ resolve(id, context, next) {
  return next(id === './config' ? './config.ts' : id, context)
} })
const { migrate, merge, fresh } = await import('../src/save.ts')

test('50e0846 checkpoints and old button counts', () => {
  for (const [ck, m] of Object.entries({ wreck: 1, vent: 2, climax: 2, shark: 3, tow: 5 })) {
    const s = migrate({ v: 1, done: 1, ck, lab: { film: 2, sonar: 2, scan: 2 }, photo: { turtle: 1 } })
    assert.deepEqual(s.rs, { m, ck })
    assert.deepEqual(s.lab, { film: 0 })
    assert.equal(s.tut, true)
    assert.deepEqual(migrate(s), s)
  }
})

test('127934f keeps giant tow distinct from ice tow and preserves progress', () => {
  const s = migrate({ v: 1, done: 2, rs: { m: 9, ck: 'tow' }, ck: 'tow', bits: 6,
    dish: ['a'], pts: 250, lab: { scan: 2 }, wing: 1, log: { 20261227: { s: 300, g: 'A' } } })
  assert.deepEqual(s, { ...fresh(), ...s, rev: 0, giantEye: false, fin: { 0: 1, 1: 1 },
    rs: { m: 9, ck: 'tow' }, bits: 6, dish: ['a'], pts: 250, lab: { scan: 2 }, wing: 1,
    log: { 20261227: { s: 300, g: 'A' } } })
})

test('127934f mismatched trench checkpoint restarts only the selected mission', () => {
  const s = migrate({ v: 1, rs: { m: 6, ck: 'climax' }, ck: 'climax', pts: 120 })
  assert.deepEqual(s.rs, { m: 6, ck: '' })
  assert.equal(s.ck, '')
  assert.equal(s.pts, 120)
})

test('two tabs retain upgrade cost, earnings, shortest time and highest daily score', () => {
  const b = { ...fresh(), pts: 500, rev: 1, best: { 1: 180 } }
  const m = { ...b, pts: 550, log: { today: { s: 100, g: 'C' } } }
  const o = { ...b, rev: 2, pts: 260, ups: { ...b.ups, hull: 1 }, best: { 1: 120 },
    log: { today: { s: 300, g: 'A', z: 'reef' } } }
  const r = merge(b, m, o)
  assert.equal(r.pts, 310)
  assert.equal(r.ups.hull, 1)
  assert.deepEqual(r.best, o.best)
  assert.deepEqual(r.log, o.log)
})

test('newer stored run wins as a unit even when a stale tab changes its checkpoint', () => {
  const b = { ...fresh(), rev: 1, rs: { m: 6, ck: '' } }
  const o = { ...b, rev: 2, rs: { m: 9, ck: 'tow' }, ck: 'tow', giantEye: true }
  assert.deepEqual(merge(b, b, o), o)
  const m = { ...b, rs: { m: 2, ck: '' } }
  assert.deepEqual(merge(b, m, o), o)
})

const {dayBest,award}=await import('../src/save.ts')
const attempt={id:'today',m:99,found:[],stars:[],day:{key:'today',zone:'reef',tot:250,g:'B'}}
test('05 higher legacy log wins against a stale zone score on migration and merge',()=>{
  const b={...fresh(),byZone:{today:{reef:{s:100,g:'A',z:'reef'}}}}
  const old={...structuredClone(b),rev:1,log:{today:{s:300,g:'B',z:'reef'}}}
  const migrated=migrate(structuredClone(old))
  assert.equal(b.byZone.today.reef.s,100)
  assert.equal(old.byZone.today.reef.s,100)
  assert.equal(old.log.today.s,300)
  for(const x of [migrated,merge(structuredClone(b),structuredClone(b),structuredClone(old))]){
    assert.deepEqual(dayBest(x,'today','reef'),{s:300,g:'A',z:'reef'})
    assert.equal(award(x,attempt).gain,50)
  }
})
test('06 unzoned history cannot claim the first score of a new zone',()=>{
  const s=migrate({v:1,log:{today:{s:500,g:'S'}}})
  assert.equal(dayBest(s,'today','reef'),null)
  assert.equal(award(s,attempt).gain,250)
  assert.equal(dayBest(s,'today','reef').s,250)
  assert.equal(s.log.today.s,500)
})

test('R16 20 stale display payouts outside paid are pruned and unseen results bounded',()=>{
  const s={...fresh(),payouts:{orphan:{unseen:true}}}
  for(let i=0;i<100;i++){
    award(s,{...attempt,id:'id'+i})
    s.payouts['id'+i].unseen=Date.now()
  }
  assert.ok(!s.payouts.orphan && Object.keys(s.payouts).length<=80)
})

test('polar checkpoints are mission-bound and unknown fields survive migration',()=>{
  const ck='ice:15:0:2:91200:-5700:10225:1250:-2100:1:0:1:0'
  const s=migrate({v:1,fin:{13:2},pts:942,rs:{m:15,ck},lab:{inflate:1},extra:4})
  assert.equal(s.rs.ck,ck);assert.equal(s.extra,4);assert.equal(s.lab.melt,undefined)
  assert.equal(migrate({...s,rs:{m:14,ck}}).rs.ck,'')
  assert.deepEqual(migrate(s),s)
})
test('permanent sea album recovers old zones, keeps the higher badge and ignores missed days',()=>{
  const old={v:1,rev:2,days:1,log:{20261226:{z:'reef',s:420,g:'B'}},
    byZone:{20261226:{ice:{z:'ice',s:390,g:'S'}}}}
  const b=migrate(old),m=structuredClone(b),o=structuredClone(b)
  assert.deepEqual(b.atlas,{reef:2,ice:4})
  for(let i=0;i<67;i++)award(m,{...attempt,id:'trip'+i,day:{key:String(20270101+i*2),zone:'floe',tot:210,g:i===0?'A':'C'}})
  assert.equal(m.days,68);assert.equal(Object.keys(m.log).length,60)
  assert.deepEqual(m.atlas,{reef:2,ice:4,floe:3})
  o.rev++;award(o,{...attempt,day:{...attempt.day,zone:'reef',g:'S'}})
  assert.deepEqual(merge(b,m,o).atlas,{reef:4,ice:4,floe:3})
  assert.deepEqual(migrate(m).atlas,m.atlas)
})

test('the last polar save keeps its stars, gear and controls without granting a turtle medal',()=>{
  const fin=Object.fromEntries(Array.from({length:16},(_,i)=>[i,1+i%3]))
  const old={v:1,done:3,rs:null,fin,pts:1700,ups:{hull:2},lab:{melt:1},leftHand:true}
  const s=migrate(old)
  assert.deepEqual(s.fin,fin)
  assert.equal(s.pts,1700)
  assert.equal(s.ups.hull,2)
  assert.deepEqual(s.lab,old.lab)
  assert.equal(s.leftHand,true)
  assert.deepEqual(migrate(JSON.parse(JSON.stringify(s))),s)
})

test('moon checkpoint belongs to one route and preserves both assist flags',()=>{
  for(const [m,ck] of [[16,'moon:16:0:14:1:0:2545'],[99,'moon:99:20281209:5:0:1:602']]){
    const read=(m,ck)=>migrate({v:1,rs:{m,ck},pts:70}).rs
    assert.deepEqual(read(m,ck),{m,ck})
    assert.equal(read(m===16?99:16,ck).ck,'')
    for(const bad of [undefined,'moon:16:0:15:0:0:0','moon:16:20281209:1:0:1:0','moon:99:0:0:0:1:0','moon:16:0:2:2:0:0'])
      assert.equal(read(m,bad).ck,'')
  }
})
