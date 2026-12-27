"""配樂（本地 ACE-Step 1.5，經 gpu_run.py 排隊）。python tools/gen_music.py explore:2 kitchen:3 …（名稱:版數）
輸出 assets_src/raw/music/<名稱>_<k>.wav；再用 SongEval 評分挑一版，由 gen_audio.py 剪成循環。"""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parent.parent / "assets_src/raw/music"; OUT.mkdir(parents=True, exist_ok=True)
T = {
 "explore": ("Instrumental only. Intimate nature documentary score: soft kalimba and pizzicato strings, warm cello, airy flute, light wooden percussion like tiny footsteps, wonder and curiosity, a miniature world among giant grass, organic, cinematic, loop-friendly, no vocals, no drum kit.", 92, 100, "D major"),
 "danger": ("Instrumental only. Tense predator stalking cue for a nature documentary: low pulsing cello ostinato, taiko and frame drums, col legno strings, scraping metallic textures, rising suspense, driving, cinematic, loop-friendly, no vocals.", 116, 80, "C minor"),
 "nest": ("Instrumental only. Warm underground ambience music: low marimba, felt piano, soft choir-like pads without words, gentle heartbeat pulse, cosy, mysterious, slow, loop-friendly, no vocals.", 72, 80, "F major"),
 "storm": ("Instrumental only. Epic heroic nature battle score: fast staccato string ostinato, big taiko drums, low brass swells, french horn heroic melody, urgent before a thunderstorm, cinematic, loop-friendly, no vocals.", 138, 90, "D minor"),
 "kitchen": ("Instrumental only. Playful nocturnal heist music for tiny creatures sneaking across a kitchen floor at night: pizzicato double bass, muted vibraphone, brushed snare, bass clarinet, celesta sparkles, light and mischievous, cinematic, loop-friendly, no vocals.", 104, 90, "G minor"),
 "machine": ("Instrumental only. A giant cleaning machine approaches: relentless mechanical pulse, low synth bass, prepared piano, metallic percussion, urgent staccato strings, tension building chase cue, cinematic, loop-friendly, no vocals.", 128, 80, "E minor"),
 "daily": ("Instrumental only. Bright adventurous morning expedition theme: acoustic guitar ostinato, marimba, hand percussion, warm strings, whistle-like flute melody, optimistic marching feel, organic, cinematic, loop-friendly, no vocals.", 110, 90, "A major"),
 "pot": ("Instrumental only. Sunny balcony garden morning seen from an insect's height: bright marimba and kalimba ostinato, plucked ukulele, pizzicato strings, gentle clarinet melody, soft shaker, water-drop percussion, gentle pastoral wonder, organic, cinematic, loop-friendly, no vocals, no drum kit.", 100, 90, "G major"),
 "flight": ("Instrumental only. Soaring first flight at sunset for a nature documentary: shimmering harp arpeggios, warm swelling strings, solo french horn and flute melody rising, soft timpani, airy celesta, joyful, tender, uplifting, wide open sky, cinematic, loop-friendly, no vocals.", 96, 80, "D major"),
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
