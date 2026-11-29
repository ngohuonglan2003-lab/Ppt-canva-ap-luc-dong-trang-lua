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
