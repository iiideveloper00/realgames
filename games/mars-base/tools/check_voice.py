r"""檢查配音：長度、音量、用 Whisper 轉回文字比對（只比讀音，不分 in/ing）。純處理器，不佔顯卡。
  D:/ComfyUI_windows_portable_nvidia_test/python_embeded/python.exe tools/check_voice.py <資料夾> <對照.json>
對照.json：{"檔名開頭": "台詞"}；結果寫到 <資料夾>/check.json，每句挑最準的一版"""
import difflib, json, sys
import sys as _s; _s.stdout.reconfigure(encoding='utf8', errors='replace'); _s.stderr.reconfigure(encoding='utf8', errors='replace')   # 主控台是 cp950，遇到簡體字會當掉
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.append(str(Path(__file__).resolve().parent.parent / ".tmp/pylib"))   # pip install --no-deps --target .tmp/pylib pypinyin
from faster_whisper import WhisperModel
import opencc; cc = opencc.OpenCC("s2t")
from pypinyin import lazy_pinyin
D = Path(sys.argv[1]); L = json.loads(Path(sys.argv[2]).read_text(encoding="utf8")); m = WhisperModel("mobiuslabsgmbh/faster-whisper-large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4, local_files_only=True)
han = lambda t: "".join(c for c in cc.convert(t).replace('着', '著').replace('咯', '囉').replace('嘍', '囉') if "\u4e00" <= c <= "\u9fff"); py = lambda t: [x.rstrip("g") for x in lazy_pinyin(t)]; out = {}
if (D / "check.json").exists(): out = {k: v for k, v in json.loads((D / "check.json").read_text(encoding="utf8")).items() if k in L}   # 聽過的不重聽
for key, text in L.items():
    if key in out and len(out[key]["rows"]) >= len(list(D.glob(key + "_*.wav"))): continue
    rows = []
    for f in sorted(D.glob(key + "_*.wav")):
        x, sr = sf.read(f, dtype="float32", always_2d=True); x = x.mean(1); db = 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); sec = len(x) / sr
        e = np.sqrt(np.convolve(x ** 2, np.ones(sr // 50) / (sr // 50), "same")); on = np.where(e > e.max() * .05)[0]; talk = max(.2, (on[-1] - on[0]) / sr)   # 語速只算真的有聲音的那一段，短句才不會被前面的空白拖慢
        segs, _ = m.transcribe(str(f), language="zh", beam_size=5); heard = han("".join(s.text for s in segs)); r = difflib.SequenceMatcher(None, py(heard), py(han(text))).ratio(); rate = len(han(text)) / talk
        rows.append(dict(f=f.name, match=round(r, 3), db=round(float(db), 1), sec=round(sec, 1), rate=round(rate, 1), heard=heard, ok=bool(r >= .95 and db > -40 and 1.9 < rate < 8))); print("OK  " if rows[-1]["ok"] else "BAD ", rows[-1], flush=True)
    rows.sort(key=lambda r: (-r["ok"], -r["match"], abs(r["rate"] - 4.4))); out[key] = dict(text=text, best=rows[0]["f"] if rows else None, rows=rows)
(D / "check.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf8")
