"""旁白與角色配音（本機 Qwen3-TTS，經 _shared/gpu_run.py 排隊）。聲音全部用文字描述設計，不複製真人。
python tools/gen_voices.py sample|all   → assets_src/raw/voice/<id>_<k>.wav（每句五版，之後用 check_voices.py 挑）"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"
D = json.loads((ROOT / "tools/voice_lines.json").read_text(encoding="utf-8")); OUT = ROOT / "assets_src/raw/voice"; OUT.mkdir(parents=True, exist_ok=True)
def get(p, d=None): return json.load(urllib.request.urlopen(urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}), timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def wf(who, text, k):
    ins, seed = D["designs"][who]
    return {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 512, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False, "text": text, "instruct": ins, "seed": seed + k * 7, "temperature": .7}},
            "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "ant_voice"}}}
own = None; bad = 0
if not up(): own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(OUT / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for i, who, text in D[sys.argv[1] if len(sys.argv) > 1 else "sample"]:
        for k in range(5):
            out = OUT / f"{i}_{k}.flac"
            if out.exists(): continue
            t = time.time(); pid = get("/prompt", {"prompt": wf(who, text, k)})["prompt_id"]; h = {}
            while time.time() - t < 240:
                time.sleep(1); h = get(f"/history/{pid}")
                if pid in h: break
            try: a = h[pid]["outputs"]["2"]["audio"][0]; shutil.copy2(CD / "ComfyUI/output" / a["subfolder"] / a["filename"], out); print("ok", i, k, round(time.time() - t, 1), "s", flush=True)
            except Exception as e: bad = 1; print("FAIL", i, k, repr(e), json.dumps(h)[-300:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(bad)
