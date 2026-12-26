"""把每句挑出來的最好一版接成一支試聽檔：python tools/join_voice.py 輸出.mp3 s_a_2 s_b_1 …（先跑 check_voice.py rank）"""
import subprocess, sys
o, ks = sys.argv[1], sys.argv[2:]; a = []; f = ''
for i, k in enumerate(ks): a += ['-i', f'art/raw/voice/{k}.wav']; f += f'[{i}:a]aresample=44100,loudnorm=I=-18:TP=-2,apad=pad_dur=0.8[a{i}];'
f += ''.join(f'[a{i}]' for i in range(len(ks))) + f'concat=n={len(ks)}:v=0:a=1[o]'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *a, '-filter_complex', f, '-map', '[o]', '-b:a', '160k', o], check=True)
print(subprocess.run(['ffmpeg', '-i', o, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, encoding='utf-8', errors='replace').stderr.split('mean_volume')[-1][:12], subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o], capture_output=True, encoding='utf-8', errors='replace').stdout.strip(), 's')
