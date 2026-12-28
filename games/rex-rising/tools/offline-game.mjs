import { install } from './offline-ui.mjs'
import { build } from 'vite'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

// Use the production classes with inert DOM/audio boundaries. Never construct a renderer.
const result=await build({configFile:false,logLevel:'error',
  plugins:[{name:'offline',enforce:'pre',transform(code,id){
    if(!id.replaceAll('\\','/').endsWith('/game/game.ts'))return
    const start=code.indexOf('this.r = new THREE.WebGLRenderer'),end=code.indexOf('this.input = new Input(canvas)',start)
    assert.ok(start>0&&end>start)
    return code.slice(0,start)+'this.r = {domElement:canvas,info:{}} as any; '+code.slice(end)
  },resolveId(id){if(id.endsWith('offline'))return 'offline'},load(id){
    if(id==='offline')return [
      'game/coach','game/game','game/save','game/brains','game/trek','game/hunt',
      'game/missions','game/input','game/actor','game/fx','core/audio','ui/hud','ui/map','world/terrain','world/plants','world/props','world/south'
    ].map(name=>'export * from "/src/'+name+'.ts"').join('\n')
  }}],build:{write:false,minify:false,lib:{entry:'offline',formats:['es']},
    rolldownOptions:{output:{codeSplitting:false}}}})
const src=(result[0]??result).output.find(x=>x.type==='chunk').code
const noop=()=>{}
install()

globalThis.fetch=async url=>new Response(readFileSync('public/'+url))
Object.defineProperty(globalThis,'localStorage',{value:{getItem:()=>null,setItem:noop,removeItem:noop}})
export {src}
