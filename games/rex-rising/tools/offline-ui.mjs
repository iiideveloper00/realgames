import {readFileSync} from 'node:fs'
import {Element} from './entry-dom.mjs'
import postcss from 'postcss'
import assert from 'node:assert/strict'

const css=postcss.parse(readFileSync('src/ui/style.css','utf8'))
const noop=()=>{}
export let writes=0
export const queries=[]
let safe={}
export function layout(w,h,sl=0,sr=0,st=0,sb=0){
  Object.assign(globalThis,{innerWidth:w,innerHeight:h})
  safe={'--sl':sl,'--sr':sr,'--st':st,'--sb':sb}
  // Resolve the absolute HUD rules, including the real short-screen overrides.
  for(const id of ['pause','act']){
    const props={}
    css.walkRules(rule=>{
      if(!rule.selectors.includes('#'+id))return
      const media=rule.parent.params?.match(/max-height:\s*(\d+)px/)
      if(media && h>+media[1])return
      rule.walkDecls(d=>props[d.prop]=d.value)
    })
    const px=k=>{
      const v=props[k].replace(/var\((--s.)\)/g,(_,name)=>safe[name]+'px')
      assert.match(v,/^(?:\d+px|calc\(\d+px \+ \d+px\))$/)
      return v.match(/\d+/g).reduce((n,x)=>n+Number(x),0)
    }
    const width=px('width'),height=px('height')
    const left=w-px('right')-width,top=props.top?px('top'):h-px('bottom')-height
    if(get(id))Object.assign(get(id),{offsetLeft:left,offsetTop:top,offsetWidth:width,offsetHeight:height})
  }
}
export class Rect {
  constructor(x=0,y=0,width=0,height=0){Object.assign(this,{x,y,width,height})}
  get left(){return this.x} get right(){return this.x+this.width}
  get top(){return this.y} get bottom(){return this.y+this.height}
  contains(x,y){return x>=this.left&&x<=this.right&&y>=this.top&&y<=this.bottom}
  overlaps(b){return this.left<b.right&&this.right>b.left&&this.top<b.bottom&&this.bottom>b.top}
}
const capture=new Map(),listeners=new Map(),nodes=new Map()
export const get=id=>nodes.get(id)??null
export function checkText(html){
  const lines=String(html).replace(/<\/?(?:br|div|p|h[1-6]|button|li)\b[^>]*>/gi,'\n').replace(/<[^>]+>/g,'').split('\n')
  for(const line of lines)if(/[一-龥]/.test(line))assert.ok([...line.trim()].length<=8,line)
}
const proto=Element.prototype,markup=Object.getOwnPropertyDescriptor(proto,'innerHTML')
const content=Object.getOwnPropertyDescriptor(proto,'textContent')
Object.defineProperty(proto,'textContent',{get:content.get,set(v){checkText(v);content.set.call(this,v)}})
Object.defineProperty(proto,'innerHTML',{
  get(){return this.html??''},
  set(v){
    checkText(v);writes++;this.html=v
    if(this.id)for(const [id,n] of nodes)if(n!==this && n.closest('#'+this.id)===this)nodes.delete(id)
    markup.set.call(this,v)
    const visit=n=>{if(n.id)nodes.set(n.id,n);n.children.forEach(visit)}
    visit(this)
    if(this.id==='hud'){

      layout(innerWidth,innerHeight,safe['--sl'],safe['--sr'],safe['--st'],safe['--sb'])
    }
  }
})
proto.getBoundingClientRect=function(){return new Rect(this.offsetLeft,this.offsetTop,this.offsetWidth,this.offsetHeight)}
proto.setPointerCapture=function(id){capture.set(id,this)}
proto.emit=function(type,extra={}){
  let stopped=false
  const e={type,pointerType:'touch',pointerId:1,preventDefault:noop,stopPropagation:()=>{stopped=true},...extra}
  e.target=capture.get(e.pointerId)??this
  if(type==='pointerdown')capture.set(e.pointerId,e.target)
  const fire=phase=>{for(const f of listeners.get(type+phase)??[])f(e)}
  fire(true)
  for(const f of e.target.events[type]??[])f(e)
  if(!stopped)fire(false)
  if(type==='pointerup'||type==='pointercancel')capture.delete(e.pointerId)
}
// Model the centered card button row in our offline DOM. Text is two full-width
// characters. Use shipped padding, margins, minimums and pointer overrides.
function ruleProps(...selectors){
  const props={}
  css.walkRules(rule=>{
    if(!rule.selectors.some(s=>selectors.includes(s)))return
    const media=rule.parent.params?.match(/max-height:\s*(\d+)px/)
    if(media&&innerHeight>+media[1])return
    const width=rule.parent.params?.match(/max-width:\s*(\d+)px/)
    if(width&&innerWidth>+width[1])return
    rule.walkDecls(d=>{if(!props[d.prop]?.important||d.important)props[d.prop]=d})
  })
  return Object.fromEntries(Object.entries(props).map(([k,d])=>[k,d.value]))
}
// Home, expanded choices and the widest (embedded) pause menu at zero safe insets.
export function checkShell(){
  const px=v=>Number(v.match(/(\d+)px/)[1])
  const check=boxes=>{
    const handle=new Rect(0,(innerHeight-58)/2,28,58)
    for(const [i,r] of boxes.entries()){
      assert.ok(r.width>=56&&r.height>=56&&r.left>=20&&r.top>=20&&r.right<=innerWidth-20&&r.bottom<=innerHeight-20)
      assert.ok(!r.overlaps(handle)&&!boxes.slice(0,i).some(b=>r.overlaps(b)))
    }
  }
  const go=ruleProps('.go'), start=ruleProps('#start'), portal=ruleProps('#portalTitle')
  const play=new Rect(px(go.left),innerHeight-px(go.bottom)-px(start.height),px(start['min-width']),px(start.height))
  assert.ok(play.height>=96)
  const home=new Rect(innerWidth-px(portal.right)-px(portal.width),px(portal.top),px(portal.width),px(portal.height))
  const choices=ruleProps('#den .choices'),option=ruleProps('#den .choices button')
  check([play,home,new Rect(play.right+2*px(go.gap)+8*18,play.top+20,56,56),
    ...Array.from({length:4},(_,i)=>new Rect(px(choices.left)+i*(px(choices.gap)+px(option.width)),innerHeight-px(choices.bottom)-px(option.height),px(option.width),px(option.height)))])
  const menu=ruleProps('#menu .acts'), b=ruleProps('#menu .acts button'), v=ruleProps('#menu .vol')
  const keys=Array.from({length:9},(_,i)=>new Rect(px(menu.left)+i*(px(b.width)+px(menu.gap)),px(menu.top),px(b.width),px(b.height)))
  check([...keys,new Rect(px(v.left),px(v.top),innerWidth*.38,3*56),new Rect(innerWidth/2,84,innerWidth/2-20,innerHeight-104)])
}
function cardRow(){
  const card=get('card'),buttons=card.querySelectorAll('button')
  const result=card.classList.contains('result')
  const box=ruleProps('#card','#card.on',...(result?['#hud #card.result']:[]))
  if(box.display==='none'||box.opacity==='0'||box['pointer-events']!=='auto')return []
  const { '--sl':left,'--sr':right,'--st':top,'--sb':bottom }=safe
  const row=buttons.map(b=>{
    const s=ruleProps('button','#hud button','#card button','#card #'+b.id,...(b.className?['#card button.'+b.className]:[]),
      ...(result?['#card.result button','#card.result button.'+b.className]:[]),
      ...(!get('hud').classList.contains('play')?['#hud:not(.play) button']:[]))
    const [py,px]=s.padding.split(' ').map(parseFloat),[mt,mx]=s.margin.split(' ').map(parseFloat)
    const font=parseFloat(s['font-size'])
    return {b,s,mx,mt:parseFloat(s['margin-top']??mt),w:Math.max(parseFloat(s['min-width']),(result&&b.className==='b2'?24:2*font)+2*px),
      h:Math.max(parseFloat(s['min-height']),(result&&b.className==='b2'?24:1.2*font)+2*py)}
  })
  const header=1.2*Math.max(30,Math.min(innerHeight*.085,58))+(card.querySelector('.un')?82:0)
  const total=row.reduce((sum,k)=>sum+k.w+2*k.mx,0)
  const [,padX,padY]=result?box.padding.split(' ').map(parseFloat):[0,0,0]
  let x=result?innerWidth-right-padX-total:(innerWidth+left-right-total)/2
  for(const {b,w,h,mx,mt} of row){
    Object.assign(b,{offsetLeft:x+mx,offsetTop:result?innerHeight-bottom-padY-h:(innerHeight+top-bottom+header+mt-h)/2,offsetWidth:w,offsetHeight:h})
    x+=w+2*mx
  }
  return row.filter(({s})=>s.display!=='none'&&s.visibility!=='hidden'&&s['pointer-events']==='auto')
}
export function hit(x,y){
  if(x<0||y<0||x>=innerWidth||y>=innerHeight)return null
  const visible=n=>{for(;n;n=n.parent)if(n.hidden||n.style.display==='none'||n.style.visibility==='hidden'||n.style.opacity==='0')return false;return true}
  const hud=get('hud')
  if(get('body').classList.contains('demo'))return null
  const play=visible(hud)&&hud.classList.contains('play')&&!hud.classList.contains('cine')
  const pause=get('pause'),card=get('card')
  if(play&&visible(pause)&&pause.getBoundingClientRect().contains(x,y))return pause
  if(visible(card)&&card.classList.contains('on')){
    for(const {b} of cardRow())if(visible(b)&&b.style.pointerEvents!=='none'&&b.getBoundingClientRect().contains(x,y))return b
    return card
  }
  if(play){
    for(const id of ['act']){
      const b=get(id)
      if(b&&visible(b)&&b.getBoundingClientRect().contains(x,y))return b
    }
  }
  return get('c')
}
export function cardTap(id){
  const b=get(id)
  assert.ok(b&&cardRow().some(row=>row.b===b),'disabled card control '+id)
  const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
  assert.ok(hit(x,y)===b&&r.width>=56&&r.height>=56,'occluded card control '+id)
  assert.ok(r.left>=20&&r.top>=20&&r.right<=innerWidth-20&&r.bottom<=innerHeight-20,'card bounds '+id)
  const pos={pointerId:2,clientX:x,clientY:y}
  b.emit('pointerdown',pos);b.emit('pointerup',pos)
  if(hit(x,y)===b)b.onclick()
}
export function button(id){
  const b=get(id),r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
  const target=hit(x,y),pos={pointerId:2,clientX:x,clientY:y}
  assert.ok(target===b && r.width>=56 && r.height>=56,'occluded or undersized '+id)
  target.emit('pointerdown',pos);assert.ok(b.classList.contains('dn'))
  get('c').emit('pointerup',pos);assert.ok(!b.classList.contains('dn'))
}
export function install(){
  nodes.clear();capture.clear();listeners.clear()
  for(const id of ['body','c','hud']){
    const e=new Element(id==='hud'?'div':id==='c'?'canvas':'body')
    e.id=id;nodes.set(id,e);if(id!=='body')get('body').append(e)
  }
  Object.assign(globalThis,{window:globalThis,addEventListener:(k,f,opt)=>{
      const key=k+(opt===true||!!opt?.capture)
      if(!listeners.has(key))listeners.set(key,[])
      listeners.get(key).push(f)
    },DOMRect:Rect,getComputedStyle:()=>({getPropertyValue:k=>String(safe[k])}),
    document:{createElement:k=>new Element(k),getElementById:id=>{queries.push(id);return get(id)},body:get('body'),
      querySelector:k=>k.includes(' ')?get('body').querySelector(k):get(k.slice(1))}})
  layout(915,412)
}
export function markerBounds(hud){
  const {mx,my}=hud
  const s=hud.arrowScale
  return get('mark').classList.contains('compact') ? new Rect(mx-16*s,my-15*s,32*s,30*s) : new Rect(mx-30,my-30,60,74)
}
export function checkLayout({Hud,Coach},camera,vector){
  assert.equal(get('missing'),null)
  assert.throws(()=>checkText('<span>一二三四</span><span>五六七八九</span>'))
  assert.ok(css.nodes.some(n=>n.selector==="#mark[data-mk]:not([data-mk='']) .mi"))
  const swipe=css.nodes.find(n=>n.name==='keyframes'&&n.params==='hw')
  const ends=swipe.nodes.map(n=>parseFloat(n.nodes[0].value.split('(')[1]))
  assert.ok(Math.max(...ends)-Math.min(...ends)>70)
  for(const size of [[640,300],[915,412],[568,320],[620,268],[620,268,12,44,8,22],[869,360,0,44,22,0],[915,412,44,0,0,24]]){
    layout(...size)
    const hud=new Hud(), c=new Coach({hud,stage:'adult',input:{}})
    assert.ok(get('hud').innerHTML.includes('<div id="mark" data-mk="">'))
    const ids=['act','pause'],rects=ids.map(id=>get(id).getBoundingClientRect())
    assert.ok(rects[0].width>=96 && rects[0].height>=96)
    for(const r of rects)assert.ok(r.width>=56&&r.height>=56&&r.top>=20&&r.bottom<=innerHeight-20)
    assert.ok(!rects[0].overlaps(rects[1]))
    for(const op of ['bite','rally','dodge','dive','echoRoar']){
      queries.length=0;c.demo(op)
      assert.ok(queries.includes('act') && rects[0].contains(c.hand.x,c.hand.y),op)
    }
    hud.show(true)
    const ax=rects[0].left+30, ay=rects[0].top+30
    assert.ok(hit(ax,ay)===get('act'))
    hud.cine(true);assert.ok(hit(ax,ay)!==get('act'));hud.cine(false)
    hud.card('<h2>無法存檔</h2>');assert.ok(hit(ax,ay)===get('card'));hud.card(null)
    const center=innerWidth/2
    hud.objective('歸隊');hud.pips(2,4)
    const beforeIcon=writes
    for(const icon of ['duo','', 'duo']){
      hud.mark(vector.set(0,1-2*66/innerHeight,0).unproject(camera),camera,10,0,undefined,icon)
      assert.equal(get('mark').dataset.mk,icon)
      assert.ok(get('mark').classList.contains('compact'))
      assert.equal(hud.mx,center)
      assert.ok(markerBounds(hud).top>=(size[4]??0)+56+12)
      hud.update(3)
    }
    assert.equal(writes-beforeIcon,1,'showing the same marker must reuse the SVG')
    if(innerWidth===640){
      const aim=vector.set(0,1-2*240/innerHeight,0).unproject(camera)
      const body=new Rect(center-30,184,60,65)
      hud.mark(aim,camera,8,0)
      const start=hud.my
      for(let i=1;i<=18;i++){
        hud.mark(aim,camera,8,1/60,body)
        assert.equal(hud.mx,center)
        if(i===1)assert.ok(hud.my<start && markerBounds(hud).bottom>body.top,'smooth lift')
      }
      assert.ok(!hud.compact && markerBounds(hud).bottom<=body.top,'lift within 0.3s')
    }
    hud.card('<h2>無法存檔</h2><div><button id="retrySave">重試</button><button id="leaveSave" class="b2">回巢</button></div>')
    assert.equal(hud.controls,undefined)
    hud.cine(true)
    let clicks=0
    for(const id of ['retrySave','leaveSave']){get(id).onclick=()=>clicks++;cardTap(id)}
    assert.equal(clicks,2)
    get('leaveSave').style.pointerEvents='none';assert.throws(()=>cardTap('leaveSave'))
    hud.cine(false);hud.card(null);assert.throws(()=>cardTap('retrySave'))
    hud.objective('')

    const joy=new Rect(hud.base[0]-64,hud.base[1]-64,128,128)
    for(const [x,y] of [[430,109],hud.base,[400,90],...rects.map(r=>[r.left+r.width/2,r.top+r.height/2])]){
      hud.mark(vector.set(2*x/innerWidth-1,1-2*y/innerHeight,0).unproject(camera),camera,10,0,undefined,'duo')
      const marker=markerBounds(hud)
      assert.ok(![...rects,joy].some(r=>r.overlaps(marker)),'marker '+size)
      assert.equal(hud.ar,Math.PI,'down arrow '+size)
      if(x>=51+(size[2]??0)&&x<=innerWidth-51-(size[3]??0))assert.ok(Math.abs(hud.mx-x)<.01)
    }
  }
  layout(915,412)
  console.log('5 CSS layouts: separate buttons, swipe path, markers and direction OK')
}
