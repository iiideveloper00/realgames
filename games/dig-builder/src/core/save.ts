import type { Soil } from '../world/soil';
import type { Built } from '../world/shops';
import type { Job } from '../game/jobs';
export interface ParkRun { day:number; rails:string[]; wheel:number; moved:boolean; seconds:number; aids:number }
interface ParkSave { small?:ParkRun; beach?:ParkRun; daily?:ParkRun; junior:number; pier:number; last:number; stars:number; record:number }
const newPark=():ParkSave=>({junior:0,pier:0,last:0,stars:0,record:0});
export interface RescueRun { day:number; step:number; seconds:number; aids:number }
interface RescueSave { route?:RescueRun; daily?:RescueRun; best:number; last:number; stars:number }
const newRescue = ():RescueSave => ({best:0,last:0,stars:0});
export interface BoreRun {
  day: number; section: number; cut: number; spin: number; sealed: boolean; pieces: number;
  x: number; y: number; faults: number; perfect: number; aids: number; seconds: number;
}
interface TunnelSave {
  hill?: BoreRun; sea?: BoreRun; daily?: BoreRun;
  short: number; crossing: number; last: number; stars: number; trains: number;
}
const newTunnel = (): TunnelSave => ({ short: 0, crossing: 0, last: 0, stars: 0, trains: 0 });

export interface BreakRun { day: number; gone: number[]; swings: number; clean: number; faults: number; aids: number }
interface DemolitionSave {
  album?: number;
  wall?: BreakRun; stack?: BreakRun; daily?: BreakRun;
  mural: number; park: number; groves: number; last: number; stars: number;
}
const newYard = (): DemolitionSave => ({ mural: 0, park: 0, groves: 0, last: 0, stars: 0 });
export interface Save {
  other?: Record<number,Check>;
  lastSite?: { m:number; day:number }; park:ParkSave; rescue:RescueSave; precise?: boolean; leftHand?: boolean; tunnel: TunnelSave; demolition: DemolitionSave; v: 1; done: number; stars: number[]; money: number; up: Record<'excavator' | 'truck' | 'dozer' | 'crane', number>; q: 'auto' | 'low' | 'mid' | 'high'; real: boolean; seen: string[]; cp: Check | null; tc: Check | null; /** 港口的續玩點，和舊主線分開放 */ pc: Check | null; /** 小鎮（第二階段加的，舊存檔讀進來會補預設值） */ town: Built[]; job: Job | null; day: { last: number; n: number; stars: Record<number, number> }; ex: number; finds: number[]; rec: Record<string, number>; draft: string; /** 自動降級學到的畫質，兩週後再重新試 */ tier?: { t: 'low' | 'mid' | 'high'; d: number }; hap: boolean; /** 省電：30 格＋低解析度 */ eco: boolean; /** 自由工地送來的樹、路燈、長椅：關卡 → [x, z, 種類]；送了幾件 */ yard: Record<number, [number, number, number][]>; gigs: number; /** 逛小鎮送貨：總趟數、最長連續準時 */ trips: number; run: number; /** 港口：來過幾艘船、造過幾道海峽、玩家自己排的墩位 */ port: { sort?: string[]; sorted?: boolean; cargo: number; ships: number; bridges: number; last: number; stars: number; piers: number[] | null; seen: number; /** 今天的海峽排到一半的橋墩，記著是哪一天的題目 */ daily?: { d: number; p: number[] } | null }; vol: { mus: number; fx: number; voice: number }; /** 暫停頁靜音之前的音量 */ vol0?: { mus: number; fx: number; voice: number } }
