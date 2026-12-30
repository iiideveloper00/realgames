import { registerHooks, stripTypeScriptTypes } from 'node:module'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

// 直接載入專案 TS，不啟動 Vite、不產生 dist，也不必把暫存檔寫到系統磁碟。
registerHooks({
  resolve(specifier,context,next) {
    if(context.parentURL?.endsWith('.ts') && specifier.startsWith('.') && !specifier.endsWith('.ts')) specifier+='.ts'
    return next(specifier,context)
  },
  load(url,context,next) {
    if(!url.endsWith('.ts')) return next(url,context)
    return {format:'module',shortCircuit:true,source:stripTypeScriptTypes(readFileSync(new URL(url),'utf8'),{mode:'transform'})}
  }
})
export const {Sim}=await import('../src/game/sim.ts')
export const save=await import('../src/game/save.ts')
export const {project}=await import('../src/game/marker.ts')
export const field=await import('../src/game/field.ts')
export const {daily}=await import('../src/game/daily.ts')
export const input=()=>({mx:0,my:0,press:false,tap:null,aspect:2})
export function play(g,i,tap=false) {
  const s=g.state,c=s.coach,d=s.dance
  i.mx=i.my=0
  i.press=false
  i.tap=null
  if(!s.target || s.phase!=='play') return
  if(s.actionReady) {
    if(d.on && d.ring>0.14 || s.beat.on && s.beat.ring>0.14) return
    if(!tap) i.press=true
    else i.tap=project(s.target.p,s.cam,i.aspect)
  } else if(!d.on||d.phase==='aim') {
    if(tap) i.tap=project(s.target.p,s.cam,i.aspect)
    else {i.mx=c.x;i.my=c.y}
  }
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {Vector3}=await import('three')
  const danceFunctions=await import('../src/game/dance.ts')
  const {startDance}=danceFunctions
  const {built,under}=await import('../src/game/colony.ts')
  const {clearance,obstacles,separate}=await import('../src/game/obstacles.ts')
  const {seek}=await import('../src/ui/seek.ts')
  const tests=[]
  let total=0
  function test(name,fn) {
    total++
    try {fn(); tests.push(name);console.log('OK',name)}
    catch(e) {console.error(name,e); process.exitCode=1}
  }
  function sim(level='first',seed=7) {
    const g=new Sim(save.newSave(),seed)
    g.start(level)
    return g
  }
  function until(g,done,control=play,rate=60,max=160) {
    const i=input()
    for(let j=0;j<max*rate;j++) {
      control(g,i)
      g.step(1/rate,i)
      if(done(g)) return
      g.state.events.length=0
    }
    assert.fail(g.stage+' 逾時')
  }
  test('存檔與三種壞檔、舊分頁、較新版本保護',()=>{
    const m=new Map()
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
      getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)
    }})
    const a=save.newSave()
    a.stars.first=2
    a.best.first=65.1
    a.daily={date:'2026-12-29',seed:987,stars:3}
    a.learned.fly=true
    a.colony.tint[25]=0.73
    a.colony.fill[25]=0.37
    assert.ok(save.saveGame(a))
    const b=save.loadSave()
    assert.deepEqual(a.stars,b.stars)
    assert.deepEqual(a.daily,b.daily)
    assert.deepEqual(a.best,b.best)
    assert.deepEqual(a.learned,b.learned)
    assert.deepEqual(a.colony.kind,b.colony.kind)
    assert.ok(Math.abs(b.colony.tint[25]-0.73)<0.01 && Math.abs(b.colony.fill[25]-0.37)<0.01)
    assert.equal(save.nextLevel(b),'dance')
    b.stars.first=3
    assert.ok(save.saveGame(b))
    assert.equal(save.saveGame(a),false)
    const good=m.get(save.KEY)
    for(const data of ['{','{}',good.replace('"data":"','"data":"!')]) {
      m.set(save.KEY,data)
      assert.equal(save.loadSave().stars.first,2)
    }
    m.set(save.KEY,'{"version":2}')
    assert.equal(save.saveGame(b),false)
    m.clear()
    m.set(save.KEY,'invalid')
    assert.equal(save.nextLevel(save.loadSave()),'first')
    delete globalThis.localStorage
  })
  test('跨月、閏日、漏天、同日重開與倒退日期',()=>{
    const a=save.newSave('2024-02-28'),c=a.colony
    c.kind.fill(0)
    c.kind.set([5,6,7])
    assert.equal(save.applyDays(a,'2024-02-29'),1)
    assert.deepEqual([...c.kind.slice(0,3)],[6,7,1])
    assert.equal(save.applyDays(a,'2024-02-29'),0)
    assert.equal(save.applyDays(a,'2024-02-27'),0)
    assert.equal(save.applyDays(a,'2024-03-15'),2)
    assert.equal(c.bees,63)
    assert.equal(c.days,16)
    const home=save.newSave('2026-12-01')
    const born=save.applyDays(home,'2026-12-04')
    assert.ok(born>0)
    save.applyDays(home,'2026-12-05')
    assert.ok(save.applyDays(home,'2026-12-08')>0)
  })
  test('每日重現、距離、天候、日照夾角與花田避讓',()=>{
    for(let seed=1;seed<=365;seed++) {
      const a=daily('2026-12-29',seed),p=a.patch
      assert.deepEqual(a,daily(a.date,seed))
      const d=Math.hypot(p.x,p.z)
      assert.ok(d-p.r>=600 && d+p.r<=1400)
      assert.ok(field.PATCHES.every(f=>Math.hypot(p.x-f.x,p.z-f.z)>f.r+p.r))
      assert.ok(Math.abs(field.bearing(p.x,p.z)-a.sun)<1.31)
    }
  })
  test('標記前後左右與舞步順時針方向、40° 與 12° 判定',()=>{
    for(const deg of [-42,-40,-12,0,12,40,42]) {
      const g=sim('fan'),s=g.state,i=input()
      s.weather.sun=0.2
      startDance(g,0.7,4)
      g.rig.update(g,true)
      const m=project(s.target.p,s.cam,2)
      assert.ok(m.x>0 && m.y>0 && m.on)
      assert.ok(!project(new Vector3(0,0,100),s.cam,2).on)
      assert.ok(project(new Vector3(-100,0,0),s.cam,2).x<0)
      i.mx=Math.sin(0.5+deg*Math.PI/180)
      i.my=Math.cos(0.5+deg*Math.PI/180)
      const {dance}=danceFunctions
      Object.assign(g.input,i)
      g.stick=true
      dance(g)
      assert.equal(s.dance.phase,Math.abs(deg)<=40?'run':'aim')
      assert.equal(s.dance.grade,Math.abs(deg)<=12?2:Math.abs(deg)<=40?1:0)
    }
  })
  test('早按可補、錯過不算學會、20 秒卡住出口',()=>{
    const g=sim('dance'),s=g.state,i=input()
    until(g,()=>s.dance.on)
    for(let j=0;j<1199;j++) g.step(1/60,i)
    assert.equal(s.dance.phase,'aim')
    for(let j=0;j<150;j++) g.step(1/60,i)
    assert.equal(s.dance.phase,'beat')
    until(g,()=>s.dance.phase==='turn',()=>{},60,23)
    assert.ok(!g.learned.aim && !g.learned.beat)
    until(g,()=>s.dance.phase==='beat')
    i.press=true
    g.step(1/60,i)
    assert.equal(s.dance.phase,'beat')
    i.press=false
    for(let j=0;j<45;j++) g.step(1/60,i)
    i.press=true
    g.step(1/60,i)
    assert.ok(g.learned.beat)
    assert.equal(s.dance.phase,'turn')
  })
  test('首次操作不代做、示範與救援不寫 learned',()=>{
    const g=sim(),s=g.state,i=input()
    g.skipIntro()
    const origin=s.bee.p.clone()
    for(let j=0;j<1199;j++) g.step(1/60,i)
    assert.ok(s.coach.show && s.coach.nudge && !s.coach.helping)
    assert.ok(s.bee.p.equals(origin))
    for(let j=0;j<1800;j++) g.step(1/60,i)
    assert.ok(g.index>=1 && g.assisted)
    until(g,()=>g.collected>0,()=>{},60,130)
    assert.deepEqual(g.learned,{})
  })
  test('連點錯方向不能中斷首次救援，也不算學會',()=>{
    const g=sim(),i=input()
    g.skipIntro()
    for(let j=0;j<60*45 && !g.index;j++) {
      i.tap=j%30===0?{x:-.64,y:-.6}:null
      g.step(1/60,i)
      if(j===60*20) assert.ok(g.state.coach.nudge && !g.assisted)
    }
    assert.ok(g.index===1 && g.assisted)
    assert.deepEqual(g.learned,{})
  })
  test('點對標記抵達只算會點標記，不能算會搖桿',()=>{
    const g=sim()
    g.skipIntro()
    const i=input()
    play(g,i,true)
    g.step(1/60,i)
    assert.deepEqual(g.learned,{})
    until(g,()=>g.index>0,()=>{})
    assert.equal(g.learned.marker,true)
    assert.equal(g.learned.fly,undefined)
  })
  test('起步、放手、懸停、巢面方向與固定步長',()=>{
    const g=sim('rain'),s=g.state,i=input()
    i.my=1
    const start=s.bee.p.clone()
    g.step(0.1,i)
    assert.ok(s.bee.p.distanceTo(start)>1)
    i.my=0
    for(let j=0;j<21;j++) g.step(1/60,i)
    assert.ok(Math.hypot(s.bee.v.x,s.bee.v.z)<0.4)
    const a=sim('fan')
    a.inside()
    i.my=1
    a.step(5,i)
    assert.ok(Math.abs(a.state.time-0.1)<1e-8)
    assert.ok(new Vector3(0,1,0).applyQuaternion(a.state.bee.q).z>0.999)
    assert.ok(new Vector3(0,0,-1).applyQuaternion(a.state.bee.q).y>0.99)
    assert.equal(a.state.bee.p.z,0)
  })
  test('30 / 120 Hz 同種子同時間軸，跨格按鍵只吃一次',()=>{
    function trace(rate) {
      const g=sim('rain'),i=input()
      for(let j=0;j<rate*16;j++) {
        const k=Math.floor(j*30/rate)
        i.press=j%(rate/2)===0
        i.mx=Math.sin(k*0.02)
        i.my=Math.cos(k*0.02)
        g.step(1/rate,i)
        g.state.events.length=0
      }
      return g.state
    }
    assert.deepEqual(trace(30),trace(120))
    const g=sim('fan')
    until(g,()=>g.state.actionReady)
    const i=input()
    i.press=true
    g.step(1/120,i)
    i.press=false
    g.step(1/120,i)
    assert.equal(g.stage,'home')
    assert.equal(g.state.bee.water,1)
  })
  test('六關鏡頭偏航、角加速度、俯仰與地平線，巢脾成長及分家',()=>{
    const data=save.newSave(),g=new Sim(data,9)
    for(const [idx,level] of save.levels.entries()) {
      assert.equal(save.nextLevel(data),level)
      g.start(level)
      const s=g.state
      let prev,velocity=0
      until(g,()=>{
        const cam=s.cam,dir=cam.look.clone().sub(cam.p).normalize()
        const yaw=Math.atan2(dir.x,-dir.z),pitch=Math.asin(dir.y)*180/Math.PI
        assert.ok(pitch>=-28.001 && pitch<=(s.place==='hive'?38.001:12.001) && cam.fov===62)
        const right=dir.clone().cross(new Vector3(0,1,0)).normalize()
        const left=project(cam.look.clone().addScaledVector(right,-1),cam,2)
        const r=project(cam.look.clone().add(right),cam,2)
        assert.ok(Math.abs(left.y-r.y)<1e-6)
        if(prev!==undefined && s.veil<0.9999) {
          const v=Math.atan2(Math.sin(yaw-prev),Math.cos(yaw-prev))*60*180/Math.PI
          assert.ok(Math.abs(v)<=75.001 && Math.abs(v-velocity)*60<=180.01,level+' '+v+' '+velocity)
          velocity=v
        } else velocity=0
        prev=yaw
        if(s.phase==='play') assert.ok(s.target)
        return s.phase==='won'
      })
      assert.equal(data.colony.bees,[110,180,320,600,3000,900][idx])
      assert.ok(built(data.colony)>=[60,160,410,630,870,1100][idx])
      g.title()
      assert.equal(s.phase,'title')
    }
    assert.equal(save.nextLevel(data),'daily')
  })
  test('六關逐格巡航高度、回望尺寸、兩翼與遷徙蜂河投影',()=>{
    const point=new Vector3(),aspect=16/9
    let frames=0,flock=0,river=0
    for(const level of save.levels) {
      const g=sim(level),s=g.state
      until(g,()=>{
        const {cam,bee:b,crowd:c,swarm:w}=s,a=cam.p
        if(s.place!=='meadow') return s.phase==='won'
        assert.ok(a.y-field.groundY(a.x,a.z)>=43-1e-6,level+'/'+g.stage+' 鏡頭低於草尖 4 cm')
        if(b.mode==='fly'||b.mode==='tumble') {
          const goal=s.target?.p
          if(!goal || Math.hypot(goal.x-b.p.x,goal.z-b.p.z)>=60) {
            assert.ok(b.p.y-field.groundY(b.p.x,b.p.z)>=53-1e-6,level+'/'+g.stage+' 巡航過低')
            frames++
          }
        }
        if(g.stage==='orient') {
          // 以 0.8 cm 胸寬、915×412 畫幅估算下限。
          assert.ok(.8/(2*cam.focus*Math.tan(cam.fov*Math.PI/360)*915/412)>=.03)
          assert.ok(project(b.p,cam,aspect).on)
        }
        if(g.stage==='migration'||(g.team && ['flower','home'].includes(g.stage))||
            (level==='rain' && g.stage==='home')) {
          let left=0,right=0
          for(let j=0;j<c.n;j++) {
            point.fromArray(c.pos,3*j)
            const m=project(point,cam,aspect),dist=point.distanceTo(a)
            if(m.on && Math.abs(m.y)<.6 && Math.abs(m.x)<.87 && Math.abs(m.x)>.15 && dist>=10 && dist<=40)
              m.x<0?left++:right++
          }
          assert.ok(left>=4 && right>=4,level+'/'+g.stage+' 兩翼 '+left+'/'+right)
          flock++
        }
        if(g.stage==='migration' && w.gather===0) {
          // 依顯示端的弧長與隊列間距取樣 100 個中心，不把著色器的隨機偏移算成實測。
          let visible=0,above=0,j=1,start=0
          for(let k=99;k>=0;k--) {
            const d=w.head-w.length*1.32*(k+.5)/100
            while(j<w.path.length-1 && start+w.path[j].distanceTo(w.path[j-1])<d)
              { start+=w.path[j].distanceTo(w.path[j-1]); j++ }
            const l=w.path[j-1],r=w.path[j]
            const m=project(point.lerpVectors(l,r,(d-start)/l.distanceTo(r)),cam,aspect)
            if(m.on && point.distanceTo(cam.p)>19) { visible++; if(m.y>0) above++ }
          }
          assert.ok(visible>=65 && above>=60,'蜂河畫內／上方 '+visible+'/'+above)
          river++
        }
        return s.phase==='won'
      },play,60,200)
    }
    assert.ok(frames>5000 && flock>3000 && river>2000)
  })
  test('守衛換邊、雙向波、搧翅列、毛地黃倒掛與枝下舞台',()=>{
    const v=new Vector3(),sides=new Set()
    let bells=0,fan=0,hang=0
    for(const level of ['hornet','dance','fan','swarm']) {
      const g=sim(level),s=g.state
      until(g,()=>{
        const {bee:b,cam,crowd:c,hornet:h,airflow:a}=s
        const screen=p=>project(p,cam,16/9)
        if(g.stage==='wave'||g.stage==='guard') {
          assert.ok(screen(h.p).on && screen(field.HOME.hole).on && screen(b.p).on)
          if(g.stage==='wave' && s.time-g.waveTime<.55 && c.waggle.some(x=>x>.5))
            sides.add(Math.sign(h.p.x))
        }
        if(a.on) {
          assert.ok(screen(a.to).on && screen(b.p).on)
          assert.ok(c.n>=6 && c.n<=10)
          for(let j=0;j<c.n;j++) assert.ok(c.wing[j]>.5 && screen(v.fromArray(c.pos,j*3)).on)
          fan++
        }
        if(b.mode==='collect' && g.flower?.kind==='foxglove' && b.t>.48 && b.t<.8) {
          const f=g.flower
          assert.ok(v.subVectors(b.p,f.p).dot(f.n)<-3 && v.set(0,1,0).applyQuaternion(b.q).y<-.9)
          assert.ok(v.subVectors(cam.p,f.p).dot(f.n)>3 && cam.p.y<f.p.y && screen(b.p).on)
          bells++
        }
        if(level==='swarm' && s.dance.on) {
          const top=screen(v.copy(s.swarm.hang).setY(s.swarm.hang.y+.82))
          const bottom=screen(v.setY(s.swarm.hang.y-15.66))
          const fraction=(top.y-bottom.y)/2
          assert.ok(top.on && bottom.on && fraction>.62 && fraction<.76 && Math.abs(screen(b.p).y)<.6)
          hang++
        }
        return s.phase==='won'
      },play,60,200)
    }
    assert.ok(sides.size===2 && fan>1500 && bells>60 && hang>700)
  })
  const {leafHeight,cling,shelterPoint}=await import('../src/game/levels/rain.ts')
  const {Quaternion}=await import('three')
  test('躲雨時十九隻蜂都在同一片向日葵葉背，有落腳間距',()=>{
    const g=sim('rain')
    seek(g,{part:'shelter',skipIntro:true},915/412)
    for(let i=0;i<66;i++)g.step(1/60,input())
    const {bee,cam,crowd,flowers}=g.state
    assert.equal(crowd.n,18)
    assert.ok(cam.p.y<bee.p.y)
    assert.ok(flowers.some(f=>f.kind==='sunflower' && shelterPoint(f,new Vector3()).distanceTo(bee.p)<.001))
    const q=new Quaternion(),feet=[]
    for(let i=0;i<=crowd.n;i++){
      const p=new Vector3()
      if(i){p.fromArray(crowd.pos,(i-1)*3);q.fromArray(crowd.quat,(i-1)*4);assert.equal(crowd.wing[i-1],0)}
      else cling(bee.p,0,p,q)
      p.sub(bee.p)
      const t=(1.55-p.z)/8.32
      assert.ok(t>0 && t<1 && Math.abs(p.x)<5.46*Math.sin(t*Math.PI)**.65-.5)
      assert.ok(Math.abs(p.y-leafHeight(p.x,p.z))<.001)
      assert.ok(new Vector3(0,1,0).applyQuaternion(q).y<-.85)
      assert.ok(feet.every(v=>v.distanceTo(p)>1.12))
      feet.push(p)
    }
  })
  test('舞台與搧風時同伴不共用落腳點',()=>{
    for(const [level,part] of [['fan','fanning'],['dance','run'],['swarm','queen']]){
      const g=sim(level)
      seek(g,{part,skipIntro:true},915/412)
      const s=g.state,c=s.crowd,controls=input()
      let samples=0
      for(let f=0;f<1200 && s.place==='hive';f++){
        play(g,controls);g.step(1/60,controls)
        if(s.place!=='hive'||f%8)continue
        for(let i=0;i<c.n;i++){
          const x=c.pos[3*i],y=c.pos[3*i+1]
          assert.ok(Math.hypot(x-s.bee.p.x,y-s.bee.p.y)>1.1,level+' player')
          for(let j=0;j<i;j++)assert.ok((x-c.pos[3*j])**2+(y-c.pos[3*j+1])**2>1.1**2,level+' pair '+i+'/'+j)
          samples++
        }
      }
      assert.ok(samples>0,level)
    }
  })
  test('兩百隻球殼最近距離、三千隻隊伍及遷徙秒數',()=>{
    const g=sim('hornet')
    until(g,()=>g.state.hornet.heat>0.65)
    const c=g.state.crowd,p=c.pos
    assert.equal(c.n,200)
    for(let i=0;i<c.n;i++) {
      const radius=new Vector3().fromArray(p,3*i).distanceTo(g.state.hornet.p)
      assert.ok(radius>=3.4 && radius<=4.6)
    }
    for(let i=0;i<c.n*3;i+=3) for(let j=0;j<i;j+=3)
      assert.ok(Math.hypot(p[i]-p[j],p[i+1]-p[j+1],p[i+2]-p[j+2])>0.98)
    g.start('swarm')
    until(g,()=>g.stage==='migration')
    assert.equal(g.state.swarm.count,3000)
    for(const patch of field.PATCHES.filter(p=>p.id!==1))
      assert.ok(g.course.some(v=>Math.hypot(v.x-patch.x,v.z-patch.z)<patch.r))
    const t=g.state.time
    until(g,()=>g.stage==='fade')
    assert.ok(g.state.time-t>=40 && g.state.time-t<=45)
  })
  test('巢內落腳、舞台、圍觀者、熱點和巢脾畫面比例',()=>{
    const up=new Vector3(0,1,0),ray=new Vector3()
    assert.equal(built(save.newSave().colony),330)
    for(const level of [...save.levels,'daily']) {
      const g=sim(level),s=g.state
      let frame=0
      until(g,()=>{
        if(s.place==='meadow') {
          assert.equal(clearance(s,s.bee.p,s.cam.p),1,level+'/'+g.stage+' 視線受阻')
          return s.phase==='won'
        }
        const check=p=>assert.ok(under(s.colony,p.x,p.y)>=0,level+'/'+g.stage+' 離開巢脾 '+p.toArray())
        check(s.bee.p)
        if(s.target) check(s.target.p)
        if(s.dance.on) check(s.dance.center)
        if(s.airflow.on) check(s.airflow.to)
        for(let j=0;j<s.crowd.n;j++) check(ray.fromArray(s.crowd.pos,j*3))
        if(frame++%6===0) {
          // 915×412 螢幕均勻取樣 200 條射線，交點落在已建格才計入。
          const a=s.cam.p,d=s.cam.look.clone().sub(a).normalize()
          const r=d.clone().cross(up).normalize(),u=r.clone().cross(d)
          const f=Math.tan(s.cam.fov*Math.PI/360)
          let covered=0
          for(let x=-19;x<20;x+=2) for(let y=-9;y<10;y+=2) {
            ray.copy(d).addScaledVector(r,915/412*f*x/20).addScaledVector(u,f*y/10)
            if(under(s.colony,a.x-a.z*ray.x/ray.z,a.y-a.z*ray.y/ray.z)>=0) covered++
          }
          assert.ok(covered>=150,level+'/'+g.stage+' 巢脾 '+covered/2+'%')
        }
        return s.phase==='won'
      })
    }
  })
  test('線段中間擋住兩棵樹、樹枝、花盤、花塔，蜜蜂從正反面都不穿盤',()=>{
    const s=sim('rain').state,axis=new Vector3(),a=new Vector3(),b=new Vector3()
    for(const o of obstacles(s)) {
      const mid=o.base.clone().addScaledVector(o.axis,o.height*.5)
      axis.set(1,0,0).projectOnPlane(o.axis).normalize()
      a.copy(mid).addScaledVector(axis,o.radius+6)
      b.copy(mid).addScaledVector(axis,-o.radius-6)
      assert.ok(clearance(s,a,b)<1)
      if(!o.disk) continue
      for(const sign of [-1,1]) {
        a.copy(mid).addScaledVector(o.axis,sign*4)
        s.bee.p.copy(mid)
        separate(s,a)
        assert.ok(s.bee.p.sub(mid).dot(o.axis)*sign>o.height/2)
      }
    }
  })
  test('六關關鍵段落、節拍、出洞和 9 組量測入口',()=>{
    const parts={first:'orient forage collect deposit',dance:'poppy bell run parade towers unload',
      fan:'dew wet fanning',rain:'rim rescue cover shelter',hornet:'guard wave ball',
      swarm:'pour follow regroup gather migration chain'}
    for(const [level,list] of Object.entries(parts)) for(const part of list.split(' ')) {
      const g=sim(level),s=g.state
      seek(g,{part},915/412)
      if(part==='parade') {
        assert.equal(s.dance.lap,6)
        assert.ok(s.crowd.n>=18 && s.crowd.n<=32)
        for(let i=0;i<9;i++) g.step(.1,input())
        const z=Array.from({length:s.crowd.n},(_,i)=>s.crowd.pos[3*i+2])
        assert.ok(z[0]<z.at(-1)-15 && Math.abs(z.at(-1)-field.HOME.hole.z)<.01)
      }
      if(part==='guard') assert.equal(s.crowd.n,165)
      if(part==='migration') assert.equal(s.dance.lap,5)
      if(part==='ball') assert.equal(s.beat.count,0)
      if(part==='wave'||part==='fanning'||part==='ball') {
        for(let n=0;n<190;n++) g.step(1/60,input())
        assert.equal(s.beat.count,0)
        assert.deepEqual(g.learned,{})
      }
    }
    const data=JSON.parse(readFileSync(new URL('./phone_scene.json',import.meta.url)))
    for(const [key,value] of [['fps',9],['shot',9],['mark',9]])
      assert.equal(data.do.filter(a=>a[0]===key).length,value)
    assert.equal(data.cpu,4)
    assert.equal(data.do.filter(a=>a[0]==='wait' && a[1]===10000).length,9)
  })
  test('舊集合點與遷徙途中續玩',()=>{
    for(const level of ['hornet','swarm']) {
      const g=sim(level)
      if(level==='hornet') {
        g.index=1
        g.target.p.set(32,147,-40)
      } else until(g,()=>g.checkpointIndex===24)
      g.checkpoint()
      const snapshot=JSON.parse(g.save.checkpoint)
      if(level==='swarm') snapshot.state.swarm.path=snapshot.run.course
      delete snapshot.run.course
      g.save.checkpoint=JSON.stringify(snapshot)
      const loaded=new Sim(g.save)
      assert.ok(loaded.resume())
      assert.equal(loaded.index,g.index)
      assert.equal(loaded.checkpointIndex,g.checkpointIndex)
      until(loaded,()=>loaded.state.phase==='won')
    }
  })
  // 不載入音檔或建立 AudioContext，記錄兩條音軌實際排程的增益曲線。
  const {BeeAudio}=await import('../src/audio.ts')
  const audio=new BeeAudio(),requests=[],ramps=[],starts=[]
  const previousFetch=globalThis.fetch
  try {
    globalThis.__BEE_MUSIC__=[]
    globalThis.fetch=async url=>{
      requests.push(url)
      return {ok:true,arrayBuffer:async()=>url}
    }
    audio.ambience={gain:{setTargetAtTime(){}}}
    audio.ctx={
      currentTime:1,decodeAudioData:async data=>data,
      createBufferSource:()=>({connect:g=>g,start(){starts.push(this.buffer)},stop(){}}),
      createGain:()=>({connect(){},disconnect(){},gain:{value:1,cancelScheduledValues(){},
        setValueAtTime(){return this},linearRampToValueAtTime(v,t){ramps.push([v,t]);return this}}})
    }
    await audio.musicFor('meadow')
    globalThis.__BEE_MUSIC__=['meadow','storm','flight','hive']
    await Promise.all([audio.musicFor('storm'),audio.musicFor('meadow'),audio.musicFor('storm')])
    await audio.musicFor('flight')
    await audio.musicFor('hive')
  } finally {
    globalThis.fetch=previousFetch
    delete globalThis.__BEE_MUSIC__
  }
  test('缺檔不請求、快速切換不疊播、音軌交叉淡接',()=>{
    assert.equal(requests.length,4)
    assert.deepEqual(starts,['./audio/storm.mp3','./audio/flight.mp3','./audio/hive.mp3'])
    assert.deepEqual(ramps,[[1,2.7],[0,2.7],[1,2.7],[0,2.7],[1,2.7]])
  })
  test('蒲公英黃花與種子球可點停，沒有任務進度或學習紀錄',()=>{
    for(const f of field.perches.slice(0,2)){
      const g=new Sim(save.newSave(),7),i=input()
      g.start('first')
      const s=g.state
      g.goal('home',field.HOME.hole,'home',5,null,2)
      s.bee.p.copy(f.p);s.bee.p.z+=11
      s.cam.p.copy(s.bee.p);s.cam.p.z+=5;s.cam.p.y+=2
      s.cam.look.copy(f.p)
      i.tap=project(f.p,s.cam,i.aspect)
      g.step(1/60,i)
      assert.equal(g.freeFlower?.id,f.id)
      i.tap=null
      for(let n=0;n<180;n++)g.step(1/60,i)
      assert.equal(s.bee.mode,'rest')
      assert(s.bee.p.distanceTo(f.p)<.01)
      assert.equal(g.stage,'home')
      assert.deepEqual(g.learned,{})
      g.checkpoint()
      const resumed=new Sim(g.save)
      assert(resumed.resume())
      assert.equal(resumed.freeFlower,f)
      i.mx=1;resumed.step(1/60,i)
      assert.equal(resumed.freeFlower,null)
    }
  })
  test('測試入口停寫後重新開關也不能存檔',()=>{
    const a=save.loadSave()
    save.disableSaving()
    const g=new Sim(a)
    g.start('swarm')
    g.title()
    assert.equal(save.saveGame(a),false)
  })
  console.log(tests.length+'/'+total+' 通過')
}
