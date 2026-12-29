r"""配樂挑選與接成循環。先評分。加 gpu 要排顯卡佇列；不加就用 CPU（一次一個曲名，用 heavy.py 排隊）：
  python E:/1000_claude/realgames/_shared/gpu_run.py penguin-colony "配樂評分" --cwd <本資料夾> -- D:/GenAI/ACE-Step-1.5/.venv/Scripts/python.exe tools/pick_music.py score gpu
  python ../_shared/heavy.py -- D:/GenAI/ACE-Step-1.5/.venv/Scripts/python.exe tools/pick_music.py score aurora
再剪輯（一般 CPU）：python tools/pick_music.py cut
好聽度（SongEval 五項平均）為主，節奏穩定度為輔；分數只是工具的估計，不等於有人聽過。"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
R = Path(__file__).resolve().parent.parent; RAW = R / "assets_src/raw/music"; OUT = R / "public/audio"; NAMES = ["home", "storm", "aurora", "sea", "summer"]; SCORE = R / "artifacts/music_score.json"
wavs = lambda n: sorted([*RAW.glob(f"{n}_[0-9].wav"), *RAW.glob(f"{n}.wav")])
if sys.argv[1] == "score":
    fs = [str(f) for n in ([a for a in sys.argv[2:] if a in NAMES] or NAMES) for f in wavs(n)]
    o = subprocess.run([sys.executable, "E:/1000_claude/xmas_mv/pipeline/aesthetic.py", *(["--cuda"] if "gpu" in sys.argv else []), *fs], capture_output=True, text=True, encoding="utf-8", errors="replace"); print(o.stdout[-3000:], o.stderr[-800:] if o.returncode else "")
    old = json.loads(SCORE.read_text('utf-8')) if SCORE.exists() else {}; d = {m[2]: [float(m[1]), json.loads(m[3])] for m in re.finditer(r"^([\d.]+) (\S+\.wav) (\{.*\})$", o.stdout, re.M)}; SCORE.write_text(json.dumps({**old, **d}, indent=1), "utf-8"); sys.exit(0 if len(d) == len(fs) else 1)
SR = 44100
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)
def env(x, h=512): m = x.mean(1); n = len(m) // h; return np.sqrt((m[: n * h].reshape(n, h) ** 2).mean(1) + 1e-12)
def beat(x):  # 起音包絡的自相關：峰值＝節奏穩定度，位置＝拍長
    d = np.maximum(0, np.diff(np.log(env(x) + 1e-4))); d -= d.mean(); a = np.correlate(d, d, "full")[len(d) - 1:]; a /= a[0]; lo, hi = int(.3 * SR / 512), int(1.2 * SR / 512); k = lo + int(a[lo:hi].argmax()); return float(a[k]), k * 512 / SR
S = json.loads(SCORE.read_text("utf-8")); rep = {}
for n in [a for a in sys.argv[2:] if a in NAMES] or NAMES:
    best = None
    for f in wavs(n):
        x = load(f); r = env(x, SR // 20); on = np.where(r > r.max() * .1)[0]; x = x[on[0] * (SR // 20): on[-1] * (SR // 20)]; b, T = beat(x[SR * 4: SR * 64]); hole = float((env(x[SR * 2: -SR * 4], SR // 2) < .012).mean()); s = S[f.name][0] + .35 * min(b, .6) - 2 * hole
        print(f"{f.name:14s} 好聽 {S[f.name][0]:.2f} 節奏 {b:.2f} 拍長 {T:.2f}s 長 {len(x)/SR:.0f}s 空洞 {hole:.2f} → {s:.2f}"); best = max(best, (s, f, x, T), key=lambda q: q[0]) if best else (s, f, x, T)
    s, f, x, T = best; F = 3 * SR; x = x[: int(74 * SR)]
    # 找最合拍的接點：讓結尾淡出段的起音對上開頭淡入段
    e = lambda y: np.maximum(0, np.diff(np.log(env(y, 256) + 1e-4))); head = e(x[:F]); bestc = (-9, len(x) - F)
    for cut in range(len(x) - F - int(2.2 * SR), len(x) - F, 256): c = float(np.corrcoef(head, e(x[cut: cut + F]))[0, 1]); bestc = max(bestc, (c, cut))
    c = bestc[1]; t = np.linspace(0, np.pi / 2, F)[:, None]; y = np.concatenate([x[c: c + F] * np.cos(t) + x[:F] * np.sin(t), x[F:c]]); y *= 10 ** (-19 / 20) / np.sqrt((y ** 2).mean()); y = np.tanh(y * 1.02) / 1.02
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "72k", str(OUT / f"m_{n}.mp3")], input=y.astype(np.float32).tobytes(), check=True)
    rep[n] = [f.name, round(S[f.name][0], 2), round(bestc[0], 2)]; print(f"  用 {f.name}，循環 {len(y)/SR:.1f}s，接點相似 {bestc[0]:.2f}，峰值 {np.abs(y).max():.2f}，{(OUT / f'm_{n}.mp3').stat().st_size // 1024} KB")
(R / "artifacts/music_pick.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1), "utf-8")
