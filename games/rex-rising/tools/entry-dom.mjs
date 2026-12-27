// Only the markup and selectors used by the start screen. Missing nodes stay null.
import assert from 'node:assert/strict'

const noop=()=>{}
const voidTags=new Set(['input','br','img','meta','link','hr'])
function matches(e,s){
  if(s.startsWith('[')){
    const [,key,value]=s.match(/^\[data-([\w-]+)(?:="?([\w-]+)"?)?\]$/)
    return key in e.dataset && (value===undefined || e.dataset[key]===value)
  }
  const [,tag,id,cls]=s.match(/^([\w-]*)(?:#([\w-]+))?(?:\.([\w-]+))?$/)
  return (!tag||e.tag===tag)&&(!id||e.id===id)&&(!cls||e.classList.contains(cls))
}
export class Element {
  constructor(tag){this.tag=tag}
  children=[]; dataset={}; style={setProperty(k,v){this[k]=v}}; relList={supports:()=>true}
  events={}; id=''; className=''; hidden=false
  classList={
    contains:k=>this.className.split(/\s+/).includes(k),
    add:(...ks)=>{for(const k of ks)if(!this.classList.contains(k))this.className+=' '+k},
    remove:(...ks)=>{this.className=this.className.split(/\s+/).filter(k=>!ks.includes(k)).join(' ')},
    toggle:(k,on)=>this.classList[on?'add':'remove'](k)
  }
  addEventListener(t,f){(this.events[t]??=[]).push(f)}
  emit(type,data={}){for(const f of this.events[type]??[])f({target:this,type,...data})}
  closest(s){return matches(this,s)?this:this.parent?.closest(s)??null}
  getContext(){return {drawImage:noop}}
  getClientRects(){return this.hidden?[]:[{}]}
  get firstElementChild(){return this.children[0]??null}
  append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n)}}
  before(n){n.parent=this.parent;this.parent.children.splice(this.parent.children.indexOf(this),0,n)}
  after(n){n.parent=this.parent;this.parent.children.splice(this.parent.children.indexOf(this)+1,0,n)}
  remove(){this.parent.children.splice(this.parent.children.indexOf(this),1)}
  setAttribute(k,v){
    if(k.startsWith('data-'))this.dataset[k.slice(5)]=v
    else if(k==='class')this.className=v
    else if(k==='id')this.id=v
    else if(k==='hidden')this.hidden=true
  }
  cloneNode(deep){
    const n=Object.assign(new Element(this.tag),{className:this.className,id:this.id,dataset:{...this.dataset}})
    if(deep)for(const c of this.children)n.append(c.cloneNode(true))
    return n
  }
  set textContent(v){this.children=[];this.text=v}
  get textContent(){return this.text}
  set innerHTML(v){this.children=[];parse(this,String(v))}
  querySelectorAll(s){
    const [head,...tail]=s.split(' '), out=[]
    function visit(n){
      for(const child of n.children){
        if(matches(child,head))out.push(...(tail.length?child.querySelectorAll(tail.join(' ')):[child]))
        visit(child)
      }
    }
    visit(this)
    return out
  }
  querySelector(s){return this.querySelectorAll(s)[0]??null}
}
function parse(parent,html){
  const stack=[parent]
  for(const [raw,close,tag,attrs] of html.matchAll(/<(\/?)([\w-]+)([^>]*)>/g)){
    if(close){assert.equal(stack.pop().tag,tag);continue}
    const n=new Element(tag)
    for(const [,k,v] of attrs.matchAll(/([\w:-]+)(?:="([^"]*)")?/g))n.setAttribute(k,v??'')
    stack.at(-1).append(n)
    if(!voidTags.has(tag)&&!raw.endsWith('/>'))stack.push(n)
  }
  assert.equal(stack.length,1)
}
export function entryDOM(html,window,localStorage){
  const doc=new Element('document')
  doc.baseURI='https://offline.invalid/'
  doc.documentElement=new Element('html')
  doc.body=new Element('body')
  doc.append(doc.documentElement);doc.documentElement.append(doc.body)
  doc.createElement=tag=>new Element(tag)
  doc.getElementById=id=>doc.querySelector('#'+id)
  const body=html.split('<body>')[1].split('</body>')[0]
  window.document=doc
  for(const [i,part] of body.split(/<script[^>]*>([\s\S]*?)<\/script>/g).entries()){
    if(i%2===0)parse(doc.body,part)
    else new Function('window','document','localStorage','addEventListener','setInterval',part)(window,doc,localStorage,window.addEventListener,noop)
  }
  return doc
}
