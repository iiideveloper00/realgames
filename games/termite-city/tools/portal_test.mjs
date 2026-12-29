// 模擬入口網站：https 子路徑＋iframe。檢查全部檔案都用相對路徑、主頁鈕會通知外層、portal-pause 會停。
import {createRequire} from 'node:module'
import {readFileSync,existsSync} from 'node:fs'
import {extname,join} from 'node:path'
import assert from 'node:assert/strict'
const puppeteer=createRequire(import.meta.url)('puppeteer-core')
const site='https://portal.test/games/termite-city/'
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.wasm':'application/wasm','.mp3':'audio/mpeg','.json':'application/json'}
const browser=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',
  args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']})
try {
  const page=await browser.newPage()
  await page.setViewport({width:915,height:412,isMobile:true,hasTouch:true,isLandscape:true})
  const stray=[],errors=[],served=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.setRequestInterception(true)
  page.on('request',r=>{
    const url=r.url().split('?')[0]
    if (/^(blob|data|about):/.test(url)) return r.continue()
    if (url==='https://portal.test/') return r.respond({contentType:'text/html',
      body:'<body style="margin:0"><script>window.got=[];onmessage=e=>got.push(e.data)</script><iframe allow="fullscreen;autoplay" style="border:0;width:100vw;height:100vh" src="games/termite-city/index.html"></iframe>'})
    const file=url.startsWith(site)?join('dist',decodeURIComponent(url.slice(site.length))):''
    if (!file || !existsSync(file)) { if (!url.endsWith('favicon.ico')) stray.push(url); return r.respond({status:404}) }
    served.push(url)
    return r.respond({contentType:types[extname(file)]??'application/octet-stream',body:readFileSync(file)})
  })
  await page.goto('https://portal.test/')
  const frame=page.frames().find(f=>f.url().startsWith(site))
  await frame.waitForFunction(()=>window.__game?.state().ready,{timeout:60000})
  const visible=id=>frame.$eval('#'+id,o=>{const r=o.getBoundingClientRect();return !o.hidden && r.width>=40 && document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===o})
  assert.ok(await visible('homePortal'),'首頁看得到主頁鈕')
  await frame.click('#homePortal')
  await page.waitForFunction(()=>got.some(d=>d.type==='portal-home'))
  await frame.click('#play')
  await frame.waitForFunction(()=>window.__game.state().mode==='play')
  await page.evaluate(()=>frames[0].postMessage({type:'portal-pause',paused:true},location.origin))
  await frame.waitForFunction(()=>window.__game.state().paused)
  await page.evaluate(()=>frames[0].postMessage({type:'portal-pause',paused:false},location.origin))
  await frame.waitForFunction(()=>!window.__game.state().paused)
  await frame.click('#pause')
  assert.ok(await visible('portal'),'暫停選單看得到主頁鈕')
  await frame.click('#portal')
  await page.waitForFunction(()=>got.filter(d=>d.type==='portal-home').length===2)
  await page.screenshot({path:'artifacts/shots/portal.jpg',type:'jpeg'})
  for (const n of [2,3,4,5,6]) { await frame.evaluate(n=>window.__game.level(n),n); await new Promise(r=>setTimeout(r,1500)) }
  assert.deepEqual(stray,[]); assert.deepEqual(errors,[])
  // 直接開（不在框裡）時不該有主頁鈕
  const alone=await browser.newPage()
  await alone.setRequestInterception(true)
  alone.on('request',r=>{const f=join('dist',r.url().split('?')[0].slice(site.length)||'index.html')
    return /^(blob|data):/.test(r.url())?r.continue():existsSync(f)?r.respond({contentType:types[extname(f)]??'application/octet-stream',body:readFileSync(f)}):r.respond({status:404})})
  await alone.goto(site+'index.html')
  await alone.waitForFunction(()=>window.__game)
  assert.ok(await alone.$eval('#homePortal',o=>o.hidden))
  console.log('入口網站子路徑、主頁鈕、暫停通過；檔案',new Set(served).size)
} finally { await browser.close() }
