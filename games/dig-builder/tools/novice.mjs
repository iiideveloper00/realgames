// node tools/novice.mjs. 以測試套件共用的 NullEngine 場景送入真正的指標事件。
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
if(import.meta.main) {
  const r=spawnSync(process.execPath,['--experimental-transform-types','--test','--test-reporter=spec','--test-name-pattern=^novice$','tools/game.test.mjs'],
    {stdio:'inherit',env:{...process.env,DIG_NOVICE:'1'}});
  process.exitCode=r.status??1;
}

export async function site(ctx,w,h,level) {
  const {t,demolitionSite,Vector3:V,noop,data,fresh}=ctx;
  const sim=demolitionSite(t,w,h),{g}=sim;
  const {Soil}=await import('../src/world/soil.ts'), {fillSoil,LOAD}=await import('../src/world/layout.ts');
  const {SoilFX}=await import('../src/world/soilfx.ts'), {Haul}=await import('../src/game/haul.ts');
  const {Hillside}=await import('../src/game/hillside.ts');
  const {Quaternion}=await import('@babylonjs/core/Maths/math.vector');
  const {Terrain}=await import('../src/world/terrain.ts'); g.ter.ray=Terrain.prototype.ray;
  const soil=new Soil(256,.25,-32,-32);
  Object.assign(g.ter,{scene:g.scene,soil,groundAt:(x,z)=>soil.height(x,z),mud:()=>0,reset:m=>fillSoil(soil,m)});
  g.fx=new SoilFX(g.scene,g.ter,g.ctx.dirt);
  Object.assign(g.ctx,{sfx:noop,fx:g.fx});
  for(const kind of ['excavator','truck','dozer','pump','piler']) {
    const C=(await import('../src/machines/'+kind+'.ts'))[kind[0].toUpperCase()+kind.slice(1)];
    g.m[kind]=new C(g.ctx);
  }
  const {crane:C,truck:T,piler:P}=g.m;
  T.cap=11; g.fx.catchers.push(T);
  g.controls.c=g.ctl; g.made=g.m;g.inp.swing=undefined;
  // 無 Havok 時只替代鋼索動力學。由原來的吸附、解鎖、安裝與結算判定完成。
  C.update=(dt,ctl,to)=>{
    if(!to) return;
    const dest=new V(to.x,to.hy,to.z);
    V.LerpToRef(C.hook,dest,Math.min(1,dt*2.3),C.hook);
    if(C.load_) C.load_.mesh.position.copyFrom(C.hook).y-=3.9;
  };
  C.attach=b=>{C.load_=b;b.mesh.rotationQuaternion=Quaternion.Identity();b.body={getLinearVelocity:()=>new V(),dispose:noop};};
  C.release=()=>{const b=C.load_; C.load_=null; b.body=null;return b;};
  C.pull=noop;
  Object.assign(g,{base:new Float32Array(257*257),haul:new Haul(g),hulls:[],shN:1,shadowEvery:Infinity,
    snapT:0,progT:0,saveT:0,place:0,loadK:0,shown:0,shown0:0,pk:0,combo:0,scoops:0,lpT:-9,
    clock:0,shot:noop,bar:ctx.Game.prototype.bar,ground:{prepare:noop,update:noop},signal:{...g.signal,update:noop},
    checkpoint:noop,flush:noop,playFilm:()=>g.result(),workers:noop,route:{line:noop,ring:noop,off:noop,update:noop},
    gigs:{leave:noop,dug:noop,snap:noop},ghost:{setEnabled:noop,position:new V(),scaling:new V()}});
  Object.assign(g.str,{set:noop});
  Object.assign(g.crowd,{focus:[0,0],danger:[],people:[],person:noop,cheer:noop});
  Object.assign(g.scn,{clearProps:noop,hopperLip:new V(LOAD.x,5,LOAD.z)});
  const off={setEnabled:noop};
  g.hill=Object.assign(Object.create(Hillside.prototype),{g,enter:noop,leave:noop,house:{form:off,mat7:off,set:noop,props:noop},run:{reset:noop},hoist:{clear:noop,begin:noop}});
  P.onHit=(r,p,c)=>g.hill.hit(r,c);P.onDone=()=>g.hill.pileDone();
  for(const k of ['a1','a2','a3','aimV','forwardV','rightV','upV','delta']) g[k]=new V();
  g.inp.hit=(x,y)=>g.canPoint(x,y);g.foc=[]; g.r4=0; g.hitStop=0; g.glance=0; g.rainN=0;g.bell=0;g.stalled=0;g.best=Infinity;g.idleT=0;g.place=0;g.dng=[];g.inp.tapGoal=(x,y)=>g.tapGoal(x,y);
  const {actionCenter}=await import('../src/ui/waypoint.ts');
  g.hud.where=()=>actionCenter(g.inp.mirror);
  data.clear();g.save=fresh();g.save.done=level-1;g.sel=0;
  if(level===32){
    g.save.done=24;g.save.tunnel.crossing=2;g.save.tunnel.short=3;g.save.demolition.park=3;
    const {Crowd}=await import('../src/world/crowd.ts');
    g.crowd=new Crowd(g.scene,g.ctx.dirt,g.ter.groundAt,noop);
    g.crowd.eye=g.cam.position;g.crowd.look=g.cLook;
    delete g.save.rescue;
    data.set((await import('../src/core/save.ts')).slotKey(),JSON.stringify(g.save));
    g.save=ctx.load();
    await g.setup(1);await g.title(-1,true);sim.tick(2);
    assert.equal(g.bootAction(),'rescue'); assert.equal(g.rescue,undefined);
  }else{g.pick();g.homeScreen();}
  return sim;
}
async function play(ctx,w,h,m,type) {
  const {t,seaTouch,view}=ctx;
  const {actionCenter}=await import('../src/ui/waypoint.ts');
  const sim=m>=30 && m<32 ? ctx.boreSite(t,w,h) : await site(ctx,w,h,m);
  const {g,display,tick,tap}=sim;
  if(m>=30 && m<32){if(m===31)g.save.tunnel.short=2;g.sel=0;g.pick();g.homeScreen();}
  assert.match(display.menu,/下一站/);
  const go=display.menu.match(/class="go" data-a="([^"]+)"/)[1];
  await tap(go);await new Promise(setImmediate);
  assert.equal(g.mission,m);assert.equal(g.state,'play');
  if(type==='idle') {
    tick(95); // 等開場鏡頭落定，接著每格檢查最近一秒，連續五秒。
    const target=g.target.clone(), actor=g.m[g.active], start=[actor.x,actor.z], samples=[];
    for(let i=0;i<=100;i++){
      if(i) tick();
      assert.ok(target.equals(g.target)); assert.deepEqual([actor.x,actor.z],start);
      const b=g.marker.badge;
      for(const q of samples) assert.ok(Math.hypot(b.x-q.x,b.y-q.y)<=4,'靜止時標記一秒移動超過 4px '+JSON.stringify([q,b]));
      samples.push({...b}); if(samples.length>20)samples.shift();
    }
    assert.equal(g.coach.helped,0);
    tick(1005); assert.equal(g.coach.helped,1); assert.equal(g.stage,0);
    assert.equal(g.state,'play'); assert.ok(g.teach.need('dig') && display.hand);
    await g.ui('work',true); tick(105);
    assert.equal(g.teach.delay('dig'),20);
    tick(230); assert.equal(g.coach.helped,1);
    tick(210); assert.equal(g.coach.helped,2);
    return;
  }
  let first=0,prev=0,max=0,fail=0,checks=0,seen='',next=0,arm=false,guide;
  const touch=(p,k)=>seaTouch(g,p,k);
  const point=p=>{touch(p,'down');touch(p,'up');};
  g.hud.tag=mark=>{if(!mark)guide=null;};
  g.hud.guide=(mark,path)=>{guide={mark,path,at:g.clock};};
  const label=()=>[m,type,g.rescue?.run.step,g.hk,g.stage,g.prog,g.time,g.m.truck.x,g.m.truck.z,g.m.truck.vol,g.m.excavator.phase,g.tunnel?.step,g.coach.helped].join('/');
  let lastMove,leg,release=0;
  for(let f=1;f<=7200 && g.state==='play';f++){
    tick();
    const finishing=g.won || g.tunnel?.end || g.rescue?.busy && !g.rescue.travel || g.trim;
    if(g.going||g.mission===2 || f%10===0) await new Promise(setImmediate);
    const now=f/20,d=g.tunnel, k=d?.step??g.hk;
    if(g.state==='fail')fail++;
    if(g.state!=='play')break;
    if(finishing) {
      if(g.rescue) { assert.ok(!display.hand && !g.hud.al.length); next=0; }
      assert.ok(!g.marker && !guide,'演出仍有標記或光路 '+label());
      continue;
    }
    const eq=g.rescue?[g.rescue.run.step]:d ? [d.step,d.run.section,d.run.pieces,Math.floor(d.run.cut*20),d.run.sealed,d.end>0] :
      [g.stage,g.loads,g.placed,!!g.m.crane.load_,g.m.piler.hits,Math.floor(g.prog*30),Math.floor(g.m.truck.vol),g.m.excavator.loaded,g.won];
    const key=eq.join();
    if(!seen) seen=key;
    const movement=g.driving && g.target?Math.hypot(g.target.x-g.m[g.active].x,g.target.z-g.m[g.active].z):undefined;
    const routeKey=[g.stage,g.loads,g.haul.rev,g.haul.loading,g.nearHole].join();
    if(leg!==routeKey) {leg=routeKey;lastMove=movement;}
    if(key!==seen || movement!=null && lastMove!=null && movement<lastMove-1){
      first||=now;max=Math.max(max,now-prev);prev=now;seen=key;lastMove=movement;
    }
    // 反向八秒後，從實際掉頭處量回程的第一公尺。
    if(type==='d' && now<=8) lastMove=movement;
    lastMove??=movement;
    if(now-prev>15) throw Error('超過15秒 '+label()+' '+JSON.stringify([g.marker,g.haul.pts?.at(-1),g.travel,g.assisting,g.m.piler?.stage,g.m.piler?.tgt,g.m.excavator.fill,g.running,g.m.truck.yaw]));
    if(f===10 && m===2 && type!=='d') {
      const p=g.screen(g.target);
      assert.ok(Math.abs(p.x-w*.5)<w*.08 && Math.abs(p.y-h*.5)<h*.1,'開場未對準裝料架');
    }
    if(f%10===0 || g.rescue && !g.rescue.busy){
      assert.ok(guide && g.clock-guide.at<.11,'沒有更新目標 '+label());
      const {mark,path}=guide;
      if(g.rescue && !g.rescue.travel && f===10) assert.ok(!mark.small,JSON.stringify(mark));
      assert.ok(mark.t && mark.x>=28 && mark.x<=w-20 && mark.y>=78 && mark.y<=h-18 && Number.isFinite(mark.meters),label()+JSON.stringify(mark));
      assert.ok(path.length>=2 && path.every(p=>Number.isFinite(p.x+p.y)),label());
      const expected=d?{x:d.points[0],y:d.points[1]}:g.screen(g.target);
      if(!d){
        const back=g.cameraCoord(g.target)<.5;
        assert.equal(!!mark.rot,back || expected.x<0 || expected.x>w || expected.y<0 || expected.y>h,label());
        if(mark.rot)assert.ok(Math.hypot(path.at(-1).x-mark.x,path.at(-1).y-mark.y)<1);
        if(m===2 && !g.stage && g.haul.pts.length>2 && !mark.rot){
          for(const p of path.slice(1,-1))assert.ok(g.haul.pts.some(([x,z])=>{
            const r=g.screen(new ctx.Vector3(x,g.ter.groundAt(x,z)+.25,z));
            return Math.hypot(r.x-p.x,r.y-p.y)<1;
          }),'離開可行車道 '+label());
        }
      }
      assert.ok(mark.rot || Math.hypot(mark.x-expected.x,mark.y-expected.y)<155,label()+JSON.stringify([mark,expected]));
      if(!d && !mark.rot)assert.ok(Math.hypot(path.at(-1).x-expected.x,path.at(-1).y-expected.y)<2,label());
      if(d)assert.ok(path.some(p=>Math.hypot(p.x-expected.x,p.y-expected.y)<1));
      const b=mark.badge, half=mark.small?(mark.rot?18:12):32, hw=mark.small?half:24;
      assert.ok(b.x>=hw && b.x<=w-hw && b.y-half>=view.st+50+12 && b.y<=h-half,label()+JSON.stringify(mark));
      if(!mark.rot) {
        assert.ok(Math.abs(b.x-Math.max(view.sl+12,Math.min(w-view.sr-12,expected.x)))<1,'標記換邊 '+label());
        assert.ok(b.y<=Math.max(view.st+74,expected.y-38)+1,'標記不在上方 '+label());
      }
      // CSS 圖示＋距離的外框，和光圈、機身投影中心的保留區逐一求交。
      const vehicle=g.m[g.active];
      const hero=d?path[0]:g.screen(new ctx.Vector3(vehicle.x,vehicle.y+1.3,vehicle.z));
      if(!mark.small) for(const [p,rx,ry] of [[expected,32,32],[hero,50,42]]) {
        const x=Math.max(0,Math.min(b.x+24,p.x+rx)-Math.max(b.x-24,p.x-rx));
        const y=Math.max(0,Math.min(b.y+half,p.y+ry)-Math.max(b.y-half,p.y-ry));
        assert.ok(x*y<=.3*48*half*2,'標記遮擋 '+label()+JSON.stringify([mark,p]));
      }
      assert.ok(g.hud.al.length<=1);
      if(g.hud.al.length || d && !d.end && ['drive','rock','grout'].includes(k)) {
        const {x,y}=actionCenter(g.inp.mirror);
        assert.ok(x-48>=0 && x+48<=w && y-48>=0 && y+48<=h,'大鈕越界 '+label());
        if(d && !g.hud.al.length) assert.deepEqual(d.handle,[x,y]);
        assert.ok(Math.abs(x-b.x)>=48+hw || Math.abs(y-b.y)>=48+half,'圖示碰到大鈕 '+label()+JSON.stringify([mark,x,y]));
      }
      if(g.hud.al.length || d && !d.end && ['drive','rock','grout'].includes(k))
        assert.ok(Math.abs(mark.x-(w-view.sr-48))>70 || mark.y<h-view.sb-96,'碰到大鈕 '+label());
      if(g.driving && !g.inp.left) {
        const b=g.inp.base;
        assert.ok(Math.abs(mark.x-b.x)>86 || mark.y<b.y-66,'碰到搖桿 '+label());
      }
      checks++;
    }
    if(type==='a' && !display.hand)next=0;
    if(process.env.TRACE && f%40===0)console.log(now,label(),g.m.piler?.stage,g.m.piler?.lift,g.travel,g.assisting,g.craneT,g.m.dozer?.z,g.m.truck.v,g.haul.rev,g.stalled,g.m.truck.yaw,g.ctl.drive);
    if(g.rescue && g.rescue.travel && !g.rescue.busy && (type==='d' || type==='b')){
      if(!arm){arm=now;touch(g.inp.base,'down');}
      if(now-arm<(type==='d'?8:3)){
        const a=type==='d'?g.camYaw():f*.63;
        touch({x:g.inp.base.x+52*Math.sin(a),y:g.inp.base.y+52*Math.cos(a)},'move');continue;
      }
      if(type==='d') {
        assert.ok(g.rescue.wrong>=6);
        assert.ok(Math.abs(g.m.excavator.z-(g.stage===1?-10:-1))<.12,'推錯方向後應回起點');
      }
      touch(g.inp.base,'up');arm=false;
      point(g.marker);continue;
    }
    if(type==='d' && now<=8 && !g.rescue){
      if(f===1)touch({x:140,y:h*.6},'down');
      const a=g.driving?Math.atan2(g.target.x-g.m[g.active].x,g.target.z-g.m[g.active].z)-g.camYaw():0;
      touch({x:140-54*Math.sin(a),y:h*.6+54*Math.cos(a)},'move');
      if(f===160){if(m===2)assert.ok(!g.assisting && !g.coach.on,'按住反向時被接管');touch({x:140,y:h*.6+54},'up');}
      continue;
    }
    if(release && now>=release){touch(g.inp.base,'up');release=0;}
    if(now<3) continue;
    if(type==='b' && g.driving && !g.hud.al.length){
      const vehicle=g.m[g.active], pos=g.screen(new ctx.Vector3(vehicle.x,vehicle.y,vehicle.z));
      const a=Math.atan2(g.marker.x-pos.x,pos.y-g.marker.y);
      if(!arm)touch({x:120,y:175},'down');
      arm=true;touch({x:120+52*Math.sin(a),y:175-52*Math.cos(a)},'move'); continue;
    }
    if(arm){touch({x:120,y:175},'up');arm=false;}
    if(now<next || d?.engaged || d?.aid)continue;
    if(type==='a'){
      if(!display.hand){next=0;continue;}
      if(!next){next=now+1;continue;}
      const p=g.hud.points;
      if(g.driving && display.hand.drag && p.length>=4){
        touch(g.inp.base,'down');touch({x:p.at(-2),y:p.at(-1)},'move');release=now+.8;
      } else if(display.hand.drag && p.length>=4) {
        touch({x:p[0],y:p[1]},'down');
        for(let j=2;j<p.length;j+=2)touch({x:p[j],y:p[j+1]},'move');
        touch({x:p.at(-2),y:p.at(-1)},'up');
      } else if(!d && g.hud.al.length && display.hand.x>w-140)await g.ui(g.hud.al[0].id,true);
      else point(display.hand);
    }else if(type==='b'){
      if(g.hud.al.length)await g.ui(g.hud.al[0].id,true);
      else if(d && ['drive','rock','grout'].includes(k))point({x:d.handle[0],y:d.handle[1]});
    }else point(g.marker);
    next=now+(type==='a'?1:.65);
  }
  assert.equal(g.state,'result',label());assert.ok(first>0 && first<=10,label()+' first '+first);
  assert.ok(checks>0);assert.equal(fail,0);
  if(g.rescue){
    assert.equal(g.rescue.run.aids,0);
    assert.equal(g.rescue.run.step,46);
    assert.ok(g.rescue.run.seconds+14>=180 && g.rescue.run.seconds+14<300,g.rescue.run.seconds);
    assert.ok(!g.marker && !guide && !display.hand);
    console.log('山路秒數',(g.rescue.run.seconds+14.2).toFixed(1));
  }
  await tap('home');assert.equal(g.state,'title');assert.match(display.menu,/下一站/);
  console.log([w,m,type,first.toFixed(2),max.toFixed(2),fail,checks].join(' '));
}
export async function runNovice(ctx) {
  const css=readFileSync(new URL('../src/ui/style.css',import.meta.url),'utf8');
  assert.match(css,/#ui \.acts \.bb\{width:96px;height:96px/);
  assert.match(css,/\.throttle\{display:block;right:var\(--sr\);bottom:var\(--sb\);width:96px;height:96px/);
  if(!process.env.ONE) {
    const clean=[];
    try{await play({...ctx,t:{after:f=>clean.push(f)}},640,300,1,'idle');}
    finally{for(const f of clean.reverse())f();}
  }
  for(const [w,h] of [[640,300],[915,412],[1200,540]])for(const m of [1,2,3,7,30,31,32])for(const type of 'abcd'){
    if(process.env.ONE && !process.env.ONE.split(',').includes(String(m)+type)) continue;
    const clean=[];
    try{await play({...ctx,t:{after:f=>clean.push(f)}},w,h,m,type);}
    finally{for(const f of clean.reverse())f();}
  }
}
