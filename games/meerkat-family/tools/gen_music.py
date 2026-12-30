"""配樂（本地 ACE-Step 1.5，經 _shared/gpu_run.py 排隊）。python tools/gen_music.py home:2 watch:2 cobra:2 → art/music/<名稱>_<k>.wav"""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parent.parent / "art/music"; OUT.mkdir(parents=True, exist_ok=True)
T = {
 "home": ("Instrumental only. Warm sunrise in the Kalahari desert, intimate wildlife documentary score: gentle kalimba and mbira ostinato, soft marimba, warm cello, breathy wooden flute, light shaker, tender family feeling, playful and sunny, organic, cinematic, loop-friendly, no vocals, no drum kit.", 88, 90, "G major"),
 "watch": ("Instrumental only. A tiny sentinel watches over tall golden savanna grass: clear memorable kalimba melody over steady plucked pizzicato strings and warm sustained strings, soft marimba pulse, hand drum heartbeat, gentle wooden flute answering, curious, watchful, quietly suspenseful wonder, consistent dynamics, polished cinematic nature documentary score, loop-friendly, no vocals.", 92, 80, "E minor"),
 "cobra": ("Instrumental only. A small brave family faces a cobra at dusk: driving djembe and dundun ensemble, low cello ostinato, staccato strings, rattles and shakers, rising brass swells, courageous and tense but not scary, building to triumph, cinematic, loop-friendly, no vocals.", 126, 90, "D minor"),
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
