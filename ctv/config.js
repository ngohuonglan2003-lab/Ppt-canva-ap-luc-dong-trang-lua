/* =========================================================
   CẤU HÌNH WEB CỘNG TÁC VIÊN (CTV) — sửa thông tin ở đây
   ========================================================= */
window.CTV = {
  name: "Xả Giày Giá Rẻ",
  // Link Apps Script của Sheet "Đơn CTV - Xả Giày Giá Rẻ" (dạng https://script.google.com/macros/s/.../exec)
  // Để trống thì web chỉ xem được kho, chưa đăng ký / đặt đơn được.
  apiUrl: "https://script.google.com/macros/s/AKfycbxhjhBiG29R5lLLC3_ajUuYDqe9jsc3l2fhLF5b-q1PAsdSJeLMorm7hnPRxET4ptM/exec",
  // Sheet "Kho giày" (dùng chung với web khách lẻ). Web CTV đọc thêm cột: Giá CTV, Số lượng CTV (size:SL), Hiện web CTV
  productSheet: "https://docs.google.com/spreadsheets/d/1QqG1nJ4uhhmGLW5oNXd3A4Yu8Z3kk_YIwZZSksHPU_s/gviz/tq?tqx=out:csv&sheet=Kho%20gi%C3%A0y",
  shipFee: 30000,            // phí ship trừ vào lãi mỗi đơn (shop tick Freeship thì không trừ)
  bank: {                    // tài khoản shop — khách "chuyển khoản full" chuyển vào đây
    bin: "VCB",              // mã ngân hàng cho VietQR
    bankName: "Vietcombank",
    accountNo: "0381000537053",
    accountName: "HOANG HIEU NHAN"
  },
  contact: {
    zalo: "0963483191",      // Zalo chính (chữ "nhắn Zalo shop" trong web)
    // Nút nhắn Zalo hiện cho CTV — chỉ hiện TÊN, không hiện số, không có nút gọi
    zalos: [
      { name: "Nhân", zalo: "0963483191" },
      { name: "Lan",  zalo: "0328770101" }
    ]
  },
  // Ảnh cũ trong thư mục shop-giay/img (đường dẫn tương đối trong Sheet)
  imageBase: "https://raw.githubusercontent.com/ngohuonglan2003-lab/xagiaygiare/claude/optimistic-franklin-7vw7bp/shop-giay/"
};
