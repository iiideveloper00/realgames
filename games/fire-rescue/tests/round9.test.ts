import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import * as S from '../src/game/save.ts'
import { MISSIONS } from '../src/missions.ts'
import { view } from '../src/game/screen.ts'
import { daily } from '../src/daily.ts'
const { play } = await import('../tools/hand.mjs' as string)
const { settle } = await import('../src/game/hub.ts')

test('量測教學操作之前隔離，連 onLearn 也不能寫主檔與備份', () => {
  execFileSync(process.execPath, ['--input-type=module','-e', `
    import {controls} from './src/qa.ts'
    import {Coach} from './src/game/coach.ts'
    import {fresh,store} from './src/game/save.ts'
    const save=fresh(), coach=new Coach(save.seen), log=[]
    globalThis.localStorage={getItem:()=>null,setItem:k=>log.push(k)}
    coach.onLearn=()=>store(save)
    controls({coach,save}).coach.did('brake')
    store(save)
    if(log.length) throw Error(log.join())
  `])
})

test('量測任務清單和下一關不洩漏正式獎勵及場景', async () => {
  const qa = await import('../src/qa.ts')
  const m = MISSIONS[8], g = qa.controls({ nextJob: () => m })
  const next = g.nextJob()
  assert.notEqual(next,m)
  assert.notEqual(next.level.props,m.level.props)
  const exposed = qa.measurements({ nextJob: () => m }, MISSIONS)
  assert.notEqual(exposed.__MS[8],m)
  assert.notEqual(exposed.__MS[8].level,m.level)
  next.reward = 0; exposed.__MS[8].need = 99
  assert.equal(m.reward,6); assert.equal(m.need,2)
  assert.ok(!qa.measuring)
})

test('量測讀卡片與遍歷陣列後仍正常存檔', async () => {
  const qa = await import('../src/qa.ts')
  const save = S.fresh(), g = qa.controls({ save })
  save.cards.push(0)
  assert.ok(g.save.cards.includes(0))
  assert.deepEqual([...g.save.cards], [0])
  assert.ok(!qa.measuring)
  const keys:string[] = [], env = globalThis as any
  env.localStorage = { getItem:()=>null, setItem:(k:string)=>keys.push(k) }
  try { S.store(save); assert.deepEqual(keys,[S.KEY,S.KEEP]) } finally { delete env.localStorage }
})

test('兩頁獨立首通每日與雙戶急援，合併不漏發也不重領', () => {
  const base = S.fresh(); base.pts = 8; base.xp = 100
  const box = new Map<string,string>(), env = globalThis as any
  env.localStorage = { getItem:(k:string)=>box.get(k) ?? null, setItem:(k:string,v:string)=>box.set(k,v) }
  const day = daily('2027-01-01')
  const finish = (save:S.Save, m:object, people:number) => settle({save} as never,
    {m,stars:2,time:81,water:2,heat:0,air:1,bd:0,left:0,all:true,snaps:0,wet:0,people,pets:0,who:[],saved:[]} as never)
  try {
    S.store(base)
    const a = S.load(), b = S.load(), pa = finish(a,MISSIONS[8],2), raw = box.get(S.KEY)!
    const pb = finish(b,day,4)
    S.sync(b,raw)
    const check = (z:S.Save) => {
      assert.equal(z.best.relay.stars,2); assert.equal(z.days[day.date].kind,day.kind)
      assert.equal(z.xp,100 + pa.xp + pb.xp)
      assert.equal(z.pts,8 + pa.gain + pb.gain)
    }
    check(S.load())
    // 模擬兩頁在任一方寫入前都已讀完舊值，通知晚到。
    box.clear(); S.store(structuredClone(base))
    const c = S.load(); finish(c,day,4)
    const merged = S.merge(a,c)
    check(merged); check(S.merge(c,merged)); check(S.merge(merged,a))
  } finally { delete env.localStorage }
})

const relay = () => play(MISSIONS[8], 'idle', { max:1, fresh:true }).G

