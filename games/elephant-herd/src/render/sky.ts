import * as THREE from 'three'
import { G, clamp } from '../core/g'
import { ktx } from '../core/ktx'
/** 天空：照片雲圖繞一圈（左右鏡像接起來所以沒有縫），上面加太陽、遠山剪影與地平線的霧。最後才畫，被擋住的地方不花時間 */
const cache = new Map<string, Promise<THREE.Texture>>()
export async function skyTex(n: string) {
  if(!cache.has(n))cache.set(n,ktx('tex/'+n+'.ktx2',true).then(t=>{
    t.wrapS=THREE.MirroredRepeatWrapping
    return t
  }).catch(e=>{cache.delete(n);throw e}))
  return cache.get(n)!
}
export const SKY_GLSL = /* glsl */`uniform sampler2D tSkyA, tSkyB; uniform vec4 uSky; /* 混合、A 增益、B 增益、漂移 */
vec3 skyCol( vec3 d, float bias ) { float az = atan( d.x, abs(d.z)<1e-7?1e-7:d.z ) / 3.14159265, a2 = az < 0.0 ? az + 2.0 : az; if ( fwidth( az ) > fwidth( a2 ) ) az = a2; /* 接縫兩側的取樣層級才會一致 */ float el = asin( clamp( d.y, -1.0, 1.0 ) ) * 0.7162; vec2 uv = vec2( az, clamp( el, 0.004, 0.985 ) ); vec2 u2 = vec2( uv.x + uSky.w, uv.y );
  vec3 photo=vec3(0.);
  if(uSky.x<1.)photo=texture2D(tSkyA,u2,bias).rgb*(uSky.y*(1.-uSky.x));
  if(uSky.x>0.)photo+=texture2D(tSkyB,u2,bias).rgb*(uSky.z*uSky.x);
  // A failed transcode or incomplete compressed texture must never produce a black dome.
  float h=smoothstep(.01,.73,d.y);
  vec3 zenith=mix(vec3(.085,.25,.54),vec3(.19,.17,.31),1.-smoothstep(.19,.48,uSunDir.y));
  zenith=mix(zenith,vec3(.20,.27,.36),uWet);
  vec3 air=mix(uFogCol,zenith,sqrt(h));
  if(!(dot(photo,vec3(.333))>.003)){
    vec2 p=d.xz/max(.12,d.y)+vec2(uSky.w*12.,0.);
    float cloud=sin(p.x*2.3+sin(p.y*3.))+sin(p.y*2.7+.5*sin(p.x*6.))+.32*sin(dot(p,vec2(8.,5.)));
    return mix(air,uFogCol*1.23,smoothstep(.35,1.67,cloud)*.67);
  }
  return max(mix(photo,air,.14),air*.18); }`
export const skyU = { tSkyA: { value: null as THREE.Texture | null }, tSkyB: { value: null as THREE.Texture | null }, uSky: { value: new THREE.Vector4(0, 1, 1, 0) } }
export class Sky {
  mesh: THREE.Mesh; private want = ''; private k = 0; private gA = 1; private gB = 1
  constructor() {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...G, ...skyU } as never,
      vertexShader: 'varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position, 1.0 ); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 vD; uniform vec3 uSunDir, uSunC, uFogCol, uFogSun; uniform float uTime,uWet; ${SKY_GLSL}
        float ridge( float a, float s ) { return sin( a * 3.0 + s ) * 0.5 + sin( a * 7.0 + s * 2.3 ) * 0.28 + sin( a * 17.0 + s * 4.1 ) * 0.11 + sin( a * 41.0 + s ) * 0.045 + sin( a * 97.0 ) * 0.018; }
        void main() { vec3 d = normalize( vD ); vec3 c = skyCol( d, 0.0 ); float s = clamp( dot( d, uSunDir ), 0.0, 1.0 ), lum = dot( c, vec3( 0.33 ) );
          c += uFogSun * ( pow( s, 7.0 ) * 0.22 + pow( s, 60.0 ) * 0.45 ) * ( 0.4 + lum ); c += uSunC * smoothstep( 0.99955, 0.99978, s ) * 2.2;
          float az = atan( d.x, abs(d.z)<1e-7?1e-7:d.z ), el = d.y; vec3 fogc = mix( uFogCol, uFogSun, pow( s, 8.0 ) * 0.85 );
          c = mix( fogc, c, smoothstep( -0.01, 0.20, el ) );
          /* 遠山：兩層丘陵，西南方一座帶雪的平頂大山 */
          // Even the highest peak plus its soft edge is below .15.
          if(el<.15){
          float h1 = 0.084 + 0.036 * ridge( az, 1.0 ), h2 = 0.049 + 0.020 * ridge( az * 2.0, 4.0 ); float ma = abs( az + 2.35 ); float mt = 0.150 / ( 1.0 + pow( max( ma - 0.055, 0.0 ) / 0.20, 1.7 ) ) + 0.0035 * ridge( az * 7.0, 2.0 ) - 0.012; float mk = 1.0-smoothstep(mt-.0016,mt+.0016,el);
          vec3 blue = mix( uFogCol * 0.72, vec3( dot( uFogCol, vec3( 0.33 ) ) ) * vec3( 0.62, 0.72, 0.92 ), 0.6 ); float snow = smoothstep( 0.100, 0.132, el + 0.010 * ridge( az * 9.0, 1.0 ) + 0.005 * ridge( az * 33.0, 3.0 ) ); c = mix( c, mix( mix( fogc, blue, 0.62 ), uFogCol * 0.35 + vec3( 0.62, 0.64, 0.70 ) * ( 0.5 + 0.5 * dot( uFogCol, vec3( 0.33 ) ) ), snow * 0.55 ), mk * smoothstep( 0.0, 0.10, el ) * 0.80 );
          c = mix( c, mix( fogc, blue * 0.92, 0.42 ), 1.0-smoothstep(h1-.0014,h1+.0014,el) ); c = mix( c, mix( fogc, blue * 0.68, 0.67 ), 1.0-smoothstep(h2-.0014,h2+.0014,el) );
          c = mix( c, fogc, 1.0-smoothstep(-.005,.028,el) );
          }
          if(uWet>.01 && el<.34){
            float drift=az+.009*uTime+.12*el;
            float curtain=smoothstep(-.28,.7,ridge(drift*3.,2.)+.19*ridge(drift*17.,3.));
            c=mix(c,uFogCol*vec3(.88,.98,1.12),curtain*uWet*(1.-smoothstep(.04,.34,el))*.63);
          }
          gl_FragColor = vec4( c, 1.0 );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.matrixAutoUpdate = false
  }
  /** 換天空：圖到了才開始淡入 */
  set(n: string, gain: number, now = false) { if (this.want === n) { this.gB = gain; return Promise.resolve() } this.want = n; return skyTex(n).catch(()=>null).then((t) => { if (this.want !== n) return; if(!t){this.want='';return} if (now || !skyU.tSkyB.value) { skyU.tSkyA.value = skyU.tSkyB.value = t; this.gA = this.gB = gain; this.k = 1; return } if (this.k < 0.5) { /* 還在前一次淡入：從目前比較明顯的那張開始 */ } else { skyU.tSkyA.value = skyU.tSkyB.value; this.gA = this.gB } skyU.tSkyB.value = t; this.gB = gain; this.k = 0 }) }
  update(dt: number) { this.k = clamp(this.k + dt / 5); const e = this.k * this.k * (3 - 2 * this.k); const u = skyU.uSky.value; u.x = e; u.y = this.gA; u.z = this.gB; u.w = G.uTime.value * 0.00022 }
}
