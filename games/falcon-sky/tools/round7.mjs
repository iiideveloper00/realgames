// 用正式成品核對量測入口。只讀 JS/CSS，不啟動瀏覽器或 WebGL。
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const assets = readdirSync(new URL('../dist/assets/', import.meta.url))
const js = read('dist/assets/' + assets.find(f => /^main-.*\.js$/.test(f)))
const at = js.lastIndexOf('Object.defineProperty(window,"__game"')
assert.ok(at > 0 && js.includes('uncap=1') && js.includes('more(){'))
const game = js.slice(js.lastIndexOf('get sim()', at), at)
for (const k of ['sim', 'stage', 'start', 'set', 'toTitle', 'bot', 'step', 'manual', 'stats']) {
  assert.match(game, new RegExp('\\b' + k + '[:(,]'))
}
console.log('通過 正式版量測入口、stage.more、uncap')

// 只執行實際存檔函式和入口 getter，用記憶體模擬兩個分頁。
const source = read('src/main.ts')
const store = source.slice(source.indexOf('const store ='), source.indexOf("addEventListener('storage'"))
const getter = source.split('\n').find(s => s.startsWith("Object.defineProperty(window, '__game'"))
const run = (labMode = false) => {
  const mem = new Map()
  const ctx = { window: {}, GAME: {}, save: { mission: 1 }, SLOT: labMode ? 'lab' : 'player', LABS: labMode, lab: false, stale: false, last: null,
    document: { hasFocus: () => false }, read: k => mem.get(k) ?? null, localStorage: { setItem: (k, v) => mem.set(k, v) } }
  runInNewContext(store + '\n' + getter + '\nthis.put = store', ctx)
  ctx.put()
  assert.equal(JSON.parse(mem.get(ctx.SLOT)).mission, 1)
  return { ctx, mem }
}
for (const lab of [false, true]) {
  const { ctx, mem } = run(lab)
  assert.equal(ctx.window.__game, ctx.GAME)
  ctx.save.mission = 12
  ctx.put(); ctx.put()
  assert.equal(JSON.parse(mem.get(ctx.SLOT)).mission, lab ? 12 : 1)
  assert.equal(mem.has('player'), !lab)
}
const { ctx, mem } = run()
mem.set('player', '另一頁的進度')
ctx.put()
assert.ok(ctx.stale && mem.get('player') === '另一頁的進度')
console.log('通過 測試跳關隔離、lab 分槽、跨頁不覆蓋')

// 用實際的 wake / hush 路徑，確認兩者都重設時鐘且不替玩家解除暫停。
const lifecycle = source.slice(source.indexOf('function wake()'), source.indexOf("if (framed) addEventListener('message'")).replace('on: boolean', 'on')
let resets = 0
const state = { window: {}, paused: true, stale: false, still: 0, document: { hidden: false, documentElement: { classList: { toggle() {} } } },
  clock: { reset: () => resets++ }, tall: { matches: false }, pace: { reset() {} }, audio: { resume() {}, suspend() {} },
  map: { isOpen: false }, ctl: { release() {} }, hud: { dropHold() {} }, mapT() {}, store() {} }
runInNewContext(lifecycle + '\nwake(); hush(true)', state)
assert.equal(resets, 1)
assert.equal(state.clock.run(), false)
state.hush(false)
assert.equal(resets, 2)
assert.ok(state.clock.run() && !state.clock.playing() && state.paused)
console.log('通過 鎖屏及入口網站恢復重設時鐘、保留手動暫停')

const css = read('src/ui/style.css')
assert.match(css, /\.ib \{ width: 56px; height: 56px/)
for (const sel of ['.mi', '.pg', '.sg button', '.st4 span', '.fam .fe', '.nx', '.gl li', 'input[type=range]']) {
  assert.ok(css.split('\n').some(s => s.includes(sel) && s.includes('min-width: 56px; min-height: 56px')), sel)
}
for (const side of ['top', 'right', 'bottom', 'left']) assert.ok(css.includes('safe-area-inset-' + side))
assert.match(css, /#teach, #teach \*, #mark, #lead,[^{]+\{ pointer-events: none/)
assert.doesNotMatch(css, /#hud\.l[12] #(?:brake|mini)\b/)
console.log('通過 觸控尺寸、安全區、教學穿透的 CSS 宣告（未測排版）')
