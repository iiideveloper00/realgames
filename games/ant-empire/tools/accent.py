"""量捲舌程度：捲舌音（ㄓㄔㄕ）越捲，擦音的能量重心越低；台灣國語捲得輕，重心接近ㄗㄘㄙ。這是排序用的數字，不能代替人耳。
做法取自 realgames/mountain-rail/tools/accent.py"""
import subprocess
import numpy as np
SR = 24000; ZH = set("是師十時上收試使事實始市式視世室手首少燒山杉閃扇傷商賞深身神生聲升勝盛匙沙砂煞殺樹書輸數水睡說順車扯潮炒吵抽愁丑臭產城成程誠稱乘吃遲持尺出除處傳船穿窗床春著找照罩州周粥舟站戰展張章樟長掌真針鎮陣震正整爭證知之支枝直職指紙制治朱豬主住注祝抓專轉裝狀撞追準桌中鐘終種重眾")
Z = set("三思司四死送松宋素訴速歲碎孫鎖所色森僧喪嗓掃嫂搜走租足組祖嘴最罪昨左坐做作尊遵早藻造棗再在載災暫咱贊怎增贈自字子紫次刺此詞瓷才材財彩採菜餐殘蠶倉藏草操曹層測策冊粗醋催脆村存寸錯灑撒")
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, "<f4")
def cent(x):
    """這個字開頭最像擦音的 25 毫秒，2–11 kHz 的能量重心"""
    n = 600; best = (0, None)
    for i in range(0, max(1, len(x) - n), 120):
        w = x[i:i + n]
        if len(w) < n: break
        S = np.abs(np.fft.rfft(w * np.hanning(n))) ** 2; f = np.fft.rfftfreq(n, 1 / SR); hi = S[(f > 2000) & (f < 11000)].sum(); lo = S[(f > 80) & (f < 1500)].sum() + 1e-12; r = hi / lo * np.sqrt(hi)
        if hi > 1e-4 and hi > lo * .8 and r > best[0]: k = (f > 2000) & (f < 11000); best = (r, float((f[k] * S[k]).sum() / S[k].sum()))
    return best[1]
def curl(x, words):
    """words 是 Whisper 的逐字時間；回傳捲舌字擦音重心的中位數（Hz），量不到就 None"""
    r = []
    for w in words:
        c = [k for k in w.word if "\u4e00" <= k <= "\u9fff"]; d = (w.end - w.start) / max(1, len(c))
        for j, ch in enumerate(c):
            q = cent(x[int(max(0, w.start + j * d - .05) * SR):int((w.start + (j + .6) * d) * SR)]) if ch in ZH else None
            if q: r.append(q)
    return float(np.median(r)) if r else None
