// Node 24，使用遊戲本身的狀態機，無畫布、音訊、瀏覽器或實際儲存空間。
import { registerHooks, stripTypeScriptTypes } from 'node:module'
import { readFileSync } from 'node:fs'
import { test as registerTest } from 'node:test'
// 直接執行照常註冊所有測試。novice 只共用同一組無畫布替身。
const test = import.meta.url.endsWith('?fixture') ? ()=>{} : registerTest
export { fieldGame, layoutButtons, frame, valleyHome, S, VIEW, Forest, THREE, mem, noop }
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
  assert.equal(next,m+1); assert.equal(S.den,m===2)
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
try { await Promise.all(['wolf','pup','musk','stag','deer','hare','bear'].map(loadSpecies)) } finally { globalThis.fetch = originalFetch }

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
    remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);this.parent=null},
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
    terrain:{uIce:{uHoles:{},uCrack:{value:new THREE.Vector4()}}},spring:{burst:noop,season:(...v)=>U.uThaw.value.set(...v),flow:noop,hawk:{flush:noop},bugs:{flush:noop}},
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
    for(const f of [G.crossing,G.raven,G.roundup,G.slope,G.until,G.untilTrip,G.g.enterDen,G.g.den.story,G.g.input.reset]) assert.equal(typeof f,'function')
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
  g.hud.show=g.hud.cine=g.hud.say=g.hud.tags=g.hud.later=noop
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
  layoutButtons(g.touch)
  g.connect();g.mapT=1e9;g.state='title'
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

// 確實走過首頁與搶先按播放的暖身。只替換畫布和 GPU，保留動物、腳印、氣味與 HUD 的呼叫。
async function warmHome(g) {
  const ctx=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]??noop})
  const make=document.createElement
  document.createElement=tag=>Object.assign(make(tag),{getContext:()=>ctx})
  Object.assign(g.hud.mini,{width:184,getContext:()=>ctx})
  Object.assign(g.stage,{frustum:new THREE.Frustum(),prep:noop,render:noop})
  g.wild.prime=g.wild.sleep=g.stage.spring.prime=noop
  g.shots={take:()=>false}
  g.cook=async()=>{}
  try {await g.primePlay()} finally {document.createElement=make}
}
async function valleyRun(resume = false, guided = false) {
  const g = fieldGame(resume)
  if(guided){
    g.env.iceAt=()=>true
    g.touch.root.querySelector('.fam').replaceChildren=function(){this.innerHTML=''}
    globalThis.requestAnimationFrame=f=>f()
    try {
      const primed=g.hud.prime()
      g.connect()
      await primed
      g.title()
      await warmHome(g)
    } finally {globalThis.requestAnimationFrame=noop}
  }
  layoutButtons(g.touch)
  if (!resume) {
    S.m = 12; S.den = S.done = true; S.best.chorus = 1234
    save()
    const key=(await import('../src/core/save.ts')).saveKey()
    const old = JSON.parse(mem.get(key))
    delete old.peaks
    mem.set(key,JSON.stringify(old))
    S.peaks=7
    load()
    assert.equal(S.m,12);assert.equal(S.peaks,0)
  }
  g.state='title';g.titlePanel()
  if(!resume)assert.match(g.hud.root.querySelector('.panel').innerHTML,/雪崩谷/)
  if(guided&&!S.run)assert.match(g.hud.root.querySelector('.panel').innerHTML,S.m>=17?/新家/:/渡鴉帶路/)
  const enter=g.play, frames=[], jobs=[]
  let wait
  g.play=()=>wait=enter.call(g)
  globalThis.requestAnimationFrame=f=>frames.push(f);g.hud.later=f=>jobs.push(f)
  try {
    g.hud.root.querySelector('[data-k=go]').dispatchEvent(new Event('click'))
    frames.shift()();jobs.shift()();assert.ok(wait)
  } finally {globalThis.requestAnimationFrame=noop;g.hud.later=noop;g.play=enter}
  await wait
  if(guided&&S.run)await warmHome(g)
  if(S.run){assert.equal(g.state,'play');assert.equal(g.mission.T,S.run.T)}
  else assert.equal(g.state,'den') // 結尾檢查點直接進結算
  return g
}
async function valleyHome(g) {
  const enter = g.enterDen
  let wait
  g.enterDen = () => wait = enter.call(g)
  g.hud.root.querySelector('[data-k=ok]').dispatchEvent(new Event('click'))
  assert.ok(wait)
  await wait
  g.enterDen = enter
  assert.equal(g.state,'den')
  assert.ok(!g.hud.root.classList.contains('descent'))
  assert.equal(g.player.rig.glide,0)
}
for (const [w,h] of [[522,320],[915,412]]) test('R18 舊檔首頁→滑雪教學→追雪救援續玩→回巢→每日 '+w, async()=>{
  const size = [innerWidth,innerHeight,VIEW.w,VIEW.h]
  try {
    globalThis.innerWidth=VIEW.w=w;globalThis.innerHeight=VIEW.h=h
    let g=await valleyRun(), restored=false
    const D=await import('../src/game/daily.ts'), { open }=await import('../src/game/clan.ts')
    for (const chapter of [13,14,'day']) {
      if(chapter===14)await clickTrip(g,'[data-go=story]')
      if(chapter==='day'){
        const dates=Array.from({length:21},(_,i)=>D.keyOf(D.dayNo(D.dayKey())+i))
        assert.ok(dates.some(d=>D.daily(d,open()).type==='ski'))
        S.days[D.dayKey()]={k:'ski',p:500,s:1}
        g.den.home()
        await clickTrip(g,'[data-go=day]');assert.equal(g.mission.T.type,'ski')
        assert.equal(g.hud.asks,'slide');assert.match(g.mission.T.key,/^\d/)
      } else assert.equal(g.mission.T.story,chapter)
      let release,steering,turn=0,delay=0
      for(let i=0;i<6500 && g.state==='play';i++){
        frame(g)
        const hand=g.hud.root.querySelector('.hand')
        const action=/\bon h-(\w+)/.exec(hand.className)?.[1]
        const x=parseFloat(hand.style.left), y=parseFloat(hand.style.top)
        if(action!=='move' && steering){steering();steering=null;turn=0}
        if(action==='move'){
          const dir=Math.sign(+hand.style['--ux'])
          if(dir!==turn){
            steering?.();steering=touchAt(g.touch,'stick',x,y,1)
            g.touch.send(g.touch.canvas,'move',x+dir*36,y,1);turn=dir
          }
        }else if(action==='slide' && !release) release=touchAt(g.touch,'pounce',x,y,2)
        else if(action==='lift' && release){
          if(++delay>=8){release();release=null;delay=0}
        } else if(action==='pounce' && !release)touchAt(g.touch,'pounce',x,y,2)()
        if(g.carrying && !restored){
          g.background(true,true);const at=g.mission.at;g.step(.05);assert.equal(g.mission.at,at)
          g=await valleyRun(true);assert.ok(g.carrying);assert.equal(g.mission.at,at)
          restored=true;release=steering=null
        }
      }
      assert.equal(g.state,'end',JSON.stringify([g.mission.feat,g.hud.asks,g.mission.at]))
      assert.ok(g.mission.stat.t>=(chapter===14?120:60) && g.mission.stat.t<(chapter===14?300:180),String(g.mission.stat.t))
      assert.ok(g.mission.stat.nice>2)
      assert.ok(S.hands.slopeSlide && S.hands.slopeTurn && S.hands.slopeJump)
      assert.equal(S.m,chapter==='day'?14:chapter);assert.equal(S.run,null)
      if(chapter==='day'){
        const d=S.days[g.mission.T.key]
        assert.equal(d.k,'ski');assert.ok(d.p>500);assert.equal(d.s,score(g.mission.T,g.mission.stat).bits)
      }
      assert.ok(S.best[g.mission.T.type]);assert.equal(S.best.chorus,1234)
      await valleyHome(g)
    }
    assert.ok(restored && S.hands.slopeCarry && S.peaks>=2)
  } finally { [globalThis.innerWidth,globalThis.innerHeight,VIEW.w,VIEW.h]=size }
})
test('R18 不碰、短按、取消都不算學會，久等有出口',async()=>{
  const g=await valleyRun(),b=g.touch.buttons[0],I=g.input
  g.touch.send(b,'down');frame(g);g.touch.send(b,'up')
  for(let i=0;i<400;i++)frame(g)
  assert.ok(!S.hands.slopeSlide);assert.equal(g.mission.feat,0)
  g.touch.send(b,'down')
  for(let i=0;i<100;i++)frame(g)
  g.touch.send(b,'cancel');frame(g)
  assert.ok(!I.pawDown && !S.hands.slopeTurn && !S.hands.slopeJump)
  for(let i=0;i<1400 && !g.mission.feat;i++)frame(g)
  assert.equal(g.mission.feat,1);assert.ok(!S.hands.slopeTurn)
  g.touch.send(b,'down')
  for(let i=0;i<200 && g.hud.asks!=='lift';i++)frame(g)
  assert.equal(g.hud.asks,'lift')
  g.background(true,true);g.background(false,true);frame(g)
  assert.ok(!g.mission.landing && !S.hands.slopeJump)
})

