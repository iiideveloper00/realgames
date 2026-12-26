"""本地 Qwen-Image 2.1 產素材圖（一律經 _shared/gpu_run.py 排隊）。8188 沒有 ComfyUI 才自己開，做完只關自己開的。
python tools/gen_images.py [seed=數字] [名稱...]   -> art/raw/*.png"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"; RAW = ROOT / "art/raw"
NEG = "text, watermark, logo, border, frame, illustration, cartoon, painting, low quality, blurry"
TEX = "Seamless tileable photographic texture, straight orthographic view, flat even overcast lighting, no cast shadows, no perspective, uniform detail edge to edge. "
SKY = " Realistic photograph, the whole cloud is inside the frame with empty margin on every side, isolated on a perfectly uniform flat pure blue #0000FF background, soft wispy edges, neutral white and light grey, sunlight from the upper left. No landscape."
KEY = " Isolated on a perfectly uniform flat pure magenta #FF00FF background, no shadow, no ground."
JOBS = {
 "rock": "Documentary photograph, straight-on flat view of a natural weathered limestone and basalt sea cliff face filling the entire frame, chaotic irregular fractured ledges, broken blocks of many different sizes, uneven strata, vertical cracks, bird-dropping stains, sparse ochre lichen, warm grey, overcast flat light, no sky, no sea, no ground, no repetition.",
 "rock2": "Close documentary photograph, straight-on view of rough craggy granite rock surface filling the entire frame, irregular broken facets, natural fractures of varied size, pitted weathering, grey and warm beige with a little moss, overcast flat light, no repetition, no pattern.",
 "grass": TEX + "Aerial view straight down onto windswept coastal clifftop turf, short muted green and straw-coloured grass tussocks, tiny patches of heather and bare soil.",
 "cloud1": "A single large fair-weather cumulus cloud with a flat slightly darker base and billowing cauliflower top, seen from the side." + SKY,
 "cloud2": "A single wide low cumulus cloud bank, elongated horizontally, ragged edges, flat grey base, seen from the side." + SKY,
 "cloud3": "A single towering cumulus congestus cloud, tall, dramatic volume and shading, seen from the side." + SKY,
 "cloud4": "A single small torn fluffy cumulus fractus cloud, light and wispy, seen from the side." + SKY,
 "spruce": "A single flat Norway spruce branch spray photographed straight from above, main stem running vertically from bottom centre to the top, side twigs densely covered with green needles, filling the frame." + KEY,
 "leaves": "A dense bushy clump of beech tree twigs with many small green leaves, roughly round, filling the frame, flat even light." + KEY,
 "chick": "Full body photograph of one fluffy white downy peregrine falcon chick about two weeks old sitting upright, front three-quarter view, small hooked grey beak closed, dark round eyes, isolated on a perfectly uniform flat pure blue #0000FF background, no shadow, no ground, soft even studio light, entire body visible inside the frame.",
 "chickopen": "Full body photograph of one fluffy white downy peregrine falcon chick about two weeks old sitting upright and begging for food, beak wide open showing pink mouth, looking up, front three-quarter view, dark round eyes, isolated on a perfectly uniform flat pure blue #0000FF background, no shadow, no ground, soft even studio light, entire body visible inside the frame.",
 "chick2": "Full body photograph of one peregrine falcon fledgling about five weeks old standing upright, brown juvenile feathers emerging through white down, streaked breast, wings folded, three-quarter view, isolated on a perfectly uniform flat pure blue #0000FF background, no shadow, no ground, soft even studio light, entire body visible inside the frame.",
 "adult": "Full body photograph of one adult peregrine falcon perched upright, slate blue-grey back and folded wings, black hood and moustache stripe, white throat, creamy breast with fine black barring, yellow feet and yellow eye ring, long folded wings reaching the tail tip, three-quarter view, plain light grey background, soft even studio light, entire body visible.",
 "icon": "Photorealistic mobile game app icon artwork: a peregrine falcon in a steep hunting stoop, wings tucked, sharp head with dark eye and yellow eye ring, slate-blue back, barred white breast, streaking diagonally downward in front of sunlit sea cliffs in golden evening light, motion blurred background, cinematic.",
}
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(r, timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def wf(pos, name, seed):
    return {"1": {"class_type": "UNETLoader", "inputs": {"unet_name": "qwen_image_2.1_int8_convrot.safetensors", "weight_dtype": "default"}},
     "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen3vl_8b_int8_convrot.safetensors", "type": "qwen_image", "device": "default"}},
     "3": {"class_type": "VAELoader", "inputs": {"vae_name": "qwen_image_2.1_vae_bf16.safetensors"}},
     "4": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": pos}}, "5": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": NEG}},
     "6": {"class_type": "EmptyLatentImage", "inputs": {"width": 1024, "height": 1024, "batch_size": 1}},
     "7": {"class_type": "KSampler", "inputs": {"model": ["1", 0], "positive": ["4", 0], "negative": ["5", 0], "latent_image": ["6", 0], "seed": seed, "steps": 24, "cfg": 4.0, "sampler_name": "euler", "scheduler": "simple", "denoise": 1.0}},
     "8": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["3", 0]}}, "9": {"class_type": "SaveImage", "inputs": {"images": ["8", 0], "filename_prefix": "falcon_" + name}}}
own = None; fail = 0; args = sys.argv[1:]; seed = 77
if args and args[0].startswith("seed="): seed = int(args.pop(0)[5:])
if not up():
    own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(RAW / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    for n in args or JOBS:
        out = RAW / f"{n}.png"
        if out.exists() and not args: continue
        t = time.time(); pid = get("/prompt", {"prompt": wf(JOBS[n], n, seed)})["prompt_id"]; hist = {}
        while time.time() - t < 420:
            time.sleep(1.5); hist = get(f"/history/{pid}")
            if pid in hist: break
        try:
            im = hist[pid]["outputs"]["9"]["images"][0]; shutil.copy2(CD / "ComfyUI/output" / im["subfolder"] / im["filename"], out); print("ok", n, round(time.time() - t), "s", flush=True)
        except Exception as e: fail = 1; print("FAIL", n, repr(e), json.dumps(hist)[-400:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
