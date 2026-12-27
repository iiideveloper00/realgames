#!/usr/bin/env bash
# WSL：參考圖去背 → TRELLIS.2 真立體（人物側面、背面都有厚度）。工具唯讀借用 sprout_command，輸出只寫自己的 assets_src。
#   wsl.exe -d Ubuntu -- bash /mnt/e/1000_claude/realgames/fire-rescue/tools/trellis.sh ama agong …
source ~/miniconda3/etc/profile.d/conda.sh; conda activate trellis2
export LD_LIBRARY_PATH=/usr/lib/wsl/lib:/usr/local/cuda-12.8/lib64:$LD_LIBRARY_PATH PYTHONPATH=$HOME/TRELLIS.2:$PYTHONPATH
A=/mnt/e/1000_claude/realgames/fire-rescue/assets_src; T=/mnt/e/1000_claude/sprout_command/tools; mkdir -p $A/rgba $A/glb
in=(); go=(); for n in "$@"; do [ -f $A/glb/$n.glb ] && continue; go+=($n); [ -f $A/rgba/$n.png ] || in+=("$A/concepts/$n.png"); done
[ ${#in[@]} -gt 0 ] && python $T/segment_refs.py $A/rgba "${in[@]}" 2>&1 | grep -v arn | tail -6
cd ~/TRELLIS.2; [ ${#go[@]} -gt 0 ] && FACES=7000 TEX=1024 python $T/trellis_batch.py $A/rgba $A/glb "${go[@]}" 2>&1 | tr '\r' '\n' | grep -E "^\[[0-9]|Error|Traceback"
ls -la $A/glb
