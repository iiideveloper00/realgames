// 找出畫面各部分的顯示卡成本：不限速跑同一個場景，逐一藏掉再量每秒格數
import puppeteer from 'puppeteer-core'; import { execSync } from 'node:child_process'
// 和 phone.py 一樣用 Intel 內建顯示晶片
const LUID=execSync(`powershell -NoProfile -Command "(Get-ChildItem HKLM:/SOFTWARE/Microsoft/DirectX | Get-ItemProperty | ? { $_.Description -like 'Intel*' } | Sort LastSeen -Desc | Select -First 1).AdapterLuid"`).toString().trim()
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,userDataDir:'D:/ClaudeTemp/eh_c',args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu','--disable-gpu-vsync','--use-adapter-luid=0,'+LUID,'--disable-frame-rate-limit']}),p=await b.newPage()
p.on('pageerror',e=>console.log(e.message));await p.setViewport({width:915,height:412,deviceScaleFactor:1.75})
await p.goto('http://localhost:5315/stage.html?'+(process.argv[2]||'lm=tree&sky=clear&green=1&S=0.96&herd=1&yaw=1.2&cam=9,3,5&at=-3,1.6,-1'));await p.waitForFunction('window.S',{timeout:30000})
console.log(await p.evaluate(async()=>{
  const {sc}=S;sc.r.setPixelRatio(1.75);const gl=sc.r.getContext(),px=new Uint8Array(4),raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,200))
  const run=()=>{const f=()=>{sc.r.shadowMap.needsUpdate=sc.sun.castShadow;sc.render()};for(let i=0;i<5;i++)f();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const best=[];for(let k=0;k<5;k++){const t=performance.now();for(let i=0;i<12;i++)f();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);best.push((performance.now()-t)/12)}return Math.min(...best)}
  const kids=[['terrain',sc.terrain.mesh],...sc.grass.meshes.map((m,i)=>['grass'+i,m]),['flora',sc.flora.group],['sky',sc.sky.mesh],['water',sc.water.mesh],['象',sc.herds.adult.group],['juv',sc.herds.juv.group],['calf',sc.herds.calf.group],['puffs',sc.puffs.group]]
  const all=run(),out=[sc.r.getContext().getParameter(sc.r.getContext().getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL).slice(0,60)+' '+sc.r.domElement.width+'x'+sc.r.domElement.height+' 全部 '+all.toFixed(2)+'ms'];for(const [n,m] of kids){const v=m.visible;m.visible=false;out.push(n+' '+(all-run()).toFixed(2));m.visible=v}
  sc.sun.castShadow=false;out.push('影子 '+(all-run()).toFixed(2));out.push('再量全部 '+run().toFixed(2));window.requestAnimationFrame=raf;return out.join('  ')
}));await b.close()
