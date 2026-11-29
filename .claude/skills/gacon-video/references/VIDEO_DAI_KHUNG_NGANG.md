# Video dài khung ngang 16:9 (YouTube thường, khoảng 5 phút)

Người dùng chuyển sang đăng **video dài khung ngang** thay cho Shorts, từ 29/11/2026.

## Cách làm (ghép từ các tập ngắn đã có giọng)
1. **Chế độ khung ngang:** `LAND=1` cho render.js và keys3.js. Engine `setLand()` làm các việc sau:
   - Đặt khung 1280×720, viewBox 320×180.
   - Bọc khung dọc bằng `translate(160 82) scale(0.74) translate(-90 -174)`.
   - Đặt `EP.SHIFT=0`.
   - Phụ đề xuống đáy giữa khung, huy hiệu kênh ở góc trái trên.
   - Nền (trời, đồi, phòng) đã kéo rộng từ x −320 đến 500 nên hai bên không lộ khoảng trống.
2. **Màn mở đầu:**
   - `scripts/title_body.js`: sửa `ep` thành tên bộ video, chạy `mk_ep.py`.
   - Âm thanh: `Track(5.6)` + `music` + `intro_sfx`.
   - Xuất 5,6 giây.
3. **Từng tập:** `LAND=1 ENV_DIR=voice_epN EP_FILE=... DUR=<dur> node render.js en long_XX_N.mp4 mix_epN_en.wav`.
4. **Ghép:**
   - Dùng ffmpeg concat filter, mã hóa lại (crf 20, 30 fps, aac 160k).
   - Cắt bỏ 0,9 giây cuối của mỗi tập trừ tập cuối, để màn kết không lặp lại 10 lần.
   - Ghi lại mốc bắt đầu từng tập để làm chương.
5. **Ảnh bìa 16:9:** `node thumb_land.js ep.html <t không có chữ to> out.png "Be Kind!" "10 Toddler Stories"`. Video dài **cần ảnh bìa** (khác với Shorts).
6. **Mô tả:** có chương (0:00 Intro, …). Mẫu: `references/youtube_long_mau.md`.

**Kiểm tra:** `LAND=1 node keys3.js ep.html en 1.2,9,24 out` rồi xem lại. Phụ đề không được che mặt nhân vật.

## Ảnh bìa gây tò mò (người dùng muốn "tò mò, lý thú hơn")
- **Chụp cận cảnh XUNG ĐỘT**, không chụp cảnh bình thường: `node thumb_shot.js ep.html <t> <zoom 1.5–2> <fx> <fy> out.png`.
- Ghép chữ và hình vẽ bằng `scripts/thumb_long/compose.html` + `shoot.js` (đặt các ảnh nền a.png, b.png, c2.png cạnh file). Làm 3 kiểu:
  - **A. Câu hỏi:** "WHO GETS IT?" cùng mũi tên và vòng tròn đỏ chỉ vào đồ vật đang bị giành.
  - **B. Sắp có chuyện:** "OUCH!" + "Will he BITE?! 😱", khoanh tròn nhân vật gây chuyện.
  - **C. Trước và sau:** "MINE!" rồi "HUG! 💛", kèm câu "How did they fix it?".
- **Quy tắc:**
  - Tối đa khoảng 3 từ chữ to.
  - Mặt nhân vật thật to và biểu cảm mạnh.
  - Có mũi tên hoặc vòng tròn đỏ.
  - Huy hiệu kênh ở góc.
- **Tiêu đề khớp với ảnh bìa** và mở bằng câu hỏi hoặc câu bé hay nói. Mô tả mở bằng tình huống "Uh-oh…", chương đặt tên theo xung đột, có câu gợi ý ba mẹ hỏi bé.
- Khuyên người dùng dùng tính năng **"Thử nghiệm và so sánh"** của YouTube để thử cả 3 ảnh bìa.

### Người dùng thích kiểu C (trước và sau). Ưu tiên các biến thể gây tò mò hơn (`thumb_long/compose2.html` + `shoot2.js`):
- **D. Che kết quả:** bên trái là xung đột ("MINE!"), bên phải là cảnh kết bị làm mờ, phủ dấu "?" khổng lồ và chữ "then…", dưới có "What happened?! 😲".
- **E. Ba bước có hộp bí mật:** "MINE!" → hộp quà "?" kèm chữ "The secret?" → "HUG!".
- **F. Hai cực cảm xúc:** "OUCH! 😱" rồi "BEST FRIENDS 🥰", ở giữa phía dưới có huy hiệu "HOW?!" (không che mặt nhân vật).

### ✅ NGƯỜI DÙNG ĐÃ CHỌN KIỂU E (29/11/2026). Mặc định cho mọi video dài:
- **Bố cục ba bước:** bên trái là xung đột ("MINE!", mặt giận), giữa là **hộp quà bí mật "?"** kèm chữ "The secret?", bên phải là kết thúc vui ("HUG!").
- **Tiêu đề đi kèm:** mẫu "The Secret to Stop "MINE!" 🎁 | 10 Little Chick Stories". Đổi chữ theo xung đột chính của bộ video.
- **Cách làm:**
  - Dùng `thumb_shot.js` chụp cận cảnh xung đột (a.png) và cảnh làm hòa (c2.png).
  - Sửa chữ trong khối `#E` của `thumb_long/compose2.html`.
  - Chạy `shoot2.js`, rồi dùng file `Thumb_E.png`.
