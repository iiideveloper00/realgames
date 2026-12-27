"""配樂挑選＋剪成無縫循環（做法參考 dig-builder/tools/loop_music.py）：
  python tools/loop_music.py            依 art/music/score.txt 每段取好聽度最高、且音量與長度正常的一版
  python tools/loop_music.py calm=3 …   指定版本
輸出 public/audio/m_<段名>.mp3（前後各多留 0.3 秒，解碼延遲不影響接縫）與 src/core/tunes.json"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
R = Path(__file__).resolve().parent.parent; M = R / "art/music"; SR = 44100; PAD = int(.3 * SR); F = int(3 * SR); force = dict(a.split("=") for a in sys.argv[1:])
score = {m[2]: float(m[1]) for l in (M / "score.txt").read_text("utf8").splitlines() if (m := re.match(r"([\d.]+) (\w+)\.wav", l))} if (M / "score.txt").exists() else {}
def load(p):
    sr, x = wavfile.read(p); x = x.astype(np.float64); x /= np.abs(x).max() or 1; x = x if x.ndim == 2 else np.stack([x, x], 1); return resample_poly(x, SR, sr, axis=0) if sr != SR else x
def body(x):  # 有聲音的那一段，去掉開頭結尾的靜音與淡出
    w = int(.1 * SR); r = np.sqrt((x[:len(x) // w * w].mean(1).reshape(-1, w) ** 2).mean(1)); on = np.where(r > np.median(r) * .28)[0]; return x[on[0] * w:(on[-1] + 1) * w], r
T = json.loads((R / "src/core/tunes.json").read_text("utf8")); rep = []
for n in list(force) or ["calm", "hunt", "storm", "den", "tundra", "gorge", "spring"]:
    best = None
    for f in sorted(M.glob(f"{n}_[0-9]*.wav")):
        x, r = body(load(f)); sec = len(x) / SR; db = 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); k = max(1, len(r) // 8); lv = np.array([r[i:i + k].mean() for i in range(0, len(r) - k + 1, k)]); hole = lv.min() / (lv.mean() + 1e-9); s = score.get(f.stem, 0); ok = sec > 45 and db > -32 and hole > .12
        print(f"{f.stem}: 好聽度 {s:.2f} 長 {sec:.0f}s 平均 {db:.0f} dB 最小聲段 {hole:.2f}{'' if ok else '  ×不合格'}"); v = f.stem.split('_')[1]
        if (force.get(n) == v) or (n not in force and ok and (best is None or s > best[0])): best = (s, f, x)
    if not best: print(n, "沒有合格的版本，保留原樣"); continue
    if n not in force and best[0] < score.get("old" + n, 0): print(f"{n} 最好的新版 {best[0]:.2f} 不如第一階段的 {score['old' + n]:.2f}，保留原樣"); continue
    s, f, x = best; x = x[:len(x) - int(1.2 * SR)]; t = np.linspace(0, np.pi / 2, F)[:, None]; y = np.concatenate([x[F:-F], x[-F:] * np.cos(t) + x[:F] * np.sin(t)]); y *= .125 / np.sqrt((y ** 2).mean()); y = np.tanh(y * 1.05) / 1.05
    seam = np.abs(np.diff(np.concatenate([y[-400:], y[:400]]).mean(1))).max() / (np.abs(np.diff(y.mean(1))).max() + 1e-9); z = np.concatenate([y[-PAD:], y, y[:PAD]]); w = M / f"_{n}.wav"; wavfile.write(w, SR, (np.clip(z, -1, 1) * 32767).astype(np.int16)); out = R / f"public/audio/m_{n}.mp3"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(w), "-c:a", "libmp3lame", "-b:a", "96k", str(out)], check=True); w.unlink(); T[f"m_{n}"] = round(len(y) / SR, 4); rep.append(f"{n} ← {f.stem}（{s:.2f}）{len(y) / SR:.0f}s {out.stat().st_size // 1024} KB 接縫 {seam:.2f}")
if "m_hunt" in T and T.pop("m_tense", 0): (R / "public/audio/m_tense.mp3").unlink(missing_ok=True)   # 第一階段的合成曲被取代
(R / "src/core/tunes.json").write_text(json.dumps(T), "utf8"); print("\n".join(rep))
