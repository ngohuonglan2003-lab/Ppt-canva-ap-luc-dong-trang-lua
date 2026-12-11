/**
 * WEB CỘNG TÁC VIÊN (CTV) — Xả Giày Giá Rẻ
 * File Google Sheet riêng: "Đơn CTV - Xả Giày Giá Rẻ" (tab CTV, Đơn CTV, Cài đặt GHTK)
 * ------------------------------------------------------------------
 * Luồng làm việc:
 *   1. CTV đăng ký trên web → được cấp mã (CTV001…) → dòng mới trong tab "CTV".
 *   2. CTV đặt đơn (nhập tiền thu của khách) → dòng mới trong tab "Đơn CTV",
 *      số lượng size trong Kho giày (cột "Số lượng CTV") tự trừ.
 *   3. Bạn kiểm tra → tick "Duyệt" → đơn tự gửi GHTK, điền mã vận đơn.
 *   4. Mỗi giờ tự cập nhật trạng thái GHTK. Giao thành công → tự tick "Giao thành công" → tính lãi.
 *   5. Trả lãi cho CTV xong → tick "Đã trả lãi" (ngày trả tự điền).
 *   Huỷ đơn → tick "Huỷ đơn" → số lượng size tự cộng lại vào Kho giày.
 *
 * Lãi 1 đơn = Thu của khách − Giá gốc (Giá CTV) − 30.000 ship   (tick "Freeship" → không trừ 30.000)
 * Chỉ đơn "Giao thành công" mới vào cột "Lãi tính".
 *
 * CÀI ĐẶT (1 lần):
 *   A. Mở Sheet "Đơn CTV - Xả Giày Giá Rẻ" → Tiện ích mở rộng → Apps Script → xoá code cũ → dán file này → Lưu.
 *   B. Tải lại Sheet → menu "🤝 CTV" → "1. Cài đặt lần đầu" (cho phép quyền khi Google hỏi).
 *   C. Menu "🤝 CTV" → "3. Kiểm tra kết nối GHTK" → "4. Bật tự động".
 *   D. Triển khai → Triển khai mới → Ứng dụng web · Thực thi: Tôi · Ai có quyền truy cập: Bất kỳ ai
 *      → copy link .../exec gửi lại để điền vào web CTV (ctv/config.js).
 *   Sửa code sau này: Triển khai → Quản lý bản triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai (giữ nguyên link).
 */

// ====== CÀI ĐẶT CHUNG ======
var KHO_GIAY_ID = '1QqG1nJ4uhhmGLW5oNXd3A4Yu8Z3kk_YIwZZSksHPU_s';   // Sheet "Kho giày" (dùng chung với web khách lẻ)
var SO_DON_KHACH_LE_ID = '1VmxjONCjxP7hWYtpw87AmajbZYY_BxuMJ50XkpXskMI'; // chỉ ĐỌC token/địa chỉ GHTK nếu tab Cài đặt ở đây để trống
var PHI_SHIP = 30000;
var SAN_PHAM_GHTK = { name: 'giày 11', product_code: 'SKU287713309' };
var CAN_NANG_MOI_DOI_KG = 1.0;
var GHTK_HOST = 'https://services.giaohangtietkiem.vn';
var WEB_ANH_DON = 'https://ngohuonglan2003-lab.github.io/xagiaygiare/ctv/don.html';
var LOAI_CTV = ['Lâu năm', 'Gần đây', 'Newbie'];
var EMAIL_BAO_DON = 'ngohuonglan2003@gmail.com, hieunhan22961239@gmail.com';   // có đơn CTV mới / CTV mới đăng ký → gửi email vào các địa chỉ này (cách nhau dấu phẩy; để '' là tắt)
// ===========================

var TAB_DON = 'Đơn CTV', TAB_CTV = 'CTV', TAB_CD = 'Cài đặt GHTK';
var H_DON = ['Thời gian', 'Mã đơn', 'Mã CTV', 'Tên CTV', 'Ảnh', 'Sản phẩm', 'Số đôi', 'Tên khách', 'SĐT khách', 'Tỉnh', 'Phường', 'Số nhà',
  'Ghi chú', 'Hình thức', 'Thu của khách', 'Giá gốc', 'Freeship', 'Phí ship trừ', 'Lãi dự kiến', 'Thu COD', 'Duyệt', 'Mã vận đơn',
  'Phí GHTK', 'Trạng thái', 'Giao thành công', 'Lãi tính', 'Đã trả lãi', 'Ngày trả lãi', 'Huỷ đơn', 'Ghi chú hệ thống', '📷 Đơn gửi người đóng'];
var K_DON = ['thoiGian', 'maDon', 'maCtv', 'tenCtv', 'anh', 'sanPham', 'soDoi', 'tenKhach', 'sdtKhach', 'tinh', 'phuong', 'soNha',
  'ghiChu', 'hinhThuc', 'thu', 'goc', 'freeship', 'shipTru', 'laiDuKien', 'thuCod', 'duyet', 'maVanDon',
  'phiGhtk', 'trangThai', 'giaoTC', 'laiTinh', 'daTra', 'ngayTra', 'huy', 'heThong', 'anhDon'];
var H_CTV = ['Mã CTV', 'Họ và tên', 'Loại CTV', 'SĐT', 'Số Zalo', 'Tên Zalo', 'Ngày đăng ký', 'Số đơn', 'Lãi chưa nhận', 'Lãi đã nhận', 'Khoá', 'Ghi chú', 'Trả hết lãi (tick)', 'Giảm giá gốc/đôi'];
var K_CTV = ['ma', 'ten', 'loai', 'sdt', 'zalo', 'tenZalo', 'ngay', 'soDon', 'laiChua', 'laiDa', 'khoa', 'ghiChu', 'traHet', 'giam'];