export interface Check { jobId?: string; m: number; stage: number; t: number; fuel: number; cost: number; acc: number; soil: string; extra: number[]; /** 灌到一半的混凝土 */ concrete?: number[]; /** 品質、進度的起點、倒了幾車、打好的是哪幾根樁（舊存檔沒有） */ q?: number; p0?: number; loads?: number; piles?: number[] }
// 舊版分頁不參加互斥，保留兩代原檔，只在新版尚無進度時單向搬移。
const KEY = 'dig-builder-3', TEST = 'dig-builder-test', PREFIX = KEY + ':pending:';
const journal = PREFIX + Date.now() + '-' + Math.random().toString(36).slice(2);
let K = KEY, baseline: string | null = null, original: string | null = null;
const legacy = () => localStorage.getItem('dig-builder-2') ?? localStorage.getItem('dig-builder-1');
const read = () => localStorage.getItem(K) ?? (K === TEST ? localStorage.getItem(KEY) : original) ?? legacy();
export const slotKey = () => K;
export function sandbox() {
  if (K === TEST) return;
  K = TEST;
  try {
    // 已排隊的正式快照留待下一次正常開啟復原。
    localStorage.removeItem(TEST); localStorage.removeItem(TEST + ':n');
  } catch { /* 無痕模式 */ }
}
if (typeof location !== 'undefined' && new URLSearchParams(location.search).get('uncap') === '1') sandbox();
export const fresh = (): Save => ({ park:newPark(), rescue:newRescue(), tunnel: newTunnel(), demolition: newYard(), v: 1, done: 0, stars: Array(24).fill(0), money: 0, up: { excavator: 0, truck: 0, dozer: 0, crane: 0 }, q: 'auto', real: false, seen: [], cp: null, tc: null, pc: null, town: [], job: null, day: { last: 0, n: 0, stars: {} }, ex: 0, finds: [], rec: {}, draft: '', hap: true, eco: false, yard: {}, gigs: 0, trips: 0, run: 0, port: { cargo: 0, ships: 0, bridges: 0, last: 0, stars: 0, piers: null, seen: 0 }, vol: { mus: .7, fx: 1, voice: 1 } });
let loaded: string | undefined, protectedFile = false;
const backup = KEY + ':backup';
let warn: (()=>void) | undefined;
export function onWriteFailure(f:()=>void) { warn=f; if(protectedFile) f(); }

// 地形只在讀檔時驗證一次。壞掉的遊程不能越過格子或只剩半筆。
export function validCheck(c:Check, port:boolean) {
  if (!(port ? [21,22,23,24] : [1,2,3,4,6,7,8,9]).includes(c.m) ||
      ![0,1].includes(c.stage) || ![c.t,c.fuel,c.cost,c.acc].every(Number.isFinite) ||
      typeof c.soil!=='string' || c.soil.length>300000 ||
      !Array.isArray(c.extra) || !c.extra.every(Number.isFinite) ||
      c.concrete!==undefined && (!Array.isArray(c.concrete) || !c.concrete.every(Number.isFinite))) return false;
  if([3,4,6,8,9].includes(c.m) && c.stage!==0 || c.m===9 && c.extra.length!==4 ||
     c.m===4 && (c.extra.length!==2 || c.extra[1]<0) ||
     [c.p0,c.loads,c.q].some(n=>n!==undefined && !Number.isFinite(n))) return false;
  if (c.piles!==undefined && (!Array.isArray(c.piles) || c.piles.some(i=>!Number.isInteger(i)||i<0||i>=6))) return false;
  if ([3,7,8,24].includes(c.m)) {
    const n=c.extra[0], max=c.m===3?3:c.m===7?6:c.m===24?5:6;
    if (!Number.isInteger(n) || n<0 || n>max) return false;
  }
  try {
    const a=atob(c.soil);
    for(let p=0,i=0;p<a.length;) {
      const word=a.charCodeAt(p) | a.charCodeAt(p+1)<<8;
      p+=word&32768?2:3; i+=word&32768?word&32767:1;
      if(p>a.length || i>257*257 || word===32768) return false;
    }
    return true;
  } catch { return false; }
}
export function load(): Save {
  const s = readSave();
  // 首次遊玩或舊檔補欄位也不算玩家做過變更。
  loaded = JSON.stringify(s);
  return s;
}
function readSave(): Save { try { const raw = baseline = read();
  protectedFile = raw !== null;
  if(raw===null) return fresh();
  let s, recovered=false;
  try { s=JSON.parse(raw); } catch {
    // 僅讀回上一份快照。保留無法辨識的主檔，避免用新手進度蓋過它。
    recovered=true;
    s=JSON.parse(localStorage.getItem(backup) || 'null');
  }
  if (s?.v === 1) {
  if (!Array.isArray(s.seen)) s.seen=[];
  else s.seen=s.seen.filter((q:unknown)=>typeof q==='string');
  for (const k of ['town','finds']) if(!Array.isArray(s[k])) s[k]=[];
  if (!Array.isArray(s.port?.piers) && s.port?.piers!=null) s.port.piers=null;
  if (s.port?.daily && !Array.isArray(s.port.daily.p)) s.port.daily=null;
  if (s.other && (typeof s.other!=='object'||Array.isArray(s.other))) delete s.other;
  delete s._rev; // 修訂序號只屬於磁碟快照，不參與遊戲內容的變更判斷。
  // 載入途中還會再讀一次，先保留有效舊檔，避免舊分頁在這段時間寫回。
  if (!recovered && K === KEY && raw && localStorage.getItem(KEY) === null) {
    original = raw;
    void exclusive(() => { if (K === KEY && localStorage.getItem(KEY) === null) localStorage.setItem(KEY, raw); });
  }
  if (s.cp?.m > 20) { s.pc = s.cp; s.cp = null; } const normalized = { ...fresh(), ...s, park:{...newPark(),...s.park}, rescue:{...newRescue(), ...s.rescue}, tunnel: { ...newTunnel(), ...s.tunnel }, demolition: { ...newYard(), ...s.demolition }, stars: fresh().stars.map((_, i) => s.stars?.[i] ?? 0), up: { ...fresh().up, ...s.up }, day: { ...fresh().day, ...s.day }, port: { ...fresh().port, ...s.port }, vol: { ...fresh().vol, ...(s.vol ?? (s.mute ? { mus: 0, fx: 0 } : s.music === false ? { mus: 0 } : {})) } };
  protectedFile=recovered;
  return normalized;
  } } catch { protectedFile=true; } return fresh(); }
