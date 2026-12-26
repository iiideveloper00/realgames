"""配音檢查（CPU）：音量、長度、Whisper 聽寫與原句比對。 <faster-whisper 的 python> tools/audio/check_voice.py sample"""
import difflib, json, re, subprocess, sys
from pathlib import Path
import numpy as np
sys.stdout.reconfigure(encoding="utf-8")
from faster_whisper import WhisperModel
try: from pypinyin import lazy_pinyin
except ImportError: lazy_pinyin = list
R = Path(__file__).resolve().parents[2]; n = sys.argv[1]; T = json.loads((R / "tools/audio/voices.json").read_text(encoding="utf-8"))["sets"][n]; m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=8)
z = lambda s: re.sub(r"[^\u4e00-\u9fff]", "", s)
KEEP = []
for i, (who, text) in enumerate(T, 1):
    say = text if len(T[i - 1]) < 3 else T[i - 1][2]
    for p in sorted((R / "assets_src/raw/voice").glob(f"{n}_{i}_{who}_*.wav")):
        a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
        w = int(.05 * 16000); r = np.sqrt((a[:len(a) // w * w].reshape(-1, w) ** 2).mean(1)); on = np.where(r > r.max() * .03)[0]; dur = (on[-1] - on[0]) * .05
        h = "".join(s.text for s in m.transcribe(a, language="zh", beam_size=5)[0]); KEEP.append(dict(i=i, f=p.name, text=text, heard=h, dur=round(float(dur), 1), rate=round(len(z(text)) / max(dur, .1), 1), db=round(float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)), 1)))
(R / f".tmp/asr_{n}.json").write_text(json.dumps(KEEP, ensure_ascii=False), encoding="utf-8")
