"""獵隼天際配樂：本地 ACE-Step 1.5（一律經 _shared/gpu_run.py 排隊）。每段做幾版到 art/music/<曲名>_<編號>.wav，
再用 xmas_mv/pipeline/aesthetic.py 評分、tools/pick_music.py 挑一版剪成無縫循環。
D:\\GenAI\\ACE-Step-1.5\\.venv\\Scripts\\python.exe tools/gen_music.py 曲名=版數 ..."""
import os, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
ROOT = Path(__file__).resolve().parent.parent; WAV = ROOT / "art/music"
END = " Loop-friendly, no big ending, instrumental only, no vocals, no choir words."
TRACKS = {
 "soar": dict(caption="Nature documentary orchestral score, soaring above sea cliffs: warm string ensemble with long legato lines, solo cello melody, gentle harp arpeggios, soft French horns, airy piano, wide cinematic reverb, wonder and freedom, slow and spacious." + END, bpm=74, duration=100, keyscale="D major"),
 "hunt": dict(caption="Nature documentary hunting tension cue: pulsing low string ostinato, muted staccato cellos, soft taiko and frame drum heartbeat, tremolo violins, sparse woodwind, focused suspense building, cinematic, realistic orchestra." + END, bpm=104, duration=80, keyscale="D minor"),
 "storm": dict(caption="Dark cinematic orchestral storm cue for a wildlife film: deep brass swells, urgent string ostinato, rolling timpani and taiko, dramatic but noble horn theme, perseverance against wind and rain." + END, bpm=112, duration=90, keyscale="C minor"),
 "chase": dict(caption="Fast agile low-altitude chase cue for a wildlife film: driving spiccato strings, light hand percussion and shakers, bouncing cello riff, quick flute runs, bright French horn calls, exhilarating, playful and breathless, flying just above treetops." + END, bpm=132, duration=80, keyscale="E minor"),
 "dusk": dict(caption="Awe-inspiring twilight cue for a wildlife film, thousands of birds swirling as one: shimmering string harmonics, slow swelling strings, glassy piano, soft marimba pulses, warm low brass, wide reverb, mysterious, vast and beautiful." + END, bpm=80, duration=90, keyscale="B minor"),
 "south": dict(caption="Great migration theme for a nature documentary: broad warm strings over a rolling 6-note cello and harp figure, solo oboe and distant horn calls answering each other, light frame drum like wingbeats, many small voices joining into one large flock, crossing a sunlit sea, hopeful, long journey, steadily rising." + END, bpm=84, duration=100, keyscale="G major"),
 "lights": dict(caption="Night city cue for a wildlife film, thousands of lost birds circling in a beam of light: slow pulsing warm analog pads, glassy bells and soft felt piano, breathing low strings, quiet tension turning into hope, a gentle swell like sunrise, vast, delicate, nocturnal." + END, bpm=76, duration=90, keyscale="E minor"),
 "home": dict(caption="Tender intimate wildlife documentary cue of parents and chicks at the nest: solo piano, soft solo violin, warm viola pad, delicate harp, hopeful, emotional, resolving into a broad uplifting string theme." + END, bpm=68, duration=80, keyscale="D major"),
}
from acestep.handler import AceStepHandler
from acestep.llm_inference import LLMHandler
from acestep.inference import GenerationParams, GenerationConfig, generate_music
dit = AceStepHandler(); msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, msg
lm = LLMHandler(); msg, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, msg
bad = 0; WAV.mkdir(parents=True, exist_ok=True)
for a in sys.argv[1:]:
    n, k = a.split("="); t = TRACKS[n]
    for i in range(1, int(k) + 1):
        w = WAV / f"{n}_{i}.wav"; t0 = time.time()
        if w.exists(): continue
        r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=t["caption"], lyrics="[Instrumental]", bpm=t["bpm"], keyscale=t["keyscale"], timesignature="4", vocal_language="en", duration=t["duration"], inference_steps=8, guidance_scale=1.0, seed=-1), config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(WAV / n))
        if not r.success: bad = 1; print(n, i, "FAILED", r.status_message, flush=True); continue
        Path(r.audios[0]["path"]).replace(w); print(n, i, round(time.time() - t0), "s", flush=True)
sys.exit(bad)