test('抱人到出口的同一幀另一人失救，維持失敗且不交接', () => {
  const g = relay()
  assert.ok(g.inExit())
  g.lift(g.vics[0]); g.vics[1].life = 0.001
  g.update(0.05)
  assert.equal(g.res.why,'late'); assert.equal(g.people,0)
  assert.ok(!g.hasSnap && !g.evac)
})

test('第二趟逾時後滑入出口不改檢查點，再來仍有一人和 135 秒', () => {
  const g = relay()
  g.lift(g.vics[0]); g.update(0.05)
  const snap = g.snap
  g.lift(g.vics[1])
  const home = g.p.x; g.p.x = 5; assert.ok(!g.inExit())
  g.evacT = 0.001; g.update(0.05)
  assert.equal(g.res.why,'missing')
  g.p.x = home; assert.ok(g.inExit()); g.update(0.05)
  assert.equal(g.people,1); assert.equal(g.snap,snap)
  g.restore(); assert.equal(g.evacT,135); assert.equal(g.people,1)
  assert.equal(g.vics[1].state,'wait')
})

test('先救小宇，保留交接訊息；兩人都送到就結算，不閃燃', () => {
  const g = relay(), msgs:string[] = [], times:number[] = []
  g.h.hud.big = (s:string) => msgs.push(s)
  g.h.hud.count = (s:number) => times.push(s)
  g.h.audio.boom = () => assert.fail('公寓不應閃燃')
  g.lift(g.vics[1]); g.update(0.05)
  assert.match(msgs.at(-1)!,/救出小宇/); assert.ok(g.vics[0].seen && g.evac)
  assert.ok(!g.m.level.props.some((q:any)=>q.t==='bike'))
  g.lift(g.vics[0]); g.update(0.05)
  assert.ok(g.done && g.res.ok); assert.equal(g.people,2); assert.equal(times.at(-1),-1)
})

async function touchPad() {
  const { Input } = await import('../src/game/input.ts')
  const env = globalThis as any
  env.matchMedia = () => ({ matches:true })
  try { return new Input(document.createElement('div')) as any } finally { delete env.matchMedia }
}

test('入口暫停時放開水柱不續噴，一般短按仍噴', async () => {
  const { App } = await import('../src/game/app.ts')
  const input = await touchPad(), app = Object.assign(Object.create(App.prototype),
    {input, framed:true, fg:true, portal:true, audio:{pause(){}}, scr:{querySelectorAll:()=>[]} })
  const { Coach } = await import('../src/game/coach.ts')
  const coach = new Coach({}), captured = new Set<number>()
  const b = Object.assign(new EventTarget(),{classList:{add(){},remove(){}},
    setPointerCapture:(id:number)=>captured.add(id), hasPointerCapture:(id:number)=>captured.has(id),
    releasePointerCapture:(id:number)=>captured.delete(id)})
  input.button(b,'sprayd',{aim:true,hold:'spray'})
  const send = (t:string,id=2,y=0) => b.dispatchEvent(Object.assign(new Event(t),{pointerId:id,clientX:y,clientY:y}))
  send('pointerdown'); coach.watch(0.05,input); app.quiet(); assert.equal(captured.size,0); send('pointermove',2,100)
  send('pointerdown',3); send('pointermove',3,100); send('pointerup')
  app.portal = false; app.quiet(); send('pointermove',3,200); send('pointerup',3)
  input.poll(0.05); assert.ok(!input.spray && !input.hold && !input.spraying)
  assert.deepEqual(input.look2(),[0,0]); assert.equal(input.dropped+input.turned+input.aimed,0)
  assert.ok(!input.take('sprayd'))
  for (let i=0; i<20; i++) coach.watch(0.05,input)
  assert.deepEqual(coach.seen,{})
  send('pointerdown'); send('pointerup'); input.poll(0.05); assert.ok(input.spray)
})

