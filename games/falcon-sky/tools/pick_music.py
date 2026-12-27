"""每首挑評分最高的一版 → 去頭尾靜音 → 首尾交疊做成無縫循環 → 音量拉齊 → 96k AAC。
   python tools/pick_music.py        # 讀 art/music/score*.txt，輸出 public/audio/*.m4a"""
import glob, re, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
R = Path(__file__).resolve().parent.parent; S = {}
for f in glob.glob(str(R / 'art/music/score*.*')):
    for l in open(f, encoding='utf-8', errors='ignore'):
        m = re.match(r'([\d.]+) (\S+)\.wav', l)
        if m: S[m[2]] = float(m[1])
for n in sys.argv[1:] or ['soar', 'hunt', 'storm', 'home', 'chase', 'dusk', 'south', 'lights']:   # 可以只挑指定的幾首
    c = sorted(((v, k) for k, v in S.items() if re.fullmatch(n + r'(_\d)?', k)), reverse=True); v, k = c[0]
    sr, x = wavfile.read(R / f'art/music/{k}.wav'); x = x.astype(np.float64); x /= np.abs(x).max(); x = x if x.ndim == 2 else np.stack([x, x], 1)
    w = int(.05 * sr); r = np.sqrt((x[:len(x) // w * w].mean(1).reshape(-1, w) ** 2).mean(1)); on = np.where(r > .012)[0]; gaps = np.diff(on); x = x[int(on[0] * w):int(on[-1] * w)]
    F = int((3.0 if n not in ('hunt', 'chase') else 2.0) * sr); x = x[:len(x) - int(1.2 * sr)]; t = np.linspace(0, np.pi / 2, F)[:, None]
    y = np.concatenate([x[F:-F], x[-F:] * np.cos(t) + x[:F] * np.sin(t)]); y *= .115 / np.sqrt((y ** 2).mean()); y = np.tanh(y * 1.05) / 1.05
    o = R / f'art/music/{n}_loop.wav'; wavfile.write(o, sr, (y * 32767).astype(np.int16)); p = R / f'public/audio/{n}.m4a'
    subprocess.run(['ffmpeg', '-y', '-nostdin', '-loglevel', 'error', '-i', str(o), '-c:a', 'aac', '-b:a', '80k' if n in ('south', 'lights') else '96k', '-movflags', '+faststart', str(p)], check=True)
    e = int(.05 * sr); print(n, 'use', k, v, '| others', [(round(a, 2), b) for a, b in c[1:]], '| len %.1f s' % (len(y) / sr), 'peak %.2f' % np.abs(y).max(), 'max gap %.1f s' % (gaps.max() * .05 if len(gaps) else 0), 'seam %.3f' % abs(y[0] - y[-1]).max(), 'tail/head rms %.2f' % (np.sqrt((y[-e * 10:] ** 2).mean()) / np.sqrt((y[:e * 10] ** 2).mean())), '%d KB' % (p.stat().st_size // 1024))
