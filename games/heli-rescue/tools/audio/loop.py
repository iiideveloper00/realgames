"""把挑中的配樂剪成循環：找前後最像、又落在整數小節的兩個點，頭尾各留一點給遊戲交叉淡接。
D:/GenAI/ACE-Step-1.5/.venv/Scripts/python.exe tools/audio/loop.py home_2 flight_1 storm_3 climax_1  → public/audio/*.m4a ＋ public/audio/music.json"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
R = Path(__file__).resolve().parents[2]; OUT = Path(sys.argv.pop(1)[4:]) if sys.argv[1].startswith("out=") else R / "public/audio"; OUT.mkdir(parents=True, exist_ok=True); SR = 44100; BPM = dict(home=84, flight=104, storm=100, climax=132); FADE = 1.6; J = {}
def feat(x, h):  # 每 h 取樣一格的對數頻譜
    n = 4096; w = np.hanning(n); m = x.mean(1); k = (len(m) - n) // h; S = np.stack([np.abs(np.fft.rfft(m[i * h:i * h + n] * w))[2:600] for i in range(k)]); B = np.add.reduceat(S, np.unique(np.geomspace(1, 597, 40).astype(int)) - 1, axis=1); return np.log1p(B)
for t in sys.argv[1:]:
    n = t.split("_")[0]; x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(R / f"assets_src/raw/music/{t}.wav"), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy(); h = 441; F = feat(x, h); F -= F.mean(0); bar = 240 / BPM[n]; W = 180; best = None; E = np.array([20 * np.log10(np.sqrt((x[i * h:i * h + SR] ** 2).mean()) + 1e-6) for i in range(len(F))]); MED = np.median(E[200:-600]); quiet = lambda i, j: E[i:j].min() < MED - 5; nr = lambda A: A / (np.linalg.norm(A) + 1e-6)
    for a in range(int(2.2 * 100), int(16 * 100), 6):
        if quiet(a, a + 160): continue  # 曲頭還沒起來、曲尾已經漸弱的地方都不拿來接
        A = nr(F[a:a + W])
        for bars in range(12, 40, 2):
            for d in range(-6, 7, 2):
                b = a + int(bars * bar * 100) + d
                if b + W + 40 > len(F) - 250 or quiet(b - 100, b + 160): continue
                s = float((A * nr(F[b:b + W])).sum()) + bars * bar * 0.0012
                if best is None or s > best[0]: best = (s, a, b)
    s, a, b = best; a *= .01; b *= .01; p0 = max(0, a - .05); seg = x[int(p0 * SR):int((b + FADE + .4) * SR)]; rms = np.sqrt((seg ** 2).mean()); g = 10 ** (-19 / 20) / rms; g = min(g, .97 / np.abs(seg).max()); raw = (seg * g).astype(np.float32).tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "aac", "-b:a", "88k", "-movflags", "+faststart", str(OUT / f"{n}.m4a")], input=raw, check=True)
    J[n] = dict(a=round(a - p0, 3), b=round(b - p0, 3)); print(f"{t}: 循環 {a:.2f}–{b:.2f}s（{b-a:.1f}s）相似 {s:.3f} 接點音量差 {E[int(round(best[1]))]-E[int(round(best[2]))]:.1f}dB 音量 {20*np.log10(rms*g):.1f}dB 大小 {(OUT/f'{n}.m4a').stat().st_size//1024}KB", flush=True)
(OUT / "music.json").write_text(json.dumps(J), encoding="utf-8")
