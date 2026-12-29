// 包含讀取本文的期限，避免伺服器只回標頭就一直佔住載入流程。
export async function download(url: string, timeout = 4500) {
  for (let attempt = 0; ; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)
    try {
      const response = await fetch(url, { signal: controller.signal })
      if (!response.ok) throw Error(String(response.status))
      return await response.blob()
    } catch (error) {
      if (attempt) throw error
    } finally { clearTimeout(timer) }
  }
}
