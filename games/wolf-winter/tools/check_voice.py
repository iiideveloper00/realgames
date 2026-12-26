"""檢查配音：音量、長度、Whisper（CPU）轉回文字比對拼音與漏字。用 ComfyUI 內附的 python（有 faster-whisper）：
  <ComfyUI python> tools/check_voice.py tools/voice_sample.json art/voice_sample   → <資料夾>/check.json"""
import difflib, json, re, subprocess, sys
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
try: from pypinyin import lazy_pinyin
except ImportError: lazy_pinyin = list      # 沒有 pypinyin 就直接比字
sys.stdout.reconfigure(encoding="utf-8"); L = json.loads(Path(sys.argv[1]).read_text("utf8")); W = Path(sys.argv[2]); C = {}
norm = lambda s: lazy_pinyin(re.sub(r"[^\u4e00-\u9fff]", "", s)); m = WhisperModel("mobiuslabsgmbh/faster-whisper-large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=6, local_files_only=True)
for i, _, text in L:
    for p in sorted(W.glob(f"{i}_[0-9].*")):
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32); s = len(a) / 16000; db = float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)); t = "".join(q.text for q in m.transcribe(a, language="zh", beam_size=5, initial_prompt="以下是繁體中文的旁白。")[0]).strip(); w, g = norm(text), norm(t); r = difflib.SequenceMatcher(None, w, g, autojunk=False).ratio(); ok = db > -40 and r > .9 and 1.8 < len(w) / s < 7
        C[p.stem] = dict(ok=ok, sim=round(r, 3), db=round(db, 1), sec=round(s, 1), cps=round(len(w) / s, 1), heard=t); print("ok  " if ok else "看看", p.stem, C[p.stem], flush=True)
(W / "check.json").write_text(json.dumps(C, ensure_ascii=False, indent=1), "utf8")
