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
    zaloGroup: "https://zalo.me/g/ymhuym827",
    phone: ""
  },
  // (Tuỳ chọn) URL Google Apps Script để đơn hàng tự lưu vào Google Sheet.
  // Xem hướng dẫn trong README.md. Để trống thì khách gửi đơn qua Zalo/Messenger.
  orderEndpoint: "https://script.google.com/macros/s/AKfycbwrs8TL8E5J1sQQl72vyJJR1jAN14Vm3zp85wfXUIQkgwU5uu1Odoa4Rz4Vs0L3qTwT/exec",
  // Địa chỉ công khai của thư mục web — dùng để Google Sheet hiện ảnh đôi giày trong đơn.
  // Link Google Sheet "Kho giày" (dạng CSV) — web đọc danh sách giày từ đây. Để "" thì dùng danh sách bên dưới.
  productSheet: "https://docs.google.com/spreadsheets/d/1QqG1nJ4uhhmGLW5oNXd3A4Yu8Z3kk_YIwZZSksHPU_s/gviz/tq?tqx=out:csv&sheet=Kho%20gi%C3%A0y",
  // Ảnh "Khách đã nhận hàng": tab Feedback trong Sheet Kho giày (cột A link ảnh Drive, cột B ghi chú)
  feedbackSheet: "https://docs.google.com/spreadsheets/d/1QqG1nJ4uhhmGLW5oNXd3A4Yu8Z3kk_YIwZZSksHPU_s/gviz/tq?tqx=out:csv&sheet=Feedback",
  feedback: [],
  imageBase: "https://raw.githubusercontent.com/ngohuonglan2003-lab/xagiaygiare/claude/optimistic-franklin-7vw7bp/shop-giay/"
};

/* =========================================================
   DANH SÁCH GIÀY — thêm / sửa / xoá từng dòng
   brand: hãng · price: giá (đồng) · sizes: các size còn
   imgs: danh sách ảnh, ảnh đầu là ảnh chính, các ảnh sau là ảnh chi tiết
   (Danh sách này chỉ dùng dự phòng khi không đọc được Google Sheet "Kho giày")
   tag: nhãn nhỏ (vd "Hot", "Mới", "Sale") · added: ngày lên mẫu
   ========================================================= */
