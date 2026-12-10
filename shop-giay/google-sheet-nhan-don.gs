/**
 * SỔ ĐƠN HÀNG + TỰ ĐỘNG GỬI ĐƠN SANG GIAO HÀNG TIẾT KIỆM (GHTK)
 * ------------------------------------------------------------------
 * Luồng làm việc:
 *   1. Khách đặt trên web → đơn tự vào tab "Đơn hàng" (mỗi đơn 1 dòng, mỗi đôi 1 cột ảnh: Ảnh 1, Ảnh 2…).
 *   2. Bạn kiểm tra tiền cọc → tick ô "Duyệt" ở dòng đó.
 *   3. Script tự gửi đơn sang GHTK → điền "Mã vận đơn GHTK", phí ship, trạng thái.
 *   4. Mỗi giờ script tự cập nhật trạng thái giao hàng.
 *   5. Khách vào web → "Tra cứu mã vận đơn" bằng SĐT → thấy mã vận đơn + link xem hành trình.
 *
 * CÀI ĐẶT (làm 1 lần):
 *   A. Mở Google Sheet "Đơn hàng" → Tiện ích mở rộng → Apps Script → xoá code cũ → dán file này → Lưu.
 *   B. Điền địa chỉ lấy hàng ở tab "Cài đặt GHTK" (ô B11 → B16), token ở ô B2.
 *   C. Quay lại Sheet, tải lại trang → menu "🚚 GHTK" xuất hiện:
 *        - "1. Nhập token GHTK"  (lấy ở khachhang.giaohangtietkiem.vn → Cài đặt/Thông tin cửa hàng → API Token)
 *        - "2. Kiểm tra kết nối GHTK"
 *        - "3. Bật tự động (tick Duyệt là gửi đơn)"
 *   D. Triển khai → Tùy chọn triển khai mới → Ứng dụng web
 *        Thực thi với tư cách: Tôi · Người có quyền truy cập: Bất kỳ ai → Triển khai
 *      Copy URL dạng https://script.google.com/macros/s/.../exec → dán vào orderEndpoint trong products.js
 *
 * Token GHTK được cất trong "Thuộc tính tập lệnh" (không nằm trong code, không ai xem được qua web).
 */

// ====== ĐỊA CHỈ LẤY HÀNG ======
// Điền ở tab "Cài đặt GHTK" (ô B11 → B16) — không cần sửa code.
// (Nếu muốn ghi thẳng vào code thì điền vào đây, code sẽ ưu tiên giá trị ở đây.)
var DIA_CHI_LAY_HANG_CODE = { pick_name: '', pick_tel: '', pick_address: '', pick_ward: '', pick_province: '', pick_district: '' };
var O_DIA_CHI = { pick_name: 'B11', pick_tel: 'B12', pick_address: 'B13', pick_ward: 'B14', pick_province: 'B15', pick_district: 'B16' };
var DIA_CHI_LAY_HANG = {};
function diaChiLayHang_() {
  Object.keys(O_DIA_CHI).forEach(function (k) { DIA_CHI_LAY_HANG[k] = DIA_CHI_LAY_HANG_CODE[k] || caiDat_(O_DIA_CHI[k]); });
  DIA_CHI_LAY_HANG.pick_tel = String(DIA_CHI_LAY_HANG.pick_tel).replace(/\D/g, '');
  if (DIA_CHI_LAY_HANG.pick_tel && DIA_CHI_LAY_HANG.pick_tel[0] !== '0') DIA_CHI_LAY_HANG.pick_tel = '0' + DIA_CHI_LAY_HANG.pick_tel;
  return DIA_CHI_LAY_HANG;
}
// Sản phẩm mặc định trên GHTK: mọi đơn đều gửi là sản phẩm này (số lượng = số đôi khách đặt)
var SAN_PHAM_GHTK = { name: 'giày 11', product_code: 'SKU287713309', barcode: '287713309' };
var CAN_NANG_MOI_DOI_KG = 1.0;          // khối lượng 1 đôi, khớp với sản phẩm "giày 11" trên GHTK
var GHTK_HOST = 'https://services.giaohangtietkiem.vn';
// ==========================

var TEN_TAB = 'Đơn hàng';
// Cột được tìm theo TIÊU ĐỀ ở dòng 1 (thêm/bớt/đổi chỗ cột không làm hỏng script)
var COT = {}, SO_COT = 0, COT_ANH = [];
var TIEU_DE = { thoiGian: 'Thời gian', sanPham: 'Sản phẩm', soDoi: 'Số đôi', hoTen: 'Họ tên', sdt: 'SĐT', tinh: 'Tỉnh',
  huyen: 'Quận', xa: 'Phường', diaChi: 'Số nhà', ghiChu: 'Ghi chú', hinhThuc: 'Đã cọc', ckFull: 'CK full', tienGiay: 'Tiền giày',
  ship: 'Ship', freeShip: 'Freeship', tong: 'Tổng', coc: 'Cọc', thuCod: 'Thu COD', duyet: 'Duyệt', maVanDon: 'Mã vận đơn', phiGhtk: 'Phí GHTK',
  trangThai: 'Trạng thái', heThong: 'Ghi chú hệ thống', maNoiBo: 'Mã nội bộ', anhDon: '📷' };
// Trang tạo ảnh đơn gửi người đóng (đổi nếu web chuyển sang link khác, vd Netlify)
var WEB_ANH_DON = 'https://ngohuonglan2003-lab.github.io/xagiaygiare/shop-giay/don.html';
function layout_() {
  var sh = sheet_(), H = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(function (h) { return String(h).trim(); });
  SO_COT = H.length; COT = {}; COT_ANH = [];
  H.forEach(function (h, i) { if (/^Ảnh/.test(h)) COT_ANH.push(i + 1); });
  Object.keys(TIEU_DE).forEach(function (k) {
    for (var i = 0; i < H.length; i++) {
      if (H[i].indexOf(TIEU_DE[k]) !== 0) continue;
      if (k === 'ghiChu' && H[i].indexOf('Ghi chú hệ thống') === 0) continue;
      COT[k] = i + 1; break;
    }
  });
  COT.anh = COT_ANH[0];
  return COT;
}
function chu_(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }

