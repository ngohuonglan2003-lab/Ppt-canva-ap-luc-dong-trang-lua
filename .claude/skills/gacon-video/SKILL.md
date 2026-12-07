---
name: gacon-video
description: Làm video YouTube Shorts / TikTok hoạt hình 2D cho bé 1–3 tuổi của kênh "Gà Con" (tiếng Anh: "Little Chick"). Mỗi tập luôn làm 2 bản tiếng Việt và tiếng Anh, gồm kịch bản, lời thoại có tag cảm xúc ElevenLabs, hoạt hình dựng bằng code, nhạc và hiệu ứng tự tổng hợp, ghép giọng kèm nhép miệng, ảnh bìa, caption và hashtag. Dùng khi người dùng muốn làm tập mới, sửa tập cũ, ghép giọng, xuất video hoặc làm ảnh bìa/caption cho kênh Gà Con.
---

# Kênh Gà Con – quy trình làm video

> **CẬP NHẬT 30/11/2026: người dùng chọn đăng SHORTS 6 video/ngày, cả tiếng Anh và tiếng Việt, theo lịch 7 ngày (42 tập).**
> - **Giữ nguyên hình vẽ Gà Con và các bạn.** Chỉ thêm nhân vật hoặc đồ vật mới. Người dùng đã phản đối khi một phiên khác vẽ lại.
> - **Khuôn truyện 6 câu** (`storyEpisode(STORYCFG)` trong engine): xung đột → vấn đề → cảm xúc → câu hỏi → cách làm → kết.
> - **Dữ liệu và lịch:** `references/lich_42/` (gồm episodes.py, lịch, lời thoại theo mã, caption). Tập: `episodes/lich_42/sb_<MÃ>.html`.
> - **GIỌNG CHỈ 2 FILE (người dùng yêu cầu):** `EN.mp3` chứa tất cả tập tiếng Anh, `VN.mp3` chứa tất cả tập tiếng Việt, theo thứ tự lịch. Lời thoại: `references/lich_42/LoiThoai_EN_tatca.md` và `LoiThoai_VN_tatca.md`. Xử lý: `bash scripts/voice_all_to_video.sh EN.mp3`. **Không bắt người dùng tạo từng file theo mã.**
> - **Ghép 2 file giọng (đã kiểm chứng 01/12/2026, 42 tập):** `bash scripts/voice_all_to_video.sh EN.mp3 cut` → đọc `voice_in/kiemtra_EN.txt`, sửa câu lệch → `SPEED=1.15 bash scripts/voice_all_to_video.sh EN.mp3 render`.
>   - Tách câu bằng **so khớp chữ với kịch bản** (`auto_align.py`, bỏ dấu tiếng Việt), KHÔNG đếm chữ (`auto_cuts.py` hỏng khi whisper thừa/thiếu 1 chữ). Sau đó `fix_bounds.py` tự dời ranh giới vào khoảng lặng làm 2 câu khớp nhất, `check_lines.py` báo câu còn lệch.
>   - Tiếng Việt cần sửa tay vài ranh giới (lần này 7 chỗ). Ranh giới **giữa 2 tập** kiểm tra kỹ: câu chào cuối tập ("see you soon", "Hẹn gặp lại") hay bị dính sang tập sau.
>   - Whisper nghe sai câu ngắn ("Tớ trước", "Ouch") là báo động giả: xem mốc chữ, nếu đúng chỗ thì bỏ qua.
>   - **Người dùng tạo giọng ở tốc độ 0.75 và cho phép tăng tốc:** `atempo=1.15` cả file, mốc cắt chia 1.15. Video 26–36 giây, ít câu bị lùi.
>   - **Câu đọc dài hơn chỗ trống, bị lùi trên 1 giây hoặc báo CẢNH BÁO:** thêm `EP.MINDUR` vào thân tập (độ dài tối thiểu từng câu, ví dụ `const EP={MINDUR:[0,0,0,0,9.6,4.1]};`). Sau đó chạy `mk_ep.py`, `export_meta.js` vào `plan/meta`, cập nhật `targets`/`dur` trong cfg, rồi `audio_auto.py` → place → mix → render. Đợt 01/12 phải sửa S3 và S6.
>   - Gửi video thẳng từng file, chia theo ngày đăng. **KHÔNG nén zip** (người dùng yêu cầu).
>   - Điểm cắt đã sửa của đợt 01/12: `references/lich_42/cfg_giong_0112/`.
> - **Lịch đăng thực tế:** bắt đầu đúng giờ người dùng nói (01/12 15:00 → khung gần nhất 16:00). Khung 12:00 và 21:00 cho tiếng Việt, còn lại tiếng Anh. File: `references/lich_42/LichDang_tu_01-12.md`, `schedule_new.json`, caption sắp theo lịch `Caption_theo_lich_01-12.md`. Gửi trước các video của **hôm nay**, phần còn lại nén 1 file zip.
> - **Khi có file giọng** (tên theo mã, ví dụ `EN07.mp3`): `bash scripts/voice_to_video.sh EN07.mp3 …` sẽ cắt câu, kiểm tra từng câu rồi xuất `Final_<MÃ>.mp4`.
> - **Giờ đăng (VN):** 06:00 · 10:00 · 12:00 (bản tiếng Việt) · 16:00 · 19:30 (khung mạnh nhất) · 21:00 (bản tiếng Việt).
> **QUY TẮC CỐ ĐỊNH: CỨ MỖI 10 TẬP MỚI → LÀM LUÔN 1 VIDEO DÀI KHUNG NGANG 16:9.** Không cần người dùng nhắc. Sau khi xuất bản chuẩn 10 tập ngắn (đã có giọng), chạy `bash scripts/make_long.sh "<Tên bộ>" <OUT> <10 tập>`. Lệnh này tạo video và file chương. Sau đó làm **ảnh bìa kiểu E** (hộp quà bí mật) và **tiêu đề, mô tả có chương, hashtag, thẻ** theo `references/youtube_long_mau.md`. Giao cùng lúc với 10 tập.
> **TỪ 29/11/2026: ĐĂNG VIDEO DÀI KHUNG NGANG 16:9 (khoảng 5 phút) TRÊN YOUTUBE, KHÔNG ĐĂNG SHORTS NỮA.** Xem `references/VIDEO_DAI_KHUNG_NGANG.md`. Vẫn làm các tập ngắn theo quy trình mặc định, rồi ghép khoảng 10 tập thành một video ngang có chương và ảnh bìa 16:9.
> **LÀM TẬP MỚI → ĐỌC `references/QUY_TRINH_MAC_DINH.md` VÀ LÀM ĐÚNG THEO ĐÓ.**
> Khuôn tự động: chỉ viết `LINES` (câu + tag), góc máy và hiệu ứng theo chỉ số câu, cảnh vẽ bằng hàm có sẵn. Chạy `scripts/pipeline.sh build | preview | script | cut | final`. Mốc thời gian, âm thanh, lời thoại và spec tách câu đều tự sinh. Bảng kiểm tra có phủ vùng an toàn.
> Tập 22–31 (dài 45–52 giây) làm theo khuôn này, dùng làm mẫu.

