# Web bán giày — Xả Giày Giá Rẻ

Web tĩnh 1 trang (không cần server): xem mẫu, lọc theo **hãng / size / giá**, **sắp xếp** (mới nhất, giá tăng/giảm, tên, hãng), giỏ hàng, form **họ tên – SĐT – địa chỉ**, QR chuyển **cọc 30K/đôi** (BIDV, tự điền số tiền + nội dung), ship COD GHTK **30K đồng giá**.

## Sửa nhanh
Tất cả nằm trong `products.js`:
- `SHOP.contact.zalo` — SĐT Zalo của bạn → hiện nút Zalo nổi + nút "Gửi qua Zalo" sau khi đặt.
- `SHOP.contact.messenger` — link m.me/... (tuỳ chọn), `phone` — số gọi.
- `PRODUCTS` — mỗi dòng 1 mẫu: tên, hãng, giá (đồng), danh sách size, ảnh (`img/...jpg`), nhãn, ngày lên mẫu.
  Hãng mới tự hiện thành nút lọc. Ảnh mới: bỏ vào thư mục `img/`.

## Nhận đơn
- Mặc định: khách bấm đặt → đơn được copy sẵn → khách gửi cho bạn qua Zalo/Messenger kèm ảnh chuyển khoản.
- Muốn đơn tự vào Google Sheet: làm theo `google-sheet-nhan-don.gs`, dán URL vào `SHOP.orderEndpoint`.

## Đưa lên mạng (miễn phí)
- GitHub Pages: Settings → Pages → chọn nhánh → link dạng `https://<tên>.github.io/<repo>/shop-giay/`
- Hoặc kéo thả thư mục `shop-giay` vào https://app.netlify.com/drop
