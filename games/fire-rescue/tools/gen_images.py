"""本地 Qwen-Image 2.1 產 3D 參考圖與臉部／字卡貼圖。經由 _shared/gpu_run.py 排隊執行。
8188 沒有 ComfyUI 時自己開一個，做完關掉自己開的那個。 python tools/gen_images.py [seed=77] [名稱...]"""
import json, shutil, subprocess, sys, time, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
CD = Path(r"D:\ComfyUI_windows_portable_nvidia_test"); URL = "http://127.0.0.1:8188"
OBJN = "multiple people, multiple objects, cropped, cut off, scenery, floor, ground, cast shadow, text, watermark, logo, letters, blurry, cartoon, toy, stylized, illustration, frame, border, fire, flames, injury, blood, burns"
OBJ = "single subject only, centered, entire subject fully visible with margin, plain pure white background, soft even studio lighting, photorealistic, highly detailed, no cast shadow, no text, no logos"
GEAR = "wearing a modern dark navy structural firefighter turnout coat and trousers with wide yellow and silver reflective bands, black rubber boots, thick black and tan gloves"
WAVE = "smiling warmly and happily with bright friendly eyes, looking straight at the camera, one hand raised beside the head waving hello with an open palm facing the camera, the elbow bent and held out to the side so there is a clear wide white gap between the raised arm and the head"
CRAYON = "naive wax crayon drawing by a six year old child on white paper, wobbly thick crayon lines, uneven colouring outside the lines, visible paper grain, simple stick-like figures, flat scan of the whole sheet filling the frame, no text, no letters"
JOBS = {
 "truck": f"an original-design modern red Taiwanese city fire engine pumper truck, crew cab, blue light bar on the roof, silver roll-up shutter equipment lockers along the side, pump control panel with gauges, chrome details, aluminium ladder on the roof, white stripe along the side, large black tyres, three-quarter front view from slightly above, whole vehicle visible, {OBJ}",
 "ama": f"an elderly Taiwanese grandmother sitting on the floor with her knees slightly bent to one side, short permed grey hair, floral blouse, dark trousers, cloth slippers, one hand covering her mouth and nose with a folded towel, worried expression, full body, three-quarter front view, {OBJ}",
 "agong": f"an elderly Taiwanese grandfather sitting on the floor leaning slightly forward with knees bent, thin white hair, white sleeveless undershirt under an open light blue striped pyjama shirt, grey trousers, bare feet, one hand on his chest coughing, full body, three-quarter front view, {OBJ}",
 "man": f"an unconscious Taiwanese man in his thirties lying on his side in the recovery position, short black hair, grey t-shirt, dark jogging trousers, socks, eyes closed, full body seen from the front at a slightly raised angle, {OBJ}",
 "kid": f"a six year old Taiwanese boy crouching and hugging his knees, short black hair, plain yellow pyjamas with thin stripes, bare feet, frightened expression looking up, full body, three-quarter front view, {OBJ}",
 "worker": f"an unconscious male Taiwanese warehouse worker lying on his side in the recovery position, short black hair, orange high-visibility safety vest over a grey shirt, jeans, brown work boots, eyes closed, full body seen from the front at a slightly raised angle, {OBJ}",
 "clerk": f"an unconscious young Taiwanese woman lying on her side in the recovery position, black ponytail, lime high-visibility safety vest over a navy polo shirt, black trousers, white sneakers, eyes closed, full body seen from the front at a slightly raised angle, {OBJ}",
 "guard": f"a middle-aged Taiwanese security guard sitting on the floor with knees bent, light blue uniform shirt with dark tie, navy trousers, black shoes, one arm shielding his face, full body, three-quarter front view, {OBJ}",
 "cat": f"an orange tabby cat crouching low with tail wrapped around its body, wary, photographed from a three-quarter front view, {OBJ}",
 "dog": f"a black Formosan mountain dog sitting upright, pointed ears, red collar, looking up, three-quarter front view, {OBJ}",
 "ff": f"a firefighter standing upright, {GEAR}, red modern helmet with clear visor raised, full-face breathing mask hanging at the chest, black air cylinder backpack with harness, arms slightly away from the body, legs apart, full body, three-quarter front view, {OBJ}",
 "medic": f"a Taiwanese paramedic standing upright, orange and navy uniform jacket with reflective bands, navy trousers, white medical gloves, helmet, arms slightly away from the body holding a folded grey blanket, full body, three-quarter front view, {OBJ}",
 "hands": f"a pair of firefighter hands and forearms only, thick black gloves with tan leather palms and dark navy turnout coat sleeves with yellow and silver reflective cuffs, gripping a heavy black and brass fire hose nozzle with pistol grip and bail handle, a thick yellow canvas hose attached behind, both forearms cut off cleanly at the elbows, seen from behind and above at three-quarter angle, {OBJ}",
 "nozzle": f"a heavy black and red fire hose fog nozzle with pistol grip, large black bail handle on top, ribbed rubber bumper at the front, brass coupling at the back attached to a short straight piece of thick yellow canvas hose, side three-quarter view, {OBJ}",
 "aunt": f"a plump Taiwanese auntie in her fifties standing upright, short curly permed black hair, magenta floral short-sleeved blouse, loose dark trousers, plastic sandals, left arm stretched out sideways and slightly upward pointing with her index finger toward the upper right edge of the image, other hand on her chest, mouth slightly open in alarm, looking toward the camera, legs slightly apart, full body from head to feet, front view, {OBJ}",
 "uncle": f"a Taiwanese man in his sixties standing upright, thinning grey hair, white sleeveless undershirt, khaki knee-length shorts, blue and white flip-flops, right arm stretched out sideways and slightly upward pointing with his index finger toward the upper left edge of the image, other arm hanging at his side, worried frown, legs slightly apart, full body from head to feet, front view, {OBJ}",
 "teen": f"a Taiwanese high school girl standing upright, black ponytail, plain light blue tracksuit jacket and navy track trousers, white sneakers, both hands raised to her mouth in worry, elbows close to the body, legs slightly apart, full body from head to feet, front view, {OBJ}",
 # 消防隊門口：同一批人平安之後，笑著揮手（舉起來的手和頭之間要留空隙，遊戲裡才能單獨擺動）
 "ama_w": f"an elderly Taiwanese grandmother sitting on a plain low wooden stool facing the camera, both feet flat on the ground, knees together, short permed grey hair, floral blouse, dark trousers, cloth slippers, {WAVE}, the other hand resting on her knee, full body from head to feet, straight front view, {OBJ}",
 "agong_w": f"an elderly Taiwanese grandfather sitting on a plain low wooden stool facing the camera, both feet flat on the ground, knees slightly apart, thin white hair, white undershirt under an open light blue striped shirt, grey trousers, black cloth shoes, {WAVE}, the other hand resting on his knee, full body from head to feet, straight front view, {OBJ}",
 "kid_w": f"a six year old Taiwanese boy standing upright facing the camera, short black hair, plain yellow long-sleeved pyjamas with thin stripes, white sneakers, big happy grin, {WAVE}, the other arm hanging at his side slightly away from the body, legs slightly apart, full body from head to feet, straight front view, {OBJ}",
 "guard_w": f"a middle-aged Taiwanese security guard standing upright facing the camera, short grey-black hair, light blue uniform shirt with dark tie, navy trousers, black shoes, {WAVE}, the other arm hanging at his side slightly away from the body, legs slightly apart, full body from head to feet, straight front view, {OBJ}",
 "teen_w": f"a Taiwanese high school girl standing upright facing the camera, black ponytail, plain light blue tracksuit jacket zipped up and navy track trousers, white sneakers, {WAVE}, the other arm hanging at her side slightly away from the body, legs slightly apart, full body from head to feet, straight front view, {OBJ}",
 "aunt_w": f"a plump Taiwanese auntie in her fifties standing upright facing the camera, short curly permed black hair, magenta floral short-sleeved blouse, loose dark trousers, plastic sandals, {WAVE}, the other arm hanging at her side slightly away from the body, legs slightly apart, full body from head to feet, straight front view, {OBJ}",
 "uncle_w": f"a Taiwanese man in his sixties standing upright facing the camera, thinning grey hair, white sleeveless undershirt, khaki knee-length shorts, blue and white flip-flops, {WAVE}, the other arm hanging at his side slightly away from the body, legs slightly apart, full body from head to feet, straight front view, {OBJ}",
 # 小孩畫的感謝圖：貼在消防隊牆上
 "draw1": f"a big red fire truck with a ladder and a smiling sun, {CRAYON}",
 "draw2": f"a smiling firefighter in a red helmet holding an orange cat, small pink hearts around them, {CRAYON}",
 "draw3": f"a grandmother with grey curly hair holding hands with a firefighter in front of a house, blue sky and flowers, {CRAYON}",
 "draw4": f"a tall apartment building with a fire truck ladder reaching a window where a child waves, {CRAYON}",
 "draw5": f"a black dog with a red collar sitting next to a firefighter, rainbow above them, {CRAYON}",
 "draw6": f"many happy people and a cat and a dog standing in a row in front of a red fire station, balloons, {CRAYON}",
 # ── 城外篇：新的人、隊友動作、手抬泵 ──
 "boss": f"a Taiwanese woman in her fifties who runs a mountain guesthouse, sitting on the ground with knees bent to one side, short black hair with a cloth headband, beige linen apron over an indigo cotton shirt, dark loose trousers, cloth shoes, one hand holding a folded towel over her mouth and nose, worried eyes, full body, three-quarter front view, {OBJ}",
 "hiker": f"a young Taiwanese male hiker in his twenties sitting on the ground, one knee bent and the other leg straight, both hands holding his ankle, short black hair, olive green outdoor jacket, grey hiking trousers, brown hiking boots, wincing expression looking toward the camera, full body, three-quarter front view, {OBJ}",
 "girl": f"a seven year old Taiwanese girl crouching and hugging a small white stuffed rabbit toy, black hair in two short pigtails, light pink fleece jacket, grey leggings, white sneakers, frightened eyes looking up, full body, three-quarter front view, {OBJ}",
 "driver": f"a Taiwanese truck driver in his forties sitting on the ground leaning back with knees bent, short black hair, stubble, blue checked shirt over a grey t-shirt, navy work trousers, black work shoes, one forearm raised in front of his forehead, dazed expression, full body, three-quarter front view, {OBJ}",
 "shiba": f"a small tan Shiba Inu dog sitting upright, blue collar, ears up, looking up, three-quarter front view, {OBJ}",
 "ffh": f"a firefighter advancing in a low braced stance with one knee deeply bent and the other leg back, holding a short fire hose nozzle with both hands at waist height pointing straight forward, {GEAR}, red modern helmet with clear visor lowered, full-face breathing mask, black air cylinder backpack with harness, full body, side three-quarter front view, {OBJ}",
 "ffd": f"a firefighter leaning back and pulling hard with both hands as if hauling a heavy rope, arms stretched forward together, one leg forward and one leg back, {GEAR}, yellow modern helmet with clear visor raised, black air cylinder backpack with harness, full body, side three-quarter front view, {OBJ}",
 "pump": f"a portable fire pump set, compact red and silver petrol engine with a cast aluminium centrifugal pump, black tubular carrying frame with four handles, large round suction inlet with metal coupling at the front, two smaller outlet valves with levers on the sides, round pressure gauges, a recoil starter with a black pull handle, three-quarter front view from slightly above, {OBJ}",
 "car": f"an original-design ordinary silver compact sedan car, no badges, blank number plate, dark tinted windows, three-quarter front view from slightly above, whole vehicle visible, {OBJ}",
}
NEGW = OBJN.replace("illustration, ", "") + ", sad, crying, worried, covering mouth, hand on face, towel, mask, looking down, extra fingers, extra arms"
NEGC = "photograph, 3d render, realistic, professional illustration, vector art, text, letters, watermark, signature, dark, scary, wooden table, hands, pencils, frame, border"
NEG = {**{k: NEGW for k in JOBS if k.endswith("_w")}, **{k: NEGC for k in JOBS if k.startswith("draw")}, "hands": OBJN.replace("multiple people, ", "").replace("cropped, cut off, ", "") + ", face, torso, whole person"}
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
     "8": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["3", 0]}}, "9": {"class_type": "SaveImage", "inputs": {"images": ["8", 0], "filename_prefix": "fire_" + name}}}
