"""配音（本地 Qwen3-TTS 文字描述設計原創聲音，經 gpu_run.py 排隊）。python tools/gen_voice.py [sample|all] 
台詞在 tools/voice_lines.json：{"key":[角色,字幕,(選)唸法]}。輸出 assets_src/voice/<key>.wav，已有的跳過。"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"; OUT = ROOT / "assets_src/voice"; OUT.mkdir(parents=True, exist_ok=True)
CAST = {
 "dispatch": ("三十多歲的台灣女性勤務指揮中心執勤員，聲音清楚沉穩、語速略快但咬字清晰，專業冷靜，台灣口音的國語，像在無線電裡說話。不要誇張。捲舌音很輕、沒有兒化音、很少輕聲、語調平緩自然，像台灣人平常在講話，不要北京腔，不要播音腔。", 727001),
 "captain": ("四十多歲的台灣男性消防隊長，嗓音低沉有力、可靠，帶一點沙啞，像在火場對隊友下指令，簡短果斷，台灣口音的國語。捲舌音很輕、沒有兒化音、很少輕聲、語調平緩自然，像台灣人平常在講話，不要北京腔，不要播音腔。", 727021),
 "ama": ("七十歲的台灣阿嬤，聲音蒼老虛弱、害怕，邊咳邊求救，台灣國語口音，語速慢，不要尖細。捲舌音很輕、沒有兒化音、很少輕聲、語調平緩自然，像台灣人平常在講話，不要北京腔，不要播音腔。", 727041),
 "agong": ("七十五歲的台灣阿公，嗓音沙啞虛弱，喘著氣說話，台灣國語口音，語速慢。捲舌音很輕、沒有兒化音、很少輕聲、語調平緩自然，像台灣人平常在講話，不要北京腔，不要播音腔。", 727061),
 "kid": ("六歲的台灣小男孩，聲音稚嫩清亮、害怕得快哭了，台灣口音的國語，自然的童音。不要成人假裝小孩的聲音。捲舌音很輕、沒有兒化音、很少輕聲、語調平緩自然，像台灣人平常在講話，不要北京腔，不要播音腔。", 727081),
 "man": ("三十多歲的台灣男性，聲音虛弱沙啞，被煙嗆到剛醒來，台灣口音的國語。捲舌音很輕、沒有兒化音、很少輕聲、語調平緩自然，像台灣人平常在講話，不要北京腔，不要播音腔。", 727101),
 "narrator": ("三十歲的台灣女性，聲音溫暖親切、清楚，像在對小朋友和家長說重要的事，台灣口音的國語。捲舌音很輕、沒有兒化音、很少輕聲、語調平緩自然，像台灣人平常在講話，不要北京腔，不要播音腔。", 727121),
}
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}); return json.load(urllib.request.urlopen(r, timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
L = json.loads((ROOT / "tools/voice_lines.json").read_text(encoding="utf-8")); mode = sys.argv[1] if len(sys.argv) > 1 else "sample"; shift = int(sys.argv[2]) if len(sys.argv) > 2 else 0
todo = [k for k in L if (k.startswith("s_") if mode == "sample" else mode == "all" or k in sys.argv[1].split(","))]; own = None; bad = 0
if not up(): own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(OUT / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for k, n in [(k, n) for k in todo for n in range(4 if mode == "sample" else 1)]:   # 小樣每句四版，聽寫後挑一版
        out = OUT / (f"{k}_{n + 1}.wav" if mode == "sample" else f"{k}.wav")
        if out.exists() and mode in ("sample", "all"): continue
        who, txt = L[k][0], L[k][-1]; ins, seed = CAST[who]; t = time.time()
        wf = {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False, "text": txt, "instruct": ins, "seed": seed + shift + n * 37, "temperature": .7}},
              "2": {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "fire_voice"}}}
        pid = get("/prompt", {"prompt": wf})["prompt_id"]; h = {}
        while time.time() - t < 240:
            time.sleep(.7); h = get(f"/history/{pid}")
            if pid in h: break
        try:
            a = h[pid]["outputs"]["2"]["audio"][0]; src = CD / "ComfyUI/output" / a["subfolder"] / a["filename"]; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-ac", "1", str(out)], check=True); print("ok", out.stem, round(time.time() - t), "s", flush=True)
        except Exception as e: bad = 1; print("FAIL", k, repr(e), json.dumps(h)[-300:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(bad)
