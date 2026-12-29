// Node 24. 不建立引擎、畫布或物理世界，只執行遊戲邏輯。
import test from 'node:test';
import assert from 'node:assert/strict';
// 一般案例同步執行鎖內工作，跨分頁案例另排交錯順序。
Object.defineProperty(navigator,'locks',{configurable:true,value:{request:(_,fn)=>Promise.resolve(fn())}});
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';

registerHooks({
  resolve(id, context, next) {
    if (id.endsWith('?url') || id.endsWith('.css')) return next('data:text/javascript,export default ""');
    if (id.startsWith('@babylonjs/core/') && !id.endsWith('.js')) id += '.js';
    if (id.startsWith('.') && context.parentURL?.endsWith('.ts') && !id.endsWith('.js')) id += '.ts';
    return next(id, context);
  },
  load(url, context, next) {
    if (url.endsWith('/src/main.ts')) {
      // 只載入正式的網格預熱迴圈，略過 DOM、WebGL 與首頁啟動。
      const src=readFileSync(new URL(url),'utf8');
      const start=src.indexOf('// 預熱全部');
      return {format:'module-typescript',shortCircuit:true,source:`
        import { inFrames } from './core/util';
        export function installWarm(game) {
          const {scene,fx}=game, warmVersion=0, nap=()=>new Promise(setImmediate);
          ${src.slice(start,src.indexOf('await nap();',start))}
          ${src.match(/const visible = .*;/)[0]}
          ${src.match(/game\.warm = .*;/)[0]}
        }`};
    }
    if (url.endsWith('/core/ktx.ts')) return { format:'module-typescript', shortCircuit:true,
      source:readFileSync(new URL(url),'utf8') + '\nexport { levels, pull, sync };' };
    return next(url, context);
  }
});
const noop = () => {}, data = new Map();
Object.assign(globalThis, { innerWidth:640, innerHeight:360, addEventListener:noop, requestAnimationFrame:fn=>setImmediate(fn),
  removeEventListener:noop, document:{removeEventListener:noop,createElement:()=>({style:{}}),baseURI:'https://test.invalid/'}, window:globalThis });
Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}});
const { Game } = await import('../src/game/game.ts');
const { Harbor } = await import('../src/game/harbor.ts');
const { Teach } = await import('../src/game/teach.ts');
const { Hud } = await import('../src/ui/hud.ts');
const { fresh, store, load, slotKey } = await import('../src/core/save.ts');
const { levels, pull } = await import('../src/core/ktx.ts');
const {runFrame,Pace}=await import('../src/core/pace.ts');
const { Terrain } = await import('../src/world/terrain.ts');
function game(mission) {
  const g = Object.assign(Object.create(Game.prototype), { mission, state:'play', stage:0, save:fresh(),
    active:'truck', m:{truck:{vol:6},excavator:{}}, made:{}, waits:[], acc:0, fuel:1, cost:0, time:30, quality:1,
    inp:{clear:noop,orbit:{x:2,y:3},zoom:1,keys:new Set(),axis:()=>0,downs:0},
    hud:{play:noop,drop:noop,held:new Set(),toast:noop}, snd:{play:noop,suspend:noop,resume:noop,ctx:{state:'running'}},
    coach:{nag:noop}, snap:noop,cheer:noop,flush:noop,pausePage:noop });
  g.harbor = Object.assign(Object.create(Harbor.prototype), {g, runT:-1, piers:[]});
  g.teach = new Teach(g);
  return g;
}


test('2 倒土中途開內外暫停，車斗都放掉，外層不解開內層', async () => {
  for (const near of [true,false]) for (const outer of [true,false]) {
    const g=game(2); g.nearHole=near;
    await g.ui('dump',true); assert.equal(g.m.truck.dumpWanted,true);
    g.hud.drop=()=>g.ui('dump',false);
    if (!outer) g.pause();
    g.freeze(true); g.freeze(false);
    assert.equal(g.m.truck.dumpWanted,false);
    assert.equal(g.state, outer?'play':'pause');
  }
});
test('入口停格取消長按和待結算，恢復後只結算一次', t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const g=game(24); let held=0, result=0;
  Object.assign(g.hud,{drop:Hud.prototype.drop,fingers:new Map(),on:()=>held++});
  const b={setPointerCapture:noop,isConnected:true,dataset:{a:'retry',h:'600'},classList:{add:noop,remove:noop},closest:()=>b};
  Hud.prototype.down.call(g.hud,{target:b,pointerId:7,preventDefault:noop});
  g.result=()=>result++; g.complete();
  const step=()=>runFrame(g,{wait:noop,tick:()=>50,note:noop},dt=>g.tickWaits(dt));
  step(); const remaining=g.waits[0].t;
  g.freeze(true); t.mock.timers.tick(10000);
  for(let i=0;i<200;i++) step();
  assert.equal(g.waits[0].t,remaining); assert.equal(held+result,0);
  g.freeze(false); for(let i=0;i<16;i++) step();
  assert.equal(result,0); step(); assert.equal(result,1); step(); assert.equal(result,1);
});
test('換場已淡出才收到外層暫停，十秒內不換階段',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const g=game(24); let count=0;
  Object.assign(g,{fx:{clear:noop},camSnap:noop,settle:noop});
  g.hud.fade=async dark=>{if(dark) g.freeze(true);};
  const swapping=g.swap(async()=>{count++;});
  await Promise.resolve(); t.mock.timers.tick(10000); await Promise.resolve();
  assert.equal(count,0); g.freeze(false); t.mock.timers.tick(81);
  await swapping; assert.equal(count,1);
});
test('24 吊完塔轉引水，重設鏡頭與殘留手勢',async()=>{
  const g=game(24), h=g.harbor;
  Object.assign(g,{girders:[],camMode:2,camY:3,userOrbit:7,show:noop,fx:{},sky:{set:noop},stepOn:(_,fn)=>{g.run=fn;}});
  Object.assign(h,{hoist:{clear:noop},set:{set:noop},ship:{skin:noop,spawn:noop},beam:{on:noop}});
  h.toShip(); await g.run();
  assert.deepEqual([g.stage,g.active,g.camD,g.camMode,g.camY,g.camP,g.userOrbit,g.inp.orbit.x,g.inp.orbit.y,g.inp.zoom],[1,'port',20,0,0,.42,0,0,0,0]);
});
test('23 拖入航道不能開工，暫停及存檔保留合法墩位',()=>{
  const g=game(23),h=g.harbor; h.pre(23); const ok=h.answer();
  assert.ok(ok.length); h.piers=ok.slice();
  assert.ok(h.allOk); const span=h.gaps()[0]; assert.equal(span[1],ok[0]);
  h.piers[0]=0; assert.equal(h.gaps()[0],span); assert.equal(span[1],0); assert.ok(!h.allOk);
  h.piers=ok.slice(); h.draw={i:0,d:ok[0],x:0,target:ok[0]};
  assert.ok(h.acts()[0].disabled && !h.acts()[0].hot); assert.notEqual(h.hint().k,'open'); assert.equal(h.hint().tag.p.x,ok[0]);
  h.piers[0]=0;
  assert.equal(h.goBuild(),false); g.checkpoint(); assert.deepEqual(load().pc.extra,ok);
  h.ghosts=noop; h.hush(); assert.deepEqual(h.piers,ok); assert.equal(h.draw,null);
  g.fx={puffs:{splash:noop}}; g.hud.meter=g.hud.objective=noop;
  h.draw={i:0,d:ok[0],x:0,ok:true,target:ok[0]}; h.piers[0]=0; h.planning(.03);
  assert.deepEqual(h.piers,ok); assert.deepEqual(load().pc.extra,ok);
  h.piers=[NaN]; assert.equal(h.goBuild(),false);
});
test('7 和 11 雙搖桿指定樁，打錯重教、帶過不算學會',()=>{
  for(const mi of [7,11]) {
    const g=game(mi),p=g.m.piler=g.made.piler={stage:'walk'}, a=g.teach;
    g.real=true; g.active='piler'; a.enter(); g.toPile(); assert.ok(!p.tgt);
    g.toPile({x:3,z:1}); assert.ok(p.tgt); assert.ok(a.need('pileAim'));
    p.stage='align'; a.update(.05,'pileAim',''); assert.ok(!a.need('pileAim'));
    p.stage='drive'; g.inp.busy=true;
    for(let i=0;i<260;i++){a.update(.05,'hammer','hold'); if(i%40===0)a.hit(.4,false);}
    assert.ok(a.tired('hammer')); a.lead('hammer'); g.coach.on=true; a.hit(1,false); assert.ok(a.need('hammer'));
    g.coach.on=false; a.hit(1,false); assert.ok(!a.need('hammer'));
  }
});
test('教練開始移車，結束協助後才對準樁位也不記成學會',()=>{
  const g=game(11), p=g.m.piler=g.made.piler={stage:'walk',next:()=>({x:1,z:2})};
  g.active='piler'; g.teach.enter(); g.teach.lead('pileAim'); g.toPile();
  assert.ok(p.tgt); p.stage='align'; g.teach.update(.05,'pileAim','');
  assert.ok(g.teach.need('pileAim')); assert.deepEqual(g.save.seen,[]);
});
test('21 打撈獎金與續玩階段同存',async()=>{
  const g=game(21), h=g.harbor, mesh={setEnabled:noop};
  Object.assign(h,{D_:{rig:noop,sling:mesh,go:noop},wreck:mesh,floats:mesh,sea:{plugin:{murk:[]}},scoops:0});
  Object.assign(g,{swap:fn=>fn(),setDesign:noop,soilP:{},ter:{soil:{h:[]}}});
  await h.toDredge(); g.checkpoint(); const s=load();
  assert.equal(s.money,3000); assert.equal(s.pc.stage,1);
});
test('24 靠港完工後再切背景，船和獎金只算一次',()=>{
  const g=game(24),h=g.harbor; g.flush=Game.prototype.flush; g.stage=1;
  Object.assign(h,{endT:.01,sail:noop,unload:noop});
  h.mission(.02,false); const paid=load().money; assert.ok(paid>0);
  h.mission(.02,false); g.complete(); g.checkpoint(); const s=load();
  assert.deepEqual([s.port.ships,s.port.cargo,s.pc,s.money],[1,3,null,paid]);
});
test('26 跨午夜結算用開工日，同日不重算橋數',()=>{
  const g=game(26); g.flush=Game.prototype.flush; g.harbor.day=20000; g.complete(); assert.equal(load().port.last,20000);
  g.won=false; g.complete(); assert.equal(load().port.bridges,1);
});
test('貼圖部分下載後無回應，12 秒中止',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  let count=0;
  t.mock.method(globalThis,'fetch',async (_, {signal})=>({ok:true,body:{getReader:()=>({read:()=>++count===1?{value:new Uint8Array(2)}:new Promise((_,reject)=>signal.onabort=()=>reject(signal.reason))})}}));
  const p=assert.rejects(pull('a'),{name:'AbortError'});
  await new Promise(setImmediate); assert.equal(count,2); t.mock.timers.tick(12001); await p;
});
test('貼圖備援 script 及解碼器無回應都有期限',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  t.mock.method(globalThis,'fetch',async()=>new Response(new Uint8Array(2)));
  for (const stuck of ['script','wasm']) {
    document.head={append:s=>{if(stuck==='wasm')s.onload();}}; window.__ktx=()=>new Promise(noop);
    const p=assert.rejects(levels('a',1,0),/逾時/);
    await new Promise(setImmediate); t.mock.timers.tick(26000); await p;
  }
});
test('31 手機拒收實際壓縮貼圖，改用小張 RGBA，過期解碼不覆蓋新貼圖',async t=>{
  const {sync}=await import('../src/core/ktx.ts');
  const log=[], it={}; let restore, error=0, finish;
  const gl={getExtension:n=>n.endsWith('astc'),getError:()=>{const e=error;error=0;return e;},
    isContextLost:()=>false,pixelStorei:noop,texParameteri:noop,
    compressedTexImage2D(){log.push('compressed');error=1282;},texImage2D(){log.push('rgba');}};
  const e={_gl:gl,_bindTextureDirectly:noop,_unpackFlipY:noop,onContextRestoredObservable:{add:f=>restore=f}};
  const texture={getInternalTexture:()=>it,onDisposeObservable:{add:noop}};
  const head=document.head;
  document.head={append:s=>s.onload()};
  t.after(()=>{document.head=head; delete window.__readKtx;});
  window.__readKtx=async(_,fmt,skip)=>{
    log.push([fmt,skip]);
    if(log.length===1)await new Promise(resolve=>finish=resolve);
    return [{w:4,h:4,d:new Uint8Array(64)}];
  };
  const mapped=sync(texture,['ga0'],{},{getEngine:()=>e}),first=mapped.done;
  await new Promise(setImmediate); restore(); await mapped.done;
  finish(); await first;
  assert.deepEqual(log,[[10,2],[10,2],'compressed',[13,2],'rgba']);
  assert.ok(it.isReady); assert.equal(it.width,4);
});
test('進場重建 16 塊地形，第一格不再整片重建',async()=>{
  const chunks=Array.from({length:16},()=>({})),built=[],dirty=new Uint8Array(16).fill(1);
  const rows=[];
  const t=Object.assign(Object.create(Terrain.prototype),{chunks,soil:{chunkDirty:dirty,chunk:64,S:257},hDirty:true,hR:[],pend:new Int16Array(64),buildChunk:noop,onRebuild:k=>built.push(k),
    sendHeight(){const [x,y,x1,y1]=this.hR; assert.equal(x,0); assert.equal(x1,256); assert.ok(y1-y<8); for(let j=y;j<=y1;j++) rows.push(j);}});
  await t.prepare(); assert.deepEqual(rows,Array.from({length:257},(_,i)=>i));
  await t.prepare(); assert.equal(new Set(built).size,16); assert.equal(built.length,16); assert.ok(!dirty.some(Boolean));
});


