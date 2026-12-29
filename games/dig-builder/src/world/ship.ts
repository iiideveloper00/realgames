import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Scene } from '@babylonjs/core/scene';
import type { V2 } from '../geo/build';
import { cargoShip, HULL } from './vessel';
import { swell } from './sea';
import { BERTH } from './portland';
import { clamp, damp, smooth, wrapPi } from '../core/util';

const COL = [HULL.navy, HULL.green, HULL.red, HULL.teal];
/** 會照玩家畫的線走的貨輪；線的盡頭在泊位旁邊就自己靠上去 */
export class Ship {
  n: TransformNode; x = 0; z = 90; yaw = Math.PI; v = 0; path: V2[] = []; state: 'sail' | 'dock' | 'moored' | 'leave' | 'off' = 'off'; private yv = 0; private k = 0; private from = [0, 0, 0]; private hulls: Mesh[] = []; on = 0; private roll = 0; readonly half = 12.5; onDock?: () => void; vmax = 5.4;
  constructor(readonly scene: Scene, readonly paint: PBRMaterial, readonly cast: (m: Mesh) => void) { this.n = new TransformNode('ship', scene); this.skin(0); this.n.setEnabled(false); }
  /** 連續引水前在遮幕內備好船身，不在上一艘離港那一格才建模型。 */
  async prepare() {
    const old = this.on;
    for (let i = 0; i < COL.length; i++) if (!this.hulls[i]) {
      this.skin(i); await new Promise(r => setTimeout(r));
    }
    this.skin(old);
  }
  skin(i: number) { i %= COL.length; this.on = i; if (!this.hulls[i]) { const m = this.hulls[i] = cargoShip(COL[i], 1, i * 5).mesh('ship' + i, this.scene, this.paint); m.parent = this.n; m.receiveShadows = true; m.isPickable = false; this.cast(m); } this.hulls.forEach((m, k) => m?.setEnabled(k === i)); }
  inbound=false;
  spawn(x: number, z: number, yaw: number) { this.inbound=false; this.x = x; this.z = z; this.yaw = yaw; this.v = 0; this.yv = 0; this.path = []; this.state = 'sail'; this.n.setEnabled(true); this.pose(0); }
  off() { this.state = 'off'; this.n.setEnabled(false); }
  moor() { Object.assign(this, { x: BERTH.x, z: BERTH.z, yaw: BERTH.yaw, v: 0, path: [], state: 'moored' }); this.n.setEnabled(true); this.pose(0); }
  bow(d = this.half) { return [this.x + Math.sin(this.yaw) * d, this.z + Math.cos(this.yaw) * d] as V2; }
  update(dt: number, t: number, toBerth=true) {
    if (this.state === 'off') return; if (this.state === 'sail' || this.state === 'leave') {
      const P = this.path, x = this.x + Math.sin(this.yaw) * 4, z = this.z + Math.cos(this.yaw) * 4;
      // 船頭先吃掉最後一個航點，船身才滑進泊位。只保留這條線的終點判定。
      if(P.length) this.inbound=toBerth;
      while (P.length) {
        const dx = P[0][0] - x, dz = P[0][1] - z;
        if (dx * dx + dz * dz >= (P.length > 1 ? 20.25 : 4)) break;
        P.shift();
      } let want = 0; if (P.length) { const q = P[0], e = wrapPi(Math.atan2(q[0] - this.x, q[1] - this.z) - this.yaw), left = P.length * 1.4; want = this.vmax * clamp(1.15 - Math.abs(e) * .7, .35, 1) * clamp(left / 7, .3, 1); this.yv = damp(this.yv, clamp(e * 1.1, -.5, .5) * clamp(this.v / 2.2), 2.4, dt); } else this.yv = damp(this.yv, 0, 1.5, dt);
      this.v = damp(this.v, want, want > this.v ? .8 : .6, dt); this.yaw = wrapPi(this.yaw + this.yv * dt); this.x += Math.sin(this.yaw) * this.v * dt; this.z += Math.cos(this.yaw) * this.v * dt; if (this.inbound && this.state === 'sail' && Math.hypot(this.x - BERTH.x, this.z - BERTH.z) < 13 && this.z < 6 && P.length < 8) { this.state = 'dock'; this.k = 0; this.from = [this.x, this.z, this.yaw]; }
    } else if (this.state === 'dock') { this.k += dt / 5; const u = smooth(0, 1, this.k), [x, z, y] = this.from, d = wrapPi(BERTH.yaw - y); this.x = x + (BERTH.x - x) * u; this.z = z + (BERTH.z - z) * smooth(.15, 1, this.k); this.yaw = y + d * smooth(0, .85, this.k); this.v = damp(this.v, 0, .9, dt); if (this.k >= 1) { this.state = 'moored'; this.v = 0; this.onDock?.(); } }
    this.pose(t);
  }
  private pose(t: number) { this.roll = this.yv * .16; this.n.position.set(this.x, swell(this.x, this.z, t) * .6, this.z); this.n.rotation.set(-.004 * this.v + .006 * Math.sin(t * .9), this.yaw, this.roll + .009 * Math.sin(t * .7 + 1)); }
}