test('按著搖桿時縮放，避讓跟著實際中心，放開才歸位', async () => {
  const { Hud } = await import('../src/game/hud.ts'), { view } = await import('../src/game/screen.ts')
  const pad = await touchPad(), hud = new Hud(document.createElement('div'),pad,()=>{}) as any
  const w = view.w, initial = [...pad.homeAt()]
  try {
    hud.boxes(); pad.hold1(4,220,180)
    assert.ok(hud.boxes().some(([x,y]:number[])=>x===158 && y===118))
    view.w -= 60; pad.home(); assert.deepEqual(pad.homeAt(),[220,180])
    assert.equal(pad.ring.style.transform,'translate(220px,180px)')
    pad.up({pointerId:4}); assert.notDeepEqual(pad.homeAt(),initial)
    assert.ok(!hud.boxes().some(([x,y]:number[])=>x===158 && y===118))
  } finally { view.w = w }
})

function unlocked() {
  const s = S.fresh()
  for (const m of MISSIONS.slice(0,8)) {
    S.count(s,'runs')
    settle({save:s},{m,stars:2,time:123,people:m.need,pets:0,saved:Array(m.need).fill('人'),who:[],
      water:100,heat:0.65,air:1,bd:0,left:0,all:false} as never)
  }
  assert.ok(s.xp>=230 && s.ladder.runs===1)
  s.seen = { tut:1, door:1, lift:6, c_mv:1, c_lk:1, c_sp:1, c_pt:1, c_a_door:1, c_a_hand:1, c_a_axe:1, c_a_support:1, c_a_child:1 }
  return s
}

test('雙戶急援只跟手，不啟動帶路，另記錄靠近門後的自動開門',()=>{
  const r=play(MISSIONS[8],'slow',{max:600,honest:true,save:unlocked(),help:false,reaction:1.2})
  console.log('不帶路',r.trips,'自動開門',r.doors)
  assert.ok(r.ok,r.why)
  assert.ok(r.trips.every((q:any)=>!q.lead && !q.force))
  assert.equal(r.helps,0); assert.deepEqual(r.doors,[])
})

test('雙戶急援首玩十次：只跟手、反應多一秒、偶爾推反或按錯鍵', () => {
  for (let mistakes=1; mistakes<=10; mistakes++) {
    const r = play(MISSIONS[8],'slow',{ max:600, honest:true, save:unlocked(), help:true, reaction:1.9, mistakes })
    const errors = r.log.filter((q:string[])=>q[1].includes('✗')).length
    assert.ok(errors > 0); assert.deepEqual(r.blind,[])
    assert.equal(r.forced,false); assert.ok(!r.G.tutorial)
    assert.ok(r.ok && r.G.people === 2, '第'+mistakes+'局 '+r.why)
    console.log('雙戶急援',mistakes,'救出',r.G.people,'秒',r.t,'失誤',errors,'協助',r.helps)
  }
})

test('窄螢幕跟手救兩人，沒有按錯控制項或強制帶路', () => {
  const old = {...view}
  try {
    for (const [w,h] of [[480,286],[522,320],[640,360]]) {
      Object.assign(view,{w,h,left:36,right:24,bottom:34})
      const r = play(MISSIONS[8],'slow',{max:600,honest:true,save:unlocked(),help:true,reaction:1.9,mistakes:3})
      assert.ok(r.ok && r.G.people === 2,w+' '+r.why)
      assert.equal(r.forced,false); assert.deepEqual(r.blind,[])
    }
  } finally { Object.assign(view,old) }
})

test('八關舊檔重看教學仍可救出兩人，沒有強制帶路', () => {
  const r = play(MISSIONS[8],'slow',{max:600,honest:true,save:unlocked(),again:true,help:true,reaction:1.4})
  assert.ok(r.ok && r.G.people === 2,r.why)
  assert.deepEqual(r.blind,[]); assert.equal(r.forced,false)
  for (const id of ['mv','lk','a_axe','a_support','a_child']) assert.ok(r.learned.includes(id),id)
})
