"""量音量、長度，用 Whisper（CPU）轉回文字比對拼音。用 ComfyUI 內附的 python（有 faster-whisper）：tools/check_voice.py [編號...]  → art_src/raw/voice/check.json"""
import difflib, json, re, subprocess, sys; sys.path.append(str(__import__("pathlib").Path(__file__).resolve().parent.parent / ".tmp/pydeps"))
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
try: from pypinyin import lazy_pinyin
except ImportError: lazy_pinyin = lambda x: list(x)      # 沒有 pypinyin 就比字；句尾的「喔」常被聽寫成「我」，視為同音
sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent; W = ROOT / "art_src/raw/voice"; L = json.loads((ROOT / "tools/voice_lines.json").read_text(encoding="utf-8")); L.pop("_designs")
norm = lambda s: lazy_pinyin(re.sub(r"[^\u4e00-\u9fff]", "", s).replace("喔", "我").replace("著", "着")); m = WhisperModel("mobiuslabsgmbh/faster-whisper-large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=6, local_files_only=True); C = json.loads((W / "check.json").read_text(encoding="utf-8")) if (W / "check.json").exists() else {}
for n in sys.argv[1:] or L:
    for p in sorted(W.glob(f"{n}_[0-9].flac")):
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
        db = float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)); t = "".join(s.text for s in m.transcribe(a, language="zh", beam_size=5)[0]).strip(); w, g = norm(L[n][1]), norm(t); sim = difflib.SequenceMatcher(None, w, g, autojunk=False).ratio(); s = len(a) / 16000
        C[p.stem] = dict(sim=round(sim, 3), db=round(db, 1), sec=round(s, 1), cps=round(len(w) / s, 1), text=t); print(p.stem, C[p.stem], flush=True)
(W / "check.json").write_text(json.dumps(C, ensure_ascii=False, indent=1), encoding="utf-8")
