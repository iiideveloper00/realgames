// 放下前的半透明預覽長什麼樣：每一種建築各拍一張，並確認和放下以後用同一個著色器、沒有多編。TOUCH=1 W=915 H=412 D=2
export default async ({ p, shot, wait, log }) => {
  await p.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 }); await p.evaluate(() => { __game.g.gov.auto = false; __game.jump('free') }); await wait(2500)
  for (const [k, x, z, yaw] of [['solar', 20, -30, .4], ['greenhouse', -22, -26, -.6], ['tower', 24, 8, 1.2], ['hab', -26, 6, -1.4]]) {
    const r = await p.evaluate(async ([k, x, z, yaw]) => { const g = __game.g; g.busy = 0; g.skip(); g.endBuild(); g.hero.teleport(g.hero.pos.clone().set(x, g.w.terrain.height(x, z), z), yaw); g.yaw = yaw; const n = g.w.engine._compiledEffects ? Object.keys(g.w.engine._compiledEffects).length : -1; g.startBuild(k); await new Promise(r => setTimeout(r, 1500)); const v = g.build.view.meshes; return { k, ok: g.build.ok, 網格: v.length, 半透明: v.filter(m => m.visibility < 1).length, 走透明那條路: v.filter(m => m.material?.needAlphaBlendingForMesh(m)).map(m => m.material.name).join(), 著色器: n + '→' + Object.keys(g.w.engine._compiledEffects ?? {}).length } }, [k, x, z, yaw]); log(JSON.stringify(r)); await shot('ghost_' + k)
  }
}