Phong cách đã chốt: **2D phẳng tươi sáng** (flat vector, không viền, màu tươi).
Nhân vật chính: **Gà Con** (bản tiếng Anh: **Little Chick**).
**Từ 28/11/2026: CHỈ LÀM BẢN TIẾNG ANH** (người dùng yêu cầu, vì bản tiếng Anh viral hơn). Không làm bản tiếng Việt, lời thoại chỉ viết tiếng Anh. Các tập 1–11 cũ có 2 bản. Hai bản dùng chung hình và mốc thời gian, chỉ khác giọng đọc và chữ trên màn hình.

## Quy trình người dùng đã chốt (làm đúng thứ tự)
0. **Đưa ý tưởng để chọn TRƯỚC.** Mỗi tập mới, đưa 4–6 ý tưởng khác nhau. Mỗi ý gồm: tên tập (vi/en), chủ đề học, hook 2 giây đầu, diễn biến 1 câu, điểm vui ở kết. Xen kẽ các series: đếm số, thói quen, cảm xúc/cư xử, ru ngủ, theo mùa. **Chờ người dùng chọn rồi mới viết kịch bản và dựng video.** Không tự làm tập mới khi chưa được chọn ý tưởng.
1. **Kịch bản + lời thoại có tag cảm xúc** (ElevenLabs v3) cho cả 2 ngôn ngữ, kèm bảng mốc thời gian. Mẫu và lời thoại mọi tập ở `references/huong-dan-loi-thoai.md`.
   - **Viết liền thành MỘT ĐOẠN: hết câu thì chấm rồi viết luôn câu sau, KHÔNG xuống dòng** (xuống dòng tốn credit ElevenLabs). Hạn chế "…".
   - **Giọng luôn vui vẻ, tươi tắn, hợp em bé, không đọc bình bình.** Tag nên dùng: excited, cheerfully, delighted, playfully, giggles, laughs, joyful, happily, sweetly. Không dùng slowly, whispers, sad, softly.
   - Làm nhiều tập một lúc thì **gộp tất cả vào 1 đoạn cho mỗi ngôn ngữ** (English một đoạn, Tiếng Việt một đoạn). Câu chào đầu mỗi tập là mốc để tách tập khi ghép giọng.
   - Sửa lời thoại thì sửa luôn `EP.LANG.caps` cho chữ trên màn hình khớp, rồi chạy lại `mk_ep.py`.
   - Khi người dùng chọn nhiều ý tưởng một lúc, làm lần lượt từng tập: kịch bản, hình, kiểm tra khung, âm thanh, rồi xuất tất cả bản xem trước.
2. **Bản xem trước chất lượng thấp** (360×640, 15 fps) để tiết kiệm. Chỉ xuất bản chuẩn khi người dùng duyệt:
   `EP_FILE=epN.html DUR=<giây> node render.js vi out.mp4 music_sfx.wav preview`
3. Người dùng gửi **1 file giọng** (thường gồm cả bản tiếng Anh lẫn tiếng Việt, đọc liền). Tách câu, đặt vào mốc, nhép miệng, hạ nhạc dưới giọng. Xem mục "Ghép giọng".
4. Khi người dùng nhắn **"được rồi" / "xuất giúp"**, làm đủ cho cả 2 ngôn ngữ:
   - Xuất video chuẩn 1080×1920, 30 fps (bỏ chữ `preview`).
   - **KHÔNG làm ảnh bìa nữa** (người dùng đã bỏ). `thumb.js` vẫn còn nếu sau này cần.
   - Viết caption và hashtag cho **YouTube Shorts** và **TikTok** (mẫu ở `references/caption_mau_tap1.md`).