window.PRODUCTS = [
  {"id": "adidas-campus-den-soc-trang", "name": "Adidas Campus 00s đen sọc trắng", "brand": "Adidas", "price": 170000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43, 44], "imgs": ["img/adidas-campus-den-soc-trang.jpg", "img/adidas-campus-den-soc-trang-2.jpg", "img/adidas-campus-den-soc-trang-3.jpg", "img/adidas-campus-den-soc-trang-4.jpg", "img/adidas-campus-den-soc-trang-5.jpg", "img/adidas-campus-den-soc-trang-6.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-11"},
  {"id": "mlb-mule-ny-den-monogram", "name": "MLB Mule NY đen monogram trắng", "brand": "MLB", "price": 130000, "sizes": [36, 37, 38, 39, 40], "imgs": ["img/mlb-mule-ny-den-monogram.jpg", "img/mlb-mule-ny-den-monogram-2.jpg", "img/mlb-mule-ny-den-monogram-3.jpg", "img/mlb-mule-ny-den-monogram-4.jpg", "img/mlb-mule-ny-den-monogram-5.jpg", "img/mlb-mule-ny-den-monogram-6.jpg", "img/mlb-mule-ny-den-monogram-7.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-11"},
  {"id": "mlb-mule-ny-denim-xanh-dam", "name": "MLB Mule NY denim xanh đậm monogram", "brand": "MLB", "price": 130000, "sizes": [35, 36, 37, 38, 39, 40], "imgs": ["img/mlb-mule-ny-denim-xanh-dam.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-11"},
  {"id": "mlb-mule-ny-den-logo-trang", "name": "MLB Mule NY đen logo trắng", "brand": "MLB", "price": 130000, "sizes": [35, 36, 37, 38], "imgs": ["img/mlb-mule-ny-den-logo-trang.jpg", "img/mlb-mule-ny-den-logo-trang-2.jpg", "img/mlb-mule-ny-den-logo-trang-3.jpg", "img/mlb-mule-ny-den-logo-trang-4.jpg", "img/mlb-mule-ny-den-logo-trang-5.jpg", "img/mlb-mule-ny-den-logo-trang-6.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-10"},
  {"id": "mlb-mule-ny-kem-logo-den", "name": "MLB Mule NY kem logo đen viền đỏ", "brand": "MLB", "price": 130000, "sizes": [35, 36, 37, 38, 39, 40], "imgs": ["img/mlb-mule-ny-kem-logo-den.jpg", "img/mlb-mule-ny-kem-logo-den-3.jpg", "img/mlb-mule-ny-kem-logo-den-4.jpg", "img/mlb-mule-ny-kem-logo-den-5.jpg", "img/mlb-mule-ny-kem-logo-den-6.jpg", "img/mlb-mule-ny-kem-logo-den-7.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-10"},
  {"id": "mlb-mule-ny-denim-xanh", "name": "MLB Mule NY denim xanh monogram", "brand": "MLB", "price": 130000, "sizes": [35, 36, 37, 38, 39, 40], "imgs": ["img/mlb-mule-ny-denim-xanh.jpg", "img/mlb-mule-ny-denim-xanh-3.jpg", "img/mlb-mule-ny-denim-xanh-4.jpg", "img/mlb-mule-ny-denim-xanh-5.jpg", "img/mlb-mule-ny-denim-xanh-6.jpg", "img/mlb-mule-ny-denim-xanh-7.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-10"},
  {"id": "mlb-mule-ny-be-monogram", "name": "MLB Mule NY be monogram xanh navy", "brand": "MLB", "price": 130000, "sizes": [35, 36, 37, 38, 39, 40], "imgs": ["img/mlb-mule-ny-be-monogram.jpg", "img/mlb-mule-ny-be-monogram-3.jpg", "img/mlb-mule-ny-be-monogram-4.jpg", "img/mlb-mule-ny-be-monogram-5.jpg", "img/mlb-mule-ny-be-monogram-6.jpg", "img/mlb-mule-ny-be-monogram-7.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-10"},
  {"id": "mlb-mule-ny-den-hoa-tiet", "name": "MLB Mule NY đen họa tiết chữ màu", "brand": "MLB", "price": 130000, "sizes": [36, 37, 38, 39, 40], "imgs": ["img/mlb-mule-ny-den-hoa-tiet.jpg", "img/mlb-mule-ny-den-hoa-tiet-2.jpg", "img/mlb-mule-ny-den-hoa-tiet-3.jpg", "img/mlb-mule-ny-den-hoa-tiet-4.jpg", "img/mlb-mule-ny-den-hoa-tiet-5.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-09"},
  {"id": "adidas-campus-xam-soc-do", "name": "Adidas Campus xám sọc đỏ", "brand": "Adidas", "price": 170000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43, 44], "imgs": ["img/adidas-campus-xam-soc-do.jpg", "img/adidas-campus-xam-soc-do-2.jpg", "img/adidas-campus-xam-soc-do-3.jpg", "img/adidas-campus-xam-soc-do-4.jpg", "img/adidas-campus-xam-soc-do-5.jpg", "img/adidas-campus-xam-soc-do-6.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-09"},
  {"id": "adidas-adifom-superstar-suc-trang", "name": "Adidas Adifom Superstar sục trắng", "brand": "Adidas", "price": 99000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0393.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-adifom-superstar-en", "name": "Adidas Adifom Superstar đen", "brand": "Adidas", "price": 130000, "sizes": [39, 40], "imgs": ["img/drive/IMG_0392.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-stan-smith-e-on-got-xanh-la", "name": "Adidas Stan Smith đế độn gót xanh lá", "brand": "Adidas", "price": 130000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0391.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-stan-smith-e-on-got-navy", "name": "Adidas Stan Smith đế độn gót navy", "brand": "Adidas", "price": 130000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0390.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "new-balance-ct-xam-xanh", "name": "New Balance CT xám xanh", "brand": "New Balance", "price": 130000, "sizes": [36], "imgs": ["img/drive/IMG_0386.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-chunky-la-trang-logo-xanh", "name": "MLB Chunky LA trắng logo xanh", "brand": "MLB", "price": 130000, "sizes": [41], "imgs": ["img/drive/IMG_0384.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-chunky-boston-kem-logo-b-nau", "name": "MLB Chunky Boston kem logo B nâu", "brand": "MLB", "price": 130000, "sizes": [41], "imgs": ["img/drive/IMG_0383.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-1970s-thap-co-o-man", "name": "Converse 1970s thấp cổ đỏ mận", "brand": "Converse", "price": 130000, "sizes": [40], "imgs": ["img/drive/IMG_0382.jpg", "img/drive/IMG_0355.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "new-balance-327-xam-trang", "name": "New Balance 327 xám trắng", "brand": "New Balance", "price": 130000, "sizes": [36], "imgs": ["img/drive/IMG_0381.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-kem-e-xanh-ngoc", "name": "Nike AF1 kem đế xanh ngọc", "brand": "Nike", "price": 130000, "sizes": [37], "imgs": ["img/drive/IMG_0380.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "amiri-skel-top-en-trang", "name": "Amiri Skel Top đen trắng", "brand": "Amiri", "price": 130000, "sizes": [36, 37, 42, 43, 44], "imgs": ["img/drive/IMG_0379.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-paint-splatter-xam", "name": "Nike AF1 Paint Splatter xám", "brand": "Nike", "price": 130000, "sizes": [38], "imgs": ["img/drive/IMG_0378.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-kem-swoosh-navy", "name": "Nike AF1 kem swoosh navy", "brand": "Nike", "price": 130000, "sizes": [37], "imgs": ["img/drive/IMG_0377.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "vans-style-36-kem-soc-o", "name": "Vans Style 36 kem sọc đỏ", "brand": "Vans", "price": 130000, "sizes": [38], "imgs": ["img/drive/IMG_0375.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-paisley-xam", "name": "Nike AF1 Paisley xám", "brand": "Nike", "price": 130000, "sizes": [38], "imgs": ["img/drive/IMG_0374.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-undefeated-kem-vien-xam", "name": "Nike AF1 Undefeated kem viền xám", "brand": "Nike", "price": 130000, "sizes": [36], "imgs": ["img/drive/IMG_0373.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-playball-suc-en-logo-ny", "name": "MLB Playball sục đen logo NY", "brand": "MLB", "price": 110000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0371.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-playball-suc-trang-logo-ny", "name": "MLB Playball sục trắng logo NY", "brand": "MLB", "price": 110000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0370.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "crocs-classic-trang", "name": "Crocs Classic trắng", "brand": "Crocs", "price": 70000, "sizes": [41, 42, 43], "imgs": ["img/drive/IMG_0369.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "vans-authentic-trang-full", "name": "Vans Authentic trắng full", "brand": "Vans", "price": 110000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0368.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "crocs-classic-xam-be", "name": "Crocs Classic xám be", "brand": "Crocs", "price": 70000, "sizes": [39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0367.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "crocs-classic-en", "name": "Crocs Classic đen", "brand": "Crocs", "price": 70000, "sizes": [37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0366.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-chunky-ny-kem-logo-en", "name": "MLB Chunky NY kem logo đen", "brand": "MLB", "price": 130000, "sizes": [37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0365.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-chunky-ny-kem-got-hologram", "name": "MLB Chunky NY kem gót hologram", "brand": "MLB", "price": 130000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0364.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-chunky-boston-hong-be", "name": "MLB Chunky Boston hồng be", "brand": "MLB", "price": 130000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0363.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-1970s-cao-co-vang", "name": "Converse 1970s cao cổ vàng", "brand": "Converse", "price": 130000, "sizes": [42, 43, 44], "imgs": ["img/drive/IMG_0359.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-1970s-thap-co-vang", "name": "Converse 1970s thấp cổ vàng", "brand": "Converse", "price": 130000, "sizes": [35, 36, 37, 38, 42, 43, 44], "imgs": ["img/drive/IMG_0358.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "vans-era-x-fear-of-god", "name": "Vans Era x Fear of God", "brand": "Vans", "price": 130000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0357.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-1970s-cao-co-o-man", "name": "Converse 1970s cao cổ đỏ mận", "brand": "Converse", "price": 130000, "sizes": [35, 37, 40, 41, 42, 43, 44], "imgs": ["img/drive/IMG_0356.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-breaknet-en-soc-trang", "name": "Adidas Breaknet đen sọc trắng", "brand": "Adidas", "price": 130000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0351.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-x-lv-xanh-la", "name": "Nike AF1 x LV xanh lá", "brand": "Nike", "price": 110000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0350.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "lv-trainer-trang-xanh-la", "name": "LV Trainer trắng xanh lá", "brand": "Louis Vuitton", "price": 130000, "sizes": [37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0348.jpg", "img/lv-trainer-trang-xanh-la-2.jpg", "img/lv-trainer-trang-xanh-la-3.jpg", "img/lv-trainer-trang-xanh-la-4.jpg", "img/lv-trainer-trang-xanh-la-5.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "jordan-4-trang-xam-en", "name": "Jordan 4 trắng xám đen", "brand": "Jordan", "price": 110000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0346.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-hoops-en-soc-trang", "name": "Adidas Hoops đen sọc trắng", "brand": "Adidas", "price": 130000, "sizes": [38, 39, 40, 41, 42], "imgs": ["img/drive/IMG_0345.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-sb-dunk-xam-xanh-swoosh-vang", "name": "Nike SB Dunk xám xanh swoosh vàng", "brand": "Nike", "price": 110000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0341.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "vans-old-skool-en-kem", "name": "Vans Old Skool đen kem", "brand": "Vans", "price": 130000, "sizes": [36, 37, 38, 39, 40], "imgs": ["img/drive/IMG_0340.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-vai-bo-trang-en", "name": "Nike AF1 vải bố trắng đen", "brand": "Nike", "price": 110000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0339.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-suc-ap-got-trang-hoa-cuc", "name": "Converse sục đạp gót trắng hoa cúc", "brand": "Converse", "price": 99000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0338.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-stussy-kem-vai-bo-navy", "name": "Nike AF1 Stussy kem vải bố navy", "brand": "Nike", "price": 130000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0337.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-suc-ap-got-tim", "name": "Converse sục đạp gót tím", "brand": "Converse", "price": 99000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0336.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-jordan-suc-ap-got-navy-xam", "name": "Nike Jordan sục đạp gót navy xám", "brand": "Nike", "price": 110000, "sizes": [40, 41, 42, 43], "imgs": ["img/drive/IMG_0335.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-jordan-suc-ap-got-en-trang", "name": "Nike Jordan sục đạp gót đen trắng", "brand": "Nike", "price": 110000, "sizes": [40, 41, 42, 43], "imgs": ["img/drive/IMG_0334.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "gucci-ace-trang-theu-ong", "name": "Gucci Ace trắng thêu ong", "brand": "Gucci", "price": 130000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0333.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "gucci-ace-trang-soc-xanh-o", "name": "Gucci Ace trắng sọc xanh đỏ", "brand": "Gucci", "price": 130000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0331.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-yeezy-350-trang-full", "name": "Adidas Yeezy 350 trắng full", "brand": "Adidas", "price": 140000, "sizes": [40, 41, 42], "imgs": ["img/drive/IMG_0329.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-cao-co-en-hoa-cuc", "name": "Converse cao cổ đen hoa cúc", "brand": "Converse", "price": 99000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0328.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-dunk-low-hong-kem", "name": "Nike Dunk Low hồng kem", "brand": "Nike", "price": 140000, "sizes": [41, 42, 43, 44], "imgs": ["img/drive/IMG_0327.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-dunk-disrupt-en-trang", "name": "Nike Dunk Disrupt đen trắng", "brand": "Nike", "price": 130000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0326.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "dior-b27-be-nau", "name": "Dior B27 be nâu", "brand": "Dior", "price": 130000, "sizes": [38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0324.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "new-balance-ct-kem-xanh-nhat", "name": "New Balance CT kem xanh nhạt", "brand": "New Balance", "price": 130000, "sizes": [37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0322.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "jordan-1-low-kem-xanh-baby", "name": "Jordan 1 Low kem xanh baby", "brand": "Jordan", "price": 130000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0321.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-cao-co-e-on-xam", "name": "Converse cao cổ đế độn xám", "brand": "Converse", "price": 130000, "sizes": [36, 38], "imgs": ["img/drive/IMG_0360.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "jordan-1-cao-co-xanh-duong-navy", "name": "Jordan 1 cao cổ xanh dương navy", "brand": "Jordan", "price": 130000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0319.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "puma-palermo-en-soc-kem", "name": "Puma Palermo đen sọc kem", "brand": "Puma", "price": 130000, "sizes": [40, 41, 42, 43], "imgs": ["img/drive/IMG_0318.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "gucci-ace-xam-gg", "name": "Gucci Ace xám GG", "brand": "Gucci", "price": 130000, "sizes": [43, 44], "imgs": ["img/drive/IMG_0317.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "gucci-rhyton-kem", "name": "Gucci Rhyton kem", "brand": "Gucci", "price": 130000, "sizes": [40, 41, 42, 43], "imgs": ["img/drive/IMG_0316.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "gucci-screener-en-soc-xanh-o", "name": "Gucci Screener đen sọc xanh đỏ", "brand": "Gucci", "price": 130000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0315.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "gucci-screener-xanh-tim", "name": "Gucci Screener xanh tím", "brand": "Gucci", "price": 130000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0314.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "champion-en-soc-trang", "name": "Champion đen sọc trắng", "brand": "Champion", "price": 130000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43, 44], "imgs": ["img/drive/IMG_0313.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-samba-kem-soc-en-e-gum", "name": "Adidas Samba kem sọc đen đế gum", "brand": "Adidas", "price": 130000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0312.jpg", "img/adidas-samba-kem-soc-en-e-gum-2.jpg", "img/adidas-samba-kem-soc-en-e-gum-3.jpg", "img/adidas-samba-kem-soc-en-e-gum-4.jpg", "img/adidas-samba-kem-soc-en-e-gum-5.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "puma-palermo-trang-soc-en", "name": "Puma Palermo trắng sọc đen", "brand": "Puma", "price": 130000, "sizes": [41, 42, 43], "imgs": ["img/drive/IMG_0311.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-yeezy-700-wave-runner", "name": "Adidas Yeezy 700 Wave Runner", "brand": "Adidas", "price": 80000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0310.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-superstar-trang-soc-vang-gold", "name": "Adidas Superstar trắng sọc vàng gold", "brand": "Adidas", "price": 130000, "sizes": [36, 37, 38, 39, 43, 44], "imgs": ["img/drive/IMG_0309.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-dunk-low-paisley-en-trang", "name": "Nike Dunk Low Paisley đen trắng", "brand": "Nike", "price": 130000, "sizes": [39, 40, 41], "imgs": ["img/drive/IMG_0308.jpg", "img/nike-dunk-low-paisley-en-trang-2.jpg", "img/nike-dunk-low-paisley-en-trang-3.jpg", "img/nike-dunk-low-paisley-en-trang-4.jpg", "img/nike-dunk-low-paisley-en-trang-5.jpg", "img/nike-dunk-low-paisley-en-trang-6.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "vans-era-caro-en-trang", "name": "Vans Era caro đen trắng", "brand": "Vans", "price": 99000, "sizes": [36, 37, 38, 39, 40], "imgs": ["img/drive/IMG_0307.jpg", "img/vans-era-caro-en-trang-2.jpg", "img/vans-era-caro-en-trang-3.jpg", "img/vans-era-caro-en-trang-4.jpg", "img/vans-era-caro-en-trang-5.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "jordan-1-cao-co-hong-navy", "name": "Jordan 1 cao cổ hồng navy", "brand": "Jordan", "price": 120000, "sizes": [45], "imgs": ["img/drive/IMG_0385.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "vans-slip-on-caro-en-trang", "name": "Vans Slip-on caro đen trắng", "brand": "Vans", "price": 99000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0305.jpg", "img/vans-slip-on-caro-en-trang-2.jpg", "img/vans-slip-on-caro-en-trang-3.jpg", "img/vans-slip-on-caro-en-trang-4.jpg", "img/vans-slip-on-caro-en-trang-5.jpg", "img/vans-slip-on-caro-en-trang-6.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-kem-e-xanh-trong", "name": "Nike AF1 kem đế xanh trong", "brand": "Nike", "price": 140000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0304.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-rivalry-kem-soc-xanh-mint", "name": "Adidas Rivalry kem sọc xanh mint", "brand": "Adidas", "price": 140000, "sizes": [36], "imgs": ["img/drive/IMG_0303.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-en-hoa-cuc", "name": "Nike AF1 đen hoa cúc", "brand": "Nike", "price": 99000, "sizes": [36, 37, 38, 39], "imgs": ["img/drive/IMG_0302.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "dior-b27-kem-xam-nau", "name": "Dior B27 kem xám nâu", "brand": "Dior", "price": 130000, "sizes": [38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0301.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-en-vet-o", "name": "Nike AF1 đen vệt đỏ", "brand": "Nike", "price": 99000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0300.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-en-vet-vang", "name": "Nike AF1 đen vệt vàng", "brand": "Nike", "price": 99000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0299.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "dior-b27-trang-xam", "name": "Dior B27 trắng xám", "brand": "Dior", "price": 130000, "sizes": [42], "imgs": ["img/drive/IMG_0298.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-trang-full", "name": "Nike AF1 trắng full", "brand": "Nike", "price": 140000, "sizes": [36, 37, 38, 39, 40, 44], "imgs": ["img/drive/IMG_0297.jpg", "img/drive/IMG_0253.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-superstar-trang-soc-xanh-mint", "name": "Adidas Superstar trắng sọc xanh mint", "brand": "Adidas", "price": 130000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0296.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "new-balance-550-kem-xam", "name": "New Balance 550 kem xám", "brand": "New Balance", "price": 130000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0295.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "new-balance-550-trang-xanh-la", "name": "New Balance 550 trắng xanh lá", "brand": "New Balance", "price": 130000, "sizes": [36, 37], "imgs": ["img/drive/IMG_0294.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-30"},
  {"id": "dior-b27-xanh-navy", "name": "Dior B27 xanh navy", "brand": "Dior", "price": 130000, "sizes": [40, 41, 42, 43], "imgs": ["img/drive/IMG_0288.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "vans-x-fear-of-god-slip-on-en-kem", "name": "Vans x Fear of God slip-on đen kem", "brand": "Vans", "price": 130000, "sizes": [36, 37, 43, 44], "imgs": ["img/drive/IMG_0287.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "converse-1970s-cao-co-en", "name": "Converse 1970s cao cổ đen", "brand": "Converse", "price": 130000, "sizes": [35, 36, 37, 38], "imgs": ["img/drive/IMG_0286.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "jordan-1-cao-co-tim-than", "name": "Jordan 1 cao cổ tím than", "brand": "Jordan", "price": 130000, "sizes": [36, 37, 38], "imgs": ["img/drive/IMG_0285.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "jordan-1-cao-co-nau-mocha", "name": "Jordan 1 cao cổ nâu mocha", "brand": "Jordan", "price": 130000, "sizes": [42, 43, 44], "imgs": ["img/drive/IMG_0284.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "adidas-samba-trang-soc-en", "name": "Adidas Samba trắng sọc đen", "brand": "Adidas", "price": 130000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43], "imgs": ["img/drive/IMG_0283.jpg", "img/adidas-samba-trang-soc-en-2.jpg", "img/adidas-samba-trang-soc-en-3.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-kem-xanh-baby", "name": "Nike AF1 kem xanh baby", "brand": "Nike", "price": 130000, "sizes": [37, 38, 39], "imgs": ["img/drive/IMG_0252.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "nike-af1-kem-phoi-en-xanh", "name": "Nike AF1 kem phối đen xanh", "brand": "Nike", "price": 130000, "sizes": [36, 37, 38, 39, 40], "imgs": ["img/drive/IMG_0251.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "onitsuka-tiger-vang-soc-en", "name": "Onitsuka Tiger vàng sọc đen", "brand": "Onitsuka Tiger", "price": 130000, "sizes": [40, 41, 42], "imgs": ["img/drive/IMG_0250.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "onitsuka-tiger-trang-soc-xanh-la", "name": "Onitsuka Tiger trắng sọc xanh lá", "brand": "Onitsuka Tiger", "price": 130000, "sizes": [40, 41, 42], "imgs": ["img/drive/IMG_0249.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-30"},
  {"id": "mlb-01", "name": "MLB Mule NY đen đế kem", "brand": "MLB", "price": 110000, "sizes": [36, 37, 38, 39], "imgs": ["img/mlb-mule-den.jpg", "img/mlb-mule-den-2.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-20"},
  {"id": "mlb-02", "name": "MLB Mule NY trắng", "brand": "MLB", "price": 110000, "sizes": [36, 37, 38, 39], "imgs": ["img/mlb-mule-trang.jpg", "img/mlb-mule-trang-2.jpg"], "tag": "", "desc": "New full box", "added": "2026-11-20"},
  {"id": "ad-01", "name": "Adidas Stan Smith gót xanh", "brand": "Adidas", "price": 130000, "sizes": [36, 38], "imgs": ["img/adidas-stansmith.jpg", "img/adidas-stansmith-2.jpg"], "tag": "Sắp hết", "desc": "New full box", "added": "2026-11-20"},
  {"id": "adidas-superstar-trang-soc-bac", "name": "Adidas Superstar trắng sọc bạc", "brand": "Adidas", "price": 130000, "sizes": [42, 43, 44], "imgs": ["img/adidas-superstar-bac.jpg", "img/adidas-superstar-bac-2.jpg", "img/adidas-superstar-bac-3.jpg", "img/adidas-superstar-bac-4.jpg", "img/adidas-superstar-bac-5.jpg", "img/adidas-superstar-bac-6.jpg"], "tag": "", "desc": "New full box", "added": "2026-12-11"},
  {"id": "adidas-campus-nau-soc-trang", "name": "Adidas Campus 00s nâu sọc trắng", "brand": "Adidas", "price": 170000, "sizes": [36, 37, 38, 39, 40, 41, 42, 43, 44], "imgs": ["img/adidas-campus-nau-soc-trang.jpg", "img/adidas-campus-nau-soc-trang-2.jpg"], "tag": "Hàng mới về", "desc": "New full box", "added": "2026-12-11"},
  {"id": "jordan-1-low-xanh-duong-trang", "name": "Jordan 1 Low xanh dương trắng", "brand": "Jordan", "price": 130000, "sizes": [36, 37, 38, 39], "imgs": ["img/jordan-1-low-xanh-duong-trang.jpg", "img/jordan-1-low-xanh-duong-trang-2.jpg", "img/jordan-1-low-xanh-duong-trang-3.jpg", "img/jordan-1-low-xanh-duong-trang-4.jpg", "img/jordan-1-low-xanh-duong-trang-5.jpg"], "tag": "", "desc": "New full box", "added": "2026-12-11"}
];
