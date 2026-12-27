"""配樂（本機 ACE-Step 1.5，經 _shared/gpu_run.py 排隊）：每段做數版 → SongEval 好聽度評分 → art/music/score.txt。
  python ../_shared/gpu_run.py wolf-winter "配樂" --cwd . -- D:/GenAI/ACE-Step-1.5/.venv/Scripts/python.exe tools/gen_music.py [段名...]"""
import os, sys, time, glob, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; ACE = Path(r"D:\GenAI\ACE-Step-1.5"); sys.path.insert(0, str(ACE)); OUT = ROOT / "art/music"; OUT.mkdir(parents=True, exist_ok=True); VERS = "1-4"   # 補做某一段：calm:5-10
for k in ("http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"): os.environ.pop(k, None)
END = " Steady level from start to end, loop-friendly, no vocals, no choir words, no pop drum kit, no synth lead."
T = {
 "calm": ("Instrumental only. Beautiful main theme of a winter nature film: lyrical solo cello singing a memorable flowing melody, warm string orchestra answering in rich harmony, gentle felt piano arpeggios keeping a steady pulse, harp, soft French horn counter-melody, wide snowy forest at sunrise, hopeful, tender and noble." + END, 76, 92, "D major"),   # 第一次寫得太空、太稀疏，好聽度只有 1.4–1.95，改成有旋律的主題
 "hunt": ("Instrumental only. Wolf pack chase cue for a nature documentary: driving low string ostinato, frame drums and taiko in a running gallop rhythm, hammered dulcimer accents, bold cello theme, excitement and focus, forward motion, cinematic." + END, 124, 88, "D minor"),
 "storm": ("Instrumental only. Epic blizzard standoff score: pounding taiko, growling low brass, fierce staccato strings, heroic French horn theme rising above, wind-like string harmonics, dangerous and noble, cinematic orchestral." + END, 108, 88, "A minor"),
 "den": ("Instrumental only. Warm wolf den lullaby: gentle nyckelharpa and cello duet, soft harp arpeggios, muted strings, low wooden flute, family resting under northern lights, tender, cosy, peaceful, slow waltz feeling." + END, 72, 92, "F major"),
 "tundra": ("Instrumental only. High arctic tundra tension cue: deep frame drum heartbeat, low bowed bass drones, breathy bass flute, sparse plucked kantele motif, ancient and massive animals standing their ground, patient suspense slowly pulsing, cinematic nature documentary." + END, 84, 88, "E minor"),
 "spring": ("Instrumental only. Joyful early spring theme of a nature documentary: a solo violin singing a bright memorable melody over flowing harp and light pizzicato strings, warm cellos, playful wooden flute answering, soft acoustic guitar arpeggios, gentle hand percussion like dripping meltwater, ice breaking, green meadows, young wolf cubs playing, tender, hopeful and full of life." + END, 96, 92, "G major"),
 "gorge": ("Instrumental only. Avalanche escape action score: relentless fast taiko and low tom ostinato, racing sixteenth-note strings, surging brass swells, urgent rising melody, thrilling run for your life through a canyon, cinematic orchestral adventure." + END, 148, 80, "C minor"),
}
def gen(names):
    from acestep.handler import AceStepHandler
    from acestep.llm_inference import LLMHandler
    from acestep.inference import GenerationParams, GenerationConfig, generate_music
    dit = AceStepHandler(); msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False); assert ok, msg
    lm = LLMHandler(); msg, ok = lm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B", backend="pt", device="auto", offload_to_cpu=False, dtype=None); assert ok, msg
    bad = 0
    for name in names:
        name, _, vs = name.partition(":"); cap, bpm, dur, key = T[name]; a, b = map(int, (vs or VERS).split("-"))
        for v in range(a, b + 1):
            f = OUT / f"{name}_{v}.wav"
            if f.exists(): continue
            t0 = time.time(); r = generate_music(dit, lm, params=GenerationParams(task_type="text2music", thinking=True, caption=cap, lyrics="[Instrumental]", bpm=bpm, keyscale=key, timesignature="4", vocal_language="en", duration=dur, inference_steps=8, guidance_scale=1.0, seed=-1), config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(OUT / "tmp"))
            if not r.success: print(name, v, "FAILED", r.status_message, flush=True); bad = 1; continue
            Path(r.audios[0]["path"]).replace(f); print(f"{f.name}: {time.time() - t0:.0f}s", flush=True)
    return bad
if __name__ == "__main__":
    if sys.argv[1:2] == ["--gen"]: sys.exit(gen(sys.argv[2:] or list(T)))
    c = subprocess.run([sys.executable, __file__, "--gen", *sys.argv[1:]]).returncode      # 分兩個行程：生成的顯存先還掉再評分
    with open(OUT / "score.txt", "w", encoding="utf-8") as f: c |= subprocess.run([sys.executable, "E:/1000_claude/xmas_mv/pipeline/aesthetic.py", "--cuda", *sorted(glob.glob(str(OUT / "*_[0-9]*.wav")) + glob.glob(str(OUT / "old*.wav")))], stdout=f).returncode
    sys.exit(c)
