/**
 * Nhận đơn hàng từ web vào Google Sheet "Đơn hàng - Xả Giày Giá Rẻ", mỗi đôi 1 dòng, có ảnh giày.
 * CÀI ĐẶT (làm 1 lần, ~3 phút):
 * 1. Mở Google Sheet → Tiện ích mở rộng → Apps Script → xoá hết code cũ → dán toàn bộ file này → bấm Lưu.
 * 2. Bấm Triển khai → Tùy chọn triển khai mới → bánh răng chọn "Ứng dụng web"
 *    - Thực thi với tư cách: Tôi      - Người có quyền truy cập: Bất kỳ ai
 *    → Triển khai → Cấp quyền (chọn tài khoản → Nâng cao → Đi tới... → Cho phép).
 * 3. Copy "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec)
 *    → dán vào orderEndpoint trong products.js.
 */
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName('Đơn hàng') || ss.getSheets()[0];
    var p = e.parameter, items = [];
    try { items = JSON.parse(p.items || '[]'); } catch (err) { items = [{ name: p.items }]; }
    if (!items.length) items = [{ name: '(trống)' }];
    var now = new Date();
    items.forEach(function (it, i) {
      var first = i === 0;
      var img = it.img ? '=IMAGE("' + String(it.img).replace(/"/g, '') + '")' : '';
      sh.appendRow([
        now, p.code, img, it.name || '', it.brand || '', it.size || '', it.qty || '',
        p.name, "'" + p.phone, p.address, p.note, p.pay,
        first ? +p.subtotal : '', first ? +p.ship : '', first ? +p.total : '',
        first ? +p.deposit : '', first ? +p.cod : '', first ? 'Mới' : ''
      ]);
      sh.setRowHeight(sh.getLastRow(), 120);
    });
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput('ok');
}

/** Khách tra cứu đơn bằng SĐT (chỉ trả mã đơn, ngày, mẫu giày, tổng tiền, trạng thái, không trả địa chỉ). */
function doGet(e) {
  var ph = String((e.parameter || {}).phone || '').replace(/\D/g, '').slice(-9);
  var out = { orders: [] };
  if (ph.length === 9) {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Đơn hàng');
    var v = sh.getDataRange().getValues(), map = {};
    for (var i = 1; i < v.length; i++) {
      var r = v[i], code = String(r[1]);
      if (String(r[8]).replace(/\D/g, '').slice(-9) !== ph || !code) continue;
      if (!map[code]) { map[code] = { code: code, time: r[0], items: '', total: 0, status: '' }; out.orders.push(map[code]); }
      var o = map[code];
      o.items += (o.items ? '\n' : '') + '- ' + r[3] + ' | size ' + r[5] + ' | SL ' + r[6];
      if (r[14]) o.total = r[14];
      if (r[17]) o.status = r[17];
    }
    out.orders.reverse();
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/** Chạy thử: chọn hàm testDon ở thanh trên → Chạy. Sẽ thêm 1 đơn thử vào Sheet. */
function testDon() {
  doPost({ parameter: {
    code: 'DHTEST', name: 'Khách thử', phone: '0900000000', address: 'Hà Nội', note: '', pay: 'Đã cọc',
    items: JSON.stringify([{ name: 'Nike AF1 đen vệt vàng', brand: 'Nike', size: 37, qty: 1,
      img: 'https://raw.githubusercontent.com/ngohuonglan2003-lab/Ppt-canva-ap-luc-dong-trang-lua/claude/optimistic-franklin-7vw7bp/shop-giay/img/nike-af1-vang.jpg' }]),
    subtotal: 99000, ship: 30000, total: 129000, deposit: 30000, cod: 99000 } });
}
