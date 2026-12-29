// node tools/shot.mjs artifacts/shots "first=__game.start('first')" "dance=await __game.go('dance','beat')"
// node tools/shot.mjs artifacts/shots --page=look.html?v=daisy,poppy
import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { resolve, sep, extname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const args=process.argv.slice(2)
const [out,...steps]=args.filter(v=>!v.startsWith('--'))
const option=k=>args.find(v=>v.startsWith('--'+k+'='))?.split('=').slice(1).join('=')
const pageName=option('page')||'index.html'
const preview=/^(look|bee)\.html(?:\?|$)/.test(pageName)
const root=fileURLToPath(new URL(preview?'../dist-look/':'../dist/',import.meta.url))
if (!out || !/^(index|look|bee)\.html(?:\?|$)/.test(pageName)) throw Error('用法：node tools/shot.mjs 輸出夾 "名稱=程式" … [--page=look.html?v=daisy,poppy] [--gpu=intel|auto|數字]')
if (!steps.length) steps.push(basename(pageName.split('?')[0],'.html')+'=')
await mkdir(out,{recursive:true})
const types={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.mp3':'audio/mpeg','.wasm':'application/wasm','.ktx2':'image/ktx2','.svg':'image/svg+xml'}
// 只讀成品。工作執行緒和相對網址也從同一個來源讀，不經 Vite。
const server=createServer(async(req,res)=>{
  try {
    const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname))
    if (!path.startsWith(resolve(root)+sep)) throw Error('path')
    const data=await readFile(path)
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'})
    res.end(data)
  } catch { res.writeHead(404); res.end() }
})
const flags=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--mute-audio']
const gpu=option('gpu')??(args.includes('--gpu')?'auto':'intel')
if (process.platform==='win32' && gpu!=='auto') {
  const luid=/^\d+$/.test(gpu)?gpu:execFileSync('powershell.exe',['-NoProfile','-Command',
    "(Get-ChildItem HKLM:/SOFTWARE/Microsoft/DirectX | Get-ItemProperty | Where-Object { $_.Description -like 'Intel*' } | Sort-Object LastSeen -Descending | Select-Object -First 1).AdapterLuid"
  ],{encoding:'utf8',windowsHide:true,timeout:5000}).trim()
  if (luid) flags.push('--use-adapter-luid=0,'+luid)
}
const errors=[]
let browser
const timeout=setTimeout(()=>{ console.error('截圖超過 55 秒'); browser?.process()?.kill(); server.close(); process.exit(1) },55000)
try {
  await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok))
  browser=await puppeteer.launch({
    executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless:true,args:flags,defaultViewport:{width:915,height:412,deviceScaleFactor:2,isMobile:true,hasTouch:true}
  })
  const page=await browser.newPage()
  page.on('pageerror',e=>errors.push(String(e)))
  await page.goto(`http://127.0.0.1:${server.address().port}/${pageName}`,{waitUntil:'load',timeout:20000})
  if (!preview) {
    await page.waitForFunction('window.__game || window.beeBoot?.failed',{timeout:18000})
    if (await page.evaluate(()=>window.beeBoot.failed)) throw Error('遊戲載入失敗')
  } else if (pageName.startsWith('look.html')) {
    await page.waitForSelector('body[data-ready="1"]',{timeout:18000})
  } else await page.waitForSelector('canvas',{timeout:10000})
  for (const step of steps) {
    const i=step.indexOf('='), name=step.slice(0,i), code=step.slice(i+1)
    if (i<=0 || /[\\/:*?"<>|]/.test(name) || name==='..') throw Error('截圖名稱無效：'+name)
    if (code.trim()) {
      // 單一運算式也等 Promise；多行腳本可自行 await 切場、調鏡頭。
      await page.evaluate(async source=>{
        const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor
        let run
        try { run=new AsyncFunction('return ('+source+'\n)') }
        catch { run=new AsyncFunction(source) }
        await run()
      },code)
    }
    if (preview) await page.waitForNetworkIdle({idleTime:180,timeout:5000})
    await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))))
    if (errors.length) throw Error(errors.join('\n'))
    const path=resolve(out,name+'.png')
    await page.screenshot({path})
    console.log(path)
  }
} finally {
  await browser?.close()
  server.close()
  clearTimeout(timeout)
}
