import type { CamState } from './contract'

export interface Projection { x: number; y: number; on: boolean; angle: number }

// 與無滾轉的透視相機共用基底。背後的點不能除以負深度，否則左右箭頭會顛倒。
export function project(p: { x: number; y: number; z: number }, cam: CamState, aspect: number,
  out: Projection = { x: 0, y: 0, on: false, angle: 0 }): Projection {
  const a = cam.p, b = cam.look
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z
  const h = Math.hypot(dx, dz), l = Math.hypot(h, dy) || 1
  const rx = h ? -dz / h : 1, rz = h ? dx / h : 0
  const x = p.x - a.x, y = p.y - a.y, z = p.z - a.z
  const depth = (dx*x + dy*y + dz*z) / l
  const width = Math.max(0.01, aspect)
  const f = Math.tan(cam.fov * Math.PI / 360)
  let u = (x*rx + z*rz) / width, v = (h*y - dy*(rz*x - rx*z)) / l
  if (depth <= 0 && Math.abs(u) + Math.abs(v) < 1e-6) v = -1
  const extent = Math.max(Math.abs(u), Math.abs(v))
  out.on = depth > 0 && extent <= depth*f
  const scale = out.on ? depth*f : extent
  out.x = u / scale
  out.y = v / scale
  out.angle = Math.atan2(v, u*width)
  return out
}
