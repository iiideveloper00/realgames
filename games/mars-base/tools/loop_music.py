"""去掉結尾靜音、頭尾交疊成可循環的配樂，再壓成 AAC。"""
import subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parent.parent
for n in ("explore", "base", "storm"):
    x, sr = sf.read(R / f"art/raw/music/{n}.wav", dtype="float32"); e = np.sqrt((x ** 2).mean(1)); w = sr // 10; m = e[: len(e) // w * w].reshape(-1, w).mean(1)
    a = np.argmax(m > .004); b = len(m) - np.argmax(m[::-1] > .012); y = x[a * w:b * w]; f = sr * 6
    t = np.linspace(0, np.pi / 2, f)[:, None]; head, tail = y[:f] * np.sin(t), y[-f:] * np.cos(t); y = np.concatenate([head + tail, y[f:-f]]); rms = np.sqrt((y ** 2).mean()); y = y * (.085 / rms); y = np.tanh(y * 1.05) / 1.05
    p = R / f"art/raw/music/{n}_loop.wav"; sf.write(p, y, sr); o = R / f"public/audio/{n}.m4a"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(p), "-c:a", "aac", "-b:a", "96k", "-ar", "44100", "-movflags", "+faststart", str(o)], check=True)
    print(n, "sec", round(len(y) / sr, 1), "rms", round(float(np.sqrt((y ** 2).mean())), 3), "peak", round(float(abs(y).max()), 2), "KB", o.stat().st_size // 1024)