test('R20 不限幀率，錯過第一個彎停住後仍能自己起步過門',async()=>{
  const g=await valleyRun(), m=g.mission, {buttons,send,canvas}=g.touch
  send(buttons[0],'down',780,330,2)
  for(let i=0;i<100;i++)g.step(.05)
  assert.equal(m.distance,3)
  assert.equal(g.hud.asks,'move')
  send(canvas,'down',100,260,1);send(canvas,'move',136,260,1)
  for(let i=0;i<480&&!m.feat;i++){
    g.step(1/240)
    if(g.hud.asks!=='move')send(canvas,'up',136,260,1)
  }
  assert.equal(m.feat,1)
  assert.equal(S.hands.slopeTurn,1)
})

test('R20 已起跳切背景重開，接回原來的高度、時間與落地評分',async()=>{
  const g=fieldGame()
  S.den=S.done=true; S.m=14
  await g.trip(make('free-rush','rush',1414),25)
  const m=g.mission, b=g.touch.buttons[0]
  g.touch.send(b,'down')
  for(let i=0;i<200&&m.distance>10;i++)g.step(.05)
  g.touch.send(b,'up')
  for(let i=0;i<19;i++)g.step(.05)
  assert.ok(m.air>3 && m.landing && m.good && !S.hands.slopeJump)
  g.background(true)
  const q=await valleyRun(true)
  assert.equal(q.mission.at,m.at)
  assert.equal(q.mission.air,m.air)
  assert.equal(q.mission.stat.t,m.stat.t)
  assert.ok(q.carrying && !S.hands.slopeJump)
  for(let i=0;i<80&&q.mission.step!=='over';i++)q.step(.05)
  assert.equal(S.run.cp,99)
  assert.equal(S.hands.slopeJump,1)
  assert.equal(S.run.stat.nice,1)
  const r=await valleyRun(true)
  assert.equal(S.run,null)
  assert.equal(S.nights,1)
  assert.equal(S.peaks,3)
  r.den.results(m.T,m.stat)
  assert.equal(S.nights,1)
})

test('R20 暫停切背景後短按不能沿用蓄力，重來再按夠久才跳',async()=>{
  const g=fieldGame(), {send,buttons,root}=g.touch, b=buttons[0]
  S.den=S.done=true;S.m=14
  await g.trip(make('free-ski','ski',1313),1)
  send(b,'down')
  for(let i=0;i<220&&g.hud.asks!=='lift';i++)g.step(.05)
  assert.equal(g.hud.asks,'lift')
  g.pause();g.background(true);g.background(false)
  assert.equal(g.state,'pause')
  g.resume()
  send(b,'down');g.step(.05);send(b,'up');g.step(.05)
  assert.equal(g.mission.landing,0)
  g.pause()
  const trip=g.trip, at=g.mission.at
  let wait
  g.trip=(...a)=>wait=trip.apply(g,a)
  root.querySelector('[data-k=re]').dispatchEvent(new Event('click'))
  assert.equal(wait,undefined)
  root.querySelector('[data-k=yes]').dispatchEvent(new Event('click'))
  assert.ok(wait); await wait
  assert.equal(g.mission.at,at)
  send(b,'down')
  for(let i=0;i<10;i++)g.step(.05)
  send(b,'up');g.step(.05)
  assert.ok(g.mission.landing && !S.hands.slopeJump)
})

test('R20 滑到小狼旁仍推反方向，卡住會帶過但不算學會叼起',async()=>{
  const g=fieldGame(), {send,buttons,canvas}=g.touch
  await g.trip(make('free-rush','rush',1414),8)
  const m=g.mission
  send(buttons[0],'down');send(canvas,'down',100,230,2)
  send(canvas,'move',100-Math.sign(m.gate.x)*36,230,2)
  for(let i=0;i<1800&&!g.carrying;i++)g.step(.05)
  assert.ok(g.carrying && !S.hands.slopeCarry)
})

test('R20 救援還沒放開滑行鍵時，第二指不能代替先放再叼',async()=>{
  const g=fieldGame(), {send,buttons,canvas}=g.touch, b=buttons[0]
  await g.trip(make('free-rush','rush',1414),8)
  send(b,'down');send(canvas,'down',100,230,2)
  send(canvas,'move',100+Math.sign(g.mission.gate.x)*36,230,2)
  for(let i=0;i<200&&!g.mission.picking;i++){
    g.step(.05)
    if(Math.abs(g.mission.x-g.mission.gate.x)<1)send(canvas,'up',100,230,2)
  }
  assert.ok(g.mission.picking && g.hud.asks==='lift')
  send(b,'down',760,320,3);g.step(.05)
  assert.ok(!g.carrying && !S.hands.slopeCarry)
  send(b,'up',760,320,3);send(b,'up');g.step(.05)
  assert.equal(g.hud.asks,'pounce')
  send(b,'down');g.step(.05)
  assert.ok(g.carrying && S.hands.slopeCarry)
})

test('R18 亮鍵時一直按錯也有出口，未學會的拍子不記功', async()=>{
  const g=await chorusWorld(),m=g.mission
  for(let i=0;i<1650 && !m.feat;i++){
    if(g.hud.asks==='howl')g.input.pressed.add('pounce')
    g.step(.05)
  }
  assert.equal(m.feat,1)
  assert.ok(!S.hands.echoHowl && !S.hands.echoJump)
})
test('R18 尋蹤中途切到背景再開，經過時間和失去的限時星仍保留',async()=>{
  const g=fieldGame()
  await startRelay(g)
  g.mission.stat.t=g.mission.T.par+5
  g.background(true,true)
  const q=fieldGame(true)
  await resumeRelay(q)
  assert.equal(q.mission.stat.t,275)
  assert.equal(score(q.mission.T,q.mission.stat).bits & 2,0)
})

