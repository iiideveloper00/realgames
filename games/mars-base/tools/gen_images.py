"""本地 Qwen-Image 2.1 產貼圖與 3D 參考圖。經由 _shared/gpu_run.py 排隊執行。
8188 沒有 ComfyUI 時自己開一個，做完關掉自己開的那個。 python tools/gen_images.py [名稱...]"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"
TEXN = "directional shadow, strong shadow, vignette, text, watermark, logo, border, frame, perspective, horizon, blurry, illustration, cartoon, footprints, plants"
OBJN = "multiple objects, cropped, cut off, scenery, floor, ground, cast shadow, text, watermark, logo, flag, letters, blurry, cartoon, toy, stylized, frame, border"
TEX = "photorealistic scientific photography, perfectly even flat diffuse overcast lighting, uniform density from edge to edge, sharp focus everywhere, texture scan"
OBJ = "single object only, centered, entire object fully visible with margin, plain pure white background, soft even studio lighting, photorealistic, highly detailed, no cast shadow, no text, no logos"
A = "an original-design realistic modern Mars EVA spacesuit worn by an astronaut, off-white thick fabric with light grey panels and a few small muted orange accent bands, large round glossy dark gold reflective visor bubble helmet, compact rigid life-support backpack, chest control box, hoses, thick gloves, heavy treaded dark grey boots, faint rust dust on boots and shins"
JOBS = {
 "regolith": (TEXN, f"straight top-down orthographic view of Martian regolith ground two meters across, fine rust-orange dust with many scattered small dark basaltic pebbles and granules, {TEX}"),
 "bedrock": (TEXN, f"straight top-down orthographic view of flat fractured Martian mudstone bedrock four meters across, pale tan-ochre irregular polygonal cracked slabs with rust-red dust filling the cracks, {TEX}"),
 "rock": (TEXN + ", cracks", f"macro surface of weathered Martian basalt, dark grey-brown fine-grained volcanic rock with small pits and thin patches of rust-orange dust, {TEX}"),
 "sand": (TEXN, f"straight top-down orthographic view of Martian wind-blown sand with small regular wind ripples, two meters across, cinnamon-brown basaltic sand, brighter orange dust on ripple crests, {TEX}"),
 "suit": (TEXN, f"macro of white spacesuit outer fabric, woven ripstop weave, slightly wrinkled and soft, subtle fine rust-red dust worked into the weave, no seams, {TEX}"),
 "foil": (TEXN, f"crinkled gold multi-layer insulation foil of a spacecraft filling the frame, dense fine crinkles, amber gold kapton, {TEX}"),
 "hull": (TEXN, f"orthographic front view of white painted spacecraft hull made of rectangular aluminium panels of varied sizes with thin recessed seams, small flush rivets, a few access hatches and small vents, slightly scuffed paint, faint rust-red dust streaks, {TEX}"),
 "ice": (TEXN, f"exposed subsurface water ice cliff surface, bluish-white glacial ice with thin embedded horizontal layers of rust-red dust, trapped bubbles and fractures, {TEX}"),
 "leaf": ("multiple leaves, shadow, text, stem bundle, hand, plate, blurry", "a single fresh green butterhead lettuce leaf, flat lay, straight top-down view, stem pointing down, whole leaf visible, bright green with pale veins, pure black background, even lighting, photorealistic"),
 "leaf2": ("multiple leaves, shadow, text, hand, blurry", "a single compound potato plant leaf with several leaflets, flat lay, straight top-down view, stem pointing down, whole leaf visible, deep green, pure black background, even lighting, photorealistic"),
 "char_astro_a": (OBJN, f"{A}, full body, front view, standing upright in a symmetrical A-pose, both arms held straight out and down at 45 degrees well away from the body, legs apart, hands open, {OBJ}"),
 "char_astro_b": (OBJN, f"{A}, full body, slight three-quarter front view, standing upright in a symmetrical A-pose, both arms held straight out and down at 45 degrees well away from the body, legs apart, {OBJ}"),
 "env_probe": (OBJN, f"an old original-design robotic Mars lander probe from decades ago, low hexagonal deck on three legs with footpads, two round folded-out solar panels coated in thick rust-red dust, small dish antenna, camera mast, weathered metal and faded gold foil, three-quarter view from slightly above, {OBJ}"),
 "env_moxie": (OBJN, f"a rugged industrial oxygen generator machine for a Mars base, boxy white and grey metal frame about two meters wide, two vertical white pressure tanks, pipes, valves, a round pressure gauge, a red hand-wheel valve on the front, radiator fins, cable sockets, light rust dust, three-quarter view from slightly above, {OBJ}"),
 "env_rover": (OBJN + ", wheels, tires", f"open-frame crewed Mars rover vehicle body without any wheels, two seats side by side, roll bars, front headlight cluster, white and grey metal panels, small cargo bed at the back with equipment boxes, folded antenna, light rust dust, three-quarter view from slightly above, {OBJ}"),
 "cover": ("text, watermark, logo, flag, letters, cartoon, illustration, big sun, orange sun", "photorealistic cinematic film still, a lone astronaut in a white dusty original-design spacesuit with a gold reflective visor stands on a rust-coloured rocky Martian plain at sunset seen from behind at three-quarter angle, a tiny pale white sun low on the horizon with a soft blue glow around it, dusky butterscotch sky fading darker, a six-wheeled open rover and a small glowing white habitat with solar panels in the middle distance, distant mesas, anamorphic"),
}
def get(p, d=None):
    r = urllib.request.Request(URL + p, data=json.dumps(d).encode() if d else None, headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(r, timeout=30))
def up():
    try: get("/system_stats"); return True
    except OSError: return False
def wf(pos, neg, name, seed, w, h):
    return {"1": {"class_type": "UNETLoader", "inputs": {"unet_name": "qwen_image_2.1_int8_convrot.safetensors", "weight_dtype": "default"}},
     "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen3vl_8b_int8_convrot.safetensors", "type": "qwen_image", "device": "default"}},
     "3": {"class_type": "VAELoader", "inputs": {"vae_name": "qwen_image_2.1_vae_bf16.safetensors"}},
     "4": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": pos}}, "5": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": neg}},
     "6": {"class_type": "EmptyLatentImage", "inputs": {"width": w, "height": h, "batch_size": 1}},
     "7": {"class_type": "KSampler", "inputs": {"model": ["1", 0], "positive": ["4", 0], "negative": ["5", 0], "latent_image": ["6", 0], "seed": seed, "steps": 24, "cfg": 4.0, "sampler_name": "euler", "scheduler": "simple", "denoise": 1.0}},
     "8": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["3", 0]}}, "9": {"class_type": "SaveImage", "inputs": {"images": ["8", 0], "filename_prefix": "mars_" + name}}}
own = None
if not up():
    own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(ROOT / "comfy.log").open("w"), stderr=subprocess.STDOUT)
    for _ in range(150):
        if up(): break
        time.sleep(2)
fail = 0
try:
    args = sys.argv[1:]; seed = 77
    if args and args[0].startswith("seed="): seed = int(args.pop(0)[5:])
    for n in args or JOBS:
        out = ROOT / ("art/concepts" if n.startswith(("char_", "env_")) else "art/raw") / f"{n}.png"
        if out.exists() and not args: continue
        t = time.time(); neg, pos = JOBS[n]; w, h = (1472, 832) if n == "cover" else (1024, 1024)
        pid = get("/prompt", {"prompt": wf(pos, neg, n, seed, w, h)})["prompt_id"]
        while True:
            time.sleep(1.5); hist = get(f"/history/{pid}")
            if pid in hist: break
            if time.time() - t > 420: break
        try:
            im = hist[pid]["outputs"]["9"]["images"][0]; shutil.copy2(CD / "ComfyUI/output" / im["subfolder"] / im["filename"], out); print("ok", n, round(time.time() - t), "s", flush=True)
        except Exception as e: fail = 1; print("FAIL", n, repr(e), json.dumps(hist)[-400:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
