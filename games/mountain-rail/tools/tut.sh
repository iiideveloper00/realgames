# 錄教學影片 → 壓到 10 MB 以內 → 步驟圖與總覽。  bash tools/tut.sh
cd /e/1000_claude/realgames/mountain-rail; M=E:/1000_claude/realgames/mountain-rail; F="/c/Program Files/FFMPEG/bin"; O=shots/tut_$(date +%m%d_%H%M); mkdir -p $O # 每次用新的資料夾
python -X utf8 tools/record.py && node ../_shared/review/tools/probe.mjs mountain-rail $M/dist $M/$O play:$M/tutorial/record.json || exit 1
S=$O/mountain-rail_tut.mp4; D=$("$F/ffprobe" -v error -show_entries format=duration -of csv=p=0 $S); K=$(python -c "print(int(9.4*8388.608/$D-100))"); echo "$D 秒 $K kbps"
"$F/ffmpeg" -y -v error -i $S -c:v libx264 -b:v ${K}k -pass 1 -passlogfile $O/p -preset slow -an -f null NUL && "$F/ffmpeg" -y -v error -i $S -c:v libx264 -b:v ${K}k -maxrate $((K*2))k -bufsize $((K*3))k -pass 2 -passlogfile $O/p -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart tutorial/tutorial.mp4
for i in 1 2 3 4 5 6; do f=$(ls -t $O/mountain-rail_tut_*_0$i.jpg | head -1); "$F/ffmpeg" -y -v error -i "$f" -vf scale=1280:-2 -q:v 3 tutorial/0$i.jpg; done
"$F/ffmpeg" -y -v error -i tutorial/tutorial.mp4 -vf "fps=1/2,scale=400:-1,tile=4x9" -frames:v 1 shots/tut_sheet.jpg; ls -la tutorial | cut -c20-
