export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** 與影格率無關的趨近 */
export const damp = (a: number, b: number, rate: number, dt: number) => b + (a - b) * Math.exp(-rate * dt);
export const wrapPi = (a: number) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
export const approach = (a: number, b: number, d: number) => (a < b ? Math.min(b, a + d) : Math.max(b, a - d));
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const H = new Float32Array(65536); { const r = rng(7); for (let i = 0; i < 65536; i++) H[i] = r(); }
export const hash2 = (x: number, y: number) => H[(((y & 255) << 8) | (x & 255)) & 65535];
export function noise2(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), fx), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), fx), fy);
}
export function fbm(x: number, y: number, o = 4) { let a = 0, w = .5, n = 0; for (let i = 0; i < o; i++) { a += noise2(x, y) * w; n += w; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; w *= .5; } return a / n; }
/** 視窗大小。每格直接讀 innerWidth 會逼瀏覽器重算版面，所以只在改變時讀 */
export const view = { revision: 0, w: globalThis.innerWidth, h: globalThis.innerHeight, /** 瀏海、圓角、手勢列要讓開多少 */ sl: 14, sr: 14, sb: 12, st: 20 };
/** 安全邊距只有樣式算得出來：放一個看不見的方塊量一次 */
const edge = globalThis.document?.createElement('div'); if (edge) edge.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:var(--st) var(--sr) var(--sb) var(--sl)';
export function measure() { view.revision++; view.w = innerWidth; view.h = innerHeight; if (!edge.isConnected) document.body.appendChild(edge); const c = getComputedStyle(edge); view.sl = parseFloat(c.paddingLeft) || 14; view.sr = parseFloat(c.paddingRight) || 14; view.sb = parseFloat(c.paddingBottom) || 12; view.st = parseFloat(c.paddingTop) || 20; }
addEventListener('resize', measure);

// 與 PerformanceObserver 的 startTime 同一時間軸。每段只留最慢的一次，避免長時間遊玩累積資料。
export const slow: Record<string, { at: number; ms: number }> = {};
// 開工與進場前兩秒分開留峰值，讓正式版也能對照長工作發生的時間。
export const entry: typeof slow = {};
let until = 0;
export function startTiming(playing = false) {
  for (const key of Object.keys(entry)) {
    if (!playing || !['start', 'closeMenu', 'pitHud'].includes(key)) delete entry[key];
  }
  until = performance.now() + (playing ? 2000 : 1500);
}
export function timed(name: string, at: number) {
  const end = performance.now(), ms = end - at;
  if (at < until && ms > (entry[name]?.ms ?? 0)) entry[name] = { at, ms };
  if (ms > 8 && ms > (slow[name]?.ms ?? 0)) slow[name] = { at, ms };
  return end;
}
/** 載入時分批做，預留 3ms 給最後一列或單個引擎呼叫。跨批次共用同一幀的額度。 */
let deadline = 0, nextFrame: Promise<void> | undefined;
// 首次載入只畫封面，給場景準備多一點時間，開工前切回遊玩額度。
let sliceMs=5;
export function bootBudget(on:boolean){sliceMs=on?11:5;}
function budget() {
  return nextFrame ??= new Promise<void>(resolve => requestAnimationFrame(() => {
    deadline = performance.now() + sliceMs;
    resolve();
  })).then(() => { nextFrame = undefined; });
}
export async function inFrames(name: string, n: number, work: (i: number) => void) {
  let start = performance.now();
  for (let i = 0; i < n; i++) {
    while (performance.now() >= deadline) {
      if (i) timed(name, start);
      await budget();
      start = performance.now();
    }
    work(i);
  }
  timed(name, start);
}
