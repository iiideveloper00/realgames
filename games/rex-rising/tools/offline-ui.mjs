import {readFileSync} from 'node:fs'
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
  for(const id of ['pause','mini','act','skill']){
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
    Object.assign(get(id),{offsetLeft:left,offsetTop:top,offsetWidth:width,offsetHeight:height})
  }
}
export class Rect {
  constructor(x=0,y=0,width=0,height=0){Object.assign(this,{x,y,width,height})}
  get left(){return this.x} get right(){return this.x+this.width}
  get top(){return this.y} get bottom(){return this.y+this.height}
  contains(x,y){return x>=this.left&&x<=this.right&&y>=this.top&&y<=this.bottom}
  overlaps(b){return this.left<b.right&&this.right>b.left&&this.top<b.bottom&&this.bottom>b.top}
}
const nodes=new Map(), capture=new Map(), listeners=new Map()
export function get(id){if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)}
function element(){
  const children=new Map(), classes=new Set(),handlers={}
  let html='',text=''
  const checkText=v=>{
    for(const line of String(v).split(/<[^>]+>/))if(/[一-龥]/.test(line))assert.ok([...line.trim()].length<=8,line)
  }
  return {
    style:{setProperty(k,v){this[k]=v}},dataset:{},setAttribute:noop,
    get className(){return [...classes].join(' ')},
    set className(v){classes.clear();for(const k of v.split(' '))if(k)classes.add(k)},
    classList:{toggle:(k,v)=>v?classes.add(k):classes.delete(k),contains:k=>classes.has(k),
      add:(...ks)=>ks.forEach(k=>classes.add(k)),remove:(...ks)=>ks.forEach(k=>classes.delete(k))},
    get textContent(){return text},set textContent(v){checkText(v);text=v},
    get innerHTML(){return html},set innerHTML(v){checkText(v);writes++;html=v},
    append(e){if(e.id)nodes.set(e.id,e)},
    querySelector(k){if(!children.has(k))children.set(k,element());return children.get(k)},
    get firstElementChild(){return this.querySelector(':first')},
    addEventListener(k,f){handlers[k]=f},
    setPointerCapture(id){capture.set(id,this)},
    emit(type,extra={}){
      let stopped=false
      const e={type,pointerType:'touch',pointerId:1,preventDefault:noop,stopPropagation:()=>{stopped=true},...extra}
      e.target=capture.get(e.pointerId)??this
      if(type==='pointerdown')capture.set(e.pointerId,e.target)
      const fire=phase=>{for(const f of listeners.get(type+phase)??[])f(e)}
      fire(true)
      if(e.target===this)handlers[type]?.(e)
      else e.target.dispatch(e)
      if(!stopped)fire(false)
      if(type==='pointerup'||type==='pointercancel')capture.delete(e.pointerId)
    },
    dispatch(e){handlers[e.type]?.(e)},
    getBoundingClientRect(){return new Rect(this.offsetLeft,this.offsetTop,this.offsetWidth,this.offsetHeight)}
  }
}
export function install(){
  nodes.clear();capture.clear();listeners.clear()
  Object.assign(globalThis,{window:globalThis,addEventListener:(k,f,opt)=>{
      const key=k+(opt===true||!!opt?.capture)
      if(!listeners.has(key))listeners.set(key,[])
      listeners.get(key).push(f)
    },DOMRect:Rect,
    getComputedStyle:()=>({getPropertyValue:k=>String(safe[k])}),
    document:{createElement:element,getElementById:id=>{queries.push(id);return get(id)},body:get('body'),querySelector:k=>get(k.slice(1))}})
  layout(915,412)
}
export function checkLayout({Hud,Coach},camera,vector){
  const swipe=css.nodes.find(n=>n.name==='keyframes'&&n.params==='hw')
  const ends=swipe.nodes.map(n=>parseFloat(n.nodes[0].value.split('(')[1]))
  assert.ok(Math.max(...ends)-Math.min(...ends)>70)
  for(const size of [[568,320],[620,268],[620,268,12,44,8,22],[869,360,0,44,22,0],[915,412,44,0,0,24]]){
    layout(...size)
    const hud=new Hud(), c=new Coach({hud,stage:'adult',input:{}})
    assert.ok(get('hud').innerHTML.includes('<div id="mark" data-mk="">'))
    const ids=['act','skill','mini','pause'],rects=ids.map(id=>get(id).getBoundingClientRect())
    for(const [i,r] of rects.entries()){
      assert.ok(r.width>=56&&r.height>=56&&r.top>=0&&r.bottom<=innerHeight)
      for(const b of rects.slice(i+1))assert.ok(!r.overlaps(b),ids[i])
    }
    for(const [i,op] of ['bite','rally','map'].entries()){
      queries.length=0;c.demo(op)
      assert.ok(queries.includes(ids[i]) && rects[i].contains(c.hand.x,c.hand.y),op)
    }
    c.demo('look')
    for(let x=Math.min(...ends);x<=Math.max(...ends);x++)
      assert.ok(!rects.some(r=>r.contains(c.hand.x+x,c.hand.y)),'swipe '+size)
    const swipeRect=new Rect(c.hand.x-95,c.hand.y-6,190,12)
    const joy=new Rect(hud.base[0]-64,hud.base[1]-64,128,128)
    for(const [x,y] of [[430,109],hud.base,[400,90],...rects.map(r=>[r.left+r.width/2,r.top+r.height/2])]){
      hud.mark(vector.set(2*x/innerWidth-1,1-2*y/innerHeight,0).unproject(camera),camera,10,0,undefined,'duo')
      const {mx,my,ar}=hud, icon=get('mark').dataset.mk
      const marker=new Rect(mx-24,my-(icon?62:18),48,icon?80:36)
      assert.ok(![...rects,swipeRect,joy].some(r=>r.overlaps(marker)),'marker '+size)
      if(Math.hypot(x-mx,y-my)>1)assert.ok(Math.cos(ar-Math.atan2(x-mx,my-y))>.995,'arrow '+size)
    }
  }
  layout(915,412)
  console.log('5 CSS layouts: separate buttons, swipe path, markers and direction OK')
}
