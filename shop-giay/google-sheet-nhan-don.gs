/**
 * (Tuỳ chọn) Nhận đơn hàng từ web vào Google Sheet.
 * 1. Tạo Google Sheet mới → Tiện ích mở rộng → Apps Script → dán toàn bộ file này.
 * 2. Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web
 *    - Thực thi với tư cách: Tôi   - Người có quyền truy cập: Bất kỳ ai
 * 3. Copy URL ứng dụng web → dán vào orderEndpoint trong products.js
 */
function doPost(e) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Thời gian','Mã đơn','Họ tên','SĐT','Địa chỉ','Ghi chú','Hình thức','Sản phẩm','Tiền giày','Ship','Tổng','Cọc','Thu COD','Trạng thái']);
  }
  var p = e.parameter;
  sh.appendRow([new Date(), p.code, p.name, "'" + p.phone, p.address, p.note, p.pay, p.items,
    +p.subtotal, +p.ship, +p.total, +p.deposit, +p.cod, 'Mới']);
  return ContentService.createTextOutput('ok');
}
