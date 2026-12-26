// 貼進瀏覽器主控台（開發伺服器）：跟車鏡頭每 0.5 秒看一次前方 6–40 公尺的軌道，有多少被自己的車擋住
async (list = [0, 1, 2, 3], mode = 2, three = '/node_modules/.vite/deps/three.js') => {
  const T = await import(three), G = __game, g = G.g, w = g.w, out = [], R = new T.Raycaster(), a = new T.Vector3(), b = new T.Vector3(), O = { x: 0, y: 0, z: 0 }
  for (const m of list) {
    g.save.stars = { m1: 3, m2: 2, m3: 2, m4: 2 }; g.auto = true; if (typeof m === 'number') G.go(m); else G.job(m); w.mode = mode; let n = 0, bad = 0, run = 0, worst = 0, at = 0, t = 0; const L = []
    while (g.st === 'drive' && t < 1200) {
      G.run(.5, "g.st!=='drive'"); t += .5; const s = g.sim, p = s.path; if (!p || Math.abs(s.v) < 1.5) { run = 0; continue }
      w.sc.updateMatrixWorld(); a.copy(w.cam.position); const M = []; for (const c of w.train.cars) c.g?.traverse(o => { if (o.isMesh && o.visible) M.push(o) }); let hit = 0, k = 0
      for (const d of [10, 16, 24, 36]) { const S = s.s + (s.facing) * (3.8 + d) * Math.sign(s.v * s.facing || 1); if (S < 0 || S > p.len) continue; p.pos(S, O); b.set(O.x, O.y + .1, O.z).sub(a); const l = b.length(); R.set(a, b.divideScalar(l)); R.far = l - .3; R.near = .05; k++; if (R.intersectObjects(M, false).length) hit++ }
      if (!k) continue; n++; if (hit >= 3) { bad++; if (++run > worst) { worst = run; at = s.s } if (run === 1) L.push(p.len.toFixed(0) + '@' + s.s.toFixed(0)) } else run = 0
    }
    out.push(`${m}：看不到前方 ${bad}/${n} 次，最長 ${worst / 2} 秒 @${at.toFixed(0)}  ${L.slice(0, 14).join(' ')}`)
  } return out.join('\n')
}
