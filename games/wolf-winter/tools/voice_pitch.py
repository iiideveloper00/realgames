"""每個配音檔的音高（Hz 中位、四分位）與亮度，用來挑同一個人聲：python tools/voice_pitch.py art/voice_sample"""
import subprocess, sys
from pathlib import Path
import numpy as np
for p in sorted(Path(sys.argv[1]).glob("*.wav")):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32); f0 = []; ce = []
    for i in range(0, len(a) - 1024, 256):
        w = a[i:i + 1024] * np.hanning(1024)
        if np.sqrt((w ** 2).mean()) < .012: continue
        S = np.abs(np.fft.rfft(w, 4096)) ; r = np.fft.irfft(S ** 2)[:400]; k = 45 + int(np.argmax(r[45:230])); ce.append((S * np.arange(len(S))).sum() / S.sum() * 16000 / 4096)
        if r[k] > .45 * r[0]: f0.append(16000 / k)
    peak = np.abs(a).max(); print(p.stem, f"音高 {np.median(f0):.0f} Hz（{np.percentile(f0, 25):.0f}–{np.percentile(f0, 75):.0f}）", f"亮度 {np.median(ce):.0f}", f"峰值 {peak:.2f}", f"{len(a) / 16000:.1f}s")
