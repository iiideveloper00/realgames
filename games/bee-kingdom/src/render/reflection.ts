import * as T from 'three'
import type { GameState } from '../game/contract'
import { uploadTexture } from './upload'

const maps=new Map<string,T.DataTexture>()
export const reflection={
  radianceA:{value:null as T.Texture|null},radianceB:{value:null as T.Texture|null},
  skyMix:{value:0},skyTurn:{value:new T.Vector2(1,0)}
}
export async function loadReflection(r:T.WebGLRenderer){
  await Promise.all(['morning','noon','dusk','rain','hive'].map(async name=>{
    try{
      const data=new Uint8Array(await (await fetch('./env/'+name+'.bin')).arrayBuffer())
      if(data.length!==96*48*16)return
      const tex=new T.DataTexture(data,96,192)
      tex.wrapS=T.RepeatWrapping
      tex.magFilter=tex.minFilter=T.LinearFilter
      tex.needsUpdate=true
      await uploadTexture(r,tex)
      maps.set(name,tex)
    }catch{ /* Direct lighting remains available offline. */ }
  }))
}
export function setReflection(s:GameState){
  const w=s.weather,inside=s.place==='hive',late=w.day>.5
  const a=inside?'hive':(w.storm>0||late)?'noon':'morning'
  const b=inside?'hive':w.storm>0?'rain':late?'dusk':'noon'
  const u=reflection,angle=inside?Math.atan2(-.21,-1):w.sun
  u.radianceA.value=maps.get(a)??maps.get(b)??null
  u.radianceB.value=maps.get(b)??u.radianceA.value
  u.skyMix.value=inside?0:w.storm>0?w.storm:T.MathUtils.smoothstep(w.day,late?.5:.06,late?1:.5)
  u.skyTurn.value.set(Math.cos(angle),Math.sin(angle))
}
export const reflectionGLSL=`
uniform sampler2D radianceA,radianceB;
uniform float skyMix;
uniform vec2 skyTurn;
vec3 reflectedSky(vec3 d,float rough){
  vec2 q=mat2(skyTurn.x,-skyTurn.y,skyTurn.y,skyTurn.x)*vec2(-d.z,d.x);
  float layer=floor(clamp(rough,0.,1.)*3.+.5);
  vec2 uv=vec2(.5+atan(q.y,q.x+.00001)*.15915494,
    .25*(layer+clamp(.5+asin(clamp(d.y,-1.,1.))*.31830989,.011,.989)));
  // 巢內或天色到達端點時，只讀真正參與混色的那張圖。
  vec3 a=vec3(0.),b=vec3(0.);
  if(skyMix<1.)a=texture2D(radianceA,uv).rgb;
  if(skyMix>0.)b=texture2D(radianceB,uv).rgb;
  return 4.*mix(a*a,b*b,clamp(skyMix,0.,1.));
}
`
