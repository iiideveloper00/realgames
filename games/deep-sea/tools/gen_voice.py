"""本機 Qwen3-TTS 配音：聲音是用文字設計的原創聲音，使用者試聽認可後，整批以認可的那一段當範本，每句才會是同一個人、同一個口音（經 _shared/gpu_run.py 排隊）。8188 沒有 ComfyUI 才自己開，做完只關自己開的。
python tools/gen_voice.py [--takes=2] [編號...]   台詞與聲音設計在 voice_lines.json；輸出 art_src/raw/voice/<編號>_<n>.flac"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"; OUT = ROOT / "art_src/raw/voice"; OUT.mkdir(parents=True, exist_ok=True)
L = json.loads((ROOT / "tools/voice_lines.json").read_text(encoding="utf-8")); D = L.pop("_designs")
args = [a for a in sys.argv[1:] if not a.startswith("--")]; takes = int(next((a[8:] for a in sys.argv if a.startswith("--takes=")), 2))
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}); return json.load(urllib.request.urlopen(r, timeout=60))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
REF = {"mei": ("s1_3", "s1"), "prof": ("s3_1", "s3")}      # 使用者 2026-12-25 試聽認可的範本：(音檔, 台詞編號)
UP = {}
def upload(stem):
    if stem in UP: return UP[stem]
    f = OUT / f"{stem}.wav"; subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(OUT / f"{stem}.flac"), "-ac", "1", "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-19:TP=-2", "-ar", "24000", str(f)], check=True)
    b = "deepseavoice"; body = f'--{b}\r\nContent-Disposition: form-data; name="image"; filename="deepsea_{stem}.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode() + f.read_bytes() + f"\r\n--{b}\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue\r\n--{b}--\r\n".encode(); f.unlink()
    UP[stem] = json.load(urllib.request.urlopen(urllib.request.Request(URL + "/upload/image", data=body, headers={"Content-Type": f"multipart/form-data; boundary={b}"}), timeout=60))["name"]; return UP[stem]
def sec(p): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout or 0)
def wf(who, text, shift, ref=None):
    ins, seed = D[who]
    if ref: return {"3": {"class_type": "LoadAudio", "inputs": {"audio": upload(ref[0])}},
        "1": {"class_type": "FB_Qwen3TTSVoiceClone", "inputs": {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False, "target_text": text, "ref_audio": ["3", 0], "ref_text": L[ref[1]][1], "seed": seed + shift, "temperature": .6, "x_vector_only": False, "custom_model_path": str(CD / "ComfyUI/models/qwen-tts/Qwen3-TTS-12Hz-1.7B-Base")}},
        "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "deepsea_voice/v"}}}
    return {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False, "text": text, "instruct": ins, "seed": seed + shift, "temperature": .7}},
            "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "deepsea_voice/v"}}}
own = None; fail = 0
if not up(): own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(OUT / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for n in args or L:
        who, say = L[n][0], L[n][1:]      # 第三欄可放「唸法」：同音常用字；多版時原文與唸法輪流
        for k in range(1, takes + 1):
            text = say[(k - 1) % len(say)]; ref = REF.get(who) or (("m5e_3", "m5e") if n == "m5b" and (OUT / "m5e_3.flac").exists() else None) or ((f"m5b_{k}", "m5b") if n == "m5e" and (OUT / f"m5b_{k}.flac").exists() else None)
            out = OUT / f"{n}_{k}.flac"
            if out.exists() and not args: continue
            t = time.time()
            for roll in range(3):      # 偶爾會停不下來一直唸：太長就換種子重來
              h = {}; t = time.time()
              try:
                pid = get("/prompt", {"prompt": wf(who, text, (k - 1) * 7 + roll * 101, ref)})["prompt_id"]
                while time.time() - t < 240:
                    time.sleep(1); h = get(f"/history/{pid}")
                    if pid in h: break
                a = h[pid]["outputs"]["2"]["audio"][0]; shutil.copy2(CD / "ComfyUI/output" / a["subfolder"] / a["filename"], out); print("ok", n, k, round(time.time() - t, 1), "s", flush=True)
              except Exception as e: fail = 1; print("FAIL", n, k, repr(e), json.dumps(h, ensure_ascii=False)[-500:], flush=True); break
              if sec(out) <= .42 * len(text) + 3: break
              print("太長重來", n, k, sec(out), flush=True); out.unlink()
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
