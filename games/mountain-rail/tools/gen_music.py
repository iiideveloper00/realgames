"""配樂：本機 ACE-Step 1.5，每段 3 版，再用 SongEval 評分。必須經 _shared/gpu_run.py 執行。輸出 art_src/raw/music/*.wav 與 score.json"""
import json, os, subprocess, sys, time
from pathlib import Path
ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE))
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
R = Path(__file__).resolve().parent.parent; W = R / "art_src/raw/music"
T = {
 "home": dict(caption="Instrumental only. Warm nostalgic theme for a little mountain railway at dawn: fingerpicked nylon guitar, soft upright piano, gentle harmonica melody, light brushed snare like a slow train, cello underneath, memorable simple tune, cinematic, unhurried, loop-friendly, no vocals.", bpm=84, duration=90, keyscale="G major"),
 "ride": dict(caption="Instrumental only. Cheerful travelling music for a steam train rolling through green lowlands: strummed acoustic guitar, bouncing upright bass, brushed drums with a steady train shuffle, accordion and fiddle trading a catchy melody, sunny and adventurous, loop-friendly, no vocals.", bpm=112, duration=100, keyscale="D major"),
 "mist": dict(caption="Instrumental only. Quiet mysterious forest music for a train climbing through fog among giant cedars: breathy bamboo flute melody, sparse felt piano, warm analog pads, soft low strings, gentle pulse, spacious reverb, wonder and calm, loop-friendly, no vocals.", bpm=72, duration=100, keyscale="E minor"),
 "storm": dict(caption="Instrumental only. Determined night storm journey: driving low string ostinato like a labouring steam engine, deep taiko, rolling timpani, dark brass swells, urgent violin figures, heroic but tense, building, loop-friendly, no vocals.", bpm=116, duration=100, keyscale="C minor"),
 "dawn": dict(caption="Instrumental only. Sweeping cinematic sunrise above a sea of clouds: soaring strings, noble french horn melody, bamboo flute, harp glissandos, warm piano arpeggios, uplifting and emotional, wide open sky, no vocals.", bpm=88, duration=90, keyscale="D major"),
 "snow": dict(caption="Instrumental only. Bright playful winter railway adventure: sleigh bells and glockenspiel sparkle, bouncy pizzicato strings, a proud french horn and whistle melody that is easy to hum, steady snare train shuffle, warm tuba, crisp and joyful like a snowplough charging through fresh powder, loop-friendly, no vocals.", bpm=120, duration=100, keyscale="F major"),
 "runaway": dict(caption="Instrumental only. Heart-pounding runaway train chase: relentless fast taiko and tom rhythm, staccato strings, ticking percussion, low brass hits, rising tension, precise and exciting, loop-friendly, no vocals.", bpm=150, duration=90, keyscale="A minor"),
}
def main():
    from acestep.handler import AceStepHandler
    from acestep.llm_inference import LLMHandler
    from acestep.inference import GenerationParams, GenerationConfig, generate_music
    dit = AceStepHandler(); m, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, m
    lm = LLMHandler(); m, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, m
    for n in sys.argv[1:] or list(T):
        t = T[n]
        for take in (1, 2, 3):
            out = W / f"{n}_{take}.wav"
            if out.exists(): continue
            t0 = time.time(); r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=t["caption"], lyrics="[Instrumental]", bpm=t["bpm"], keyscale=t["keyscale"], timesignature="4", vocal_language="en", duration=t["duration"], inference_steps=8, guidance_scale=1.0, seed=-1), config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(W / f"t_{n}{take}"))
            if not r.success: print(n, "FAILED", r.status_message, flush=True); continue
            Path(r.audios[0]["path"]).replace(out); print(n, take, f"{time.time()-t0:.0f}s", flush=True)
if __name__ == "__main__":
    # 台灣腔小樣排在同一個工作的最前面：先做完並關掉自己開的 ComfyUI，再載入配樂模型
    V = R / "art_src/raw/voice/sample2"
    if not list(V.glob("s5_6.wav")): print("voice exit", subprocess.run([sys.executable, str(R / "tools/gen_voice.py"), str(R / "tools/voice_sample2.json"), str(V), "6"]).returncode, flush=True)
    main()
    subprocess.run([sys.executable, r"E:\1000_claude\xmas_mv\pipeline\aesthetic.py", "--cuda", *map(str, sorted(W.glob("*_?.wav")))], stdout=(W / "score.txt").open("w", encoding="utf8"))
    print((W / "score.txt").read_text(encoding="utf8"))
