window.QUIZ_LESSON_DATA = {
  id: "lv1_ot1",
  level: 1,
  code: "OT1",
  title: {
    training: "LV1 TRAINING 01",
    testing: "LV1 TESTING 01"
  },
  fileName: {
    training: "OT1_TR_LV1",
    testing: "OT1_Test_L1"
  },
  totalTime: 50 * 60,
  questions: [
 {
    id: 1,
    type: "single",
    question: "Bạn hãy cho biết, hình ảnh nào sau đây là hình ảnh của một chiếc Laptop?",
    options: [
      "<img src='assets/img/LV1_OT1/11.jpg' class='option-img' style='width:auto; height:150px; object-fit:contain;' alt='1'>",
      "<img src='assets/img/LV1_OT1/12.png' class='option-img' style='width:auto; height:150px; object-fit:contain;' alt='2'>",
      "<img src='assets/img/LV1_OT1/13.png' class='option-img' style='width:auto; height:150px; object-fit:contain;' alt='3'>",
      "<img src='assets/img/LV1_OT1/14.png' class='option-img' style='width:auto; height:150px; object-fit:contain;' alt='4'>",
    ],
    answer: 1
},

{
    id: 2,
    type: "single",
    question: "Bạn hãy cho biết phần mềm nào sau đây là hệ điều hành?",
    options: [
        "Apple iPad",
        "Microsoft Windows",
        "Microsoft Word",
        "Google"
    ],
    answer: 1
},

{
    id: 3,
    type: "single",
    question: "Bạn hãy cho biết, loại phần cứng (Hardware) nào gửi dữ liệu đến máy tính?",
    options: [
        "Nhập (Input)",
        "Xuất (Output)",
        "Lưu trữ (Storage)",
        "Màn hình (Monitor)"
    ],
    answer: 0
},

{
    id: 4,
    type: "single",
    question: "Bạn cần kết nối máy tính bằng với Internet. Bạn nên sử dụng phương tiện gì dưới đây?",
    options: [
        "A printer cable",
        "Bluetooth",
        "Wi-Fi",
        "A monitor cable"
    ],
    answer: 2
},

{
    id: 5,
    type: "single",
    question: "Bạn hãy cho biết, phần mềm nào dưới đây là phần mềm ứng dụng?",
    options: [
        "Flash drive",
        "Microsoft Word",
        "iOS",
        "Windows"
    ],
    answer: 1
},

{
    id: 6,
    type: "single",
    question: "Hình ảnh này cho biết loại thiết bị máy tính nào?",
    mockup: "assets/img/LV1_OT1/6.png",
    options: [
        "Máy tính để bàn (Desktop computer)",
        "Điện thoại thông minh (Smartphone)",
        "Máy tính bảng (Tablet)",
        "Máy tính xách tay (Laptop computer)"
    ],
    answer: 3
},

{
    id: 7,
    type: "single",
    question: "Máy tính để bàn có thể sử dụng loại thiết bị nào để kết nối Internet?",
    options: [
        "Một thiết bị lưu trữ (A Storage Device)",
        "Một thiết bị đa phương tiện (A Media Device)",
        "Thiết bị Wi-Fi (A Wi-Fi Device)",
        "Một thiết bị hiển thị (A Display Device)"
    ],
    answer: 2
},

{
    id: 8,
    type: "single",
    question: "Bạn đang học trực tuyến tại thư viện công cộng. Bạn cần sạc pin máy tính xách tay để hoàn thành công việc của mình. Một người lạ đang sạc điện thoại di động của họ ở ổ cắm gần nhất. Bạn nên làm gì để vừa sạc pin máy tính và vừa tiếp tục làm việc?",
    options: [
        "Rút phích cắm của điện thoại di động để bạn có thể sử dụng ổ cắm gần đó",
        "Di chuyển đến khu vực có sẵn một ổ cắm để sạc pin máy tính và tiếp tục buổi học",
        "Học cho đến khi hết pin máy tính xách tay để bạn không làm phiền bất cứ ai",
        "Sử dụng dây nối dài kéo dài khắp thư viện để bạn không phải thay đổi chỗ ngồi"
    ],
    answer: 1
},
{
    id: 9,
    type: "multiple",
    question: "Bạn hãy cho biết, hai thiết bị nào sau đây là thiết bị ngoại vi? (Chọn 2)",
    options: [
      "<img src='assets/img/LV1_OT1/91.png' class='option-img' style='width:auto; height:100px; object-fit:contain;' alt='1'>",
      "<img src='assets/img/LV1_OT1/92.png' class='option-img' style='width:auto; height:100px; object-fit:contain;' alt='2'>",
      "<img src='assets/img/LV1_OT1/93.png' class='option-img' style='width:auto; height:80px; object-fit:contain;' alt='3'>",
      "<img src='assets/img/LV1_OT1/94.png' class='option-img' style='width:auto; height:100px; object-fit:contain;' alt='4'>",
],
    answers: [2, 3]
},

{
    id: 10,
    type: "single",
    question: "Thuật ngữ cho phần mềm chạy trên điện thoại hoặc máy tính bảng là gì?",
    options: [
        "Icon (Biểu tượng)",
        "Program (Chương trình)",
        "Widget (Tiện ích)",
        "App (Ứng dụng)"
    ],
    answer: 3
},

{
    id: 11,
    type: "group_tf",
    question: "Bạn hãy xác định mỗi mục hoặc là Phần cứng hoặc là Phần mềm. Chọn câu trả lời ở hộp bên trái cho phù hợp với từng mục.",
    labels: ["Phần cứng", "Phần mềm"],
    items: [
        {
            text: "Máy in (Printer)",
            isTrue: true
        },
        {
            text: "Cơ sở dữ liệu (Database)",
            isTrue: false
        },
        {
            text: "Chuột (Mouse)",
            isTrue: true
        },
        {
            text: "Bàn phím (Keyboard)",
            isTrue: true
        },
        {
            text: "Thư điện tử (Email)",
            isTrue: false
        }
    ]
},

{ id: 12, type: "match", question: "Ghép nối định nghĩa từ danh sách ở bên trái sang thuật ngữ tương ứng ở bên phải phù hợp với định nghĩa đó.",
      left: ["Các phần trên máy tính bạn có thể chạm vào được", "Thiết bị được phát minh cho một mục đích cụ thể", "Công nghệ đồng hành cùng người dùng đến mọi nơi", "Hướng dẫn mà máy tính làm theo"],
      right: [{label:"Thiết bị",capacity:1},{label:"Phần cứng",capacity:1},{label:"Di động",capacity:1},{label:"Chương trình",capacity:1}],
      correctMap: [1,0,2,3] },

{
    id: 13,
    type: "single",
    question: "Thiết bị nào có bàn di chuột tích hợp để trỏ và nhấp?",
    options: [
        "Tablet",
        "Desktop computer",
        "Laptop computer",
        "Smartphone"
    ],
    answer: 2
},

  { 
    id: 14, 
    type: "single", 
    question: "An cần sạc điện thoại vào ban đêm để có thể sử dụng nó vào sáng hôm sau. Đâu là nơi an toàn để An giữ điện thoại của mình trong khi đang sạc?", 
    options: [
      "Trên kệ trong phòng tắm", 
      "Trên sàn nhà", 
      "Dưới gối nằm của An", 
      "Trên bàn làm việc của An"
    ], 
    answer: 3 
  },
  { 
    id: 15, 
    type: "position",
    question: "Bạn muốn tìm một trò chơi được cài đặt trên máy tính của mình. Trên thanh tác vụ được hiển thị, bạn nên nhấp vào đâu để tìm trò chơi? (Chọn phần tử đúng trong khu vực trả lời)",
    mockup: "assets/img/LV1_OT1/15.png",
    imageWidth: 1400,
    target: { x: 0.2, y: 54.4, w: 8.1, h: 44.7 },
    extraHitTargets: [{ x: 2.2, y: 37.5, w: 4.2, h: 17.5 }] 
  },
  { 
    id: 16, 
    type: "single", 
    question: "Thiết bị đầu vào (Input device) nào sau đây được tích hợp vào điện thoại thông minh?", 
    options: [
      "Tai nghe (Earbuds)", 
      "Màn hình cảm ứng (Touchscreen)", 
      "Bàn di chuột (Touchpad)", 
      "Bộ sạc pin (Charger)"
    ], 
    answer: 1 
  },
  { 
    id: 17, 
    type: "single", 
    question: "Phát biểu nào sau đây là đúng về một phần mềm ứng dụng trên máy tính để bàn?", 
    options: [
      "Phần mềm không yêu cầu bất kỳ dung lượng lưu trữ nào trên máy tính của bạn", 
      "Phần mềm phải được cài đặt trên máy tính của bạn trước khi bạn có thể khởi chạy nó", 
      "Máy tính của bạn phải được kết nối với internet để chạy nó", 
      "Bạn có thể đăng nhập vào nó từ bất kỳ thiết bị nào"
    ], 
    answer: 1 
  },
  { 
    id: 18, 
    type: "single", 
    question: "Bạn cần sử dụng máy tính bảng (Tablet) của mình trong giờ học để tham gia vào các bài học. Bạn nhận thấy rằng thời lượng pin của máy tính bảng đang trở nên yếu. Bộ sạc của bạn không hoạt động. Bạn nên làm gì để tiếp tục tham gia trên máy tính bảng của mình?", 
    options: [
      "Buộc bộ sạc điện thoại vào máy tính bảng của bạn ngay cả khi chúng không tương thích", 
      "Bí mật chuyển đổi bộ sạc với bạn bè trong giờ giải lao", 
      "Hãy cho giáo viên của bạn biết rằng bộ sạc của bạn không hoạt động", 
      "Hãy để máy tính bảng của bạn tắt nguồn và không tham gia vào bài học"
    ], 
    answer: 2 
  },
  { 
    id: 19, 
    type: "single", 
    question: "Tùy chọn nào sau đây là ví dụ về <span class='highlight'>thiết bị đầu vào được tích hợp</span> sẵn trên máy tính?", 
    options: [
      "Chuột (Mouse)", 
      "Tai nghe (Headphones)", 
      "Màn hình cảm ứng (Touchscreen)"
    ], 
    answer: 2 
  },
  { 
    id: 20, 
    type: "single", 
    question: "Tùy chọn nào sau đây là một tập tin (File)?", 
    options: [
      "Một thư mục ảnh từ một chuyến đi thực địa", 
      "Buổi phát trực tiếp sự kiện thể thao", 
      "Tài liệu chứa danh sách bài tập cần làm của bạn", 
      "Một liên kết đến trang web trường học của bạn"
    ], 
    answer: 2 
  },
  { 
    id: 21, 
    type: "position",
    question: "Bạn sẽ tìm thấy lệnh đóng (Close) trên thẻ (Tab) nào sau đây? (Chọn thẻ trong khu vực trả lời)",
    mockup: "assets/img/LV1_OT1/21.png",
    imageWidth: 1400,
    target: { x: 0, y: 0, w: 7.7, h: 54.3 } 
  },
  { 
    id: 22, 
    type: "single", 
    question: "Máy tính để bàn có thể sử dụng loại thiết bị nào để kết nối internet?", 
    options: [
      "Một thiết bị đa phương tiện (A media device)", 
      "Một thiết bị hiển thị (A display device)", 
      "Một thiết bị lưu trữ (A storage device)", 
      "Một thiết bị wifi (A wifi device)"
    ], 
    answer: 3 
  },
  { 
    id: 23, 
    type: "single", 
    question: "Thuật ngữ cho thời gian bạn dành để làm những việc như:<br>- Xem một chương trình truyền hình với gia đình của bạn<br>- Chơi trò chơi điện tử trên bảng điều khiển<br>- Gửi tin nhắn văn bản từ điện thoại thông minh<br>- Nghiên cứu một cái gì đó trên máy tính", 
    options: [
      "Thời gian tập trung (Focus time)", 
      "Thời gian sử dụng thiết bị (Screen time)", 
      "Cân bằng truyền thông (Media balance)", 
      "Tương tác trực tuyến (Online interaction)"
    ], 
    answer: 1 
  },
  { 
    id: 24, 
    type: "group_tf", 
    question: "Đối với mỗi phát biểu về việc vận chuyển máy tính xách tay, hãy chọn <span class='highlight'>Đúng</span> hoặc <span class='highlight'>Sai</span>.", 
    labels: ["Đúng", "Sai"], 
    items: [ 
      { text: "Máy tính xách tay có thể được giữ trong xe một cách an toàn", isTrue: false }, 
      { text: "Máy tính xách tay được vận chuyển an toàn trong túi đựng máy tính xách tay", isTrue: true }, 
      { text: "Máy tính xách tay có thể bị hỏng nếu tiếp xúc với nhiệt độ khắc nghiệt", isTrue: true } 
    ] 
  },
  { 
    id: 25, 
    type: "single", 
    question: "Học sinh mới cần tạo một trang Web với mật khẩu là <span class='highlight'>orange</span> mà trường học của bạn sử dụng để quản lý bài tập về nhà. Họ yêu cầu bạn cung cấp các mẹo mật khẩu. Bạn nên nói gì với họ?", 
    options: [
      "Sử dụng tên thú cưng của họ làm mật khẩu", 
      "Chia sẻ mật khẩu với bạn trong trường hợp họ quên nó", 
      "Tạo mật khẩu ngắn để dễ nhớ", 
      "Sử dụng số và ký hiệu trong mật khẩu"
    ], 
    answer: 3 
  },
  { 
    id: 26, 
    type: "single", 
    question: "Phần thông tin nào là an toàn để chia sẻ trực tuyến?", 
    options: [
      "Công viên ưa thích của bạn", 
      "Màu sắc yêu thích của bạn", 
      "Địa điểm yêu thích của bạn", 
      "Tên trường của bạn"
    ], 
    answer: 1 
  },
  { 
    id: 27, 
    type: "group_tf", 
    question: "Đối với mỗi mật khẩu, hãy chọn <span class='highlight'>Mạnh</span> nếu mật khẩu mạnh hoặc <span class='highlight'>Yếu</span> nếu mật khẩu yếu.", 
    labels: ["Mạnh", "Yếu"], 
    items: [ 
      { text: "W3*ud28x", isTrue: true }, 
      { text: "1234567890", isTrue: false }, 
      { text: "ILoveC@ndy2", isTrue: true } 
    ] 
  },
  { 
    id: 28, 
    type: "single", 
    question: "Bạn nhận được một email từ cửa hàng yêu thích của mình nói rằng bạn đã giành được 1000 đô la. Bạn có thể nhập thông tin của mình vào biểu mẫu trực tuyến để nhận tiền. Điều gì sẽ khiến bạn quan tâm về email này?", 
    options: [
      "Cửa hàng có thể muốn bạn tham gia vào một chiến dịch quảng cáo", 
      "Email có thể là từ một kẻ lừa đảo đang cố gắng thu thập thông tin cá nhân của bạn", 
      "Cửa hàng có thể đã nhầm lẫn vì bạn không nhớ đã tham gia cuộc thi", 
      "Tiền ở dạng thẻ quà tặng chỉ có thể được sử dụng tại một địa điểm"
    ], 
    answer: 1 
  },
  { 
    id: 29, 
    type: "single", 
    question: "Bạn nên làm gì nếu bạn bị người lạ có hành vi trực tuyến tục tĩu không phù hợp?", 
    options: [
      "Trò chuyện với người lạ để giữ họ trực tuyến", 
      "Nói với cha mẹ hoặc giáo viên của bạn", 
      "Nói với người lạ rằng bạn không thích hành vi của họ", 
      "Yêu cầu người lạ dừng hành vi"
    ], 
    answer: 1 
  },
  { 
    id: 30, 
    type: "single", 
    question: "Nhóm nào thích hợp cho bạn bè trực tuyến?", 
    options: [
      "Những người bạn biết trong cuộc sống thực", 
      "Những người bạn gặp khi chơi trò chơi trực tuyến", 
      "Những người thực hiện giao hàng đến nhà bạn"
    ], 
    answer: 0 
  }
]
};