for(const file of ['newlevel3_steps.json','phone_add_prev.json','newlevel4_steps.json','phone_add.json','newlevel5_steps.json','newlevel6_steps.json']) test('R18 不繪圖走完量測腳本 '+file,async()=>{
  const g=fieldGame(),shots=[]
  layoutButtons(g.touch)
  g.connect()
  g.state='title'
  const {saveKey,sandbox}=await import('../src/core/save.ts')
  const before=localStorage.getItem('wolf-winter.v2')
  sandbox()
  assert.equal(saveKey(),'wolf-winter.lab')
  g.env.iceAt=()=>true
  const G={g,S,key:saveKey,crossing:(...args)=>g.crossingScene(...args),raven:point=>g.ravenScene(point),roundup:(...args)=>g.roundupScene(...args),slope:(...args)=>g.slopeScene(...args),sim:(sec,dt)=>{for(let t=0;t<sec;t+=dt)g.step(dt)}}
  if(file==='newlevel3_steps.json')G.slope=async(...args)=>{
    await g.slopeScene(...args)
    const {Valley}=await import('../src/render/valley.ts')
    const m=g.mission
    m.world=new Valley(await valleyStage(),m.gates,m.T.seed,m.rush)
    m.world.wall?.mesh.geometry.applyMatrix4(new THREE.Matrix4().makeShear(0,0,0,0,0,.245))
  }
  const style=g.hud.root.querySelector('.hand').style
  style.getPropertyValue=k=>style[k]||''
  const win=g.touch.win
  class Key extends Event { constructor(type,options){super(type);this.key=options.key} }
  for(const [op,arg] of JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8')).do){
    if(op==='js')await new Function('window','dispatchEvent','KeyboardEvent','return '+arg)({__game:G},win.dispatchEvent.bind(win),Key)
    else if(op==='wait')for(let t=0;t<arg;t+=50){
      frame(g)
      const m=g.mission
      if(m.pan>0||m.landing&&m.gate.kind==='river'){
        const p=g.player.pos.clone(); p.y+=m.air+.4
        p.project(shotCamera(m))
        assert.ok(Math.abs(p.y)<.93&&Math.abs(p.x)<.85&&p.z<1,JSON.stringify([m.pan,m.air,p]))
      }
    }
    else if(op==='shot'){
      shots.push([arg,g.state,g.mission.step,g.mission.feat,g.mission.air,!!g.carrying,g.mission.pan])
      if(arg==='雪中救援')assert.ok(g.mission.picking)
      if(arg==='躍過冰河')assert.ok(g.mission.air>2,JSON.stringify(shots))
      if(arg==='回望雪崩'||arg==='雪崩救援')assert.ok(g.carrying,JSON.stringify(shots))
      if(file==='newlevel3_steps.json'&&arg!=='結算') checkShot(g.mission,arg)
      if(arg==='側風缺口')assert.ok(g.mission.posts.includes(-1))
      if(arg==='野牛奔雪')assert.ok(g.mission.step==='over'&&g.extra.length===16)
      if(arg==='全家嚎叫')assert.equal(g.player.rig.want.howl,1)
      if(arg==='盤旋')assert.ok(g.inCine&&g.mission.rise>.9)
      if(arg==='熊擋路')assert.ok(g.mission.index===7&&g.guide.action==='raven')
      if(arg==='追上渡鴉')assert.ok(g.player.speed>2)
      if(arg==='雪下的食物')assert.equal(g.guide.action,'dig')
      if(arg==='渡鴉落地')assert.equal(g.mission.flock.st.getX(0),0)
      if(arg==='全家團聚')assert.ok(g.mission.family.every(c=>c.rig.want.feed>.5))
      if(arg==='推倒枯木')assert.equal(g.mission.step,'falling')
      if(arg==='輕叼幼狼'||arg==='踏石過溪')assert.ok(g.carrying?.rig.dangling)
      if(arg==='穴口放下示範')assert.equal(g.guide.action,'drop')
      if(arg==='星河極光')assert.ok(g.inCine&&g.pups.every(p=>p.saved))
      if(arg==='結算'||arg==='融雪結算'||arg==='星河結算')assert.equal(g.state,'end')
    }
  }
  assert.equal(shots.length,({'phone_add_prev.json':9,'newlevel6_steps.json':16,'phone_add.json':3,'newlevel4_steps.json':8,'newlevel5_steps.json':12})[file]??9)
  assert.equal(localStorage.getItem('wolf-winter.v2'),before)
})
async function valleyStage(){
  const scene=new THREE.Scene(), old=new THREE.Mesh(), forest=new Forest(scene)
  scene.add(old)
  const tree=new THREE.InstancedMesh(new THREE.ConeGeometry(),new THREE.MeshLambertMaterial(),1)
  forest.mid.push(tree)
  forest.makeRocks()
  const {Logs}=await import('../src/render/spring.ts')
  const bark=new THREE.Texture(), logs=new Logs(scene,bark)
  return {scene,forest,cam:new THREE.PerspectiveCamera(),spring:{logs},sky:{sun:{target:{}}},snow:{},puffs:{emit:noop},old,tree,bark}
}
function shotCamera(m){
  const C={pos:new THREE.Vector3(),look:new THREE.Vector3()}
  m.camera(C)
  const camera=new THREE.PerspectiveCamera(C.fov,915/412,.12,3600)
  camera.position.copy(C.pos); camera.lookAt(C.look); camera.updateMatrixWorld()
  return camera
}
// 用截圖腳本當下的鏡頭投射光線。雪霧只計面片涵蓋範圍，不模擬 GPU 的湍流與透明度。
function checkShot(m,name){
  const v=m.world
  const camera=shotCamera(m), jump=name==='躍過冰河', over=name==='雪霧落定', back=name==='回望雪崩'
  const {surface,river}=v.strip, wall=v.wall?.mesh
  if(over||back)assert.ok(wall.visible&&v.wall.power.value>.95)
  if(name==='全家嚎叫')assert.ok(!wall.visible)
  v.group.updateMatrixWorld()
  const ray=new THREE.Raycaster(), ndc=new THREE.Vector2()
  let snow=0,water=0,ice=0,sky=0
  const targets=wall?.visible?[surface,river,wall]:[surface,river]
  const stride=jump||over||back?1:3
  for(let y=0;y<16;y+=stride)for(let x=0;x<25;x+=stride){
    ndc.set((x-12)/12.5,(y-7.5)/8*(m.step==='over'?.79:1))
    ray.setFromCamera(ndc,camera)
    const hit=ray.intersectObjects(targets,false)[0]
    if(!hit) {sky++;assert.ok(ndc.y>-.35,name+' 下緣露空 '+ndc.toArray())}
    else if(hit.object===wall)snow++
    else if(hit.object===river){if(hit.uv.x>.5)ice++;else water++}
  }
  const p=m.g.player.pos.clone();p.y+=m.air+.4;p.project(camera)
  if(stride===1)console.log(name,{snow,water,ice,sky,wolf:p.y})
  assert.ok(Math.abs(p.y)<(over?.75:.92)&&Math.abs(p.x)<.85&&p.z<1)
  if(jump){
    assert.ok(water>65&&ice>30)
    const offset=camera.position.clone().sub(m.g.player.pos)
    assert.ok(offset.z>2 && Math.abs(offset.x)>3 && offset.y-m.air<3)
    assert.ok(Math.abs(p.y)<.45)
  }
  else if(over||back)assert.ok(snow>=168)
  if(back){
    // 同一位置改為快被追上時的跟拍，腳邊要看得到雪，又不能擋住狼。
    const near=Object.assign(Object.create(m),{gap:4.1,pan:0})
    const close=shotCamera(near), saved=wall.position.clone()
    v.avalanche(m.at-near.gap,m.t,1);wall.updateMatrixWorld()
    const paw=m.g.player.pos.clone(), chest=paw.clone();chest.y+=.42
    ray.setFromCamera(chest.clone().project(close),close)
    assert.ok(!ray.intersectObject(wall).some(h=>h.distance<close.position.distanceTo(chest)))
    paw.z+=.75;paw.y+=.42;paw.project(close)
    assert.ok(Math.abs(paw.y)<.95)
    ray.setFromCamera(paw,close)
    assert.equal(ray.intersectObjects([surface,wall],false)[0]?.object,wall)
    wall.position.copy(saved)
  }
}
test('R18 雪谷網格可建可卸，保留共用的松林和舊地圖',async()=>{
  const {Valley,course}=await import('../src/render/valley.ts')
  const st=await valleyStage(),{old,tree,forest}=st
  let freed=0
  for(const obj of [tree,...forest.rockM])obj.geometry.addEventListener('dispose',()=>freed++)
  for(const rush of [false,true]){
    const v=new Valley(st,course(rush,1414),1414,rush)
    assert.equal(old.visible,false)
    v.avalanche(40,1,1)
    for(const obj of v.group.children){
      if(obj.isInstancedMesh)assert.ok(obj.count<=obj.instanceMatrix.count)
      const geo=obj.geometry
      geo.computeBoundingSphere()
      assert.ok(Number.isFinite(geo.boundingSphere.radius))
      if(geo.index)for(const i of geo.index.array)assert.ok(i<geo.attributes.position.count)
    }
    v.dispose()
    assert.ok(old.visible && !st.valley && !v.group.parent)
    assert.equal(freed,0)
  }
})

test('R21 雪崩共用雜訊，四層雪粉和碎屑只畫一批，不遮掉後方深度',async()=>{
  const {Valley,course}=await import('../src/render/valley.ts')
  const v=new Valley(await valleyStage(),course(true,1414),1414,true)
  const {material,geometry}=v.wall.mesh
  assert.ok(material.transparent && !material.depthWrite && material.depthTest && material.forceSinglePass)
  assert.ok(geometry.index.count<=64*6 && !geometry.groups.length)
  const {position,core}=geometry.attributes, layers=new Set(), kinds=new Set()
  for(let i=0;i<position.count;i+=4){
    kinds.add(core.getZ(i))
    if(!core.getZ(i))layers.add(position.getZ(i))
  }
  assert.ok(layers.size>=4 && kinds.size===3)
  const shader={...THREE.ShaderLib.basic,uniforms:{}}
  material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.uNoise,U.uNoise)
  assert.equal(shader.uniforms.uND,U.uND)
  assert.match(shader.fragmentShader,/diffuseColor\.a\*=/)
  v.dispose()
})

test('R21 落地後雪霧逐步變淡，嚎叫時已散盡',async()=>{
  const {Valley}=await import('../src/render/valley.ts')
  const g=fieldGame()
  await g.slopeScene(14,'howl')
  const m=g.mission, v=m.world=new Valley(await valleyStage(),m.gates,m.T.seed,true)
  const {mesh}=v.wall, samples=[]
  for(let i=1;i<=100;i++){
    frame(g)
    if(i%10===0)samples.push(mesh.visible?mesh.material.opacity:0)
  }
  assert.ok(samples[0]>.9 && samples[5]>.1 && samples[5]<.6 && samples[9]===0)
  assert.ok(samples.every((a,i)=>!i || a<=samples[i-1]))
  assert.ok(new Set(samples).size>=6)
  v.dispose()
})

