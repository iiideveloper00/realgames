// 老鷹飛羽的顏色與橫斑（只在烘貼圖時用）
import { bars, clamp, mixRGB, smooth, type PlumeSpec, type RGB } from './plume.ts'
const br: RGB = [.235, .165, .115], dk: RGB = [.125, .09, .068], gy: RGB = [.47, .42, .36]
export const PLUME: PlumeSpec = {
        size: 1024, pointed: .1,
        pri: (t, u, un) => mixRGB(un ? mixRGB(gy, dk, bars(t, u, 6, .6) * .5) : br, dk, smooth(.35, .62, t) * .85 + (un ? 0 : .3)),
        sec: (t, u, un) => mixRGB(un ? mixRGB(gy, br, .35) : br, dk, bars(t, u, 5, .5) * .5 + smooth(.8, .92, t) * .5),
        tail: (t, u, un) => mixRGB(un ? gy : mixRGB(br, gy, .3), dk, clamp(bars(t, u, 5, .5) * .45 + smooth(.7, .78, t) * .8)),
      }
