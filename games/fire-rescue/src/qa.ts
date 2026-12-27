/** 測試用的網址參數（?fresh 清存檔、?t 指定畫質、?day、?view、?uncap）只在開發機的 http://localhost 有效；正式網站和安裝檔都是 https，一律不看 */
const L = globalThis.location as Location | undefined
export const QA = !!L && L.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(L.hostname)
export const qs = new URLSearchParams(QA ? L!.search : '')
