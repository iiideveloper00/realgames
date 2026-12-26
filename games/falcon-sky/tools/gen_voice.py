"""旁白配音：本機 Qwen3-TTS 聲音設計（ComfyUI 節點 FB_Qwen3TTSVoiceDesign），一律經 _shared/gpu_run.py 排隊。
8188 沒有 ComfyUI 才自己開，做完只關自己開的。清單在 tools/voice_lines.json：[[檔名, 聲音, 句子], ...] → art/voice/<檔名>.flac
python tools/gen_voice.py [檔名開頭]"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; OUT = ROOT / "art/voice"; OUT.mkdir(parents=True, exist_ok=True)
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"
# 原創聲音，只用文字描述，不複製任何人
VOICES = {
 "she": ("四十歲左右的女性，自然紀錄片旁白。聲音低而溫暖、清楚、不急，像在崖邊輕聲說給身旁的孩子聽，帶一點笑意與敬意。台灣口音的國語，咬字自然，不要播音腔，不要誇張，不要氣音過重。", 53001),
 "he": ("六十歲左右的男性，看了一輩子鳥的老觀察員。聲音厚實、略帶沙啞，語速慢，語氣沉穩親切，句尾常有一點停頓。台灣口音的國語，像在聊天，不要播音腔，不要誇張。", 53021),
}
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(r, timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def wf(text, voice, n):
    ins, seed = VOICES[voice]
    return {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {"text": text, "instruct": ins, "seed": seed, "temperature": .7, "model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False}},
            "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "falcon_sky/" + n}}}
pre = sys.argv[1] if len(sys.argv) > 1 else ""; L = [x for x in json.loads((ROOT / "tools/voice_lines.json").read_text(encoding="utf-8")) if x[0].startswith(pre)]
own = None; fail = 0
if not up(): own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(ROOT / "art/voice/comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for n, v, text in L:
        t = time.time(); hist = {}
        try:
            pid = get("/prompt", {"prompt": wf(text, v, n)})["prompt_id"]
            while time.time() - t < 420:
                time.sleep(1); hist = get(f"/history/{pid}")
                if pid in hist: break
            a = hist[pid]["outputs"]["2"]["audio"][0]; src = CD / "ComfyUI/output" / a["subfolder"] / a["filename"]; shutil.copy2(src, OUT / (n + src.suffix)); print("ok", n, round(time.time() - t), "s", flush=True)
        except Exception as e: fail = 1; print("FAIL", n, repr(e), getattr(e, "read", lambda: b"")()[:600], json.dumps(hist)[-500:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
