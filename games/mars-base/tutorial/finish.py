"""錄好以後的收尾：tutorial/out → tutorial.mp4（音量拉到約 −20 dB、結尾淡出）＋六張步驟圖。python -X utf8 tutorial/finish.py [最長秒數]"""
import re, subprocess, sys
from pathlib import Path
from PIL import Image
T = Path(__file__).parent; O = T / 'out'; src = O / 'mars-base_tut.mp4'; run = lambda *a: subprocess.run(a, capture_output=True, text=True, encoding='utf-8', errors='replace')
dur = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(src)).stdout); end = min(dur, float(sys.argv[1]) if len(sys.argv) > 1 else 74.5)
vol = lambda f: {k: float(v) for k, v in re.findall(r'(mean|max)_volume: (-?[\d.]+)', run('ffmpeg', '-hide_banner', '-i', str(f), '-af', 'volumedetect', '-vn', '-f', 'null', '-').stderr)}
gain = max(0, -20.5 - vol(src)['mean']); out = T / 'tutorial.mp4'
r = run('ffmpeg', '-v', 'error', '-y', '-i', str(src), '-t', f'{end:.2f}', '-c:v', 'copy', '-af', f'volume={gain:.1f}dB,alimiter=limit=0.89:level=false,afade=t=out:st={end - 1.2:.2f}:d=1.2', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', str(out)); print(r.stderr[:300])
for k in range(1, 7):
    f = sorted(O.glob(f'mars-base_tut_*_{k:02d}.jpg')); i = Image.open(f[-1]).convert('RGB'); i = i if i.width == 1280 else i.resize((1280, round(i.height * 1280 / i.width)), Image.LANCZOS); i.save(T / f'{k:02d}.jpg', quality=88)
print(f'原長 {dur:.1f} 秒，成片 {end:.1f} 秒，加 {gain:.1f} dB →', vol(out), f'{out.stat().st_size / 1e6:.1f} MB')
