"""配音（本機 Qwen3-TTS，文字描述設計的原創聲音，經 gpu_run.py 排隊）。只開自己的 ComfyUI、做完關掉。
python tools/audio/gen_voice.py sample 0,1,2 [1,4]   → 每句每個種子一版：assets_src/raw/voice/sample_句_誰_種子.wav"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"; OUT = ROOT / "assets_src/raw/voice"; OUT.mkdir(parents=True, exist_ok=True)
D = json.loads((ROOT / "tools/audio/voices.json").read_text(encoding="utf-8")); WHO, SETS = D["voices"], D["sets"]
def get(p, d=None): return json.load(urllib.request.urlopen(urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}), timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def wf(who, text, shift):
    v = WHO[who]
    return {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False, "text": text, "instruct": v["instruct"], "seed": v["seed"] + shift, "temperature": .7}},
            "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "rg_heli/voice"}}}
own = None; fail = 0; name = sys.argv[1]; shifts = [int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else '0').split(',')]; only = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
if not up(): own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(OUT / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for i, (who, text) in enumerate(SETS[name], 1):
        if only and i not in only: continue
        for shift in shifts:
            out = OUT / f"{name}_{i}_{who}_{shift}.wav"; t = time.time(); pid = get("/prompt", {"prompt": wf(who, text, shift)})["prompt_id"]; h = {}
            while time.time() - t < 300:
                time.sleep(1); h = get(f"/history/{pid}")
                if pid in h: break
            try:
                a = h[pid]["outputs"]["2"]["audio"][0]; src = CD / "ComfyUI/output" / a["subfolder"] / a["filename"]; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-ac", "1", str(out)], check=True); print("ok", out.name, round(time.time() - t), "s", flush=True)
            except Exception as e: fail = 1; print("FAIL", i, repr(e), json.dumps(h)[-500:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
