#!/bin/bash
# Tạo video dài khung ngang 16:9 từ 10 tập ngắn ĐÃ CÓ GIỌNG (mix_epN_en.wav + voice_epN/).
# bash make_long.sh "Tên bộ (chip màn mở đầu)" OUT_PREFIX ep32_thats_mine ep33_no_biting ...
# Ra: OUT_PREFIX.mp4 (1920x1080), OUT_PREFIX_chapters.txt (mốc chương theo tên tập)
set -e; NAME=$1; OUT=$2; shift 2
sed "s/ep:'Kindness Stories'/ep:'$NAME'/" title_body.js > _title_body.js && python3 mk_ep.py _title_body.js _title_long.html
python3 -c "
import sys; sys.path.insert(0,'.')
from sfxlib import *
T=Track(5.6); music(T); intro_sfx(T); T.write('_music_title.wav')"
LAND=1 EP_FILE=_title_long.html DUR=5.6 node render.js en _long_00.mp4 _music_title.wav >/dev/null 2>&1
k=0; for f in "$@"; do k=$((k+1)); n=$(echo $f|grep -o '^ep[0-9]*'|tr -d ep); D=$(python3 -c "import json;print(json.load(open('ep${n}_meta.json'))['dur'])")
  (LAND=1 ENV_DIR=voice_ep$n EP_FILE=$f.html DUR=$D node render.js en _long_$(printf %02d $k).mp4 mix_ep${n}_en.wav >/dev/null 2>&1) &
  while [ $(jobs -r | wc -l) -ge 4 ]; do sleep 2; done; done; wait
files=$(ls _long_*.mp4 | sort); N=$(echo "$files" | wc -l); args=""; filt=""; i=0; t=0; echo "0:00 Intro" > ${OUT}_chapters.txt
set -- "$@"
for f in $files; do d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); [ $i -gt 0 ] && [ $i -lt $((N-1)) ] && d=$(python3 -c "print($d-0.9)")
  if [ $i -gt 0 ]; then ep=${!i}; n=$(echo $ep|grep -o '^ep[0-9]*'|tr -d ep); nm=$(python3 -c "import json;print(json.load(open('ep${n}_meta.json'))['name'])"); echo "$(python3 -c "t=int($t);print(f'{t//60}:{t%60:02d}')") $nm" >> ${OUT}_chapters.txt; fi
  args="$args -t $d -i $f"; filt="$filt[$i:v][$i:a]"; t=$(python3 -c "print($t+$d)"); i=$((i+1)); done
ffmpeg -loglevel error -y $args -filter_complex "${filt}concat=n=$N:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -movflags +faststart $OUT.mp4
rm -f _long_*.mp4; echo "OK $OUT.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT.mp4)s"; cat ${OUT}_chapters.txt
