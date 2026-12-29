// Vitest transforms the game's TypeScript and CSS imports. No browser or graphics device.
import { spawnSync } from 'node:child_process'
const r=spawnSync(process.execPath,['node_modules/vitest/vitest.mjs','run','tests/unit/novice.test.ts','tests/unit/rappel.test.ts','tests/unit/storm.test.ts','--reporter=verbose'],{stdio:'inherit'})
process.exitCode=r.status??1
