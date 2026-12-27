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
