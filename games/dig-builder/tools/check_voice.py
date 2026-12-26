"""量音量、長度，用 Whisper（CPU）轉回文字比對拼音，挑每句最好的一版 → art/raw/voice/check.json。兩步，因為套件分在兩個環境：
D:/ComfyUI_windows_portable_nvidia_test/python_embeded/python.exe tools/check_voice.py asr [代號…]
python tools/check_voice.py rank"""
import difflib, json, re, subprocess, sys
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8"); R = Path(__file__).resolve().parent.parent; W = R / "art/raw/voice"; L = json.loads((R / "tools/voice_lines.json").read_text(encoding="utf-8")); f = W / "check.json"; C = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
if sys.argv[1] == "asr":
    import numpy as np
    from faster_whisper import WhisperModel
    m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=6)
    for k in sys.argv[2:] or L:
        for p in sorted(W.glob(f"{k}_[0-9].wav")):
            a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32); s = len(a) / 16000
            if s > 20: print(p.stem, "太長，跳過", round(s)); continue
            C[p.stem] = dict(db=round(float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)), 1), sec=round(s, 1), text="".join(q.text for q in m.transcribe(a, language="zh", beam_size=5)[0]).strip()); print(p.stem, C[p.stem], flush=True)
else:
    try: from pypinyin import lazy_pinyin
    except ImportError: lazy_pinyin = list   # 沒裝拼音套件就逐字比
    norm = lambda s: lazy_pinyin(re.sub(r"[^\u4e00-\u9fff]", "", s))
    C = {n: c for n, c in C.items() if n.rsplit("_", 1)[0] in L}   # 舊一批小樣不比
    for n, c in C.items(): k = n.rsplit("_", 1)[0]; w = norm(L[k][1]); c["sim"] = round(difflib.SequenceMatcher(None, w, norm(c["text"]), autojunk=False).ratio(), 3); c["cps"] = round(len(w) / c["sec"], 1)
    for k in dict.fromkeys(n.rsplit("_", 1)[0] for n in C): T = sorted(((c["sim"] - (.3 if c["db"] < -40 else 0) - abs(c["cps"] - 4.2) * .03, n, c) for n, c in C.items() if n.rsplit("_", 1)[0] == k), reverse=True, key=lambda t: t[0]); print(L[k][1]); [print("  ", n, c) for _, n, c in T]
f.write_text(json.dumps(C, ensure_ascii=False, indent=1), encoding="utf-8")
