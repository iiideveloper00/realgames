// node --test tools/save.test.mjs。只用記憶體模擬兩個分頁。
import test from 'node:test';
import assert from 'node:assert/strict';
// 一般案例同步執行鎖內工作，跨分頁案例另排交錯順序。
const data = new Map(), session = new Map();
const events=[];
test.beforeEach(()=>{
  events.length=0; session.clear();
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:(_,fn)=>Promise.resolve(fn())}});
});
globalThis.sessionStorage={getItem:k=>session.get(k)??null,setItem:(k,v)=>session.set(k,v),removeItem:k=>session.delete(k)};
Object.defineProperty(globalThis, 'localStorage', { value: {
  get length(){return data.size;}, key:i=>[...data.keys()][i]??null, removeItem:k=>data.delete(k),
  getItem: k => data.get(k) ?? null,
  setItem: (k, v) => data.set(k, v),
} });
globalThis.addEventListener = (k,f) => {if(k==='storage') events.push(f);};
const old = 'dig-builder-1', key = 'dig-builder-3';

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
  assert.equal(a.slotKey(),'dig-builder-test'); assert.equal(JSON.parse(data.get(a.slotKey())).port.seen,1);
  assert.equal(data.has(key),false); assert.equal(data.has(key+':n'),false);
});

test('正式寫入在等鎖時跳關，排隊中的存檔也不能落到正式鍵',async t=>{
  data.clear();
  const a=await import('../src/core/save.ts?queued');
  let run;
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:(_,fn)=>new Promise(resolve=>run=()=>resolve(fn()))}});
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

test('鎖還沒拿到就關頁，重開只復原最後一筆，不能覆蓋別頁新進度',async t=>{
  for(const conflict of [false,true]){
    data.clear();
    const a=await import('../src/core/save.ts?lost'+conflict);
    const k=a.slotKey(), s=a.fresh(); data.set(k,JSON.stringify(s)); a.load();
    const lock=navigator.locks;
    Object.defineProperty(navigator,'locks',{configurable:true,value:{request:()=>new Promise(()=>{})}});
    s.money=2000; a.store(s); s.money=4500; a.store(s);
    assert.equal(JSON.parse(data.get(k)).money,0);
    if(conflict) data.set(k,JSON.stringify({...s,money:7000}));
    Object.defineProperty(navigator,'locks',{configurable:true,value:lock});
    const b=await import('../src/core/save.ts?reopen'+conflict);
    await b.recover(); assert.equal(b.load().money,conflict?7000:4500);
  }
});
test('未上鎖的第二版舊頁覆寫後，重開仍保有新版船次',async()=>{
  data.clear(); const a=await import('../src/core/save.ts?secondVersion');
  const prev='dig-builder-2'; data.set(prev,JSON.stringify({...a.fresh(),money:2300}));
  const s=a.load(); assert.equal(s.money,2300); s.port.ships=3; await a.store(s);
  data.set(prev,JSON.stringify(a.fresh()));
  assert.equal(a.load().port.ships,3);
});
test('無 Web Locks 時首次 IDB 失敗可重開再存',async t=>{
  data.clear(); Object.defineProperty(navigator,'locks',{configurable:true,value:undefined}); let opens=0;
  globalThis.indexedDB={open(){
    const r={result:{transaction(){
      const req={}, tx={objectStore:()=>({get:()=>req})};
      queueMicrotask(()=>{req.onsuccess();tx.oncomplete();}); return tx;
    }}};
    queueMicrotask(()=>++opens===1?r.onerror():r.onsuccess()); return r;
  }}; t.after(()=>delete globalThis.indexedDB);
  const a=await import('../src/core/save.ts?retry'), s=a.load(); s.money=123;
  const failed=await a.store(s), ok=await a.store(s);
  assert.equal(opens,2); assert.equal(failed,false); assert.equal(ok,true); assert.equal(a.load().money,123);
});
test('首頁沒改內容不增加版本，不會讓另一頁不能存',async()=>{
  data.clear(); const a=await import('../src/core/save.ts?idleA'),b=await import('../src/core/save.ts?idleB');
  const k=a.slotKey(); data.set(k,JSON.stringify(a.fresh())); data.set(k+':n','5');
  const s=a.load(); await b.store(b.load()); assert.equal(data.get(k+':n'),'5');
  data.set(k+':n','6'); s.money=500; await a.store(s); assert.equal(b.load().money,500);
});
test('啟動第二次 load 接受新基準，遲到的舊事件不影響寫入',async()=>{
  data.clear(); const a=await import('../src/core/save.ts?late'),k=a.slotKey();
  a.load(); const newer=JSON.stringify({...a.fresh(),money:20}); data.set(k,newer);
  events.forEach(f=>f({key:k,newValue:newer})); const s=a.load();
  events.forEach(f=>f({key:k,newValue:'old'})); s.money++; await a.store(s);
  assert.equal(JSON.parse(data.get(k)).money,21);
});
test('移除 uncap 後同分頁回正式進度，測試鍵確實寫入',async t=>{
  data.clear(); globalThis.location={search:''}; t.after(()=>delete globalThis.location);
  const normal=await import('../src/core/save.ts?normalSlot'),k=normal.slotKey();
  const raw=JSON.stringify({...normal.fresh(),money:50}); data.set(k,raw);data.set(k+':n','9');
  location.search='?uncap=1'; const a=await import('../src/core/save.ts?measure'); const s=a.load(); s.port.seen=1; await a.store(s);
  assert.equal(a.slotKey(),'dig-builder-test'); assert.equal(JSON.parse(data.get(a.slotKey())).port.seen,1);
  assert.deepEqual([data.get(k),data.get(k+':n')],[raw,'9']);
  location.search=''; const b=await import('../src/core/save.ts?back');
  assert.equal(b.slotKey(),k); assert.equal(b.load().port.seen,0);
});

