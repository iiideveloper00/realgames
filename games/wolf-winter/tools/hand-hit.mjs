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
        await p.waitForSelector('.hand.on.h-howl i svg')
        const check = () => p.evaluate(() => {
          const hand = document.querySelector('.hand.on.h-howl')
          if (!hand?.querySelector('i svg')) return null
          for (let e=hand.querySelector('i svg');e;e=e.parentElement) {
            const s=getComputedStyle(e)
            if (s.display==='none'||s.visibility!=='visible'||+s.opacity===0) return null
          }
          const {x,y}=hand.getBoundingClientRect()
          const b=document.elementFromPoint(x,y)?.closest('[data-act=howl]')
          if (!b) return null
          const r=b.getBoundingClientRect()
          return r.width>=56 && r.height>=56 ? {x,y} : null
        })
        await p.waitForTimeout(650)
        const pt=await check()
        assert.ok(pt)
        for (const content of ['#ui .hand.on{opacity:0!important}', '#ui .b4,#ui .b4 *{pointer-events:none!important}']) {
          const tag=await p.addStyleTag({content})
          assert.equal(await check(),null)
          await tag.evaluate(e=>e.remove())
        }
        await p.touchscreen.tap(pt.x,pt.y)
        await p.waitForFunction(story=>story===11?__game.g.mission.step==='trail':__game.g.mission.feat===1,story)
        console.log('ok', w, story)
      }
    } finally { await p.context().close() }
  }
  assert.deepEqual(L.errs,[])
} finally { await L.done() }