// 完整快照包含修訂序號，避免遲到的 storage 事件或單獨變更的流水號誤判。
export function outdated() {
  try { return K === KEY && read() !== baseline; } catch { return false; }
}
// 鎖只包住同步的版本檢查和寫入。沒有 Web Locks 的 WebView 用同一個 IDB 物件庫的讀寫交易排隊。
let db: Promise<IDBDatabase> | undefined;
async function exclusive(write: () => void): Promise<boolean> {
  try {
    if (navigator.locks) { await navigator.locks.request(KEY, write); return true; }
    db ??= new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open(KEY, 1);
      open.onupgradeneeded = () => open.result.createObjectStore('lock');
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const conn = open.result;
        conn.onclose = () => { db = undefined; };
        conn.onversionchange = () => { db = undefined; conn.close(); };
        resolve(conn);
      };
    });
    const conn = await db;
    await new Promise<void>((resolve, reject) => {
      const tx = conn.transaction('lock', 'readwrite');
      tx.objectStore('lock').get(0).onsuccess = () => {
        try { write(); } catch (err) { reject(err); }
      };
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
    });
    return true;
  } catch { db = undefined; return false; }
}
function commit(raw: string, key: string, entry: string | null) {
  let prev = 0;
  try { prev = Number(JSON.parse(read() || '{}')?._rev) || 0; } catch { /* 讀檔已退回初始進度 */ }
  const n = Math.max(Number(localStorage.getItem(KEY + ':n')) || 0, prev) + 1;
  // 一次替換整份快照。寫不下就保留舊檔與待寫紀錄，不能把新獎金配上舊階段。
  const previous=read();
  const snapshot = JSON.stringify({ ...JSON.parse(raw), _rev: n });
  try { localStorage.setItem(KEY, snapshot); }
  catch (err) {
    // 鎖內只借用相同基準、同頁被取代的暫存空間。主檔始終保留，重試不成就放回原紀錄。
    if (!(err instanceof DOMException && err.name === 'QuotaExceededError') ||
        !entry || localStorage.getItem(key) !== entry ||
        (JSON.parse(entry).raw !== raw && (key !== journal || JSON.parse(entry).base !== baseline || read() !== baseline))) throw err;
    localStorage.removeItem(key);
    try { localStorage.setItem(KEY, snapshot); }
    catch (retry) { localStorage.setItem(key, entry); throw retry; }
  }
  // 備份失敗不影響已寫妥的主檔。
  if(previous) try { localStorage.setItem(backup,previous); } catch {}
  try { localStorage.setItem(KEY + ':n', String(n)); } catch { /* 主檔內已有序號 */ }
}
// 載入前取回被系統結束的頁面留下的最後一筆。只重播基準完全相符的存檔。
export async function recover() {
  if (K !== KEY) return;
  const keys: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(PREFIX)) keys.push(k);
    }
  } catch { return; }
  if (keys.length) await exclusive(() => {
    for (const k of keys) {
      if (K !== KEY) return;
      const entry = localStorage.getItem(k);
      if (!entry) continue;
      try {
        const { base, raw } = JSON.parse(entry);
        if (read() === base && (base===null || JSON.parse(base)?.v===1) && JSON.parse(raw)?.v === 1) commit(raw, k, entry);
        if (localStorage.getItem(k) === entry) localStorage.removeItem(k);
      } catch { /* 空間不足時保留待寫紀錄 */ }
    }
  });
}
let pending: string | null = null;
export async function store(s: Save): Promise<boolean> {
  const ok=await writeSave(s);
  if(!ok && K===KEY) warn?.();
  return ok;
}
async function writeSave(s:Save) {
  if(K===KEY && protectedFile) return false;
  const raw = JSON.stringify(s);
  if (K === TEST) {
    try { localStorage.setItem(TEST, raw); return true; } catch { return false; }
  }
  // 同頁尚在排隊的多次記帳合併成最新快照，關頁不必等鎖。鎖內仍要重讀正式檔。
  pending = raw === loaded ? null : raw;
  try {
    if (pending !== null && raw !== baseline) localStorage.setItem(journal, JSON.stringify({ base: baseline, raw }));
    else localStorage.removeItem(journal);
  } catch { /* 暫存放不下仍嘗試直接存 */ }
  if (pending === null) return !outdated();
  let ok = false;
  const ran = await exclusive(() => {
    if (K !== KEY) return;
    const next = pending, current = read();
    if (next === null) { ok = current === baseline; return; }
    if (current === baseline) {
      if (current !== next) commit(next, journal, localStorage.getItem(journal));
      baseline = read(); loaded = next; ok = true;
    }
    pending = null;
    localStorage.removeItem(journal);
  });
  return ran && ok;
}
/** 只存與初始地形的差（公分），遊程壓縮 */
export function packSoil(s: Soil, base: Float32Array): string { const b: number[] = []; let run = 0; const put = (v: number) => { v = Math.max(-16383, Math.min(16383, v)); const u = v + 16384; b.push(u & 255, u >> 8); }; for (let i = 0; i < s.h.length; i++) { const d = Math.round((s.h[i] - base[i]) * 100), l = Math.min(255, Math.round(s.l[i] * 100)); if (!d && !l) { run++; continue; } if (run) { b.push(run & 255, ((run >> 8) & 127) | 128); if (run > 32767) { b[b.length - 2] = 255; b[b.length - 1] = 255; run -= 32767; while (run > 0) { const r = Math.min(run, 32767); b.push(r & 255, ((r >> 8) & 127) | 128); run -= r; } } run = 0; } put(d); b.push(l); } let o = ''; for (let i = 0; i < b.length; i += 8190) o += String.fromCharCode(...b.slice(i, i + 8190)); return btoa(o); }
export function unpackSoil(s: Soil, base: Float32Array, str: string) { const a = atob(str); let i = 0; s.h.set(base); s.l.fill(0); for (let p = 0; p < a.length;) { const x = a.charCodeAt(p) | (a.charCodeAt(p + 1) << 8); p += 2; if (x & 32768) { i += x & 32767; continue; } s.h[i] = base[i] + (x - 16384) / 100; s.l[i] = a.charCodeAt(p++) / 100; i++; } s.touchAll(); }