test('首關三秒重播、十秒出口，教練不寫學習紀錄',()=>{
  const g=game(1),a=g.teach; g.active='excavator'; let demos=0; g.coach.nag=()=>demos++;
  a.enter(); for(let n=0;n<61;n++) a.update(.05,'dig','');
  assert.ok(demos>0); assert.equal(a.tired('dig'),false);
  for(let n=0;n<140;n++) a.update(.05,'dig','');
  assert.ok(a.tired('dig')); a.lead('dig'); g.coach.on=true; a.did('dig'); a.did('dig');
  assert.deepEqual(g.save.seen,[]); g.coach.on=false; a.did('dig'); assert.ok(a.need('dig'));
  a.did('dig'); assert.ok(!a.need('dig')); assert.ok(a.need('dump'));
});
test('舊雙桿存檔保留紀錄，改用標記，系統帶路不算學會',()=>{
  const g=game(5),a=g.teach;
  g.save.real=true; g.save.seen=['k:xturn:0']; a.enter();
  assert.ok(!a.need('xturn'));
  g.assisting=true; a.did('drive'); a.enter(); assert.ok(a.need('drive'));
  g.assisting=false; a.did('drive'); a.enter(); assert.ok(!a.need('drive'));
});
test('進度增加不能跨機具誤記灌漿或壓路',()=>{
  for (const [mi,k,stage,expected] of [[2,'truck',0,''],[21,'port',0,''],[1,'pump',1,'pour'],[22,'port',1,'roll']]) {
    const g=game(mi),a=g.teach; g.active=k; g.stage=stage; g.harbor.ship={}; g.prog=0;
    a.enter(); g.prog=.1; g.inp.point={}; a.update(.05,'','');
    assert.deepEqual(g.save.seen,expected?['k:'+expected+':'+mi]:[]);
  }
});
test('藍圖實際翻頁、格子邊緣、多指與停格，四種尺寸都能畫完 84 格',async()=>{
  const {planEditor}=await import('../src/ui/planner.ts');
  globalThis.getComputedStyle=()=>({paddingLeft:'0',paddingRight:'0',paddingTop:'0',paddingBottom:'0'});
  for(const [w,h] of [[230,250],[360,320],[628,390],[900,460]]) {
    const eventTarget=()=>({...element(),addEventListener(k,fn){this[k]=fn;}});
    const root=eventTarget(), gr=eventTarget(), frame=gr.parentElement=element();
    gr.children=Array.from({length:84},(_,i)=>({...element(),getBoundingClientRect:()=>({x:i%12*56,y:Math.floor(i/12)*56,width:56,height:56})}));
    gr.getBoundingClientRect=()=>{const [left,top]=gr.style.transform.match(/-?\d+/g).map(Number);return {left,top};};
    const arrows=Array.from({length:4},(_,i)=>({...element(),dataset:{b:'n'+i}}));
    const panel={parentElement:{clientWidth:w+256,clientHeight:h},offsetWidth:242,querySelectorAll:()=>arrows};
    const bal=[0,1].map(()=>({...element(),firstElementChild:element()})), go=element();
    root.querySelector=q=>({'.gr':gr,'.sd':panel,'[data-b="g"]':go}[q]??element());
    root.querySelectorAll=q=>q==='.bal i'?bal:[];
    let draft='',hands=0,handX;
    const hud={scr:root,screen:html=>{for(const a of arrows) assert.ok(html.includes('data-b="'+a.dataset.b+'"'));},hand:x=>{hands++; handX=x;}};
    planEditor(hud,'',s=>draft=s,noop,noop,noop);
    const g=game(1); Object.assign(g.hud,hud);
    const tick=()=>runFrame(g,{tick:()=>40,note:noop,wait:noop},hud.planTick);
    tick(); g.freeze(true); for(let i=0;i<250;i++) tick(); assert.equal(hands,1); g.freeze(false); tick(); assert.equal(hands,2);
    const arrow=i=>root.pointerdown({target:{closest:()=>arrows[i]}});
    const pen=(x,y,id=1)=>({pointerId:id,clientX:x,clientY:y,preventDefault:noop});
    const before=gr.style.transform; gr.pointerdown(pen(2,2)); arrow(3); assert.equal(gr.style.transform,before);
    gr.pointerdown(pen(130,5,2)); gr.pointerup(pen(130,5,2)); assert.equal(draft,'');
    gr.pointermove(pen(58,2)); tick(); assert.equal(handX,null); assert.equal(go.disabled,true);
    gr.lostpointercapture(pen(58,2)); assert.equal(go.disabled,false); assert.equal(draft,'.'.repeat(72)+'dd'+'.'.repeat(10));
    gr.pointermove(pen(130,5)); assert.equal(gr.children[2].className,'c2');
    const cols=Math.floor((parseInt(frame.style.width)-4)/56),rows=Math.floor((parseInt(frame.style.height)-4)/56);
    assert.ok(cols*56+4<=w && rows*56+4<=h);
    const seen=new Set();
    for(let r=0;r<7;r++) {
      for(let c=0;c<12;c++) {
        const {left,top}=gr.getBoundingClientRect(); assert.ok(!seen.has(left+','+top)); seen.add(left+','+top);
        for(let y=0;y<rows;y++) for(let x=0;x<cols;x++) {
          const ev=pen(2+x*56+55,2+y*56+55); gr.pointerdown(ev); gr.pointerup(ev);
          assert.equal(draft[(6-y+top/56)*12+x-left/56],'d');
        }
        if(arrows[3].disabled) break;
        arrow(3); assert.ok(gr.getBoundingClientRect().left<left);
      }
      for(let j=0;j<12 && !arrows[0].disabled;j++) arrow(0);
      assert.equal(gr.getBoundingClientRect().left,0);
      if(arrows[2].disabled) break;
      const prev=gr.getBoundingClientRect().top; arrow(2); assert.ok(gr.getBoundingClientRect().top<prev);
    }
    for(let j=0;j<7 && !arrows[1].disabled;j++) arrow(1);
    assert.equal(gr.style.transform,before); assert.equal(draft,'d'.repeat(84));
  }
});
test('HUD 狀態與相同像素路徑不重寫',()=>{
  const h=Object.create(Hud.prototype); let writes=0;
  Object.assign(h,{points:[],flags:{},hp:[],root:{classList:{toggle:()=>writes++}}});
  h.flag('big',true); h.flag('big',true); assert.equal(writes,1);
  assert.ok(h.changedPath([10,20,30,40])); assert.ok(!h.changedPath([10.2,20,30,40]));
  assert.ok(h.changedPath([10,20,31,40]));
});
test('兩塊施工告示牌每行至多八字，寶物只顯示名稱',()=>{
  const scenery=readFileSync(new URL('../src/world/scenery.ts',import.meta.url),'utf8');
  const signs=scenery.split('\n').filter(s=>s.includes('大匠營造'));
  assert.equal(signs.length,2);
  for(const sign of signs) for(const [,line] of sign.matchAll(/'([^']*[\u4e00-\u9fff][^']*)'/g)) assert.ok([...line].length<=8,line);
  const main=readFileSync(new URL('../src/game/game.ts',import.meta.url),'utf8');
  assert.match(main,/textContent = FINDS\[\+v\]\.n;/);
});
test('限定正式版的量測操作先隔離，uncap 不丟格',async()=>{
  const main=readFileSync(new URL('../src/main.ts',import.meta.url),'utf8');
  assert.match(main,/__game = \{ get key/);
  for(const re of [/get game\(\) \{ sandbox\(\)/,/goto: async .*?=> \{ sandbox\(\)/,/step\(n = 1,.*?\{ sandbox\(\)/]) assert.match(main,re);
  assert.match(main,/async tunnel\([^)]*\) \{\s*sandbox\(\)/);
  assert.match(main,/async rescue\([^)]*\) \{\s*sandbox\(\)/);
  assert.doesNotMatch(main,/import\.meta\.env\.DEV/);
  let now=1000;
  document.timeline={get currentTime(){return now;}};
  const ticks=search=>{
    globalThis.location={search}; now=1000;
    const p=new Pace({scale:noop,lower:()=>false}); let count=0;
    for(let i=0;i<240;i++){if(p.tick()) count++; now+=1000/120;}
    return count;
  };
  const capped=ticks(''); assert.ok(capped>=118 && capped<=124,capped);
  assert.equal(ticks('?uncap=1'),240); assert.equal(ticks('?uncap=10'),capped);
  delete document.timeline;
});


test('港口選單從舊檔開啟，續玩點不會藏起值班',()=>{
  for(const [done,pc] of [[23,null],[24,null],[24,{m:23,stage:0,extra:[-8]}]]) {
    data.clear(); data.set('dig-builder-3',JSON.stringify({v:1,done,pc}));
    const g=game(25); g.save=load(); let html;
    g.hud.screen=s=>html=s; g.pick(3); g.menu();
    assert.equal(html.includes('data-a="convoy"'),done===24);
    if(done===24) assert.match(html,/data-a="free:25"/);
    if(pc) assert.match(html,/data-a="resume"/);
  }
});

const {Vector3}=await import('@babylonjs/core/Maths/math.vector');
const {NullEngine}=await import('@babylonjs/core/Engines/nullEngine');
const {Scene}=await import('@babylonjs/core/scene');
const {FreeCamera}=await import('@babylonjs/core/Cameras/freeCamera');
const {Input}=await import('../src/core/input.ts');
const {view}=await import('../src/core/util.ts');
const {Ship}=await import('../src/world/ship.ts');
await import('@babylonjs/core/Culling/ray');
function seaGame(w,h) {
  innerWidth=view.w=w; innerHeight=view.h=h;
  const engine=new NullEngine({renderWidth:w,renderHeight:h,textureSize:64,deterministicLockstep:false,lockstepMaxSteps:1});
  const scene=new Scene(engine), cam=new FreeCamera('cam',new Vector3(0,8,-20),scene);
  cam.minZ=.25; cam.maxZ=1100;
  const g=game(25), port=g.harbor;
  Object.assign(g,{scene,cam,state:'free',active:'port',camMode:0,camY:0,camP:.42,camD:20,userOrbit:0,
    shake:0,intro:0,clock:0,ter:{groundAt:()=>0},inp:new Input({addEventListener:noop}),
    viewport:cam.viewport.clone(),dots:[],tutT:0,ovN:0,idleT:0,prog:0,trim:0,nearHole:false});
  for(const k of ['cEye','cLook','eyeT','lookT','tmp','a4']) g[k]=new Vector3();
  g.m.port={load:0,x:0,z:0}; g.inp.hit=(x,y)=>g.canPoint(x,y); g.inp.stickOn=false;
  port.pre(25);
  port.ship=Object.assign(Object.create(Ship.prototype),{n:{setEnabled:noop,position:new Vector3(),rotation:new Vector3()},
    skin:noop,half:12.5,vmax:5.4,onDock:()=>port.docked()});
  Object.assign(port,{o4:{},follow:0,convoy:true,shipN:0,away:-1,arrive:-1,lineT:0});
  port.ship.spawn(-29,82,2.2);
  const camera=(dt,snap=false)=>{ g.camera(dt,snap); scene.updateTransformMatrix(true); };
  camera(.03,true);
  return {g,port,camera,dispose:()=>engine.dispose()};
}
test('值班雙指不能轉走鏡頭，整條示範都能觸及',()=>{
  for(const [w,h] of [[720,320],[960,400],[568,320]]) {
    const {g,port,camera,dispose}=seaGame(w,h);
    const event=(id,x,y)=>({pointerId:id,clientX:x,clientY:y,pointerType:'touch',preventDefault:noop});
    const i=g.inp; i.down(event(1,150,100)); i.down(event(2,350,150));
    i.move(event(1,120,80)); i.move(event(2,650,300)); camera(.03);
    i.up(event(1)); i.up(event(2)); assert.ok(Math.abs(g.camY)<.01);
    for(let n=0;n<300;n++) camera(1/30);
    assert.ok(Math.abs(g.camY)<.01 && Math.abs(g.camD-20)<.1);
    for(const p of port.hint().via) {
      const q=g.screen(p); assert.ok(q.z>0 && q.z<1 && q.y>=88 && q.y<=h-58 && q.x>32 && q.x<w-44,JSON.stringify(q));
    }
    // 畫錯往外海多拉一截，放開後還要看得到可續畫的線尾。
    port.ship.path=[[20,100]];
    for(let n=0;n<100;n++) camera(1/30);
    const tip=port.hint().via[0], projected=g.screen(tip);
    assert.ok(projected.y>=88 && port.onSea(projected.x,projected.y));
    dispose();
  }
});
const {Coach}=await import('../src/game/coach.ts');
const {PortSet}=await import('../src/world/portset.ts');
const element=()=>({style:{},classList:{toggle:noop,remove:noop,add:noop},setPointerCapture:noop});
function shift(w,h) {
  const sim=seaGame(w,h), {g,port}=sim;
  const display={menu:'',hand:null,meter:null,boxes:[]};
  const acts=element(), button=Object.assign(element(),{dataset:{a:'pour'},closest:()=>button,
    getBoundingClientRect:()=>({x:w-88,y:h-86,width:74,height:74})});
  acts.querySelector=s=>(s==='.hot'||s==='[data-a="pour"]') && acts.innerHTML?.includes('bb hot') ? button : null;
  const empty={querySelector:()=>null,classList:element().classList};
  const hud=Object.assign(Object.create(Hud.prototype),g.hud,{
    root:empty,fingers:new Map(),wh:new Map(),al:[],e:{acts,mach:empty,top:empty},sh:{},hp:[],points:[],
    r:{dots:Array.from({length:8},element),tip:element(),hand:element(),ring:element(),fill:element()},
    on:(...args)=>g.ui(...args),screen:v=>display.menu=v,real:noop,fade:noop,flag:noop,tag:noop,aid:noop,
    money:noop,machines:noop,stick:noop,gauge:noop,lmi:noop,ripple:noop,objective:noop,
    meter:v=>display.meter=v,hand(...args) {
      Hud.prototype.hand.apply(this,args);
      display.hand=args[0]==null?null:{x:this.hp[0],y:this.hp[1],down:!!this.hp[2],drag:this.dn>1};
    }});
  delete hud.drop;
  const stack=Object.assign(Object.create(PortSet.prototype),{scene:g.scene,paint:null,cast:noop,trolley:{position:{}}});
  Object.assign(port,{set:stack,beam:{on:noop},sea:{plugin:{wake:[0,0],ship:[]}}});
  Object.assign(g,{hud,state:'title',coach:new Coach(g),route:{off:noop,line:noop},buzz:noop,pop:noop,
    flush:Game.prototype.flush,settle:noop,gigs:{},haul:{lost:0},ctl:{},controls:{},hk:'',pd:'',mh:{},mhT:0,
    setup:async mi=>{
      assert.equal(mi,25); port.pre(mi); port.ship.moor(); port.shipN=0; port.arrive=port.away=-1;
      g.teach.enter(); g.coach.reset(); g.hk=g.pd=''; g.idleT=0;
    }});
  g.snd.music=noop; g.m.crane={}; g.m.truck.cap=11;
  const open=async()=>{
    const id=display.menu.match(/data-a="(convoy)"/)?.[1]; assert.ok(id,'畫面缺少值班鍵');
    await g.ui(id,true); await new Promise(setImmediate);
    assert.equal(g.state,'free'); assert.ok(port.convoy);
  };
  const tick=dt=>{
    g.clock+=dt; g.control(dt);
    port.free(dt);
    if(port.lighting) {
      const w=port.sea.plugin;
      assert.equal(w.wake[1],0); assert.equal(w.ship[0],port.ship.x); assert.equal(w.ship[1],port.ship.z);
    }
    if(g.state==='free') {sim.camera(dt); g.overlay(dt);}
    if(stack.stackN!==undefined && stack.stackN!==display.boxes.at(-1)) display.boxes.push(stack.stackN);
  };
  const press=(id=5)=>{
    assert.match(acts.innerHTML,/data-a="pour"/);
    const box=button.getBoundingClientRect(), hand=display.hand;
    assert.ok(hand && hand.x>=box.x && hand.x<box.x+box.width && hand.y>=box.y && hand.y<box.y+box.height);
    hud.down({pointerId:id,target:button,preventDefault:noop});
  };
  const release=(cancel=false,id=5)=>hud.up(id,cancel);
  return {...sim,display,open,tick,press,release};
}
function seaTouch(g,p,type) {
  g.inp[type]({pointerId:4,pointerType:'touch',clientX:p.x,clientY:p.y,type:'pointer'+type,preventDefault:noop});
}
// 決策只讀手指逐格像素、錶和畫面按鈕。看過一次完整拖曳才模仿，開始和放開各慢一秒。
function player(sim,hz,seed) {
  const {g,tick,display,press,release}=sim, dt=1/hz;
  const wait=n=>{for(let i=0;i<n && g.state==='free';i++) tick(dt);};
  const until=fn=>{for(let n=0;n<hz*65;n++){if(fn()) return; wait(1);}
    assert.fail('等待手勢逾時 '+JSON.stringify([g.clock,display.hand,display.meter,g.hk,g.coach.helped]));};
  function play(n) {
    until(()=>display.hand && !display.hand.drag && display.meter);
    wait(hz);
    if(n===seed%5) {press(); wait(3); release(true); wait(hz); assert.ok(display.meter);}
    press(); wait(1); release(); until(()=>!display.meter);
    assert.equal(display.meter,null,'點一下自動點亮');
    until(()=>display.hand?.drag);
    if(n===(seed+2)%5) {wait(hz); seaTouch(g,{x:80,y:150},'down'); wait(3); seaTouch(g,{},'up'); wait(hz);}
    until(()=>display.hand?.drag && !display.hand.down);
    until(()=>display.hand?.drag && display.hand.down);
    const trace=[];
    while(display.hand?.drag && display.hand.down && trace.length<5*hz) {trace.push(display.hand); wait(1);}
    assert.ok(trace.length>hz*2);
    wait(hz);
    for(const [j,p] of trace.entries()) {
      assert.ok(p.x>30 && p.x<innerWidth-44 && p.y>=88 && p.y<=innerHeight-58);
      seaTouch(g,p,j?'move':'down'); wait(1);
    }
    wait(hz); seaTouch(g,{},'up');
    assert.ok(g.harbor.aimed,JSON.stringify([n,g.clock,g.coach.helped,trace[0],trace.at(-1),g.harbor.ship.path.at(-1),g.harbor.ship.x,g.harbor.ship.z,g.hk,g.teach.bad]));
    until(()=>display.boxes.length>=n*3+1);
    const s=load();
    assert.deepEqual([s.port.ships,s.port.cargo,s.money],[n+1,3*(n+1),[2000,4500,7500,11000,15000][n]]);
    assert.equal(g.coach.helped,0);
  }
  return {wait,until,play};
}
function oldPort(g) {
  data.clear(); data.set('dig-builder-3',JSON.stringify({v:1,done:24,pc:{m:23,stage:0,extra:[-8]}}));
  g.save=load(); g.pick(3); g.menu();
}
for(const [seed,[w,h]] of [[568,320],[640,360],[720,320],[915,412],[960,400],[522,320],[812,375],[844,390],[896,414],[740,360]].entries())
test('慢一秒、點錯再試，值班五艘 '+w+'×'+h,async t=>{
  const sim=shift(w,h), {g,open,display}=sim; t.after(sim.dispose);
  oldPort(g); await open();
  const {play,until}=player(sim,[20,30,60][seed%3],seed);
  for(let n=0;n<5;n++) play(n);
  until(()=>display.menu?.includes('5/5'));
  assert.deepEqual(display.boxes,Array.from({length:15},(_,i)=>5+i));
  assert.ok(g.harbor.set.stackM.getTotalVertices()>0);
  assert.ok(!g.teach.need('sail') && !g.teach.need('beacon'));
  assert.equal(g.state,'result'); assert.equal(load().pc.m,23);
  t.diagnostic('五艘 '+g.clock.toFixed(1)+' 秒，教練介入 '+g.coach.helped+' 次');
  g.save=load(); await open(); assert.equal(g.harbor.shipN,0); assert.equal(load().money,15000);
});

test('第三艘中途離開再開值班，保留前兩艘與主線進度',async t=>{
  const sim=shift(640,360),{g,open,display}=sim; t.after(sim.dispose); oldPort(g); await open();
  const p=player(sim,30,2); p.play(0); p.play(1); p.until(()=>display.meter && display.hand && !display.hand.drag);
  sim.press(); p.wait(10); g.pause();
  const next=shift(640,360); t.after(next.dispose);
  next.g.save=load(); next.g.pick(3); next.g.menu(); await next.open(); next.tick(.05);
  const s=next.g.save;
  assert.deepEqual([s.money,s.port.ships,s.port.cargo,s.pc.m,next.port.shipN,next.display.meter.line],[4500,2,6,23,0,.5]);
});
test('點燈取消不啟動，十秒協助不記學會',async t=>{
  const sim=shift(720,320),{g,open,port,press,release,display}=sim; t.after(sim.dispose); oldPort(g); await open();
  const {wait,until}=player(sim,30,0); wait(120);
  press(); wait(3); release(true); wait(1);
  assert.ok(port.lighting && !port.charge && g.teach.need('beacon'));
  until(()=>!display.meter);
  assert.equal(g.coach.helped,1); assert.ok(g.teach.need('beacon'));
});
test('教練繞過防波堤，玩家補線尾也不能領到引水學習紀錄',t=>{
  const sim=shift(720,320),{g,port}=sim; t.after(sim.dispose);
  const from=[20,71], route=port.thread(from); assert.ok(route.length>30);
  assert.ok(route.some(([x,z])=>z>72 && x<8)); assert.ok(route.every(([x,z])=>port.wet_(x,z)));
  g.state='free'; g.bot={hold:true}; port.sail(.03); assert.ok(port.aimed);
  const p=g.screen(new Vector3(-1,0,-2.4)); g.bot=null;
  seaTouch(g,p,'down'); port.sail(.03); seaTouch(g,p,'up'); assert.ok(port.mine);
  for(let n=0;n<1500 && !port.shipN;n++) port.sail(.03);
  assert.equal(port.shipN,1); assert.ok(g.teach.need('sail'));
});
test('左右手切換後整個半屏都能起步，放手就停',t=>{
  const sim=shift(640,360),{g}=sim; t.after(sim.dispose);
  const i=g.inp; i.stickOn=true;
  for(const mirror of [true,false]) {
    i.mirror=mirror;
    const x=mirror?352:288,y=72;
    seaTouch(g,{x,y},'down'); seaTouch(g,{x:x+26,y},'move');
    assert.equal(i.left.x,x);assert.equal(i.left.y,y);assert.equal(i.left.dx,.5);
    seaTouch(g,{x,y},'up');assert.equal(i.left,null);
  }
});
test('逛小鎮送貨手勢依車頭朝向前進、轉彎或倒車',t=>{
  const sim=shift(640,360),{g}=sim; t.after(sim.dispose);
  Object.assign(g,{mission:12,state:'free',active:'truck',town:{busyTrip:true,courierTag:()=>({p:new Vector3(0,0,30),t:''})}});
  Object.assign(g.m.truck,{x:0,z:0});
  for(const [yaw,key] of [[0,'drive'],[Math.PI/2,'turn'],[Math.PI,'back']]) {
    g.m.truck.yaw=yaw; g.overlay(.03); assert.equal(g.hk,key);
  }
});

for(const [w,x,z] of [[720,3,155],[522,120,85]]) test('外海續畫可觸及 '+x+','+z,t=>{
  const {g,port,camera,dispose}=seaGame(w,320); t.after(dispose);
  port.ship.spawn(3,74,Math.PI); port.ship.path=[[x,z]];
  camera(.03,true);
  const via=port.hint().via;
  assert.ok(via.length>=2);
  for(const v of [...via,new Vector3(3,0,61.5)]) {
    const q=g.screen(v);
    assert.ok(q.x>=32 && q.x<=w-44 && q.y>=88 && q.y<=262,JSON.stringify(q));
    const back=port.onSea(q.x,q.y);
    assert.ok(back && Math.hypot(back.x-v.x,back.z-v.z)<1);
  }
});
test('第三艘短線停在堤外，手指每一段都能畫',t=>{
  const {port,dispose}=seaGame(522,320); t.after(dispose);
  port.ship.spawn(29.1,78.5,-2.2);
  const via=port.hint().via.map(p=>[p.x,p.z]); assert.ok(via.length>1);
  for(let i=1;i<via.length;i++) assert.ok(port.clear(via[i-1],via[i]),JSON.stringify(via));
});
test('藍圖開工不能蓋掉舊吊裝續玩點，舊壞檔不能越界',()=>{
  const g=game(12); g.begin=noop; g.save.job={k:'cafe',seed:8}; g.save.tc={m:11,stage:1,jobId:JSON.stringify(['cafe',8,null,null,null])};
  g.townMenu=noop; const prev=g.save.tc; g.startJob({k:'own'}); assert.equal(g.save.tc,prev);
  g.save.tc={m:11,stage:1}; assert.equal(g.ck(11),null);
});

test('按住重來再按離開，第二指放開不取消第一指',t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const h=Object.assign(Object.create(Hud.prototype),{fingers:new Map(),on:id=>fired.push(id)}), fired=[];
  for(const [i,id] of ['retry','home'].entries()){
    const b={...element(),isConnected:true,dataset:{a:id,h:'600'},classList:{add:noop,remove:noop},closest:()=>b};
    h.down({target:b,pointerId:i,preventDefault:noop});
  }
  h.up(1,true); t.mock.timers.tick(610); assert.deepEqual(fired,['retry']);
});
test('引水錯誤起筆不算拖曳，六次錯誤實際接管後靠港不記學會',async t=>{
  const sim=shift(640,360), {g,port,open,display}=sim; t.after(sim.dispose);
  oldPort(g); await open(); const {wait,until}=player(sim,30,0);
  until(()=>display.meter && display.hand); sim.press(); until(()=>display.meter.good); sim.release();
  until(()=>display.hand?.drag);
  for(let i=0;i<6;i++){
    seaTouch(g,{x:80,y:150},'down'); wait(i?1:60);
    assert.ok(!port.drawing); seaTouch(g,{},'up');
    if(i<5){wait(3); assert.ok(!g.coach.on && !g.coach.helped && !port.ship.path.length);}
  }
  until(()=>g.coach.on); assert.ok(g.coach.forced); assert.equal(port.shipN,0);
  until(()=>port.aimed); assert.ok(port.assisted && port.ship.path.length>10);
  until(()=>port.shipN===1); assert.ok(!g.coach.on && !g.coach.forced);
  assert.ok(g.teach.need('sail')); assert.equal(load().port.ships,1);
});
test('引水教練幫過之後點船身，靠港仍不記學會',t=>{
  const sim=shift(720,320),{g,port}=sim; t.after(sim.dispose);
  g.state='free'; g.bot={hold:true}; port.sail(.03); g.bot=null;
  const q=g.screen(new Vector3(port.ship.x,0,port.ship.z));
  seaTouch(g,q,'down'); port.sail(.03); assert.ok(port.assisted);
  port.docked(); assert.ok(g.teach.need('sail'));
});
test('打樁中取消或停格不落錘，已落下的錘子保留速度',async()=>{
  const {Piler}=await import('../src/machines/piler.ts');
  const g=game(7); g.active='piler';
  const p=g.m.piler=Object.create(Piler.prototype);
  for(const mode of ['cancel','freeze','fall']){
    Object.assign(p,{lift:1,one:true,fv:2,falling:mode==='fall'});
    if(mode==='cancel') await g.ui('pour',false,true); else {g.freeze(true);g.freeze(false);}
    assert.equal(p.falling,mode==='fall');
    assert.deepEqual([p.lift,p.fv,p.one],mode==='fall'?[1,2,true]:[0,0,false]);
  }
});
test('暫停不跑時鐘、雨天或開場鏡頭',()=>{
  const g=game(1); Object.assign(g,{state:'pause',clock:5,intro:.9,userOrbit:3,ter:{soil:{wet:.1}},updateSound:noop});
  for(let i=0;i<100;i++) g.update(.05);
  assert.deepEqual([g.clock,g.intro,g.userOrbit,g.ter.soil.wet],[5,.9,3,.1]);
});
test('送貨要自己轉正才會，送達後等換車或明確續送',async()=>{
  const {Town}=await import('../src/game/townjob.ts');
  const g=game(12); g.inp.left={dx:1,dy:-.6}; g.m.truck.v=0;
  g.teach.steer(.5,.05); g.teach.steer(.31,.05); assert.ok(g.teach.need('turn'));
  g.m.truck.v=1; g.teach.steer(.5,.05); g.teach.steer(.31,.05); assert.ok(!g.teach.need('turn'));
  const town=g.town=Object.assign(Object.create(Town.prototype),{g,waitSwap:true,tripT:1.8});
  for(let i=0;i<500;i++) town.courier(.05);
  assert.equal(town.tripT,1.8); await g.ui('m:truck',true);
  assert.equal(town.waitSwap,false); assert.ok(g.teach.need('swap'));
});

test('靠港當格排隊，實際取得鎖後才回報存妥，離開也等鎖',async t=>{
  const {g,port,dispose}=shift(640,360); t.after(dispose); oldPort(g);
  const jobs=[];
  t.mock.method(navigator.locks,'request',(_,fn)=>new Promise(resolve=>jobs.push(()=>resolve(fn()))));
  let saved, home=false;
  g.flush=()=>saved=Game.prototype.flush.call(g); g.title=()=>{home=true;}; g.state='free';
  port.convoy=true; port.docked();
  assert.equal(jobs.length,1);
  const before=JSON.parse(data.get(slotKey())); assert.equal(before.money??0,0);
  jobs.shift()(); assert.equal(await saved,true);
  const after=JSON.parse(data.get(slotKey()));
  assert.deepEqual([after.port.ships,after.port.cargo,after.money],[1,3,2000]);
  g.save.hap=false; // 離開前另有變更，必須等新的寫入鎖。
  const leaving=g.ui('home',true); assert.equal(home,false);
  jobs.shift()(); await leaving; assert.equal(home,true);
});

test('分幀鋪第一關與整片計算的高度、硬地、管線完全相同',async()=>{
  const {Soil}=await import('../src/world/soil.ts'), {fillSoil}=await import('../src/world/layout.ts');
  const a=new Soil(256,.25,-32,-32), b=new Soil(256,.25,-32,-32);
  fillSoil(a,1);
  const t=Object.assign(Object.create(Terrain.prototype),{soil:b,paint:noop,done:noop});
  await t.reset(1,(s,y,end)=>fillSoil(s,1,y,end));
  for(const k of ['h','o','l','hard','pipe','chunkDirty']) assert.deepEqual(a[k],b[k]);
});
test('載入批次在 5ms 後交還下一幀，不漏工項',async t=>{
  const {inFrames,slow}=await import('../src/core/util.ts');
  let time=1e7; const frames=[];
  t.mock.method(performance,'now',()=>time);
  t.mock.method(globalThis,'requestAnimationFrame',fn=>{frames.push([]);time+=16;fn();});
  await inFrames('test', 13,i=>{frames.at(-1).push(i);time+=2;});
  assert.deepEqual(frames.flat(),Array.from({length:13},(_,i)=>i));
  assert.ok(frames.length>1 && frames.every(f=>f.length*2<=8));
  assert.equal(slow.test,undefined);
  await inFrames('single',1,()=>{time+=11;}); assert.equal(slow.single.ms,11);
});

test('陰影預熱快取要區分空斗、裝土及顯示晶片復原',async()=>{
  const {tuneShadow}=await import('../src/core/shadow.ts');
  let restore, calls=0;
  const sg={getShadowMap:()=>({}),isReady:()=>{calls++;return true;},
    _scene:{getEngine:()=>({onContextRestoredObservable:{add:f=>restore=f}})}};
  tuneShadow(sg,()=>0);
  const mesh={nonUniformScaling:false}, mat={}, sub={getMesh:()=>mesh,getMaterial:()=>mat};
  sg.isReady(sub,false,false); sg.isReady(sub,false,false); assert.equal(calls,1);
  mesh.nonUniformScaling=true; sg.isReady(sub,false,false); assert.equal(calls,2);
  restore(); sg.isReady(sub,false,false); assert.equal(calls,3);
});

test('14-2 航道換指復原舊墩',()=>{
  const g=game(23), h=g.harbor; h.pre(23); h.piers=[-22,-10,-6,10,22];
  h.ghosts=noop; h.onBridge=x=>x; g.hud.meter=g.hud.objective=noop;
  g.fx={puffs:{splash:noop}}; g.checkpoint=noop; g.buzz=noop;
  for(const [x,t] of [[-6,1],[0,1],[10,2]]) {g.inp.point={x,t}; h.planning(.03);}
  g.inp.point=null; h.planning(.03); assert.deepEqual(h.piers,[-22,-10,-6,10,22]);
  h.piers[2]=0; assert.ok(!h.allOk); assert.equal(h.hint().k,'movePier');
});
test('14-3 界外船頭從界內重畫',t=>{
  const {g,port,camera,dispose}=seaGame(522,320); t.after(dispose);
  port.ship.spawn(237,85,Math.PI/2); camera(.03,true);
  const via=port.hint().via; assert.ok(via?.length>1);
  for(const v of via){const p=g.screen(v); assert.ok(p.x>=32 && p.x<=478 && p.y>=88 && p.y<=262 && port.onSea(p.x,p.y),JSON.stringify(p));}
  const route=port.thread(); assert.ok(route.length && route.every(([x,z])=>Math.max(Math.abs(x),Math.abs(z))<=240));
});
test('14-5 存檔失敗可以重試離開',async()=>{
  const g=game(1); let home=0,warn=0; g.state='pause'; g.flush=async()=>false;
  g.hud.saveWarning=v=>{if(v) warn++;}; g.title=()=>home++;
  await g.ui('home',true); assert.deepEqual([home,warn],[0,1]);
  g.flush=async()=>true; await g.ui('home',true); assert.equal(home,1);
});
test('14-8 不同藍圖不可共用續玩點',()=>{
  const g=game(11); g.base=new Float32Array(257*257); g.save.job={k:'own',day:20,daily:false,seed:10,p:'ddd'+'.'.repeat(81)}; g.save.tc={m:11,stage:0};
  assert.equal(g.ck(11),null);
  g.town={extra:()=>[0,0],step:{t:'dig'}}; g.ter={soil:{h:[],l:[]}}; g.checkpoint(); assert.ok(g.ck(11));
  g.save.job.p='dddd'+'.'.repeat(80); assert.equal(g.ck(11),null);
});

test('14-9/10 舉錘轉雙指和取消按鈕只在最後一個來源消失時放棄',async()=>{
  const {Piler}=await import('../src/machines/piler.ts');
  const g=game(7), i=g.inp=new Input({addEventListener:noop});
  g.active='piler'; i.hit=(x,y)=>g.canPoint(x,y); i.onCancelPoint=()=>g.cancelLift();
  const p=g.m.piler=Object.assign(Object.create(Piler.prototype),{stage:'drive',lift:1,one:true,fv:2,falling:false});
  const ev=id=>({pointerId:id,clientX:400,clientY:130,pointerType:'touch',type:'pointercancel',preventDefault:noop});
  i.down(ev(1)); assert.ok(g.press(true)); i.down(ev(2)); assert.equal(p.lift,0); i.clear();
  p.lift=1; g.hud.held.add('pour'); i.down(ev(3)); i.up(ev(3)); assert.equal(p.lift,1);
  i.down(ev(4)); g.hud.held.clear(); await g.ui('pour',false,true); assert.equal(p.lift,1);
  i.up(ev(4)); assert.equal(p.lift,0);
});
test('14-11/12 可撤銷剛放的橋墩，試車鈕與示範等橋面落定',async()=>{
  const g=game(23), h=g.harbor; h.pre(23); h.ghosts=noop; g.checkpoint=noop;
  h.piers=[-22,-10,-6,10,22]; h.lastPier=-6; await g.ui('undoPier',true);
  assert.deepEqual(h.piers,[-22,-10,10,22]); assert.ok(h.acts()[1].disabled);
  await g.ui('undoPier',true); assert.deepEqual(h.piers,[-22,-10,10,22]);
  g.stage=1; h.t1=5.6; h.fall=h.tx=0;
  for(const t of [2.1,5.6,5.61]) {h.runT=t; assert.equal(h.acts().length,+(t>5.6)); assert.equal(h.hint().k==='go',t>5.6);}
});
test('14-13 背景或停格時重來計時器無效',t=>{
  t.mock.timers.enable({apis:['setTimeout']}); let fired=0;
  const h=Object.assign(Object.create(Hud.prototype),{root:{},fingers:new Map(),on:()=>fired++});
  t.after(()=>delete document.hidden);
  for(const hidden of [true,false]){
    document.hidden=hidden; h.root.inert=!hidden;
    const b={...element(),isConnected:true,dataset:{a:'retry',h:'600'},closest:()=>b};
    h.down({target:b,pointerId:1,preventDefault:noop}); t.mock.timers.tick(610); h.up(1,true);
  }
  assert.equal(fired,0);
});
test('14-14 船身上不同位置連點三十秒不算畫線',t=>{
  const sim=shift(640,360),{g,port}=sim; t.after(sim.dispose); g.state='free'; g.teach.enter(); g.save.precise=true;
  for(let n=0;n<32;n++){
    const q=g.screen(new Vector3(port.ship.x+(n%2?2:-2),0,port.ship.z));
    seaTouch(g,q,'down'); sim.tick(.05); seaTouch(g,{},'up');
    for(let i=0;i<19;i++) sim.tick(.05);
  }
  assert.ok(g.teach.need('sail')); assert.equal(g.coach.helped,0);
});
test('14-15 正確轉向後鬆手靠慣性轉正，過久或反向不算',()=>{
  for(const mode of ['coast','late','opposite']){
    const g=game(12); g.m.truck.v=1; g.inp.left={dx:1};
    g.teach.steer(.6,.05); g.teach.steer(.39,.05); g.inp.left.dx=mode==='opposite'?-1:0;
    if(mode==='late') for(let i=0;i<8;i++) g.teach.steer(.35,.05);
    g.teach.steer(.31,.05); assert.equal(g.teach.need('turn'),mode!=='coast');
  }
});
test('14-16 暫停消音一次，不執行倒車或環境音更新',()=>{
  const g=game(2); let quiet=0,updates=0; g.snd.quiet=()=>quiet++; g.updateSound=()=>updates++;
  g.pause(); for(let i=0;i<100;i++) g.update(.05); assert.deepEqual([quiet,updates],[1,0]);
});
test('14-17/18 安全區右側和底部各自翻掌，箭頭避開倒土鈕',async t=>{
  const {view}=await import('../src/core/util.ts'); const old={...view}; t.after(()=>Object.assign(view,old));
  Object.assign(view,{w:522,h:320,sr:24,sb:24,revision:5});
  const h=Object.assign(Object.create(Hud.prototype),{flags:{},hp:[],sh:{},ml:[1,2,3],sp:{sl:[96,204],sr:[420,204]},
    e:{mach:{getBoundingClientRect:()=>({left:378,right:498,top:72,bottom:192})},
      acts:{getBoundingClientRect:()=>({width:160,left:338,right:498,top:222,bottom:296})},tag:element()},
    r:{tagI:element(),hand:element(),ring:element(),fill:element(),dots:[],tip:element()},tr:0});
  h.hand(470,100); assert.match(h.r.hand.style.transform,/scale\(-1.08,1.08/);
  h.hand(260,259); assert.match(h.r.hand.style.transform,/scale\(1.08,-1.08/);
  const {waypoint}=await import('../src/ui/waypoint.ts');
  h.tag(waypoint({x:475,y:275},'tip',1,0,-1,1));
  assert.ok(h.tx+24<view.w-view.sr-96 || h.ty<view.h-view.sb-96);
});
test('14-20 重疊批次共用一幀額度',async t=>{
  const {inFrames}=await import('../src/core/util.ts'); let time=2e7; const frames=[];
  t.mock.method(performance,'now',()=>time);
  let queue=[];
  t.mock.method(globalThis,'requestAnimationFrame',fn=>{
    if(!queue.length) setImmediate(()=>{
      const batch=queue; queue=[]; frames.push(0); time+=16;
      const stamp=time; for(const cb of batch) cb(stamp);
    });
    queue.push(fn);
  });
  const task=()=>inFrames('shared',8,()=>{time+=2;frames[frames.length-1]+=2;});
  await Promise.all([task(),task(),task()]); assert.ok(frames.every(ms=>ms<=8)); assert.equal(frames.reduce((a,b)=>a+b),48);
});
test('開工事件第一格只播放按鍵音和開始淡出，首頁場景不重建',async()=>{
  const g=game(1), calls=[]; let release; const dark=new Promise(r=>release=r);
  Object.assign(g,{state:'title',sel:1,active:'excavator',settle:noop,digAt:noop,shown:0,prog:0,setup:()=>calls.push('setup')});
  Object.assign(g.hud,{objective:()=>calls.push('objective'),screen:()=>calls.push('screen'),fade:on=>{calls.push('fade'+on);return dark;},real:noop});
  g.snd.play=id=>calls.push(id); g.snd.music=noop; g.m.excavator.resetArm=()=>calls.push('arm');
  g.save.toJSON=()=>{calls.push('serialize');return {};};
  const start=g.ui('start',true);
  assert.deepEqual(calls,['fadetrue','ui']);
  release(); await start; await new Promise(setImmediate);
  assert.deepEqual(calls,['fadetrue','ui','horn','screen']);
  await new Promise(setImmediate); await new Promise(setImmediate);
  assert.deepEqual(calls,['fadetrue','ui','horn','screen','objective','arm','fadefalse']); assert.equal(g.state,'play');
});

const {Cargo}=await import('../src/game/cargo.ts');
function yard(t,w,h,reset=true) {
  const sim=shift(w,h), {g,port,display}=sim; t.after(sim.dispose);
  if(reset) oldPort(g); else g.save=load();
  g.cargo=new Cargo(g); port.set.boxes=[]; port.set.prepareYard();
  g.hud.notch=noop;
  g.hud.screen=html=>{display.menu=html; g.hud.scr=html?{}:null;};
  g.hud.tag=p=>{display.tag=p && {...p};};
  g.pick(3); g.menu();
  assert.match(display.menu,/data-a="cargo"/);
  const open=async()=>{
    await g.ui('cargo',true); await new Promise(setImmediate);
    assert.equal(g.mission,27); assert.equal(g.state,'free'); tick(1);
  };
  function tick(n){
    for(let i=0;i<n && g.state==='free';i++) {
      g.clock+=1/30; g.camera(1/30); g.overlay(1/30);
    }
  }
  const buttons=()=>Array.from(display.menu.matchAll(/data-a="crate:(\d)".*?left:([.\d]+)px;top:([.\d]+)px;width:([.\d]+)px;height:([.\d]+)px/g),
    ([,i,x,y,b,d])=>({i:+i,x:+x,y:+y,w:+b,h:+d}));
  function tap(i,x,y) {
    const list=buttons(), p=list[i];
    x??=p.x; y??=p.y+p.h/2;
    const hit=list.filter(q=>{
      const top=q.y;
      return Math.abs(q.x-x)<=q.w/2 && y>=top && y<top+q.h;
    });
    assert.deepEqual(hit.map(q=>q.i),[i]);
    const b={...element(),dataset:{a:'crate:'+hit[0].i},closest:()=>b};
    g.hud.down({target:b,pointerId:1,preventDefault:noop}); g.hud.up(1); tick(1);
  }
  return {...sim,open,tick,buttons,tap};
}
for(const [seed,[w,h]] of [[522,320],[568,320],[640,360],[720,320],[740,360],[812,375],[844,390],[896,414],[915,412],[960,400]].entries())
test('貨櫃歸位 1.2 秒、60% 準確 '+w+'×'+h,async t=>{
  const {g,open,tick,tap,buttons,display,port}=yard(t,w,h); await open();
  assert.ok(display.hand && display.tag);
  assert.equal(port.set.boxes.filter(m=>m.isEnabled()).length,9);
  let attempts=0, correct=0;
  while(g.state==='free' && attempts<120) {
    const list=buttons(), p=display.tag; assert.equal(list.length,5);
    for(const [j,b] of list.entries()) {
      assert.ok(b.w>=56 && b.h>=56 && b.y>=70 && b.y+b.h<=h-view.sb && b.x-b.w/2>=view.sl && b.x+b.w/2<=w-view.sr,JSON.stringify(b));
      if(j) assert.ok(b.x-b.w/2>=list[j-1].x+list[j-1].w/2);
    }
    for (const [j,s] of g.cargo.board.entries()) {
      const b=list[j], dy=0;
      for(const dx of [-1.05,1.05]) for(const y of [1.63,1.63+1.2*s.length-.02]) for(const z of [-22.08,-19.92]) {
        if(!s) continue;
        const p=g.screen(new Vector3(-4+(j-2)*3.4+dx,y,z));
        assert.ok(Math.abs(p.x-b.x)<=b.w/2 && p.y>=b.y+dy && p.y<=b.y+dy+b.h, JSON.stringify({j,p,b,dy}));
      }
    }
    const target=list.find(b=>Math.abs(p.x-b.x)<b.w/2 && p.y>=b.y && p.y<=b.y+b.h);
    assert.ok(target);
    if(display.hand) assert.ok(Math.abs(display.hand.x-target.x)<target.w/2 && display.hand.y>=target.y && display.hand.y<target.y+target.h);
    tick(36); // 30 FPS 下的 1.2 秒，決策只讀畫面箭頭和實際命中框。
    const hit=(attempts*3+seed)%5<3; correct+=+hit;
    if(hit) tap(target.i,p.x,p.y); else tap((target.i+1+seed%4)%5); attempts++;
  }
  assert.equal(g.state,'result'); assert.match(display.menu,/3\/3/);
  assert.ok(load().port.sorted && !load().port.sort); assert.equal(load().pc.m,23);
  assert.ok(!g.teach.need('sort')); t.diagnostic('命中 '+correct+'/'+attempts);
});
test('理貨初次不代做，試錯後停住十秒帶過不記學會、重開從上次的位置繼續',async t=>{
  const a=yard(t,522,320); await a.open(); a.tick(1800);
  assert.equal(a.g.cargo.help,0); assert.ok(!a.g.save.port.sort);
  a.tap(0); a.tap(0); a.tick(295);
  assert.ok(!a.g.save.port.sort && a.g.teach.need('sort'));
  a.tick(40); assert.ok(a.g.teach.need('sort')); const board=load().port.sort;
  assert.deepEqual(board,['AB','BCA','CAB','C','']);
  const b=yard(t,640,360,false); assert.match(b.display.menu,/aria-current="step"/);
  await b.open(); assert.deepEqual(b.g.cargo.board,board); assert.ok(b.g.teach.need('sort'));
  b.tap(0); b.tap(4); assert.ok(!b.g.teach.need('sort'));
  b.g.pause(); b.g.pauseAt=0; await b.g.ui('teach',true); b.tick(1);
  assert.ok(b.g.teach.need('sort') && b.display.hand);
  assert.ok(b.g.save.seen.includes('k:sort:27'));
});

test('四張理貨截圖指令從新檔走完正式操作，不直接改盤面',async t=>{
  const {g,tick}=yard(t,915,412); data.clear(); g.save=load(); g.mission=1;
  const api={game:g,goto:m=>g.begin(m)};
  const spec=JSON.parse(readFileSync(new URL('./newlevel2_steps.json',import.meta.url),'utf8'));
  const shots=[];
  for(const [action,arg] of spec.do) {
    if(action==='js') await Function('window','return '+arg)({__game:api});
    if(action==='wait') tick(Math.ceil(arg*.03));
    if(action==='shot') shots.push([arg,g.state,g.cargo.board.filter(s=>/^(AAA|BBB|CCC)$/.test(s)).length]);
  }
  assert.deepEqual(shots,[['進關教學','free',0],['遊玩中段','free',1],['快完成','free',2],['結算','result',3]]);
});
test('港口地形逐列建立和一次建立結果相同',async()=>{
  const {Soil}=await import('../src/world/soil.ts'),{fillSoil}=await import('../src/world/layout.ts');
  const a=new Soil(256,.25,-32,-32),b=new Soil(256,.25,-32,-32);
  fillSoil(a,25);
  b.h.fill(-1000); b.l.fill(7); let touches=0,inits=0;
  const touch=b.touchAll.bind(b), fill=b.l.fill.bind(b.l);
  b.touchAll=()=>{ touches++; touch(); }; b.l.fill=(...args)=>{inits++;return fill(...args);};
  fillSoil(b,25,100,101);
  for(const j of [99,101]) assert.ok(b.h.subarray(j*b.S,(j+1)*b.S).every(x=>x===-1000));
  assert.deepEqual(b.h.subarray(100*b.S,101*b.S),a.h.subarray(100*b.S,101*b.S));
  assert.deepEqual([touches,inits],[0,0]);
  for(let j=0;j<b.S;j++) fillSoil(b,25,j,j+1);
  assert.deepEqual([touches,inits],[1,1]); delete b.l.fill;
  for(const k of ['h','l','o','hard','pipe']) assert.deepEqual(b[k],a[k]);
});

test('16-1 冷啟動先續理貨，港口主鍵仍續第 23 關',async t=>{
  const a=yard(t,522,320); await a.open(); a.tap(0); a.tap(3);
  const b=yard(t,522,320,false), {g}=b;
  g.sel=0; g.pick(-1); g.menu();
  assert.equal(g.sel,23); assert.match(b.display.menu,/class="go" data-a="resume"/);
  assert.equal(g.bootAction(),'cargo'); await g.ui(g.bootAction(),true); await new Promise(setImmediate);
  assert.deepEqual(g.cargo.board,['AB','BCA','CAB','C','']); assert.deepEqual(load().pc.extra,[-8]);
});
test('16-2 舊小鎮工程沒有 jobId，驗證階段後續玩，不能套到別的工程',()=>{
  const g=game(11); g.base=new Float32Array(257*257); data.clear();
  data.set(slotKey(),JSON.stringify({...fresh(),done:9,job:{k:'pond',day:21,seed:21,daily:true},
    tc:{m:11,stage:0,soil:'AEAB',extra:[0,0],t:30,fuel:.9,cost:0,acc:0}}));
  g.save=load(); g.pick(-1); assert.equal(g.sel,11); assert.equal(g.ck(11).soil,'AEAB');
  g.save.job.seed++; assert.equal(g.ck(11),null);
  delete g.save.tc.jobId; g.save.tc.soil='!'; assert.equal(g.ck(11),null);
  g.townMenu=noop; g.startJob({k:'cafe'}); assert.equal(g.save.job.k,'pond'); assert.ok(g.save.tc);
  g.save.tc.soil='AA=='; assert.equal(g.ck(11),null);
  g.save.tc.soil=''; g.save.job.k='pool'; g.save.tc.stage=1; g.save.tc.concrete=[1]; assert.equal(g.ck(11),null);
  g.save.tc.concrete=Array(9*6+1).fill(1); assert.ok(g.ck(11));
});
test('16-3 持續存不下可確認離開，衝突有重載',async()=>{
  data.clear(); const g=game(27); g.save=load(); g.state='result'; let html='',home=0;
  g.hud.saveWarning=v=>html=v; g.flush=async()=>false; g.title=()=>home++;
  await g.ui('home',true); assert.equal(home,0); assert.match(html,/data-a="askExit"/);
  await g.ui('askExit',true); assert.match(html,/data-a="leaveUnsaved"/);assert.equal(home,0);
  await g.ui('leaveUnsaved',true); assert.equal(home,1);
  data.set(slotKey(),JSON.stringify({...g.save,money:22}));
  await g.ui('home',true); assert.match(html,/data-a="reloadSave"/); assert.equal(home,1);
});
test('16-5 搬箱及最後一箱寫入失敗，警告保留至重試成功',async t=>{
  const {g,open,tap}=yard(t,522,320); await open(); let html='';
  g.hud.saveWarning=v=>html=v;
  const fail=t.mock.method(navigator.locks,'request',async()=>{throw Error('offline');});
  for(const [i,j] of [[0,3],[0,4],[1,0],[1,3],[1,4],[2,4],[2,0],[2,3]]){
    tap(i); tap(j); await new Promise(setImmediate); assert.match(html,/data-a="saveAgain"/);
  }
  assert.equal(g.state,'result'); assert.ok(!JSON.parse(data.get(slotKey())).port?.sorted);
  fail.mock.restore(); await g.ui('saveAgain',true); assert.equal(html,''); assert.ok(load().port.sorted);
});

test('16-6 造橋改雙指或收到取消事件，不落墩、教學或存檔',()=>{
  for(const m of [23,26]) for(const second of [false,true]){
    const g=game(m), h=g.harbor, i=g.inp=new Input({addEventListener:noop});
    h.pre(m); h.ghosts=noop; h.onBridge=()=>-22; g.hud.meter=g.hud.objective=noop;
    let writes=0; g.checkpoint=()=>writes++;
    i.hit=()=>true; i.onCancelPoint=()=>g.cancelPoint();
    const ev=id=>({pointerId:id,clientX:400,clientY:120,pointerType:'touch',type:'pointercancel',preventDefault:noop});
    i.down(ev(1)); h.planning(.03); assert.ok(h.draw);
    if(second) i.down(ev(2)); else i.up(ev(1));
    h.planning(.03); assert.equal(h.draw,null); assert.deepEqual(h.piers,[]);
    assert.ok(g.teach.need('pier')); assert.equal(writes,0);
  }
});
test('16-7 造橋手勢先等鏡頭離開開工、撤銷按區',t=>{
  const old={...view}, sim=shift(522,320), {g,port,camera,display}=sim;
  t.after(()=>{sim.dispose(); Object.assign(view,old);});
  Object.assign(view,{sr:24,sb:24,revision:view.revision+1});
  Object.assign(g,{state:'play',mission:23,camY:-.70,camP:1.09,userOrbit:4,camD:20});
  port.pre(23); port.piers=[-22,-6,10]; port.convoy=false;
  g.hud.e.acts.getBoundingClientRect=()=>({width:160,left:338,right:498,top:222,bottom:296});
  g.hud.tag=p=>display.tag=p; g.teach.enter(); camera(.03,true);
  const p=g.screen(port.hint().A); assert.ok(g.hud.overActions(p.x,p.y));
  g.overlay(.03); assert.equal(display.hand,null); assert.ok(display.tag);
  for(let n=0;n<100;n++){camera(.03);g.overlay(.03);}
  assert.ok(display.hand && display.tag);
  for(const v of [port.hint().A,port.hint().B]){const q=g.screen(v); assert.ok(!g.hud.overActions(q.x,q.y));}
});
test('16-10/11/12 理貨提示、固定鏡頭和重看不影響其他操作',async t=>{
  const {g,open,tick}=yard(t,522,320);
  g.save.port.seen=1; g.save.port.last=999999;
  assert.match(g.tabs(2),/data-a="proj:3"[^]*class="dot"/); assert.match(g.cargoButton(),/cargo new/);
  g.save.seen=['k:dumpb:0','k:xup:0','k:sort:27']; await open();
  g.inp.orbit.x=160; g.inp.zoom=1; tick(1); assert.ok(g.teach.need('look'));
  assert.deepEqual([g.inp.orbit.x,g.inp.zoom],[0,0]);
  g.pause(); await g.ui('teach',true); assert.deepEqual(g.save.seen,['k:dumpb:0','k:xup:0','k:sort:27']);
  assert.ok(g.teach.need('sort'));
});
test('16-14/15 兩箱的排面手掌朝上並遠離白條，進度用三等分',async t=>{
  const {g,open,tap,tick,display}=yard(t,522,320); await open();
  for(const [i,j] of [[0,3],[0,4],[1,0],[1,3],[1,4],[2,4]]) {tap(i);tap(j);}
  tick(160); assert.deepEqual(g.cargo.board,['AA','','CA','CC','BBB']);
  const stripe=g.screen(new Vector3(-4,3.42,-22.1));
  assert.ok(display.hand.y+10<stripe.y); assert.match(g.hud.r.hand.style.transform,/scale\([^,]+,-/);
  let n; Hud.prototype.notch.call({e:{top:{querySelector:()=>({style:{setProperty:(_,v)=>n=v}})}}},3);
  assert.equal(n,100/3+'%');
});
test('16-17 停格保留黑幕和提示剩餘時間',async t=>{
  t.mock.timers.enable({apis:['setTimeout']}); let now=0;
  t.mock.method(performance,'now',()=>now);
  const h=Object.assign(Object.create(Hud.prototype),{clocks:new Set(),root:{},sh:{},e:{toast:element(),fade:element()}});
  const tick=ms=>{now+=ms; t.mock.timers.tick(ms);}; let done=false;
  h.fade(true).then(()=>done=true); h.toast('warn','',true,500); tick(180);
  h.freeze(true); tick(10000); await Promise.resolve(); assert.ok(h.toasting && !done);
  h.freeze(false); tick(199); await Promise.resolve(); assert.ok(!done);
  tick(1); await Promise.resolve(); assert.ok(done && h.toasting); tick(120); assert.ok(!h.toasting);
});

test('16-17 開工等待最後幾格時停格，恢復後才揭幕',async t=>{
  const {g}=yard(t,522,320); const calls=[];
  g.hud.fade=dark=>calls.push(dark); g.hud.toast=()=>calls.push('toast');
  g.settle=()=>g.freeze(true);
  const start=g.begin(27); await new Promise(setImmediate);
  assert.ok(g.frozen); assert.deepEqual(calls,[true]);
  g.freeze(false); await start; assert.deepEqual(calls,[true,false]);
});
test('16-18 回首頁清除土堆和液壓負載',async()=>{
  const {Excavator}=await import('../src/machines/excavator.ts');
  let visible=true;
  const e={pose:noop,soilMesh:{setEnabled:v=>visible=v},load:1,hyd:1,resist:1,fill:1,forceDump:true};
  Excavator.prototype.resetArm.call(e);
  assert.deepEqual([visible,e.load,e.hyd,e.resist,e.fill,e.forceDump],[false,0,0,0,0,false]);
});

const {baseHeight}=await import('../src/world/layout.ts');
const {Crane}=await import('../src/machines/crane.ts');
const {Scenery}=await import('../src/world/scenery.ts');
const {Puffs}=await import('../src/world/soilfx.ts');
const {PBRMaterial}=await import('@babylonjs/core/Materials/PBR/pbrMaterial');
const {RawTexture}=await import('@babylonjs/core/Materials/Textures/rawTexture');
function demolitionSite(t,w,h) {
  const old={...view}, sim=shift(w,h), {g,display,port}=sim;
  t.after(()=>{sim.dispose(); Object.assign(view,old);});
  Object.assign(view,{sl:24,sr:24,sb:24,revision:view.revision+1});
  data.clear(); data.set(slotKey(),JSON.stringify({v:1,done:24,money:876,port:{ships:4,sorted:true}}));
  const off={setEnabled:noop};
  Object.assign(g,{save:load(),sel:0,setup:Game.prototype.setup,gen:0,rest:noop,fx:{clear:noop,update:noop,puffs:{dust:noop}},
    autoP:{},ctx:{cast:noop},str:{paint:null,hide:noop},sky:{set:noop,update:noop,orient:noop},updateSound:noop,
    gigs:{leave:noop},crowd:{clear:noop,update:noop},haul:{reset:noop},town:{leave:noop},hill:{leave:noop},
    water:{plugin:{},update:noop},ground:{prepare:noop},base:new Float32Array(),signal:{mesh:off,set:noop},ghost:off,
    scn:{goto:noop,makeProps:noop,resetTufts:noop},soilP:{},girders:[],ter:{groundAt:()=>0,soil:{h:[],surcharge:[]},reset:noop,prepare:noop}});
  const dirt=new PBRMaterial('dirt',g.scene);
  const tex=p=>RawTexture.CreateRGBATexture(new Uint8Array(p),1,1,g.scene,false,false);
  dirt.albedoTexture=tex([116,98,79,255]); dirt.bumpTexture=tex([127,127,255,255]); dirt.bumpTexture.gammaSpace=false;
  Object.assign(g.ctx,{scene:g.scene,ter:g.ter,dirt,paint:()=>({mat:null,plugin:{}})});
  g.m.crane=new Crane(g.ctx); g.m.crane.setVisible(false);
  Object.assign(g.scn,{scene:g.scene,ivy:Scenery.prototype.ivy,cardMesh:Scenery.prototype.cardMesh,own:list=>display.trees=list});
  g.ter.sod=g.ter.stamp=noop;
  g.ter.groundAt=(x,z)=>baseHeight(x,z,1);
  const puffs=new Puffs(g.scene);
  Object.assign(g.fx,{puffs,spawn:noop,update:(dt,cam)=>puffs.update(dt,cam)});
  display.shared=[...g.scene.meshes];
  Object.assign(port,{enter:noop,leave:noop,setup:()=>[]}); port.ship.prepare=noop;
  Object.assign(g.m.excavator,{resetArm:noop}); g.m.truck.setFill=noop;
  Object.assign(g.hud,{bump:noop,pop:noop,cine:noop,notch:noop,tag:p=>display.tag=p});
  g.inp.el.setPointerCapture=noop;
  g.pick(-1); g.menu();
  g.hud.point=noop;
  const tap=async id=>{
    if(display.menu.includes('data-a="sites"') && !display.menu.includes('data-a="'+id+'"')) await g.ui('sites',true);
    assert.ok(display.menu.includes('data-a="'+id+'"'),id+' 未顯示'); await g.ui(id,true);
  };
  const tick=(n=1)=>{for(let j=0;j<n;j++) {g.update(.05); g.scene.updateTransformMatrix(true);}};
  function swing(cancel=false) {
    const path=g.hud.points; assert.ok(display.hand?.drag && path.length>=4);
    assert.ok(path.at(-2)>view.sl && path.at(-1)>74 && path.at(-1)<h-view.sb);
    seaTouch(g,{x:path[0],y:path[1]},'down');
    const p={x:path.at(-2),y:path.at(-1)};
    seaTouch(g,p,'move'); tick();
    if(cancel) g.inp.up({pointerId:4,type:'pointercancel'}); else seaTouch(g,p,'up'); tick(40);
  }
  return {g,tap,tick,swing,display};
}
test('22 首次撞牆前，停用中的煙塵已換成拆除用的混色著色器',async t=>{
  const {installWarm}=await import('../src/main.ts');
  const {g,tap,tick}=demolitionSite(t,915,412);
  const mesh=g.fx.puffs.mesh, sub=mesh.subMeshes[0];
  g.scene.fogMode=Scene.FOGMODE_EXP2;
  for(const tex of [g.ctx.dirt.albedoTexture,g.ctx.dirt.bumpTexture]) tex.getInternalTexture().isReady=true;
  mesh.setEnabled(false);
  installWarm(g);
  await g.warm();
  const original=sub.effect.defines.split('\n');
  assert.ok(!original.includes('#define ALPHATEST_AFTERALLALPHACOMPUTATIONS'));
  await tap('break:28');
  assert.ok(!mesh.isEnabled() && !g.fx.puffs.n);
  const warm=sub.effect;
  assert.deepEqual(warm.defines.split('\n').filter(s=>!original.includes(s)),['#define ALPHATEST_AFTERALLALPHACOMPUTATIONS']);
  assert.ok(original.every(s=>warm.defines.split('\n').includes(s)));
  for(const key of ['ALPHABLEND','ALPHAFROMDIFFUSE','VERTEXALPHA','FOG']) assert.ok(warm.defines.includes('#define '+key),key);
  assert.match(g.scene.getMeshByName('mural').subMeshes[0].effect.defines,/#define MASONRY/);
  tick(); const d=g.demolition,p=g.hud.points;
  assert.ok(d.down(p[0],p[1])); d.up(p.at(-2),p.at(-1)); tick(15);
  assert.ok(mesh.isEnabled() && g.fx.puffs.n);
  g.scene.incrementRenderId();
  assert.ok(mesh.isReady(true)); assert.equal(sub.effect,warm);
});
test('22 煙囪倒塌前已預熱飛磚、落地碎磚和公園，不留下假實例',async t=>{
  const {installWarm}=await import('../src/main.ts');
  const {g,tap,tick}=demolitionSite(t,915,412);
  for(const tex of [g.ctx.dirt.albedoTexture,g.ctx.dirt.bumpTexture]) tex.getInternalTexture().isReady=true;
  g.scene.getEngine().getCaps().instancedArrays=true;
  installWarm(g);
  g.save.demolition.mural=1; g.pick(4); g.menu(); await tap('break:29');
  const d=g.demolition, y=d.yard;
  for(const m of [y.fly.m,y.heap.m]) {
    assert.ok(!m.isEnabled() && !m.thinInstanceCount);
    assert.match(m.subMeshes[0].effect.defines,/#define THIN_INSTANCES/);
    assert.equal(m.subMeshes[0].effect.defines,y.wall.m.subMeshes[0].effect.defines);
  }
  const park=y.lawn.subMeshes[0].effect;
  assert.ok(!y.lawn.isEnabled());
  assert.equal(park.defines,y.stack.subMeshes[0].effect.defines);
  assert.doesNotMatch(park.defines,/#define THIN_INSTANCES/);
  d.preview(0); tick(60);
  assert.ok(y.lawn.isEnabled() && g.fx.puffs.n);
  g.scene.incrementRenderId();
  assert.ok(y.lawn.isReady(true)); assert.equal(y.lawn.subMeshes[0].effect,park);
});
for(const [w,h] of [[522,320],[915,412]]) test('18 拆除大隊 '+w+' 舊首頁、手勢、續玩、兩關結算、返回首頁',async t=>{
  const {g,tap,tick,swing,display}=demolitionSite(t,w,h);
  assert.match(display.menu,/拆除大隊/); assert.doesNotMatch(display.menu,/data-a="break:29"/);
  await tap('break:28'); tick(75); assert.equal(g.prog,0);
  assert.ok(g.teach.need('wreckingBall')); swing(true); assert.equal(g.prog,0);
  swing(); assert.ok(!g.teach.need('wreckingBall')); const n=g.demolition.run.gone.length; assert.ok(n>0);
  g.pause(); await g.ui('home',true); assert.equal(g.state,'title'); assert.deepEqual(g.scene.meshes,display.shared);
  g.save=load(); await tap('break:28'); tick(); assert.equal(g.demolition.run.gone.length,n);
  for(const m of [28,29]){
    if(m===29) await tap('break:29');
    assert.equal(g.mission,m);
    let shots=0;
    while(g.state==='play' && shots++<100) {
      if(g.demolition.end){tick(160);break;}
      tick(102); assert.ok(display.tag && display.hand);
      const before=g.demolition.run.gone.length;
      swing(); assert.ok(g.demolition.run.gone.length>before);
      assert.ok(g.demolition.yard.fly.n<=24 && g.demolition.yard.heap.n<=40);
    }
    assert.equal(g.state,'result'); assert.ok(shots<65);
    assert.equal(load().demolition[m===28?'mural':'park'],3);
    if(m===29) assert.ok(g.demolition.yard.lawn.isEnabled() && !g.demolition.yard.stack.isEnabled());
  }
  await tap('home'); assert.equal(g.state,'title'); assert.match(display.menu,/拆除大隊/);
  assert.deepEqual(g.scene.meshes,display.shared); assert.equal(load().money,876); assert.equal(load().port.ships,4);
  assert.equal(load().demolition.groves,1);
});
test('18 停住可求助、不記學會，當日拆牆和主線分開',async t=>{
  const {g,tap,tick}=demolitionSite(t,522,320);
  await tap('breakDaily'); tick(145); assert.ok(g.demolition.help);
  await g.ui('breakHelp',true); tick(41);
  assert.ok(g.teach.need('wreckingBall')); assert.equal(g.demolition.run.aids,1);
  assert.ok(load().demolition.daily.day>0); assert.equal(load().demolition.wall,undefined);
});

function townCheckpoint(k, stage, extra, more={}) {
  const g=game(11); g.base=new Float32Array(257*257);
  g.save.job={k,day:21,seed:21,daily:true};
  g.save.tc={m:11,stage,soil:'',extra,t:30,fuel:.81,cost:0,acc:0,...more};
  return g;
}
test('18 舊檔不能讓空白藍圖卡關或在打樁時解碼非法地形',()=>{
  const g=townCheckpoint('own',0,[0,0]); g.save.job.p='.'.repeat(84);
  assert.equal(g.ck(11),null); assert.equal(g.save.tc.jobId,undefined);
  g.save.job.p='dddd'+'.'.repeat(80); assert.ok(g.ck(11));
  const mill=townCheckpoint('mill',0,[1],{soil:'!'}); assert.equal(mill.ck(11),null);
  for(const piles of [[],{},[0,0],[0,4],[-1,1]]) assert.equal(townCheckpoint('mill',0,[2],{piles}).ck(11),null);
  assert.ok(townCheckpoint('mill',0,[2],{piles:[0,3]}).ck(11));
  assert.equal(townCheckpoint('pond',0,[2],{piles:[0,1]}).ck(11),null);
});
test('18 舊游泳池保留挖完的階段，補齊酬勞，藍圖不能抹掉它',()=>{
  const g=townCheckpoint('pool',1,[0,1]); g.townMenu=noop; g.begin=()=>assert.fail('不可覆蓋');
  const c=g.ck(11); assert.ok(c); assert.deepEqual([c.stage,c.t,c.fuel],[1,0,1]);
  assert.ok(Number.isFinite(g.save.job.pay) && g.save.job.par>0);
  g.startJob({k:'own'}); assert.equal(g.save.tc,c); assert.equal(g.save.job.k,'pool');
});
test('18 最後一箱才失敗，警告可重試並寫入完成盤面',async t=>{
  const {g,open,tap}=yard(t,522,320); await open();
  for(const [i,j] of [[0,3],[0,4],[1,0],[1,3],[1,4],[2,4],[2,0]]) {tap(i);tap(j);}
  await new Promise(setImmediate); let html='',writes=0; g.hud.saveWarning=v=>html=v;
  const fail=t.mock.method(navigator.locks,'request',async()=>{writes++;throw Error('offline');});
  tap(2);tap(3);await new Promise(setImmediate);
  assert.equal(writes,1); assert.match(html,/saveAgain/);
  const entry=[...data.entries()].find(([k])=>k.includes(':pending:'));
  const p=JSON.parse(JSON.parse(entry[1]).raw).port; assert.ok(p.sorted && !p.sort);
  await g.ui('home',true); await g.ui('saveAgain',true); assert.match(html,/askExit/);
  await g.ui('askExit',true);assert.match(html,/leaveUnsaved/);await g.ui('stay',true);
  fail.mock.restore(); await g.ui('saveAgain',true); assert.equal(html,''); assert.ok(load().port.sorted);
});

test('18 兩指和取消不能搬箱或記成學會，320 寬的按區不重疊',async t=>{
  const old={...view}; t.after(()=>Object.assign(view,old));
  const {g,open,buttons}=yard(t,320,280);
  Object.assign(view,{sl:14,sr:14,sb:14,revision:view.revision+1}); await open();
  const list=buttons(); assert.equal(list.length,5);
  let end=14;
  for(const b of list) {
    assert.ok(b.x-b.w/2>=end-.001 && b.w>=48 && b.h>=48); end=b.x+b.w/2;
  }
  assert.ok(end<=306.001);
  const down=(i,id)=>{
    const b={...element(),dataset:{a:'crate:'+i},closest:()=>b,isConnected:true};
    g.hud.down({target:b,pointerId:id,preventDefault:noop,clientX:list[i].x,clientY:120});
  };
  down(0,1); down(3,2); g.hud.up(2); g.hud.up(1,true);
  assert.equal(g.cargo.pick,-1); assert.ok(g.teach.need('sort')); assert.equal(g.save.port.sort,undefined);
  down(0,1); g.hud.up(1); down(3,2); g.hud.up(2,false,{clientX:0,clientY:200});
  assert.equal(g.cargo.pick,0); assert.ok(g.teach.need('sort'));
});
test('18 矮螢幕造橋停住九秒後整段示範仍在撤銷鍵上方',t=>{
  const old={...view}, sim=shift(568,240), {g,port,camera,display}=sim;
  t.after(()=>{sim.dispose(); Object.assign(view,old);});
  Object.assign(view,{sl:14,sr:14,sb:24,revision:view.revision+1});
  Object.assign(g,{state:'play',mission:23,camY:0,camP:.42,userOrbit:0,camD:20});
  port.pre(23); port.piers=[-22,-6,10]; port.convoy=false;
  g.hud.e.acts.getBoundingClientRect=()=>({width:160,left:394,right:554,top:142,bottom:216});
  g.hud.tag=p=>display.tag=p; g.teach.enter(); camera(.03,true);
  for(let n=0;n<360;n++){
    g.clock+=1/30; camera(1/30); g.overlay(1/30);
    if(n<270) continue;
    assert.ok(display.hand && display.tag);
    assert.ok(display.hand.y+35<142,display.hand.y+' 手勢太低');
    assert.match(g.hud.r.hand.style.transform,/scale\([^,]+,-/);
  }
  const b=port.hint().B, p=g.screen(b);
  assert.ok(Math.abs(port.onBridge(p.x,p.y)-b.x)<.05);
});
test('18 拆煙囪擦撞護欄會扣星，取消或暫停不發球',async t=>{
  const {g,tap,tick}=demolitionSite(t,522,320);
  g.save.demolition.mural=1; g.pick(4); g.menu(); await tap('break:29'); tick();
  const d=g.demolition, x=d.sx, y=d.sy;
  assert.ok(d.down(x,y)); d.move(x-78,y); g.pause(); d.up(x-78,y); tick(60);
  assert.equal(d.run.swings,0); g.pauseAt=0; await g.ui('back',true); tick();
  assert.ok(d.down(x,y)); d.up(x-d.unit*.21,y); tick(41);
  assert.equal(d.run.faults,1); assert.ok(g.teach.need('wreckingBall'));
  assert.equal(load().demolition.stack.faults,1); assert.equal(d.run.gone.length,0);
});
test('18 每日公園種樹同一天只計一次，重玩保留最佳星數',async t=>{
  const {g,tap,tick}=demolitionSite(t,915,412);
  for(let i=0;i<2;i++) {
    await tap('breakDaily'); tick();
    const d=g.demolition; d.preview(1); tick();
    if(i){ tick(145); await g.ui('breakHelp',true); }
    else { const path=g.hud.points; d.down(path[0],path[1]); d.up(path.at(-2),path.at(-1)); }
    tick(124); assert.equal(g.state,'result');
    const p=load().demolition; assert.equal(p.groves,1); assert.equal(p.stars,3);
    assert.equal(p.mural,0); assert.ok(p.last>0); assert.equal(p.daily,undefined);
    await tap('home');
  }
});
test('18 主頁儲存失敗須二次確認，取消和入口網站暫停不退出',async t=>{
  const {g}=yard(t,522,320); let exits=0,html='';
  g.hud.scr={classList:{contains:k=>k==='menu'}}; g.hud.saveWarning=v=>html=v;
  g.flush=async()=>false; await g.nativeBack(()=>exits++);
  assert.match(html,/data-a="askExit"/);assert.equal(exits,0);
  await g.ui('askExit',true);assert.match(html,/data-a="exitUnsaved"/);
  await g.ui('stay',true); assert.equal(exits,0);assert.doesNotMatch(html,/data-a="exitUnsaved"/);
  await g.ui('askExit',true);g.frozen=true;await g.ui('exitUnsaved',true);assert.equal(exits,0);
  g.frozen=false;await g.ui('exitUnsaved',true);assert.equal(exits,1);
});
test('18 舊墩不動不可刪，撤銷移動回原位',()=>{
  const g=game(23), h=g.harbor; h.pre(23); h.ghosts=noop; g.checkpoint=noop;
  g.buzz=g.hud.objective=g.hud.meter=noop; g.fx={puffs:{splash:noop}}; g.inp.point=null; g.teach.did=noop;
  h.piers=[-22,-6,10,22]; h.draw={i:3,d:22,x:22,ok:true}; h.planning(.02);
  h.undoPier(); assert.deepEqual(h.piers,[-22,-6,10,22]);
  h.piers[3]=24; h.draw={i:3,d:22,x:24,ok:true}; h.planning(.02);
  assert.equal(h.lastPier,24); h.undoPier(); assert.deepEqual(h.piers,[-22,-6,10,22]);
});
test('18 土方睡眠遇到施工會醒，車斗重裝刷新土量',async()=>{
  const {Soil}=await import('../src/world/soil.ts'), {Truck}=await import('../src/machines/truck.ts');
  const soil=new Soil(64,.25,-8,-8);
  soil.relax(.016); assert.ok(soil.asleep);
  soil.touch(15,15,18,18); soil.relax(.016); assert.ok(soil.activeTiles>0);
  for(let i=0;i<7;i++) soil.relax(.016);
  assert.ok(soil.asleep); soil.wakeAll(); soil.relax(.016); assert.equal(soil.activeTiles,81);
  const truck=Object.assign(Object.create(Truck.prototype),{tilt:0,cells:new Float32Array(9*21)});
  truck.setFill(0); truck.relaxBed(.016); assert.equal(truck.vol,0);
  truck.setFill(6); truck.relaxBed(.016); assert.ok(Math.abs(truck.vol-6)<.0001);
  truck.setFill(0); assert.equal(truck.vol,0);
});

test('19 拆除場材質、砌體法線和 UV、吊臂滑輪、鏡頭與回收',async t=>{
  for(const [w,h] of [[522,320],[915,412],[960,400]]) {
    const {g,tap,tick,display}=demolitionSite(t,w,h);
    const inside=(p,what)=>{
      const q=g.screen(p);
      assert.ok(q.x>0 && q.x<w && q.y>0 && q.y<h && q.z>0 && q.z<1,what+' '+w+' '+JSON.stringify(q));
    };
    for(const m of [28,29]) {
      if(m===29) { g.save.demolition.mural=1; g.pick(4); g.menu(); }
      await tap('break:'+m); tick();
      const d=g.demolition,y=d.yard,c=g.m.crane,stone=y.stone;
      assert.equal(stone.albedoTexture,g.ctx.dirt.albedoTexture);
      assert.ok(y.vines.n>0);
      assert.equal(y.wall.n+(y.coping?.n??0)+(y.panes?.n??0),m===28?120:72);
      assert.equal(stone.bumpTexture,g.ctx.dirt.bumpTexture);
      assert.equal(stone.bumpTexture.gammaSpace,false);
      assert.equal(g.fx.puffs.mesh.material.transparencyMode,2);
      assert.ok(stone.pluginManager.getPlugin('Masonry'));
      if(w===915) {
        // NullEngine 只跑 Babylon 的著色器前處理，不建立圖形裝置。
        g.scene.getEngine().getCaps().standardDerivatives=true;
        for(const tex of [stone.albedoTexture,stone.bumpTexture]) tex.getInternalTexture().isReady=true;
        for(const mesh of [y.wall.m, y.stack||g.scene.getMeshByName('mural')]) {
          for(let k=0;k<100 && !mesh.isReady(true);k++) await new Promise(setImmediate);
          const effect=mesh.subMeshes[0].effect;
          for(const key of ['MASONRY','UV1','ALBEDO','VERTEXCOLOR','BUMP']) assert.ok(effect.defines.includes('#define '+key));
          assert.equal(effect.defines.includes('#define THIN_INSTANCES'),mesh===y.wall.m);
          assert.ok(effect.vertexSourceCode.includes('vBond=') && effect.fragmentSourceCode.includes('float grain='));
          // NullEngine 保留 GLSL 條件，實際選用哪一支由上面的 THIN_INSTANCES 決定。
          assert.match(effect.fragmentSourceCode,/#ifdef THIN_INSTANCES\s+const vec2 brickSize=vec2\(\.77,\.275\);\s+#else\s+const vec2 brickSize=vec2\(\.385,\.1375\);/);
          assert.ok(effect.fragmentSourceCode.includes('metallicRoughness=vYardMR'));
        }
      }
      const meshes=y.meshes.filter(o=>o.material===stone);
      assert.ok(meshes.length>=6 && meshes.includes(y.stack||g.scene.getMeshByName('mural')));
      for(const mesh of meshes) {
        const pos=mesh.getVerticesData('position'),uv=mesh.getVerticesData('uv'),normal=mesh.getVerticesData('normal'),idx=mesh.getIndices();
        assert.equal(uv.length*3,pos.length*2);
        assert.ok(uv.every(Number.isFinite));
        for(let i=0;i<idx.length;i+=3) {
          const a=idx[i],b=idx[i+1],c=idx[i+2],v=j=>Vector3.FromArray(pos,3*j),n=j=>Vector3.FromArray(normal,3*j);
          const face=Vector3.Cross(v(b).subtract(v(a)),v(c).subtract(v(a)));
          assert.ok(Vector3.Dot(face,n(a).add(n(b)).add(n(c)))<=1e-6,mesh.name+' winding '+i);
          if(mesh.name==='brick' || mesh.name==='stack' && i<32*9*6) {
            const area=Math.abs((uv[2*b]-uv[2*a])*(uv[2*c+1]-uv[2*a+1])-(uv[2*c]-uv[2*a])*(uv[2*b+1]-uv[2*a+1]));
            const density=Math.sqrt(area/face.length());
            assert.ok(density>.35 && density<.53,mesh.name+' UV '+density);
            if(mesh.name==='stack') assert.ok(Vector3.Dot(n(a),new Vector3(pos[3*a],0,pos[3*a+2]-.55))>.9);
          }
        }
      }
      const cable=()=>{
        const tip=Vector3.TransformCoordinates(new Vector3(0,1,0),y.rope.computeWorldMatrix(true));
        assert.ok(Vector3.Distance(tip,c.tip)<.0001); inside(tip,'滑輪');
      };
      const foot=y.base.getBoundingInfo().boundingBox;
      y.base.computeWorldMatrix(true);
      for(let x=foot.minimumWorld.x+.18;x<foot.maximumWorld.x-.18;x+=.15) {
        const ground=baseHeight(x,-11,1);
        assert.ok(ground>-.225 && ground<.28,'基腳必須穿入原地形');
      }
      cable(); inside(c.root.position,'履帶'); inside(y.iron.position,'球');
      for(const b of d.bricks) inside(new Vector3(b.x,b.y,b.z),'磚');
      if(y.stack) inside(new Vector3(1.44,10.56,-10.45),'煙囪');
      const was=c.tip.clone(),p=g.hud.points;
      assert.ok(d.down(p[0],p[1])); d.move(p.at(-2),p.at(-1)); tick(); cable();
      assert.ok(Vector3.Distance(was,c.tip)>.2); d.cancel();
      for(let j=0;j<=74;j++) {
        d.end=j*.1; g.camera(.01,true); g.scene.updateTransformMatrix(true);
        // 每 0.1 秒取景底七條射線。穿過高低起伏的上下界時都還在 64 m 內場。
        for(let k=0;k<=6;k++) {
          const {origin:o,direction:v}=g.ray(k*w/6,h);
          assert.ok(v.y<0);
          for(const level of [-.22,.22]) {
            const p=o.add(v.scale((level-o.y)/v.y));
            assert.ok(Math.abs(p.x)<32 && Math.abs(p.z)<32 && Math.abs(baseHeight(p.x,p.z,1))<.22);
          }
        }
        if(m===29) {
          y.finish(d.end,.1);
          if(y.stack.isEnabled()) {
            const wm=y.stack.computeWorldMatrix(true);
            for(const x of [-1.1,1.1]) inside(Vector3.TransformCoordinates(new Vector3(x,10.56,.55),wm),'煙囪口');
          } else for(const x of [-5.1,13.2]) inside(new Vector3(x,0,-11),'公園');
        } else for(const x of [-1.9,7.9]) for(const y of [0,6]) inside(new Vector3(x,y,-10.5),'壁畫');
      }
      g.pause(); await g.ui('home',true);
      assert.deepEqual(g.scene.meshes,display.shared); assert.equal(c.boom.scaling.z,1);
      assert.ok(!c.root.isEnabled() && !g.scene.materials.includes(stone));
    }
  }
});

test('19 煙囪倒下前後都有可見煙塵、向兩側擴散、結算前散盡',async t=>{
  // 固定這個案例的粒子抽樣，避免同一段演出偶爾在取樣格少一側煙塵。
  t.mock.method(Math,'random',(await import('../src/core/util.ts')).rng(19));
  const {g,tap,tick,display}=demolitionSite(t,915,412);
  g.save.demolition.mural=1; g.pick(4); g.menu(); await tap('break:29');
  const d=g.demolition,fx=g.fx.puffs; fx.scale=.45;
  d.preview(1); tick(14);
  const p=g.hud.points;
  assert.ok(d.down(p[0],p[1])); d.move(p.at(-2),p.at(-1)); d.up(p.at(-2),p.at(-1));
  const seen=()=>{
    assert.ok(fx.mesh.isEnabled() && fx.mesh.subMeshes[0].indexCount===fx.n*6);
    const xs=[];
    for(let i=0;i<fx.n;i++) if(fx.cv[i*64+15]>42) xs.push(fx.d[i*14]);
    return xs;
  };
  tick(15); assert.ok(seen().length>0 && g.shake>0);
  tick(57); assert.ok(d.yard.stack.isEnabled() && seen().length>=6);
  tick(23); const xs=seen();
  assert.ok(xs.length>34 && Math.min(...xs)<0 && Math.max(...xs)>12 && g.shake>0);
  const clouds=(height,alpha)=>Array.from({length:fx.n},(_,i)=>i).filter(i=>fx.d[i*14+1]>height && fx.cv[i*64+15]>alpha).length;
  assert.ok(clouds(3.4,100)>=4,'上層濃煙要升過煙囪基座');
  assert.equal(display.trees.length,4); assert.ok(d.yard.lawn.isEnabled());
  tick(32); assert.ok(clouds(0,90)>=12,'撞地兩秒後仍有成片煙塵');
  tick(37); assert.equal(fx.n,0); assert.ok(!fx.mesh.isEnabled());
});

test('20 抓住球不知往哪拖，停五秒重播，放錯後可求助，暫停不代打',async t=>{
  const {g,tap,tick,display}=demolitionSite(t,522,320);
  await tap('break:28'); tick();
  const d=g.demolition;
  seaTouch(g,{x:d.sx,y:d.sy},'down'); tick(105);
  assert.ok(display.hand?.drag,'一直按著球也要看得到怎麼拖');
  assert.equal(d.run.swings,0);
  seaTouch(g,{x:d.sx+40,y:d.sy},'up');
  for(let i=0;i<4;i++) { seaTouch(g,{x:400,y:200},'down'); tick(); }
  assert.match(g.hud.e.acts.innerHTML,/breakHelp/);
  await g.ui('breakHelp',true); tick(3); g.pause(); g.freeze(true); g.freeze(false); tick(50);
  assert.equal(g.state,'pause'); assert.equal(d.run.swings,0);
  g.pauseAt=0; await g.ui('back',true); tick(40);
  assert.ok(d.run.aids===1 && g.teach.need('wreckingBall'));
  await g.ui('retry',true); tick(); assert.equal(g.prog,0); assert.equal(load().demolition.wall.aids,0);
});

test('20 每日最後一擊後鎖屏離開，隔天開新題保留昨天的星和樹',async t=>{
  t.mock.timers.enable({apis:['Date'],now:new Date(2026,11,28,23,59,55).getTime()});
  const {g,tap,tick}=demolitionSite(t,915,412);
  await tap('breakDaily'); const d=g.demolition, day=d.run.day;
  d.preview(1); tick(); const p=g.hud.points;
  seaTouch(g,{x:p[0],y:p[1]},'down'); seaTouch(g,{x:p.at(-2),y:p.at(-1)},'up'); tick(18);
  assert.equal(g.prog,1); assert.equal(g.state,'play');
  g.pause(); await g.ui('home',true); t.mock.timers.tick(10000); g.save=load();
  await tap('breakDaily'); tick(); assert.equal(g.prog,0); await g.flush();
  const s=load().demolition;
  assert.deepEqual([s.last,s.stars,s.groves,s.daily.day],[day,3,1,day+1]);
});

test('20 舊關教練的最後一格不影響拆牆學習，兩關各進出五次都回收',async t=>{
  const {g,tap,tick,swing}=demolitionSite(t,915,412);
  const counts=()=>['meshes','transformNodes','geometries','materials','textures'].map(k=>g.scene[k].length);
  const initial=counts(), c=g.m.crane, dust=g.fx.puffs.mesh.material.transparencyMode;
  g.save.demolition.mural=1; g.pick(4); g.menu();
  g.bot={hold:true}; g.coach.on=true;
  for(let i=0;i<5;i++) for(const m of [28,29]) {
    await tap('break:'+m); tick(); swing();
    assert.ok(!g.teach.need('wreckingBall'),'親手命中應記成學會');
    if(m===29) {g.demolition.preview(0); tick(60);}
    g.pause(); await g.ui('home',true);
    assert.deepEqual(counts(),initial); assert.equal(g.inp.swing,undefined);
    assert.equal(c.root.scaling.x,1); assert.equal(c.boom.scaling.z,1);
    assert.equal(g.fx.puffs.mesh.material.transparencyMode,dust);
  }
});

test('20 新手仍從第一關開始，老玩家拆牆重來不會清掉造橋的續玩點',async t=>{
  const {g,tap,tick,display}=demolitionSite(t,915,412);
  const veteran=g.save;
  data.clear(); g.save=load(); g.sel=0; g.hud.point=noop; g.pick(); g.menu();
  assert.equal(g.sel,1); assert.doesNotMatch(display.menu,/data-a="proj:4"/);
  await g.ui('break:28',true); await g.ui('breakDaily',true); assert.ok(!g.demolition);
  const bridge={m:23,stage:0,t:23,fuel:1,cost:0,acc:0,soil:'',extra:[-22,-6]};
  g.save=veteran; g.save.pc=structuredClone(bridge); g.pick(4); g.menu();
  await tap('break:28'); tick(); g.pause(); await g.ui('retry',true); tick();
  g.pause(); await g.ui('home',true); g.save=load(); g.pick(3); g.menu();
  assert.deepEqual(g.save.pc,bridge); assert.equal(g.sel,23); assert.match(display.menu,/data-a="resume"/);
});


function boreSite(t,w,h) {
  const sim=demolitionSite(t,w,h), {g,display,tick}=sim;
  // 第 22 輪已完成煙囪但沒有 tunnel 欄位的玩家。
  data.set(slotKey(),JSON.stringify({v:1,done:24,money:876,port:{ships:4},demolition:{mural:3,park:2,groves:7}}));
  g.save=load(); g.sel=0; g.pick(); g.menu();
  g.hud.bore=(...v)=>display.rig=v;
  function follow(cancel=false,fast=false) {
    const d=g.tunnel;
    // 熟練操作直接跟著目標移動，不用每塊等五秒的回放。
    if (!display.hand) { d.replay(); tick(); }
    assert.ok(display.hand && display.tag,'目前有示範和標記');
    const k=display.rig[0], path=display.hand.drag?[...g.hud.points]:[display.hand.x,display.hand.y];
    assert.equal(k,d.step);
    if (k==='lock') {
      const p=Vector3.TransformCoordinates(new Vector3(3.06,0,-.22),d.site.loose.computeWorldMatrix(true));
      const q=g.screen(p);
      assert.ok(Math.hypot(q.x-path[0],q.y-path[1])<8,'手指起點對準環片 '+[q.x,q.y,path[0],path[1]]);
    }
    for(let j=0;j<path.length;j+=2){
      const x=path[j], y=path[j+1];
      assert.ok(x>=view.sl && x<=w-view.sr && y>66 && y<h-view.sb,[w,h,k,x,y].join());
      seaTouch(g,{x,y:fast && j?path[1]-90:y},j?'move':'down'); tick(2);
    }
    if(cancel) g.inp.up({pointerId:4,type:'pointercancel'});
    else {
      seaTouch(g,{x:path.at(-2),y:path.at(-1)},'up');
      if(['drive','rock','grout'].includes(k)) for(let i=0;i<260 && d.engaged;i++) tick();
    }
    tick();
  }
  return {...sim,follow};
}

for(const [w,h] of [[522,320],[915,412]]) test('23 舊首頁 → 山嶺 → 海峽 → 首班車 → 回首頁 '+w,async t=>{
  const {g,display,tap,tick,follow}=boreSite(t,w,h);
  assert.match(display.menu,/穿山隧道/); assert.doesNotMatch(display.menu,/data-a="bore:31"/);
  await tap('bore:30'); tick(130);
  assert.equal(g.tunnel.step,'spin'); assert.ok(g.teach.need('tbm-spin'));
  follow(true); assert.equal(g.tunnel.step,'spin'); assert.ok(g.teach.need('tbm-spin'));
  follow(); assert.equal(g.tunnel.step,'drive'); assert.equal(g.teach.need('tbm-spin'),false);
  follow(); follow();
  assert.equal(g.tunnel.run.pieces,1); g.pause(); await g.ui('home',true);
  assert.deepEqual(g.scene.meshes,display.shared);
  g.save=load(); await tap('bore:30'); tick();
  assert.equal(g.tunnel.run.pieces,1);
  for(const m of [30,31]) {
    if(m===31) {await tap('bore:31'); tick();}
    const d=g.tunnel, seen=new Set();
    for(let i=0;!d.end && i<150;i++) {
      seen.add(d.step); follow();
    }
    assert.ok(d.end); assert.ok(seen.has('trim'));
    t.diagnostic(m+' / '+w+' / '+d.run.seconds.toFixed(1)+'s');
    assert.ok(d.run.seconds>=(m===30?60:120) && d.run.seconds<=(m===30?180:300),m+' / '+d.run.seconds);
    assert.equal(load().tunnel[m===30?'short':'crossing'],3,'首班車開出前就入帳');
    assert.equal(d.run.perfect,d.count*4); assert.equal(d.run.faults,0);
    if(m===31) {
      assert.ok(seen.has('grout') && seen.has('rock'));
      tick(129); assert.ok(d.site.train.isEnabled()); assert.ok(!d.site.wheel.isEnabled());
    }
    tick(135); assert.equal(g.state,'result');
    assert.equal(load().tunnel[m===30?'short':'crossing'],3);
  }
  await tap('home'); assert.equal(g.state,'title'); assert.match(display.menu,/穿山隧道/);
  assert.deepEqual(g.scene.meshes,display.shared);
  const s=load(); assert.deepEqual([s.tunnel.trains,s.demolition.groves,s.money,s.port.ships],[1,7,876,4]);
});

test('23 硬岩超速停機、外層暫停取消灌漿、求助不寫學習紀錄',async t=>{
  const {g,tap,tick,follow}=boreSite(t,522,320);
  g.save.tunnel.short=2; g.pick(5); g.menu();
  await tap('bore:31'); const d=g.tunnel; g.save.precise=true; d.preview('rock'); tick(); const [hx,hy]=d.handle;
  seaTouch(g,{x:hx,y:hy},'down');seaTouch(g,{x:hx,y:hy-90},'move');tick(14);seaTouch(g,{x:hx,y:hy-90},'up');
  assert.equal(d.run.faults,1); assert.ok(g.teach.need('tbm-rock'));
  d.preview('water'); tick();
  const [x,y]=d.handle; seaTouch(g,{x,y},'down'); tick(19);
  g.freeze(true); g.freeze(false); tick(50);
  assert.equal(d.step,'grout'); assert.ok(g.teach.need('tbm-grout'));
  g.save.precise=false; for(let i=0;i<5;i++) { seaTouch(g,{x:130,y:111},'down'); seaTouch(g,{x:130,y:111},'up'); }
  tick(205); assert.ok(d.aid>0 || d.run.sealed); tick(30);
  assert.ok(d.run.sealed); assert.equal(d.run.aids,1); assert.ok(g.teach.need('tbm-grout'));
});

test('23 海岸圖冊七天七幅，領過、跨日、缺席和回首頁不會重複或倒退',async t=>{
  t.mock.timers.enable({apis:['Date'],now:new Date(2026,11,1,12).getTime()});
  const {g,tap,tick,display}=demolitionSite(t,522,320), pictures=new Set();
  for(let i=0;i<7;i++) {
    await tap('breakDaily');
    g.demolition.preview(0); tick(80);
    assert.equal(g.state,'result');
    assert.doesNotMatch(display.menu,/class="print"|<h2>/);
    assert.ok(g.save.demolition.album & (1<<(g.demolition.run.day%7)));
    await tap('home'); g.save=load();
    assert.equal(g.save.demolition.groves,i+1);
    if(!i) {
      await tap('breakDaily'); g.demolition.preview(0); tick(80); await tap('home');
      assert.equal(load().demolition.groves,1);
    }
    t.mock.timers.tick(86400000);
  }
  t.mock.timers.tick(86400000*10);
  g.save=load(); assert.equal(g.save.demolition.album,127);
  await tap('album'); assert.equal((display.menu.match(/<polygon/g)||[]).length>100,true);
  for(const [svg] of display.menu.matchAll(/<div>(<svg.*?<\/svg>)<\/div>/gs)) pictures.add(svg);
  assert.equal(pictures.size,7);
  await tap('home2'); assert.match(display.menu,/拆除大隊/);
});
test('23 每日隧道用開工日，跨午夜續玩和重玩只加一班車',async t=>{
  t.mock.timers.enable({apis:['Date'],now:new Date(2026,11,28,23,59,55).getTime()});
  const {g,tap,tick,follow}=boreSite(t,915,412);
  g.save.tunnel.short=2; g.pick(5); g.menu();
  await tap('boreDaily'); tick(); follow();
  const day=g.tunnel.run.day; g.pause(); await g.ui('home',true); g.save=load();
  await tap('boreDaily'); assert.equal(g.tunnel.step,'drive');
  t.mock.timers.tick(10000);
  for(let i=0;i<2;i++) {
    g.tunnel.preview('exit'); assert.equal(load().tunnel.trains,1); tick(225);
    assert.equal(g.state,'result'); const s=load().tunnel;
    assert.deepEqual([s.last,s.trains,s.daily],[day,1,undefined]);
    if(!i) await tap('retry');
  }
  await tap('home'); await tap('boreDaily');
  assert.equal(g.tunnel.run.day,day+1); assert.equal(g.tunnel.step,'spin');
});

test('23 陰影各方向、鏡頭邊界與小零件保留舊版相同集合',async()=>{
  const {tuneShadow}=await import('../src/core/shadow.ts');
  const {Frustum}=await import('@babylonjs/core/Maths/math.frustum.js');
  const {Matrix}=await import('@babylonjs/core/Maths/math.vector.js');
  const E=new Vector3(7,9,-15), vp=Matrix.LookAtLH(E,Vector3.Zero(),Vector3.Up())
    .multiply(Matrix.PerspectiveFovLH(.82,915/412,.1,200));
  const F=Frustum.GetPlanes(vp), rt={}, M=Matrix.Scaling(.04,.04,.04);
  const scene={activeCamera:{globalPosition:E,getTransformationMatrix:()=>vp},
    getEngine:()=>({onContextRestoredObservable:{add:noop}})};
  const sun={direction:new Vector3()};
  tuneShadow({_scene:scene,getShadowMap:()=>rt,getTransformMatrix:()=>M,getLight:()=>sun,isReady:noop},()=>-6);
  const meshes=Array.from({length:1400},(_,i)=>{
    const c=new Vector3(i*17%95-47,i*37%32-8,i*53%97-48), r=.15+(i%19)*.24;
    return {i,c,r,isEnabled:()=>true,isVisible:true,hasThinInstances:i%7===0,name:i%3?'ram0':'pier',
      alwaysSelectAsActiveMesh:i%23===0,thinInstanceCount:1,
      getBoundingInfo:()=>({boundingSphere:{centerWorld:c,radiusWorld:r}})};
  });
  for(const az of [-2,.3,1.7]) for(const off of [0,2,4,7]) {
    rt.all=off;
    const L=sun.direction.set(Math.cos(az),-.52,Math.sin(az)).normalize();
    const before=meshes.filter(({c,r,name,alwaysSelectAsActiveMesh:all,hasThinInstances:inst})=>{
      if(!all) {
        if(Math.max(Math.abs(c.x),Math.abs(c.y))*M.m[0]>1+r*M.m[0]) return false;
        const end=c.add(L.scale(Math.max(0,c.y+r+6)/-L.y)), w=-(r+1.5+.06*Vector3.Distance(c,E));
        if(!(off&4) && F.some((p,i)=>i!==1 && p.dotCoordinate(c)<w && p.dotCoordinate(end)<w)) return false;
      }
      return !!(off&2) || inst || r>=1 || Vector3.Distance(c,E)<=(name==='ram0'?14:r/.012);
    });
    assert.deepEqual(rt.getCustomRenderList(0,meshes,meshes.length).map(m=>m.i),before.map(m=>m.i));
  }
});

test('23 煙囪結算解鎖短隧道，已學手勢停五秒重播，放錯片不入帳',async t=>{
  const {g,tap,tick,display,follow}=boreSite(t,522,320);
  g.save.demolition.park=0; g.sel=0; g.pick(); g.menu();
  assert.doesNotMatch(display.menu,/data-a="proj:5"/);
  await tap('break:29'); g.demolition.preview(0); tick(150);
  assert.equal(g.state,'result');
  await tap('bore:30'); tick();
  follow(); follow();
  const d=g.tunnel;
  assert.equal(d.step,'lock');
  const [x,y]=g.hud.points;
  seaTouch(g,{x,y},'down'); seaTouch(g,{x:x+20,y:y+15},'up'); tick();
  assert.equal(d.run.pieces,0); assert.ok(g.teach.need('tbm-lock'));
  follow(); tick(54); assert.ok(!display.hand);
  tick(9); assert.ok(display.hand && display.tag); assert.equal(d.run.pieces,1);
  g.pause(); await g.ui('home',true);
  assert.equal(load().tunnel.hill.pieces,1);
});

test('25 推土機倒車，左緣到搖桿間沒有標記跳躍，近距離縮小',async t=>{
  const {waypoint,hitsMarker}=await import('../src/ui/waypoint.ts');
  const old={...view}; t.after(()=>Object.assign(view,old));
  Object.assign(view,{w:640,h:300,sl:24,sr:24,sb:24});
  for(const y of [118,199]) for(const x of [21,23,24]) {
    const p={x,y}, m=waypoint(p,'dozer',6,0,-1,0,{x:x+59,y});
    assert.ok(!m.rot && m.small && Math.hypot(x-m.x,y-m.y)<120);
    assert.ok(hitsMarker(m,m.badge.x,m.badge.y));
    // 只剩向下的小箭頭，不能再靠橫移拉開 58px。
    assert.equal(m.badge.x,view.sl+12);
    assert.ok(m.badge.y+12<y && m.badge.y-12>=view.st+62);
  }
});

test('26 標記只向上避開車身，四分之一秒到位，空間不足只留箭頭',async t=>{
  const {waypoint}=await import('../src/ui/waypoint.ts');
  const old={...view}; t.after(()=>Object.assign(view,old));
  Object.assign(view,{w:640,h:300,st:20});
  const p={x:320,y:258};
  let m=waypoint(p,'truck',5);
  // 避讓途中只剩箭頭時，以同一個可見的箭頭中心量位移。
  const arrowY=q=>q.badge.y+(q.small?0:44);
  for(let i=0;i<5;i++) {
    const y=arrowY(m);
    m=waypoint(p,'truck',5,0,0,0,{x:320,y:194},m,.05);
    assert.equal(m.badge.x,p.x); assert.ok(arrowY(m)<=y && y-arrowY(m)<=13);
  }
  assert.ok(!m.small);
  assert.equal(m.badge.y+32,194-42);
  const top=waypoint({x:320,y:140},'truck',5);
  assert.ok(top.small && top.badge.y-12>=view.st+62 && top.badge.y<140);
});

test('26 光路重用節點，只動 transform 和 opacity，換場同時收掉圖示與光圈',async ()=>{
  const {waypoint}=await import('../src/ui/waypoint.ts');
  const dots=Array.from({length:12},element), tag={...element(),dataset:{},lastElementChild:element()};
  const h=Object.assign(Object.create(Hud.prototype),{
    e:{tag,trail:{...element(),children:dots}},r:{tagI:element()},sh:{},flag:noop,
    trailCount:0,demoTime:()=>0
  });
  const p={x:300,y:240}, m=waypoint(p,'truck',6);
  h.guide(m,[{x:200,y:240},p]);
  assert.equal(tag.dataset.m,'6m'); assert.equal(dots[5].style.opacity,'.85');
  h.guide(m,[{x:300,y:220},p]);
  assert.equal(dots[5].style.opacity,'0');
  assert.equal(dots.at(-1).style.transform,'translate(300px,240px)');
  for(const el of [...dots,tag,tag.lastElementChild])
    assert.ok(Object.keys(el.style).every(k=>k==='transform'||k==='opacity'));
  h.tag(null); assert.ok(!h.sh.tag && !h.sh.trail);
  h.covered=true; h.guide(m,[p,p]); assert.ok(!h.sh.tag && !h.sh.trail);
});

test('25 隧道按住不代做、放開只幫一步，重拍慢推時有落土',async t=>{
  const {g,tap,tick,display}=boreSite(t,915,412);
  g.save.tunnel.short=2; g.pick(5); g.menu();
  await tap('bore:31'); tick();
  const d=g.tunnel, site=d.site;
  const p={x:d.points[0],y:d.points[1]};
  seaTouch(g,p,'down'); tick(450);
  assert.equal(d.step,'spin'); assert.equal(d.run.aids,0);
  g.inp.up({pointerId:4,type:'pointercancel'}); tick(1000);
  assert.equal(d.step,'drive'); assert.equal(d.run.aids,1);
  assert.ok(g.teach.need('tbm-spin') && display.hand);
  d.preview('rock'); tick();
  const spawned=[]; g.fx.spawn=(...args)=>spawned.push(args);
  t.mock.method(Math,'random',()=>.26);
  const [x,y]=d.handle;
  seaTouch(g,{x,y},'down'); seaTouch(g,{x,y},'up'); tick(22);
  assert.equal(d.step,'rock'); assert.ok(spawned.length && spawned.every(a=>a[7]===0));
  assert.ok(site.deck.isEnabled());
  const meshes=site.meshes.slice();
  assert.equal(new Set(meshes.map(m=>m.material)).size,1);
  for(const m of meshes) assert.ok(m.getVerticesData('position').every(Number.isFinite),m.name);
  d.preview('exit'); tick(130);
  assert.ok(!site.deck.isEnabled() && site.train.isEnabled());
  assert.deepEqual(site.meshes,meshes);
  tick(500); assert.equal(g.state,'result');
});

if (process.env.DIG_NOVICE) {
  const { runNovice }=await import('./novice.mjs');
  test('novice',async t=>runNovice({t,boreSite,demolitionSite,seaTouch,Game,Hud,view,Vector3,noop,data,load,fresh}));
}

test('24 獨立頁和入口網站，回首頁需確認且放棄可回暫停',async t=>{
  const g=game(1), sent=[], parent=window.parent, loc=globalThis.location;
  t.after(()=>{window.parent=parent;if(loc)globalThis.location=loc;else delete globalThis.location;});
  globalThis.location={origin:'https://test.invalid'};
  let page='';
  delete g.pausePage; g.hud.screen=html=>page=html; g.sel=1;
  window.parent=window; g.homeScreen();
  assert.equal((page.match(/<button/g)??[]).length,2);
  assert.doesNotMatch(page,/data-a="portal"/);
  window.parent={postMessage:(...v)=>sent.push(v)};g.homeScreen();
  assert.match(page,/data-a="portal"/);await g.ui('portal',true);
  assert.deepEqual(sent,[[{type:'portal-home'},location.origin]]);
  g.pause();assert.match(page,/ask:home/);assert.match(page,/ask:retry/);
  assert.match(page,/data-a="portal"/);
  for(const id of ['home','retry']){
    await g.ui('ask:'+id,true);
    assert.match(page,/aria-label="是"/); assert.match(page,/aria-label="否"/);
    assert.ok(page.includes('data-a="'+id+'"'));
    await g.ui('cancelAsk',true);assert.equal(g.state,'pause');assert.match(page,/ask:retry/);
  }
});
test('24 兩側越界箭頭和距離，左右手互換也避開大鈕及入口把手',async t=>{
  const {waypoint}=await import('../src/ui/waypoint.ts');
  const original={...view};t.after(()=>Object.assign(view,original));
  for(const [w,h] of [[640,300],[915,412]])for(const side of [1,-1]){
    Object.assign(view,{w,h,sl:20,sr:20,sb:20});
    for(const x of [-100,w+100]){
      const m=waypoint({x,y:h*.65},'truck',9,0,-side,side);
      assert.ok(m.rot && (x<0?m.rot>0:m.rot<0));
      assert.ok(x<0?m.x>=56 && m.x<=68:m.x<=w-52 && m.x>=w-68);
      assert.ok(m.y<=h-116 && m.y>=104);
      assert.equal(m.meters,9);assert.ok(m.near<waypoint(m,'truck',1).near);
    }
  }
});

async function roadSite(t){
  const {site}=await import('./novice.mjs');
  const sim=await site({t,demolitionSite,Vector3,noop,data,load,fresh,Game},640,300,32);
  const {g,tap,display,tick}=sim;
  assert.match(display.menu,/搶通山路/);
  delete g.pausePage;
  const meshes=g.scene.meshes.slice(), materials=g.scene.materials.length;
  await tap('rescue'); tick(3);
  return {...sim,meshes,materials};
}
test('27 首次不代做、只幫一步、夾住續玩、外層暫停與清場',async t=>{
  const {g,tick,tap,display,meshes,materials}=await roadSite(t);
  const d=g.rescue;
  const triangles=d.site.meshes.reduce((n,m)=>n+m.getTotalIndices()/3,0);
  t.diagnostic('山路專用網格共 '+triangles+' 三角形');
  assert.ok(triangles<48000);
  for(const m of d.site.meshes){
    assert.ok(m.isVerticesDataPresent('uv') && m.isVerticesDataPresent('normal') && m.material.bumpTexture);
  }
  tick(1210); assert.equal(d.run.step,0); assert.ok(display.hand && g.marker);
  assert.ok(g.teach.need('road-clamp'));
  g.pause(); await tap('roadHelp'); tick(650);
  assert.equal(d.run.step,1); assert.equal(d.run.aids,1); assert.ok(g.teach.need('road-clamp'));
  assert.ok(g.teach.need('road-release')); g.pause(); await tap('ask:home'); await tap('home');
  assert.equal(g.scene.materials.length,materials); assert.deepEqual(g.scene.meshes,meshes);
  assert.ok(g.m.excavator.buckN.isEnabled()); assert.equal(g.inp.swing,undefined);
  g.save=load(); await tap('rescue'); tick();
  assert.equal(g.rescue.run.step,1); assert.equal(g.hud.al[0].icon,'unload');
  await g.ui('work',true); tick(20);
  const elapsed=g.rescue.run.seconds;
  g.freeze(true); tick(300); assert.equal(g.rescue.run.seconds,elapsed);
  g.freeze(false); tick(65); assert.equal(g.rescue.run.step,2);
  assert.ok(!g.teach.need('road-release')); assert.ok(g.teach.need('road-clamp'));
  await g.ui('work',true); tick(80); assert.ok(!g.teach.need('road-clamp'));
  tick(295); assert.equal(g.rescue.run.step,4); tick(600); assert.equal(g.rescue.run.step,4);
  assert.ok(g.rescue.waiting && display.hand);
});
test('27 山路每日換日、主線隔離、橋節接合與車隊結算',async t=>{
  const {g,tick,tap}=await roadSite(t);
  await g.ui('work',true); tick(80); g.pause(); await tap('ask:home'); await tap('home');
  g.save.rescue.daily={day:1,step:19,seconds:30,aids:1};
  await tap('rescueDaily'); tick();
  const d=g.rescue, day=d.run.day;
  assert.ok(day>1); assert.equal(d.run.step,0);assert.equal(g.save.rescue.route.step,1);
  const pit=g.ter.groundAt(0,2); d.preview('bridge');
  assert.ok(g.ter.groundAt(0,2)>pit+.65);
  d.preview('exit'); assert.equal(g.save.rescue.last,day); assert.equal(g.save.rescue.stars,3);
  assert.equal(g.save.rescue.best,0); assert.equal(g.save.rescue.daily,undefined);
  assert.deepEqual(d.site.pieces.slice(16).map(p=>p.position.z),[20.5,17.5,14.5,11.5,8.5,5.5]);
  tick(115); const cars=g.crowd.cars; assert.ok(cars[0].fix[1]>10 && cars[1].fix[1]<10);
  assert.ok(!g.marker && !g.hud.al.length);
  g.pause();g.freeze(true);g.freeze(false);tick(100);assert.equal(g.state,'pause');
  await tap('teach'); tick(190); assert.equal(g.state,'result');
  assert.equal(load().rescue.route.step,1);
});

test('27 邊緣箭頭縮回途中不蓋住車身',async t=>{
  const {waypoint}=await import('../src/ui/waypoint.ts');
  const old={...view}; t.after(()=>Object.assign(view,old));
  Object.assign(view,{w:915,h:412,sl:24,sr:24,sb:24,st:20});
  const at={x:467,y:430}, prev=waypoint(at,'dozer',6,0,-1,0,{x:467,y:216});
  const m=waypoint(at,'dozer',6,0,-1,0,{x:456,y:201},prev,.05);
  assert.ok(m.small && m.rot);
});

test('27 首頁暖身、鏡像大鈕、隱藏橋節與救護車在開工前就緒',async t=>{
  const {site}=await import('./novice.mjs'), {installWarm}=await import('../src/main.ts');
  const {g,tap,tick,display}=await site({t,demolitionSite,Vector3,noop,data,load,fresh,Game},915,412,32);
  for(const tex of [g.ctx.dirt.albedoTexture,g.ctx.dirt.bumpTexture]) tex.getInternalTexture().isReady=true;
  g.scene.fogMode=Scene.FOGMODE_EXP2;
  installWarm(g); await g.warm(); tick(3);
  g.inp.mirror=g.save.leftHand=true;
  const play=display.menu.match(/class="go" data-a="([^"]+)"/)[1];
  assert.equal(play,g.bootAction());
  await tap(play); tick(2);
  assert.equal(display.hand.x,view.sl+48);
  const d=g.rescue;
  const programs=d.site.meshes.map(m=>m.subMeshes[0].effect);
  for(const p of programs) assert.match(p.defines,/#define MASONRY/);
  d.preview('bridge'); tick(2);g.scene.incrementRenderId();
  for(const [i,m] of d.site.meshes.entries()) {
    assert.ok(m.isReady(true));assert.equal(m.subMeshes[0].effect,programs[i]);
  }
});

async function parkSite(t,level=33){
  const {site}=await import('./novice.mjs');
  const sim=await site({t,demolitionSite,Vector3,noop,data,load,fresh,Game},640,300,level);
  delete sim.g.pausePage;
  delete sim.g.flush; delete sim.g.checkpoint;
  return sim;
}
test('29 山路舊檔首頁、暫停教學、幫一步、接軌續玩與清場',async t=>{
  const {g,tick,tap,display}=await parkSite(t);
  assert.equal(g.save.rescue.best,3);assert.equal(g.save.park.junior,0);
  const old=g.scene.meshes.slice(), mats=g.scene.materials.length;
  const play=display.menu.match(/class="go" data-a="([^"]+)"/)[1];
  assert.equal(play,g.bootAction()); await tap(play); tick(1200);
  const d=g.park;
  assert.equal(d.run.moved,false);assert.ok(g.marker && display.hand);
  g.pause();await tap('parkHelp');tick(400);
  assert.ok(d.run.moved && g.teach.need('parkMove'));assert.equal(d.run.rails.length,0);
  assert.ok(g.teach.need('parkRail'));assert.equal(d.run.aids,1);
  assert.ok(display.rails.includes('rise'));
  await g.ui('rail:99',true);tick();assert.equal(d.elapsed,0);
  await g.ui('rail:'+display.rails.indexOf('rise'),true);tick(20);
  const at=d.elapsed; g.freeze(true);tick(300);assert.equal(d.elapsed,at);g.freeze(false);
  assert.ok(g.teach.need('parkRail'));tick(65);assert.ok(!g.teach.need('parkRail'));
  assert.deepEqual(d.run.rails,['rise']);tick(900);assert.equal(d.run.rails.length,2);
  assert.equal(d.run.aids,2);assert.ok(d.waiting);
  g.pause();await tap('ask:home');await tap('home');
  assert.deepEqual(g.scene.meshes,old);assert.equal(g.scene.materials.length,mats);
  g.save=load();await tap('park:33');tick();
  assert.deepEqual(g.park.run.rails,d.run.rails);assert.equal(g.park.track.levels[1],1);
});
test('29 每日飛車跨日、兌星、夜景、鏡頭與首頁獎牌',async t=>{
  const {g,tick,tap,display}=await parkSite(t,34);
  g.save.park.daily={day:1,rails:['rise'],wheel:0,seconds:10,aids:0,moved:true};
  await tap('parkDaily');tick();
  const d=g.park;
  assert.equal(d.run.rails.length,0);assert.ok(d.run.day>1);
  d.preview('ride');tick();assert.equal(g.save.park.last,d.run.day);assert.equal(g.save.park.pier,0);
  assert.equal(g.save.park.daily,undefined);
  const eye=g.cam.position.clone(),dir=g.cLook.subtract(g.cam.position).normalize();
  let speed=0,turn=0;
  while(d.end<d.track.n) {
    tick();const next=g.cLook.subtract(g.cam.position).normalize();
    speed=Math.max(speed,Vector3.Distance(g.cam.position,eye));
    turn=Math.max(turn,Math.acos(Math.min(1,Vector3.Dot(dir,next))));
    eye.copyFrom(g.cam.position);dir.copyFrom(next);
    assert.ok(!g.marker && !display.hand && !g.hud.al.length);
  }
  assert.ok(speed<.52 && turn<.065,JSON.stringify({speed,turn}));
  tick(160);assert.ok(d.site.rim.isEnabled());assert.ok(d.site.guests.every(p=>p.on));
  for(const p of [d.site.cart.position,new Vector3(0,21,8),new Vector3(0,3,8)]) {
    const q=g.screen(p);
    assert.ok(q.z>0 && q.z<1 && q.x>0 && q.x<view.w && q.y>0 && q.y<view.h,JSON.stringify({p,q}));
  }
  tick(180);assert.equal(g.state,'result');await tap('home');
  assert.match(display.menu,/parkMedal/);assert.equal(g.save.park.junior,2);
  await tap('park:34');tick();g.park.preview('night');tick(180);
  assert.equal(g.state,'result');assert.ok(g.save.park.pier>0);await tap('home');
  assert.match(display.menu,/我的樂園/);
});
test('31 兩條飛車各取 60 點，實際鏡頭距前後車每個三角面都超過 25 公分',async t=>{
  for(const level of [33,34]){
    const {g,tap}=await parkSite(t,level);
    await tap('park:'+level);
    const d=g.park, site=d.site;
    d.preview('ride');
    const a=new Vector3(),b=new Vector3(),c=new Vector3(),nearest=new Vector3();
    // 原本左右各 3 根手臂圓柱、1 個方掌與 5 根直指，共 260 面。
    const hands=site.hands.getVerticesData('position'),extra=site.hands.getTotalIndices()/3-260;
    assert.ok(extra<=6000);
    let min=Infinity, wide=0, nose=1, inner=0, top=1;
    for(let i=0;i<60;i++){
      d.rideAt=i*d.track.n/60;
      site.opening(0,0,d.rideAt);
      g.camera(0,true);
      wide=Math.max(wide,g.cam.fov);
      g.scene.updateTransformMatrix(true);
      const world=site.cart.computeWorldMatrix(true);
      const handWorld=site.hands.computeWorldMatrix(true);
      let left=false,right=false;
      for(let j=0;j<hands.length;j+=3){
        const p=g.screen(Vector3.TransformCoordinates(Vector3.FromArray(hands,j),handWorld));
        const x=p.x/view.w,y=p.y/view.h;
        inner=Math.max(inner,Math.min(x,1-x));top=Math.min(top,y);
        if(x>0 && x<1 && y<.9){
          if(x<.5)left=true;else right=true;
        }
      }
      assert.ok(left && right,'兩手在畫面內');
      const positions=site.cart.getVerticesData('position');
      for(let j=0;j<positions.length;j+=3){
        const p=g.screen(Vector3.TransformCoordinates(Vector3.FromArray(positions,j),world));
        if(p.z>0 && p.z<1 && p.x>0 && p.x<view.w) nose=Math.min(nose,p.y/view.h);
      }
      assert.ok(site.hands.isEnabled());
      for(const mesh of [site.cart,site.coach,site.hands]){
        const pos=mesh.getVerticesData('position'), idx=mesh.getIndices();
        const eye=Vector3.TransformCoordinates(g.cam.position,mesh.computeWorldMatrix(true).clone().invert());
        for(let j=0;j<idx.length;j+=3){
          Vector3.FromArrayToRef(pos,3*idx[j],a);
          Vector3.FromArrayToRef(pos,3*idx[j+1],b);
          Vector3.FromArrayToRef(pos,3*idx[j+2],c);
          const dist=Vector3.ProjectOnTriangleToRef(eye,a,b,c,nearest);
          min=Math.min(min,dist);
          assert.ok(dist>.25,level+' @ '+i+' '+mesh.name+' '+dist);
        }
      }
    }
    assert.ok(wide>1.1);
    assert.ok(nose>.8,'車頭上緣 '+nose);
    t.diagnostic(level+' 雙手增加 '+extra+' 面，最靠內 '+(inner*100).toFixed(1)+'%，最高點 '+(top*100).toFixed(1)+'%');
    assert.ok(inner<.30 && top>.50);
    t.diagnostic(level+' 最近車體或手部 '+min.toFixed(3)+' m，車頭上緣 '+(nose*100).toFixed(1)+'%');
  }
});

test('32 五種試坐出口的實際水平線側傾都小於半度',async t=>{
  for(const path of ['小飛車完播','海灣完播','跳過','暫停回首頁','暫停重玩']){
    const level=path==='小飛車完播'?33:34;
    const {g,tap,tick}=await parkSite(t,level);
    await tap('park:'+level);
    const d=g.park;
    d.preview('ride');
    // 世界垂直向量在相機平面上的方向，包含 Babylon 保留的 upVector。
    const tilt=()=>{
      const m=g.cam.getViewMatrix().m;
      return Math.abs(Math.atan2(m[4],m[5])*180/Math.PI);
    };
    tick(10);
    assert.ok(tilt()>.5,path+' 先確認車身正在傾斜');
    let max=0;
    const check=()=>{tick();max=Math.max(max,tilt());};
    if(path.startsWith('暫停')){
      const action=path==='暫停重玩'?'retry':'home';
      g.pause();await tap('ask:'+action);await tap(action);
      assert.equal(g.state,action==='retry'?'play':'title');
      if(g.park)assert.equal(g.park.end,0);
    }else{
      if(path==='跳過')await g.ui('skip',true);
      else for(let i=0;i<800 && d.end<d.track.n;i++)tick();
      assert.ok(d.end>=d.track.n);
      assert.equal(g.state,'play');
      for(let i=0;i<130;i++)check();
      if(path==='跳過')await g.ui('skip',true);
      for(let i=0;i<160 && g.state==='play';i++)check();
      assert.equal(g.state,'result');
    }
    for(let i=0;i<10;i++)check();
    t.diagnostic(path+' 最大側傾 '+max.toFixed(4)+'°');
    assert.ok(max<.5,path+' '+max);
  }
});

test('31 提前略過小飛車仍能看全景，結算可接海灣再回首頁',async t=>{
  const {g,tick,tap,display}=await parkSite(t);
  await tap('park:33');g.park.preview('ride');tick();
  const elapsed=g.park.end;
  g.pause();tick(80);assert.equal(g.park.end,elapsed);
  g.pauseAt=0;await tap('back');tick();assert.ok(g.park.end>elapsed);
  await g.ui('skip',true);tick();
  assert.equal(g.state,'result');assert.equal(g.park.site.hands.isEnabled(),false);
  assert.equal(g.cam.fov,.82);assert.equal(g.cam.rotation.z,0);
  assert.doesNotMatch(display.menu,/<h2>|class="tot"/);
  assert.deepEqual([...display.menu.matchAll(/data-a="([^"]+)"/g)].map(m=>m[1]),['park:34','retry','home']);
  await tap('park:34');tick();
  const {Color3}=await import('@babylonjs/core/Maths/math.color');
  const terrain=g.ter.mat={emissiveColor:Color3.Black()},trees=g.scn.cards={emissiveColor:Color3.Black()};
  assert.equal(g.mission,34);g.park.preview('ride');tick();
  await g.ui('skip',true);await g.ui('skip',true);tick();
  assert.equal(g.state,'result');assert.equal(g.park.site.ocean.plugin.night,1);
  assert.ok(g.park.site.fireworks.some(m=>m.isEnabled()));
  assert.ok(g.park.site.bulbs.every(m=>m.isEnabled()));
  const {fireworks,ocean}=g.park.site, peaks=[0,0,0];
  for(let i=0;i<65;i++){
    tick();
    fireworks.forEach((m,k)=>{
      assert.equal(ocean.plugin.bursts[k]>0,m.isEnabled());
      if(m.isEnabled())peaks[k]=Math.max(peaks[k],m.scaling.x);
    });
  }
  assert.ok(peaks.every(r=>r>22 && r<=22.8));
  for(const {emissiveColor:c} of [terrain,trees])assert.ok(c.r>c.g && c.g>c.b && c.b>0);
  await tap('home');assert.equal(g.state,'title');assert.match(display.menu,/aria-label="玩"/);
  for(const {emissiveColor:c} of [terrain,trees])assert.ok(c.equals(Color3.Black()));
});

test('29 任選軌型仍可接回月台，刺激程度跟選線變化',async()=>{
  const {Track}=await import('../src/game/track.ts');
  for(const sea of [false,true])for(let seed=0;seed<80;seed++){
    const route=new Track(sea,seed),a=new Vector3(),b=new Vector3();
    for(let i=0;i<route.n;i++){
      const opts=route.options();
      assert.ok(opts.length>=2 && opts.length<=3);
      route.sample(i,a);assert.ok(route.add(opts[(seed*19+i*13)%opts.length]));
      route.sample(i,b);assert.ok(a.equalsWithEpsilon(b));
    }
    assert.equal(route.levels.at(-1),0);assert.equal(route.bends.at(-1),0);
    assert.ok(Vector3.Distance(route.sample(route.n-.0001,a),route.sample(0,b))<.001);
    assert.deepEqual(route.options(),[]);
  }
  const a=new Track(true),b=new Track(true);
  for(let j=0;j<a.n;j++){assert.ok(a.add('flat'));assert.ok(b.add(b.options().includes('rise')?'rise':b.options().includes('dive')?'dive':'bend'));}
  assert.equal(a.score,0);assert.ok(b.score>=45);
});

test('29 正式預熱從首頁進海灣，施工到開園沿用已備妥的著色器',async t=>{
  const {installWarm}=await import('../src/main.ts');
  const {g,tap,tick,display}=await parkSite(t,34);
  for(const tex of [g.ctx.dirt.albedoTexture,g.ctx.dirt.bumpTexture])tex.getInternalTexture().isReady=true;
  g.scene.fogMode=Scene.FOGMODE_EXP2;
  installWarm(g); await g.warm();tick(3);
  const before=g.scene.meshes.slice(), old=g.scene.materials.length,tex=g.scene.textures.length;
  const id=display.menu.match(/class="go" data-a="([^"]+)"/)[1];
  assert.equal(id,g.bootAction());
  await tap(id);tick(2);
  const d=g.park, meshes=d.site.meshes;
  const tris=meshes.reduce((n,m)=>n+m.getTotalIndices()/3,0);
  t.diagnostic('海灣樂園專用網格共 '+tris+' 三角形');
  assert.ok(tris<65000);
  const programs=meshes.map(m=>m.subMeshes[0].effect);
  for(const [i,m] of meshes.entries()){
    assert.ok(programs[i],m.name);
    if(m.material.name==='parkSteel'){
      assert.ok(m.material.bumpTexture && m.isVerticesDataPresent('uv'));
      assert.match(programs[i].defines,/#define MASONRY/);
    }
  }
  d.preview('night');tick(35);g.scene.incrementRenderId();
  for(const [i,m] of meshes.entries()){
    m.computeWorldMatrix(true);assert.ok(m.isReady(true),m.name);
    assert.equal(m.subMeshes[0].effect===programs[i],true,m.name);
  }
  await g.ui('skip',true);await tap('home');
  assert.deepEqual(g.scene.meshes,before);assert.equal(g.scene.materials.length,old);assert.equal(g.scene.textures.length,tex);
});

test('30 守堤快轉不扣施工時間，跨關只清除已完成的續玩點',()=>{
  const g=game(4);
  Object.assign(g,{time:152,surge:0,ter:{soil:{}},clock:0,flood:-.5,hand:0,prog:1,npcS:8,lowest:()=>({y:3}),complete:()=>g.won=true});
  Object.assign(g.hud,{objective:noop,meter:noop});
  g.m.excavator={cap:1,fill:0};
  for(let i=0;i<20&&!g.won;i++) g.storm(.05,{});
  assert.ok(g.won); assert.equal(g.time,152);
  for(const m of [4,9,21,23]) g.setCp(m,{m,stage:0,t:m});
  for(const m of [4,9,21,23]) assert.equal(g.ck(m).t,m);
  g.setCp(9,null); g.setCp(21,null);
  assert.equal(g.ck(9),null);assert.equal(g.ck(21),null);
  assert.equal(g.ck(4).t,4);assert.equal(g.ck(23).t,23);
});
test('30 空鎮兩端都能再接到另一個停車框',async t=>{
  const {site}=await import('./novice.mjs');
  const {g}=await site({t,demolitionSite,Vector3,noop,data,load,fresh,Game},640,300,12);
  await g.begin(12);
  for(let i=0;i<4;i++){
    g.town.courier(1);
    const p=g.town.courierTag().p, truck=g.m.truck;
    assert.ok(Math.abs(p.x-truck.x)>16 && Math.abs(p.x-truck.x)<95);
    truck.x=p.x;truck.z=p.z;truck.v=0;
    g.town.courier(.5);
    assert.equal(g.save.trips,i+1);
  }
});

test('30 反覆打錯錘，放手後可協助一次且不記學會',()=>{
  const g=game(7), p=g.m.piler=g.made.piler={stage:'drive',hits:0};
  Object.assign(g,{active:'piler',prog:0,coach:new Coach(g)});
  g.m.truck.cap=10;g.inp.busy=true;g.teach.enter();
  for(let i=0;i<240;i++) {
    if(i%25===0){ p.hits++;g.teach.hit(.4,false); }
    g.teach.update(.05,'hammer','hold');g.coach.update(.05,null,true,'hammer');
  }
  assert.equal(g.coach.helped,0);g.inp.busy=false;
  g.coach.update(.05,null,true,'hammer');assert.equal(g.coach.helped,1);
  p.hits++;g.teach.hit(1,false);g.coach.update(.05,null,true,'hammer');
  assert.ok(g.teach.need('hammer'));assert.equal(g.coach.on,false);
});
