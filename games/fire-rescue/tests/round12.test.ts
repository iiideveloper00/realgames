import test from 'node:test'
import assert from 'node:assert/strict'
import * as S from '../src/game/save.ts'
import { MISSIONS } from '../src/missions.ts'
import { daily, call } from '../src/daily.ts'
import { controls, measuring } from '../src/qa.ts'
const { play } = await import('../tools/hand.mjs' as string)
const { settle } = await import('../src/game/hub.ts')
const relay = MISSIONS[8]
function box(f: () => void) {
  const data = new Map<string,string>(), env = globalThis as any
  env.localStorage = { getItem:(k:string)=>data.get(k) ?? null, setItem:(k:string,v:string)=>data.set(k,v) }
  try { f() } finally { delete env.localStorage }
}
function finish(save:S.Save, m:object, changes = {}) {
  return settle({save} as never, {m, stars:2, time:150, water:100, heat:1, air:1, bd:0, left:0,
    all:false, people:2, pets:0, who:[], saved:['a','b'], ...changes} as never)
}
test('1 新舊分頁同時首通只發一次首通，另一趟仍有重玩經驗', () => {
  for (const [modern,legacy,expected] of [[2,3,44],[3,2,44],[2,2,42],[3,3,48]]) {
    const a = S.fresh(), b = S.fresh()
    finish(a,relay,{stars:modern})
    b.best.relay = { stars:legacy, time:80, saved:2 }; b.xp = 20+4*legacy; b.pts = 6+legacy; b.saved = 2
    for (const s of [S.merge(a,b),S.merge(b,a)]) {
      for (const z of [s,S.merge(s,a),S.merge(s,b),S.merge(b,S.merge(s,a))])
        assert.deepEqual([z.xp,z.pts,z.saved],[expected,6+Math.max(modern,legacy),4])
    }
  }
})
test('2 不同日期與不同臨時題號的點數、經驗分開算', () => {
  for (const [m,n] of [[daily('2027-01-01'),daily('2027-01-02')],[call(1,true),call(2,true)]]) {
    const a = S.fresh(), b = S.fresh(), x = finish(a,m), y = finish(b,n)
    const s = S.merge(a,b)
    assert.deepEqual([s.pts,s.xp],[x.gain+y.gain,x.xp+y.xp])
    assert.equal(S.merge(s,b).xp,s.xp)
  }
})
test('3 同關各自完成省水與限時，點數各一，兩趟重玩都算', () => {
  const a = S.fresh(); a.best.kitchen = {stars:2,time:150,saved:1}
  const b = structuredClone(a)
  finish(a,MISSIONS[0],{water:30}); finish(b,MISSIONS[0],{time:70})
  const s = S.merge(a,b)
  assert.deepEqual(s.chal.kitchen.sort(),['t','w']); assert.equal(s.pts,2); assert.equal(s.xp,28)
  assert.equal(S.merge(a,s).pts,2)
})
test('4 量測看到的地板、火勢緩衝區不能直接改到遊戲', () => {
  const g = play(relay,'idle',{max:1}).G, sim = g.w.sim, read = controls({run:g}).run.w.sim
  const weak = sim.L.weak.slice(), burn = sim.burn.slice()
  read.L.weak.fill(0); new Float32Array(read.burn.buffer).fill(1)
  assert.deepEqual(sim.L.weak,weak); assert.deepEqual(sim.burn,burn)
})
test('5 結算前重讀與跨頁合併都保留第三次手動抱人', () => box(() => {
  const s = S.fresh(); s.seen.lift = 2; S.store(s)
  const stale = S.load(); s.seen.lift++; S.resync(s)
  assert.equal(s.seen.lift,3); assert.equal(S.merge(s,stale).seen.lift,3)
  finish(s,relay); assert.equal(S.load().seen.lift,3)
}))
test('6、17 交接當幀已存檔，勝利音效只響一次，延遲結算不重領', () => box(() => {
  const g = play(relay,'idle',{max:1}).G
  let wins = 0, ends = 0
  g.h.audio.win = () => wins++
  g.h.settle = (r:any) => settle(g.h,r)
  g.h.end = (r:any) => { ends++; settle(g.h,r) }
  g.lift(g.vics[1]); g.update(0.05); wins = 0
  g.lift(g.vics[0]); g.update(0.05)
  const s = S.load()
  assert.equal(s.best.relay?.stars,g.res.stars); assert.equal(ends,0); assert.equal(wins,1)
  for (let j=0;j<31;j++) g.update(0.05)
  assert.equal(ends,1); assert.deepEqual(S.load(),s)
}))
test('7 兩頁各救不同人和動物，同一張手冊重抽，晚到通知不重領', () => {
  const a = S.fresh(); a.saved = 40
  const b = structuredClone(a)
  finish(a,relay,{pets:1}); finish(b,daily('2027-01-01'),{people:4,pets:1})
  const s = S.merge(a,b)
  for (const z of [s,S.merge(s,b),S.merge(a,s)]) assert.deepEqual([z.saved,z.pets,new Set(z.cards).size],[46,2,2])
})
test('8 不同現場低星不蓋同一天高星，再玩低星現場不重發', () => box(() => {
  const day = '2026-12-27', s = S.fresh()
  finish(s,daily(day,'floor'),{stars:3}); const best = structuredClone(s.days[day])
  finish(s,daily(day,'park'),{stars:1})
  assert.deepEqual(S.load().days[day],best)
  assert.equal(finish(s,daily(day,'park'),{stars:1}).gain,0)
}))
test('9 純查詢火勢不會關閉存檔', () => box(() => {
  const g = play(relay,'idle',{max:1}).G
  assert.equal(controls({run:g}).run.w.sim.totalBurn(),g.w.sim.totalBurn())
  assert.equal(measuring,false); S.store(g.h.save)
  assert.ok(localStorage.getItem(S.KEY) && localStorage.getItem(S.KEEP))
}))