/* ---------- Tìm cột theo tiêu đề (đổi chỗ cột không hỏng) ---------- */
function cot_(sh, heads, keys) {
  var H = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(function (h) { return String(h).trim(); });
  var C = { n: H.length };
  keys.forEach(function (k, i) { var j = H.indexOf(heads[i]); if (j >= 0) C[k] = j + 1; });
  return C;
}
function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function shDon_() { return ss_().getSheetByName(TAB_DON); }
function shCtv_() { return ss_().getSheetByName(TAB_CTV); }
function colDon_() { return cot_(shDon_(), H_DON, K_DON); }
function colCtv_() { return cot_(shCtv_(), H_CTV, K_CTV); }
function chu_(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
function bo_(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim(); }
function sdt_(s) { var d = String(s || '').replace(/\D/g, ''); if (d.indexOf('84') === 0 && d.length === 11) d = '0' + d.slice(2); if (d && d[0] !== '0') d = '0' + d; return d; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function gio_(d) { return Utilities.formatDate(d || new Date(), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM/yyyy'); }

/* ---------- Cài đặt GHTK: tab của file này, trống thì đọc sổ đơn khách lẻ ---------- */
var CD_CU_ = null;
function caiDat_(o) {
  var sh = ss_().getSheetByName(TAB_CD), v = sh ? String(sh.getRange(o).getValue() || '').trim() : '';
  if (v) return v;
  try {
    if (!CD_CU_) CD_CU_ = SpreadsheetApp.openById(SO_DON_KHACH_LE_ID).getSheetByName('Cài đặt GHTK').getRange('A1:B16').getValues();
    var m = o.match(/^B(\d+)$/); return m ? String(CD_CU_[+m[1] - 1][1] || '').trim() : '';
  } catch (e) { return ''; }
}
function token_() { return PropertiesService.getScriptProperties().getProperty('GHTK_TOKEN') || caiDat_('B2'); }
function maShop_() { return PropertiesService.getScriptProperties().getProperty('GHTK_SHOP_CODE') || caiDat_('B3'); }
function diaChiLayHang_() {
  var o = { pick_name: 'B11', pick_tel: 'B12', pick_address: 'B13', pick_ward: 'B14', pick_province: 'B15', pick_district: 'B16' }, d = {};
  Object.keys(o).forEach(function (k) { d[k] = caiDat_(o[k]); });
  d.pick_tel = sdt_(d.pick_tel);
  return d;
}

/* ================= KHO GIÀY ================= */
function kho_() {
  var sh = SpreadsheetApp.openById(KHO_GIAY_ID).getSheetByName('Kho giày');
  var v = sh.getDataRange().getValues(), H = v[0].map(bo_);
  var c = function (p) { return H.findIndex(function (h) { return h.indexOf(p) === 0; }); };
  return { sh: sh, v: v, ma: c('ma'), ten: c('ten'), gia: c('gia'), size: c('size'), anh: c('anh chinh'),
    giaCtv: c('gia ctv'), sl: c('so luong ctv'), hien: c('hien tren'), hienCtv: c('hien web ctv'), nhan: c('nhan') };
}
function giaSo_(x) {
  if (typeof x === 'number') return Math.round(x);
  var t = String(x || '').toLowerCase().replace(/\s/g, ''), n = parseFloat(t.replace(/[^\d,.]/g, '').replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.')) || 0;
  return /k/.test(t) ? Math.round(n * 1000) : Math.round(n);
}
function sizes_(v) {
  var out = [];
  String(v || '').replace(/(\d{2})\s*(?:-|–|→|->|đến)\s*(\d{2})|(\d{2})/g, function (m, a, b, c) {
    if (a) { for (var x = +a; x <= +b && x - a < 30; x++) if (out.indexOf(x) < 0) out.push(x); } else if (out.indexOf(+c) < 0) out.push(+c);
    return m;
  });
  return out;
}
/** "38:1, 40:2" → {38:1, 40:2}; ô trống → null (không đếm số lượng) */
function slMap_(v) {
  var s = String(v || '').trim(); if (!s) return null;
  var m = {}, re = /(\d{2}(?:\.5)?)\s*[:=x×]\s*(\d+)/g, x;
  while ((x = re.exec(s))) m[x[1]] = (m[x[1]] || 0) + (+x[2]);
  return m;
}
function slText_(m) { return Object.keys(m).sort(function (a, b) { return a - b; }).map(function (k) { return k + ':' + m[k]; }).join(', '); }
function anhUrl_(u) {
  u = String(u || '').trim(); var m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([-\w]{20,})/);
  return m ? 'https://lh3.googleusercontent.com/d/' + m[1] + '=w600' : (/^https?:/.test(u) ? u : '');
}
/** Trừ (dau = -1) hoặc cộng lại (dau = +1) số lượng. Trả về lỗi (chuỗi) nếu không đủ hàng. */
function capNhatSL_(items, dau, chiKiemTra) {
  var k = kho_(), loi = [], ghi = {};
  items.forEach(function (it) {
    var r = -1;
    for (var i = 1; i < k.v.length; i++) {
      var ma = k.ma >= 0 ? String(k.v[i][k.ma]).trim() : '', ten = String(k.v[i][k.ten]).trim();
      if ((it.id && ma === it.id) || (!it.id && ten === it.name) || (it.id && !ma && ten === it.name)) { r = i; break; }
    }
    if (r < 0) { if (dau < 0) loi.push(it.name + ': không còn trong kho'); return; }
    it.r = r;
    if (k.sl < 0) return;
    var m = ghi[r] || slMap_(k.v[r][k.sl]);
    if (!m) return;                                   // ô Số lượng CTV trống → không đếm
    var s = String(it.size), con = m[s] || 0;
    if (dau < 0 && con < it.qty) { loi.push(it.name + ' size ' + s + ': chỉ còn ' + con + ' đôi'); return; }
    m[s] = con + dau * it.qty; ghi[r] = m;
  });
  if (loi.length || chiKiemTra) return loi.join('\n');
  Object.keys(ghi).forEach(function (r) { k.sh.getRange(+r + 1, k.sl + 1).setValue(slText_(ghi[r])); });
  return '';
}

/* ================= WEB GỌI VÀO ================= */
function doGet(e) {
  var p = (e && e.parameter) || {};
  try { return json_(xuLy_(p)); } catch (err) { return json_({ ok: false, error: err.message }); }
}
function doPost(e) {
  if (!e) return ContentService.createTextOutput('Hàm này chỉ chạy khi web gửi lên, không bấm Chạy tay.');
  var p = {};
  try { p = JSON.parse(e.postData && e.postData.contents || '{}'); } catch (x) { p = e.parameter || {}; }
  if (!p.action && e.parameter) p = Object.assign({}, e.parameter, p);
  try { return json_(xuLy_(p)); } catch (err) { return json_({ ok: false, error: err.message }); }
}
function xuLy_(p) {
  switch (p.action) {
    case 'register': return dangKy_(p);
    case 'login': return { ok: true, ctv: congKhai_(xacThuc_(p)) };
    case 'order': return datDon_(p);
    case 'orders': return donCuaToi_(p);
    case 'track': return traCuu_(p);
    case 'update': return suaThongTin_(p);
    case 'changePhone': return doiSdt_(p);
    case 'ping': return { ok: true, time: gio_() };
    default: return { ok: false, error: 'Thiếu action' };
  }
}

/* ---------- CTV: đăng ký / đăng nhập ---------- */
function dsCtv_() {
  var sh = shCtv_(), C = colCtv_(), v = sh.getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) {
    if (!v[i][C.ma - 1]) continue;
    var o = { row: i + 1 }; K_CTV.forEach(function (k) { if (C[k]) o[k] = v[i][C[k] - 1]; });
    o.ma = String(o.ma).trim().toUpperCase(); o.sdt = sdt_(o.sdt); o.giam = Math.max(0, giaSo_(o.giam || 0)); out.push(o);
  }
  return out;
}
function congKhai_(c) { return { ma: c.ma, ten: c.ten, loai: c.loai, sdt: c.sdt, zalo: sdt_(c.zalo), tenZalo: c.tenZalo, giam: c.giam || 0 }; }
function xacThuc_(p) {
  var ma = String(p.ma || '').trim().toUpperCase(), sdt = sdt_(p.sdt);
  if (/^\d+$/.test(ma)) ma = 'CTV' + ('00' + ma).slice(-3);
  var c = dsCtv_().filter(function (x) { return x.ma === ma && x.sdt === sdt; })[0];
  if (!c) throw new Error('Sai mã CTV hoặc số điện thoại. Quên mã thì nhắn Zalo shop nhé.');
  if (c.khoa === true) throw new Error('Tài khoản CTV đang tạm khoá. Nhắn Zalo shop nhé.');
  return c;
}
function dangKy_(p) {
  var ten = String(p.ten || '').trim(), sdt = sdt_(p.sdt), zalo = sdt_(p.zalo || p.sdt), tenZalo = String(p.tenZalo || '').trim(), loai = String(p.loai || '').trim();
  if (ten.length < 2) throw new Error('Nhập họ và tên nhé');
  if (!/^0\d{9}$/.test(sdt)) throw new Error('Số điện thoại cần 10 số, bắt đầu bằng 0');
  if (LOAI_CTV.indexOf(loai) < 0) throw new Error('Chọn loại CTV nhé');
  if (!tenZalo) throw new Error('Nhập tên Zalo nhé');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ds = dsCtv_();
    if (ds.some(function (x) { return x.sdt === sdt; })) throw new Error('Số điện thoại này đã đăng ký CTV rồi. Bấm "Đăng nhập" bằng mã CTV + SĐT. Quên mã thì nhắn Zalo shop nhé.');
    var so = ds.reduce(function (m, x) { var n = +(x.ma.match(/\d+$/) || [0])[0]; return Math.max(m, n); }, 0) + 1;
    var ma = 'CTV' + (so < 1000 ? ('00' + so).slice(-3) : so);
    var sh = shCtv_(), C = colCtv_(), D = colDon_(), row = [];
    for (var i = 0; i < C.n; i++) row.push('');
    var dat = function (k, v) { if (C[k]) row[C[k] - 1] = v; };
    dat('ma', ma); dat('ten', ten); dat('loai', loai); dat('sdt', "'" + sdt); dat('zalo', "'" + zalo); dat('tenZalo', tenZalo); dat('ngay', new Date()); dat('khoa', false);
    sh.appendRow(row);
    var r = sh.getLastRow(), A = chu_(C.ma) + r, ref = function (k) { return "'" + TAB_DON + "'!" + chu_(D[k]) + ':' + chu_(D[k]); };
    if (C.khoa) sh.getRange(r, C.khoa).insertCheckboxes();
    if (C.traHet) sh.getRange(r, C.traHet).insertCheckboxes();
    if (C.soDon && D.maCtv && D.huy) sh.getRange(r, C.soDon).setFormula('=COUNTIFS(' + ref('maCtv') + ';' + A + ';' + ref('huy') + ';FALSE)');
    if (C.laiChua && D.laiTinh) sh.getRange(r, C.laiChua).setFormula('=SUMIFS(' + ref('laiTinh') + ';' + ref('maCtv') + ';' + A + ';' + ref('daTra') + ';FALSE)');
    if (C.laiDa && D.laiTinh) sh.getRange(r, C.laiDa).setFormula('=SUMIFS(' + ref('laiTinh') + ';' + ref('maCtv') + ';' + A + ';' + ref('daTra') + ';TRUE)');
    guiEmail_('🙋 CTV mới đăng ký: ' + ma + ' · ' + ten, [['Mã CTV', ma], ['Họ và tên', ten], ['Loại CTV', loai], ['SĐT', sdt], ['Số Zalo', zalo], ['Tên Zalo', tenZalo],
      ['Nếu đăng ký sai / trùng', 'Tick "Khoá" ở dòng CTV đó trong tab CTV']]);
    return { ok: true, ctv: { ma: ma, ten: ten, loai: loai, sdt: sdt, zalo: zalo, tenZalo: tenZalo } };
  } finally { lock.releaseLock(); }
}

/* ---------- Đặt đơn ---------- */
function datDon_(p) {
  var c = xacThuc_(p), k = p.khach || {}, items = p.items || [];
  if (typeof items === 'string') items = JSON.parse(items);
  if (typeof k === 'string') k = JSON.parse(k);
  var ten = String(k.name || '').trim(), sdt = sdt_(k.phone), tinh = String(k.province || '').trim(), phuong = String(k.ward || '').trim(), soNha = String(k.street || '').trim();
  if (ten.length < 2) throw new Error('Thiếu tên khách');
  if (!/^0\d{9}$/.test(sdt)) throw new Error('SĐT khách cần 10 số, bắt đầu bằng 0');
  if (!tinh || !phuong || !soNha) throw new Error('Thiếu địa chỉ khách');
  if (!items.length) throw new Error('Chưa chọn giày');
  var thu = giaSo_(p.thu), full = p.pay === 'full';
  if (!(thu > 0)) throw new Error('Nhập số tiền thu của khách');

  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var sh = shDon_(), D = colDon_();
    if (p.uid && sh.getLastRow() > 1) {                // chống gửi trùng (bấm 2 lần / mạng chậm gửi lại)
      var cu = sh.getRange(2, D.maDon, sh.getLastRow() - 1, 1).getValues(), he = sh.getRange(2, D.heThong, sh.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < cu.length; i++) if (String(he[i][0]).indexOf('uid:' + p.uid) >= 0) return { ok: true, maDon: String(cu[i][0]), trung: true };
    }
    // Giá gốc + ảnh lấy từ Kho giày (không tin giá web gửi lên)
    var kh = kho_(), goc = 0, soDoi = 0;
    items = items.map(function (it) {
      var qty = Math.max(1, Math.floor(+it.qty || 1)), r = -1;
      for (var i = 1; i < kh.v.length; i++) {
        var ma = kh.ma >= 0 ? String(kh.v[i][kh.ma]).trim() : '';
        if ((it.id && ma === String(it.id)) || (!ma && String(kh.v[i][kh.ten]).trim() === it.name)) { r = i; break; }
      }
      if (r < 0) throw new Error((it.name || it.id) + ' không còn trong kho. Tải lại trang nhé.');
      var row = kh.v[r], gia = giaSo_(kh.giaCtv >= 0 && row[kh.giaCtv] !== '' ? row[kh.giaCtv] : row[kh.gia]);
      var sl = kh.sl >= 0 ? slMap_(row[kh.sl]) : null;
      if (!sl && sizes_(row[kh.size]).indexOf(+it.size) < 0) throw new Error(row[kh.ten] + ' không có size ' + it.size);
      goc += gia * qty; soDoi += qty;
      return { id: kh.ma >= 0 ? String(row[kh.ma]).trim() : '', name: String(row[kh.ten]).trim(), size: String(it.size), qty: qty, price: gia, img: anhUrl_(row[kh.anh]) };
    });
    // Ưu đãi riêng CTV (cột "Giảm giá gốc/đôi" tab CTV): trừ vào tổng giá gốc lúc thanh toán
    var uuDai = Math.min(goc, (c.giam || 0) * soDoi); goc -= uuDai;
    if (thu < goc + PHI_SHIP) throw new Error('Tiền thu khách phải từ ' + (goc + PHI_SHIP).toLocaleString('vi-VN') + 'đ trở lên (giá gốc + 30K ship) để lãi không bị âm.');
    var loi = capNhatSL_(items, -1);
    if (loi) throw new Error('Hết hàng:\n' + loi + '\nTải lại trang để xem số lượng mới nhé.');

    var nw = new Date(), daCo = sh.getLastRow() > 1 ? sh.getRange(2, D.maDon, sh.getLastRow() - 1, 1).getValues().map(function (x) { return String(x[0]); }) : [], maDon;
    do { maDon = c.ma + '-' + Utilities.formatDate(nw, 'Asia/Ho_Chi_Minh', 'yyMMddHHmm') + Math.floor(Math.random() * 90 + 10); } while (daCo.indexOf(maDon) >= 0);
    var row2 = []; for (var j = 0; j < D.n; j++) row2.push('');
    var dat = function (key, v) { if (D[key]) row2[D[key] - 1] = v; };
    dat('thoiGian', nw); dat('maDon', maDon); dat('maCtv', c.ma); dat('tenCtv', c.ten);
    dat('sanPham', items.map(function (it, n) { return (n + 1) + ') ' + it.name + ' | size ' + it.size + ' | SL ' + it.qty; }).join('\n'));
    dat('soDoi', soDoi); dat('tenKhach', ten); dat('sdtKhach', "'" + sdt); dat('tinh', tinh); dat('phuong', phuong); dat('soNha', soNha);
    dat('ghiChu', String(k.note || '').trim()); dat('hinhThuc', full ? 'CK full' : 'COD'); dat('thu', thu); dat('goc', goc);
    dat('trangThai', full ? 'Chờ shop kiểm tra tiền CK' : 'Chờ shop duyệt'); dat('heThong', 'uid:' + (p.uid || maDon) + (uuDai ? ' | Ưu đãi CTV −' + uuDai.toLocaleString('vi-VN') + 'đ (đã trừ vào Giá gốc)' : ''));
    if (items[0].img) dat('anh', '=IMAGE("' + items[0].img.replace(/"/g, '') + '")');
    sh.appendRow(row2);
    var r = sh.getLastRow(), L = function (key) { return chu_(D[key]) + r; };
    sh.getRange(r, D.sanPham).setNote(JSON.stringify(items));
    ['freeship', 'duyet', 'giaoTC', 'daTra', 'huy'].forEach(function (key) { if (D[key]) sh.getRange(r, D[key]).insertCheckboxes(); });
    sh.getRange(r, D.shipTru).setFormula('=IF(' + L('freeship') + ';0;' + PHI_SHIP + ')');
    sh.getRange(r, D.laiDuKien).setFormula('=MAX(0;' + L('thu') + '-' + L('goc') + '-' + L('shipTru') + ')');   // lãi không bao giờ âm
    sh.getRange(r, D.thuCod).setFormula('=IF(' + L('hinhThuc') + '="CK full";0;' + L('thu') + ')');
    sh.getRange(r, D.laiTinh).setFormula('=IF(AND(' + L('giaoTC') + ';NOT(' + L('huy') + '));' + L('laiDuKien') + ';0)');
    sh.setRowHeight(r, 90);
    SpreadsheetApp.flush();
    ganLinkAnhDon_(r);
    guiEmail_('🛒 Đơn CTV mới ' + maDon + ' · ' + c.ma + ' ' + c.ten + ' · ' + (full ? 'CK full' : 'COD'), [
      ['Mã đơn nội bộ', maDon], ['CTV', c.ma + ' · ' + c.ten + ' · ' + c.sdt],
      ['Giày', items.map(function (it) { return it.name + ' | size ' + it.size + ' × ' + it.qty; }).join('\n')],
      ['Khách', ten + ' · ' + sdt], ['Địa chỉ', [soNha, phuong, tinh].join(', ')], ['Ghi chú', String(k.note || '')],
      ['Hình thức', full ? 'Khách CK full cho shop (kiểm tra tiền rồi mới Duyệt)' : 'COD — shipper thu ' + thu.toLocaleString('vi-VN') + 'đ'],
      ['Thu của khách', thu.toLocaleString('vi-VN') + 'đ'], ['Giá gốc', goc.toLocaleString('vi-VN') + 'đ' + (uuDai ? ' (đã trừ ưu đãi CTV ' + uuDai.toLocaleString('vi-VN') + 'đ)' : '')], ['Lãi dự kiến CTV', (thu - goc - PHI_SHIP).toLocaleString('vi-VN') + 'đ'],
      ['Việc cần làm', 'Mở Sheet → kiểm tra → tick "Duyệt" để gửi GHTK']]);
    return { ok: true, maDon: maDon, uuDai: uuDai, goc: goc, thu: thu, ship: PHI_SHIP, lai: thu - goc - PHI_SHIP, cod: full ? 0 : thu };
  } finally { lock.releaseLock(); }
}

/* ---------- Đơn của tôi + tổng lãi ---------- */
var FINAL_ = /đã giao|đối soát|hủy|huỷ|đã trả hàng|hoàn thành/i;
function thanhCong_(order, text) {
  var st = order && +order.status;
  if (st === 5 || st === 6) return true;
  if (st) return false;
  return /đã giao|đã đối soát/i.test(text) && !/trả hàng|hoàn|không giao/i.test(text);
}
/* Tra cứu đơn của chính CTV theo SĐT khách hoặc mã vận đơn (đủ mã hoặc dãy số cuối) */
function traCuu_(p) {
  var raw = String(p.q || '').toUpperCase().replace(/\s/g, '');
  if (raw.length < 6) throw new Error('Nhập SĐT khách hoặc mã vận đơn nhé');
  var mode = /^(0|84)\d{8,10}$/.test(raw) ? 'phone' : /^\d{6,}$/.test(raw) ? 'suffix' : 'label', ph = sdt_(raw).slice(-9);
  var kq = donCuaToi_(p, function (sdt, label) {
    label = String(label || '').toUpperCase();
    if (mode === 'phone') return sdt_(sdt).slice(-9) === ph;
    if (!label) return false;
    if (mode === 'suffix') return label === raw || label.slice(-(raw.length + 1)) === '.' + raw || label.slice(-raw.length) === raw;
    return label === raw;
  });
  return { ok: true, orders: kq.orders };
}
/* CTV tự sửa: CHỈ số Zalo và tên Zalo. Họ tên, loại CTV không đổi được (shop sửa tay trong Sheet nếu cần). */
function suaThongTin_(p) {
  var c = xacThuc_(p), zalo = sdt_(p.zalo), tenZalo = String(p.tenZalo || '').trim();
  if (!/^0\d{9}$/.test(zalo)) throw new Error('Số Zalo cần 10 số');
  if (!tenZalo) throw new Error('Nhập tên Zalo nhé');
  var sh = shCtv_(), C = colCtv_();
  if (C.zalo) sh.getRange(c.row, C.zalo).setValue("'" + zalo);
  if (C.tenZalo) sh.getRange(c.row, C.tenZalo).setValue(tenZalo);
  c.zalo = zalo; c.tenZalo = tenZalo;
  return { ok: true, ctv: congKhai_(c) };
}
/* Đổi SĐT đăng nhập: đơn & lãi gắn theo MÃ CTV nên tự chuyển hết sang SĐT mới. Ghi lịch sử vào cột Ghi chú. */
function doiSdt_(p) {
  var c = xacThuc_(p), moi = sdt_(p.sdtMoi);
  if (!/^0\d{9}$/.test(moi)) throw new Error('SĐT mới cần 10 số, bắt đầu bằng 0');
  if (moi === c.sdt) throw new Error('SĐT mới trùng SĐT cũ');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (dsCtv_().some(function (x) { return x.sdt === moi; })) throw new Error('SĐT mới đã có CTV khác dùng');
    var sh = shCtv_(), C = colCtv_();
    sh.getRange(c.row, C.sdt).setValue("'" + moi);
    if (C.ghiChu) { var gc = String(sh.getRange(c.row, C.ghiChu).getValue() || ''); sh.getRange(c.row, C.ghiChu).setValue((gc ? gc + ' | ' : '') + 'Đổi SĐT ' + c.sdt + ' → ' + moi + ' lúc ' + gio_()); }
    // đếm đơn + lãi đã chuyển (đơn gắn theo mã CTV, không cần sửa từng đơn)
    var D = colDon_(), v = shDon_().getDataRange().getValues(), n = 0, chua = 0, da = 0;
    for (var i = 1; i < v.length; i++) {
      if (String(v[i][D.maCtv - 1]).trim().toUpperCase() !== c.ma) continue;
      n++; var l = +v[i][D.laiTinh - 1] || 0; if (v[i][D.daTra - 1] === true) da += l; else chua += l;
    }
    c.sdt = moi;
    return { ok: true, ctv: congKhai_(c), soDon: n, laiChua: chua, laiDa: da };
  } finally { lock.releaseLock(); }
}
function donCuaToi_(p, loc) {
  var c = xacThuc_(p), sh = shDon_(), D = colDon_(), v = sh.getDataRange().getValues(), out = [], sum = { chua: 0, da: 0, cho: 0, soDon: 0, tc: 0 };
  var coToken = !!token_(), hoi = 0, tu = Date.now() - 45 * 864e5;
  for (var i = v.length - 1; i >= 1; i--) {
    var r = v[i], g = function (k) { return D[k] ? r[D[k] - 1] : ''; };
    if (String(g('maCtv')).trim().toUpperCase() !== c.ma) continue;
    if (loc && !loc(g('sdtKhach'), g('maVanDon'))) continue;
    var label = String(g('maVanDon') || '').trim(), st = String(g('trangThai') || ''), huy = g('huy') === true, tc = g('giaoTC') === true;
    // hỏi trực tiếp GHTK (đơn chưa xong, 45 ngày gần nhất, tối đa 15 đơn/lần)
    if (label && coToken && !huy && !tc && !FINAL_.test(st) && hoi < 15 && (!(g('thoiGian') instanceof Date) || g('thoiGian').getTime() > tu)) {
      hoi++;
      try {
        var d = goiGhtk_('get', '/services/shipment/v2/' + encodeURIComponent(label));
        if (d.success && d.order) {
          st = d.order.status_text || st;
          sh.getRange(i + 1, D.trangThai).setValue(st);
          if (thanhCong_(d.order, st)) { tc = true; sh.getRange(i + 1, D.giaoTC).setValue(true); }
        }
      } catch (x) {}
    }
    var lai = +g('laiDuKien') || 0;
    if (tc && !huy && lai === 0) lai = (+g('thu') || 0) - (+g('goc') || 0) - (+g('shipTru') || 0);
    var daTra = g('daTra') === true;
    if (!huy) {
      sum.soDon++;
      if (tc) { sum.tc++; if (daTra) sum.da += lai; else sum.chua += lai; }
      else if (!/hủy|huỷ|trả hàng|hoàn hàng/i.test(st)) sum.cho += lai;
    }
    var items = []; try { items = JSON.parse(sh.getRange(i + 1, D.sanPham).getNote() || '[]'); } catch (x) {}
    out.push({ maDon: String(g('maDon')), time: g('thoiGian'), items: items.length ? items : String(g('sanPham')),
      khach: String(g('tenKhach')), sdt: sdt_(g('sdtKhach')), ghiChu: String(g('ghiChu') || ''), diaChi: [g('soNha'), g('phuong'), g('tinh')].filter(String).join(', '),
      pay: String(g('hinhThuc')), thu: +g('thu') || 0, goc: +g('goc') || 0, ship: +g('shipTru') || 0, freeship: g('freeship') === true, lai: lai,
      cod: +g('thuCod') || 0, duyet: g('duyet') === true, label: label, status: huy ? 'Đơn đã huỷ' : (label ? st : (g('duyet') === true ? 'Shop đã duyệt, đang tạo vận đơn' : st || 'Chờ shop duyệt')),
      tc: tc, huy: huy, daTra: daTra, ngayTra: g('ngayTra') });
  }
  return { ok: true, ctv: congKhai_(c), sum: sum, orders: out };
}

/* ================= LINK ẢNH ĐƠN GỬI NGƯỜI ĐÓNG ================= */
function ganLinkAnhDon_(row) {
  var sh = shDon_(), D = colDon_();
  if (!D.anhDon) return;
  var v = sh.getRange(row, 1, 1, D.n).getValues()[0], g = function (k) { return D[k] ? v[D[k] - 1] : ''; };
  if (!g('tenKhach')) return;
  var items = []; try { items = JSON.parse(sh.getRange(row, D.sanPham).getNote() || '[]'); } catch (e) {}
  var d = { n: g('tenKhach'), p: sdt_(g('sdtKhach')), a: [g('soNha'), g('phuong'), g('tinh')].filter(String).join(', '), g: g('ghiChu'),
    c: +g('thuCod') || 0, h: g('hinhThuc') === 'CK full' ? 'full' : 'cod', k: g('maCtv'), m: g('maDon'),
    d: g('thoiGian') instanceof Date ? Utilities.formatDate(g('thoiGian'), 'Asia/Ho_Chi_Minh', 'HH:mm dd/MM') : String(g('thoiGian')),
    v: String(g('maVanDon') || '').split('.').pop().replace(/\D/g, '').slice(-6),
    i: items.map(function (it) { return [it.name, it.size, +it.qty || 1]; }), ii: items.map(function (it) { return it.img || ''; }) };
  var url = WEB_ANH_DON + '?d=' + Utilities.base64EncodeWebSafe(JSON.stringify(d), Utilities.Charset.UTF_8);
  sh.getRange(row, D.anhDon).setFormula('=HYPERLINK("' + url + '";"📷 Mở ảnh đơn")');
}
function taoLinkTatCa() {
  for (var r = 2; r <= shDon_().getLastRow(); r++) ganLinkAnhDon_(r);
  baoCao_('Đã tạo lại link ảnh đơn cho tất cả đơn.');
}

/* ================= CHỐT TRẢ LÃI (tick 1 lần cho cả CTV) =================
 * Tab CTV, cột "Trả hết lãi (tick)": tick → mọi đơn GIAO THÀNH CÔNG, chưa trả lãi của CTV đó được tick "Đã trả lãi" + ghi ngày.
 * Muốn bỏ đơn nào ra (chưa trả đơn đó) → vào tab Đơn CTV bỏ tick "Đã trả lãi" ở đơn đó (ngày trả tự xoá). */
function traHetLai_(ma) {
  var sh = shDon_(), D = colDon_(), v = sh.getDataRange().getValues(), n = 0, tong = 0, nay = new Date();
  for (var i = 1; i < v.length; i++) {
    var r = v[i];
    if (String(r[D.maCtv - 1]).trim().toUpperCase() !== ma || r[D.giaoTC - 1] !== true || r[D.huy - 1] === true || r[D.daTra - 1] === true) continue;
    sh.getRange(i + 1, D.daTra).setValue(true); sh.getRange(i + 1, D.ngayTra).setValue(nay);
    n++; tong += +r[D.laiTinh - 1] || 0;
  }
  return { n: n, tong: tong };
}
function chotTraLaiDong_(row) {
  var sh = shCtv_(), C = colCtv_(), ma = String(sh.getRange(row, C.ma).getValue()).trim().toUpperCase();
  sh.getRange(row, C.traHet).setValue(false);
  if (!ma) return;
  var kq = traHetLai_(ma), msg = kq.n ? 'Trả lãi ' + kq.tong.toLocaleString('vi-VN') + 'đ (' + kq.n + ' đơn) ngày ' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy') : '';
  if (msg && C.ghiChu) { var gc = String(sh.getRange(row, C.ghiChu).getValue() || ''); sh.getRange(row, C.ghiChu).setValue((gc ? gc + ' | ' : '') + msg); }
  try { ss_().toast(kq.n ? ma + ': ' + msg + '. Đơn nào chưa trả thì bỏ tick "Đã trả lãi" ở đơn đó.' : ma + ' không có đơn thành công nào chưa trả lãi.', '💰 Chốt trả lãi', 8); } catch (e) {}
  return kq;
}
function chotTraLai() {
  var ui = SpreadsheetApp.getUi(), r = ui.prompt('💰 Chốt trả lãi', 'Nhập mã CTV (vd CTV005):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var ma = r.getResponseText().trim().toUpperCase(); if (/^\d+$/.test(ma)) ma = 'CTV' + ('00' + ma).slice(-3);
  var c = dsCtv_().filter(function (x) { return x.ma === ma; })[0];
  if (!c) { ui.alert('Không có mã ' + ma); return; }
  // xem trước
  var D = colDon_(), v = shDon_().getDataRange().getValues(), n = 0, tong = 0;
  for (var i = 1; i < v.length; i++) if (String(v[i][D.maCtv - 1]).trim().toUpperCase() === ma && v[i][D.giaoTC - 1] === true && v[i][D.huy - 1] !== true && v[i][D.daTra - 1] !== true) { n++; tong += +v[i][D.laiTinh - 1] || 0; }
  if (!n) { ui.alert(ma + ' · ' + c.ten + ' không có đơn thành công nào chưa trả lãi.'); return; }
  if (ui.alert('Chốt trả lãi ' + ma + ' · ' + c.ten, n + ' đơn giao thành công chưa trả lãi, tổng ' + tong.toLocaleString('vi-VN') + 'đ.\nTick "Đã trả lãi" cho tất cả?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  chotTraLaiDong_(c.row);
}

/* ================= BÁO EMAIL ================= */
function h_(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function guiEmail_(tieuDe, dong) {
  if (!EMAIL_BAO_DON) return;
  try {
    var bang = dong.map(function (d) { return '<tr><td style="padding:6px 10px;color:#55706c;white-space:nowrap;vertical-align:top">' + h_(d[0]) + '</td><td style="padding:6px 10px;font-weight:600;white-space:pre-line">' + h_(d[1]) + '</td></tr>'; }).join('');
    var html = '<div style="font-family:Arial,sans-serif;max-width:560px"><h2 style="color:#0f766e;margin:0 0 10px">' + h_(tieuDe) + '</h2>' +
      '<table style="border-collapse:collapse;background:#f0fdfa;border-radius:10px;width:100%">' + bang + '</table>' +
      '<p><a href="' + ss_().getUrl() + '" style="display:inline-block;background:#0f766e;color:#fff;padding:10px 18px;border-radius:20px;text-decoration:none;font-weight:700">Mở Sheet Đơn CTV</a></p></div>';
    MailApp.sendEmail({ to: EMAIL_BAO_DON, subject: tieuDe, htmlBody: html, body: dong.map(function (d) { return d[0] + ': ' + d[1]; }).join('\n') + '\n\n' + ss_().getUrl() });
  } catch (e) { Logger.log('Email: ' + e.message); }
}
function thuEmail() {
  guiEmail_('✅ Thử email báo đơn CTV', [['Nội dung', 'Nếu bạn nhận được email này thì báo đơn đã chạy.'], ['Lúc', gio_()]]);
  baoCao_('Đã gửi email thử tới ' + EMAIL_BAO_DON + '. Kiểm tra hộp thư (cả mục Quảng cáo / Spam).');
}

/* ================= MENU ================= */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('🤝 CTV')
    .addItem('1. Cài đặt lần đầu (tạo tab, thêm cột Kho giày)', 'caiDatLanDau')
    .addItem('2. Nhập token GHTK (nếu cần)', 'nhapToken')
    .addItem('3. Kiểm tra kết nối GHTK', 'kiemTraKetNoi')
    .addItem('4. Bật tự động (tick Duyệt là gửi đơn, cập nhật mỗi giờ)', 'batTuDong')
    .addSeparator()
    .addItem('Gửi các đơn đã Duyệt chưa có mã vận đơn', 'guiDonDaDuyet')
    .addItem('Cập nhật trạng thái giao hàng ngay', 'capNhatTrangThai')
    .addItem('Tạo lại link ảnh đơn (tất cả)', 'taoLinkTatCa')
    .addItem('Thêm 1 đơn thử (không gửi GHTK)', 'testDon')
    .addItem('Gửi email thử (báo đơn qua Gmail)', 'thuEmail')
    .addSeparator()
    .addItem('💰 Chốt trả lãi cho 1 CTV', 'chotTraLai')
    .addToUi();
}

function caiDatLanDau() {
  var ss = ss_(), tao = function (ten, heads) {
    var sh = ss.getSheetByName(ten) || ss.insertSheet(ten);
    var H = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(function (h) { return String(h).trim(); });
    var thieu = heads.filter(function (h) { return H.indexOf(h) < 0; });
    if (!sh.getLastColumn() || !H.join('')) { sh.getRange(1, 1, 1, heads.length).setValues([heads]); }
    else if (thieu.length) sh.getRange(1, sh.getLastColumn() + 1, 1, thieu.length).setValues([thieu]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, sh.getLastColumn()).setFontWeight('bold').setBackground('#0f766e').setFontColor('#ffffff').setWrap(true).setVerticalAlignment('middle');
    return sh;
  };
  tao(TAB_DON, H_DON); tao(TAB_CTV, H_CTV);
  ss.setSpreadsheetTimeZone('Asia/Ho_Chi_Minh');
  var cd = ss.getSheetByName(TAB_CD) || ss.insertSheet(TAB_CD);
  if (!cd.getRange('A2').getValue()) {
    cd.getRange('A1:A16').setValues([['CÀI ĐẶT GHTK (web CTV)'], ['Token GHTK (để trống = dùng của sổ đơn khách lẻ)'], ['Mã shop (không bắt buộc)'], [''], ['Tick để kiểm tra kết nối'],
      ['Kết quả kiểm tra'], [''], ['Thử mã vận đơn'], ['GHTK trả về'], ['ĐỊA CHỈ LẤY HÀNG (để trống = dùng của sổ đơn khách lẻ)'], ['Tên người gửi'], ['SĐT shop'],
      ['Số nhà, đường, tổ dân phố'], ['Phường/Xã'], ['Tỉnh/Thành'], ['Quận/Huyện (cũ)']]);
  }
  cd.getRange('B5').insertCheckboxes();
  // Kho giày: thêm 3 cột ở CUỐI (web khách lẻ không bị ảnh hưởng)
  var kho = SpreadsheetApp.openById(KHO_GIAY_ID).getSheetByName('Kho giày'), k = kho_(), them = [];
  if (k.giaCtv < 0) {
    var c = kho.getLastColumn() + 1, n = kho.getLastRow() - 1;
    kho.getRange(1, c).setValue('Giá CTV');
    if (n > 0) kho.getRange(2, c, n, 1).setValues(kho.getRange(2, k.gia + 1, n, 1).getValues()).setNumberFormat('#,##0');
    them.push('Giá CTV');
  }
  if (k.sl < 0) { kho.getRange(1, kho.getLastColumn() + 1).setValue('Số lượng CTV (size:SL)'); them.push('Số lượng CTV'); }
  if (k.hienCtv < 0) {
    var c2 = kho.getLastColumn() + 1; kho.getRange(1, c2).setValue('Hiện web CTV');
    kho.getRange(2, c2, kho.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Có', 'Không'], true).setAllowInvalid(true).build());
    them.push('Hiện web CTV');
  }
  baoCao_('Xong! Đã có tab "Đơn CTV", "CTV", "Cài đặt GHTK".' + (them.length ? '\nĐã thêm vào Kho giày: ' + them.join(', ') : '\nKho giày đã có đủ 3 cột CTV.') +
    '\n\nTiếp theo: menu 🤝 CTV → 3. Kiểm tra kết nối GHTK → 4. Bật tự động.');
}

function nhapToken() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Token GHTK', 'Dán API Token của shop (khachhang.giaohangtietkiem.vn → Thông tin shop → Cấu hình API):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var r2 = ui.prompt('Mã shop GHTK', 'Mã shop dạng S1234567 (phần đầu mã vận đơn). Không biết thì để trống rồi bấm OK:', ui.ButtonSet.OK_CANCEL);
  if (r2.getSelectedButton() !== ui.Button.OK) return;
  var props = PropertiesService.getScriptProperties();
  props.setProperty('GHTK_TOKEN', r.getResponseText().trim());
  if (r2.getResponseText().trim()) props.setProperty('GHTK_SHOP_CODE', r2.getResponseText().trim());
  ui.alert('Đã lưu. Bấm "3. Kiểm tra kết nối GHTK" để thử.');
}

function batTuDong() {
  var ss = ss_();
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (['khiSuaSheet', 'capNhatTrangThai'].indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('khiSuaSheet').forSpreadsheet(ss).onEdit().create();
  ScriptApp.newTrigger('capNhatTrangThai').timeBased().everyHours(1).create();
  baoCao_('Đã bật:\n• Tick "Duyệt" → tự gửi đơn GHTK\n• Tick "Huỷ đơn" → trả lại số lượng vào Kho giày\n• Tick "Đã trả lãi" → tự ghi ngày trả\n• Mỗi giờ cập nhật trạng thái GHTK, giao thành công tự tính lãi');
}

function khiSuaSheet(e) {
  var r = e.range, sh = r.getSheet();
  if (sh.getName() === TAB_CD && r.getA1Notation() === 'B5' && r.getValue() === true) { kiemTraKetNoi(); return; }
  if (sh.getName() === TAB_CTV && r.getRow() >= 2) {
    var CC = colCtv_();
    if (CC.traHet && r.getColumn() === CC.traHet && r.getValue() === true) chotTraLaiDong_(r.getRow());
    return;
  }
  if (sh.getName() !== TAB_DON || r.getRow() < 2) return;
  var D = colDon_(), col = r.getColumn();
  for (var row = r.getRow(); row <= r.getLastRow(); row++) {
    var val = sh.getRange(row, col).getValue();
    if (col === D.duyet && val === true) { sh.getRange(row, D.trangThai).setValue('Đang gửi GHTK…'); guiMotDon_(row); }
    else if (col === D.huy) huyDon_(row, val === true);
    else if (col === D.daTra) sh.getRange(row, D.ngayTra).setValue(val === true ? new Date() : '');
    if (col !== D.anhDon && col !== D.daTra && col !== D.ngayTra) ganLinkAnhDon_(row);
  }
}
/** Tick Huỷ → cộng lại số lượng; bỏ tick → trừ lại (chỉ làm 1 lần mỗi chiều) */
function huyDon_(row, huy) {
  var sh = shDon_(), D = colDon_(), he = String(sh.getRange(row, D.heThong).getValue() || ''), daHoan = /\[đã hoàn SL\]/.test(he);
  if (huy === daHoan) return;
  var items = []; try { items = JSON.parse(sh.getRange(row, D.sanPham).getNote() || '[]'); } catch (x) {}
  if (!items.length) return;
  var loi = capNhatSL_(items, huy ? +1 : -1);
  if (loi) { sh.getRange(row, D.heThong).setValue(he + ' | Không trừ lại được: ' + loi); return; }
  sh.getRange(row, D.heThong).setValue(huy ? he + ' [đã hoàn SL]' : he.replace(/\s*\[đã hoàn SL\]/, ''));
  if (huy) sh.getRange(row, D.trangThai).setValue('Đơn đã huỷ');
}

function guiDonDaDuyet() { var n = guiDonDaDuyet_(); baoCao_(n ? 'Đã gửi ' + n + ' đơn sang GHTK. Xem cột Mã vận đơn / Ghi chú hệ thống.' : 'Không có đơn nào đã tick Duyệt mà chưa có mã vận đơn.'); }
/** Gửi GHTK mọi đơn đã tick Duyệt mà chưa có mã vận đơn (chạy cả trong cập nhật mỗi giờ — phòng khi tick trên điện thoại mà trigger không chạy) */
function guiDonDaDuyet_() {
  var sh = shDon_(), D = colDon_(), v = sh.getDataRange().getValues(), n = 0;
  for (var i = 1; i < v.length; i++) {
    if (v[i][D.duyet - 1] !== true || v[i][D.maVanDon - 1] || v[i][D.huy - 1] === true) continue;
    if (/^Lỗi gửi GHTK/.test(String(v[i][D.trangThai - 1] || ''))) continue;   // đã lỗi: sửa thông tin rồi bỏ tick Duyệt, tick lại
    guiMotDon_(i + 1); n++;
  }
  return n;
}

/* ================= GHTK ================= */
function goiGhtk_(method, path, body) {
  var tk = token_();
  if (!tk) throw new Error('Chưa có token GHTK (menu 🤝 CTV → 2)');
  var headers = { Token: tk }; if (maShop_()) headers['X-Client-Source'] = maShop_();
  var opt = { method: method, muteHttpExceptions: true, headers: headers, contentType: 'application/json' };
  if (body) opt.payload = JSON.stringify(body);
  var res = UrlFetchApp.fetch(GHTK_HOST + path, opt), txt = res.getContentText(), data;
  if (res.getResponseCode() === 403) throw new Error('GHTK từ chối (403): token hoặc mã shop chưa đúng.');
  try { data = JSON.parse(txt); } catch (err) { throw new Error('GHTK trả về ' + res.getResponseCode() + ': ' + txt.slice(0, 200)); }
  return data;
}
function kiemTraKetNoi() {
  var kq;
  try {
    var dc = diaChiLayHang_();
    if (!dc.pick_tel || !dc.pick_province) throw new Error('Chưa có địa chỉ lấy hàng (tab "Cài đặt GHTK" ô B11 → B15)');
    var d = goiGhtk_('get', '/services/shipment/fee?' + ['pick_province=' + encodeURIComponent(dc.pick_province), 'pick_district=' + encodeURIComponent(dc.pick_district),
      'pick_ward=' + encodeURIComponent(dc.pick_ward), 'province=' + encodeURIComponent('Hà Nội'), 'district=' + encodeURIComponent('Quận Hoàn Kiếm'),
      'ward=' + encodeURIComponent('Phường Hoàn Kiếm'), 'address=' + encodeURIComponent('1 Tràng Tiền'), 'weight=1000', 'value=100000', 'transport=road'].join('&'));
    kq = d.success ? '✅ Kết nối GHTK OK. Phí ship thử (đi Hà Nội, 1kg): ' + (d.fee && d.fee.fee) + 'đ' : '❌ GHTK báo lỗi: ' + (d.message || JSON.stringify(d)).slice(0, 300);
  } catch (err) { kq = '❌ ' + err.message; }
  kq += '  (lúc ' + gio_() + ')';
  var sh = ss_().getSheetByName(TAB_CD); if (sh) { sh.getRange('B6').setValue(kq); sh.getRange('B5').setValue(false); }
  baoCao_(kq); return kq;
}
function guiMotDon_(row) {
  var sh = shDon_(), D = colDon_(), v = sh.getRange(row, 1, 1, D.n).getValues()[0], g = function (k) { return v[D[k] - 1]; };
  var ghi = function (k, val) { sh.getRange(row, D[k]).setValue(val); };
  if (g('maVanDon') || g('huy') === true) return;
  try {
    var dc = diaChiLayHang_(), soDoi = +g('soDoi') || 1;
    var body = {
      products: [{ name: SAN_PHAM_GHTK.name, product_code: SAN_PHAM_GHTK.product_code, weight: CAN_NANG_MOI_DOI_KG, quantity: soDoi,
        price: Math.round((+g('thu') || 0) / soDoi) }],
      order: {
        id: String(g('maDon')),
        pick_name: dc.pick_name, pick_tel: dc.pick_tel, pick_address: dc.pick_address, pick_province: dc.pick_province, pick_district: dc.pick_district, pick_ward: dc.pick_ward,
        name: g('tenKhach'), tel: sdt_(g('sdtKhach')), address: g('soNha'), province: g('tinh'), district: '', ward: g('phuong'), hamlet: 'Khác',
        is_freeship: '1',                       // shop trả phí GHTK
        pick_money: +g('thuCod') || 0,          // shipper thu đúng số tiền CTV nhập (CK full = 0)
        value: +g('thu') || 0,
        note: g('ghiChu') || 'Cho xem hàng, không cho thử',
        transport: 'road'
      }
    };
    var d = goiGhtk_('post', '/services/shipment/order/?ver=1.5', body);
    if (d.success && d.order) {
      ghi('maVanDon', d.order.label); ghi('phiGhtk', d.order.fee || ''); ghi('trangThai', 'Đã gửi GHTK, chờ lấy hàng');
      ghi('heThong', String(g('heThong') || '') + ' | Tạo vận đơn lúc ' + gio_());
      SpreadsheetApp.flush(); ganLinkAnhDon_(row);
    } else { ghi('heThong', String(g('heThong') || '') + ' | Lỗi GHTK: ' + (d.message || JSON.stringify(d)).slice(0, 300)); ghi('trangThai', 'Lỗi gửi GHTK (xem Ghi chú hệ thống)'); }
  } catch (err) { ghi('heThong', String(g('heThong') || '') + ' | Lỗi GHTK: ' + err.message); ghi('trangThai', 'Lỗi gửi GHTK (xem Ghi chú hệ thống)'); }
}
/** Chạy mỗi giờ: hỏi GHTK trạng thái các đơn chưa xong; giao thành công → tick "Giao thành công" */
function capNhatTrangThai() {
  if (!token_()) return;
  try { guiDonDaDuyet_(); } catch (e) { Logger.log('Gửi đơn: ' + e.message); }
  var sh = shDon_(), D = colDon_(), v = sh.getDataRange().getValues(), batDau = Date.now();
  for (var i = 1; i < v.length; i++) {
    var label = v[i][D.maVanDon - 1], st = String(v[i][D.trangThai - 1] || '');
    if (!label || v[i][D.huy - 1] === true || v[i][D.giaoTC - 1] === true || FINAL_.test(st)) continue;
    if (Date.now() - batDau > 5 * 60 * 1000) break;
    try {
      var d = goiGhtk_('get', '/services/shipment/v2/' + encodeURIComponent(label));
      if (d.success && d.order) {
        var t = d.order.status_text || String(d.order.status);
        if (t !== st) sh.getRange(i + 1, D.trangThai).setValue(t);
        if (thanhCong_(d.order, t)) sh.getRange(i + 1, D.giaoTC).setValue(true);
      }
    } catch (err) { sh.getRange(i + 1, D.heThong).setValue(String(v[i][D.heThong - 1] || '').split(' | Lỗi cập nhật')[0] + ' | Lỗi cập nhật: ' + err.message); }
  }
}

/** Thêm 1 đơn thử: cần có ít nhất 1 CTV trong tab CTV. Lấy mẫu đầu tiên còn hàng trong Kho giày. */
function testDon() {
  var c = dsCtv_()[0];
  if (!c) { baoCao_('Chưa có CTV nào. Đăng ký 1 CTV trên web trước (hoặc gõ tay 1 dòng trong tab CTV).'); return; }
  var k = kho_(), r, size;
  for (r = 1; r < k.v.length; r++) {
    var m = k.sl >= 0 ? slMap_(k.v[r][k.sl]) : null;
    size = m ? Object.keys(m).filter(function (s) { return m[s] > 0; })[0] : sizes_(k.v[r][k.size])[0];
    if (size && String(k.v[r][k.ten]).trim()) break;
  }
  if (r >= k.v.length) { baoCao_('Kho giày không còn mẫu nào có size.'); return; }
  var kq = datDon_({ ma: c.ma, sdt: c.sdt, pay: 'cod', thu: 250000, uid: 'test-' + Date.now(),
    khach: { name: 'Khách THỬ', phone: '0900000000', province: 'Hà Nội', ward: 'Phường Hoàn Kiếm', street: '1 Tràng Tiền', note: 'ĐƠN THỬ - xoá đi' },
    items: [{ id: k.ma >= 0 ? String(k.v[r][k.ma]).trim() : '', name: String(k.v[r][k.ten]).trim(), size: size, qty: 1 }] });
  baoCao_('Đã thêm đơn thử ' + kq.maDon + '. Lãi dự kiến: ' + kq.lai + 'đ. Nhớ tick "Huỷ đơn" rồi xoá dòng thử (để trả lại số lượng).');
}

function baoCao_(msg) { try { SpreadsheetApp.getUi().alert(msg); } catch (e) { Logger.log(msg); } }
