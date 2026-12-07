import json
EPS={e['code']:e for e in json.load(open('plan_us/eps.json'))}
SCHED=[('T4 09/12','06:30','US05'),('T4 09/12','19:30','US02'),('T4 09/12','21:30','US04'),
       ('T5 10/12','06:30','US09'),('T5 10/12','19:30','US01'),('T5 10/12','21:30','US08'),
       ('T6 11/12','06:30','US06'),('T6 11/12','19:30','US03'),('T6 11/12','21:30','US10'),
       ('T7 12/12','19:30','US07')]
US={'06:30':'6:30 PM ET (tối hôm trước ở Mỹ)','19:30':'7:30 AM ET (sáng ở Mỹ)','21:30':'9:30 AM ET (sáng ở Mỹ)'}
D={
'US01':("Mommy's scissors are on the table and Little Chick wants to cut paper! ✂️ Sharp things can hurt. Don't touch, ask Mommy, and use safe kid scissors instead.","#toddlersafety #childproofing #toddlerlearning #toddlermom #shorts","\"Stop! Sharp!\" ✂️ The scissors talk every toddler needs. #toddlersafety #toddlermom #momsoftiktok #childproofing #toddlerlearning"),
'US02':("Little Chick finds colorful pills that look just like candy! 💊 Medicine is NOT candy. Don't touch, don't taste, and tell a grown-up right away.\n👉 Parents: a gentle way to start the medicine safety talk.","#medicinesafety #toddlersafety #poisonprevention #toddlermom #shorts","Pills look like candy to a toddler 😳💊 Watch this together! #toddlersafety #medicinesafety #momsoftiktok #toddlermom #parentingtips"),
'US03':("Little Chick sips hot cocoa way too fast. Ouch! ☕ Wait, then blow, blow, blow, and take a tiny sip. Perfect for cozy winter days!","#hotcocoa #wintersafety #toddlerlearning #toddlermom #shorts","Hot cocoa season = blow first! ☕❄️ #hotcocoa #toddlermom #momsoftiktok #wintervibes #toddlerlearning"),
'US04':("It's diaper time, but Little Chick runs away, giggling! 🧷 Sing a song, wiggle, wiggle, done! A fun way to make diaper changes quick.\n👉 Parents: play this before a diaper change.","#diaperchange #toddlerlife #toddlermom #momlife #shorts","POV: diaper change with a toddler 🏃‍♀️🧷 Play this first! #diaperchange #toddlermom #momsoftiktok #momlife #toddlerlife"),
'US05':("It's snowing, but Little Chick won't wear a coat! 🧥❄️ Brrr! Coat on, zip it up, hat and mittens too. Now let's play in the snow!\n👉 Parents: play this before heading out on cold mornings.","#winterroutine #toddlerlife #toddlermom #snowday #shorts","The daily \"NO COAT!\" battle 🥶🧥 Little Chick has a fix! #toddlermom #winter #momsoftiktok #snowday #toddlerlife"),
'US06':("Nail time? No! Little Chick is scared the clippers will hurt. ✨ Sit on Mommy's lap, count one, two, three, clip, clip, clip! It doesn't hurt.\n👉 Parents: watch this together before cutting nails.","#nailcutting #toddlerlife #toddlermom #gentleparenting #shorts","Cutting toddler nails without the screaming 😅✨ Watch together first! #toddlermom #momhacks #momsoftiktok #gentleparenting #toddlerlife"),
'US07':("Little Chick pushes Duckie away from the bench at snack time. That's not kind! 🪑 Say sorry, scoot over, and sit together side by side.","#sharing #kindness #toddlerlearning #preschool #shorts","\"That's my spot!\" 😤🪑 Every toddler, every snack time. #toddlermom #sharing #momsoftiktok #toddlerlearning #gentleparenting"),
'US08':("Little Chick grabs the rattle from Baby. Waaah! 👶 Give it back gently. Big siblings are kind helpers!\n👉 Great for preparing toddlers for a new baby.","#newbaby #bigsister #bigbrother #siblings #shorts","Big sibling feelings are BIG 👶💛 A gentle lesson in being kind to baby. #newbaby #siblings #momsoftiktok #bigsister #toddlermom"),
'US09':("Me first! Little Chick cuts in front of Froggy at the water fountain. 🚰 Line up and wait. Froggy drinks, then Little Chick. Taking turns feels good!","#takingturns #manners #toddlerlearning #preschool #shorts","\"Me first!\" 🚰 Teaching toddlers to line up and wait. #takingturns #toddlermom #momsoftiktok #preschool #toddlerlearning"),
'US10':("Vroom! The vacuum is SO loud and Little Chick is scared! 🌀 It's not a monster, it just eats the dust. Let's push it together: bye-bye, dust!\n👉 For toddlers who are scared of loud noises.","#bigfeelings #toddlerfears #toddlermom #gentleparenting #shorts","Is your toddler scared of the vacuum too? 🌀😱 #toddlerfears #bigfeelings #momsoftiktok #toddlermom #gentleparenting"),
}
order=[c for _,_,c in SCHED]
# 1) lời thoại 1 file
txt=' '.join(' '.join(f'[{t}] {s}' for t,s in EPS[c]['lines'])+' [happily] See you soon!' for c in order)
open('plan_us/LoiThoai_US_10tap.md','w').write(f"""# Lời thoại 10 tập mới (1 file giọng)

Tạo **1 file âm thanh** từ toàn bộ đoạn dưới, đặt tên **`US.mp3`**.
- **Giọng:** nữ trẻ, **giọng Mỹ (American accent)**, vui tươi. Bạn có thể giữ tốc độ 0,75, mình sẽ tự tăng tốc như lần trước.
- **Độ dài:** {len(txt):,} ký tự.
- **Thứ tự:** giữ nguyên, vì mình tách tập theo thứ tự này: {', '.join(order)}

```
{txt}
```
""")
# 2) lịch + caption
out=["# Lịch đăng và caption · 10 tập nhắm người xem Mỹ","",
"**Đăng 3 video/ngày, theo giờ Mỹ.** Chỉ đăng bản tiếng Anh trên kênh @littlechickforbaby.",
"","**Cài đặt mỗi video trên YouTube:**",
"- Made for Kids = CÓ",
"- Danh mục: Education",
"- Ngôn ngữ video: **English**",
"- Tải phụ đề `<MÃ>.srt` (xem `HuongDan_PhuDe.md`)",
"- Playlist: \"Little Chick Safety\" (US01, US02, US03), \"Little Chick Says NO!\" (US04, US05, US06), \"Little Chick & Friends\" (US07, US08, US09, US10)",
"- Ảnh bìa: kéo về **khung đầu tiên** (chữ đỏ to và mặt cảm xúc của Gà Con)",""]
day=None
for d,t,c in SCHED:
    if d!=day: out+=['',f'## {d}','']; day=d
    desc,yt_tags,tt=D[c]
    out+=[f"### {t} VN · {US[t]} · {c}",f"**Tiêu đề YouTube:** {EPS[c]['title']} #shorts",f"**Mô tả:** {desc}",yt_tags,f"**TikTok:** {tt}",""]
open('plan_us/LichDang_Caption_US.md','w').write('\n'.join(out))
json.dump(SCHED,open('plan_us/schedule_us.json','w'),ensure_ascii=False)
json.dump({'episodes':[{'name':c,'dur':json.load(open(f'plan_us/meta/{c}.json'))['dur'],'targets':json.load(open(f'plan_us/meta/{c}.json'))['targets']} for c in order]},open('plan_us/spec_US.json','w'))
open('plan_us/order.txt','w').write('\n'.join(order)+'\n')
print(len(txt))