test('10 左側標記按住一幀後重新排位，放手仍選到原目標，拖曳才轉搖桿', async () => {
  const { Input } = await import('../src/game/input.ts')
  const { Hud } = await import('../src/game/hud.ts')
  const env = globalThis as any, el = Object.assign(new EventTarget(), {append(){}})
  env.matchMedia = () => ({matches:true})
  const input = new Input(el as never)
  delete env.matchMedia
  const hud = new Hud(document.createElement('div'),input,()=>{})
  input.enabled = true
  const send = (name:string,x=200) => el.dispatchEvent(Object.assign(new Event(name),{pointerId:1,pointerType:'touch',clientX:x,clientY:150}))
  const pin = {x:200,y:150,icon:'door',wx:3,wy:1,wz:5,life:-1,off:false,a:0}
  hud.pins([pin]); send('pointerdown'); input.poll(1/60)
  assert.equal(input.mx,0); assert.notDeepEqual(input.homeAt(),[200,150])
  hud.pins([{...pin,x:360}]); send('pointerup')
  assert.ok(input.take('tap')); assert.equal(input.tapPin,pin)
  hud.pins([pin]); send('pointerdown'); send('pointermove',250); input.poll(1/60)
  assert.ok(input.mx > 0.8); send('pointerup'); assert.ok(!input.take('tap'))
})

test('12 480×286 拋管與拉繩全程避開按鈕，放不下時教動作鍵', async () => {
  const { Coach } = await import('../src/game/coach.ts'), { Hud,controlBoxes } = await import('../src/game/hud.ts')
  const { view } = await import('../src/game/screen.ts'), old = {...view}
  try {
    Object.assign(view,{w:480,h:286,right:24,bottom:34})
    const boxes = controlBoxes([140],[98,184]), hud = Object.create(Hud.prototype)
    hud.boxes = () => boxes
    for (const dir of [-1,1]) {
      const c = new Coach({})
      c.placeDrag = hud.placeDrag.bind(hud)
      const demo = () => c.teach(0.3,[{id:dir<0?'su':'sd',kind:'drag',at:[297.6,194.48],v:[0,120*dir]}])
      demo(); demo()
      if (c.cur?.kind === 'drag') {
        const [x,y] = c.cur.at as number[], dy = c.cur.v![1]
        assert.ok(dy*dir > 56 && x>480*0.42)
        for (let j=0;j<=20;j++) assert.ok(!boxes.some(([l,t,r,b]) => x>=l && x<r && y+dy*j/20>=t && y+dy*j/20<b))
      } else assert.equal(c.cur?.at,'.a1')
      c.placeDrag = () => undefined; demo(); demo()
      assert.equal(c.cur?.at,'.a1'); assert.equal(c.cur?.kind,'tap')
      assert.deepEqual(c.seen,{})
    }
  } finally { Object.assign(view,old) }
})

