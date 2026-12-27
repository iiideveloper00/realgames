import type { Soil } from '../world/soil';
import type { Built } from '../world/shops';
import type { Job } from '../game/jobs';
export interface Save { v: 1; done: number; stars: number[]; money: number; up: Record<'excavator' | 'truck' | 'dozer' | 'crane', number>; q: 'auto' | 'low' | 'mid' | 'high'; real: boolean; seen: string[]; cp: Check | null; tc: Check | null; /** 港口的續玩點，和舊主線分開放 */ pc: Check | null; /** 小鎮（第二階段加的，舊存檔讀進來會補預設值） */ town: Built[]; job: Job | null; day: { last: number; n: number; stars: Record<number, number> }; ex: number; finds: number[]; rec: Record<string, number>; draft: string; /** 自動降級學到的畫質，兩週後再重新試 */ tier?: { t: 'low' | 'mid' | 'high'; d: number }; hap: boolean; /** 省電：30 格＋低解析度 */ eco: boolean; /** 自由工地送來的樹、路燈、長椅：關卡 → [x, z, 種類]；送了幾件 */ yard: Record<number, [number, number, number][]>; gigs: number; /** 逛小鎮送貨：總趟數、最長連續準時 */ trips: number; run: number; /** 港口：來過幾艘船、造過幾道海峽、玩家自己排的墩位 */ port: { cargo: number; ships: number; bridges: number; last: number; stars: number; piers: number[] | null; seen: number; /** 今天的海峽排到一半的橋墩，記著是哪一天的題目 */ daily?: { d: number; p: number[] } | null }; vol: { mus: number; fx: number; voice: number }; /** 暫停頁靜音之前的音量 */ vol0?: { mus: number; fx: number; voice: number } }
export interface Check { m: number; stage: number; t: number; fuel: number; cost: number; acc: number; soil: string; extra: number[]; /** 灌到一半的混凝土 */ concrete?: number[]; /** 品質、進度的起點、倒了幾車、打好的是哪幾根樁（舊存檔沒有） */ q?: number; p0?: number; loads?: number; piles?: number[] }
/** 線上舊版（0.2.0 以前）的分頁還開著時會把整份舊資料寫回 OLD，所以新版換一格來寫；第一次打開才從 OLD 搬過來，OLD 留著當備份 */
const OLD = 'dig-builder-1', KEY = 'dig-builder-2', TEST = 'dig-builder-test', lab = () => { try { return sessionStorage.getItem(TEST) === '1'; } catch { return false; } }; let K = lab() ? TEST : KEY;
const measuring = typeof location !== 'undefined' && new URLSearchParams(location.search).get('uncap') === '1';
/** 測試入口（跳關、機器人、改小鎮）一用下去，這個分頁就改寫到另一格，玩家真正的進度碰不到 */
export function sandbox() { if (K === TEST) return; K = TEST; stale = false; rev = 0; try { localStorage.removeItem(TEST); localStorage.removeItem(TEST + ':n'); sessionStorage.setItem(TEST, '1'); } catch { /* 無痕模式 */ } } export const slotKey = () => K;
export const fresh = (): Save => ({ v: 1, done: 0, stars: Array(24).fill(0), money: 0, up: { excavator: 0, truck: 0, dozer: 0, crane: 0 }, q: 'auto', real: false, seen: [], cp: null, tc: null, pc: null, town: [], job: null, day: { last: 0, n: 0, stars: {} }, ex: 0, finds: [], rec: {}, draft: '', hap: true, eco: false, yard: {}, gigs: 0, trips: 0, run: 0, port: { cargo: 0, ships: 0, bridges: 0, last: 0, stars: 0, piers: null, seen: 0 }, vol: { mus: .7, fx: 1, voice: 1 } });
let original: string | null = null, baseline: string | null = null;
export function load(): Save { if (measuring) sandbox(); try { rev = saved(); const raw = baseline = read(), s = JSON.parse(raw || ''); if (s?.v === 1) {
  // 載入途中還會再讀一次，先保留有效舊檔，避免舊分頁在這段時間寫回。
  if (K === KEY && raw && localStorage.getItem(KEY) === null) {
    original = raw;
    void exclusive(() => { if (K === KEY && localStorage.getItem(KEY) === null) localStorage.setItem(KEY, raw); });
  }
  if (s.cp?.m > 20) { s.pc = s.cp; s.cp = null; } return { ...fresh(), ...s, stars: fresh().stars.map((_, i) => s.stars?.[i] ?? 0), up: { ...fresh().up, ...s.up }, day: { ...fresh().day, ...s.day }, port: { ...fresh().port, ...s.port }, vol: { ...fresh().vol, ...(s.vol ?? (s.mute ? { mus: 0, fx: 0 } : s.music === false ? { mus: 0 } : {})) } }; } } catch { /* 第一次玩 */ } return fresh(); }