test('空白頁與只補了欄位的舊檔切到背景都不搶先寫入',async()=>{
  for(const v of [null,'{"v":1,"money":8}']){
    data.clear(); if(v) data.set(key,v);
    const a=await import('../src/core/save.ts?blankA'+!!v), b=await import('../src/core/save.ts?blankB'+!!v);
    const s=a.load(); assert.ok(await b.store(b.load()));
    assert.equal(data.get(key)??null,v); assert.equal(data.has(key+':n'),false);
    s.money=35; assert.ok(await a.store(s)); assert.equal(b.load().money,35);
  }
});

test('14-1 額度不足時獎金與階段一起復原',async t=>{
  data.clear(); const a=await import('../src/core/save.ts?salvage');
  const s=a.load(); s.pc={m:21,stage:0,soil:''}; await a.store(s);
  s.pc={m:21,stage:1,soil:'x'.repeat(2000)}; s.money+=3000;
  const mock=t.mock.method(localStorage,'setItem',(k,v)=>{
    if(k===key && v.length>2000) throw Error('quota');
    data.set(k,v);
  });
  assert.equal(await a.store(s),false);
  const old=JSON.parse(data.get(key)); assert.deepEqual([old.money,old.pc.stage],[0,0]);
  mock.mock.restore(); await a.recover(); const next=a.load();
  assert.deepEqual([next.money,next.pc.stage,next.pc.soil],[3000,1,s.pc.soil]);
});
test('14-4 內容回到原值仍拒收舊頁與舊待寫紀錄',async()=>{
  data.clear(); const a=await import('../src/core/save.ts?aba1'), b=await import('../src/core/save.ts?aba2');
  const base=JSON.stringify(a.fresh()); data.set(key,base);
  const x=a.load(), y=b.load(); x.money=999;
  y.pc={m:23}; await b.store(y); y.pc=null; await b.store(y);
  data.set(key+':pending:old',JSON.stringify({base,raw:JSON.stringify(x)}));
  await b.recover(); assert.ok(a.outdated()); assert.equal(await a.store(x),false);
  assert.equal(b.load().money,0);
});
test('14-6 量測前的快照下次復原',async t=>{
  data.clear(); const a=await import('../src/core/save.ts?handoff');
  let run; const req=t.mock.method(navigator.locks,'request',(_,fn)=>new Promise(resolve=>run=()=>resolve(fn())));
  const s=a.load(); s.money=123; const saving=a.store(s); a.sandbox(); s.money=9999;
  await a.store(s); run(); await saving; assert.equal(data.has(key),false);
  req.mock.restore(); const b=await import('../src/core/save.ts?handoff2'); await b.recover();
  assert.equal(b.load().money,123);
});
test('14-7 直接拿地形先隔離',async()=>{
  data.clear(); const a=await import('../src/core/save.ts?ter');
  const {readFileSync}=await import('node:fs');
  const source=readFileSync(new URL('../src/main.ts',import.meta.url),'utf8');
  const getter=source.match(/get ter\(\) *\{[^}]*\}/)?.[0] ?? 'ter';
  const api=Function('sandbox','ter','return {'+getter+'}')(a.sandbox,{soil:{}});
  const s=a.load(); api.ter.soil.h=55; s.cp={soil:String(api.ter.soil.h)};
  await a.store(s); assert.equal(data.has(key),false); assert.equal(a.load().cp.soil,'55');
});

