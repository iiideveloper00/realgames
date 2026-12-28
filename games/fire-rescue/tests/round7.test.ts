import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { Coach, tap } from '../src/game/coach.ts'
import { Hud, spread, controlBoxes, type Pin } from '../src/game/hud.ts'
import { Input } from '../src/game/input.ts'
import { view, layout } from '../src/game/screen.ts'
import { MISSIONS } from '../src/missions.ts'
import { daily, call } from '../src/daily.ts'
import { FireSim } from '../src/sim/fire.ts'
import { Level } from '../src/sim/level.ts'
import { Block } from '../src/sim/ops.ts'
const { play } = await import('../tools/hand.mjs' as string)

test('倉庫首玩：反作用力推離門口後仍先降溫，幫忙不會引爆庫房', () => {
  const r = play(MISSIONS[2], 'slow', { max: 900, reaction: 0.9, honest: true, fresh: true, help: true })
  assert.ok(r.ok, r.why)
  assert.equal(r.G.bds, 0)
  for (const id of ['cr', 'a_crack', 'fg', 'sp']) assert.ok(r.learned.includes(id), id)
  assert.deepEqual(r.blind, [])
})

test('連錯按鍵重播，試夠十四秒仍要等二十秒重播後再放行', () => {
  const c = new Coach({}), d = tap('cr', '.crb')
  const step = (n: number) => { for (let j = 0; j < n; j++) c.teach(0.05, [d]) }
  step(20); assert.equal(c.cur?.id, 'cr')
  c.pressed('.fogb'); c.pressed('.fogb'); step(1); assert.equal(c.cur, null)
  step(20); assert.equal(c.cur?.id, 'cr')
  for (let j = 0; j < 7; j++) c.pressed('.ticb')
  step(340); assert.ok(!c.knows('cr')); step(160); assert.ok(c.knows('cr'))
  assert.equal(c.seen.c_cr, undefined); c.scene(); assert.ok(!c.knows('cr'))
})

test('安全區和臨界高度：按鍵不重疊、放大的動畫邊緣能點、手勢全程避讓', () => {
  const old = { ...view }
  try {
    for (const [w,h,bottom] of [[522,320,18],[620,320,18],[620,312,34],[844,390,18],[900,421,34],[915,412,18],[920,450,34]]) {
      Object.assign(view, { w,h,left:36,right:24,top:0,bottom })
      const pad = Object.assign(Object.create(Input.prototype), {center:[0,0],stick:-1})
      const boxes = controlBoxes([126,131], pad.homeAt())
      const hud = Object.create(Hud.prototype); hud.boxes = () => boxes
      const [pause] = boxes, act = boxes.at(-2)!, l = layout()
      assert.ok(act[2] + 8 <= pause[0] || act[1] >= pause[3] + 8)
      const narrow = w <= 730 || h <= 350
      const upgradesBottom = l.top + (narrow ? 61 : 74) + (l.twoColumns ? 2*56 + (narrow ? 4 : 6) : 4*56 + 3*9)
      assert.ok(upgradesBottom + 8 <= h - l.bottom - 62)
      for (let j = 0; j < 60; j++) {
        const pins = Array.from({length: 7}, (_,i) => ({ x: j * 17 % w, y: j * 23 % h, main:i === 0, k:i ? 1 : 1.45 })) as Pin[]
        spread(pins,w,h,boxes); hud.shown = pins
        for (const p of pins) for (const dx of [-28,27]) for (const dy of [-28,27]) {
          const x = p.x + dx, y = p.y + dy
          assert.ok(x >= 36 && x < w - 24 && y >= 0 && y < h - bottom)
          assert.ok(!boxes.some(([l,t,r,b]) => x >= l && x < r && y >= t && y < b))
          assert.equal(hud.pick(x,y), p)
        }
        const q = pins[0]
        for (const dy of [30, 17*1.45+8, (17*1.25+9)*1.45, 35*1.45+8]) assert.equal(hud.pick(q.x,q.y-dy),q)
      }
      for (const v of [[0,120],[0,-120],[130,0],[-130,0]]) {
        // 民宿的拋管／拉繩各只有一顆動作鍵。轉頭則要容得下同時開門、摸門把。
        const controls = v[1] ? controlBoxes([140],pad.homeAt()) : boxes
        hud.boxes = () => controls
        const at = [w * 0.62, h * (v[1]<0 ? 0.68 : 0.34)]
        const scale = hud.placeDrag(at, v)
        assert.ok(scale, JSON.stringify({w,h,v,controls}))
        const right = scale === 1 ? 55 : 29, down = scale === 1 ? 103 : 85 * scale
        assert.ok(at[0] > w * 0.42)
        for (let i=0; i<=120; i++) {
          const x = at[0] + v[0]*i/120, y = at[1] + v[1]*i/120
          assert.ok(x >= 36 && x < w-24 && y >= 0 && y < h-bottom)
          assert.ok(!controls.some(([l,t,r,b]) => x+right>l && x-29<r && y+down>t && y-26<b), JSON.stringify({w,h,at,v,x,y,boxes}))
        }
      }
    }
  } finally { Object.assign(view, old) }
})