own = None; fail = 0; OUT = ROOT / "assets_src/concepts"; OUT.mkdir(parents=True, exist_ok=True)
if not up():
    own = subprocess.Popen([str(CD / "python_embeded/python.exe"), "-s", "ComfyUI/main.py", "--windows-standalone-build", "--disable-auto-launch", "--port", "8188"], cwd=CD, stdout=(OUT / "comfy.log").open("w"), stderr=subprocess.STDOUT)
try:
    for _ in range(150):
        if up(): break
        time.sleep(2)
    args = sys.argv[1:]; seed = 77
    if args and args[0].startswith("seed="): seed = int(args.pop(0)[5:])
    for n in args or JOBS:
        out = OUT / (f"{n}.png" if seed == 77 else f"{n}_s{seed}.png")
        if out.exists() and not args: continue
        t = time.time(); w, h = (1216, 896) if n in ("truck", "car", "man", "worker", "clerk", "nozzle") or n.startswith("draw") else (1024, 1024)
        pid = get("/prompt", {"prompt": wf(JOBS[n], NEG.get(n, OBJN), n, seed, w, h)})["prompt_id"]; hist = {}
        while time.time() - t < 420:
            time.sleep(1.5); hist = get(f"/history/{pid}")
            if pid in hist: break
        try:
            im = hist[pid]["outputs"]["9"]["images"][0]; shutil.copy2(CD / "ComfyUI/output" / im["subfolder"] / im["filename"], out); print("ok", n, round(time.time() - t), "s", flush=True)
        except Exception as e: fail = 1; print("FAIL", n, repr(e), json.dumps(hist)[-400:], flush=True)
finally:
    if own: subprocess.run(["taskkill", "/PID", str(own.pid), "/T", "/F"], capture_output=True)
sys.exit(fail)
