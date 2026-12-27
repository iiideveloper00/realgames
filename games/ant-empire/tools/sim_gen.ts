// 只給 tools/sim.mjs 用：模型給空的（畫面本來就略過），流場在原地直接算
import { field, resetField } from '../src/gen/field'
import { nestWall } from '../src/gen/nestwall'
import type { Geo } from '../src/gen/pack'
const geo = (): Geo => ({ a: { position: [new Float32Array(9), 3], normal: [new Float32Array(9), 3], color: [new Float32Array(9), 3] }, i: new Uint16Array(3), s: [0, 0, 0, 1] })
export const gen = { open() {}, ahead() {}, body: async () => ({ geo: geo(), solid: 3 }), food: async () => ({ geo: geo(), m: 'food' }), nest: async (o: number[]) => nestWall(o), flow(R: number, _b: unknown, fn: (d: Float32Array) => void) { fn(field(R)) }, fresh: resetField }
