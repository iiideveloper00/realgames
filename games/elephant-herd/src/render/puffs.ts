import * as THREE from 'three'
import { G, fx, clamp } from '../core/g'
import type { FxEvent, Guide } from '../game/types'
import { ground, grassAt, depthAt } from '../world/land'
/** 塵土、撒沙、水花、泥、樹葉、光點、雨、地上的光路與到達圈 */
const MAX = 144, F = 15
export class Puffs {
  group = new THREE.Group(); private d = new Float32Array(MAX * F); n = 0; private geo: THREE.InstancedBufferGeometry; private at: THREE.InstancedInterleavedBuffer; private mesh: THREE.Mesh
  readonly markers=new THREE.Scene()
  readonly guideDepth={value:null as THREE.Texture|null}
  readonly viewport={value:new THREE.Vector2()}
  private rain: THREE.Mesh; private uRain = { value: 0 }; private path: THREE.Mesh; private pg: THREE.BufferGeometry; private ring: THREE.Mesh; private uRingA = { value: new THREE.Vector4() }; private uLight = { value: 1 }; private uFade = { value: 1 }
  /* 每粒：位置 3、速度 3、大小、長大、年齡、壽命、種類、亂數、色 3 */
  constructor(tex: THREE.Texture) {
    const q = this.geo = new THREE.InstancedBufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3)); q.setIndex([0, 1, 2, 2, 1, 3]); const B = this.at = new THREE.InstancedInterleavedBuffer(new Float32Array(MAX * 12), 12); B.setUsage(THREE.DynamicDrawUsage)
    q.setAttribute('aP', new THREE.InterleavedBufferAttribute(B, 4, 0)); q.setAttribute('aC', new THREE.InterleavedBufferAttribute(B, 4, 4)); q.setAttribute('aQ', new THREE.InterleavedBufferAttribute(B, 4, 8)); q.instanceCount = 0
    const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex }); fx(m, { key: 'puffs', uniforms:{guideDepth:this.guideDepth,viewport:this.viewport}, vertPars: 'attribute vec4 aP, aC, aQ; varying vec4 vC; varying vec3 vQ; varying vec2 localP;', vert: `vec3 cp = aP.xyz; vec3 toC = normalize( cameraPosition - cp ), rt = normalize( cross( vec3( 0.0, 1.0, 0.0 ), toC ) ), up = cross( toC, rt ); float s = sin( aQ.x ), c = cos( aQ.x ); vec2 k = vec2( position.x * c - position.y * s, position.x * s + position.y * c ) * aP.w; if ( aQ.z != 0.0 || aQ.w != 0.0 ) { /* 水滴沿著飛的方向拉長 */ vec2 v = vec2( aQ.z, aQ.w ); float l = length( v ); v /= l; k = v * position.y * aP.w * ( 1.0 + min( l * 0.28, 2.2 ) ) + vec2( v.y, -v.x ) * position.x * aP.w; } localP=position.xy;
      if(aQ.y<1.5)k*=vec2(1.51,.92);
      transformed = cp + rt * k.x + up * k.y; vC = aC; vQ = vec3( ( position.xy * 0.5 + 0.5 ) * 0.496 + 0.002 + vec2( mod( aQ.y, 2.0 ), 1.0 - floor( aQ.y * 0.5 ) ) * 0.5, aQ.y );`,
      fragPars: 'varying vec4 vC; varying vec3 vQ; varying vec2 localP; uniform sampler2D guideDepth; uniform vec2 viewport; uniform vec3 uSunC, uAmb[6];', frag: [['#include <map_fragment>', `vec4 t = texture2D( map, vQ.xy );
        float z=texture2D(guideDepth,gl_FragCoord.xy/viewport).r;
        float gap=.06/(1.-z*(1.-.06/900.))-1./gl_FragCoord.w;
        if(gap<=0. || (vQ.z>=1.5 && dot(localP,localP)>=.9801))discard;
        vec3 li = vQ.z > 2.5 ? vec3( 1.0 ) : uAmb[ 2 ] * 0.75 + uAmb[ 0 ] * 0.45 + uSunC * 0.17 * ( 0.4 + t.r ); vec3 bk = uFogSun * pow( max( dot( normalize( vFogW - cameraPosition ), uSunDir ), 0.0 ), 5.0 ) * (0.5+1.15*(1.-smoothstep(.19,.52,uSunDir.y))); diffuseColor = vec4( vC.rgb * ( li + ( vQ.z > 2.5 ? vec3( 0.0 ) : bk ) ) * ( vQ.z > 2.5 ? 1.0 : 0.55 + 0.75 * t.r ), t.g * vC.a );
        if(vQ.z<1.5){
          vec2 p=localP;
          vec2 wr=vec2(sin(p.y*7.+p.x*3.),cos(p.x*9.-p.y*4.));
          vec2 q=p+.115*wr+.068*sin(p.yx*16.+wr);
          float fade=1.-smoothstep(.54,.99,max(abs(p.x),abs(p.y)));
          float mist=exp(-3.6*dot(q,q))*(.37+.48*t.r+.15*wr.y);
          diffuseColor.a=vC.a*fade*mist*smoothstep(0.,.24,gap);
        }else{
          diffuseColor.a*=smoothstep(0.,.045,gap)*(1.-smoothstep(.61,.99,length(localP)));
        }`]] })
    m.depthTest=false
    this.mesh = new THREE.Mesh(q, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; this.mesh.matrixAutoUpdate = false
    // ---- 雨：全在顯示卡裡算，不傳資料
    { const N = 1500, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2]); const a = new Float32Array(N * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); g.setAttribute('aI', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = N
      const rm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...G, uRain: this.uRain } as never, vertexShader: `attribute vec4 aI; uniform float uTime, uRain; uniform vec3 uWind; varying float vA; void main() { vec3 B = vec3( 18.0, 11.0, 18.0 ); vec3 c = cameraPosition; vec3 v = vec3( uWind.x * uWind.z * 3.2, -13.0, uWind.y * uWind.z * 3.2 ); vec3 p = aI.xyz * B + v * ( uTime + aI.w ); p = c + ( fract( ( p - c ) / B ) - 0.5 ) * B; float d = distance( p, c );
        if(d<=1.15 || aI.w-.035>=uRain){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}
        vec3 dir = normalize( v ), sd = normalize( cross( dir, c - p ) ); float farDrop=smoothstep(2.,10.,d);
        float streak=(.13+.19*aI.z)*(1.-.42*farDrop);
        p+=sd*position.x*(.00085+.00042*d)+dir*position.y*streak;
        vA=smoothstep(1.15,2.65,d)*(1.-.68*farDrop)*(.24-.19*position.y)
          *smoothstep(aI.w-.035,aI.w+.035,uRain);
        gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 ); }`, fragmentShader: 'uniform vec3 uFogCol; varying float vA; void main() { gl_FragColor = vec4( uFogCol * 1.16 + 0.07, vA );\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })
      this.rain = new THREE.Mesh(g, rm); this.rain.frustumCulled = false; this.rain.renderOrder = 9; this.rain.matrixAutoUpdate = false; this.rain.visible = false }
    // ---- 貼地的箭頭朝目標流動
    { const g = this.pg = new THREE.BufferGeometry(), n = 64; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 4), 2).setUsage(THREE.DynamicDrawUsage)); const I: number[] = []; for (let i = 0; i < n - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); g.setIndex(I); g.setDrawRange(0, 0)
      const pm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...G, uL: this.uLight } as never, vertexShader: 'varying vec2 vU; varying float vD; void main() { vU = uv; vec4 p = viewMatrix * vec4( position, 1.0 ); vD = -p.z; gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec2 vU; varying float vD; uniform float uTime, uL; void main() {
        float s=(vU.y-uTime*1.5)/1.12;
        vec2 q=vec2(vU.x-.5,fract(s)-.5);
        float dart=abs(q.y-.11+.66*abs(q.x));
        float aa=min(.16,fwidth(dart));
        float a=(1.-smoothstep(.028,.104+aa,dart))*(1.-smoothstep(.16,.35,abs(q.x)));
        a*=smoothstep(.6,1.8,vU.y)*(1.-smoothstep(18.,40.,vD));
        gl_FragColor=vec4(1.,.83,.42,a*.83);\n#include <colorspace_fragment>\n}` })
      this.path = new THREE.Mesh(g, pm); this.path.frustumCulled = false; this.path.renderOrder = 7; this.path.matrixAutoUpdate = false }
    { const g = new THREE.CylinderGeometry(1, 1, 1, 40, 1, true).translate(0, 0.5, 0), rm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...G, uT: this.uRingA, uL: this.uLight, uF: this.uFade } as never, vertexShader: 'varying vec2 vU; uniform vec4 uT; void main() { vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4( uT.x + position.x * uT.w, uT.y + position.y * 0.42, uT.z + position.z * uT.w, 1.0 ); }', fragmentShader: 'varying vec2 vU; uniform float uTime, uL, uF; void main() { float a = pow( 1.0 - vU.y, 3.0 ) * ( 0.17 + 0.07 * sin( uTime * 3.2 ) ) + (1.0-smoothstep(0.0,0.10,vU.y)) * 0.26; gl_FragColor = vec4( vec3( 1.0, 0.74, 0.36 ) * a * uL * uF * smoothstep(.08,.9,.5+.5*sin(vU.x*37.699-uTime*1.9)), 1.0 );\n#include <colorspace_fragment>\n}' })
      this.ring = new THREE.Mesh(g, rm); this.ring.frustumCulled = false; this.ring.renderOrder = 7; this.ring.matrixAutoUpdate = false }
    this.group.add(this.rain)
    // Particles and guides sample the resolved depth after the lens, never its active attachment.
    this.markers.add(this.path,this.ring,this.mesh)
    for(const obj of [this.path,this.ring]){
      const mat=obj.material as THREE.ShaderMaterial
      mat.depthTest=false;mat.forceSinglePass=true
      Object.assign(mat.uniforms,{guideDepth:this.guideDepth,viewport:this.viewport})
      mat.fragmentShader='uniform sampler2D guideDepth; uniform vec2 viewport; '+mat.fragmentShader.replace('void main() {',
        'void main() { float sceneZ=texture2D(guideDepth,gl_FragCoord.xy/viewport).r;float contact=smoothstep(-.025,.045,.06/(1.-sceneZ*(1.-.06/900.))-1./gl_FragCoord.w);'
      ).replace('#include <colorspace_fragment>',obj===this.path?'gl_FragColor.a*=contact;\n#include <colorspace_fragment>':'gl_FragColor.rgb*=contact;\n#include <colorspace_fragment>')
    }
  }
  private add(x: number, y: number, z: number, vx: number, vy: number, vz: number, s: number, grow: number, life: number, kind: number, r: number, g: number, b: number) { const i = (this.n < MAX ? this.n++ : (Math.random() * MAX) | 0) * F, d = this.d; d[i] = x; d[i + 1] = y; d[i + 2] = z; d[i + 3] = vx; d[i + 4] = vy; d[i + 5] = vz; d[i + 6] = s; d[i + 7] = grow; d[i + 8] = 0; d[i + 9] = life; d[i + 10] = kind; d[i + 11] = Math.random() * 6.28; d[i + 12] = r; d[i + 13] = g; d[i + 14] = b }
  spawn(e: FxEvent) {
    const R = Math.random, c = (s: number) => (R() - 0.5) * s, p = e.p, dl = Math.hypot(e.dx, e.dy, e.dz)
    const green = G.uGreen.value, wet = G.uWet.value
    if (e.k === 'dust') { const n = Math.min(4, 1 + p * 2.2) * (1 - wet * 0.8) | 0; for (let i = 0; i < n; i++) this.add(e.x + c(0.4), e.y + 0.05, e.z + c(0.4), e.dx * 0.3 + c(0.7), 0.15 + R() * 0.45 * (0.5 + p), e.dz * 0.3 + c(0.7), 0.05 + R() * 0.07 + Math.min(1, p) * 0.09, 0.26 + Math.min(1, p) * 0.40, 0.7 + R() * 0.7, 0, 0.62, 0.43 - green * 0.05, 0.27) }
    else if (e.k === 'sand') { for (let i = 0; i < 16; i++) { const v = 0.75 + R() * 0.5; this.add(e.x, e.y, e.z, e.dx * v + c(1.5), e.dy * v + c(1.1), e.dz * v + c(1.5), 0.10 + R() * 0.10, 0.75, 0.8 + R() * 0.6, i % 3 ? 0 : 1, 0.74, 0.54, 0.34) } }
    else if (e.k === 'spray') { const n = Math.min(44, 20 + p * 18) | 0; for (let i = 0; i < n; i++) { const v = 0.65 + R() * 0.55; this.add(e.x + c(0.05), e.y, e.z + c(0.05), e.dx * v + c(dl * 0.22), e.dy * v + c(dl * 0.18), e.dz * v + c(dl * 0.22), 0.010 + R() * R() * 0.030, 0.01, 0.9 + R() * 0.5, 2, 1.25, 1.35, 1.45) } if (R() < 0.6) this.add(e.x, e.y, e.z, e.dx * 0.7 + c(0.9), e.dy * 0.7, e.dz * 0.7 + c(0.9), 0.07, 0.6, 0.6, 0, 0.85, 0.92, 0.97) }
    else if (e.k === 'splash') { const n = Math.min(22, 5 + p * 14) | 0; for (let i = 0; i < n; i++) { const a = R() * 6.28, v = 0.6 + R() * 1.4 * (0.6 + p); this.add(e.x + Math.cos(a) * 0.15, e.y, e.z + Math.sin(a) * 0.15, Math.cos(a) * v, 1.2 + R() * 2.4 * (0.5 + p), Math.sin(a) * v, 0.010 + R() * R() * 0.028, 0, 0.8 + R() * 0.4, 2, 1.15, 1.22, 1.28) } for (let i = 0; i < 3; i++) this.add(e.x + c(0.3), e.y + 0.05, e.z + c(0.3), c(0.6), 0.7, c(0.6), 0.07, 0.4, 0.5, 0, 0.62, 0.66, 0.70) }
    else if (e.k === 'mud') { for (let i = 0; i < 14; i++) this.add(e.x + c(0.2), e.y + 0.1, e.z + c(0.2), e.dx + c(2.2), e.dy + 1.4 + R() * 2.2, e.dz + c(2.2), 0.03 + R() * 0.05, 0, 0.9 + R() * 0.4, 2, 0.20, 0.13, 0.075) }
    else if (e.k === 'leaf') { for (let i = 0; i < 4; i++) this.add(e.x + c(0.8), e.y + c(0.5), e.z + c(0.8), c(1.6), 0.6 + R(), c(1.6), 0.018 + R() * 0.016, 0, 2 + R(), 4, 0.21, 0.13, 0.066) }
    else if (e.k === 'joy') { for (let i = 0; i < 12; i++) { const a = R() * 6.28; this.add(e.x + Math.cos(a) * 0.25, e.y, e.z + Math.sin(a) * 0.25, Math.cos(a) * 0.8, 0.9 + R() * 0.9, Math.sin(a) * 0.8, 0.05 + R() * 0.05, 0, 0.9 + R() * 0.6, 3, 1.6, 1.15, 0.55) } }
  }
  private ps = ''; private pathY = new Float32Array(64)
  guide(g: Guide, d: number, show: boolean) {
    const T = g.target; if (T) this.uFade.value = clamp((d - T.r) / 1.5, 0.12, 1); this.ring.visible = show && !!T; this.path.visible = show && g.n > 1; if (T) this.uRingA.value.set(T.x, ground(T.x, T.z) + depthAt(T.x, T.z) + 0.03, T.z, T.r)
    if (g.n > 1) { const n = Math.min(64, g.n), P = this.pg.attributes.position as THREE.BufferAttribute, U = this.pg.attributes.uv as THREE.BufferAttribute, a = P.array as Float32Array, u = U.array as Float32Array, q = g.path; const k = `${n},${q[0].toFixed(1)},${q[1].toFixed(1)},${q[n * 2 - 2].toFixed(1)},${q[n * 2 - 1].toFixed(1)},${q[n & ~1].toFixed(1)}`; if (k !== this.ps) { this.ps = k; let L = 0; for (let i = 0; i < n; i++) { const x = q[i * 2], z = q[i * 2 + 1], i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, i + 1); let dx = q[i1 * 2] - q[i0 * 2], dz = q[i1 * 2 + 1] - q[i0 * 2 + 1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; if (i) L += Math.hypot(x - q[i * 2 - 2], z - q[i * 2 - 1]); const y = this.pathY[i] = ground(x, z) + 0.07 + Math.min(0.55, grassAt(x, z) * 0.55), w = 0.40; a[i * 6] = x - dz * w; a[i * 6 + 1] = y; a[i * 6 + 2] = z + dx * w; a[i * 6 + 3] = x + dz * w; a[i * 6 + 4] = y; a[i * 6 + 5] = z - dx * w; u[i * 4] = 0; u[i * 4 + 1] = L; u[i * 4 + 2] = 1; u[i * 4 + 3] = L } P.clearUpdateRanges(); P.addUpdateRange(0, n * 6); U.clearUpdateRanges(); U.addUpdateRange(0, n * 4); P.needsUpdate = U.needsUpdate = true; this.pg.setDrawRange(0, (n - 1) * 6) } }
  }
  update(dt: number, rain: number, cam: THREE.Camera, light: number) {
    this.uRain.value = rain; this.rain.visible = rain > 0.01; this.uLight.value = clamp(light, 0.45, 1.2)
    const d = this.d, o = this.at.array as Float32Array, w = G.uWind.value, e = cam.matrixWorldInverse.elements; let k = 0
    for (let i = 0; i < this.n;) { const a = i * F, K = d[a + 10]; d[a + 8] += dt; if (d[a + 8] >= d[a + 9]) { this.n--; if (i < this.n) d.copyWithin(a, this.n * F, this.n * F + F); continue }
      if (K === 2) d[a + 4] -= 9.8 * dt; else if (K === 4) { d[a + 4] -= 2.4 * dt; const q = Math.exp(-2.2 * dt); d[a + 3] *= q; d[a + 4] *= q; d[a + 5] *= q } else if (K === 3) d[a + 4] -= 0.5 * dt; else { const q = Math.exp(-2.6 * dt); d[a + 3] = d[a + 3] * q + w.x * w.z * 1.1 * dt; d[a + 4] = d[a + 4] * q - (K === 1 ? 3.5 * dt : 0); d[a + 5] = d[a + 5] * q + w.y * w.z * 1.1 * dt }
      d[a] += d[a + 3] * dt; d[a + 1] += d[a + 4] * dt; d[a + 2] += d[a + 5] * dt; d[a + 6] += d[a + 7] * dt; const f = d[a + 8] / d[a + 9], b = k++ * 12, vx = d[a + 3], vy = d[a + 4], vz = d[a + 5]
      o[b] = d[a]; o[b + 1] = d[a + 1]; o[b + 2] = d[a + 2]; o[b + 3] = d[a + 6]; o[b + 4] = d[a + 12]; o[b + 5] = d[a + 13]; o[b + 6] = d[a + 14]; o[b + 7] = K === 0 ? 0.42 * Math.min(1, f * 8) * (1 - f) * (1 - f * 0.4) : K === 1 ? 0.8 * (1 - f) : K === 2 ? 0.75 * Math.min(1, (1 - f) * 4) : 1 - f; o[b + 8] = d[a + 11] + (K === 4 ? d[a + 8] * 4 : d[a + 8] * 0.3); o[b + 9] = K === 4 ? 2 : K; if (K === 2) { o[b + 10] = e[0] * vx + e[4] * vy + e[8] * vz; o[b + 11] = e[1] * vx + e[5] * vy + e[9] * vz } else o[b + 10] = o[b + 11] = 0; i++ }
    this.geo.instanceCount = k; this.mesh.visible = k > 0; if (k) { this.at.clearUpdateRanges(); this.at.addUpdateRange(0, k * 12); this.at.needsUpdate = true }
  }
}