## Cấu trúc file
- `scripts/engine.js`: phần dùng chung. Gồm Gà Con `chick()`, táo, mặt trời có mặt, chim bay, gió (cỏ, hoa, lá bay, vệt gió), mây, đồi, intro 4 giây (logo bật từng chữ và nhãn tập), máy quay `cam()` theo bảng SHOTS, số to `bigNum()`, phụ đề, màn kết, nhép miệng `mouthAt()`.
- **Bạn bè dùng chung trong engine:** `duckStand(x,y,{s,flap,quack,eyes})`, `animal(k,talk,blink)` (0 mèo, 1 chó, 2 bò, 3 cừu; chỉ vẽ đầu, muốn có thân thì thêm ellipse), `frog(x,y,{puff,blink,jumpK})`. Bạn Dê ở tập 10.
- `chick(o)` nhận: `sy, jump, wl, wr` (cánh: wl dương / wr âm là giơ lên), `eyes` ('open'|'wow'|'happy'|'blink'|'sleep'|'sad'), `mouth` 0–1, `hat` (mũ Noel), `body` (đổi màu thân).
- `scripts/mk_ep.py`: ghép `epN_body.js` (chỉ phần JS của tập) với phần đầu HTML chung thành `epN_*.html`: `python3 mk_ep.py ep7_body.js ep7_ten.html`. Sửa tập thì **sửa file body rồi chạy lại mk_ep**.
- Các tập đã có (body và html trong `episodes/`):
  1. Đếm táo
  2. Đếm vịt (hồ nước)
  3. Ai trốn sau bụi cây (4 con vật ló tai, rồi bật lên lộ diện)
  4. Chia bánh (Gà Con và bạn Vịt, bánh bẻ đôi, vết cắn)
  5. Mưa rơi tí tách (ru ngủ: mưa, nấm, ếch, cầu vồng, ngủ)
  6. Noel (tuyết, cây thông nháy đèn, 3 hộp quà và đồ chơi, Gà Con đội mũ Noel)
  7. Vỗ tay: bài hát riêng của kênh, nhảy theo nhịp 110 BPM. Mỗi đoạn một động tác (vỗ tay, dậm chân, lắc lư, xoay tròn), chữ tượng thanh bật theo phách, bạn bè lần lượt vào nhảy.
  8. Ú òa: 3 chỗ trốn xếp thành hàng dưới (lá, khăn, chậu hoa), cuối tập Gà Con chơi ú òa với bé.
  9. Năm mới: nền đêm, đồng hồ có mặt, đếm ngược 3–2–1, pháo hoa, chữ "2027", mũ tiệc.
  10. Tết: năm Mùi 2027 có bạn Dê, hoa mai nở, đèn lồng, bánh chưng, đếm 3 bao lì xì, băng rôn chúc Tết.
  11. Bóng bay: thổi 5 quả bóng 5 màu (bóng có viền trắng để không lẫn vào thân vàng), đếm 1–5, cuối tập bóng nhấc Gà Con bay lên.
  12–21. **Chuỗi SEL tiếng Anh** ("Little Chick Learns to…"):
    - 12 Share the Ball (phần 2 của tập Chia bánh)
    - 13 Taking Turns (cầu trượt)
    - 14 Gentle Hands (tháp gỗ)
    - 15 Saying Sorry (tranh của Ếch bị ướt)
    - 16 Magic Words (xe đồ chơi chạy mất)
    - 17 When I Feel Angry (ngửi hoa, thổi nến)
    - 18 It's OK to Cry (kem rơi, được ôm)
    - 19 Be Kind (rủ Ếch chơi cùng)
    - 20 Screen Time Is Over (trong phòng có tablet, rồi ra ngoài chơi)
    - 21 Xin chào (dạy 1 câu tiếng Việt, có phiên âm)
  - Mỗi tập dài 41 giây, 9 câu thoại.
  - Dùng **SEL kit** trong engine: `meadow`, `selChick`, `fxTears`, `fxSteam`, `fxHearts`, `fxBulb`, `fxSparkle`, `fxQ`, `bigWord`, `confetti`, `waveWR`, `ballProp`, `towerProp`, `slideProp`, `iceCream`, `easel`, `mix`.
  - Âm thanh: `python3 audio_sel.py <số tập>` (danh sách sự kiện nằm trong file).
  22–31. **Khuôn tự động** (`setupEpisode`):
    - 22 Bye-Bye Mommy
    - 23 Leave the Park
    - 24 New Baby Duckie
    - 25 Scared of the Dark
    - 26 I Can Do It Myself
    - 27 Clean Up
    - 28 Use Your Words
    - 29 Feelings Faces
    - 30 Brave at the Doctor
    - 31 Cảm ơn
  - Lời thoại nằm ở `references/voice_ep22-31_en.md`.
