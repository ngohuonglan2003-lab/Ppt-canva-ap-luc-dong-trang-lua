# Xả Giày Giá Rẻ — ghi chú cho Claude

Chủ shop không rành kỹ thuật: luôn trả lời **tiếng Việt**, ngắn gọn, hướng dẫn từng bước.

## Quy tắc cố định của chủ shop
- **Ảnh chủ shop gửi để đưa lên web (ảnh giày, ảnh chi tiết, feedback…): LUÔN nén trước khi commit.**
  Chạy `python3 scripts/nen_anh.py <file hoặc thư mục>` (mặc định: cạnh dài ≤ 800px, JPEG q72 progressive,
  xoay đúng chiều, xoá EXIF/GPS; PNG/HEIC/WebP đổi sang .jpg). Báo lại chủ shop dung lượng trước → sau.
  Ảnh chụp màn hình gửi để hỏi/báo lỗi thì không cần nén, không commit.
  Chỉ nén file .jpg (`shop-giay/img/*.jpg`), KHÔNG chạy lên cả thư mục có ảnh PNG như mã QR `zalo-nhom-qr.png` (script đổi PNG sang JPG sẽ làm hỏng QR).
- Liên hệ shop trên web CTV: chỉ nút **Zalo Nhân** / **Zalo Lan**, không hiện số điện thoại, không nút gọi.

## Cấu trúc
- `shop-giay/` — web khách lẻ (GitHub Pages: https://ngohuonglan2003-lab.github.io/xagiaygiare/shop-giay/)
- `ctv/` — web cộng tác viên (…/xagiaygiare/ctv/), Apps Script `ctv/google-sheet-ctv.gs`
  (Sheet "Đơn CTV - Xả Giày Giá Rẻ" id 13D3tMxWj9eLlGL78rQXivzSMQzwlHe_5UrSil-_KoX8)
- Sheet "Kho giày" (dùng chung 2 web) id 1QqG1nJ4uhhmGLW5oNXd3A4Yu8Z3kk_YIwZZSksHPU_s
- GitHub Pages phục vụ nhánh `claude/optimistic-franklin-7vw7bp`.
- Sửa Apps Script xong: gửi file cho chủ shop, nhắc dán đè → Triển khai → Quản lý bản triển khai → ✏️ → Phiên bản mới
  (không "Triển khai mới" để giữ link /exec). Công thức Sheet dùng dấu `;` (locale VN).
