"""配音檢查：音量、長度、語速，用 Whisper（CPU）轉回文字比對拼音。python tools/check_voice.py sample|all → art/voice/<模式>/check.json"""
import difflib, hashlib, json, re, subprocess, sys
from pathlib import Path
import os; sys.path.insert(0, os.environ.get("PYLIB", "."))  # 內嵌版 Python 不讀 PYTHONPATH
import numpy as np
from faster_whisper import WhisperModel
from pypinyin import lazy_pinyin
sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent; mode = sys.argv[1]; W = ROOT / f"art/voice/{mode}"
src = (ROOT / "tools/gen_voice.py").read_text(encoding="utf-8"); ns = {}; exec(src[src.index("SAMPLE ="):src.index("def get(")], ns); key = lambda w, t: hashlib.sha1(f"{w}|{t}".encode()).hexdigest()[:10]
T = {str(i): t for i, (_, t) in enumerate(ns["SAMPLE"])} if mode == "sample" else {key(w, t): t for w, t in json.loads((ROOT / "tools/voice_lines.json").read_text(encoding="utf-8"))}
norm = lambda s: lazy_pinyin(re.sub(r"[^\u4e00-\u9fff]", "", s).replace("著", "着")); m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=8); C = {}
for p in sorted(W.glob("*.wav")):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32); want = T[p.stem.split("_")[0]]
    db = float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)); t = "".join(s.text for s in m.transcribe(a, language="zh", beam_size=5)[0]).strip(); w, g = norm(want), norm(t); s = len(a) / 16000
    C[p.stem] = dict(sim=round(difflib.SequenceMatcher(None, w, g, autojunk=False).ratio(), 3), db=round(db, 1), sec=round(s, 1), cps=round(len(w) / s, 1), text=t); print(p.stem, C[p.stem], flush=True)
(W / "check.json").write_text(json.dumps(C, ensure_ascii=False, indent=1), encoding="utf-8")
