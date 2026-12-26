"""一件顯卡工作做完配樂：先生成、再評分（結果寫 art/music/score.txt）。由 gpu_run.py 呼叫。"""
import glob, subprocess, sys
PY = r"D:\GenAI\ACE-Step-1.5\.venv\Scripts\python.exe"
c = subprocess.run([PY, "tools/gen_music.py", *sys.argv[1:]]).returncode
with open("art/music/score.txt", "w", encoding="utf-8") as f: subprocess.run([PY, "E:/1000_claude/xmas_mv/pipeline/aesthetic.py", "--cuda", *sorted(glob.glob("art/music/*_?.wav"))], stdout=f)
sys.exit(c)
