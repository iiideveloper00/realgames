// 清空存檔、點「玩」之後完全不操作 60 秒，拍第 3、10、20、40、60 秒；另拍首頁、小螢幕、家、每日。node tools/idle.mjs
import { createServer } from 'node:http'; import { readFile, mkdir, rm } from 'node:fs/promises'; import { resolve, extname } from 'node:path'; import puppeteer from 'puppeteer-core'
const out='.phone/idle',T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.webp':'image/webp','.wasm':'application/wasm','.ktx2':'image/ktx2','.mp3':'audio/mpeg'}
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true})
const srv=createServer(async(q,r)=>{try{const p=new URL(q.url,'http://x').pathname,b=await readFile(resolve('dist','.'+(p==='/'?'/index.html':p)));r.writeHead(200,{'Content-Type':T[extname(p)]??'text/html'}).end(b)}catch{r.writeHead(404).end()}});await new Promise(o=>srv.listen(0,'127.0.0.1',o))
const br=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']})
const kill=setTimeout(()=>{br.process()?.kill();process.exit(1)},110000),wait=ms=>new Promise(o=>setTimeout(o,ms)),errs=new Set()
const open=async(w,h)=>{const c=await br.createBrowserContext(),p=await c.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});p.on('pageerror',e=>errs.add(String(e).slice(0,200)));p.on('console',m=>m.type()==='error'&&errs.add(m.text().slice(0,200)+' '+(m.location().url??'')));await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`);await p.waitForFunction('window.__game',{timeout:20000});return p}
const play=async p=>{const b=await p.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.offsetWidth>60).sort((a,b)=>b.offsetWidth*b.offsetHeight-a.offsetWidth*a.offsetHeight)[0],r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,e.textContent]});await p.touchscreen.tap(b[0],b[1])}
const a=await open(915,412);await wait(2500);await a.screenshot({path:`${out}/00_title.png`});await play(a)
const t0=Date.now();for(const s of[3,10,20,40,60]){await wait(s*1000-(Date.now()-t0));await a.screenshot({path:`${out}/${String(s).padStart(2,'0')}s.png`})}
await a.close()
const b=await open(640,300);await wait(2000);await b.screenshot({path:`${out}/s0_title.png`})
for(const[n,l,k]of[['dance','dance','stage'],['beat','dance','beat'],['ball','hornet','ball']]){await b.evaluate((l,k)=>window.__game.go(l,k),l,k);await wait(1200);await b.screenshot({path:`${out}/s_${n}.png`})}
console.log([...errs].join('\n')||'ok');await br.close();srv.close();clearTimeout(kill)
