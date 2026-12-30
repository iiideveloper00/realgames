import {groundMaps,openLight} from './scenery'
import * as T from 'three'
import {earthColor,earthSurface} from '../core/ktx'
import {look} from './look'

export const chamberLevel={value:1}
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
export const beyond=openLight
const chunk=T.ShaderChunk as Record<string,string>
// r186 uses five rotated Vogel samples for directional PCF. The hardware
// filters each comparison over four texels. Keep the footprint (rms radius
// sqrt(.5)) with a fixed, rotated four-point pattern and no per-pixel trig.
chunk.shadowmap_pars_fragment=chunk.shadowmap_pars_fragment
  .replace('#ifdef USE_SHADOWMAP','#ifdef USE_SHADOWMAP\n uniform float beyond;')
  .replaceAll('float shadow = 1.0;','float shadow = beyond;')
  .replace(/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;[^}]*?\) \* 0\.2;/,`
    vec2 r=shadowRadius/shadowMapSize;
    vec2 u=vec2(.65,.28)*r,v=vec2(-.28,.65)*r;
    shadow=.25*(texture(shadowMap,vec3(shadowCoord.xy+u,shadowCoord.z))+
                texture(shadowMap,vec3(shadowCoord.xy-u,shadowCoord.z))+
                texture(shadowMap,vec3(shadowCoord.xy+v,shadowCoord.z))+
                texture(shadowMap,vec3(shadowCoord.xy-v,shadowCoord.z)));`)
