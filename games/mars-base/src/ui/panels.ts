// 各種面板。原則：圖示、數字和星星說得清楚的，就不寫字。
import { VP } from './view'
import { clearPin } from './touch'
import { icon, stars } from './icons'
import { $, brief, Hud, ic } from './hud'
import { LOADS, Sim, SysId, cap, outTemp } from '../base/sim'
import { SITES } from '../base/props'
import { PAD, PIT } from '../world/route'
import { CONDS, Day, DType, dayNo, Trial, TYPES, WX } from '../game/days'
import { DayRes, mmss } from '../game/daily'
import { PROJ, Proj } from '../game/growth'

const on = (r: ParentNode, s: string, f: (e: HTMLElement) => void) => r.querySelectorAll<HTMLElement>(s).forEach(e => { e.onclick = () => f(e) })
const rb = (id: string, i: string, t: string, c = 'sub') => `<button class="go ${c} rb" id="${id}" aria-label="${t}">${icon(i, 26)}</button>`, X = (id = 'pc') => `<button class="cx" id="${id}" aria-label="關閉">${icon('x', 26)}</button>`
// 不另開說明框，未採的樣本只顯示槽位輪廓。
function tray(n:number){
  const pieces=['#f7b36b','#be7864','#95d4dc','#edcc92','#9ba8c1','#e18a53','#a5ddbc']
  return '<svg class="samples" viewBox="0 0 154 28" aria-label="岩樣 '+n+'/7">'+pieces.map((c,i)=>{
    const h=5+i*7%9
    return '<g transform="translate('+(i*22+2)+' 1)" stroke="#f1cfaa88" stroke-width=".85">'+
      '<path fill="'+(i<n?c:'#241b16')+'" d="M1 19 3 9 10 '+h+' 16 8 19 17 14 22 6 22Z"/>'+
      (i<n?'<path fill="#fff6" stroke="none" d="M3 9 10 '+h+' 16 8 8 14Z"/><path fill="#200b0799" stroke="none" d="M8 14 16 8 19 17 14 22 6 22Z"/>':'')+'</g>'
  }).join('')+'</svg>'
}
export function title(h: Hud, has: boolean, go: (fresh: boolean,base?:boolean) => void, day: { d: Day; stars?: number; samples?:number; open: () => void } | null = null, set: () => void = () => {}, land = '', signal = 0, flight?: {log?: import('../game/flight').FlightLog; today: string; go: (daily:boolean,first?:boolean)=>void; moon?:boolean;phobos?:import('../game/phobos').MoonLog;walkMoon?:(activity:string)=>void;sand?:boolean;storm?:import('../game/storm').StormLog;shelter?:(daily:boolean)=>void;rope?:import('../game/rappel').RappelLog; descend?:(daily:boolean,first?:boolean)=>void}) {
  const t = document.createElement('div'); t.id = 'title'; t.style.pointerEvents = 'auto'
  const next=flight?.moon?'火衛一漫步 '+(flight.phobos?.run?.leg??(flight.phobos?.probes?2:1)):flight?.sand?'沙塵暴':flight?.rope?.run ? (flight.rope.run.leg===1?'水手谷':'熔岩管天窗') : flight?.log?.run?'冰洞飛行':signal?'星盤校準':land||'拿補給箱'
  t.innerHTML = `<h1>火星基地</h1><div class="row"><button class="go" data-g="0">玩</button><small class="station">${icon('flag',22)}${next}</small></div>
    ${flight?.phobos?.probes?'<div class="moonBadge" aria-label="火衛一紀念章">'+icon('moon',38)+icon('sat',24)+(flight.phobos.rescue?icon('two',30):'')+'</div>':''}
    <button class="ib gr" id="more" aria-label="任務與設定">${icon('map',30)}</button>${portalButton()}
    <div class="options" hidden>
    <button class="ib" id="hideMenu" aria-label="關閉">×</button>
    <button class="ib" id="ts" aria-label="設定">${icon('gear',28)}</button>
    ${has?'<button class="ib" id="t0" aria-label="重新開始">'+icon('turn',26)+'</button>':''}
    ${day?'<button id="td">'+icon(TYPES[day.d.type].i,26)+' 每日 '+TYPES[day.d.type].n+tray(day.samples??0)+'</button>':''}
    <button id="basePlay">${icon('home',26)}基地</button></div>`
  const menu=$('.options',t)
  on(t,'#more',()=>{menu.hidden=false})
  on(t,'#hideMenu',()=>{menu.hidden=true})
  on(t,'#basePlay',()=>{t.remove();go(false,true)})
  portalBind(t)
  if (flight) {
    const log=flight.log, rank=(log?.pad??0)+(log?.lake??0)
    const link=document.createElement('div'); link.className='iceLinks'
    link.innerHTML=`<button id="flyStart">${icon('ice',27)}<span>${log?.run?'續飛':'冰洞飛行'} ${log?.run?.leg ?? (log?.pad?2:1)}${rank?'<small>★ '+rank+' / 6</small>':''}</span></button>${log?.lake && !log.run?'<button id="flyDay" aria-label="每日冰洞"><span>每日<small>★ '+(log.date===flight.today?log.daily:log.history?.[flight.today]??0)+'</small></span></button>':''}`
    if(log?.pad&&!log.run)link.innerHTML+='<button id="flyFirst" aria-label="重飛第一關">'+icon('jet',24)+' 1</button>'
    menu.append(link)
    if(log?.lake && flight.descend){
      const r=flight.rope, total=(r?.strata??0)+(r?.lamps??0)
      link.innerHTML='<button class="ropeLinks" id="ropeStart">'+icon('rope',27)+'<span>'+
        (r?.run?'續降':r?.strata?'熔岩管天窗':'水手谷繩降')+'<small>★ '+total+' / 6</small></span></button>'+
        (r?.lamps&&!r.run?'<button id="ropeDay" aria-label="每日繩降">'+icon('rope',21)+'<span>每日<small>★ '+(r.daily?.[flight.today]??0)+'</small></span></button>':'')+link.innerHTML
      if(r?.strata&&!r.run)link.innerHTML+='<button id="ropeFirst" aria-label="水手谷繩降">'+icon('rope',24)+' 1</button>'
    }
    if(flight.rope?.lamps && flight.shelter){
      const s=flight.storm
      link.innerHTML='<button id="stormStart">'+icon('wind',26)+'<span>'+(s?.run?'續行':'沙塵暴')+'<small>★ '+(s?.best??0)+' / 3</small></span></button>'+
        (!s?.run?'<button id="stormDay" aria-label="每日沙塵暴">'+icon('wind',21)+'<span>每日<small>★ '+(s?.daily?.[flight.today]??0)+'</small></span></button>':'')+link.innerHTML
    }
    if(flight.storm?.best && flight.walkMoon){
      const m=flight.phobos
      const linkTo=(id:string,i:string,name:string,score=0)=>'<button id="'+id+'">'+icon(i,25)+'<span>'+name+'<small>★ '+score+'</small></span></button>'
      link.innerHTML=(m?.run?linkTo('moon','moon','續行 '+m.run.leg):
        linkTo('moon1','sat','火衛一 1',m?.probes)+(m?.probes?linkTo('moon2','two','火衛一 2',m.rescue):'')+
        linkTo('moonDay','moon','每日火衛一',m?.daily?.[flight.today]))+link.innerHTML
    }
    on(link,'button',b=>{
      t.remove()
      if(b.id.startsWith('moon'))flight.walkMoon!(b.id)
      else if(b.id.startsWith('storm')) flight.shelter!(b.id==='stormDay')
      else if(b.id.startsWith('rope')) flight.descend!(b.id==='ropeDay',b.id==='ropeFirst')
      else flight.go(b.id==='flyDay',b.id==='flyFirst')
    })
  }
  $('#over').append(t); on(t, '[data-g]', () => { t.remove(); go(!has) }); press(t, '#t0', () => { t.remove(); go(true) }); on(t, '#td', () => {menu.hidden=true;day!.open()}); on(t, '#ts', set)
}
const embedded=()=>typeof window!=='undefined' && window.parent && window.parent!==window
const portalButton=()=>embedded()?'<button class="ib portal" aria-label="主頁">'+icon('home',28)+'</button>':''
const portalBind=(r:HTMLElement)=>on(r,'.portal',()=>window.parent.postMessage({type:'portal-home'},location.origin))
let cancel: (()=>void)|undefined
export const letGo=()=>cancel?.()
const press=(r:ParentNode,s:string,f:()=>void)=>on(r,s,b=>{
  if(document.hidden||b.closest('.feedbackPaused'))return
  letGo()
  const box=document.createElement('div')
  box.className='confirm'
  box.innerHTML='<strong>'+b.ariaLabel+'？</strong><button class="ib cx" aria-label="否">×</button><button class="ib yesDo" aria-label="是">'+icon('check',32)+'</button>'
  b.parentElement!.append(box)
  cancel=()=>{box.remove();cancel=undefined}
  on(box,'.cx',letGo)
  on(box,'.yesDo',()=>{if(!box.isConnected||document.hidden||box.closest('.feedbackPaused'))return;letGo();f()})
})
export interface VolO { vol: number; mus: number; voc: number; sound: (v: number, m: number, c: number) => void; click: () => void }
export interface PauseO extends VolO { endSurvey?:()=>void; settings:()=>void; map?:()=>void; eye?:()=>void; helpOn:boolean; left:boolean; toggle:(left:boolean)=>void; day: boolean; resume: () => void; help: () => void; rescue: () => void; retry: () => void; quit: () => void }
const vols = (o: VolO) => ([['vol', 'sound', '音效'], ['mus', 'music', '配樂'], ...(o.voc >= 0 ? [['voc', 'mic', '語音']] : [])] as [string, string, string][]).map(([k, i, n]) => `<label class="vol">${icon(i, 28)}<input type="range" min="0" max="10" step="1" data-k="${k}" aria-label="${n}音量" value="${Math.round((o as any)[k] * 10)}"></label>`).join('')
const volOn = (el: HTMLElement, o: VolO) => el.querySelectorAll<HTMLInputElement>('.vol input').forEach(e => { e.oninput = () => { (o as any)[e.dataset.k!] = Number(e.value) / 10; o.sound(o.vol, o.mus, Math.max(0, o.voc)) }; e.onchange = () => o.click() })
export function pause(h: Hud, o: PauseO) {
  const hb = (id:string,i:string,t:string)=>'<button class="hb" id="'+id+'" aria-label="'+t+'">'+icon(i,26)+'</button>'
  h.sheet(`<div class="pzl">${hb('px','exit',o.day?'離開任務':'回到標題')}${hb('pt','turn','這一步重來')}${hb('ph','home','救援')}<button class="hb tip" id="pq" aria-label="重看操作">?</button>
    ${o.map?hb('pm','map','地圖'):''}${o.eye?hb('pe','eye','視角'):''}${hb('prefs','gear','設定')}${portalButton()}
    ${o.endSurvey?hb('pendSurvey','scan','結束巡測'):''}<button id="easy" aria-pressed="${o.helpOn}">幫忙</button><button id="hand" aria-pressed="${o.left}">換手</button></div>
    <div class="pzv">${vols(o)}</div><button class="pzr" id="pr" aria-label="繼續"><span>${icon('go',64)}</span></button>`,(el,close)=>{
    portalBind(el)
    if(o.endSurvey)press(el,'#pendSurvey',()=>{close();o.endSurvey?.()})
    on(el,'#prefs',()=>{close();o.settings()})
    on(el,'#pm',()=>{close();o.resume();o.map?.()})
    on(el,'#pe',()=>{close();o.resume();o.eye?.()})
    on(el,'#easy,#hand',b=>{o.click();o.toggle(b.id==='hand');b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))})
    volOn(el, o); on(el, '#pr', () => { o.click(); close(); o.resume() }); on(el, '#pq', () => { o.click(); close(); o.help() }); press(el, '#pt', () => { close(); o.retry() }); press(el, '#ph', () => { close(); o.rescue() }); press(el, '#px', () => { close(); o.quit() })
  }, 'pzw')
}
/** 首頁的設定：三段畫質（條狀圖示）和音量 */
export function settings(h: Hud, o: VolO & { q: number; quality: (i: number) => void; eco: boolean; setEco: (on: boolean) => void },back?:()=>void) {
  const save = `<svg viewBox="0 0 64 32" width="64" height="34" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="5" width="42" height="22" rx="5"/><path d="M55.500 12.500v7"/><path d="M21 21c0-6.500 5-11 17-11 0 8-4.500 13-11 13-3.500 0-6-1-6-2zM19 24.500c3-5 7-7.500 12-9"/></svg>`
  const bars = (n: number) => `<svg viewBox="0 0 48 32" width="60" height="40" aria-hidden="true">${[0, 1, 2].map(i => `<rect x="${5 + i * 14}" y="${21 - i * 8}" width="10" height="${8 + i * 8}" rx="2.500" fill="currentColor" opacity="${i <= n ? 1 : .2}"/>`).join('')}</svg>`
  h.sheet(`<div class="row qs">${['省電', '標準', '精緻'].map((n, i) => `<button class="go sub" data-q="${i}" aria-label="畫質：${n}">${bars(i)}</button>`).join('')}<button class="go sub" id="sv" aria-label="省電模式">${save}</button></div>${vols(o)}${X('sx')}`, (el, close) => {
    const eb = el.querySelector<HTMLElement>('#sv')!, em = () => { eb.classList.toggle('sel', o.eco); eb.setAttribute('aria-pressed', String(o.eco)) }; em(); on(el, '#sv', () => { o.click(); o.setEco(o.eco = !o.eco); em() })
    const mark = () => el.querySelectorAll<HTMLElement>('.qs button[data-q]').forEach(b => { b.classList.toggle('sel', Number(b.dataset.q) === o.q); b.setAttribute('aria-pressed', String(Number(b.dataset.q) === o.q)) }); mark(); on(el, '.qs button[data-q]', e => { o.click(); o.q = Number(e.dataset.q); o.quality(o.q); mark() }); volOn(el, o); on(el, '#sx', () => { o.click(); close();back?.() })
  })
}
/** 地圖：滿版，打開時從全景拉近到「你」和目標；一指拖、兩指縮放，點圖釘就會帶路過去 */
export function map(h: Hud, o: { signal?: { stage?: number; open: () => void }; me: [number, number, number]; rover: [number, number] | null; goal: [number, number] | null; goalI: string; wp: boolean; box?: number[] | null; pit?: boolean; pad?: boolean; land?: [number, number, string][] | null; sci: string[]; sol: number; hour: number; learn: (() => void) | null; go: ((x: number, z: number, i: string) => void) | null; close: () => void }) {
  type Pin = [number, number, string, string]; const me = o.me, L: Pin[] = []; if (o.goal) L.push([o.goal[0], o.goal[1], o.goalI, 'goal']); if (!o.land) L.push([0, 0, 'home', '']); if (o.rover) L.push([o.rover[0], o.rover[1], 'wheel', '']); if (o.land) for (const [x, z, i] of o.land) L.push([x, z, i, '']); else { if (o.box) L.push([o.box[0], o.box[1], 'box', '']); if (o.pit) L.push([PIT[0], PIT[1], 'rope', '']); if (o.pad) L.push([PAD[0], PAD[1], 'jet', '']); for (const s of SITES) L.push([s.x, s.z, o.sci.includes(s.id) ? 'check' : 'scan', o.sci.includes(s.id) ? 'ok' : 'q']) }
  const P = (x: number, z: number) => `left:${((x + 512) / 1024 * 100).toFixed(2)}%;top:${((512 - z) / 1024 * 100).toFixed(2)}%`, dist = o.goal ? Math.hypot(o.goal[0] - me[0], o.goal[1] - me[1]) : 0
  h.sheet(`<div id="mapv" style="background-image:url(./tex/${o.land ? 'map2' : 'map'}.webp)">${L.map(([x, z, i, c], n) => `<button class="pn ${c}" data-n="${n}" style="${P(x, z)}">${icon(i, c === 'goal' ? 30 : 24)}${c === 'goal' && dist > 20 ? `<b>${Math.round(dist)}</b>` : ''}</button>`).reverse().join('')}<span class="me" style="${P(me[0], me[1])}"><i style="transform:rotate(${me[2] * 57.3}deg)"></i>${icon('astro', 34)}</span></div>
<div class="side"><span>${ic('sun', o.sol)}</span><span>${ic('clock', `${Math.floor(o.hour).toString().padStart(2, '0')}:${Math.floor(o.hour % 1 * 60).toString().padStart(2, '0')}`)}</span>${o.land ? '' : `<span>${ic('scan', `${o.sci.length}/${SITES.length}`)}</span>`}</div>${o.signal ? `<button class="signalPin">${icon('dish',26)}星盤校準${ic('flag',(o.signal.stage ?? 1)+'/3')}</button>` : ''}${X('mc')}`, (el, close) => {
    // 第一次打開：手指先示範拖，再示範兩指張開；都做過才不再出現，也不會自己關掉
    if (o.learn) el.dataset.stay = '1'; const show = (n: number) => { el.querySelectorAll('.mh').forEach(x => x.remove()); for (let i = 0; i < n; i++) { const h = document.createElement('i'); h.className = 'mh'; h.innerHTML = icon('tap', 62); el.append(h); const s = n < 2 ? 0 : i ? 1 : -1; h.animate(n < 2 ? [{ transform: 'translate(-60px,20px)', opacity: 0 }, { transform: 'translate(-60px,20px)', opacity: 1, offset: .15 }, { transform: 'translate(70px,-24px)', opacity: 1, offset: .75 }, { transform: 'translate(70px,-24px)', opacity: 0 }] : [{ transform: `translate(${s * 22}px,0)`, opacity: 0 }, { transform: `translate(${s * 22}px,0)`, opacity: 1, offset: .15 }, { transform: `translate(${s * 110}px,0)`, opacity: 1, offset: .75 }, { transform: `translate(${s * 110}px,0)`, opacity: 0 }], { duration: 1700, iterations: Infinity }) } }; let stage = o.learn ? 1 : 0; if (stage) show(1); let run_ = 0, sx = 0, sy = 0; const did = (k: number, d: number) => { if (stage !== k || (run_ += d) < 70) return; run_ = 0; if (stage === 1) { stage = 2; show(2) } else { stage = 0; show(0); o.learn!() } }
    const v = $('#mapv', el), W = innerWidth, H = innerHeight, lo = Math.max(W, H), hi = lo * 4.2; let S = lo, cx = 0, cz = 0, moved = 0, multi = false, /** 第二根手指放下時，兩指離多遠 */ wide = 0; const pt = new Map<number, [number, number]>()
    const pin = o.signal && el.querySelector('.signalPin')!.getBoundingClientRect()
    const put = (initial = false) => {   // 圖不會拖出畫面；太靠近的圖釘只留比較重要的，目標離自己太近就往外推一點，不會疊在一起
      S = Math.max(lo, Math.min(hi, S)); const k = S / 1024, mx = 512 - W / 2 / k, mz = 512 - H / 2 / k; cx = Math.max(-mx, Math.min(mx, cx)); cz = Math.max(-mz, Math.min(mz, cz)); v.style.width = v.style.height = S + 'px'; v.style.left = W / 2 - (cx + 512) * k + 'px'; v.style.top = H / 2 - (512 - cz) * k + 'px'; let gx = 0, gy = 0; if (o.goal) { const dx = (o.goal[0] - me[0]) * k, dy = (me[1] - o.goal[1]) * k, q = Math.max(Math.abs(dx), Math.abs(dy)), m = q ? Math.max(0, 66 - q) / q : 0; gx = dx * m; gy = q ? dy * m : -66; $('[data-n="0"]', el).style.translate = `${gx.toFixed(1)}px ${gy.toFixed(1)}px` }
      if (initial && pin && o.goal) {
        const X = W / 2 + (o.goal[0] - cx) * k + gx, Y = H / 2 + (cz - o.goal[1]) * k + gy
        if (X < pin.right + 29 && Y < pin.bottom + 33) {
          cz = Math.min(mz, cz + (pin.bottom + 33 - Y) / k)
          v.style.top = H / 2 - (512 - cz) * k + 'px'
        }
      }
      const ox = W / 2 - cx * k, oy = H / 2 + cz * k, kept: number[][] = [[ox + me[0] * k, oy - me[1] * k, 28]]; L.forEach(([x, z, , c], n) => { const G = c === 'goal', X = ox + x * k + (G ? gx : 0), Y = oy - z * k + (G ? gy : 0), R = G ? 29 : 28, hide = !!pin && X < pin.right + R + 4 && Y < pin.bottom + R + 4 || !clearPin(X, Y, R, kept, VP); if (!hide) kept.push([X, Y, R]); $(`[data-n="${n}"]`, el).classList.toggle('no', hide) })
    }
    const zoom = (f: number, x: number, y: number) => { const k = S / 1024, wx = cx + (x - W / 2) / k, wz = cz - (y - H / 2) / k; S = Math.max(lo, Math.min(hi, S * f)); const q = S / 1024; cx = wx - (x - W / 2) / q; cz = wz + (y - H / 2) / q; put() }
    cx = me[0]; cz = me[1]; put(true)
    const focus = () => {
      if (!el.isConnected || moved || pt.size) return
      if (h.shell || h.background || document.hidden) { requestAnimationFrame(focus); return }
      v.classList.add('ease'); if (o.goal) { cx = (me[0] + o.goal[0]) / 2; cz = (me[1] + o.goal[1]) / 2 } S = 1024 * (dist ? Math.min(W * .42, H * .5) / Math.max(30, dist) : 1.8); S = Math.max(lo * 1.25, Math.min(lo * 3.2, S)); put(true)
    }
    requestAnimationFrame(focus)
    el.addEventListener('pointerdown', e => { if (pt.size === 0) { multi = false; moved = 0; sx = e.clientX; sy = e.clientY } run_ = 0; pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 2) { multi = true; const [a, b] = [...pt.values()]; wide = Math.hypot(a[0] - b[0], a[1] - b[1]) } })
    el.addEventListener('pointermove', e => { const a = pt.get(e.pointerId); if (!a) return; const b: [number, number] = [e.clientX, e.clientY]; if (pt.size === 1) { if (Math.hypot(b[0] - sx, b[1] - sy) >= 70) did(1, 70); moved += Math.hypot(b[0] - a[0], b[1] - a[1]); if (moved > 8) { v.classList.remove('ease'); cx -= (b[0] - a[0]) / S * 1024; cz += (b[1] - a[1]) / S * 1024; put() } } else if (pt.size === 2) { const c = [...pt.entries()].find(q => q[0] !== e.pointerId)![1], f = Math.hypot(b[0] - c[0], b[1] - c[1]) / Math.max(20, Math.hypot(a[0] - c[0], a[1] - c[1])); if (Math.abs(Math.hypot(b[0] - c[0], b[1] - c[1]) - wide) > 60) did(2, 70) /* 和剛放下時比，兩指距離真的有變才算縮放，一起滑不算 */; v.classList.remove('ease'); zoom(f, (b[0] + c[0]) / 2, (b[1] + c[1]) / 2) } pt.set(e.pointerId, b) })
    for (const k of ['pointerup', 'pointercancel', 'pointerleave'] as const) el.addEventListener(k, e => {
      if (!pt.delete((e as PointerEvent).pointerId) || !pt.size) return
      const [a, b] = [...pt.values()]
      if (b) wide = Math.hypot(a[0] - b[0], a[1] - b[1])
      else { [sx, sy] = a; moved = run_ = 0 }
    })
    el.addEventListener('wheel', e => { e.preventDefault(); v.classList.remove('ease'); did(2, 24); zoom(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY) }, { passive: false })
    if (o.signal) on(el, '.signalPin', () => { if (multi || moved > 8 || h.shell || h.background) return; close(); o.close(); o.signal!.open() })
    on(el, '#mc', () => { close(); o.close() }); on(el, '.pn', e => { if (!o.go || moved > 8 || multi) return; const [x, z, i, c] = L[Number(e.dataset.n)]; h.click(); close(); o.close(); if (c !== 'goal') o.go(x, z, i); else if (o.wp) o.go(0, 0, '') })
  }, 'mapw')
}
export interface Opt { demo?: boolean; i: string; t: string; d?: string; off?: boolean; s?: number; b?: [string, number][]; sel?: boolean }
export function pick(h: Hud, head: string, opts: Opt[], cb: (i: number) => void, cancel?: () => void, more?: { i: string; t: string; cb: () => void }, stay = false) {
  h.sheet(`${cancel ? X() : ''}${head ? `<h2>${head}</h2>` : ''}<div class="pick">${opts.map((o, i) => `<button data-i="${i}" class="${o.sel ? 'sel' : ''}" ${o.off ? 'disabled' : ''}>${icon(o.i, 44)}<b>${o.t}</b>${o.d ? `<small>${o.d}</small>` : ''}${o.b ? o.b.map(([n, k]) => `<em class="pb">${icon(n, 16)}<u><i style="width:${k * 100}%"></i></u></em>`).join('') : ''}${o.s !== undefined ? stars(o.s, 3, 20) : ''}</button>`).join('')}</div>${more ? `<div class="row"><button class="go sub" id="pm" aria-label="${more.t}">${icon(more.i, 24)}${more.t}</button></div>` : ''}`, (el, close) => {
    if (stay) el.dataset.stay = '1'
    // 必選獎勵輪流提示各張卡，讓玩家自己決定。新出勤單在艙內排第一格。
    const choices = el.querySelectorAll<HTMLElement>('.pick button:not(:disabled)')
    if (!cancel || opts[0]?.demo) choices.forEach((b, i) => {
      if (cancel && i) return
      const hand = document.createElement('i')
      hand.className = 'choiceHand'
      hand.innerHTML = icon('tap', 42)
      hand.style.animationDelay = (i * 1.2 + 1) + 's'
      hand.style.animationDuration = (cancel ? 4 : Math.max(3, choices.length * 1.2)) + 's'
      b.append(hand)
    })
    on(el, '#pm', () => { close(); more!.cb() }); on(el, '.pick button', e => { close(); cb(Number(e.dataset.i)) }); on(el, '#pc', () => { close(); cancel?.() }) }, 'sheet pk')
}
/** 失敗：看圖就知道缺了什麼，一顆鍵馬上再來 */
export function fail(h: Hud, i: string, why: string, cb: () => void) { h.sheet(`<div class="fx" aria-label="${why}">${icon(i, 92)}</div>${rb('fr', 'turn', '再試一次', '')}`, (el, close) => on(el, '.go', () => { close(); cb() }), 'sheet fl') }
/** 光譜線圖：雷射打在岩石上發出的光 */
export function spectrum(c: HTMLCanvasElement, peaks: [number, number][], seed = 1) {
  const W = c.width = 640, H = c.height = 150, g = c.getContext('2d')!; const grd = g.createLinearGradient(0, 0, W, 0); [['0', '#7a5cff'], ['.25', '#3fa0ff'], ['.45', '#4fe08a'], ['.62', '#ffe066'], ['.8', '#ff8a3c'], ['1', '#d83a2e']].forEach(([a, b]) => grd.addColorStop(Number(a), b)); g.strokeStyle = 'rgba(255,220,190,.14)'; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(i * W / 8, 0); g.lineTo(i * W / 8, H); g.stroke() }
  g.beginPath(); for (let x = 0; x <= W; x++) { const u = x / W; let y = .05 + .02 * Math.sin(u * 190 + seed) * Math.sin(u * 71); for (const [p, a] of peaks) y += a * Math.exp(-(((u - p) / .008) ** 2)) + a * .12 * Math.exp(-(((u - p) / .05) ** 2)); const Y = H - 8 - y * (H - 22); x ? g.lineTo(x, Y) : g.moveTo(x, Y) } g.strokeStyle = grd; g.lineWidth = 2.4; g.stroke(); g.lineTo(W, H); g.lineTo(0, H); g.globalAlpha = .16; g.fillStyle = grd; g.fill()
}
/** 透地雷達剖面：回波強的地方代表冰層頂面 */
export class Radargram {
  private g: CanvasRenderingContext2D; private last = 0
  constructor(private c: HTMLCanvasElement) { this.g = c.getContext('2d')!; this.clear() }
  clear() { this.g.fillStyle = '#0a1418'; this.g.fillRect(0, 0, this.c.width, this.c.height) }
  push(dist: number, sig: number, dt: number) {
    this.last += dt; if (this.last < .045) return; this.last = 0; const { g, c } = this, W = c.width, H = c.height; g.drawImage(c, -3, 0)
    for (let y = 0; y < H; y += 2) { const d = y / H; let v = .10 * Math.random() * (1 - d * .6) + .55 * Math.exp(-(((d - .08) / .018) ** 2)) + .20 * Math.exp(-(((d - .15 - Math.sin(dist * .3) * .01) / .02) ** 2)); const ice = .34 + .28 * (1 - sig); v += sig * 1.0 * Math.exp(-(((d - ice) / .022) ** 2)) * (.75 + .25 * Math.random()) + sig * .35 * Math.exp(-(((d - ice - .30) / .03) ** 2)); if (sig > .3 && d > ice && d < ice + .28) v *= .4; v = Math.min(1, v); g.fillStyle = `rgb(${Math.round(20 + 140 * v)},${Math.round(34 + 200 * v)},${Math.round(44 + 210 * v)})`; g.fillRect(W - 3, y, 3, 2) }
  }
}
/** 小卡：名字、光譜、一句話 */
export function find(h: Hud, o: { name: string; text: string; sp: number; spec: [number, number][]; seed: number; click: () => void }) {
  const card = h.card(`<h2>${o.name}<span class="gain">${ic('sci', '+' + o.sp)}</span></h2>${o.spec.length ? '<canvas></canvas>' : ''}<p>${brief(o.text)}</p><button class="go sub" aria-label="收好"></button>`, (el, close) => { const c = el.querySelector('canvas'); if (c) spectrum(c, o.spec, o.seed); (el.querySelector('.go') as HTMLElement).onclick = () => { o.click(); close() } })
  return () => card.remove()
}
const DW = ['日', '一', '二', '三', '四', '五', '六'], dstr = (n: number) => { const d = new Date(n * 864e5); return n === dayNo() ? '今天' : `${d.getUTCMonth() + 1}/${d.getUTCDate()}` }, dw = (n: number) => DW[new Date(n * 864e5).getUTCDay()]
const score = (t: DType, v: number) => t === 'land' ? ic('star', v) : t === 'shower' ? ic('meteor', v) : ic('clock', mmss(v))
const SHORT: Partial<Record<string, string>> = { half: '40%', thin: '60%', few: '×3', dark: '', turbo: '' }
/** 每日火星日：今天的任務、接下來的預報、補玩前幾天 */
export function days(h: Hud, o: { list: Day[]; next: Day[]; log: Record<string, number>; best: Record<string, number>; go: (d: Day) => void; close: () => void; click: () => void }) {
  const t = o.list[0], T = TYPES[t.type], b = o.best[t.type], got = o.log[t.key]
  h.sheet(`${X('dc')}<div class="dayh"><div class="dico">${icon(T.i, 54)}</div><div><h2>${T.n}</h2><p><span aria-label="${WX[t.wx].n}">${ic(WX[t.wx].i)}</span><span aria-label="${CONDS[t.cond].n}"${t.cond === 'dark' ? ' class="slash"' : ''}>${ic(CONDS[t.cond].i, SHORT[t.cond] ?? CONDS[t.cond].n)}</span>${b !== undefined ? score(t.type, b) : ''}</p></div>${stars(got ?? 0, 3, 30)}</div>
<div class="row"><button class="go big1" id="dg" aria-label="出發">${icon('go', 30)}</button></div>
<div class="dl"><div class="past">${o.list.slice(1).map((d, i) => `<button data-i="${i + 1}" aria-label="${dstr(d.n)} ${TYPES[d.type].n}"><small>${dw(d.n)}</small>${icon(TYPES[d.type].i, 26)}${stars(o.log[d.key] ?? 0, 3, 11)}</button>`).join('')}</div>${icon('next', 22)}<div class="nxt">${o.next.map(d => `<div aria-label="${dstr(d.n)} ${TYPES[d.type].n}"><small>${dw(d.n)}</small>${icon(TYPES[d.type].i, 26)}${icon(WX[d.wx].i, 14)}</div>`).join('')}</div></div>`, (el, close) => {
    on(el, '#dg', () => { o.click(); close(); o.go(t) }); on(el, '.past button', e => { o.click(); close(); o.go(o.list[Number(e.dataset.i)]) }); on(el, '#dc', () => { close(); o.close() })
  }, 'sheet dayS')
}
/** 結算仍保留寫入失敗時的重試入口。 */
export interface ScoreSave { ok?: boolean; retry: () => void; change?: () => void }
const lostB = (o: { save: ScoreSave }) => o.save.ok ? '' : '<p class="sum"><button class="go sub" id="es"></button></p>'
const lostOn = (el: HTMLElement, { save }: { save: ScoreSave }) => {
  const b = el.querySelector<HTMLButtonElement>('#es')
  if (!b) return
  save.change = () => {
    b.disabled = save.ok !== false
    b.hidden = save.ok === true
    b.innerHTML = save.ok === undefined ? '儲存中…' : save.ok ? icon('check', 28) : icon('warn', 26) + '沒存到' + icon('turn', 22)
    b.setAttribute('aria-label', save.ok === undefined ? '儲存中' : save.ok ? '已儲存' : '成績沒存到，再存一次')
  }
  save.change()
  b.onclick = save.retry
}
export function dayEnd(h: Hud, o: { save: ScoreSave; d: Day; r: DayRes; gain: number; best: number; better: boolean; next: Day; count: number; sp: number; proj: Proj | null; again: () => void; home: () => void }) {
  h.sheet(`${stars(o.r.stars,3,32)}${lostB(o)}
<div class="row ed">${rb('ea','turn','再試一次')}${rb('eh','home','回基地')}</div>`, (el, close) => {
    el.classList.add('finished'); lostOn(el, o)
    on(el, '#eh', () => { close(); o.home() }); on(el, '#ea', () => { close(); o.again() })
  }, 'scoreEnd')
}
export function trialEnd(h: Hud, o: { save: ScoreSave; t: Trial; sec: number; stars: number; old?: number; better: boolean; gain: number; again: () => void; home: () => void }) {
  h.sheet(`${stars(o.stars,3,32)}${lostB(o)}
<div class="row ed">${rb('ea','turn','再跑一次')}${rb('eh','home','回基地')}</div>`, (el, close) => {
    el.classList.add('finished'); lostOn(el, o)
    on(el, '#eh', () => { close(); o.home() }); on(el, '#ea', () => { close(); o.again() })
  }, 'scoreEnd')
}
/** 基地計畫：一次只有一個目標，做完的打勾 */
export function projects(h: Hud, o: { sp: number; done: string[]; close: () => void; buy: (p: Proj) => void; extra: (i: number) => void }) {
  const n = PROJ.find(p => !o.done.includes(p.id)); h.sheet(`${X()}<ol class="pl">${PROJ.map(p => `<li class="${o.done.includes(p.id) ? 'y' : p === n ? 'c' : ''}" aria-label="${p.t}">${icon(p.icon, 28)}${o.done.includes(p.id) ? icon('check', 16) : `<small>${p.sp}</small>`}</li>`).join('')}</ol>
${n ? `<div class="pj nowp">${icon(n.icon, 58)}<b>${n.t}<i><u style="width:${Math.min(100, o.sp / n.sp * 100)}%"></u></i></b><button class="go" id="pb" aria-label="動工" ${o.sp < n.sp ? 'disabled' : ''}>${ic('sci', `${o.sp}/${n.sp}`)}${icon('build', 26)}</button></div>` : `<div class="pj nowp">${icon('star', 58)}<b>${ic('sci', o.sp)}</b></div>`}
<div class="row"><button class="go sub" data-x="0" aria-label="加一塊太陽能板" ${o.sp < 2 ? 'disabled' : ''}>${icon('sun', 26)}+1${ic('sci', 2)}</button><button class="go sub" data-x="1" aria-label="加一組電池" ${o.sp < 3 ? 'disabled' : ''}>${icon('bat', 26)}+1${ic('sci', 3)}</button></div>`, (el, close) => { on(el, '#pb', () => { close(); o.buy(n!) }); on(el, '[data-x]', e => { close(); o.extra(Number(e.dataset.x)) }); on(el, '#pc', () => { close(); o.close() }) })
}
