"""人物立體化的外殼：python tools/trellis.py 名稱…（給 gpu_run.py 排隊用）。
WSL 偶爾會整個沒回應；直接呼叫會永遠卡住、把大家共用的顯卡佇列一起堵死。這裡先試一下 WSL，沒反應就馬上讓位（離開碼 3），做太久也會收手（離開碼 4）。"""
import subprocess, sys
W = ["wsl.exe", "-d", "Ubuntu", "--"]
def run(cmd, sec, **k):
    p = subprocess.Popen(cmd, **k)
    try: return p.wait(sec)
    except subprocess.TimeoutExpired: subprocess.run(["taskkill", "/T", "/F", "/PID", str(p.pid)], capture_output=True); return None   # 只砍自己開的這一支
if __name__ == "__main__":
    if run(W + ["echo", "ok"], 60, stdout=subprocess.DEVNULL) != 0: print("WSL 沒有回應，先讓位", flush=True); sys.exit(3)
    r = run(W + ["bash", "/mnt/e/1000_claude/realgames/fire-rescue/tools/trellis.sh", *sys.argv[1:]], 420 + 300 * len(sys.argv[1:]))
    if r is None: print("做太久，收手", flush=True)
    sys.exit(4 if r is None else r)
