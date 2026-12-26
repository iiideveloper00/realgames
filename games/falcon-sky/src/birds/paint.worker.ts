import { paint } from './plumage'
import { spec, type BirdKind } from './species'
onmessage = (e: MessageEvent<BirdKind[]>) => { for (const k of e.data) { const a = paint(spec(k).plume); postMessage([k, a], { transfer: [a.buffer] }) } }
