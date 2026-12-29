/** 找出每格時間花在哪：node tools/prof.mjs <dist 夾> "<進場的程式>" [秒]。內建顯示晶片、處理器降速 4 倍（和 phone.py 同條件） */
import {createRequire} from 'node:module'
import {readFileSync,existsSync} from 'node:fs'
import {extname,join} from 'node:path'
import {execSync} from 'node:child_process'
const puppeteer=createRequire('E:/1000_claude/realgames/falcon-sky/package.json')('puppeteer-core')
const [dir,js='window.__game.jump(1,0)',sec='3']=process.argv.slice(2)
const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg'}
const id=execSync(`powershell -NoProfile -Command "(Get-ChildItem HKLM:/SOFTWARE/Microsoft/DirectX | Get-ItemProperty | ? { $_.Description -like 'Intel*' } | Sort LastSeen -Desc | Select -First 1).AdapterLuid"`).toString().trim()
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--mute-audio','--use-adapter-luid=0,'+id]})
const end=setTimeout(()=>{b.process()?.kill();process.exit(3)},70000)
const p=await b.newPage();await p.setViewport({width:915,height:412,deviceScaleFactor:2.625,isMobile:true,hasTouch:true,isLandscape:true})
await p.setRequestInterception(true)
p.on('request',r=>{const u=new URL(r.url());if(u.protocol==='blob:'||u.protocol==='data:')return r.continue();let f=join(dir,decodeURIComponent(u.pathname));if(u.pathname.endsWith('/'))f=join(f,'index.html');if(u.host!=='localhost:5999'||!existsSync(f)){console.log('缺',u.href);return r.respond({status:404,body:''})}r.respond({status:200,contentType:M[extname(f)]||'application/octet-stream',body:readFileSync(f)})})
const c=await p.createCDPSession(),t0=Date.now()
await p.goto('http://localhost:5999/');await p.waitForFunction('window.__game',{timeout:40000});console.log('載入',Date.now()-t0,'ms')
await c.send('Emulation.setCPUThrottlingRate',{rate:4})
await p.evaluate(js+';0');await new Promise(r=>setTimeout(r,900))
await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:200});await c.send('Profiler.start')
await new Promise(r=>setTimeout(r,+sec*1000))
const {profile:q}=await c.send('Profiler.stop'),n=new Map(q.nodes.map(x=>[x.id,x])),par=new Map()
for(const x of q.nodes)for(const k of x.children||[])par.set(k,x.id)
const self={},tot={};let sum=0
q.samples.forEach((s,i)=>{const d=q.timeDeltas[i];sum+=d;const name=x=>{const f=n.get(x).callFrame;return f.functionName+':'+f.lineNumber};self[name(s)]=(self[name(s)]||0)+d;const seen=new Set();for(let x=s;x;x=par.get(x)){const k=name(x);if(!seen.has(k)){seen.add(k);tot[k]=(tot[k]||0)+d}}})
const show=(t,o,m)=>console.log(t+'\n'+Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,m).map(([k,v])=>(v/sum*100).toFixed(1).padStart(6)+'% '+k).join('\n'))
show('自己',self,22);show('含下層',tot,30)
clearTimeout(end);await b.close();process.exit(0)