- `episodes/epN_*.html`: mỗi tập chỉ khai báo `EP={INTRO,MAIN,END}`, `EP.LANG` (phụ đề vi/en, tên kênh, nhãn tập), `EP.SHOTS` và `EP.main(t)` (cảnh riêng). Tập mới thì **copy ep2 làm mẫu**. Bỏ `engine.js` cạnh file html.
- `scripts/render.js`: xuất MP4 bằng Playwright và ffmpeg. Tham số: `lang out.mp4 audio.wav [preview]`; biến môi trường `EP_FILE`, `DUR`. Tự nạp `voice/env_<lang>.json` nếu có để nhép miệng.
- `scripts/keys3.js`: chụp nhanh nhiều khung để kiểm tra (`node keys3.js ep.html vi 2,5.2,13 out`). Thời gian tính cả intro.
- `scripts/sfxlib.py`: nhạc marimba tự soạn (`music(T, seed_variant)`), hiệu ứng (thud, boing, pop, ting, rustle, whoosh, splash, bubbles, quack, step, chirp, applause), `intro_sfx`, `ambience` (chim và gió), `outro_sfx`. Mẫu dùng: `episodes/audio_ep2.py`.
- `scripts/voice_place.py` + `scripts/mix.sh`: ghép giọng (xem dưới).
- `scripts/transcribe.py`: nhận diện giọng có mốc từng chữ (faster-whisper).
- `scripts/thumb.js`: ảnh bìa 1080×1920: `node thumb.js epN.html vi out.png "ĐẾM SỐ" "1 2 3 4" "Cùng Gà Con 🐥"`. Bố cục ảnh bìa: tiêu đề và số ở 1/3 trên, nhân vật ở giữa, nhãn tên ở dưới (vùng an toàn của TikTok/Shorts).

## Hiệu quả kênh (số liệu người dùng báo, cập nhật 28/11/2026)
- Tập 4 **Chia bánh (bài học cư xử, SEL)** đạt khoảng 1.000 lượt xem. Các tập khác ít lượt xem.
- **Bản tiếng Anh viral hơn bản tiếng Việt.**
- Hướng ưu tiên:
  - Truyện ngắn dạy cư xử và cảm xúc (SEL) cho bé 1–3 tuổi, làm bản **tiếng Anh trước**.
  - Nhịp chậm, ít kích thích.
  - Giữ cặp nhân vật Gà Con và bạn Vịt.
  - Tên tập theo mẫu "Little Chick Learns to …".
- Ngách đang cân nhắc:
  - SEL kết hợp nhịp chậm.
  - Video song ngữ Anh–Việt cho trẻ gốc Việt ở nước ngoài.
  - Video giúp bé chuyển hoạt động ("hết giờ xem rồi").

## Số liệu YouTube Shorts (người dùng gửi, khoảng 29/11/2026, kênh @littlechickforbaby)
| Video | Lượt xem | Thích | Sau |
|---|---|---|---|
| Let's Share! (bánh, EN) | 970 | 7 | 17 giờ |
| I'm Sorry! (Ep15) | 904 | 6 | 3 giờ |
| Gentle Hands (Ep14) | 867 | 4 | 4 giờ |
| Me First! Taking Turns (Ep13) | 863 | 3 | 5 giờ |
| Share the Ball (Ep12) | 342 | 1 | 7 giờ |
| Noel (VI) | 96 | 0 | 9 giờ |
| Christmas (EN) | 11 | 0 | 8 giờ |
| Pitter Patter Rain (EN) | 2 | 0 | 13 giờ |

**Tỷ lệ xem trung bình (YouTube báo thấp hơn mức thường của kênh, mũi tên xuống):**
- Taking Turns: 39,7%
- I'm Sorry: 36,0%
- Gentle Hands: 28,7%

Video dài khoảng 41 giây, nghĩa là người xem rời đi sau khoảng 12–16 giây. 4 giây intro có logo cộng với câu mở chậm đang làm mất khán giả.

**Kết luận:**
- **Thắng:** truyện cư xử có XUNG ĐỘT giữa hai bạn rồi giải quyết. Tiêu đề mở bằng câu nói của bé ("I'm Sorry!", "Me First!", "Let's Share!").
- **Thua đậm:** ru ngủ, lễ Tết, đếm số.
- Share the Ball yếu hơn có thể vì trùng chủ đề với tập Chia bánh.
- **Hướng tiếp:** mỗi tập 1 xung đột thật của trẻ 1–3 tuổi giữa Gà Con và bạn. Tiêu đề là câu bé hay nói. Hạn chế tập theo mùa và ru ngủ.

## ĐỢT NHẮM NGƯỜI XEM MỸ (từ 07/12/2026) — làm theo cách này cho các tập mới
- **Chỉ tiếng Anh trên @littlechickforbaby**, giọng ElevenLabs **giọng Mỹ**, từ ngữ Mỹ (Mommy, potty, diaper, cocoa, mittens).
- **Đăng 3 video/ngày vào giờ Mỹ:** 06:30 VN (18:30 ET), 19:30 VN (07:30 ET), 21:30 VN (09:30 ET). Gợi ý tách bản tiếng Việt sang kênh riêng.
- **Chủ đề theo 3 mô-típ thắng:** an toàn ("STOP!"), bé nói "NO!" với việc hằng ngày, tranh giành với bạn hoặc em bé. Thêm cảm xúc lớn (sợ). Tránh chủ đề lịch sự nhẹ, ngày lễ, giờ ngủ, trẻ bị lạc.
- **Khung đầu (hook và ảnh bìa):** trong `STORYCFG` có `faces:[câu0,câu1,câu2,câu3]`, nhận các giá trị `shock`, `mad`, `scared`, `sad`, `open`.
  - Khi có `faces`, chữ đỏ hiện sẵn ở giây 0.
  - Cờ phụ: `runaway` (bé chạy trốn), `shiver` (run lạnh), `shot0` (góc máy đầu).
  - Đồ vật mới: scissors, pills, cocoa, diaper, coat, clipper, chair, rattle, fountain, vacuum.
  - Cảnh mới: `snow`.