test('R20 初滑、冰河各進出五次，物件、貼圖回到原狀，專用資源全數釋放',async()=>{
  const {Valley}=await import('../src/render/valley.ts')
  const st=await valleyStage(), g=fieldGame()
  S.den=S.done=true;S.m=14
  const collect=()=>{
    const objects=[], textures=new Set()
    st.scene.traverse(o=>{
      objects.push(o.uuid)
      if(o.material?.map)textures.add(o.material.map.uuid)
    })
    return {objects,textures}
  }
  const before=collect()
  let sharedFreed=0
  st.bark.addEventListener('dispose',()=>sharedFreed++)
  for(const type of ['ski','rush'])for(let i=0;i<5;i++){
    const T=make('free-'+type,type,1414+i)
    await g.trip(T)
    const v=g.mission.world=new Valley(st,g.mission.gates,T.seed,g.mission.rush)
    v.focus(600);v.avalanche(580,1,1,.05)
    const live=new Set()
    const track=o=>{live.add(o);o.addEventListener('dispose',()=>live.delete(o))}
    for(const o of v.group.children){
      if(o.isInstancedMesh)track(o)
      if(!v.shared.has(o)){track(o.geometry);track(o.material)}
    }
    assert.deepEqual(collect().textures,before.textures)
    if(v.wall)assert.ok(v.wall.mesh.geometry.index.count/3<=4352)
    g.pause()
    await g.enterDen()
    assert.equal(g.env.ground,height)
    assert.equal(live.size,0)
    assert.equal(sharedFreed,0)
    assert.deepEqual(collect(),before)
    g.hud.root.querySelector('[data-hold=drop]').dispatchEvent(new Event('held'))
    assert.ok(S.run)
    g.hud.root.querySelector('[data-k=yes]').dispatchEvent(new Event('click'))
    assert.equal(S.run,null)
  }
})

