import { plant, ranges, unpack, type World } from './height'
onmessage = async (e: MessageEvent<[ArrayBuffer, World]>) => { const H = await unpack(e.data[0]), F = plant(H, e.data[1]), [a, b] = ranges(H); postMessage([H, F, a, b], { transfer: [H.buffer, F.buffer, a.buffer, b.buffer] }) }
