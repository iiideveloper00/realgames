"""整批配音完成後：依 check.json 挑每句最準的一版，統一響度、壓成單聲道 AAC → public/voice/，並寫 index.json。
先跑 check_voice.py art/voice/all <對照.json>；沒通過檢查的句子不放進遊戲，只留字幕，並列出來重做。"""
import hashlib, json, subprocess
from pathlib import Path
R = Path(__file__).resolve().parent.parent; A = R / "art/voice/all"; O = R / "public/voice"; O.mkdir(parents=True, exist_ok=True); NAME = {"ata": "阿塔", "ruohai": "若海", "earth": "地球"}
C = json.loads((A / "check.json").read_text(encoding="utf8")); idx, bad = {}, []
for w, t in json.loads((R / "art/voice/lines.json").read_text(encoding="utf8")):
    k = hashlib.sha1(f"{w}|{t}".encode()).hexdigest()[:10]; c = C.get(k); r = c and c["rows"] and c["rows"][0]
    if not r or not r["ok"]: bad.append((w, t, r and r["heard"])); continue
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(A / r["f"]), "-af", "silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-18:TP=-2:LRA=7", "-ac", "1", "-ar", "24000", "-c:a", "aac", "-b:a", "32k", "-movflags", "+faststart", str(O / f"{k}.m4a")], check=True); idx[f"{NAME[w]}|{t}"] = f"{k}.m4a"
(O / "index.json").write_text(json.dumps(idx, ensure_ascii=False), encoding="utf8"); print(len(idx), "句放進遊戲，共", round(sum(f.stat().st_size for f in O.glob("*.m4a")) / 2**20, 2), "MB；要重做", len(bad)); [print("  ", b) for b in bad]
