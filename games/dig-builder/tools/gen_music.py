"""配樂：本機 ACE-Step 1.5。必須經 _shared/gpu_run.py 執行。輸出 public/audio/*.m4a"""
import os, subprocess, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
R = Path(__file__).resolve().parent.parent; W = R / "art/raw/music"; O = R / "public/audio"
T = {
 "calm": dict(caption="Instrumental only. Warm early-morning acoustic theme for a realistic construction game: fingerpicked steel-string guitar, soft upright piano, gentle cello, light brushed drums, hopeful small riverside town waking up, unhurried, cinematic, loop-friendly, no vocals.", bpm=88, duration=80, keyscale="G major"),
 "work": dict(caption="Instrumental only. Confident mid-tempo groove for operating heavy machinery: muted blues-rock electric guitar riff, warm bass guitar, solid pocket drums, hand claps, metal-hit percussion, a touch of organ, positive working-day energy, not busy, loop-friendly, no vocals.", bpm=100, duration=100, keyscale="E minor"),
 "storm": dict(caption="Instrumental only. Tense cinematic race-against-the-flood music: driving low strings ostinato, big taiko and tom drums, low brass swells, ticking percussion, urgent but heroic, building, loop-friendly, no vocals.", bpm=126, duration=100, keyscale="D minor"),
 "hill": dict(caption="Instrumental only. Bright, determined mountain construction theme: strummed acoustic guitar and banjo over a steady stomp-and-clap beat, round electric bass, fiddle answering the melody, a catchy whistled hook, sunny hillside and big machines, satisfying and playful, clean mix, loop-friendly, no vocals.", bpm=112, duration=110, keyscale="D major"),
 "town": dict(caption="Instrumental only. Cozy small riverside town in the evening: warm nylon guitar melody, mellow Rhodes piano, soft clarinet, gentle brushed drums and upright bass, a memorable singable tune, content and homely, like coming home after good work, clean mix, loop-friendly, no vocals.", bpm=88, duration=110, keyscale="F major"),
 "port": dict(caption="Instrumental only. Breezy sunlit harbour theme for building a seaport: rolling acoustic guitar and mandolin strum, warm accordion lead with a memorable singable melody, marimba accents, deep round bass, steady tom-and-shaker groove like waves, brass swell in the chorus, adventurous, proud and friendly, open sea ahead, clean mix, loop-friendly, no vocals.", bpm=104, duration=110, keyscale="A major"),
}
TAKES = int(os.environ.get('TAKES', '4'))
def main():
    from acestep.handler import AceStepHandler
    from acestep.llm_inference import LLMHandler
    from acestep.inference import GenerationParams, GenerationConfig, generate_music
    W.mkdir(parents=True, exist_ok=True); O.mkdir(parents=True, exist_ok=True)
    dit = AceStepHandler(); m, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, m
    lm = LLMHandler(); m, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, m
    for n in sys.argv[1:] or list(T):
        t = T[n]; t0 = time.time()
        for take in range(1, TAKES + 1):
            r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=t["caption"], lyrics="[Instrumental]", bpm=t["bpm"], keyscale=t["keyscale"], timesignature="4", vocal_language="en", duration=t["duration"], inference_steps=8, guidance_scale=1.0, seed=-1), config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(W / f"{n}{take}"))
            if not r.success: print(n, "FAILED", r.status_message, flush=True); continue
            Path(r.audios[0]["path"]).replace(W / f"{n}_{take}.wav"); print(n, take, f"{time.time()-t0:.0f}s", flush=True)
if __name__ == "__main__": main()
