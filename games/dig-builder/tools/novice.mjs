// node tools/novice.mjs. 以測試套件共用的 NullEngine 場景送入真正的指標事件。
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
if(import.meta.main) {
  const r=spawnSync(process.execPath,['--experimental-transform-types','--test','--test-reporter=spec','--test-name-pattern=^novice$','tools/game.test.mjs'],
    {stdio:'inherit',env:{...process.env,DIG_NOVICE:'1',ONE:process.argv.slice(2).join(',')||process.env.ONE||''}});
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
  Object.assign(g.ter,{scene:g.scene,soil,groundAt:Terrain.prototype.groundAt.bind(g.ter),mud:()=>0,reset:m=>{g.ter.mission=m;fillSoil(soil,m)}});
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
    if(C.load_) C.load_.mesh.position.copyFrom(C.hook).y-=C.load_.sl??3.9;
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
  P.onHit=(r,p,c)=>g.site.hit(r,c);P.onDone=()=>g.site.pileDone();
  for(const k of ['a1','a2','a3','aimV','forwardV','rightV','upV','delta']) g[k]=new V();
  g.inp.hit=(x,y)=>g.canPoint(x,y);g.foc=[]; g.r4=0; g.hitStop=0; g.glance=0; g.rainN=0;g.bell=0;g.stalled=0;g.best=Infinity;g.idleT=0;g.place=0;g.dng=[];g.inp.tapGoal=(x,y)=>g.tapGoal(x,y);
  const {actionCenter}=await import('../src/ui/waypoint.ts');
  g.hud.where=()=>actionCenter(g.inp.mirror);
  data.clear();g.save=fresh();g.save.done=level-1;g.sel=0;
  if(level!==32 && level!==1) {
    g.mission=0;
    const {Crowd}=await import('../src/world/crowd.ts');
    const {Town} =await import('../src/game/townjob.ts');
    const {Harbor}=await import('../src/game/harbor.ts');
    const {Gigs}=await import('../src/game/gigs.ts');
    const {Cargo}=await import('../src/game/cargo.ts');
    g.crowd=new Crowd(g.scene,g.ctx.dirt,g.ter.groundAt,noop);
    g.crowd.eye=g.cam.position;g.crowd.look=g.cLook;
    const mat=g.ctx.dirt; g.scn.paint=mat;g.scn.wn=mat.bumpTexture;
    g.route.cut=noop;g.water.site=noop;
    g.hill=new Hillside(g,mat,mat,g.scn.wn);
    if(level>=6 && level<=10){g.hill.build();g.hill.house.set=ctx.noop;}
    g.gigs=new Gigs(g);
    g.town=new Town(g,mat,mat);g.harbor=new Harbor(g,mat,mat);g.cargo=new Cargo(g);
    Object.defineProperty(g.m,'port',{get:()=>g.harbor.cur});
    g.save.done=level>=21?level===21?9:Math.min(level-1,24):level===6?4:level-1;
    if(level===29) g.save.demolition.mural=2;
    Object.assign(g,{resT:0,thunderT:5,breakDay:0});
  }
  if(level>=32){
    g.save.done=24;g.save.tunnel.crossing=2;g.save.tunnel.short=3;g.save.demolition.park=3;
    const {Crowd}=await import('../src/world/crowd.ts');
    g.crowd=new Crowd(g.scene,g.ctx.dirt,g.ter.groundAt,noop);
    g.crowd.eye=g.cam.position;g.crowd.look=g.cLook;
    if(level===32) delete g.save.rescue;
    else {
      g.save.rescue.best=3;delete g.save.park;
      g.water.site=noop; g.scn.wn=g.ctx.dirt.bumpTexture;
      g.hud.rails=(opts,pick)=>{sim.display.rails=opts;sim.display.pick=pick;};
    }
    data.set((await import('../src/core/save.ts')).slotKey(),JSON.stringify(g.save));
    g.save=ctx.load();
    if(level===34)g.save.park.junior=2;
    await g.setup(1);await g.title(-1,true);sim.tick(2);
    assert.equal(g.bootAction(),level===32?'rescue':'park:'+level); assert.equal(g.rescue,undefined);assert.equal(g.park,undefined);
  }else{if(level===1){await g.setup(1);await g.title(-1,true);sim.tick(2);}else {g.pick();g.homeScreen();}}
  return sim;
}
async function play(ctx,w,h,m,type,variant='',seed=0) {
  const {t,seaTouch,view}=ctx;
  const {actionCenter}=await import('../src/ui/waypoint.ts');
  const sim=m>=30 && m<32 ? ctx.boreSite(t,w,h) : await site(ctx,w,h,m);
  const {g,display,tick,tap}=sim;
  if(m>=30 && m<32){if(m===31)g.save.tunnel.short=2;g.sel=0;g.pick();g.homeScreen();}
  assert.match(display.menu,/下一站/);
  const go=display.menu.match(/class="go" data-a="([^"]+)"/)[1];
  const free=[5,10,12,25,27].includes(m), port=m>=21 && m<=26;
  const action=variant==='daily'?({28:'breakDaily',31:'boreDaily',32:'rescueDaily',34:'parkDaily'})[m]:
    ({5:'free:5',10:'free:10',12:'visit',25:variant?'convoy':'play:25',26:'strait',27:'cargo'})[m];
  g.hud.overActions=()=>false;
  g.hud.freeze=ctx.noop;
  g.hud.saveWarning=ctx.noop;
  delete g.pausePage;
  const {STEP}=await import('../src/game/jobs.ts');
  const {slotKey}=await import('../src/core/save.ts');
  if(type==='e'){
    g.flush=ctx.Game.prototype.flush;
    g.checkpoint=ctx.Game.prototype.checkpoint;
    ctx.data.set(slotKey(),JSON.stringify(g.save));g.save=ctx.load();
  }
  const wait=async()=>{do {await new Promise(setImmediate);} while(g.going);};
  if(m===11) {
    const {dailyJob,ownJob,extraJob}=await import('../src/game/jobs.ts');
    const {BLDS}=await import('../src/world/shops.ts');
    let j;
    for(let day=20600;day<21600;day++) {
      j=dailyJob(g.save,day); if(j.k===(variant||BLDS[0].id))break;
    }
    if(variant==='own') j=ownJob(g.save,'.............ddd........ddd.........................................................');
    else if(variant==='extra') j=extraJob(g.save);
    else assert.equal(j.k,variant||BLDS[0].id);
    g.startJob(j);
  } else if(action) await g.ui(action,true);
  else await tap(go);
  await wait();
  assert.equal(g.mission,m);assert.equal(g.state,free?'free':'play');
  if(variant==='tree'){
    g.pause();assert.match(display.menu,/fleet:excavator/);
    await g.ui('fleet:excavator',true);assert.equal(g.active,'excavator');
  }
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
    tick(1005); assert.equal(g.coach.helped,0); assert.equal(g.stage,0);
    const E=g.m.excavator;
    assert.ok(g.teach.need('dig') && display.hand); assert.equal(E.fill,0);
    await g.ui('work',true);tick(8);assert.ok(E.fill>0,'第一鏟 400 ms 內應挖到土');
    tick(500);assert.ok(E.loaded && g.teach.need('dump') && display.hand);
    assert.equal(g.m.truck.vol,0);assert.equal(g.coach.helped,0);
    return;
  }
  let first=0,ready=0,prev=0,max=0,fail=0,checks=0,seen='',next=0,arm=false,guide;
  const touch=(p,k)=>seaTouch(g,p,k);
  const point=p=>{touch(p,'down');touch(p,'up');};
  g.hud.tag=mark=>{if(!mark)guide=null;};
  g.hud.guide=(mark,path)=>{guide={mark,path,at:g.clock};};
  const label=()=>[m,type,g.rescue?.run.step,g.hk,g.stage,g.prog,g.time,g.m.truck.x,g.m.truck.z,g.m.truck.vol,g.m.excavator.phase,g.tunnel?.step,g.coach.helped].join('/');
  let extraFrames=0,lastMove,leg,release=0,missing=0,blank=0,jumps=0,wrong=0,prior,icons,index,checked=0;
  const objective=g.hud.objective.bind(g.hud);
  g.hud.objective=(steps,p,text,i=0)=>{icons=steps;index=i;objective(steps,p,text,i);};
  let state=seed+100*m, disturbed='',left=false;
  const rnd=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/2**32);
  const actual=()=>{
    if(g.park)return !g.park.run.moved?'go':g.park.run.rails.length<g.park.track.n?'coaster':'wheel';
    if(g.rescue)return ['grapple','excavator','bridge'][g.rescue.stage];
    if(g.demolition)return 'ball';
    if(m===11)return STEP[g.town.steps[g.stage]?.t];
    if(m===7)return g.stage?'pump':g.m.piler.stage==='drive'?'hammer':'piler';
    if(m===1)return g.stage?'pump':g.full?'truck':'excavator';
    if(m===2)return g.stage?'dozer':g.nearHole||g.m.truck.pouring||g.dumped?'tip':'truck';
    if(m===3)return g.placed>=3?'bridge':g.m.crane.load_?'crane':'hook';
    if(m===25)return variant && g.harbor.lighting?'light':'ship';
    if(m===24)return g.stage?'ship':'crane';
    if(m===27)return 'box';
    if(g.tunnel)return ({spin:'disc',lock:'segment',rock:'hammer',trim:'sticks',grout:'pump',drive:'go'})[g.tunnel.step];
    return ({4:['excavator'],5:[g.active],6:['excavator'],8:['crane'],9:['excavator'],10:[g.active],12:['truck'],21:['hook','dredger'],22:['pump','roller'],23:['pier','truck'],26:['pier','truck']})[m]?.[g.stage];
  };
  let f=1; for(;f<=10000 && g.state===(free?'free':'play');f++){
    tick();
    const finishing=g.park?.busy && !g.park.travel || g.demolition?.end || g.demolition?.flight || g.town.busy || port && g.harbor.inCutscene || g.won || g.tunnel?.end || g.rescue?.busy && !g.rescue.travel || g.trim;
    if(g.going||g.mission===2 || f%10===0) await new Promise(setImmediate);
    const now=(f+extraFrames)/20,d=g.tunnel, k=d?.step??g.hk;
    if(g.state==='fail')fail++;
    if(g.state!==(free?'free':'play'))break;
    if(free && (m===12 && g.save.trips>0 || (m===5||m===10) && g.save.gigs>=(variant==='tree'?(m===5?3:2):1) || m===25 && !variant && g.harbor.shipN)) break;
    if(finishing) {
      if(g.demolition?.flight && icons) {checked++;assert.equal(icons[index],'ball');}
      missing=0;prior=null;
      if(g.rescue?.end || g.demolition?.finished) {await g.ui('skip',true);continue;}
      if(g.rescue || g.park) { assert.ok(!display.hand && !g.hud.al.length); next=0; }
      if(!g.demolition)assert.ok(!g.marker && !guide,'演出仍有標記或光路 '+label());
      continue;
    }
    const H=g.harbor;
    const eq=g.park?[g.stage,g.park.run.rails.length,g.park.run.wheel]:g.demolition?[g.demolition.run.gone.length]:m===27?[g.cargo.board.join(),g.cargo.pick]:g.rescue?[g.rescue.run.step]:d ? [d.step,d.run.section,d.run.pieces,Math.floor(d.run.cut*20),d.run.sealed,d.end>0] :
      [g.save.gigs,g.gigs.hole?.n,H.shipN,port && H.ship && Math.floor(H.ship.z/3),H.scoops,H.piers?.join(),Math.floor((H.lift||0)*10),Math.floor((H.charge||0)*8),g.gigs.st,g.stage,g.loads,g.placed,!!g.m.crane.load_,g.m.piler.hits,Math.floor(g.prog*(m===22?1000:30)),Math.floor(g.m.truck.vol),g.m.excavator.loaded,g.won];
    const key=eq.join();
    const marker=g.marker;
    const valid=marker && marker.t && marker.x>=0 && marker.x<=w && marker.y>=0 && marker.y<=h &&
      guide && g.clock-guide.at<.11 && (g.target || g.demolition || m===27 || d) || g.hud.al.length;
    if(valid)ready||=now;
    missing=valid?0:missing+1;
    blank=Math.max(blank,missing);
    if(icons?.length && actual() && seen===key && !g.going && !g.loading){
      checked++;
      if(icons[index]!==actual()){
        if(!wrong) console.log('ICON',m,type,k,g.stage,icons,index,actual());
        wrong++;
      }
    }
    if(g.marker && g.target){
      const b=g.marker.badge;
      if(prior && prior.key===key && prior.k===k && prior.t.equals(g.target) && prior.eye.subtract(g.cam.position).length()<.1 && prior.look.subtract(g.cLook).length()<.1 &&
        Math.hypot(prior.x-b.x,prior.y-b.y)>w*.25){jumps++;if(!process.env.QUIET)console.log('JUMP',m,k,now,prior.x,b.x,prior.y,b.y);}
      prior={...b,t:g.target.clone(),key,k,eye:g.cam.position.clone(),look:g.cLook.clone()};
    }
    if(!seen) seen=key;
    const movement=g.driving && g.target?Math.hypot(g.target.x-g.m[g.active].x,g.target.z-g.m[g.active].z):undefined;
    const routeKey=[g.stage,g.loads,g.hk,g.haul.rev,g.haul.loading,g.nearHole].join();
    if(leg!==routeKey) {leg=routeKey;lastMove=movement;}
    if(key!==seen || movement!=null && lastMove!=null && movement<lastMove-1){
      first||=now;max=Math.max(max,now-prev);prev=now;seen=key;lastMove=movement;
    }
    // 反向八秒後，從實際掉頭處量回程的第一公尺。
    if(type==='d' && now<=8) lastMove=movement;
    lastMove??=movement;
    if(now-prev>15) throw Error('超過15秒 '+label()+' '+JSON.stringify([g.marker,g.haul.pts?.at(-1),g.travel,g.assisting,g.m.piler?.stage,g.m.piler?.tgt,g.m.excavator.fill,g.running,g.m.truck.yaw]));
    if(f===1 && m===2 && type!=='d') {
      const p=g.screen(g.target);
      assert.ok(Math.abs(p.x-w*.5)<w*.08 && Math.abs(p.y-h*.5)<h*.1,'開場未對準裝料架');
    }

    if(f%10===0 && [1,2,3,7,30,31].includes(m) || g.rescue && !g.rescue.busy || g.park && !g.park.busy){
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
    if(type==='e' && valid && !d?.engaged){
      const unit=[m,g.stage,g.park?.run.rails.length,g.park?.run.wheel,g.loads,g.placed,k,d?.run.section,d?.run.pieces,g.rescue?.run.step,
        g.demolition?.run.gone.length,H?.shipN,g.cargo?.board?.join(),g.m.piler?.hits,g.gigs?.st].join();
      if(unit!==disturbed){
        disturbed=unit;
        const op=Math.floor(rnd()*5);
        if(op===0 && g.hud.al.length)await g.ui(g.hud.al[0].id,true);
        else if(g.park && op===1 && display.rails?.length){
          await g.ui('rail:'+Math.floor(rnd()*display.rails.length),true);
        }else if(op===1 && g.driving){
          const b=g.inp.base;
          touch(b,'down');touch({x:b.x-45,y:b.y+36},'move');tick(8);extraFrames+=8;touch(b,'up');
        }else if(op===2){
          g.pause();assert.equal(g.state,'pause');g.unpause();
        }else if(op===3){
          const clock=g.clock;
          g.freeze(true);tick(200);g.freeze(false);
          assert.equal(g.clock,clock);
        }else if(op===4 && !left && !free && !g.going){
          left=true;
          const stage=g.stage,day=g.breakDay;
          g.pause();await g.ui('ask:home',true);await g.ui('home',true);await wait();
          assert.equal(g.state,'title');
          g.save=ctx.load();
          await g.begin(m,true,false,variant==='daily'?day:0);await wait();
          assert.equal(g.state,'play');
          assert.ok(g.stage>=stage,'續玩進度倒退 '+label());
          prior=null;continue;
        } else point({x:w*.93,y:h*.31});
      }
    }
    if(type==='a' && !display.hand)next=0;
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
    if(type==='d' && now<=8){
      if(f===1)touch({x:140,y:h*.6},'down');
      const a=g.driving && g.target?Math.atan2(g.target.x-g.m[g.active].x,g.target.z-g.m[g.active].z)-g.camYaw():0;
      touch({x:140-54*Math.sin(a),y:h*.6+54*Math.cos(a)},'move');
      if(f===160){if(m===2)assert.ok(!g.assisting && !g.coach.on,'按住反向時被接管');touch({x:140,y:h*.6+54},'up');}
      continue;
    }
    if(release && now>=release){touch(g.inp.base,'up');release=0;}
    if(!g.marker)continue;
    if(type==='b' && g.driving && !g.hud.al.length){
      const vehicle=g.m[g.active], pos=g.screen(new ctx.Vector3(vehicle.x,vehicle.y,vehicle.z));
      const a=Math.atan2(g.marker.x-pos.x,pos.y-g.marker.y);
      // 換機具會取消舊指標，新的駕駛必須重新按下，不能只送 move。
      if(arm && !g.inp.left) { touch({x:120,y:175},'up'); arm=false; }
      if(!arm)touch({x:120,y:175},'down');
      arm=true;touch({x:120+52*Math.sin(a),y:175-52*Math.cos(a)},'move'); continue;
    }
    if(arm){touch({x:120,y:175},'up');arm=false;}
    if(d?.engaged && g.hud.al[0]?.icon==='skip') {
      if(type==='c'||type==='d')point(g.marker);else await g.ui('work',true);
      continue;
    }
    if(now<next || d?.engaged || d?.aid)continue;
    if(m===27){
      // 點實際顯示的箱位，不能向解題器拿答案。
      const p=type==='a'?display.hand:g.marker;
      if(!p){next=0;continue;}
      if(type==='a' && !next){next=now+1;continue;}
      const boxes=display.menu.matchAll(/data-a="(crate:\d+)"[^>]*left:([-.\d]+)px;top:([-.\d]+)px;width:([-.\d]+)px;height:([-.\d]+)px/g);
      const hit=[...boxes].find(([,id,x,y,width,height])=>Math.abs(p.x-x)<=width/2 && p.y>=+y && p.y-y<=+height);
      assert.ok(hit,'標記不在貨櫃上');
      await g.ui(hit[1],true);
    }
    else if(type==='a'){
      if(!display.hand){next=0;continue;}
      if(!next){next=now+1;continue;}
      const p=g.hud.points;
      if(g.driving && display.hand.drag && p.length>=4){
        touch(g.inp.base,'down');touch({x:p.at(-2),y:p.at(-1)},'move');release=now+.8;
      } else if(display.hand.drag && p.length>=4) {
        touch({x:p[0],y:p[1]},'down');
        for(let j=2;j<p.length;j+=2)touch({x:p[j],y:p[j+1]},'move');
        touch({x:p.at(-2),y:p.at(-1)},'up');
      } else if(g.park && display.rails?.length && display.hand.x<w-140){
        const n=display.rails.length;
        const idx=Math.round((display.hand.x-w/2)/69+(n-1)/2);
        assert.equal(idx,display.pick);assert.ok(display.rails[idx]);
        assert.ok(Math.abs(display.hand.y-(h-view.sb-14))<1,'指尖要在軌型鈕內的下緣');
        await g.ui('rail:'+idx,true);
      } else if(!d && g.hud.al.length && display.hand.x>w-140)await g.ui(g.hud.al[0].id,true);
      else point(display.hand);
    }else if(type==='b'){
      if(g.hud.al.length)await g.ui(g.hud.al[0].id,true);
      else if(d && ['drive','rock','grout'].includes(k))point({x:d.handle[0],y:d.handle[1]});
      else point(g.marker);
    }else point(g.marker);
    next=now+(type==='a'?1:.65);
  }
  assert.ok(f<10000,label());if(!free||m===27||variant==='convoy')assert.equal(g.state,'result',label());assert.ok(ready>0 && ready<=6,label()+' ready '+ready);
  if([1,2,3,7,30,31,32,33,34].includes(m))assert.ok(checks>0);assert.equal(fail,0);
  if(g.park){
    const d=g.park;
    assert.equal(d.run.rails.length,d.track.n);assert.equal(d.run.wheel,m===34?6:0);
    assert.equal(d.run.aids,0);assert.ok(!g.marker && !guide && !display.hand);
    assert.ok(!display.rails?.length && !g.hud.al.length);
    assert.ok(variant?g.save.park.last:g.save.park[m===33?'junior':'pier']);
  }
  if(g.rescue){
    assert.equal(g.rescue.run.aids,0);
    assert.ok(g.rescue.run.seconds>0 && g.rescue.run.seconds<300,g.rescue.run.seconds);
    assert.ok(!g.marker && !guide && !display.hand);
    assert.equal(g.rescue.run.step,46,'未完成山路');
  }
  assert.ok(blank<=40,'沒有有效目標 '+blank/20+'s '+label());
  assert.equal(jumps,0,'穩定視角下標記跳動 '+label());
  assert.ok(checked>0 && wrong===0,'步驟圖示 '+[checked,wrong,label()]);
  assert.ok(max<=15,label());
  console.log('ROW',[m+(variant?'-'+variant:''),type+seed,ready,max.toFixed(2),blank/20,jumps,wrong,checked,(f+extraFrames)/20,fail].join('|'));
  if(g.state==='result' && !variant && m!==11 && m!==26 && m!==34){
    const next=display.menu.match(/class="go" data-a="([^"]+)"/)?.[1];
    assert.equal(next,({27:'break:28',28:'break:29',29:'bore:30',30:'bore:31',31:'rescue',32:'park:33',33:'park:34'})[m]??'next');
    if(type==='c' && [1,2,3,4,6,7,8,9,21,22,23,24,27,28,29,30,33].includes(m)){
      await g.ui(next,true);await wait();
      assert.equal(g.mission,({4:6,9:21,24:25})[m]??m+1);
      assert.equal(g.state,m===24?'free':'play');return;
    }
  }
  if(![1,2,3,7,30,31,32,33,34].includes(m))return;
  await tap('home');assert.equal(g.state,'title');assert.match(display.menu,/下一站/);
  console.log([w,m,type,first.toFixed(2),max.toFixed(2),fail,checks].join(' '));
}
export async function runNovice(ctx) {
  const create=document.createElement;
  const paint=new Proxy({createLinearGradient:()=>({addColorStop:ctx.noop}),createRadialGradient:()=>({addColorStop:ctx.noop})},{get:(o,k)=>o[k]??ctx.noop});
  document.createElement=k=>k==='canvas'?{getContext:()=>paint,style:{}}:create(k);
  ctx.t.after(()=>document.createElement=create);
  const css=readFileSync(new URL('../src/ui/style.css',import.meta.url),'utf8');
  assert.match(css,/#ui \.acts \.bb\{width:96px;height:96px/);
  assert.match(css,/\.throttle\{display:block;right:var\(--sr\);bottom:var\(--sb\);width:96px;height:96px/);
  if(!process.env.ONE) {
    const clean=[];
    try{await play({...ctx,t:{after:f=>clean.push(f)}},640,300,1,'idle');}
    finally{for(const f of clean.reverse())f();}
  }
  const {BLDS}=await import('../src/world/shops.ts');
  const cases=[1,2,3,4,5,'5-tree',6,7,8,9,10,'10-tree',...BLDS.map(b=>'11-'+b.id),'11-own','11-extra',12,21,22,23,24,25,'25-convoy',26,27,28,29,'28-daily',30,31,'31-daily',32,'32-daily',33,34,'34-daily'];
  let bad=0,runs=0;
  console.log('ROW 關卡|操作種子|可操作|最長停滯|無目標|跳動|錯圖|核對次數|完成秒數|失敗');
  for(const id of cases)for(const type of 'abcde')for(const seed of type==='e'?[17,41,73]:[0]){
    const [m,v]=String(id).split('-');
    if(process.env.ONE && !process.env.ONE.split(',').some(x=>[id+type,String(id),m+type,m,type,type+seed,id+type+seed].includes(x))) continue;
    runs++;
    const clean=[],original=Math.random;
    let random=(seed||1)+m*32768;
    Math.random=()=>((random=Math.imul(random,1664525)+1013904223>>>0)/2**32);
    clean.push(()=>Math.random=original);
    const size=type==='b'?[640,300]:type==='d'?[1200,540]:[915,412];
    try{await play({...ctx,t:{after:f=>clean.push(f)}},...size,+m,type,v,seed);}
    catch(e){bad++;console.log('FAIL',id,type+seed,e.stack.split('\n').slice(0,4).join(' '));}
    finally{for(const f of clean.reverse())f();}
  }
  console.log('novice',runs,'runs',bad,'failed');
  assert.ok(runs,'沒有符合的關卡');
  assert.equal(bad,0);
}
