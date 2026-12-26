// 建置時就知道哪些選用檔案存在（vite.config.ts 掃 public/），沒有的就不去抓，主控台才不會一直 404
declare const __HAVE__: string[]
export const have = (f: string) => __HAVE__.includes(f)
