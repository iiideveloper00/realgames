import * as T from 'three'
import {tile} from '../core/ktx'
import {look} from './look'

export const clock={value:0}
export const bloom={value:0}
export const localLights={value:[
  new T.Vector4(9,15,-17,32),new T.Vector4(-24,6,1,17),
  new T.Vector4(-20,12,-26,24),new T.Vector4(0,0,0,0)
]}
/** One colour per lamp: warm earth by default, cold where fungus glows. */
export const warmth=[1,.68,.38]
export const lampTints={value:[0,1,2,3].map(()=>new T.Vector3(1,.68,.38))}
/** Growth of the sliced tower. x scales what stands above ground, y lights the newest room. */
export const rise={value:new T.Vector2(1,1)}
/** Light outside the shadow frustum: none inside the nest, full on the savanna. */
export const beyond={value:0}
const chunk=T.ShaderChunk as Record<string,string>
chunk.shadowmap_pars_fragment=chunk.shadowmap_pars_fragment
  .replace('#ifdef USE_SHADOWMAP','#ifdef USE_SHADOWMAP\n uniform float beyond;')
  .replaceAll('float shadow = 1.0;','float shadow = beyond;')
const maps={
  rock:tile('wall'),rockN:tile('wall_n'),clay:tile('mud'),clayN:tile('mud_n'),
  soil:tile('ground'),soilN:tile('ground_n'),hive:tile('comb'),hiveN:tile('comb_n')
}
export type Earth='field'|'tower'|'floor'|'ball'|'stone'|'spire'
/** Extend Three's lit material so the dirt receives the same filtered shadow
 * and spherical harmonics as the colony. Only the two dominant axes are read.
 * Balls and stones carry their texture along in local space. */
