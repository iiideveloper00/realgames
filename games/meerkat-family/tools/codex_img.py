"""用 Codex 內建產圖做貼圖與參考圖。 python tools/codex_img.py [名稱...]   提示詞在 tools/image_prompts.json，輸出 art/img/<名稱>.png。不使用共用帳本。"""
import json, os, subprocess, sys, tempfile, shutil
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
R = Path(__file__).resolve().parent.parent; GEN = Path(os.environ.get("CODEX_HOME", Path.home() / ".codex")) / "generated_images"
J = json.loads((R / "tools/image_prompts.json").read_text(encoding="utf-8")); CX = shutil.which("codex.cmd") or shutil.which("codex")
def run(n):
    out = R / f"art/img/{n}.png"
    if out.exists() and n not in sys.argv[1:]: return f"skip {n}"
    w = tempfile.mkdtemp(prefix="mk_img_", dir="D:/ClaudeTemp")
    ask = "Call the image_gen.imagegen tool exactly once (brand new image, no references), transparent_background=false, and exactly this prompt (do not rewrite it):\n\n" + J[n] + "\n\nDo nothing else. When the image is generated, reply with the single word DONE."
    p = subprocess.run([CX, "exec", "--json", "--skip-git-repo-check", "-s", "read-only", "-C", w, "-m", "gpt-6.3-astra", "-c", 'model_reasoning_effort="low"', "-"], input=ask, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=900)
    shutil.rmtree(w, ignore_errors=True); t = next((json.loads(l).get("thread_id") for l in p.stdout.splitlines() if '"thread_id"' in l), None)
    g = sorted((GEN / t).glob("*.png"), key=lambda f: f.stat().st_mtime) if t else []
    if not g: return f"FAIL {n}: {p.stdout[-300:]} {p.stderr[-300:]}"
    out.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(g[-1], out); return f"ok {n}"
with ThreadPoolExecutor(2) as ex:
    for m in ex.map(run, sys.argv[1:] or list(J)): print(m, flush=True)
