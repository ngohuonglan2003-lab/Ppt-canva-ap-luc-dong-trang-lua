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
    zalo: "0328770101",
    // Tên hiện trên nút Zalo
    zaloName: "Ngô Hương Lan",
    // Điền link Messenger / Facebook (vd "https://m.me/tenpage")
    messenger: "",
    // Link nhóm Zalo cộng đồng (nếu có)
    zaloGroup: "",
    phone: ""
  },
  // (Tuỳ chọn) URL Google Apps Script để đơn hàng tự lưu vào Google Sheet.
  // Xem hướng dẫn trong README.md. Để trống thì khách gửi đơn qua Zalo/Messenger.
  orderEndpoint: "https://script.google.com/macros/s/AKfycbxNYcTg1o9zaEjodYMkB8KsKbJQ6YdMX9kZtS2DrKzGWofax8cC_orHC-1s6h5HE1Lp/exec",
  // Địa chỉ công khai của thư mục web — dùng để Google Sheet hiện ảnh đôi giày trong đơn.
  // Link Google Sheet "Kho giày" (dạng CSV) — web đọc danh sách giày từ đây. Để "" thì dùng danh sách bên dưới.
  productSheet: "https://docs.google.com/spreadsheets/d/1QqG1nJ4uhhmGLW5oNXd3A4Yu8Z3kk_YIwZZSksHPU_s/gviz/tq?tqx=out:csv&sheet=Kho%20gi%C3%A0y",
  imageBase: "https://raw.githubusercontent.com/ngohuonglan2003-lab/Ppt-canva-ap-luc-dong-trang-lua/claude/optimistic-franklin-7vw7bp/shop-giay/"
};

/* =========================================================
   DANH SÁCH GIÀY — thêm / sửa / xoá từng dòng
   brand: hãng · price: giá (đồng) · sizes: các size còn
   imgs: danh sách ảnh, ảnh đầu là ảnh chính, các ảnh sau là ảnh chi tiết
   (Danh sách này chỉ dùng dự phòng khi không đọc được Google Sheet "Kho giày")
   tag: nhãn nhỏ (vd "Hot", "Mới", "Sale") · added: ngày lên mẫu
   ========================================================= */
window.PRODUCTS = [
  { id: "mlb-01", name: "MLB Mule NY đen đế kem",    brand: "MLB",      price: 110000, sizes: [36,37,38,39],             imgs: ["img/mlb-mule-den.jpg", "img/mlb-mule-den-2.jpg"],     tag: "Hot", added: "2026-11-20" },
  { id: "mlb-02", name: "MLB Mule NY trắng",         brand: "MLB",      price: 110000, sizes: [36,37,38,39],             imgs: ["img/mlb-mule-trang.jpg", "img/mlb-mule-trang-2.jpg"],   tag: "",    added: "2026-11-20" },
  { id: "nk-01",  name: "Nike AF1 đen hoa cúc",      brand: "Nike",     price: 99000,  sizes: [36,37,38,39],             imgs: ["img/nike-af1-hoacuc.jpg", "img/nike-af1-hoacuc-2.jpg"],  tag: "Sale",added: "2026-11-22" },
  { id: "nk-02",  name: "Nike AF1 đen vệt đỏ",       brand: "Nike",     price: 99000,  sizes: [36,37,38],                imgs: ["img/nike-af1-do.jpg", "img/nike-af1-do-2.jpg"],      tag: "Sale",added: "2026-11-22" },
  { id: "nk-03",  name: "Nike AF1 đen vệt vàng",     brand: "Nike",     price: 99000,  sizes: [36,37,38],                imgs: ["img/nike-af1-vang.jpg", "img/nike-af1-vang-2.jpg"],    tag: "Sale",added: "2026-11-22" },
  { id: "ad-01",  name: "Adidas Stan Smith gót xanh",brand: "Adidas",   price: 130000, sizes: [36,38],                   imgs: ["img/adidas-stansmith.jpg", "img/adidas-stansmith-2.jpg"], tag: "",    added: "2026-11-25" },
  { id: "cp-01",  name: "Champion đen sọc trắng",    brand: "Champion", price: 130000, sizes: [36,37,38,39,40,41,42,43,44], imgs: ["img/champion-den.jpg", "img/champion-den-2.jpg"], tag: "Mới", added: "2026-11-27" },
  { id: "gt-01",  name: "Giày trắng nam (41–43)",    brand: "Khác",     price: 130000, sizes: [41,42,43],                imgs: [],                         tag: "Mới", added: "2026-11-28" },
  { id: "gt-02",  name: "Giày be phối nâu (38–43)",  brand: "Khác",     price: 130000, sizes: [38,39,40,41,42,43],       imgs: [],                         tag: "Mới", added: "2026-11-28" }
];
