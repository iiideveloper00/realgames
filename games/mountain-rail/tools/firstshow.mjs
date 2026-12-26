// 照正常流程玩，每種畫面第一次出現時，顯示卡行程畫介面花幾毫秒：node tools/firstshow.mjs [網址]（>25 就是會停格的，要加進 ui.ts 的 prime）
import puppeteer from 'puppeteer-core'
import { createReadStream, rmSync } from 'fs'
import { createInterface } from 'readline'
const url = process.argv[2] ?? 'http://localhost:5316/', wait = ms => new Promise(r => setTimeout(r, ms)), out = `shots/first_${process.pid}.json`
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', protocolTimeout: 120000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] })
const p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.setViewport({ width: 640, height: 360, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, isLandscape: true })
await p.evaluateOnNewDocument(() => { const F = window.__F = []; let l = 0; const f = t => { if (l) F.push([l, t - l]); l = t; requestAnimationFrame(f) }; requestAnimationFrame(f); performance.mark('ZERO') })
await p.tracing.start({ path: out, categories: ['gpu', 'skia', 'blink.user_timing', 'disabled-by-default-gpu.service', '__metadata'] })
await p.goto(url, { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 200 && !(await p.evaluate('!!window.__game?.hotMs').catch(() => 0)); i++) await wait(200); await wait(1200)
const step = async (n, js, ms = 700) => { await p.evaluate((n, js) => { performance.mark('步 ' + n); (0, eval)(js) }, n, js).catch(e => errs.push(n + ' ' + e.message)); await wait(ms) }, G = 'const G=__game,g=G.g;'
await step('首頁放著', '1', 1500)
for (const n of ['map', 'day', 'shop', 'garage']) { await step(n, `(()=>{${G}g.${n}()})()`, 900); await step(n + '→首頁', `(()=>{${G}g.title()})()`, 500) }
await step('首頁設定', `(()=>{${G}g.settings(()=>g.title())})()`); await step('設定→首頁', `(()=>{${G}g.title()})()`, 500)
await step('出發', `(()=>{${G}g.save.stars={};g.save.seen=[];g.start(G.MISSIONS[0])})()`, 3500)
await step('加分跳字', `(()=>{${G}g.bonus(5)})()`, 1900); await step('提示字', `(()=>{${G}G.ui.say('前方落石')})()`, 900); await step('整排儀表', `(()=>{${G}g.goT=11.9;g.solo=false;for(const e of document.querySelectorAll('#hud .wait'))e.classList.remove('wait')})()`, 1500)
await step('警示紅框', `document.getElementById('vig').style.opacity=.9`); await step('紅框收起', `document.getElementById('vig').style.opacity=''`, 300)
await step('大地圖', `(()=>{${G}g.route()})()`, 1200); await step('地圖→開車', `(()=>{${G}g.resume()})()`, 500); await step('暫停', `(()=>{${G}g.pause()})()`); await step('車上設定', `(()=>{${G}g.settings(()=>g.resume(),true)})()`); await step('設定→開車', `(()=>{${G}g.resume()})()`, 500)
await step('失敗', `(()=>{${G}g.fail('missed')})()`, 4500)
await step('結算', `(()=>{${G}g.auto=true;g.save.stars={m1:1};G.go(0);G.run(500,"g.dw&&g.i===g.m.steps.length-1");g.fast=false})()`, 9000)
const F = await p.evaluate('__F'); await p.tracing.stop(); await b.close()
let z = 0; const E = [], U = []; for await (let l of createInterface({ input: createReadStream(out) })) for (let s of l.split(/(?<=\}),(?=\{"args")/)) { const i = s.indexOf('{'); if (i < 0) continue; s = s.slice(s.startsWith('{"traceEvents":[') ? 16 : i).replace(/,\s*$/, '').replace(/\],"metadata".*$/, ''); let e; try { e = JSON.parse(s) } catch { continue } if (e.cat?.includes('user_timing')) { if (e.name === 'ZERO' && !z) z = e.ts - (e.args?.data?.startTime ?? 0) * 1000; if (e.name.startsWith('步')) U.push(e) } if (e.ph === 'X' && (/DoEndRasterCHROMIUM$/.test(e.name) || e.name === 'SkiaOutputSurfaceImplOnGpu::SwapBuffers' || e.name === 'SkiaOutputSurfaceImplOnGpu::FinishPaintCurrentFrame')) E.push(e) }
U.sort((a, b) => a.ts - b.ts); U.forEach((u, i) => { const e1 = U[i + 1]?.ts ?? Infinity, L = E.filter(e => e.ts >= u.ts && e.ts < e1).map(e => Math.round(e.dur / 1000)).sort((a, b) => b - a), a = (u.ts - z) / 1000, c = (e1 - z) / 1000, fr = Math.max(0, ...F.filter(q => q[0] >= a - 5 && q[0] < c).map(q => q[1])); console.log((L[0] ?? 0) > 25 ? '慢' : '  ', '畫介面', String(L[0] ?? 0).padStart(4), '毫秒｜最長一格', String(Math.round(fr)).padStart(4), '毫秒｜', u.name.slice(2), L.slice(1, 4).filter(v => v > 10).join(' ')) }); console.log('錯誤:', errs.join('; ') || '無'); rmSync(out)
