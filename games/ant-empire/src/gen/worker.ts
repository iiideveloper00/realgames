import { run, type Job } from './core'
import { moved } from './pack'
const post = postMessage as unknown as (m: unknown, t: Transferable[]) => void
onmessage = (e: MessageEvent<{ id: number; job: Job }>) => { const { id, job } = e.data; run(job, (part, data) => post({ id, part, data }, [...moved(data)])) }
