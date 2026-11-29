/* =========================================================
   CẤU HÌNH SHOP — sửa thông tin ở đây
   ========================================================= */
window.SHOP = {
  name: "Xả Giày Giá Rẻ",
  slogan: "Giày nhiều mẫu · size đủ · new full box · ảnh shop tự chụp",
  shipFee: 30000,          // Ship COD GHTK đồng giá, bao nhiêu đôi cũng 30k
  depositPerPair: 30000,   // Cọc giữ hàng 30k / đôi
  bank: {
    bin: "BIDV",           // mã ngân hàng cho VietQR
    accountNo: "8849249410",
    accountName: "NGO HUONG LAN",
    bankName: "BIDV - Ngân hàng TMCP Đầu tư & Phát triển Việt Nam",
    staticQr: "img/qr-bidv.jpg"
  },
  contact: {
    // Điền SĐT Zalo của bạn (vd "0912345678") để hiện nút nhắn Zalo
    zalo: "",
    // Điền link Messenger / Facebook (vd "https://m.me/tenpage")
    messenger: "",
    // Link nhóm Zalo cộng đồng (nếu có)
    zaloGroup: "",
    phone: ""
  },
  // (Tuỳ chọn) URL Google Apps Script để đơn hàng tự lưu vào Google Sheet.
  // Xem hướng dẫn trong README.md. Để trống thì khách gửi đơn qua Zalo/Messenger.
  orderEndpoint: "",
  // Địa chỉ công khai của thư mục web — dùng để Google Sheet hiện ảnh đôi giày trong đơn.
  imageBase: "https://raw.githubusercontent.com/ngohuonglan2003-lab/Ppt-canva-ap-luc-dong-trang-lua/claude/optimistic-franklin-7vw7bp/shop-giay/"
};

/* =========================================================
   DANH SÁCH GIÀY — thêm / sửa / xoá từng dòng
   brand: hãng · price: giá (đồng) · sizes: các size còn
   img: đường dẫn ảnh (để "" nếu chưa có ảnh)
   tag: nhãn nhỏ (vd "Hot", "Mới", "Sale") · added: ngày lên mẫu
   ========================================================= */
window.PRODUCTS = [
  { id: "mlb-01", name: "MLB Mule NY đen đế kem",    brand: "MLB",      price: 110000, sizes: [36,37,38,39],             img: "img/mlb-mule-den.jpg",     tag: "Hot", added: "2026-11-20" },
  { id: "mlb-02", name: "MLB Mule NY trắng",         brand: "MLB",      price: 110000, sizes: [36,37,38,39],             img: "img/mlb-mule-trang.jpg",   tag: "",    added: "2026-11-20" },
  { id: "nk-01",  name: "Nike AF1 đen hoa cúc",      brand: "Nike",     price: 99000,  sizes: [36,37,38,39],             img: "img/nike-af1-hoacuc.jpg",  tag: "Sale",added: "2026-11-22" },
  { id: "nk-02",  name: "Nike AF1 đen vệt đỏ",       brand: "Nike",     price: 99000,  sizes: [36,37,38],                img: "img/nike-af1-do.jpg",      tag: "Sale",added: "2026-11-22" },
  { id: "nk-03",  name: "Nike AF1 đen vệt vàng",     brand: "Nike",     price: 99000,  sizes: [36,37,38],                img: "img/nike-af1-vang.jpg",    tag: "Sale",added: "2026-11-22" },
  { id: "ad-01",  name: "Adidas Stan Smith gót xanh",brand: "Adidas",   price: 130000, sizes: [36,38],                   img: "img/adidas-stansmith.jpg", tag: "",    added: "2026-11-25" },
  { id: "cp-01",  name: "Champion đen sọc trắng",    brand: "Champion", price: 130000, sizes: [36,37,38,39,40,41,42,43,44], img: "img/champion-den.jpg", tag: "Mới", added: "2026-11-27" },
  { id: "gt-01",  name: "Giày trắng nam (41–43)",    brand: "Khác",     price: 130000, sizes: [41,42,43],                img: "",                         tag: "Mới", added: "2026-11-28" },
  { id: "gt-02",  name: "Giày be phối nâu (38–43)",  brand: "Khác",     price: 130000, sizes: [38,39,40,41,42,43],       img: "",                         tag: "Mới", added: "2026-11-28" }
];