- **Dữ liệu đợt US:** `references/dot_us/` (episodes_us.py, make_docs.py, lịch, caption, lời thoại, spec). Tập: `episodes/dot_us/`.
- **Phụ đề:** `python3 scripts/make_srt.py meta.json <MÃ>.srt` lấy đúng mốc chữ trên màn hình, kèm câu chào cuối. Giao kèm mỗi video và kèm `references/dot_us/HuongDan_PhuDe.md` (tải trên máy tính, tại studio.youtube.com → Subtitles → Upload file → With timing).
- **Ghép giọng:** `PLAN=plan_us bash scripts/voice_all_to_video.sh US.mp3 cut`, rồi `render`.
  - Đợt US: file giọng 265 giây, khớp 514/522 chữ, `fix_bounds` tự sửa 12 ranh giới, sửa tay 2 chỗ. Chỗ sửa tay là câu chào "See you soon" của tập trước dính sang tập sau, và đuôi chữ "paper" dính sang câu sau.
  - **LỖI NGƯỜI DÙNG BÁO (US02 "lỗi tiếng"):** đuôi chữ câu trước dính vào đầu câu sau ("-dy" của candy, "-ne" của medicine). `check_lines` không bắt được vì độ khớp vẫn cao.
    - **Luôn chạy `snap_silence.py`** (đã có trong `voice_all_to_video.sh`). Script dời mọi ranh giới, kể cả giữa 2 tập, vào khoảng lặng dưới −42 dB dài nhất.
    - Chỗ nào script báo "không thấy khoảng lặng" thì in năng lượng 40 ms rồi đặt tay vào chỗ thấp nhất.
    - Sau khi xuất, nhận diện lại `voice_<MÃ>/voice_en.wav` để nghe soát toàn bộ. Chữ lặp ở cuối đoạn im lặng là whisper tự bịa, không phải lỗi.
  - **Đổi tên file giọng người dùng gửi thành `US.mp3` trước khi chạy**, vì script lấy tên spec theo tên file.

## Số liệu đợt lịch 42 tập (người dùng gửi 07/12/2026)
- **Lượt xem phân hai cực:** mỗi Short hoặc được đẩy (200–1.300 lượt) hoặc kẹt dưới 15 lượt. Cùng chủ đề vẫn có thể trúng hoặc trượt ("All Mine!" 1,1 N, "That's Mine!" 10).
- **Nhóm trúng (≥ 900):**
  - Hot! Don't Touch (1,3 N, 13 like), Me First (slide và swing), No Biting, Let's Share, Gentle Hands, I'm Sorry, All Mine, No Bath, No Brushing.
  - Tiếng Việt: Nói thật (1 N), Đi bô (900).
  - **Ba mô-típ thắng:** (1) nguy hiểm, phải "STOP!", (2) bé từ chối việc hằng ngày ("No Bath!", "No Brushing!"), (3) tranh giành với bạn.
- **Khá (400–800):** Thunder 794, Bonk 464, It's OK to Cry 442, Don't Go Mommy 439, Oops 433, New Baby 398 (mới 5 giờ).
- **Trượt:** phép lịch sự hoặc kỹ năng mềm (Excuse Me, Too Loud, Magic Words, Wait Nicely, Good Sport, Special Teddy), Christmas, No Bed, Pitter Patter, cùng nhiều bản tiếng Việt chỉ 1–8 lượt.
- **Người xem:**
  - Việt Nam 65%, Philippines 10,5%, Mỹ chỉ 1,5%.
  - Tuổi 25–44 chiếm 84% (ba mẹ), nữ 58%.
  - Thiết bị: điện thoại 48%, **máy tính 36%, TV 9%** (đáng làm video dài).
  - 99% thời gian xem đến từ người chưa đăng ký.
- **Ảnh bìa và khung đầu (phân tích 07/12):** tập trúng và tập trượt có khung đầu giống hệt nhau (chữ đỏ to, 2 nhân vật đứng giữa), nên ảnh bìa KHÔNG phải nguyên nhân chênh lệch. Ảnh bìa YouTube tự chọn thường lấy khung giữa video, lộ chữ xanh "cách giải quyết" và làm lộ kết thúc.
  - **Điểm yếu cần sửa:**
    - Gà Con luôn cười, mặt không khớp với xung đột.
    - Đồ vật gây chuyện (nồi, bồn tắm) nhỏ hoặc bị che.
    - Mọi tập cùng một bố cục.
  - **Hướng sửa:**
    - Giây 0: mặt cảm xúc (hoảng, giận, mếu) khớp với chữ.
    - Đồ vật to, đặt ở chính giữa.
    - Khi đăng, chọn khung giây 0 làm ảnh bìa.
- **Mục tiêu người dùng:** tăng người xem ở Mỹ (doanh thu cao hơn) và đạt 1.000 người đăng ký.
- **Hướng đi:**
  - Tách tiếng Việt sang kênh riêng.
  - Kênh này chỉ tiếng Anh giọng Mỹ, đăng 3 video/ngày vào giờ Mỹ (06:30, 19:30, 21:30 giờ VN).
  - Làm phần 2 của các tập trúng, theo 3 mô-típ thắng.
  - Mỗi tuần 1 video dài tổng hợp các tập trúng.
  - Đặt ngôn ngữ video là English và tải phụ đề SRT tiếng Anh.

