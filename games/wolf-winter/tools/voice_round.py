"""錄一輪再聽寫檢查，一次排隊做完：python tools/voice_round.py <lines.json> <輸出資料夾> <每句版數>（經 _shared/gpu_run.py 執行）"""
import subprocess, sys
PY = r"D:/ComfyUI_windows_portable_nvidia_test/python_embeded/python.exe"
r = subprocess.run([sys.executable, "tools/gen_voice.py", *sys.argv[1:4]]).returncode
sys.exit(r or subprocess.run([PY, "tools/check_voice.py", *sys.argv[1:3]]).returncode)