test('16-3 無變更不需要取得寫入鎖',async t=>{
  data.clear(); const a=await import('../src/core/save.ts?noChanges'),s=a.load();
  t.mock.method(navigator.locks,'request',async()=>{throw Error('offline');});
  assert.ok(await a.store(s)); assert.equal(data.size,0);
});
test('16-4 待寫紀錄擠占正式檔增量，直接寫和重開復原皆能成功',async t=>{
  const base=JSON.stringify({v:1,money:1}), next=JSON.stringify({...JSON.parse(base),money:3000,draft:'x'.repeat(600)});
  t.mock.method(localStorage,'setItem',(k,v)=>{
    if(k===key && [...data.keys()].some(q=>q.startsWith(key+':pending:'))) throw new DOMException('full','QuotaExceededError');
    data.set(k,v);
  });
  for(const recover of [false,true]){
    data.clear(); data.set(key,base); const a=await import('../src/core/save.ts?space'+recover);
    if(recover){data.set(key+':pending:prev',JSON.stringify({base,raw:next})); await a.recover();}
    else assert.ok(await a.store({...a.load(),...JSON.parse(next)}));
    assert.equal(a.load().money,3000); assert.ok(![...data.keys()].some(q=>q.startsWith(key+':pending:')));
  }
});

test('16-4 釋放暫存後重試仍失敗，原檔不變且待寫紀錄可復原',async t=>{
  data.clear(); const a=await import('../src/core/save.ts?restoreAfterQuota');
  const base=JSON.stringify(a.fresh()); data.set(key,base);
  const s=a.load(); s.money=8100;
  const fail=t.mock.method(localStorage,'setItem',(k,v)=>{
    if(k===key) throw new DOMException('full','QuotaExceededError');
    data.set(k,v);
  });
  assert.equal(await a.store(s),false); assert.equal(data.get(key),base);
  fail.mock.restore(); await a.recover(); assert.equal(a.load().money,8100);
});

test('18 同頁較大的新進度可借回前一筆待寫空間',async t=>{
  data.clear(); const a=await import('../src/core/save.ts?newerRun'), s=a.load(), queue=[];
  t.mock.method(navigator.locks,'request',(_,fn)=>new Promise(resolve=>queue.push(()=>resolve(fn()))));
  t.mock.method(localStorage,'setItem',(k,v)=>{
    if(k.includes(':pending:') && data.has(k) || k===key && [...data.keys()].some(q=>q.includes(':pending:')))
      throw new DOMException('full','QuotaExceededError');
    data.set(k,v);
  });
  s.money=500; const first=a.store(s);
  s.money=900; s.draft='d'.repeat(84); const next=a.store(s);
  for(const run of queue) run();
  assert.ok(await first && await next); assert.equal(a.load().money,900); assert.equal(a.load().draft.length,84);
});

test('27 海峽已通車的存檔只補山路欄位，保留原先星星、工程與資產',async()=>{
  data.clear();
  const a=await import('../src/core/save.ts?pass27');
  const before=a.fresh(); delete before.rescue;
  Object.assign(before,{done:24,money:98340,seen:['k:dig:1']});
  Object.assign(before.tunnel,{short:3,crossing:2,trains:8});
  before.demolition.park=3; before.port.ships=19;
  data.set(key,JSON.stringify(before));
  const s=a.load();
  assert.deepEqual(s,{...before,rescue:{best:0,last:0,stars:0}});
  s.rescue.route={day:0,step:1,seconds:7,aids:0};
  assert.ok(await a.store(s));
  assert.deepEqual(a.load(),s);
});

test('29 山路通關舊檔只補樂園，選過的軌道和每日進度分開保存',async()=>{
  data.clear();
  const a=await import('../src/core/save.ts?park29');
  const before=a.fresh(); delete before.park;
  Object.assign(before,{done:24,money:98340,seen:['k:dig:1']});
  Object.assign(before.rescue,{best:3,last:20261109,stars:2});
  before.tunnel.crossing=3; before.port.ships=19;
  data.set(key,JSON.stringify(before));
  const s=a.load();
  assert.deepEqual(s,{...before,park:{junior:0,pier:0,last:0,stars:0,record:0}});
  s.park.small={day:0,rails:['rise','bend'],wheel:0,moved:true,seconds:15,aids:1};
  s.park.daily={...s.park.small,day:20261110,rails:['flat']};
  assert.ok(await a.store(s));
  assert.deepEqual(a.load(),s);
});

test('30 損壞的主檔只讀備份，未知版拒絕回寫，地形不可越界',async()=>{
  data.clear();
  const a=await import('../src/core/save.ts?guard30');
  const s=a.load();s.money=6400;assert.ok(await a.store(s));
  s.money=7400;assert.ok(await a.store(s));
  data.set(key,'{');
  const r=a.load();assert.equal(r.money,6400);assert.equal(await a.store(r),false);assert.equal(data.get(key),'{');
  data.set(key,'{"v":9}');
  const n=a.load();n.money=10;assert.equal(await a.store(n),false);assert.equal(data.get(key),'{"v":9}');
  const c={m:9,t:1,stage:0,fuel:1,cost:0,acc:0,extra:[.1,0,1,2],soil:''};
  assert.ok(a.validCheck(c,false));
  for(const soil of ['!',btoa('x'),btoa(String.fromCharCode(255,255).repeat(3))]) assert.ok(!a.validCheck({...c,soil},false));
});
