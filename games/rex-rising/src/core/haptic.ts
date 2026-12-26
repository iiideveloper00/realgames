import { Haptics, ImpactStyle } from '@capacitor/haptics'
/** 震動回饋：手機上才有感覺，不支援就安靜略過 */
let last = 0
export function buzz(k: 'light' | 'medium' | 'heavy') { const t = performance.now(); if (t - last < 90) return; last = t; void Haptics.impact({ style: k === 'heavy' ? ImpactStyle.Heavy : k === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light }).catch(() => {}) }
