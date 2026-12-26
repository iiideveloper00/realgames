"""配音（本地 Qwen3-TTS，經 gpu_run.py 排隊）。每個角色先用文字描述設計一段原創聲音，再用那段聲音念所有台詞，音色才會一致。
  python tools/gen_voices.py design            設計聲音，每人三個版本 → art/voice/ref/<角色>_<n>.wav
  python tools/gen_voices.py sample            五句小樣 → art/voice/sample/
  python tools/gen_voices.py all               lines.json 全部台詞（使用者聽過小樣同意後才跑）"""
import hashlib, json, re, shutil, subprocess, sys, time, urllib.request, uuid
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; ART = ROOT / "art/voice"; URL = "http://127.0.0.1:8188"
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); BASE = CD / "ComfyUI/models/qwen-tts/Qwen3-TTS-12Hz-1.7B-Base"
WHO = {
 "ata": ("三十歲左右的女性，基地電腦的聲音：清晰、沉穩、溫暖，像可靠的老朋友，語速中等偏慢，咬字清楚，自然的台灣口音國語。不要播音腔，不要機器人腔，不要捲舌太重。",
         "我是基地電腦，叫我阿塔。這裡離家很遠，不過別擔心，我會一直陪著你。", 52001),
 "ruohai": ("二十八歲左右的女性太空人，聲音明亮有精神、帶笑意、個性爽朗直接，語速稍快，自然的台灣口音國語，像在跟好朋友講話。不要播音腔，不要撒嬌，不要捲舌太重。",
         "嗨，我是若海！坐了七個月的太空船，終於可以下來走一走了。", 52101),
 "earth": ("四十五歲左右的男性，地球控制中心的通訊員，聲音低沉溫厚、冷靜專業但藏不住激動，語速中等，自然的台灣口音國語。不要播音腔，不要捲舌太重。",
         "火星基地，這裡是地球。訊號很清楚，請繼續說，我們都在聽。", 52201),
}
SAMPLE = [
 ("ata", "氧氣還夠用一陣子，先熟悉一下身體。這裡的重力，只有地球的三分之一多一點。"),
 ("ata", "停電了！備援電池正在啟動，先把不急的設備關掉。"),
 ("earth", "我們收到了！整個控制室都站起來拍手。你種活了火星上第一株植物。"),
 ("ruohai", "我看到你了！降落得真穩，等一下教我開那台六輪車。"),
 ("ruohai", "底下好黑……等等，那邊會發亮的，是冰嗎？"),
]
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}); return json.load(urllib.request.urlopen(r, timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def upload(path, name):
    b = uuid.uuid4().hex; body = f"--{b}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"{name}\"\r\nContent-Type: audio/wav\r\n\r\n".encode() + path.read_bytes() + f"\r\n--{b}--\r\n".encode()
    return json.load(urllib.request.urlopen(urllib.request.Request(URL + "/upload/image", data=body, headers={"Content-Type": f"multipart/form-data; boundary={b}"})))["name"]
C = {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False}
SAVE = {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "mars_voice"}}
def design(who, seed): return {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {**C, "text": WHO[who][1], "instruct": WHO[who][0], "seed": seed, "temperature": .7}}, "2": SAVE}
def clone(ref, who, text, seed): return {"3": {"class_type": "LoadAudio", "inputs": {"audio": ref}}, "1": {"class_type": "FB_Qwen3TTSVoiceClone", "inputs": {**C, "target_text": text, "ref_audio": ["3", 0], "ref_text": WHO[who][1], "seed": seed, "temperature": .6, "x_vector_only": False, "custom_model_path": str(BASE)}}, "2": SAVE}
def run(wf, out):
    pid = get("/prompt", {"prompt": wf})["prompt_id"]; t = time.time()
    while True:
        time.sleep(.6); h = get(f"/history/{pid}")
        if pid in h:
            s = h[pid]["status"]
            if s.get("status_str") == "error": raise RuntimeError(str(s.get("messages"))[-600:])
            if s.get("completed"): a = h[pid]["outputs"]["2"]["audio"][0]; break
        if time.time() - t > 240: raise TimeoutError
    out.parent.mkdir(parents=True, exist_ok=True); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(CD / "ComfyUI/output" / a["subfolder"] / a["filename"]), "-ac", "1", str(out)], check=True); print("ok", out.name, flush=True)
def key(w, t): return hashlib.sha1(f"{w}|{t}".encode()).hexdigest()[:10]
mode = sys.argv[1]; own = None
if not up():
    own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(ROOT / "comfy.log").open("w"), stderr=subprocess.STDOUT)
    for _ in range(150):
        if up(): break
        time.sleep(2)
fail = 0
try:
    if mode in ("design", "sample"):
        for w, (_, _, s) in WHO.items():
            for i in range(3):
                o = ART / f"ref/{w}_{i}.wav"
                if not o.exists(): run(design(w, s + i * 13), o)
    if mode in ("sample", "all"):
        pick = json.loads((ART / "pick.json").read_text()) if (ART / "pick.json").exists() else {}
        todo = SAMPLE if mode == "sample" else [tuple(x) for x in json.loads((ART / "lines.json").read_text(encoding="utf-8"))]
        cand = {w: ([pick[w]] if w in pick else [0, 1, 2]) for w in WHO}; refs = {(w, i): upload(ART / f"ref/{w}_{i}.wav", f"mars_{w}_{i}.wav") for w in WHO for i in cand[w]}
        for n, (w, t) in enumerate(todo):
            for i in cand[w]:
                for k in range(2 if mode == "sample" else 3):
                    o = ART / (f"sample/{n}_{w}_{i}_{k}.wav" if mode == "sample" else f"all/{key(w, t)}_{k}.wav")
                    if o.exists(): continue
                    try: run(clone(refs[w, i], w, t, WHO[w][2] + 500 + k * 7), o)
                    except Exception as e: fail = 1; print("FAIL", w, t, repr(e)[-400:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
