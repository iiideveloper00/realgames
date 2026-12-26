"""配樂：本機 ACE-Step 1.5（經 _shared/gpu_run.py）。每首三版，最後用 SongEval 評分。輸出 art_src/raw/music/<名稱>_<n>.wav"""
import os, subprocess, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
W = Path(__file__).resolve().parent.parent / "art_src/raw/music"; W.mkdir(parents=True, exist_ok=True); E = "cinematic, spacious reverb, loop-friendly, no vocals, no lyrics."
T = {
 "reef": (f"Instrumental only. Wondrous sunlit coral reef exploration theme: shimmering harp and celesta arpeggios, warm soft strings, gentle solo clarinet melody that is easy to hum, rounded fretless bass, light marimba, weightless and curious, {E}", 84, 96, "D major"),
 "twilight": (f"Instrumental only. Descent into the twilight zone: slow deep synth pads, felt piano playing a simple memorable four-note motif, bowed vibraphone, distant whale-like cello glissandi, mysterious, beautiful and slightly uneasy, {E}", 66, 96, "B minor"),
 "abyss": (f"Instrumental only. Deep ocean abyss dark ambient score: sub bass drones, sparse prepared piano notes, icy string harmonics, slow heartbeat low drum, vast emptiness, suspense but still melodic, {E}", 58, 96, "C# minor"),
 "climax": (f"Instrumental only. Escape from a giant sea creature battle: driving low string ostinato, thunderous taiko drums, brass swells, urgent high strings, heroic melody breaking through at the end, desperate and thrilling, {E}", 132, 90, "C# minor"),
 "fall": (f"Instrumental only. A whale has come to rest on the deep sea floor and new life grows from its bones: slow solemn solo cello theme, soft harmonium, warm low choir-like pads without words, sparse felt piano, gentle rising strings towards the end, tender, reverent, hopeful, {E}", 60, 96, "F major"),
 "giant": (f"Instrumental only. Waiting in total darkness for a legendary giant squid: very quiet pulsing low strings, deep breathing sub bass swells, muted timpani heartbeat, lonely glass harmonica melody, long held high violin note, awe and tension, slowly swelling grandeur, {E}", 56, 96, "D minor"),
 "home": (f"Instrumental only. Warm quiet evening aboard a small research ship: fingerpicked nylon guitar, soft felt piano, gentle accordion, brushed percussion, hopeful, cosy, content, {E}", 78, 84, "G major"),
 "ice": (f"Instrumental only. Under the polar ice: glassy bells, bowed crotales, slow high strings, soft choir-like pads without words, sparse piano, pure, cold, luminous and lonely, {E}", 64, 96, "E minor"),
}
def main():
    from acestep.handler import AceStepHandler
    from acestep.llm_inference import LLMHandler
    from acestep.inference import GenerationParams, GenerationConfig, generate_music
    dit = AceStepHandler(); m, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, m
    lm = LLMHandler(); m, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, m
    for n in sys.argv[1:] or T:
        cap, bpm, dur, key = T[n]
        for k in (1, 2, 3):
            t0 = time.time(); r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=cap, lyrics="[Instrumental]", bpm=bpm, keyscale=key, timesignature="4", vocal_language="en", duration=dur, inference_steps=8, guidance_scale=1.0, seed=-1), config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(W / f"{n}{k}"))
            if not r.success: print(n, "FAILED", r.status_message, flush=True); continue
            Path(r.audios[0]["path"]).replace(W / f"{n}_{k}.wav"); print(n, k, f"{time.time()-t0:.0f}s", flush=True)
    del dit, lm; import gc, torch; gc.collect(); torch.cuda.empty_cache()
    r = subprocess.run([sys.executable, r"E:\1000_claude\xmas_mv\pipeline\aesthetic.py", "--cuda", *map(str, sorted(W.glob("*_[0-9].wav")))], capture_output=True, text=True, encoding="utf-8", errors="replace"); (W / "scores.txt").write_text(r.stdout + r.stderr[-1500:], encoding="utf-8"); print(r.stdout, flush=True)
if __name__ == "__main__": main()
