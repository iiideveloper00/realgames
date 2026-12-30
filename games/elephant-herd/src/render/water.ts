import * as THREE from 'three'
import { G, fx } from '../core/g'
import { LM, WATER, riverZ } from '../world/land'
import { LAND_GLSL, U } from './gland'
import { SKY_GLSL, skyU } from './sky'
/** 水：水塘、大河、挖出來的井同一種材質。深淺直接讀地形，岸邊自然變淺；倒映真正的天空 */
export class Water {
  mesh: THREE.Mesh; wells: THREE.Mesh; private wg: THREE.InstancedBufferGeometry; rip = { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 0, -99)) }; private ri = 0
  constructor(nrm: THREE.Texture) {
    const P: number[] = [], F: number[] = [], I: number[] = [], disc = (cx: number, cz: number, y: number, r: number) => { const o = P.length / 3; P.push(cx, y, cz); F.push(0); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; P.push(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r); F.push(0); I.push(o, o + 1 + (i + 1) % 28, o + 1 + i) } }; disc(LM.pond[0], LM.pond[1], WATER.pond, 29)
    for (let i = 0; i <= 64; i++) { const x = -330 + i * 10.3, z = riverZ(x), o = P.length / 3; P.push(x, WATER.river, z - 24, x, WATER.river, z + 24); F.push(1, 1); if (i < 64) I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(F, 1)); g.setIndex(I)
    const mat = (well: boolean) => { const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }); return fx(m, { key: 'water' + (well ? 'w' : ''), uniforms: { ...U, ...skyU, tWN: { value: nrm }, uRip: this.rip, uSunC: G.uSunC },
      vertPars: `${well ? 'attribute vec4 aW; varying vec2 vBasin;' : 'attribute float aF;'} varying float vFl;`, vert: well ? 'vBasin=position.xz; transformed = vec3( aW.x + position.x * aW.z, aW.y, aW.w + position.z * aW.z ); vFl = 0.0;' : 'vFl = aF;',
      fragPars: `${LAND_GLSL} ${SKY_GLSL} ${well?'varying vec2 vBasin;':''} uniform sampler2D tWN; uniform vec4 uRip[8]; uniform vec3 uSunC; uniform vec3 uAmb[6]; varying float vFl;`,
      frag: [['#include <map_fragment>', `vec2 p = vFogW.xz; float dep = vFogW.y - hAt( p ).x; if ( dep < 0.0 ) discard; vec3 V = cameraPosition - vFogW; float dist = length( V ); V /= dist;
        vec2 fl = vec2( - uTime * 0.55 * vFl, 0.0 ); vec2 a = texture2D( tWN, ( p - fl ) * 0.21 + uTime * 0.012 ).xy, b = texture2D( tWN, ( p - fl * 1.25 ) * vec2( 0.47, 0.55 ) - uTime * vec2( 0.017, 0.011 ) ).xy; vec2 n2 = ( a + b - 1.0 ) * ( 0.16 + 0.20 * vFl + 0.4 * uWet ) * mix( 1.0, 0.4, smoothstep( 10.0, 80.0, dist ) );
        for ( int i = 0; i < 8; i ++ ) { float t = uTime - uRip[ i ].w; if ( t > 0.0 && t < 3.0 ) { vec2 e = p - uRip[ i ].xy; float l = length( e ), q = l - t * 1.5; float w = exp( - q * q * 5.0 ) * sin( q * 14.0 ) * uRip[ i ].z * ( 1.0 - t / 3.0 ); n2 += e / max( l, 0.05 ) * w * 0.8; } }
        if ( uWet > 0.05 ) { vec2 c = floor( p * 3.0 ), f = fract( p * 3.0 ) - 0.5; float r = h21( c ), t = fract( uTime * 1.3 + r * 7.0 ), l = length( f ); n2 += f / max( l, 0.03 ) * exp( - (l-t*.45)*(l-t*.45)*256.0 ) * ( 1.0 - t ) * uWet * 1.1 * step( dist, 30.0 ); }
        vec3 N = normalize( vec3( n2.x, 1.0, n2.y ) ); float fr = 0.03 + 0.97 * pow( 1.0 - max( dot( N, V ), 0.0 ), 5.0 ); vec3 R = reflect( - V, N ); R.y = abs( R.y ) + 0.02; vec3 rc = mix( uFogCol, skyCol( normalize( R ), 1.5 ), smoothstep( 0.0, 0.2, R.y ) );
        float cl = 1.0 - exp( - dep * 2.3 ); vec3 body = mix( vec3( 0.250, 0.190, 0.110 ), vec3( 0.060, 0.070, 0.045 ), cl ) * ( uAmb[ 2 ] * 1.2 + uSunC * max( uSunDir.y, 0.05 ) * 0.30 );
        float sp = pow( max( dot( R, uSunDir ), 0.0 ), mix(420.,140.,uWet) ); vec3 c = mix( body, rc, clamp( fr * 0.92, 0.0, 1.0 ) ) + uSunC * sp * 0.9;
        float foam = (1.0-smoothstep(0.0,0.10,dep+(a.x-.5)*.12)) * 0.22; c += foam * uAmb[ 2 ]; diffuseColor = vec4( c, clamp( smoothstep( 0.0, 0.09, dep ) * mix( 0.55, 0.97, cl ) + fr * 0.4, 0.0, 1.0 ) * smoothstep( 0.0, 0.05, dep ) );
        ${well?`
          // Round pool inside the metre-spaced ground grid. Break up the muddy lip.
          float radius=length(vBasin)+.042*(a.x+b.y-1.);
          float edge=max(smoothstep(.69,.96,radius),1.-smoothstep(.015,.16,dep));
          vec3 silt=vec3(.18,.108,.058)*(.8+.4*b.x)*(uAmb[2]+uSunC*.24);
          vec3 reflection=mix(body,rc,.14+.33*fr)+uSunC*sp*.28;
          diffuseColor=vec4(mix(reflection,silt,edge),(.83+.12*fr)
            *smoothstep(0.,.036,dep)*(1.-smoothstep(.86,1.,radius)));
        `:''}`]] }) }
    this.mesh = new THREE.Mesh(g, mat(false)); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.renderOrder = 6
    const d = new THREE.CircleGeometry(1, 36).rotateX(-Math.PI / 2), w = this.wg = new THREE.InstancedBufferGeometry(); w.setAttribute('position', d.attributes.position); w.setAttribute('normal', d.attributes.normal); w.setIndex(d.index); w.setAttribute('aW', new THREE.InstancedBufferAttribute(new Float32Array(16), 4)); w.instanceCount = 0; this.wells = new THREE.Mesh(w, mat(true)); this.wells.frustumCulled = false; this.wells.matrixAutoUpdate = false; this.wells.renderOrder = 6
  }
  ripple(x: number, z: number, p: number) { this.rip.value[this.ri++ & 7].set(x, z, Math.min(1, 0.25 + p * 0.5), G.uTime.value) }
  setWells(W: readonly { x: number; z: number; r: number; level: number }[]) { const a = this.wg.attributes.aW as THREE.InstancedBufferAttribute, n = Math.min(4, W.length); for (let i = 0; i < 4; i++) { const w = W[i], u = U.uWell.value[i]; if (i < n) { a.setXYZW(i, w.x, w.level, w.r * .73, w.z); u.set(w.x, w.z, w.r, w.level) } else u.z = 0 } this.wg.instanceCount = n; this.wells.visible = n > 0; if (n) a.needsUpdate = true }
}