## Bộ màu và chữ (giữ cố định)
| Thành phần | Màu |
|---|---|
| Gà Con | `#FFCC33` |
| Cánh | `#FFB81C` |
| Mỏ, chân | `#FF8C2B` |
| Má | `#FF8FA8` |
| Mắt, chữ | `#2E2A3B` / `#1D3557` |
| Trời | `#9EDCFF` → `#E6F7FF` |
| Cỏ | `#7CCB5E` |
| Táo, màu nhấn | `#F2545B` |
| Lá | `#3FAE5A` |
| Số đếm | `#FF8C2B`, viền trắng |

Font: **Baloo 2** (800/700), có đủ dấu tiếng Việt.
Vịt con (tập 2): thân `#FFE27A`, mỗi con có túm lông màu riêng (đỏ, xanh dương, xanh lá, tím) để bé phân biệt khi đếm.

## Nguyên tắc nội dung cho bé 1–3 tuổi
- Mở bằng một hook 2 giây đầu (vật rơi trúng đầu, nước bắn…), sau đó **1 tình huống, 1 kết thúc**.
- Nhịp chậm: mỗi số có câu giới thiệu ("Hai chú vịt con!") rồi câu đếm lẻ ("Hai!"). Gà Con giơ cánh, **dừng 1 nhịp** cho bé nói theo.
- Có đoạn **"Cùng đếm nào"**: mỗi số cách nhau 1,5–2 giây. Vật được đếm phóng to, có số nhỏ trên đầu, kèm số to trên màn hình.
- Kết thúc: ăn mừng (pháo giấy, vỗ tay), vẫy tay "Bye bye", rồi màn kết "Hẹn gặp lại bé nhé!".
- Mỗi tập đếm thêm 1 so với tập trước: tập 1 đếm 3 (táo), tập 2 đếm 4 (vịt), tập 3 nên đếm 5.

## Góc máy (EP.SHOTS)
Mỗi dòng là `[bắt đầu, kết thúc, zoom0, cx0, cy0, zoom1, cx1, cy1]`, trong một cảnh máy đẩy chậm từ trạng thái 0 sang 1, giữa các cảnh là cắt.
- Thế giới rộng 180×320 đơn vị. Toàn ≈ 1.0–1.25, trung ≈ 1.4–1.6, cận ≈ 1.7–1.95.
- **Bài học:**
  - Đừng zoom quá 2.0, mặt nhân vật sẽ bị cắt.
  - Nhân vật chính phải cách mép thế giới ít nhất 50 đơn vị, nếu không máy quay sẽ luôn cắt nửa người (`cam()` kẹp tâm trong biên).
  - Cảnh toàn lúc "Cùng đếm nào" phải thấy cả nhân vật lẫn mọi vật được đếm (zoom ≈ 1.05).
  - Cảnh trời quá trống thì hạ `cy` xuống khoảng 245–275.
- Luôn kiểm tra bằng `keys3.js` (ghép bảng khung bằng ffmpeg hstack) trước khi xuất.

## Bài học khi dựng cảnh (tập 3–6)
- **Hai nhân vật cùng khung** (ví dụ Gà Con và Vịt): cảnh hai người dùng zoom ≈ 1.05–1.15. Thế giới chỉ rộng 180 đơn vị, zoom cao sẽ cắt người đứng gần mép.
- **Vật ló ra sau bụi cây:** lúc gợi ý cho ló tai; lúc lộ diện cho bật lên cao hẳn (y ≈ 192, scale 1.35). Nếu không, bụi cây sẽ che gần hết.
- **Hàng nhân vật phía dưới:** để ở y ≤ 292, nếu thấp hơn sẽ bị cắt ở mép khung.
- **Vết cắn hoặc khoét lỗ:** dùng `<mask>` (trắng là giữ, đen là bỏ). Không dùng `mix-blend-mode`, vì nó vẽ ra chấm đen.
- **Cảnh riêng (mưa, tuyết, đêm):** tự vẽ nền trong `EP.main` thay cho `sky()`. Có thể phủ một lớp màu lên `sky()` rồi giảm dần độ đậm khi trời quang.
- **Màu nền màn kết:** đổi một lần trong main: `document.getElementById('end').style.background=...`.
- **Câu thoại của nhân vật phụ:** khai báo khoảng thời gian (ví dụ `SP=[[24.2,27.6]]`) rồi dùng `mouthAt` cho mỏ nhân vật đó thay vì Gà Con.
- **Tập ru ngủ:** nhạc `bpm=72`, giảm nhạc (`T.mus*=0.75`, `mus_gain=0.28`), ít cắt cảnh, máy đẩy chậm, cuối video tối dần, không có pháo giấy.
- **Âm thanh mới trong sfxlib:** `rain_bed`, `drip`, `ribbit`, `crack`, `munch`, `bells`, `sleigh` (chuông Noel theo nhịp), `quack`, `splash`, `bubbles`, `step`, `clap`, `tick`, `boom`, `crackle` (pháo hoa), `deflate` (bóng xì hơi), `inflate`, `gong`.
- **Bài hát theo nhịp:** `BEAT=60/110`. Pha phách = `((t+INTRO)/BEAT)%1` vì nhạc bắt đầu ở giây 0 của video. Động tác và tiếng hiệu ứng đặt đúng các phách.
- **Vật cùng màu với Gà Con** (bóng vàng, vịt vàng) cần viền trắng hoặc đổi tông, và phải vẽ sau Gà Con nếu nằm trước người.

