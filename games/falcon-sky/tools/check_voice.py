"""聽寫旁白，和台詞逐字比對（CPU 就夠，不佔顯卡）。用 ComfyUI 內附的 python 跑，只讀模型快取。
   python_embeded/python.exe tools/check_voice.py art/voice/demo_*.flac"""
import sys, json, glob, difflib, re, io
from pathlib import Path
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
from faster_whisper import WhisperModel
R = Path(__file__).resolve().parent.parent; T = {x[0]: x[2] for x in json.load(open(R / 'tools/voice_lines.json', encoding='utf-8'))}
m = WhisperModel('mobiuslabsgmbh/faster-whisper-large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=6, local_files_only=True)
c = lambda s: re.sub(r'[^\w]', '', s)
for f in [y for x in sys.argv[1:] for y in sorted(glob.glob(x))]:
    seg, _ = m.transcribe(f, language='zh', beam_size=5, initial_prompt='以下是繁體中文的旁白。'); s = ''.join(x.text for x in seg); t = T.get(Path(f).stem, '')
    print(f'{Path(f).stem}  相符 {difflib.SequenceMatcher(None, c(t), c(s)).ratio():.2f}\n   台詞 {t}\n   聽到 {s}', flush=True)
