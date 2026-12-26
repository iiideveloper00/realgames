"""從 scores.txt 選每首最高分的一版，接成無縫循環、統一響度 → public/audio/m_<名稱>.m4a，並更新 index.json。python tools/loop_music.py [只做哪幾首]"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
R = Path(__file__).resolve().parent.parent; W = R / "art_src/raw/music"; best = {}
for l in (W / "scores.txt").read_text(encoding="utf-8", errors="replace").splitlines():
    m = re.search(r"(\w+)_(\d)\.wav", l); v = [float(x) for x in re.findall(r"(?<![\w.])\d\.\d+", l)]
    if m and v and (m[1] not in best or np.mean(v) > best[m[1]][0]): best[m[1]] = (float(np.mean(v)), m[2])
out = []
for n, (sc, k) in best.items():
    if sys.argv[1:] and n not in sys.argv[1:]: continue
    p = W / f"{n}_{k}.wav"; subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(p), "-c:a", "pcm_s16le", "-ar", "44100", "-ac", "2", str(W / "t.wav")], check=True); sr, x = wavfile.read(W / "t.wav"); x = x.astype(np.float64) / 32768
    w = int(.05 * sr); r = np.sqrt((x[:len(x) // w * w].mean(1).reshape(-1, w) ** 2).mean(1)); on = np.where(r > max(.012, r.max() * .06))[0]; x = x[on[0] * w:(on[-1] + 1) * w]; F = int(3.5 * sr); x = x[:-int(1.2 * sr)]
    t = np.linspace(0, np.pi / 2, F)[:, None]; y = np.concatenate([x[F:-F], x[-F:] * np.cos(t) + x[:F] * np.sin(t)]); y *= .115 / np.sqrt((y ** 2).mean()); y = np.tanh(y * 1.05) / 1.05; wavfile.write(W / f"{n}_loop.wav", sr, (y * 32767).astype(np.int16))
    o = R / f"public/audio/m_{n}.m4a"; subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(W / f"{n}_loop.wav"), "-c:a", "aac", "-b:a", "80k", "-movflags", "+faststart", str(o)], check=True); out.append(f"m_{n}"); seam = np.abs(y[0] - y[-1]).max(); print(n, "版", k, f"分數 {sc:.2f} 長 {len(y)/sr:.1f}s 峰值 {np.abs(y).max():.2f} 接縫差 {seam:.3f} {o.stat().st_size//1024} KB")
(W / "t.wav").unlink(missing_ok=True); I = R / "public/audio/index.json"; J = json.loads(I.read_text(encoding="utf-8")); J["music"] = sorted(set(J["music"]) | set(out)); I.write_text(json.dumps(J, ensure_ascii=False), encoding="utf-8")