## VÙNG AN TOÀN SHORTS/TIKTOK (bắt buộc, rút ra từ ảnh chụp người dùng đăng thật)
Khung 720×1280 (ảnh xuất 1080×1920) có các vùng bị giao diện che:
- **Trên 0–220px:** thanh trạng thái, nút Quay lại, Tìm kiếm. Phụ đề cũ ở 64px bị che.
- **Dưới 950–1280px:** tên kênh, tiêu đề, nút "Chia sẻ video".
- **Phải 625–720px:** cột nút Thích, Bình luận, Lưu, Chia sẻ.

Engine đã tự xử lý:
- Phụ đề đặt ở top 236px, rộng tối đa 470px, cỡ chữ 46px.
- Logo intro đặt ở 260px, nhãn tập ở 450px.
- `bigWord` tự co cỡ chữ cho rộng không quá khoảng 120 đơn vị.
- `EP.SHIFT=26`: **mọi tập mới phải đặt** để nâng cả cảnh lên khỏi dải dưới. Đồi đã kéo dài xuống 440 nên không lộ khoảng trống.

Khi dựng cảnh:
- Đạo cụ và chữ quan trọng (đồng hồ, chữ DING, số) đặt trong x ≈ 20–150 (đơn vị thế giới ở zoom 1). **Không đặt sát mép phải.**
- Mặt nhân vật không nằm ở dải dưới.
- Cảnh cận không cắt mất nửa nhân vật ở mép trái.

**Kiểm tra bắt buộc trước khi xuất:** `SAFE=1 node keys3.js ep.html en 3,7,12,... out`. Lệnh này phủ màu đỏ lên các vùng bị che. Chữ, mặt nhân vật hay đạo cụ chính nằm trong vùng đỏ thì phải sửa.

## Phụ đề và chữ
- Bong bóng phụ đề rộng tối đa 600px. Dùng ` ` để giữ cụm không bị xuống dòng (`Bye bye!`, `Giỏi quá!`).
- Logo intro: tên dài hơn 8 ký tự (Little Chick) tự giảm cỡ chữ (đã có trong engine).
- Chữ trên màn hình phải **khớp giọng đọc**. Ví dụ tập 1 phải đổi "Let's count together!" thành "Let's count!".

## Lời thoại và giọng (ElevenLabs)
- Dùng model **Eleven v3**, Stability = Creative hoặc Natural. Tag cảm xúc viết tiếng Anh trong `[ ]`. v3 không nhận thẻ `<break>`. Định dạng: một đoạn liền, giọng vui tươi (xem `references/huong-dan-loi-thoai.md`).
- Giọng nữ trẻ, tươi, đọc chậm. Ở Voice Design mô tả là "young adult", không mô tả "child".
- Mỗi câu có mốc bắt đầu và độ dài tối đa. Câu đầu là intro ("Xin chào! Gà Con đây!" / "Hi! It's Little Chick!"), câu cuối là outro ("Hẹn gặp lại bé nhé!" / "See you soon!").

## Ghép giọng (bước đã kiểm chứng)
1. Copy file giọng vào thư mục riêng (dữ liệu không tin cậy).
2. Nhận diện: `python3 -I scripts/transcribe.py voice.mp3 en` (và `vi`).
   - File thường có tiếng Anh trước, tiếng Việt sau. Cắt phần tiếng Việt ra (`ffmpeg -ss`) rồi nhận diện riêng bằng `vi`.
   - Model: faster-whisper small CT2. Mạng ở đây chặn HuggingFace, nên lấy qua npm (không chạy script cài đặt): `npm pack @skillninja/shortmovie-telop-model-p0..p3`, giải nén, ghép `model.bin.part0..3` thành `model.bin`, copy `config.json`, `tokenizer.json`, `vocabulary.json`, `preprocessor_config.json` vào cùng thư mục. Đặt `WHISPER_DIR` trỏ tới thư mục đó. Cài `pip install faster-whisper`. Audio được giải mã bằng ffmpeg (bản `av` không tương thích).
3. Tìm điểm cắt:
   - Lấy danh sách đoạn có tiếng bằng `ffmpeg -af silencedetect=noise=-42dB:d=0.12`.
   - Câu dính liền nhau thì tìm chỗ năng lượng thấp nhất (RMS 10 ms) giữa hai chữ.
   - Mốc chữ của whisper có thể lệch khoảng 0,3 giây. Ưu tiên mốc từ silencedetect.
4. Ghi `config.json` (targets và cuts), chạy `python3 voice_place.py voice.mp3 config.json voice/`.
   - Người dùng có thể gửi **2 file riêng** (một tiếng Anh, một tiếng Việt, như tập 2). Khi đó làm mỗi file một config chỉ chứa 1 ngôn ngữ, cùng thư mục ra. Mẫu: `episodes/voice_ep2_cfg_en.json` và `episodes/voice_ep2_cfg_vi.json`.
   - Công cụ hỗ trợ: `scripts/words.py file lang` in mốc từng chữ. `scripts/dips.py file 14.0:14.3 ...` tìm chỗ năng lượng thấp nhất trong mỗi khoảng.
   - Nhớ giữ đuôi phụ âm ("ducks" có âm "s" kéo dài khoảng 0,15 giây sau chỗ lặng ngắn). Cắt sớm sẽ làm chữ "s" dính sang câu sau.
   - Xuất với `ENV_DIR=<thư mục voice>` để render.js tìm `env_<lang>.json`.
