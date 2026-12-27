// 內建顯示晶片：一項一項關掉，量每一項花多少毫秒。 node tools/t_gpu.mjs <dist> <任務編號,逗號> [變化1,變化2]
import { open, wait } from './chrome.mjs'
import { execSync } from 'node:child_process'
const [dir, ms = '0,2', only = ''] = process.argv.slice(2)
const LUID = execSync(`powershell -NoProfile -Command "(Get-ChildItem HKLM:/SOFTWARE/Microsoft/DirectX | Get-ItemProperty | ? { $_.Description -like 'Intel*' } | Sort LastSeen -Desc | Select -First 1).AdapterLuid"`).toString().trim()
const { b, p, errors } = await open(dir, 'index.html?uncap=1', { w: 915, h: 412, dpr: 2.625, args: ['--use-angle=d3d11', '--use-adapter-luid=0,' + LUID, '--disable-frame-rate-limit', '--disable-gpu-vsync'] })
const kill = setTimeout(() => { console.log('ERR 逾時'); b.process()?.kill(); process.exit(3) }, +(process.env.MAX ?? 170) * 1000)
await p.waitForFunction(() => window.__game?.mode === 'title' && !document.getElementById('boot'), { timeout: 60000 })
const CUT = { // 海面著色器拿掉一塊
  海浪法線: [/for\(int i=0;i<10;i\+\+\)\{vec4 a=uA\[i\];vec4 w=uB\[i\];float th=a\.z\*dot\(a\.xy,vB\)[\s\S]*?yz-=a\.y\*s;\}/, ''],
  細浪: [/vec4 d1=det[^\n]*\n/, 'vec4 d1=vec4(.5),d2=vec4(.5);\n'], 雨點: [/if\(uSea\.w>\.01&&D<70\.\)/, 'if(false)'], 下洗: [/if\(uWash\.z>\.01&&/, 'if(false&&'],
  船沫: [/if\(float\(i\)>=uNO\)break;/, 'break;'], 探照燈: [/if\(uSpotP\.w>\.5\)/, 'if(false)'], 船燈: [/if\(float\(i\)>=uNL\)break;/, 'break;'],
  全空: [/void main\(\)\{\n vec3 V=uCam[\s\S]*$/, 'void main(){gl_FragColor=vec4(.1,.2,.3,1.);}'] }
for (const mi of ms.split(',').map(Number)) {
  await p.evaluate(async (i) => { const G = window.__game; await G.play(G.missions()[i]) }, mi); await wait(3500)
  const r = await p.evaluate(async (CUT, only) => {
    const G = window.__game, S = G.scene, E = G.engine, gl = E._gl, out = {}, sleep = (t) => new Promise((r) => setTimeout(r, t)), ext = gl.getExtension('EXT_disjoint_timer_query_webgl2')
    E.stopRenderLoop(); let run = true, n = 0, gpu = [], q = null, wt = [], f = () => { if (!run) return; if (!q && wt.length < 4) { q = gl.createQuery(); gl.beginQuery(ext.TIME_ELAPSED_EXT, q) } S.render(); if (q) { gl.endQuery(ext.TIME_ELAPSED_EXT); wt.push(q); q = null } while (wt.length && gl.getQueryParameter(wt[0], gl.QUERY_RESULT_AVAILABLE)) { const w = wt.shift(); gpu.push(gl.getQueryParameter(w, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(w) } n++; requestAnimationFrame(f) }; f()
    const measure = async (k) => { await sleep(280); n = 0; gpu.length = 0; const t = performance.now(); await sleep(620); const d = (performance.now() - t) / n; gpu.sort((a, b) => a - b); out[k] = `${d.toFixed(2)} ms/格 晶片 ${(gpu[gpu.length >> 1] ?? 0).toFixed(2)}` }
    const en = (L, on) => L.forEach((m) => { if (on) { if (m.__v !== undefined) m.isVisible = m.__v; m.__v = undefined } else { m.__v = m.isVisible; m.isVisible = false } })
    const byName = (re) => S.meshes.filter((m) => re.test(m.name)), under = (r) => r.getChildMeshes(), want = (k) => !only || only.split(',').some((x) => k.includes(x))
    const hide = async (k, L) => { if (!want(k)) return; en(L, false); await measure(k); en(L, true) }
    await measure('原樣'); await hide('去掉 海', byName(/^ocean$/)); await hide('去掉 天空', byName(/^sky$/)); await hide('去掉 直升機', under(G.heli.root)); await hide('去掉 機身玻璃與旋翼盤', byName(/^(hg|disc|td)$/)); await hide('去掉 島', under(G.isle.root)); await hide('去掉 船', G.ships.flatMap((s) => under(s.root))); await hide('去掉 光暈光柱雨水珠', byName(/^(halo|beam|rain|drops|pillar|fire|plume)$/)); await hide('全部網格', S.meshes)
    { const L = S.particleSystems.slice(); S.particleSystems.length = 0; S.particlesEnabled = false; if (want('粒子')) await measure('去掉 粒子'); S.particlesEnabled = true; S.particleSystems.push(...L) }
    if (want('陰影圖') && G.sg) { const m = G.sg.getShadowMap(), r = m.refreshRate; m.refreshRate = 0; await measure('陰影圖不更新'); m.refreshRate = r }
    if (want('半解析度')) { const h = E.getHardwareScalingLevel(); E.setHardwareScalingLevel(h * 1.414); await measure('像素減半'); E.setHardwareScalingLevel(h) }
    const store = window.__ss; if (store) { const src = store.oceanFragmentShader, M = G.ocean.mat; for (const [k, [re, to]] of Object.entries(CUT)) { if (!want('海:' + k)) continue; const s2 = src.replace(new RegExp(re.slice(1, re.lastIndexOf('/'))), to); if (s2 === src) { out['海:' + k] = '沒有對到'; continue } store.oceanFragmentShader = s2; M.setDefine('CUT_' + Object.keys(CUT).indexOf(k), true); await M.forceCompilationAsync(G.ocean.mesh); await measure('海少了 ' + k); M.setDefine('CUT_' + Object.keys(CUT).indexOf(k), false); store.oceanFragmentShader = src } await M.forceCompilationAsync(G.ocean.mesh) }
    await measure('原樣（再一次）'); run = false; await sleep(50); E.runRenderLoop(() => G.frame()); out['畫布'] = E.getRenderWidth() + 'x' + E.getRenderHeight(); return out
  }, Object.fromEntries(Object.entries(CUT).map(([k, [re, to]]) => [k, [String(re), to]])), only)
  console.log('== 任務', mi); for (const [k, v] of Object.entries(r)) console.log(k.padEnd(14, '　'), v)
}
clearTimeout(kill); console.log([...new Set(errors)].slice(0, 6).join('\n')); await b.close()