/** 別的分頁剛存過：這一頁手上的是舊資料，不能再寫回去；回到這一頁時重新載入 */
let stale = false; addEventListener('storage', e => { if (e.key === K && e.newValue && e.newValue !== baseline) stale = true; }); export const outdated = () => stale ||= saved() > rev;
/** 存檔的流水號：手上這份是第幾次存的。睡著的分頁收不到上面那個通知，寫之前再比一次號碼，舊的不准蓋新的 */
let rev = 0; const saved = () => { try { return +(localStorage.getItem(K + ':n') ?? 0) || 0; } catch { return 0; } }, read = () => localStorage.getItem(K) ?? (K === TEST ? localStorage.getItem(KEY) : original) ?? localStorage.getItem(OLD);
// 鎖只包住同步的版本檢查和寫入。沒有 Web Locks 的 WebView 用同一個 IDB 物件庫的讀寫交易排隊。
let db: Promise<IDBDatabase> | undefined;
async function exclusive(write: () => void) {
  try {
    if (navigator.locks) { await navigator.locks.request(KEY, write); return; }
    db ??= new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open(KEY, 1);
      open.onupgradeneeded = () => open.result.createObjectStore('lock');
      open.onerror = () => reject(open.error);
      open.onsuccess = () => resolve(open.result);
    });
    const conn = await db;
    await new Promise<void>((resolve, reject) => {
      const tx = conn.transaction('lock', 'readwrite');
      tx.objectStore('lock').get(0).onsuccess = write;
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
    });
  } catch { /* 儲存空間不可用時不冒險寫回舊檔 */ }
}
/** 排隊之前拍下當下進度，等鎖時若已跳關，取消這次正式寫入。 */
export function store(s: Save) {
  const slot = K, raw = JSON.stringify(s);
  const save = () => {
    if (slot !== K || outdated()) return;
    try {
      // 流水號若因額度不足沒寫成，仍以存檔本身辨識前一頁的變更。
      const current = localStorage.getItem(K);
      if (K === KEY && current !== null && current !== baseline) { stale = true; return; }
      put(raw);
      baseline = localStorage.getItem(K);
      localStorage.setItem(K + ':n', String(rev + 1));
      rev++;
    } catch { /* 無痕模式 */ }
  };
  if (slot === TEST) { save(); return; }
  return exclusive(save);
}
/** 空間不足時先留住上一次存好的續玩點，真的放不下才不存地形 */
function put(raw: string) {
  try { localStorage.setItem(K, raw); } catch {
    const s = JSON.parse(raw);
    try { const o = JSON.parse(read() || '{}'); localStorage.setItem(K, JSON.stringify({ ...s, cp: o.cp ?? null, tc: o.tc ?? null, pc: o.pc ?? null })); }
    catch { localStorage.setItem(K, JSON.stringify({ ...s, cp: null, tc: null, pc: null })); }
  }
}
/** 只存與初始地形的差（公分），遊程壓縮 */
export function packSoil(s: Soil, base: Float32Array): string { const b: number[] = []; let run = 0; const put = (v: number) => { v = Math.max(-16383, Math.min(16383, v)); const u = v + 16384; b.push(u & 255, u >> 8); }; for (let i = 0; i < s.h.length; i++) { const d = Math.round((s.h[i] - base[i]) * 100), l = Math.min(255, Math.round(s.l[i] * 100)); if (!d && !l) { run++; continue; } if (run) { b.push(run & 255, ((run >> 8) & 127) | 128); if (run > 32767) { b[b.length - 2] = 255; b[b.length - 1] = 255; run -= 32767; while (run > 0) { const r = Math.min(run, 32767); b.push(r & 255, ((r >> 8) & 127) | 128); run -= r; } } run = 0; } put(d); b.push(l); } let o = ''; for (let i = 0; i < b.length; i += 8190) o += String.fromCharCode(...b.slice(i, i + 8190)); return btoa(o); }
export function unpackSoil(s: Soil, base: Float32Array, str: string) { const a = atob(str); let i = 0; s.h.set(base); s.l.fill(0); for (let p = 0; p < a.length;) { const x = a.charCodeAt(p) | (a.charCodeAt(p + 1) << 8); p += 2; if (x & 32768) { i += x & 32767; continue; } s.h[i] = base[i] + (x - 16384) / 100; s.l[i] = a.charCodeAt(p++) / 100; i++; } s.touchAll(); }
