/** 等太久就當作失敗：背景解碼沒回應、網路卡住時，才進得了備援或重試 */
export const limit = <T>(p: Promise<T>, ms: number): Promise<T> => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('等太久')), ms); p.then((v) => { clearTimeout(t); ok(v) }, (e) => { clearTimeout(t); no(e) }) })
