import { Quaternion,Vector3 } from 'three'
import type { GameState } from '../game/contract'
import { HOME,NEWHOME,allFlowers,groundY,rng } from '../game/field'

/** 檢視頁和離線幾何測試共用同一組鏡位，刻意不匯入模擬或存檔模組。 */
export function preview(name:string):GameState & {dew:{on:boolean;p:Vector3;r:number}} {
  const p=new Vector3(),look=new Vector3(),q=new Quaternion(),empty=new Float32Array(0)
  const flowers=allFlowers(),weather={day:.16,sun:.32,storm:0,rain:0,heat:0,wind:.55}
  const drops={n:0,pos:new Float32Array(48*4)}
  let fov=53
  const dew={on:name==='dew',p:new Vector3(-55,35,-92),r:3}
  if(name==='low'){
    p.set(23,groundY(23,-205)+32,-205)
    look.set(53,p.y+5,-322)
    fov=64
  }else if(name==='high'||name==='rainfly'){
    p.copy(HOME.out)
    look.set(54,name==='high'?18:97,-288)
    fov=63
  }else if(name==='out'){
    p.copy(HOME.hole);p.z+=7
    look.set(1,119,-39)
    fov=68
  }else if(dew.on){
    look.copy(dew.p)
    p.copy(look).add(new Vector3(-6,4.8,12))
  }else if(name==='tree'){
    p.copy(HOME.hole).add(new Vector3(-8.5,2,-26))
    look.copy(HOME.hole);look.y-=1
  }else if(name==='dusk'){
    p.set(-95,194,-1880)
    look.copy(NEWHOME.hole)
    weather.sun=.017
    weather.day=1
    fov=62
  }else if(name==='fly'){
    p.copy(HOME.out)
    look.set(58,71,-338)
    fov=64
  }else{
    const f=flowers.find(o=>o.kind===(name==='storm'?'sunflower':name))??flowers[0]
    look.copy(f.p)
    const tangent=new Vector3().crossVectors(f.n,new Vector3(1,0,0)).normalize()
    if(name==='foxglove'){
      p.copy(f.p).addScaledVector(f.n,3.85)
      look.addScaledVector(f.n,-2.4)
      fov=62
    }else{
      p.copy(f.p).addScaledVector(f.n,f.r*1.91).addScaledVector(tangent,-f.r*1.38)
      if(name==='sunflower' || name==='storm')p.copy(f.p).addScaledVector(f.n,38).add(new Vector3(9,-9,7))
      weather.sun=-.64
    }
  }
  if(name==='storm'||name==='rainfly'){
    weather.storm=.94;weather.rain=.98;weather.wind=1
    drops.n=48
    const random=rng(100)
    for(let i=0;i<drops.n;i++){
      const a=drops.pos,j=i*4
      a[j]=p.x+(random()-.5)*68;a[j+1]=p.y+(random()-.5)*68
      a[j+2]=p.z-random()*50;a[j+3]=.5+random()*.71
    }
  }
  return {
    level:weather.rain?'rain':'first',place:'meadow',phase:'play',time:0,veil:0,flowers,weather,drops,dew,
    cam:{p,look,fov,focus:p.distanceTo(look)},
    bee:{p,q,v:new Vector3(),mode:'fly',wing:1,pollen:0,basket:0,nectar:0,stride:0,waggle:0,t:0},
    crowd:{cap:0,n:0,pos:empty,quat:empty,wing:empty,pollen:empty,waggle:empty,stride:empty,scale:empty,seed:empty,heat:empty},
    swarm:{on:false,count:0,path:[],head:0,length:0,spread:0,gather:0,hang:p,pour:0,origin:p},
    queen:{on:false,p,q},hornet:{on:false,p,q,mode:'gone',heat:0,t:0},
    colony:{bees:0,sheets:0,kind:new Uint8Array(),fill:empty,tint:empty,version:0,days:0,hatched:0},
    dance:{on:false,angle:0,center:p,length:0,run:0,lap:0,laps:0,phase:'aim',ring:0,grade:0,recruits:0},
    beat:{on:false,ring:0,count:0,total:0},target:null,path:{n:0,pts:empty},steps:[],step:0,
    action:null,actionReady:false,coach:{show:false,kind:'tap',x:0,y:0,nudge:false,helping:false},
    stars:0,events:[],airflow:{on:false,from:p,to:p,k:0}
  }
}
