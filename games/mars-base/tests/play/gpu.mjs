// 顯示晶片成本拆帳：不限格數，逐項關掉，看每格省下幾毫秒。IGPU=1 UNCAP=1，包在 tools/igpu.py 裡跑。AT=solar,drive 可一次量幾關
export default async ({ p, wait, log }) => {
  await p.waitForFunction('document.querySelector("#boot").classList.contains("off")', { timeout: 120000 }); await wait(800)
  for (const at of (process.env.AT ?? 'solar').split(',')) {
    await p.evaluate(at => { localStorage.removeItem('mars-base.v2'); __game.jump(at) }, at); await wait(Number(process.env.PRE ?? 4500)); for (let i = 0; i < 2; i++) await p.evaluate(() => { const g = __game.g; g.busy = 0; g.skip() }); await wait(400); process.env.SHOT && await p.screenshot({ path: `shots/${process.env.SHOT}_${at}.jpg`, type: 'jpeg', quality: 92 })
    const ms = () => p.evaluate(sec => new Promise(r => { let n = 0, t0 = 0, skip = 0; const f = t => { if (!t0) { if (++skip > 12) t0 = t } else { n++; if (t - t0 > sec * 1000) return r((t - t0) / n) } requestAnimationFrame(f) }; requestAnimationFrame(f) }), Number(process.env.SEC ?? 1.2))
    const V = {
      noShadowPass: ['w.shadowDue=()=>false', 'delete w.shadowDue'],
      noBloom: ['w.pipe&&(w.pipe.bloomEnabled=false)', 'w.pipe&&(w.pipe.bloomEnabled=w.q.bloom)'],
      noFxaa: ['w.pipe&&(w.pipe.fxaaEnabled=false)', 'w.pipe&&(w.pipe.fxaaEnabled=true)'],
      noPost: ['w.pipe&&w.scene.postProcessRenderPipelineManager.detachCamerasFromRenderPipeline("pipe",[w.cam])', 'w.pipe&&w.scene.postProcessRenderPipelineManager.attachCamerasToRenderPipeline("pipe",[w.cam])'],
      noTerrain: ['w.terrain.hide(true)', 'w.terrain.hide(false)'], noRocks: ['w.rocks.hide(true)', 'w.rocks.hide(false)'],
      noSky: ['w.atmo.dome.isVisible=false', 'w.atmo.dome.isVisible=true'],
      noRest: ['window.__off=w.scene.meshes.filter(m=>m.isVisible&&!/^(t|sky|rock|shape)/.test(m.name));__off.forEach(m=>m.isVisible=false)', '__off.forEach(m=>m.isVisible=true)'],
      nothing: ['window.__off=w.scene.meshes.filter(m=>m.isVisible);__off.forEach(m=>m.isVisible=false)', '__off.forEach(m=>m.isVisible=true)'],
      half: ['window.__hs=w.engine.getHardwareScalingLevel();w.engine.setHardwareScalingLevel(__hs*2)', 'w.engine.setHardwareScalingLevel(__hs)'],
      ...(process.env.MORE ? JSON.parse(process.env.MORE) : {}),
    }
    const only = process.env.ONLY?.split(','), base = await ms(), out = []; for (const k in V) { if (only && !only.includes(k)) continue; await p.evaluate(s => { const w = __game.w; eval(s) }, V[k][0]); await wait(250); const t = await ms(); out.push(`${k} ${t.toFixed(2)}（省 ${(base - t).toFixed(2)}）`); await p.evaluate(s => { const w = __game.w; eval(s) }, V[k][1]); await wait(250) }
    log(`== ${at} 全開 ${base.toFixed(2)} ms＝${(1000 / base).toFixed(0)} 格；再量 ${(await ms()).toFixed(2)} ｜ ${JSON.stringify(await p.evaluate(() => __game.stats()))}`); log(out.join('｜'))
  }
}
