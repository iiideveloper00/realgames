"""旁白配音（本機 Qwen3-TTS，經 _shared/gpu_run.py 排隊）。先用文字描述設計原創聲音，再用那段聲音念所有句子，音色才一致。
  python tools/gen_voice.py sample   五句小樣 → art/voice/sample/（每句每個聲音版本各兩次）
  python tools/gen_voice.py all      tools/voice_lines.json 全部（使用者聽過小樣同意才跑）→ art/voice/all/"""
import hashlib, json, subprocess, sys, time, urllib.request, uuid
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; ART = ROOT / "art/voice"; URL = "http://127.0.0.1:8188"
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); BASE = CD / "ComfyUI/models/qwen-tts/Qwen3-TTS-12Hz-1.7B-Base"
TW = "說的是台灣國語，台灣腔很明顯：捲舌音很輕、幾乎不捲，完全沒有兒化音，每個字都唸滿、很少輕聲，語調平緩柔和。絕對不要北京腔，不要中國北方口音，不要播音腔。"
WHO = {
 "grandpa": ("五十多歲的台灣男性，在台灣長大，晚上在營火邊講故事給自己的孩子聽，聲音低沉溫厚，用平常聊天的速度，偶爾停一下，不朗誦、不拖長。" + TW, "以前以前啊，這片森林裡面住著一種很大很大的動物喔。牠走過去的時候，連地上都會一直抖。", 65001),
}
SAMPLE = [("grandpa", t) for t in ("有一顆蛋，輕輕動了一下。", "現在，換你追牠了。", "這片森林，變小了。", "新的一窩，正在看著你。", "牠們長大了，要去找自己的家了。")]
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"}); return json.load(urllib.request.urlopen(r, timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def upload(path, name):
    b = uuid.uuid4().hex; body = f"--{b}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"{name}\"\r\nContent-Type: audio/wav\r\n\r\n".encode() + path.read_bytes() + f"\r\n--{b}--\r\n".encode()
    return json.load(urllib.request.urlopen(urllib.request.Request(URL + "/upload/image", data=body, headers={"Content-Type": f"multipart/form-data; boundary={b}"})))["name"]
C = {"model_choice": "1.7B", "device": "cuda", "precision": "bf16", "language": "Chinese", "max_new_tokens": 1024, "top_p": .8, "top_k": 20, "repetition_penalty": 1.05, "attention": "sdpa", "unload_model_after_generate": False}
SAVE = {"class_type": "SaveAudio", "inputs": {"audio": ["1", 0], "filename_prefix": "rex_voice"}}
def design(w, seed): return {"1": {"class_type": "FB_Qwen3TTSVoiceDesign", "inputs": {**C, "text": WHO[w][1], "instruct": WHO[w][0], "seed": seed, "temperature": .7}}, "2": SAVE}
def clone(ref, w, text, seed): return {"3": {"class_type": "LoadAudio", "inputs": {"audio": ref}}, "1": {"class_type": "FB_Qwen3TTSVoiceClone", "inputs": {**C, "target_text": text, "ref_audio": ["3", 0], "ref_text": WHO[w][1], "seed": seed, "temperature": .6, "x_vector_only": False, "custom_model_path": str(BASE)}}, "2": SAVE}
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
key = lambda w, t: hashlib.sha1(f"{w}|{t}".encode()).hexdigest()[:10]
mode = sys.argv[1]; only = int(sys.argv[2]) if len(sys.argv) > 2 else None; takes = int(sys.argv[3]) if len(sys.argv) > 3 else 3; own = None; fail = 0
if not up():
    ART.mkdir(parents=True, exist_ok=True); own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(ART / "comfy.log").open("w"), stderr=subprocess.STDOUT)
    for _ in range(150):
        if up(): break
        time.sleep(2)
try:
    for w, (_, _, s) in WHO.items():
        for i in range(3):
            o = ART / f"ref/{w}_{i}.wav"
            if not o.exists(): run(design(w, s + i * 13), o)
    pick = json.loads((ART / "pick.json").read_text()) if (ART / "pick.json").exists() else {}
    todo = SAMPLE if mode == "sample" else [tuple(x) for x in json.loads((ROOT / "tools/voice_lines.json").read_text(encoding="utf-8"))]
    cand = {w: ([pick[w]] if w in pick else [0, 1, 2]) for w in WHO}; refs = {(w, i): upload(ART / f"ref/{w}_{i}.wav", f"rex_{w}_{i}.wav") for w in WHO for i in cand[w]}
    for n, (w, t) in enumerate(todo):
        if only is not None and n != only: continue
        for i in cand[w]:
            for k in range(takes):
                o = ART / (f"sample/{n}_{w}_{i}_{k}.wav" if mode == "sample" else f"all/{key(w, t)}_{k}.wav")
                if o.exists(): continue
                try: run(clone(refs[w, i], w, t, WHO[w][2] + 500 + k * 7), o)
                except Exception as e: fail = 1; print("FAIL", w, t, repr(e)[-400:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
