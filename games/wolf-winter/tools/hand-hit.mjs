// 主審在正式 dist 上另跑。用實際排版、命中測試與瀏覽器觸控，補足 Node 物理模擬。
import assert from 'node:assert/strict'
import { lab } from './lib.mjs'
const L = await lab()
try {
  for (const [w,h] of [[480,320],[915,412]]) {
    const p = await L.open({w,h})
    try {
      for (const story of [11,12]) {
        await p.evaluate(story => {
          const G = window.__game
          G.S.m = story - 1
          G.S.den = true
          return G.trip('cub', story * 101, {story,region:'home',sky:story===11?'spring':'night',mods:[]})
        }, story)
        for (const act of story===11?['howl']:['howl','pounce']) {
          await p.waitForSelector('.hand.on.h-'+act+' i svg')
          const check = () => p.evaluate(act => {
            const svg=document.querySelector('.hand.on.h-'+act+' i svg')
            if (!svg) return null
            for (let e=svg;e;e=e.parentElement) {
              const s=getComputedStyle(e)
              if (s.display==='none'||s.visibility!=='visible'||+s.opacity===0) return null
            }
            // 手指輪廓第一點就是指尖，包含 SVG viewBox 及祖先動畫的實際變換。
            const tip=svg.querySelector('path').getPointAtLength(0)
            const {x,y}=tip.matrixTransform(svg.getScreenCTM())
            const b=document.elementFromPoint(x,y)?.closest('[data-act='+act+']')
            if (!b) return null
            const r=b.getBoundingClientRect()
            return r.width>=56 && r.height>=56 ? {x,y} : null
          },act)
          await p.waitForTimeout(500)
          const pt=await check()
          assert.ok(pt,act)
          for (const content of ['#ui .hand.on{opacity:0!important}', '#ui .hand.on i svg{left:-400px!important}', '#ui [data-act='+act+'],#ui [data-act='+act+'] *{pointer-events:none!important}']) {
            const tag=await p.addStyleTag({content})
            assert.equal(await check(),null)
            await tag.evaluate(e=>e.remove())
          }
          await p.touchscreen.tap(pt.x,pt.y)
          await p.waitForFunction(([story,act])=>story===11?__game.g.mission.step==='trail':__game.g.mission.feat===(act==='howl'?1:2),[story,act])
          console.log('ok', w, story, act)
        }
      }
    } finally { await p.context().close() }
  }
  assert.deepEqual(L.errs,[])
} finally { await L.done() }
