#!/bin/bash
# Người dùng gửi file giọng đặt tên theo mã (EN07.mp3, VN01.mp3…). Dùng: bash voice_to_video.sh /đường/dẫn/EN07.mp3 [...]
# → cắt câu tự động + KIỂM TRA TỪNG CÂU (in ra) → đặt giọng, nhép miệng, trộn nhạc → Final_<MÃ>.mp4 (1080x1920)
for v in "$@"; do c=$(basename "$v"); c=${c%.*}; mkdir -p voice_in; cp "$v" voice_in/$c.mp3
  python3 -c "
import json;m=json.load(open('plan/meta/$c.json'));json.dump({'episodes':[{'name':'$c','dur':m['dur'],'targets':m['targets'],'words':m['words']}]},open('voice_in/$c.spec.json','w'))"
  python3 -I auto_cuts.py voice_in/$c.mp3 $(python3 -c "import json;print('vi' if json.load(open('plan/meta/$c.json'))['name'] and '$c'.startswith('VN') else 'en')") voice_in/$c.spec.json voice_in/cfg >/dev/null 2>voice_in/$c.err || { echo "!! $c: lệch số chữ, cần sửa tay (xem voice_in/$c.err)"; continue; }
  L=$([[ $c == VN* ]] && echo vi || echo en); python3 -I verify_cuts.py voice_in/$c.mp3 $L voice_in/cfg_$c.json 2>/dev/null | grep -v Warning
  python3 - <<PY
import json;f='voice_in/cfg_$c.json';c=json.load(open(f));
if '$L'!='en': c['cuts']={'en':c['cuts']['$L']}
json.dump(c,open(f,'w'))
PY
  python3 voice_place.py voice_in/$c.mp3 voice_in/cfg_$c.json voice_$c | grep -E "lùi|CẢNH"; bash mix.sh music_sfx_$c.wav voice_$c/voice_en.wav mix_$c.wav
  D=$(python3 -c "import json;print(json.load(open('plan/meta/$c.json'))['dur'])"); ENV_DIR=voice_$c EP_FILE=sb_$c.html DUR=$D node render.js en Final_$c.mp4 mix_$c.wav >/dev/null 2>&1 && echo "OK Final_$c.mp4"
done
