/** Defer optional texture replacements until a separate frame. */
const jobs:(()=>void)[]=[]
export function later(job:()=>void) { jobs.push(job) }
export function pump() { jobs.shift()?.() }