test('R19 兩條雪道沿用原圖、紋理比例與法線，冰壁接縫吻合，雪牆前緣貼地',async()=>{
  const {Valley,course,hill,bend}=await import('../src/render/valley.ts')
  const {ROCK_LAYERS,SNOW_GRAIN,RIVER_RIPPLE,SKY_REFLECTION}=await import('../src/render/terrain.ts')
  const {U}=await import('../src/render/shared.ts')
  const st=await valleyStage()
  for(const rush of [false,true]){
    const seed=rush?1414:1313, gates=course(rush,seed), v=new Valley(st,gates,seed,rush)
    const mats=new Map()
    for(const obj of v.group.children){
      const mat=obj.material, key=mat.customProgramCacheKey()
      if(mats.has(key)||mat===st.tree.material)continue
      const sh={...THREE.ShaderLib.lambert,uniforms:{}}
      mat.onBeforeCompile(sh)
      mats.set(key,sh.fragmentShader)
      for(const name of ['uNoise','uND']) {
        assert.ok(sh.uniforms[name].value.isTexture)
        assert.equal(sh.uniforms[name],U[name])
      }
      if(key==='valley-post'||key==='fallen-spruce')assert.equal(mat.map,st.bark)
      else assert.match(sh.fragmentShader,/texture(Lod|2D)\(uNoise/)
      if(key==='fallen-spruce'){
        const {position:p,uv}=obj.geometry.attributes
        const density=(uv.getY(16*17)-uv.getY(17))/(p.getX(16*17)-p.getX(17))
        assert.ok(Math.abs(density-2.6/5.4)<.001)
      }
    }
    for(const [key,pieces] of [['valley-banks',[ROCK_LAYERS,SNOW_GRAIN]],['valley-ice',[RIVER_RIPPLE,SKY_REFLECTION]],
      ['rock',['rkH(ru +']],['fallen-spruce',['texture2D(uND']],...(rush?[['valley-surge',['texture2D(uND']]]:[])]){
      for(const piece of pieces)assert.ok(mats.get(key).includes(piece),key)
    }
    const {surface,river}=v.strip, land=surface.geometry.attributes, ice=river.geometry.attributes
    const pt=new THREE.Vector3(), seams=new Set()
    for(let i=0;i<land.position.count;i++){
      pt.fromBufferAttribute(land.position,i)
      assert.ok(land.normal.getY(i)>0)
      if(gates.some(q=>q.width&&(-pt.z===q.at||-pt.z===q.at+q.width)))seams.add(pt.toArray().join())
    }
    for(let i=0;i<ice.position.count;i++){
      pt.fromBufferAttribute(ice.position,i)
      if(ice.uv.getX(i)===0)assert.ok(ice.normal.getY(i)>.98,JSON.stringify([i,pt,ice.normal.getY(i)]))
      if(ice.uv.getY(i)===1&&seams.delete(pt.toArray().join())){
        const near=gates.some(q=>q.width&&q.at===-pt.z)
        assert.ok((near?-1:1)*ice.normal.getZ(i)>.8,JSON.stringify([i,pt,near,ice.normal.getZ(i)]))
      }
    }
    assert.equal(seams.size,0)
    if(rush){
      const s=690,front=s-4.1
      v.avalanche(front,2,1)
      const wall=v.wall.mesh, p=wall.geometry.attributes.position
      let nose=Infinity
      for(let i=0;i<p.count;i++)if(Math.abs(bend(s)-wall.position.x-p.getX(i))<1&&p.getY(i)>0)
        nose=Math.min(nose,s-front+p.getZ(i))
      assert.ok(nose>0&&nose<.4)
      assert.equal(wall.position.y,hill(front))
      v.avalanche(front,6,0);assert.ok(!wall.visible)
    }
    v.dispose()
  }
})

test('R19 真狼骨架滑行降低、四掌撐開貼坡，兩邊轉向都壓低內肩',async()=>{
  const {Rig}=await import('../src/animal/rig.ts')
  const {slope}=await import('../src/render/valley.ts')
  const raw=readFileSync(new URL('../public/models/wolf.bin',import.meta.url))
  const wolf=JSON.parse(raw.subarray(4,4+raw.readUInt32LE()))
  wolf.bi=Object.fromEntries(wolf.bones.map((b,i)=>[b,i]))
  const r=new Rig(wolf), step=()=>{for(let i=0;i<60;i++)r.update(1/60,slope)}
  const joint=b=>new THREE.Vector3(...wolf.joints[b]).applyMatrix4(new THREE.Matrix4().fromArray(r.skel.boneMatrices,wolf.bi[b]*16))
  r.place(0,-460,Math.PI,slope);r.glide=1;step()
  const high=joint('pelvis').y
  r.want.crouch=1;step()
  assert.ok(high-joint('pelvis').y>.25)
  for(const b of ['toeL','toeR','ptoL','ptoR']){
    const p=joint(b)
    assert.ok(Math.abs(p.x)>.20&&Math.abs(p.y-slope(p.x,p.z)-.05)<.025,b)
  }
  for(const k of [-1,1]){
    r.yawRate=k;step()
    assert.ok((joint('scapL').y-joint('scapR').y)*k>.02)
    assert.ok(r.skel.boneMatrices.every(Number.isFinite))
  }
  r.skel.dispose()
})

test('R18 每日巡守第二站遇到孤狼，回巢續玩保留信任，加入後不會再招一次',async()=>{
  const g=fieldGame()
  S.den=S.done=true;S.m=12;S.land.pine=6
  await g.trip(make('2026-12-28','patrol',7),1)
  g.mission.next()
  assert.equal(g.mission.step,'lone')
  g.mission.trust=.65
  g.background(true,true)
  const q=fieldGame(true)
  q.den.home()
  await clickTrip(q,'[data-k=cont]')
  assert.equal(q.mission.step,'lone')
  assert.equal(q.mission.trust,.65)
  q.stalk=true;q.player.rig.want.crouch=1
  q.mission.lone.pos.copy(q.player.pos).addScalar(4)
  q.mission.trust=.999;q.mission.tick(.05)
  assert.equal(q.mission.step,'join')
  const r=fieldGame(true)
  r.den.home()
  await clickTrip(r,'[data-k=cont]')
  assert.equal(r.mission.step,'walk')
  assert.equal(S.pack.filter(m=>m.from==='lone').length,1)
})

test('R18 岩石近鄰與逐一比對一致，雪崩臨時障礙仍可碰撞',()=>{
  const f=new Forest(new THREE.Scene())
  f.makeRocks()
  const original=f.rocks
  const check=(x,z)=>{
    const p=new THREE.Vector3(x,height(x,z),z)
    return [f.collide(p,.65),p.x,p.z,f.sight(x,p.y,z,4,1,3,.1),f.avoid(x,z,.8,.6,6),f.shelter(x,z)]
  }
  const points=original.flatMap(k=>[[k.x+.33,k.z-.71],[k.x-3.5,k.z-2],[k.x+7,k.z+5]])
  assert.ok(points.length>30)
  const expected=points.map(([x,z])=>check(x,z))
  f.indexRocks()
  for(const [i,[x,z]] of points.entries()){
    assert.ok(f.nearby(x,z).length<original.length)
    assert.deepEqual(check(x,z),expected[i])
  }
  original.push({x:500,z:500,r:2})
  assert.ok(f.collide(new THREE.Vector3(500.1,0,500),.5))
})

async function roundupRun(resume=false){
  const g=fieldGame(resume)
  layoutButtons(g.touch)
  if(!resume){
    S.m=14;S.den=S.done=true;S.best.rush=1520;S.peaks=8;save()
    const k=(await import('../src/core/save.ts')).saveKey(), old=JSON.parse(mem.get(k))
    delete old.horns;delete old.hands.post
    mem.set(k,JSON.stringify(old));S.horns=6;load()
    assert.equal(S.horns,0);assert.equal(S.hands.post,undefined)
    assert.equal(S.best.rush,1520);assert.equal(S.peaks,8)
  }
  g.state='title';g.titlePanel()
  if(!resume)assert.match(g.hud.root.querySelector('.panel').innerHTML,/圍攏野牛/)
  let wait
  const enter=g.play
  g.play=()=>wait=enter.call(g)
  globalThis.requestAnimationFrame=f=>f();g.hud.later=f=>f()
  g.hud.root.querySelector('[data-k=go]').dispatchEvent(new Event('click'))
  assert.ok(wait)
  globalThis.requestAnimationFrame=noop;g.hud.later=noop;g.play=enter
  await wait
  assert.equal(g.state,'play');assert.equal(g.mission.T,S.run.T)
  // 無繪圖模式略過 ready() 的第一幀，續玩後也要先把相機放回山隘再檢查投影。
  g.stage.cam.aspect=VIEW.w/VIEW.h;g.stage.cam.updateProjectionMatrix()
  g.camera(0);g.stage.cam.updateMatrixWorld()
  return g
}
function postTouch(g,to,from=to,how='up'){
  const m=g.mission,send=g.touch.send,b=m.buttons[from],a=m.coords[from],p=m.coords[to]
  send(b,'down',a.x,a.y);send(b,'move',p.x,p.y);send(b,how,p.x,p.y)
}
for(const [w,h] of [[522,320],[915,412]])test('R23 舊檔首頁→指派隊友→山隘側風、重開、奔雪→回首頁 '+w,async()=>{
  const size=[innerWidth,innerHeight,VIEW.w,VIEW.h]
  try{
    globalThis.innerWidth=VIEW.w=w;globalThis.innerHeight=VIEW.h=h
    let g=await roundupRun()
    for(const chapter of [15,16]){
      if(chapter===16)await clickTrip(g,'[data-go=story]')
      assert.equal(g.mission.T.story,chapter)
      const m=g.mission
      assert.equal(g.extra.length,chapter===15?5:16)
      for(const a of m.coords){
        assert.ok(a.x>=28&&a.x<=w-28&&a.y>112&&a.y<=h-28)
        for(const b of m.coords)if(b!==a)assert.ok(Math.abs(a.x-b.x)>=56||Math.abs(a.y-b.y)>=56)
      }
      if(chapter===15){
        assert.equal(g.hud.asks,'post')
        const hand=m.hand.style,p=m.coords[m.missing]
        assert.ok(m.hand.classList.contains("dragGuide"))
        assert.equal(parseFloat(hand.left),p.x);assert.equal(parseFloat(hand.top),p.y)
        postTouch(g,2,0,'cancel');frame(g);assert.equal(m.at,0)
        const mate=g.mates[0].pos,q=g.proj(mate.x,mate.y+.5,mate.z)
        g.touch.send(m.board,'down',q.x,q.y)
        assert.equal(m.drag?.from,0)
        g.touch.send(m.buttons[0],'move',p.x,p.y)
        g.touch.send(m.buttons[0],'up',p.x,p.y)
        frame(g);assert.equal(S.hands.post,undefined)
        for(let i=0;i<40;i++)frame(g)
        assert.ok(S.hands.post&&m.x<0&&m.at>0)
      }
      let elapsed=0,resumed=false, gusts=0, delay=0
      for(;elapsed<6200&&g.state==='play';elapsed++){
        frame(g)
        const a=g.mission
        if(a.missing>=0&&a.step==='roundup'){
          if(++delay>=14){
            if(a.posts.includes(-1))gusts++
            const target=a.buttons.findIndex(b=>b.classList.contains('want'))
            assert.equal(target,a.missing)
            postTouch(g,target);delay=0
            if(chapter===16&&!resumed&&gusts){
              g.background(true,true);const snapshot=JSON.stringify(S.run.herd)
              frame(g);assert.equal(JSON.stringify(S.run.herd),snapshot)
              g=await roundupRun(true);resumed=true;assert.equal(JSON.stringify(S.run.herd),snapshot)
            }
          }
        }
        if(g.mission.step==='over'||g.mission.step==='roundup'){
          const p=g.player.pos.clone().project(g.stage.cam)
          assert.ok(Math.abs(p.x)<.94&&Math.abs(p.y)<.97&&p.z<1,JSON.stringify(p))
        }
      }
      assert.equal(g.state,'end')
      const s=g.mission.stat
      assert.ok(s.t>=(chapter===15?60:120)&&s.t<(chapter===15?180:300),JSON.stringify(s))
      assert.equal(score(g.mission.T,s).bits,7,JSON.stringify(s))
      if(chapter===16)assert.ok(resumed&&gusts===6)
      assert.equal(S.m,chapter);assert.equal(S.run,null);assert.equal(S.horns,chapter===15?3:6)
      console.log('R23',w,chapter,s.t.toFixed(1),'s',s.nice,'clean')
      await valleyHome(g);assert.equal(g.hud.root.querySelector('.stations'),null)
      assert.ok(g.hud.root.querySelector('[data-go=title]'))
    }
    const f=g.hud.root.querySelector('[data-go=title]')
    g.hud.fade=async()=>{};f.dispatchEvent(new Event('click'));await Promise.resolve()
    assert.equal(g.state,'title');assert.ok(g.hud.root.querySelector('[data-k=go]'))
  }finally{[globalThis.innerWidth,globalThis.innerHeight,VIEW.w,VIEW.h]=size}
})
test('R23 錯位、入口中斷與久等協助不算學會，協助不給滿星',async()=>{
  const g=await roundupRun(),m=g.mission,b=m.buttons[2],p=m.coords[2]
  g.touch.send(b,'down',p.x,p.y);g.background(true,true);g.background(false,true);g.touch.send(b,'up',p.x,p.y)
  assert.equal(m.missing,2)
  postTouch(g,1)
  for(let i=0;i<25;i++)postTouch(g,1)
  for(let i=0;i<1200;i++)frame(g)
  assert.equal(m.at,0);assert.ok(!S.hands.post);assert.equal(g.hud.asks,'post')
  for(let i=0;i<380;i++)frame(g)
  assert.ok(m.at>0&&!S.hands.post);assert.equal(score(m.T,m.stat).bits&4,0)
})
test('R23 雪盆材質、場景掛載與釋放不破壞原森林',async()=>{
  const {Pass,basin}=await import('../src/render/pass.ts')
  for(const storm of [false,true]){
    const st=await valleyStage(),end=storm?432:192
    st.trail={uni:{},update:noop}
    const n=st.scene.children.length,land=basin(end,storm),world=new Pass(st,end,storm,15,land)
    assert.equal(st.old.visible,false);assert.equal(st.valley,true)
    const shader={uniforms:{},...THREE.ShaderLib.lambert}
    world.bank.material.onBeforeCompile(shader)
    assert.match(shader.fragmentShader,/fissure/);assert.match(shader.fragmentShader,/uvTrack/)
    assert.ok(world.bank.geometry.attributes.normal.array.every(Number.isFinite))
    if(storm){
      const fog=U.uFog.value.z
      try{
        U.uFog.value.z=1
        world.draw([],0,land)
        const bank=world.bank.geometry
        const rocks=world.batches.filter(b=>b.mesh.visible&&b.mesh.castShadow)
        const saved=(bank.index.count-bank.drawRange.count)/3+rocks.reduce((n,b)=>n+b.mesh.count*(320-b.mesh.geometry.attributes.position.count/3),0)
        assert.ok(saved>24000,'山隘起點光是雪坡和岩石就要省下 2.4 萬面')
        U.uFog.value.z=0
        world.draw([],end,land)
        assert.equal(bank.drawRange.count,Infinity)
      }finally{U.uFog.value.z=fog}
    }
    let released=0;world.bank.geometry.addEventListener('dispose',()=>released++)
    world.dispose();assert.equal(st.scene.children.length,n);assert.ok(st.old.visible&&!st.valley);assert.equal(released,1)
  }
})

test('R23 每日七星承接舊檔，跨週補玩、重打與備份不扣星或重複點亮',async()=>{
  const {dayStars,dayNo,keyOf,daily}=await import('../src/game/daily.ts')
  const {open}=await import('../src/game/clan.ts')
  const g=fieldGame(),start=dayNo('2026-12-27')
  S.m=16;S.days={};S.den=true
  const schedule=Array.from({length:42},(_,i)=>daily(keyOf(start+i),open()))
  for(const k of ['musk','herding','pass','ski'])assert.ok(schedule.some(q=>q.type===k))
  assert.ok(schedule.every((q,i)=>!i||schedule[i-1].type!==q.type))
  const herd=schedule.find(q=>q.type==='herding')
  assert.equal(daily(herd.key,open(),{k:'musk'}).type,'musk')
  for(let i=1;i<=21;i++){
    const date=keyOf(start+i*3)
    S.days[date]={s:1,p:500}
    S.days['old-'+date]={s:7,p:1200}
    save();load()
    assert.equal(dayStars(S.days).reduce((a,b)=>a+b),i)
    S.days[date]={k:'hare',s:7,p:1200}
    assert.equal(dayStars(S.days).reduce((a,b)=>a+b),i)
    if(i%7===0){
      g.den.home()
      assert.equal(g.hud.root.querySelectorAll('.orbit .star'+i/7).length,7)
    }
  }
  assert.deepEqual(dayStars(S.days),Array(7).fill(3))
})

test('R27 十六章舊檔從首頁接渡鴉，暫停、重開與章末結算不丟進度',async()=>{
  const {saveKey}=await import('../src/core/save.ts')
  const {open}=await import('../src/game/clan.ts')
  fieldGame()
  S.m=16;S.den=S.done=true;S.best.pass=1535;S.horns=6;S.peaks=8
  S.days['2026-12-28']={k:'patrol',s:5,p:920}
  save()
  const old=JSON.parse(mem.get(saveKey()))
  delete old.hands
  mem.set(saveKey(),JSON.stringify(old))
  // 沿用雪谷的首頁替身，走 titlePanel 的 click、下一幀和延遲工作。
  const g=await valleyRun(true,true)
  assert.equal(g.mission.T.story,17)
  assert.ok(S.hands.look&&!S.hands.raven&&!open().includes('raven'))
  assert.equal(g.den.nextName(),'渡鴉帶路')
  assert.equal(g.guide.action,'raven')
  assert.ok(g.touch.root.querySelector('.hand').classList.contains('h-pounce'))
  const pause=portal(g)
  pause(true);g.guide.press(false);frame(g)
  assert.ok(!S.hands.raven&&g.mission.searching)
  pause(false);g.guide.press(false)
  for(let i=0;i<20;i++)frame(g)
  const st=g.mission.st
  pause(true)
  for(let i=0;i<80;i++)frame(g)
  assert.equal(g.mission.st,st)
  assert.equal(S.hands.raven,1)
  pause(false)
  const h=await valleyRun(true,true)
  assert.equal(h.mission.step,'followBird')
  assert.ok(!h.guide.action)
  await h.ravenScene('food')
  h.guide.press(false)
  assert.equal(S.run.cp,99)
  const result=await valleyRun(true,true)
  assert.equal(result.den.tab,'sum')
  assert.equal(S.m,17);assert.equal(S.run,null)
  assert.ok(open().includes('raven')&&S.best.raven>0)
  assert.deepEqual([S.best.pass,S.horns,S.peaks],[1535,6,8])
  assert.deepEqual(S.days,old.days)
  const meat=S.meat
  load();assert.equal(S.meat,meat);assert.equal(S.run,null)
})

test('R27 等十秒只代做一步，續玩仍等玩家，手動做對與借手分開',async()=>{
  const g=fieldGame()
  layoutButtons(g.touch);g.connect();g.env.iceAt=()=>true
  await g.ravenScene('start')
  const p=g.player.pos.clone()
  for(let i=0;i<195;i++)frame(g)
  assert.ok(g.mission.searching&&!S.hands.raven)
  for(let i=0;i<520;i++)frame(g)
  assert.equal(g.mission.step,'followBird')
  assert.ok(!S.hands.raven&&!S.hands.move&&p.equals(g.player.pos))
  g.save()
  const h=fieldGame(true)
  layoutButtons(h.touch);h.connect();h.env.iceAt=()=>true
  await h.play()
  for(let i=0;i<320;i++)frame(h)
  assert.ok(h.guide.awaitInput&&p.equals(h.player.pos))
  h.guide.tap(h.guide.marker.x,h.guide.marker.y)
  for(let i=0;i<600&&!h.mission.searching;i++)frame(h)
  assert.equal(h.guide.action,'raven')
  assert.ok(!S.hands.raven&&S.hands.move)
  h.guide.press(false);assert.equal(S.hands.raven,1)
  const mesh=h.mission.flock.mesh,disposed=[]
  for(const o of [mesh,mesh.geometry,mesh.material])o.addEventListener('dispose',()=>disposed.push(o))
  h.clear()
  assert.equal(mesh.parent,null);assert.equal(disposed.length,3)
  assert.equal(h.stage.look2,null)
})

test('R27 每日輪替保留原題，驚動熊和逾時各少一星',async()=>{
  const {daily,dayNo,keyOf,score,stat0,harder}=await import('../src/game/daily.ts')
  const {open}=await import('../src/game/clan.ts')
  const g=fieldGame()
  layoutButtons(g.touch);g.connect();g.env.iceAt=()=>true
  S.m=17;S.den=true
  const start=dayNo('2026-12-27')
  const days=Array.from({length:42},(_,i)=>daily(keyOf(start+i),open()))
  const T=days.find(t=>t.type==='raven')
  assert.ok(T&&days.some(t=>t.type==='patrol'))
  assert.equal(daily(T.key,open(),{k:'patrol'}).type,'patrol')
  assert.deepEqual(daily(T.key,open(),{k:'raven'}),T)
  assert.equal(score(T,stat0()).bits,7)
  assert.ok(harder(T).par<T.par)
  await g.trip(T,7)
  const m=g.mission
  g.guide.press(false)
  for(let i=0;i<60;i++)frame(g)
  g.player.place(m.bear.pos.x+5,m.bear.pos.z,0)
  frame(g)
  assert.equal(score(T,m.stat).bits,5)
  m.stat.t=T.par+1
  assert.equal(score(T,m.stat).bits,1)
  m.finale()
  for(let i=0;i<250;i++)frame(g)
  assert.equal(S.days[T.key].k,'raven')
  assert.equal(S.days[T.key].s,1)
})

test('R23 浮冰分區對照逐塊查詢，涵蓋河岸、沉沒、換列與邊緣',async()=>{
  const {Floes}=await import('../src/game/floes.ts')
  const g=fieldGame(), F=new Floes(g)
  F.draw=noop;F.open(12,23)
  for(let t=0;t<8;t++){
    F.list[t].dip=1;F.update(.05)
    for(const f of F.list)for(const margin of [-.02,0,.12,.5]){
      for(const dx of [-4,-.93*f.r*f.k,0,.93*f.r*f.k,4]){
        const x=f.x+dx,z=f.z
        const exact=F.list.find(p=>(p.x-x)**2+(p.z-z)**2<(p.r*p.k*.93+margin)**2&&p.y>-.12)
        assert.equal(F.at(x,z,margin),exact??null)
      }
    }
  }
  F.list=[];assert.equal(F.at(0,0),null)
})
test('R23 骨架直接寫入與 Three.js 矩陣一致，投影與三層毛皮不重複套世界座標',()=>{
  const g=fieldGame(),c=g.player,r=c.rig,a=c.a
  c.place(37,-13,1.39)
  for(const v of [0,1,6,9,0]){
    r.speed=v;r.yaw+=.25;r.update(1/60,height)
    for(let i=0;i<r.R.length;i++){
      const q=r.bodyQ.clone().multiply(r.O[i]), s=r.scale
      const p=r.P[i].clone().multiplyScalar(s).applyQuaternion(r.bodyQ).add(r.org)
      p.sub(r.R[i].clone().multiplyScalar(s).applyQuaternion(q))
      const m=new THREE.Matrix4().makeRotationFromQuaternion(q).scale(new THREE.Vector3(s,s,s)).setPosition(p)
      m.elements.forEach((n,j)=>assert.ok(Math.abs(r.skel.boneMatrices[i*16+j]-n)<.00001))
    }
  }
  g.stage.scene.updateMatrixWorld(true)
  for(const mesh of [...a.lods,a.caster]){
    assert.ok(mesh.matrixWorld.equals(new THREE.Matrix4()))
    assert.ok(mesh.bindMatrixInverse.equals(new THREE.Matrix4()))
  }
})

test('R23 鏡頭平移、折返和跳關，草叢快取與原來每格重算完全相同',async()=>{
  const {vnoise,fbm,riverDist}=await import('../src/render/field.ts')
  const f=new Forest(new THREE.Scene())
  f.grass=new THREE.InstancedMesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial(),420)
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0)
  for(const [cx,cz] of [[0,0],[1.93,-1.93],[2.1,-1.98],[4.3,-2.5],[-170,121],[0,0]]){
    const matrices=[],gi=Math.floor(cx/1.9),gj=Math.floor(cz/1.9)
    for(let j=-17;j<=17;j++)for(let i=-17;i<=17;i++){
      const a=gi+i,b=gj+j,h1=vnoise(a*.73+.5,b*.73+.5),h2=vnoise(a*1.7+90.5,b*1.7+33.5)
      const x=(a+h1)*1.9,z=(b+h2)*1.9
      if(fbm(x/17+200,z/17,2)<.62||h2<.46||Math.hypot(x-cx,z-cz)>17*1.9||riverDist(x,z)<1.2)continue
      const s=.20+h1*.34
      M.compose(new THREE.Vector3(x,height(x,z)-.04,z),Q.setFromAxisAngle(Y,h1*40),new THREE.Vector3(s,s*(.8+h2*.5),s))
      matrices.push(...M.elements)
    }
    f.fillGrass(cx,cz)
    assert.ok(f.grass.count>0)
    assert.deepEqual(f.grass.instanceMatrix.array.slice(0,f.grass.count*16),new Float32Array(matrices))
  }
})
test('R23 學過仍會提示，指派中斷後重開必須等隊友到位，兩側安全區保留',async()=>{
  let g=await roundupRun()
  const old=[VIEW.w,VIEW.h]
  try{
    VIEW.w=522;VIEW.h=320
    Object.assign(g.hud,{sl:44,sr:44,st:12,sb:24})
    S.hands.post=1;frame(g)
    assert.ok(!g.mission.hand.classList.contains('show'))
    for(const p of g.mission.coords)assert.ok(p.x>=72&&p.x<=450&&p.y<269&&p.y>=135)
    for(let i=0;i<100;i++)frame(g)
    assert.equal(g.hud.asks,'post')
    assert.ok(g.mission.hand.classList.contains('show'))
    postTouch(g,g.mission.missing)
    frame(g)
    g.background(true,true);g=await roundupRun(true)
    assert.equal(S.hands.post,1)
    for(let i=0;i<40;i++)frame(g)
    assert.equal(S.hands.post,2)
    assert.ok(g.mission.at>0)
  }finally{[VIEW.w,VIEW.h]=old}
})

