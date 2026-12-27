"""從每段配樂的幾個版本裡挑分數最高的（SongEval），做成可循環的 AAC。分數紀錄在 art/music/scores.json。
  python tools/gpu_run 之後：D:/GenAI/ACE-Step-1.5/.venv/Scripts/python.exe tools/pick_music.py"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parent.parent; D = R / "art/music"; O = [x for a in sys.argv if a.startswith("--only=") for x in a[7:].split(",")]; W = sorted(w for w in D.glob("*_[0-9].wav") if not O or w.name.rsplit("_", 1)[0] in O); S = D / "scores.json"
if not S.exists() or "--again" in sys.argv:
    o = subprocess.run([sys.executable, r"E:\1000_claude\xmas_mv\pipeline\aesthetic.py", *map(str, W)], capture_output=True, text=True, encoding="utf8"); print(o.stdout[-1500:], o.stderr[-400:])
    S.write_text(json.dumps((json.loads(S.read_text(encoding="utf8")) if S.exists() else {}) | {m[2]: float(m[1]) for m in re.finditer(r"^(\d\.\d\d) (\S+\.wav)", o.stdout, re.M)}, indent=1), encoding="utf8")
sc = json.loads(S.read_text(encoding="utf8"))
for n in sorted({w.name.rsplit("_", 1)[0] for w in W}):
    c = sorted(((sc.get(w.name, 0), w) for w in W if w.name.rsplit("_", 1)[0] == n), reverse=True); best = c[0][1]
    x, sr = sf.read(best, dtype="float32", always_2d=True); e = np.sqrt((x ** 2).mean(1)); w = sr // 10; m = e[: len(e) // w * w].reshape(-1, w).mean(1)
    a = np.argmax(m > .004); b = len(m) - np.argmax(m[::-1] > .012); y = x[a * w:b * w]; f = sr * 5; t = np.linspace(0, np.pi / 2, f)[:, None]
    y = np.concatenate([y[:f] * np.sin(t) + y[-f:] * np.cos(t), y[f:-f]]); y = y * (.085 / np.sqrt((y ** 2).mean())); y = np.tanh(y * 1.05) / 1.05
    p = D / f"{n}_loop.wav"; sf.write(p, y, sr); o = R / f"public/audio/{n}.m4a"; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(p), "-c:a", "aac", "-b:a", "80k", "-ar", "44100", "-movflags", "+faststart", str(o)], check=True)
    print(n, "用", best.name, "各版", [(round(s, 2), q.name) for s, q in c], "秒", round(len(y) / sr, 1), "平均 dB", round(20 * np.log10(float(np.sqrt((y ** 2).mean()))), 1), "KB", o.stat().st_size // 1024)
