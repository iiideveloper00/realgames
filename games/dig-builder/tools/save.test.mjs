// node --test tools/save.test.mjs。只用記憶體模擬兩個分頁。
import test from 'node:test';
import assert from 'node:assert/strict';
// 一般案例同步執行鎖內工作，跨分頁案例另排交錯順序。
Object.defineProperty(navigator,'locks',{configurable:true,value:{request:(_,fn)=>Promise.resolve(fn())}});

const data = new Map();
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: k => data.get(k) ?? null,
  setItem: (k, v) => data.set(k, v),
} });
globalThis.addEventListener = () => {};
const old = 'dig-builder-1', key = 'dig-builder-2';

test('第一次讀檔就保留舊進度，載入途中舊分頁寫回也不會倒退', async () => {
  data.clear();
  const a = await import('../src/core/save.ts?migration');
  const original = JSON.stringify({ v: 1, money: 1234, stars: [3], real: true });
  data.set(old, original);
  assert.equal(a.load().money, 1234);
  assert.equal(data.get(old), original);
  data.set(old, JSON.stringify({ v: 1, money: 0 }));
  const s = a.load();
  assert.equal(s.money, 1234);
  assert.equal(s.stars.length, 24);
  assert.equal(s.stars[0], 3);
  assert.equal(s.real, true);
});

test('新版背景分頁漏接 storage 事件也不能蓋掉新進度', async () => {
  data.clear();
  const a = await import('../src/core/save.ts?first');
  const b = await import('../src/core/save.ts?second');
  const stale = a.load(), current = b.load();
  current.port.ships = 4;
  b.store(current);
  a.store(stale);
  assert.equal(a.outdated(), true);
  assert.equal(JSON.parse(data.get(key)).port.ships, 4);
});

test('新版完工後舊版覆寫舊鍵，港口、金錢和學習紀錄都保留', async () => {
  data.clear();
  const a = await import('../src/core/save.ts?oldTab');
  data.set(old, JSON.stringify({v:1,money:10}));
  const current = a.load();
  current.done = 24; current.money = 420000; current.port.ships = 1;
  current.seen.push('k:sail:24'); a.store(current);
  data.set(old, JSON.stringify({v:1,money:0}));
  const next = a.load();
  assert.deepEqual([next.done,next.money,next.port.ships,next.seen],[24,420000,1,['k:sail:24']]);
});

test('跳關後即使反覆存檔，正式資料與流水號都不變', async () => {
  data.clear();
  const a = await import('../src/core/save.ts?lab');
  const s = a.fresh(); s.money = 8100; a.store(s);
  const before = [data.get(key),data.get(key+':n')];
  a.sandbox(); s.port.ships = 26; a.store(s); a.sandbox(); a.store(s);
  assert.equal(a.slotKey(),'dig-builder-test');
  assert.deepEqual([data.get(key),data.get(key+':n')],before);
  assert.equal(a.load().port.ships,26);
});

test('兩頁交錯要求寫入，鎖內重讀版本，後到的舊資料不能覆蓋',async t=>{
  data.clear();
  const a=await import('../src/core/save.ts?raceA'), b=await import('../src/core/save.ts?raceB');
  const A=a.load(), B=b.load(); A.money=9500; B.money=10;
  let queue=Promise.resolve(), locked=false, nested=false;
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:(name,fn)=>{
    queue=queue.then(()=>{locked=true; try {fn();} finally {locked=false;}});
    return queue;
  }}});
  t.after(()=>delete navigator.locks);
  t.mock.method(localStorage,'getItem',k=>{
    const v=data.get(k)??null;
    if(k===key+':n' && !nested) {nested=true; b.store(B);}
    return v;
  });
  const writes=[];
  t.mock.method(localStorage,'setItem',(k,v)=>{if(k===key) writes.push(locked); data.set(k,v);});
  await a.store(A); await queue;
  assert.ok(nested); assert.deepEqual(writes,[true]); assert.equal(b.outdated(),true);
  assert.equal(JSON.parse(data.get(key)).money,9500);
});
test('量測網址第一次讀舊檔及進港首頁就已隔離',async t=>{
  data.clear(); data.set(old,JSON.stringify({v:1,done:24,port:{seen:0}}));
  globalThis.location={search:'?uncap=1'}; t.after(()=>delete globalThis.location);
  const a=await import('../src/core/save.ts?uncapped');
  const s=a.load(); assert.equal(s.done,24); s.port.seen=1; await a.store(s);
  assert.equal(data.has(key),false); assert.equal(data.has(key+':n'),false);
});

test('正式寫入在等鎖時跳關，排隊中的存檔也不能落到正式鍵',async t=>{
  data.clear();
  const a=await import('../src/core/save.ts?queued');
  let run;
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:(_,fn)=>new Promise(resolve=>run=()=>resolve(fn()))}});
  t.after(()=>delete navigator.locks);
  const s=a.load(); s.money=123;
  const saving=a.store(s); a.sandbox(); s.money=9999; run(); await saving;
  assert.equal(data.has(key),false); assert.equal(data.has(key+':n'),false);
});

test('流水號額度不足時，舊頁也不能蓋掉已寫入的船次',async t=>{
  data.clear(); data.set(key,JSON.stringify({v:1,money:5}));
  const a=await import('../src/core/save.ts?quotaA'), b=await import('../src/core/save.ts?quotaB');
  const A=a.load(),B=b.load(); A.port.ships=12;
  t.mock.method(localStorage,'setItem',(k,v)=>{if(k===key+':n') throw Error('quota'); data.set(k,v);});
  await a.store(A); await b.store(B);
  assert.equal(JSON.parse(data.get(key)).port.ships,12); assert.ok(b.outdated());
});