test('主線、每日和臨時出勤電台文字不超過八個字', () => {
  for (const m of [...MISSIONS, daily('2027-01-01'), call(4, true)]) assert.ok([...m.radio].length <= 8, m.radio)
})

test('拖車跨過重疊格，重用車身格子且保留每格的火、熱、濕、焦、燃料', () => {
  const s = new FireSim(new Level(MISSIONS[7].level)), b = new Block(s,45,8,8.5,2.5,2.6,'plastic',3,true)
  const cells = b.cells, arrays = [s.burn,s.heat,s.wet,s.char,s.L.fuel]
  const start = [...cells], L = s.L
  arrays.forEach((a,j) => start.forEach((k,i) => { a[k] = j + (i+1)/1024 }))
  const before = arrays.map(a => start.map(k => a[k]))
  for (let j = 1; j < 11; j++) {
    b.move(45-j/4,8)
    const dest = start.map(k => k-j)
    assert.equal(b.cells,cells); assert.deepEqual(b.cells,dest)
    assert.deepEqual(arrays.map(a => dest.map(k => a[k])),before)
    for (const k of start) if (!dest.includes(k))
      assert.deepEqual([L.obst[k],L.top[k],L.mat[k],L.fuel[k],s.burn[k],s.heat[k]], [0,0,0,0,0,0])
  }
})

test('正式站可解除上限。讀狀態照常存，跳關、改座標或測試進度後兩份都停止寫入', () => {
  for (const action of ['g.start(g.nextJob(), true)', 'g.run.p.x=33', 'g.save.best.park={ stars:1 }', 'g.tw.y=3', 'g.save.cards.push(1)', 'g.coach.seen.c_mv=1', 'g.input.mx=1']) {
    execFileSync(process.execPath, ['--input-type=module','-e', `
      import assert from 'node:assert/strict'
      globalThis.location = new URL('https://game.example/?uncap=1&fresh')
      const qa = await import('./src/qa.ts'), S = await import('./src/game/save.ts')
      assert.equal(qa.qs.get('uncap'),'1'); assert.ok(!qa.qs.has('fresh'))
      const log=[]; globalThis.localStorage={getItem:()=>null,setItem:k=>log.push(k)}
      const s=S.fresh(), g=qa.controls({save:s,coach:{seen:s.seen},input:{mx:0},run:{p:{x:0}},tw:{y:0},nextJob:()=>({}),start(){ S.store(s) },stats(){return 60}})
      assert.equal(g.stats(),60); assert.equal(g.run.p.x,0); S.store(s)
      assert.deepEqual(log,[S.KEY,S.KEEP])
      ${action}
      S.store(s); S.store(S.fresh()); assert.equal(log.length,2)
    `])
  }
})

test('車門近處首玩改指標記，拿過星仍照原路走', () => {
  const g = play(MISSIONS[4], 'idle', { max: 1 }).G, c = g.h.coach
  Object.assign(g, { x: 26.2, z: 2.9, yaw: 7.04, blaze: () => null })
  g.h.hud.suggest = () => ({ icon:'person', wx:24.8, wz:0.9, x:400, y:150, off:false })
  Object.assign(c.seen, { c_mv:1, c_lk:1, c_pt:1 })
  const hint = () => { c.idle = 10; for (let j = 0; j < 20; j++) g.teach(0.05,null,false,false); return c.cur?.id }
  assert.equal(hint(), 'pt')
  g.h.save.best.crash = { stars:1 }
  assert.equal(hint(), 'mv')
})

