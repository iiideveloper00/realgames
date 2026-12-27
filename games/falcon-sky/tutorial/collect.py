"""把錄影輸出整理成交件檔：python tutorial/collect.py（先照 record.json 錄好、用 shot.mjs 拍好封面 shots/cov_e.png）"""
import json, shutil, subprocess, sys
from pathlib import Path
from PIL import Image
D = Path(__file__).parent; O = D / 'out'; T = json.loads((D / 'tutorial.json').read_text(encoding='utf-8')); PICK = json.loads((D / 'pick.json').read_text(encoding='utf-8')) if (D / 'pick.json').exists() else {}
for s in T['steps']:
    n = PICK.get(s['img'][:2], s['img'][:2]); f = sorted(O.glob(f'falcon-sky_tut_*_{n}.jpg'))[-1]; i = Image.open(f).convert('RGB'); assert i.width == 1280, i.size; i.save(D / s['img'], quality=86, optimize=True)
shutil.copy(O / 'falcon-sky_tut.mp4', D / 'tutorial.mp4'); c = D.parent / 'shots/cov_e.png'
if len(sys.argv) > 1: c = Path(sys.argv[1])
i = Image.open(c).convert('RGB'); assert i.size == (1280, 720), i.size; i.save(D / 'cover.jpg', quality=88, optimize=True)
assert len(T['tagline']) <= 18 and 4 <= len(T['steps']) <= 6 and len(T['tips']) <= 3 and all(len(s['t']) <= 8 and len(s['d']) <= 24 for s in T['steps']) and all(len(t) <= 24 for t in T['tips']); assert 45 <= (d := float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(D / 'tutorial.mp4')]))) <= 75, d
print('影片 %.1f 秒 %.1f MB' % (d, (D / 'tutorial.mp4').stat().st_size / 1e6), [p.name + ' %dKB' % (p.stat().st_size // 1000) for p in sorted(D.glob('*.jpg'))])
