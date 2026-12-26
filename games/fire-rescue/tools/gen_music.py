"""配樂（本地 ACE-Step 1.5，經 gpu_run.py 排隊）。python tools/gen_music.py interior:3 …（名稱:版數）
輸出 assets_src/music/<名稱>_<k>.wav；再用 SongEval 評分挑一版，由 loop_music.py 剪成循環。"""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parent.parent / "assets_src/music"; OUT.mkdir(parents=True, exist_ok=True)
T = {
 "title": ("Instrumental only. Heroic yet warm main theme for a fire station at night: solo french horn melody over soft strings and felt piano, distant snare rolls, hopeful, human, cinematic, loop-friendly, no vocals, no sirens.", 84, 90, "D major"),
 "respond": ("Instrumental only. Fire engine racing through the city at night: driving staccato strings, tight snare and taiko groove, pulsing synth bass, brave brass stabs, urgent and exciting, cinematic, loop-friendly, no vocals, no sirens.", 132, 80, "D minor"),
 "interior": ("Instrumental only. Tense search inside a smoke-filled building: slow low pulsing synth bass like a heartbeat, sparse muted piano, bowed metal textures, quiet ticking percussion, focused suspense, lots of space, cinematic, loop-friendly, no vocals.", 76, 90, "E minor"),
 "danger": ("Instrumental only. Racing the clock to escape a burning building: relentless string ostinato, big taiko drums, rising brass, ticking clock percussion, desperate but heroic, cinematic, loop-friendly, no vocals, no sirens.", 144, 90, "D minor"),
 "home": ("Instrumental only. Relief after a rescue at dawn: warm acoustic guitar, gentle piano, soft strings, light brushed drums, grateful and hopeful, organic, loop-friendly, no vocals.", 90, 80, "G major"),
}
from acestep.handler import AceStepHandler
from acestep.llm_inference import LLMHandler
from acestep.inference import GenerationParams, GenerationConfig, generate_music
dit = AceStepHandler(); msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, msg
lm = LLMHandler(); msg, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, msg
bad = 0
for spec in (sys.argv[1:] or [f"{k}:3" for k in T]):
    name, _, cnt = spec.partition(":"); cap, bpm, dur, key = T[name]
    for k in range(int(cnt or 1)):
        if (OUT / f"{name}_{k}.wav").exists(): continue
        t0 = time.time()
        r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=cap, lyrics="[Instrumental]", bpm=bpm, keyscale=key, timesignature="4", vocal_language="en", duration=dur, inference_steps=8, guidance_scale=1.0, seed=-1),
                           config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(OUT / name))
        if not r.success: print(name, "FAILED", r.status_message, flush=True); bad = 1; continue
        Path(r.audios[0]["path"]).replace(OUT / f"{name}_{k}.wav"); print(f"{name}_{k}: {time.time()-t0:.0f}s", flush=True)
sys.exit(bad)