test('舊檔過隧道才接雙戶急援，跟手救第一人觸發走廊火，再救第二人出樓梯間', async () => {
  const { migrate } = await import('../src/game/save.ts')
  const { nextOf, thumbOf } = await import('../src/game/hub.ts')
  const old = (n: number) => migrate({ v:2, best:Object.fromEntries(MISSIONS.slice(0,n).map(m => [m.id,{stars:2,time:123,saved:2}])) })
  assert.equal(nextOf(old(7)).id, 'tunnel')
  const s = old(8), m = nextOf(s)
  assert.equal(m.id, 'relay'); assert.equal(thumbOf(m), 'apartment')
  assert.equal(s.best.tunnel.time,123)
  const S = await import('../src/game/save.ts'), { success, settle } = await import('../src/game/hub.ts')
  const env = globalThis as any, box = new Map<string,string>()
  env.localStorage = { getItem:(k:string)=>box.get(k) ?? null, setItem:(k:string,v:string)=>box.set(k,v) }
  try {
    for (const reaction of [0.9, 1.4]) {
      box.clear()
      const save = old(8)
      let alarm = false
      const r = play(m, 'slow', { max:600, honest:true, save, help:true, reaction, each(g: any) {
        if (!g.evac || alarm) return
        alarm = true
        assert.equal(g.people, 1); assert.ok(g.evacT > 119)
        const f = g.w.sim
        assert.ok(f.burn[f.L.idx(12,8.25)] > 0.5)
      } })
      assert.ok(alarm && r.ok, r.why)
      assert.equal(r.G.h.save,save); assert.equal(r.G.people,2); assert.ok(r.G.inExit()); assert.deepEqual(r.blind,[])
      for (const id of ['a_axe','a_support','a_child']) assert.ok(r.learned.includes(id), id)
      const app = { save, nextJob:()=>nextOf(save), screen(){}, after(){} } as never
      success(app,r.result)
      const first = S.load()
      assert.equal(first.best.tunnel.time,123); assert.equal(first.best.relay.stars,r.stars)
      assert.equal(first.saved,2); assert.equal(first.xp,20+4*r.stars)
      assert.equal(first.pts,m.reward+r.stars+r.result.paid.ch.length)
      success(app,r.result)
      assert.deepEqual(S.load(),first)
      const repeat = settle({save:S.load()} as never,{...r.result,paid:undefined})
      assert.ok(!repeat.first); assert.equal(repeat.gain,0)
      assert.equal(S.load().xp,first.xp+Math.round(first.xp/2))
      assert.equal(S.load().pts,first.pts)
    }
  } finally { delete env.localStorage }
})

test('隧道的固定火點與全掃描一致，同一模擬步內澆水也會撤下標記', () => {
  const g = play(MISSIONS[7],'idle',{max:1}).G, o = g.op, s = g.w.sim
  const spot = o.spots.find((p: {tank?:boolean}) => !p.tank && o.hotSpot(p))
  assert.ok(spot)
  const cells = spot.cells
  for (const k of cells) s.burn[k] = 0
  assert.equal(o.hotSpot(spot), false)
  for (let j = 0; j < 30; j++) {
    s.advance(0.05)
    for (const p of o.spots) if (!p.tank) assert.equal(o.hotSpot(p), o.burnAt(p.x,p.z) > 1.2)
  }
  assert.equal(spot.cells,cells)
})

async function driving() {
  const { App } = await import('../src/game/app.ts'), { Drive } = await import('../src/game/drive.ts')
  const { mk } = await import('../tools/sim.mjs' as string)
  const { pl, TIERS, input, stub, save } = mk(), a = Object.create(App.prototype), c = new Coach(save.seen)
  const d = new Drive(pl, TIERS[0], stub(), { ...MISSIONS[1].drive!, len: 120 })
  const pin = { style:{}, classList:{ toggle() {} } }
  Object.assign(input, { ev:new Set(), fire:Input.prototype.fire, take:Input.prototype.take, onButton:(key:string)=>a.pressed(key), homeAt: () => [140,300], turned:0, aimed:0 })
  Object.assign(a,{ mode:'drive', d, coach:c, noRender:true, input, audio:stub(), save, arrived:() => a.complete = true,
    dq:{ tr:pin, bar:pin, h:pin, v:pin, pin } })
  const ticks = (n: number) => { for (let j = 0; j < n && !a.complete; j++) a.drive(0.05) }
  return { a, d, c, input, ticks }
}