test('13 揮斧期間按住不算噴水，確實出水後才學會', () => {
  const g = play(relay,'idle',{max:1}).G, i = g.h.input
  let bright = true
  g.h.hud.mode = (_a:boolean,_b:boolean,_c:boolean,v:boolean) => bright = v
  g.axeT = 1.25
  i.keys.add('KeyR')
  const step = () => { i.poll(0.05); g.update(0.05) }
  for (let j=0;j<20;j++) step()
  assert.equal(g.w.sim.waterUsed,0); assert.ok(!bright && !g.h.save.seen.c_sp)
  for (let j=0;j<25;j++) step()
  assert.ok(bright && g.w.sim.waterUsed>0 && g.h.save.seen.c_sp)
})

test('15、16 倒數正數不顯示零，標記動畫與箭頭尖端能點', async () => {
  const { Hud,spread } = await import('../src/game/hud.ts')
  const hud = Object.create(Hud.prototype), count = {style:{},textContent:''}
  hud.last = {}; hud.q = {count}
  hud.count(0.01); assert.equal(count.textContent,'1')
  hud.count(0); assert.equal(count.textContent,'0')
  hud.count(-1); assert.equal(count.textContent,'')
  for (const [main,edge] of [[false,30.25],[true,42.6]] as const) {
    const p = {x:200,y:150,k:1,main}
    hud.shown = [p]; spread(hud.shown,844,390,[[170,90,220,125]])
    assert.ok(p.y-edge>=125 || p.x-edge>=220 || p.x+edge<=170)
    assert.equal(hud.pick(p.x,p.y-edge),p)
  }
})

test('18 展開後每張防火卡每句最多八字', async () => {
  const { CARDS } = await import('../src/game/meta.ts')
  for (const row of CARDS) for (const s of row) for (const line of s.split('。')) assert.ok([...line].length<=8,line)
})

test('21 從出生點先走到小宇再救阿公，實際交接、結算和重畫都不重領', async () => {
  const { mk } = await import('../tools/sim.mjs' as string), { autoplay } = await import('../tools/autoplay.js' as string)
  const { Run } = await import('../src/game/run.ts'), { World } = await import('../src/game/world.ts')
  const { success } = await import('../src/game/hub.ts')
  const { save,vm,input,stub,pl,TIERS } = mk()
  for (const m of MISSIONS.slice(0,8)) save.best[m.id] = {stars:2,time:123,saved:m.need}
  const app = { save,screen(){},after(){},nextJob:()=>daily('2027-01-01') } as never
  const visits:string[] = [], data = new Map(), env = globalThis as any
  let paid:any
  env.localStorage = {getItem:(k:string)=>data.get(k) ?? null,setItem:(k:string,v:string)=>data.set(k,v)}
  try {
    const a = {input,t:0,result(){},run:null as Run|null,start() {
      const g = this.run = new Run(relay,new World(relay,pl,TIERS[0]),{
        hud:stub(),audio:stub(),input,save,vm,end(){},settle(r){ paid=r; settle(app,r) }
      })
      g.onDeliver = v => { assert.ok(g.inExit()); visits.push(v.d.name) }
    }}
    const r = await autoplay(a,relay,10,[],undefined,'kid')
    assert.ok(r.ok,r.why); assert.deepEqual(visits,['小宇','阿公'])
    assert.equal((a.run as any).res,null)
    const s = S.load()
    assert.equal(s.best.relay.stars,r.stars); assert.equal(s.pts,6+r.stars); assert.equal(s.xp,20+4*r.stars)
    success(app,paid); success(app,paid); assert.deepEqual(S.load(),s)
  } finally { delete env.localStorage }
})
