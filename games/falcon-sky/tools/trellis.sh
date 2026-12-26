#!/usr/bin/env bash
# WSL：概念圖去背 → TRELLIS.2 轉 3D。只讀 sprout_command 的工具，輸出全放在 falcon-sky/art。
# 用法：tools/trellis.sh chick chick2 adult
source ~/miniconda3/etc/profile.d/conda.sh; conda activate trellis2
export LD_LIBRARY_PATH=/usr/lib/wsl/lib:/usr/local/cuda-12.8/lib64:$LD_LIBRARY_PATH PYTHONPATH=$HOME/TRELLIS.2:$PYTHONPATH
A=/mnt/e/1000_claude/realgames/falcon-sky/art; T=/mnt/e/1000_claude/sprout_command/tools
in=(); for n in "$@"; do in+=("$A/raw/$n.png"); done
python $T/segment_refs.py $A/rgba "${in[@]}" 2>&1 | grep -v arn | tail -6
cd ~/TRELLIS.2; FACES=16000 TEX=1024 python $T/trellis_batch.py $A/rgba $A/glb "$@" 2>&1 | tr '\r' '\n' | grep -E "^\[[0-9]|Error|Traceback"
ls -la $A/glb
