"""量音量、長度，用 Whisper（CPU）轉回文字比對拼音。用 ComfyUI 內附的 python（有 faster-whisper）：tools/check_voice.py <lines.json> <音檔資料夾>  → <資料夾>/check.json"""
import difflib, json, re, subprocess, sys
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
try: from pypinyin import lazy_pinyin
except ImportError: lazy_pinyin = list
sys.stdout.reconfigure(encoding="utf-8"); L = {i: t for i, _, t in json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))}; W = Path(sys.argv[2])
norm = lambda s: lazy_pinyin(re.sub(r"[^\u4e00-\u9fff]", "", s)); m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=6); f = W / "check.json"; C = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
for k in L:
    for p in sorted(W.glob(f"{k}_[0-9].wav")):
        if p.stem in C: continue
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32); s = len(a) / 16000
        db = float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)); t = "".join(q.text for q in m.transcribe(a, language="zh", beam_size=5)[0]).strip(); w, g = norm(L[k]), norm(t)
        C[p.stem] = dict(sim=round(difflib.SequenceMatcher(None, w, g, autojunk=False).ratio(), 3), db=round(db, 1), sec=round(s, 1), cps=round(len(w) / s, 1), text=t); print(p.stem, C[p.stem], flush=True)
f.write_text(json.dumps(C, ensure_ascii=False, indent=1), encoding="utf-8")
