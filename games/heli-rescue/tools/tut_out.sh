# 把錄好的教學影片壓到 10 MB 內、步驟圖和封面複製成交件檔：bash tools/tut_out.sh [位元率k]
O=${OUT:-tutorial/out}; V=$O/heli-rescue_tut.mp4; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V); B=${1:-$(python -c "print(int(min(1700, 9.4*8*1024/$D - 104)))")}; echo "長 $D 秒，影像 ${B}k"
ffmpeg -y -loglevel error -i $V -an -c:v libx264 -preset slow -b:v ${B}k -pass 1 -passlogfile $O/p -f null NUL && ffmpeg -y -loglevel error -i $V -c:v libx264 -preset slow -b:v ${B}k -maxrate $((B*2))k -bufsize $((B*3))k -pass 2 -passlogfile $O/p -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart tutorial/tutorial.mp4
for f in $O/heli-rescue_tut_0*_0?.jpg; do n=$(basename $f .jpg); n=${n##*_}; ffmpeg -y -loglevel error -i $f -vf scale=1280:-2:flags=lanczos -q:v 3 tutorial/$n.jpg; done
ffprobe -v error -show_entries format=duration,size:stream=width,height,codec_name -of csv tutorial/tutorial.mp4; ls -la tutorial/*.jpg tutorial/*.mp4
S=D:/ClaudeTemp/claude/s/664804081997/scratchpad; ffmpeg -y -loglevel error -i tutorial/tutorial.mp4 -vf "fps=1/2,scale=480:-2,tile=5x8" -frames:v 1 $S/tut_sheet.jpg
