import {FRAMES} from './home.ts'
import {PerspectiveCamera,Vector3} from 'three'
import type {Game} from './game.ts'
import {clamp,ground,trees} from './world.ts'
const smooth=(x:number)=>x*x*(3-2*x)
export class View {
  cam=new PerspectiveCamera(55,2,.045,330)
  dot=new Vector3()
  marker={x:0,y:0,edge:false,angle:0}
  width=915;height=412
  resize(w:number,h:number){this.width=w;this.height=h;this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
  update(g:Game){
    const c=this.cam,p=g.hero,k=g.kind,r=smooth(g.rise),a=g.yaw
    const run=clamp(p.speed/14),intro=smooth(g.intro)
    const fov=k==='highest'?39:55+run*3+r*5
    if(c.fov!==fov){c.fov=fov;c.updateProjectionMatrix()}
    if(k==='title'){
      const d=Math.max(g.count>10?4.85:4.14,7.8/c.aspect)+.09*Math.sin(g.clock*.43)
      const y=ground(p.x,p.z)
      const e=(g.data.stars[4]?-1:1)*d   // 站在太陽那一側：肚皮與臉才曬得到
      c.position.set(p.x+e*.92,y+.86,p.z-d*.32);c.lookAt(p.x-.2,y+.86,p.z-.62)
    }else if(g.den){
      const [x,y,w]=FRAMES[clamp(g.rooms,0,FRAMES.length-1)],t=Math.tan(27.5*Math.PI/180),d=Math.max(w/(2*t*c.aspect),w*.42/(2*t));c.position.set(x,y+d*.10,d);c.lookAt(x,y,0)
    }else if(g.level===5&&k==='line'){
      const u=smooth(clamp(g.time/10)),d=4.6+u*5.2,b=1.4+(1-u)*1.8
      const y=ground(p.x,p.z)
      c.position.set(p.x+d*Math.sin(b),y+1.05+u*.6,p.z-d*Math.cos(b));c.lookAt(p.x,y+.85,p.z)
    }else if(g.level===5&&k==='move'&&g.time>7&&g.time<16){
      const u=Math.sin((g.time-7)*Math.PI/9),d=3.12+u*6.5,b=a+u*1.48
      const x=p.x-7*u*Math.sin(a),z=p.z-7*u*Math.cos(a)
      const i=x-d*Math.sin(b),j=z-d*Math.cos(b);c.position.set(i,Math.max(ground(p.x,p.z),ground(i,j))+1.4+u*.5,j);c.lookAt(x,ground(x,z)+.9,z)
    }else if(g.level===5&&k!=='move'&&k!=='stand'&&k!=='gather'){
      const y=ground(p.x,p.z),d=Math.max(6.3,13.8/c.aspect)
      // 平常站在隊伍斜後方，看得到蛇；最高的一跳壓低鏡頭仰拍，全家襯著天空
      if(k==='highest'){
        // Keep the low skyline at takeoff, then reveal the gap to the retreating cobra.
        const land=smooth(clamp((g.time-.94)/1.08)),x=p.x-6.5,z=p.z-d*1.56
        c.position.set(x,Math.max(ground(x,z)+.45,y-.96)+land*3.5,z)
        c.lookAt(p.x+.32,y+1.50-land*.93,p.z+.65+land*.5)
      }
      else{c.position.set(p.x+3.1,y+2.35,p.z-d);c.lookAt(p.x+.1,y+.8,p.z+2)}
    }else if(k==='discover'){
      const u=smooth(clamp(g.time/5)),x=p.x+(g.foe.x-p.x)*u,z=p.z+(g.foe.z-p.z)*u
      c.position.set(x-4*Math.sin(a),ground(x,z)+2.6,z-4*Math.cos(a));c.lookAt(x,ground(x,z)+.46,z)
    }else if(g.level===3&&(k==='pin'&&g.dist<3||k==='pluck'||k==='chew'||k==='catch'||k==='imitate'||k==='lap')){
      const scene=k==='imitate'||k==='lap',d=scene?4.32:2.16,y=ground(p.x,p.z)
      c.position.set(p.x-d*Math.sin(a+.63),y+(scene?2.24:.96),p.z-d*Math.cos(a+.63))
      c.lookAt(p.x+.57*Math.sin(a),y+(scene?.8:.4),p.z+.57*Math.cos(a))
    }else if((g.level===2&&k==='hole')||k==='escape'||k==='sweep'){
      const y=ground(p.x,p.z)
      c.position.set(p.x-5.6*Math.sin(a+.71),y+2.34,p.z-5.6*Math.cos(a+.71));c.lookAt(p.x,y+1.22,p.z)
    }else if(g.reunion){
      c.position.set(3,ground(0,0)+2.4,-5.1);c.lookAt(0,ground(0,0)+.65,0)
    }else{
      // Leave room below the standing animal for its rear paws and supporting tail.
      const h=ground(p.x,p.z),y=h+.96-run*.18+r*.95
      const yaw=a-intro*1.48,s=Math.sin(yaw),z=Math.cos(yaw)
      let d=2.72+r*1.56+intro*.68
      for(const o of trees){
        const x=p.x-o.x,b=p.z-o.z,q=x*s+b*z
        if(q>0&&q<d+.65&&Math.abs(x*z-b*s)<.85)d=Math.min(d,Math.max(.84,q-.85))
      }
      const x=p.x-d*s,b=p.z-d*z
      c.position.set(x,Math.max(y,ground(x,b)+.69),b)
      const high=g.kind==='flight'||g.recover?1.52:g.snake?1.53:g.step===12&&g.watch?1.94:1.73
      c.lookAt(p.x,h+.77+(high-.77)*r+intro*.1,p.z)
    }
    c.updateMatrixWorld()
    if(g.live)this.project(g)
  }
  project(g:Game){
    const q=this.dot.set(g.target.x,g.height+(g.watch?.55:.93),g.target.z).applyMatrix4(this.cam.matrixWorldInverse)
    const m=this.marker,w=this.width,h=this.height,behind=q.z>=-.05
    q.applyMatrix4(this.cam.projectionMatrix)
    const x=behind?(g.delta>0?-2:2):q.x,y=behind?0:-q.y
    const low=106,high=w-116
    m.angle=Math.atan2(y*h,x*w)
    m.edge=behind||w*(1+x)*.5<low||w*(1+x)*.5>high||Math.abs(y)>1
    m.x=clamp(w*(1+x)*.5,low,high)
    m.y=clamp(h*(1+y)*.5-25,m.x>w-190?130:Math.abs(m.x-w*.5)<120?105:80,   // 右上角讓給暫停鈕
      h-(Math.abs(m.x-w*.5)>w*.5-165?166:49))
    if(behind)m.y=h*.42
  }
}
