# Web Cộng tác viên (CTV) — Xả Giày Giá Rẻ

Web riêng cho CTV, tách hẳn web khách lẻ (`shop-giay/`). Link: https://ngohuonglan2003-lab.github.io/xagiaygiare/ctv/

| File | Dùng để |
|---|---|
| `index.html` | Web CTV: đăng ký / đăng nhập (mã CTV + SĐT), kho hàng (giá gốc CTV, số lượng từng size), đặt đơn (COD hoặc khách CK full cho shop), Đơn của tôi (trạng thái GHTK, lãi) |
| `config.js` | **Dán link Apps Script vào `apiUrl`**, STK shop, Zalo shop |
| `don.html` | Ảnh đơn gửi người đóng giày (mở từ cột "📷" trong Sheet Đơn CTV) |
| `google-sheet-ctv.gs` | Apps Script dán vào Sheet "Đơn CTV - Xả Giày Giá Rẻ" |
| `data/` | Danh mục địa chỉ tỉnh / phường mới + cũ |

## Dữ liệu
- **Kho giày** (dùng chung): 3 cột mới ở cuối — `Giá CTV`, `Số lượng CTV (size:SL)` (vd `38:1, 40:2`), `Hiện web CTV` (Có/Không/trống).
- **Sheet "Đơn CTV - Xả Giày Giá Rẻ"**: tab `CTV` (danh sách CTV), `Đơn CTV`, `Cài đặt GHTK` (để trống token/địa chỉ = dùng của sổ đơn khách lẻ), `Hướng dẫn`.

## Lãi
`Lãi = Thu của khách − Giá gốc − 30.000` (tick Freeship → không trừ 30.000). Chỉ đơn **Giao thành công** mới vào cột "Lãi tính". Trả lãi xong tick "Đã trả lãi".

## Cài Apps Script
1. Mở Sheet "Đơn CTV - Xả Giày Giá Rẻ" → Tiện ích mở rộng → Apps Script → dán `google-sheet-ctv.gs` → Lưu.
2. Tải lại Sheet → menu **🤝 CTV** → 1. Cài đặt lần đầu → 3. Kiểm tra kết nối GHTK → 4. Bật tự động.
3. Triển khai → Triển khai mới → Ứng dụng web · Thực thi: Tôi · Ai có quyền truy cập: Bất kỳ ai → copy link `/exec` → dán vào `apiUrl` trong `config.js`.
4. Sửa code sau này: Quản lý bản triển khai → ✏️ → Phiên bản mới (giữ nguyên link).
