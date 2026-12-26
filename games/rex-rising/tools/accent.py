"""挑台灣腔：量每一版的捲舌程度、語速、音量，並用 Whisper（CPU）確認字有唸對。
D:/ComfyUI_windows_portable_nvidia_test/python_embeded/python.exe -W ignore tools/accent.py <lines.json> <音檔資料夾>
捲舌音（ㄓㄔㄕ）的擦音越捲，能量重心越低；台灣國語捲得輕，重心接近ㄗㄘㄙ。這是數字上的排序，不能代替人耳。"""
import json, re, subprocess, sys
from pathlib import Path
import os; sys.path.insert(0, os.environ.get("PYLIB", "."))  # 內嵌版 Python 不讀 PYTHONPATH
import numpy as np
from faster_whisper import WhisperModel
try: from pypinyin import lazy_pinyin
except ImportError: lazy_pinyin = list
sys.stdout.reconfigure(encoding="utf-8")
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
L = json.loads(Path(sys.argv[1]).read_text(encoding="utf8")); D = Path(sys.argv[2]); m = WhisperModel(sys.argv[3] if len(sys.argv) > 3 else "large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=6, local_files_only=True); R = {}
keep = lambda s: re.sub(r"[^\u4e00-\u9fff]", "", s).replace("著", "着")
for i, who, text in L:
    for p in sorted(D.glob(f"{i}_*.wav")):
        x = load(p); rms = np.sqrt((x ** 2).mean()); seg, _ = m.transcribe(str(p), language="zh", initial_prompt="以下是台灣國語的對話，請用繁體中文。", word_timestamps=True, beam_size=3); W = [w for s in seg for w in s.words]; got = keep("".join(w.word for w in W)); a, b = [], []
        for w in W:
            c = keep(w.word); d = (w.end - w.start) / max(1, len(c))
            for j, ch in enumerate(c):
                q = cent(x[int(max(0, w.start + j * d - .05) * SR):int((w.start + (j + .6) * d) * SR)]) if ch in ZH or ch in Z else None
                if q: (a if ch in ZH else b).append(q)
        want = keep(text); import difflib; sim = difflib.SequenceMatcher(None, lazy_pinyin(want), lazy_pinyin(got), autojunk=False).ratio(); R[p.stem] = dict(sim=round(sim, 2), db=round(float(20 * np.log10(rms + 1e-9)), 1), sec=round(len(x) / SR, 1), cps=round(len(want) / max(.5, (W[-1].end - W[0].start) if W else 99), 1), 捲舌重心=round(float(np.median(a))) if a else None, 平舌重心=round(float(np.median(b))) if b else None, n=[len(a), len(b)], text=got); print(p.stem, json.dumps(R[p.stem], ensure_ascii=False), flush=True)
(D / "accent.json").write_text(json.dumps(R, ensure_ascii=False, indent=1), encoding="utf8")
