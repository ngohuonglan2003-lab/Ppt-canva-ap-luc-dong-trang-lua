#!/bin/bash
# MỘT file giọng cho cả ngôn ngữ (đã kiểm chứng 01/12/2026 với EN.mp3 718s + VN.mp3 329s, 42 tập):
#   bash voice_all_to_video.sh EN.mp3 cut              → cắt câu + bảng kiểm tra (dừng để sửa tay)
#   SPEED=1.15 bash voice_all_to_video.sh EN.mp3 render → tăng tốc + xuất   (SPEED: người dùng tạo giọng ElevenLabs ở 0.75 → tăng 1.15)
# Bước: so khớp chữ với kịch bản (auto_align) → tự sửa ranh giới (fix_bounds) → kiểm tra từng câu (check_lines)
#       → tăng tốc cả file (atempo) + chia mốc cắt → đặt giọng, trộn, xuất Final_<MÃ>.mp4 (4 luồng song song).
# Đợt khác: PLAN=plan_us (thư mục chứa spec_<TÊN>.json và meta/).
# Thứ tự tập trong file giọng = thứ tự trong plan/spec_<EN|VN>.json (theo lịch).
set -e; v=$1; n=$(basename "$v"); n=${n%.*}; n=${n^^}; L=$([ "$n" = VN ] && echo vi || echo en); SP=${SPEED:-1.0}; PLAN=${PLAN:-plan}
mkdir -p voice_in; cp "$v" voice_in/$n.mp3
if [ "$2" != render ]; then
python3 -I auto_align.py voice_in/$n.mp3 $L $PLAN/spec_$n.json $PLAN/meta voice_in/cfg 2>&1 | grep -v Warning | tail -5
python3 -I fix_bounds.py voice_in/$n.mp3 $L $PLAN/spec_$n.json $PLAN/meta voice_in/cfg 2>&1 | grep -v Warning | tail -20
python3 snap_silence.py voice_in/$n.mp3 <(python3 -c "import json;print('\\n'.join(e['name'] for e in json.load(open('$PLAN/spec_$n.json'))['episodes']))") voice_in/cfg
python3 -I check_lines.py voice_in/$n.mp3 $L $PLAN/spec_$n.json $PLAN/meta voice_in/cfg 2>&1 | grep -v Warning > voice_in/kiemtra_$n.txt
echo "Bảng kiểm tra: voice_in/kiemtra_$n.txt — câu báo lệch: nghe lại, sửa cuts bằng khoảng lặng gần nhất (xem SKILL.md)."
[ "$2" = cut ] && exit 0
fi
ffmpeg -loglevel error -y -i voice_in/$n.mp3 -af atempo=$SP -ar 44100 voice_in/${n}_fast.wav
CODES=$(python3 -c "import json;print(' '.join(e['name'] for e in json.load(open('$PLAN/spec_$n.json'))['episodes']))")
for c in $CODES; do
  python3 -c "import json;x=json.load(open('voice_in/cfg_$c.json'));x['cuts']={'en':[[a/$SP,b/$SP] for a,b in list(x['cuts'].values())[0]]};json.dump(x,open('voice_in/cfg_${c}_fast.json','w'))"
  python3 voice_place.py voice_in/${n}_fast.wav voice_in/cfg_${c}_fast.json voice_$c | grep -E "lùi|CẢNH" | sed "s/^/$c /" >> voice_in/place_log.txt || true
  bash mix.sh music_sfx_$c.wav voice_$c/voice_en.wav mix_$c.wav
  D=$(python3 -c "import json;print(json.load(open('$PLAN/meta/$c.json'))['dur'])")
  (ENV_DIR=voice_$c EP_FILE=sb_$c.html DUR=$D node render.js en Final_$c.mp4 mix_$c.wav >/dev/null 2>&1; echo $c >> voice_in/done.txt) &
  while [ $(jobs -r | wc -l) -ge 4 ]; do sleep 2; done
done; wait; echo "Xong. Cảnh báo lùi câu:"; cat voice_in/place_log.txt 2>/dev/null
