/* ============================================================================
   DỮ LIỆU TRUNG TÂM — WEBSITE NHÓM SAO VÀNG (75 NĂM VP CƠ QUAN CSĐT)
   Bạn có thể dễ dàng cập nhật ảnh thành viên, ảnh sản phẩm, video, đường dẫn
   hoặc nhạc nền trực tiếp tại tệp này mà không cần chỉnh sửa HTML/CSS.
   ============================================================================ */

window.SAO_VANG_DATA = {
  // Danh sách nhạc nền (mặc định tắt, nhấn nút Nhạc để phát và chuyển bài)
  playlist: [
    {
      title: "Chúng ta là chiến sĩ Công an",
      url: "audio/chung-ta-la-chien-si-cong-an.mp3"
    },
    {
      title: "Giữ cho cuộc sống bình yên",
      url: "audio/giu-cho-cuoc-song-binh-yen.mp3"
    },
    {
      title: "Tự hào người chiến sĩ Công an",
      url: "audio/tu-hao-nguoi-chien-si-cong-an.mp3"
    }
  ],

  // Danh sách chính xác 08 thành viên Nhóm Sao Vàng
  // Lưu ý: Không tự thêm chức vụ, thành tích hoặc nhiệm vụ cá nhân ngoài thông tin cung cấp.
  members: [
    {
      id: "01",
      rank: "Thượng tá",
      name: "Nguyễn Thị Hồng Thuỷ",
      fullName: "Thượng tá Nguyễn Thị Hồng Thuỷ",
      unit: "Phó trưởng Khoa Ngoại ngữ",
      dob: "26/9/1975",
      phone: "098 8530234",
      email: "hongthuy206875@gmail.com",
      image: "images/members/nguyen-thi-hong-thuy.jpg?v=20261228a"
    },
    {
      id: "02",
      rank: "Thượng tá",
      name: "Nguyễn Khắc Chiến",
      fullName: "Thượng tá Nguyễn Khắc Chiến",
      unit: "Giảng viên Khoa Toán – Tin học và Ứng dụng KHCN trong PCTP",
      dob: "6/10/1980",
      phone: "0918844630",
      email: "nkchienster@gmail.com",
      image: "images/members/nguyen-khac-chien.jpg?v=20261228a"
    },
    {
      id: "03",
      rank: "Đại uý",
      name: "Nguyễn Văn Thành",
      fullName: "Đại uý Nguyễn Văn Thành",
      unit: "Giảng viên Khoa Quản lý hành chính về trật tự xã hội",
      dob: "24/01/1989",
      phone: "0767977979",
      email: "vanthanhnguyen2401@gmail.com",
      image: "images/members/nguyen-van-thanh.jpg?v=20261228a"
    },
    {
      id: "04",
      rank: "Đại uý",
      name: "Nguyễn Văn Đào",
      fullName: "Đại uý Nguyễn Văn Đào",
      unit: "Khoa Cảnh sát vũ trang",
      dob: "07/10/1989",
      phone: "0988423344",
      email: "nguyendaoqsvt@gmail.com",
      image: "images/members/nguyen-van-dao.jpg?v=20261228a"
    },
    {
      id: "05",
      rank: "Đại uý",
      name: "Nguyễn Phan Hiền Anh",
      fullName: "Đại uý Nguyễn Phan Hiền Anh",
      unit: "Giảng viên Khoa Ngoại ngữ",
      dob: "04/05/1992",
      phone: "0935417888",
      email: "nguyenphanhienanh451992@gmail.com",
      image: "images/members/nguyen-phan-hien-anh.jpg?v=20261228a"
    },
    {
      id: "06",
      rank: "Học viên",
      name: "Lê Tuấn Tài",
      fullName: "Học viên Lê Tuấn Tài",
      unit: "B2 QLHC D33S",
      dob: "14/05/2005",
      phone: "0968833875",
      email: "tailetuan145@gmail.com",
      image: "images/members/le-tuan-tai.jpg?v=20261228a"
    },
    {
      id: "07",
      rank: "Học viên",
      name: "Lê Đình Phúc",
      fullName: "Học viên Lê Đình Phúc",
      unit: "B2 QLHC D33S",
      dob: "23/06/2003",
      phone: "0962944901",
      email: "phucdinh1570@gmail.com",
      image: "images/members/le-dinh-phuc.jpg?v=20261228a"
    },
    {
      id: "08",
      rank: "Học viên",
      name: "Trịnh Long Vũ",
      fullName: "Học viên Trịnh Long Vũ",
      unit: "B3 ĐTHS D34",
      dob: "17/10/2006",
      phone: "0972831679",
      email: "vuvu171006@gmail.com",
      image: "images/members/trinh-long-vu.jpg?v=20261228a"
    }
  ],

  // 04 nhóm sản phẩm dự thi
  productGroups: [
    { key: "all", label: "Tất cả sản phẩm", shortLabel: "Tất cả" },
    { key: "A", label: "Nhóm A – Ấn phẩm và tư liệu", shortLabel: "Nhóm A" },
    { key: "B", label: "Nhóm B – Không gian và sản phẩm trưng bày", shortLabel: "Nhóm B" },
    { key: "C", label: "Nhóm C – Ứng dụng công nghệ số", shortLabel: "Nhóm C" },
    { key: "D", label: "Nhóm D – Sản phẩm truyền thông", shortLabel: "Nhóm D" }
  ],

  // Danh sách 13 sản phẩm dự thi
  // Lưu ý: Không hiển thị tên người thực hiện hoặc phân công cá nhân.
  // Chỉ 2 sản phẩm Nhóm C có gắn liên kết chính thức. Các sản phẩm còn lại sẵn sàng bổ sung sau.
  products: [
    // NHÓM A – ẤN PHẨM VÀ TƯ LIỆU
    {
      id: "01",
      group: "A",
      groupName: "Nhóm A – Ấn phẩm và tư liệu",
      title: "03 tranh chủ đề",
      description: "Bộ ba tranh trưng bày tái hiện chiều sâu lịch sử, tinh thần truyền thống và khát vọng tiếp nối qua 75 năm xây dựng, trưởng thành.",
      image: "images/products/p01.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "02",
      group: "A",
      groupName: "Nhóm A – Ấn phẩm và tư liệu",
      title: "Bộ thẻ chiến công",
      description: "Hệ thống thẻ tư liệu chọn lọc, trình bày trang trọng các chiến công và dấu ấn tiêu biểu trong chặng đường lịch sử 75 năm.",
      image: "images/products/p02.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "03",
      group: "A",
      groupName: "Nhóm A – Ấn phẩm và tư liệu",
      title: "Bộ thẻ lãnh đạo",
      description: "Bộ thẻ giới thiệu hệ thống, trang nghiêm theo phong cách lưu trữ lịch sử, phục vụ tra cứu và trưng bày trực quan.",
      image: "images/products/p03.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "04",
      group: "A",
      groupName: "Nhóm A – Ấn phẩm và tư liệu",
      title: "Sách ảnh",
      description: "Ấn phẩm tổng hợp tư liệu hình ảnh và các dấu mốc tiêu biểu của lực lượng Văn phòng Cơ quan Cảnh sát điều tra giai đoạn 1951 – 2026.",
      image: "images/products/p04.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },

    // NHÓM B – KHÔNG GIAN VÀ SẢN PHẨM TRƯNG BÀY
    {
      id: "05",
      group: "B",
      groupName: "Nhóm B – Không gian và sản phẩm trưng bày",
      title: "Standee 1",
      description: "Ấn phẩm đứng khổ lớn định hình không gian trưng bày, tạo điểm nhấn thị giác trang nghiêm cho chủ đề kỷ niệm 75 năm.",
      image: "images/products/p05.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "06",
      group: "B",
      groupName: "Nhóm B – Không gian và sản phẩm trưng bày",
      title: "Standee 2",
      description: "Ấn phẩm đứng bổ trợ trong tổ hợp trưng bày, hệ thống hóa các thông điệp và dấu mốc lịch sử mạch lạc, dễ theo dõi.",
      image: "images/products/p06.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "07",
      group: "B",
      groupName: "Nhóm B – Không gian và sản phẩm trưng bày",
      title: "Bảng để sàn",
      description: "Bảng chỉ dẫn và giới thiệu chuyên đề đặt sàn, giúp người xem tiếp cận thông tin triển lãm thuận tiện và trực quan.",
      image: "images/products/p07.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "08",
      group: "B",
      groupName: "Nhóm B – Không gian và sản phẩm trưng bày",
      title: "Mô hình nhân vật",
      description: "Sản phẩm tạo hình trực quan góp phần làm sinh động không gian trưng bày và tăng chiều sâu trải nghiệm cho người tham quan.",
      image: "images/products/p08.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "09",
      group: "B",
      groupName: "Nhóm B – Không gian và sản phẩm trưng bày",
      title: "Mô hình bảo tàng 75 năm",
      description: "Mô hình không gian trưng bày thu nhỏ mô phỏng bố cục kiến trúc triển lãm kỷ niệm 75 năm Ngày truyền thống.",
      image: "images/products/p09.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },
    {
      id: "10",
      group: "B",
      groupName: "Nhóm B – Không gian và sản phẩm trưng bày",
      title: "Khung dòng thời gian",
      description: "Khung trưng bày theo trục lịch sử 31/12/1951 – 31/12/2026, giúp người xem bao quát các giai đoạn hình thành và phát triển.",
      image: "images/products/p10.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung tư liệu ảnh thực tế"
    },

    // NHÓM C – ỨNG DỤNG CÔNG NGHỆ SỐ
    {
      id: "11",
      group: "C",
      groupName: "Nhóm C – Ứng dụng công nghệ số",
      title: "Bảo tàng thực tế ảo VR",
      description: "Không gian tham quan thực tế ảo 360° tái hiện triển lãm kỷ niệm 75 năm, cho phép người xem di chuyển và khám phá trực tuyến sống động.",
      image: "images/products/p11.svg",
      linkUrl: "https://tailetuan145-ui.github.io/bao-tang-75-nam-csdt/vr.html",
      linkLabel: "TRẢI NGHIỆM NGAY",
      videoUrl: "",
      featured: true,
      statusNote: "Đang hoạt động trực tuyến"
    },
    {
      id: "12",
      group: "C",
      groupName: "Nhóm C – Ứng dụng công nghệ số",
      title: "Website bảo tàng",
      description: "Cổng thông tin bảo tàng số tích hợp tư liệu lịch sử, không gian trưng bày chuyên đề và khả năng tra cứu thuận tiện trên mọi thiết bị.",
      image: "images/products/p12.svg",
      linkUrl: "https://tailetuan145-ui.github.io/bao-tang-75-nam-csdt/",
      linkLabel: "TRẢI NGHIỆM NGAY",
      videoUrl: "",
      featured: true,
      statusNote: "Đang hoạt động trực tuyến"
    },

    // NHÓM D – SẢN PHẨM TRUYỀN THÔNG
    {
      id: "13",
      group: "D",
      groupName: "Nhóm D – Sản phẩm truyền thông",
      title: "Hệ thống video và thuyết minh",
      description: "Tổ hợp video tư liệu và nội dung thuyết minh kết nối cảm xúc, lan tỏa giá trị lịch sử và tinh thần truyền thống 75 năm đến người xem.",
      image: "images/products/p13.svg",
      linkUrl: "",
      videoUrl: "",
      featured: false,
      statusNote: "Sẵn sàng bổ sung video và audio thuyết minh"
    }
  ]
};