test('R24 正式版七種動物模型解碼後，各級網格與原始檔相同',async()=>{
  const {SPECIES}=await import('../src/animal/species.ts')
  const saved=globalThis.fetch
  globalThis.fetch=async path=>new Response(readFileSync(new URL('../dist/'+path.replace('built-',''),import.meta.url)))
  try {
    for(const name of ['wolf','pup','musk','stag','deer','hare','bear']){
      const packed=await loadSpecies('built-'+name)
      assert.deepEqual(packed.lods,SPECIES[name].lods,name)
    }
  }finally{globalThis.fetch=saved}
})

test('R25 野牛各級網格都有雙角與肩峰，沿用麝牛三角面且不改原網格',async()=>{
  const {SPECIES,bisonShape}=await import('../src/animal/species.ts')
  const source=SPECIES.musk.lods, before=structuredClone(source)
  for(const [i,g] of bisonShape().lods.entries()){
    assert.equal(g.idx,source[i].idx)
    const horns=new Set()
    let shoulder=0
    for(let j=0,k=0;j<g.pos.length;j+=3,k+=4){
      const x=g.pos[j],y=g.pos[j+1],z=g.pos[j+2]
      assert.ok(Number.isFinite(x+y+z))
      if(!g.pat[k+3]&&g.pat[k+2]===140&&Math.abs(x)>.38)horns.add(Math.sign(x))
      if(z>.1&&z<.6)shoulder=Math.max(shoulder,y)
    }
    assert.equal(horns.size,2)
    assert.ok(shoulder>1.58)
  }
  assert.deepEqual(source,before)
})

