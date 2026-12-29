// 主執行緒剖析：哪個函式最花時間（用開發版，名字才看得懂）
import puppeteer from 'puppeteer-core'
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,userDataDir:'D:/ClaudeTemp/eh_p',args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']}),p=await b.newPage()
await p.setViewport({width:915,height:412,deviceScaleFactor:1.75,isMobile:true,hasTouch:true});await p.goto('http://localhost:5315/');await p.waitForFunction('window.__game?.ready',{timeout:40000})
await p.evaluate(l=>{__game.play(l);__game.step(3);__game.auto(true)},+(process.argv[2]||6));await new Promise(r=>setTimeout(r,3000))
const c=await p.createCDPSession();await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:250});await c.send('Profiler.start');const f0=await p.evaluate('__game.stats().frames');await new Promise(r=>setTimeout(r,10000));const f1=await p.evaluate('__game.stats().frames'),{profile:P}=await c.send('Profiler.stop')
const N=new Map(P.nodes.map(n=>[n.id,n])),T=new Map();P.samples.forEach((s,i)=>{const n=N.get(s),k=n.callFrame.functionName+' '+n.callFrame.url.split('/').pop().split('?')[0]+':'+n.callFrame.lineNumber;T.set(k,(T.get(k)||0)+P.timeDeltas[i])})
const fr=f1-f0;console.log('格數',fr);for(const [k,v] of [...T].sort((a,b)=>b[1]-a[1]).slice(0,26))console.log((v/1000/fr).toFixed(3),'ms/格',k)
await b.close()
