/** 配樂檢查：開正式版 dist，量各場景實際播哪首、配樂與其他聲音各多大、混音峰值。node tools/mix.mjs */
import http from 'node:http'
import {createRequire} from 'node:module'
import {readFileSync,existsSync} from 'node:fs'
import {extname,join} from 'node:path'
import assert from 'node:assert/strict'
const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg'},errs=[],early=[]
let playing=false
const srv=http.createServer((q,r)=>{
  const u=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html',f=join('dist',u)
  if(/(home|watch|cobra)\.mp3/.test(u)&&!playing)early.push(u)
  if(!existsSync(f)){if(u!=='favicon.ico')errs.push('404 '+u);r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':M[extname(f)]||'application/octet-stream'});r.end(readFileSync(f))
}).listen(0)
await new Promise(r=>srv.once('listening',r))
const b=await createRequire('E:/1000_claude/realgames/falcon-sky/package.json')('puppeteer-core').launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--mute-audio','--autoplay-policy=no-user-gesture-required']})
try{
  const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message))
  await p.setViewport({width:915,height:412,deviceScaleFactor:1,isMobile:true,hasTouch:true,isLandscape:true})
  await p.evaluateOnNewDocument(()=>{
    // 檔名 → 解碼後的緩衝 → 音源 → 增益節點，分成配樂與其他兩路量
    const tag=new WeakMap(),A=window.__mix={gain:{}},of=Response.prototype.arrayBuffer,od=BaseAudioContext.prototype.decodeAudioData,oc=AudioNode.prototype.connect
    Response.prototype.arrayBuffer=async function(){const b=await of.call(this),m=/audio\/(\w+)\.mp3/.exec(this.url);if(m)tag.set(b,m[1]);return b}
    BaseAudioContext.prototype.decodeAudioData=async function(b){const n=tag.get(b),r=await od.call(this,b);if(n)tag.set(r,n);return r}
    AudioNode.prototype.connect=function(to,...a){
      if(this.buffer&&tag.has(this.buffer)){const n=tag.get(this.buffer);tag.set(to,n);if(this.loop)A.gain[n]=to.gain}
      if(to===this.context.destination&&tag.has(this)){
        for(const k of ['music','other','all'])if(!A[k]){A[k]=this.context.createAnalyser();A[k].fftSize=32768}
        oc.call(this,A[/^(home|watch|cobra)$/.test(tag.get(this))?'music':'other']);oc.call(this,A.all)
      }
      return oc.call(this,to,...a)
    }
    A.read=async()=>{const s={music:0,other:0,all:0},f=new Float32Array(32768);let peak=0,n=0
      for(;n<6;n++){await new Promise(r=>setTimeout(r,500));for(const k in s){A[k].getFloatTimeDomainData(f);for(const v of f){s[k]+=v*v;if(k==='all')peak=Math.max(peak,Math.abs(v))}}}
      const db=v=>+(10*Math.log10(v/(n*32768)+1e-12)).toFixed(1)
      return {music:db(s.music),other:db(s.other),peak:+peak.toFixed(2),on:Object.keys(A.gain).filter(k=>/^(home|watch|cobra)$/.test(k)&&A.gain[k].value>.02).join('+')}}
  })
  await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForFunction('window.__game',{timeout:60000});await new Promise(r=>setTimeout(r,800))
  playing=true;await p.evaluate(()=>document.getElementById('play').click())
  await p.waitForFunction("['home','watch','cobra'].every(n=>__mix.gain[n])",{timeout:20000})
  const bad=[]
  for(const [name,args,want] of [['第一關',[1,'dig',0,0],'home'],['站哨',[2,'horizon',3.4],'watch'],['蠍子課',[3,'pin',0],'home'],['保母',[4,'sweep',.33,3],'home'],['眼鏡蛇',[5,'highest',0,5],'cobra'],['洞穴',[5,'den',2,0,3],'home']]){
    await p.evaluate(a=>__game.scene(...a),args);await new Promise(r=>setTimeout(r,2600))
    const r=await p.evaluate(()=>__mix.read()),s=await p.evaluate(()=>{const s=__game.stats();return `${s.level}/${s.kind}`});console.log(name,s,JSON.stringify(r))
    if(r.on!==want)bad.push(`${name} 播的是 ${r.on||'無'}`);if(r.peak>=1)bad.push(name+' 峰值超過 1');if(r.music<-45)bad.push(name+' 配樂太小聲')
  }
  assert.deepEqual(early,[],'開玩前不該下載配樂');assert.deepEqual(errs,[]);assert.deepEqual(bad,[]);console.log('配樂與混音：全部通過')
}finally{await b.close();srv.close()}