test('R29 十七章存檔從首頁按玩，暖身、入口暫停、叼放續玩與章末只發一次', async()=>{
  const {saveKey}=await import('../src/core/save.ts')
  const {open}=await import('../src/game/clan.ts')
  fieldGame()
  S.den=S.done=true;S.m=17;S.best.raven=1650;S.horns=4;S.peaks=6
  S.days['2026-12-29']={k:'floe',s:3,p:921}
  save()
  const old=JSON.parse(mem.get(saveKey()))
  delete old.rescued
  mem.set(saveKey(),JSON.stringify(old))
  const g=await valleyRun(true,true)
  assert.equal(g.mission.T.story,18)
  assert.equal(g.guide.action,'bridge')
  assert.equal(S.rescued,0);assert.ok(!open().includes('ford'))
  assert.equal(g.pups.length,5)
  const pause=portal(g)
  pause(true);g.guide.press(false);frame(g)
  assert.ok(!S.hands.bridge)
  pause(false);g.guide.press(false)
  assert.equal(S.hands.bridge,1);assert.ok(g.inCine)
  for(let i=0;i<22;i++)frame(g)
  const t=g.mission.st
  pause(true)
  for(let i=0;i<100;i++)frame(g)
  assert.equal(g.mission.st,t);pause(false)
  const h=await valleyRun(true,true)
  assert.equal(h.mission.step,'fetch')
  await h.crossingScene(18,'pup')
  h.guide.press(false)
  assert.equal(h.carrying,h.pups[0])
  for(let i=0;i<22;i++)frame(h)
  h.background(true,true)
  const a=await valleyRun(true,true)
  assert.equal(a.carrying,a.pups[0]);assert.ok(a.carrying.rig.dangling)
  a.guide.press(false)
  assert.equal(a.carrying,null)
  const b=await valleyRun(true,true)
  assert.equal(b.guide.action,'carry')
  assert.equal(b.mission.n,0)
  await b.crossingScene(18,'final')
  assert.equal(S.run.cp,99)
  const r=await valleyRun(true,true)
  assert.equal(S.rescued,3);assert.equal(S.m,18)
  assert.ok(open().includes('ford'))
  const night=await valleyRun(true,true)
  assert.equal(night.mission.T.story,19)
  await night.crossingScene(19,'final')
  for(let i=0;i<278;i++)frame(night)
  assert.equal(S.m,19);assert.equal(S.rescued,5)
  assert.equal(S.run,null)
  const meat=S.meat
  load()
  assert.equal(S.meat,meat);assert.equal(S.rescued,5)
  assert.deepEqual([S.best.raven,S.horns,S.peaks],[1650,4,6])
  assert.deepEqual(S.days,old.days)
  night.title();night.titlePanel()
  assert.equal(night.touch.root.querySelectorAll('.brood svg').length,6)
})

test('R29 初次架橋先重播，學過十秒援手，代做一步停住，重新開啟仍等待',async()=>{
  for(const count of [0,1]){
    const g=fieldGame()
    g.connect();S.hands.bridge=count
    await g.crossingScene(18)
    for(let i=0;i<(count?190:410);i++)frame(g)
    assert.equal(g.mission.step,'timber')
    assert.ok(g.touch.root.querySelector('.hand').classList.contains('h-pounce'))
    for(let i=0;i<112;i++)frame(g)
    assert.equal(g.mission.step,'fetch')
    assert.equal(S.hands.bridge,count);assert.ok(!g.carrying)
    g.background(true,true)
    const h=await valleyRun(true,true),pos=h.player.pos.clone()
    for(let i=0;i<650;i++)frame(h)
    assert.ok(pos.equals(h.player.pos)&&!h.carrying)
    assert.equal(S.hands.bridge,count)
  }
})

test('R29 每日河灣沿用原題，踩水、驚熊和超時各有獨立星等',async()=>{
  const {daily,dayNo,keyOf,score,stat0}=await import('../src/game/daily.ts')
  const {open}=await import('../src/game/clan.ts')
  fieldGame();S.m=19
  const days=Array.from({length:42},(_,i)=>daily(keyOf(dayNo('2026-12-27')+i),open()))
  for(const type of ['ford','haven']){
    const T=days.find(t=>t.type===type)
    assert.ok(T)
    assert.deepEqual(daily(T.key,open(),{k:type}),T)
    assert.equal(daily(T.key,open(),{k:'floe'}).type,'floe')
    assert.equal(score(T,stat0()).bits,7)
    assert.equal(score(T,{...stat0(),[type==='ford'?'hurt':'miss']:1}).bits,5)
    assert.equal(score(T,{...stat0(),t:T.par+.01}).bits,3)
  }
})