function sheet_() { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TEN_TAB); }
// Token & mã shop: lấy từ menu 🚚 GHTK → 1 (cất kín), hoặc từ tab "Cài đặt GHTK" ô B2 / B3 (dùng được trên điện thoại)
function caiDat_(o) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Cài đặt GHTK');
  return sh ? String(sh.getRange(o).getValue() || '').trim() : '';
}
function token_() { return PropertiesService.getScriptProperties().getProperty('GHTK_TOKEN') || caiDat_('B2'); }
function maShop_() { return PropertiesService.getScriptProperties().getProperty('GHTK_SHOP_CODE') || caiDat_('B3'); }

/* ---------------- Nhận đơn từ web ---------------- */
function doPost(e) {
  if (!e || !e.parameter) return ContentService.createTextOutput('Hàm này chỉ chạy khi khách gửi đơn từ web, không bấm Chạy tay.');
  // GHTK gửi cập nhật trạng thái (webhook) → tự ghi đơn vào tab "Đơn GHTK"
  var wh = e.parameter;
  if (!wh.label_id && e.postData && /json/i.test(e.postData.type || '')) { try { wh = JSON.parse(e.postData.contents); } catch (x) {} }
  if (wh && wh.label_id && !wh.items) { try { ghiDonWebhook_(wh); } catch (x) { Logger.log('webhook: ' + x.message); } return ContentService.createTextOutput('ok'); }
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    layout_();
    var p = e.parameter, items = [], sh = sheet_();
    // Chống trùng: web có thể gửi lại cùng 1 đơn (mã đơn giống nhau) → bỏ qua
    if (p.ma && COT.maNoiBo && sh.getLastRow() > 1) {
      var maCu = sh.getRange(2, COT.maNoiBo, sh.getLastRow() - 1, 1).getValues().map(function (r) { return String(r[0]); });
      if (maCu.indexOf(String(p.ma)) >= 0) return p.back ? trangCamOn_(p) : ContentService.createTextOutput('ok');
    }
    try { items = JSON.parse(p.items || '[]'); } catch (err) { items = []; }
    var moTa = items.map(function (it, k) { return (k + 1) + ') ' + it.name + ' | size ' + it.size + ' | SL ' + it.qty; }).join('\n');
    var soDoi = items.reduce(function (s, it) { return s + (+it.qty || 0); }, 0);
    // Mỗi đôi 1 cột ảnh (Ảnh 1, Ảnh 2, ...) theo đúng thứ tự trong cột Sản phẩm
    var anh = [];
    items.forEach(function (it) { for (var q = 0; q < (+it.qty || 1); q++) anh.push(it.img || ''); });
    var row = [];
    for (var c = 0; c < SO_COT; c++) row[c] = '';
    var dat = function (k, v) { if (COT[k]) row[COT[k] - 1] = v; };
    dat('thoiGian', new Date());
    COT_ANH.forEach(function (col, k) { if (anh[k]) row[col - 1] = '=IMAGE("' + String(anh[k]).replace(/"/g, '') + '")'; });
    dat('sanPham', moTa);
    dat('soDoi', soDoi);
    dat('hoTen', p.name);
    dat('sdt', "'" + p.phone);
    dat('tinh', p.province || '');
    dat('huyen', p.district || '');
    dat('xa', p.ward || '');
    dat('diaChi', p.street || p.address || '');
    dat('ghiChu', p.note || '');
    dat('hinhThuc', p.pay === 'Đã cọc');
    dat('ckFull', p.pay === 'CK full');
    dat('tienGiay', +p.subtotal);
    dat('ship', +p.ship);
    dat('tong', +p.total);
    dat('duyet', false);
    dat('trangThai', p.pay === 'Tư vấn' ? 'Cần tư vấn' : 'Chờ shop kiểm tra tiền');
    dat('maNoiBo', p.ma || ('XG' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyMMddHHmmss') + Math.floor(Math.random() * 90 + 10)));
    sh.appendRow(row);
    var r = sh.getLastRow();
    sh.getRange(r, COT.sanPham).setNote(JSON.stringify(items.map(function (it) { return { name: it.name, size: it.size, qty: it.qty, price: it.price, img: it.img || '' }; })));
    [COT.duyet, COT.hinhThuc, COT.ckFull, COT.freeShip].forEach(function (col) { if (col) sh.getRange(r, col).insertCheckboxes(); });
    if (p.pay === 'Đã cọc') sh.getRange(r, COT.hinhThuc).setValue(true);
    if (p.pay === 'CK full' && COT.ckFull) sh.getRange(r, COT.ckFull).setValue(true);
    // Cọc: tick "CK full" → = Tổng (COD 0đ); tick "Đã cọc" → 30K × số đôi; không tick → 0
    var L = function (k) { return chu_(COT[k]) + r; };
    // Freeship: tick ô "Freeship" → Ship = 0đ, Tổng / Cọc (CK full) / Thu COD tự giảm theo
    if (COT.freeShip && COT.tienGiay) {
      sh.getRange(r, COT.ship).setFormula('=IF(' + L('freeShip') + ';0;' + (+p.ship || 0) + ')');
      sh.getRange(r, COT.tong).setFormula('=' + L('tienGiay') + '+' + L('ship'));
    }
    sh.getRange(r, COT.coc).setFormula('=IF(' + (COT.ckFull ? L('ckFull') : 'FALSE') + ';' + L('tong') + ';IF(' + L('hinhThuc') + ';30000*' + L('soDoi') + ';0))');
    sh.getRange(r, COT.thuCod).setFormula('=' + L('tong') + '-' + L('coc'));
    sh.setRowHeight(r, 110);
    SpreadsheetApp.flush();
    ganLinkAnhDon_(r);
    try { baoDonMoiQuaMail_(p, moTa, soDoi, r); } catch (x) { Logger.log('mail: ' + x.message); }
  } finally { lock.releaseLock(); }
  return e.parameter.back ? trangCamOn_(e.parameter) : ContentService.createTextOutput('ok');
}

/* ---------------- Báo đơn mới qua Gmail ----------------
 * Mỗi đơn mới từ web → gửi 1 email tới EMAIL_BAO_DON (để trống '' nếu không muốn nhận). */
var EMAIL_BAO_DON = 'ngohuonglan2003@gmail.com';
function baoDonMoiQuaMail_(p, moTa, soDoi, r) {
  if (!EMAIL_BAO_DON) return;
  var vnd = function (n) { return Number(n || 0).toLocaleString('vi-VN') + 'đ'; };
  var h = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var cod = +p.total - (+p.deposit || 0);
  var dc = [p.street || p.address, p.ward, p.district, p.province].filter(String).join(', ');
  var link = SpreadsheetApp.getActiveSpreadsheet().getUrl() + '#gid=' + sheet_().getSheetId() + '&range=A' + r;
  var html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#222">'
    + '<h2 style="margin:0 0 8px;color:#f2457a">🛍️ Đơn mới: ' + h(p.name) + ' · ' + soDoi + ' đôi</h2>'
    + '<p style="margin:0"><b>Hình thức:</b> ' + h(p.pay) + '</p>'
    + '<p style="margin:0"><b>SĐT:</b> ' + h(p.phone) + '</p>'
    + '<p style="margin:0"><b>Địa chỉ:</b> ' + h(dc) + '</p>'
    + (p.note ? '<p style="margin:0"><b>Ghi chú:</b> ' + h(p.note) + '</p>' : '')
    + '<pre style="background:#fff4f8;padding:10px;border-radius:8px;font-family:Arial,sans-serif;white-space:pre-wrap">' + h(moTa) + '</pre>'
    + '<p style="margin:0">Tiền giày ' + vnd(p.subtotal) + ' + ship ' + vnd(p.ship) + ' = <b>' + vnd(p.total) + '</b></p>'
    + '<p style="margin:0">Cọc/chuyển khoản: <b>' + vnd(p.deposit) + '</b> · Thu COD: <b>' + vnd(cod) + '</b></p>'
    + '<p style="margin:14px 0 0"><a href="' + link + '" style="background:#f2457a;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold">Mở Sheet đơn hàng</a></p>'
    + '<p style="color:#888;font-size:13px">Nhớ kiểm tra tiền cọc rồi tick "Duyệt" để gửi đơn sang GHTK.</p></div>';
  MailApp.sendEmail({ to: EMAIL_BAO_DON, subject: '🛍️ Đơn mới ' + soDoi + ' đôi · ' + p.name + ' · ' + p.pay, htmlBody: html, name: 'Xả Giày Giá Rẻ' });
}
/** Chạy thử gửi mail (chọn hàm này → ▶ Chạy, lần đầu bấm Cho phép) */
function thuGuiMail() {
  baoDonMoiQuaMail_({ name: 'Khách thử', phone: '0900000000', street: '1 Tràng Tiền', ward: 'Phường Hoàn Kiếm', province: 'Hà Nội',
    pay: 'Đã cọc', subtotal: 130000, ship: 30000, total: 160000, deposit: 30000 }, '1) Mẫu thử | size 40 | SL 1', 1, 2);
  baoCao_('Đã gửi mail thử tới ' + EMAIL_BAO_DON + '. Mở Gmail kiểm tra (có thể nằm trong mục Quảng cáo / Spam).');
}

/* ---------------- Link ảnh đơn gửi người đóng ----------------
 * Cột "📷 Đơn gửi người đóng": bấm vào mở trang vẽ ảnh đơn (ảnh giày, size, tên, SĐT, địa chỉ, COD).
 * Dữ liệu nằm trong link (sau dấu #), không gửi lên máy chủ nào. Sửa dòng đơn → link tự cập nhật. */
function ganLinkAnhDon_(row) {
  if (!COT.anhDon) return;
  var sh = sheet_(), v = sh.getRange(row, 1, 1, SO_COT).getValues()[0], cell = function (k) { return COT[k] ? v[COT[k] - 1] : ''; };
  if (!cell('hoTen')) return;
  var items = [];
  try { items = JSON.parse(sh.getRange(row, COT.sanPham).getNote() || '[]'); } catch (e) {}
  if (!items.length) items = String(cell('sanPham')).split('\n').map(function (d) {
    var m = d.replace(/^\d+\)\s*/, '').match(/^(.+?)\s*\|\s*size\s*([^|]+?)\s*\|\s*SL\s*(\d+)/); return m ? { name: m[1], size: m[2], qty: +m[3] } : null;
  }).filter(Boolean);
  var anh = COT_ANH.map(function (c) { var f = sh.getRange(row, c).getFormula(); var m = f.match(/IMAGE\("([^"]+)"/i); return m ? m[1] : ''; });
  var hinh = cell('ckFull') === true ? 'full' : cell('hinhThuc') === true ? 'coc' : 'tuvan';
  var ngay = cell('thoiGian') instanceof Date ? Utilities.formatDate(cell('thoiGian'), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM') : String(cell('thoiGian'));
  var d = { n: cell('hoTen'), p: String(cell('sdt')).replace(/\D/g, ''), a: [cell('diaChi'), cell('xa'), cell('huyen'), cell('tinh')].filter(String).join(', '),
    g: cell('ghiChu'), c: +cell('thuCod') || 0, t: +cell('tong') || 0, h: hinh, d: ngay, m: cell('maNoiBo'),
    v: String(cell('maVanDon') || '').split('.').pop().replace(/\D/g, '').slice(-6),
    i: items.map(function (it) { return [it.name, it.size, +it.qty || 1]; }) };
  // Ảnh từng mẫu (không giới hạn số đôi): ảnh lưu trong ghi chú → cột Ảnh theo thứ tự đôi → ảnh chính trong Kho giày
  var k = 0;
  d.ii = items.map(function (it) {
    var u = it.img || anh[k] || anhKho_(it.name); k += (+it.qty || 1); return u || '';
  });
  var url = WEB_ANH_DON + '?d=' + Utilities.base64EncodeWebSafe(JSON.stringify(d), Utilities.Charset.UTF_8);
  sh.getRange(row, COT.anhDon).setFormula('=HYPERLINK("' + url + '";"📷 Mở ảnh đơn")');
}
var ANH_KHO_ = null;
function anhKho_(ten) {
  if (!ANH_KHO_) {
    ANH_KHO_ = {};
    try {
      var d = SpreadsheetApp.openById(KHO_GIAY_ID).getSheetByName('Kho giày').getDataRange().getValues(), H = d[0].map(String);
      var cT = H.indexOf('Tên mẫu'), cA = H.findIndex(function (h) { return h.indexOf('Ảnh chính') === 0; });
      for (var i = 1; i < d.length; i++) {
        var u = String(d[i][cA] || ''), m = u.match(/drive\.google\.com\/file\/d\/([-\w]{20,})/);
        ANH_KHO_[String(d[i][cT]).trim()] = m ? 'https://lh3.googleusercontent.com/d/' + m[1] + '=w600' : u;
      }
    } catch (e) {}
  }
  return ANH_KHO_[String(ten).trim()] || '';
}
/** Chạy 1 lần sau khi dán code: tạo link ảnh đơn cho tất cả đơn đang có */
function taoLinkTatCa() {
  layout_();
  for (var r = 2; r <= sheet_().getLastRow(); r++) ganLinkAnhDon_(r);
  try { SpreadsheetApp.getActive().toast('Đã tạo link ảnh đơn', 'Xong'); } catch (e) {}
}

/* Trang "Đặt hàng thành công" hiện cho khách sau khi gửi đơn, có nút quay lại shop */
function trangCamOn_(p) {
  var back = String(p.back || '');
  if (!/^https:\/\/[^\s"'<>]+$/.test(back)) return ContentService.createTextOutput('ok');
  var h = function (x) { return String(x || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var html = '<div style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;margin:0 auto;padding:28px 16px;text-align:center;color:#3b1f1a">'
    + '<div style="font-size:64px">✅</div>'
    + '<h1 style="font-size:26px;margin:8px 0">Đặt hàng thành công!</h1>'
    + '<p style="font-size:17px;line-height:1.5">Cảm ơn <b>' + h(p.name) + '</b>. Shop đã nhận đơn và sẽ liên hệ số <b>' + h(p.phone) + '</b>.</p>'
    + '<a href="' + h(back + '#da-dat') + '" target="_top" style="display:block;margin-top:22px;background:#f2457a;color:#fff;text-decoration:none;font-weight:800;font-size:20px;padding:16px;border-radius:999px">Tiếp tục: chuyển khoản &amp; gửi Zalo →</a>'
    + '</div>';
  return HtmlService.createHtmlOutput(html).setTitle('Đặt hàng thành công').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ---------------- Khách tra cứu mã vận đơn bằng SĐT ---------------- */
/* Trạng thái hiện cho khách (gọn, dễ hiểu):
 *  - Chưa có mã vận đơn: "Chờ shop xác nhận" / "Shop đang chuẩn bị hàng"
 *  - Có mã, GHTK chưa lấy hàng: < 1 ngày → "Đã tạo đơn", từ 1 ngày → "Đang vận chuyển" (ẩn "delay lấy hàng")
 *  - Đã lấy hàng / đang luân chuyển → "Đang vận chuyển"
 *  - Đến kho giao, đang giao, delay giao, không giao được, đã giao, trả hàng, huỷ → hiện đúng nội dung GHTK */
function trangThaiKhach_(raw, ngayTao) {
  var t = String(raw || '').trim(), n = t.toLowerCase();
  var ngay = ngayTao ? (Date.now() - ngayTao.getTime()) / 864e5 : 0;
  if (/hủy|huỷ/.test(n)) return 'Đơn đã huỷ';
  if (/trả hàng|hoàn hàng/.test(n)) return t;
  if (/đã giao|đối soát/.test(n)) return 'Đã giao hàng';
  if (/giao hàng|đang giao|delay giao|không giao|chuẩn bị giao|đến kho|kho giao|bưu cục giao/.test(n)) return t;
  if (/đã lấy|nhập kho|vận chuyển|luân chuyển|xuất kho/.test(n)) return 'Đang vận chuyển';
  return ngay >= 1 ? 'Đang vận chuyển' : 'Đã tạo đơn';
}
/* Đọc tab "Đơn GHTK": tự nhận cột theo tiêu đề (mã đơn/vận đơn, điện thoại, tên, ngày tạo, tiền thu hộ, sản phẩm, trạng thái).
 * Chỉ lấy đơn trong 30 ngày gần nhất. */
function donGhtkNgoai_(ph) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Đơn GHTK');
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getDataRange().getValues(), hr = 0;
  for (var k = 0; k < Math.min(v.length, 10); k++) { if (v[k].some(function (h) { return /điện thoại|sđt|sdt|phone/i.test(String(h)); })) { hr = k; break; } }
  var H = v[hr].map(function (h) { return String(h).toLowerCase(); });
  var tim = function (re, bo) { for (var i = 0; i < H.length; i++) if (re.test(H[i]) && !(bo && bo.test(H[i]))) return i; return -1; };
  var cMa = tim(/mã vận đơn|mã đơn hàng|mã đơn ghtk|label|mã đơn/, /shop|đối tác|khách hàng|partner|nội bộ/);
  var cSdt = tim(/điện thoại.*nhận|sđt.*nhận|sdt.*nhận/); if (cSdt < 0) cSdt = tim(/điện thoại|sđt|sdt|phone/, /lấy|gửi|shop/);
  var cTen = tim(/tên.*nhận|người nhận|khách/); var cNgay = tim(/ngày tạo|thời gian tạo|ngày|created/);
  var cCod = tim(/thu hộ|cod|tiền thu/); var cSp = tim(/sản phẩm|hàng hóa|hàng hoá|tên hàng/); var cTt = tim(/trạng thái|status/);
  if (cMa < 0 || cSdt < 0) return [];
  var tu = Date.now() - 30 * 864e5, out = [];
  for (var r = hr + 1; r < v.length; r++) {
    var row = v[r], label = String(row[cMa] || '').trim();
    if (!label || (ph && String(row[cSdt]).replace(/\D/g, '').slice(-9) !== ph)) continue;
    var t = cNgay >= 0 ? row[cNgay] : '';
    if (!(t instanceof Date)) { var m = String(t).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/); t = m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; }
    if (t && t.getTime() < tu) continue;
    out.push({ time: t || '', items: cSp >= 0 ? String(row[cSp] || '') : '', total: '', cod: cCod >= 0 ? row[cCod] : '',
      label: label, ma: '', sdt: String(row[cSdt] || '').replace(/\D/g, ''), raw: cTt >= 0 ? String(row[cTt] || '') : '' });
  }
  return out.reverse();
}
/* Lấy thông tin 1 mã vận đơn từ GHTK, ghi vào tab "Đơn GHTK" nếu chưa có */
function ghiDonWebhook_(wh) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('Đơn GHTK');
  if (!sh) return;
  var label = String(wh.label_id).trim(), last = sh.getLastRow();
  if (last > 1 && sh.getRange(2, 1, last - 1, 1).getValues().some(function (r) { return String(r[0]) === label; })) return;
  var o = {};
  try { var d = goiGhtk_('get', '/services/shipment/v2/' + encodeURIComponent(label)); if (d.success && d.order) o = d.order; } catch (x) {}
  sh.appendRow([label, o.customer_fullname || o.name || '', "'" + String(o.customer_tel || o.tel || '').replace(/\D/g, ''),
    o.created ? new Date(String(o.created).replace(' ', 'T')) : new Date(), +(o.pick_money || wh.pick_money || 0), o.products ? JSON.stringify(o.products) : '']);
}
/** Thử 1 mã vận đơn tạo trên app GHTK: điền mã vào ô B8 tab "Cài đặt GHTK" → chọn hàm này → Chạy.
 *  Kết quả (GHTK trả về những thông tin gì) ghi vào ô B9. */
function thuMaVanDon() {
  var cd = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Cài đặt GHTK'), label = String(cd.getRange('B8').getValue()).trim(), kq;
  try { var d = goiGhtk_('get', '/services/shipment/v2/' + encodeURIComponent(label)); kq = JSON.stringify(d.order || d).slice(0, 1500); }
  catch (x) { kq = 'Lỗi: ' + x.message; }
  cd.getRange('B9').setValue(kq); Logger.log(kq);
}
function ngayTaoVanDon_(heThong, thoiGian) {
  var m = String(heThong || '').match(/Tạo vận đơn lúc (\d{1,2}):(\d{2}) (\d{1,2})\/(\d{1,2})/);
  if (m) { var y = new Date().getFullYear(), d = new Date(y, +m[4] - 1, +m[3], +m[1], +m[2]); if (d > new Date()) d.setFullYear(y - 1); return d; }
  return thoiGian instanceof Date ? thoiGian : null;
}
/* Tra cứu: 3 cách
 *  - Số điện thoại (bắt đầu bằng 0): chỉ đơn đặt qua web (có số điện thoại thật trong Sheet)
 *  - Dãy số cuối mã vận đơn (vd 1341679325): tìm theo mã đã lưu trong Sheet / tab Đơn GHTK
 *  - Mã vận đơn đầy đủ (vd S100694.BO.MB18-03-G6.1341679325)
 *  Trạng thái luôn hỏi trực tiếp GHTK. */
function doGet(e) {
  var raw = String((e.parameter || {}).q || (e.parameter || {}).phone || '').toUpperCase().replace(/\s/g, '');
  var out = { orders: [] };
  if (!raw) return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
  layout_();
  var mode = /^0\d{8,10}$/.test(raw) ? 'phone' : /^\d{8,}$/.test(raw) ? 'suffix' : 'label';
  var ph = mode === 'phone' ? raw.slice(-9) : '', suffix = raw;
  var khop = function (label, sdt) {
    if (mode === 'phone') return String(sdt || '').replace(/\D/g, '').slice(-9) === ph;
    if (!label) return false;
    if (mode === 'suffix') return label === suffix || label.slice(-(suffix.length + 1)) === '.' + suffix;
    return label === raw;
  };
  var coToken = !!token_(), v = sheet_().getDataRange().getValues(), daCo = {};
  var layTrangThai = function (label, raw0) {
    if (label && coToken && !/đã giao|đối soát|hủy|huỷ/i.test(raw0)) {
      try { var d = goiGhtk_('get', '/services/shipment/v2/' + encodeURIComponent(label)); if (d.success && d.order) return d.order.status_text || raw0; } catch (err) {}
    }
    return raw0;
  };
  for (var i = 1; i < v.length; i++) {
    var r = v[i], label = String(r[COT.maVanDon - 1] || ''), sdt = r[COT.sdt - 1];
    if (!khop(label, sdt)) continue;
    var st = layTrangThai(label, String(r[COT.trangThai - 1] || ''));
    if (label) daCo[label] = 1;
    out.orders.push({
      time: r[COT.thoiGian - 1], items: String(r[COT.sanPham - 1] || ''), total: r[COT.tong - 1], cod: COT.thuCod ? r[COT.thuCod - 1] : '',
      label: label, ma: COT.maNoiBo ? String(r[COT.maNoiBo - 1]) : '',
      status: label ? trangThaiKhach_(st, ngayTaoVanDon_(r[COT.heThong - 1], r[COT.thoiGian - 1]))
                    : (r[COT.duyet - 1] === true ? 'Shop đang chuẩn bị hàng' : 'Chờ shop xác nhận')
    });
  }
  out.orders.reverse();
  // Đơn tạo trên app GHTK (tab "Đơn GHTK")
  donGhtkNgoai_(mode === 'phone' ? ph : '').forEach(function (o) {
    if (daCo[o.label] || !khop(o.label, o.sdt)) return;
    var st = layTrangThai(o.label, o.raw);
    o.status = trangThaiKhach_(st, o.time instanceof Date ? o.time : null);
    delete o.raw; delete o.sdt; out.orders.push(o);
  });
  // Không có trong Sheet (đơn tạo trên app GHTK): hỏi thẳng GHTK bằng mã khách nhập, tìm thấy thì lưu vào tab "Đơn GHTK"
  if (!out.orders.length && mode !== 'phone' && coToken) {
    try {
      var g = goiGhtk_('get', '/services/shipment/v2/' + encodeURIComponent(raw));
      if (g.success && g.order) {
        var o = g.order, lb = String(o.label_id || o.label || raw);
        var tao = o.created ? new Date(String(o.created).replace(' ', 'T')) : null;
        out.orders.push({ time: tao || '', items: o.products ? o.products.map(function (x) { return (x.full_name || x.name || 'Giày') + ' | SL ' + (x.quantity || 1); }).join('\n') : '',
          total: '', cod: o.pick_money != null ? +o.pick_money : '', label: lb, ma: '',
          status: trangThaiKhach_(o.status_text || '', tao) });
        try { ghiDonWebhook_({ label_id: lb, pick_money: o.pick_money }); } catch (x) {}
      }
    } catch (err) {}
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------------- Menu ---------------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('🚚 GHTK')
    .addItem('1. Nhập token GHTK', 'nhapToken')
    .addItem('2. Kiểm tra kết nối GHTK', 'kiemTraKetNoi')
    .addItem('3. Bật tự động (tick Duyệt là gửi đơn)', 'batTuDong')
    .addSeparator()
    .addItem('Gửi các đơn đã Duyệt chưa có mã vận đơn', 'guiDonDaDuyet')
    .addItem('Cập nhật trạng thái giao hàng', 'capNhatTrangThai')
    .addItem('Tạo lại link ảnh đơn (tất cả)', 'taoLinkTatCa')
    .addItem('Gửi thử email báo đơn mới', 'thuGuiMail')
    .addToUi();
  SpreadsheetApp.getUi().createMenu('📷 Ảnh giày')
    .addItem('1. Tạo thư mục ảnh theo hãng / mẫu trên Drive', 'taoThuMucAnh')
    .addItem('2. Đưa ảnh chi tiết trong thư mục lên web', 'capNhatAnhChiTiet')
    .addToUi();
}

function nhapToken() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Token GHTK (bước 1/2)', 'Dán API Token của shop (khachhang.giaohangtietkiem.vn → Thông tin shop → Cấu hình API):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var r2 = ui.prompt('Mã shop GHTK (bước 2/2)', 'Nhập mã shop (dạng S1234567 = phần đầu mã vận đơn cũ, trước dấu chấm đầu tiên). Không biết thì để trống rồi bấm OK:', ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK) return;
  var props = PropertiesService.getScriptProperties();
  props.setProperty('GHTK_TOKEN', r.getResponseText().trim());
  props.setProperty('GHTK_SHOP_CODE', r2.getResponseText().trim());
  ui.alert('Đã lưu token và mã shop. Bấm "2. Kiểm tra kết nối GHTK" để thử.');
}

function batTuDong() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (['khiSuaSheet', 'capNhatTrangThai'].indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('khiSuaSheet').forSpreadsheet(ss).onEdit().create();
  ScriptApp.newTrigger('capNhatTrangThai').timeBased().everyHours(1).create();
  SpreadsheetApp.getUi().alert('Đã bật: tick "Duyệt" là tự gửi đơn GHTK, và cập nhật trạng thái mỗi giờ.');
}

function khiSuaSheet(e) {
  var r = e.range;
  if (r.getSheet().getName() === 'Cài đặt GHTK' && r.getA1Notation() === 'B5' && r.getValue() === true) { kiemTraKetNoi(); return; }
  if (r.getSheet().getName() !== TEN_TAB || r.getRow() < 2) return;
  layout_();
  // Sửa thông tin đơn (tên, địa chỉ, COD, tick cọc...) → cập nhật lại link ảnh đơn
  if (COT.anhDon && r.getColumn() !== COT.anhDon) { for (var rr = r.getRow(); rr <= r.getLastRow(); rr++) ganLinkAnhDon_(rr); }
  if (r.getColumn() !== COT.duyet) return;
  if (r.getValue() === true) guiMotDon_(r.getRow());
}

function guiDonDaDuyet() {
  layout_();
  var sh = sheet_(), v = sh.getDataRange().getValues(), n = 0;
  for (var i = 1; i < v.length; i++) {
    if (v[i][COT.duyet - 1] === true && !v[i][COT.maVanDon - 1]) { guiMotDon_(i + 1); n++; }
  }
  SpreadsheetApp.getActive().toast('Đã xử lý ' + n + ' đơn', 'GHTK');
}

/* ---------------- Gọi API GHTK ---------------- */
function goiGhtk_(method, path, body) {
  var tk = token_();
  if (!tk) throw new Error('Chưa nhập token GHTK (menu 🚚 GHTK → 1)');
  var headers = { Token: tk };
  if (maShop_()) headers['X-Client-Source'] = maShop_();
  var opt = { method: method, muteHttpExceptions: true, headers: headers, contentType: 'application/json' };
  if (body) opt.payload = JSON.stringify(body);
  var res = UrlFetchApp.fetch(GHTK_HOST + path, opt);
  var txt = res.getContentText(), data;
  if (res.getResponseCode() === 403) throw new Error('GHTK từ chối (403): token hoặc mã shop chưa đúng. Nhập lại ở menu 🚚 GHTK → 1.');
  try { data = JSON.parse(txt); } catch (err) { throw new Error('GHTK trả về ' + res.getResponseCode() + ': ' + txt.slice(0, 200)); }
  return data;
}

/** Kiểm tra token: chạy từ menu 🚚 GHTK → 2, hoặc chọn hàm này trong Apps Script rồi bấm ▶ Chạy,
 *  hoặc tick ô B5 ở tab "Cài đặt GHTK" (sau khi đã "Bật tự động"). Kết quả ghi vào ô B6 của tab đó. */
function kiemTraKetNoi() {
  var kq;
  try {
    diaChiLayHang_();
    if (!DIA_CHI_LAY_HANG.pick_tel || !DIA_CHI_LAY_HANG.pick_province) throw new Error('Chưa điền địa chỉ lấy hàng ở tab "Cài đặt GHTK" (ô B11 → B15)');
    var q = '/services/shipment/fee?' + [
      'pick_province=' + encodeURIComponent(DIA_CHI_LAY_HANG.pick_province),
      'pick_district=' + encodeURIComponent(DIA_CHI_LAY_HANG.pick_district),
      'pick_ward=' + encodeURIComponent(DIA_CHI_LAY_HANG.pick_ward),
      'province=' + encodeURIComponent('Hà Nội'), 'district=' + encodeURIComponent('Quận Hoàn Kiếm'),
      'ward=' + encodeURIComponent('Phường Hoàn Kiếm'),
      'address=' + encodeURIComponent('1 Tràng Tiền'), 'weight=1000', 'value=100000', 'transport=road'
    ].join('&');
    var d = goiGhtk_('get', q);
    kq = d.success ? '✅ Kết nối GHTK OK. Phí ship thử (đi Hà Nội, 1kg): ' + (d.fee && d.fee.fee) + 'đ'
                   : '❌ GHTK báo lỗi: ' + (d.message || JSON.stringify(d)).slice(0, 300);
  } catch (err) { kq = '❌ ' + err.message; }
  kq += '  (lúc ' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM') + ')';
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Cài đặt GHTK');
  if (sh) { sh.getRange('B6').setValue(kq); sh.getRange('B5').setValue(false); }
  Logger.log(kq);
  try { SpreadsheetApp.getUi().alert(kq); } catch (e) {}
  return kq;
}

function guiMotDon_(row) {
  layout_();
  var sh = sheet_();
  var v = sh.getRange(row, 1, 1, SO_COT).getValues()[0];
  var cell = function (k) { return v[COT[k] - 1]; };
  var ghi = function (k, val) { sh.getRange(row, COT[k]).setValue(val); };
  if (cell('maVanDon')) return;
  try {
    diaChiLayHang_();
    var items = [];
    try { items = JSON.parse(sh.getRange(row, COT.sanPham).getNote() || '[]'); } catch (e) {}
    if (!items.length) items = [{ name: String(cell('sanPham')).split('\n')[0] || 'Giày', qty: cell('soDoi') || 1 }];
    var body = {
      products: [{
        name: SAN_PHAM_GHTK.name,
        product_code: SAN_PHAM_GHTK.product_code,
        weight: CAN_NANG_MOI_DOI_KG,
        quantity: +cell('soDoi') || items.reduce(function (t, it) { return t + (+it.qty || 0); }, 0) || 1,
        price: Math.round((+cell('tienGiay') || 0) / (+cell('soDoi') || 1))
      }],
      order: {
        id: cell('maNoiBo') || ('XG' + row + '-' + Date.now()),
        pick_name: DIA_CHI_LAY_HANG.pick_name, pick_tel: DIA_CHI_LAY_HANG.pick_tel, pick_address: DIA_CHI_LAY_HANG.pick_address,
        pick_province: DIA_CHI_LAY_HANG.pick_province, pick_district: DIA_CHI_LAY_HANG.pick_district, pick_ward: DIA_CHI_LAY_HANG.pick_ward,
        name: cell('hoTen'), tel: String(cell('sdt')).replace(/\D/g, ''),
        address: cell('diaChi'), province: cell('tinh'), district: cell('huyen'), ward: cell('xa'), hamlet: 'Khác',
        is_freeship: '1',                       // shop trả phí ship cho GHTK (khách đã trả 30K trong tiền COD)
        pick_money: +cell('thuCod') || 0,       // số tiền shipper thu của khách
        value: +cell('tienGiay') || 0,          // giá trị hàng (khai báo bảo hiểm)
        note: cell('ghiChu') || 'Cho xem hàng, không cho thử',
        transport: 'road'
      }
    };
    var d = goiGhtk_('post', '/services/shipment/order/?ver=1.5', body);
    if (d.success && d.order) {
      ghi('maVanDon', d.order.label);
      ghi('phiGhtk', d.order.fee || '');
      ghi('trangThai', 'Đã gửi GHTK, chờ lấy hàng');
      ghi('heThong', 'Tạo vận đơn lúc ' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM'));
      SpreadsheetApp.flush(); ganLinkAnhDon_(row);   // ảnh đơn có mã vận đơn (6 số cuối)
    } else {
      ghi('heThong', 'Lỗi GHTK: ' + (d.message || JSON.stringify(d)).slice(0, 300));
    }
  } catch (err) {
    ghi('heThong', 'Lỗi: ' + err.message);
  }
}

/* ---------------- Nhãn Hot tự động ----------------
 * Đếm số đôi đã bán từng mẫu trong 30 ngày (tab Đơn hàng, bỏ dòng MẪU/THỬ),
 * 5 mẫu bán nhiều nhất (từ 2 đôi) được ghi nhãn "Hot" trong Sheet "Kho giày".
 * Mẫu hết Hot sẽ về "Sắp hết" (nếu còn 1-2 size) hoặc để trống. Không đụng nhãn "Mới", "Sale".
 * Chạy mỗi giờ cùng lúc cập nhật trạng thái giao hàng. */
var KHO_GIAY_ID = '1QqG1nJ4uhhmGLW5oNXd3A4Yu8Z3kk_YIwZZSksHPU_s';
function capNhatHot() {
  layout_();
  var v = sheet_().getDataRange().getValues(), dem = {}, tu = Date.now() - 30 * 864e5;
  for (var i = 1; i < v.length; i++) {
    var r = v[i], ten = String(r[COT.hoTen - 1]);
    if (/MẪU|THỬ|test/i.test(ten + String(r[0]))) continue;
    var t = r[0] instanceof Date ? r[0].getTime() : Date.now();
    if (t < tu) continue;
    String(r[COT.sanPham - 1]).split('\n').forEach(function (dong) {
      var m = dong.replace(/^\d+\)\s*/, '').match(/^(.+?)\s*\|.*SL\s*(\d+)/); if (m) dem[m[1].trim()] = (dem[m[1].trim()] || 0) + (+m[2]);
    });
  }
  var hot = Object.keys(dem).filter(function (k) { return dem[k] >= 2; }).sort(function (a, b) { return dem[b] - dem[a]; }).slice(0, 5);
  var kho = SpreadsheetApp.openById(KHO_GIAY_ID).getSheetByName('Kho giày');
  var d = kho.getDataRange().getValues(), H = d[0].map(String);
  var cTen = H.indexOf('Tên mẫu'), cSize = H.indexOf('Size'), cNhan = H.findIndex(function (h) { return h.indexOf('Nhãn') === 0; });
  if (cTen < 0 || cNhan < 0) return;
  for (var j = 1; j < d.length; j++) {
    var ten2 = String(d[j][cTen]).trim(), nhan = String(d[j][cNhan]), moi = nhan;
    var soSize = (String(d[j][cSize]).match(/\d{2}/g) || []).length, range = String(d[j][cSize]).match(/(\d{2})\s*-\s*(\d{2})/);
    if (range) soSize = +range[2] - +range[1] + 1;
    if (hot.indexOf(ten2) >= 0) { if (nhan === '' || nhan === 'Sắp hết' || nhan === 'Hot') moi = 'Hot'; }
    else if (nhan === 'Hot') moi = soSize <= 2 ? 'Sắp hết' : '';
    if (moi !== nhan) kho.getRange(j + 1, cNhan + 1).setValue(moi);
  }
}

function capNhatTrangThai() {
  try { capNhatHot(); } catch (e) { Logger.log('Hot: ' + e.message); }
  try { capNhatAnhChiTiet(true); } catch (e) { Logger.log('Ảnh: ' + e.message); }
  if (!token_()) return;
  layout_();
  var sh = sheet_(), v = sh.getDataRange().getValues();
  for (var i = 1; i < v.length; i++) {
    var label = v[i][COT.maVanDon - 1], st = String(v[i][COT.trangThai - 1] || '');
    if (!label || /đã giao|hủy|huỷ|đã đối soát/i.test(st)) continue;
    try {
      var d = goiGhtk_('get', '/services/shipment/v2/' + encodeURIComponent(label));
      if (d.success && d.order) sh.getRange(i + 1, COT.trangThai).setValue(d.order.status_text || d.order.status);
    } catch (err) { sh.getRange(i + 1, COT.heThong).setValue('Lỗi cập nhật: ' + err.message); }
  }
}

/** Chạy thử nhận đơn (không gửi GHTK): chọn hàm testDon → Chạy */
function testDon() {
  doPost({ parameter: {
    name: 'Khách thử', phone: '0900000000', province: 'Hà Nội', district: '', ward: 'Phường Hoàn Kiếm', street: '1 Tràng Tiền',
    note: '', pay: 'Đã cọc', subtotal: 99000, ship: 30000, total: 129000, deposit: 30000, cod: 99000,
    items: JSON.stringify([{ name: 'Nike AF1 đen vệt vàng', size: 37, qty: 1, price: 99000,
      img: 'https://raw.githubusercontent.com/ngohuonglan2003-lab/xagiaygiare/claude/optimistic-franklin-7vw7bp/shop-giay/img/nike-af1-vang.jpg' }])
  } });
}


/* ---------------- Ảnh giày trên Google Drive ----------------
 * Drive / "Ảnh giày theo hãng - Xả Giày Giá Rẻ" / <Hãng> / <Tên mẫu> /
 *   - "0 - Ảnh chính.jpg": ảnh đang hiện trên web (để bạn nhận ra mẫu)
 *   - Bạn tải thêm ảnh chi tiết vào đúng thư mục mẫu đó (tên gì cũng được, web xếp theo tên file)
 * Menu 📷 Ảnh giày → 2 (hoặc tự chạy mỗi giờ): ảnh mới được chia sẻ "ai có link đều xem"
 * và ghi vào cột "Ảnh chi tiết" của Sheet Kho giày → web tự hiện. */
var THU_MUC_GOC = 'Ảnh giày theo hãng - Xả Giày Giá Rẻ';
var COT_THU_MUC = 'Thư mục ảnh (Drive)';
function khoGiay_() {
  var kho = SpreadsheetApp.openById(KHO_GIAY_ID).getSheetByName('Kho giày');
  var H = kho.getRange(1, 1, 1, kho.getLastColumn()).getValues()[0].map(String);
  var c = function (t) { return H.findIndex(function (h) { return h.indexOf(t) === 0; }); };
  var cTM = c(COT_THU_MUC);
  if (cTM < 0) { cTM = H.length; kho.getRange(1, cTM + 1).setValue(COT_THU_MUC).setFontWeight('bold'); }
  return { kho: kho, ten: c('Tên mẫu'), hang: c('Hãng'), anh: c('Ảnh chính'), ct: c('Ảnh chi tiết'), tm: cTM };
}
function thuMucCon_(cha, ten) {
  var it = cha.getFoldersByName(ten);
  return it.hasNext() ? it.next() : cha.createFolder(ten);
}
function taoThuMucAnh() {
  var k = khoGiay_(), d = k.kho.getDataRange().getValues(), batDau = Date.now(), lam = 0, con = 0;
  var it = DriveApp.getFoldersByName(THU_MUC_GOC), goc = it.hasNext() ? it.next() : DriveApp.createFolder(THU_MUC_GOC);
  var daDung = {};
  for (var i = 1; i < d.length; i++) {
    var ten = String(d[i][k.ten] || '').trim(); if (!ten) continue;
    if (String(d[i][k.tm] || '')) continue;                          // đã có thư mục
    if (Date.now() - batDau > 4.5 * 60 * 1000) { con++; continue; }  // gần hết 6 phút: để lần sau
    var hang = String(d[i][k.hang] || 'Khác').trim() || 'Khác';
    var tenTM = ten.replace(/[\/\\]/g, '-'); if (daDung[hang + '|' + tenTM]) tenTM += ' (' + (i + 1) + ')'; daDung[hang + '|' + tenTM] = 1;
    var tm = thuMucCon_(thuMucCon_(goc, hang), tenTM);
    var url = anhThat_(String(d[i][k.anh] || ''));
    if (url && !tm.getFilesByName('0 - Ảnh chính.jpg').hasNext()) {
      try { tm.createFile(UrlFetchApp.fetch(url).getBlob().setName('0 - Ảnh chính.jpg')); } catch (e) {}
    }
    k.kho.getRange(i + 1, k.tm + 1).setValue(tm.getUrl());
    lam++;
  }
  baoCao_('Đã tạo thư mục cho ' + lam + ' mẫu trong Drive → "' + THU_MUC_GOC + '".' +
    (con ? '\nCòn ' + con + ' mẫu chưa làm (hết giờ chạy) — bấm lại mục 1 một lần nữa.' : '\nXong hết!') +
    '\n\nTải ảnh chi tiết vào thư mục của từng mẫu, rồi bấm "2. Đưa ảnh chi tiết lên web".');
}
function anhThat_(u) {
  var m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([-\w]{20,})/);
  return m ? 'https://drive.google.com/uc?export=download&id=' + m[1] : (/^https?:/.test(u) ? u : '');
}
function capNhatAnhChiTiet(imLang) {
  var k = khoGiay_(), d = k.kho.getDataRange().getValues(), doi = 0;
  for (var i = 1; i < d.length; i++) {
    var m = String(d[i][k.tm] || '').match(/folders\/([-\w]{20,})/); if (!m) continue;
    var tm; try { tm = DriveApp.getFolderById(m[1]); } catch (e) { continue; }
    var files = [], f = tm.getFiles();
    while (f.hasNext()) { var x = f.next(); if (/^image\//.test(x.getMimeType()) && x.getName().indexOf('0 - Ảnh chính') !== 0) files.push(x); }
    files.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'vi', { numeric: true }); });
    var links = files.map(function (x) {
      if (x.getSharingAccess() !== DriveApp.Access.ANYONE_WITH_LINK) { try { x.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {} }
      return 'https://drive.google.com/file/d/' + x.getId() + '/view';
    });
    // giữ link ảnh chi tiết cũ không phải từ thư mục này (vd ảnh trên GitHub), thêm ảnh trong thư mục
    // giữ các link cũ (ảnh GitHub, link Drive bạn tự dán); bỏ link của ảnh đã xoá khỏi Drive; thêm ảnh mới trong thư mục
    var cu = String(d[i][k.ct] || '').split(/[\s,;]+/).filter(function (u) {
      if (!/^https?:/.test(u) || links.indexOf(u) >= 0) return false;
      var id = (u.match(/drive\.google\.com\/file\/d\/([-\w]{20,})/) || [])[1];
      if (!id) return true;
      try { return !DriveApp.getFileById(id).isTrashed(); } catch (e) { return false; }
    });
    var moi = cu.concat(links).join('\n');
    if (moi !== String(d[i][k.ct] || '').trim()) { k.kho.getRange(i + 1, k.ct + 1).setValue(moi); doi++; }
  }
  if (imLang !== true) baoCao_(doi ? 'Đã cập nhật ảnh chi tiết cho ' + doi + ' mẫu. Tải lại web là thấy.' : 'Không có ảnh mới nào.');
}

function baoCao_(msg) {  // hiện hộp thoại nếu bấm từ menu Sheet; nếu bấm ▶ Chạy trong Apps Script thì ghi vào Nhật ký thực thi
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { Logger.log(msg); }
}
