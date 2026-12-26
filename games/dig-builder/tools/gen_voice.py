"""配音：本機 Qwen3-TTS，用文字描述設計原創聲音。必須經 _shared/gpu_run.py 執行。
python tools/gen_voice.py [sample|all|key,key] [每句做幾版]；台詞在 tools/voice_lines.json {"key":[角色,字幕,(選)唸法]}
輸出 art/raw/voice/<key>_<版>.wav，已有的跳過；再用 tools/check_voice.py 挑版本。"""
import json, subprocess, sys, time, urllib.request
from pathlib import Path
R = Path(__file__).resolve().parent.parent; CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"; O = R / "art/raw/voice"; O.mkdir(parents=True, exist_ok=True)
CAST = {
 "foreman": ("五十多歲的台灣男性工地師傅，嗓音厚實爽朗、有一點沙啞，做事可靠，對徒弟很有耐心，像在工地現場面對面說話，台灣口音的國語。不要播音腔，不要誇張。", 919001),
 "signal": ("二十八歲的台灣女性吊車指揮手，聲音清亮俐落、有精神，像在用無線電對操作員下口令，咬字清楚，台灣口音的國語。不要播音腔，不要尖細。", 919021),
 "girl": ("七歲的台灣小女孩，聲音清脆開心、自然的童音，看到新家很興奮，台灣口音的國語。不要成人假裝小孩的聲音。", 919041),
}
def get(p, d=None): return json.load(urllib.request.urlopen(urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}), timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
L = json.loads((R / "tools/voice_lines.json").read_text(encoding="utf-8")); mode = sys.argv[1] if len(sys.argv) > 1 else "sample"; takes = int(sys.argv[2]) if len(sys.argv) > 2 else 3
keys = [k for k in L if (k.startswith("s_") if mode == "sample" else mode == "all" or k in mode.split(","))]; own = None; bad = 0
if not up(): own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(O / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for k in keys:
        for n in range(1, takes + 1):
            out = O / f"{k}_{n}.wav"
            if out.exists(): continue
            who, txt = L[k][0], L[k][-1]; ins, seed = CAST[who]; t = time.time(); h = {}
            wf = {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False, "text": txt, "instruct": ins, "seed": seed + (n - 1) * 7, "temperature": .7}},
                  "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "digbuilder_voice"}}}
            try:
                pid = get("/prompt", {"prompt": wf})["prompt_id"]
                while time.time() - t < 240:
                    time.sleep(.7); h = get(f"/history/{pid}")
                    if pid in h: break
                a = h[pid]["outputs"]["2"]["audio"][0]; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(CD / "ComfyUI/output" / a["subfolder"] / a["filename"]), "-ac", "1", str(out)], check=True); print("ok", k, n, round(time.time() - t), "s", flush=True)
            except Exception as e: bad = 1; print("FAIL", k, n, repr(e), json.dumps(h)[-300:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(bad)