test('R29 河灣實際場景反覆建立與釋放，樹皮、岩石與原場景不丟失',async()=>{
  const {RiverCamp}=await import('../src/render/riverCamp.ts')
  const st=await valleyStage(),before=st.scene.children.slice()
  let shared=0
  st.bark.addEventListener('dispose',()=>shared++)
  for(const r of st.forest.rockM)r.material.addEventListener('dispose',()=>shared++)
  for(const night of [false,true,false,true]){
    const camp=new RiverCamp(st,night?{x:47,z:211}:{x:50,z:185},{x:137,z:185},night)
    camp.fall(1);camp.rise(.85)
    let removed=0,tris=0
    for(const m of [...camp.rocks,camp.trunk]){
      assert.ok(m.count<=m.instanceMatrix.count)
      m.addEventListener('dispose',()=>removed++)
      tris+=m.count*(m.geometry.index?.count||m.geometry.attributes.position.count)/3
    }
    for(const m of [camp.trunk,camp.pool])for(const r of [m.geometry,m.material])r.addEventListener('dispose',()=>removed++)
    assert.ok(tris>1000&&tris<13000)
    assert.equal(camp.trunk.material.map,st.bark)
    camp.dispose()
    assert.equal(removed,8);assert.equal(shared,0)
    assert.deepEqual(st.scene.children,before)
  }
})

test('R29 倒木中央可立即放下，續玩不下沉也不計成送達',async()=>{
  const g=fieldGame()
  g.connect()
  await g.crossingScene(18,'bridge')
  g.player.place(60,185,Math.PI/2)
  frame(g)
  g.guide.press(false)
  assert.equal(g.carrying,null)
  assert.equal(g.guide.action,'carry')
  assert.ok(g.pups[0].pos.distanceTo(g.player.pos)>.5)
  const h=await valleyRun(true,true)
  for(let i=0;i<28;i++)frame(h)
  assert.ok(h.pups[0].floe&&!h.pups[0].swim)
  assert.equal(h.mission.n,0)
  assert.equal(h.mission.stat.hurt,0)
  h.guide.press(false)
  assert.equal(h.carrying,h.pups[0])
  h.guide.press(false)
  assert.equal(h.carrying,null)
  assert.equal(h.guide.action,'carry')
  assert.ok(!S.hands.drop)
})

// 只用記憶體、遊戲時間與 Three 的 CPU 投影，沒有 WebGL。
test('R30 舊關卡截圖入口走完十六張，佈景跟著場次卸下',async()=>{
  const {Understory}=await import('../src/render/understory.ts')
  const {sandbox,saveKey}=await import('../src/core/save.ts')
  const g=fieldGame(),st=g.stage, shots=[]
  sandbox()
  layoutButtons(g.touch);g.connect();g.state='title'
  st.forest=new Forest(st.scene);await st.forest.scatter();st.forest.makeRocks()
  st.frustum=new THREE.Frustum()
  st.forest.indexRocks()
  st.spring.bugs.put=g.wild.road=g.wild.struck=g.wild.startle=noop
  g.hud.fade=async()=>{}
  st.understory=new Understory(st.scene,st.forest)
  const before=st.forest.rocks.length
  const G={g,S,key:saveKey,den:t=>g.enterDen(t),raven:p=>g.ravenScene(p),
    roundup:(...a)=>g.roundupScene(...a),slope:(...a)=>g.slopeScene(...a),
    jump:m=>g.begin(m,0),sim:(sec,dt)=>{for(let t=0;t<sec;t+=dt)g.step(dt)}}
  const script=JSON.parse(readFileSync(new URL('oldlevel_steps.json',import.meta.url),'utf8'))
  st.cam.aspect=script.w/script.h
  for(const [op,arg] of script.do){
    if(op==='js')await new Function('window','return '+arg)({__game:G})
    if(op==='wait')for(let i=0;i<arg;i+=50)frame(g)
    if(op!=='shot')continue
    const key=arg.slice(0,2), m=g.mission
    shots.push(key)
    const site=U.uSite.value.x
    console.log(arg,g.state,m?.step,site)
    assert.equal(site,{'09':1,'15':2,'17':2,'29':0,'23':0,'05':3,'33':3,'35':3}[key])
    assert.equal(st.forest.rocks.length,before)
    if(site){
      const geo=st.understory.litter.geometry
      assert.ok(geo.attributes.normal.array.every(Number.isFinite))
      assert.ok(geo.attributes.position.count/3<=3000)
    }
    if(key==='35'||key==='29'){
      assert.equal(m.step,'over')
      const p=g.player.pos.clone(),foot=p.clone().project(st.cam)
      p.y+=1
      const head=p.project(st.cam)
      assert.ok(head.y-foot.y>=.4 && Math.abs(head.x)<.9 && Math.abs(foot.y)<.95,JSON.stringify({arg,foot,head}))
    }
    if(arg.includes('裂開'))assert.ok(m.step==='over'&&m.st>1.15&&m.st<2.2)
  }
  assert.equal(new Set(shots).size,8)
  for(const key of shots)assert.equal(shots.filter(k=>k===key).length,2)
  g.clear();assert.equal(U.uSite.value.x,0)
})

test('R31 搖桿失去捕捉時消除方向與觸控，第三指不能誤點',()=>{
  const g=fieldGame(),{canvas,send}=g.touch,I=g.input
  let taps=0
  I.onTarget=()=>taps++
  send(canvas,'down',90,210,1);send(canvas,'move',130,175,1)
  assert.ok(I.mag>0)
  send(canvas,'down',600,200,2)
  send(canvas,'down',300,110,3);send(canvas,'up',300,110,3)
  assert.equal(taps,0)
  const cancel=I.stickCancel
  canvas.dispatchEvent(Object.assign(new Event('lostpointercapture'),{pointerId:1}))
  send(canvas,'cancel',600,200,2)
  assert.equal(I.stickCancel,cancel+1)
  assert.deepEqual([I.mag,I.mx,I.my,I.busy,taps],[0,0,0,false,0])
})
test('R31 雪崩谷攀爬時切背景，帶回統計，沒有提前挖到同伴',async()=>{
  const g=fieldGame()
  S.den=S.done=true;S.m=5
  await g.den.story()
  assert.equal(g.mission.step,'climb')
  Object.assign(g.mission.stat,{t:34,hurt:1})
  g.background(true);load()
  assert.equal(S.run.stat.t,34);assert.equal(S.run.stat.hurt,1)
  const h=fieldGame(true)
  await h.den.resume(S.run)
  assert.equal(h.mission.step,'climb')
  h.mission.stat.extra=2;h.track(0);load()
  const i=fieldGame(true)
  await i.den.resume(S.run)
  assert.equal(i.mission.step,'climb');assert.equal(i.mission.stat.extra,2)
})
test('R31 第十八章結算直接接第十九章，七隻都在鏡內，結尾留景',async()=>{
  fieldGame();S.m=17;S.den=S.done=true;save()
  const g=await valleyRun(true,true)
  await g.crossingScene(18,'final')
  for(let i=0;i<170;i++)frame(g)
  const panel=g.hud.root.querySelector('.panel')
  assert.ok(panel.classList.contains('results')&&!panel.classList.contains('dimmed'))
  await clickTrip(g,'[data-k=next]')
  assert.equal(g.mission.T.story,19)
  await g.crossingScene(19,'final')
  const cam=g.stage.cam
  cam.aspect=915/412;cam.updateProjectionMatrix()
  let start
  for(let i=0;i<265;i++){
    frame(g)
    if(i!==10&&i!==252)continue
    assert.ok(cam.getWorldDirection(new THREE.Vector3()).y>0)
    const d=cam.position.distanceTo(g.pups[2].pos)
    if(i===10)start=d
    else assert.ok(d<start-1)
    const family=[g.player,g.mates[0],...g.pups]
    assert.equal(family.length,7)
    for(const c of family){
      const foot=c.pos.clone().project(cam)
      assert.ok(Math.abs(foot.x)<.7&&foot.y<0&&foot.y>-.99,JSON.stringify(foot))
      assert.ok(c.rig.want.sit||c.rig.want.lie)
    }
  }
  assert.equal(g.state,'end')
  assert.equal(panel.querySelectorAll('button').length,3)
  assert.ok(panel.querySelector('.stars') && !panel.querySelector('[data-k=next]'))
})
