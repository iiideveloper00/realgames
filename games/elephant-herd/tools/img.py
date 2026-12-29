"""Codex 雲端產圖（不碰共用帳本）：python tools/img.py tools/img_jobs.json [名稱...]  → art/img/<name>.png"""
import json, os, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
R = Path(__file__).resolve().parent.parent; GEN = Path.home() / ".codex/generated_images"
def run(kv):
    n, prompt = kv; out = R / f"art/img/{n}.png"
    if out.exists(): return f"skip {n}"
    out.parent.mkdir(parents=True, exist_ok=True)
    w = tempfile.mkdtemp(prefix="eh_", dir=R / ".tmp")
    ask = "Call the image_gen.imagegen tool exactly once (brand new image, no references), transparent_background=false, and exactly this prompt (do not rewrite it):\n\n" + prompt + "\n\nDo nothing else. When the image is generated, reply with the single word DONE."
    p = subprocess.run([shutil.which("codex"), "exec", "--json", "--skip-git-repo-check", "-s", "read-only", "-C", w, "-c", 'model_reasoning_effort="low"', "-"], input=ask, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=900)
    shutil.rmtree(w, ignore_errors=True); th = None
    for l in p.stdout.splitlines():
        try: th = th or json.loads(l).get("thread_id")
        except Exception: pass
    g = sorted((GEN / th).glob("*.png"), key=lambda f: f.stat().st_mtime) if th else []
    if not g: return f"FAIL {n} {p.returncode} {p.stdout[-300:]} {p.stderr[-200:]}"
    shutil.copy2(g[-1], out); return f"ok {n}"
J = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")); want = sys.argv[2:]
with ThreadPoolExecutor(2) as ex:
    for m in ex.map(run, [(k, v) for k, v in J.items() if not want or k in want]): print(m, flush=True)