5. **Kiểm tra lại** bằng cách nhận diện `voice/voice_<lang>.wav`. Đủ câu, đúng thứ tự, không chữ nào bị dính sang câu khác thì mới đi tiếp.
6. `bash mix.sh music_sfx.wav voice/voice_vi.wav mix_vi.wav`. Kiểm tra bằng `volumedetect`: đoạn có giọng phải to hơn đoạn chỉ có nhạc khoảng 9 dB.
7. Xuất video với `mix_<lang>.wav`. `voice/env_<lang>.json` sẽ tự làm mỏ nhép theo giọng.
   - Mỏ mở thấy rõ miệng và lưỡi: đã vẽ lại trong `chick()`. Đừng dùng lại kiểu tam giác chồng lên mỏ của bản đầu, vì gần như không nhìn thấy.

## Ghép giọng nhiều tập đọc liền (cách nhanh, đã kiểm chứng ở tập 3–6)
1. Viết `spec_<lang>.json`: danh sách tập, mỗi tập có `name`, `dur`, `targets` và `words` (số chữ whisper của từng câu).
   - Chạy `auto_cuts.py` một lần. Nếu tổng số chữ lệch, script in toàn bộ danh sách chữ kèm chỉ số để sửa `words`.
   - Whisper hay tách "Bye-bye", "Uh-oh", "Pitter-patter" thành 2 chữ, và tiếng Việt "Giáng sinh" có thể ra 3 chữ.
2. `python3 -I scripts/auto_cuts.py voice.mp3 en spec_en.json out/cfg_en` sẽ tạo `cfg_en_<tập>.json`. Ranh giới câu là khoảng lặng dài nhất gần mốc whisper.
3. **Bắt buộc kiểm tra TỪNG CÂU**: `python3 -I scripts/verify_cuts.py voice.mp3 en cfg_en_ep3.json ...`. Script cắt từng câu ra rồi nhận diện riêng.
   - Đừng kiểm tra bằng track đã ghép, vì whisper gộp các câu gần nhau nên khó thấy lỗi.
4. Sửa các câu dính chữ bằng tay:
   - In năng lượng 30 ms quanh chỗ lỗi, chọn chỗ thấp nhất giữa hai chữ, sửa `cuts` trong cfg (cuối câu trước = t−0.03, đầu câu sau = t+0.03), rồi kiểm tra lại.
   - **Bài học:**
     - Tiếng Anh đọc nhanh, whisper trôi mốc 0,3–0,6 giây.
     - Phụ âm tắc ("Pup|py", "Le|t's") tạo khoảng lặng giả giữa một chữ, đừng cắt ở đó.
     - Âm cuối kéo dài ("sleepy", "nhỉ") thường dính sang câu sau.
     - Câu một âm tiết ("Một", "Hai", "Ba") bị nhận diện sai chữ là bình thường. Chỉ cần độ dài hợp lý.
5. `voice_place.py` cho từng cfg, rồi `mix.sh`, rồi xuất với `ENV_DIR=voice_<tập>`.
   - Điểm cắt tập 3–6 nằm trong `episodes/voice_ep3-6/`.

## Ghép giọng tập 12–21 (bài học)
- File giọng 245 giây, 487 chữ, 10 tập × 11 câu. Điểm cắt nằm trong `episodes/voice_ep12-21/`.
- **Câu đọc dài hơn chỗ trống:** `voice_place.py` tự lùi câu sau (cách 0,12 giây) và in ra "lùi …s". Lần này có 9 câu bị lùi, tối đa 0,86 giây, chấp nhận được.
  - Nếu lùi quá 1,5 giây hoặc có CẢNH BÁO vượt thời lượng, kéo dài khoảng giữa các câu trong `EP.LANG.caps` và `SHOTS` rồi xuất lại.
- **Lỗi hay gặp khi đọc liền:**
  - Chữ cuối câu bị tách sang câu sau ("Hey me | first").
  - Chữ đầu câu bị dính vào câu trước ("three blocks A | big tower").
  - Đuôi kéo dài lọt sang câu sau ("Duck|ie").
  - Đều sửa bằng cách in năng lượng 40 ms kèm mốc chữ whisper, rồi chọn chỗ lặng thật.
- Khi người dùng nói "làm xong thì xuất luôn": ghép giọng, kiểm tra từng câu, rồi **xuất thẳng bản chuẩn** kèm caption, không cần gửi bản xem trước.

## Giới hạn môi trường đã biết
- Mạng chặn dịch vụ đọc giọng (speech.platform.bing.com) và HuggingFace, nên không tự tạo giọng được. Người dùng tạo giọng bằng ElevenLabs.
- Canva: model video mặc định cần gói trả phí. H3 Max thì dùng được.
- Hình 3D kiểu Pixar không làm được bằng code. Hướng khả thi là AI (Midjourney/Kling/Hailuo), và không sao chép nhân vật hay phong cách của kênh khác (ví dụ LiaChaCha).
- File trong scratchpad là tạm. Nhắc người dùng tải video về.

## Đăng bài
- YouTube: bật Made for Kids, danh mục Giáo dục, tiêu đề có `#shorts`, 5–6 hashtag.
- TikTok: caption viết cho ba mẹ đọc, 4–5 hashtag (có `#xuhuong` cho bản tiếng Việt).
- Hai ngôn ngữ đăng ở 2 kênh riêng.
