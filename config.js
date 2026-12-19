/**
 * ============================================================================
 * CẤU HÌNH TRANG WEB KỶ NIỆM 2 NĂM - BÁO CÁO KIỂM TOÁN ĐỘC LẬP
 * ============================================================================
 * Bạn chỉ cần sửa thông tin và đường dẫn ảnh trong file này,
 * sau đó mở file index.html để xem thành quả!
 * (Nếu thay ảnh thật, hãy chép ảnh vào thư mục assets/images/ rồi đổi tên file bên dưới)
 */

window.MEOW_CONFIG = {
  // 1. THÔNG TIN CƠ BẢN & BỘ ĐẾM NGÀY
  meta: {
    reportCode: "HỒ SƠ SỐ: NT-19-12-2024",
    stampText: "TÀI LIỆU MẬT – BAN GIÁM ĐỐC MÈO",
    title: "BÁO CÁO KIỂM TOÁN ĐỘC LẬP",
    subtitle: "Đánh giá năng lực 730 ngày yêu đương & 180 ngày phụng sự Hoàng Thượng",
    introQuote:
      "Tuy mới chính thức về tiếp quản căn nhà này được 6 tháng, nhưng bằng nghiệp vụ sắc bén, chúng tôi đã rà soát lại toàn bộ 2 năm (730 ngày) hoạt động của hai nhân sự cấp dưới. Dưới đây là biên bản đánh giá năng lực trước khi quyết định có gia hạn hợp đồng yêu đương cho hai người hay không.",
    // Ngày bắt đầu yêu (YYYY-MM-DD) - mặc định cách hiện tại 730 ngày nếu để null
    loveStartDate: null,
    // Ngày đón 2 bé mèo về (YYYY-MM-DD) - mặc định cách hiện tại 180 ngày nếu để null
    catAdoptionDate: null,
    // Nếu muốn hiển thị số cố định thì điền số, để null để tự tính theo ngày ở trên
    fixedLoveDays: 730,
    fixedCatDays: 180,
    bottomVideo: "assets/video/v2.mp4"
  },

  // 2. CHỈ SỐ KPI TỔNG QUAN (CONCEPT 1)
  kpiSummary: [
    {
      label: "Độ chịu chi mua pate & hạt",
      score: "92/100",
      percent: 92,
      note: "Thỉnh thoảng vẫn lén mua trà sữa cho nhau trước khi mua cát"
    },
    {
      label: "Tần suất phát cơm chó trước mặt mèo",
      score: "99.9%",
      percent: 99,
      note: "Mức độ ô nhiễm thị giác cao, cần kiểm soát lại"
    },
    {
      label: "Khả năng nhường nhịn khi tranh cãi",
      score: "88/100",
      percent: 88,
      note: "Thường tự làm hòa sau khi đi ăn lẩu hoặc nhờ mèo làm cầu nối"
    }
  ],

  // 3. DANH SÁCH 4 NHÂN SỰ (2 BOSS + 2 CON SEN) - GÓC MUGSHOT TỘI PHẠM
  staffProfiles: [
    {
      id: "boss-1",
      roleBadge: "CHỦ TỊCH HĐQT",
      isBoss: true,
      name: "Boss Mướp (Sếp Lớn)",
      nickname: "Tên ở nhà: Cồ",
      heightCm: "42 cm (khi duỗi hết cỡ)",
      crime: "TỘI DANH: Đòi ăn không cho sen ngủ",
      heroPhoto: "assets/images/boss-chu-tich.png",
      photo: "assets/images/boss-1-no.jpg",
      stats: [
        { label: "Ăn và ngủ", value: 99 },
        { label: "Nhát gan", value: 95 }
      ],
      verdict: "Bình thường ăn no ngủ kỹ và siêu nhát gan, nhưng tới cữ đói là gọi sen dậy bằng mọi giá."
    },
    {
      id: "boss-2",
      roleBadge: "GIÁM ĐỐC TÀI CHÍNH",
      isBoss: true,
      name: "Boss Cam (Sếp Nhỏ)",
      nickname: "Tên ở nhà: Ting",
      heightCm: "24 cm (nhỏ có võ)",
      crime: "TỘI DANH: Kêu meo meo to",
      heroPhoto: "assets/images/boss-giam-doc.jpg",
      photo: "assets/images/boss-cam-lucifer.jpg",
      stats: [
        { label: "Uống sữa ọc ọc", value: 100 },
        { label: "Múa lửa nhảy hiphop", value: 98 }
      ],
      verdict: "Nhỏ mà có võ: giọng meo vang cả xóm, chuyên gia uống sữa ọc ọc rồi múa lửa nhảy hiphop."
    },
    {
      id: "human-1",
      roleBadge: "NHÂN SỰ CẤP DƯỚI #1",
      isBoss: false,
      name: "Anh (Con Sen Đực)",
      nickname: "Chuyên viên xúc cát & Mở nắp pate",
      heightCm: "182 cm",
      crime: "TỘI DANH: Lì và lười",
      photo: "assets/images/sen-nam.jpg",
      photoPosition: "center 30%",
      stats: [
        { label: "Độ nhường nhịn nóc nhà", value: 99 },
        { label: "Tốc độ xúc cát", value: 60 }
      ],
      verdict: "Chịu khó, biết nhường nhịn nóc nhà, nhưng thỉnh thoảng hơi lười."
    },
    {
      id: "human-2",
      roleBadge: "NHÂN SỰ CẤP DƯỚI #2",
      isBoss: false,
      name: "Em (Nóc Nhà / Con Sen Cái)",
      nickname: "Giám đốc ôm ấp & Chuyên gia chụp ảnh dìm hàng",
      heightCm: "159 cm",
      crime: "TỘI DANH: Nói 'ăn gì cũng được'",
      photo: "assets/images/sen-nu.jpg",
      photoPosition: "center 72%",
      stats: [
        { label: "Quyền lực trong nhà", value: 99 },
        { label: "Dễ dụ khi có đồ ăn ngon", value: 100 }
      ],
      verdict: "Quyền lực nhất nhà (chỉ sau Cồ & Ting), chuyên gia chụp ảnh dìm hàng và dễ dụ bằng đồ ăn ngon."
    }
  ],

  // 4. TIMELINE "18 THÁNG TIỀN SỬ" (CAMERA CHẠY BẰNG CƠM + POLAROID)
  timeline: [
    {
      date: "MÙA HẸN HÒ",
      catMoodEmoji: "😏",
      catMoodImage: "assets/images/cat-khinh-bi.jpg",
      catMoodLabel: "Mặt mèo khinh bỉ",
      catComment:
        "Giai đoạn này hai nhân sự ăn mặc rất lồng lộn, nói chuyện nhỏ nhẹ giả trân. Đáng tiếc là lúc đó chưa có sự giám sát của tụi tui.",
      photo: "assets/images/timeline-1.jpg",
      polaroidCaption: "Hồi mới quen — anh úp mặt, em che miệng cười",
      rotation: "-2deg"
    },
    {
      date: "CHI XÀI HOANG PHÍ",
      catMoodEmoji: "😾",
      catMoodImage: "assets/images/cat-tuc-gian.jpg",
      catMoodLabel: "Mặt mèo quạu",
      catComment:
        "Ghi nhận hành vi tiêu xài hoang phí cho bản thân thay vì để dành tiền mua pate dự trữ cho tương lai.",
      photo: "assets/images/timeline-2.jpg",
      polaroidCaption: "Đi net ăn chơi thả ga trước khi biết mùi dọn cát",
      rotation: "2.5deg"
    },
    {
      date: "ÔM ẤP TÌNH TỨ",
      catMoodEmoji: "😹",
      catMoodImage: "assets/images/cat-vui.jpg",
      catMoodLabel: "Mặt mèo híp mắt",
      catComment:
        "Bày đặt chụp photobooth ôm nhau tình tứ đồ đó! Lúc này chưa có tụi tui giám sát nên hai người mới rảnh rỗi tạo dáng ngon lành vậy thôi.",
      photo: "assets/images/timeline-3.jpg",
      polaroidCaption: "Chụp ảnh ôm nhau — diễn sâu như phim Hàn",
      rotation: "-1.5deg"
    },
    {
      date: "PHÁT CƠM CHÓ CẤP ĐỘ ĐỎ",
      catMoodEmoji: "🙀",
      catMoodImage: "assets/images/cat-bat-ngo.jpg",
      catMoodLabel: "Mặt mèo bất ngờ",
      catComment:
        "Á à! Bắt quả tang hun chụt chụt công khai gây ô nhiễm thị giác! Tội này không nộp ngay 2 hộp pate là Ban Giám Đốc không cho qua đâu!",
      photo: "assets/images/timeline-4.jpg",
      polaroidCaption: "Khoảnh khắc hun chụt chụt — ai nhắm mắt trước?",
      rotation: "2deg"
    },
    {
      date: "CHO MÈO LẠ ĂN",
      catMoodEmoji: "😾",
      catMoodImage: "assets/images/cat-tuc-gian.jpg",
      catMoodLabel: "Mặt mèo ghen tuông",
      catComment:
        "Chưa đón Cồ và Ting về mà đã lén lút ra đường đút súp thưởng cho mèo hàng xóm rồi! Bằng chứng rành rành không chối vào đâu được.",
      photo: "assets/images/timeline-stray-cat.jpg",
      portrait: true,
      polaroidCaption: "Lén đút súp thưởng cho mèo khác trước khi đón Boss",
      rotation: "2.2deg"
    },
    {
      date: "6 THÁNG TRƯỚC — NGÀY KHAI SÁNG",
      catMoodEmoji: "👑",
      catMoodImage: "assets/images/boss-chu-tich.png",
      catMoodLabel: "Hoàng Thượng đăng cơ",
      catComment:
        "Thời khắc lịch sử: Sếp chính thức dọn về nằm gọn giữa hai con sen. Từ đây chuỗi thức ăn trong nhà được thiết lập lại trật tự vĩnh viễn.",
      photo: "assets/images/timeline-5.jpg",
      portrait: true,
      polaroidCaption: "Chính thức mất chỗ nằm riêng, lên chức Con Sen",
      rotation: "-1.5deg"
    }
  ],

  // 5. BEFORE VS AFTER SLIDER
  beforeAfter: {
    beforeLabel: "CÒN THẮM THIẾT",
    afterLabel: "CÓ MÈO: ÔM MÈO",
    beforeImage: "assets/images/ba-before.jpg",
    afterImage: "assets/images/ba-after.jpg",
    caption: "Kéo thanh trượt để chứng kiến cảnh 'em bị mèo cướp bồ' sau 730 ngày."
  },

  // 7. BẢNG SO SÁNH 18 THÁNG ĐẦU VS 6 THÁNG CÓ BOSS
  comparisonTable: [
    {
      criteria: "Nội dung tin nhắn",
      before: "\"Nhớ em quá\", \"Tối nay ăn gì?\"",
      after: "Gửi ảnh mèo ngủ, báo cáo tình hình đi vệ sinh của mèo"
    },
    {
      criteria: "Ưu tiên tài chính",
      before: "Trà sữa, quà cáp, xem phim rạp",
      after: "Hạt, pate, cát vệ sinh, cần câu lông vũ"
    },
    {
      criteria: "Vị thế trong nhà",
      before: "Hai nhân vật chính ngôn tình",
      after: "Tụt xuống hạng 3 và hạng 4 trong chuỗi thức ăn"
    },
    {
      criteria: "Tình cảm dành cho nhau",
      before: "Nồng cháy, dính như sam",
      after: "Vẫn yêu nhưng hay bị chen ngang bởi tiếng meo đòi ăn"
    }
  ],

  // 7B. BẰNG CHỨNG VIDEO CALL LÚC NỬA ĐÊM (ẢNH CHỤP MÀN HÌNH HÀI HƯỚC)
  videoCallGallery: {
    title: "Bằng Chứng Video Call Lúc Nửa Đêm",
    subtitle:
      "Tài liệu mật ghi lại dung nhan thật 100% mỗi lần hai nhân sự gọi video cho nhau (bấm vào ảnh để phóng to).",
    hideMeta: true,
    items: [
      { photo: "assets/images/call-1.jpg" },
      { photo: "assets/images/call-2.jpg" },
      { photo: "assets/images/call-3.jpg" },
      { photo: "assets/images/call-4.jpg" },
      { photo: "assets/images/call-5.jpg" },
      { photo: "assets/images/call-6.jpg" },
      { photo: "assets/images/call-7.jpg" },
      { photo: "assets/images/call-8.jpg" }
    ]
  },

  // 7C. KỶ NIỆM PHOTOBOOTH ĐÔI (ẢNH 2 ĐỨA)
  couplePhotoHighlight: {
    tag: "PHẦN III-C • KỶ NIỆM PHOTO TIME",
    title: "Bằng Chứng Photobooth: Đôi Trẻ Tự Sướng",
    subtitle:
      "Lục lại hồ sơ mật tìm thấy bộ ảnh 4 khung chụp góc 0.5 từ trên cao (bấm vào ảnh để phóng to).",
    stamp: "06/05/2025 • THỦ ĐỨC",
    photo: "assets/images/couple-photobooth.jpg",
    caption: "Happy Birthday — 4 kiểu tạo dáng đủ từ dễ thương tới hôn má 😘",
    catRoast:
      "Ban Giám Đốc phê bình: Góc máy từ trên trần nhà mà hai con sen vẫn tranh thủ thơm má nhau được, chấm 10/10 độ sến!"
  },

  // 8. MÁY ĐO ĐỘ YÊU (INTERACTIVE SLIDER 0-100%)
  loveMeterLevels: [
    {
      min: 0,
      max: 30,
      emoji: "😿",
      image: "assets/images/cat-bat-ngo.jpg",
      badge: "BÁO ĐỘNG ĐỎ",
      quote: "Ủa alo? 730 ngày qua là công cốc à? Kéo lại mau!",
      bg: "#FFE3E3"
    },
    {
      min: 31,
      max: 60,
      emoji: "🤨",
      image: "assets/images/cat-khinh-bi.jpg",
      badge: "NGHI NGỜ NHÂN PHẨM",
      quote: "Hơi điêu nha, kéo mạnh tay lên xem nào sen ơi!",
      bg: "#FFF3CD"
    },
    {
      min: 61,
      max: 90,
      emoji: "😺",
      image: "assets/images/cat-vui.jpg",
      badge: "TẠM CHẤP NHẬN",
      quote: "Tạm ổn rồi đó, nhưng vẫn chưa đủ chỉ tiêu mua pate tuần này.",
      bg: "#E8F5E9"
    },
    {
      min: 91,
      max: 100,
      emoji: "😎",
      image: "assets/images/boss-chu-tich.png",
      badge: "CƠM CHÓ NGẬP HỌNG",
      quote: "Ban Giám Đốc chính thức phê duyệt! Quá đỉnh luôn hai sen!",
      bg: "#FFD166"
    }
  ],

  // 9. THẺ BÀI TAROT HOÀNG THƯỢNG (PHIÊN BẢN YÊU XA)
  tarotCards: [
    {
      id: "shipper",
      icon: "🧋",
      catFace: "🤤",
      catImage: "assets/images/boss-giam-doc.jpg",
      title: "Thẻ Triệu Hồi Shipper",
      desc: "Dù xa nhau mấy trăm cây số: em chỉ cần chọn món, anh lập tức đặt ship tận cửa không cần lý do!"
    },
    {
      id: "shopping",
      icon: "🛍️",
      catFace: "😻",
      catImage: "assets/images/cat-vui.jpg",
      title: "Thẻ Chốt Đơn Bất Chấp",
      desc: "Không cần đợi ngày lễ: em được quyền chọn 1 món đồ xinh xinh trong giỏ hàng (hoặc đồ ăn vặt) để anh đặt ship về tận nhà ngay!"
    },
    {
      id: "reunion",
      icon: "✈️",
      catFace: "😼",
      catImage: "assets/images/cat-khinh-bi.jpg",
      title: "Thẻ Tích Điểm Gặp Lại",
      desc: "Đóng mộc bảo hành: Gặp lại là phải ôm bù ít nhất 10 phút, dắt đi ăn món em thèm nhất và chụp 100 tấm dìm hàng mới!"
    }
  ],

  // 10. VÒNG QUAY "TỐI NAY ĂN GÌ?" (PHIÊN BẢN SHIP TẬN CỬA)
  foodWheel: {
    slices: [
      { label: "Ship món em thích ✨", color: "#FF6B4A", isWinner: true },
      { label: "Trà sữa topping 🧋", color: "#FFF8EC", isWinner: false },
      { label: "Anh ting ting 💳", color: "#FFD166", isWinner: true },
      { label: "Đồ ăn khuya 🍗", color: "#F4EFE6", isWinner: false },
      { label: "Ship món em thích ✨", color: "#FF9F87", isWinner: true },
      { label: "Pate cho Cồ-Ting 🐾", color: "#E9ECEF", isWinner: false }
    ]
  },

  // 10B. BA MEME ĐỘNG TRONG STUDIO CÀ KHỊA
  animatedMemes: {
    uiia: {
      title: "Boss Cồ — Meme U I I A I",
      hint: "Bấm vào Cồ để xoay vòng & bật nhạc U-I-I-A-I!",
      image: "assets/images/meme-uiia-co.png",
      audioFile: "assets/audio/uiia.mp3"
    },
    lonCuMeo: {
      title: "Boss Ting — Lộn Cù Mèo",
      hint: "Bấm vào Ting để lộn nhào & nghe tiếng QUÀ TÁAAAA!",
      image: "assets/images/meme-lon-cu-meo-ting.png",
      audioFile: null
    },
    fart: {
      title: "Boss Cồ — Đang Giải Quyết Nỗi Buồn",
      hint: "Bấm vào Cồ đi nặng để nghe âm thanh đánh rắm uy lực!",
      image: "assets/images/meme-co-di-nang.jpg",
      audioFile: null
    }
  },

  // 11. TRỢ LÝ MÈO NỔI (STICKY WIDGET & EASTER EGG)
  stickyCat: {
    defaultAvatar: "assets/images/boss-chu-tich.png",
    avatars: [
      "assets/images/boss-chu-tich.png",
      "assets/images/cat-khinh-bi.jpg",
      "assets/images/cat-tuc-gian.jpg",
      "assets/images/cat-bat-ngo.jpg",
      "assets/images/cat-vui.jpg",
      "assets/images/boss-giam-doc.jpg"
    ],
    randomQuotes: [
      "Bớt sến lại giùm đi hai con sen!",
      "Hết giờ ngắm ảnh rồi, đi dọn cát ngay!",
      "Chuyển khoản tiền mua hạt ngay và luôn!",
      "Meo! Nhìn cái gì mà nhìn, mở pate đi!",
      "Hai người yêu nhau thì tốt, đừng quên tụi tui là được."
    ],
    sectionReactions: {
      "section-hero": {
        emoji: "🧐",
        avatar: "assets/images/boss-chu-tich.png",
        text: "Ngồi thẳng lưng lên! Ban Giám Đốc bắt đầu đọc báo cáo."
      },
      "section-staff": {
        emoji: "📸",
        avatar: "assets/images/boss-chu-tich.png",
        text: "Ảnh thẻ căn cước tội phạm chuẩn không cần chỉnh!"
      },
      "section-timeline": {
        emoji: "🙄",
        avatar: "assets/images/cat-khinh-bi.jpg",
        text: "Nhìn thảo mai thực sự, hồi đó chưa có tụi tui nên diễn sâu quá ha."
      },
      "section-compare": {
        emoji: "😼",
        avatar: "assets/images/cat-khinh-bi.jpg",
        text: "Sự thật phũ phàng: tụi tui mới là nhân vật chính của ngôi nhà này."
      },
      "section-calls": {
        emoji: "📹",
        avatar: "assets/images/cat-bat-ngo.jpg",
        text: "Chụp màn hình dìm hàng nhau không trượt phát nào luôn!"
      },
      "section-couple-photo": {
        emoji: "📸",
        avatar: "assets/images/cat-vui.jpg",
        text: "Góc máy 0.5 từ trên trần nhà nhìn hai con sen cưng xỉu luôn á!"
      },
      "section-tarot": {
        emoji: "🔮",
        avatar: "assets/images/boss-giam-doc.jpg",
        text: "Rút thẻ đi, Hoàng Thượng ban đặc quyền có hạn sử dụng đó!"
      },
      "section-meme": {
        emoji: "🎨",
        avatar: "assets/images/cat-bat-ngo.jpg",
        text: "Bấm vào tụi tui xem nhảy U-I-I-A với nghe tiếng rắm uy lực kìa!"
      },
      "section-finale": {
        emoji: "🥱",
        avatar: "assets/images/boss-chu-tich.png",
        text: "Rồi rồi, sến súa vừa thôi, ký hợp đồng xong nhớ đi khui pate."
      }
    }
  },

  // 12. PHẦN CHỐT HẠ, MẬT KHẨU & BỨC THƯ CHÂN THÀNH
  finale: {
    stampApproved: "ĐẠT KPI – CHO PHÉP YÊU TIẾP",
    contractQuestion:
      "Hai nhân sự có đồng ý tiếp tục yêu nhau, chịu đựng nhau thêm ít nhất 1 năm nữa và phụng sự 2 sếp trọn đời không?",
    agreeText: "Đồng ý luôn! 💖",
    refuseText: "Không thèm đâu 🙅‍♀️",
    refuseTaunts: [
      "Ơ kìa, bấm nhầm à?",
      "Nút này bị hỏng rồi!",
      "Không từ chối được đâu!",
      "Có chứ sao không? 😆"
    ],
    // Câu hỏi mở khóa bức thư cuối
    unlockQuestion: "Lần đầu đi ăn với nhau là món gì?",
    unlockPlaceholder: "Nhập tên món ăn kỷ niệm...",
    acceptedAnswers: ["hu tieu", "hu tiu"],
    wrongWarningImage: "assets/images/boss-canh-cao.jpg",
    wrongWarningTitle: "⚠️ CẢNH CÁO TỪ BAN GIÁM ĐỐC MÈO!",
    wrongWarningText:
      "Sai bét rồi con sen ơi! Yêu nhau 2 năm mà quên mất lần đầu đi ăn chung món gì là sao? Ngồi ngay ngắn nhớ kỹ lại rồi trả lời lại mau!",
    letterTitle: "Gửi Em — Người Đồng Hành Tuyệt Vời Nhất 2 Năm Qua ❤️",
    letterDate: "Kỷ niệm 730 ngày bên nhau (và 180 ngày làm con sen)",
    letterParagraphs: [
      "Cảm ơn em vì đã cùng anh đi qua 2 năm với biết bao nhiêu kỷ niệm — từ thời sinh viên đến khi đi làm, và cùng nhau làm con sen cho hai cục lông Cồ với Ting.",
      "Nhìn lại 730 ngày vừa rồi, điều anh thấy may mắn nhất vẫn là có em. Cảm ơn em đã luôn kiên nhẫn, bao dung cho những lúc anh lì, anh lười hay vô tâm, và luôn mang lại thật nhiều tiếng cười qua từng buổi trò chuyện mỗi ngày.",
      "Năm thứ 3 sắp tới có thể sẽ có thêm nhiều bận rộn và những ngày còn phải nhớ nhau từ xa, nhưng anh hứa sẽ luôn ở đây lắng nghe mỗi khi em mệt, và luôn nắm tay em thật chặt.",
      "Chúc mừng kỷ niệm 2 năm yêu nhau của tụi mình. Yêu em rất nhiều!"
    ],
    letterSignature: "Ngày 19/12/2026\nĐặng Cao Hoàng Tuấn"
  }
};