test('抵達後按？重看，仍會完成駕駛收尾', async () => {
  const { a,d,c,input,ticks } = await driving()
  ticks(10); assert.equal(d.x,0)
  input.mx = 1; ticks(16); input.mx = 0
  ticks(300); assert.ok(d.x >= d.len - 2 && !d.done)
  input.fire('act'); ticks(20); assert.ok(c.knows('hn') && !d.done)
  const before = d.t
  input.my = 1; ticks(7); assert.equal(d.t,before); assert.equal(a.dv,0); assert.equal(d.v,0); assert.equal(d.vz,0); assert.ok(d.braked)
  ticks(40); assert.equal(c.cur?.kind,'lift'); assert.equal(d.t,before); assert.ok(Math.abs(d.cam.fov-54)<0.1)
  input.my = 0
  for (let j = 0; !d.done && j < 100; j++) ticks(1)
  assert.ok(d.done && !d.end)
  c.again(); ticks(40); assert.ok(a.complete)
})

test('駕駛動作鍵算喇叭，連按錯兩次會重播轉向', async () => {
  const { c, input, ticks } = await driving()
  ticks(15); assert.equal(c.cur?.id,'st')
  input.fire('act'); ticks(15); assert.equal(c.cur?.id,'st')
  input.fire('act'); ticks(1); assert.equal(c.cur,null)
  ticks(15); assert.equal(c.cur?.id,'st')
  assert.ok(!c.knows('st'))
})

test('起步前下拉沒有煞車，實際行車時才學會', async () => {
  const { a,d,c,input,ticks } = await driving()
  input.my = 1; ticks(20); assert.ok(!c.knows('brake'))
  assert.equal(a.dv,0); assert.equal(d.v,0); assert.equal(d.vz,0); assert.ok(d.braked); assert.equal(d.truck.g.position.z,d.z)
  input.my = 0; input.mx = 1; ticks(16); input.mx = 0
  ticks(50); const speed = d.v
  input.my = 1; ticks(10); assert.ok(c.knows('brake') && d.v < speed)
})

test('全新存檔仍在第一次教學，每日和臨時出勤拿過星也會重新指路', () => {
  const fresh = play(MISSIONS[0],'idle',{max:1,fresh:true})
  assert.ok(fresh.G.tutorial); assert.deepEqual(fresh.learned,[])
  const best = Object.fromEntries(MISSIONS.map(m => [m.id,{ stars:3, time:70, saved:3 }]))
  for (const m of [daily('2027-01-01'),call(4,true)]) {
    const r = play(m,'idle',{max:10, over:{save:{best}}, seen:{c_mv:1,c_lk:1,c_mvt:1}})
    assert.ok(r.G.h.coach.cur, m.title)
    assert.deepEqual(r.learned,[])
  }
})

test('起步斜推煞車要教放手，零速不計時、不記會煞車', async()=>{
  const {d,c,input,ticks}=await driving()
  ticks(8);input.mx=.8;input.my=.6;ticks(38)
  assert.ok(c.knows('st'))
  assert.equal(c.cur?.id,'brakeUp')
  assert.equal(d.t,0);assert.ok(!c.knows('brake'))
  input.my=0;ticks(12);assert.ok(d.x>0)
})

test('駕駛教學停穩後，120 格不再重算鏡頭或環境聲，靜音恢復後會重送',async()=>{
  const {a,d,ticks}=await driving()
  ticks(100)
  let camera=0,mix=0
  d.cam.updateProjectionMatrix=()=>{camera++}
  a.audio.epoch=1;a.audio.mix=()=>{mix++}
  ticks(1);assert.equal(mix,1);mix=0
  ticks(120);assert.deepEqual([camera,mix],[0,0])
  a.audio.epoch++;ticks(2);assert.equal(mix,1)
})