// Direct irradiance is zero on the unlit side. Keep the existing frustum
// fallback (dark inside, light outdoors) even on distant cutaway views.
chunk.lights_fragment_begin=chunk.lights_fragment_begin.replace(
  /(getDirectionalLightInfo\( directionalLight, directLight \);)([^]*?RE_Direct\([^;]+;)/,
  '$1\nif(dot(geometryNormal,directLight.direction)>0.) {\n$2\n}')
  .replace('directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap',
    'directLight.visible && receiveShadow && dot(geometryPosition,geometryPosition)<40000. ) ? getShadow( directionalShadowMap')
const maps={earthColor,earthSurface}
export type Earth='field'|'tower'|'floor'|'ball'|'stone'|'spire'
/** Extend Three's lit material so the dirt receives the same filtered shadow
 * and spherical harmonics as the colony. Axis weights fade to zero before we drop a sample.
 * Balls and stones carry their texture along in local space. */
export function mud(mode:Earth='field',fungus=false,breached=false) {
  const material=new T.MeshStandardMaterial({roughness:.91})
  const field=mode==='field',tower=mode==='tower',loose=mode==='ball'||mode==='stone'
  const baked=field||tower
  material.customProgramCacheKey=()=>breached?'sunlit-wall':'mud-'+mode+(fungus?'-fungus':'')
  material.onBeforeCompile=s=>{
    Object.assign(s.uniforms,maps,groundMaps,{chamberLevel,now:clock,lamps:localLights,tints:lampTints,rise,beyond})
    if (fungus) s.uniforms.bloom=bloom
    const vary='varying vec3 wp,wn; varying vec4 strata;\n'+(field?'varying float broadTint;\n':'')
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
      ${field?'broadTint=.13*sin(wp.z*.14+wp.x*.09);':''}
    `)
    if (fungus) s.vertexShader='attribute float arrival; varying float when;\n'+
      s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwhen=arrival;')
    s.fragmentShader=(fungus?'varying float when; uniform float bloom;\n':'')+vary+`
      uniform highp sampler2DArray earthColor,earthSurface;
      uniform sampler2D soil,soilN,crack,crackN,chips,chipsN;
      uniform float scanFade,chamberLevel;
      uniform vec4 lamps[4];
      uniform vec3 tints[4];
      uniform float now;
      uniform vec2 rise;
      struct Dirt { vec3 rgb; vec3 bump; float rough; };
      void axisSample(inout Dirt d,float layer,float w,vec2 uv,vec2 dx,vec2 dy,vec3 U,vec3 V,bool colorOnly){
        if(w<=0.) return;
        vec3 coord=vec3(uv,layer);
        d.rgb+=w*textureGrad(earthColor,coord,dx,dy).rgb;
        if(colorOnly) return;
        vec3 nr=textureGrad(earthSurface,coord,dx,dy).rgb;
        d.bump+=w*((nr.r-.5)*U+(nr.g-.5)*V);
        d.rough+=w*nr.b;
      }
      Dirt sampleDirt(float k,vec3 p,vec3 w,vec3 dx,vec3 dy,bool colorOnly){
        Dirt d=Dirt(vec3(0.),vec3(0.),0.);
        // Drop weak axes smoothly. Retain three-way corners to avoid a seam
        // when similarly weighted projections exchange rank.
        w*=smoothstep(vec3(.015),vec3(.05),w);
        w/=dot(w,vec3(1.));
        vec3 X=vec3(1,0,0),Y=X.zxy,Z=X.yzx;
        axisSample(d,k,w.x,p.zy,dx.zy,dy.zy,Z,Y,colorOnly);
        axisSample(d,k,w.y,p.xz,dx.xz,dy.xz,X,Z,colorOnly);
        axisSample(d,k,w.z,p.xy,dx.xy,dy.xy,X,Y,colorOnly);
        return d;
      }
    `+s.fragmentShader
    s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','const float metalnessFactor=0.;')
      .replace('#include <map_fragment>',`
      vec3 N=normalize(wn);
      vec3 weights=N*N;
      weights=max(weights*weights-.018,vec3(0.));
      weights/=dot(weights,vec3(1.));
      vec3 uvw=wp*${tower?'.149':'.056'}+.042*sin(wp.zxy*.23+sin(wp.yzx*.083));
      vec3 du=dFdx(uvw),dv=dFdy(uvw);
      float variation=.98+.085*sin(wp.y*.67+sin(wp.x*.18))+${field?'broadTint':'.13*sin(wp.z*.14+wp.x*.09)'};
      float wetness=${field?'1.-smoothstep(.3,14.,now-strata.z)':mode==='ball'?'.89':'0.'};
      float ragged=strata.w;
      // The jitter is bounded by .18. Only material boundaries can change.
      if((ragged>.01 && ragged<.96) || (ragged>1.11 && ragged<1.97))
        ragged+=.18*sin(wp.x*2.3+sin(wp.z*1.7)*2.)*sin(wp.z*2.9+wp.y*1.9);
      bool garden=ragged>1.5;
      float groundMix=${field?'smoothstep(.51,.835,N.y+.063*sin(wp.z*.72+wp.x*.32))':mode==='floor'||mode==='stone'?'1.':'0.'};
      float clayMix=${field?'smoothstep(.19,.78,ragged)':mode==='ball'||mode==='spire'?'1.':'0.'};
      float mycelium=${baked?'smoothstep(1.29,1.79,ragged)':'0.'};
      float layer=mycelium>=1.?3.:clayMix>=1.?1.:groundMix>=1.?2.:0.;
      float alt=mycelium>0.?3.:clayMix>0.?1.:2.;
      float blend=mycelium>0.?mycelium:clayMix>0.?clayMix:groundMix;
      Dirt dirt=Dirt(vec3(0.),vec3(0.),0.);
      bool oldSurface=${tower?'strata.w<-.4 || scanFade<1. || mycelium>0.':loose?'true':'scanFade<1. || mycelium>0.'};
      if(oldSurface) dirt=sampleDirt(layer,uvw,weights,du,dv,false);
      if(oldSurface && blend>0. && blend<1.) {
        Dirt b=sampleDirt(alt,uvw,weights,du,dv,false);
        dirt.rgb=mix(dirt.rgb,b.rgb,blend);
        dirt.bump=mix(dirt.bump,b.bump,blend);
        dirt.rough=mix(dirt.rough,b.rough,blend);
      }
      ${field||tower||mode==='floor'||mode==='spire'?`
      // Select the dominant plane once, then blend by scanned height and AO.
      vec2 st=weights.x>max(weights.y,weights.z)?wp.zy:weights.y>weights.z?wp.xz:wp.xy;
      vec2 q=st*${tower?'.12':'.048'}+.019*sin(st.yx*.42);
      vec2 dx=dFdx(q),dy=dFdy(q);
      float bank=sin(.19*st.x+.7*sin(.37*st.y))+.54*sin(st.y*.31-st.x*.16);
      float bare=groundMix*(1.-clayMix);
      float coating=(1.-mycelium)*${tower?'step(-.4,strata.w)':'1.'};
      if(scanFade>0. && coating>.01) {
        vec4 a=textureGrad(soil,q,dx,dy),b=textureGrad(soilN,q,dx,dy);
        ${field||mode==='floor'?`if(bare>.02) {
          vec2 c=q*.71+vec2(.3,.7);
          // Height is in [0,1]. Test its upper bound before reading a layer,
          // then only fetch the normal/roughness/AO if it contributes.
          if(bank+2.2*(1.-a.a)>-.11) {
            vec4 hard=textureGrad(crack,c,dx*.71,dy*.71);
            float k=bare*smoothstep(-.11,.18,bank+2.2*(hard.a-a.a))*${field?'.035':'1.'};
            if(k>0.) {
              a=mix(a,hard,k);
              b=mix(b,textureGrad(crackN,c,dx*.71,dy*.71),k);
            }
          }
          float chipsBank=-bank+.67*sin(st.x*.6);
          if(chipsBank+3.4*(1.-a.a)>.86) {
            vec4 splinters=textureGrad(chips,q*1.27,dx*1.27,dy*1.27);
            float w=bare*smoothstep(.86,1.12,chipsBank+3.4*(splinters.a-a.a));
            if(w>0.) {
              a=mix(a,splinters,w);
              b=mix(b,textureGrad(chipsN,q*1.27,dx*1.27,dy*1.27),w);
            }
          }
        }`:''}
        float cover=coating*scanFade;
        vec3 tint=mix(vec3(.86,.52,.32),vec3(1.09,.88,.64),bare);
        dirt.rgb=mix(dirt.rgb,a.rgb*tint*(.58+.49*b.a),cover);
        vec2 slope=b.xy-.5;
        dirt.bump=mix(dirt.bump,weights.x*vec3(0.,slope.y,slope.x)+weights.y*vec3(slope.x,0.,slope.y)+weights.z*vec3(slope,0.),cover);
        dirt.rough=mix(dirt.rough,b.z,cover);
      }
      // The mud array holds randomly packed, warped pellets (surfaces.py).
      // Use a second physical scale independent of the scan and its layer borders.
      ${mode==='floor'?'':`float wall=coating*${field?'1.':'(1.-bare)'};
      vec2 bed=mat2(.079,.051,-.051,.079)*st+.014*sin(st.yx*1.14+bank);
      vec2 bx=dFdx(bed),by=dFdy(bed);
      if(wall>.02) {
        vec3 nr=textureGrad(earthSurface,vec3(bed,1.),bx,by).rgb;
        float detail=wall*(1.-smoothstep(38.,80.,length(vViewPosition)));
        float bead=0.;
        ${field?'':'if(detail>0.)'} bead=textureGrad(earthColor,vec3(bed,1.),bx,by).r;
        // Polished traffic lanes follow the source, ramp, crown and guard gates.
        float lane=0.;
        ${field?`
        if(chamberLevel<1.5) lane=min(abs(wp.z+2.5+.146*wp.x),abs(wp.x+24.-.33*wp.z)+max(0.,-wp.z));
        else if(chamberLevel<2.5) lane=min(abs(wp.z-12.),abs(wp.x+31.));
        else if(chamberLevel<4.5) lane=abs(length(wp.xz)-(chamberLevel<3.5?24.:16.));
        else if(chamberLevel<5.5) lane=abs(wp.z-.0014*wp.x*wp.x);
        else lane=min(abs(wp.x),abs(abs(wp.x)-30.));
        `:''}
        float tread=bare*wall*(1.-smoothstep(.56,3.4,lane+.65*bank+.58*(nr.g-.5)));
        float relief=detail*(1.-.52*tread);
        ${field?`
        // Keep height and pores from the scan without painting leaf-green islands.
        float iron=clamp(dot(dirt.rgb,vec3(.48,.42,.1)),.025,.46);
        vec3 clay=vec3(1.,.415,.206)*(.046+.39*iron+.36*bead);
        dirt.rgb=mix(dirt.rgb,clay,wall*(.49+.51*groundMix));
        `:''}
        dirt.rgb*=1.+relief*clamp((bead-.24)*1.46,-.32,.47)-.16*tread;
        vec2 slope=relief*(nr.xy-.5)*.93;
        ${field?'dirt.bump*=1.-.74*relief;':''}
        dirt.bump+=weights.x*vec3(0.,slope.y,slope.x)+weights.y*vec3(slope.x,0.,slope.y)+weights.z*vec3(slope,0.);
        wetness=max(wetness,wall*(.76*smoothstep(.54,1.34,bank+.65*(.69-nr.z))+.18*tread));
        dirt.rough=mix(dirt.rough,.85-.32*tread,wall*.64);
      }`}`:''}
      vec3 base=dirt.rgb;
      float dry=groundMix*(1.-clayMix)*(1.-mycelium);
      base*=mix(vec3(.85,.77,.70),${field?'vec3(.98,.89,.79)':'vec3(1.18,1.27,1.16)'},dry);
      base=mix(base,vec3(.93,1.,1.03)*(.08+dot(base,vec3(.29,.63,.08))),mycelium);
      base*=mix(vec3(1.),vec3(.46,.34,.29),wetness);
      ${tower?`
      if(strata.w<-.4){
        // Sliced earth: horizons of iron, clay and gravel, then a dry upper skin.
        float level=wp.y+1.1*sin(wp.x*.11+wp.z*.07)+.35*sin(wp.x*.47);
        float band=.5+.5*sin(level*.9+sin(level*.37)*2.1);
        vec3 deep=mix(vec3(.48,.37,.32),vec3(.84,.66,.52),band);
        vec3 gravel=sampleDirt(2.,uvw*2.1,weights,du*2.1,dv*2.1,true).rgb;
        base=mix(base,gravel,.28);
        base=mix(base,gravel*1.25,smoothstep(.5,1.,sin(level*.61+1.3)*(.55+.45*sin(wp.x*.21+wp.z*.27+level*.4)))*.8);
        base*=mix(deep,vec3(.77,.56,.4),smoothstep(-2.2,.6,wp.y));
        base*=mix(1.,.62,1.-smoothstep(-34.,-8.,wp.y));
      }`:''}
      ${field?'base=mix(vec3(dot(base,vec3(.35,.5,.15))),base,.94);':''}
      diffuseColor.rgb*=base*variation*mix(1.,strata.x*strata.x,${look.occlusion});
      diffuseColor.rgb*=vec3(1.04,1.035,1.02);
      vec3 wrap=vec3(0.);
      ${field?`for(int i=0;i<4;i++){
        vec3 delta=lamps[i].xyz-wp;
        float d2=dot(delta,delta),r=lamps[i].w;
        if(d2<r*r && r>0.) {
          float inv=inversesqrt(max(d2,1.e-10));
          float fall=1.-d2*inv/r;
          wrap+=fall*fall*max(0.,(dot(N,delta)*inv+.58)/1.58)*tints[i];
        }
      }
      totalEmissiveRadiance+=wrap*diffuseColor.rgb*${look.local};
      totalEmissiveRadiance+=vec3(.31,.56,.95)*max(-N.y,0.)*pow(1.-strata.y,2.)*${look.transmission}*(.4+base.r);
      if(garden) totalEmissiveRadiance+=base*vec3(.1,.11,.1);`:''}
      ${breached?`
      vec3 gapDelta=wp-lamps[0].xyz+vec3(0.,4.,4.);
      float wallGlow=smoothstep(16.,20.,.0014*wp.x*wp.x-wp.z)*max(0.,wn.z);
      float rimLight=1.-smoothstep(9.,19.,length(gapDelta.xy));
      totalEmissiveRadiance+=vec3(1.,.55,.23)*wallGlow*(.04+rimLight*step(25.,lamps[0].w)*.85)*(.53+base.r);
      `:''}
      ${fungus?`
      float age=now-when;
      float flash=smoothstep(-.22,.08,age)*(1.-smoothstep(.08,.65,age));
      float lit=smoothstep(-.1,.6,age);
      float wave=smoothstep(.1,1.15,bloom-.026*length(wp-vec3(-16.,4.,-10.)));
      totalEmissiveRadiance+=vec3(.5,.84,1.)*(base*base*(wave*.95+lit*.42)+flash*.5)*(garden?1.:.3);
      `:''}
      ${tower?`
      float lit=max(strata.y,strata.z*rise.y);
      vec3 ember=mix(vec3(1.,.34,.085),vec3(1.,.61,.24),lit*lit);
      ember*=.97+.03*sin(now*2.1+wp.x*.43+wp.y*.22);
      float inside=step(-.4,strata.w)*smoothstep(.5,.95,lit);
      totalEmissiveRadiance+=lit*lit*ember*base*(garden?.82:2.1)*(.3+.7*strata.x);
      diffuseColor.rgb*=1.-.8*inside;`:''}
    `)
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`
      vec3 bump=dirt.bump;
      if(length(vViewPosition)<36.) {
        vec3 fine=uvw*5.73+wp.yzx*.023;
        vec2 m=weights.x>max(weights.y,weights.z)?fine.zy:weights.y>weights.z?fine.xz:fine.xy;
        vec2 micro=texture(earthSurface,vec3(m,2.)).rg-.5;
        bump+=.42*(1.-smoothstep(24.,36.,length(vViewPosition)))*(weights.x*vec3(0.,micro.y,micro.x)+weights.y*vec3(micro.x,0.,micro.y)+weights.z*vec3(micro,0.));
      }
      bump-=N*dot(N,bump);
      normal=normalize(normal+mat3(viewMatrix)*bump*${look.grain*2});
      roughnessFactor=mix(dirt.rough,.21+.17*dirt.rough,wetness);
    `)
  }
  return material
}
