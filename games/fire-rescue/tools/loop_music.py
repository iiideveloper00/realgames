"""配樂剪成無縫循環並寫進 public/audio.json：python tools/loop_music.py title=2 respond=0 …（名稱=選中的版）
頭尾去掉靜音，尾巴 3 秒等功率疊回開頭；每首拉到同樣響度，輸出 AAC 80 kbps。"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
R = Path(__file__).resolve().parent.parent; RAW = R / "assets_src/music"; OUT = R / "public/music"; OUT.mkdir(parents=True, exist_ok=True)
for a in sys.argv[1:]:
    n, _, k = a.partition("="); tmp = RAW / f"{n}_{k}.16.wav"; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(RAW / f"{n}_{k}.wav"), "-ar", "44100", "-ac", "2", "-c:a", "pcm_s16le", str(tmp)], check=True)
    sr, x = wavfile.read(tmp); tmp.unlink(); x = x.astype(np.float64) / 32768; w = int(.05 * sr); r = np.sqrt((x[:len(x) // w * w].mean(1).reshape(-1, w) ** 2).mean(1)); on = np.where(r > r.max() * .06)[0]; x = x[on[0] * w:(on[-1] + 1) * w]
    x = x[:len(x) - int(1.2 * sr)]; F = 3 * sr; t = np.linspace(0, np.pi / 2, F)[:, None]; y = np.concatenate([x[F:-F], x[-F:] * np.cos(t) + x[:F] * np.sin(t)]); y *= .11 / np.sqrt((y ** 2).mean()); y = np.tanh(y * 1.05) / 1.05
    wav = RAW / f"{n}_loop.wav"; wavfile.write(wav, sr, (y * 32767).astype(np.int16)); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-c:a", "aac", "-b:a", "80k", "-movflags", "+faststart", str(OUT / f"{n}.m4a")], check=True)
    seam = np.abs(np.diff(np.concatenate([y[-64:], y[:64]]).mean(1))).max(); print(f"{n} 用第 {k} 版 長 {len(y) / sr:.1f}s 峰值 {np.abs(y).max():.2f} 接縫跳動 {seam:.3f} 檔案 {(OUT / (n + '.m4a')).stat().st_size // 1024} KB")
V = R / "public/voice"; (R / "public/audio.json").write_text(json.dumps({"music": sorted(p.stem for p in OUT.glob("*.m4a")), "voice": sorted(p.stem for p in V.glob("*.m4a")) if V.exists() else []}), "utf-8"); print((R / "public/audio.json").read_text("utf-8"))
