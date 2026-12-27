import type { SkyId } from './skies'
/** 每張環境光圖的最亮值（圖裡存的是開根號之後的比例）；由 tools/bake_env.mjs 產生 */
export const ENV: Partial<Record<SkyId, number>> = { clear: 1.8516, dusk: 2.6348, mist: 1.2754, cloudy: 1.3037, rain: 1.1475, windy: 1.7109, moon: 2.5566, kmorning: 4.3438, knight: 3.1406, kevening: 7.4609, bmorning: 2.5938, brain: 1.2832, bnoon: 2.4883, bsunset: 4.2891 }
