"""配樂（本地 ACE-Step 1.5，經 gpu_run.py 排隊）。每段做數版 → art/music/<名稱>_<n>.wav，再用 SongEval 挑（tools/pick_music.py）。"""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parent.parent / "art/music"; OUT.mkdir(parents=True, exist_ok=True); N = 3
T = {
 "cave": ("Instrumental only. Mysterious underground cave exploration score: very slow deep warm synth pads, distant bowed vibraphone, sparse felt piano notes with long reverb, soft low cello drone, glassy ice chimes, sense of wonder in darkness, calm, spacious, cinematic, loop-friendly, no vocals, no drums.", 60, 90, "E minor"),
 "land": ("Instrumental only. Focused spacecraft landing cue: steady pulsing analog synth arpeggio, tight ticking percussion, warm string swells, hopeful rising harmony, controlled tension, precise, cinematic science fiction, loop-friendly, no vocals.", 112, 80, "A minor"),
 "rally": ("Instrumental only. Bright adventurous off-road drive across a red desert: driving acoustic and electric guitar rhythm, bouncy bass, light live drums, hand claps, soaring synth lead melody, optimistic, playful, catchy hook, loop-friendly, no vocals.", 124, 90, "D major"),
 "stars": ("Instrumental only. Night sky over a vast canyon, two friends finding their way by the stars: tender felt piano melody, slow warm string ensemble, soft celesta and harp sparkles, wide airy synth pad, gentle wordless hope, intimate then slowly opening up, beautiful memorable theme, cinematic, loop-friendly, no vocals, no drums.", 72, 84, "D major"),
 "launch": ("Instrumental only. Triumphant rocket launch finale for a small Mars town: pulsing low strings and synth ostinato, big warm brass chords, soaring string melody, timpani and light cinematic percussion building to a joyful bright climax, proud, emotional, heroic, loop-friendly, no vocals.", 108, 64, "D major"),
 "home": ("Instrumental only. Cosy life at a small Mars base with a friend: gentle fingerpicked acoustic guitar, warm electric piano, soft brushed drums, mellow synth pad, whistling-like flute melody, hopeful, homely, relaxing, memorable melody, loop-friendly, no vocals.", 84, 100, "G major"),
}
from acestep.handler import AceStepHandler
from acestep.llm_inference import LLMHandler
from acestep.inference import GenerationParams, GenerationConfig, generate_music
dit = AceStepHandler(); msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, msg
lm = LLMHandler(); msg, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, msg
bad = 0
for name in (sys.argv[1:] or T):
    cap, bpm, dur, key = T[name]
    for n in range(N):
        o = OUT / f"{name}_{n}.wav"
        if o.exists(): continue
        t0 = time.time(); r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=cap, lyrics="[Instrumental]", bpm=bpm, keyscale=key, timesignature="4", vocal_language="en", duration=dur, inference_steps=8, guidance_scale=1.0, seed=-1), config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(OUT / f"tmp_{name}"))
        if not r.success: print(name, "FAILED", r.status_message, flush=True); bad = 1; continue
        Path(r.audios[0]["path"]).replace(o); print(f"{o.name}: {time.time()-t0:.0f}s", flush=True)
sys.exit(bad)
