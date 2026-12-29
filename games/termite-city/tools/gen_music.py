"""配樂（本地 ACE-Step 1.5，經 gpu_run.py 排隊）。python tools/gen_music.py m_nest:2 …（名稱:版數）
輸出 assets_src/raw/music/<名稱>_<k>.wav；再用 SongEval 評分挑一版，由 gen_audio.py 剪成循環。"""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parent.parent / "assets_src/raw/music"; OUT.mkdir(parents=True, exist_ok=True)
T = {
 "m_nest": ("Instrumental only. Warm underground nature documentary cue: soft kalimba and mbira ostinato, low marimba, breathy bamboo flute, gentle hand drum heartbeat, warm cello pads, cosy, mysterious, tender, organic, loop-friendly, no vocals, no drum kit.", 80, 90, "F major"),
 "m_build": ("Instrumental only. Joyful collective work theme for thousands of tiny builders: interlocking marimba and balafon patterns that keep adding layers, light shakers, hand percussion, pizzicato strings, warm horn melody rising, hopeful, driving but gentle, organic, cinematic, loop-friendly, no vocals.", 108, 90, "G major"),
 "m_danger": ("Instrumental only. Tense siege cue for a nature documentary: low tribal frame drums, pulsing cello ostinato, wooden clicks and dry shakers like marching insects, rising suspense, cinematic, loop-friendly, no vocals.", 118, 80, "D minor"),
 "m_flight": ("Instrumental only. Soaring finale over the African savanna after the first rain at sunset: shimmering kalimba arpeggios, warm swelling strings, solo french horn and flute melody, soft timpani, tender, uplifting, wide open sky, cinematic, loop-friendly, no vocals.", 92, 90, "D major"),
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
