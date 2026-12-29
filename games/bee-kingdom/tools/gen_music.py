"""配樂（本地 ACE-Step 1.5，經 gpu_run.py 排隊）。python tools/gen_music.py explore:2 kitchen:3 …（名稱:版數）
輸出 assets_src/raw/music/<名稱>_<k>.wav；再用 SongEval 評分挑一版，由 gen_audio.py 剪成循環。"""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parent.parent / "assets_src/raw/music"; OUT.mkdir(parents=True, exist_ok=True)
T = {
 "meadow": ("Instrumental only. Sunlit wildflower meadow seen by a tiny honey bee in flight: gentle gliding waltz, warm legato strings, airy flute and clarinet melody, harp arpeggios, soft glockenspiel sparkles, light pizzicato, feeling of weightless flying and wonder, organic nature documentary score, loop-friendly, no vocals, no drum kit.", 96, 90, "G major"),
 "hive": ("Instrumental only. Inside a glowing amber beehive city: warm marimba and kalimba ostinato in interlocking patterns, soft humming string drone, felt piano, cello melody, gentle hand percussion like dancing feet, cosy, golden, busy community, organic, loop-friendly, no vocals.", 104, 90, "F major"),
 "storm": ("Instrumental only. Urgent race home before a summer thunderstorm, then a brave defence: fast pizzicato and staccato strings, low cellos, frame drum pulse, french horn swells, tension with heart, nature documentary score, loop-friendly, no vocals.", 126, 80, "D minor"),
 "flight": ("Instrumental only. Thousands of bees fly together into the golden sunset to a new home: soaring wide strings, french horn and flute melody, shimmering harp, warm wordless pads, soft timpani, joyful, tender, triumphant, cinematic nature documentary finale, loop-friendly, no vocals.", 100, 90, "D major"),
}
from acestep.handler import AceStepHandler
from acestep.llm_inference import LLMHandler
from acestep.inference import GenerationParams, GenerationConfig, generate_music
dit = AceStepHandler(); msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, msg
lm = LLMHandler(); msg, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, msg
bad = 0
for spec in (sys.argv[1:] or [f"{k}:2" for k in T]):
    name, _, cnt = spec.partition(":"); cap, bpm, dur, key = T[name]
    for k in range(int(cnt or 1)):
        if (OUT / f"{name}_{k}.wav").exists(): continue
        t0 = time.time()
        r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=cap, lyrics="[Instrumental]", bpm=bpm, keyscale=key, timesignature="4", vocal_language="en", duration=dur, inference_steps=8, guidance_scale=1.0, seed=-1),
                           config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(OUT / name))
        if not r.success: print(name, "FAILED", r.status_message, flush=True); bad = 1; continue
        Path(r.audios[0]["path"]).replace(OUT / f"{name}_{k}.wav"); print(f"{name}_{k}: {time.time()-t0:.0f}s", flush=True)
sys.exit(bad)
