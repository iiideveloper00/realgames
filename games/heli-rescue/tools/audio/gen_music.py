"""配樂（本機 ACE-Step 1.5，經 gpu_run.py 排隊；純器樂）。每首做 3 版，之後用 pick_music.py 評分挑選並剪成循環。
D:\\GenAI\\ACE-Step-1.5\\.venv\\Scripts\\python.exe tools/audio/gen_music.py [曲名...]"""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parents[2] / "assets_src/raw/music"; OUT.mkdir(parents=True, exist_ok=True); TAKES = 3
T = {
 "home": ("Instrumental only. Warm, hopeful acoustic theme for a small island rescue station at dawn: fingerpicked nylon guitar, soft felt piano melody, gentle warm strings, light brushed percussion, sea breeze feeling, memorable simple melody, tender and proud, cinematic, loop-friendly, no vocals.", 84, 80, "D major"),
 "flight": ("Instrumental only. Adventurous uplifting flying score over open ocean: driving string ostinato, wide french horn melody, muted electric guitar pulse, soft taiko, sense of speed and freedom, steady rhythm, cinematic, loop-friendly, no vocals.", 104, 80, "D major"),
 "storm": ("Instrumental only. Tense coast guard rescue thriller score at night in heavy sea: low pulsing synth bass, ticking muted strings ostinato, deep taiko hits, distant brass swells, held breath suspense, steady driving rhythm, dark, cinematic, loop-friendly, no vocals.", 100, 80, "D minor"),
 "climax": ("Instrumental only. Heroic climax of a storm rescue: full orchestra, fast staccato strings, big taiko drums, soaring french horn and violin melody, urgent and emotional, triumphant against the odds, cinematic, loop-friendly, no vocals.", 132, 80, "D minor"),
}
from acestep.handler import AceStepHandler
from acestep.llm_inference import LLMHandler
from acestep.inference import GenerationParams, GenerationConfig, generate_music
dit = AceStepHandler(); msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, msg
lm = LLMHandler(); msg, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, msg
bad = 0
for n in sys.argv[1:] or T:
    cap, bpm, dur, key = T[n]
    for k in range(1, TAKES + 1):
        out = OUT / f"{n}_{k}.wav"
        if out.exists(): continue
        t = time.time(); r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=cap, lyrics="[Instrumental]", bpm=bpm, keyscale=key, timesignature="4", vocal_language="en", duration=dur, inference_steps=8, guidance_scale=1.0, seed=-1), config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(OUT / n))
        if not r.success: bad = 1; print("FAIL", n, k, r.status_message, flush=True); continue
        Path(r.audios[0]["path"]).replace(out); print("ok", n, k, round(time.time() - t), "s", flush=True)
sys.exit(bad)
