// Node 24，使用遊戲本身的狀態機，無畫布、音訊、瀏覽器或實際儲存空間。
import { registerHooks, stripTypeScriptTypes } from 'node:module'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import postcss from 'postcss'
registerHooks({
  resolve(s, c, next) { return next(c.parentURL?.endsWith('.ts') && s.startsWith('.') && !/\.\w+$/.test(s) ? s + '.ts' : s, c) },
  load(url, c, next) {
    if (url.endsWith('.ts') || url.endsWith('.json')) {
      const s = readFileSync(new URL(url), 'utf8')
      return { format: 'module', shortCircuit: true, source: url.endsWith('.json') ? 'export default ' + s : stripTypeScriptTypes(s, { mode: 'transform' }) }
    }
    return next(url, c)
  }
})
const noop = () => {}, mem = new Map()
globalThis.localStorage = { get length(){return mem.size}, key:i=>[...mem.keys()][i], getItem: k => mem.get(k) ?? null, setItem: (k,v) => mem.set(k,v), removeItem: k => mem.delete(k) }
globalThis.sessionStorage = { getItem: noop, setItem: noop }
globalThis.matchMedia = () => ({ matches: false })
globalThis.location = { search: '' }
globalThis.innerWidth = 844; globalThis.innerHeight = 390
// 模擬排程讓出執行權，測完不留下常駐的 Node 訊息埠。
globalThis.MessageChannel = class { port1 = {}; port2 = { postMessage: () => setImmediate(() => this.port1.onmessage()) } }
globalThis.window = globalThis
globalThis.document = { hidden: false }
globalThis.ResizeObserver = class { observe(){} disconnect(){} }
const { Game } = await import('../src/game/game.ts')
const { MISSIONS } = await import('../src/game/missions.ts')
const { trip } = await import('../src/game/trips.ts')
const { Forest } = await import('../src/render/forest.ts')
const { S, save, load, reset } = await import('../src/core/save.ts')
const { riverX } = await import('../src/render/field.ts')
function game(resume=false) {
  if(resume) load(); else reset()
  const g = new Game()
  g.state = 'play'
  g.raw = false
  g.noRender = true
  g.env = { t: 0 }
  g.input = { reset: noop, forget: noop, calm: noop, mag: 0, mx: 0, my: 0, grabs: 0, pressed: new Set(), stickCancel:0 }
  g.player = { pos: new THREE.Vector3(), rig: { want: {} }, face: noop, stun: 0, speed: 0, howlT: 0 }
  g.stage = { cam: new THREE.PerspectiveCamera(), scent: { add: noop, lay: noop } }
  g.hud = { hand(k) { this.asks = k }, asks: '', closePanel: noop, hold: noop, objective: noop, cine: noop, auto: noop, coax: noop, aim: noop, rehand: noop }
  g.sound.play = g.sound.at = g.sound.suspend = noop
  g.buzz = noop
  return g
}
test('路線格網與全林掃描一致，含跨格與樹種半徑', () => {
  const f = Object.create(Forest.prototype), trees = [{x: 0,z: 0,kind: 0},{x: 9,z: -8,kind: 2}]
  f.grid = new Map(trees.map(t => [f.key(t.x,t.z), [t]]))
  for (let x = -4; x < 14; x += .25) for (let z = -12; z < 4; z += .25)
    assert.equal(f.treeAt(x,z,2), trees.some(t => (t.x-x)**2 + (t.z-z)**2 < (t.kind < 2 ? 2.9 : 2.5)**2))
})
for (const m of [0,1,2]) test('第' + (m+1) + '章結尾重讀，選能力後才前進', async () => {
  const g = game(), M = new MISSIONS[m](g)
  S.m = m
  if (m === 0) {
    M.step = 'won'; M.st = 2; g.mates = [{ p: { id: 'iron' }, pos: g.player.pos }]
    M.meet = noop; M.tick(.05)
  } else if (m === 1) {
    g.herd = { members: [] }; g.stage.puffs = { burst: noop }
    g.food = .2; M.down({ a: { fur: { u: { uMark: {} } } }, rig: { want: {} } })
  } else {
    g.hud.fade = () => new Promise(noop)
    M.home()
  }
  S.cp = 0; S.food = 0; load()
  assert.equal(S.cp,99)
  let click
  g.hud.panel = () => ({ querySelectorAll: () => [{dataset:{t:'legs'}, addEventListener(_,f){click=f}}] })
  await g.begin(m, S.cp)
  assert.equal(g.state, 'choose'); assert.equal(S.m, m)
  let next
  g.enterDen = () => next = 'den'; g.begin = n => next = n
  click(); load()
  assert.deepEqual(S.traits,['legs']); assert.equal(S.m,m+1); assert.equal(S.cp,0)
  assert.equal(next,m===2?'den':m+1); assert.equal(S.den,m===2)
  if (m===1) { assert.equal(S.hunts,1); assert.equal(S.food,.8) }
})
test('第四章黎明過場已存第五章入口', async () => {
  const g = game(), M = new MISSIONS[3](g)
  S.m = 3; g.hud.fade = async () => {}; g.stage.sky = {set:noop}; g.hud.toast = noop
  // 只跑到關閉 HUD，接下來會建立 3D 模型。
  const stop = new Error('HUD off')
  let finish
  g.hud.fade = () => ({ then(f) { finish = f } })
  g.hud.show = () => { throw stop }
  M.dawn(); assert.throws(finish, e => e === stop)
  S.m = 0; load()
  assert.ok(S.done && S.den && S.m === 4 && S.book.dawn)
})
test('巡守代做 1.5 秒不記成學會，下一棵親手完成才記', () => {
  const g = game(), m = g.mission = trip(g,{type:'patrol',mods:[]})
  m.posts = [0,1,2,3].map(x => ({x,z:0})); m.go('walk')
  for (const i of [0,1]) {
    m.read = 1
    if (!i) g.coach.lend()
    assert.equal(m.act(),'claw'); m.onAct()
    for(let n=0;n<31;n++) { g.coach.tick(.05); m.tick(.05) }
    assert.equal(m.n,i+1); assert.equal(S.hands.claw || 0,i)
  }
})
test('浮冰斷路 25 秒不亂跳，有落點恢復示範', () => {
  const g = game(), m = g.mission = trip(g,{type:'floe'})
  g.player.pos.x = riverX(0); m.step = 'back'
  g.helpT = 3; g.coach.shown = 'pounce'
  for (let i=0;i<500;i++) { m.ask(true); g.stuck(.05) }
  assert.equal(g.helpT,0); assert.equal(g.coach.shown,''); assert.equal(g.input.pressed.size,0)
  m.over = true; m.ask(true); g.stuck(.05); assert.equal(g.coach.shown,'pounce')
})
test('10 FPS 過場與模擬時間一致，入口暫停不吃時間，保留手動暫停', () => {
  const g = game(); g.noRender = false
  let sim = 0, cine = 0, end = 0
  g.step = dt => sim += dt; g.draw = dt => g.camera(dt)
  g.pace.tick = () => .1; g.pace.watch = noop
  g.cine(.3, t => cine = t, () => end++)
  g.frame(0); assert.equal(sim,.1); assert.ok(Math.abs(sim-cine)<1e-9)
  g.byPortal = true; g.seen(); g.frame(5000); assert.equal(sim,.1)
  g.byPortal = false; g.seen(); g.frame(5100); g.frame(5200)
  assert.equal(end,1); assert.ok(Math.abs(sim-cine)<1e-9)
  g.state = 'pause'; g.byPortal = true; g.seen(); g.byPortal = false; g.seen()
  assert.equal(g.state,'pause')
})
test('未學移動時，逆向不算，兩輪重播後才代走，代走不記學會', () => {
  load()
  const g = game(), M = g.mission = new MISSIONS[0](g)
  M.step = 'come'; g.mates = [{p:{id:'frost'},pos:{x:0,z:10}}]
  g.hud.asks = 'move'; let repeats = 0; g.hud.rehand = () => repeats++
  g.input.mag = 1; g.input.my = -1
  for (let i=0;i<110;i++) g.stuck(.05)
  assert.ok(repeats); assert.equal(S.hands.move,undefined)
  g.input.mag = 0
  for (let i=0;i<1300;i++) g.stuck(.05)
  assert.ok(repeats >= 3 && !g.guiding && g.coach.owes('move'))
  for (let i=0;i<100;i++) g.stuck(.05)
  assert.ok(g.guiding && !S.hands.move)
  g.input.mag = 1; g.input.my = 1
  for (let i=0;i<12;i++) g.stuck(.05)
  assert.equal(S.hands.move,1)
})
test('對嚎連續搶拍不重設到永遠，等待代嚎不記學會', async () => {
  const g = game(), { Beat } = await import('../src/game/beat.ts')
  let auto = 0
  g.hud.duel = g.hud.press = noop
  const b = new Beat(g,.14,.32,e => { b.hit(e,2); auto++ })
  for (let i=0;i<180;i++) { b.tick(.05); if (b.rt >= 0 && b.off > .4) b.hit(b.off,2) }
  assert.ok(b.off < .14 && g.hud.asks==='howl'); assert.equal(auto,0)
  for (let i=0;i<1600 && !auto;i++) b.tick(.05)
  assert.equal(auto,1); assert.ok(!S.hands.duel)
  g.coach.lent = 0; assert.equal(b.hit(.1,2),2); assert.equal(S.hands.duel,1)
})
test('第七章跳木頭與按鍵一致，背向木頭時先轉身', () => {
  const g = game(), m = g.mission = trip(g,{type:'cub',story:7})
  m.plan = [{ k:'leap',p:{x:0,z:0},yaw:0 }]; m.i = 0; m.step='leap'
  m.hawk.update = m.bugs = noop; m.kids = [{n:0,st:'watch',eye:1}]
  for(const [x,yaw,ask] of [[3.1,0,'move'],[2,Math.PI,'move'],[2,0,'pounce']]) {
    g.player.pos.set(x,0,-2); g.input.mag = 1; g.player.wantYaw = yaw; m.tick(.05)
    assert.equal(g.hud.asks,ask); assert.equal(m.act() === 'pounce',ask === 'pounce')
  }
})
test('母熊警戒時持續推搖桿不算停步', () => {
  const g = game(), m = g.mission = trip(g,{type:'sow'})
  m.sow = {pos:{x:5,z:0},rig:{want:{}},look:noop}
  for (const mag of [1,0]) {
    m.mood='look'; m.mt=0; m.went=true; g.input.mag=mag
    m.watchMe(.02); assert.equal(S.hands.stop || 0,1-mag)
  }
})
test('R16 母熊抬頭後才推也示範放手，但不算學過',()=>{
  const g=game(),m=g.mission=trip(g,{type:'sow'})
  m.sow={pos:{x:5,z:0},rig:{want:{}},look:noop};m.q={p:{pos:{x:6,z:0}}}
  m.bugs=m.play=noop;m.step='sneak';m.mood='look';m.mt=1;g.input.mag=1
  m.tick(.05);assert.equal(g.hud.asks,'stop');assert.equal(m.rest,false)
  g.input.mag=0;m.mt=0;m.watchMe(.05);assert.ok(!S.hands.stop)
})
test('巡守離樹三公尺仍指向樹，讀完才提示抓痕', () => {
  const g=game(), m=g.mission=trip(g,{type:'patrol',mods:[]})
  m.posts=[{x:3,z:0}]; m.go('walk'); m.tick(.05); assert.equal(g.hud.asks,'move')
  g.player.pos.x=1; m.tick(.05); assert.equal(g.hud.asks,'scent')
  g.scentT=1; for(let i=0;i<24;i++) m.tick(.05)
  assert.equal(g.hud.asks,'pounce'); assert.equal(m.skill(),'claw')
})
test('延遲傷害在入口暫停時凍結，新排程留到下一步', () => {
  const g=game(); let hits=0
  g.after(.45,()=>{ hits++; g.after(0,()=>hits++) })
  g.step = dt => g.tickTimers(dt); g.pace.tick=()=>.1; g.pace.watch=noop
  for(let i=0;i<4;i++) g.frame(i*100)
  g.background(true,true); g.frame(5000); assert.equal(hits,0)
  g.background(false,true); g.tickTimers(.06); assert.equal(hits,1)
  g.tickTimers(.01); assert.equal(hits,2)
})
test('地圖釘與投影重用且不殘留上一格的目標或顏色', () => {
  const g=game(); g.goal={x:12,z:0}; g.mates=[{here:true,pos:{x:1,z:0},p:{color:'white'}}]
  const a=g.pins(), first=a[0]; assert.deepEqual(a.map(p=>p.k),['mate','goal','me'])
  g.mates=[]; g.goal=null; const b=g.pins()
  assert.equal(a,b); assert.equal(first,b[0]); assert.equal(b.length,1); assert.equal(first.c,undefined)
  const q=g.proj(0,0,-2,g.screen); assert.equal(q,g.screen); assert.equal(q.x,422)
})
test('玩法旁白、失敗與見聞錄短句最多八字', async () => {
  const { BOOK }=await import('../src/game/clan.ts')
  for (const b of BOOK) assert.ok(b.text.length<=8,b.text)
  for (const file of ['missions','trips','spring','game']) {
    const s=readFileSync(new URL('../src/game/'+file+'.ts',import.meta.url),'utf8')
    for(const m of s.matchAll(/\.(?:say|fail|pop)\((['`])(.*?)\1/g)) {
      const t=m[2].replace(/\$\{.*?\}/g,'小栗')
      assert.ok(t.length<=8,t)
    }
  }
})
const { Den } = await import('../src/game/den.ts')
const { Creature } = await import('../src/game/creature.ts')
const { height, riverDist } = await import('../src/render/field.ts')
const { U, VIEW } = await import('../src/render/shared.ts')
const { Input } = await import('../src/core/input.ts')
const { HUD } = await import('../src/ui/hud.ts')
const { ScentFX } = await import('../src/render/scentfx.ts')
const { loadSpecies } = await import('../src/animal/species.ts')
const { make, stat0, score } = await import('../src/game/daily.ts')
const originalFetch = globalThis.fetch
globalThis.fetch = async path => new Response(readFileSync(new URL('../public/'+path,import.meta.url)))
try { await Promise.all(['wolf','pup','musk'].map(loadSpecies)) } finally { globalThis.fetch = originalFetch }

// 只用本機模型、記憶體 DOM 與 CPU，保留任務、輸入、教練、鏡頭、動物行為和物理。
// 只解析 HUD 和巢穴用到的標籤、class、data-* 及後代選擇器。查不到就回 null。
function element(tag='div') {
  let html='', classes=new Set()
  const e=Object.assign(new EventTarget(),{tag,dataset:{},children:[],style:{setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}},
    classList:{add:(...a)=>a.forEach(k=>classes.add(k)),remove:(...a)=>a.forEach(k=>classes.delete(k)),
      toggle:(k,v)=>v?classes.add(k):classes.delete(k),contains:k=>classes.has(k)},
    matches(selector){
      return selector.split(',').some(part=>{
        const keys=part.trim().split(/\s+/), key=keys.pop(), data=key.match(/^\[data-([\w-]+)(?:=([^\]]+))?\]$/)
        const [name,...cls]=key.split('.')
        if(data ? !Object.hasOwn(this.dataset,data[1]) || data[2] && this.dataset[data[1]]!==data[2] :
          (name && name!==tag) || !cls.every(c=>classes.has(c))) return false
        return !keys.length || !!this.parent?.closest(keys.join(' '))
      })
    },
    closest(k){return this.matches(k)?this:this.parent?.closest(k)},
    querySelector(k){for(const c of this.children){const q=c.matches(k)?c:c.querySelector(k);if(q)return q}return null},
    querySelectorAll(k){const out=[];for(const c of this.children){if(c.matches(k))out.push(c);out.push(...c.querySelectorAll(k))}return out},
    append(child){child.parent=this;this.children.push(child)},
    getAnimations:()=>[],setPointerCapture:noop,setAttribute:noop,
    getBoundingClientRect(){if(this.dataset.ord) return {x:76,y:262,width:56,height:56};return {x:(parseFloat(this.style.left)||104)-58,y:(parseFloat(this.style.top)||290)-58,width:116,height:116}}
  })
  Object.defineProperties(e,{
    className:{get:()=>[...classes].join(' '),set:v=>classes=new Set(v.split(/\s+/))},
    innerHTML:{get:()=>html,set(v){
      html=v;e.children=[];const stack=[e]
      for(const [full,close,name,attrs] of v.matchAll(/<(\/?)([\w-]+)([^>]*)>/g)){
        if(close){stack.pop();continue}
        const child=element(name)
        child.className=attrs.match(/\bclass="([^"]*)"/)?.[1]||''
        for(const [,k,val] of attrs.matchAll(/data-([\w-]+)="([^"]*)"/g)) child.dataset[k]=val
        stack.at(-1).append(child)
        if(!full.endsWith('/>')&&!['img','input','br'].includes(name))stack.push(child)
      }
    }}
  })
  return e
}
const css=postcss.parse(readFileSync(new URL('../src/ui/style.css',import.meta.url),'utf8'))
function layoutButtons({root,buttons,orders},sl=0,sr=0,sb=0,st=0){
  const w=innerWidth,h=innerHeight
  const vars={'--sl':sl,'--sr':sr,'--sb':sb,'--st':st}
  // 只解析本遊戲按區用到的 px、百分比和安全區，按鍵及輪盤位置取自 CSS 與實際 inline style。
  function style(selector,el=root.querySelector(selector)){
    const props={}
    css.walkRules(rule=>{
      if(!rule.selectors.includes(selector))return
      if(rule.parent.type==='atrule'){
        const [,axis,max]=rule.parent.params.match(/max-(width|height):(\d+)px/)||[]
        if((axis==='height'?h:w)>Number(max))return
      }
      rule.walkDecls(d=>props[d.prop]=d.value)
    })
    return k=>{
      const v=el?.style[k]||props[k]
      if(!v)return 0
      const expr=v.replace(/var\((--\w+)\)/g,(_,n)=>vars[n]).replace('100%',h)
      return [...expr.matchAll(/([+-]?)\s*(\d+)/g)].reduce((a,[,s,n])=>a+(s==='-'?-1:1)*Number(n),0)
    }
  }
  const base=style('.btns'),wheel=style('.wheel'),stick=style('.stick')
  const rect=(left,top,width,height)=>({x:left,y:top,left,top,width,height,right:left+width,bottom:top+height})
  root.querySelector('.stick').getBoundingClientRect=()=>rect(stick('left')-58,stick('top')-58,116,116)
  const boxes=buttons.map((el,i)=>{
    const c=style('.b'+(i+1),el),r=rect(w-base('right')-c('right')-c('width'),h-base('bottom')-c('bottom')-c('height'),c('width'),c('height'))
    el.getBoundingClientRect=()=>r
    return r
  })
  for(const el of orders){
    const c=style('.wheel div',el),x=w-base('right')-wheel('right')+c('left'),y=h-base('bottom')-wheel('bottom')+c('top')
    const r=rect(x+c('margin'),y+c('margin'),c('width'),c('height'));boxes.push(r)
    el.getBoundingClientRect=()=>r
  }
  const tr=style('.tr'),map=style('.mm'),pause=style('.pz')
  boxes.push(rect(w-tr('right')-pause('width'),tr('top'),pause('width'),pause('height')))
  boxes.push(rect(w-tr('right')-pause('width')-tr('gap')-map('width'),tr('top'),map('width'),map('height')))
  for(const [i,k] of ['.pz','.mm'].entries())root.querySelector(k).getBoundingClientRect=()=>boxes[i+9]
  return {style,stick,boxes}
}
function controls(g) {
  const win=new EventTarget(), root=element(), canvas=element()
  globalThis.addEventListener=win.addEventListener.bind(win)
  document.addEventListener=globalThis.addEventListener
  document.documentElement=element(); document.createElement=()=>element()
  globalThis.getComputedStyle=()=>({getPropertyValue:()=>''})
  g.hud=new HUD(root); g.input=new Input(root,canvas)
  // 省略載入動畫，顯示 prime 最後會打開的元件。
  for(const e of g.hud.cold)e.style.display=''
  const buttons=root.querySelectorAll('.btns button')
  const orders=['flank','drive','follow','ambush'].map(ord=>root.querySelector('[data-ord='+ord+']'))
  const send=(target,type,x=104,y=290,id=1)=>target.dispatchEvent(Object.assign(new Event('pointer'+type),{pointerId:id,pointerType:'touch',clientX:x,clientY:y,buttons:type==='up'?0:1}))
  return {win,root,canvas,buttons,orders,send}
}
function fieldGame(resume=false) {
  const g=game(resume), scene=new THREE.Scene()
  g.touch=controls(g)
  g.den=new Den(g); g.need=g.dark=g.light=noop
  g.sound.start=g.sound.howl=g.sound.mood=g.sound.loop=g.sound.step=noop
  g.hud.later=noop
  g.wild={clear:noop,update:noop,marks:noop,prey:()=>[]}
  Object.assign(g.stage,{scene,sky:{set:noop,cur:{storm:0,moon:0,fog:0}},snow:{amount:{}},
    terrain:{uIce:{uHoles:{},uCrack:{value:new THREE.Vector4()}}},spring:{season:(...v)=>U.uThaw.value.set(...v),flow:noop,hawk:{flush:noop},bugs:{flush:noop}},
    forest:{avoid:()=>0,collide:()=>false,shelter:()=>0,trees:[],rocks:[]},trail:{update:noop,clear:noop,stamp:noop,clearRoute:noop},
    puffs:{burst:noop,emit:noop,splash:noop},scent:new ScentFX(scene)})
  Object.assign(g.env,{stage:g.stage,ground:height,iceAt:()=>false,sound:g.sound,raft:()=>false,after:g.after.bind(g)})
  g.player=new Creature(g.env,'wolf','alpha',1.06)
  globalThis.requestAnimationFrame=noop
  return g
}
function elk() {
  const g=fieldGame(), m=g.mission=trip(g,make('free','elk',7)), q={x:0,z:16}
  const deer={weak:true,known:1,pos:q,sta:1,yaw:0,hits:0,alive:true,a:{fur:{u:{uMark:{}}}}}
  g.herd={members:[deer],center:q,state:'flee'}; g.team(['frost'],0,0,0)
  m.step='plan'; m.tick(.05); g.stuck(.05)
  return {g,m,deer}
}
test('R9-7 浮冰親跳落水或代跳不記，確實落在冰上才算一次',()=>{
  for(const mode of ['water','edge','auto','ice','repeat']){
    const g=fieldGame(), m=g.mission=trip(g,make('free','floe',8)), p=g.player
    U.uThaw.value.set(.64,1,.45); g.float(m.F); p.place(riverX(0),0,0)
    const f={x:p.pos.x,z:4,y:.2,r:2,k:1,vx:0,vz:0,tx:0,tz:0,load:0,dip:0}
    m.F.list=[f]; m.F.update=m.F.draw=m.bugs=noop
    m.step='chase'; m.lost={p:{pos:{x:p.pos.x,z:30}}}; m.raft={...f,u:0}
    if(mode==='auto') g.act1('pounce'); else g.input.pressed.add('pounce')
    const dt=['edge','repeat'].includes(mode) ? .025 : .05
    g.step(dt); assert.ok(p.airborne)
    if(mode==='edge'||mode==='repeat') {
      for(let i=1;i<18;i++) g.step(dt)
      assert.ok(p.flight>0 && !S.hands.floe,'還有一格才真正著地')
    }
    if(mode==='repeat'){
      m.F.list.push({...f,z:8})
      g.input.pressed.add('pounce');g.step(dt)
      assert.ok(!p.airborne);assert.equal(S.hands.floe,1);assert.equal(m.hop,1)
      continue
    }
    if(mode==='water'||mode==='edge') m.F.list=[]
    for(let i=0;i<14;i++) g.step(dt)
    assert.equal(p.swim,mode==='water'||mode==='edge'); assert.equal(S.hands.floe||0,mode==='ice'?1:0,mode)
    m.F.list.push({...f,z:p.pos.z+3}); p.leap(0,3)
    for(let i=0;i<14;i++) g.step(.05)
    assert.equal(S.hands.floe||0,mode==='ice'?1:0,'不沿用前次起跳')
  }
})
test('R9-1 代包抄後馬上親自驅趕，該次命令有效',()=>{
  const {g,m}=elk()
  g.coach.wait(76,'flank'); g.act1('flank'); g.control(.05); m.tick(.05)
  assert.equal(m.step,'drive'); assert.ok(!S.hands.flank)
  m.tick(.05); g.stuck(.05); assert.equal(g.hud.asks,'drive')
  g.input.order='drive'; g.control(.05); m.tick(.05)
  assert.equal(g.lastOrder,'drive'); assert.equal(S.hands.drive,1)
})
test('R9-2 追兔仍潛行時照手勢操作能加速',()=>{
  const g=fieldGame(), m=g.mission=trip(g,make('free','hare',7))
  m.hares=[{pos:{x:0,z:14},state:'run',think:noop}]; m.step='chase'; g.stalk=true
  m.tick(.05); g.stuck(.05)
  const hand=g.hud.cache.hand
  assert.ok(['dash','stalk'].includes(hand),hand)
  if(hand==='stalk') g.input.pressed.add(hand)
  g.input.mag=hand==='dash'?1.25:.88; g.input.my=1; g.control(.05)
  assert.ok(!g.stalk && g.player.wantSpeed>5)
})
test('R9-3 木頭前 4.2 公尺，20 FPS 起跳跨過落地那一步也算',()=>{
  const g=fieldGame(), m=g.mission=trip(g,{type:'cub',story:7})
  g.env.ground=()=>0; g.player.place(-60,-4.2,0)
  m.plan=[{k:'leap',p:{x:-60,z:0},yaw:0}]; m.step='leap'; m.bugs=noop
  m.kids=[{n:0,eye:1,st:'watch'}]; m.tick(.05)
  assert.equal(g.hud.asks,'pounce'); m.onAct()
  for(let i=0;i<11;i++){m.tick(.05);g.player.update(.05)}
  assert.ok(g.player.pos.z>.1); assert.equal(m.kids[0].n,1); assert.equal(S.hands.leap,1)
})
const {Ring}=await import('../src/game/musk.ts')
function muskRing(){
  const g=fieldGame(), m=g.mission=trip(g,make('free','musk',7)), r=m.ring=new Ring(g.env,{x:-60,z:0})
  g.impact=noop;m.step='ring';r.alarm();g.extra.push(...r.all)
  g.hud.unlock(['pounce']);g.hud.show(true);layoutButtons(g.touch)
  S.run={T:m.T,cp:0,stat:stat0(),party:[],prep:''};save()
  function open(){
    const bull=r.gap=r.walls[0]
    for(const c of r.all){const p=r.spot(c);c.place(p.x,p.z,0)}
    bull.act='back';bull.t=1.6;bull.place(-60,22,0)
    const gap=r.gapAt()
    g.player.place(gap.x,gap.z+4.8,Math.PI);g.player.shoveX=g.player.shoveZ=0
    assert.ok(r.all.every(c=>Math.hypot(c.pos.x-g.player.pos.x,c.pos.z-g.player.pos.z)>5.4))
    g.step(.05);assert.equal(g.hud.asks,'pounce')
  }
  function jump(){
    const h=g.touch.root.querySelector('.hand').style
    touchAt(g.touch,'pounce',parseFloat(h.left),parseFloat(h.top),2)()
    g.step(.05);assert.ok(g.player.airborne)
    for(let i=0;i<12;i++)g.step(.05)
    assert.ok(!g.player.airborne)
  }
  return {g,m,r,open,jump}
}
test('R9-4 嚎叫與親自撲進空位，兩個檢查點都能讀回',()=>{
  const {g,r,open,jump}=muskRing()
  r.integrity=.68;g.player.place(-60,8,Math.PI)
  g.howl();g.step(.05);load();assert.equal(S.run.cp,1)
  for(let i=0;i<2;i++){open();jump()}
  load();assert.equal(S.run.cp,2);assert.equal(S.run.stat.nice,2)
  assert.equal(S.hands.gap,2)
})
async function clickTrip(g,selector){
  let started
  const run=g.trip
  g.trip=(...args)=>started=run.apply(g,args)
  try {
    const button=g.hud.root.querySelector('.panel.on '+selector)
    assert.equal(button?.tag,'button',selector)
    button.dispatchEvent(new Event('click'))
    assert.ok(started,selector+' 必須真的開始行程')
    await started
  } finally { g.trip=run }
}
async function resumeRelay(g){
  g.den.home()
  const panel=g.hud.root.querySelector('.panel')
  assert.ok(panel.querySelector('.tc .nodrop'))
  if(S.run.stat.miss)assert.ok(panel.querySelector('.tc .lost'))
  await clickTrip(g,'[data-k=cont]')
}
async function startRelay(g) {
  S.den=S.done=true; S.m=10; S.best.cub=314; save(); load()
  g.den.home()
  const panel=g.hud.root.querySelector('.panel')
  assert.match(panel.innerHTML,/data-go="story".*春日尋蹤.*4:30/)
  assert.equal(panel.querySelector('[data-go=missing]'),null)
  await clickTrip(g,'[data-go=story]')
  assert.equal(g.mission.T.story,11)
}
test('R12 舊尋蹤續玩只替換出勤衝突的位置，重讀仍按同一名單',async()=>{
  const g=fieldGame()
  S.pack.push({...S.pack[3],id:'third',name:'雪'})
  S.pack.slice(3).forEach(m=>m.stage=1)
  S.party=['chestnut','fir','iron']
  await startRelay(g)
  Object.assign(S.run,{cp:1,party:S.party.slice()});delete S.run.pups;save()
  const resumed=fieldGame(true)
  await resumeRelay(resumed)
  assert.deepEqual(resumed.pups.map(p=>p.name),['芽芽','小霧','雪'])
  assert.deepEqual(resumed.pups.map(p=>!!p.saved),[true,false,false])
  load();assert.deepEqual(S.run.pups,['g2','fog','third'])
  S.pack.reverse();save()
  const again=fieldGame(true)
  await resumeRelay(again)
  assert.deepEqual(again.pups.map(p=>p.name),['芽芽','小霧','雪'])
})
test('R12 錯放立即保存失星，原檢查點續玩仍失星',async()=>{
  const g=fieldGame(); await startRelay(g)
  const m=g.mission
  for(let i=0;i<3;i++){m.go('return');g.grab(g.pups[0]);g.drop();g.step(.05)}
  const expected=score(m.T,m.stat).sum
  const resumed=fieldGame(true)
  assert.equal(S.run.cp,0)
  await resumeRelay(resumed)
  assert.equal(resumed.mission.stat.miss,3)
  assert.equal(score(S.run.T,resumed.mission.stat).sum,expected)
  assert.equal(score(S.run.T,resumed.mission.stat).bits,3)
})
test('R14 到家當格撤禁止提示，超過時限的第一格就標紅，續玩保留寒冷',async()=>{
  const g=fieldGame();await startRelay(g)
  const m=g.mission, b=m.home, el=g.hud.root.querySelector('.obj .limits')
  m.T.mods=['cold'];m.stat.t=m.T.par;g.grab(g.pups[0]);m.go('return')
  g.player.place(b.x+6,b.z,0);m.tick(.01)
  assert.ok(el.querySelector('.nodrop'));assert.ok(!el.classList.contains('late'))
  g.player.place(b.x,b.z,0);m.tick(.01)
  assert.ok(!el.querySelector('.nodrop'))
  m.stat.t+=.01;m.tick(.01)
  assert.ok(el.classList.contains('late'));assert.match(el.innerHTML,/4:31/)
  g.den.home();assert.ok(g.hud.root.querySelector('.tc .mi svg'))
  g.den.results(m.T,m.stat)
  assert.match(g.hud.root.querySelector('.panel').innerHTML,/4:31 \/ 4:30/)
})
test('R14 尋蹤誤開潛行後帶路仍會走',async()=>{
  const g=fieldGame();await startRelay(g);S.hands.move=1;g.howl();g.stalk=true
  const x=g.player.pos.clone()
  for(let i=0;i<440;i++)g.step(.05)
  assert.ok(!g.stalk && g.player.pos.distanceTo(x)>1)
})
test('R9-5 尋蹤只算出門的一隻，原隊伍保留',async()=>{
  const g=fieldGame()
  Object.assign(S.pack[3],{stage:1,gift:'keen'}); S.party=['frost','chestnut','iron']
  await startRelay(g); load()
  assert.deepEqual(S.run.party,['frost']); assert.ok(!g.keen)
  g.den.results(S.run.T,stat0());load()
  assert.deepEqual(S.party,['frost','chestnut','iron']); assert.deepEqual(S.pack.slice(0,4).map(m=>m.trips),[1,0,0,0])
  assert.equal(S.pack[3].grow,S.meat)
})
test('舊版尋蹤結尾檢查點只算第一隻同伴，結算後重讀不重發',async()=>{
  const g=fieldGame()
  S.party=['frost','fir','iron']; await startRelay(g)
  S.run.party=S.party.slice();g.clinch()
  const end=fieldGame(true);end.den.enter=noop
  await resumeRelay(end)
  load();assert.equal(S.run,null);assert.equal(S.meat,8)
  assert.deepEqual(S.pack.slice(0,3).map(m=>m.trips),[1,0,0])
  fieldGame(true);assert.equal(S.run,null);assert.equal(S.meat,8)
})
test('R9-6 尋蹤再一次走自選獎勵，首通仍有八份',async()=>{
  const g=fieldGame(); await startRelay(g)
  g.den.results(S.run.T,stat0()); load(); assert.equal(S.meat,8)
  const season=U.uThaw.value.toArray()
  await clickTrip(g,'[data-k=re]')
  const again=g.mission.T
  assert.equal(g.mission.constructor.name,'Relay')
  assert.deepEqual(U.uThaw.value.toArray(),season)
  g.den.results(again,stat0()); load(); assert.equal(S.meat,12)
})

let forest
async function relayWorld(resume=false) {
  const g=fieldGame(resume)
  if(!forest) { forest=new Forest(new THREE.Scene()); await forest.scatter(); forest.makeRocks() }
  g.stage.forest=forest
  layoutButtons(g.touch)
  g.mapT=1e9 // 無畫布，不畫小地圖
  if (!resume) await startRelay(g)
  return g
}
function frame(g,dt=.05){
  g.step(dt); g.camera(dt); g.stage.cam.updateMatrixWorld()
  g.ui()
}
// 只看顯示中的手勢與箭頭。手勢出現一秒後才動手，沒有新指示就繼續推。
function hitAt({root,canvas},x,y) {
  assert.ok(root.classList.contains('play') && !root.classList.contains('cinema') && !root.querySelector('.panel.on'))
  const wheel=root.classList.contains('demo')||root.classList.contains('cmdopen')
  // 同一層後畫的按鍵會先接到事件，手勢和世界圖示本身不接事件。
  for(const el of root.querySelectorAll('.tr button,.btns button,[data-ord]').reverse()){
    if(el.dataset.ord && !wheel || el.classList.contains('lock')) continue
    let hidden=false
    for(let p=el;p;p=p.parent)if(p.style.display==='none'||p.style.visibility==='hidden'||p.style.pointerEvents==='none'||p.style.opacity==='0')hidden=true
    const r=el.getBoundingClientRect()
    if(!hidden && Math.hypot(x-r.x-r.width/2,y-r.y-r.height/2)<=r.width/2)return el
  }
  return canvas
}
function touchAt(touch,k,x,y,id){
  const target=hitAt(touch,x,y)
  assert.ok(x>=0 && y>=0 && x<innerWidth && y<innerHeight)
  assert.equal(target===touch.canvas?(x<innerWidth*.45?'stick':'look'):target.dataset.act,k,'手勢按到別的區域')
  touch.send(target,'down',x,y,id)
  return ()=>touch.send(target,'up',x,y,id)
}
test('手勢按錯區域、被鎖、被蓋住時不能假裝按對',async()=>{
  const {touch}=await relayWorld(), [pounce,scent]=touch.buttons, r=pounce.getBoundingClientRect()
  const x=r.x+r.width/2,y=r.y+r.height/2
  assert.throws(()=>touchAt(touch,'scent',x,y,2),/別的區域/)
  pounce.classList.add('lock');assert.throws(()=>touchAt(touch,'pounce',x,y,2),/別的區域/)
  pounce.classList.remove('lock');scent.getBoundingClientRect=()=>r
  assert.throws(()=>touchAt(touch,'pounce',x,y,2),/別的區域/)
})
function slowPlayer(touch,seed) {
  const {root,canvas,send}=touch,h=root.querySelector('.hand')
  let stick, sniff, next='', due=0, x=0, y=0, mistakes=0, walks=0, px,py
  return {
    get mistakes(){return mistakes},
    tick(t){
      const show=/\bon h-(\w+)/.exec(h.className)?.[1]||''
      if(!next && show) {
        next=show; due=t+1
        x=Number(h.style['--ux']); y=Number(h.style['--uy'])
        px=parseFloat(h.style.left);py=parseFloat(h.style.top)
      }
      if(!next || t+1e-7<due) return
      const k=next; next=''
      if(sniff) { sniff();sniff=null }
      if(k==='move'||k==='soft'||k==='dash'){
        stick ??= touchAt(touch,'stick',px,py,1)
        const wrong=++walks===2+seed%4
        if(wrong) mistakes++
        const d=(wrong?-1:1)*(k==='soft'?24:k==='dash'?78:46)
        send(canvas,'move',px+d*x,py+d*y)
      } else {
        if(stick) { stick(); stick=null }
        // .h-scent、.h-pounce、.h-howl 的指尖相對手勢中心位移。
        const up=touchAt(touch,k,px+9,py+11,2)
        if(k==='scent') sniff=up
        else up()
      }
    }
  }
}
function playUntil(g,seed,done,limit=600) {
  const player=slowPlayer(g.touch,seed), dt=1/[20,25,30,40,50][seed%5]
  for(let i=0;i<limit/dt;i++){
    player.tick(i*dt); frame(g,dt)
    assert.ok(!g.coach.lending && !g.guiding,'不能靠代做過關')
    if(done()) return player
  }
  assert.fail([g.mission.step,g.mission.feat,g.hud.cache.hand,g.player.pos.toArray(),g.goal?.x,g.goal?.z].join(' / '))
}
for(let seed=0;seed<10;seed++) test('慢一秒尋蹤 '+(seed+1),async t=>{
  const size=[innerWidth,innerHeight]
  if(seed===9){
    VIEW.w=globalThis.innerWidth=480;VIEW.h=globalThis.innerHeight=320
    t.after(()=>{[VIEW.w,VIEW.h]=size;[globalThis.innerWidth,globalThis.innerHeight]=size})
  }
  const g=await relayWorld(), m=g.mission
  if(seed===9){
    Object.assign(g.hud,{sl:28,sr:28,sb:12});g.hud.layoutControls()
    layoutButtons(g.touch,28,28,12)
  }
  const player=playUntil(g,seed,()=>g.state==='end')
  assert.ok(player.mistakes>0)
  assert.equal(m.feat,3);assert.equal(S.hands.deliver,3);assert.equal(S.hands.carry,3)
  assert.equal(m.stat.howl,3); assert.ok(g.pups.every(p=>p.saved))
  load(); assert.equal(S.m,11); assert.equal(S.run,null); assert.equal(S.best.cub,314)
  assert.ok(S.best.relay>0)
  t.diagnostic('三趟 '+m.stat.t.toFixed(1)+' 秒，故意走錯 '+player.mistakes+' 次')
})

test('尋蹤手動叼取與錯放、檢查點實讀、第二隻續玩及代放不記學會',async()=>{
  const g=await relayWorld(),m=g.mission
  playUntil(g,1,()=>!!g.carrying)
  const {buttons,send}=g.touch,b=buttons[0]
  assert.ok(!g.stage.scent.trails.some(t=>t.kind==='pup'),'叼起後收掉原路線')
  assert.equal(g.hud.cache.act,'drop');assert.ok(!b.classList.contains('alt'))
  send(b,'down');send(b,'up');frame(g)
  assert.equal(m.step,'find');assert.equal(m.stat.miss,1);assert.equal(m.feat,0)
  assert.equal(g.hud.cache.hand,'pounce');assert.equal(g.hud.cache.act,'carry')
  g.howl()
  const last=g.stage.scent.trails.find(t=>t.kind==='pup').pts.at(-1), dropped=g.pups[0].pos
  assert.ok(Math.hypot(last.x-dropped.x,last.z-dropped.z)<5)
  playUntil(g,2,()=>m.act()==='drop')
  assert.ok(b.classList.contains('alt'));assert.equal(g.hud.cache.act,'drop')
  send(g.touch.canvas,'up')
  let flashes=0;const rehand=g.hud.rehand.bind(g.hud);g.hud.rehand=()=>{flashes++;rehand()}
  for(let i=0;i<1450;i++) frame(g)
  assert.equal(m.feat,0);assert.ok(flashes>=2)
  for(let i=0;i<100 && !m.feat;i++) frame(g)
  assert.equal(m.feat,1);assert.equal(S.hands.deliver,undefined)
  assert.ok(!g.stage.scent.trails.some(t=>t.kind==='pup'))
  S.run=null
  const resumed=await relayWorld(true); assert.equal(S.run.cp,1)
  await resumeRelay(resumed)
  assert.ok(resumed.pups[0].saved);assert.equal(resumed.mission.feat,1)
  assert.equal(resumed.mission.stat.miss,1);assert.equal(resumed.mission.step,'call')
  playUntil(resumed,2,()=>resumed.inCine)
  load();assert.equal(S.run.cp,99);assert.equal(S.hands.deliver,2)
  const finish=await relayWorld(true);finish.den.enter=noop
  await resumeRelay(finish)
  load();assert.equal(S.m,11);assert.equal(S.run,null);assert.ok(S.best.relay>0);assert.equal(S.best.cub,314)
})
test('尋蹤任務足跡、舊氣味、半大隊員、現場嗅聞與獨立重玩',async()=>{
  const g=fieldGame(),prints=[]
  S.pack.push({...S.pack[3],id:'third',name:'雪'});S.pack.slice(3).forEach(m=>m.stage=1)
  S.party=['chestnut','fir','iron']
  g.stage.trail.stamp=(...a)=>prints.push(a);await startRelay(g)
  const m=g.mission,fx=g.stage.scent
  assert.ok(g.pups.every(p=>p.name!==g.mates[0].p.name));assert.equal(g.pups.length,3)
  g.howl(); assert.ok(prints.length>60)
  const trail=fx.trails.find(t=>t.kind==='pup'), k=m.kids[0]
  U.uScent.value=1;fx.update(500,new THREE.Vector3(k.at.x,0,k.at.z))
  assert.ok(fx.slots.some(s=>s.own===trail && s.n>10))
  assert.equal(trail.pts.at(-1).x,k.at.x);assert.equal(trail.pts.at(-1).z,k.at.z)
  const count=prints.length
  m.onHowl();assert.equal(prints.length,count);assert.equal(fx.trails.filter(t=>t.kind==='pup').length,1)
  g.input.scent=true
  for(let i=0;i<20;i++){g.control(.05);m.tick(.05)}
  g.input.scent=false;g.player.place(k.at.x,k.at.z,0)
  for(let i=0;i<12;i++){g.control(.05);m.tick(.05)}
  assert.equal(m.step,'trail')
  g.input.scent=true
  for(let i=0;i<7;i++){g.control(.05);m.tick(.05)}
  assert.equal(m.step,'trail');g.player.pos.x+=10;m.tick(.05);g.player.pos.x-=10
  for(let i=0;i<7;i++)m.tick(.05)
  assert.equal(m.step,'trail');m.tick(.05);assert.equal(m.step,'find')
  assert.equal(S.hands.trailSniff,1)
  assert.equal(m.trail.pts.at(-1).x,k.p.pos.x);assert.ok(!fx.trails.includes(trail))
  assert.equal(score(m.T,{...stat0(),miss:1}).bits,3);assert.equal(score(m.T,{...stat0(),t:271}).bits,5)
  g.den.results(m.T,stat0());g.den.home()
  g.hud.root.querySelector('[data-go=wild]').dispatchEvent(new Event('click'))
  const panel=g.hud.root.querySelector('.panel')
  assert.match(panel.innerHTML,new RegExp('春日尋蹤</b><em>'+S.best.relay+'</em>'))
  assert.match(panel.innerHTML,/data-k="relay".*4:30/)
  panel.querySelector('[data-k=hard]').dispatchEvent(new Event('click'))
  assert.match(panel.innerHTML,/data-k="relay".*3:40/)
  await clickTrip(g,'[data-k=relay]')
  const replay=g.mission.T
  assert.equal(replay.par,220);assert.equal(replay.story,undefined);assert.equal(g.mission.constructor.name,'Relay')
})
test('R12 普通嗅聞已會也要親自按住。第二指離開不中斷，暫停重算',async()=>{
  const g=fieldGame();await startRelay(g)
  const {buttons,send}=g.touch, b=buttons[1], m=g.mission, pause=portal(g)
  const step=n=>{for(let i=0;i<n;i++)g.step(.05)}
  S.hands.move=1;g.howl();const at=m.kids[0].at;g.player.place(at.x,at.z,0)
  send(b,'down');step(1);send(b,'up');step(40)
  assert.ok(!S.hands.scent && !S.hands.trailSniff)
  S.hands.scent=1;step(410)
  assert.equal(m.step,'trail');assert.equal(g.coach.key,'trailSniff');assert.ok(!g.input.autoScent)
  send(b,'down');step(6);pause(true);pause(false)
  assert.ok(!g.input.scent);send(b,'down');step(3)
  send(b,'down',700,300,2);step(2);send(b,'cancel',700,300,2);step(2)
  assert.equal(m.step,'trail');assert.ok(g.input.scent);step(1)
  assert.equal(m.step,'find');assert.equal(S.hands.trailSniff,1)
  send(b,'up');assert.ok(!g.input.scent)
})
test('R12 模擬輸入每格清空再設定，連續嗅聞仍可過',async()=>{
  const g=fieldGame();await startRelay(g)
  g.howl();const at=g.mission.kids[0].at;g.player.place(at.x,at.z,0)
  g.onDebug=()=>{g.input.scent=false;g.input.scent=true}
  for(let i=0;i<8;i++)g.step(.05)
  assert.equal(g.mission.step,'find')
})
async function chorusWorld(resume=false){
  const g=fieldGame(resume);layoutButtons(g.touch);g.mapT=1e9
  if(!forest){forest=new Forest(new THREE.Scene());await forest.scatter();forest.makeRocks()}
  g.stage.forest=forest
  if(!resume){S.m=11;S.den=S.done=true;S.best.relay=987;save();load()}
  g.den.home()
  assert.match(g.hud.root.querySelector('.panel').innerHTML,/星夜合唱.*目前位置/)
  await clickTrip(g,resume?'[data-k=cont]':'[data-go=story]')
  assert.equal(g.mission.T.story,12)
  return g
}
// 每五次反應有三次點對，兩次點另一鍵。只讀示範，不查任務答案。
for(let seed=0;seed<10;seed++)test('R14 星夜慢反應 1.2 秒、60% '+(seed+1),async()=>{
  let g=await chorusWorld(), resumed=false, due=0, attempts=0, correct=0
  const dt=1/[20,25,30,40,50][seed%5]
  for(let i=0;i<120/dt && g.state!=='end';i++){
    frame(g,dt)
    const h=g.touch.root.querySelector('.hand'), action=/\bon h-(howl|pounce)/.exec(h.className)?.[1]
    if(!action){due=0;continue}
    if(!due){due=i*dt+1.2;if(!attempts)assert.ok(due<10)}
    if(i*dt+1e-7<due)continue
    due=0
    const wrong=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]
    const hit=!wrong[(seed+Math.floor(attempts/5)*(seed<6?1:3))%6].includes(attempts++%5)
    const k=hit?action:action==='howl'?'pounce':'howl'
    const b=g.touch.root.querySelector('[data-act='+k+']').getBoundingClientRect()
    assert.ok(b.width>=56 && b.height>=56)
    const x=hit?parseFloat(h.style.left):b.x+b.width/2,y=hit?parseFloat(h.style.top):b.y+b.height/2
    touchAt(g.touch,k,x,y,2)();frame(g,dt)
    correct+=+hit;assert.equal(g.mission.feat,correct)
    if(correct===3 && !resumed){
      const stats={...g.mission.stat}
      g=await chorusWorld(true);resumed=true
      assert.equal(g.mission.feat,3);assert.deepEqual(g.mission.stat,stats)
    }
  }
  assert.equal(g.state,'end');assert.equal(correct,6);assert.equal(attempts,10)
  load();assert.equal(S.m,12);assert.equal(S.run,null);assert.ok(S.best.chorus>0)
  assert.equal(S.hands.echoHowl,3);assert.equal(S.hands.echoJump,3)
  assert.equal(S.best.relay,987);assert.equal(S.nights,1)
  await clickTrip(g,'[data-k=re]');assert.equal(g.mission.T.key,'free-chorus')
})
test('R16 春季預熱恢復花草，清場不帶入上次嗅聞',async()=>{
  const {Spring}=await import('../src/render/spring.ts')
  const {Meadow}=await import('../src/render/springfx.ts')
  const g=fieldGame(),mesh={},meadow=Object.assign(Object.create(Meadow.prototype),{grass:{},bloom:{}})
  const spring={floe:{mesh},bugs:{fly:{},vole:{}},hawk:{mesh},logs:{mesh},meadow}
  for(const k of [0,.2,.8]){
    U.uThaw.value.z=k
    Spring.prototype.prime.call(spring,true)
    Spring.prototype.prime.call(spring,false)
    assert.equal(meadow.grass.visible,k>.05);assert.equal(meadow.bloom.visible,k>.4)
  }
  U.uScent.value=g.player.rig.headLow=1;g.clear()
  assert.equal(U.uScent.value,0);assert.equal(g.player.rig.headLow,0)
})
test('R16 黑幕和淡入都不吃合唱拍子，恢復後才處理新輸入',async()=>{
  const g=fieldGame();S.m=11;g.den.home()
  const ready=Promise.withResolvers(), fade=Promise.withResolvers()
  g.ready=()=>ready.promise;g.light=()=>fade.promise
  const starting=clickTrip(g,'[data-go=story]')
  await new Promise(setImmediate)
  const m=g.mission
  for(const gate of [ready,fade]) {
    g.touch.send(g.touch.buttons[3],'down')
    g.step(.05);g.frame(2500)
    assert.equal(m.stat.t,0);assert.equal(m.stat.miss,0);assert.equal(m.waiting,0)
    gate.resolve();await new Promise(setImmediate)
  }
  await starting;g.step(.05)
  assert.equal(m.stat.miss,0);assert.equal(m.waiting,.05)
})
test('R16 開場分幀撞上入口暫停，恢復前不清場也不搶畫腳印',async()=>{
  const g=fieldGame(),pause=portal(g),tasks=[],log=[]
  g.state='title';g.noRender=false;g.hud.later=HUD.prototype.later
  globalThis.requestAnimationFrame=f=>tasks.push(f)
  g.draw=()=>log.push('draw')
  g.clear=()=>log.push('clear')
  g.timed=(name,fn)=>{log.push(name);if(name!=='start-scene')fn()}
  try {
    const start=g.begin(0,0,true)
    pause(true);tasks.shift()()
    await new Promise(r=>setTimeout(r,10));assert.deepEqual(log,[])
    pause(false)
    for(let i=0;i<40&&!log.includes('start-trail');i++) {
      if(tasks.length)tasks.shift()()
      await new Promise(r=>setTimeout(r,3))
      if(g.switching)g.frame(i*100)
    }
    await start
    assert.deepEqual(log,['start-clear','clear','start-scene','start-controls','start-trail'])
  } finally {globalThis.requestAnimationFrame=noop}
})
test('R16 星夜搶拍回饋、超標與救援狀態跨續玩，換拍才重設',async()=>{
  const g=await chorusWorld(),m=g.mission
  globalThis.requestAnimationFrame=f=>f()
  m.stat.t=45
  for(let i=0;i<3;i++){g.input.pressed.add('pounce');g.step(.05)}
  assert.ok(g.touch.buttons[3].classList.contains('miss'))
  assert.equal(g.touch.root.querySelectorAll('.limits .lost').length,2)
  m.waiting=74;g.pause()
  const next=await chorusWorld(true)
  assert.equal(next.mission.waiting,74);assert.equal(next.mission.misses,3)
  const retry=next.trip.bind(next)
  let restarting
  next.trip=(...args)=>restarting=retry(...args)
  next.pause();next.retry();await restarting
  assert.equal(next.mission.waiting,74);assert.equal(next.mission.misses,3)
  for(let i=0;i<40;i++)next.step(.05)
  assert.equal(next.mission.feat,1);assert.ok(!S.hands.echoHowl)
  assert.deepEqual(S.run.beat,{waiting:0,misses:0})
  assert.deepEqual(next.moves(),['pounce','howl'])
  assert.ok(next.touch.root.querySelector('.ring u').style.transform.match(/^scale\(0\./))
  const jobs=[]
  next.hud.later=fn=>jobs.push(fn)
  next.hud.reel(next.moves(),noop)
  assert.ok(next.touch.root.classList.contains('jump'))
  jobs.shift()();assert.ok(!next.touch.root.classList.contains('jump'))
  jobs.shift()();assert.ok(next.touch.root.classList.contains('jump'))
})
test('R16 自選長夜首通合唱保留故事，按目前位置直接接續；其他行程不覆寫',async()=>{
  const g=fieldGame();S.m=11;g.den.wild()
  g.touch.root.querySelector('[data-k=hard]').dispatchEvent(new Event('click'))
  await clickTrip(g,'[data-k=chorus]')
  const T=g.mission.T
  assert.ok(T.hard && T.mods.includes('cold'));assert.equal(T.story,12);assert.equal(T.par,40)
  g.track(2);g.den.wild();await clickTrip(g,'[data-k=chorus]')
  assert.equal(g.mission.feat,2);assert.equal(g.mission.T,T)
  S.run.T=make('free','hare',7);g.den.wild()
  assert.match(g.touch.root.querySelector('.panel').innerHTML,/data-k="chorus" class="no" disabled/)
  g.touch.root.querySelector('[data-k=chorus]').dispatchEvent(new Event('click'))
  assert.equal(S.run.T.type,'hare')
  S.run.T=T;const stat={...stat0(),miss:3};g.den.results(T,stat)
  assert.equal(S.best.chorus,score(T,stat).sum)
  assert.ok(S.best.chorus>score({...T,hard:false},stat).sum)
  assert.match(g.touch.root.querySelector('.panel').innerHTML,/失誤 3 \/ 2/)
})
test('R14 星夜搶拍、暫停、等待代做都不算學會；自選入口可進',async()=>{
  const g=await chorusWorld(),m=g.mission,pause=portal(g)
  g.input.pressed.add('howl');frame(g)
  assert.equal(m.feat,0);assert.ok(!S.hands.echoHowl)
  pause(true);g.frame(99999);pause(false);assert.equal(m.waiting,.05)
  for(let i=0;i<1490;i++)g.step(.05)
  assert.equal(m.feat,0);assert.equal(g.hud.asks,'howl')
  for(let i=0;i<20;i++)g.step(.05)
  assert.equal(m.feat,1);assert.ok(!S.hands.echoHowl)
  const q=fieldGame();S.m=11;q.den.home()
  q.hud.root.querySelector('[data-go=wild]').dispatchEvent(new Event('click'))
  await clickTrip(q,'[data-k=chorus]');assert.equal(q.mission.T.story,12)
})
test('R14 手指已按住時跨過代聞門檻仍是親自學會',async()=>{
  const g=fieldGame();await startRelay(g);S.hands.move=1
  const m=g.mission;g.howl();const at=m.kids[0].at;g.player.place(at.x,at.z,0)
  for(let i=0;i<1496;i++)g.step(.05)
  g.touch.send(g.touch.buttons[1],'down')
  for(let i=0;i<8;i++)g.step(.05)
  assert.equal(m.step,'find');assert.equal(S.hands.trailSniff,1);assert.ok(!g.input.autoScent)
})
test('R14 代聞途中接手，中斷後要再親自按滿四成秒',async()=>{
  const g=fieldGame();await startRelay(g);S.hands.move=1
  const m=g.mission;g.howl();const at=m.kids[0].at;g.player.place(at.x,at.z,0)
  g.act1('scent')
  const press=op=>g.touch.send(g.touch.buttons[1],op)
  for(let i=0;i<3;i++)g.step(.05)
  press('down');for(let i=0;i<4;i++)g.step(.05)
  press('up');press('down');for(let i=0;i<7;i++)g.step(.05)
  assert.equal(m.step,'trail');g.step(.05)
  assert.equal(m.step,'find');assert.equal(S.hands.trailSniff,1)
})
test('R14 開始同步只回饋與啟動音訊，跨幀才進入一次場景',()=>{
  const g=fieldGame(),events=[],frames=[],jobs=[]
  g.state='title';g.sound.start=()=>events.push('sound')
  for(const k of ['play','clear','begin','save','learned','enterDen','join'])g[k]=()=>events.push(k)
  globalThis.requestAnimationFrame=f=>frames.push(f);g.hud.later=f=>jobs.push(f)
  try{
    g.titlePanel();const b=g.hud.root.querySelector('[data-k=go]')
    b.dispatchEvent(new Event('click'));b.dispatchEvent(new Event('click'))
    assert.ok(b.closest('.starting'));assert.deepEqual(events,['sound']);assert.equal(frames.length,1)
    frames.shift()();assert.deepEqual(events,['sound'])
    jobs.shift()();assert.deepEqual(events,['sound','play'])
  }finally{globalThis.requestAnimationFrame=noop}
})
test('R12 久等才代聞，有出口但不學會，教練鬆開不會放掉玩家的手指',async()=>{
  const g=fieldGame();await startRelay(g)
  const {buttons,send}=g.touch,m=g.mission
  S.hands.move=S.hands.scent=1;g.howl();const at=m.kids[0].at;g.player.place(at.x,at.z,0)
  for(let i=0;i<1450;i++)g.step(.05)
  assert.equal(m.step,'trail')
  for(let i=0;i<100&&m.step==='trail';i++)g.step(.05)
  assert.equal(m.step,'find');assert.ok(!S.hands.trailSniff && g.input.autoScent)
  send(buttons[1],'down');for(let i=0;i<40;i++)g.step(.05)
  assert.ok(!g.input.autoScent && g.input.scent)
})
test('R14 撤銷後整張重繪但只傳路線，過期或覆寫能再嚎叫',async()=>{
  const {Trail}=await import('../src/render/trail.ts')
  const g=fieldGame();await startRelay(g)
  const m=g.mission,t=g.stage.trail=new Trail(32,44),draws=[]
  const r={getRenderTarget:noop,setRenderTarget:noop,setClearColor:noop,render(){
    const buf=t.gFull.attributes.a.data
    draws.push([r.autoClear,t.full.visible,t.gFull.instanceCount,buf.updateRanges.map(u=>[u.start,u.count])])
    buf.clearUpdateRanges()
  }}
  const time=U.uTime.value
  try{
    for(let i=0;i<4096;i++)t.stamp(1,1,0,.2,0,.5)
    m.onHowl();t.update(r,0,0,0)
    const originals=t.data.slice(0,4096*8),route=[...t.route]
    const size=route.length;assert.ok(size>0)
    assert.ok(route.every(i=>t.data[i*8+5]>0))
    m.clearTrail();t.update(r,0,0,0)
    assert.deepEqual(draws[1],[true,true,4096+size,[[4096*8,size*8]]])
    assert.deepEqual(t.data.slice(0,4096*8),originals)
    for(const i of route)assert.equal(t.data[i*8+5],0)
    m.onHowl();U.uTime.value+=1501;assert.ok(t.routeExpired)
    m.onHowl();assert.equal(t.route.size,size);assert.ok(!t.routeExpired)
    for(let i=0;i<9000;i++)t.stamp(1,1,0,.2,0,.5)
    assert.ok(t.routeExpired);m.onHowl();assert.equal(t.route.size,size)
    t.clear()
    const capacity=t.data.length/8
    for(let i=0;i<capacity-2;i++)t.stamp(i,1,0,.2,0,.5)
    for(let i=0;i<4;i++)t.stamp(i,2,0,.2,0,.8,1,true)
    assert.deepEqual([...t.route],[capacity-2,capacity-1,0,1])
    t.update(r,0,0,0);t.clearRoute();t.update(r,0,0,0)
    assert.deepEqual(draws.at(-1)[3],[[(capacity-2)*8,16],[0,16]])
    for(let i=0;i<capacity;i++)assert.equal(t.data[i*8+5],i<2||i>=capacity-2?0:.5)
  }finally{U.uTime.value=time}
})
test('R12 家門口錯放後的短氣味帶可畫，叼起只清除任務腳印',async()=>{
  const {Trail}=await import('../src/render/trail.ts')
  const g=fieldGame();await startRelay(g)
  const m=g.mission,fx=g.stage.scent,prints=g.stage.trail=new Trail(32,44)
  prints.stamp(1,1,0,.2,0,.5)
  g.player.place(m.home.x,m.home.z+6,Math.PI)
  g.grab(g.pups[0]);m.go('return');g.drop();g.step(.05)
  assert.ok(g.hud.root.querySelector('.obj .lost'))
  assert.match(g.hud.root.querySelector('.obj .limits').innerHTML,/0:00 \/ 4:30/)
  g.howl();U.uScent.value=1;fx.update(.05,g.player.pos)
  assert.ok(fx.slots.some(s=>s.own===m.trail && s.n>=6))
  assert.equal(m.trail.pts.at(-1).z,g.pups[0].pos.z)
  const count=prints.n;m.onHowl();assert.equal(prints.n,count)
  g.input.pressed.add('pounce');g.step(.05)
  assert.ok(g.carrying && prints.route.size===0 && !m.trail)
  assert.equal(prints.data[5],.5)
  for(let i=1;i<count;i++)assert.equal(prints.data[i*8+5],0)
})
test('麝牛正面關閉時不催撲，開口、對準、夠近才亮',()=>{
  const {g,m,open}=muskRing()
  g.player.place(-60,8,Math.PI);g.howlCd=4;g.coax=2;g.coach.last='pounce'
  m.tick(.05);assert.notEqual(g.coach.tick(.05),'pounce');assert.equal(g.ripe(),false)
  open();assert.equal(g.ripe(),true)
  g.player.rig.yaw=0;m.tick(.05);assert.equal(g.ripe(),false)
})
test('巡守抓痕連按不前撲，離樹時不完成',()=>{
  const g=fieldGame(),m=g.mission=trip(g,make('free','patrol',3))
  m.posts=[{x:0,z:1}];m.go('walk');m.read=1
  for(let i=0;i<2;i++){g.input.pressed.add('pounce');g.control(.05);m.tick(.05)}
  assert.equal(g.pounced,0);assert.equal(g.sta,1)
  g.player.pos.z=6;for(let i=0;i<31;i++)m.tick(.05)
  assert.equal(m.n,0);assert.ok(!S.hands.claw)
})
for(const release of ['early','rise','never','cancel','pause'])test('母熊進食時實際行走，只有警戒後放手算學會 '+release,()=>{
  const g=fieldGame(),m=g.mission=trip(g,make('free','sow',9))
  m.sow={pos:{x:120,z:0},rig:{want:{}},look:noop};m.play=m.bugs=noop
  const p=g.player,{send,canvas}=g.touch
  p.place(-60,0,0);m.q={p:new Creature(g.env,'pup','pup')};g.grab(m.q.p)
  m.step='back';m.from={x:-60,z:100};m.mt=50
  send(canvas,'down');send(canvas,'move',104,270)
  for(let i=0;i<450;i++)g.step(.05)
  assert.ok(p.pos.z>10 && p.speed>.1 && !g.coach.due.stop)
  m.from={x:p.pos.x,z:p.pos.z+2};g.step(.05);assert.equal(g.hud.asks,'move')
  if(release==='early')send(canvas,'up')
  for(let i=0;i<12;i++)g.step(.05)
  assert.equal(g.hud.asks,release==='early'?'':'stop')
  if(release==='rise')send(canvas,'up')
  if(release==='cancel')send(canvas,'cancel')
  if(release==='pause'){const pause=portal(g);pause(true);pause(false)}
  if(release==='cancel'||release==='pause'){g.step(.05);assert.equal(g.hud.asks,'');assert.ok(m.rest)}
  let home=false;m.home=()=>home=true
  for(let i=0;i<74&&!home;i++)g.step(.05)
  assert.equal(!!S.hands.stop,release==='rise');assert.equal(home,release==='rise')
})

test('第一章會合先存檔，選路另排，計時只記第一次', () => {
  const g=game(), m=g.mission=new MISSIONS[0](g), events=[]
  g.mates=[{p:{id:'frost'},pos:g.player.pos,go:()=>2}]
  S.hands.move=1; m.go('come')
  g.checkpoint=n=>events.push(n); m.road=id=>events.push(id); m.meet=()=>events.push('meet')
  m.tick(.05); g.tickTimers(.1)
  assert.deepEqual(events,[1,'meet'])
  g.tickTimers(.06); assert.deepEqual(events,[1,'meet','fir'])
  g.timed('road',noop); assert.equal(performance.getEntriesByName('wolf:road').length,1)
})
test('一般撲擊不會解鎖缺口、搶回幼狼或雪兔，撲空不算', () => {
  const g=game()
  S.hands.pounce=1
  for(const [type,step,k] of [['musk','ring','gap'],['stand','thief','snatch'],['hare','chase','hare']]){
    const m=g.mission=trip(g,{type})
    m.step=step; m.thief={}
    assert.equal(m.skill(),k); assert.ok(g.coach.owes(k))
  }
  g.mission.struck({pos:{x:8,z:0},dodge:noop},0,true)
  assert.equal(S.hands.hare,undefined); assert.equal(S.hands.pounce,1)
})
test('R16 麝牛將補位不亮撲擊，同伴驅趕保留跑向和體力更新',()=>{
  const {g,m,r,open}=muskRing();open()
  const gap=r.gapAt();r.gap.t=0;r.gap.place(gap.x+1.5,gap.z,0)
  assert.equal(m.pounceHint(),false)
  const w=g.join('frost');w.rig.speed=9;w.rig.want.crouch=1;w.wantSpeed=11
  g.command('drive');g.think(.05)
  assert.equal(w.rig.want.crouch,0);assert.ok(w.sta<1);assert.equal(w.wantSpeed,11)
})
test('R14 同伴真的反覆衝進缺口仍不能代破陣',()=>{
  const {g,m,r,open}=muskRing()
  open();const wolf=g.join('frost');S.run.party=['frost']
  const gap=r.gapAt();wolf.place(gap.x+5,gap.z,Math.PI*1.5)
  g.command('drive');r.gap.t=70
  let hits=0;g.impact=()=>hits++
  for(let i=0;i<1300;i++)g.step(.05)
  assert.ok(hits>=9,'同伴破陣次數 '+hits)
  assert.equal(r.state,'ring');assert.equal(m.step,'ring');assert.ok(!S.hands.gap)
})
test('R14 麝牛回位不算破陣，太遠不亮撲擊',()=>{
  const {g,m,r,open}=muskRing()
  open();let icon;g.mark=(_p,_y,k)=>icon=k
  m.marks();assert.equal(icon,'@pounce')
  g.player.pos.z+=2;m.marks();assert.equal(icon,'@aim')
  g.player.pos.z-=2;m.onAct();const gap=r.gapAt();r.gap=null
  g.player.pos.set(gap.x,0,gap.z);m.onLand()
  assert.ok(!S.hands.gap);assert.equal(m.stat.nice,0)
})
test('麝牛缺口第一次不能全交給同伴，正確撲進去才算',()=>{
  const {r,open,jump}=muskRing()
  r.integrity=0;open();assert.ok(r.integrity>0 && !S.hands.gap)
  jump();assert.equal(S.hands.gap,1);assert.equal(r.integrity,0)
})
test('老鹿已知仍需潛行、包抄、驅趕，掙脫後能再追',()=>{
  const {g,m,deer}=elk();let won=false;m.down=()=>won=true
  m.go('observe');deer.hits=3;m.tick(.05);assert.equal(m.step,'observe')
  g.input.pressed.add('stalk')
  for(let i=0;i<14;i++){g.control(.05);m.tick(.05);g.stuck(.05)}
  assert.equal(m.step,'plan');assert.ok(S.hands.stalk)
  for(const o of ['drive','flank','drive']){
    g.input.order=o;g.control(.05);m.tick(.05);g.stuck(.05)
    assert.equal(won,!!S.hands.flank && o==='drive')
  }
  assert.ok(won);deer.hits=0;m.step='bay';m.tick(.05);assert.equal(m.step,'drive')
})
test('老鷹飛越時安靜等待，代趴不算學會，親自躲過才算', () => {
  const g=game(), m=g.mission=trip(g,{type:'cub',story:7})
  m.plan=[{k:'hide',p:{x:0,z:0},yaw:0}]; m.step='hide'; g.stalk=true; g.player.rig.want.crouch=1
  m.hawk.st='pass'; m.hawk.over=true; m.danger=6; g.hud.cue=noop
  g.coach.lend(); m.watchSky(.05); assert.equal(S.hands.hide,undefined)
  for(let i=0;i<500;i++) g.stuck(.05)
  assert.equal(g.helpT,0); assert.equal(g.coach.shown,''); assert.equal(g.input.pressed.size,0)
  g.stalk=false; m.watchSky(.05); g.stalk=true; m.danger=6; m.watchSky(.05)
  assert.equal(S.hands.hide,1)
})
test('實際 CSS、HUD 佈局與手勢避開搖桿、按鍵、安全區及其他標記',async()=>{
  const size=[innerWidth,innerHeight]
  try {
    for(const [w,h,sl,sr,sb,st=0] of [[480,320,0,72,0],[480,320,0,80,44,24],[480,320,0,64,0],[600,320,0,0,44,24],[600,320,0,0,36,24],[480,320,0,56,0],[600,336,0,0,24,14],[600,336,0,0,24],[628,320,0,0,12],[480,320,0,0,0],[522,320,0,0,0],[480,320,28,28,12],[568,320,40,10,16],[667,375,0,0,0],[740,360,30,30,10],[915,412,42,0,16]]){
      VIEW.w=globalThis.innerWidth=w;VIEW.h=globalThis.innerHeight=h
      const g=fieldGame(),hud=g.hud,{root,buttons,orders}=g.touch
      Object.assign(hud,{sl,sr,sb,st});hud.layoutControls()
      const {style,stick,boxes}=layoutButtons(g.touch,sl,sr,sb,st)
      for(const el of orders){
        const r=el.getBoundingClientRect(),x=r.x+28,y=r.y+28
        hud.coax(el.dataset.ord)
        const hand=root.querySelector('.hand').style
        assert.equal(parseFloat(hand.left)+parseFloat(hand['--gx']),x)
        assert.equal(parseFloat(hand.top)+parseFloat(hand['--gy']),y)
      }
      if(h<=360){
        g.settings(noop)
        const options=root.querySelector('.panel').innerHTML.match(/<button data-t="[^"]+"/g)
        assert.equal(options.length,4);assert.ok(options.at(-1).includes('"high"'))
        let spans=false
        css.walkRules('.sets .set:has([data-t])',rule=>{
          if(rule.parent.params==='(max-height:360px)')rule.walkDecls('grid-column',d=>spans=d.value==='1/-1')
        })
        assert.ok(spans);assert.ok(w-sl-sr-48>=options.length*style('#ui button')('min-width')+2)
      }
      for(const [i,b] of boxes.entries()){
        assert.ok(b.width>=56 && b.height>=56 && b.left>=w*.45 && b.right<=w-sr && b.top>=st && b.bottom<=h-sb,w+' #'+i+' '+JSON.stringify(b))
        assert.ok(b.left>=stick('left')+stick('width')/2)
        for(const c of boxes.slice(i+1))assert.ok(b.right<=c.left||c.right<=b.left||b.bottom<=c.top||c.bottom<=b.top,w+' #'+i+' '+JSON.stringify([b,c]))
      }
      hud.coax('look')
      const hand=root.querySelector('.hand').style, x=parseFloat(hand.left), y=parseFloat(hand.top), s=+hand['--look'],dx=Math.min(80,w*.1)*s
      assert.ok(x-dx>=w*.45)
      assert.ok(hud.lookDistance<=dx*2)
      g.mission=trip(g,make('free','elk',7));g.hud.hand('look')
      g.touch.send(g.touch.canvas,'down',x+dx,y)
      g.touch.send(g.touch.canvas,'move',x-dx,y)
      g.touch.send(g.touch.canvas,'up',x-dx,y)
      g.control(.05);g.coach.tick(.05,null)
      assert.equal(S.hands.look,1)
      hud.objective('clock','',0,6)
      const dots=root.querySelectorAll('.obj u s')
      assert.equal(dots.length,6)
      const edge=(w<=620?(w+sl-sr)/2:w/2)+(style('.obj i')('width')+(w<=620?1:2)*style('.obj')('gap')+style('.obj s')('width')+(w<=620?2:5)*(style('.obj s')('width')+style('.obj u')('gap')))/2
      assert.ok(edge<boxes[10].left,'最後一拍被遮 '+w+' '+sr)
      hud.relay('0:00 / 4:30');hud.marker(w/2,0,true,null);assert.ok(hud.spots[0].y-hud.spots[0].r>=st+78);hud.relay()
      for(const b of boxes.slice(0,5).concat(boxes.slice(9)))assert.ok(x+dx+55*s<b.left||x-dx-36*s>b.right||y+88*s<b.top||y-36*s>b.bottom, w+' look '+JSON.stringify([x,y,b]))
      hud.coax('drive')
      hud.marker(w-52,h-70,true,1.1)
      hud.label(0,w-80,h-60,'@cold');hud.label(1,w-85,h-58,'@cold')
      const [a,b,c]=hud.spots
      assert.ok(Math.hypot(b.x-c.x,b.y-c.y)>=48)
      assert.ok(Math.hypot(a.x-c.x,a.y-c.y)>=52)
      for(const p of [a,b,c])for(const box of boxes)assert.ok(p.x+p.r<=box.left||p.x-p.r>=box.right||p.y+p.r<=box.top||p.y-p.r>=box.bottom)
      assert.equal(hud.mk.style['--a'],'1.1rad')
      hud.marker(w-52,h-70,true,null,0,true)
      assert.equal(a.r,w===480&&sb===44?36:54);assert.ok(a.x>=sl+a.r && a.x<=w-sr-a.r)
      for(const box of boxes)assert.ok(a.x+a.r<=box.left||a.x-a.r>=box.right||a.y+a.r<=box.top||a.y-a.r>=box.bottom, w+' big '+JSON.stringify([a,box]))
      assert.equal(parseFloat(hud.mk.style['--a']),Math.atan2(w-52-a.x,a.y-h+70))
      hud.label(0,w-40,h-50,'@carry 5','hot')
      assert.ok(hud.labels[0].classList.contains('point') && b.r>=39)
    }
  } finally { [VIEW.w,VIEW.h]=size;[globalThis.innerWidth,globalThis.innerHeight]=size }
})

function portal(g){
  globalThis.parent={}; location.origin='https://portal.test'
  g.listenPortal()
  return (paused,origin=location.origin)=>g.touch.win.dispatchEvent(Object.assign(new Event('message'),{source:parent,origin,data:{type:'portal-pause',paused}}))
}
test('長按經過入口訊息、HUD.hold 和恢復後放手，舊手指無效',async()=>{
  const g=fieldGame(), {root,win,send}=g.touch, pause=portal(g), b=element()
  b.isConnected=true;root.querySelector('.panel').classList.add('on');root.querySelector('.panel').append(b)
  root.closest=k=>k==='[data-hold]'?b:null
  let count=0;b.addEventListener('held',()=>count++)
  send(root,'down');assert.ok(b.classList.contains('on'))
  pause(true,'https://wrong.test');assert.ok(!g.hidden)
  pause(true);assert.ok(g.hidden);assert.ok(!b.classList.contains('on'))
  await new Promise(r=>setTimeout(r,620));pause(false);send(win,'up');assert.equal(count,0)
  send(root,'down');await new Promise(r=>setTimeout(r,620));send(win,'up');assert.equal(count,1)
})

test('R14 結尾失溫不失敗，重入結算只發一次獎',async()=>{
  const g=fieldGame();await startRelay(g)
  const m=g.mission
  m.T.mods=['cold'];m.n=2;g.grab(g.pups[2]);m.go('return');m.onAct()
  assert.equal(S.run.cp,99)
  g.warmth=.00001;g.step(.05);assert.equal(g.state,'play')
  g.camera(4);assert.equal(g.state,'end')
  g.den.results(m.T,m.stat);load()
  assert.equal(S.nights,1);assert.equal(S.meat,8);assert.equal(S.pack[0].trips,1)
})
test('R14 按住放棄時另一指換頁，舊按鈕不得清掉行程',async()=>{
  const g=fieldGame();await startRelay(g);g.den.home()
  const {root,send}=g.touch,b=root.querySelector('[data-hold=drop]')
  b.isConnected=true;root.closest=k=>k==='[data-hold]'?b:null
  send(root,'down');assert.ok(b.classList.contains('on'))
  root.querySelector('[data-go=wild]').dispatchEvent(new Event('click'))
  b.isConnected=false
  await new Promise(r=>setTimeout(r,620));load()
  assert.equal(S.run?.T.story,11)
})
test('R16-2 第七輪單人舊檔，先確認救過誰，保留下一隻與原出勤者',async()=>{
  const g=fieldGame();S.pack.push({...S.pack[3],id:'third',name:'雪'})
  S.pack.slice(3).forEach(m=>m.stage=1);S.party=['chestnut'];await startRelay(g)
  delete S.run.pups;S.run.cp=1;save()
  const next=fieldGame(true);next.den.home()
  next.hud.root.querySelector('[data-k=cont]').dispatchEvent(new Event('click'))
  const option=next.hud.root.querySelector('[data-list=early]')
  assert.ok(option && next.hud.root.querySelector('.panel').innerHTML.includes('小栗'))
  assert.equal(S.run.pups,undefined)
  await clickTrip(next,'[data-list=early]')
  assert.equal(next.pups[1].name,'小霧');assert.ok(!next.pups[1].saved)
  load();assert.deepEqual(S.run.party,['chestnut']);assert.deepEqual(S.run.pups,['g2','fog','third'])
  await resumeRelay(fieldGame(true))
})
test('R14 第九輪單人出勤與自選續玩，巢穴換隊也不換幼狼',async()=>{
  for(const replay of [false,true]){
    const g=fieldGame();S.pack.push({...S.pack[3],id:'third',name:'雪'})
    S.pack.slice(3).forEach(m=>m.stage=1);S.party=['chestnut'];await startRelay(g)
    delete S.run.pups;S.run.cp=1
    if(replay){delete S.run.T.story;S.run.T.key='free-relay';S.party=['iron']}
    save();const next=fieldGame(true)
    if(replay)await resumeRelay(next)
    else {
      next.den.home()
      next.hud.root.querySelector('[data-k=cont]').dispatchEvent(new Event('click'))
      await clickTrip(next,'[data-list=later]')
    }
    assert.deepEqual(next.pups.map(p=>p.name),['小霧','雪','芽芽'])
    assert.equal(next.pups[0].saved,true)
  }
})
for(const mode of ['close','missing','reject'])test('R16-'+(mode==='close'?1:3)+' 等鎖關頁或無法加鎖後重開 '+mode,async()=>{
  const src=readFileSync(new URL('../src/core/save.ts',import.meta.url),'utf8')
  const page=i=>import('data:text/javascript,'+encodeURIComponent(stripTypeScriptTypes(src,{mode:'transform'}))+'#'+mode+i)
  const orig=localStorage, listen=globalThis.addEventListener, store=new Map(), queue=[], real='wolf-winter.v2'
  const locks=Object.getOwnPropertyDescriptor(navigator,'locks')
  const setLock=value=>Object.defineProperty(navigator,'locks',{configurable:true,value})
  try {
    globalThis.localStorage={get length(){return store.size},key:i=>[...store.keys()][i],getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
    const queued={request:async(k,fn)=>{queue.push(fn)}}
    setLock(mode==='close'?queued:mode==='missing'?undefined:{request:async()=>{throw Error('denied')}})
    globalThis.addEventListener=EventTarget.prototype.addEventListener.bind(new EventTarget())
    const a=await page(1),old=await page(4);a.load();old.load();a.S.m=11;a.save();a.S.m=12;a.save()
    old.S.m=10;old.save()
    assert.ok(old.stale(),'舊頁不能把同一基準的較晚操作當作新進度')
    await Promise.resolve()
    assert.equal(store.has(real),false)
    queue.length=0 // 原頁已關，舊 callback 不會再跑
    setLock(queued)
    const b=await page(2);b.load()
    assert.equal(b.S.m,12);assert.equal(store.has(real),false)
    for(const f of queue.splice(0))f()
    assert.equal(JSON.parse(store.get(real)).m,12)
    b.S.m=13;b.save();queue.length=0
    const newer=JSON.stringify({...b.S,m:14});store.set(real,newer)
    const c=await page(3);c.load();for(const f of queue)f()
    assert.equal(c.S.m,14);assert.equal(store.get(real),newer)
  } finally {globalThis.addEventListener=listen;globalThis.localStorage=orig;if(locks)Object.defineProperty(navigator,'locks',locks);else delete navigator.locks}
})
test('R14 兩頁同時請求寫入，鎖內重讀並攔住舊頁，切測試頁丟棄待寫項目',async()=>{
  const path='../src/core/save.ts', src=readFileSync(new URL(path,import.meta.url),'utf8')
  const page=i=>import('data:text/javascript,'+encodeURIComponent(stripTypeScriptTypes(src,{mode:'transform'}))+'#'+i)
  const orig=localStorage, store=new Map(), queue=[]
  const locks=Object.getOwnPropertyDescriptor(navigator,'locks')
  try {
    globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
    Object.defineProperty(navigator,'locks',{configurable:true,value:{request:async(k,fn)=>{queue.push([k,fn])}}})
    const [a,b]=await Promise.all([page(1),page(2)])
    a.load();b.load();a.S.m=12;b.S.m=10;a.save();b.save()
    assert.equal(queue.length,2);assert.equal(queue[0][0],queue[1][0])
    for(const [,f] of queue.splice(0))f()
    assert.equal(JSON.parse(store.get(a.saveKey())).m,12);assert.ok(b.stale())
    a.S.m=13;a.save();a.sandbox();for(const [,f] of queue)f()
    assert.equal(JSON.parse(store.get('wolf-winter.v2')).m,12)
  } finally {globalThis.localStorage=orig;if(locks)Object.defineProperty(navigator,'locks',locks);else delete navigator.locks}
})
test('群令點選、拖曳、滑離、錯指、過場與入口暫停取消',()=>{
  const g=fieldGame(), {root,buttons,orders,send}=g.touch, cmd=buttons[4], flank=orders[0], I=g.input, pause=portal(g)
  send(cmd,'down');send(cmd,'up');assert.ok(root.classList.contains('cmdopen'))
  send(flank,'up');assert.equal(I.takeOrder(),null)
  send(flank,'down');send(flank,'up',104,290,2);assert.equal(I.takeOrder(),null)
  send(flank,'up');assert.equal(I.takeOrder(),'flank');assert.ok(!root.classList.contains('cmdopen'))
  send(cmd,'down');send(cmd,'up',104,226);assert.equal(I.takeOrder(),'drive')
  send(cmd,'down');send(cmd,'cancel',104,226);assert.equal(I.takeOrder(),null)
  g.hud.coax('flank')
  for(const cancel of [()=>I.calm(),()=>I.reset(),()=>send(flank,'cancel'),()=>send(flank,'up',180,290),()=>{pause(true);pause(false)}]){
    send(flank,'down');cancel();send(flank,'up');assert.equal(I.takeOrder(),null)
  }
  send(flank,'down');send(flank,'up');assert.equal(I.takeOrder(),'flank')
})
for(const kind of ['move','stop','left','right'])test('搖桿放開、取消、重設與接回時，示範跟著移動 '+kind,()=>{
  const g=fieldGame(), {root,canvas,send}=g.touch
  g.mission=trip(g,make('free','cub',7));g.hud.hand(kind,true)
  const left=()=>{g.hud.coax(g.coach.tick(.05,null));return root.querySelector('.hand').style.left}
  assert.equal(left(),'104px')
  for(const end of ['up','cancel']){
    send(canvas,'down',165,215);assert.equal(left(),'165px')
    g.input.reset();assert.equal(left(),'104px');g.input.back();assert.equal(left(),'165px')
    send(canvas,end);assert.equal(left(),'104px')
  }
})
test('正式 dist 從實際入口跳關後，寫入、清除只動測試檔，uncap 不限格數',async()=>{
  const {readdirSync}=await import('node:fs'), dir=new URL('../dist/assets/',import.meta.url)
  const files=readdirSync(dir), real='wolf-winter.v2', oldStorage=globalThis.localStorage
  const store=new Map()
  globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
  location.search='?uncap=1';location.reload=noop
  Object.assign(document,{createElement:()=>Object.assign(element(),{relList:{supports:()=>true}}),
    getElementById:()=>element(),querySelector:()=>null,getElementsByTagName:()=>[],head:{appendChild:noop}})
  try {
    const {Game:Built}=await import(new URL(files.find(f=>/^game-.*\.js$/.test(f)),dir))
    const saves=await Promise.all(files.filter(f=>/^save-.*\.js$/.test(f)).map(f=>import(new URL(f,dir))))
    const data=saves.find(s=>s.saveKey)
    data.S.m=4; data.save()
    const before=store.get(real), rev=store.get(real+'.rev')
    assert.equal(JSON.parse(before).m,4)
    // 只代替需要畫布／WebGL 的開機，正式 main、getter、jump、checkpoint、wipe 照走。
    const denParts=await Promise.all(files.filter(f=>/^den-.*\.js$/.test(f)).map(f=>import(new URL(f,dir))))
    const BuiltDen=denParts.flatMap(p=>Object.values(p)).find(c=>c?.prototype?.story)
    Built.prototype.boot=async function(){this.raw=false;this.noRender=true;controls(this);this.den=new BuiltDen(this)}
    const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8')
    const entry=html.match(/<script type="module"[^>]*src="([^"]+)"/)[1]
    await import(new URL(entry,new URL('../dist/',import.meta.url)))
    for(let i=0;i<100 && !Object.hasOwn(window,'__game');i++) await new Promise(r=>setTimeout(r,5))
    assert.equal(data.saveKey(),real)
    const G=window.__game
    assert.equal(G.key(),'wolf-winter.lab')
    assert.equal(G.S,data.S)
    for(const key of ['den','m','done'])assert.ok(key in G.S)
    for(const key of ['onDebug','state','mission'])assert.ok(key in G.g)
    assert.ok('fake' in G.g.input)
    assert.equal(G.g.pace.free,true); G.g.pace.tick(100); assert.ok(G.g.pace.tick(101)>0)
    for(const f of [G.until,G.untilTrip,G.g.enterDen,G.g.den.story,G.g.input.reset]) assert.equal(typeof f,'function')
    await G.jump(0,99); assert.equal(G.g.state,'choose')
    G.g.checkpoint(2,9); G.S.den=true; G.save()
    assert.equal(JSON.parse(store.get(G.key())).m,9)
    G.wipe(); assert.equal(store.has(G.key()),false)
    assert.equal(store.get(real),before); assert.equal(store.get(real+'.rev'),rev)
  } finally { globalThis.localStorage=oldStorage;location.search='';delete window.__game }
})

test('遇險頭像沒變時不改 DOM，換場不留舊頭像', async () => {
  const {HUD}=await import('../src/ui/hud.ts')
  let updates=0, html
  const h=Object.assign(Object.create(HUD.prototype),{shownMates:[],sos:{},q:()=>({set innerHTML(v){updates++;html=v}})})
  const p={name:'細雪',color:'#fff',sta:1,hurt:true,here:true}
  for(let i=0;i<120;i++) h.pack([p])
  assert.equal(updates,1); assert.ok(html.includes('hurtm'))
  p.sta=.4; h.pack([p]); assert.equal(updates,2)
  h.calm(); assert.equal(updates,3); assert.equal(html,'')
})
test('R9-8 擋風要頭狼親自靠近，幼狼自己走近、同伴或樹林遮蔽不算',async()=>{
  const {Pup}=await import('../src/game/young.ts')
  for(const mode of ['away','mate','trees','pup','approach']){
    const g=fieldGame(), m=g.mission=new MISSIONS[2](g)
    g.gust=1; g.player.place(-60,0,0); m.go('walk')
    const pup=new Pup(g.env,'栗','pup',.6); g.pups=[pup]; pup.place(-60,3,0)
    const adults=[g.player], mind={leader:g.player,adults,gust:1,crumbs:[],slot:0,calm:false}
    pup.think(.05,mind); assert.ok(!pup.safe)
    g.input.mag=.65; g.input.my=mode==='away'?-1:1
    m.tick(.05); g.stuck(.05); assert.equal(g.coach.key,'shield')
    if(mode==='away') g.player.pos.z=-.2
    if(mode==='mate') adults.push({pos:pup.pos})
    if(mode==='trees') g.stage.forest.shelter=()=>1
    if(mode==='pup'||mode==='away') pup.pos.z=2.2
    if(mode==='approach') {
      const {canvas,send}=g.touch
      send(canvas,'down');send(canvas,'move',104,250)
      for(let i=0;i<9;i++){g.control(.05);g.player.update(.05)}
      assert.ok(g.player.pos.z>.4)
    }
    pup.think(.05,mind); assert.ok(pup.safe); m.tick(.05)
    assert.equal(S.hands.shield||0,mode==='approach'?1:0,mode)
  }
})
test('巡守打鬥指向最近敵狼，背對時先轉向，非戰鬥時清空目標', () => {
  const g=game(), m=g.mission=trip(g,{type:'patrol',mods:[]})
  const r={pos:{x:3,z:0},think:noop}
  g.rivals=[{pos:{x:8,z:0},think:noop},r]; g.hud.bear=noop
  m.go('fight'); g.player.yaw=-Math.PI/2; m.tick(.05)
  assert.equal(m.lead(),r.pos); assert.equal(g.hud.asks,'move')
  g.player.yaw=Math.PI/2; m.tick(.05)
  assert.equal(g.hud.asks,'pounce')
  const old=m.prey(); assert.equal(old.length,2)
  m.go('won'); assert.equal(m.prey(),old); assert.equal(old.length,0)
})


test('舊每日成績另存，同一天不同任務不合併星星或高分', async () => {
  const {make,stat0}=await import('../src/game/daily.ts')
  const g=game(), den=new Den(g), key='2026-12-27', T=make(key,'hare',7)
  globalThis.requestAnimationFrame=noop
  g.hud.tags=g.hud.later=noop
  g.hud.panel=()=>({querySelector:()=>({addEventListener:noop})})
  const before={p:99999,s:15}
  S.days[key]={...before}; T.goals=['done','fast','noHurt']
  const stat={...stat0(),t:1000,hurt:2}
  const settle=s=>{S.run={T,party:[],cp:99,stat:s,prep:''};den.results(T,s)}
  settle(stat); load()
  assert.deepEqual(S.days['old-'+key],before)
  assert.equal(S.days[key].k,'hare'); assert.equal(S.days[key].s,1)
  S.days[key]={...before,k:'elk'}; settle(stat); load()
  assert.equal(S.days[key].s,1); assert.ok(S.days[key].p<before.p)
  settle(stat0()); assert.equal(S.days[key].s,7)
})
test('曾包抄過，這次仍提示包抄時不能誤學驅趕',()=>{
  const {g,m}=elk()
  g.command('flank'); assert.equal(S.hands.flank,1)
  g.lastOrder=null;g.herd.state='calm';m.tick(.05)
  assert.equal(g.hud.asks,'flank')
  g.command('drive');assert.ok(!S.hands.drive)
  m.tick(.05);m.tick(.05);assert.equal(g.hud.asks,'drive')
})
test('R14 舊檔誤按群令不縮短三次正確操作的教學',async()=>{
  const {g,m}=elk(), {veteran}=await import('../src/core/save.ts')
  S.used.drive=8;S.hands=veteran(S);assert.ok(!S.hands.drive)
  for(let i=1;i<=3;i++){
    m.go('drive');g.herd.state='calm';g.lastOrder=null;m.tick(.05)
    assert.equal(g.hud.asks,'drive')
    g.command('drive')
    assert.equal(S.hands.drive,i)
    assert.equal(g.touch.orders[1].classList.contains('kn'),i===3)
  }
})
test('連按錯群令會重播，真的選對後才學會包抄和驅趕',()=>{
  const {g,m}=elk(), {orders,send}=g.touch
  let repeats=0;g.hud.rehand=()=>repeats++
  const order=i=>{send(orders[i],'down');send(orders[i],'up');g.control(.05);m.tick(.05);g.stuck(.05)}
  for(let i=0;i<3;i++) order(1)
  assert.ok(!S.used.drive);assert.ok(!orders[1].classList.contains("kn"));assert.equal(g.orders,3);assert.equal(repeats,1);assert.ok(!S.hands.drive && !S.hands.flank)
  order(0); assert.equal(S.hands.flank,1); assert.equal(m.step,'drive')
  m.tick(.05);g.stuck(.05);order(1);assert.equal(S.hands.drive,1)
})

test('R14 新章截圖指令從空白進度走完四站（不繪圖）',async()=>{
  const g=fieldGame(), shots=[]
  layoutButtons(g.touch);g.mapT=1e9;g.state='title'
  if(!forest){forest=new Forest(new THREE.Scene());await forest.scatter();forest.makeRocks()}
  g.stage.forest=forest
  assert.equal(S.m,0)
  const {saveKey,sandbox}=await import('../src/core/save.ts')
  const real=saveKey(),before=localStorage.getItem(real)
  assert.equal(real,'wolf-winter.v2')
  sandbox()
  const G={g,S,key:saveKey,sim:(sec,dt)=>{for(let t=0;t<sec;t+=dt)g.step(dt)}}
  const advance=ms=>{for(let t=0;t<ms;t+=50)frame(g)}
  const later=(fn,ms)=>setImmediate(()=>{advance(ms);fn()})
  const steps=JSON.parse(readFileSync(new URL('newlevel2_steps.json',import.meta.url),'utf8'))
  for(const [op,arg] of steps.do){
    if(op==='js')await new Function('window','setTimeout','return '+arg)({__game:G},later)
    else if(op==='wait')advance(arg)
    else if(op==='shot')shots.push([arg,g.state==='end'?'end':g.mission.feat])
    else assert.fail(op)
  }
  assert.equal(localStorage.getItem(real),before)
  assert.deepEqual(shots,[['進關教學',0],['遊玩中段',3],['快完成',5],['結算','end']])
})
