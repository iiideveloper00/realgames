/** 放進入口網站的樣子：https＋子路徑＋同源 iframe。node tools/embed.mjs [dist]（憑證由 openssl 臨時產生，放 .tmp） */
import https from 'node:https'
import {createRequire} from 'node:module'
import {readFileSync,existsSync,mkdirSync} from 'node:fs'
import {extname,join} from 'node:path'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const dir=process.argv[2]||'dist',SUB='/play/meerkat-family/'
mkdirSync('.tmp',{recursive:true})
if(!existsSync('.tmp/key.pem'))execFileSync('C:/Program Files/Git/usr/bin/openssl.exe',['req','-x509','-newkey','rsa:2048','-nodes','-keyout','.tmp/key.pem','-out','.tmp/cert.pem','-days','3','-subj','/CN=localhost'],{stdio:'ignore'})
const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.mp3':'audio/mpeg','.bin':'application/octet-stream'},miss=[],outside=[]
const srv=https.createServer({key:readFileSync('.tmp/key.pem'),cert:readFileSync('.tmp/cert.pem')},(q,r)=>{
  const u=decodeURIComponent(q.url.split('?')[0])
  if(u==='/'){r.writeHead(200,{'content-type':'text/html'});return r.end(`<!doctype html><link rel=icon href="data:,"><style>*{margin:0}iframe{width:100vw;height:100vh;border:0}</style><iframe src="${SUB}"></iframe><script>window.got=[];addEventListener('message',e=>got.push(e.data))</script>`)}
  const f=u.startsWith(SUB)?join(dir,u.slice(SUB.length)||'index.html'):''
  if(!f||!existsSync(f)){miss.push(u);r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':M[extname(f)]||'application/octet-stream'});r.end(readFileSync(f))
}).listen(0)
await new Promise(r=>srv.once('listening',r))
const top=`https://localhost:${srv.address().port}/`,errs=[]
const b=await createRequire('E:/1000_claude/realgames/falcon-sky/package.json')('puppeteer-core').launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',acceptInsecureCerts:true,args:['--ignore-certificate-errors','--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']})
const watch=p=>{p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(['error','warn'].includes(m.type()))errs.push(m.text().slice(0,200))});p.on('request',r=>{if(!r.url().startsWith(top)&&!/^(data|blob):/.test(r.url()))outside.push(r.url())})}
const open=async url=>{const p=await b.newPage();watch(p);await p.setViewport({width:915,height:412,deviceScaleFactor:1,isMobile:true,hasTouch:true,isLandscape:true});await p.goto(url);return p}
const seen=(f,id)=>f.evaluate(i=>{const e=document.getElementById(i);return !!e&&!e.hidden&&e.getBoundingClientRect().width>40&&getComputedStyle(e).display!=='none'},id)
try{
  const p=await open(top);let f
  for(let i=0;i<200&&!(f=p.frames().find(x=>x.url().includes(SUB)));i++)await new Promise(r=>setTimeout(r,50))
  await f.waitForFunction('window.__game',{timeout:40000});await new Promise(r=>setTimeout(r,600))
  assert(await seen(f,'portal'),'嵌入時首頁要有主頁鈕')
  await f.evaluate(()=>document.getElementById('portal').click());await p.waitForFunction("got.some(m=>m.type==='portal-home')",{timeout:3000})
  await f.evaluate(()=>document.getElementById('play').click());await f.waitForFunction("__game.stats().mode==='play'",{timeout:8000})
  await p.evaluate(()=>frames[0].postMessage({type:'portal-pause',paused:true},origin));await f.waitForFunction('__game.stats().paused',{timeout:3000})
  await p.evaluate(()=>frames[0].postMessage({type:'portal-pause',paused:false},origin));await f.waitForFunction('!__game.stats().paused',{timeout:3000})
  await f.evaluate(()=>document.getElementById('pause').click());await new Promise(r=>setTimeout(r,300))
  assert(await seen(f,'home'),'暫停頁要有主頁鈕')
  await p.evaluate(()=>{got.length=0});await f.evaluate(()=>document.getElementById('home').click());await p.waitForFunction("got.some(m=>m.type==='portal-home')",{timeout:3000})
  await p.screenshot({path:'.tmp/embed.jpg',type:'jpeg'});await p.close()
  const q=await open(top+SUB.slice(1));await q.waitForFunction('window.__game',{timeout:40000})
  assert(!await seen(q,'portal'),'自己開時不該出現主頁鈕')
  assert.deepEqual(miss,[]);assert.deepEqual(outside,[]);assert.deepEqual(errs,[])
  console.log('https 子路徑、嵌入、主頁鈕、暫停訊息：全部通過')
}finally{console.log({miss,outside,errs});await b.close();srv.close()}
process.exit(0)
