import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {ShaderLib} from 'three'
import {runInNewContext} from 'node:vm'

export async function checkGarden(base,api,pass){
  const old={...base.save,mission:4,ch2:3,ch3:11,chap:2,snap:null,tips:[],assist:true,
    stars:Array(19).fill(2),best:Array(19).fill(71)}
  const disk=new Map([['ant-empire-save-v4',JSON.stringify(old)]])
  const storage=globalThis.localStorage,raf=globalThis.requestAnimationFrame
  globalThis.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
  try{
    const page=await api.newPage('garden')
    const g=new page.Game(),ui=new page.Panels(g,g.hud.root)
    ui.soon=fn=>fn()
    let work
    const start=g.start.bind(g)
    g.start=(...args)=>work=start(...args)
    const go=()=>ui.act('go',api.element())
    const tick=sec=>{for(let i=0;i<Math.round(sec*20);i++)g.frame(.05,.05)}
    const tap=()=>{for(const type of ['pointerdown','pointerup'])
      api.pointer(type,355,g.garden.ready?g.hud.b.bite:document.body,g.hud.x,g.hud.y)}
    ui.home();ui.chap()
    assert.deepEqual(g.save.stars,[...old.stars,0,0])
    assert.deepEqual(g.save.best,[...old.best,0,0])
    assert.match(ui.p.title.innerHTML,/下一站　切葉歸巢/)
    assert.match(ui.p.chap.innerHTML,/lv now[^>]*data-m="11"/)
    go();assert.equal(work,undefined)
    globalThis.requestAnimationFrame=fn=>setImmediate(fn)
    g.hud.warm(true)
    pass('預熱不顯示未定位的首頁手指',!g.hud.uih.classList.contains('on'))
    await g.init(()=>{});g.hud.warm(false);ui.ready();await work
    pass('19 格舊檔先點玩再暖身，進入切葉歸巢',g.mode==='play'&&g.garden&&g.input.enabled&&g.fx.way.visible)
    tick(20.2)
    assert.ok(g.garden.sim.index===0&&g.garden.sim.progress===0&&g.hud.gl.classList.contains('on'))
    tick(45)
    assert.ok(g.garden.ready&&g.garden.sim.blocked&&!g.save.tips.length)
    g.pause();g.toTitle();g.save=page.load()
    assert.ok(g.save.snap.garden.blocked)
    assert.ok(!page.migrate(structuredClone({...g.save,snap:{...g.save.snap,garden:{...g.save.snap.garden,index:41}}})).snap)
    go();await work;tick(28)
    pass('首次重播、卡住只代一步、重開不連過不記學會',g.garden.ready&&g.garden.sim.index===1&&!g.save.tips.length)
    g.pause();ui.act('help',api.element());tick(.1)
    assert.ok(g.hud.gr.classList.contains('on'))
    tap();tick(.1);assert.ok(g.garden.cutting&&!g.save.tips.includes('k:garden-arc'))
    api.pointer('pointerdown',25,document.body,g.input.hx,g.input.hy)
    api.pointer('pointermove',25,document.body,g.input.hx-53,g.input.hy)
    tick(20.2)
    assert.equal(g.garden.sim.index,2)
    assert.ok(g.garden.sim.progress>0&&g.garden.sim.progress<.25&&!g.save.tips.includes('k:garden-arc'))
    api.pointer('pointercancel',25)
    tick(27)
    pass('幫忙只切一段，下一段等手指',g.garden.sim.index===3&&!g.save.tips.includes('k:garden-arc'))
    const {hx,hy}=g.input
    api.pointer('pointerdown',24,document.body,hx,hy)
    for(let j=0;j<120&&g.garden.sim.index===3;j++){
      api.pointer('pointermove',24,document.body,hx+53*g.coach.dx,hy+53*g.coach.dy);tick(.05)
    }
    api.pointer('pointercancel',24)
    assert.equal(g.garden.sim.index,4)
    assert.ok(g.save.tips.includes('k:garden-arc'))
    tick(9.9);assert.equal(g.garden.sim.progress,0)
    tick(23)
    pass('親手推完弧線才學會，十秒後只補下一段',g.garden.sim.index===5&&g.garden.sim.blocked)
    g.toTitle();await g.start({kind:'story',ch:2,i:11})
    const ray=new page.Raycaster(),delta=new page.Vector3()
    for(const hard of [false,true]){
      const view=g.garden,scene=view.scene,s=view.sim
      const materials=new Set()
      scene.group.traverse(o=>{if(o.material)materials.add(o.material)})
      for(const m of materials){
        const shader={...ShaderLib.standard,uniforms:{}}
        if(!m.isShaderMaterial)m.onBeforeCompile(shader)
        assert.doesNotMatch(m.isShaderMaterial?m.fragmentShader:shader.fragmentShader,/\b(modelMatrix|modelViewMatrix|projectionMatrix|instanceMatrix)\b/)
      }
      for(const path of ['env/'+g.mission.sky+'.webp','pic/'+g.mission.pic+'.webp',...['bark','bark_n','soil','soil_n','moss','moss_n','sand','sand_n','rock','rock_n'].flatMap(k=>['tex/s/'+k+'.webp','tex/'+k+'.ktx2'])])
        assert.ok(readFileSync(new URL('../public/'+path,import.meta.url)).length>0,path)
      if(hard){scene.pose(0);assert.equal(scene.beds.count,3,'起始菌床只有一小團')}
      let flags=0,cut=false,lit=0,peak=0
      for(let i=0;i<6100&&g.mode==='play';i++){
        if(i%8===0){
          if(g.input.enabled)tap()
          if(view.cutting&&s.progress>.4)cut=true
          if(s.delay||s.finish)assert.ok(!g.input.enabled&&!g.input.thumb&&!g.fx.way.visible&&!+g.hud.b.mark.style.opacity)
          if(!view.indoors)flags=Math.max(flags,scene.crowd.count)
          else lit=Math.max(lit,scene.beds.count)
          let triangles=0
          scene.group.traverseVisible(m=>{
            if(m.isMesh)triangles+=(m.geometry.index??m.geometry.attributes.position).count/3*(m.isInstancedMesh?m.count:1)*(m.castShadow?2:1)
          })
          peak=Math.max(peak,triangles)
          if(s.finish){
            const hero=g.player.b.c.clone().project(g.engine.cam)
            assert.ok(Math.abs(hero.x)<.95 && Math.abs(hero.y)<.95 && Math.abs(hero.z)<1,'結尾主角出框 '+[s.finish,hero.toArray()])
          }
          if(!s.delay||s.finish){
            const eye=g.engine.cam.position,p=g.player.b.c
            ray.set(eye,delta.subVectors(p,eye).normalize());ray.far=eye.distanceTo(p)-.1
            const nodes=(view.indoors?scene.cave:scene.grove).children.filter(m=>m.isMesh&&!m.isInstancedMesh&&m.visible)
            const hits=ray.intersectObjects(nodes)
            assert.equal(hits.length,0,'主角被擋 '+[s.index,s.progress,hits[0]?.object.geometry.type,hits[0]?.point.toArray()])
          }
        }
        tick(.05)
      }
      assert.ok(cut&&flags>200&&(!hard||lit===360),[cut,flags,lit].join())
      assert.ok(peak<280000,'新場景含陰影三角形 '+peak)
      assert.ok(ui.p.result.innerHTML.includes('data-a="again"')&&ui.p.result.innerHTML.includes('data-a="title"')&&!ui.p.result.innerHTML.includes('class="more"'))
      if(hard){
        const cam=g.engine.cam,aspect=cam.aspect
        const wall=scene.cave.children.find(o=>o.material===scene.dirt)
        for(const ratio of [16/10,915/412,2.5]){
          cam.aspect=ratio;cam.updateProjectionMatrix();scene.pose(0)
          for(const x of [-1,-.5,0,.5,1])for(const y of [-1,0,1]){
            ray.setFromCamera({x,y},cam);ray.far=cam.far
            assert.ok(ray.intersectObject(wall).length,'洞壁漏景 '+[ratio,x,y])
          }
        }
        cam.aspect=aspect;cam.updateProjectionMatrix();scene.pose(0)
        pass('三種橫向比例的花園結尾四角、邊緣與中心都有泥牆或地面',true)
      }
      const bounds=hard?[180,300]:[120,180]
      pass(g.mission.name+' 單指三星、隊伍 '+flags+'、菌球 '+lit+'、場景三角形 '+peak+'、'+g.clock.toFixed(1)+' 秒',
        g.mode==='result'&&g.result.stars.every(Boolean)&&g.clock>=bounds[0]&&g.clock<=bounds[1])
      if(!hard){
        ui.act('next',api.element());ui.p.trip.onclick();await work
        assert.ok(!scene.group.parent&&g.mission.id==='b13')
      }else{
        g.toTitle()
        const saved=page.load()
        assert.match(ui.p.title.innerHTML,/class="bloom".*切葉花園/)
        pass('首頁花園常駐、場景釋放、舊星等不變',!scene.group.parent&&!g.garden&&!saved.snap&&saved.ch3===13&&saved.stars[20]===3&&saved.stars[18]===2)
      }
    }
    await g.start({kind:'story',ch:2,i:1})
    pass('切葉首頁離場再回牧場，舊關模型可用',g.mode==='play'&&g.herd.ready&&g.herd.list.length>0&&!g.potDeferred)
    g.toTitle()
    const day=page.makeDay('2027-02-04')
    assert.equal(day.goal,'garden');assert.equal(page.makeDay(day.key,false,'petal').goal,'petal')
    const events=[document.body,g.hud.b.bite]
    for(const el of events)el.dispatchEvent=e=>api.pointer(e.type,e.pointerId,el,e.clientX,e.clientY)
    const context={
      window:{__game:{g,stats:()=>({mode:g.mode}),async garden(level,at){
        page.isolateMeasurement();await g.start({kind:'story',ch:2,i:level+10})
        if(at)g.garden.preview(at)
      }}},
      PointerEvent:class {constructor(type,args){Object.assign(this,{type},args)}},
      document,setTimeout(fn,ms){tick(ms/1000);fn()}
    }
    const before=JSON.stringify([...disk])
    let shots=0
    for(const name of ['phone_add','newlevel6_steps']){
      const script=JSON.parse(readFileSync(new URL(name+'.json',import.meta.url)))
      for(const [op,a] of script.do){
        if(op==='js')await runInNewContext(a,context)
        if(op==='wait')tick(a/1000)
        if(op==='shot'&&name==='newlevel6_steps'){
          shots++
          if(a==='葉片翻起')assert.ok(g.garden.sim.delay>0&&!g.fx.way.visible)
          if(a==='百葉長龍')assert.ok(g.garden.scene.crowd.count>200&&!g.input.enabled)
          if(a==='地下花園')assert.ok(g.garden.scene.beds.count===360)
        }
      }
      g.toTitle()
    }
    for(const el of events)delete el.dispatchEvent
    pass('量測與十六張截圖流程可重播，未回寫進度',shots===16&&JSON.stringify([...disk])===before)
  }finally{
    globalThis.localStorage=storage
    if(raf)globalThis.requestAnimationFrame=raf
    else delete globalThis.requestAnimationFrame
  }
}
