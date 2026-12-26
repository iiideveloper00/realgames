"""本機 ACE-Step 1.5 純器樂配樂。經 _shared/gpu_run.py 排隊，用 D:\\GenAI\\ACE-Step-1.5\\.venv\\Scripts\\python.exe 執行。
輸出 art/music/<名稱>_<編號>.wav（每首四版），接著用 SongEval 好聽度評分 → art/music/score.txt，再由 tools/loop_music.py 挑選、裁成無縫循環。"""
import os, subprocess, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
OUT = Path(__file__).resolve().parent.parent / "art/music"; OUT.mkdir(parents=True, exist_ok=True)
BASE = "Instrumental only, no vocals, no singing. Cinematic orchestral score for a realistic dinosaur nature documentary. "
T = {
 "dawn": ("Instrumental only, no vocals. Beautiful memorable main theme for an animated family adventure about a young dinosaur at sunrise: clear singing cello and wooden flute melody over warm piano chords and soft string orchestra, gentle french horn answer, hopeful, tender, polished studio recording, wide clear mix.", 80, 80, "F major"),
 "hunt": (BASE + "A predator stalking and chasing its prey: driving low hand drums and taiko, frame drum rolls, pulsing low string ostinato, short brass stabs, bass clarinet, primal, tense and exciting, steady groove, loop-friendly.", 126, 70, "D minor"),
 "boss": (BASE + "Two giant beasts fight for their territory: thunderous taiko drums, powerful low brass melody, fast string ostinato, metallic hits, epic, heavy and heroic, relentless, loop-friendly.", 108, 75, "C minor"),
 "night": ("Instrumental only, no vocals. Beautiful mysterious night theme for an adventure film: memorable celesta and harp melody, warm low strings, soft clarinet countermelody, gentle pizzicato pulse, light hand drum, moonlight, curious and calm but watchful, polished studio recording, wide clear mix.", 84, 80, "A minor"),
 "coast": (BASE + "A wide open prehistoric sea shore: soaring french horns, rolling warm strings, light frame drum, wooden flute, airy, adventurous and bright, like seeing the ocean for the first time, loop-friendly.", 92, 75, "G major"),
 "family": (BASE + "A mother and her babies at the nest at sunset: lullaby for felt piano, kalimba and solo cello, soft strings, playful pizzicato touches, loving, proud and cosy, loop-friendly.", 84, 75, "F major"),
}
from acestep.handler import AceStepHandler
from acestep.llm_inference import LLMHandler
from acestep.inference import GenerationParams, GenerationConfig, generate_music
dit = AceStepHandler(); msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, msg
lm = LLMHandler(); msg, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, msg
bad = 0; V = [a for a in sys.argv[1:] if a.startswith('v=')]; VS = range(*map(int, V[0][2:].split('-'))) if V else range(1, 5)   # v=5-9 → 另做第 5～8 版
for n in [a for a in sys.argv[1:] if '=' not in a] or T:
    c, bpm, dur, key = T[n]
    for i in VS:
        if (OUT / f"{n}_{i}.wav").exists(): continue
        t = time.time(); r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=c, lyrics="[Instrumental]", bpm=bpm, keyscale=key, timesignature="4", vocal_language="en", duration=dur, inference_steps=8, guidance_scale=1.0, seed=-1),
                       config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(OUT / "tmp"))
        if not r.success: bad = 1; print("FAIL", n, r.status_message, flush=True); continue
        Path(r.audios[0]["path"]).replace(OUT / f"{n}_{i}.wav"); print("ok", n, i, round(time.time() - t), "s", flush=True)
import gc, torch
del dit, lm; gc.collect(); torch.cuda.empty_cache()
r = subprocess.run([sys.executable, r"E:\1000_claude\xmas_mv\pipeline\aesthetic.py", "--cuda", *map(str, sorted(OUT.glob("*_[0-9].wav")))], capture_output=True, text=True, encoding="utf-8", errors="replace")
(OUT / "score.txt").write_text(r.stdout + r.stderr[-1500:], encoding="utf-8"); print(r.stdout, r.stderr[-800:] if r.returncode else "", flush=True); sys.exit(bad or r.returncode)