export function mud(mode:Earth='field',fungus=false) {
  const material=new T.MeshStandardMaterial({roughness:.91})
  const field=mode==='field',tower=mode==='tower',loose=mode==='ball'||mode==='stone'
  const baked=field||tower
  material.customProgramCacheKey=()=>'mud-'+mode+(fungus?'-fungus':'')
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,maps,{now:clock,lamps:localLights,tints:lampTints,rise,beyond})
    if (fungus) s.uniforms.bloom=bloom
    const vary='varying vec3 wp,wn; varying vec4 strata;\n'
    s.vertexShader=vary+(baked?'attribute vec4 earth;\n':'')+(tower?'uniform vec2 rise;\n':'')+s.vertexShader
    if (tower) s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      if(transformed.y>0.) transformed.y*=rise.x;
    `)
    s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      ${loose?'wp=transformed*4.2; wn=objectNormal;':`
      wp=(modelMatrix*${mode==='spire'?'instanceMatrix*':''}vec4(transformed,1.)).xyz;
      wn=normalize(inverseTransformDirection(transformedNormal,viewMatrix));`}
      strata=${baked?'earth':mode==='spire'?'vec4(1.,1.,-100.,0.)':'vec4(1.,1.,-100.,1.)'};
    `)
    if (fungus) s.vertexShader='attribute float arrival; varying float when;\n'+
      s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwhen=arrival;')
    s.fragmentShader=(fungus?'varying float when; uniform float bloom;\n':'')+vary+`
      uniform sampler2D rock,rockN,clay,clayN,soil,soilN,hive,hiveN;
      uniform vec4 lamps[4];
      uniform vec3 tints[4];
      uniform float now;
      uniform vec2 rise;
      vec3 triplanar(sampler2D tex,vec3 p,vec3 w){
        vec3 c=vec3(0.);
        if(w.x>0.) c+=w.x*texture2D(tex,p.zy).rgb;
        if(w.y>0.) c+=w.y*texture2D(tex,p.xz).rgb;
        if(w.z>0.) c+=w.z*texture2D(tex,p.xy).rgb;
        return c;
      }
    `+s.fragmentShader
    const soil=mode==='floor'?'true':field?'N.y>.68 && ragged<.4':mode==='stone'?'true':'false'
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      vec3 N=normalize(wn);
      vec3 weights=abs(N);
      float minor=min(weights.x,min(weights.y,weights.z));
      if(weights.x==minor) weights.x=0.;
      else if(weights.y==minor) weights.y=0.;
      else weights.z=0.;
      weights*=weights;
      weights/=max(dot(weights,vec3(1.)),.0001);
      vec3 uvw=wp*${tower?'.15':'.061'}+.028*sin(wp.zxy*.41);
      float variation=.96+.13*sin(wp.y*.67+sin(wp.x*.18))+.15*sin(wp.z*.14+wp.x*.09);
      float wetness=${field?'clamp(1.-(now-strata.z)*.09,0.,1.)':mode==='ball'?'.8':'0.'};
      // Ragged grains, not triangle edges, separate old earth from new mud.
      float ragged=strata.w+.34*(sin(wp.x*2.3+sin(wp.z*1.7)*2.)*sin(wp.z*2.9+wp.y*1.9))*step(.02,strata.w)*step(strata.w,1.98);
      bool garden=ragged>1.5;
      vec3 base,detail;
      if(${loose||mode==='floor'?'false':'garden'}){
        base=triplanar(hive,uvw*${tower?'.9':'1.6'},weights)*vec3(1.16,.95,.72);
        // Chewed straw is matt and tan; only its ridges catch the pale threads.
        base=mix(base,vec3(.33,.22,.13)*(.5+1.1*base.g),.55);
        detail=triplanar(hiveN,uvw*${tower?'.9':'1.6'},weights);
      }else if(${soil}){
        base=triplanar(soil,uvw,weights);
        detail=triplanar(soilN,uvw,weights);
      }else if(ragged>.4){
        base=triplanar(clay,uvw,weights);
        detail=triplanar(clayN,uvw,weights);
      }else{
        base=triplanar(rock,uvw,weights);
        detail=triplanar(rockN,uvw,weights);
      }
      ${tower?`
      if(strata.w<-.4){
        // Sliced earth: horizons of iron, clay and gravel, then a dry upper skin.
        float level=wp.y+1.1*sin(wp.x*.11+wp.z*.07)+.35*sin(wp.x*.47);
        float band=.5+.5*sin(level*.9+sin(level*.37)*2.1);
        vec3 deep=mix(vec3(.48,.37,.32),vec3(.84,.66,.52),band);
        vec3 gravel=triplanar(soil,uvw*2.1,weights);
        base=mix(base,triplanar(clay,uvw*1.4,weights),.4);
        base=mix(base,gravel*1.25,smoothstep(.5,1.,sin(level*.61+1.3)*(.55+.45*sin(wp.x*.21+wp.z*.27+level*.4)))*.8);
        base*=mix(deep,vec3(1.12,.95,.76),smoothstep(-2.2,.6,wp.y));
        base*=mix(1.,.62,smoothstep(-8.,-34.,wp.y));
      }`:''}
      ${field?'base=mix(vec3(dot(base,vec3(.35,.5,.15))),base,.8);':''}
      diffuseColor.rgb*=base*variation*mix(1.,strata.x*strata.x,${look.occlusion})*(1.-wetness*.42);
      diffuseColor.rgb*=${field?'vec3(1.08,.98,.9)':mode==='floor'?'vec3(1.3,.98,.55)':tower?'vec3(1.06,.87,.72)':mode==='ball'?'vec3(.98,.86,.76)':'vec3(1.25)'};
      vec3 wrap=vec3(0.);
      ${field?`for(int i=0;i<4;i++){
        vec3 delta=lamps[i].xyz-wp;
        float fall=max(0.,1.-length(delta)/max(.01,lamps[i].w));
        wrap+=fall*fall*max(0.,(dot(N,normalize(delta))+.58)/1.58)*tints[i];
      }
      totalEmissiveRadiance+=wrap*diffuseColor.rgb*${look.local};
      totalEmissiveRadiance+=vec3(1.,.27,.06)*max(-N.y,0.)*pow(1.-strata.y,2.)*${look.transmission}*(.4+base.r);
      if(garden) totalEmissiveRadiance+=base*vec3(.1,.11,.1);`:''}
      ${fungus?`
      float age=now-when;
      float flash=smoothstep(-.22,.08,age)*(1.-smoothstep(.08,.65,age));
      float lit=smoothstep(-.1,.6,age);
      float wave=smoothstep(.1,1.15,bloom-.026*length(wp-vec3(-16.,4.,-10.)));
      totalEmissiveRadiance+=vec3(.5,.84,1.)*(base*base*(wave*.95+lit*.42)+flash*.5)*(garden?1.:.3);
      `:''}
      ${tower?`
      float lit=max(strata.y,strata.z*rise.y);
      vec3 ember=mix(vec3(1.,.34,.075),vec3(1.,.63,.27),lit*lit);
      float inside=step(-.4,strata.w)*smoothstep(.5,.95,lit);
      totalEmissiveRadiance+=lit*lit*ember*base*(garden?vec3(1.5,1.75,2.):vec3(3.4))*(.3+.7*strata.x);
      diffuseColor.rgb*=1.-.8*inside;`:''}
    `)
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`
      vec2 grains=detail.xy-.5;
      ${loose?'':'if(distance(cameraPosition,wp)<36.) grains+=.24*(texture2D(clayN,uvw.xz*6.+uvw.y).xy-.5);'}
      vec3 bump=weights.x*vec3(0.,grains.y,grains.x)
        +weights.y*vec3(grains.x,0.,grains.y)+weights.z*vec3(grains,0.);
      normal=normalize(normal+mat3(viewMatrix)*bump*${look.grain*2});
      roughnessFactor=mix(.94,.3,wetness);
    `)
  }
  return material
}
