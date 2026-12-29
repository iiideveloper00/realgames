// 操作教學的驗收，不開瀏覽器：一個完全沒玩過、只會照著畫面上那隻手做的人，能不能把每一關玩完；完全不動的人，遊戲有沒有偷偷替他玩。
// node tools/hand.mjs 任務索引 [follow|slow|idle|push|clumsy] [最多幾秒] [honest|nohelp] [fresh] [slow 反應秒數]   印出一步一步看到的手、做了什麼
import { mk } from './sim.mjs'
const { MISSIONS } = await import('../src/missions.ts'), { World } = await import('../src/game/world.ts'), { Run } = await import('../src/game/run.ts'), { Tower } = await import('../src/game/tower.ts'), { Crash } = await import('../src/game/crash.ts'), { Coach } = await import('../src/game/coach.ts'), { App } = await import('../src/game/app.ts'), { Input } = await import('../src/game/input.ts'), { Hud, controlBoxes } = await import('../src/game/hud.ts')
const {playBoom}=await import('./boom.mjs')
import { playHarbor } from './harbor.mjs'
const {playRidge}=await import('./ridge.mjs')
const noop = () => {}, dt = 1 / 30
/** seen：已經會的；o.help：用正式 App.idle 判斷卡住；mistakes：從第幾步開始，每七步失誤一次 */
export function play(M, how = 'follow', o = {}) {
  if(M.cushion || M.harbor)return playHarbor(M,how,o)
  if(M.boom)return playBoom(M,how,o)
  if(M.ridge)return playRidge(M,how,o)
  const { save: initial, vm, stub, pl, TIERS } = mk(o.over), save = o.save ?? initial; if (o.fresh) delete save.seen.tut; Object.assign(save.seen, o.seen); const surface = Object.assign(new EventTarget(), { append:noop })
  const media = globalThis.matchMedia
  globalThis.matchMedia = () => ({matches:true})
  const I = new Input(surface), controls = {}
  if (media) globalThis.matchMedia = media
  else delete globalThis.matchMedia
  I.enabled = true
  // 只有 DOM 由 EventTarget 代替。按鈕名稱、hold/aim 選項與事件處理都由 Hud 把 Input 接上。
  I.button = (_, name, options) => {
    const b = controls[name] = Object.assign(new EventTarget(), { classList:{add:noop,remove:noop} })
    Input.prototype.button.call(I,b,name,options)
  }
    let hud; try { hud = new Hud(document.createElement('div'), I, noop) } catch (e) { throw new Error('介面建不起來：' + e.message) } hud.el = { classList: { add: noop, remove: noop, toggle: noop }, prepend: noop };
  // 無 DOM 字寬時按全形字估算。按鈕尺寸、排列、標記和手勢避讓走正式程式。
  let widths = [], actions = [], clock=false
  const boxes = () => controlBoxes(widths, I.homeAt(), !!(M.crash || M.tower), clock)
  hud.boxes = boxes
  const acts = hud.acts.bind(hud)
  hud.acts = l => { actions = l.flatMap((a,j) => a ? [j ? "act2" : "act"] : []); widths = l.filter(Boolean).map(a => Math.ceil(61 + 15.5 * a.label.length)); acts(l) }
  /* 蹲低、水霧、熱像：遊戲沒讓它出現，就按不到 */ const btn = { cr: 0, fog: 0, tic: 0 }; hud.have = (k, v) => { if (v) btn[k] = 1 }; for (const k of ['set', 'vics', 'gauges', 'mode', 'goal', 'glow', 'nudge', 'count', 'cry', 'big', 'radio', 'progress', 'update', 'reset']) hud[k] = noop; Object.defineProperty(hud, 'due', { value: false })
  hud.count = t => { clock=t>=0 }
  let D = null, res = null; const learned = [], coach = new Coach(save.seen, { show: (d, doing) => { D = d && !doing ? d : null } }); coach.placeDrag = (at, v) => hud.placeDrag(at, v); coach.onLearn = (id) => learned.push(id); coach.reveal = (k) => hud.reveal(k); const blind = []
  const h = { hud, audio: stub(), input: I, save, vm, coach, end: (r) => (res = r) }, G = M.tower ? new Tower(M, pl, TIERS[0], { fl: { extra: [], update: noop }, pt: { begin: noop, put: noop, end: noop } }, h) : M.crash ? new Crash(M, pl, TIERS[0], { fl: { extra: [], update: noop }, pt: { begin: noop, put: noop, end: noop } }, h, 1) : new Run(M, new World(M, pl, TIERS[0], undefined), h); if (G.intro) G.intro = 0.01
  const log = [], at = () => (G.p ? [G.p.x, G.p.z] : [G.x, G.y ?? G.z]).map((v) => v.toFixed(1)).join(','), p0 = at(), max = o.max ?? 420; let helps = 0
  const app = Object.assign(Object.create(App.prototype), { mode:'play', input:I, save, hud, coach, stall:0, stallK:-1, rest:0, ...(M.tower || M.crash ? {tw:G} : {run:G}) })
  const help = G.help.bind(G)
  G.help = () => { helps++; help() }
  I.onButton = key => coach.pressed(key)
  if (o.again) coach.again()
  const trips=[], doors=[]
  if (G.auto) {
    const go=G.auto.go.bind(G.auto)
    G.auto.go=(goal,lead=false,force=false)=>{trips.push({lead,force}); go(goal,lead,force)}
  }
  let forced = false, time = 0, finger, x, y
  const step = (n = 1) => {
    for (let i = 0; i < n && !res; i++) {
      time += dt
      I.poll(dt)
      const check=M.id==='relay' && !I.ev.has('act') && !I.ev.has('act2')
      const before=check && G.w.sim.L.doors.map(d=>d.target)
      if (o.help) app.idle(dt)
      G.update(dt)
      if (before) G.w.sim.L.doors.forEach((d,j)=>{if (before[j]<0.7 && d.target>=0.7 && d.state==='open') doors.push(d.id)})
      forced ||= !!G.auto?.force
      o.each?.(G)
    }
  }
  const sec = s => step(Math.round(s/dt))
  const send = type => finger?.dispatchEvent(Object.assign(Object.defineProperty(new Event(type),'timeStamp',{value:time*1000}),{pointerType:'touch',pointerId:1,clientX:x,clientY:y}))
  const rel = () => { send('pointerup'); finger = null }
  const names = { '.spray':'sprayd', '.crb':'crouch', '.fogb':'fog', '.ticb':'tic', '.a1':'act', '.a2':'act2' }
  function down(at,id) {
    const rects = boxes(), keys = ['pause','sprayd','fog',...(M.crash || M.tower ? [] : ['crouch','tic']),'stick',...actions]
    const name = names[at], box = rects[keys.indexOf(name)]
    if (Array.isArray(at)) [x,y] = at
    else if (box) { x = (box[0]+box[2])/2; y = (box[1]+box[3])/2 }
    else { blind.push([time,id,at,'找不到按鈕']); return }
    const hit = keys[rects.findIndex(([l,t,r,b]) => x>=l && x<r && y>=t && y<b)]
    const hidden = {fog:'fog',crouch:'cr',tic:'tic'}[hit]
    if (hidden && !btn[hidden]) { blind.push([time,id,at,'鈕還藏著']); return }
    if (hit !== name && !(hit === 'stick' && !name)) blind.push([time,id,at,hit])
    if (hit === 'pause') return
    finger = controls[hit] ?? surface
    send('pointerdown')
  }
  const move = (dx,dy) => { x += dx; y += dy; send('pointermove') }
  const drag = (v,s) => { const n = Math.round(s/dt); for (let i=0; i<n && !res; i++) { move(v[0]/n,v[1]/n); step() } }
  if (how === 'push') { down(I.homeAt(),'mv'); move(0,-62) }
  let n = 0, wait = 0, held = 0; while (!res && G.t < max) {
    if (how === 'idle' || how === 'push') { sec(0.5); continue }
    if (!D) { /* 會了的人看標記就知道下一步，不必等手出來。倒數撤離的時候不准作弊：手要自己出來 */ if (how !== 'slow' && !o.honest && !G.evac && (wait += 0.1) > 0.8) coach.idle = 9; sec(0.1); continue } wait = 0; const d = D; sec(how === 'slow' ? (o.reaction ?? 2.2) : 0.9); if (!D || D.id !== d.id || res) continue; const e = D, v = e.v ?? [0, 0], bad = o.mistakes ? (++n >= o.mistakes && (n-o.mistakes)%7 === 0) : how === 'clumsy' && ++n % 3 === 0; log.push([+G.t.toFixed(1), e.id + (bad ? "✗" : ""), at(), (G.p?.yaw ?? G.yaw).toFixed(2), v.map(Math.round).join("/"), hud.suggest()?.icon ?? "-", (hud.suggest()?.wx ?? 0).toFixed(1) + "," + (hud.suggest()?.wz ?? 0).toFixed(1), "熱" + (G.p?.heat ?? G.heat ?? 0).toFixed(2) + "火" + (G.w?.sim.totalBurn?.() ?? 0).toFixed(0)])
    if (G.pipes) {
      const target=Number(e.at.match(/p(\d+)\]/)[1])
      G.turnPipe(bad ? target%3===2 ? target-1 : target+1 : target)
      continue
    }
    const stick = /^(mv|mvt|back)$/.test(e.id), wrong = bad && o.mistakes
    if (e.kind !== 'lift') down(wrong && !stick && e.id !== 'lk' ? '.spray' : e.at,e.id)
    if (wrong) {
      if (stick) { move(-v[0],-v[1]); sec(0.45) }
      else if (e.id === 'lk') drag([-v[0],0],0.35)
      else { sec(0.12); rel(); sec(0.7) }
    } else if (stick) {
      move(...v)
      const heat = () => o.mistakes ? 0 : G.p?.heat ?? G.heat ?? 0, h0 = heat()
      for (let k=0; k<(e.id === 'back' ? 1 : bad ? 0.3 : 1.5) && heat() <= Math.max(0.25,h0+0.05); k+=0.1) sec(0.1)
    } else if (e.id === 'lk') drag(v,0.35)
    else if (e.id === 'sa') { sec(0.2); drag(v,0.5); sec(1.2) }
    else if (e.id === 'sp') {
      sec(bad ? 0.1 : 2)
      if (!bad) for (let k=0; k<12 && !o.mistakes && G.flameOn && !res && !(D && D.id !== 'sp'); k++) sec(0.5)
    } else if (e.id === 'su' || e.id === 'sd') drag(v,how === 'slow' ? 1.2 : 0.67)
    else if (e.kind === 'hold') {
      for (let k=0; k<(bad ? 6 : 75) && !res && (I.hold || k<2); k++) {
        step(); const live = !o.mistakes && G.acts?.()[0]?.live
        if (live && D?.kind === 'lift') { sec(0.35); break }
        if (live && ++held < 900) k = Math.min(k,60)
      }
      held = 0
    } else if (e.kind === 'tap') { step(2); rel(); step(2); if (e.id === 'pt') sec(2.5) }
    rel(); sec(0.25) }
  const r = { ok: res?.ok ?? false, why: res?.why ?? 'time', t: Math.round(G.t), stars: res?.stars ?? 0, at0: p0, at1: at(), helps, forced, trips, doors, learned, log, blind, G, result: res }; return r }
if (process.argv[1]?.endsWith('hand.mjs')) { const [i = '0', how = 'follow', max = '420'] = process.argv.slice(2), L = i === 'all' ? MISSIONS.map((_, k) => k) : i.split(',').map(Number); for (const k of L) { const T = performance.now(), r = play(MISSIONS[k], how, { max: +max, reaction: Number(process.argv[7]) || undefined, fresh: process.argv[6] === 'fresh', help: process.argv[5] !== 'nohelp', honest: process.argv[5] === 'honest', seen: k && process.argv[6] !== 'fresh' ? Object.fromEntries(['mv', 'lk', 'sp', 'sa', 'pt', 'a_hand', 'a_door'].map((q) => ['c_' + q, 1])) : {} }); if (L.length === 1) console.log(r.log.map((q) => q.join(' ')).join('\n')); console.log(`[${k}] ${MISSIONS[k].title} ${how}`, JSON.stringify({ ok: r.ok, why: r.why, t: r.t, stars: r.stars, from: r.at0, to: r.at1, helps: r.helps, n: r.log.length, blind: r.blind }), r.learned.join(' '), ((performance.now() - T) / 1000).toFixed(1) + 's') } process.exit(0) }
