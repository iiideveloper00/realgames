"""配音：本機 Qwen3-TTS 聲音設計（ComfyUI 節點）。必須經 _shared/gpu_run.py 執行。8188 沒開才自己開，做完只關自己開的。
python tools/gen_voice.py <lines.json> <輸出資料夾> [每句版數]   lines.json：[[id, 角色, 文字], ...]"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"; ROOT = Path(__file__).resolve().parent.parent
TW = "說的是台灣國語，台灣腔很明顯：捲舌音很輕、幾乎不捲，完全沒有兒化音，每個字都唸滿、很少輕聲，語調平緩柔和。絕對不要北京腔，不要中國北方口音，不要播音腔。"
WHO = {   # 原創聲音，只用文字描述設計
 "nar2": ("四十歲左右的台灣媽媽，聲音溫暖、低低的，冬天晚上在床邊跟小孩講狼的故事，用平常講話的速度，不朗誦、不拖長。" + TW, 5101),
 "nar2!": ("四十歲左右的台灣媽媽，聲音溫暖但是現在很緊急，急促、大聲地提醒小孩快跑，咬字清楚，不要尖叫。" + TW, 5101),
 "man2": ("六十歲左右的台灣山上巡山員，嗓音低沉厚實、帶一點沙啞，像阿伯在旁邊慢慢提醒小朋友，語氣輕鬆，用平常講話的速度，不朗誦。" + TW, 5207),
 "man3": ("五十多歲的台灣男性，國小自然老師，嗓音低沉溫厚、乾淨不沙啞，站在旁邊提醒小朋友，咬字非常清楚，每個字都聽得懂，用平常講話的速度，不朗誦、不含糊。" + TW, 5311),
 "nar": ("四十多歲的台灣女性，聲音溫暖、低而沉靜，像在冬夜裡輕聲說故事，語速偏慢，句尾自然收住，台灣口音的國語。不要播音腔，不要誇張。", 4101),
 "man": ("五十多歲的台灣男性，嗓音低沉厚實、帶一點氣音，像看了一輩子狼的老自然觀察員，語速從容，台灣口音的國語。不要播音腔，不要誇張。", 4207),
 "nar!": ("四十多歲的台灣女性，聲音溫暖但情況危急，壓低嗓子急促提醒，清楚有力，台灣口音的國語。不要尖叫，不要播音腔。", 4101),
}
def get(p, d=None): return json.load(urllib.request.urlopen(urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}), timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
lines = json.loads(Path(sys.argv[1]).read_text(encoding="utf8")); O = Path(sys.argv[2]); O.mkdir(parents=True, exist_ok=True); N = int(sys.argv[3]) if len(sys.argv) > 3 else 1; own = None; bad = 0
if not up(): own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(O / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for i, who, text in lines:
        for take in range(1, N + 1):
            out = O / f"{i}_{take}.wav"
            if out.exists(): continue
            ins, seed = WHO[who]; lim = max(4, .45 * len(text) + 2)
            for shift in range(3):
                t = time.time(); pid = get("/prompt", {"prompt": {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False, "text": text, "instruct": ins, "seed": seed + (take - 1) * 101 + shift * 7, "temperature": .7}}, "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "wolf_winter/v"}}}})["prompt_id"]; h = {}
                while time.time() - t < 240 and pid not in h: time.sleep(.7); h = get(f"/history/{pid}")
                try: a = h[pid]["outputs"]["2"]["audio"][0]
                except Exception as e: print("FAIL", i, repr(e), json.dumps(h)[-300:], flush=True); bad = 1; break
                src = CD / "ComfyUI/output" / a["subfolder"] / a["filename"]; tmp = O / f"{i}_{take}.flac"; shutil.copy2(src, tmp); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), "-ac", "1", str(out)], check=True); tmp.unlink()
                d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)], capture_output=True, text=True).stdout or 0); print(i, take, f"{d:.1f}s / {lim:.1f}", f"{time.time()-t:.0f}s", flush=True)
                if d <= lim: break
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(bad)
