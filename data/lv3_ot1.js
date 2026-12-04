window.QUIZ_LESSON_DATA = {
  id: "lv3_ot1",
  level: 3,
  code: "OT1",
  title: {
    training: "LV3 TRAINING 01",
    testing: "LV3 TESTING 01"
  },
  fileName: {
    training: "OT1_TR_LV3",
    testing: "OT1_Test_LV3"
  },
  totalTime: 50 * 60,
  questions: [
    {
      id: 1,
      type: "group_tf",
      question: "Em hãy chọn Có nếu là tùy chọn để khắc phục sự cố cơ bản trong công nghệ và chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Khởi động lại thiết bị", isTrue: true },
        { text: "Ngắt kết nối nguồn điện khỏi tòa nhà chính", isTrue: false },
        { text: "Làm mới hoặc tải lại (Refresh/Reload) trình duyệt web của em", isTrue: true },
        { text: "Kiểm tra xem tất cả dây cáp đã được kết nối đúng cách chưa", isTrue: true }
      ]
    },
    {
      id: 2,
      type: "group_tf",
      question: "Em hãy chọn Có nếu tùy chọn là thành phần của URL và chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Giao thức (Protocol)", isTrue: true },
        { text: "Tên miền (Domain Name)", isTrue: true },
        { text: "Chuỗi truy vấn (Query String)", isTrue: true },
        { text: "Neo (Anchor)", isTrue: true }
      ]
    },
    {
      id: 3,
      type: "group_tf",
      question: "Em hãy cho biết, những bước nào liên quan đến việc lấy thông tin trực tuyến?<br>Em hãy chọn Có nếu đây là bước bắt buộc và ngược lại chọn Không.",
      labels: ["Có", "Không"],
      items: [
        { text: "Nhập URL", isTrue: true },
        { text: "Khởi động lại thiết bị", isTrue: false },
        { text: "Thông tin từ máy chủ trả về và hiển thị trên trình duyệt", isTrue: true },
        { text: "URL phân giải thành địa chỉ IP", isTrue: true }
      ]
    },
    {
      id: 4,
      type: "single",
      question: "Em hãy cho biết, USB Drive dùng để làm gì?",
      options: [
        "Lưu trữ và truyền dữ liệu",
        "Gửi và nhận tin nhắn SMS",
        "Chụp ảnh",
        "Chơi game"
      ],
      answer: 0
    },
    {
      id: 5,
      type: "single",
      question: "Em hãy hoàn thành phát biểu dưới đây bằng cách chọn câu trả lời đúng dưới đây.<br>______________ là một bộ quy tắc được các máy tính sử dụng để giao tiếp nhau.",
      options: [
        "Giao thức (Protocol)",
        "Mạng (Network)",
        "Diễn đàn (Forum)"
      ],
      answer: 0
    },
    {
      id: 6,
      type: "single",
      question: "Em hãy cho biết, giao thức nào đảm bảo kết nối an toàn và được mã hóa giữa trình duyệt web và trang web?",
      options: [
        "SMTP",
        "HTTPS",
        "FTP",
        "HTTP"
      ],
      answer: 1
    },
    {
      id: 7,
      type: "single",
      question: "Em hãy cho biết, bước khắc phục sự cố cơ bản cần thử trên thiết bị âm thanh không hoạt động là gì?",
      options: [
        "Kiểm tra các điều khiển âm lượng",
        "Thay thế thiết bị",
        "Cài đặt một card âm thanh mới",
        "Điều chỉnh độ sáng màn hình"
      ],
      answer: 0
    },
    {
      id: 8,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào dưới đây Không phải là một phần của URL?",
      options: [
        "Tên miền phụ (Subdomain)",
        "Tên miền (Domain Name)",
        "Địa chỉ IP (IP Address)",
        "Giao thức (Protocol)"
      ],
      answer: 2
    },
    {
      id: 9,
      type: "single",
      question: "Em hãy cho biết, mục đích của địa chỉ IP là gì?",
      options: [
        "Gửi và nhận email",
        "Chơi các tập tin âm nhạc",
        "Xác định vị trí của một trang web",
        "Điều khiển các thiết bị ngoại vi của máy tính"
      ],
      answer: 2
    },
    {
      id: 10,
      type: "single",
      question: "Em tin tưởng tên miền nào nhất khi tìm kiếm thông tin cập nhật về du lịch nước ngoài?",
      options: [
        ".net",
        ".gov",
        ".xyz",
        ".com"
      ],
      answer: 1
    },
    {
      id: 11,
      type: "single",
      question: "Em không kết nối được với Internet ở nhà mình, không ai khác trong nhà gặp vấn đề này. Em nên làm gì trước tiên để khắc phục?",
      options: [
        "Di chuyển đến gần bộ định tuyến hơn",
        "Thay pin cho thiết bị của em",
        "Tắt hoặc vô hiệu hóa Bluetooth trên thiết bị của em",
        "Khởi động lại (Reset) bộ chuyển đổi không dây (Wireless Adapter) trên thiết bị của em"
      ],
      answer: 3
    },
    {
      id: 12,
      type: "single",
      question: "Em hãy cho biết, tuỳ chọn nào là đúng khi nói về khả năng tiếp cận công nghệ?",
      options: [
        "Quá trình lưu trữ dữ liệu trên đám mây",
        "Khả năng kết nối với mạng",
        "Sự dễ dàng sử dụng và sẵn có của công nghệ dành cho người khuyết tật",
        "Cách dữ liệu được gửi qua Internet"
      ],
      answer: 2
    },
    {
      id: 13,
      type: "single",
      question: "Em hãy cho biết, mục đích của địa chỉ IP (Internet Protocol) là gì?",
      options: [
        "Xác định các thiết bị hỗ trợ Internet trên mạng máy tính",
        "Gửi và nhận email",
        "Xác định vị trí địa chỉ vật lý của trang web",
        "Xác định thông tin cá nhân của người dùng"
      ],
      answer: 0
    },
    {
      id: 14,
      type: "single",
      question: "Em hãy cho biết, Internet là gì?",
      options: [
        "Một mạng lưới toàn cầu gồm các máy tính và thiết bị được kết nối",
        "Một vị trí vật lý nơi dữ liệu được lưu trữ",
        "Một thiết bị để thực hiện cuộc gọi điện thoại",
        "Một trình duyệt web"
      ],
      answer: 0
    },
    {
      id: 15,
      type: "single",
      question: "Em hãy cho biết, lợi ích của việc lưu trữ đám mây là gì?",
      options: [
        "Dữ liệu được tự động đồng bộ hóa trên tất cả thiết bị",
        "Thông tin chỉ có thể được truy cập bởi một thiết bị tại một thời điểm",
        "Bản in trên giấy (Physical Copies) của tài liệu được lưu trữ",
        "Bất kì ai cũng có thể truy cập tập tin mà không cần xin phép"
      ],
      answer: 0
    },
    {
      id: 16,
      type: "match",
      question: "Em cần mô tả các bước xảy ra khi dùng trình duyệt web của mình để truy cập www.companypro.net. Hoàn thành các câu dưới đây bằng cách ghép từng câu ở bên trái vào đáp án đúng ở bên phải.",
      note: "Lưu ý: Có 1 tùy chọn gây nhiễu sẽ để trống.",
      leftTitle: "Mục cần điền",
      rightTitle: "Tùy chọn trả lời",
      slotPlaceholder: "Thả mục vào đây",
      left: [
        "Kết nối được thiết lập đến __________",
        "__________ được gửi đến máy tính của người dùng",
        "__________ hiển thị trang web"
      ],
      right: [
        { label: "Máy chủ web (Web Server)", capacity: 1 },
        { label: "Trang (Webpage)", capacity: 1 },
        { label: "Trình duyệt web (Web Browser)", capacity: 1 },
        { label: "Địa chỉ IP", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 17,
      type: "group_tf",
      question: "Em hãy chọn Có nếu tính năng của USB và chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Có thể mang theo", isTrue: true },
        { text: "Không gian lưu trữ", isTrue: true },
        { text: "Truyền tải tập tin", isTrue: true },
        { text: "Kết nối không dây", isTrue: false }
      ]
    },
    {
      id: 18,
      type: "single",
      question: "Em hãy cho biết, tùy chọn nào dưới đây mô tả đúng về USB Drive?",
      options: [
        "Một không gian lưu trữ trên một ổ cứng",
        "Một cơ sở dữ liệu lưu trữ các tập tin trực tuyến",
        "Một thiết bị lưu trữ dạng cắm",
        "Một thiết bị nhớ hoạt động trên đám mây"
      ],
      answer: 2
    },
    {
      id: 19,
      type: "group_tf",
      question: "Với mỗi phát biểu về công nghệ, em hãy chọn Có nếu phát biểu đó nói về một điều khả thi hoặc chọn Không nếu không phải.",
      labels: ["Có", "Không"],
      items: [
        { text: "Các công nhân ở một khu mỏ có thể nhận được dữ liệu thời gian thực từ các công nhân ở một khu mỏ khác", isTrue: true },
        { text: "Một y tá làm việc từ xa có thể sử dụng dữ liệu y tế thời gian thực để chẩn đoán các vấn đề cho một bệnh nhân đang ở nhà", isTrue: true },
        { text: "Máy học (Machine Learning) có thể giúp các nhạc sĩ sáng tác thêm nhiều bài hát nổi tiếng", isTrue: true }
      ]
    },
    {
      id: 20,
      type: "single",
      question: "Em hãy cho biết, thuật ngữ nào chỉ các bit dữ liệu nhỏ được thu thập bởi trang web mà em truy cập?",
      options: [
        "Cookies",
        "Bảng tính",
        "Tấn công xâm nhập (Hacking)",
        "Dữ kiện"
      ],
      answer: 0
    },
    {
      id: 21,
      type: "single",
      question: "Máy in của em ngừng in, em nên làm gì trước tiên để giải quyết vấn đề này?",
      options: [
        "Khởi động lại máy tính",
        "Dọn sạch hàng chờ máy in",
        "Thay đổi trình điều khiển máy in",
        "Kiểm tra dây cáp hoặc kết nối của máy in"
      ],
      answer: 3
    },
    {
      id: 22,
      type: "single",
      question: "Máy tính của em bị chậm. Em nên làm gì trước tiên?",
      options: [
        "Đóng các ứng dụng hoặc cửa sổ không sử dụng",
        "Rút phích cắm máy tính",
        "Cập nhật hệ điều hành",
        "Nhấp chuột liên tục"
      ],
      answer: 0
    },
    {
      id: 23,
      type: "single",
      question: "Em hãy cho biết, URL (Uniform Resource Locator) là gì?",
      options: [
        "Nhà phát hành của một trang web",
        "Tên của một trang web",
        "Địa chỉ của một trang web",
        "Tác giả của một trang web"
      ],
      answer: 2
    },
    {
      id: 24,
      type: "single",
      question: "Khi tìm một nhà hàng bán thức ăn nhanh trên mạng, hành động nào sẽ có thể giúp ẩn vị trí của em?",
      options: [
        "Bật duyệt web ở chế độ riêng tư",
        "Tải phần mềm chặn quảng cáo",
        "Xóa cookies của em",
        "Xóa cache (bộ đệm ẩn) sau khi ngừng duyệt web"
      ],
      answer: 0
    },
    {
      id: 25,
      type: "single",
      question: "Orson là tài xế xe buýt của một trường học. Anh ấy đang chở một đoàn học sinh đi thực tế tới một nơi chưa từng đến. Anh ấy có thể sử dụng loại công nghệ nào để giúp mình định hướng được vị trí cần đến?",
      options: [
        "Radio",
        "GPS (Global Positioning System)",
        "Máy phát MP3 (MP3 Player)",
        "Quả địa cầu (Globe)"
      ],
      answer: 1
    },
    {
      id: 26,
      type: "single",
      question: "Em hãy cho biết, địa chỉ URL nào có định dạng đúng?",
      options: [
        "https://.companypro.net/test",
        "https://www.companypro.net/test",
        "http://www.companypro/test",
        "https://www.companypro/net/test"
      ],
      answer: 1
    },
    {
      id: 27,
      type: "position",
      question: "Em nên nhập www.companypro.net vào vị trí nào trên trình duyệt web để có thể truy cập trực tiếp đến trang web? Nhấp chuột vào hình ảnh để chọn vị trí phù hợp.",
      image: "assets/img/LV3_OT1/27.jpg",
      target: { x: 18.59, y: 9, w: 60.12, h: 5.2 }
    },
    {
      id: 28,
      type: "single",
      question: "Em định quyên góp cho một tổ chức gây quỹ và muốn đảm bảo rằng mình đang ở đúng trang web. Tùy chọn nào sau đây là phần đuôi đúng cho trang web chính thức của một tổ chức phi lợi nhuận?",
      options: [
        ".net",
        ".edu",
        ".org",
        ".com"
      ],
      answer: 2
    },
    {
      id: 29,
      type: "match",
      question: "Em hãy di chuyển từng loại lưu trữ dữ liệu từ danh sách ở bên trái sang trường hợp sử dụng phù hợp ở bên phải.",
      leftTitle: "Loại lưu trữ",
      rightTitle: "Trường hợp sử dụng",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Ổ cứng (Hard Drive)",
        "Lưu trữ đám mây (Cloud Storage)",
        "USB"
      ],
      right: [
        { label: "Em chỉ muốn lưu trữ dữ liệu trên máy tính xách tay của mình", capacity: 1 },
        { label: "Em muốn dữ liệu của mình được sao lưu và lưu trữ một cách an toàn bởi một công ty khác", capacity: 1 },
        { label: "Em muốn sao chép hình ảnh giữa hai máy tính mà không cần kết nối mạng", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 30,
      type: "single",
      question: "Em hãy cho biết, cài đặt thiết bị di động nào cho phép ứng dụng theo dõi vị trí của em?",
      options: [
        "Cài đặt Wi-Fi",
        "Cài đặt vị trí",
        "Cài đặt độ sáng màn hình",
        "Cài đặt thông báo"
      ],
      answer: 1
    },
    {
      id: 31,
      type: "single",
      question: "Em hãy cho biết, Catfishing là gì?",
      options: [
        "Một cách an toàn để kết bạn trực tuyến",
        "Một môn thể thao liên quan đến câu cá",
        "Một loại nghiên cứu được thực hiện trực tuyến",
        "Giả vờ là người khác trên mạng để đánh lừa hoặc lừa đảo người khác"
      ],
      answer: 3
    },
    {
      id: 32,
      type: "single",
      question: "Em hãy cho biết, một ví dụ về quyền công dân kỹ thuật số tích cực là gì?",
      options: [
        "Sử dụng nền tảng trực tuyến để chia sẻ kiến thức và giúp đỡ người khác",
        "Không báo cáo nội dung không phù hợp được tìm thấy trực tuyến",
        "Tạo tài khoản giả để lừa gạt người khác",
        "Chia sẻ thông tin cá nhân với người lạ trực tuyến"
      ],
      answer: 0
    },
    {
      id: 33,
      type: "single",
      question: "Em hãy cho biết, một ví dụ về quyền công dân kỹ thuật số tiêu cực là gì?",
      options: [
        "Khen ngợi tác phẩm nghệ thuật của một người bạn trực tuyến",
        "Tham gia vào các dự án hợp tác trực tuyến",
        "Khuyến khích bạn bè tôn trọng và tử tế trên mạng",
        "Tải xuống tài liệu có bản quyền mà không được phép"
      ],
      answer: 3
    },
    {
      id: 34,
      type: "match",
      question: "Em hãy di chuyển mỗi loại tin tặc (Hacker) từ danh sách ở bên trái sang ví dụ tương ứng ở bên phải.",
      leftTitle: "Loại tin tặc",
      rightTitle: "Ví dụ tương ứng",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Tin tặc có đạo đức (Ethical Hacker)",
        "Tin tặc kiêm nhà hoạt động (Hacktivist)",
        "Tin tặc vô đạo đức (Unethical Hacker)"
      ],
      right: [
        { label: "Kiểm tra hệ thống mạng của một công ty để xem có dễ để tìm mật khẩu hay không, rồi cho công ty đó biết cách khắc phục", capacity: 1 },
        { label: "Tấn công một công ty để lôi kéo sự chú ý về một vấn đề nào đó, ví dụ như trả lương không công bằng cho nhân viên", capacity: 1 },
        { label: "Tấn công một hệ thống mạng để chặn không cho người dùng truy cập các tập tin của họ", capacity: 1 }
      ],
      correctMap: [0, 1, 2]
    },
    {
      id: 35,
      type: "single",
      question: "Em hãy cho biết, hacker mũ trắng là gì?",
      options: [
        "Ai đó nhắm vào những người xấu trực tuyến",
        "Ai đó đội mũ trắng để che giấu danh tính",
        "Một người sử dụng các kỹ năng và kiến thức máy tính cho mục đích tốt",
        "Người mặc đồ trắng khi sử dụng máy tính"
      ],
      answer: 2
    },
    {
      id: 36,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Anonymity (Ẩn danh)",
        "Hacker",
        "Piracy (Vi phạm bản quyền)",
        "Ethical (Đạo đức)"
      ],
      right: [
        { label: "Không xác định được danh tính hoặc che giấu thông tin cá nhân trực tuyến", capacity: 1 },
        { label: "Người sử dụng các kỹ năng và kiến thức máy tính để thử nghiệm, khám phá và giải quyết các vấn đề về công nghệ", capacity: 1 },
        { label: "Sao chép, phân phối hoặc sử dụng nội dung kỹ thuật số mà không có sự cho phép của chủ sở hữu", capacity: 1 },
        { label: "Hành động có trách nhiệm, tôn trọng và hợp pháp khi sử dụng các công cụ kỹ thuật số và trực tuyến", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    },
    {
      id: 37,
      type: "single",
      question: "Em nên làm gì khi thấy nội dung trực tuyến không phù hợp với lứa tuổi của mình?",
      options: [
        "Báo cáo việc này cho người lớn đáng tin cậy hoặc người điều hành trang web",
        "Bỏ qua và tiếp tục duyệt web",
        "Để lại một bình luận rằng nội dung làm em khó chịu",
        "Chia sẻ với bạn bè của em"
      ],
      answer: 0
    },
    {
      id: 38,
      type: "single",
      question: "Em có thể bảo vệ quyền riêng tư của mình khi đăng bài trực tuyến bằng cách nào?",
      options: [
        "Xóa bài viết của bạn vài ngày một lần để đảm bảo sự riêng tư",
        "Làm cho tất cả các bài viết của bạn có thể xem được công khai",
        "Sử dụng mật khẩu phức tạp cho tài khoản của bạn",
        "Điều chỉnh cài đặt quyền riêng tư để giới hạn người có thể xem bài đăng của bạn"
      ],
      answer: 3
    },
    {
      id: 39,
      type: "single",
      question: "Em hãy cho biết, làm cách nào có thể kiểm soát ai có thể xem, thích và nhận xét về bài đăng trực tuyến của em?",
      options: [
        "Cập nhật mật khẩu tài khoản của em",
        "Thay đổi cài đặt thông báo",
        "Sửa đổi cài đặt kiểu phông chữ",
        "Điều chỉnh cài đặt quyền riêng tư"
      ],
      answer: 3
    },
    {
      id: 40,
      type: "single",
      question: "Em hãy cho biết, ví dụ về nội dung kỹ thuật số có thể bị giới hạn độ tuổi là gì?",
      options: [
        "Nội dung giáo dục được đăng trên trang web của trường",
        "Phim hoạt hình trẻ em",
        "Trò chơi điện tử bạo lực",
        "Công thức nấu ăn và hướng dẫn nấu ăn"
      ],
      answer: 2
    },
    {
      id: 41,
      type: "single",
      question: "Em hãy cho biết, tầm quan trọng của cài đặt quyền riêng tư là gì?",
      options: [
        "Để bảo vệ thông tin cá nhân và kiểm soát những người nhìn thấy thông tin đó",
        "Để chia sẻ thông tin cá nhân với công chúng",
        "Để tăng khả năng hiển thị của bài viết hoặc tin nhắn trực tuyến",
        "Để có được người theo dõi hoặc lượt thích"
      ],
      answer: 0
    },
    {
      id: 42,
      type: "match",
      question: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên trái sang phát biểu tương ứng ở bên phải.",
      leftTitle: "Thuật ngữ",
      rightTitle: "Mô tả / Tình huống",
      slotPlaceholder: "Kéo thẻ vào đây",
      left: [
        "Black Hat Hacker (Tin tặc mũ đen)",
        "Gray Hat Hacker (Tin tặc mũ xám)",
        "Hacking",
        "White Hat Hacker (Tin tặc mũ trắng)"
      ],
      right: [
        { label: "Người sử dụng các kỹ năng hack một cách bất hợp pháp và có mục đích xấu", capacity: 1 },
        { label: "Ai đó sử dụng các kỹ năng hack để xác định các lỗ hổng bảo mật mà không có sự cho phép của chủ sở hữu, sau đó chia sẻ những phát hiện của họ - thường phải trả phí", capacity: 1 },
        { label: "Hành động truy cập trái phép vào thông tin kỹ thuật số", capacity: 1 },
        { label: "Người sử dụng các kỹ năng hack hợp pháp để xác định các lỗ hổng bảo mật trong công nghệ", capacity: 1 }
      ],
      correctMap: [0, 1, 2, 3]
    }
  ]
};