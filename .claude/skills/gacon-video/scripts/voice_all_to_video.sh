#!/bin/bash
# Một file giọng cho cả ngôn ngữ: bash voice_all_to_video.sh EN.mp3   hoặc   bash voice_all_to_video.sh VN.mp3
# → tách thành từng tập theo plan/spec_EN.json / spec_VN.json, in bảng KIỂM TRA TỪNG CÂU, rồi xuất Final_<MÃ>.mp4
set -e; v=$1; n=$(basename "$v"); n=${n%.*}; n=${n^^}; L=$([ "$n" = VN ] && echo vi || echo en); mkdir -p voice_in
cp "$v" voice_in/$n.mp3
python3 -I auto_cuts.py voice_in/$n.mp3 $L plan/spec_$n.json voice_in/cfg 2>&1 | grep -v Warning | tail -5
python3 -I verify_cuts.py voice_in/$n.mp3 $L voice_in/cfg_*.json 2>/dev/null | grep -v Warning > voice_in/kiemtra_$n.txt; echo "Bảng kiểm tra: voice_in/kiemtra_$n.txt"
for c in $(python3 -c "import json;print(' '.join(e['name'] for e in json.load(open('plan/spec_$n.json'))['episodes']))"); do
  python3 -c "import json;f='voice_in/cfg_$c.json';x=json.load(open(f));x['cuts']={'en':list(x['cuts'].values())[0]};json.dump(x,open(f,'w'))"
  python3 voice_place.py voice_in/$n.mp3 voice_in/cfg_$c.json voice_$c | grep -E "lùi|CẢNH" | sed "s/^/$c /" || true
  bash mix.sh music_sfx_$c.wav voice_$c/voice_en.wav mix_$c.wav
  D=$(python3 -c "import json;print(json.load(open('plan/meta/$c.json'))['dur'])")
  (ENV_DIR=voice_$c EP_FILE=sb_$c.html DUR=$D node render.js en Final_$c.mp4 mix_$c.wav >/dev/null 2>&1) &
  while [ $(jobs -r | wc -l) -ge 4 ]; do sleep 2; done
done; wait; ls Final_*.mp4 | wc -l
