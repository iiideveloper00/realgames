#!/usr/bin/env bash
# WSL：去背＋TRELLIS.2 轉 3D。唯讀使用 sprout_command/tools 的 segment_refs.py 與 trellis_batch.py，輸出只寫到自己的 art/。
source ~/miniconda3/etc/profile.d/conda.sh; conda activate trellis2
export LD_LIBRARY_PATH=/usr/lib/wsl/lib:/usr/local/cuda-12.8/lib64:$LD_LIBRARY_PATH PYTHONPATH=$HOME/TRELLIS.2:$PYTHONPATH
A=/mnt/e/1000_claude/realgames/mars-base/art; T=/mnt/e/1000_claude/sprout_command/tools; mkdir -p $A/rgba $A/glb
todo=(); for f in $A/concepts/*.png; do [ -f "$A/rgba/$(basename $f)" ] || todo+=("$f"); done
[ ${#todo[@]} -gt 0 ] && python $T/segment_refs.py $A/rgba "${todo[@]}" 2>&1 | grep -v arn | tail -8
cd ~/TRELLIS.2
run() { FACES=$1 TEX=$2 python $T/trellis_batch.py $A/rgba $A/glb "${@:3}" 2>&1 | tr '\r' '\n' | grep -E "^\[[0-9]|Error|Traceback|error"; }
run 26000 2048 char_astro_b char_astro_a
run 14000 1024 env_probe env_moxie
run 22000 2048 env_rover
ls -la $A/glb
