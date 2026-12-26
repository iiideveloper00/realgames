"""本地 Qwen-Image 2.1 產貼圖（經 _shared/gpu_run.py 排隊）。8188 沒有 ComfyUI 才自己開，做完只關自己開的。
python tools/gen_images.py [名稱...]    提示詞在 image_prompts.json"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"
NEG = "directional shadow, vignette, text, watermark, plants, fish, logo, border, frame, perspective, illustration, cartoon"
JOBS = json.loads((ROOT / "tools/image_prompts.json").read_text(encoding="utf-8"))
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(r, timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def wf(pos, name, seed, w, h):
    neg = NEG
    if isinstance(pos, dict): pos, neg = pos["p"], pos["n"]
    return {"1": {"class_type": "UNETLoader", "inputs": {"unet_name": "qwen_image_2.1_int8_convrot.safetensors", "weight_dtype": "default"}},
     "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen3vl_8b_int8_convrot.safetensors", "type": "qwen_image", "device": "default"}},
     "3": {"class_type": "VAELoader", "inputs": {"vae_name": "qwen_image_2.1_vae_bf16.safetensors"}},
     "4": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": pos}}, "5": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": neg}},
     "6": {"class_type": "EmptyLatentImage", "inputs": {"width": w, "height": h, "batch_size": 1}},
     "7": {"class_type": "KSampler", "inputs": {"model": ["1", 0], "positive": ["4", 0], "negative": ["5", 0], "latent_image": ["6", 0], "seed": seed, "steps": 24, "cfg": 4.0, "sampler_name": "euler", "scheduler": "simple", "denoise": 1.0}},
     "8": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["3", 0]}}, "9": {"class_type": "SaveImage", "inputs": {"images": ["8", 0], "filename_prefix": "deepsea_" + name}}}
own = None; fail = 0; (ROOT / "art_src/raw").mkdir(parents=True, exist_ok=True)
if not up():
    own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(ROOT / "art_src/raw/comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    args = sys.argv[1:]; seed = 41
    if args and args[0].startswith("seed="): seed = int(args.pop(0)[5:])
    for n in args or JOBS:
        out = ROOT / "art_src/raw" / f"{n}.png"
        if out.exists() and not args: continue
        t = time.time(); w, h = (1472, 832) if n in ("cover", "pano") else (1024, 1024)
        pid = get("/prompt", {"prompt": wf(JOBS[n], n, seed, w, h)})["prompt_id"]; hist = {}
        while time.time() - t < 420:
            time.sleep(1.5); hist = get(f"/history/{pid}")
            if pid in hist: break
        try:
            im = hist[pid]["outputs"]["9"]["images"][0]; shutil.copy2(CD / "ComfyUI/output" / im["subfolder"] / im["filename"], out); print("ok", n, round(time.time() - t), "s", flush=True)
        except Exception as e: fail = 1; print("FAIL", n, repr(e), json.dumps(hist)[-400:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
